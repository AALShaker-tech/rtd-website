"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { conciergeUrl } from "@/lib/site";

export default function FleetPage() {
  const { t, pick } = useI18n();
  return (
    <section className="bg-ivory py-20 text-charcoal">
      <div className="luxe-container">
        <div className="accent-rule mb-6" />
        <h1 className="font-serif text-4xl font-semibold">{pick(t.fleet.title)}</h1>
        <p className="mt-4 max-w-2xl text-charcoal/70">{pick(t.fleet.intro)}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.fleet.classes.map((c, i) => (
            <div key={i} className="luxe-card p-7">
              <h2 className="text-xl font-semibold">{pick(c.name)}</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{pick(c.body)}</p>
            </div>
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
