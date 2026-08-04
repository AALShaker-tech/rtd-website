"use client";

/* eslint-disable @next/next/no-img-element -- placeholder SVGs swap for real
 * photography; plain <img> keeps the swap free of next/image sizing config. */

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { conciergeUrl } from "@/lib/site";
import type { FleetClass } from "@/content/fleet";

export function FleetClassView({ cls }: { cls: FleetClass }) {
  const { t, pick, dir } = useI18n();
  const backArrow = dir === "rtl" ? "→" : "←";

  return (
    <>
      <section className="bg-charcoal-gradient py-16 md:py-20">
        <div className="luxe-container">
          <Link href="/fleet" className="text-sm text-teal-light/80 transition hover:text-teal-light">
            {backArrow} {pick(t.nav.fleet)}
          </Link>
          <h1 className="mt-4 font-serif text-5xl font-semibold text-teal-light md:text-6xl">{pick(cls.headline)}</h1>
          <p className="mt-3 max-w-2xl text-white/70">{pick(cls.summary)}</p>
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
            <img src={cls.heroImage} alt={pick(cls.name)} className="aspect-video w-full object-contain" />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 text-charcoal md:py-20">
        <div className="luxe-container">
          <div className="accent-rule mb-6" />
          <h2 className="font-serif text-3xl font-semibold md:text-4xl">{pick(cls.listHeadline)}</h2>
          <p className="mt-2 text-charcoal/60">{pick(cls.tagline)}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cls.features.map((feature, i) => (
              <li key={i} className="luxe-card flex items-center gap-3 p-5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-teal" aria-hidden />
                <span className="text-sm font-medium">{pick(feature)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal-gradient py-16 md:py-20">
        <div className="luxe-container">
          <h2 className="font-serif text-2xl font-semibold text-teal-light md:text-3xl">{pick(t.fleetClass.gallery)}</h2>
          <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4">
            {cls.carousel.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${pick(cls.name)} — ${i + 1}`}
                className="aspect-video w-72 shrink-0 snap-start rounded-xl border border-white/10 object-cover md:w-96"
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href={conciergeUrl("/journey")} className="btn-accent">
              {pick(t.fleetClass.bookThisClass)}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
