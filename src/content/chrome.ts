/** PLACEHOLDER COPY — نصوص مؤقتة تُستبدل بالنصوص النهائية من العميل. */
import type { L } from "./locale";

export interface NavLink {
  href: string;
  label: L;
}

export const nav: NavLink[] = [
  { href: "/", label: { ar: "الرئيسية", en: "Home" } },
  { href: "/executive", label: { ar: "الفئة التنفيذية", en: "Executive" } },
  { href: "/royal", label: { ar: "فئة رويال", en: "Royal" } },
  { href: "/classic", label: { ar: "الفئة الكلاسيكية", en: "Classic" } },
  { href: "/trips", label: { ar: "الرحلات والأسعار", en: "Trips" } },
  { href: "/about", label: { ar: "من نحن", en: "About" } },
  { href: "/blog", label: { ar: "المدونة", en: "Blog" } },
];

export const chrome = {
  ctaCall: { ar: "اتصل بنا", en: "Call us" },
  ctaBook: { ar: "احجز رحلتك", en: "Book your trip" },
  whatsappLabel: { ar: "تواصل معنا عبر واتساب", en: "Chat with us on WhatsApp" },
  privacyLink: { ar: "سياسة الخصوصية", en: "Privacy policy" },
  footerTagline: {
    ar: "تنقّل فاخر بسائق خاص — راحتك وخصوصيتك أولويتنا.",
    en: "Chauffeured luxury transport — your comfort and privacy first.",
  },
  cookieText: {
    ar: "نستخدم ملفات تعريف الارتباط لتحسين تجربتك في الموقع.",
    en: "We use cookies to improve your experience.",
  },
  appBadgeTop: { ar: "حمّل التطبيق من", en: "Download on the" },
  appBadgeBottom: { ar: "App Store", en: "App Store" },
  cookieConfirm: { ar: "موافق", en: "OK" },
  rights: { ar: "جميع الحقوق محفوظة.", en: "All rights reserved." },
} satisfies Record<string, L>;
