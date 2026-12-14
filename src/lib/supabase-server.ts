import "server-only"; // build fails if a Client Component ever imports this file, so the secret key can't reach the browser
import { createClient } from "@supabase/supabase-js";

// Server-only env vars (no NEXT_PUBLIC_ prefix), loaded from .env.local in development.
const url = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

if (!url || !secretKey) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY. Add them to .env.local (see .env.example).");
}

/**
 * Supabase client for server code (Route Handlers, Server Actions, Server Components).
 * The secret key bypasses Row Level Security, which is why it must never leave the server.
 */
export const supabaseServer = createClient(url, secretKey, {
  // No user sessions on the server: don't store or refresh auth tokens.
  auth: { persistSession: false, autoRefreshToken: false },
});
