"use server";

import { chatbot } from "@/data/clinic";
import { answerChat, type ChatAnswer } from "@/lib/chat-answer";
import { isAllowed } from "@/lib/rate-limit";
import { getContact, getDoctors, getFaqs, getServices } from "@/lib/site-data";

/** Answers a chat message from the clinic's own data (FAQs, prices, doctors, hours). No AI, no cost. */
export async function askClinic(message: string): Promise<ChatAnswer> {
  const text = typeof message === "string" ? message.trim().slice(0, 500) : "";
  if (!text) return { matched: false, text: chatbot.fallbackEmpty };
  if (!(await isAllowed("chat"))) return { matched: true, text: chatbot.tooMany };

  const [faqs, services, doctors, contact] = await Promise.all([getFaqs(), getServices(), getDoctors(), getContact()]);
  return answerChat(text, { faqs, services, doctors, contact });
}
