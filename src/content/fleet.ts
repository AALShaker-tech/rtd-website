import type { Bi } from "@/i18n/dictionaries";

/**
 * Fleet class content, migrated from the Durable site's three fleet pages
 * (/sim-vip → classic, /vvip → executive, /new-page-2 → royal). The three
 * pages shared one structure — headline, hero, feature grid, carousel — and
 * differ only in passenger count and two amenities, so one data file drives
 * a single dynamic route (/fleet/[slug]).
 *
 * Migration notes:
 * - "TYBC &USB مداخل" on the old site was a typo for USB-C; fixed here.
 * - On Durable, Classic and Royal shared the same hero image (one was wrong),
 *   and three Executive/Royal feature cards used a repeated Unsplash stock
 *   photo. All imagery here is therefore a placeholder awaiting real
 *   photography — swap the files under public/images/fleet/<slug>/ (keep the
 *   filenames) or edit the paths below.
 */

export type FleetSlug = "classic" | "executive" | "royal";

export interface FleetClass {
  slug: FleetSlug;
  name: Bi;
  /** Big page headline (Durable `plain-text` block). */
  headline: Bi;
  /** Feature-grid headline, e.g. "تتميز الفئة التنفيذية". */
  listHeadline: Bi;
  /** Feature-grid tagline, e.g. "... فئة رجال الاعمال". */
  tagline: Bi;
  /** Short card description (fleet index + agent markdown). */
  summary: Bi;
  passengers: number;
  features: Bi[];
  heroImage: string;
  carousel: string[];
  seoTitle: Bi;
  seoDescription: Bi;
}

const f = {
  powerSeats: { en: "Power reclining seats", ar: "كراسي متحركة" },
  ambientLighting: { en: "Ambient lighting", ar: "إضاءات محيطية" },
  workTables: { en: "Work tables & control screen", ar: "طاولات عمل / شاشة تحكم" },
  wirelessCharging: { en: "Wireless charging", ar: "شاحن لاسلكي" },
  usbPorts: { en: "USB-C & USB ports", ar: "منافذ USB-C وUSB" },
  powerOutlets: { en: "Power outlets", ar: "مداخل شاحن كهرباء" },
  curtains: { en: "Privacy curtains", ar: "ستائر" },
  massageClimate: { en: "Massage, heating & cooling seats", ar: "مساج / تدفئة وتبريد" },
  spaciousSeating: { en: "Spacious seating", ar: "مساحة واسعة للجلوس" },
} as const;

const passengers = (n: number): Bi => ({
  en: `Seats ${n} passengers`,
  ar: `عدد الركاب ( ${n} )`,
});

const images = (slug: FleetSlug) => ({
  heroImage: `/images/fleet/${slug}/hero.svg`,
  carousel: Array.from({ length: 6 }, (_, i) => `/images/fleet/${slug}/carousel-${i + 1}.svg`),
});

export const FLEET_CLASSES: FleetClass[] = [
  {
    slug: "classic",
    name: { en: "Classic", ar: "فئة كلاسك" },
    headline: { en: "Classic", ar: "الكلاسك" },
    listHeadline: { en: "What sets the Classic class apart", ar: "تتميز الفئة الكلاسك" },
    tagline: { en: "The Classic class …", ar: "... فئة كلاسك" },
    summary: {
      en: "Refined, spacious vehicles for everyday journeys and airport transfers.",
      ar: "مركبات أنيقة ورحبة للمشاوير اليومية والتوصيل من وإلى المطار.",
    },
    passengers: 6,
    features: [
      f.ambientLighting,
      f.spaciousSeating,
      passengers(6),
      f.wirelessCharging,
      f.usbPorts,
      f.powerOutlets,
      f.curtains,
    ],
    ...images("classic"),
    seoTitle: { en: "Classic Class", ar: "فئة كلاسك" },
    seoDescription: {
      en: "RTD's Classic class: spacious chauffeured vehicles for six passengers with ambient lighting, wireless charging and privacy curtains. Book in Saudi Arabia.",
      ar: "فئة كلاسك من RTD: مركبات رحبة بسائق تتسع لستة ركاب، بإضاءات محيطية وشاحن لاسلكي وستائر خصوصية. احجز في السعودية.",
    },
  },
  {
    slug: "executive",
    name: { en: "Executive", ar: "الفئة التنفيذية" },
    headline: { en: "Executive", ar: "التنفيذية" },
    listHeadline: { en: "What sets the Executive class apart", ar: "تتميز الفئة التنفيذية" },
    tagline: { en: "The business class …", ar: "... فئة رجال الاعمال" },
    summary: {
      en: "Business-grade vehicles and chauffeurs for meetings, delegations and corporate travel.",
      ar: "مركبات وسائقون بمستوى رجال الأعمال للاجتماعات والوفود ورحلات الشركات.",
    },
    passengers: 4,
    features: [
      f.powerSeats,
      f.ambientLighting,
      f.workTables,
      passengers(4),
      f.wirelessCharging,
      f.usbPorts,
      f.powerOutlets,
      f.curtains,
      f.massageClimate,
    ],
    ...images("executive"),
    seoTitle: { en: "Executive Class", ar: "الفئة التنفيذية" },
    seoDescription: {
      en: "RTD's Executive class: luxury chauffeured Mercedes-Maybach vans in Saudi Arabia with work tables, massage seats and ambient lighting. Book your transfer now.",
      ar: "الفئة التنفيذية من RTD: فانات مرسيدس مايباخ فاخرة بسائق في السعودية، بطاولات عمل ومقاعد مساج وإضاءات محيطية. احجز الآن.",
    },
  },
  {
    slug: "royal",
    name: { en: "Royal", ar: "فئة رويال" },
    headline: { en: "Royal", ar: "رويال" },
    listHeadline: { en: "What sets the Royal class apart", ar: "تتميز فئة الرويال" },
    tagline: { en: "The premier class …", ar: "...فئة الاعمال" },
    summary: {
      en: "Our most exclusive vehicles for VIP arrivals, weddings and state-level occasions.",
      ar: "أرقى مركباتنا لاستقبال كبار الشخصيات وحفلات الزفاف والمناسبات الرفيعة.",
    },
    passengers: 5,
    features: [
      f.powerSeats,
      f.ambientLighting,
      f.workTables,
      passengers(5),
      f.wirelessCharging,
      f.usbPorts,
      f.powerOutlets,
      f.curtains,
      f.massageClimate,
    ],
    ...images("royal"),
    seoTitle: { en: "Royal Class", ar: "فئة رويال" },
    seoDescription: {
      en: "RTD's Royal class: the most exclusive chauffeured vehicles in our fleet for VIP arrivals and special occasions in Saudi Arabia. Book now.",
      ar: "فئة رويال من RTD: أرقى مركبات أسطولنا بسائق لاستقبال كبار الشخصيات والمناسبات الخاصة في السعودية. احجز الآن.",
    },
  },
];

export function getFleetClass(slug: string): FleetClass | undefined {
  return FLEET_CLASSES.find((c) => c.slug === slug);
}
