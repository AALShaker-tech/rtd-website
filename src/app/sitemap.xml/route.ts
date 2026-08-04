import { isProduction } from "@/lib/app-env";
import { absoluteUrl } from "@/lib/site";

// Sitemap (https://www.sitemaps.org/protocol.html): canonical public pages.
// Route handler so the URL base comes from the runtime environment and
// non-production deployments stay empty.
export const dynamic = "force-dynamic";

const PUBLIC_PATHS: { path: string; priority: number; changefreq: string }[] = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/fleet", priority: 0.9, changefreq: "monthly" },
  { path: "/fleet/classic", priority: 0.8, changefreq: "monthly" },
  { path: "/fleet/executive", priority: 0.8, changefreq: "monthly" },
  { path: "/fleet/royal", priority: 0.8, changefreq: "monthly" },
  { path: "/services", priority: 0.9, changefreq: "monthly" },
  { path: "/about", priority: 0.7, changefreq: "monthly" },
  { path: "/contact", priority: 0.6, changefreq: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changefreq: "yearly" },
  { path: "/terms", priority: 0.3, changefreq: "yearly" },
];

export async function GET() {
  const entries = isProduction ? PUBLIC_PATHS : [];
  const body = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries.map(
      (e) =>
        `  <url><loc>${absoluteUrl(e.path)}</loc><changefreq>${e.changefreq}</changefreq><priority>${e.priority.toFixed(1)}</priority></url>`,
    ),
    `</urlset>`,
    ``,
  ].join("\n");

  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
