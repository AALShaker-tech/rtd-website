/**
 * Bilingual core: every string in content/ is stored as { ar, en }.
 * The active locale lives in the `rtd_locale` cookie — server components
 * resolve it via i18n/server.ts (getT), client components via useI18n().
 */
export interface L {
  ar: string;
  en: string;
}

export type Locale = "ar" | "en";

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_COOKIE = "rtd_locale";

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

export const tr = (locale: Locale, s: L): string => s[locale];
