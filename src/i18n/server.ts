import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, tr, type L, type Locale } from "@/content/locale";

/** Resolve the request's locale (cookie-driven) and a bound translator. */
export async function getT(): Promise<{ locale: Locale; t: (s: L) => string }> {
  const stored = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale: Locale = stored === "en" ? "en" : DEFAULT_LOCALE;
  return { locale, t: (s: L) => tr(locale, s) };
}
