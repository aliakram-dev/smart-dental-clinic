"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAllowed } from "@/lib/rate-limit";
import { getStaff, requireStaff } from "@/lib/staff";
import { getSupabaseAuth } from "@/lib/supabase-auth";
import { getSupabaseServer } from "@/lib/supabase-server";

export type LoginState = { error: string } | null;

const BOOKING_STATUSES = ["pending", "confirmed", "cancelled", "completed"] as const;
const LEAD_STATUSES = ["new", "contacted", "booked", "closed"] as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Staff login with email and password (Supabase Auth). Only addresses in the staff table get in. */
export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(formData.get("password") ?? "").slice(0, 200);
  if (!email || !password) return { error: "Enter your email and password." };
  if (!(await isAllowed("login"))) return { error: "Too many attempts. Please wait 15 minutes and try again." };

  const auth = await getSupabaseAuth();
  const { error } = await auth.auth.signInWithPassword({ email, password });
  if (error) return { error: "Wrong email or password." };

  if (!(await getStaff())) {
    await auth.auth.signOut(); // a valid account that isn't on the staff list
    return { error: "This account doesn't have staff access." };
  }
  redirect("/admin");
}

export async function signOut() {
  await (await getSupabaseAuth()).auth.signOut();
  redirect("/admin/login");
}

/** Changes a booking's status (confirm, cancel, complete or reopen). */
export async function setBookingStatus(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!UUID.test(id) || !(BOOKING_STATUSES as readonly string[]).includes(status)) return;

  const { error } = await getSupabaseServer().from("bookings").update({ status }).eq("id", id);
  if (error) {
    console.error("[admin] Could not update booking:", error.message);
    revalidatePath("/admin");
    return;
  }
  revalidatePath("/admin");
  // Follow the booking to its new list and offer the ready-written WhatsApp message for it.
  redirect(`/admin?tab=bookings&status=${status}${status === "pending" ? "" : `&notify=${id}`}`);
}

/** Changes a call-back lead's status. */
export async function setLeadStatus(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!UUID.test(id) || !(LEAD_STATUSES as readonly string[]).includes(status)) return;

  const { error } = await getSupabaseServer().from("leads").update({ status }).eq("id", id);
  if (error) console.error("[admin] Could not update lead:", error.message);
  revalidatePath("/admin");
}
