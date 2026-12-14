import "server-only";
import { getSupabaseServer } from "./supabase-server";

const BUCKET = "clinic-images";
const MAX_BYTES = 5 * 1024 * 1024; // the bucket's own limit
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

export type UploadResult = { url: string } | { error: string };

/** Uploads a staff photo to the public clinic-images bucket and returns its public address. */
export async function uploadPhoto(file: File, folder: "services" | "doctors", slug: string): Promise<UploadResult> {
  const ext = TYPES[file.type];
  if (!ext) return { error: "The photo must be a JPG, PNG, WebP or AVIF file." };
  if (file.size > MAX_BYTES) return { error: "The photo is larger than 5 MB. Please choose a smaller one." };

  // A new file name each time, so browsers and the image optimiser never show an old cached photo.
  const path = `${folder}/${slug}-${Date.now()}.${ext}`;
  const storage = getSupabaseServer().storage.from(BUCKET);
  const { error } = await storage.upload(path, file, { contentType: file.type, upsert: false });
  if (error) {
    console.error("[storage] Upload failed:", error.message);
    return { error: "Could not upload the photo. Please try again." };
  }
  return { url: storage.getPublicUrl(path).data.publicUrl };
}

/** Deletes a photo that was uploaded to the bucket. Photos shipped with the site (/assets/...) are left alone. */
export async function deleteUploadedPhoto(url: string | null | undefined): Promise<void> {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const at = url?.indexOf(marker) ?? -1;
  if (!url || at < 0) return;
  const { error } = await getSupabaseServer().storage.from(BUCKET).remove([decodeURIComponent(url.slice(at + marker.length))]);
  if (error) console.error("[storage] Could not delete old photo:", error.message);
}
