/**
 * Global contact + brand config — referenced everywhere, never hard-coded.
 * All values are PLACEHOLDERS until the client supplies the real ones.
 */
export const site = {
  name: "رتد للنقل الفاخر",
  nameEn: "RTD Luxury Transport",
  url: (process.env.NEXT_PUBLIC_APP_URL || "https://rtd.sa").replace(/\/+$/, ""),
  phone: "+966920033899", // unified booking number
  phoneDisplay: "920 033 899",
  whatsapp: "966500000000", // PLACEHOLDER — digits only, country code first
  email: "info@rtd.sa", // PLACEHOLDER
  /** Door-to-door booking platform (separate app). */
  booking: "https://rtd-production-e284.up.railway.app/",
  /** iOS app on the App Store. */
  appStore: "https://apps.apple.com/sa/app/rtd/id6738433294",
  social: {
    instagram: "https://instagram.com/rtd.sa", // PLACEHOLDER
    x: "https://x.com/rtd_sa", // PLACEHOLDER
  },
  /** Riyadh city centre — PLACEHOLDER pin until the office address is confirmed. */
  map: { lng: 46.6753, lat: 24.7136, zoom: 12 },
} as const;

export const telHref = `tel:${site.phone.replace(/\s/g, "")}`;
export const waHref = `https://wa.me/${site.whatsapp}`;
