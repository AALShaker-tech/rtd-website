/** About page copy — client's final text (من نحن.docx), English is its translation. */
import type { L } from "./locale";

export interface AboutBlock {
  id: string;
  eyebrow: L;
  title: L;
  body: L;
  tone: "dark" | "cream";
  services?: L[];
}

export const aboutBlocks: AboutBlock[] = [
  {
    id: "who",
    eyebrow: { ar: "من نحن", en: "Who we are" },
    title: { ar: "النقل الفاخر بلمسة من الامتياز", en: "Luxury transport with a touch of distinction" },
    body: {
      ar: "شركة رتد متخصصة في تأجير السيارات الفاخرة مع سائقين محترفين، نقدم تجربة تنقل راقية ومريحة للشخصيات الهامة والذين يبحثون عن الخصوصية والفخامة. أسطولنا من سيارات مرسيدس مايباخ فان بتشكيلاتها المتنوعة نضمن أن تكون كل رحلة تجربة فريدة من نوعها، تجمع بين الراحة والأناقة والتميز.",
      en: "RTD specialises in luxury car hire with professional chauffeurs, delivering a refined, comfortable travel experience for VIPs and those who value privacy and luxury. With our fleet of Mercedes-Maybach vans in their varied configurations, we ensure every journey is a one-of-a-kind experience combining comfort, elegance and distinction.",
    },
    tone: "dark",
  },
  {
    id: "vision",
    eyebrow: { ar: "رؤيتنا", en: "Our vision" },
    title: { ar: "أن نكون الخيار الأول للنقل الفاخر في المملكة", en: "To be the Kingdom's first choice in luxury transport" },
    body: {
      ar: "رؤيتنا هي أن نكون الخيار الأول للنقل الفاخر للشخصيات الهامة في المملكة، من خلال تقديم أعلى معايير الجودة والاحترافية في كل رحلة، وضمان تجربة فريدة ومريحة لعملائنا المميزين.",
      en: "Our vision is to be the first choice in VIP luxury transport in the Kingdom — delivering the highest standards of quality and professionalism on every journey, and ensuring a unique, comfortable experience for our distinguished clients.",
    },
    tone: "cream",
  },
  {
    id: "services",
    eyebrow: { ar: "خدماتنا", en: "Our services" },
    title: { ar: "خدمات نقل متكاملة للشخصيات الهامة ورجال الأعمال", en: "Complete transport services for VIPs and business leaders" },
    body: {
      ar: "نقدم خدمات نقل متكاملة للشخصيات الهامة ورجال الأعمال وتشمل:",
      en: "We provide complete transport services for VIPs and business travellers, including:",
    },
    tone: "dark",
    services: [
      { ar: "رحلات من وإلى المطار", en: "Airport transfers" },
      { ar: "الفعاليات والمؤتمرات", en: "Events & conferences" },
      { ar: "رحلات تأجير بالساعة أو اليوم", en: "Hourly or daily hire" },
      { ar: "رحلات بين المدن الرئيسية", en: "Trips between major cities" },
    ],
  },
  {
    id: "fleet",
    eyebrow: { ar: "أسطولنا", en: "Our fleet" },
    title: { ar: "الفخامة تتجسد في التفاصيل", en: "Luxury embodied in the details" },
    body: {
      ar: "يتكون أسطولنا من سيارات مرسيدس مايباخ فان، المزودة بتشكيلات داخلية متنوعة تناسب احتياجات الضيوف. سواء كنت تفضل مساحة مفتوحة للاسترخاء أو إعداداً مخصصاً للاجتماعات، يمكننا تلبية جميع متطلباتك بأعلى درجات الراحة.",
      en: "Our fleet consists of Mercedes-Maybach vans with varied interior configurations to suit our guests' needs. Whether you prefer an open space to relax or a setup tailored for meetings, we can meet all your requirements in the utmost comfort.",
    },
    tone: "cream",
  },
];

export const aboutMeta = {
  title: { ar: "من نحن", en: "About us" },
  description: {
    ar: "رتد للنقل الفاخر — النقل الفاخر بلمسة من الامتياز: رؤيتنا وخدماتنا وأسطول مرسيدس مايباخ فان.",
    en: "RTD Luxury Transport — our vision, services and Mercedes-Maybach van fleet.",
  },
} satisfies Record<string, L>;
