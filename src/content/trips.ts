/**
 * PLACEHOLDER TRIPS — أسعار ورسوم مؤقتة للعرض فقط.
 * 3 classes × 3 trip types. Edit here only; the /trips page renders this file.
 */
import type { L } from "./locale";
import type { ClassSlug } from "./classes";

export type TripCategory = "airport" | "fullday" | "intercity";

export interface Trip {
  id: string;
  title: L;
  classSlug: ClassSlug;
  category: TripCategory;
  price: number; // PLACEHOLDER, SAR
  waitingPer30Min: number; // PLACEHOLDER, SAR
  passengers: number;
  image: string;
}

export const tripCategories: Record<TripCategory, L> = {
  airport: { ar: "توصيل المطار", en: "Airport transfer" },
  fullday: { ar: "يوم كامل داخل المدينة", en: "Full day in-city" },
  intercity: { ar: "بين المدن — اتجاه واحد", en: "Intercity one-way" },
};

// Each trip has its own photo, keyed by trip id: airport trips show
// arrival/exterior shots, full-day trips the cabin, intercity the open road.
const img = (id: string) => `/images/trip-${id}.webp`;

export const trips: Trip[] = [
  { id: "airport-classic", title: { ar: "توصيل المطار — كلاسيك", en: "Airport — Classic" }, classSlug: "classic", category: "airport", price: 250, waitingPer30Min: 40, passengers: 10, image: img("airport-classic") },
  { id: "airport-executive", title: { ar: "توصيل المطار — تنفيذية", en: "Airport — Executive" }, classSlug: "executive", category: "airport", price: 350, waitingPer30Min: 60, passengers: 7, image: img("airport-executive") },
  { id: "airport-royal", title: { ar: "توصيل المطار — رويال", en: "Airport — Royal" }, classSlug: "royal", category: "airport", price: 550, waitingPer30Min: 90, passengers: 4, image: img("airport-royal") },
  { id: "fullday-classic", title: { ar: "يوم كامل — كلاسيك", en: "Full day — Classic" }, classSlug: "classic", category: "fullday", price: 900, waitingPer30Min: 0, passengers: 10, image: img("fullday-classic") },
  { id: "fullday-executive", title: { ar: "يوم كامل — تنفيذية", en: "Full day — Executive" }, classSlug: "executive", category: "fullday", price: 1200, waitingPer30Min: 0, passengers: 7, image: img("fullday-executive") },
  { id: "fullday-royal", title: { ar: "يوم كامل — رويال", en: "Full day — Royal" }, classSlug: "royal", category: "fullday", price: 1900, waitingPer30Min: 0, passengers: 4, image: img("fullday-royal") },
  { id: "intercity-classic", title: { ar: "بين المدن — كلاسيك", en: "Intercity — Classic" }, classSlug: "classic", category: "intercity", price: 1500, waitingPer30Min: 40, passengers: 10, image: img("intercity-classic") },
  { id: "intercity-executive", title: { ar: "بين المدن — تنفيذية", en: "Intercity — Executive" }, classSlug: "executive", category: "intercity", price: 1900, waitingPer30Min: 60, passengers: 7, image: img("intercity-executive") },
  { id: "intercity-royal", title: { ar: "بين المدن — رويال", en: "Intercity — Royal" }, classSlug: "royal", category: "intercity", price: 2800, waitingPer30Min: 90, passengers: 4, image: img("intercity-royal") },
];

export const tripsContent = {
  title: { ar: "اختر رحلتك", en: "Pick your trip" },
  search: { ar: "ابحث عن رحلة…", en: "Search trips…" },
  clearSearch: { ar: "مسح البحث", en: "Clear search" },
  maxPrice: { ar: "الحد الأقصى للسعر", en: "Max price" },
  category: { ar: "نوع الرحلة", en: "Trip type" },
  allCategories: { ar: "كل الأنواع", en: "All types" },
  passengersFilter: { ar: "عدد الركاب", en: "Passengers" },
  sortBy: { ar: "ترتيب حسب", en: "Sort by" },
  sortPriceAsc: { ar: "السعر: من الأقل", en: "Price: low to high" },
  sortPriceDesc: { ar: "السعر: من الأعلى", en: "Price: high to low" },
  sortName: { ar: "الاسم", en: "Name" },
  priceLabel: { ar: "السعر", en: "Price" },
  waitingLabel: { ar: "رسوم الانتظار / ٣٠ دقيقة", en: "Waiting fee / 30 min" },
  classLabel: { ar: "الفئة", en: "Class" },
  bookCall: { ar: "احجز الآن — اتصل بنا", en: "Book now — call us" },
  empty: { ar: "لا توجد رحلات تطابق بحثك. جرّب تعديل الفلاتر.", en: "No trips match your filters." },
  results: { ar: "نتيجة", en: "results" },
  free: { ar: "مجاناً", en: "Free" },
} satisfies Record<string, L>;
