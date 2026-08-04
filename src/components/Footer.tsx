"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { conciergeUrl } from "@/lib/site";

export function Footer() {
  const { t, pick } = useI18n();
  return (
    <footer className="border-t border-white/10 bg-charcoal-950 py-10 text-sm text-white/60">
      <div className="luxe-container flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-start">
        <p>
          <span className="font-serif text-lg text-gold-light">RTD</span> · {pick(t.brand.tagline)}
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/about" className="hover:text-gold-light">
            {pick(t.nav.about)}
          </Link>
          <Link href="/services" className="hover:text-gold-light">
            {pick(t.nav.services)}
          </Link>
          <Link href="/contact" className="hover:text-gold-light">
            {pick(t.nav.contact)}
          </Link>
          <a href={conciergeUrl()} className="hover:text-gold-light">
            {pick(t.footer.booking)}
          </a>
        </nav>
        <p>
          © {new Date().getFullYear()} RTD. {pick(t.footer.rights)}
        </p>
      </div>
    </footer>
  );
}
