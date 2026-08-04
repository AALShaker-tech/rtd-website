// Which deployment environment this instance runs as, via NEXT_PUBLIC_APP_ENV
// (same convention as the concierge platform):
//   production → "production" (default when unset in a production build)
//   anything else → non-production: blocked from search engines.

export type AppEnv = "production" | "preparation" | "development";

function resolveAppEnv(): AppEnv {
  const raw = (process.env.NEXT_PUBLIC_APP_ENV || "").trim().toLowerCase();
  if (raw === "preparation" || raw === "staging" || raw === "prep") return "preparation";
  if (raw === "development" || raw === "dev" || raw === "local") return "development";
  if (raw === "production" || raw === "prod") return "production";
  return process.env.NODE_ENV === "production" ? "production" : "development";
}

export const appEnv: AppEnv = resolveAppEnv();
export const isProduction = appEnv === "production";
