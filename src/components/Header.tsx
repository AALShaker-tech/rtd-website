"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface NavItem {
  slug: string;
  label: string;
}

/**
 * Sticky header per the Durable design: logo (80px desktop / 40px mobile),
 * round-bold nav pills, phone CTA. Rendered over the hero (banner blocks
 * merge with it via negative margin).
 */
export function Header({
  nav,
  cta,
  logo,
}: {
  nav: NavItem[];
  cta: { label: string; href: string };
  logo: { src: string; available: boolean };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-black/85 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 md:h-24">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          {logo.available ? (
            <Image src={logo.src} alt="RTD رتد للنقل الفاخر" width={160} height={80} className="h-10 w-auto md:h-20" priority />
          ) : (
            <span className="font-heading text-2xl font-bold tracking-wide md:text-3xl">RTD</span>
          )}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
          {nav.map((item) => (
            <Link
              key={item.slug}
              href={item.slug}
              className={clsx(
                "rounded-full px-4 py-2 text-sm font-bold transition-colors",
                pathname === item.slug ? "bg-teal text-ink" : "hover:bg-white/10",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={cta.href}
            className="hidden rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-ink transition-transform hover:scale-105 sm:inline-block"
          >
            {cta.label}
          </a>
          <button
            type="button"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-white/30 px-3 py-2 text-xl leading-none lg:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden" aria-label="قائمة الجوال">
          {nav.map((item) => (
            <Link
              key={item.slug}
              href={item.slug}
              onClick={() => setOpen(false)}
              className={clsx(
                "block rounded-2xl px-4 py-3 text-base font-bold",
                pathname === item.slug ? "bg-teal text-ink" : "hover:bg-white/10",
              )}
            >
              {item.label}
            </Link>
          ))}
          <a href={cta.href} className="mt-3 block rounded-2xl bg-teal px-4 py-3 text-center font-bold text-ink">
            {cta.label}
          </a>
        </nav>
      )}
    </header>
  );
}
