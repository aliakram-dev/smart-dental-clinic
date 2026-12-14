"use client";

import { useEffect, useState } from "react";
import { adminHint, adminLabel } from "./styles";

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_SIDE = 2000; // plenty for full-width photos on high-resolution screens

/** Loads a picked file as an image element (to measure it and draw it smaller). */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

/**
 * Shrinks a photo to at most 2000 px on its longest side and saves it as WebP.
 * Phone and stock photos are often 5–10 MB; this makes them a few hundred KB, so uploads are quick
 * and the site's image optimiser can fetch them fast.
 */
async function shrink(file: File): Promise<{ file: File; width: number; height: number }> {
  const img = await loadImage(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.round(img.naturalWidth * scale);
  const height = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
  URL.revokeObjectURL(img.src);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.82));
  // Keep the original if the browser can't make WebP or the result isn't smaller.
  if (!blob || blob.type !== "image/webp" || (scale === 1 && blob.size >= file.size)) {
    return { file, width: img.naturalWidth, height: img.naturalHeight };
  }
  const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return { file: new File([blob], name, { type: "image/webp" }), width, height };
}

/**
 * Photo picker with a preview. Shrinks the chosen photo in the browser, then sends it with its
 * width and height, so the public pages can reserve the right space (no layout jump).
 */
export default function PhotoField({ currentSrc, currentAlt }: { currentSrc?: string | null; currentAlt?: string | null }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [size, setSize] = useState({ width: "", height: "" });
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    setError("");
    setPreview(null);
    if (!file) return;
    setWorking(true);
    try {
      const small = await shrink(file);
      if (small.file.size > MAX_BYTES) throw new Error("too big");
      // Swap the picked file for the smaller one, so the form uploads that instead.
      if (small.file !== file) {
        const dt = new DataTransfer();
        dt.items.add(small.file);
        input.files = dt.files;
      }
      setSize({ width: String(small.width), height: String(small.height) });
      setPreview(URL.createObjectURL(small.file));
    } catch {
      setError("This photo can't be used. Please choose a JPG, PNG or WebP photo under 5 MB.");
      input.value = "";
      setSize({ width: "", height: "" });
    } finally {
      setWorking(false);
    }
  }

  const shown = preview ?? currentSrc;
  return (
    <div>
      <label htmlFor="photo" className={adminLabel}>
        Photo
      </label>
      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-ink/10 bg-sand sm:w-48">
          {shown ? (
            // Plain <img>: a local preview (blob:) can't go through the image optimiser.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shown} alt={currentAlt ?? ""} className="size-full object-cover" />
          ) : (
            <span className="px-4 text-center text-sm text-muted">No photo yet. A general clinic photo is shown.</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <input
            id="photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={onChange}
            aria-describedby="photo-hint"
            className="block w-full text-base text-ink file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-full file:border file:border-ink/20 file:bg-white file:px-4 file:text-sm file:font-semibold file:text-ink hover:file:bg-ink/5"
          />
          <p id="photo-hint" className={adminHint}>
            JPG, PNG, WebP or AVIF. Large photos are made smaller automatically.{" "}
            {currentSrc ? "Choosing a new photo replaces the current one." : ""}
          </p>
          {working && (
            <p role="status" className="mt-2 text-sm text-muted">
              Preparing photo…
            </p>
          )}
          {error && (
            <p role="alert" className="mt-2 text-sm font-semibold text-red-800">
              {error}
            </p>
          )}
          <input type="hidden" name="photo_width" value={size.width} />
          <input type="hidden" name="photo_height" value={size.height} />
        </div>
      </div>
    </div>
  );
}
