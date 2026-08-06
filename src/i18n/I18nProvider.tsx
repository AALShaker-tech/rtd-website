"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { dirOf, LOCALE_COOKIE, tr, type L, type Locale } from "@/content/locale";

interface I18n {
  locale: Locale;
  t: (s: L) => string;
  toggle: () => void;
}

const Ctx = createContext<I18n>({ locale: "ar", t: (s) => s.ar, toggle: () => {} });

export function I18nProvider({ initialLocale, children }: { initialLocale: Locale; children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const router = useRouter();

  const toggle = () => {
    const next: Locale = locale === "ar" ? "en" : "ar";
    setLocale(next);
    document.cookie = `${LOCALE_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`;
    document.documentElement.lang = next;
    document.documentElement.dir = dirOf(next);
    router.refresh(); // re-render server components with the new cookie
  };

  return <Ctx.Provider value={{ locale, t: (s) => tr(locale, s), toggle }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
