/**
 * Project catalogue. All copy comes from the current CV
 * (Mostafa_Soliman_ReactNative_CV.pdf) and the owner's brief — do not
 * invent new facts here.
 *
 * title / role / description may be a language-neutral string (the tech
 * tags, for instance) or an { en, ar } pair — resolved through pick()
 * from scripts/modules/i18n.js.
 * images  : published WebP files (see readme → "Converting the screenshots")
 * links   : a control only renders when its value is a non-empty string
 * alts    : optional per-image alt text ({en, ar}[] aligned with images)
 * section : "previous" renders a "Previous Android work" group heading
 *           before the first project carrying it
 * blur    : true keeps the screenshots softened until the client approves
 */
export const projects = [
  {
    id: "tams-requester",
    title: "TAMS Requester",
    role: {
      en: "Freelance React Native Developer · Tabiyin Technologies",
      ar: "مطوّر React Native مستقل · Tabiyin Technologies",
    },
    description: {
      en: "Lets employees report maintenance issues with photos and precise GPS, pick the exact location on an interactive map, select site, asset, and priority, track request status and timeline activity, and reply through worklog comments, with multi-organization sign-in. The app is now being published on Google Play.",
      ar: "يتيح للموظفين الإبلاغ عن مشاكل الصيانة بالصور وGPS الدقيق، وتحديد الموقع بدقة على خريطة تفاعلية، واختيار الموقع والأصل والأولوية، وتتبّع حالة الطلب وسجلّ النشاط، والرد عبر تعليقات سجلّ العمل، مع تسجيل دخول متعدد المنظمات. التطبيق يُنشر الآن على Google Play.",
    },
    details: {
      en: "Built with React Native (Expo, TypeScript) in an Expo monorepo with shared packages, including a shared API layer, secure photo uploads with a persistent upload queue, and Arabic/English localization with RTL support. EAS build profiles and separate development/production environments were configured, along with Google Play release preparation under the client's developer account.",
      ar: "تم بناؤه بـ React Native (Expo, TypeScript) ضمن Expo monorepo مع حزم مشتركة وطبقة API مشتركة، ورفع صور آمن مع قائمة رفع دائمة، وتوطين عربي/إنجليزي مع دعم RTL. وتم إعداد EAS build profiles وبيئات تطوير/إنتاج منفصلة، وتجهيز النشر على Google Play ضمن حساب المطوّر الخاص بالعميل.",
    },
    tech: ["React Native", "Expo", "TypeScript"],
    period: "Sep 2026 — Present",
    type: "freelance",
    status: "publishing",
    images: [
      "assets/projects/tams-1.webp",
      "assets/projects/tams-2.webp",
      "assets/projects/tams-3.webp",
      "assets/projects/tams-4.webp",
      "assets/projects/tams-5.webp",
      "assets/projects/tams-6.webp",
    ],
    alts: [
      { en: "TAMS Requester – app launch screen", ar: "TAMS Requester – شاشة انطلاق التطبيق" },
      { en: "TAMS Requester – report an issue, issue details screen", ar: "TAMS Requester – شاشة الإبلاغ عن مشكلة، تفاصيل المشكلة" },
      { en: "TAMS Requester – home screen with recent requests", ar: "TAMS Requester – الشاشة الرئيسية مع أحدث الطلبات" },
      { en: "TAMS Requester – report an issue form screen", ar: "TAMS Requester – نموذج الإبلاغ عن مشكلة" },
      { en: "TAMS Requester – review request screen", ar: "TAMS Requester – شاشة مراجعة الطلب" },
      { en: "TAMS Requester – report an issue, empty form screen", ar: "TAMS Requester – شاشة الإبلاغ عن مشكلة، نموذج فارغ" },
    ],
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "tams-field",
    title: "TAMS Field",
    role: {
      en: "Freelance React Native Developer · Tabiyin Technologies",
      ar: "مطوّر React Native مستقل · Tabiyin Technologies",
    },
    description: {
      en: "Lets field technicians execute assigned work orders on-site (start, hold, resume, complete), log work with comments, labor, materials, and meter readings, document each stage with before/during/after photos, scan asset and location QR codes, capture asset GPS location and place it on an interactive map, and record condition assessments. The app is now being published on Google Play.",
      ar: "يتيح للفنيين الميدانيين تنفيذ أوامر العمل المسندة إليهم في الموقع (بدء، إيقاف مؤقت، استئناف، إكمال)، وتسجيل العمل بالتعليقات والعمالة والمواد وقراءات العدادات، وتوثيق كل مرحلة بصور قبل/أثناء/بعد، ومسح رموز QR الخاصة بالأصول والمواقع، والتقاط موقع GPS للأصل ووضعه على خريطة تفاعلية، وتسجيل تقييمات الحالة. التطبيق يُنشر الآن على Google Play.",
    },
    details: {
      en: "Built with React Native (Expo, TypeScript) in an Expo monorepo with shared packages, including a shared API layer, secure photo uploads with a persistent upload queue, and Arabic/English localization with RTL support. EAS build profiles and separate development/production environments were configured, along with Google Play release preparation under the client's developer account.",
      ar: "تم بناؤه بـ React Native (Expo, TypeScript) ضمن Expo monorepo مع حزم مشتركة وطبقة API مشتركة، ورفع صور آمن مع قائمة رفع دائمة، وتوطين عربي/إنجليزي مع دعم RTL. وتم إعداد EAS build profiles وبيئات تطوير/إنتاج منفصلة، وتجهيز النشر على Google Play ضمن حساب المطوّر الخاص بالعميل.",
    },
    tech: ["React Native", "Expo", "TypeScript"],
    period: "Sep 2026 — Present",
    type: "freelance",
    status: "publishing",
    images: [
      "assets/projects/tamsfiled-0.webp",
      "assets/projects/tamsfiled-1.webp",
      "assets/projects/tamsfiled-2.webp",
      "assets/projects/tamsfiled-3.webp",
      "assets/projects/tamsfiled-4.webp",
      "assets/projects/tamsfiled-6.webp",
      "assets/projects/tamsfiled-7.webp",
      "assets/projects/tamsfiled-8.webp",
    ],
    alts: [
      { en: "TAMS Field – app launch screen", ar: "TAMS Field – شاشة انطلاق التطبيق" },
      { en: "TAMS Field – home screen with work order counts", ar: "TAMS Field – الشاشة الرئيسية مع أعداد أوامر العمل" },
      { en: "TAMS Field – work orders list screen", ar: "TAMS Field – شاشة قائمة أوامر العمل" },
      { en: "TAMS Field – work order details screen", ar: "TAMS Field – شاشة تفاصيل أمر العمل" },
      { en: "TAMS Field – attach photos screen", ar: "TAMS Field – شاشة إرفاق الصور" },
      { en: "TAMS Field – work orders in progress screen", ar: "TAMS Field – شاشة أوامر العمل قيد التنفيذ" },
      { en: "TAMS Field – profile screen", ar: "TAMS Field – شاشة الملف الشخصي" },
      { en: "TAMS Field – asset details with meter readings screen", ar: "TAMS Field – شاشة تفاصيل الأصل مع قراءات العداد" },
    ],
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "flod",
    title: "FLOD",
    role: {
      en: "React Native Developer · Fodek",
      ar: "مطوّر React Native · Fodek",
    },
    description: {
      en: "Production cross-platform application serving the Saudi market, including restaurant management, subscriptions, payments, and related business workflows. FLOD recorded 8K+ first-time iOS downloads in a 90-day period during the project.",
      ar: "تطبيق cross-platform إنتاجي يخدم السوق السعودي، يشمل إدارة المطاعم والاشتراكات والمدفوعات وسير الأعمال ذات الصلة. حقّق FLOD أكثر من 8K تحميل iOS لأول مرة خلال 90 يومًا أثناء المشروع.",
    },
    tech: ["React Native", "Expo", "TypeScript"],
    period: "Nov 2025 — Oct 2026",
    status: "live",
    images: [
      "assets/projects/flod-1.webp",
      "assets/projects/flod-2.webp",
      "assets/projects/flod-3.webp",
    ],
    links: {
      appStore: "https://apps.apple.com/sa/app/flod/id6754557459",
      playStore:
        "https://play.google.com/store/apps/details?id=com.fodek.flod",
      site: "",
      repo: "",
    },
    blur: false,
  },

  {
    id: "macrohub",
    title: "MacroHub",
    role: {
      en: "React Native Developer · Fodek",
      ar: "مطوّر React Native · Fodek",
    },
    description: {
      en: "Production cross-platform mobile application serving the Saudi market, developed at Fodek alongside FLOD.",
      ar: "تطبيق موبايل cross-platform إنتاجي يخدم السوق السعودي، تم تطويره في Fodek إلى جانب FLOD.",
    },
    tech: ["React Native", "Expo", "TypeScript"],
    period: "Nov 2025 — Oct 2026",
    status: "",
    images: [],
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "kunooz-alsunnah",
    title: { en: "Kunooz Al-Sunnah", ar: "كنوز السنة" },
    role: {
      en: "Volunteer project (React Native)",
      ar: "مشروع تطوّعي (React Native)",
    },
    description: {
      en: "Offline, Arabic-first (RTL) app with 447 hadith in 22 topical sections, daily reading challenge, favorites, personal notes, and sharing as designed images or text. In beta testing.",
      ar: "تطبيق عربي (RTL) يعمل دون إنترنت يضم 447 حديثًا في 22 قسمًا موضوعيًا، مع تحدّي قراءة يومي ومفضلة وملاحظات شخصية ومشاركة كصور مصمّمة أو كنص. في مرحلة الاختبار التجريبي.",
    },
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "AsyncStorage",
      "React Native SVG",
      "EAS Build & Updates",
    ],
    period: "2026 — Present",
    platforms: "Android & iOS",
    type: "volunteer",
    status: "beta",
    images: [
      "assets/projects/kunooz-alsunnah-0.webp",
      "assets/projects/kunooz-alsunnah-1.webp",
      "assets/projects/kunooz-alsunnah-2.webp",
      "assets/projects/kunooz-alsunnah-3.webp",
      "assets/projects/kunooz-alsunnah-4.webp",
      "assets/projects/kunooz-alsunnah-5.webp",
      "assets/projects/kunooz-alsunnah-6.webp",
      "assets/projects/kunooz-alsunnah-7.webp",
      "assets/projects/kunooz-alsunnah-8.webp",
      "assets/projects/kunooz-alsunnah-9.webp",
    ],
    alt: {
      en: "Kunooz Al-Sunnah — screenshot {n}",
      ar: "كنوز السنة — لقطة شاشة {n}",
    },
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "azkar-tarafay-alnahar",
    title: "أذكار طرفي النهار",
    role: {
      en: "Volunteer project (React Native)",
      ar: "مشروع تطوّعي (React Native)",
    },
    description: {
      en: "Arabic RTL apps in final stage; the two azkar apps provide morning and evening azkar sets.",
      ar: "تطبيقات عربية RTL في المرحلة النهائية؛ ويوفّر تطبيقا الأذكار مجموعتي أذكار الصباح والمساء.",
    },
    tech: ["React Native", "Expo"],
    period: "2026 — Present",
    type: "volunteer",
    status: "finalStage",
    images: [
      "assets/projects/azkar-taraf-0.webp",
      "assets/projects/azkar-taraf-1.webp",
      "assets/projects/azkar-taraf-2.webp",
      "assets/projects/azkar-taraf-3.webp",
      "assets/projects/azkar-taraf-4.webp",
      "assets/projects/azkar-taraf-5.webp",
    ],
    alt: {
      en: "أذكار طرفي النهار — screenshot {n}",
      ar: "أذكار طرفي النهار — لقطة شاشة {n}",
    },
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "azkar-taha-yaqoub",
    title: "أذكار طه يعقوب",
    role: {
      en: "Volunteer project (React Native)",
      ar: "مشروع تطوّعي (React Native)",
    },
    description: {
      en: "Arabic RTL apps in final stage; the two azkar apps provide morning and evening azkar sets.",
      ar: "تطبيقات عربية RTL في المرحلة النهائية؛ ويوفّر تطبيقا الأذكار مجموعتي أذكار الصباح والمساء.",
    },
    tech: ["React Native", "Expo"],
    period: "2026 — Present",
    type: "volunteer",
    status: "finalStage",
    images: [
      "assets/projects/azkar-tha-yaqoub-0.webp",
      "assets/projects/azkar-tha-yaqoub-1.webp",
      "assets/projects/azkar-tha-yaqoub-2.webp",
      "assets/projects/azkar-tha-yaqoub-3.webp",
      "assets/projects/azkar-tha-yaqoub-4.webp",
      "assets/projects/azkar-tha-yaqoub-5.webp",
      "assets/projects/azkar-tha-yaqoub-6.webp",
      "assets/projects/azkar-tha-yaqoub-7.webp",
      "assets/projects/azkar-tha-yaqoub-8.webp",
      "assets/projects/azkar-tha-yaqoub-9.webp",
    ],
    alt: {
      en: "أذكار طه يعقوب — screenshot {n}",
      ar: "أذكار طه يعقوب — لقطة شاشة {n}",
    },
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "uns-almuttaqin",
    title: "أنس المتقين",
    role: {
      en: "Volunteer project (React Native)",
      ar: "مشروع تطوّعي (React Native)",
    },
    description: {
      en: "Arabic RTL apps in final stage; the two azkar apps provide morning and evening azkar sets.",
      ar: "تطبيقات عربية RTL في المرحلة النهائية؛ ويوفّر تطبيقا الأذكار مجموعتي أذكار الصباح والمساء.",
    },
    tech: ["React Native", "Expo"],
    period: "2026 — Present",
    type: "volunteer",
    status: "finalStage",
    images: [
      "assets/projects/uns-almuttaqin-0.webp",
      "assets/projects/uns-almuttaqin-1.webp",
      "assets/projects/uns-almuttaqin-2.webp",
      "assets/projects/uns-almuttaqin-3.webp",
      "assets/projects/uns-almuttaqin-4.webp",
      "assets/projects/uns-almuttaqin-5.webp",
      "assets/projects/uns-almuttaqin-6.webp",
      "assets/projects/uns-almuttaqin-7.webp",
      "assets/projects/uns-almuttaqin-8.webp",
      "assets/projects/uns-almuttaqin-9.webp",
    ],
    alt: {
      en: "أنس المتقين — screenshot {n}",
      ar: "أنس المتقين — لقطة شاشة {n}",
    },
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "mini-market",
    title: "Mini Market",
    role: {
      en: "Android Developer · BonianTech",
      ar: "مطوّر Android · BonianTech",
    },
    description: {
      en: "Android e-commerce application with store management, inventory, authentication, product browsing, and purchasing workflows.",
      ar: "تطبيق Android للتجارة الإلكترونية مع إدارة متاجر ومخزون ومصادقة وتصفّح منتجات وعمليات شراء.",
    },
    tech: ["Kotlin", "MVVM", "Retrofit"],
    period: "Jan 2024 — Nov 2024",
    section: "previous",
    status: "",
    images: [
      "assets/projects/mini-1.webp",
      "assets/projects/mini-2.webp",
      "assets/projects/mini-3.webp",
      "assets/projects/mini-5.webp",
      "assets/projects/mini-6.webp",
      "assets/projects/mini-7.webp",
    ],
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "hajj-platform",
    title: "Hajj Platform",
    role: {
      en: "Android Developer · BonianTech",
      ar: "مطوّر Android · BonianTech",
    },
    description: {
      en: "Educational Android application featuring Hajj lessons, videos, quizzes, and progress tracking.",
      ar: "تطبيق Android تعليمي يضم دروسًا وفيديوهات واختبارات وتتبّعًا للتقدّم حول الحج.",
    },
    tech: ["Kotlin", "MVVM", "Retrofit"],
    period: "Apr 2024 — Sep 2024",
    section: "previous",
    status: "",
    images: [
      "assets/projects/hajjij-1.webp",
      "assets/projects/hajjij-2.webp",
      "assets/projects/hajjij-3.webp",
      "assets/projects/hajjij-4.webp",
    ],
    links: {
      appStore: "",
      playStore:
        "https://play.google.com/store/apps/details?id=com.boniantech.hajij",
      site: "",
      repo: "",
    },
    blur: false,
  },
];

/** Link key → i18n key used for the button label. */
export const LINK_LABELS = {
  appStore: "store",
  playStore: "play",
  site: "site",
  repo: "repo",
};
