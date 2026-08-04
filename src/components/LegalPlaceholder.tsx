"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { CONTACT } from "@/i18n/dictionaries";
import type { Bi } from "@/i18n/dictionaries";

/**
 * Placeholder for the legal pages until counsel delivers final text. The old
 * Durable-era privacy policy is deliberately NOT ported: it described a
 * different product (the "RTD VIP" mobile app marketplace), predated PDPL,
 * and disclaimed the very service this company sells. See content/legal/.
 */
export function LegalPlaceholder({ title, body }: { title: Bi; body: Bi }) {
  const { t, pick } = useI18n();
  return (
    <section className="bg-ivory py-20 text-charcoal">
      <div className="luxe-container max-w-3xl">
        <div className="accent-rule mb-6" />
        <span className="inline-block rounded-full border border-teal-dark/30 bg-teal-50 px-4 py-1 text-xs font-semibold text-teal-dark">
          {pick(t.legal.placeholderBadge)}
        </span>
        <h1 className="mt-4 font-serif text-4xl font-semibold">{pick(title)}</h1>
        <p className="mt-6 leading-relaxed text-charcoal/75">{pick(body)}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/contact" className="btn-accent">
            {pick(t.legal.contactUs)}
          </Link>
          <a href={CONTACT.phoneHref} dir="ltr" className="text-sm font-semibold text-charcoal/70 hover:text-teal-dark">
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
