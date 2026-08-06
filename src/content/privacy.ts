/**
 * Privacy Policy — bilingual. English is the client's original text
 * (Privacy Policy.docx, effective May 01, 2018); Arabic is its translation.
 * Rendered on /privacy-policy via the locale system.
 */
import type { L } from "./locale";

export interface PolicySection {
  heading?: L;
  paragraphs: L[];
}

export const privacyMeta = {
  title: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
  description: {
    ar: "سياسة الخصوصية لتطبيق وخدمات رتد للنقل الفاخر.",
    en: "Privacy policy for the RTD application and services.",
  },
} satisfies Record<string, L>;

export const privacySections: PolicySection[] = [
  {
    paragraphs: [
      {
        en: "This privacy policy (“Privacy Policy” or “Policy”) describes RTD VIP's (the “Firm” or “Company”) policies on the collection, use, and disclosure of information about you in connection with your use of the mobile application RTD (hereinafter “App” or “Application”) owned and controlled by the Company. The terms “we,” “us,” or “our” refer to RTD VIP or the Company, used interchangeably. The Company is an intermediary service providing a platform to facilitate connections between users and third-party service providers. By using our services, you consent to the collection, use, and disclosure of your information as described in this Privacy Policy.",
        ar: "توضح سياسة الخصوصية هذه («سياسة الخصوصية» أو «السياسة») سياسات شركة آر تي دي في آي بي («المنشأة» أو «الشركة») بشأن جمع المعلومات الخاصة بك واستخدامها والإفصاح عنها فيما يتعلق باستخدامك لتطبيق الجوال RTD (ويشار إليه فيما يلي بـ«التطبيق») المملوك للشركة والخاضع لإدارتها. وتشير عبارات «نحن» أو «لنا» أو «الخاص بنا» إلى شركة آر تي دي في آي بي أو الشركة، وتستخدم بالتبادل. الشركة هي خدمة وسيطة توفر منصة لتسهيل الربط بين المستخدمين ومقدمي الخدمات من الغير. وباستخدامك لخدماتنا فإنك توافق على جمع معلوماتك واستخدامها والإفصاح عنها على النحو الموضح في سياسة الخصوصية هذه.",
      },
      {
        en: "The Company provides a marketplace platform to facilitate connections between service providers and end users. The Company does not provide services directly to users beyond this platform and does not participate in or control transactions between users and service providers. (Collectively referred to as “Services.”)",
        ar: "توفر الشركة منصة سوق لتسهيل الربط بين مقدمي الخدمات والمستخدمين النهائيين. ولا تقدم الشركة خدمات مباشرة للمستخدمين خارج نطاق هذه المنصة، ولا تشارك في المعاملات بين المستخدمين ومقدمي الخدمات ولا تتحكم فيها. (ويشار إليها مجتمعة بـ«الخدمات»).",
      },
      {
        en: "This Privacy Policy is effective from May 01, 2018 and continues until revoked or updated by the Company. Changes to this Policy will be effective upon posting.",
        ar: "تسري سياسة الخصوصية هذه اعتباراً من 1 مايو 2018 وتظل سارية حتى إلغائها أو تحديثها من قبل الشركة. وتصبح أي تغييرات على هذه السياسة نافذة فور نشرها.",
      },
    ],
  },
  {
    heading: { en: "1. Introduction", ar: "1. مقدمة" },
    paragraphs: [
      {
        en: "1.1 Your privacy is important to us. We will protect the information you share with us and ensure it is handled in accordance with global privacy and data protection standards.",
        ar: "1.1 خصوصيتك تهمنا. سنحمي المعلومات التي تشاركها معنا ونضمن التعامل معها وفقاً للمعايير العالمية للخصوصية وحماية البيانات.",
      },
      {
        en: "1.2 The Company respects your online privacy and is committed to protecting any personally identifiable information (“Personal Information”) you share with us. Personal Information includes, but is not limited to, your name, address, and contact information.",
        ar: "1.2 تحترم الشركة خصوصيتك على الإنترنت وتلتزم بحماية أي معلومات تعريف شخصية («المعلومات الشخصية») تشاركها معنا. وتشمل المعلومات الشخصية، على سبيل المثال لا الحصر، اسمك وعنوانك وبيانات الاتصال بك.",
      },
    ],
  },
  {
    heading: { en: "2. Information We Collect and How We Use It", ar: "2. المعلومات التي نجمعها وكيفية استخدامها" },
    paragraphs: [
      {
        en: "2.1 When you visit the App or use our Service, we collect and store information about you, your computer or mobile device and your activities. This information may include, but is not limited to:",
        ar: "2.1 عند زيارتك للتطبيق أو استخدامك لخدمتنا، نجمع ونخزن معلومات عنك وعن حاسوبك أو جهازك المحمول وأنشطتك. وقد تشمل هذه المعلومات، على سبيل المثال لا الحصر:",
      },
      {
        en: "2.2.1 Your computer's IP address; technical information about your computer or mobile device (such as type of device, web browser or operating system).",
        ar: "2.2.1 عنوان IP الخاص بجهازك؛ ومعلومات تقنية عن حاسوبك أو جهازك المحمول (مثل نوع الجهاز أو متصفح الويب أو نظام التشغيل).",
      },
      {
        en: "2.2.2 Your mobile device's unique ID number (when available), your mobile device's geographic location (specific geographic location if you've enabled collection of that information, or general geographic location automatically).",
        ar: "2.2.2 رقم التعريف الفريد لجهازك المحمول (عند توفره)، والموقع الجغرافي لجهازك المحمول (الموقع الجغرافي الدقيق إذا فعّلت جمع تلك المعلومات، أو الموقع الجغرافي العام تلقائياً).",
      },
      {
        en: "2.2.3 Your provided full name, email address, zip code and other information you may provide with your account, such as your gender and birth date. You may optionally provide us with this information through third party sign-in services such as Google Plus. In such cases, we fetch and store whatever information is made available to us by you through these sign-in services.",
        ar: "2.2.3 اسمك الكامل وبريدك الإلكتروني والرمز البريدي وغيرها من المعلومات التي قد تقدمها مع حسابك، مثل الجنس وتاريخ الميلاد. ويمكنك اختيارياً تزويدنا بهذه المعلومات عبر خدمات تسجيل الدخول التابعة لجهات خارجية مثل Google Plus، وفي هذه الحالة نجلب ونخزن أي معلومات تتيحها لنا عبر خدمات تسجيل الدخول تلك.",
      },
      {
        en: "2.2.4 How long you use our service and which features you used.",
        ar: "2.2.4 مدة استخدامك لخدمتنا والميزات التي استخدمتها.",
      },
      {
        en: "2.2.5 We gather information from members and guests who apply for the various Services that our App offers. It includes, but may not be limited to, email address, first name, last name, a user-specified password, e-mail Id, mailing address, zip code and telephone number or fax number. We collect information primarily to ensure that we are able to fulfil your requirements and to deliver personalized experience.",
        ar: "2.2.5 نجمع معلومات من الأعضاء والزوار الذين يتقدمون لطلب مختلف الخدمات التي يقدمها تطبيقنا، وتشمل على سبيل المثال لا الحصر: البريد الإلكتروني، والاسم الأول، واسم العائلة، وكلمة مرور يحددها المستخدم، ومعرف البريد الإلكتروني، والعنوان البريدي، والرمز البريدي، ورقم الهاتف أو الفاكس. ونجمع المعلومات في المقام الأول لضمان قدرتنا على تلبية متطلباتك وتقديم تجربة مخصصة لك.",
      },
    ],
  },
  {
    heading: { en: "3. Notice", ar: "3. الإشعار" },
    paragraphs: [
      {
        en: "We will request your information only when it is necessary to provide Services, such as during registration or when you access features requiring personal details.",
        ar: "لن نطلب معلوماتك إلا عند الضرورة لتقديم الخدمات، كما هو الحال أثناء التسجيل أو عند استخدامك لميزات تتطلب بيانات شخصية.",
      },
    ],
  },
  {
    heading: { en: "4. Consent and Sharing of Information", ar: "4. الموافقة ومشاركة المعلومات" },
    paragraphs: [
      {
        en: "We may share your information with stakeholders of the Company, including service providers, customers, employees, and third-party experts, to facilitate services. Information will only be disclosed as required by law or with your explicit consent.",
        ar: "قد نشارك معلوماتك مع الأطراف ذات العلاقة بالشركة، بمن فيهم مقدمو الخدمات والعملاء والموظفون والخبراء من الغير، وذلك لتسهيل الخدمات. ولن يُفصح عن المعلومات إلا وفقاً لما يقتضيه النظام أو بموافقتك الصريحة.",
      },
    ],
  },
  {
    heading: { en: "5. Access", ar: "5. الوصول إلى المعلومات" },
    paragraphs: [
      {
        en: "5.1 We will provide you with the means to ensure that your Personal Information is correct and current. You may review and update this information at any time at the login section. There, you can: view and edit personal information you have already given us; tell us whether you want us to send you marketing information; sign up for electronic newsletters about our services and products.",
        ar: "5.1 سنوفر لك الوسائل اللازمة للتأكد من صحة معلوماتك الشخصية وحداثتها. ويمكنك مراجعة هذه المعلومات وتحديثها في أي وقت من خلال قسم تسجيل الدخول، حيث يمكنك: عرض وتعديل المعلومات الشخصية التي سبق أن قدمتها لنا؛ وإخبارنا بما إذا كنت ترغب في أن نرسل لك مواد تسويقية؛ والاشتراك في النشرات الإلكترونية حول خدماتنا ومنتجاتنا.",
      },
      {
        en: "5.2 Service providers must upload on the App, documents relating to service provider's contact detail, identity proof, skill or competency including service providers terms and condition which should be visible to customers. Service providers agree that the documents uploaded will be available for the customers to download for their own reference.",
        ar: "5.2 يجب على مقدمي الخدمات رفع مستندات على التطبيق تتعلق ببيانات الاتصال الخاصة بهم وإثبات الهوية والمهارة أو الكفاءة، بما في ذلك شروط وأحكام مقدم الخدمة التي ينبغي أن تكون مرئية للعملاء. ويوافق مقدمو الخدمات على أن المستندات المرفوعة ستكون متاحة للعملاء لتنزيلها للرجوع إليها.",
      },
    ],
  },
  {
    heading: { en: "6. Security", ar: "6. الأمان" },
    paragraphs: [
      {
        en: "6.1 The App has taken strong measures to protect the security of your Personal Information and to ensure that your choices for its intended use are honoured. We take strong precautions to protect your data from loss, misuse, unauthorized access or disclosure, alteration, or destruction. You also have a significant role in protecting your information. No one can see or edit your Personal Information without knowing your user name and password, so do not share these with others.",
        ar: "6.1 اتخذ التطبيق تدابير قوية لحماية أمن معلوماتك الشخصية وضمان احترام اختياراتك بشأن الاستخدام المقصود لها. ونتخذ احتياطات مشددة لحماية بياناتك من الفقدان أو سوء الاستخدام أو الوصول أو الإفصاح غير المصرح به أو التعديل أو الإتلاف. ولك أيضاً دور مهم في حماية معلوماتك؛ فلا يمكن لأحد الاطلاع على معلوماتك الشخصية أو تعديلها دون معرفة اسم المستخدم وكلمة المرور الخاصين بك، لذا لا تشاركهما مع الآخرين.",
      },
      {
        en: "6.2 We however do not guarantee your e-commerce transactions to be entirely safe and secure. When you place orders through our App or online payment gateway service providers (“OPGSPs”) listed on the App. You must ensure that you agree to the terms and conditions of the said OPGSPs agreement. The Company shall not be liable should there be a discrepancy in refund, loss or misuse of credit card details, hacking of sensitive monetary information.",
        ar: "6.2 ومع ذلك، لا نضمن أن تكون معاملاتك في التجارة الإلكترونية آمنة ومحمية بالكامل. عند تقديم الطلبات عبر تطبيقنا أو عبر مزودي خدمات بوابات الدفع الإلكتروني («مزودي بوابات الدفع») المدرجين في التطبيق، يجب عليك التأكد من موافقتك على شروط وأحكام اتفاقية مزود بوابة الدفع المعني. ولا تتحمل الشركة أي مسؤولية في حال وجود خلاف بشأن استرداد المبالغ، أو فقدان بيانات البطاقة الائتمانية أو إساءة استخدامها، أو اختراق المعلومات المالية الحساسة.",
      },
      {
        en: "6.3 Resolution of all payment related complaints shall remain the responsibility of OPGSPs concerned. Users must read and agree to privacy policy and online security framework of respective OPGSPs listed on the App before transacting. We do not take responsibility for any security lapse, should infringement or violation happen as a result of you accessing an OPGSP listed on the App.",
        ar: "6.3 تظل تسوية جميع الشكاوى المتعلقة بالمدفوعات مسؤولية مزودي بوابات الدفع المعنيين. ويجب على المستخدمين قراءة سياسة الخصوصية وإطار الأمان الإلكتروني لكل مزود بوابة دفع مدرج في التطبيق والموافقة عليهما قبل إجراء أي معاملة. ولا نتحمل المسؤولية عن أي إخفاق أمني إذا وقع انتهاك أو مخالفة نتيجة وصولك إلى مزود بوابة دفع مدرج في التطبيق.",
      },
    ],
  },
  {
    heading: { en: "7. Notice to Parents", ar: "7. تنبيه لأولياء الأمور" },
    paragraphs: [
      {
        en: "We want to help you guard your children's privacy. We encourage you to talk to your children about safe and responsible use of their Personal Information while using our App. The App does not publish content that is harmful, derogatory or pornographic in nature. However, the App shall not incur any liability should your children provide us any Personal Information without parental consent. If you become aware that a child has provided us with personal information without parental consent, please contact us on email info@rtdvvip.com. If we become aware that a child has provided us with Personal Information without parental consent, we take steps to remove such information and terminate the user or service provider's account.",
        ar: "نرغب في مساعدتك على حماية خصوصية أطفالك، ونشجعك على التحدث معهم حول الاستخدام الآمن والمسؤول لمعلوماتهم الشخصية أثناء استخدام تطبيقنا. لا ينشر التطبيق محتوى ضاراً أو مسيئاً أو إباحياً بطبيعته. ومع ذلك، لا يتحمل التطبيق أي مسؤولية إذا قدم أطفالك أي معلومات شخصية دون موافقة ولي الأمر. إذا علمت أن طفلاً قدم لنا معلومات شخصية دون موافقة ولي الأمر، فيرجى التواصل معنا عبر البريد الإلكتروني info@rtdvvip.com. وإذا علمنا أن طفلاً قدم لنا معلومات شخصية دون موافقة ولي الأمر، فسنتخذ الإجراءات اللازمة لإزالة تلك المعلومات وإغلاق حساب المستخدم أو مقدم الخدمة.",
      },
    ],
  },
  {
    heading: { en: "8. Cookies", ar: "8. ملفات تعريف الارتباط" },
    paragraphs: [
      {
        en: "When you visit our App, we may place “cookies” on your mobile to recognize you. We do this to store your preferences, collect statistical data and track your use of our Service. Cookies are widely used, and most web browsers are configured initially to accept cookies automatically. If you prefer not to accept cookies, you may adjust and configure your browser settings accordingly. However, if you turn off cookies, or refuse to accept a request to place a cookie, some features and services on the App may not function properly. Ad companies (including but not limited to Google and Facebook) may also place cookies on your computer to track your activities across various Apps so that they can display targeted advertisements.",
        ar: "عند زيارتك لتطبيقنا، قد نضع «ملفات تعريف ارتباط» على جهازك للتعرف عليك، وذلك لحفظ تفضيلاتك وجمع بيانات إحصائية وتتبع استخدامك لخدمتنا. وتستخدم ملفات تعريف الارتباط على نطاق واسع، ومعظم متصفحات الويب مهيأة مبدئياً لقبولها تلقائياً. وإذا كنت تفضل عدم قبولها، يمكنك ضبط إعدادات متصفحك وفقاً لذلك. غير أن إيقاف ملفات تعريف الارتباط أو رفض طلب وضعها قد يؤدي إلى عدم عمل بعض الميزات والخدمات في التطبيق بشكل صحيح. وقد تضع شركات الإعلانات (بما في ذلك على سبيل المثال لا الحصر Google وFacebook) ملفات تعريف ارتباط على جهازك لتتبع أنشطتك عبر تطبيقات مختلفة بغرض عرض إعلانات موجهة.",
      },
    ],
  },
  {
    heading: { en: "9. Information Sharing and Disclosure", ar: "9. مشاركة المعلومات والإفصاح عنها" },
    paragraphs: [
      {
        en: "9.1 When you join us, you provide us with your contact information, including your name, telephone number, home and email address. We use this information to help you connect with the right audience, namely users to service provides and vice versa.",
        ar: "9.1 عند انضمامك إلينا، تزودنا ببيانات الاتصال الخاصة بك، بما في ذلك اسمك ورقم هاتفك وعنوان منزلك وبريدك الإلكتروني. ونستخدم هذه المعلومات لمساعدتك على التواصل مع الجهة المناسبة، أي ربط المستخدمين بمقدمي الخدمات والعكس.",
      },
      {
        en: "9.2 We will disclose your Personal Information, without notice, only if required to do so by law or in the good faith belief that such action is necessary to: (a) confirm to the edicts of the law or comply with legal process served on the App; (b) protect and defend the rights or property of the Company; and (c) act in urgent circumstances to protect the personal safety of users of the Company or the public.",
        ar: "9.2 لن نفصح عن معلوماتك الشخصية دون إشعار إلا إذا اقتضى النظام ذلك، أو بحسن نية اعتقاداً بأن هذا الإجراء ضروري من أجل: (أ) الامتثال لأحكام النظام أو الاستجابة لإجراءات قانونية مبلغة للتطبيق؛ (ب) حماية حقوق الشركة أو ممتلكاتها والدفاع عنها؛ (ج) التصرف في الظروف العاجلة لحماية السلامة الشخصية لمستخدمي الشركة أو للجمهور.",
      },
    ],
  },
  {
    heading: { en: "10. Confidentiality and Security", ar: "10. السرية والأمان" },
    paragraphs: [
      {
        en: "10.1 The Company does not rent or sell Personal Information about you with other people (save with your consent) or non-affiliated companies, except to provide services you've requested, under the following circumstances: We provide the information to trusted partners, affiliates, industry experts and professionals (collectively “Service Partners”) only if we the necessity to do so in order to enhance your service experience. Service Partners may use your Personal Information to help us communicate with you about offers and discounts. However, Service Partners do not have any independent right to share this information. We respond to court orders, legal process or to establish or exercise our legal rights or defend against legal claims. We believe it is necessary to share information in order to investigate, prevent, or take action regarding illegal activities, suspected fraud, situations involving potential threats to the physical safety of any person, violations of the App's terms of use, or as otherwise required by law. We shall transfer information about you only if the Company is acquired by another company or individual. In this event, the App will notify you before information about you is transferred and becomes subject to a different privacy policy. We may need to contact you to comply or co-operate with a legal request. For this purpose, we will use the email address provided to us by you. All communications sent by us at such email address shall be deemed to have been communicated to you.",
        ar: "10.1 لا تؤجر الشركة معلوماتك الشخصية ولا تبيعها لأشخاص آخرين (إلا بموافقتك) أو لشركات غير تابعة، إلا لتقديم الخدمات التي طلبتها، وذلك في الحالات التالية: نقدم المعلومات لشركاء موثوقين وجهات تابعة وخبراء ومختصين في القطاع (ويشار إليهم مجتمعين بـ«شركاء الخدمة») فقط عند الضرورة بغرض تحسين تجربتك في الخدمة، وقد يستخدم شركاء الخدمة معلوماتك الشخصية لمساعدتنا في التواصل معك بشأن العروض والخصومات، غير أنه لا يحق لهم مشاركة هذه المعلومات بشكل مستقل. ونستجيب لأوامر المحاكم والإجراءات القانونية أو لإثبات حقوقنا القانونية أو ممارستها أو للدفاع ضد المطالبات القانونية. وقد نشارك المعلومات عند الاعتقاد بضرورة ذلك للتحقيق في الأنشطة غير النظامية أو الاحتيال المشتبه به أو الحالات التي تنطوي على تهديدات محتملة للسلامة الجسدية لأي شخص أو مخالفات شروط استخدام التطبيق، أو منعها أو اتخاذ إجراء بشأنها، أو وفقاً لما يقتضيه النظام. ولن ننقل معلوماتك إلا في حال استحواذ شركة أخرى أو شخص آخر على الشركة، وفي هذه الحالة سيخطرك التطبيق قبل نقل معلوماتك وخضوعها لسياسة خصوصية مختلفة. وقد نحتاج إلى التواصل معك للامتثال لطلب قانوني أو التعاون معه، وسنستخدم لهذا الغرض البريد الإلكتروني الذي زودتنا به، وتعد جميع المراسلات المرسلة منا إلى ذلك البريد قد أُبلغت إليك.",
      },
      {
        en: "10.2 Data disclosure to OPGSPs: We may disclose your personal information to OPGSPs and for the following purposes: 10.2.1 to prevent, detect, mitigate, and investigate potentially illegal acts, fraud and/or security breaches, and to assess and manage risk, including to alert you if fraudulent activities have been detected on your user accounts; 10.2.2 to provide customer services, including to help service your account or resolve disputes (e.g., billing or transactional disputes); 10.2.3 to facilitate the processing of payment cards when you pay within our Services with a payment card and we use OPGSPs to process your payment.",
        ar: "10.2 الإفصاح عن البيانات لمزودي بوابات الدفع: قد نفصح عن معلوماتك الشخصية لمزودي بوابات الدفع وللأغراض التالية: 10.2.1 منع الأفعال غير النظامية المحتملة والاحتيال و/أو الاختراقات الأمنية وكشفها والحد منها والتحقيق فيها، وتقييم المخاطر وإدارتها، بما في ذلك تنبيهك في حال رصد أنشطة احتيالية في حساباتك؛ 10.2.2 تقديم خدمات العملاء، بما في ذلك المساعدة في إدارة حسابك أو تسوية النزاعات (مثل نزاعات الفوترة أو المعاملات)؛ 10.2.3 تسهيل معالجة بطاقات الدفع عند السداد داخل خدماتنا ببطاقة دفع حيث نستعين بمزودي بوابات الدفع لمعالجة عملية الدفع.",
      },
      {
        en: "10.3 Disclosure to Service Providers and financial institutions partners: Third party service providers who help us to provide our Services, payment processing services, assist us in providing customize advertising, to assist us with the prevention, detection, mitigation, and investigation of potentially illegal acts, violations of our User Agreement, fraud and/or security breaches, bill collection, affiliate and rewards programs, co-branded credit cards and other business operations.",
        ar: "10.3 الإفصاح لمقدمي الخدمات وشركاء المؤسسات المالية: مقدمو الخدمات من الغير الذين يساعدوننا في تقديم خدماتنا، وخدمات معالجة المدفوعات، والمساعدة في تقديم الإعلانات المخصصة، والمساعدة في منع الأفعال غير النظامية المحتملة ومخالفات اتفاقية المستخدم والاحتيال و/أو الاختراقات الأمنية وكشفها والحد منها والتحقيق فيها، وتحصيل الفواتير، وبرامج الشراكة والمكافآت، والبطاقات الائتمانية ذات العلامات المشتركة، وغيرها من العمليات التجارية.",
      },
    ],
  },
  {
    heading: { en: "11. Permissions", ar: "11. الأذونات" },
    paragraphs: [
      {
        en: "We use the following permissions only to enhance App functionality: Camera: for photo and document capture. Read Phone State: to identify device activity. Get Accounts / Read Contacts: for emergency contact purposes. Location Permissions (ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, ACCESS_BACKGROUND_LOCATION): to provide accurate delivery and service tracking.",
        ar: "نستخدم الأذونات التالية فقط لتحسين وظائف التطبيق: الكاميرا: لالتقاط الصور والمستندات. قراءة حالة الهاتف: للتعرف على نشاط الجهاز. الوصول إلى الحسابات / قراءة جهات الاتصال: لأغراض الاتصال في حالات الطوارئ. أذونات الموقع (ACCESS_FINE_LOCATION وACCESS_COARSE_LOCATION وACCESS_BACKGROUND_LOCATION): لتوفير تتبع دقيق للتوصيل والخدمة.",
      },
    ],
  },
  {
    heading: { en: "12. Your Consent", ar: "12. موافقتك" },
    paragraphs: [
      {
        en: "By using the App, you consent to this Privacy Policy and the use of your Personal Information as described herein. IN WITNESS WHEREOF, users agree to the terms of this Privacy Policy by using the App or Services.",
        ar: "باستخدامك للتطبيق، فإنك توافق على سياسة الخصوصية هذه وعلى استخدام معلوماتك الشخصية على النحو الموضح فيها. وإشهاداً على ذلك، يوافق المستخدمون على أحكام سياسة الخصوصية هذه باستخدامهم للتطبيق أو الخدمات.",
      },
    ],
  },
  {
    heading: { en: "13. Contact Information", ar: "13. معلومات التواصل" },
    paragraphs: [
      {
        en: "If you have any questions or concerns, please reach out to us at info@rtdvvip.com.",
        ar: "إذا كانت لديك أي أسئلة أو استفسارات، فيرجى التواصل معنا عبر البريد الإلكتروني info@rtdvvip.com.",
      },
      {
        en: "We welcome your comments regarding this privacy statement at the contact address given at the App. Should there be any concerns about contravention of this Privacy Policy, we will employ all commercially reasonable efforts to address the same. The terms in this Policy may be changed by us at any time. Should you have concerns regarding this Policy or the Services that we offer, please feel free to write to us. IN WITNESS WHEREOF, all users or visitors of the App agree that they have read the terms mentioned in this Privacy Policy and agree to be bound by them for as long as they continue to either use the App or avail Services of the Company.",
        ar: "نرحب بملاحظاتكم بشأن بيان الخصوصية هذا على عنوان التواصل الموضح في التطبيق. وفي حال وجود أي مخاوف بشأن مخالفة سياسة الخصوصية هذه، فسنبذل جميع الجهود المعقولة تجارياً لمعالجتها. ويجوز لنا تغيير أحكام هذه السياسة في أي وقت. وإذا كانت لديك مخاوف بشأن هذه السياسة أو الخدمات التي نقدمها، فلا تتردد في مراسلتنا. وإشهاداً على ذلك، يقر جميع مستخدمي التطبيق أو زواره بأنهم قرأوا الأحكام الواردة في سياسة الخصوصية هذه ويوافقون على الالتزام بها طوال مدة استمرارهم في استخدام التطبيق أو الاستفادة من خدمات الشركة.",
      },
    ],
  },
  {
    heading: { en: "14. App Permissions Declaration", ar: "14. بيان أذونات التطبيق" },
    paragraphs: [
      {
        en: "We are using the following permission set for only input purposes. These permissions are not used to store any type of personal information from the user: android.permission.CAMERA, android.permission.READ_PHONE_STATE, android.permission.GET_ACCOUNTS, android.permission.READ_CONTACTS. Above authorizations are utilized distinctly to capture data from the camera, read phone state, and read contacts for emergency call purposes. User data taken under these authorizations is appropriately secured and governed by Google's consent policies.",
        ar: "نستخدم مجموعة الأذونات التالية لأغراض الإدخال فقط، ولا تستخدم هذه الأذونات لتخزين أي نوع من المعلومات الشخصية للمستخدم: android.permission.CAMERA وandroid.permission.READ_PHONE_STATE وandroid.permission.GET_ACCOUNTS وandroid.permission.READ_CONTACTS. وتستخدم الأذونات المذكورة حصراً لالتقاط البيانات من الكاميرا وقراءة حالة الهاتف وقراءة جهات الاتصال لأغراض الاتصال في حالات الطوارئ، وتُؤمَّن بيانات المستخدم المأخوذة بموجب هذه الأذونات بشكل مناسب وفقاً لسياسات موافقات Google.",
      },
      {
        en: "Location Permission Declaration: ACCESS_FINE_LOCATION & ACCESS_COARSE_LOCATION are used to access location, after the user's permission, for accurate delivery of the product to the customer's door. Location service is used under the privacy policy of Google Play Developer Program Policies. We don't share any type of location data or customer information with any additional resources. ACCESS_BACKGROUND_LOCATION is used for delivery/service (for example, food, package) tracking on the user side, under the same policies.",
        ar: "بيان إذن الموقع: يستخدم إذنا ACCESS_FINE_LOCATION وACCESS_COARSE_LOCATION للوصول إلى الموقع بعد موافقة المستخدم، وذلك لتوصيل المنتج بدقة إلى باب العميل. وتستخدم خدمة الموقع بموجب سياسات برنامج مطوري Google Play. ولا نشارك أي نوع من بيانات الموقع أو معلومات العملاء مع أي جهات إضافية. ويستخدم إذن ACCESS_BACKGROUND_LOCATION لتتبع التوصيل أو الخدمة (مثل الطعام أو الطرود) من جانب المستخدم، وفقاً للسياسات نفسها.",
      },
    ],
  },
];
