import type { MetadataRoute } from "next";
import { clinic, routes } from "@/data/clinic";

// Home first, then the pages patients look for most.
const priority: Record<string, number> = { "/": 1, "/book": 0.9, "/services": 0.8, "/prices": 0.8, "/privacy": 0.3 };

/** sitemap.xml built from the route list, so a new page only needs adding to routes. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).map((path) => ({
    url: `${clinic.siteUrl}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: priority[path] ?? 0.7,
  }));
}
