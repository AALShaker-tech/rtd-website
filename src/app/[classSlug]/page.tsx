import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { vehicleClasses, classBySlug, classContent as cc } from "@/content/classes";
import { chrome } from "@/content/chrome";
import { getT } from "@/i18n/server";
import { site, telHref } from "@/config/site";
import { WaveDivider } from "@/components/WaveDivider";
import { Reveal } from "@/components/Reveal";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Carousel } from "@/components/Carousel";

export const dynamicParams = false;

export function generateStaticParams() {
  return vehicleClasses.map((c) => ({ classSlug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ classSlug: string }> }): Promise<Metadata> {
  const cls = classBySlug((await params).classSlug);
  if (!cls) return {};
  const { t } = await getT();
  return { title: t(cls.name), description: t(cls.tagline) };
}

export default async function ClassPage({ params }: { params: Promise<{ classSlug: string }> }) {
  const cls = classBySlug((await params).classSlug);
  if (!cls) notFound();
  const { t } = await getT();

  return (
    <>
      {/* Dark hero */}
      <section className="relative flex min-h-[70svh] items-end">
        <Image src={cls.hero} alt={t(cls.name)} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
        <div className="container-site relative pb-24">
          <h1 className="h-display text-5xl sm:text-7xl">{t(cls.name)}</h1>
          <p className="mt-4 max-w-lg text-lg text-white/80">{t(cls.tagline)}</p>
          <a href="#features" className="btn-pill mt-8">
            {t(cc.featuresAnchor)} ↓
          </a>
        </div>
        <WaveDivider variant="arc" fill="var(--bg-black)" className="absolute inset-x-0 -bottom-px" />
      </section>

      {/* Intro */}
      <section className="bg-night py-16">
        <div className="container-site">
          <Reveal>
            <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-white/75">{t(cls.intro)}</p>
          </Reveal>
        </div>
      </section>

      {/* Features grid */}
      <section id="features" className="bg-night py-16 scroll-mt-24">
        <div className="container-site">
          <Reveal>
            <span className="eyebrow">{t(cc.featuresEyebrow)}</span>
            <p className="mt-3 text-sm text-white/50">
              {cls.passengers} {t(cc.passengersLabel)}
            </p>
          </Reveal>
          <div className="mt-10">
            <FeatureGrid features={cls.features.map(t)} />
          </div>
        </div>
      </section>

      {/* Gallery carousel */}
      <section className="bg-night py-16">
        <div className="container-site">
          <Reveal>
            <h2 className="h-display mb-10 text-center text-3xl">{t(cc.galleryTitle)}</h2>
          </Reveal>
          <Carousel images={cls.gallery} altBase={`${t(cls.name)} — ${t(cc.galleryTitle)}`} />
        </div>
      </section>

      {/* Closing CTA band */}
      <section className="bg-night py-20">
        <div className="container-site text-center">
          <Reveal>
            <h2 className="h-display text-3xl sm:text-4xl">{t(cc.closing)}</h2>
            <a href={telHref} className="btn-pill mt-8" dir="ltr">
              {site.phoneDisplay}
            </a>
            <p className="mt-4 text-sm text-white/50">{t(chrome.ctaCall)}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
