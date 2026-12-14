"use server";

import { chatbot } from "@/data/clinic";
import { normalizePhone } from "@/lib/phone";
import { getSupabaseServer } from "@/lib/supabase-server";
import type { ActionResult } from "./booking";

/**
 * Saves a chat visitor's phone number as a lead (source = 'chat').
 * Checked again on the server because Server Actions accept any payload.
 */
export async function createChatLead(input: { phone: string; message: string }): Promise<ActionResult> {
  const phone = normalizePhone(typeof input?.phone === "string" ? input.phone.slice(0, 30) : "");
  if (!phone) return { ok: false, error: chatbot.leadError };
  // The chat so far gives staff context; the column allows 500 characters.
  const message = typeof input?.message === "string" ? input.message.trim().slice(0, 500) : "";

  try {
    const { error } = await getSupabaseServer()
      .from("leads")
      .insert({ phone, message: message || null, source: "chat" });
    if (error) throw error;
    return { ok: true };
  } catch (error) {
    console.error("[createChatLead] Could not save lead:", error instanceof Error ? error.message : error);
    return { ok: false, error: chatbot.leadError };
  }
}
