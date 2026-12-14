import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getSupabaseAuth } from "./supabase-auth";
import { getSupabaseServer } from "./supabase-server";

export type Staff = { email: string; name: string | null };

/**
 * The signed-in staff member, or null. A Supabase account alone is not enough:
 * the email must be confirmed and listed in the staff table.
 */
export async function getStaff(): Promise<Staff | null> {
  await connection(); // always per request: staff pages must never be cached or pre-built
  try {
    const { data } = await (await getSupabaseAuth()).auth.getUser(); // checks the token with Supabase, not just the cookie
    const user = data.user;
    if (!user?.email || !user.email_confirmed_at) return null;

    const { data: staff, error } = await getSupabaseServer()
      .from("staff")
      .select("email, name")
      .eq("email", user.email.toLowerCase())
      .maybeSingle();
    if (error) throw error;
    return staff;
  } catch (error) {
    console.error("[staff] Could not check staff access:", error instanceof Error ? error.message : error);
    return null;
  }
}

/** For admin pages and actions: the staff member, or a redirect to the login page. */
export async function requireStaff(): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return staff;
}
