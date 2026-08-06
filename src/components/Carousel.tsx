"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { classContent } from "@/content/classes";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Interior gallery: scroll-snap slides with peeking neighbours, arrow + dot
 * controls, native swipe, keyboard arrows, and a live-region slide label.
 * scrollIntoView keeps the logic direction-agnostic under RTL.
 */
export function Carousel({ images, altBase }: { images: string[]; altBase: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { t } = useI18n();

  useEffect(() => {
    const slides = Array.from(track.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setIndex(slides.indexOf(e.target));
        }
      },
      { root: track.current, threshold: 0.6 },
    );
    slides.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const clamped = Math.max(0, Math.min(images.length - 1, i));
    track.current?.children[clamped]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const label = t(classContent.slideLabel)
    .replace("{x}", String(index + 1))
    .replace("{y}", String(images.length));

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={altBase}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          // RTL: right arrow = previous slide
          goTo(e.key === "ArrowRight" ? index - 1 : index + 1);
        }
      }}
    >
      <div
        ref={track}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <div key={src} className="relative aspect-[16/10] w-[85%] shrink-0 snap-center overflow-hidden rounded-3xl sm:w-[70%]">
            <Image
              src={src}
              alt={`${altBase} — ${i + 1}`}
              fill
              sizes="(max-width: 640px) 85vw, 70vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-6">
        <button type="button" onClick={() => goTo(index + 1)} aria-label="الشريحة التالية" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition hover:border-mint hover:text-mint">
          <span aria-hidden="true">‹</span>
        </button>
        <div className="flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`الشريحة ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 w-2.5 rounded-full transition ${i === index ? "bg-mint" : "bg-white/30 hover:bg-white/60"}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(index - 1)} aria-label="الشريحة السابقة" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition hover:border-mint hover:text-mint">
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <p aria-live="polite" className="mt-2 text-center text-xs text-white/50">
        {label}
      </p>
    </div>
  );
}
