export type Locale = "en" | "ar";

export interface Bi {
  en: string;
  ar: string;
}

/**
 * Bilingual copy for the corporate site, aligned with the live rtd.sa
 * branding (RTD Premium Ride): Arabic-first, teal identity, three vehicle
 * classes, unified contact number. Fleet-class content lives in
 * src/content/fleet.ts (migrated from the Durable site).
 */
export const dict = {
  brand: {
    name: { en: "RTD", ar: "RTD" },
    tagline: { en: "Premium Ride", ar: "رحلات فاخرة" },
  },
  nav: {
    home: { en: "Home", ar: "الصفحة الرئيسة" },
    about: { en: "About", ar: "من نحن" },
    fleet: { en: "Our fleet", ar: "فئاتنا" },
    services: { en: "Services", ar: "خدماتنا" },
    contact: { en: "Contact", ar: "تواصل معنا" },
    book: { en: "Book now", ar: "احجز الآن" },
  },
  home: {
    heroTitle: {
      en: "Where luxury takes the road.",
      ar: "هنا تتجسد الرفاهية في التنقل",
    },
    heroSubtitle: {
      en: "RTD Premium Ride is a chauffeured luxury transportation service in Saudi Arabia — executive vehicles, professional chauffeurs, and now complete door-to-door airport journeys.",
      ar: "‏RTD Premium Ride خدمة نقل فاخر بسائق في المملكة العربية السعودية — مركبات تنفيذية وسائقون محترفون، والآن رحلات مطار كاملة من الباب إلى الباب.",
    },
    heroCta: { en: "Book your journey", ar: "احجز رحلتك" },
    heroSecondary: { en: "Explore our fleet", ar: "استكشف فئاتنا" },
    newBadge: {
      en: "New: door-to-door service — book now ✨",
      ar: "جديد: خدمة من الباب للباب – احجز الآن ✨",
    },
    pillars: {
      title: { en: "Why riders choose RTD", ar: "لماذا يختار العملاء RTD" },
      items: [
        {
          title: { en: "Door-to-door, not point-to-point", ar: "من الباب إلى الباب، لا من نقطة إلى نقطة" },
          body: {
            en: "Compose your entire journey — home pickup, in-airport assistance, arrival meet & greet, hotel transfer and the return trip — and add or skip any part.",
            ar: "صمّم رحلتك كاملة — الاستقبال من المنزل، والمساعدة داخل المطار، والاستقبال عند الوصول، والتوصيل إلى الفندق، ورحلة العودة — مع إمكانية إضافة أي جزء أو تخطيه.",
          },
        },
        {
          title: { en: "A class for every occasion", ar: "فئة لكل مناسبة" },
          body: {
            en: "Classic, Executive and Royal classes — chauffeured vehicles matched to the moment, from daily rides to VIP arrivals.",
            ar: "فئات كلاسك والتنفيذية ورويال — مركبات بسائق تناسب اللحظة، من المشاوير اليومية إلى استقبال كبار الشخصيات.",
          },
        },
        {
          title: { en: "A tailored offer, every time", ar: "عرض مخصّص في كل مرة" },
          body: {
            en: "No fixed menus or hidden fees. Every request receives a personal offer built around your trip and preferences.",
            ar: "لا قوائم أسعار جاهزة ولا رسوم خفية. كل طلب يحصل على عرض شخصي مبني على رحلتك وتفضيلاتك.",
          },
        },
      ],
    },
    ctaBand: {
      title: { en: "Your next journey starts with one request.", ar: "رحلتك القادمة تبدأ بطلب واحد." },
      body: {
        en: "Build your journey online in minutes. Our team replies with a tailored offer.",
        ar: "ابنِ رحلتك عبر الموقع خلال دقائق، وسيرد عليك فريقنا بعرض مخصّص.",
      },
    },
  },
  fleet: {
    title: { en: "Our classes", ar: "فئاتنا" },
    intro: {
      en: "Three chauffeured classes, one standard of care. Every vehicle is maintained and presented to the level the occasion deserves.",
      ar: "ثلاث فئات بسائق، ومستوى عناية واحد. كل مركبة تُصان وتُقدَّم بالمستوى الذي تستحقه المناسبة.",
    },
    classes: [
      {
        name: { en: "Classic", ar: "فئة كلاسك" },
        body: {
          en: "Refined, comfortable sedans for everyday journeys and airport transfers.",
          ar: "سيارات سيدان أنيقة ومريحة للمشاوير اليومية والتوصيل من وإلى المطار.",
        },
      },
      {
        name: { en: "Executive", ar: "الفئة التنفيذية" },
        body: {
          en: "Business-grade vehicles and chauffeurs for meetings, delegations and corporate travel.",
          ar: "مركبات وسائقون بمستوى رجال الأعمال للاجتماعات والوفود ورحلات الشركات.",
        },
      },
      {
        name: { en: "Royal", ar: "فئة رويال" },
        body: {
          en: "Our most exclusive vehicles for VIP arrivals, weddings and state-level occasions.",
          ar: "أرقى مركباتنا لاستقبال كبار الشخصيات وحفلات الزفاف والمناسبات الرفيعة.",
        },
      },
    ],
  },
  fleetClass: {
    gallery: { en: "Gallery", ar: "معرض الصور" },
    bookThisClass: { en: "Book this class", ar: "احجز هذه الفئة" },
    viewClass: { en: "Explore the class", ar: "استكشف الفئة" },
  },
  services: {
    title: { en: "Door-to-door journeys", ar: "رحلات من الباب إلى الباب" },
    intro: {
      en: "Our newest service: compose a complete airport journey. Every service below can be added or skipped — you pay only for what your trip needs.",
      ar: "أحدث خدماتنا: صمّم رحلة مطار متكاملة. كل خدمة أدناه يمكن إضافتها أو تخطيها — لا تدفع إلا مقابل ما تحتاجه رحلتك.",
    },
    items: [
      {
        title: { en: "Home pickup", ar: "الاستقبال من المنزل" },
        body: {
          en: "A chauffeured luxury vehicle collects you from your door, timed to your flight.",
          ar: "سيارة فاخرة بسائق تقلّك من باب منزلك، بتوقيت مضبوط على رحلتك.",
        },
      },
      {
        title: { en: "In-airport assistance", ar: "المساعدة داخل المطار" },
        body: {
          en: "Meet & assist through check-in, baggage and security at departure.",
          ar: "استقبال ومرافقة عبر إنهاء إجراءات السفر والأمتعة والتفتيش عند المغادرة.",
        },
      },
      {
        title: { en: "Arrival meet & greet", ar: "الاستقبال عند الوصول" },
        body: {
          en: "A dedicated agent welcomes you at your destination and walks you through arrival formalities.",
          ar: "موظف مخصص يستقبلك في وجهتك ويرافقك في إجراءات الوصول.",
        },
      },
      {
        title: { en: "Hotel & city transfers", ar: "التوصيل إلى الفندق وداخل المدينة" },
        body: {
          en: "Seamless chauffeured transfer from the airport to your hotel or residence.",
          ar: "توصيل سلس بسيارة بسائق من المطار إلى فندقك أو مقر إقامتك.",
        },
      },
      {
        title: { en: "Return journey", ar: "رحلة العودة" },
        body: {
          en: "The same care in reverse — configured independently, so the return fits its own schedule.",
          ar: "العناية نفسها في الاتجاه المعاكس — تُجهّز بشكل مستقل لتناسب جدول العودة.",
        },
      },
    ],
    packagesNote: {
      en: "Prefer a ready-made bundle? Curated packages pre-fill the journey builder for the most common trips.",
      ar: "تفضّل باقة جاهزة؟ باقاتنا المنسّقة تعبّئ منشئ الرحلة مسبقًا لأكثر الرحلات شيوعًا.",
    },
    packagesCta: { en: "View packages", ar: "استعرض الباقات" },
  },
  about: {
    title: { en: "About RTD", ar: "من نحن" },
    body: [
      {
        en: "RTD Premium Ride is a Saudi luxury transportation company built around one belief: getting there should feel as good as arriving. Professional chauffeurs, an immaculate fleet, and service in Arabic and English.",
        ar: "‏RTD Premium Ride شركة نقل فاخر سعودية قامت على قناعة واحدة: الطريق إلى وجهتك يجب أن يكون بمستوى الوصول إليها. سائقون محترفون، وأسطول بعناية فائقة، وخدمة باللغتين العربية والإنجليزية.",
      },
      {
        en: "With our door-to-door service, that same standard now extends to the entire airport journey — from your home, through the terminal, to your hotel and back.",
        ar: "ومع خدمتنا من الباب إلى الباب، يمتد هذا المستوى اليوم ليشمل رحلة المطار كاملة — من منزلك، مرورًا بالصالة، وحتى فندقك وبالعكس.",
      },
    ],
  },
  contact: {
    title: { en: "Contact us", ar: "تواصل معنا" },
    intro: {
      en: "Call our unified number, message us on WhatsApp, or submit a journey request online — our team responds to every request with a personal offer.",
      ar: "اتصل بالرقم الموحد، أو راسلنا عبر واتساب، أو أرسل طلب رحلتك عبر الموقع — يرد فريقنا على كل طلب بعرض شخصي.",
    },
    phoneLabel: { en: "Unified number", ar: "الرقم الموحد" },
    whatsappLabel: { en: "WhatsApp", ar: "واتساب" },
    whatsappCta: { en: "Message us on WhatsApp", ar: "راسلنا عبر واتساب" },
    bookCta: { en: "Start a request", ar: "ابدأ طلبك" },
    trackCta: { en: "Track a request", ar: "تتبّع طلبك" },
  },
  legal: {
    privacyTitle: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
    termsTitle: { en: "Terms of Service", ar: "الشروط والأحكام" },
    placeholderBadge: { en: "Being prepared", ar: "قيد الإعداد" },
    privacyBody: {
      en: "Our privacy policy is being prepared in line with Saudi Arabia's Personal Data Protection Law (PDPL). It will describe the data we collect through this site and our booking platform — names, phone numbers, emails, company names and trip details — and how we protect it. Until it is published, contact us with any privacy question.",
      ar: "نعمل حاليًا على إعداد سياسة الخصوصية بما يتوافق مع نظام حماية البيانات الشخصية في المملكة العربية السعودية. ستوضح السياسة البيانات التي نجمعها عبر هذا الموقع ومنصة الحجز — الأسماء وأرقام الهواتف والبريد الإلكتروني وأسماء الشركات وتفاصيل الرحلات — وكيفية حمايتها. حتى صدورها، تواصل معنا لأي استفسار يتعلق بالخصوصية.",
    },
    termsBody: {
      en: "Our terms of service are being prepared and will be published here. For any question about bookings, offers or cancellations in the meantime, please contact us on our unified number.",
      ar: "نعمل حاليًا على إعداد الشروط والأحكام وستُنشر في هذه الصفحة. لأي استفسار عن الحجوزات أو العروض أو الإلغاء، يرجى التواصل معنا على الرقم الموحد.",
    },
    contactUs: { en: "Contact us", ar: "تواصل معنا" },
  },
  footer: {
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
    booking: { en: "Booking platform", ar: "منصة الحجز" },
  },
} as const;

/** Company contact & social identity (shared by pages and agent markdown). */
export const CONTACT = {
  phone: "920033899",
  phoneHref: "tel:920033899",
  /**
   * WhatsApp number in international wa.me format. 920033899 is the Saudi
   * unified number (+966 9200 33899); confirm this is the number registered
   * with WhatsApp Business before launch and adjust if a mobile is used.
   */
  whatsapp: "966920033899",
  whatsappHref: "https://wa.me/966920033899",
} as const;

/**
 * Social profiles. Empty string = not yet provided; components render a
 * social link only when its URL is filled in.
 */
export const SOCIAL = {
  linkedin: "",
  instagram: "",
} as const;
