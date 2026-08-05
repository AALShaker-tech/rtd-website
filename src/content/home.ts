/** Home page copy. */
import type { L } from "./locale";

export const home = {
  hero: {
    headline: { ar: "هنا تتجسد الرفاهية في التنقل", en: "Where luxury takes the wheel" },
    subline: {
      ar: "أسطول سيارات فاخرة بسائقين محترفين — على مدار الساعة.",
      en: "A fleet of luxury vans with professional chauffeurs — around the clock.",
    },
    cta: { ar: "احجز الآن عبر الاتصال", en: "Book now by phone" },
    announcementBadge: { ar: "جديد", en: "New" },
    announcement: { ar: "خدمة من الباب للباب — احجز الآن", en: "Door-to-door service — book now" },
    image: "/images/hero-home.webp",
    imageAlt: {
      ar: "فان رتد الفاخرة ليلاً بإضاءة أمامية مضيئة",
      en: "RTD luxury van at dusk with headlights on",
    },
  },
  fleet: {
    eyebrow: { ar: "أسطولنا", en: "Our fleet" },
    title: { ar: "فئات صُمّمت حول راحتك", en: "Classes designed around your comfort" },
    more: { ar: "اكتشف المزيد", en: "Learn more" },
  },
  pricing: {
    eyebrow: { ar: "الأسعار", en: "Pricing" },
    title: { ar: "باقات واضحة، بدون مفاجآت", en: "Clear packages, no surprises" },
    currency: { ar: "ر.س", en: "SAR" },
    popular: { ar: "الأكثر طلباً", en: "Popular" },
  },
  contact: {
    title: { ar: "تواصل الشركات والفعاليات", en: "Corporate & events contact" },
    subline: {
      ar: "أخبرنا عن احتياجك وسيتواصل معك فريقنا خلال يوم عمل واحد.",
      en: "Tell us what you need and our team will reply within one business day.",
    },
    name: { ar: "الاسم الكامل", en: "Full name" },
    email: { ar: "البريد الإلكتروني", en: "Email" },
    mobile: { ar: "رقم الجوال", en: "Mobile number" },
    company: { ar: "اسم الشركة", en: "Company" },
    message: { ar: "تفاصيل الطلب", en: "Your message" },
    submit: { ar: "إرسال الطلب", en: "Send request" },
    sending: { ar: "جارٍ الإرسال…", en: "Sending…" },
    success: { ar: "استلمنا طلبك، وسنتواصل معك قريباً.", en: "Request received — we'll be in touch soon." },
    error: { ar: "تعذّر الإرسال. حاول مرة أخرى أو اتصل بنا مباشرة.", en: "Couldn't send. Try again or call us." },
    spamNote: {
      ar: "هذا النموذج محمي من الرسائل المزعجة، ولا تُستخدم بياناتك إلا للرد على طلبك.",
      en: "This form is spam-protected; your data is used only to answer your request.",
    },
  },
  map: {
    eyebrow: { ar: "موقعنا", en: "Find us" },
    title: { ar: "نخدمك في جميع أنحاء المملكة", en: "Serving you across the Kingdom" },
    cardTitle: { ar: "رتد للنقل الفاخر", en: "RTD Luxury Transport" },
    cardAddress: { ar: "الرياض، المملكة العربية السعودية", en: "Riyadh, Saudi Arabia" },
  },
} as const;
