"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { CONTACT } from "@/i18n/dictionaries";
import { conciergeUrl } from "@/lib/site";

export default function ContactPage() {
  const { t, pick } = useI18n();
  return (
    <section className="bg-ivory py-20 text-charcoal">
      <div className="luxe-container max-w-3xl text-center">
        <div className="accent-rule mx-auto mb-6" />
        <h1 className="font-serif text-4xl font-semibold">{pick(t.contact.title)}</h1>
        <p className="mt-4 leading-relaxed text-charcoal/70">{pick(t.contact.intro)}</p>

        <div className="mx-auto mt-8 max-w-sm rounded-2xl bg-charcoal-gradient p-8">
          <p className="text-xs uppercase tracking-widest text-teal-light/80">{pick(t.contact.phoneLabel)}</p>
          <a href={CONTACT.phoneHref} dir="ltr" className="mt-2 block font-serif text-3xl font-semibold text-white">
            {CONTACT.phone}
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {pick(t.contact.whatsappCta)}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href={conciergeUrl("/journey")} className="btn-accent">
            {pick(t.contact.bookCta)}
          </a>
          <a
            href={conciergeUrl("/status")}
            className="inline-flex items-center justify-center rounded-full border border-charcoal/20 px-7 py-3 text-sm font-semibold text-charcoal transition hover:border-teal-dark hover:text-teal-dark"
          >
            {pick(t.contact.trackCta)}
          </a>
        </div>
      </div>
    </section>
  );
}
