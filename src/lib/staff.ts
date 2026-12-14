import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getSupabaseAuth } from "./supabase-auth";
import { getSupabaseServer } from "./supabase-server";

export type Staff = { email: string; name: string | null };

/**
 * The signed-in staff member, or null. A Supabase account alone is not enough:
 * the email must be confirmed and listed in the staff table.
 *
 * Kept fast because the database is far from most visitors:
 * - cache(): the admin layout and page share one check per request instead of doing it twice.
 * - getClaims() verifies the login token's signature on the server (no network call with this
 *   project's ES256 keys), which gives the email straight away.
 * - The account check with Supabase Auth (still needed: it catches deleted or unconfirmed users)
 *   and the staff-list lookup then run at the same time instead of one after the other.
 */
export const getStaff = cache(async (): Promise<Staff | null> => {
  await connection(); // always per request: staff pages must never be cached or pre-built
  try {
    const auth = (await getSupabaseAuth()).auth;
    const { data: verified } = await auth.getClaims();
    const claims = verified?.claims;
    const email = typeof claims?.email === "string" ? claims.email.toLowerCase() : "";
    if (!claims?.sub || !email) return null;

    const [{ data: account }, { data: staff, error }] = await Promise.all([
      auth.getUser(),
      getSupabaseServer().from("staff").select("email, name").eq("email", email).maybeSingle(),
    ]);
    if (error) throw error;
    const user = account.user;
    if (!user || user.id !== claims.sub || user.email?.toLowerCase() !== email || !user.email_confirmed_at) return null;
    return staff;
  } catch (error) {
    console.error("[staff] Could not check staff access:", error instanceof Error ? error.message : error);
    return null;
  }
});

/** For admin pages and actions: the staff member, or a redirect to the login page. */
export async function requireStaff(): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return staff;
}
