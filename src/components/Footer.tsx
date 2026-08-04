"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { CONTACT } from "@/i18n/dictionaries";
import { conciergeUrl } from "@/lib/site";

export function Footer() {
  const { t, pick } = useI18n();
  return (
    <footer className="border-t border-white/10 bg-charcoal-950 py-10 text-sm text-white/60">
      <div className="luxe-container flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-start">
        <p>
          <span className="font-serif text-lg text-teal">RTD</span> · {pick(t.brand.tagline)} ·{" "}
          <a href={CONTACT.phoneHref} dir="ltr" className="hover:text-teal-light">
            {CONTACT.phone}
          </a>
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/fleet" className="hover:text-teal-light">
            {pick(t.nav.fleet)}
          </Link>
          <Link href="/services" className="hover:text-teal-light">
            {pick(t.nav.services)}
          </Link>
          <Link href="/about" className="hover:text-teal-light">
            {pick(t.nav.about)}
          </Link>
          <Link href="/contact" className="hover:text-teal-light">
            {pick(t.nav.contact)}
          </Link>
          <a href={conciergeUrl()} className="hover:text-teal-light">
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
