"use server";

import { revalidatePath } from "next/cache";
import { requireStaff } from "@/lib/staff";
import { getSupabaseServer } from "@/lib/supabase-server";

export type FormState = { ok?: string; error?: string } | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Adds a staff member in one step: creates their login (already confirmed) with the password
 * you choose, then puts their email on the staff list. If they already have a login, only the
 * staff list is updated and the password field is ignored.
 */
export async function addStaff(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireStaff();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim().slice(0, 100);
  const password = String(formData.get("password") ?? "");
  if (!EMAIL.test(email) || email.length > 200) return { error: "Enter a valid email address." };
  if (password.length < 8 || password.length > 72) return { error: "The password needs 8 to 72 characters." };

  const db = getSupabaseServer();
  const { data: existing } = await db.from("staff").select("email").eq("email", email).maybeSingle();
  if (existing) return { error: `${email} is already on the staff list.` };

  const { error: createError } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  const alreadyHasLogin = createError && /already|registered|exists/i.test(createError.message);
  if (createError && !alreadyHasLogin) {
    console.error("[staff] Could not create login:", createError.message);
    return { error: createError.message.includes("Password") ? createError.message : "Could not create the login. Please try again." };
  }

  const { error } = await db.from("staff").insert({ email, name: name || null });
  if (error) {
    console.error("[staff] Could not add to staff list:", error.message);
    return { error: "Could not add them to the staff list. Please try again." };
  }
  revalidatePath("/admin/staff");
  return {
    ok: alreadyHasLogin
      ? `${email} already had a login, so their existing password still works. They now have staff access.`
      : `Added ${email}. Give them the password you chose; they sign in at /admin/login.`,
  };
}

/** Removes a staff member: takes them off the staff list and deletes their login. */
export async function removeStaff(formData: FormData): Promise<void> {
  const me = await requireStaff();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email || email === me.email) return; // nobody can remove themselves, so there is always someone left

  const db = getSupabaseServer();
  const { error } = await db.from("staff").delete().eq("email", email);
  if (error) {
    console.error("[staff] Could not remove from staff list:", error.message);
    return;
  }

  // Delete the login too. Supabase has no lookup by email, so search the (short) user list.
  for (let page = 1; page <= 20; page++) {
    const { data, error: listError } = await db.auth.admin.listUsers({ page, perPage: 200 });
    if (listError) break;
    const user = data.users.find((u) => u.email?.toLowerCase() === email);
    if (user) {
      await db.auth.admin.deleteUser(user.id);
      break;
    }
    if (data.users.length < 200) break;
  }
  revalidatePath("/admin/staff");
}
