import { clinic } from "@/data/clinic";

// Ready-written WhatsApp messages for the admin. The link opens WhatsApp (app or web) with the
// text filled in; staff check it and press send themselves. Free, and no WhatsApp Business API needed.

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type BookingForMessage = {
  name: string;
  preferred_date: string; // yyyy-mm-dd
  preferred_time: string;
  status: BookingStatus;
  service: { name: string } | null;
  doctor: { name: string } | null;
};

export type ClinicForMessage = { phoneDisplay: string; address: string };

/** Digits in international format for wa.me: "+923001234567" or "03001234567" -> "923001234567". */
export function waNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `92${digits.slice(1)}` : digits;
}

export function waLink(phone: string, text?: string): string {
  return `https://wa.me/${waNumber(phone)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** The message that fits the booking's current status. */
export function bookingMessage(b: BookingForMessage, c: ClinicForMessage): string {
  const name = b.name.trim().split(/\s+/)[0] || b.name;
  const treatment = b.service?.name ?? "your appointment";
  const date = longDate(b.preferred_date);
  const doctorLine = b.doctor ? `\nDoctor: ${b.doctor.name}` : "";
  const sign = `${clinic.shortName}\n${c.phoneDisplay}`;

  switch (b.status) {
    case "confirmed":
      return [
        `Hello ${name}, your appointment at ${clinic.shortName} is confirmed.`,
        "",
        `Treatment: ${treatment}${doctorLine}`,
        `Date: ${date}`,
        `Time: ${b.preferred_time}`,
        `Address: ${c.address}`,
        "",
        "Please arrive 10 minutes early. If you need to change the time, just reply to this message.",
        "",
        sign,
      ].join("\n");
    case "cancelled":
      return [
        `Hello ${name}, we're sorry, we can't keep your appointment for ${treatment} on ${date} (${b.preferred_time}).`,
        "",
        "Reply to this message and we'll find you another time that suits you.",
        "",
        sign,
      ].join("\n");
    case "completed":
      return [
        `Hello ${name}, thank you for visiting ${clinic.shortName} today.`,
        "",
        "If you have any pain or questions after your treatment, reply to this message and we'll help.",
        "",
        sign,
      ].join("\n");
    default:
      return [
        `Hello ${name}, thank you for your appointment request at ${clinic.shortName}.`,
        "",
        `We received your request for ${treatment} on ${date} (${b.preferred_time}). We'll confirm your time shortly.`,
        "",
        sign,
      ].join("\n");
  }
}

/** Button text for each status, so staff know what the message says before opening it. */
export const messageLabel: Record<BookingStatus, string> = {
  pending: "WhatsApp",
  confirmed: "Send confirmation",
  cancelled: "Send cancellation",
  completed: "Send thank-you",
};
