import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { pricingPlans } from "@/content/pricing";
import { vehicleClasses } from "@/content/classes";
import { getT } from "@/i18n/server";
import { site, telHref } from "@/config/site";
import { WaveDivider } from "@/components/WaveDivider";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { LocationMap } from "@/components/LocationMap";

export default async function HomePage() {
  const { locale, t } = await getT();
  const forward = locale === "ar" ? "←" : "→";
  return (
    <>
      {/* 1 — Hero */}
      <section className="relative flex min-h-[calc(100svh-5rem)] items-center lg:min-h-[calc(100svh-8rem)]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={home.hero.image}
            alt={t(home.hero.imageAlt)}
            fill
            priority
            sizes="100vw"
            className="animate-kenburns object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        <div className="container-site relative py-24">
          <div className="max-w-xl">
            {/* Announcement — the hero's focal CTA → door-to-door booking platform */}
            <div className="animate-hero-in">
            <a
              href={site.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mb-8 inline-flex items-center gap-3 overflow-hidden rounded-full bg-mint px-6 py-3 text-base font-bold text-charcoal animate-glow transition-transform duration-300 hover:scale-105 sm:text-lg"
            >
              <span className="rounded-full bg-charcoal px-3 py-1 text-xs font-bold text-mint sm:text-sm">
                {t(home.hero.announcementBadge)}
              </span>
              {t(home.hero.announcement)}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1.5 rtl:group-hover:-translate-x-1.5 ltr:group-hover:translate-x-1.5">
                {forward}
              </span>
              {/* shimmer sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
            </a>
            </div>
            <h1 className="h-display animate-hero-in text-4xl sm:text-5xl lg:text-6xl" style={{ animationDelay: "120ms" }}>
              {t(home.hero.headline)}
            </h1>
            <p className="mt-5 animate-hero-in text-lg text-white/85" style={{ animationDelay: "240ms" }}>
              {t(home.hero.subline)}
            </p>
            <p className="mt-8 animate-hero-in text-3xl font-bold tracking-widest" style={{ animationDelay: "360ms" }}>
              <span dir="ltr">{site.phoneDisplay}</span>
            </p>
            <div className="animate-hero-in" style={{ animationDelay: "480ms" }}>
              <a href={telHref} className="btn-pill mt-6">
                {t(home.hero.cta)}
              </a>
            </div>
          </div>
        </div>
        <WaveDivider
          variant="s-curve"
          fill="var(--bg-black)"
          stroke="var(--accent-mint)"
          className="absolute inset-x-0 -bottom-px"
        />
      </section>

      {/* 2 — Fleet showcase */}
      <section className="bg-night py-20 sm:py-28">
        <div className="container-site text-center">
          <Reveal>
            <span className="eyebrow">{t(home.fleet.eyebrow)}</span>
            <h2 className="h-display mt-4 text-3xl sm:text-4xl">{t(home.fleet.title)}</h2>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {vehicleClasses.map((cls, i) => (
              <Reveal key={cls.slug} delay={i * 0.15} className={i === 1 ? "md:-translate-y-8" : ""}>
                <div className="overflow-hidden rounded-3xl bg-charcoal">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={cls.card}
                      alt={t(cls.name)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold">{t(cls.name)}</h3>
                    <p className="mt-2 text-sm text-white/60">{t(cls.tagline)}</p>
                    <Link href={`/${cls.slug}`} className="btn-pill mt-5 !px-6 !py-2 text-xs">
                      {t(home.fleet.more)}
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Pricing */}
      <section className="bg-night pb-24">
        <div className="container-site">
          <Reveal className="text-center">
            <span className="eyebrow">{t(home.pricing.eyebrow)}</span>
            <h2 className="h-display mt-4 text-3xl sm:text-4xl">{t(home.pricing.title)}</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pricingPlans.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 0.1} className={i % 2 === 1 ? "lg:translate-y-8" : ""}>
                <div className="relative flex h-full flex-col rounded-3xl bg-[#0B0B0B] p-7 ring-1 ring-white/10">
                  {plan.popular && (
                    <span className="absolute -top-3 start-6 rounded-full bg-mint px-4 py-1 text-xs font-bold text-charcoal">
                      {t(home.pricing.popular)}
                    </span>
                  )}
                  <h3 className="text-lg font-bold">{t(plan.title)}</h3>
                  <p className="mt-2 text-sm text-white/55">{t(plan.description)}</p>
                  <p className="mt-6">
                    <span className="text-5xl font-bold" dir="ltr">{plan.price}</span>
                    <span className="ms-2 text-sm text-white/60">{t(home.pricing.currency)}</span>
                  </p>
                  <p className="text-xs text-white/45">{t(plan.unit)}</p>
                  <hr className="my-5 border-white/10" />
                  <ul className="space-y-3 text-sm text-white/80">
                    {plan.amenities.map((a) => (
                      <li key={a.en} className="flex items-center gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-mint text-[10px] text-mint" aria-hidden="true">
                          ✓
                        </span>
                        {t(a)}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Corporate contact */}
      <section className="bg-night pb-24">
        <div className="container-site">
          <Reveal className="text-center">
            <h2 className="h-display text-3xl sm:text-4xl">{t(home.contact.title)}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/65">{t(home.contact.subline)}</p>
          </Reveal>
          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 5 — Map */}
      <WaveDivider variant="arc" fill="var(--bg-black)" flip className="bg-night" stroke="var(--accent-mint)" />
      <section className="bg-night pb-10">
        <div className="container-site">
          <Reveal className="text-center">
            <span className="eyebrow">{t(home.map.eyebrow)}</span>
            <h2 className="h-display mt-4 text-3xl sm:text-4xl">{t(home.map.title)}</h2>
          </Reveal>
          <div className="mt-12">
            <LocationMap />
          </div>
        </div>
      </section>
    </>
  );
}
