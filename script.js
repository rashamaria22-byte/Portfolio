/**
 * ==========================================================================
 * Rasha Maria — UI/UX Designer Portfolio
 * Pure Vanilla JavaScript (ES6+)
 * ==========================================================================
 * Quick Configuration:
 * Update the values inside PORTFOLIO_CONFIG when your real assets or URLs
 * are ready. Leave empty strings ('') to keep clearly labeled placeholders.
 */

const PORTFOLIO_CONFIG = {
  // Place your PDF at assets/cv/Rasha-Maria-CV.pdf (or update this path)
  cvUrl: 'assets/cv/Rasha-Maria-CV.pdf',

  // Paste your Figma / interactive prototype URL here when ready
  prototypeUrl: '',

  // Paste your real social profile URLs here when ready
  social: {
    linkedin: '',
    behance: ''
  },

  // Baqi case study visual paths (replace or add matching files in assets/images/baqi/)
  baqiImages: [
    'assets/images/baqi/01-overview.png',
    'assets/images/baqi/02-problem-statement.png',
    'assets/images/baqi/03-research-discovery.png',
    'assets/images/baqi/04-user-personas.png',
    'assets/images/baqi/05-user-flow.png',
    'assets/images/baqi/06-wireframes.png',
    'assets/images/baqi/07-ui-design.png',
    'assets/images/baqi/08-final-screens.png',
    'assets/images/baqi/09-interactive-prototype.png'
  ]
};

/* ==========================================================================
   1. BILINGUAL TRANSLATIONS (ENGLISH & ARABIC)
   ========================================================================== */
const TRANSLATIONS = {
  en: {
    meta: {
      title: 'Rasha Maria — UI/UX Designer Portfolio'
    },
    a11y: {
      skip: 'Skip to main content',
      switchToAr: 'Switch language to Arabic',
      switchToEn: 'Switch language to English',
      toggleTheme: 'Toggle color theme',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      closeLightbox: 'Close lightbox',
      prevImage: 'Previous visual',
      nextImage: 'Next visual',
      copyEmail: 'Copy email address'
    },
    brand: {
      name: 'Rasha Maria',
      role: 'UI/UX Designer'
    },
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
      downloadCv: 'Download CV'
    },
    hero: {
      role: 'UI/UX Designer',
      name: 'Rasha Maria',
      headline: 'Designing digital experiences that are simple, useful, and meaningful.',
      subtext:
        'Beginner UI/UX Designer with a Special Education background, passionate about empathetic research, clear structure, and thoughtful visual craft.',
      viewWork: 'View My Work',
      contactMe: 'Contact Me',
      photoAlt: 'Portrait of Rasha Maria, UI/UX Designer',
      placeholderBadge: 'Profile Photo Placeholder',
      placeholderHint: 'Add your portrait at assets/images/profile.jpg'
    },
    about: {
      eyebrow: 'Introduction',
      title: 'About Me',
      p1: 'I am Rasha Maria, a beginner UI/UX Designer with an academic background in Special Education from Damietta University. My studies shaped how I observe human behavior, communicate clearly, and value accessibility and empathy in every interaction.',
      p2: 'I am dedicated to creating user-centered digital experiences grounded in UX research and genuine understanding of user needs. Whether mapping out flows or refining visual hierarchy, I enjoy solving usability problems with clarity and attention to detail.',
      highlight1: 'Creating user-centered digital experiences',
      highlight2: 'UX research and understanding user needs',
      highlight3: 'Solving usability problems with structured thinking',
      highlight4: 'Visual design and thoughtful attention to detail',
      eduLabel: 'Education',
      eduDegree: 'Special Education Degree',
      eduUniversity: 'Damietta University',
      eduYear: 'Graduation Year: 2025',
      trainingLabel: 'Training & Certifications',
      training1: 'UI/UX Design Scholarship — NTI (National Telecommunication Institute)',
      training2: 'ICDL Certificate'
    },
    skills: {
      eyebrow: 'Core Capabilities',
      title: 'Skills',
      subtitle: 'Foundational UI/UX disciplines and tools I practice and continue to strengthen.',
      level: 'Beginner',
      items: {
        uiDesign: 'UI Design',
        uxResearch: 'UX Research',
        wireframing: 'Wireframing',
        prototyping: 'Prototyping',
        userFlow: 'User Flow',
        userPersonas: 'User Personas',
        designSystems: 'Design Systems',
        figma: 'Figma'
      }
    },
    projects: {
      eyebrow: 'Featured Case Study',
      title: 'Baqi (باقي)',
      type: 'Mobile Application — Full UX/UI Case Study',
      introTitle: 'Sustainable Material Exchange Marketplace',
      introDesc:
        'Baqi is a marketplace concept that connects sellers who have leftover raw materials with buyers who need those materials. It focuses on reuse and exchange of usable materials instead of treating them as waste.',
      viewPrototype: 'View Prototype',
      prototypePlaceholderNote: 'Prototype URL placeholder — add Figma link when ready',
      prototypeReadyNote: 'Interactive prototype link active',
      metaRoleLabel: 'Role',
      metaRoleValue: 'UI/UX Designer',
      metaPlatformLabel: 'Platform',
      metaPlatformValue: 'Mobile Application',
      metaScopeLabel: 'Scope',
      metaScopeValue: 'End-to-End UX/UI Case Study'
    },
    caseStudy: {
      stageTag: 'Case Study Stage',
      prevStage: 'Previous Stage',
      nextStage: 'Next Stage',
      inspect: 'Inspect',
      galleryTitle: 'Case Study Visual Gallery',
      gallerySubtitle:
        'Click any frame to inspect in full view, or replace placeholder files in assets/images/baqi/.',
      visualPlaceholderBadge: 'Visual Placeholder',
      noteBadge: 'Placeholder Notice',
      stages: [
        {
          shortTitle: 'Project Overview',
          title: '01. Project Overview',
          description:
            'Baqi (باقي) is a mobile marketplace concept designed to connect sellers with leftover raw materials and buyers who can repurpose them, encouraging material reuse instead of disposal.',
          note: 'Placeholder: Add project cover visual, timeline overview, and target audience summary image.',
          visualTitle: 'Baqi — Project Overview',
          alt: 'Baqi project overview placeholder'
        },
        {
          shortTitle: 'Problem Statement',
          title: '02. Problem Statement',
          description:
            'Usable leftover raw materials often go unused or are discarded because sellers lack a dedicated channel to list them and buyers lack an easy way to discover available surplus locally.',
          note: 'Placeholder: Add documented problem statement board and core challenge framing.',
          visualTitle: 'Baqi — Problem Statement',
          alt: 'Baqi problem statement placeholder'
        },
        {
          shortTitle: 'Research & Discovery',
          title: '03. Research & Discovery',
          description:
            'Exploratory discovery focused on understanding how sellers store or dispose of leftover materials and how buyers search for affordable raw supplies.',
          note: 'Placeholder: No fabricated data shown. Insert real interview notes, survey findings, or affinity maps here.',
          visualTitle: 'Baqi — Research & Discovery',
          alt: 'Baqi research and discovery placeholder'
        },
        {
          shortTitle: 'User Personas',
          title: '04. User Personas',
          description:
            'Representing both sides of the marketplace: sellers offering leftover raw materials and buyers seeking specific usable quantities.',
          note: 'Placeholder: Insert your primary seller and buyer persona cards from Figma here.',
          visualTitle: 'Baqi — User Personas',
          alt: 'Baqi user personas placeholder'
        },
        {
          shortTitle: 'User Flow',
          title: '05. User Flow',
          description:
            'Mapping the core journeys for browsing material listings, publishing a leftover material offer, and connecting buyers with sellers.',
          note: 'Placeholder: Add exported user flow diagram showing onboarding, listing, and discovery paths.',
          visualTitle: 'Baqi — User Flow',
          alt: 'Baqi user flow placeholder'
        },
        {
          shortTitle: 'Wireframes',
          title: '06. Wireframes',
          description:
            'Low-fidelity structural layouts prioritizing clear categorization, material condition visibility, and straightforward navigation.',
          note: 'Placeholder: Insert low-fidelity wireframe screens before visual styling.',
          visualTitle: 'Baqi — Wireframes',
          alt: 'Baqi wireframes placeholder'
        },
        {
          shortTitle: 'UI Design',
          title: '07. UI Design',
          description:
            'Visual language exploration including color palette, typography scale, iconography, and reusable mobile interface components.',
          note: 'Placeholder: Add Baqi style guide, color tokens, typography, and component sheet here.',
          visualTitle: 'Baqi — UI Design System',
          alt: 'Baqi UI design system placeholder'
        },
        {
          shortTitle: 'Final Screens',
          title: '08. Final Screens',
          description:
            'High-fidelity mobile screens bringing together listing discovery, material details, and seller posting flows in a cohesive interface.',
          note: 'Placeholder: Insert final high-fidelity Baqi app mockups here (no fake screens generated).',
          visualTitle: 'Baqi — Final Screens',
          alt: 'Baqi final screens placeholder'
        },
        {
          shortTitle: 'Interactive Prototype',
          title: '09. Interactive Prototype',
          description:
            'Connected Figma prototype demonstrating screen-to-screen transitions and core user interactions across the Baqi mobile experience.',
          note: 'Placeholder: Add your Figma prototype link in script.js (PORTFOLIO_CONFIG.prototypeUrl) and preview frame here.',
          visualTitle: 'Baqi — Interactive Prototype',
          alt: 'Baqi interactive prototype placeholder'
        }
      ]
    },
    services: {
      eyebrow: 'How I Can Help',
      title: 'Services',
      subtitle: 'Focused design support for early-stage products, concepts, and mobile experiences.',
      cta: "Let's Work Together",
      items: [
        {
          title: 'UI Design',
          desc: 'Clean, balanced interfaces with clear visual hierarchy, readable typography, and consistent component styling.'
        },
        {
          title: 'UX Research',
          desc: 'Exploring user needs, defining problem statements, and structuring user personas to guide thoughtful decisions.'
        },
        {
          title: 'Wireframing',
          desc: 'Translating user flows into clear low-fidelity layouts to validate structure and content before visual polish.'
        },
        {
          title: 'Interactive Prototyping',
          desc: 'Clickable prototypes in Figma that demonstrate screen transitions, task flows, and interaction logic.'
        },
        {
          title: 'Mobile App Design',
          desc: 'End-to-end mobile interface design focused on clarity, accessibility, and effortless everyday usability.'
        }
      ]
    },
    process: {
      eyebrow: 'Methodology',
      title: 'My Design Process',
      steps: [
        {
          title: 'Research & Discovery',
          desc: 'Understanding user goals, pain points, and context before jumping into visual solutions.'
        },
        {
          title: 'User Flow & Wireframes',
          desc: 'Structuring information architecture, user paths, and low-fidelity screen layouts.'
        },
        {
          title: 'UI Design',
          desc: 'Crafting accessible color systems, typography, spacing, and reusable UI components.'
        },
        {
          title: 'Prototyping & Delivery',
          desc: 'Connecting interactive flows, reviewing usability details, and preparing clean handoff files.'
        }
      ]
    },
    growth: {
      eyebrow: 'Continuous Learning',
      title: 'My Growth Plan',
      subtitle: 'Intentional learning areas and career directions I am actively working toward.',
      skillsHeading: 'Skills Development',
      skills: [
        'Improving Figma skills',
        'Developing UX Research skills',
        'Mastering UI Design principles',
        'Learning advanced Design Systems',
        'Improving usability testing skills'
      ],
      careerHeading: 'Career Goals',
      career: [
        'Build a strong professional portfolio',
        'Work on real-world design projects',
        'Collaborate with startups',
        'Work with freelance clients',
        'Continue growing as a UI/UX Designer'
      ]
    },
    certs: {
      eyebrow: 'Credentials',
      title: 'Certifications',
      placeholderBadge: 'Optional Certificate Placeholder',
      items: [
        {
          issuer: 'National Telecommunication Institute (NTI)',
          title: 'UI/UX Design Scholarship — NTI',
          alt: 'NTI UI/UX Design Scholarship certificate'
        },
        {
          issuer: 'Digital Literacy Certification',
          title: 'ICDL Certificate',
          alt: 'ICDL Certificate'
        }
      ]
    },
    contact: {
      eyebrow: 'Get In Touch',
      title: 'Contact',
      subtitle:
        'Open to junior UI/UX roles, internships, and thoughtful freelance collaborations. Feel free to reach out directly by email.',
      emailLabel: 'Email',
      copyEmail: 'Copy',
      copied: 'Copied',
      linkedinPlaceholder: 'Profile link placeholder — coming soon',
      behancePlaceholder: 'Portfolio link placeholder — coming soon',
      viewProfile: 'Visit Profile'
    },
    footer: {
      rights: 'All rights reserved.'
    },
    toast: {
      emailCopied: 'Email address copied to clipboard.',
      prototypePlaceholder:
        'Prototype URL is currently a placeholder. Add your Figma link in script.js (PORTFOLIO_CONFIG.prototypeUrl).'
    }
  },

  ar: {
    meta: {
      title: 'رشا ماريا — معرض أعمال مصممة UI/UX'
    },
    a11y: {
      skip: 'انتقل إلى المحتوى الرئيسي',
      switchToAr: 'التبديل إلى اللغة العربية',
      switchToEn: 'التبديل إلى اللغة الإنجليزية',
      toggleTheme: 'تبديل المظهر الفاتح والداكن',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      closeLightbox: 'إغلاق نافذة العرض',
      prevImage: 'الصورة السابقة',
      nextImage: 'الصورة التالية',
      copyEmail: 'نسخ البريد الإلكتروني'
    },
    brand: {
      name: 'رشا ماريا',
      role: 'مصممة واجهات وتجربة مستخدم'
    },
    nav: {
      home: 'الرئيسية',
      about: 'نبذة عني',
      skills: 'المهارات',
      projects: 'المشاريع',
      services: 'الخدمات',
      contact: 'التواصل',
      downloadCv: 'تحميل السيرة الذاتية'
    },
    hero: {
      role: 'مصممة واجهات وتجربة مستخدم (UI/UX)',
      name: 'رشا ماريا',
      headline: 'تصميم تجارب رقمية تتسم بالبساطة والفائدة والمعنى.',
      subtext:
        'مصممة UI/UX مبتدئة بخلفية أكاديمية في التربية الخاصة، شغوفة بأبحاث المستخدم، وبناء تجارب واضحة ومراعية لاحتياجات المستخدمين.',
      viewWork: 'استعراض أعمالي',
      contactMe: 'تواصل معي',
      photoAlt: 'صورة شخصية لرشا ماريا، مصممة UI/UX',
      placeholderBadge: 'مساحة مخصصة للصورة الشخصية',
      placeholderHint: 'أضيفي صورتك الشخصية في المسار assets/images/profile.jpg'
    },
    about: {
      eyebrow: 'مقدمة',
      title: 'نبذة عني',
      p1: 'أنا رشا ماريا، مصممة واجهات وتجربة مستخدم مبتدئة، أمتلك خلفية أكاديمية في التربية الخاصة من جامعة دمياط. ساعدتني دراستي على فهم السلوك الإنساني بدقة، والتواصل بوضوح، وتقدير إمكانية الوصول والتعاطف في كل تفاعل رقمي.',
      p2: 'أسعى إلى تصميم تجارب رقمية تتمحور حول المستخدم وتستند إلى أبحاث تجربة المستخدم وفهم احتياجاته الحقيقية، مع الاهتمام بحل مشكلات قابلية الاستخدام وتحقيق التوازن البصري والاهتمام بالتفاصيل.',
      highlight1: 'تصميم تجارب رقمية تتمحور حول المستخدم',
      highlight2: 'أبحاث تجربة المستخدم وفهم الاحتياجات الحقيقية',
      highlight3: 'حل مشكلات قابلية الاستخدام بأسلوب منظم',
      highlight4: 'التصميم البصري والعناية الدقيقة بالتفاصيل',
      eduLabel: 'التعليم',
      eduDegree: 'بكالوريوس التربية الخاصة',
      eduUniversity: 'جامعة دمياط',
      eduYear: 'سنة التخرج: 2025',
      trainingLabel: 'التدريب والشهادات',
      training1: 'منحة تصميم UI/UX — المعهد القومي للاتصالات (NTI)',
      training2: 'شهادة ICDL'
    },
    skills: {
      eyebrow: 'القدرات الأساسية',
      title: 'المهارات',
      subtitle: 'المجالات والأدوات الأساسية في تصميم واجهات وتجربة المستخدم التي أمارسها وأعمل على تطويرها.',
      level: 'مبتدئة',
      items: {
        uiDesign: 'تصميم واجهات المستخدم (UI)',
        uxResearch: 'أبحاث تجربة المستخدم (UX)',
        wireframing: 'التخطيط الهيكلي (Wireframing)',
        prototyping: 'النماذج الأولية (Prototyping)',
        userFlow: 'تدفق المستخدم (User Flow)',
        userPersonas: 'شخصيات المستخدمين (Personas)',
        designSystems: 'أنظمة التصميم (Design Systems)',
        figma: 'برنامج Figma'
      }
    },
    projects: {
      eyebrow: 'دراسة حالة مميزة',
      title: 'باقي (Baqi)',
      type: 'تطبيق جوال — دراسة حالة متكاملة لتجربة وواجهة المستخدم',
      introTitle: 'سوق رقمي لتبادل وإعادة استخدام المواد الخام المتبقية',
      introDesc:
        'تطبيق باقي هو فكرة سوق إلكتروني يربط البائعين الذين يمتلكون مواد خام فائضة بالمشترين الذين يحتاجون إلى تلك المواد، مع التركيز على إعادة الاستخدام وتبادل المواد الصالحة بدلاً من التعامل معها كنفايات.',
      viewPrototype: 'عرض النموذج التفاعلي',
      prototypePlaceholderNote: 'رابط النموذج الأولي قيد الإضافة — أضيفي رابط Figma عند الجاهزية',
      prototypeReadyNote: 'رابط النموذج التفاعلي مفعّل',
      metaRoleLabel: 'الدور',
      metaRoleValue: 'مصممة UI/UX',
      metaPlatformLabel: 'المنصة',
      metaPlatformValue: 'تطبيق جوال',
      metaScopeLabel: 'النطاق',
      metaScopeValue: 'دراسة حالة UX/UI شاملة'
    },
    caseStudy: {
      stageTag: 'مرحلة دراسة الحالة',
      prevStage: 'المرحلة السابقة',
      nextStage: 'المرحلة التالية',
      inspect: 'معاينة',
      galleryTitle: 'معرض مراحل دراسة الحالة',
      gallerySubtitle:
        'اضغط على أي إطار للمعاينة بحجم كبير، أو استبدل ملفات العرض المبدئي داخل مجلد assets/images/baqi/.',
      visualPlaceholderBadge: 'عنصر عرض مبدئي',
      noteBadge: 'ملاحظة المحتوى',
      stages: [
        {
          shortTitle: 'نظرة عامة',
          title: '01. نظرة عامة على المشروع',
          description:
            'تطبيق باقي (Baqi) هو تصور لتطبيق جوال يربط بين من لديهم فائض من المواد الخام القابلة للاستخدام وبين الباحثين عنها، لتشجيع إعادة التدوير والاستفادة من الموارد بدلاً من إهدارها.',
          note: 'مساحة مبدئية: أضيفي صورة الغلاف التعريفية للمشروع وملخص الفكرة هنا.',
          visualTitle: 'باقي — نظرة عامة على المشروع',
          alt: 'مساحة مبدئية لنظرة عامة على مشروع باقي'
        },
        {
          shortTitle: 'تحديد المشكلة',
          title: '02. تحديد المشكلة',
          description:
            'كثيراً ما تبقى مواد خام صالحة للاستخدام دون استفادة أو يتم التخلص منها لعدم وجود قناة مخصصة تساعد البائعين على عرضها والمشترين على العثور عليها محلياً بسهولة.',
          note: 'مساحة مبدئية: أضيفي بطاقة صياغة المشكلة والتحديات الرئيسية للمشروع هنا.',
          visualTitle: 'باقي — تحديد المشكلة',
          alt: 'مساحة مبدئية لتحديد مشكلة مشروع باقي'
        },
        {
          shortTitle: 'البحث والاستكشاف',
          title: '03. البحث والاستكشاف',
          description:
            'مرحلة استكشافية تهدف إلى فهم كيفية تعامل البائعين مع الفوائض المتبقية وطرق بحث المشترين عن مواد خام بتكلفة مناسبة.',
          note: 'مساحة مبدئية: لا توجد إحصائيات مختلقة. أضيفي ملاحظات البحث الحقيقية أو خرائط التجميع هنا.',
          visualTitle: 'باقي — البحث والاستكشاف',
          alt: 'مساحة مبدئية لمرحلة البحث والاستكشاف'
        },
        {
          shortTitle: 'شخصيات المستخدمين',
          title: '04. شخصيات المستخدمين',
          description:
            'تمثيل طرفي السوق: البائعون الذين يعرضون المواد الخام المتبقية، والمشترون الباحثون عن كميات مناسبة وقابلة للاستخدام.',
          note: 'مساحة مبدئية: أضيفي بطاقات شخصيات المستخدمين (User Personas) من Figma هنا.',
          visualTitle: 'باقي — شخصيات المستخدمين',
          alt: 'مساحة مبدئية لشخصيات المستخدمين'
        },
        {
          shortTitle: 'تدفق المستخدم',
          title: '05. تدفق المستخدم (User Flow)',
          description:
            'رسم المسارات الأساسية داخل التطبيق بدءاً من تصفح المواد المتاحة، مروراً بإضافة عرض لمادة متبقية، وحتى تواصل المشتري مع البائع.',
          note: 'مساحة مبدئية: أضيفي مخطط تدفق المستخدم الخاص بالتطبيق هنا.',
          visualTitle: 'باقي — تدفق المستخدم',
          alt: 'مساحة مبدئية لتدفق المستخدم'
        },
        {
          shortTitle: 'التخطيط الهيكلي',
          title: '06. التخطيط الهيكلي (Wireframes)',
          description:
            'تخطيطات منخفضة الدقة تركز على وضوح التصنيفات، عرض حالة المادة، وسهولة التنقل بين الشاشات قبل التصميم البصري.',
          note: 'مساحة مبدئية: أضيفي شاشات التخطيط الهيكلي الأولية هنا.',
          visualTitle: 'باقي — التخطيط الهيكلي',
          alt: 'مساحة مبدئية للتخطيط الهيكلي'
        },
        {
          shortTitle: 'تصميم الواجهة',
          title: '07. تصميم الواجهة (UI Design)',
          description:
            'بناء الهوية البصرية للتطبيق بما يشمل الألوان، الخطوط، الأيقونات، ومكونات الواجهة المتناسقة والمناسبة لتجربة الجوال.',
          note: 'مساحة مبدئية: أضيفي دليل الألوان والخطوط ومكونات الواجهة الخاصة بتطبيق باقي هنا.',
          visualTitle: 'باقي — نظام تصميم الواجهة',
          alt: 'مساحة مبدئية لتصميم الواجهة'
        },
        {
          shortTitle: 'الشاشات النهائية',
          title: '08. الشاشات النهائية',
          description:
            'الشاشات عالية الدقة التي تجمع بين عرض المواد المتاحة، تفاصيل الخامات، وخطوات النشر في واجهة متكاملة ومريحة بصرياً.',
          note: 'مساحة مبدئية: أضيفي تصاميم الشاشات النهائية الفعلية لتطبيق باقي هنا عند جاهزيتها.',
          visualTitle: 'باقي — الشاشات النهائية',
          alt: 'مساحة مبدئية للشاشات النهائية'
        },
        {
          shortTitle: 'النموذج التفاعلي',
          title: '09. النموذج التفاعلي (Prototype)',
          description:
            'نموذج تفاعلي في Figma يربط الشاشات ويوضح الانتقالات والتفاعلات الأساسية عبر رحلة المستخدم داخل تطبيق باقي.',
          note: 'مساحة مبدئية: أضيفي رابط Figma في ملف script.js وصورة المعاينة التفاعلية هنا.',
          visualTitle: 'باقي — النموذج التفاعلي',
          alt: 'مساحة مبدئية للنموذج التفاعلي'
        }
      ]
    },
    services: {
      eyebrow: 'كيف أساعدك',
      title: 'الخدمات',
      subtitle: 'دعم تصميمي مركز للمنتجات الناشئة، الأفكار الأولية، وتجارب تطبيقات الجوال.',
      cta: 'لنعمل معاً',
      items: [
        {
          title: 'تصميم واجهات المستخدم (UI)',
          desc: 'واجهات نظيفة ومتوازنة بهرم بصري واضح وخطوط مقروءة وتناسق مدروس للمكونات.'
        },
        {
          title: 'أبحاث تجربة المستخدم (UX)',
          desc: 'استكشاف احتياجات المستخدمين، وصياغة المشكلات، وبناء الشخصيات لتوجيه قرارات التصميم.'
        },
        {
          title: 'التخطيط الهيكلي (Wireframing)',
          desc: 'تحويل تدفقات المستخدم إلى تخطيطات واضحة تتحقق من البنية والمحتوى قبل التصميم النهائي.'
        },
        {
          title: 'النماذج الأولية التفاعلية',
          desc: 'نماذج تفاعلية عبر Figma توضح الانتقالات بين الشاشات ومنطق التفاعل الفعلي.'
        },
        {
          title: 'تصميم تطبيقات الجوال',
          desc: 'تصميم متكامل لواجهات تطبيقات الجوال يركز على الوضوح وسهولة الاستخدام وإمكانية الوصول.'
        }
      ]
    },
    process: {
      eyebrow: 'منهجية العمل',
      title: 'عملية التصميم الخاصة بي',
      steps: [
        {
          title: 'البحث والاستكشاف',
          desc: 'فهم أهداف المستخدمين، التحديات التي يواجهونها، وسياق الاستخدام قبل البدء بالتنفيذ البصري.'
        },
        {
          title: 'تدفق المستخدم والتخطيط الهيكلي',
          desc: 'تنظيم بنية المعلومات، مسارات التنقل، ورسم التخطيطات الأولية للشاشات.'
        },
        {
          title: 'تصميم واجهة المستخدم',
          desc: 'إعداد نظام الألوان، التدرج الخطي، المسافات، ومكونات الواجهة القابلة لإعادة الاستخدام.'
        },
        {
          title: 'النمذجة التفاعلية والتسليم',
          desc: 'ربط المسارات التفاعلية، مراجعة تفاصيل الاستخدام، وتجهيز ملفات التصميم للتسليم.'
        }
      ]
    },
    growth: {
      eyebrow: 'التعلم المستمر',
      title: 'خطة النمو المهني',
      subtitle: 'مجالات التطوير والأهداف المهنية التي أعمل على تحقيقها بخطوات مستمرة.',
      skillsHeading: 'تطوير المهارات',
      skills: [
        'تحسين مهارات استخدام برنامج Figma',
        'تطوير مهارات أبحاث تجربة المستخدم (UX Research)',
        'إتقان مبادئ تصميم واجهات المستخدم (UI Design)',
        'تعلم أنظمة التصميم المتقدمة (Design Systems)',
        'تطوير مهارات اختبارات قابلية الاستخدام (Usability Testing)'
      ],
      careerHeading: 'الأهداف المهنية',
      career: [
        'بناء معرض أعمال احترافي وقوي',
        'العمل على مشاريع تصميم حقيقية',
        'التعاون مع الشركات الناشئة',
        'العمل مع عملاء العمل الحر (Freelance)',
        'مواصلة التطور والنمو كمصممة UI/UX'
      ]
    },
    certs: {
      eyebrow: 'الاعتمادات',
      title: 'الشهادات',
      placeholderBadge: 'مساحة اختيارية لصورة الشهادة',
      items: [
        {
          issuer: 'المعهد القومي للاتصالات (NTI)',
          title: 'منحة تصميم UI/UX — NTI',
          alt: 'شهادة منحة تصميم واجهات وتجربة المستخدم من NTI'
        },
        {
          issuer: 'شهادة المهارات الرقمية الأساسية',
          title: 'شهادة ICDL',
          alt: 'شهادة ICDL'
        }
      ]
    },
    contact: {
      eyebrow: 'لنتواصل',
      title: 'التواصل',
      subtitle:
        'متاحة لفرص مصممي UI/UX المبتدئين، التدريبات المهنية، ومشاريع العمل الحر. يسعدني تواصلك مباشرة عبر البريد الإلكتروني.',
      emailLabel: 'البريد الإلكتروني',
      copyEmail: 'نسخ',
      copied: 'تم النسخ',
      linkedinPlaceholder: 'مساحة رابط LinkedIn — سيُضاف قريباً',
      behancePlaceholder: 'مساحة رابط Behance — سيُضاف قريباً',
      viewProfile: 'زيارة الحساب'
    },
    footer: {
      rights: 'جميع الحقوق محفوظة.'
    },
    toast: {
      emailCopied: 'تم نسخ البريد الإلكتروني بنجاح.',
      prototypePlaceholder:
        'رابط النموذج التفاعلي مبدئي حالياً. أضيفي رابط Figma في ملف script.js داخل PORTFOLIO_CONFIG.prototypeUrl.'
    }
  }
};

/* ==========================================================================
   2. STATE & INITIALIZATION
   ========================================================================== */
const state = {
  lang: localStorage.getItem('portfolio_lang') === 'ar' ? 'ar' : 'en',
  theme: localStorage.getItem('portfolio_theme') === 'dark' ? 'dark' : 'light',
  activeStage: 0,
  lightboxIndex: 0,
  lastFocusedElement: null
};

const dom = {};

document.addEventListener('DOMContentLoaded', () => {
  cacheDom();
  applyTheme(state.theme, false);
  applyLanguage(state.lang, false);
  initMediaSlots();
  initConfiguredLinks();
  initNavigation();
  initCaseStudy();
  initLightbox();
  initUtilities();
  initScrollReveal();
});

function cacheDom() {
  dom.html = document.documentElement;
  dom.header = document.getElementById('site-header');
  dom.primaryNav = document.getElementById('primary-nav');
  dom.navLinks = Array.from(document.querySelectorAll('.nav-link'));
  dom.mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  dom.navIndicator = document.getElementById('nav-indicator');
  dom.langToggle = document.getElementById('lang-toggle');
  dom.themeToggle = document.getElementById('theme-toggle');
  dom.hamburgerBtn = document.getElementById('hamburger-btn');
  dom.mobileMenu = document.getElementById('mobile-menu');

  // Case study elements
  dom.stageTabs = Array.from(document.querySelectorAll('.stage-tab'));
  dom.stagePanel = document.getElementById('stage-panel');
  dom.stageCounter = document.getElementById('stage-counter');
  dom.stageTitle = document.getElementById('stage-title');
  dom.stageDesc = document.getElementById('stage-description');
  dom.stageNoteBadge = document.getElementById('stage-note-badge');
  dom.stageNoteText = document.getElementById('stage-note-text');
  dom.prevStageBtn = document.getElementById('prev-stage-btn');
  dom.nextStageBtn = document.getElementById('next-stage-btn');
  dom.stageShowcaseTrigger = document.getElementById('stage-showcase-trigger');
  dom.stageShowcaseSlot = document.getElementById('stage-showcase-slot');
  dom.stageShowcaseImg = document.getElementById('stage-showcase-img');
  dom.stageVisualBadge = document.getElementById('stage-visual-badge');
  dom.stageVisualTitle = document.getElementById('stage-visual-title');
  dom.stageVisualPath = document.getElementById('stage-visual-path');
  dom.galleryGrid = document.getElementById('case-gallery-grid');

  // Lightbox elements
  dom.lightbox = document.getElementById('lightbox');
  dom.lightboxCounter = document.getElementById('lightbox-counter');
  dom.lightboxTitle = document.getElementById('lightbox-title');
  dom.lightboxMediaWrap = document.getElementById('lightbox-media-wrap');
  dom.lightboxImage = document.getElementById('lightbox-image');
  dom.lightboxPlaceholderBadge = document.getElementById('lightbox-placeholder-badge');
  dom.lightboxPlaceholderTitle = document.getElementById('lightbox-placeholder-title');
  dom.lightboxPlaceholderHint = document.getElementById('lightbox-placeholder-hint');
  dom.lightboxCaption = document.getElementById('lightbox-caption');
  dom.lightboxPrev = document.getElementById('lightbox-prev');
  dom.lightboxNext = document.getElementById('lightbox-next');
  dom.lightboxClose = document.getElementById('lightbox-close');

  // Utility elements
  dom.prototypeBtn = document.getElementById('view-prototype-btn');
  dom.prototypeNote = document.getElementById('prototype-status-note');
  dom.copyEmailBtn = document.getElementById('copy-email-btn');
  dom.copyrightYear = document.getElementById('copyright-year');
  dom.toast = document.getElementById('toast');
}

/* ==========================================================================
   3. TRANSLATION & THEME HELPERS
   ========================================================================== */
function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
}

function t(key) {
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
  return getNestedValue(dict, key) ?? getNestedValue(TRANSLATIONS.en, key) ?? '';
}

function applyLanguage(lang, persist = true) {
  state.lang = lang === 'ar' ? 'ar' : 'en';
  dom.html.lang = state.lang;
  dom.html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('meta.title');

  if (persist) {
    localStorage.setItem('portfolio_lang', state.lang);
  }

  // Update all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = t(key);
    if (value) {
      el.textContent = value;
    }
  });

  // Update localized image alt texts
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    const value = t(key);
    if (value) {
      el.alt = value;
    }
  });

  // Update accessible labels
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) skipLink.textContent = t('a11y.skip');

  dom.langToggle.setAttribute(
    'aria-label',
    state.lang === 'ar' ? t('a11y.switchToEn') : t('a11y.switchToAr')
  );
  dom.themeToggle.setAttribute('aria-label', t('a11y.toggleTheme'));
  dom.copyEmailBtn.setAttribute('aria-label', t('a11y.copyEmail'));
  dom.lightboxClose.setAttribute('aria-label', t('a11y.closeLightbox'));
  dom.lightboxPrev.setAttribute('aria-label', t('a11y.prevImage'));
  dom.lightboxNext.setAttribute('aria-label', t('a11y.nextImage'));

  document.querySelectorAll('[data-social-label]').forEach((link) => {
    const label = link.getAttribute('data-social-label');
    link.textContent = `${label} — ${t('contact.viewProfile')}`;
  });

  updatePrototypeLinkState();
  renderCaseStudyStage(state.activeStage, false);
  renderGallery();

  if (!dom.lightbox.hidden) {
    renderLightbox(state.lightboxIndex);
  }

  // Re-align animated navigation indicator after RTL/LTR reflow
  requestAnimationFrame(() => updateNavIndicator());
}

function applyTheme(theme, persist = true) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  dom.html.setAttribute('data-theme', state.theme);
  dom.themeToggle.setAttribute('aria-pressed', String(state.theme === 'dark'));

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', state.theme === 'dark' ? '#211E1C' : '#F5F0E8');
  }

  if (persist) {
    localStorage.setItem('portfolio_theme', state.theme);
  }
}

/* ==========================================================================
   4. MEDIA SLOTS (AUTO-SWITCH BETWEEN REAL ASSETS & PLACEHOLDERS)
   ========================================================================== */
function bindMediaSlot(slot, img) {
  if (!slot || !img) return;

  const showImage = () => slot.classList.add('has-image');
  const showPlaceholder = () => slot.classList.remove('has-image');

  img.addEventListener('load', () => {
    if (img.naturalWidth > 0) {
      showImage();
    } else {
      showPlaceholder();
    }
  });

  img.addEventListener('error', showPlaceholder);

  if (img.complete) {
    if (img.naturalWidth > 0) {
      showImage();
    } else {
      showPlaceholder();
    }
  }
}

function updateMediaSlotSrc(slot, img, newSrc, newAlt) {
  if (!slot || !img) return;
  if (newAlt !== undefined) {
    img.alt = newAlt;
  }
  if (img.getAttribute('src') === newSrc) {
    if (img.complete && img.naturalWidth > 0) {
      slot.classList.add('has-image');
    } else {
      slot.classList.remove('has-image');
    }
  } else {
    slot.classList.remove('has-image');
    img.src = newSrc;
  }
}

function initMediaSlots() {
  document.querySelectorAll('[data-media-slot]').forEach((slot) => {
    const img = slot.querySelector('.slot-image');
    bindMediaSlot(slot, img);
  });
}

/* ==========================================================================
   5. NAVIGATION, MOBILE MENU & ACTIVE INDICATOR
   ========================================================================== */
function initNavigation() {
  // Language switcher
  dom.langToggle.addEventListener('click', () => {
    applyLanguage(state.lang === 'en' ? 'ar' : 'en');
  });

  // Theme toggle
  dom.themeToggle.addEventListener('click', () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
  });

  // Mobile drawer toggle
  dom.hamburgerBtn.addEventListener('click', () => {
    const isExpanded = dom.hamburgerBtn.getAttribute('aria-expanded') === 'true';
    setMobileMenuOpen(!isExpanded);
  });

  // Close mobile menu when a link is clicked
  dom.mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  // Close mobile menu on Escape or outside click
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dom.mobileMenu.hidden) {
      setMobileMenuOpen(false);
      dom.hamburgerBtn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!dom.mobileMenu.hidden && !dom.header.contains(e.target)) {
      setMobileMenuOpen(false);
    }
  });

  // Sticky header elevation on scroll
  window.addEventListener(
    'scroll',
    () => {
      dom.header.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  // Track active section with IntersectionObserver
  const observedSections = ['home', 'about', 'skills', 'projects', 'services', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0
      }
    );

    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  window.addEventListener('resize', () => {
    updateNavIndicator();
    if (window.innerWidth > 1024 && !dom.mobileMenu.hidden) {
      setMobileMenuOpen(false);
    }
  });

  requestAnimationFrame(() => updateNavIndicator());
}

function setMobileMenuOpen(open) {
  dom.hamburgerBtn.setAttribute('aria-expanded', String(open));
  dom.hamburgerBtn.setAttribute('aria-label', open ? t('a11y.closeMenu') : t('a11y.openMenu'));
  dom.mobileMenu.hidden = !open;
}

function setActiveNavLink(sectionId) {
  dom.navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.dataset.section === sectionId);
  });
  dom.mobileNavLinks.forEach((link) => {
    link.classList.toggle('is-active', link.dataset.section === sectionId);
  });
  updateNavIndicator();
}

function updateNavIndicator() {
  if (!dom.navIndicator || !dom.primaryNav) return;
  const activeLink = dom.primaryNav.querySelector('.nav-link.is-active');
  if (!activeLink || window.innerWidth <= 1024) {
    dom.navIndicator.style.opacity = '0';
    return;
  }

  const navRect = dom.primaryNav.getBoundingClientRect();
  const linkRect = activeLink.getBoundingClientRect();
  const offsetX = linkRect.left - navRect.left;

  dom.navIndicator.style.width = `${linkRect.width}px`;
  dom.navIndicator.style.transform = `translateX(${offsetX}px)`;
  dom.navIndicator.style.opacity = '1';
}

/* ==========================================================================
   6. BAQI CASE STUDY: 9 INTERACTIVE STAGES & VISUAL GALLERY
   ========================================================================== */
function initCaseStudy() {
  dom.stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.stage);
      renderCaseStudyStage(idx, true);
    });
  });

  dom.prevStageBtn.addEventListener('click', () => {
    const prevIdx = (state.activeStage - 1 + 9) % 9;
    renderCaseStudyStage(prevIdx, true);
  });

  dom.nextStageBtn.addEventListener('click', () => {
    const nextIdx = (state.activeStage + 1) % 9;
    renderCaseStudyStage(nextIdx, true);
  });

  dom.stageShowcaseTrigger.addEventListener('click', () => {
    openLightbox(state.activeStage, dom.stageShowcaseTrigger);
  });

  renderCaseStudyStage(0, false);
  renderGallery();
}

function renderCaseStudyStage(index, animate = true) {
  const stages = TRANSLATIONS[state.lang].caseStudy.stages;
  const safeIndex = Math.max(0, Math.min(index, stages.length - 1));
  state.activeStage = safeIndex;
  const stage = stages[safeIndex];
  const imgPath = PORTFOLIO_CONFIG.baqiImages[safeIndex];

  // Update tab active states
  dom.stageTabs.forEach((tab, idx) => {
    const isActive = idx === safeIndex;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  const updateStageContent = () => {
    const numStr = String(safeIndex + 1).padStart(2, '0');
    dom.stageCounter.textContent = `${numStr} / 09`;
    dom.stageTitle.textContent = stage.title;
    dom.stageDesc.textContent = stage.description;
    dom.stageNoteBadge.textContent = t('caseStudy.noteBadge');
    dom.stageNoteText.textContent = stage.note;

    dom.stageVisualBadge.textContent = t('caseStudy.visualPlaceholderBadge');
    dom.stageVisualTitle.textContent = stage.visualTitle;
    dom.stageVisualPath.textContent = imgPath;

    dom.stageShowcaseTrigger.setAttribute('aria-label', `${stage.visualTitle} — ${t('caseStudy.inspect')}`);
    updateMediaSlotSrc(dom.stageShowcaseSlot, dom.stageShowcaseImg, imgPath, stage.alt);

    // Highlight active gallery card
    document.querySelectorAll('.gallery-card').forEach((card, idx) => {
      card.classList.toggle('is-current', idx === safeIndex);
    });
  };

  if (animate && !prefersReducedMotion()) {
    dom.stagePanel.classList.add('is-switching');
    setTimeout(() => {
      updateStageContent();
      dom.stagePanel.classList.remove('is-switching');
    }, 150);
  } else {
    updateStageContent();
  }
}

function renderGallery() {
  if (!dom.galleryGrid) return;
  const stages = TRANSLATIONS[state.lang].caseStudy.stages;
  dom.galleryGrid.innerHTML = '';

  stages.forEach((stage, idx) => {
    const imgPath = PORTFOLIO_CONFIG.baqiImages[idx];
    const numStr = String(idx + 1).padStart(2, '0');

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `gallery-card${idx === state.activeStage ? ' is-current' : ''}`;
    card.setAttribute('aria-label', `${stage.visualTitle} — ${t('caseStudy.inspect')}`);

    card.innerHTML = `
      <div class="media-slot gallery-thumb" data-media-slot>
        <img src="${imgPath}" alt="${stage.alt}" class="slot-image" loading="lazy" decoding="async">
        <div class="placeholder-card">
          <div class="placeholder-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="6" y="8" width="36" height="32" rx="4"></rect>
              <circle cx="17" cy="19" r="3.5"></circle>
              <path d="M8 36l9-9 6 6 7-8 12 11"></path>
            </svg>
          </div>
          <p class="placeholder-title">${stage.shortTitle}</p>
          <p class="placeholder-hint">${imgPath}</p>
        </div>
      </div>
      <div class="gallery-meta">
        <span class="gallery-card-title">${stage.shortTitle}</span>
        <span class="gallery-card-step">${numStr}</span>
      </div>
    `;

    const slot = card.querySelector('[data-media-slot]');
    const img = card.querySelector('.slot-image');
    bindMediaSlot(slot, img);

    card.addEventListener('click', () => {
      renderCaseStudyStage(idx, true);
      openLightbox(idx, card);
    });

    dom.galleryGrid.appendChild(card);
  });
}

/* ==========================================================================
   7. LIGHTBOX MODAL
   ========================================================================== */
function initLightbox() {
  document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  dom.lightboxPrev.addEventListener('click', () => {
    const prevIdx = (state.lightboxIndex - 1 + 9) % 9;
    renderLightbox(prevIdx);
  });

  dom.lightboxNext.addEventListener('click', () => {
    const nextIdx = (state.lightboxIndex + 1) % 9;
    renderLightbox(nextIdx);
  });

  bindMediaSlot(dom.lightboxMediaWrap, dom.lightboxImage);

  document.addEventListener('keydown', (e) => {
    if (dom.lightbox.hidden) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      const step = state.lang === 'ar' ? -1 : 1;
      renderLightbox((state.lightboxIndex + step + 9) % 9);
    } else if (e.key === 'ArrowLeft') {
      const step = state.lang === 'ar' ? 1 : -1;
      renderLightbox((state.lightboxIndex + step + 9) % 9);
    }
  });
}

function openLightbox(index, triggerEl) {
  state.lastFocusedElement = triggerEl || document.activeElement;
  renderLightbox(index);
  dom.lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  dom.lightboxClose.focus();
}

function closeLightbox() {
  dom.lightbox.hidden = true;
  document.body.style.overflow = '';
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
}

function renderLightbox(index) {
  const stages = TRANSLATIONS[state.lang].caseStudy.stages;
  state.lightboxIndex = Math.max(0, Math.min(index, stages.length - 1));
  const stage = stages[state.lightboxIndex];
  const imgPath = PORTFOLIO_CONFIG.baqiImages[state.lightboxIndex];

  dom.lightboxCounter.textContent = `${String(state.lightboxIndex + 1).padStart(2, '0')} / 09`;
  dom.lightboxTitle.textContent = stage.visualTitle;
  dom.lightboxCaption.textContent = stage.description;

  dom.lightboxPlaceholderBadge.textContent = t('caseStudy.visualPlaceholderBadge');
  dom.lightboxPlaceholderTitle.textContent = stage.visualTitle;
  dom.lightboxPlaceholderHint.textContent = imgPath;

  updateMediaSlotSrc(dom.lightboxMediaWrap, dom.lightboxImage, imgPath, stage.alt);
}

/* ==========================================================================
   8. CONFIGURED LINKS, CV, COPY EMAIL, COPYRIGHT & TOAST
   ========================================================================== */
function initConfiguredLinks() {
  // Apply CV URL across all CV buttons
  if (PORTFOLIO_CONFIG.cvUrl) {
    document.querySelectorAll('[data-cv-link]').forEach((link) => {
      link.setAttribute('href', PORTFOLIO_CONFIG.cvUrl);
    });
  }

  // Upgrade LinkedIn / Behance placeholders if real URLs are provided
  upgradeSocialCard('linkedin-card', PORTFOLIO_CONFIG.social.linkedin, 'LinkedIn');
  upgradeSocialCard('behance-card', PORTFOLIO_CONFIG.social.behance, 'Behance');
}

function upgradeSocialCard(elementId, url, label) {
  if (!url) return;
  const card = document.getElementById(elementId);
  if (!card) return;

  card.classList.remove('contact-placeholder-card');
  card.classList.add('contact-card-primary');
  const textEl = card.querySelector('.contact-placeholder-text');
  if (textEl) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'contact-value';
    link.setAttribute('data-social-label', label);
    link.textContent = `${label} — ${t('contact.viewProfile')}`;
    textEl.replaceWith(link);
  }
}

function updatePrototypeLinkState() {
  if (!dom.prototypeBtn) return;
  const url = PORTFOLIO_CONFIG.prototypeUrl.trim();

  if (url) {
    dom.prototypeBtn.href = url;
    dom.prototypeBtn.target = '_blank';
    dom.prototypeBtn.rel = 'noopener noreferrer';
    if (dom.prototypeNote) {
      dom.prototypeNote.textContent = t('projects.prototypeReadyNote');
    }
  } else {
    dom.prototypeBtn.href = '#prototype-placeholder';
    dom.prototypeBtn.removeAttribute('target');
    dom.prototypeBtn.removeAttribute('rel');
    if (dom.prototypeNote) {
      dom.prototypeNote.textContent = t('projects.prototypePlaceholderNote');
    }
  }
}

function initUtilities() {
  // Dynamic copyright year
  if (dom.copyrightYear) {
    dom.copyrightYear.textContent = String(new Date().getFullYear());
  }

  // Prototype button feedback when placeholder URL is still active
  if (dom.prototypeBtn) {
    dom.prototypeBtn.addEventListener('click', (e) => {
      if (!PORTFOLIO_CONFIG.prototypeUrl.trim()) {
        e.preventDefault();
        showToast(t('toast.prototypePlaceholder'));
      }
    });
  }

  // Copy email button
  if (dom.copyEmailBtn) {
    dom.copyEmailBtn.addEventListener('click', async () => {
      const email = dom.copyEmailBtn.dataset.email;
      const labelSpan = dom.copyEmailBtn.querySelector('span');
      try {
        await navigator.clipboard.writeText(email);
        if (labelSpan) labelSpan.textContent = t('contact.copied');
        showToast(t('toast.emailCopied'));
        setTimeout(() => {
          if (labelSpan) labelSpan.textContent = t('contact.copyEmail');
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
}

let toastTimer = null;
function showToast(message) {
  if (!dom.toast) return;
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 4200);
}

/* ==========================================================================
   9. SCROLL REVEAL ANIMATIONS (RESPECTS REDUCED MOTION)
   ========================================================================== */
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}
