"use client";

import { useI18n } from "@/i18n/I18nProvider";

export default function AboutPage() {
  const { t, pick } = useI18n();
  return (
    <section className="bg-ivory py-20 text-charcoal">
      <div className="luxe-container max-w-3xl">
        <div className="accent-rule mb-6" />
        <h1 className="font-serif text-4xl font-semibold">{pick(t.about.title)}</h1>
        {t.about.body.map((p, i) => (
          <p key={i} className="mt-6 leading-relaxed text-charcoal/80">
            {pick(p)}
          </p>
        ))}
      </div>
    </section>
  );
}
