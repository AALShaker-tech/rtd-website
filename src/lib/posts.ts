import fs from "node:fs";
import path from "node:path";

/**
 * Blog content imported verbatim from the Durable site (Arabic only).
 * One JSON per post in content/posts/, produced by scripts/extract-durable.mjs
 * and cleaned by scripts/strip-getty.mjs. Cover + inline images live under
 * public/media/blog/.
 */
export interface BlogPost {
  title: string;
  slug: string;
  publishedAt?: string;
  published?: boolean;
  image?: string;
  seo?: { title?: string; description?: string };
  content: string;
}

const DIR = path.join(process.cwd(), "content", "posts");

export function listPosts(): BlogPost[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as BlogPost)
    .filter((p) => p.published !== false)
    .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
}

export function getPost(slug: string): BlogPost | null {
  const file = path.join(DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as BlogPost;
}

export function postDate(p: BlogPost): string {
  if (!p.publishedAt) return "";
  return new Date(p.publishedAt).toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });
}
