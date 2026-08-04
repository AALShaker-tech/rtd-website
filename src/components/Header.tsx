"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { conciergeUrl } from "@/lib/site";

export function Header() {
  const { t, pick, toggle, locale } = useI18n();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/fleet", label: t.nav.fleet },
    { href: "/services", label: t.nav.services },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal-950/90 backdrop-blur">
      <div className="luxe-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset, swapped in place */}
          <img src="/brand/logo.svg" alt={`RTD — ${pick(t.brand.tagline)}`} className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-white/75 transition hover:text-teal-light">
              {pick(l.label)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:border-teal/60 hover:text-teal-light"
            aria-label="Switch language"
          >
            {locale === "en" ? "العربية" : "English"}
          </button>
          <a href={conciergeUrl("/journey")} className="btn-accent !px-5 !py-2 text-xs">
            {pick(t.nav.book)}
          </a>
        </div>
      </div>
    </header>
  );
}
