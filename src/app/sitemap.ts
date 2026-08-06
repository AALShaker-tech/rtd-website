import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { vehicleClasses } from "@/content/classes";
import { listPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/trips", "/about", "/privacy-policy", "/blog", ...vehicleClasses.map((c) => `/${c.slug}`)];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...listPosts().map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.4,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
    })),
  ];
}
