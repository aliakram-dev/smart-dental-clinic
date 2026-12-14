import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Supabase client for staff login, using the publishable key and the visitor's session cookies.
 * It can only sign in and read the signed-in user: RLS blocks the publishable key from every table,
 * so admin data is still read with the secret-key client after the staff check in lib/staff.ts.
 */
export async function getSupabaseAuth() {
  // Read cookies first: this marks every page that checks the login as per-request, never pre-built.
  const cookieStore = await cookies();
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !publishableKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY. Add them to .env.local (see .env.example).");
  }
  return createServerClient(url, publishableKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components can't set cookies; the proxy refreshes the session instead.
        }
      },
    },
  });
}
