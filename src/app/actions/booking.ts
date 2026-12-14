"use server";

import { bookingForm } from "@/data/clinic";
import { sendAlert } from "@/lib/notify";
import { formatPhone, normalizePhone } from "@/lib/phone";
import { isAllowed } from "@/lib/rate-limit";
import { getSupabaseServer } from "@/lib/supabase-server";

export type BookingInput = {
  name: string;
  phone: string;
  service: string; // service slug from the form
  doctor: string; // doctor slug, or "" for no preference
  date: string; // yyyy-mm-dd
  time: string;
  notes: string;
  website?: string; // honeypot: hidden from people, bots tend to fill it in
};

export type ActionResult = { ok: true } | { ok: false; error: string };

const TOO_MANY = "You have sent several requests already. Please wait an hour, or call or WhatsApp the clinic.";

const fail = (): ActionResult => ({ ok: false, error: bookingForm.sendError });
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Today's date in Lahore (the clinic's time zone) as yyyy-mm-dd.
const todayInLahore = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });

/**
 * Saves a booking request. Server Actions can be called directly with any payload,
 * so every field is checked again here, matching the database CHECK constraints.
 */
export async function createBooking(input: BookingInput): Promise<ActionResult> {
  if (text(input?.website, 100)) return { ok: true }; // a bot filled the hidden field: pretend success, save nothing

  const name = text(input?.name, 101);
  const phone = normalizePhone(text(input?.phone, 30));
  const serviceSlug = text(input?.service, 60);
  const doctorSlug = text(input?.doctor, 60);
  const date = text(input?.date, 10);
  const time = text(input?.time, 60);
  const notes = text(input?.notes, 501);

  const day = new Date(`${date}T00:00:00Z`);
  const valid =
    name.length >= 2 && name.length <= 100 &&
    phone !== null &&
    serviceSlug.length > 0 &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(day.getTime()) &&
    date >= todayInLahore() &&
    day.getUTCDay() !== 0 && // closed on Sundays
    (bookingForm.timeSlots as readonly string[]).includes(time) &&
    notes.length <= 500;
  if (!valid) return fail();
  if (!(await isAllowed("booking"))) return { ok: false, error: TOO_MANY };

  try {
    const db = getSupabaseServer();

    // The form sends slugs; the table stores ids. Only active services and doctors can be booked.
    const { data: service, error: serviceError } = await db
      .from("services").select("id, name").eq("slug", serviceSlug).eq("is_active", true).maybeSingle();
    if (serviceError) throw serviceError;
    if (!service) return fail();

    let doctorId: string | null = null;
    let doctorName = "No preference";
    if (doctorSlug) {
      const { data: doctor, error: doctorError } = await db
        .from("doctors").select("id, name").eq("slug", doctorSlug).eq("is_active", true).maybeSingle();
      if (doctorError) throw doctorError;
      if (!doctor) return fail();
      doctorId = doctor.id;
      doctorName = doctor.name;
    }

    const { error } = await db.from("bookings").insert({
      name,
      phone,
      service_id: service.id,
      doctor_id: doctorId,
      preferred_date: date,
      preferred_time: time,
      notes: notes || null,
    });
    if (error) throw error;

    await sendAlert(`New booking request: ${name}, ${date}`, [
      ["Name", name],
      ["Phone", formatPhone(phone)],
      ["Treatment", service.name],
      ["Doctor", doctorName],
      ["Date", date],
      ["Time", time],
      ...(notes ? ([["Notes", notes]] as [string, string][]) : []),
    ]);
    return { ok: true };
  } catch (error) {
    console.error("[createBooking] Could not save booking:", error instanceof Error ? error.message : error);
    return fail();
  }
}
