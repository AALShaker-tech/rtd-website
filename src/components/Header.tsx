"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { nav, chrome } from "@/content/chrome";
import { useI18n } from "@/i18n/I18nProvider";
import { site, telHref } from "@/config/site";
import { Logo } from "./Logo";

const social = [
  {
    href: site.social.instagram,
    label: "Instagram",
    d: "M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.7a6.1 6.1 0 1 0 0 12.2 6.1 6.1 0 0 0 0-12.2zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-10.3a1.4 1.4 0 1 0 0-2.9 1.4 1.4 0 0 0 0 2.9z",
  },
  {
    href: site.social.x,
    label: "X",
    d: "M18.9 1.2h3.7l-8.1 9.3L24 22.8h-7.5l-5.9-7.7-6.7 7.7H.2l8.7-9.9L0 1.2h7.7l5.3 7 6-7zm-1.3 19.5h2L7.1 3.3H4.9l12.7 17.4z",
  },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { locale, t, toggle } = useI18n();

  const linkCls = (href: string) =>
    pathname === href
      ? "rounded-full bg-cream px-5 py-2 text-sm font-medium text-charcoal"
      : "rounded-full px-5 py-2 text-sm text-white/80 transition-colors hover:text-white";

  return (
    <header className="sticky top-0 z-40 bg-charcoal/95 backdrop-blur">
      <div className="container-site flex h-20 items-center justify-between gap-4 lg:h-32">
        <Logo />

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className={linkCls(l.href)}>
              {t(l.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-white/30 px-4 py-1.5 text-xs font-medium text-white/85 transition hover:border-mint hover:text-mint"
          >
            {locale === "ar" ? "English" : "العربية"}
          </button>

          <div className="hidden items-center gap-3 lg:flex">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-white/70 transition-colors hover:text-mint"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>

          <a href={telHref} className="btn-pill hidden !px-6 !py-2.5 text-xs lg:inline-flex" dir="ltr">
            {site.phoneDisplay}
          </a>

          {/* Hamburger — drawer below 1024px */}
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-drawer"
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${open ? "max-h-[32rem]" : "max-h-0"}`}
      >
        <nav aria-label="قائمة الجوال" className="container-site flex flex-col pb-6">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`border-b border-white/10 py-4 text-sm ${pathname === l.href ? "font-semibold text-mint" : "text-white/85"}`}
            >
              {t(l.label)}
            </Link>
          ))}
          <a href={telHref} className="btn-pill mt-5 w-full">
            {t(chrome.ctaCall)} — <span dir="ltr">{site.phoneDisplay}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
