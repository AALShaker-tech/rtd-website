"use client";

import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { useI18n } from "@/i18n/I18nProvider";

const DARK_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

export function LocationMap() {
  const el = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    let map: import("maplibre-gl").Map | undefined;
    let cancelled = false;

    (async () => {
      const maplibregl = await import("maplibre-gl");
      if (cancelled || !el.current) return;
      const m = new maplibregl.Map({
        container: el.current,
        style: DARK_STYLE,
        center: [site.map.lng, site.map.lat],
        zoom: site.map.zoom,
        attributionControl: { compact: true },
      });
      m.addControl(new maplibregl.NavigationControl({ showCompass: false }));
      new maplibregl.Marker({ color: "#6EC9BE" }).setLngLat([site.map.lng, site.map.lat]).addTo(m);
      map = m;
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="relative h-[28rem] overflow-hidden rounded-3xl">
      <div ref={el} className="h-full w-full" aria-label={t(home.map.cardTitle)} />
      {/* Mint info card overlay */}
      <div className="absolute bottom-5 start-5 max-w-64 rounded-2xl bg-mint p-5 text-charcoal shadow-lg">
        <p className="font-bold">{t(home.map.cardTitle)}</p>
        <p className="mt-1 text-sm opacity-80">{t(home.map.cardAddress)}</p>
        <p className="mt-2 text-sm font-semibold" dir="ltr">
          {site.phoneDisplay}
        </p>
      </div>
    </div>
  );
}
