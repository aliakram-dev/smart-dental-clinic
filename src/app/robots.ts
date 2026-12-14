import type { MetadataRoute } from "next";
import { clinic } from "@/data/clinic";

/** robots.txt: allow every page and point crawlers at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${clinic.siteUrl}/sitemap.xml`,
  };
}
