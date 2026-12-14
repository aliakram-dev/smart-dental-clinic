import "server-only"; // build fails if a Client Component ever imports this file, so the secret key can't reach the browser
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | undefined;

/**
 * Supabase client for server code (Server Components, Server Actions, Route Handlers).
 * The secret key bypasses Row Level Security, which is why it must never leave the server.
 * Created on first use, so a missing key fails that call (and its fallback) instead of the whole app.
 */
export function getSupabaseServer(): SupabaseClient {
  if (client) return client;

  // Server-only env vars (no NEXT_PUBLIC_ prefix), loaded from .env.local in development.
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY. Add them to .env.local (see .env.example).");
  }

  client = createClient(url, secretKey, {
    // No user sessions on the server: don't store or refresh auth tokens.
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
