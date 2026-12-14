"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/staff";
import { deleteUploadedPhoto, uploadPhoto } from "@/lib/storage";
import { getSupabaseServer } from "@/lib/supabase-server";
import type { FormState } from "./staff";

// ---------- Reading the form ----------
const str = (f: FormData, key: string, max: number) => String(f.get(key) ?? "").trim().slice(0, max + 1);
const int = (f: FormData, key: string) => {
  const v = String(f.get(key) ?? "").replace(/[,\s]/g, "");
  return /^\d{1,9}$/.test(v) ? Number(v) : null;
};
const bool = (f: FormData, key: string) => f.get(key) === "on";
// "One per line" lists: blank lines dropped, at most 12 items of 200 characters.
const lines = (f: FormData, key: string) =>
  String(f.get(key) ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 12)
    .map((l) => l.slice(0, 200));
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

/** The uploaded photo and its size (measured in the browser), if staff picked one. */
function photoFrom(f: FormData) {
  const file = f.get("photo");
  if (!(file instanceof File) || file.size === 0) return null;
  return { file, width: int(f, "photo_width"), height: int(f, "photo_height") };
}

// Public pages are cached for up to a minute; refresh them now so changes show straight away.
const refreshSite = () => revalidatePath("/", "layout");

// ---------- Services ----------
export async function saveService(_prev: FormState, f: FormData): Promise<FormState> {
  await requireStaff();
  const id = str(f, "id", 36);
  const isNew = !id;
  if (!isNew && !UUID.test(id)) return { error: "This service no longer exists." };

  const name = str(f, "name", 100);
  const slug = isNew ? slugify(str(f, "slug", 60) || name) : "";
  const description = str(f, "description", 300);
  const details = str(f, "details", 2000);
  const priceType = String(f.get("price_type") ?? "fixed");
  const priceMin = int(f, "price_min");
  const priceMaxInput = int(f, "price_max");
  const imageAlt = str(f, "image_alt", 200);

  if (name.length < 2 || name.length > 100) return { error: "The name needs 2 to 100 characters." };
  if (isNew && !SLUG.test(slug)) return { error: "The web name can only use letters, numbers and dashes." };
  if (!description || description.length > 300) return { error: "Add a short description (up to 300 characters)." };
  if (details.length > 2000) return { error: "The details are too long (up to 2,000 characters)." };
  if (priceMin === null) return { error: "Enter the price in rupees, numbers only." };
  let priceMax: number | null = priceMin;
  if (priceType === "from") priceMax = null;
  if (priceType === "range") {
    if (priceMaxInput === null || priceMaxInput <= priceMin) return { error: "For a price range, the highest price must be more than the lowest." };
    priceMax = priceMaxInput;
  }
  if (imageAlt.length > 200) return { error: "The photo description is too long (up to 200 characters)." };

  const db = getSupabaseServer();
  const { data: current } = isNew
    ? { data: null }
    : await db.from("services").select("slug, image_url").eq("id", id).maybeSingle();
  if (!isNew && !current) return { error: "This service no longer exists." };

  const row: Record<string, unknown> = {
    name,
    description,
    details: details || null,
    expect: lines(f, "expect"),
    price_min: priceMin,
    price_max: priceMax,
    sort_order: int(f, "sort_order") ?? 0,
    featured: bool(f, "featured"),
    is_active: bool(f, "is_active"),
    image_alt: imageAlt || null,
  };

  const photo = photoFrom(f);
  if (photo) {
    const uploaded = await uploadPhoto(photo.file, "services", current?.slug ?? slug);
    if ("error" in uploaded) return { error: uploaded.error };
    Object.assign(row, { image_url: uploaded.url, image_width: photo.width, image_height: photo.height });
  }

  const { error } = isNew ? await db.from("services").insert({ ...row, slug }) : await db.from("services").update(row).eq("id", id);
  if (error) {
    console.error("[content] Could not save service:", error.message);
    return { error: error.code === "23505" ? "A service with this web name already exists. Choose another." : "Could not save. Please try again." };
  }
  if (photo && current?.image_url) await deleteUploadedPhoto(current.image_url);

  refreshSite();
  redirect(`/admin/services?saved=${encodeURIComponent(name)}`);
}

export async function setServiceActive(f: FormData) {
  await requireStaff();
  const id = String(f.get("id") ?? "");
  if (!UUID.test(id)) return;
  const { error } = await getSupabaseServer().from("services").update({ is_active: f.get("active") === "true" }).eq("id", id);
  if (error) console.error("[content] Could not change service:", error.message);
  revalidatePath("/admin/services");
  refreshSite();
}

// ---------- Doctors ----------
export async function saveDoctor(_prev: FormState, f: FormData): Promise<FormState> {
  await requireStaff();
  const id = str(f, "id", 36);
  const isNew = !id;
  if (!isNew && !UUID.test(id)) return { error: "This doctor no longer exists." };

  const name = str(f, "name", 100);
  const slug = isNew ? slugify(str(f, "slug", 60) || name.replace(/^dr\.?\s+/i, "")) : "";
  const qualification = str(f, "qualification", 150);
  const specialty = str(f, "specialty", 100);
  const pmdc = str(f, "pmdc_number", 30);
  const focus = str(f, "focus", 200);
  const bio = str(f, "bio", 2000);
  const photoAlt = str(f, "photo_alt", 200);

  if (name.length < 2 || name.length > 100) return { error: "The name needs 2 to 100 characters." };
  if (isNew && !SLUG.test(slug)) return { error: "The web name can only use letters, numbers and dashes." };
  if (!qualification || qualification.length > 150) return { error: "Add the qualification (up to 150 characters)." };
  if (!specialty || specialty.length > 100) return { error: "Add the specialty (up to 100 characters)." };
  if (pmdc.length > 30) return { error: "The PMDC number is too long." };
  if (focus.length > 200 || bio.length > 2000 || photoAlt.length > 200) return { error: "Some text is too long. Please shorten it." };

  const db = getSupabaseServer();
  const { data: current } = isNew
    ? { data: null }
    : await db.from("doctors").select("slug, photo_url").eq("id", id).maybeSingle();
  if (!isNew && !current) return { error: "This doctor no longer exists." };

  const row: Record<string, unknown> = {
    name,
    qualification,
    specialty,
    pmdc_number: pmdc || null,
    focus: focus || null,
    bio: bio || null,
    treats: lines(f, "treats"),
    sort_order: int(f, "sort_order") ?? 0,
    is_active: bool(f, "is_active"),
    photo_alt: photoAlt || null,
  };

  const photo = photoFrom(f);
  if (photo) {
    const uploaded = await uploadPhoto(photo.file, "doctors", current?.slug ?? slug);
    if ("error" in uploaded) return { error: uploaded.error };
    Object.assign(row, { photo_url: uploaded.url, photo_width: photo.width, photo_height: photo.height });
  }

  const { error } = isNew ? await db.from("doctors").insert({ ...row, slug }) : await db.from("doctors").update(row).eq("id", id);
  if (error) {
    console.error("[content] Could not save doctor:", error.message);
    const duplicate = error.code === "23505";
    const which = error.message.includes("pmdc") ? "PMDC number" : "web name";
    return { error: duplicate ? `Another doctor already has this ${which}.` : "Could not save. Please try again." };
  }
  if (photo && current?.photo_url) await deleteUploadedPhoto(current.photo_url);

  refreshSite();
  redirect(`/admin/doctors?saved=${encodeURIComponent(name)}`);
}

export async function setDoctorActive(f: FormData) {
  await requireStaff();
  const id = String(f.get("id") ?? "");
  if (!UUID.test(id)) return;
  const { error } = await getSupabaseServer().from("doctors").update({ is_active: f.get("active") === "true" }).eq("id", id);
  if (error) console.error("[content] Could not change doctor:", error.message);
  revalidatePath("/admin/doctors");
  refreshSite();
}
