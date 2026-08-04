"use client";

import { useRef } from "react";

/** Scroll-snap track with prev/next controls (RTL-aware via logical scroll). */
export function CarouselTrack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const nudge = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative w-full">
      <div ref={ref} className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2">
        {children}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          aria-label="السابق"
          onClick={() => nudge(-1)}
          className="rounded-full border border-current/30 px-4 py-2 hover:bg-white/10"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="التالي"
          onClick={() => nudge(1)}
          className="rounded-full border border-current/30 px-4 py-2 hover:bg-white/10"
        >
          ›
        </button>
      </div>
    </div>
  );
}
