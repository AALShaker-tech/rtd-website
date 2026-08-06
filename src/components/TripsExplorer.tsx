"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { trips, tripCategories, tripsContent as tc, type TripCategory } from "@/content/trips";
import { classBySlug } from "@/content/classes";
import { home } from "@/content/home";
import { useI18n } from "@/i18n/I18nProvider";
import { telHref } from "@/config/site";

type Sort = "price-asc" | "price-desc" | "name";

const MAX_PRICE = Math.max(...trips.map((x) => x.price));
const PASSENGER_OPTIONS = [...new Set(trips.map((x) => x.passengers))].sort((a, b) => a - b);

export function TripsExplorer() {
  const router = useRouter();
  const params = useSearchParams();
  const { t } = useI18n();

  const [q, setQ] = useState(params.get("q") ?? "");
  const [maxPrice, setMaxPrice] = useState(Number(params.get("max")) || MAX_PRICE);
  const [category, setCategory] = useState<TripCategory | "">((params.get("cat") as TripCategory) ?? "");
  const [passengers, setPassengers] = useState<number[]>(
    (params.get("pax") ?? "").split(",").map(Number).filter(Boolean),
  );
  const [sort, setSort] = useState<Sort>((params.get("sort") as Sort) || "price-asc");

  // Reflect active filters in the URL so views are shareable.
  const syncUrl = (next: { q?: string; max?: number; cat?: string; pax?: number[]; sort?: Sort }) => {
    const p = new URLSearchParams();
    const nq = next.q ?? q;
    const nmax = next.max ?? maxPrice;
    const ncat = next.cat ?? category;
    const npax = next.pax ?? passengers;
    const nsort = next.sort ?? sort;
    if (nq) p.set("q", nq);
    if (nmax < MAX_PRICE) p.set("max", String(nmax));
    if (ncat) p.set("cat", ncat);
    if (npax.length) p.set("pax", npax.join(","));
    if (nsort !== "price-asc") p.set("sort", nsort);
    router.replace(`/trips${p.size ? `?${p}` : ""}`, { scroll: false });
  };

  const catCount = (cat: TripCategory) => trips.filter((x) => x.category === cat).length;
  const paxCount = (n: number) => trips.filter((x) => x.passengers === n).length;

  const results = useMemo(() => {
    const list = trips.filter(
      (x) =>
        x.price <= maxPrice &&
        (!category || x.category === category) &&
        (!passengers.length || passengers.includes(x.passengers)) &&
        (!q || t(x.title).includes(q) || x.title.en.toLowerCase().includes(q.toLowerCase())),
    );
    return list.sort((a, b) =>
      sort === "price-asc" ? a.price - b.price
      : sort === "price-desc" ? b.price - a.price
      : t(a.title).localeCompare(t(b.title), "ar"),
    );
  }, [q, maxPrice, category, passengers, sort, t]);

  const currency = t(home.pricing.currency);

  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
      {/* Sidebar filter card */}
      <aside className="h-fit rounded-3xl bg-[#E7EDF2] p-6" aria-label="تصفية الرحلات">
        <div className="relative">
          <label htmlFor="trip-search" className="sr-only">{t(tc.search)}</label>
          <input
            id="trip-search"
            value={q}
            onChange={(e) => { setQ(e.target.value); syncUrl({ q: e.target.value }); }}
            placeholder={t(tc.search)}
            className="w-full rounded-full border border-charcoal/15 bg-white px-5 py-3 text-sm text-charcoal placeholder:text-charcoal/40"
          />
          {q && (
            <button
              type="button"
              aria-label={t(tc.clearSearch)}
              onClick={() => { setQ(""); syncUrl({ q: "" }); }}
              className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full px-2 text-charcoal/50 hover:text-charcoal"
            >
              ✕
            </button>
          )}
        </div>

        <div className="mt-6">
          <label htmlFor="trip-max" className="flex justify-between text-sm font-medium text-charcoal">
            <span>{t(tc.maxPrice)}</span>
            <span dir="ltr">{maxPrice} {currency}</span>
          </label>
          <input
            id="trip-max"
            type="range"
            min={0}
            max={MAX_PRICE}
            step={50}
            value={maxPrice}
            onChange={(e) => { const v = Number(e.target.value); setMaxPrice(v); syncUrl({ max: v }); }}
            className="mt-2 w-full accent-charcoal"
          />
        </div>

        <div className="mt-6">
          <label htmlFor="trip-cat" className="text-sm font-medium text-charcoal">{t(tc.category)}</label>
          <select
            id="trip-cat"
            value={category}
            onChange={(e) => { const v = e.target.value as TripCategory | ""; setCategory(v); syncUrl({ cat: v }); }}
            className="mt-2 w-full rounded-full border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal"
          >
            <option value="">{t(tc.allCategories)} ({trips.length})</option>
            {(Object.keys(tripCategories) as TripCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {t(tripCategories[cat])} ({catCount(cat)})
              </option>
            ))}
          </select>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-charcoal">{t(tc.passengersFilter)}</legend>
          <div className="mt-2 space-y-2">
            {PASSENGER_OPTIONS.map((n) => (
              <label key={n} className="flex items-center gap-2 text-sm text-charcoal">
                <input
                  type="checkbox"
                  checked={passengers.includes(n)}
                  onChange={(e) => {
                    const next = e.target.checked ? [...passengers, n] : passengers.filter((x) => x !== n);
                    setPassengers(next);
                    syncUrl({ pax: next });
                  }}
                  className="h-4 w-4 accent-charcoal"
                />
                {n} ({paxCount(n)})
              </label>
            ))}
          </div>
        </fieldset>
      </aside>

      <div>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-sm text-charcoal/60">{results.length} {t(tc.results)}</p>
          <div>
            <label htmlFor="trip-sort" className="me-2 text-sm text-charcoal/70">{t(tc.sortBy)}</label>
            <select
              id="trip-sort"
              value={sort}
              onChange={(e) => { const v = e.target.value as Sort; setSort(v); syncUrl({ sort: v }); }}
              className="rounded-full border border-charcoal/15 bg-white px-4 py-2 text-sm text-charcoal"
            >
              <option value="price-asc">{t(tc.sortPriceAsc)}</option>
              <option value="price-desc">{t(tc.sortPriceDesc)}</option>
              <option value="name">{t(tc.sortName)}</option>
            </select>
          </div>
        </div>

        {results.length === 0 ? (
          <p className="rounded-3xl bg-[#E7EDF2] p-10 text-center text-charcoal/70">{t(tc.empty)}</p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {results.map((trip) => {
              const cls = classBySlug(trip.classSlug);
              return (
                <li key={trip.id} className="overflow-hidden rounded-3xl bg-white shadow-sm">
                  <div className="relative aspect-[16/10]">
                    <Image src={trip.image} alt={t(trip.title)} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
                  </div>
                  <div className="p-6 text-charcoal">
                    <h3 className="text-lg font-bold">{t(trip.title)}</h3>
                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between border-b border-charcoal/10 pb-2">
                        <dt className="opacity-60">{t(tc.priceLabel)}</dt>
                        <dd className="font-semibold" dir="ltr">{trip.price} {currency}</dd>
                      </div>
                      <div className="flex justify-between border-b border-charcoal/10 pb-2">
                        <dt className="opacity-60">{t(tc.waitingLabel)}</dt>
                        <dd className="font-semibold" dir="ltr">
                          {trip.waitingPer30Min ? `${trip.waitingPer30Min} ${currency}` : t(tc.free)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="opacity-60">{t(tc.classLabel)}</dt>
                        <dd className="font-semibold">{cls ? t(cls.name) : trip.classSlug}</dd>
                      </div>
                    </dl>
                    <a href={telHref} className="btn-pill-solid mt-5 w-full text-center">
                      {t(tc.bookCall)}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
