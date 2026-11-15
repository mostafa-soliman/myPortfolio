/**
 * Project catalogue. Descriptions are copied verbatim from the approved
 * copy deck; roles and periods come straight from the CV — do not invent
 * new facts here.
 *
 * title / role / description may be a language-neutral string (the tech
 * tags, for instance) or an { en, ar } pair — resolved through pick()
 * from scripts/modules/i18n.js.
 * images  : published WebP files (see readme → "Converting the screenshots")
 * links   : a control only renders when its value is a non-empty string
 * blur    : true keeps the screenshots softened until the client approves
 *
 * Optional fields (absent = nothing renders):
 *   type      : extra badge key (i18n), shown before the status badge
 *   tagline   : one-line hook above the description
 *   details   : long description inside the expanded body
 *   features  : { label: {en,ar}, items: {en: [], ar: []} } bulleted list
 *   platforms : appended to the role · period meta line
 *   alt       : per-language screenshot alt template with a {n} placeholder
 */
export const projects = [
  {
    id: "kunooz-alsunnah",
    title: { en: "Kunooz Al-Sunnah", ar: "كنوز السنة" },
    tagline: {
      en: "A mobile app for browsing prophetic hadith by topic, with a daily reading challenge and shareable cards.",
      ar: "تطبيق موبايل لقراءة الأحاديث النبوية مبوّبة حسب الموضوع، مع تحدّي قراءة يومي وبطاقات قابلة للمشاركة.",
    },
    role: {
      en: "Freelance mobile app development (React Native)",
      ar: "تطوير تطبيق موبايل (عمل حر)",
    },
    description: {
      en: "An offline Arabic-first (RTL) app with 447 hadith organized into 22 topical sections, a daily reading challenge, favorites, and sharing as designed images or text.",
      ar: "تطبيق عربي يعمل دون إنترنت يضم 447 حديثًا نبويًا في 22 قسمًا موضوعيًا، مع تحدّي قراءة يومي، ومفضلة، ومشاركة الأحاديث كصور مصمّمة أو كنص.",
    },
    details: {
      en: "Kunooz Al-Sunnah gathers prophetic hadith into 22 topical sections across 7 groups, so readers can pick a subject and read at their own pace. Each hadith shows its narrator and source, can be read with or without diacritics (tashkeel), and supports personal notes. A daily reading challenge keeps users consistent with a daily goal, a streak counter, points and badges. Any hadith can be shared as a designed image (several themes and sizes) or as text, with or without diacritics. The app is fully RTL on any device language, supports light and dark mode, works completely offline, and stores user data on the device only.",
      ar: "يجمع «كنوز السنة» الأحاديث النبوية في 22 قسمًا موضوعيًا ضمن 7 مجموعات، ليختار القارئ الموضوع الذي يريده ويقرأ بالوتيرة التي تناسبه. يعرض التطبيق لكل حديث الراوي والمصدر، ويمكن قراءته بالتشكيل أو بدونه وإضافة ملاحظة شخصية عليه. ويحفّز تحدّي القراءة اليومي على الاستمرار من خلال هدف يومي وعدّاد أيام متتالية ونقاط وأوسمة. ويمكن مشاركة أي حديث كصورة مصمّمة بعدة أشكال وقياسات أو كنص، بالتشكيل أو بدونه. والتطبيق من اليمين لليسار على أي لغة للجهاز، ويدعم الوضع الفاتح والداكن، ويعمل بالكامل دون اتصال، ويحفظ بيانات المستخدم على جهازه فقط.",
    },
    features: {
      label: { en: "Key features:", ar: "أبرز المميزات:" },
      items: {
        en: [
          "447 hadith in 22 topical sections (7 groups)",
          "Reader with optional diacritics, narrator, source and full chain/variants",
          "Diacritics-insensitive search across sections and hadith",
          "Daily reading challenge: goal, streak, points, badges",
          "Favorites and a personal note for each hadith",
          "Share as image (multiple themes and sizes) or text, with or without diacritics",
          "Always right-to-left, light/dark mode, fully offline",
        ],
        ar: [
          "447 حديثًا في 22 قسمًا موضوعيًا (7 مجموعات)",
          "قارئ بتشكيل اختياري مع الراوي والمصدر والسند والروايات",
          "بحث لا يتأثر بالتشكيل في الأقسام والأحاديث",
          "تحدّي قراءة يومي: هدف وسلسلة أيام ونقاط وأوسمة",
          "مفضلة وملاحظة شخصية لكل حديث",
          "مشاركة كصورة (عدة تصاميم وقياسات) أو كنص، بالتشكيل أو بدونه",
          "اتجاه عربي دائمًا، وضع فاتح وداكن، ويعمل دون إنترنت",
        ],
      },
    },
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Zustand",
      "AsyncStorage",
      "React Native SVG",
      "EAS Build & Updates",
      "Jest",
    ],
    period: "2026 — Present",
    platforms: "Android & iOS",
    type: "freelance",
    status: "beta",
    images: [
      "assets/projects/kunooz-alsunnah (0).webp",
      "assets/projects/kunooz-alsunnah (1).webp",
      "assets/projects/kunooz-alsunnah (2).webp",
      "assets/projects/kunooz-alsunnah (3).webp",
      "assets/projects/kunooz-alsunnah (4).webp",
      "assets/projects/kunooz-alsunnah (5).webp",
      "assets/projects/kunooz-alsunnah (6).webp",
      "assets/projects/kunooz-alsunnah (7).webp",
      "assets/projects/kunooz-alsunnah (8).webp",
      "assets/projects/kunooz-alsunnah (9).webp",
    ],
    alt: {
      en: "Kunooz Al-Sunnah — screenshot {n}",
      ar: "كنوز السنة — لقطة شاشة {n}",
    },
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "flod",
    title: "FLOD",
    role: "React Native Developer",
    description: {
      en: "Restaurant subscription app for the Saudi market: plan selection, branches, payment summary, confirmation and subscription freezing.",
      ar: "تطبيق اشتراكات مطاعم للسوق السعودي: اختيار الباقة والفرع وملخص الدفع والتأكيد وتجميد الاشتراك.",
    },
    tech: ["React Native", "Expo", "TypeScript"],
    period: "Nov 2025 — Present",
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
    role: "React Native Developer",
    description: {
      en: "Production cross-platform app for the Saudi market, built with Fodek.",
      ar: "تطبيق cross-platform للسوق السعودي، تم تنفيذه ضمن فريق Fodek.",
    },
    tech: ["React Native", "Expo", "TypeScript"],
    period: "Nov 2025 — Present",
    status: "",
    images: [],
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "tams",
    title: "TAMS",
    role: "",
    description: {
      en: "Service request management app: request creation, details, status tracking, API integration and location features.",
      ar: "تطبيق إدارة طلبات الخدمة: إنشاء الطلبات والتفاصيل وتتبع الحالة وتكامل API وخصائص الموقع.",
    },
    tech: ["React Native", "Expo", "TypeScript"],
    period: "",
    status: "dev",
    images: [
      "assets/projects/tams-1.webp",
      "assets/projects/tams-2.webp",
      "assets/projects/tams-3.webp",
      "assets/projects/tams-4.webp",
      "assets/projects/tams-5.webp",
      "assets/projects/tams-6.webp",
    ],
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: true,
  },

  {
    id: "mini-market",
    title: "Mini Market",
    role: "Android Developer",
    description: {
      en: "E-commerce Android app where users create stores, manage inventory and track sales.",
      ar: "تطبيق متجر Android لإنشاء المتاجر وإدارة المخزون وتتبع المبيعات.",
    },
    tech: ["Kotlin", "MVVM", "Retrofit"],
    period: "Jan 2024 — Nov 2024",
    status: "",
    images: [
      "assets/projects/mini-1.webp",
      "assets/projects/mini-2.webp",
      "assets/projects/mini-3.webp",
      "assets/projects/mini-4.webp",
      "assets/projects/mini-5.webp",
      "assets/projects/mini-6.webp",
      "assets/projects/mini-7.webp",
    ],
    links: { appStore: "", playStore: "", site: "", repo: "" },
    blur: false,
  },

  {
    id: "hajjij",
    title: "Hajjij",
    role: "Android Developer",
    description: {
      en: "Hajj educational app with learning material, multimedia content and quizzes.",
      ar: "تطبيق تعليمي عن الحج بمواد تعليمية ووسائط واختبارات.",
    },
    tech: ["Kotlin", "MVVM", "Retrofit"],
    period: "Apr 2024 — Sep 2024",
    status: "live",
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

  {
    id: "prophets-call",
    title: "Prophets Call",
    role: "Frontend Developer",
    description: {
      en: "Enhanced and debugged the front-end of a religious content website with a responsive UI.",
      ar: "تحسين وإصلاح الـ front-end لموقع دعوة الأنبياء مع واجهة responsive.",
    },
    tech: ["HTML", "CSS", "AngularJS"],
    period: "Oct 2023 — Dec 2023",
    status: "web",
    images: [],
    links: {
      appStore: "",
      playStore: "",
      site: "https://callprophets.com/",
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
