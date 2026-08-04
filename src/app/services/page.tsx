"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { conciergeUrl } from "@/lib/site";

export default function ServicesPage() {
  const { t, pick } = useI18n();
  return (
    <section className="bg-ivory py-20 text-charcoal">
      <div className="luxe-container">
        <div className="accent-rule mb-6" />
        <h1 className="font-serif text-4xl font-semibold">{pick(t.services.title)}</h1>
        <p className="mt-4 max-w-2xl text-charcoal/70">{pick(t.services.intro)}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, i) => (
            <div key={i} className="luxe-card p-7">
              <h2 className="text-lg font-semibold">{pick(item.title)}</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{pick(item.body)}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-charcoal-gradient p-8 text-center md:p-10">
          <p className="mx-auto max-w-xl text-white/80">{pick(t.services.packagesNote)}</p>
          <a href={conciergeUrl("/packages")} className="btn-accent mt-6">
            {pick(t.services.packagesCta)}
          </a>
        </div>
      </div>
    </section>
  );
}
