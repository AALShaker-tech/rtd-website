export type Locale = "en" | "ar";

export interface Bi {
  en: string;
  ar: string;
}

/**
 * Draft bilingual copy for the corporate site. Grounded in the concierge
 * platform's real catalogs (services, fleet, cities); facts marked DRAFT in
 * comments are placeholders awaiting review against the current rtd.sa content.
 */
export const dict = {
  brand: {
    name: { en: "RTD", ar: "RTD" },
    tagline: { en: "Luxury Airport Concierge", ar: "كونسيرج المطارات الفاخر" },
  },
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    about: { en: "About", ar: "من نحن" },
    services: { en: "Services", ar: "خدماتنا" },
    contact: { en: "Contact", ar: "تواصل معنا" },
    book: { en: "Book your journey", ar: "احجز رحلتك" },
  },
  home: {
    heroTitle: {
      en: "Travel, handled end to end.",
      ar: "سفرك، مُدار من الباب إلى الباب.",
    },
    heroSubtitle: {
      en: "RTD is a premium airport concierge and door-to-door transportation service in Saudi Arabia. From your home to the aircraft door and onward to your hotel — one team, one seamless journey.",
      ar: "‏RTD خدمة كونسيرج مطارات ونقل فاخر من الباب إلى الباب في المملكة العربية السعودية. من منزلك إلى باب الطائرة ثم إلى فندقك — فريق واحد ورحلة واحدة سلسة.",
    },
    heroCta: { en: "Build your journey", ar: "ابدأ ببناء رحلتك" },
    heroSecondary: { en: "Explore our services", ar: "استكشف خدماتنا" },
    pillars: {
      title: { en: "Why travellers choose RTD", ar: "لماذا يختار المسافرون RTD" },
      items: [
        {
          title: { en: "Door-to-door, not point-to-point", ar: "من الباب إلى الباب، لا من نقطة إلى نقطة" },
          body: {
            en: "Compose your entire journey — home pickup, in-airport assistance, arrival meet & greet, hotel transfer and the return trip — and add or skip any part.",
            ar: "صمّم رحلتك كاملة — الاستقبال من المنزل، والمساعدة داخل المطار، والاستقبال عند الوصول، والتوصيل إلى الفندق، ورحلة العودة — مع إمكانية إضافة أي جزء أو تخطيه.",
          },
        },
        {
          title: { en: "A tailored offer, every time", ar: "عرض مخصّص في كل مرة" },
          body: {
            en: "No fixed menus or hidden fees. Every request receives a personal offer built around your flight, party size and preferences.",
            ar: "لا قوائم أسعار جاهزة ولا رسوم خفية. كل طلب يحصل على عرض شخصي مبني على رحلتك وعدد المرافقين وتفضيلاتك.",
          },
        },
        {
          title: { en: "A fleet that matches the occasion", ar: "أسطول يليق بالمناسبة" },
          body: {
            en: "Luxury sedans, SUVs and vans, maintained and chauffeured to the standard your journey deserves.",
            ar: "سيارات سيدان فاخرة ودفع رباعي وفانات، بصيانة وقيادة على المستوى الذي تستحقه رحلتك.",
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
  about: {
    title: { en: "About RTD", ar: "عن RTD" },
    body: [
      {
        en: "RTD was founded on a simple idea: air travel should feel effortless from your front door, not just from the departure gate. We combine airport concierge expertise with premium ground transportation so every stage of the trip is handled by one accountable team.",
        ar: "تأسست RTD على فكرة بسيطة: السفر الجوي يجب أن يكون سلسًا من باب منزلك، لا من بوابة المغادرة فقط. نجمع بين خبرة كونسيرج المطارات والنقل البري الفاخر ليكون كل جزء من الرحلة بيد فريق واحد مسؤول.",
      },
      {
        en: "We serve travellers across Saudi Arabia in both Arabic and English, with a philosophy of discretion, punctuality and genuine care — for families, executives, and guests of the Kingdom alike.",
        ar: "نخدم المسافرين في أنحاء المملكة باللغتين العربية والإنجليزية، وفق فلسفة قوامها الخصوصية والدقة في المواعيد والاهتمام الصادق — للعائلات ورجال الأعمال وضيوف المملكة على حد سواء.",
      },
    ],
  },
  services: {
    title: { en: "Our services", ar: "خدماتنا" },
    intro: {
      en: "Every service below can be added or skipped when you build your journey — you pay only for what your trip needs.",
      ar: "كل خدمة أدناه يمكن إضافتها أو تخطيها عند بناء رحلتك — لا تدفع إلا مقابل ما تحتاجه رحلتك.",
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
  contact: {
    title: { en: "Contact us", ar: "تواصل معنا" },
    intro: {
      en: "The fastest way to reach us is to submit a journey request — our team responds to every request with a personal offer. You can also track an existing request with its reference number.",
      ar: "أسرع وسيلة للتواصل معنا هي إرسال طلب رحلة — يرد فريقنا على كل طلب بعرض شخصي. يمكنك أيضًا تتبّع طلبك الحالي برقم المرجع.",
    },
    bookCta: { en: "Start a request", ar: "ابدأ طلبك" },
    trackCta: { en: "Track a request", ar: "تتبّع طلبك" },
    whatsappNote: {
      en: "WhatsApp contact details are shared in your booking confirmation.",
      ar: "تفاصيل التواصل عبر واتساب تصلك ضمن تأكيد الحجز.",
    },
  },
  footer: {
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
    booking: { en: "Booking platform", ar: "منصة الحجز" },
  },
} as const;
