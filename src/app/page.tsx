"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { conciergeUrl } from "@/lib/site";

export default function HomePage() {
  const { t, pick } = useI18n();

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal-gradient">
        <div className="absolute inset-0 bg-hero-glow" aria-hidden />
        <div className="luxe-container relative py-24 text-center md:py-36">
          <a
            href={conciergeUrl("/journey")}
            className="mb-8 inline-block rounded-full border border-teal/40 bg-teal/10 px-5 py-2 text-xs font-semibold text-teal-light"
          >
            {pick(t.home.newBadge)}
          </a>
          <h1 className="mx-auto max-w-3xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
            {pick(t.home.heroTitle)}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            {pick(t.home.heroSubtitle)}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={conciergeUrl("/journey")} className="btn-accent">
              {pick(t.home.heroCta)}
            </a>
            <Link href="/fleet" className="btn-outline">
              {pick(t.home.heroSecondary)}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 text-charcoal">
        <div className="luxe-container">
          <div className="accent-rule mb-6" />
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">{pick(t.home.pillars.title)}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.home.pillars.items.map((item, i) => (
              <div key={i} className="luxe-card p-7">
                <h3 className="text-lg font-semibold text-charcoal">{pick(item.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{pick(item.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal-gradient py-20">
        <div className="luxe-container text-center">
          <h2 className="font-serif text-3xl font-semibold text-teal-light md:text-4xl">{pick(t.home.ctaBand.title)}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">{pick(t.home.ctaBand.body)}</p>
          <a href={conciergeUrl("/journey")} className="btn-accent mt-8">
            {pick(t.nav.book)}
          </a>
        </div>
      </section>
    </>
  );
}
