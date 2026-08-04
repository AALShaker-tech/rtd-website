import fs from "node:fs";
import path from "node:path";
import themeJson from "../../content/theme.json";

/** Design tokens, nav, and global chrome extracted from the Durable site. */
export const theme = themeJson;

export type PaletteKey = "teal" | "black" | "sand" | "ink";

export interface BlockButton {
  label: string;
  href: string;
  variant?: "primary" | "ghost";
}

export interface BlockLayers {
  palette?: PaletteKey;
  image?: { src: string; opacity?: number; positionX?: string; positionY?: string; blur?: number };
}

export interface Block {
  type: string;
  headline?: string;
  tagline?: string;
  body?: string;
  headingTextStyle?: "sm" | "lg" | "xl";
  align?: "left" | "right" | "center";
  verticalAlign?: "top" | "center" | "bottom";
  mergeWithHeader?: boolean;
  layers?: BlockLayers;
  spacing?: { top?: string; bottom?: string; minHeight?: string };
  buttons?: BlockButton[];
  // image
  src?: string;
  alt?: string;
  aspectRatio?: string;
  imageFit?: "cover" | "contain";
  // carousel
  pictures?: { src: string; alt?: string }[];
  galleryPrefix?: string;
  // service-list / listings
  items?: {
    title: string;
    desc?: string;
    price?: string;
    href?: string;
    cta?: string;
    image?: string;
  }[];
  // pricing-table
  plans?: {
    title: string;
    price: string;
    unit?: string;
    desc?: string;
    features?: string[];
    popular?: boolean;
  }[];
  // contact
  submitLabel?: string;
  fields?: { name: string; label: string; kind: string; required?: boolean }[];
  // map
  address?: string;
  lat?: number;
  lng?: number;
}

export interface PageContent {
  path: string;
  legacyPath?: string;
  label: string;
  seo?: { title?: string; description?: string };
  blocks: Block[];
}

export interface BlogPost {
  title: string;
  slug: string;
  publishedAt?: string;
  published?: boolean;
  image?: string;
  seo?: { title?: string; description?: string };
  content: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getPage(slug: string): PageContent | null {
  const file = path.join(CONTENT_DIR, "pages", `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as PageContent;
}

/** All non-home pages, for generateStaticParams. */
export function listPageSlugs(): string[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, "pages"))
    .filter((f) => f.endsWith(".json") && f !== "home.json")
    .map((f) => f.replace(/\.json$/, ""));
}

export function listPosts(): BlogPost[] {
  const dir = path.join(CONTENT_DIR, "posts");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as BlogPost)
    .filter((p) => p.published !== false)
    .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
}

export function getPost(slug: string): BlogPost | null {
  const file = path.join(CONTENT_DIR, "posts", `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as BlogPost;
}

import imageSizes from "../../content/image-sizes.json";

/** Dimensions for downloaded media (populated by scripts/image-sizes.mjs). */
export function imageSize(src: string): { width: number; height: number } | null {
  return (imageSizes as Record<string, { width: number; height: number }>)[src] ?? null;
}

/** True once the file exists in public/ — lets the UI degrade gracefully
 * until scripts/download-media.mjs has been run. */
export function mediaExists(src: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

/** All measured images under a directory prefix, e.g. a gallery folder. */
export function mediaByPrefix(prefix: string): string[] {
  return Object.keys(imageSizes as Record<string, unknown>)
    .filter((k) => k.startsWith(prefix))
    .sort();
}
