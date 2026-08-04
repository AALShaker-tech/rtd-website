"use client";

/* eslint-disable @next/next/no-img-element -- placeholder SVGs swap for real
 * photography; plain <img> keeps the swap free of next/image sizing config. */

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { conciergeUrl } from "@/lib/site";
import { FLEET_CLASSES } from "@/content/fleet";

export default function FleetPage() {
  const { t, pick, dir } = useI18n();
  const forwardArrow = dir === "rtl" ? "←" : "→";
  return (
    <section className="bg-ivory py-20 text-charcoal">
      <div className="luxe-container">
        <div className="accent-rule mb-6" />
        <h1 className="font-serif text-4xl font-semibold">{pick(t.fleet.title)}</h1>
        <p className="mt-4 max-w-2xl text-charcoal/70">{pick(t.fleet.intro)}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {FLEET_CLASSES.map((c) => (
            <Link key={c.slug} href={`/fleet/${c.slug}`} className="luxe-card group overflow-hidden transition hover:shadow-luxe">
              <img src={c.heroImage} alt={pick(c.name)} className="aspect-video w-full object-cover" />
              <div className="p-7">
                <h2 className="text-xl font-semibold">{pick(c.name)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{pick(c.summary)}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-teal-dark transition group-hover:text-teal">
                  {pick(t.fleetClass.viewClass)} {forwardArrow}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href={conciergeUrl("/journey")} className="btn-accent">
            {pick(t.nav.book)}
          </a>
        </div>
      </div>
    </section>
  );
}
