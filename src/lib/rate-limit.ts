import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { getSupabaseServer } from "./supabase-server";

/** How many requests one visitor may send per window, per action. */
const LIMITS = {
  booking: { max: 5, windowSeconds: 60 * 60 }, // 5 booking requests an hour
  lead: { max: 3, windowSeconds: 60 * 60 }, // 3 call-back numbers an hour
  chat: { max: 30, windowSeconds: 10 * 60 }, // 30 chat messages in 10 minutes
  login: { max: 10, windowSeconds: 15 * 60 }, // 10 staff login attempts in 15 minutes
} as const;

export type RateLimitAction = keyof typeof LIMITS;

/** The visitor's IP from the proxy headers (Vercel sets x-forwarded-for), hashed so it is never stored. */
async function visitorKey(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return createHash("sha256").update(`smile-care:${ip}`).digest("hex").slice(0, 32);
}

/**
 * Counts one request and returns false once the visitor is over the limit.
 * If the database can't be reached the request is allowed, so a database hiccup never blocks patients.
 */
export async function isAllowed(action: RateLimitAction): Promise<boolean> {
  const { max, windowSeconds } = LIMITS[action];
  try {
    const { data, error } = await getSupabaseServer().rpc("check_rate_limit", {
      p_key: await visitorKey(),
      p_action: action,
      p_max: max,
      p_window_seconds: windowSeconds,
    });
    if (error) throw error;
    return data === true;
  } catch (error) {
    console.error("[rate-limit] Check failed, allowing the request:", error instanceof Error ? error.message : error);
    return true;
  }
}
