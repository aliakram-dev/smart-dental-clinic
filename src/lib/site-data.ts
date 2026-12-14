import "server-only";
import { cache } from "react";
import { clinic, doctorsSection, emergency, faqSection, services as localServices } from "@/data/clinic";
import { formatPhone } from "./phone";
import { getSupabaseServer } from "./supabase-server";

/**
 * Site content read from Supabase.
 *
 * The database is the source of truth for what staff edit in the dashboard: names, prices,
 * descriptions, doctors, FAQs, contact details, hours and the emergency text, plus which items
 * are active and their order. Longer page copy that has no column yet (service details, doctor
 * bios, image sizes and alt text) still comes from clinic.ts, matched by slug.
 *
 * If the database can't be reached, each getter logs the error and falls back to clinic.ts,
 * so the site keeps working.
 */

type Img = { src: string; width: number; height: number; alt: string };

export type SiteService = {
  slug: string;
  name: string;
  description: string;
  details: string;
  expect: readonly string[];
  price: string;
  image: Img;
  featured: boolean;
};

export type SiteDoctor = {
  slug: string;
  name: string;
  credentials: string;
  pmdc: string | null;
  role: string;
  focus: string;
  bio: string;
  treats: readonly string[];
  image: Img;
};

export type SiteFaq = { q: string; a: string };

export type SiteContact = {
  phone: { display: string; href: string };
  whatsapp: { display: string; href: string };
  email: { display: string; href: string };
  address: string;
  timings: readonly { days: string; hours: string }[];
  emergencyText: string;
};

// "PKR 1,500", "PKR 3,500 – 6,000" or "From PKR 80,000", same wording as the original price list.
export function formatPrice(min: number, max: number | null): string {
  const n = (v: number) => v.toLocaleString("en-US");
  if (max === null) return `From PKR ${n(min)}`;
  if (max === min) return `PKR ${n(min)}`;
  return `PKR ${n(min)} – ${n(max)}`;
}

function logFallback(what: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[site-data] Could not load ${what} from Supabase, using clinic.ts instead: ${message}`);
}

// ---------- Services ----------
export const getServices = cache(async (): Promise<SiteService[]> => {
  try {
    const { data, error } = await getSupabaseServer()
      .from("services")
      .select("slug, name, description, price_min, price_max, image_url")
      .eq("is_active", true)
      .order("sort_order");
    if (error) throw error;

    return data.map((row) => {
      const local = localServices.find((s) => s.slug === row.slug);
      return {
        slug: row.slug,
        name: row.name,
        description: row.description,
        price: formatPrice(row.price_min, row.price_max),
        // Page copy and image details come from clinic.ts; a service added only in the dashboard gets simple defaults.
        details: local?.details ?? row.description,
        expect: local?.expect ?? [],
        featured: local?.featured ?? false,
        image: {
          src: row.image_url ?? local?.image.src ?? "/assets/clinic-room.jpg",
          width: local?.image.width ?? 1600,
          height: local?.image.height ?? 1067,
          alt: local?.image.alt ?? row.name,
        },
      };
    });
  } catch (error) {
    logFallback("services", error);
    return localServices.map((s) => ({ ...s, featured: s.featured ?? false }));
  }
});

// ---------- Doctors ----------
const localDoctors: SiteDoctor[] = doctorsSection.doctors.map((d) => ({ ...d }));

export const getDoctors = cache(async (): Promise<SiteDoctor[]> => {
  try {
    const { data, error } = await getSupabaseServer()
      .from("doctors")
      .select("slug, name, qualification, specialty, pmdc_number, photo_url")
      .eq("is_active", true)
      .order("sort_order");
    if (error) throw error;

    return data.map((row) => {
      const local = localDoctors.find((d) => d.slug === row.slug);
      return {
        slug: row.slug,
        name: row.name,
        credentials: row.qualification,
        role: row.specialty,
        pmdc: row.pmdc_number,
        focus: local?.focus ?? row.specialty,
        bio: local?.bio ?? "",
        treats: local?.treats ?? [],
        image: {
          src: row.photo_url ?? local?.image.src ?? "/assets/clinic-team.jpg",
          width: local?.image.width ?? 4000,
          height: local?.image.height ?? 6000,
          alt: local?.image.alt ?? `Portrait of ${row.name}`,
        },
      };
    });
  } catch (error) {
    logFallback("doctors", error);
    return localDoctors;
  }
});

// ---------- FAQs ----------
export const getFaqs = cache(async (): Promise<SiteFaq[]> => {
  try {
    const { data, error } = await getSupabaseServer()
      .from("faqs")
      .select("question, answer")
      .eq("is_active", true)
      .order("sort_order");
    if (error) throw error;
    return data.map((row) => ({ q: row.question, a: row.answer }));
  } catch (error) {
    logFallback("FAQs", error);
    return [...faqSection.items];
  }
});

// ---------- Contact details, hours and emergency text ----------
const localContact: SiteContact = {
  phone: clinic.phone,
  whatsapp: { display: clinic.whatsapp.display, href: clinic.whatsapp.href },
  email: clinic.email,
  address: clinic.address,
  timings: clinic.timings,
  emergencyText: emergency.text,
};

export const getContact = cache(async (): Promise<SiteContact> => {
  try {
    const { data, error } = await getSupabaseServer()
      .from("clinic_settings")
      .select("phone, whatsapp, address, timings, emergency_text")
      .eq("id", 1)
      .single();
    if (error) throw error;

    const phone = data.phone ?? null;
    const whatsapp = data.whatsapp ?? null;
    const timings = Array.isArray(data.timings) ? (data.timings as SiteContact["timings"]) : localContact.timings;
    return {
      // Stored as +923000000000; tel: and wa.me links need digits, people need spaces.
      phone: phone ? { display: formatPhone(phone), href: `tel:${phone}` } : localContact.phone,
      whatsapp: whatsapp
        ? { display: formatPhone(whatsapp), href: `https://wa.me/${whatsapp.replace(/\D/g, "")}` }
        : localContact.whatsapp,
      email: localContact.email, // no email column yet
      address: data.address ?? localContact.address,
      timings: timings.length ? timings : localContact.timings,
      emergencyText: data.emergency_text ?? localContact.emergencyText,
    };
  } catch (error) {
    logFallback("clinic settings", error);
    return localContact;
  }
});
