/** Vehicle classes — copy, features and image slots. */
import type { L } from "./locale";

export type ClassSlug = "executive" | "royal" | "classic";

export interface VehicleClass {
  slug: ClassSlug;
  name: L;
  tagline: L;
  intro: L;
  passengers: number; // PLACEHOLDER
  features: L[]; // rendered as the 3-column features grid
  card: string;
  hero: string;
  gallery: string[]; // 6 slides
}

const gallery = (slug: ClassSlug) =>
  [1, 2, 3, 4, 5, 6].map((n) => `/images/gallery-${slug}-${n}.webp`);

export const vehicleClasses: VehicleClass[] = [
  {
    slug: "executive",
    name: { ar: "الفئة التنفيذية", en: "Executive" },
    tagline: { ar: "مكتبك المتنقل بين الاجتماعات.", en: "Your office between meetings." },
    intro: {
      ar: "صُمّمت الفئة التنفيذية لرجال الأعمال: مقاعد واسعة، هدوء تام، واتصال دائم لتصل إلى اجتماعك مرتاحاً وجاهزاً.",
      en: "Built for business: spacious seating, quiet cabin, always connected.",
    },
    passengers: 7,
    features: [
      { ar: "مقاعد جلدية تنفيذية", en: "Executive leather seats" },
      { ar: "إنترنت فائق السرعة", en: "High-speed Wi-Fi" },
      { ar: "طاولات عمل قابلة للطي", en: "Folding work tables" },
      { ar: "عزل صوتي متقدم", en: "Advanced sound insulation" },
      { ar: "منافذ شحن لكل مقعد", en: "Charging at every seat" },
      { ar: "إضاءة محيطية هادئة", en: "Calm ambient lighting" },
      { ar: "تحكم مستقل بالتكييف", en: "Individual climate control" },
      { ar: "ثلاجة مشروبات", en: "Beverage fridge" },
      { ar: "خصوصية زجاج معتم", en: "Tinted-glass privacy" },
    ],
    card: "/images/card-executive.webp",
    hero: "/images/hero-executive.webp",
    gallery: gallery("executive"),
  },
  {
    slug: "royal",
    name: { ar: "فئة رويال", en: "Royal" },
    tagline: { ar: "أعلى درجات الفخامة والخصوصية.", en: "The highest tier of luxury and privacy." },
    intro: {
      ar: "فئة رويال هي جناح خاص على عجلات: مقاعد آسرة بوضعية الاستلقاء، شاشات ترفيه، وضيافة تليق بكبار الشخصيات.",
      en: "A private suite on wheels: reclining captain seats, entertainment, VIP hospitality.",
    },
    passengers: 4,
    features: [
      { ar: "مقاعد كابتن بوضعية استلقاء", en: "Reclining captain seats" },
      { ar: "قاطع خصوصية عن السائق", en: "Chauffeur privacy partition" },
      { ar: "شاشة ترفيه كبيرة", en: "Large entertainment screen" },
      { ar: "نظام صوتي محيطي", en: "Surround sound" },
      { ar: "ضيافة كبار الشخصيات", en: "VIP refreshments" },
      { ar: "سقف نجوم مضيء", en: "Starlight headliner" },
      { ar: "ستائر كهربائية", en: "Electric curtains" },
      { ar: "مساحة أمتعة فاخرة", en: "Generous luggage space" },
      { ar: "خدمة سائق مخصص", en: "Dedicated chauffeur service" },
    ],
    card: "/images/card-royal.webp",
    hero: "/images/hero-royal.webp",
    gallery: gallery("royal"),
  },
  {
    slug: "classic",
    name: { ar: "الفئة الكلاسيكية", en: "Classic" },
    tagline: { ar: "راحة عائلية بمستوى فاخر.", en: "Family comfort at a luxury standard." },
    intro: {
      ar: "الخيار الأمثل للعائلات والمجموعات: مساحة رحبة لعشرة ركاب مع أمتعتهم، وتجهيزات تجعل المشوار الطويل قصيراً.",
      en: "Ideal for families and groups: room for ten with luggage.",
    },
    passengers: 10,
    features: [
      { ar: "عشرة مقاعد مريحة", en: "Ten comfortable seats" },
      { ar: "مساحة أمتعة واسعة", en: "Large luggage capacity" },
      { ar: "تكييف خلفي مستقل", en: "Independent rear A/C" },
      { ar: "مقاعد أطفال عند الطلب", en: "Child seats on request" },
      { ar: "منافذ شحن USB", en: "USB charging ports" },
      { ar: "زجاج معتم", en: "Tinted windows" },
      { ar: "ضيافة مياه ومرطبات", en: "Water & refreshments" },
      { ar: "سائق محترف", en: "Professional chauffeur" },
      { ar: "تعقيم يومي للمقصورة", en: "Daily cabin sanitising" },
    ],
    card: "/images/card-classic.webp",
    hero: "/images/hero-classic.webp",
    gallery: gallery("classic"),
  },
];

export const classBySlug = (slug: string) => vehicleClasses.find((c) => c.slug === slug);

export const classContent = {
  featuresEyebrow: { ar: "التجهيزات", en: "Features" },
  featuresAnchor: { ar: "اكتشف التجهيزات", en: "Explore features" },
  passengersLabel: { ar: "ركاب", en: "passengers" },
  galleryTitle: { ar: "من الداخل", en: "Interior" },
  slideLabel: { ar: "الشريحة {x} من {y}", en: "Slide {x} of {y}" },
  closing: { ar: "جاهز لتجربة تليق بك؟", en: "Ready for a ride that fits you?" },
} satisfies Record<string, L>;
