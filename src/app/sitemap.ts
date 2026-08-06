import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { vehicleClasses } from "@/content/classes";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/trips", "/about", "/privacy-policy", ...vehicleClasses.map((c) => `/${c.slug}`)];
  return pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
