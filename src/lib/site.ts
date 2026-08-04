/**
 * Canonical public origin of this deployment (https://rtd.sa in production),
 * used by agent-discovery endpoints to emit absolute URLs. Driven by
 * NEXT_PUBLIC_APP_URL, set per Railway environment.
 */
export function siteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_APP_URL || "").trim();
  const base = raw || "http://localhost:3000";
  return base.replace(/\/+$/, "");
}

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path: string): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * The booking platform this site funnels to. Overridable per environment so
 * previews can point at a preview concierge deployment.
 */
export function conciergeUrl(path = ""): string {
  const raw = (process.env.NEXT_PUBLIC_CONCIERGE_URL || "https://concierge.rtd.sa").trim().replace(/\/+$/, "");
  return `${raw}${path && !path.startsWith("/") ? `/${path}` : path}`;
}
