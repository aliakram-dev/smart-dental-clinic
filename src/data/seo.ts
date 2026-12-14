import type { Metadata } from "next";
import { clinic } from "./clinic";

// Shared Open Graph fields. Next.js replaces (not merges) openGraph per page, so each page spreads this in.
export const ogBase = {
  type: "website",
  locale: "en_PK",
  siteName: clinic.name,
  images: [{ url: "/assets/clinic-room.jpg", alt: "Treatment room at Smile Care Dental" }],
} satisfies NonNullable<Metadata["openGraph"]>;
