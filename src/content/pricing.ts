/**
 * PLACEHOLDER PRICING — أسعار مؤقتة للعرض فقط، ليست أسعاراً نهائية.
 * The client supplies real figures later; edit this file only.
 */
import type { L } from "./locale";

export interface PricingPlan {
  id: string;
  title: L;
  description: L;
  price: number; // PLACEHOLDER figure
  unit: L;
  popular?: boolean;
  amenities: L[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "airport",
    title: { ar: "توصيل المطار", en: "Airport transfer" },
    description: { ar: "استقبال أو توديع من وإلى المطار.", en: "Pickup or drop-off at the airport." },
    price: 300,
    unit: { ar: "للمشوار", en: "per ride" },
    amenities: [
      { ar: "استقبال بلوحة ترحيبية", en: "Meet & greet board" },
      { ar: "مياه وباقة ضيافة", en: "Water & refreshments" },
      { ar: "متابعة موعد الرحلة", en: "Flight tracking" },
      { ar: "مساعدة في الأمتعة", en: "Luggage assistance" },
    ],
  },
  {
    id: "half-day",
    title: { ar: "نصف يوم", en: "Half day" },
    description: { ar: "خمس ساعات متصلة داخل المدينة بسائق خاص.", en: "Five consecutive in-city hours with a chauffeur." },
    price: 700,
    unit: { ar: "٥ ساعات", en: "5 hours" },
    popular: true,
    amenities: [
      { ar: "سائق محترف طوال المدة", en: "Dedicated chauffeur" },
      { ar: "وقود ومواقف مشمولة", en: "Fuel & parking included" },
      { ar: "تعدد نقاط التوقف", en: "Multiple stops" },
      { ar: "إنترنت داخل المركبة", en: "Onboard Wi-Fi" },
    ],
  },
  {
    id: "full-day",
    title: { ar: "يوم كامل", en: "Full day" },
    description: { ar: "عشر ساعات لتنقلاتك واجتماعاتك ومناسباتك.", en: "Ten hours for meetings, errands and events." },
    price: 1200,
    unit: { ar: "١٠ ساعات", en: "10 hours" },
    amenities: [
      { ar: "سائق محترف طوال المدة", en: "Dedicated chauffeur" },
      { ar: "مرونة كاملة في المسار", en: "Fully flexible itinerary" },
      { ar: "ضيافة مميزة", en: "Premium refreshments" },
      { ar: "إنترنت داخل المركبة", en: "Onboard Wi-Fi" },
    ],
  },
  {
    id: "intercity",
    title: { ar: "بين المدن", en: "Intercity" },
    description: { ar: "رحلات ذهاب بين المدن الرئيسية.", en: "One-way trips between major cities." },
    price: 1800,
    unit: { ar: "اتجاه واحد", en: "one way" },
    amenities: [
      { ar: "مركبة حديثة مجهزة للسفر", en: "Road-trip-ready vehicle" },
      { ar: "استراحات حسب رغبتك", en: "Breaks on request" },
      { ar: "ضيافة كاملة", en: "Full refreshments" },
      { ar: "تأمين شامل", en: "Comprehensive insurance" },
    ],
  },
];
