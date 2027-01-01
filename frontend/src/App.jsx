import { useEffect, useState, useRef } from "react";
import { jsPDF } from "jspdf";
import ReactMarkdown from "react-markdown";
import JSZip from "jszip";
import "./App.css";
// ==========================================
// MASAR AI - CAREER DATA
// ==========================================

const careers = [
{

  key: "web",
  title: "Full Stack Web Developer",
  description: "تعلم تطوير تطبيقات الويب من البداية حتى بناء تطبيقات متكاملة.",
  duration: "6 - 9 أشهر",
  icon: "💻",
  roadmapCount: 8,
  coursesCount: 3,
  projectsCount: 3,
  roadmap: [
  "HTML",
  "CSS",
  "JavaScript",
  "Bootstrap",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
],
lessons: {
  HTML: {
    icon: "🌐",
    title: "أساسيات HTML",
    description:
      "تعلم كيفية بناء هيكل صفحات الويب باستخدام HTML من الصفر.",
    goal:
      "في نهاية المرحلة ستكون قادرًا على إنشاء صفحة ويب منظمة باستخدام العناصر الأساسية في HTML.",
    topics: [
      "هيكل صفحة HTML",
      "العناوين والفقرات",
      "الروابط والصور",
      "القوائم والجداول",
      "النماذج Forms",
      "العناصر الدلالية Semantic HTML",

    ],
    task: {
  title: "🎯 المهمة العملية",
  description:
    "أنشئ صفحة شخصية بسيطة باستخدام HTML تحتوي على عنوان رئيسي، نبذة عنك، صورة، روابط، وقائمة بالمهارات التي تتعلمها.",
},

  },

  CSS: {
  icon: "🎨",
  title: "أساسيات CSS",
  description:
    "تعلم كيفية تنسيق صفحات الويب وإضافة الألوان والتخطيط والتصميم باستخدام CSS.",
  goal:
    "في نهاية المرحلة ستكون قادرًا على تنسيق صفحة ويب احترافية والتحكم في الألوان والخطوط والمسافات والتخطيط.",
  topics: [
    "ما هي CSS وكيف تعمل",
    "Selectors وطرق اختيار العناصر",
    "الألوان والخلفيات",
    "الخطوط والنصوص",
    "Margin و Padding",
    "Borders و Border Radius",
    "Flexbox",
    "أساسيات Responsive Design",
  ],
  task: {
  title: "🎯 المهمة العملية",
  description:
    "قم بتنسيق صفحة HTML باستخدام CSS، وأضف ألوانًا مناسبة للعناوين والنصوص، وخلفية للصفحة، ومسافات داخلية وخارجية، ثم اجعل التصميم متجاوبًا مع الشاشات المختلفة.",
  },
  },
  },
},
{
  key: "ai",
    title: "AI & Machine Learning",
  description: "ابدأ رحلتك في الذكاء الاصطناعي وتعلم بناء نماذج Machine Learning.",
  duration: "8 - 12 شهر",
  icon: "🤖",
  roadmapCount: 8,
  coursesCount: 3,
  projectsCount: 3,
  roadmap: [
    "Python",
    "Math & Statistics",
    "Data Analysis",
    "Data Visualization",
    "Machine Learning",
    "Model Training & Evaluation",
    "Deep Learning",
    "AI Project",
  ],
lessons: {
  Python: {
    icon: "🐍",
    title: "أساسيات Python",
    description:
      "تعلّم لغة Python من الصفر، وهي من أهم اللغات المستخدمة في الذكاء الاصطناعي.",
    goal:
      "في نهاية المرحلة ستكون قادرًا على كتابة برامج Python بسيطة والتعامل مع المتغيرات والطباعة.",
    topics: [
      "ما هي لغة Python واستخداماتها",
      "طباعة النصوص باستخدام print()",
      "المتغيرات Variables",
      "أنواع البيانات الأساسية",
      "التعامل مع الأرقام والنصوص",
      "كتابة أول برنامج Python",
    ],
    task: {
      title: "🎯 المهمة العملية",
      description:
        "اكتب برنامج Python يخزّن اسمك في متغير، ثم يطبع اسمك ورسالة ترحيب على الشاشة.",
    },
  },
},
 },
 {
    key: "business",
    title: "Business & Entrepreneurship",
    description: "تعلم أساسيات ريادة الأعمال وبناء المشاريع.",
    duration: "3 - 6 أشهر",
    icon: "🚀",
    roadmapCount: 8,
    coursesCount: 3,
    projectsCount: 3,


lessons: {
  "Entrepreneurship Fundamentals": {
    icon: "🚀",
    title: "أساسيات ريادة الأعمال",
    description:
      "تعرّف على مفهوم ريادة الأعمال وكيف تتحول الأفكار إلى مشاريع حقيقية.",
    goal:
      "في نهاية المرحلة ستكون قادرًا على فهم ريادة الأعمال والتمييز بين الفكرة التجارية والفرصة الاستثمارية.",
    topics: [
      "ما هي ريادة الأعمال؟",
      "صفات رائد الأعمال الناجح",
      "الفرق بين رائد الأعمال وصاحب المشروع التقليدي",
      "اكتشاف المشكلات وتحويلها إلى فرص",
      "أنواع المشاريع والشركات الناشئة",
      "أمثلة على رواد أعمال ومشاريع ناجحة",
    ],
    task: {
      title: "🎯 المهمة العملية",
      description:
        "اكتب ثلاث مشكلات تواجه الناس في حياتهم اليومية، واختر واحدة منها يمكن تحويلها إلى فكرة مشروع.",
    },
  },

  "Idea Generation & Validation": {
    icon: "💡",
    title: "توليد الأفكار والتحقق من صلاحيتها",
    description:
      "تعلم كيف تكتشف أفكار المشاريع وتحولها إلى فرص حقيقية قابلة للتنفيذ.",
    goal:
      "في نهاية المرحلة ستكون قادرًا على توليد أفكار مشاريع، وتحديد المشكلة التي تحلها، واختبار مدى احتياج العملاء للحل.",
    topics: [
      "مصادر الحصول على أفكار المشاريع",
      "كيفية اكتشاف مشكلات العملاء",
      "العصف الذهني وتوليد الأفكار",
      "تقييم الأفكار واختيار الأفضل",
      "دراسة احتياجات العملاء",
      "اختبار الفكرة قبل استثمار الأموال",
      "إنشاء نموذج أولي بسيط MVP",
    ],
    task: {
      title: "🎯 المهمة العملية",
      description:
        "اختر مشكلة حقيقية تواجه فئة من الناس، واكتب فكرة مشروع لحلها، وحدد 3 أسئلة يمكنك طرحها على العملاء لمعرفة هل يحتاجون هذا الحل فعلًا.",
    },
  },


"Business Model & Strategy": {
  icon: "📊",
  title: "نموذج العمل واستراتيجية المشروع",
  description:
    "تعلم كيف تصمم نموذج عمل واضحًا لمشروعك وتحدد الطريقة التي سيقدم بها قيمة للعملاء ويحقق الإيرادات.",
  goal:
    "في نهاية المرحلة ستكون قادرًا على تحديد العملاء المستهدفين، والقيمة التي يقدمها مشروعك، ومصادر الإيرادات، والتكاليف الأساسية، وبناء استراتيجية أولية للمشروع.",
  topics: [
    "ما هو نموذج العمل التجاري Business Model؟",
    "مفهوم Business Model Canvas",
    "تحديد شرائح العملاء المستهدفين",
    "تحديد القيمة المقترحة Value Proposition",
    "قنوات الوصول إلى العملاء",
    "مصادر الإيرادات Revenue Streams",
    "هيكل التكاليف Cost Structure",
    "اختيار استراتيجية مناسبة للمشروع",
  ],
  task: {
    title: "🎯 المهمة العملية",
    description:
      "استخدم فكرة المشروع التي اخترتها في المرحلة السابقة، وحدد العميل المستهدف، والمشكلة التي تحلها، والقيمة التي تقدمها، وكيف سيحقق المشروع الإيرادات، وما أهم التكاليف المتوقعة.",
  },
},


"Market Research & Competitor Analysis": {
  icon: "🔍",
  title: "دراسة السوق وتحليل المنافسين",
  description:
    "تعلم كيف تدرس السوق وتفهم العملاء وتحلل المنافسين لاكتشاف الفرص وبناء ميزة تنافسية لمشروعك.",
  goal:
    "في نهاية المرحلة ستكون قادرًا على تحديد السوق المستهدف، وفهم احتياجات العملاء، وتحليل المنافسين، واكتشاف نقاط القوة والضعف والفرص المتاحة.",
  topics: [
    "مفهوم دراسة السوق Market Research",
    "تحديد حجم السوق والجمهور المستهدف",
    "فهم احتياجات العملاء وسلوكهم الشرائي",
    "طرق جمع معلومات السوق",
    "تحديد المنافسين المباشرين وغير المباشرين",
    "تحليل نقاط القوة والضعف لدى المنافسين",
    "تحليل SWOT",
    "تحديد الميزة التنافسية للمشروع",
  ],
  task: {
    title: "🎯 المهمة العملية",
    description:
      "اختر فكرة مشروعك، وحدد ثلاثة منافسين محتملين، واكتب نقاط القوة والضعف لكل منافس، ثم حدد ميزة تنافسية واحدة ستجعل مشروعك مختلفًا.",
  },
},

"Business Finance & Pricing": {
  icon: "💰",
  title: "إدارة التمويل والتسعير",
  description:
    "تعلم كيف تخطط لتمويل مشروعك، وتحسب تكاليف التشغيل، وتحدد أسعار منتجاتك أو خدماتك بطريقة تحقق الربح والاستدامة.",
  goal:
    "في نهاية المرحلة ستكون قادرًا على تحديد احتياجات مشروعك المالية، وحساب التكاليف والإيرادات، وفهم نقطة التعادل، ووضع استراتيجية تسعير مناسبة.",
  topics: [
    "مفهوم التمويل وإدارة الأموال في المشروعات",
    "تحديد رأس المال المطلوب لبدء المشروع",
    "الفرق بين التكاليف الثابتة والمتغيرة",
    "حساب تكاليف التشغيل",
    "فهم الإيرادات والأرباح والخسائر",
    "حساب نقطة التعادل Break-Even Point",
    "استراتيجيات تسعير المنتجات والخدمات",
    "إعداد ميزانية مالية أولية للمشروع",
  ],
  task: {
    title: "🎯 المهمة العملية",
    description:
      "اختر منتجًا أو خدمة من مشروعك، واحسب تكلفته، وحدد سعر البيع المناسب، ثم احسب الربح المتوقع من بيع 100 وحدة، مع تحديد أهم المصروفات التي يحتاجها المشروع.",
  },
},

"Marketing & Sales": {
  icon: "📣",
  title: "التسويق والمبيعات",
  description:
    "تعلم كيف تسوق لمشروعك، وتصل إلى العملاء المستهدفين، وتبني استراتيجية تسويقية تساعدك على جذب العملاء وزيادة المبيعات.",
  goal:
    "في نهاية المرحلة ستكون قادرًا على تحديد استراتيجية التسويق المناسبة، واختيار قنوات التسويق، وبناء علامة تجارية، وفهم رحلة العميل، وتحويل المهتمين إلى مشترين.",
  topics: [
    "مفهوم التسويق وأهميته للمشروعات",
    "تحديد الجمهور المستهدف",
    "بناء العلامة التجارية Brand Identity",
    "المزيج التسويقي 4Ps",
    "التسويق الرقمي والتسويق عبر وسائل التواصل الاجتماعي",
    "إنشاء المحتوى التسويقي",
    "مهارات البيع والتفاوض مع العملاء",
    "قياس نتائج الحملات التسويقية وتطوير المبيعات",
  ],
  task: {
    title: "🎯 المهمة العملية",
    description:
      "اختر منتجًا أو خدمة من مشروعك، وحدد الجمهور المستهدف، وصمم حملة تسويقية بسيطة تتضمن منشورًا إعلانيًا، وقناة تسويقية مناسبة، وطريقة لتحويل المهتمين إلى عملاء.",
  },
},

"Business Operations & Growth": {
  icon: "⚙️",
  title: "إدارة العمليات ونمو المشروع",
  description:
    "تعلم كيف تدير العمليات اليومية لمشروعك، وتنظم الموارد والمهام، وتحسن جودة المنتجات والخدمات، وتضع خططًا تساعد مشروعك على النمو والتوسع.",
  goal:
    "في نهاية المرحلة ستكون قادرًا على تنظيم عمليات مشروعك، وإدارة الوقت والموارد، وتحسين جودة العمل، وقياس الأداء، وتحديد فرص النمو والتوسع.",
  topics: [
    "مفهوم إدارة العمليات وأهميتها للمشروعات",
    "تنظيم المهام وتوزيع المسؤوليات",
    "إدارة الوقت والموارد بكفاءة",
    "إدارة المخزون والموردين",
    "تحسين جودة المنتجات والخدمات",
    "متابعة مؤشرات الأداء الرئيسية KPIs",
    "إدارة فريق العمل والتواصل",
    "استراتيجيات نمو المشروع والتوسع",
  ],
  task: {
    title: "🎯 المهمة العملية",
    description:
      "ضع خطة تشغيل مبسطة لمشروعك، وحدد أهم المهام اليومية، والمسؤول عن كل مهمة، والموارد المطلوبة، وثلاثة مؤشرات أداء يمكنك استخدامها لقياس نجاح المشروع، ثم اقترح طريقة واحدة لتطوير المشروع وزيادة نموه.",
  },
},

"Final Business Project": {
  icon: "🎓",
  title: "المشروع النهائي لريادة الأعمال",
  description:
    "اجمع ما تعلمته في المراحل السابقة لبناء خطة مشروع متكاملة تبدأ من تحديد الفكرة واحتياجات العملاء، مرورًا بدراسة السوق والتمويل والتسويق، وصولًا إلى التشغيل والنمو.",
  goal:
    "في نهاية المرحلة ستكون قادرًا على إعداد خطة مشروع متكاملة توضح فكرة المشروع، والعملاء المستهدفين، والقيمة المقدمة، وتحليل السوق والمنافسين، ونموذج الإيرادات، والتكاليف، واستراتيجية التسويق، وخطة التشغيل والنمو.",
  topics: [
    "صياغة فكرة المشروع والمشكلة التي يحلها",
    "تحديد العملاء المستهدفين والقيمة المقترحة",
    "إعداد ملخص تنفيذي للمشروع",
    "تحليل السوق والمنافسين والميزة التنافسية",
    "تصميم نموذج العمل ومصادر الإيرادات",
    "إعداد التكاليف والميزانية والتسعير",
    "وضع خطة التسويق والمبيعات",
    "إعداد خطة التشغيل ومؤشرات الأداء والنمو",
  ],
  task: {
    title: "🏆 المشروع العملي النهائي",
    description:
      "أنشئ خطة متكاملة لمشروعك تتضمن اسم المشروع وفكرته، والمشكلة التي يحلها، والعملاء المستهدفين، وتحليل ثلاثة منافسين، والقيمة التي يقدمها، ومصادر الإيرادات، والتكاليف المتوقعة، وسعر المنتج أو الخدمة، وخطة التسويق والمبيعات، وخطة التشغيل، وثلاثة أهداف قابلة للقياس خلال أول ستة أشهر.",
  },
},

},
roadmap: [
  "Entrepreneurship Fundamentals",
  "Idea Generation & Validation",
  "Business Model & Strategy",
  "Market Research & Competitor Analysis",
  "Business Finance & Pricing",
  "Marketing & Sales",
  "Business Operations & Growth",
  "Final Business Project",
],
},
];

// ==========================================
// MASAR AI - PROJECT LAB DATA
// ==========================================


const projectBank = {
  web: [
    {
      id: "web-project-1",
      title: "إنشاء صفحة شخصية",
      level: "مبتدئ",
      description: "أنشئ صفحة شخصية تعرض اسمك ونبذة عنك ومهاراتك وروابط التواصل.",
      skills: ["HTML", "Headings", "Paragraphs", "Links", "Images"],
      requirements: [
        "عنوان رئيسي يحتوي على اسمك",
        "نبذة شخصية قصيرة",
        "صورة شخصية",
        "قائمة بالمهارات",
        "روابط للتواصل"
      ]
    },
    {
      id: "web-project-2",
      title: "تصميم صفحة هبوط متجاوبة",
      level: "متوسط",
      description: "صمم صفحة هبوط لمنتج أو خدمة باستخدام HTML وCSS.",
      skills: ["HTML", "CSS", "Flexbox", "Responsive Design"],
      requirements: [
        "عنوان رئيسي جذاب",
        "قسم يشرح المنتج أو الخدمة",
        "قسم للمميزات",
        "زر لاتخاذ إجراء",
        "تصميم متجاوب مع الهاتف"
      ]
    },
    {
      id: "web-project-3",
      title: "تطبيق إدارة المهام",
      level: "متوسط",
      description: "أنشئ تطبيقًا بسيطًا يسمح للمستخدم بإدارة مهامه اليومية.",
      skills: ["HTML", "CSS", "JavaScript", "DOM"],
      requirements: [
        "إضافة مهمة جديدة",
        "عرض قائمة المهام",
        "إكمال المهمة",
        "حذف المهمة",
        "منع إضافة مهمة فارغة"
      ]
    }
  ],

  ai: [
    {
      id: "ai-project-1",
      title: "تحليل بيانات الطلاب",
      level: "مبتدئ",
      description: "استخدم Python لتحليل درجات مجموعة من الطلاب واستخراج المتوسط وأعلى درجة.",
      skills: ["Python", "Lists", "Loops", "Conditions"],
      requirements: [
        "إنشاء قائمة بدرجات الطلاب",
        "حساب متوسط الدرجات",
        "استخراج أعلى وأقل درجة",
        "تحديد الطلاب الناجحين",
        "عرض النتائج"
      ]
    },
    {
      id: "ai-project-2",
      title: "تحليل بيانات المبيعات",
      level: "متوسط",
      description: "حلل بيانات مبيعات بسيطة باستخدام Pandas واستخرج أهم النتائج.",
      skills: ["Python", "Pandas", "Data Analysis", "Matplotlib"],
      requirements: [
        "إنشاء جدول بيانات للمبيعات",
        "حساب إجمالي المبيعات",
        "تحديد المنتج الأكثر مبيعًا",
        "مقارنة المبيعات بين المنتجات",
        "عرض رسم بياني للنتائج"
      ]
    },
    {
      id: "ai-project-3",
      title: "بناء نموذج تنبؤ بسيط",
      level: "متوسط",
      description: "أنشئ نموذج Machine Learning بسيطًا للتنبؤ باستخدام بيانات تدريب.",
      skills: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
      requirements: [
        "تحديد مشكلة التنبؤ",
        "تجهيز بيانات التدريب",
        "تقسيم البيانات إلى تدريب واختبار",
        "تدريب النموذج",
        "اختبار النموذج وعرض النتائج"
      ]
    }
  ],

  business: [
    {
      id: "business-project-1",
      title: "إنشاء فكرة مشروع تجاري",
      level: "مبتدئ",
      description: "اختر مشكلة حقيقية وحدد فكرة مشروع تقدم حلًا مناسبًا لها.",
      skills: ["Entrepreneurship", "Idea Generation", "Problem Solving"],
      requirements: [
        "تحديد المشكلة",
        "شرح فكرة المشروع",
        "تحديد العملاء المستهدفين",
        "توضيح القيمة المقدمة",
        "شرح كيفية اختبار الفكرة"
      ]
    },
    {
      id: "business-project-2",
      title: "إعداد نموذج عمل تجاري",
      level: "متوسط",
      description: "صمم نموذج عمل يوضح العملاء والقيمة والإيرادات والتكاليف.",
      skills: ["Business Model", "Customer Segments", "Revenue Streams"],
      requirements: [
        "تحديد شرائح العملاء",
        "تحديد القيمة المقترحة",
        "تحديد قنوات الوصول للعملاء",
        "تحديد مصادر الإيرادات",
        "تحديد هيكل التكاليف"
      ]
    },
    {
      id: "business-project-3",
      title: "خطة تسويق ومبيعات",
      level: "متوسط",
      description: "ضع خطة تسويقية لمشروعك تشمل الجمهور المستهدف وقنوات التسويق والمبيعات.",
      skills: ["Marketing", "Sales", "Market Research", "KPIs"],
      requirements: [
        "تحديد الجمهور المستهدف",
        "تحليل المنافسين",
        "اختيار قنوات التسويق",
        "تحديد استراتيجية التسعير",
        "وضع مؤشرات لقياس النتائج"
      ]
    }
  ]
};

const API_URL = "/api/tasks";
const achievementInfo = {
    "first-step": {
    icon: "🥇",
    title: "أول خطوة",
    description: "أكملت أول مرحلة في مسارك التعليمي."
  },

  "three-steps": {
    icon: "🥉",
    title: "3 مراحل",
    description: "أكملت ثلاث مراحل من المسار."
  },

  "half-way": {
    icon: "🏅",
    title: "نصف الطريق",
    description: "وصلت إلى منتصف المسار التعليمي."
  },

  "complete-path": {
    icon: "👑",
    title: "مسار مكتمل",
    description: "أكملت جميع مراحل المسار بنجاح."
  }
};
const assessmentBank = {
  web: {
    HTML: [
      {
        id: 1,
        question: "ما الوظيفة الأساسية للغة HTML？",
        options: [
          "تصميم ألوان الصفحة",
          "بناء هيكل صفحة الويب",
          "إدارة قواعد البيانات",
          "تشغيل الخادم"
        ],
        correctAnswer: 1,
        explanation: "HTML تُستخدم لبناء هيكل ومحتوى صفحات الويب."
      },
      {
        id: 2,
        question: "ما الوسم المستخدم لإنشاء عنوان رئيسي؟",
        options: ["<p>", "<h1>", "<img>", "<div>"],
        correctAnswer: 1,
        explanation: "الوسم h1 يُستخدم للعنوان الرئيسي."
      },
      {
        id: 3,
        question: "ما الوسم المستخدم لإنشاء رابط؟",
        options: ["<a>", "<link>", "<url>", "<href>"],
        correctAnswer: 0,
        explanation: "الوسم a يُستخدم لإنشاء الروابط."
      },
      {
        id: 4,
        question: "ما الوسم المستخدم لإضافة صورة؟",
        options: ["<picture-text>", "<image>", "<img>", "<src>"],
        correctAnswer: 2,
        explanation: "الوسم img يُستخدم لإضافة الصور."
      },
      {
        id: 5,
        question: "ما الوسم المستخدم لإنشاء فقرة؟",
        options: ["<h1>", "<p>", "<section>", "<br>"],
        correctAnswer: 1,
        explanation: "الوسم p يُستخدم لإنشاء الفقرات."
      }
    ],

    CSS: [
      {
        id: 1,
        question: "ما الوظيفة الأساسية للغة CSS؟",
        options: [
          "بناء هيكل الصفحة",
          "تنسيق وتصميم الصفحة",
          "إدارة قواعد البيانات",
          "تشغيل الخادم"
        ],
        correctAnswer: 1,
        explanation: "CSS مسؤولة عن الألوان والخطوط والتنسيقات وتخطيط الصفحة."
      },
      {
        id: 2,
        question: "ما الخاصية المستخدمة لتغيير لون النص؟",
        options: ["background", "font-size", "color", "margin"],
        correctAnswer: 2,
        explanation: "الخاصية color تتحكم في لون النص."
      },
      {
        id: 3,
        question: "ما الخاصية المستخدمة لتغيير حجم الخط؟",
        options: ["font-size", "text-color", "padding", "border"],
        correctAnswer: 0,
        explanation: "font-size تحدد حجم الخط."
      },
      {
        id: 4,
        question: "ما الرمز المستخدم لاختيار عنصر HTML باستخدام ID؟",
        options: [".", "#", "*", "&"],
        correctAnswer: 1,
        explanation: "نستخدم # قبل اسم الـ ID في CSS."
      },
      {
        id: 5,
        question: "ما الخاصية المستخدمة لإضافة مسافة داخلية؟",
        options: ["margin", "padding", "color", "display"],
        correctAnswer: 1,
        explanation: "padding تضيف مساحة داخل العنصر."
      }
    ],

    JavaScript: [
      {
        id: 1,
        question: "ما الوظيفة الأساسية للغة JavaScript؟",
        options: [
          "تنسيق ألوان الصفحة",
          "إضافة التفاعل والوظائف للصفحة",
          "بناء هيكل الصفحة فقط",
          "إنشاء الصور"
        ],
        correctAnswer: 1,
        explanation: "JavaScript تضيف التفاعل والسلوك الديناميكي لصفحات الويب."
      },
      {
        id: 2,
        question: "ما الكلمة المستخدمة لتعريف متغير قابل لإعادة التعيين؟",
        options: ["const", "let", "function", "return"],
        correctAnswer: 1,
        explanation: "let تُستخدم لتعريف متغير يمكن تغيير قيمته."
      },
      {
        id: 3,
        question: "ما الأمر المستخدم لطباعة نتيجة في Console؟",
        options: ["print()", "echo()", "console.log()", "show()"],
        correctAnswer: 2,
        explanation: "console.log() تعرض القيم والنتائج في Console."
      },
      {
        id: 4,
        question: "ما العامل المستخدم للمقارنة بين قيمتين مع النوع؟",
        options: ["=", "==", "===", "!="],
        correctAnswer: 2,
        explanation: "=== تقارن القيمة والنوع معًا."
      },
      {
        id: 5,
        question: "ما الطريقة المستخدمة لإضافة عنصر إلى نهاية Array؟",
        options: ["push()", "pop()", "shift()", "join()"],
        correctAnswer: 0,
        explanation: "push() تضيف عنصرًا جديدًا إلى نهاية المصفوفة."
      }

    ],

    Bootstrap: [
      {
        id: 1,
        question: "ما الوظيفة الأساسية لإطار Bootstrap؟",
        options: [
          "إدارة قواعد البيانات",
          "إنشاء صفحات ويب متجاوبة وتنسيقها",
          "برمجة الخوادم",
          "كتابة أكواد Python"
        ],
        correctAnswer: 1,
        explanation: "Bootstrap إطار عمل يساعد على تصميم صفحات ويب متجاوبة بسرعة."
      },
      {
        id: 2,
        question: "ما الصنف المستخدم لإنشاء حاوية بعرض متجاوب؟",
        options: ["row", "container", "col", "button"],
        correctAnswer: 1,
        explanation: "container ينشئ حاوية منظمة بعرض يتغير حسب حجم الشاشة."
      },
      {
        id: 3,
        question: "ما الصنف المستخدم لإنشاء صف في نظام Grid؟",
        options: ["row", "container", "card", "text-center"],
        correctAnswer: 0,
        explanation: "row يُستخدم لإنشاء صف يحتوي على الأعمدة."
      },
      {
        id: 4,
        question: "ما الصنف المستخدم لجعل الزر أزرق بالشكل الافتراضي؟",
        options: ["btn-danger", "btn-success", "btn-primary", "btn-warning"],
        correctAnswer: 2,
        explanation: "btn-primary يطبق التنسيق الأساسي للزر باللون الأزرق في Bootstrap."
      },
      {
        id: 5,
        question: "ما فائدة نظام Grid في Bootstrap؟",
        options: [
          "إضافة الصور فقط",
          "تنظيم المحتوى في صفوف وأعمدة",
          "تشغيل JavaScript",
          "إنشاء قواعد البيانات"
        ],
        correctAnswer: 1,
        explanation: "نظام Grid ينظم عناصر الصفحة باستخدام الصفوف والأعمدة."

      }
    ],

    React: [
      {
        id: 1,
        question: "ما الوظيفة الأساسية لمكتبة React؟",
        options: [
          "إدارة قواعد البيانات",
          "بناء واجهات المستخدم",
          "تشغيل الخوادم",
          "تصميم الصور"
        ],
        correctAnswer: 1,
        explanation: "React مكتبة JavaScript تُستخدم لبناء واجهات المستخدم."
      },
      {
        id: 2,
        question: "ما المقصود بـ Component في React؟",
        options: [
          "جزء مستقل قابل لإعادة الاستخدام من الواجهة",
          "قاعدة بيانات",
          "ملف لتنسيق الألوان فقط",
          "أمر لتشغيل الخادم"
        ],
        correctAnswer: 0,
        explanation: "Component جزء من واجهة المستخدم يمكن إعادة استخدامه."
      },
      {
        id: 3,
        question: "ما الصيغة المستخدمة غالبًا لكتابة واجهات React؟",
        options: ["SQL", "JSX", "PHP", "XML فقط"],
        correctAnswer: 1,
        explanation: "JSX تسمح بكتابة شكل يشبه HTML داخل JavaScript."
      },
      {
        id: 4,
        question: "ما وظيفة useState في React؟",
        options: [
          "إنشاء قاعدة بيانات",
          "إدارة الحالة داخل المكون",
          "تغيير عنوان الموقع",
          "تشغيل CSS"
        ],
        correctAnswer: 1,
        explanation: "useState Hook تُستخدم لإضافة وإدارة الحالة داخل المكونات."
      },
      {
        id: 5,
        question: "ما الطريقة الصحيحة لتمرير البيانات إلى Component؟",
        options: ["Props", "CSS", "SQL", "HTML Tags فقط"],
        correctAnswer: 0,
        explanation: "Props تُستخدم لتمرير البيانات من المكون الأب إلى المكون الابن."
      }
    ],

    "Node.js": [
      {
        id: 1,
        question: "ما الوظيفة الأساسية لـ Node.js؟",
        options: [
          "تصميم صفحات HTML",
          "تشغيل JavaScript خارج المتصفح",
          "تنسيق ألوان الموقع",
          "إنشاء الصور"
        ],
        correctAnswer: 1,
        explanation: "Node.js بيئة تشغيل تسمح بتشغيل JavaScript خارج المتصفح."
      },
      {
        id: 2,
        question: "ما المحرك الذي يعتمد عليه Node.js؟",
        options: ["SpiderMonkey", "V8", "WebKit", "Gecko"],
        correctAnswer: 1,
        explanation: "Node.js يعتمد على محرك V8."
      },
      {
        id: 3,
        question: "ما الأمر المستخدم لإنشاء مشروع Node.js؟",
        options: ["npm init", "node start", "create html", "npm build"],
        correctAnswer: 0,
        explanation: "npm init يُستخدم لتهيئة مشروع جديد."
      },
      {
        id: 4,
        question: "ما وظيفة ملف package.json؟",
        options: [
          "تخزين صور الموقع",
          "تسجيل معلومات المشروع والاعتماديات",
          "تنسيق CSS",
          "عرض واجهة المستخدم"
        ],
        correctAnswer: 1,
        explanation: "يحتوي على معلومات المشروع والاعتماديات والسكربتات."
      },
      {
        id: 5,
        question: "ما الأمر المستخدم لتشغيل ملف JavaScript؟",
        options: [
          "npm install",
          "node app.js",
          "html app.js",
          "css app.js"
        ],
        correctAnswer: 1,
        explanation: "node app.js يشغّل الملف باستخدام Node.js."
        }
    ],

    Express: [
      {
        id: 1,
        question: "ما الوظيفة الأساسية لإطار Express.js؟",
        options: [
          "تصميم صفحات HTML",
          "تسهيل بناء Backend و APIs باستخدام Node.js",
          "إدارة قواعد البيانات فقط",
          "تنسيق صفحات CSS"
        ],
        correctAnswer: 1,
        explanation: "Express.js إطار عمل يساعد على بناء تطبيقات الخادم وواجهات API باستخدام Node.js."
      },
      {
        id: 2,
        question: "ما الأمر المستخدم لإنشاء تطبيق Express؟",
        options: [
          "express.create()",
          "new Express()",
          "express()",
          "app.start()"
        ],
        correctAnswer: 2,
        explanation: "نستخدم express() لإنشاء تطبيق Express جديد."
      },
      {
        id: 3,
        question: "ما وظيفة express.json()؟",
        options: [
          "تحويل CSS إلى JSON",
          "قراءة بيانات JSON المرسلة في الطلب",
          "إنشاء قاعدة بيانات",
          "تشغيل الخادم"
        ],
        correctAnswer: 1,
        explanation: "express.json() Middleware تسمح للتطبيق بقراءة بيانات JSON الموجودة في جسم الطلب."
      },
      {
        id: 4,
        question: "ما الفرق الأساسي بين GET و POST؟",
        options: [
          "GET لجلب البيانات و POST لإرسال بيانات جديدة",
          "GET لحذف البيانات و POST لتنسيقها",
          "لا يوجد فرق بينهما",
          "POST لتشغيل الخادم فقط"
        ],
        correctAnswer: 0,
        explanation: "GET تُستخدم عادةً لجلب البيانات، بينما POST تُستخدم لإرسال بيانات إلى الخادم."
      },
      {
        id: 5,
        question: "ما المقصود بـ Middleware في Express؟",
        options: [
          "ملف لتنسيق الألوان",
          "دالة تعمل أثناء معالجة الطلب والاستجابة",
          "قاعدة بيانات",
          "أداة لإنشاء الصور"
        ],
        correctAnswer: 1,
        explanation: "Middleware دالة يمكنها تنفيذ عمليات أثناء مرور الطلب داخل تطبيق Express."
        }
    ],
    MongoDB: [
      {
        id: 1,
        question: "ما نوع قاعدة البيانات التي تستخدمها MongoDB؟",
        options: [
          "Relational Database",
          "NoSQL Database",
          "Spreadsheet",
          "File System"
        ],
        correctAnswer: 1,
        explanation: "MongoDB قاعدة بيانات NoSQL تخزن البيانات في مستندات مرنة."
      },
      {
        id: 2,
        question: "ما المقصود بـ Collection في MongoDB؟",
        options: [
          "مجموعة من Documents",
          "ملف CSS",
          "نوع من أنواع JavaScript",
          "أمر لتشغيل الخادم"
        ],
        correctAnswer: 0,
        explanation: "Collection هي مجموعة من المستندات Documents داخل قاعدة البيانات."
      },
      {
        id: 3,
        question: "ما المقصود بـ Document في MongoDB؟",
        options: [
          "صفحة HTML",
          "مستند يحتوي على بيانات بصيغة شبيهة بـ JSON",
          "ملف لتنسيق الموقع",
          "أداة لتشغيل Node.js"
        ],
        correctAnswer: 1,
        explanation: "Document هو سجل بيانات يحتوي على حقول وقيم ويُخزن بصيغة BSON."
      },
      {
        id: 4,
        question: "ما وظيفة Mongoose في تطبيقات Node.js؟",
        options: [
          "تصميم واجهات المستخدم",
          "تسهيل التعامل مع MongoDB باستخدام Models و Schemas",
          "تشغيل ملفات CSS",
          "إنشاء صفحات HTML"
        ],
        correctAnswer: 1,
        explanation: "Mongoose مكتبة تساعد على تنظيم البيانات والتعامل مع MongoDB من خلال Schemas و Models."
      },
      {
        id: 5,
        question: "ما الدالة المستخدمة للاتصال بقاعدة MongoDB باستخدام Mongoose؟",
        options: [
          "mongoose.start()",
          "mongoose.open()",
          "mongoose.connect()",
          "mongoose.create()"
        ],
        correctAnswer: 2,
        explanation: "mongoose.connect() تُستخدم لإنشاء اتصال بقاعدة بيانات MongoDB."
      }

    ]
  },


  ai: {
    Python: [
      {
        id: 1,
        question: "ما الوظيفة الأساسية للدالة print() في Python؟",
        options: [
          "إنشاء متغير",
          "عرض البيانات والنتائج",
          "حذف البيانات",
          "إنشاء دالة"
        ],
        correctAnswer: 1,
        explanation: "print() تُستخدم لعرض النصوص والقيم والنتائج على الشاشة."
      },
      {
        id: 2,
        question: "ما الطريقة الصحيحة لإنشاء متغير في Python؟",
        options: [
          "let name = 'Ahmed'",
          "var name = 'Ahmed'",
          "name = 'Ahmed'",
          "string name = 'Ahmed'"
        ],
        correctAnswer: 2,
        explanation: "في Python يمكن إنشاء متغير مباشرةً بكتابة اسمه ثم علامة = والقيمة."
      },
      {
        id: 3,
        question: "أي نوع بيانات يُستخدم لتخزين عدد صحيح في Python؟",
        options: [
          "str",
          "int",
          "list",
          "bool"
        ],
        correctAnswer: 1,
        explanation: "int هو نوع البيانات المستخدم لتخزين الأعداد الصحيحة."
      },
      {
        id: 4,
        question: "ما الدالة المستخدمة لإضافة عنصر إلى نهاية List؟",
        options: [
          "add()",
          "insertEnd()",
          "append()",
          "push()"
        ],
        correctAnswer: 2,
        explanation: "append() تضيف عنصرًا جديدًا إلى نهاية القائمة List."
      },
      {
        id: 5,
        question: "ما الكلمة المستخدمة لتعريف دالة في Python؟",
        options: [
          "function",
          "def",
          "func",
          "define"
        ],
        correctAnswer: 1,
        explanation: "الكلمة def تُستخدم لتعريف دالة جديدة في Python."
      }
    ],

    "Math & Statistics": [
      {
        id: 1,
        question: "ما المقصود بالمتوسط الحسابي (Mean)؟",
        options: [
          "أكبر قيمة في البيانات",
          "مجموع القيم مقسومًا على عددها",
          "أصغر قيمة في البيانات",
          "القيمة الأكثر تكرارًا"
        ],
        correctAnswer: 1,
        explanation: "المتوسط الحسابي يساوي مجموع القيم مقسومًا على عدد القيم."
      },
      {
        id: 2,
        question: "ما متوسط الأعداد 10 و20 و30؟",
        options: [
          "10",
          "15",
          "20",
          "30"
        ],
        correctAnswer: 2,
        explanation: "(10 + 20 + 30) ÷ 3 = 20."
      },
      {
        id: 3,
        question: "ما المقصود بالوسيط (Median)؟",
        options: [
          "القيمة الموجودة في منتصف البيانات بعد ترتيبها",
          "مجموع جميع القيم",
          "أكبر قيمة",
          "عدد القيم"
        ],
        correctAnswer: 0,
        explanation: "الوسيط هو القيمة الوسطى بعد ترتيب البيانات تصاعديًا أو تنازليًا."
      },
      {
        id: 4,
        question: "ما النسبة المئوية التي تمثل 25 من أصل 100؟",
        options: [
          "10%",
          "20%",
          "25%",
          "50%"
        ],
        correctAnswer: 2,
        explanation: "(25 ÷ 100) × 100 = 25%."
      },
      {
        id: 5,
        question: "ما المقصود بالمنوال (Mode)؟",
        options: [
          "أصغر قيمة",
          "أكبر قيمة",
          "المتوسط الحسابي",
          "القيمة الأكثر تكرارًا"
        ],
        correctAnswer: 3,

explanation: "المنوال هو القيمة التي تتكرر أكثر من غيرها في مجموعة البيانات."
      }
    ],

    "Data Analysis": [
      {
        id: 1,
        question: "ما الهدف الأساسي من تحليل البيانات (Data Analysis)؟",
        options: [
          "تغيير ألوان الموقع",
          "استخراج معلومات ورؤى مفيدة من البيانات",
          "إنشاء صفحات HTML",
          "تشغيل الخادم"
        ],
        correctAnswer: 1,
        explanation: "تحليل البيانات يساعد على فهم البيانات واستخراج معلومات تدعم اتخاذ القرارات."
      },
      {
        id: 2,
        question: "ما المكتبة الشهيرة في Python المستخدمة لتحليل البيانات؟",
        options: ["React", "Express", "Pandas", "Bootstrap"],
        correctAnswer: 2,
        explanation: "Pandas مكتبة Python تُستخدم لتنظيم البيانات وتحليلها."
      },
      {
        id: 3,
        question: "ما المقصود بـ DataFrame في Pandas؟",
        options: [
          "جدول يحتوي على صفوف وأعمدة",
          "صورة",
          "صفحة ويب",
          "دالة لتشغيل الخادم"
        ],
        correctAnswer: 0,
        explanation: "DataFrame هي بنية بيانات جدولية تتكون من صفوف وأعمدة."
      },
      {
        id: 4,
        question: "ما وظيفة الدالة head() في Pandas؟",
        options: [
          "حذف جميع البيانات",
          "عرض أول صفوف من البيانات",
          "حساب المتوسط فقط",
          "إغلاق البرنامج"
        ],
        correctAnswer: 1,
        explanation: "head() تعرض أول خمسة صفوف افتراضيًا من DataFrame."
      },
      {
        id: 5,
        question: "ما وظيفة dropna() في Pandas؟",
        options: [
          "إضافة أعمدة جديدة",
          "ترتيب البيانات",
          "حذف الصفوف أو الأعمدة التي تحتوي على قيم مفقودة",
          "حساب مجموع البيانات"
        ],
        correctAnswer: 2,
        explanation: "dropna() تُستخدم للتعامل مع القيم المفقودة عن طريق حذف الصفوف أو الأعمدة التي تحتوي عليها."

      }
    ],

    "Data Visualization": [
      {
        id: 1,
        question: "ما المقصود بـ Data Visualization؟",
        options: [
          "حذف البيانات",
          "تمثيل البيانات بصريًا باستخدام الرسوم البيانية",
          "إنشاء قواعد البيانات",
          "كتابة صفحات HTML"
        ],
        correctAnswer: 1,
        explanation: "Data Visualization تعني تحويل البيانات إلى رسوم وأشكال تساعد على فهمها."
      },
      {
        id: 2,
        question: "ما المكتبة الشهيرة في Python لإنشاء الرسوم البيانية؟",
        options: ["Pandas", "React", "Matplotlib", "Express"],
        correctAnswer: 2,
        explanation: "Matplotlib مكتبة Python تُستخدم لإنشاء الرسوم البيانية."
      },
      {
        id: 3,
        question: "أي رسم بياني يناسب مقارنة مبيعات عدة منتجات؟",
        options: [
          "Bar Chart",
          "Line Chart",
          "HTML Table فقط",
          "Pie Chart دائمًا"
        ],
        correctAnswer: 0,
        explanation: "Bar Chart مناسب لمقارنة القيم بين فئات مختلفة مثل المنتجات."
      },
      {
        id: 4,
        question: "متى نستخدم Line Chart غالبًا؟",
        options: [
          "لعرض صور المنتجات",
          "لمقارنة أسماء الطلاب",
          "لمتابعة التغير عبر الزمن",
          "لحذف القيم المفقودة"
        ],
        correctAnswer: 2,
        explanation: "Line Chart يساعد على إظهار الاتجاهات والتغيرات عبر الزمن."
      },
      {
        id: 5,
        question: "ما فائدة الرسوم البيانية في تحليل البيانات؟",
        options: [
          "زيادة حجم الملفات",
          "تسهيل فهم الأنماط والمقارنات",
          "إيقاف Python",
          "حذف جميع النتائج"
        ],
        correctAnswer: 1,
        explanation: "الرسوم البيانية تجعل الأنماط والعلاقات والمقارنات أسهل في الفهم."
      }

    ],

    "Machine Learning": [
      {
        id: 1,
        question: "ما المقصود بـ Machine Learning؟",
        options: [
          "تصميم صفحات الويب",
          "جعل الكمبيوتر يتعلم من البيانات",
          "إنشاء قواعد البيانات فقط",
          "تغيير ألوان التطبيقات"
        ],
        correctAnswer: 1,
        explanation: "Machine Learning هو فرع من الذكاء الاصطناعي يسمح للأنظمة بالتعلم من البيانات واكتشاف الأنماط."
      },
      {
        id: 2,
        question: "ما المقصود ببيانات التدريب Training Data؟",
        options: [
          "البيانات التي نستخدمها لتعليم النموذج",
          "النتائج النهائية فقط",
          "ملفات الصور فقط",
          "الأوامر الخاصة بتشغيل الموقع"
        ],
        correctAnswer: 0,
        explanation: "Training Data هي البيانات التي يتعلم منها النموذج لاكتشاف العلاقات والأنماط."
      },
      {
        id: 3,
        question: "ما وظيفة مكتبة Scikit-learn في Python؟",
        options: [
          "تصميم صفحات HTML",
          "إنشاء قواعد بيانات MongoDB",
          "بناء وتدريب نماذج Machine Learning",
          "تشغيل خادم Express"
        ],
        correctAnswer: 2,
        explanation: "Scikit-learn مكتبة توفر أدوات لبناء وتدريب وتقييم نماذج تعلم الآلة."
      },
      {
        id: 4,
        question: "ما المقصود بـ Classification؟",
        options: [
          "حذف البيانات",
          "التنبؤ بقيمة رقمية مستمرة",
          "رسم مخطط بياني",
          "تصنيف البيانات إلى فئات"
        ],
        correctAnswer: 3,
        explanation: "Classification يستخدم لتحديد الفئة التي تنتمي إليها البيانات، مثل تصنيف البريد إلى مزعج أو غير مزعج."
      },
      {
        id: 5,
        question: "لماذا نقسم البيانات إلى Training Data وTesting Data؟",
        options: [
          "لتقليل ألوان الرسم البياني",
          "لتدريب النموذج ثم اختبار قدرته على التعامل مع بيانات جديدة",
          "لحذف نصف البيانات دائمًا",
          "لتسريع تصميم الموقع"
        ],
        correctAnswer: 1,
        explanation: "نستخدم بيانات التدريب لتعليم النموذج وبيانات الاختبار لقياس قدرته على التعميم."
      }

    ],

    "Model Training & Evaluation": [
      {
        id: 1,
        question: "ما المقصود بـ Model Training؟",
        options: [
          "تصميم واجهة المستخدم",
          "تعليم النموذج باستخدام البيانات",
          "حذف البيانات",
          "إنشاء صفحات الويب"
        ],
        correctAnswer: 1,
        explanation: "Model Training هي عملية تعليم نموذج الذكاء الاصطناعي اكتشاف الأنماط من خلال بيانات التدريب."
      },
      {
        id: 2,
        question: "ما وظيفة Training Data؟",
        options: [
          "اختبار الموقع",
          "عرض الرسوم البيانية",
          "تدريب النموذج على اكتشاف الأنماط",
          "حفظ الصور فقط"
        ],
        correctAnswer: 2,
        explanation: "Training Data هي البيانات التي يستخدمها النموذج أثناء عملية التعلم."
      },
      {
        id: 3,
        question: "ما الهدف من Model Evaluation؟",
        options: [
          "قياس أداء النموذج",
          "تغيير لغة البرمجة",
          "حذف النموذج",
          "تصميم قاعدة البيانات"
        ],
        correctAnswer: 0,
        explanation: "Model Evaluation تساعدنا على معرفة مدى جودة أداء النموذج وقدرته على التنبؤ."
      },
      {
        id: 4,
        question: "ماذا تعني Accuracy في تقييم النموذج؟",
        options: [
          "عدد ملفات البرنامج",
          "سرعة الإنترنت",
          "حجم البيانات",
          "نسبة التوقعات الصحيحة من إجمالي التوقعات"
        ],
        correctAnswer: 3,
        explanation: "Accuracy تقيس نسبة التوقعات الصحيحة التي حققها النموذج من إجمالي التوقعات."
      },
      {
        id: 5,
        question: "لماذا نستخدم Testing Data؟",
        options: [
          "لتدريب النموذج مرة أخرى فقط",
          "لاختبار أداء النموذج على بيانات لم يتدرب عليها",
          "لحذف القيم المفقودة",
          "لتغيير أسماء المتغيرات"
        ],
        correctAnswer: 1,
        explanation: "Testing Data تساعدنا على قياس قدرة النموذج على التعامل مع بيانات جديدة لم يرها أثناء التدريب."
      }

    ],

    "Deep Learning": [
      {
        id: 1,
        question: "ما المقصود بـ Deep Learning؟",
        options: [
          "تصميم صفحات الويب",
          "نوع من قواعد البيانات",
          "التعلم باستخدام الشبكات العصبية متعددة الطبقات",
          "تنسيق ملفات Excel"
        ],
        correctAnswer: 2,
        explanation: "Deep Learning يعتمد على الشبكات العصبية متعددة الطبقات لتعلم الأنماط المعقدة من البيانات."
      },
      {
        id: 2,
        question: "ما المقصود بـ Neural Network؟",
        options: [
          "شبكة من الوحدات الحسابية المترابطة تحاكي طريقة عمل الخلايا العصبية",
          "لغة برمجة لتصميم المواقع",
          "قاعدة بيانات للصور",
          "أداة لتنسيق النصوص"
        ],
        correctAnswer: 0,
        explanation: "الشبكات العصبية تتكون من وحدات مترابطة تتعلم الأنماط من البيانات."
      },
      {
        id: 3,
        question: "ما وظيفة Input Layer؟",
        options: [
          "حذف البيانات",
          "استقبال البيانات المدخلة إلى الشبكة العصبية",
          "عرض النتيجة فقط",
          "تقييم سرعة الإنترنت"
        ],
        correctAnswer: 1,
        explanation: "Input Layer هي الطبقة التي تستقبل البيانات وتدخلها إلى الشبكة العصبية."
      },
      {
        id: 4,
        question: "ما دور Hidden Layers؟",
        options: [
          "حفظ الملفات",
          "عرض واجهة المستخدم",
          "إيقاف تدريب النموذج",
          "اكتشاف الأنماط والخصائص داخل البيانات"
        ],
        correctAnswer: 3,
        explanation: "Hidden Layers تتعلم الخصائص والأنماط المختلفة من البيانات أثناء التدريب."
      },
      {
        id: 5,
        question: "ما استخدام TensorFlow و Keras؟",
        options: [
          "إنشاء قواعد البيانات فقط",
          "تصميم صفحات HTML",
          "بناء وتدريب الشبكات العصبية",
          "إدارة البريد الإلكتروني"
        ],
        correctAnswer: 2,
        explanation: "TensorFlow و Keras من الأدوات المستخدمة في بناء وتدريب نماذج التعلم العميق."
      }

    ],

    "AI Project": [
      {
        id: 1,
        question: "ما أول خطوة عند بناء مشروع ذكاء اصطناعي؟",
        options: [
          "تحديد المشكلة التي نريد حلها",
          "حذف البيانات",
          "تصميم واجهة المستخدم فقط",
          "تدريب النموذج دون هدف"
        ],
        correctAnswer: 0,
        explanation: "نبدأ بتحديد المشكلة والهدف حتى نعرف ما البيانات والنموذج المناسبين."
      },
      {
        id: 2,
        question: "لماذا نجهز البيانات قبل تدريب النموذج؟",
        options: [
          "لتغيير ألوان المشروع",
          "لزيادة حجم الملفات فقط",
          "لتحسين جودة البيانات وجعلها مناسبة للتدريب",
          "لإيقاف عملية التعلم"
        ],
        correctAnswer: 2,
        explanation: "تجهيز البيانات يساعد على تقليل الأخطاء وتحسين قدرة النموذج على التعلم."
      },
      {
        id: 3,
        question: "ما وظيفة model.fit() في Scikit-learn؟",
        options: [
          "حذف النموذج",
          "تدريب النموذج باستخدام البيانات",
          "عرض صفحة HTML",
          "تغيير أسماء الأعمدة"
        ],
        correctAnswer: 1,
        explanation: "الدالة fit() تستخدم لتعليم النموذج الأنماط والعلاقات الموجودة في بيانات التدريب."
      },
      {
        id: 4,
        question: "لماذا نقوم بتقييم النموذج بعد تدريبه؟",
        options: [
          "لتغيير لغة البرمجة",
          "لزيادة عدد الملفات",
          "لحذف بيانات الاختبار",
          "لمعرفة مدى جودة توقعاته وأدائه"
        ],
        correctAnswer: 3,
        explanation: "التقييم يساعدنا على قياس أداء النموذج ومعرفة مدى دقة توقعاته."
      },
      {
        id: 5,
        question: "ما الهدف من تجربة النموذج على بيانات جديدة؟",
        options: [
          "معرفة قدرته على التنبؤ ببيانات لم يتدرب عليها",
          "إعادة كتابة المشروع بالكامل",
          "حذف النموذج",
          "تغيير تصميم التطبيق"
        ],
        correctAnswer: 0,
        explanation: "البيانات الجديدة تساعدنا على اختبار قدرة النموذج على التعميم والتعامل مع أمثلة لم يرها أثناء التدريب."
      }

    ],
  },


business: {
  "Entrepreneurship Fundamentals": [
    {
      id: 1,
      question: "ما المقصود بريادة الأعمال؟",
      options: [
        "العمل في وظيفة حكومية فقط",
        "إنشاء مشروع لحل مشكلة وتقديم قيمة للعملاء",
        "شراء المنتجات دون بيعها",
        "إدارة الحسابات الشخصية فقط"
      ],
      correctAnswer: 1,
      explanation:
        "ريادة الأعمال هي تحويل فكرة أو فرصة إلى مشروع يقدم قيمة حقيقية ويحقق عائدًا."
    },
    {
      id: 2,
      question: "ما أهم صفة يحتاجها رائد الأعمال؟",
      options: [
        "تجنب جميع المخاطر",
        "رفض الأفكار الجديدة",
        "القدرة على حل المشكلات والتعلم من التجارب",
        "الاعتماد على الحظ فقط"
      ],
      correctAnswer: 2,
      explanation:
        "رائد الأعمال يحتاج إلى التفكير وحل المشكلات والتعلم المستمر والتكيف مع التحديات."
    },
    {
      id: 3,
      question: "ما المقصود بفرصة تجارية؟",
      options: [
        "مشكلة أو احتياج يمكن تقديم حل له مقابل قيمة",
        "فكرة لا يحتاجها أي عميل",
        "مشروع دون تخطيط",
        "تقليد المنافسين دون إضافة"
      ],
      correctAnswer: 0,
      explanation:
        "الفرصة التجارية تنشأ عندما يوجد احتياج في السوق ويمكن تقديم حل مناسب له."
    },
    {
      id: 4,
      question: "ما أول خطوة جيدة عند التفكير في إنشاء مشروع؟",
      options: [
        "استئجار مكتب كبير",
        "توظيف عدد كبير من الموظفين",
        "إنفاق كل رأس المال",
        "تحديد مشكلة حقيقية يعاني منها العملاء"
      ],
      correctAnswer: 3,
      explanation:
        "فهم المشكلة واحتياج العملاء يساعد على بناء مشروع له فرصة حقيقية في السوق."
    },
    {
      id: 5,
      question: "ما الفرق بين الفكرة والفرصة الاستثمارية؟",
      options: [
        "لا يوجد أي فرق",
        "الفكرة تصور لحل، أما الفرصة فتحتاج إلى احتياج حقيقي وسوق قابل للاستهداف",
        "كل فكرة تضمن النجاح",
        "الفرصة لا تحتاج إلى عملاء"
      ],
      correctAnswer: 1,
      explanation:
        "ليست كل فكرة مشروع فرصة ناجحة؛ يجب التأكد من وجود عملاء واحتياج حقيقي وإمكانية تنفيذ الحل."
    }
  ],

  "Idea Generation & Validation": [
    {
      id: 1,
      question: "ما أفضل مصدر للحصول على فكرة مشروع ناجحة؟",
      options: [
        "تقليد أي مشروع مشهور",
        "اكتشاف مشكلة حقيقية يعاني منها العملاء",
        "اختيار فكرة عشوائية",
        "البدء دون دراسة"
      ],
      correctAnswer: 1,
      explanation:
        "المشكلات والاحتياجات الحقيقية للعملاء من أهم مصادر أفكار المشاريع."
    },
    {
      id: 2,
      question: "ما الهدف من دراسة احتياجات العملاء؟",
      options: [
        "معرفة هل يحتاج العملاء إلى الحل المقترح",
        "زيادة تكاليف المشروع",
        "اختيار اسم الشركة فقط",
        "تجنب التواصل مع العملاء"
      ],
      correctAnswer: 0,
      explanation:
        "فهم العملاء يساعدنا على التأكد من وجود طلب حقيقي على المنتج أو الخدمة."
    },
    {
      id: 3,
      question: "ما المقصود بالعصف الذهني؟",
      options: [
        "تحليل الحسابات المالية",
        "إغلاق المشروع",
        "توليد أكبر عدد ممكن من الأفكار والحلول",
        "اختيار أول فكرة دون مناقشة"
      ],
      correctAnswer: 2,
      explanation:
        "العصف الذهني يساعد على توليد أفكار متنوعة قبل تقييمها واختيار الأفضل."
    },
    {
      id: 4,
      question: "لماذا نختبر فكرة المشروع قبل استثمار أموال كبيرة؟",
      options: [
        "لزيادة عدد الموظفين",
        "لتجنب معرفة رأي العملاء",
        "لتأجيل المشروع",
        "لتقليل المخاطر والتأكد من وجود احتياج حقيقي"
      ],
      correctAnswer: 3,
      explanation:
        "اختبار الفكرة مبكرًا يقلل احتمالية إنفاق الأموال على منتج لا يحتاجه السوق."
    },
    {
      id: 5,
      question: "ما المقصود بالنموذج الأولي MVP؟",
      options: [
        "النسخة الأولية البسيطة التي تقدم الوظيفة الأساسية للمنتج",
        "المنتج النهائي بكل المميزات",
        "خطة إعلانية فقط",
        "قائمة بأسماء المنافسين"
      ],
      correctAnswer: 0,
      explanation:
        "MVP هو إصدار أولي بسيط نستخدمه لاختبار الفكرة وجمع ملاحظات العملاء."
    }
  ],

  "Business Model & Strategy": [
        {
      id: 1,
      question: "ما المقصود بنموذج العمل التجاري Business Model؟",
      options: [
        "خطة لتوظيف الموظفين فقط",
        "طريقة توضح كيف يقدم المشروع قيمة للعملاء ويحقق الإيرادات",
        "قائمة بأسماء المنافسين",
        "تصميم شعار المشروع"
      ],
      correctAnswer: 1,
      explanation:
        "نموذج العمل يوضح كيف يقدم المشروع القيمة للعملاء وكيف يحقق الإيرادات ويتحمل التكاليف."
    },
    {
      id: 2,
      question: "ما المقصود بشرائح العملاء Customer Segments؟",
      options: [
        "الفئات التي يستهدفها المشروع بمنتجاته أو خدماته",
        "موظفو الشركة فقط",
        "الموردون فقط",
        "المنافسون في السوق"
      ],
      correctAnswer: 0,
      explanation:
        "شرائح العملاء هي المجموعات التي يقدم المشروع لها منتجاته أو خدماته."
    },
    {
      id: 3,
      question: "ما المقصود بالقيمة المقترحة Value Proposition؟",
      options: [
        "تكلفة إيجار المكتب",
        "عدد الموظفين",
        "الفائدة والحل الذي يقدمه المشروع للعملاء",
        "اسم المشروع التجاري"
      ],
      correctAnswer: 2,
      explanation:
        "القيمة المقترحة توضح لماذا يختار العميل مشروعك وما المشكلة التي يحلها له."
    },
    {
      id: 4,
      question: "ما المقصود بمصادر الإيرادات Revenue Streams؟",
      options: [
        "المصروفات الشهرية",
        "رواتب الموظفين",
        "تكاليف التسويق",
        "الطرق التي يحصل بها المشروع على الأموال من العملاء"
      ],
      correctAnswer: 3,
      explanation:
        "مصادر الإيرادات توضح كيف يحقق المشروع دخله من بيع المنتجات أو تقديم الخدمات."
    },
    {
      id: 5,
      question: "ما المقصود بهيكل التكاليف Cost Structure؟",
      options: [
        "قائمة العملاء",
        "جميع التكاليف الأساسية اللازمة لتشغيل المشروع",
        "خطة التسويق فقط",
        "الأرباح المتوقعة فقط"
      ],
      correctAnswer: 1,
      explanation:
        "هيكل التكاليف يوضح المصروفات التي يحتاجها المشروع لتشغيل نشاطه وتقديم القيمة للعملاء."

    }
  ],


"Market Research & Competitor Analysis": [
  {
    id: 1,
    question: "ما المقصود بدراسة السوق Market Research؟",
    options: [
      "تصميم شعار المشروع",
      "جمع وتحليل المعلومات عن السوق والعملاء والمنافسين",
      "تحديد رواتب الموظفين",
      "اختيار اسم المشروع فقط"
    ],
    correctAnswer: 1,
    explanation:
      "دراسة السوق تساعد على فهم العملاء واحتياجاتهم وحجم السوق والمنافسة قبل اتخاذ قرارات المشروع."
  },
  {
    id: 2,
    question: "ما الهدف من تحديد الجمهور المستهدف؟",
    options: [
      "بيع المنتج لجميع الناس دون تحديد",
      "تقليل جودة المنتج",
      "معرفة الفئات الأكثر احتياجًا للمنتج أو الخدمة",
      "زيادة عدد المنافسين"
    ],
    correctAnswer: 2,
    explanation:
      "تحديد الجمهور المستهدف يساعد المشروع على توجيه منتجاته وتسويقه للعملاء الأكثر احتمالًا للشراء."
  },
  {
    id: 3,
    question: "ما الفرق بين المنافس المباشر وغير المباشر؟",
    options: [
      "المنافس المباشر يقدم حلًا مشابهًا لنفس احتياج العميل، وغير المباشر يقدم بديلًا مختلفًا",
      "لا يوجد أي فرق بينهما",
      "المنافس المباشر يعمل خارج السوق",
      "المنافس غير المباشر لا يبيع منتجات"
    ],
    correctAnswer: 0,
    explanation:
      "المنافس المباشر يقدم منتجًا أو خدمة مشابهة، بينما المنافس غير المباشر يقدم بديلًا يلبي الاحتياج نفسه بطريقة مختلفة."
  },
  {
    id: 4,
    question: "ما فائدة تحليل SWOT؟",
    options: [
      "حساب الأرباح فقط",
      "اختيار ألوان الشعار",
      "تحديد عدد الموظفين",
      "تحليل نقاط القوة والضعف والفرص والتهديدات"
    ],
    correctAnswer: 3,
    explanation:
      "يساعد تحليل SWOT على فهم الوضع الداخلي للمشروع والظروف الخارجية المحيطة به."
  },
  {
    id: 5,
    question: "ما المقصود بالميزة التنافسية؟",
    options: [
      "تقليد جميع المنافسين",
      "ميزة تجعل المشروع مختلفًا وأكثر جاذبية للعملاء",
      "زيادة المصروفات دون سبب",
      "تجاهل احتياجات العملاء"
    ],
    correctAnswer: 1,
    explanation:
      "الميزة التنافسية هي قيمة أو خاصية تميز المشروع عن المنافسين وتجعل العملاء يفضلونه."
  }
],


"Business Finance & Pricing": [
  {
    id: 1,
    question: "ما المقصود برأس المال عند بدء المشروع؟",
    options: [
      "الأرباح التي يحققها المشروع فقط",
      "الأموال والموارد المالية اللازمة لبدء المشروع وتشغيله",
      "عدد العملاء المتوقعين",
      "قيمة المنتجات التي تم بيعها"
    ],
    correctAnswer: 1,
    explanation:
      "رأس المال هو الأموال والموارد المالية التي يحتاجها المشروع للبدء والاستمرار في التشغيل."
  },
  {
    id: 2,
    question: "أي مما يلي يُعد مثالًا على التكاليف الثابتة؟",
    options: [
      "تكلفة المواد الخام لكل منتج",
      "عمولة البيع على كل عملية",
      "إيجار مقر المشروع الشهري",
      "تكلفة التغليف لكل وحدة"
    ],
    correctAnswer: 2,
    explanation:
      "التكاليف الثابتة مثل الإيجار لا تتغير عادةً بتغير عدد الوحدات المنتجة خلال فترة محددة."
  },
  {
    id: 3,
    question: "كيف نحسب الربح؟",
    options: [
      "الإيرادات + المصروفات",
      "المصروفات - الإيرادات",
      "الإيرادات - التكاليف",
      "عدد العملاء × عدد المنتجات"
    ],
    correctAnswer: 2,
    explanation:
      "الربح يساوي الإيرادات مطروحًا منها التكاليف والمصروفات."
  },
  {
    id: 4,
    question: "ماذا تعني نقطة التعادل Break-Even Point؟",
    options: [
      "النقطة التي تتساوى عندها الإيرادات مع التكاليف",
      "أعلى سعر يمكن بيع المنتج به",
      "الوقت الذي يتوقف فيه المشروع",
      "إجمالي رأس المال المستثمر"
    ],
    correctAnswer: 0,
    explanation:
      "نقطة التعادل هي الحالة التي تغطي فيها الإيرادات جميع التكاليف دون تحقيق ربح أو خسارة."
  },
  {
    id: 5,
    question: "ما العامل الأهم عند تحديد سعر بيع المنتج؟",
    options: [
      "اختيار أقل سعر دائمًا",
      "تجاهل أسعار المنافسين",
      "الاعتماد على تكلفة المنتج فقط دون النظر للسوق",
      "مراعاة التكلفة والقيمة المقدمة والعملاء والمنافسة"
    ],
    correctAnswer: 3,
    explanation:
      "التسعير الجيد يوازن بين التكلفة والقيمة التي يحصل عليها العميل والأسعار السائدة في السوق."
  }
],

"Marketing & Sales": [
  {
    id: 1,
    question: "ما الهدف الأساسي من التسويق؟",
    options: [
      "زيادة المصروفات فقط",
      "فهم احتياجات العملاء وتقديم قيمة لهم وجذبهم للشراء",
      "تقليد المنافسين دون تخطيط",
      "بيع المنتجات دون معرفة العملاء"
    ],
    correctAnswer: 1,
    explanation:
      "التسويق يهدف إلى فهم العملاء وتقديم قيمة مناسبة لهم وبناء علاقة تساعد المشروع على تحقيق المبيعات."
  },
  {
    id: 2,
    question: "ما المقصود بالجمهور المستهدف؟",
    options: [
      "جميع سكان العالم",
      "المنافسون في السوق",
      "الفئة التي يُصمم المشروع منتجاته وتسويقه لتلبية احتياجاتها",
      "موظفو المشروع فقط"
    ],
    correctAnswer: 2,
    explanation:
      "الجمهور المستهدف هو مجموعة العملاء الأكثر احتمالًا للاهتمام بالمنتج أو الخدمة وشرائها."
  },
  {
    id: 3,
    question: "ماذا تعني عناصر المزيج التسويقي 4Ps؟",
    options: [
      "المنتج والسعر والمكان والترويج",
      "التخطيط والإنتاج والتوظيف والتمويل",
      "العملاء والمنافسون والموظفون والأرباح",
      "الجودة والوقت والتكلفة والإدارة"
    ],
    correctAnswer: 0,
    explanation:
      "عناصر 4Ps هي Product وPrice وPlace وPromotion، وتساعد على بناء استراتيجية تسويقية متكاملة."
  },
  {
    id: 4,
    question: "ما فائدة التسويق عبر وسائل التواصل الاجتماعي؟",
    options: [
      "منع العملاء من التواصل مع المشروع",
      "زيادة التكاليف دون فائدة",
      "الاستغناء عن جودة المنتج",
      "الوصول إلى العملاء والتفاعل معهم والترويج للمنتجات"
    ],
    correctAnswer: 3,
    explanation:
      "تساعد وسائل التواصل الاجتماعي على عرض المنتجات والتفاعل مع الجمهور وبناء الوعي بالعلامة التجارية."
  },
  {
    id: 5,
    question: "ما المقصود بتحويل المهتم إلى عميل؟",
    options: [
      "زيادة عدد المنشورات فقط",
      "إقناع الشخص المهتم باتخاذ قرار الشراء",
      "تغيير اسم المشروع",
      "تقليل جودة الخدمة"
    ],
    correctAnswer: 1,
    explanation:
      "تحويل المهتم إلى عميل يعني انتقاله من مجرد الاهتمام بالمنتج إلى تنفيذ عملية شراء فعلية."

  }
],

"Business Operations & Growth": [
  {
    id: 1,
    question: "ما الهدف الأساسي من إدارة العمليات؟",
    options: [
      "زيادة المصروفات",
      "تنظيم الأنشطة والموارد لضمان كفاءة العمل",
      "تقليل جودة المنتجات",
      "تجاهل احتياجات العملاء"
    ],
    correctAnswer: 1,
    explanation:
      "إدارة العمليات تهدف إلى تنظيم الأنشطة والموارد وتحسين كفاءة المشروع وجودة ما يقدمه."
  },
  {
    id: 2,
    question: "لماذا يجب توزيع المسؤوليات داخل المشروع؟",
    options: [
      "لتجنب تنفيذ المهام",
      "لزيادة التعقيد",
      "لتوضيح دور كل فرد وتحسين إنجاز العمل",
      "لمنع التعاون بين أعضاء الفريق"
    ],
    correctAnswer: 2,
    explanation:
      "توزيع المسؤوليات يوضح دور كل فرد ويساعد على تنظيم العمل ومتابعة الإنجاز."
  },
  {
    id: 3,
    question: "ما المقصود بمؤشرات الأداء الرئيسية KPIs؟",
    options: [
      "مقاييس تستخدم لمتابعة وتقييم أداء المشروع",
      "قائمة بأسماء المنافسين",
      "مصروفات المشروع فقط",
      "أفكار إعلانية عشوائية"
    ],
    correctAnswer: 0,
    explanation:
      "مؤشرات الأداء الرئيسية تساعد على قياس مدى تحقيق المشروع لأهدافه."
  },
  {
    id: 4,
    question: "ما أهمية تحسين جودة المنتجات والخدمات؟",
    options: [
      "زيادة شكاوى العملاء",
      "تقليل ثقة العملاء",
      "إيقاف تطوير المشروع",
      "زيادة رضا العملاء وتعزيز قدرتك التنافسية"
    ],
    correctAnswer: 3,
    explanation:
      "تحسين الجودة يساعد على رضا العملاء وبناء سمعة جيدة وزيادة القدرة التنافسية."
  },
  {
    id: 5,
    question: "ما المقصود بنمو المشروع؟",
    options: [
      "زيادة المصروفات دون هدف",
      "تطوير النشاط وزيادة العملاء والإيرادات والتوسع",
      "التوقف عن تقديم الخدمات",
      "تقليل فرص الوصول للعملاء"
    ],
    correctAnswer: 1,
    explanation:
      "نمو المشروع يعني تطوير نشاطه وزيادة قدرته على الوصول إلى عملاء وأسواق جديدة وتحقيق نتائج أفضل."

  }
],

"Final Business Project": [
  {
    id: 1,
    question: "ما أول خطوة أساسية عند إعداد المشروع النهائي؟",
    options: [
      "اختيار اسم عشوائي للمشروع",
      "تحديد فكرة المشروع والمشكلة التي يحلها",
      "إنفاق الأموال على الإعلانات",
      "توظيف فريق كبير"
    ],
    correctAnswer: 1,
    explanation:
      "يبدأ المشروع الناجح بفكرة واضحة تعالج مشكلة أو تلبي احتياجًا حقيقيًا لدى العملاء."
  },
  {
    id: 2,
    question: "لماذا يجب تحديد العملاء المستهدفين؟",
    options: [
      "لزيادة عدد المنافسين",
      "لتجاهل احتياجات السوق",
      "لفهم الفئة التي سيقدم المشروع لها القيمة والحل",
      "لتحديد لون شعار المشروع فقط"
    ],
    correctAnswer: 2,
    explanation:
      "تحديد العملاء المستهدفين يساعد على تصميم المنتج والتسويق بما يناسب احتياجاتهم."
  },
  {
    id: 3,
    question: "ماذا يتضمن التحليل المالي للمشروع؟",
    options: [
      "التكاليف والإيرادات والأرباح والتسعير",
      "اسم المشروع وشعاره فقط",
      "عدد المنشورات على وسائل التواصل",
      "أسماء الموظفين فقط"
    ],
    correctAnswer: 0,
    explanation:
      "التحليل المالي يوضح احتياجات المشروع وتكاليفه وإيراداته وقدرته على تحقيق الربح."
  },
  {
    id: 4,
    question: "ما أهمية خطة التسويق والمبيعات في المشروع النهائي؟",
    options: [
      "زيادة المصروفات دون هدف",
      "الاستغناء عن دراسة العملاء",
      "تجاهل المنافسين",
      "تحديد كيفية الوصول للعملاء وجذبهم وتحويلهم إلى مشترين"
    ],
    correctAnswer: 3,
    explanation:
      "خطة التسويق والمبيعات توضح قنوات الوصول للعملاء وكيفية جذبهم وتحقيق المبيعات."
  },
  {
    id: 5,
    question: "ما الذي يجعل خطة المشروع قابلة للمتابعة والتطوير؟",
    options: [
      "عدم تحديد أهداف",
      "وضع أهداف قابلة للقياس ومؤشرات أداء واضحة",
      "الاعتماد على التخمين فقط",
      "تجاهل نتائج المشروع"
    ],
    correctAnswer: 1,
    explanation:
      "الأهداف القابلة للقياس ومؤشرات الأداء تساعد على متابعة النتائج واكتشاف فرص التحسين والنمو."
  }
]
  }

};

function App() {
    const resetToken = new URLSearchParams(window.location.search).get("resetToken");

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("masarLoggedIn") === "true";
  });
  const [email, setEmail] = useState("");
const [showForgotPassword, setShowForgotPassword] = useState(() => {
  return Boolean(new URLSearchParams(window.location.search).get("resetToken"));
});
const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmNewPassword, setConfirmNewPassword] = useState("");
const [password, setPassword] = useState("");
const [user, setUser] = useState(() => {
  try {
    const savedUser = localStorage.getItem("masarUser");
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
});
const handleLogin = async () => {
  try {
    const response = await fetch(
"/api/auth/login",
     {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "فشل تسجيل الدخول");
      return;
    }

alert("✅ تم تسجيل الدخول بنجاح");

localStorage.setItem("masarLoggedIn", "true");
localStorage.setItem("masarToken", data.token);
localStorage.setItem("masarUser", JSON.stringify(data.user));

setCompletedSteps(data.user.completedSteps || []);
setAchievements(data.user.achievements || []);

setUser(data.user);
setIsLoggedIn(true);
  } catch (error) {
    alert("❌ تعذر الاتصال بالسيرفر");
    console.error(error);
  }
};

const handleForgotPassword = async () => {
  if (!email.trim()) {
    alert("من فضلك اكتب بريدك الإلكتروني أولًا");
    return;
  }

  try {
    const response = await fetch(
     "/api/auth/forgot-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "تعذر إرسال طلب الاستعادة");
      return;
    }

    alert(data.message);
  } catch (error) {
    alert("❌ تعذر الاتصال بالسيرفر");
    console.error(error);
  }
};

const handleResetPassword = async () => {
  if (!resetToken) {
    alert("رابط استعادة كلمة المرور غير صالح.");
    return;
  }

  if (newPassword.length < 8) {
    alert("كلمة المرور يجب أن تكون 8 أحرف على الأقل.");
    return;
  }

  if (newPassword !== confirmNewPassword) {
    alert("كلمتا المرور غير متطابقتين.");
    return;
  }

  try {
    const response = await fetch(
"/api/auth/reset-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: resetToken,
          newPassword,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "تعذر تغيير كلمة المرور.");
      return;
    }

    alert("تم تغيير كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.");
    window.history.replaceState({}, "", window.location.pathname);
    setShowForgotPassword(false);
    setNewPassword("");
    setConfirmNewPassword("");
  } catch (error) {
    console.error("Reset password error:", error);
    alert("تعذر الاتصال بالسيرفر.");
  }
};
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
const [copied, setCopied] = useState(false);
const [jsCode, setJsCode] = useState(
`let name = "Ahmed";

console.log("مرحبًا " + name);`
);

const [previewJs, setPreviewJs] = useState("");

const [jsCheckMessage, setJsCheckMessage] = useState("");

const [jsChallengeCompleted, setJsChallengeCompleted] =
  useState(false);

const runJavaScript = () => {
  const logs = [];
  const originalLog = console.log;

  try {
    console.log = (...args) => {
      logs.push(args.join(" "));
    };

    new Function(jsCode)();

    setPreviewJs(
      logs.join("\n") || "تم تشغيل الكود بنجاح ✅"
    );
  } catch (error) {
    setPreviewJs("❌ خطأ: " + error.message);
  } finally {
    console.log = originalLog;
  }
};
  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
const [message, setMessage] = useState("");
const [dataAnalysisCompleted, setDataAnalysisCompleted] = useState(false);
const [dataVisualizationCompleted, setDataVisualizationCompleted] = useState(false);
const [showCertificate, setShowCertificate] = useState(false);
const [showVerification, setShowVerification] = useState(false);
const [verificationId, setVerificationId] = useState("");

const verifyCertificate = () => {
  console.log("🔎 الرقم المدخل:", verificationId);
  console.log("🎓 الرقم الصحيح:", certificateId);

  if (verificationId.trim() === certificateId) {
    alert("✅ الشهادة صحيحة ومعتمدة من Masar AI");
  } else {
    alert("❌ رقم الشهادة غير صحيح");
  }
};
const certificateDate = new Date().toLocaleDateString("en-GB");

const [certificateId] = useState(() => {
  const savedId = localStorage.getItem("masarCertificateId");

  if (savedId) {
    return savedId;
  }

  const newId = `MASAR-${new Date().getFullYear()}-${Date.now()
    .toString()
    .slice(-6)}`;

  localStorage.setItem("masarCertificateId", newId);

  return newId;
});
const downloadCertificate = () => {
  const doc = new jsPDF();

  // ==========================================
  // CERTIFICATE BACKGROUND
  // ==========================================

  doc.setFillColor(248, 250, 252);
  doc.rect(0, 0, 210, 297, "F");

  // ==========================================
  // GOLD OUTER BORDER
  // ==========================================

  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(2);
  doc.rect(10, 10, 190, 277);

  doc.setLineWidth(0.5);
  doc.rect(14, 14, 182, 269);

  // ==========================================
  // HEADER
  // ==========================================

  doc.setTextColor(30, 58, 138);
  doc.setFontSize(30);
  doc.setFont("helvetica", "bold");

  doc.text("Masar AI", 105, 45, {
    align: "center",
  });

  // ==========================================
  // TITLE
  // ==========================================

  doc.setTextColor(17, 24, 39);
  doc.setFontSize(24);

  doc.text(
    "CERTIFICATE OF ACHIEVEMENT",
    105,
    70,
    {
      align: "center",
    }
  );

  // ==========================================
  // DIVIDER
  // ==========================================

  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(1);

  doc.line(55, 80, 155, 80);

  // ==========================================
  // DESCRIPTION
  // ==========================================

  doc.setTextColor(75, 85, 99);
  doc.setFontSize(14);
  doc.setFont("helvetica", "normal");

  doc.text(
    "This certificate is proudly presented to",
    105,
    105,
    {
      align: "center",
    }
  );

  // ==========================================
  // STUDENT NAME
  // ==========================================

  doc.setTextColor(17, 24, 39);
  doc.setFontSize(26);
  doc.setFont("helvetica", "bold");

doc.text(user?.name || "Ahmed Hamdan", 105, 125, { align: "center" });
  // ==========================================
  // COURSE
  // ==========================================

  doc.setTextColor(30, 58, 138);
  doc.setFontSize(18);

  doc.text(
    selectedCareer.title,
    105,
    145,
    {
      align: "center",
    }
  );

  // ==========================================
  // COMPLETION
  // ==========================================

  doc.setTextColor(75, 85, 99);
  doc.setFontSize(14);
  doc.setFont("helvetica", "normal");

  doc.text(
    "Successfully completed with 100% progress",
    105,
    165,
    {
      align: "center",
    }
  );

  // ==========================================
  // CERTIFICATE DETAILS
  // ==========================================

  doc.setFontSize(12);

  doc.text(
    `Certificate ID: ${certificateId}`,
    105,
    195,
    {
      align: "center",
    }
  );

  doc.text(
    `Date: ${certificateDate}`,
    105,
    210,
    {
      align: "center",
    }
  );
  // ==========================================
  // OFFICIAL SEAL
  // ==========================================

  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(1);

  doc.circle(45, 235, 18);
  doc.circle(45, 235, 14);

  doc.setTextColor(30, 58, 138);
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");

  doc.text("MASAR AI", 45, 233, {
    align: "center",
  });

  doc.setFontSize(7);

  doc.text("CERTIFIED", 45, 239, {
    align: "center",
  });

  // ==========================================
  // SIGNATURE
  // ==========================================

  doc.setTextColor(17, 24, 39);
  doc.setFontSize(18);
  doc.setFont("helvetica", "italic");

  doc.text("Masar AI", 165, 232, {
    align: "center",
  });

  doc.setDrawColor(107, 114, 128);
  doc.setLineWidth(0.5);

  doc.line(140, 238, 190, 238);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  doc.text("Authorized Signature", 165, 245, {
    align: "center",
  });
  // ==========================================
  // FOOTER
  // ==========================================

  doc.setTextColor(30, 58, 138);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");

  doc.text(
    "Masar AI Learning Platform",
    105,
    245,
    {
      align: "center",
    }
  );

  doc.setTextColor(107, 114, 128);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  doc.text(
    "Learn • Build • Grow",
    105,
    258,
    {
      align: "center",
    }
  );

  // ==========================================
  // SAVE PDF
  // ==========================================

  doc.save(
    `Masar-AI-Certificate-${certificateId}.pdf`
  );
};
const [cssCode, setCssCode] = useState(
  `body {
  background-color: #f5f7fa;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
}

p {
  color: #4b5563;
}`
);
const [previewCss, setPreviewCss] = useState(cssCode);
const [cssCheckMessage, setCssCheckMessage] = useState("");
const [cssChallengeCompleted, setCssChallengeCompleted] = useState(false);

const resetCssCode = () => {
  setCssCode(
    `body {
  background-color: #f5f7fa;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
}

p {
  color: #4b5563;
}`
  );

  setPreviewCss(
    `body {
  background-color: #f5f7fa;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
}

p {
  color: #4b5563;
}`
  );

  setCssCheckMessage("");
  setCssChallengeCompleted(false);
};
const copyCode = async (code, successMessage) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(code);
    } else {
      const textArea = document.createElement("textarea");

      textArea.value = code;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      textArea.style.top = "0";

      document.body.appendChild(textArea);

      textArea.focus();
      textArea.select();

      document.execCommand("copy");

      document.body.removeChild(textArea);
    }

    setCopied(true);
    setMessage(successMessage);

    setTimeout(() => {
      setCopied(false);
    }, 2000);

  } catch (error) {
    console.error("❌ Copy Error:", error);
    setMessage("❌ تعذر نسخ الكود");
  }
};
const checkCssSolution = () => {
  const hasH1 = cssCode.includes("h1");
  const hasCorrectColor = cssCode.includes("#2563eb");

  if (hasH1 && hasCorrectColor) {
    setCssCheckMessage(
      "✅ أحسنت! لون العنوان تم تطبيقه بالشكل الصحيح."
    );

    setCssChallengeCompleted(true);
  } else {
    setCssCheckMessage(
      "❌ حاول مرة أخرى: اجعل لون h1 هو #2563eb."
    );

    setCssChallengeCompleted(false);
  }
};
const [selectedCareer, setSelectedCareer] = useState(() => {
  const savedProgress = localStorage.getItem("masarCompletedSteps");

  if (savedProgress) {
    return careers.find((career) => career.key === "web") || null;
  }

  return null;
});
const [activeStep, setActiveStep] = useState(null);
// ==========================================
// AI SMART ASSESSMENT
// ==========================================

const [assessmentQuestions, setAssessmentQuestions] = useState([]);
const [assessmentAnswers, setAssessmentAnswers] = useState({});
const [assessmentResult, setAssessmentResult] = useState(null);
const [showAssessment, setShowAssessment] = useState(false);
// بدء اختبار المرحلة الحالية
const startAssessment = () => {
  const careerKey = selectedCareer?.key;
  const lessonName = selectedCareer?.roadmap?.[activeStep];

console.log("Career:", careerKey);
console.log("Lesson:", lessonName);
const questions = assessmentBank[careerKey]?.[lessonName];
console.log("Business Questions:", questions);
console.log("Questions Count:", questions?.length);
  if (!questions || questions.length === 0) {
    setMessage("لا يوجد اختبار متاح لهذه المرحلة حاليًا.");
    return;
  }

  setAssessmentQuestions(questions);
  setAssessmentAnswers({});
  setAssessmentResult(null);
  setShowAssessment(true);
  setMessage("");
};
// تسجيل إجابة المتعلم
const selectAssessmentAnswer = (questionId, answerIndex) => {
  setAssessmentAnswers((previousAnswers) => ({
    ...previousAnswers,
    [questionId]: answerIndex,
  }));
};
// تصحيح الاختبار وحساب النتيجة
const submitAssessment = () => {
  if (Object.keys(assessmentAnswers).length !== assessmentQuestions.length) {
    setMessage("من فضلك أجب عن جميع الأسئلة أولًا.");
    return;
  }

  const correctCount = assessmentQuestions.filter(
    (question) =>
      assessmentAnswers[question.id] === question.correctAnswer
  ).length;

  const percentage = Math.round(
    (correctCount / assessmentQuestions.length) * 100
  );

  setAssessmentResult({
    correctCount,
    totalQuestions: assessmentQuestions.length,
    percentage,
    passed: percentage >= 70,
  });

  setMessage("");
};
const [showAIMentor, setShowAIMentor] = useState(false);

const [aiMessage, setAiMessage] = useState("");
const [aiReply, setAiReply] = useState("");
const [aiLoading, setAiLoading] = useState(false);

const [aiChatHistory, setAiChatHistory] = useState(() => {
  try {
    if (!user?.id) return [];

    const savedHistory = localStorage.getItem(
      `masarAIChatHistory_${user.id}`
    );

    return savedHistory ? JSON.parse(savedHistory) : [];
  } catch (error) {
    console.error("تعذر تحميل سجل المحادثة:", error);
    return [];
  }
});

const [aiChatHistoryLoadedFor, setAiChatHistoryLoadedFor] =
  useState(user?.id || null);

useEffect(() => {
  const userId = user?.id || null;

  if (!userId) {
    setAiChatHistory([]);
    setAiChatHistoryLoadedFor(null);
    return;
  }

  setAiChatHistoryLoadedFor(null);

  try {
    const savedHistory = localStorage.getItem(
      `masarAIChatHistory_${userId}`
    );

    setAiChatHistory(
      savedHistory ? JSON.parse(savedHistory) : []
    );
  } catch (error) {
    console.error("تعذر تحميل سجل المحادثة:", error);
    setAiChatHistory([]);
  }

  setAiChatHistoryLoadedFor(userId);
}, [user?.id]);

useEffect(() => {
  if (
    !user?.id ||
    aiChatHistoryLoadedFor !== user.id
  ) {
    return;
  }
  try {
    localStorage.setItem(
      `masarAIChatHistory_${user.id}`,
      JSON.stringify(aiChatHistory)
    );
  } catch (error) {
    console.error("تعذر حفظ سجل المحادثة:", error);
  }
}, [aiChatHistory, user?.id, aiChatHistoryLoadedFor]);
const [htmlPreview, setHtmlPreview] = useState("");
const [pythonCode, setPythonCode] = useState(
  'name = "Ahmed"\nprint("مرحبًا بك يا", name)'
);

const [pythonOutput, setPythonOutput] = useState("");
const [pythonLoading, setPythonLoading] = useState(false);
const [pythonExerciseResult, setPythonExerciseResult] = useState("");

const [editorCode, setEditorCode] = useState(
  '<h1>أهلاً بك في Masar AI</h1>\n<p>ابدأ رحلة التعلم</p>'
);
const [houseArea, setHouseArea] = useState("110");
const [housePrediction, setHousePrediction] = useState(null);

const [housePredictionHistory, setHousePredictionHistory] = useState([]);

const [houseModelTrained, setHouseModelTrained] = useState(false);
const [houseModel, setHouseModel] = useState(null);
const [houseEvaluation, setHouseEvaluation] = useState(null);
const [houseMAE, setHouseMAE] = useState(null);
const [houseQuizAnswer, setHouseQuizAnswer] = useState("");
const [houseQuizCompleted, setHouseQuizCompleted] = useState(false);
// حالات تجربة تدريب وتقييم النموذج
const [mlTestAnswer, setMlTestAnswer] = useState("");
const [mlTestResult, setMlTestResult] = useState(null);
const [mlTestCompleted, setMlTestCompleted] = useState(false);
// حالات اختبار مرحلة Deep Learning
const [deepLearningAnswer, setDeepLearningAnswer] = useState("");
const [deepLearningResult, setDeepLearningResult] = useState(null);
const [deepLearningCompleted, setDeepLearningCompleted] = useState(false);
const [editorPreview, setEditorPreview] = useState("");

const [showProjectStudio, setShowProjectStudio] = useState(false);
const [showProjectLab, setShowProjectLab] = useState(false);
const [selectedProject, setSelectedProject] = useState(null);
const [savedProjects, setSavedProjects] = useState([]);
const [favoriteProjects, setFavoriteProjects] = useState([]);
const [projectSearch, setProjectSearch] = useState("");
const [projectCareerFilter, setProjectCareerFilter] = useState("all");
const [projectsLoading, setProjectsLoading] = useState(false);
const [projectSubmission, setProjectSubmission] = useState("");
const [studioPreviewMode, setStudioPreviewMode] = useState("desktop");

const [studioProjects, setStudioProjects] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("masarStudioProjects") || "[]"
    );
  } catch {
    return [];
  }
});

const [studioProjectName, setStudioProjectName] = useState("");
const [studioHtml, setStudioHtml] = useState(
  '<h1>مشروعي الأول</h1>\n<p>أتعلم وأبني مع Masar AI 🚀</p>'
);
const [studioCss, setStudioCss] = useState(
  "body { font-family: Arial; padding: 20px; }\nh1 { color: #2563eb; }"
);
const [studioActiveProjectId, setStudioActiveProjectId] = useState(null);
const [studioMessage, setStudioMessage] = useState("");
const [studioCart, setStudioCart] = useState([]);
const studioIframeRef = useRef(null);
const studioActiveProjectIdRef = useRef(null);
useEffect(() => {
  studioActiveProjectIdRef.current = studioActiveProjectId;
}, [studioActiveProjectId]);
useEffect(() => {
  const handleStudioCartMessage = (event) => {
    if (event.source !== studioIframeRef.current?.contentWindow) {
      return;
    }

    const data = event.data;

    if (
      !data ||
      data.type !== "MASAR_CART_UPDATE" ||
      !Array.isArray(data.cart)
    ) {
      return;
    }

    const safeCart = data.cart.filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        Number.isFinite(item.price) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );

    setStudioCart(safeCart);

    if (studioActiveProjectIdRef.current !== null) {
      try {
        localStorage.setItem(
          `masarStudioCart_${studioActiveProjectIdRef.current}`,
          JSON.stringify(safeCart)
        );
      } catch (error) {
        console.error("Studio cart save error:", error);
      }
    }
  };

  window.addEventListener("message", handleStudioCartMessage);

  return () => {
    window.removeEventListener("message", handleStudioCartMessage);
  };
}, []);
const saveStudioProject = () => {
  const projectName = studioProjectName.trim();

  if (!projectName) {
    setStudioMessage("⚠️ اكتب اسم المشروع الأول.");
    return;
  }

  const project = {
    id: studioActiveProjectId || Date.now(),
    name: projectName,
    html: studioHtml,
    css: studioCss,
    updatedAt: new Date().toISOString(),
  };

  const updatedProjects = studioActiveProjectId
    ? studioProjects.map((item) =>
        item.id === studioActiveProjectId ? project : item
      )
    : [...studioProjects, project];

  setStudioProjects(updatedProjects);
  try {
  localStorage.setItem(
    `masarStudioCart_${project.id}`,
    JSON.stringify(studioCart)
  );
} catch (error) {
  console.error("Studio cart save error:", error);
}
  localStorage.setItem(
    "masarStudioProjects",
    JSON.stringify(updatedProjects)

  );

  setStudioActiveProjectId(project.id);
  setStudioMessage("✅ تم حفظ المشروع بنجاح.");
};
const deleteStudioProject = (projectId) => {
  const confirmed = window.confirm(
    "هل أنت متأكد إنك عاوز تحذف المشروع ده؟"
  );

  if (!confirmed) return;

  const updatedProjects = studioProjects.filter(
    (project) => project.id !== projectId
  );

  setStudioProjects(updatedProjects);

  localStorage.setItem(
    "masarStudioProjects",
    JSON.stringify(updatedProjects)
  );

  if (studioActiveProjectId === projectId) {
    setStudioActiveProjectId(null);
    setStudioProjectName("");
    setStudioHtml(
      '<h1>مشروع جديد</h1>\n<p>ابدأ بناء مشروعك هنا 🚀</p>'
    );
    setStudioCss(
      "body { font-family: Arial; padding: 20px; }\nh1 { color: #2563eb; }"
    );
  }

  setStudioMessage("🗑️ تم حذف المشروع.");
};


const exportStudioProject = async () => {
  const projectName =
    studioProjectName.trim() || "masar-project";

  const safeFileName = projectName
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "-")
    .replace(/[. ]+$/g, "");

  const escapedTitle = projectName
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const htmlDocument = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapedTitle}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
${studioHtml}
</body>
</html>`;

  try {
    const zip = new JSZip();

    zip.file("index.html", htmlDocument);
    zip.file("style.css", studioCss);

    const blob = await zip.generateAsync({
      type: "blob",
    });

    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = `${safeFileName || "masar-project"}.zip`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(downloadUrl);
    }, 1000);

    setStudioMessage("📦 تم تصدير المشروع بنجاح كملف ZIP!");
  } catch (error) {
    console.error("Project export error:", error);
    setStudioMessage("❌ حصل خطأ أثناء تصدير المشروع.");
  }
};


const exportStudioHtml = () => {
  const projectName =
    studioProjectName.trim() || "masar-project";

  const safeFileName = projectName
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "-")
    .replace(/[. ]+$/g, "");

  const escapedTitle = projectName
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const htmlDocument = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapedTitle}</title>
  <style>
    ${studioCss}
  </style>
</head>
<body>
${studioHtml}
</body>
</html>`;

  const blob = new Blob([htmlDocument], {
    type: "text/html;charset=utf-8",
  });

  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = `${safeFileName || "masar-project"}.html`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);

  setStudioMessage("✅ تم تحميل المشروع كملف HTML بنجاح!");
};

const [editorCss, setEditorCss] = useState(
  "h1 { color: blue; }\np { font-size: 20px; }"
);
const openHtmlPreview = (code) => {
  setHtmlPreview(code);
};

const runEditorCode = () => {
  const previewCode = `
    <style>
      ${editorCss}
    </style>
    ${editorCode}
  `;

  setEditorPreview(previewCode);
};
const resetPythonExercise = () => {
  setPythonCode(
    'name = "Ahmed"\nprint("مرحبًا بك يا", name)'
  );

  setPythonOutput("");
  setPythonExerciseResult("");
};
const runPythonCode = async () => {
  setPythonLoading(true);
  setPythonOutput("⏳ جاري تجهيز Python...");

  try {
    if (!window.loadPyodide) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src =
          "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
        script.onload = resolve;
        script.onerror = () =>
          reject(new Error("تعذر تحميل محرك Python"));
        document.head.appendChild(script);
      });
    }

    if (!window.pyodideInstance) {
      window.pyodideInstance = await window.loadPyodide();
    }

const pyodide = window.pyodideInstance;

let output = "";

pyodide.setStdout({
  batched: (text) => {
    output += text;
  },
});
    await pyodide.runPythonAsync(pythonCode);

const result = output.trim();

setPythonOutput(
  result || "✅ تم تنفيذ الكود بنجاح."
);

setPythonExerciseResult("");  } catch (error) {
    setPythonOutput("❌ خطأ في الكود:\n" + error.message);
  } finally {
    setPythonLoading(false);
  }
};
const resetEditor = () => {
  setEditorCode(
    '<h1>أهلاً بك في Masar AI</h1>\n<p>ابدأ رحلة التعلم</p>'
  );

  setEditorCss(
    "h1 { color: blue; }\np { font-size: 20px; }"
  );

  setEditorPreview("");
};
const loadWelcomeExample = () => {
  setEditorCode(
    '<div class="welcome-card">\n  <h1>أهلاً بك في Masar AI</h1>\n  <p>ابدأ رحلتك في تعلم البرمجة!</p>\n  <button>ابدأ الآن</button>\n</div>'
  );

  setEditorCss(
    ".welcome-card { text-align: center; padding: 30px; font-family: Arial; }\nh1 { color: #2563eb; }\np { font-size: 18px; }\nbutton { background: #2563eb; color: white; padding: 10px 20px; border: none; border-radius: 8px; }"
  );

  setEditorPreview("");
};

const loadProfileExample = () => {
  setEditorCode(
    '<div class="profile-card">\n  <div class="profile-avatar">👨‍💻</div>\n  <h1>أحمد حمدان</h1>\n  <p>مطور ويب تحت التدريب</p>\n  <button>تواصل معي</button>\n</div>'
  );

  setEditorCss(
    ".profile-card { max-width: 320px; margin: 30px auto; padding: 24px; text-align: center; font-family: Arial, sans-serif; border-radius: 16px; box-shadow: 0 4px 16px #0002; }\n.profile-avatar { font-size: 55px; }\n.profile-card h1 { color: #2563eb; }\n.profile-card p { color: #475569; font-size: 16px; }\n.profile-card button { background: #2563eb; color: white; padding: 10px 18px; border: none; border-radius: 8px; }"
  );

  setEditorPreview("");
};

const loadProductExample = () => {
  setEditorCode(
    '<div class="product-card">\n  <div class="product-icon">💻</div>\n  <h1>لابتوب احترافي</h1>\n  <p>جهاز مناسب للتعلم والبرمجة.</p>\n  <strong>25,000 جنيه</strong>\n  <button>اشتري الآن</button>\n</div>'
  );

  setEditorCss(
    ".product-card { max-width: 320px; margin: 30px auto; padding: 24px; text-align: center; font-family: Arial, sans-serif; border: 1px solid #e2e8f0; border-radius: 16px; box-shadow: 0 4px 16px #0001; }\n.product-icon { font-size: 55px; }\n.product-card h1 { color: #0f172a; font-size: 23px; }\n.product-card p { color: #64748b; }\n.product-card strong { display: block; margin: 16px 0; color: #16a34a; font-size: 21px; }\n.product-card button { background: #2563eb; color: white; padding: 10px 18px; border: none; border-radius: 8px; cursor: pointer; }"
  );

  setEditorPreview("");
};
const [completedSteps, setCompletedSteps] = useState(() => {
    return user?.completedSteps || [];
});
const [progressByCareer, setProgressByCareer] = useState(() => {
    return user?.progressByCareer || {
        web: [],
        ai: [],
        business: []
    };
});
const [progressLoadedForUserId, setProgressLoadedForUserId] = useState(null);

const [achievements, setAchievements] = useState(() => {
  return user?.achievements || [];
});

const [achievementsByCareer, setAchievementsByCareer] = useState(() => {
  return user?.achievementsByCareer || {
    web: [],
    ai: [],
    business: []
  };
});

const [xpByCareer, setXpByCareer] = useState(() => {
  return user?.xpByCareer || {
    web: 0,
    ai: 0,
    business: 0
  };
});

    // ==========================================
  // GET: جلب المهام
  // ==========================================


const loadTasks = () => {
  if (!user) {
    return;
  }

  fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("masarToken")}`,
    },
  })
    .then(async (response) => {
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || `فشل تحميل المهام - HTTP ${response.status}`
        );
      }

      return data;
    })
    .then((data) => {
      console.log("📦 Tasks from Backend:", data);

      setTasks(Array.isArray(data) ? data : []);
      setLoading(false);
    })
    .catch((error) => {
      console.error("❌ Backend Error:", error.message);
      setLoading(false);
    });
};
  // ==========================================
  // تحميل المهام عند فتح الصفحة
  // ==========================================

  useEffect(() => {

    loadTasks();

}, [user]);
useEffect(() => {
  if (!user) {
    setProgressLoadedForUserId(null);
    return;
  }

  setCompletedSteps(user.completedSteps || []);
  setProgressByCareer(user.progressByCareer || {
  web: [],
  ai: [],
  business: []
});
  setAchievements(user.achievements || []);
setAchievementsByCareer(user.achievementsByCareer || {
  web: [],
  ai: [],
  business: []
});

setXpByCareer(user.xpByCareer || {
  web: 0,
  ai: 0,
  business: 0
});
  setProgressLoadedForUserId(user.id);
}, [user]);
useEffect(() => {
if (!user || progressLoadedForUserId !== user.id) {
  return;
}
console.log("🔍 BEFORE SAVE:", {
  completedSteps,
  progressByCareer,
  achievements,
  xp,
  achievementsByCareer,
  xpByCareer,
  userProgress: user.completedSteps
});
fetch(`/api/auth/progress/${user.id}`, {
      method: "PUT",
headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("masarToken")}`
},
body: JSON.stringify({
  completedSteps,
  progressByCareer,
  achievements,
  xp,
  achievementsByCareer,
  xpByCareer
})
  })
.then(async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || `فشل حفظ التقدم - HTTP ${response.status}`
    );
  }

  console.log("💾 Progress saved successfully:", data);
})
.catch((error) => {
  console.error("❌ Progress save error:", error.message);
});
}, [
  completedSteps,
  progressByCareer,
  achievements,
  achievementsByCareer,
  xpByCareer,
  progressLoadedForUserId,
  user
]);
// ==========================================
// حفظ تقدم Roadmap
// ==========================================

useEffect(() => {

  localStorage.setItem(
    "masarCompletedSteps",
    JSON.stringify(completedSteps)
  );

}, [completedSteps]);
useEffect(() => {

  localStorage.setItem(
    "masarAchievements",
    JSON.stringify(achievements)
  );

}, [achievements]);



useEffect(() => {
  // انتظر تحميل تقدم المستخدم من قاعدة البيانات
  if (!user || progressLoadedForUserId !== user.id) {
    return;
  }

  const careerKeys = ["web", "ai", "business"];

  const nextAchievementsByCareer = {};

  careerKeys.forEach((career) => {
    const steps = progressByCareer?.[career] || [];
    const completedCount = Array.isArray(steps) ? steps.length : 0;

    const careerAchievements = [];

    if (completedCount >= 1) {
      careerAchievements.push("first-step");
    }

    if (completedCount >= 3) {
      careerAchievements.push("three-steps");
    }

    if (completedCount >= 4) {
      careerAchievements.push("half-way");
    }

    if (completedCount >= 8) {
      careerAchievements.push("complete-path");
    }

    nextAchievementsByCareer[career] = careerAchievements;
  });

  // حفظ إنجازات كل مسار بشكل مستقل
  setAchievementsByCareer((prev) => {
    const isSame =
      JSON.stringify(prev) === JSON.stringify(nextAchievementsByCareer);

    return isSame ? prev : nextAchievementsByCareer;
  });

  // الاحتفاظ بالإنجازات القديمة كمصفوفة مشتركة للتوافق
  const allAchievements = [
    ...new Set(
      Object.values(nextAchievementsByCareer).flat()
    )
  ];

  setAchievements((prev) => {
    const isSame =
      prev.length === allAchievements.length &&
      prev.every((item, index) => item === allAchievements[index]);

    return isSame ? prev : allAchievements;
  });

},
 [progressByCareer, progressLoadedForUserId, user]);

// مزامنة نقاط المسارات المستقلة
useEffect(() => {
  if (!user || progressLoadedForUserId !== user.id) {
    return;
  }

  const careerKeys = ["web", "ai", "business"];
  const calculatedXP = {};

  careerKeys.forEach((career) => {
    const steps = progressByCareer?.[career] || [];
    const completedCount = Array.isArray(steps) ? steps.length : 0;

    const careerAchievements =
      achievementsByCareer?.[career] || [];

    const achievementPoints =
      (careerAchievements.includes("first-step") ? 50 : 0) +
      (careerAchievements.includes("three-steps") ? 100 : 0) +
      (careerAchievements.includes("half-way") ? 150 : 0) +
      (careerAchievements.includes("complete-path") ? 300 : 0);

    calculatedXP[career] =
      completedCount * 100 + achievementPoints;
  });

  setXpByCareer((prev) => {
    const same =
      careerKeys.every(
        (career) => prev?.[career] === calculatedXP[career]
      );

    return same ? prev : calculatedXP;
  });

}, [
  user,
  progressLoadedForUserId,
  progressByCareer,
  achievementsByCareer
]);
const askAIMentor = async () => {
  const question = aiMessage.trim();

if (!question || aiLoading) {
  return;
}

if (!user?.id || aiChatHistoryLoadedFor !== user.id) {
  alert("من فضلك انتظر تحميل سجل محادثتك أو سجّل الدخول أولًا.");
  return;
}
  setAiLoading(true);
  setAiReply("");

const updatedHistory = [
  ...aiChatHistory,
  { role: "user", text: question }
];

setAiChatHistory(updatedHistory);
  try {
    const response = await fetch("/api/ai/mentor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
      },
body: JSON.stringify({
  message: question,
history: updatedHistory})
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "حدث خطأ أثناء التواصل مع AI Mentor"
      );
    }

    const reply = data.reply || "لم يصل رد من المساعد.";

    setAiReply(reply);

    setAiChatHistory((prev) => [
      ...prev,
      { role: "assistant", text: reply }
    ]);
  } catch (error) {
    console.error("❌ AI Mentor Error:", error);

    const errorMessage = "❌ حدث خطأ أثناء التواصل مع AI Mentor";

    setAiReply(errorMessage);

    setAiChatHistory((prev) => [
      ...prev,
      { role: "assistant", text: errorMessage }
    ]);
  } finally {
    setAiLoading(false);
  }
};


const reviewProject = async (codeToReview = projectSubmission) => {
  if (!selectedProject) return;

  if (!codeToReview.trim()) {
    alert("اكتب كود المشروع أولاً قبل التسليم.");
    return;
  }

  setAiLoading(true);
  setAiReply("");

  try {
    const response = await fetch(
      "/api/projects/review",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
        },
        body: JSON.stringify({
          projectId: selectedProject.id,
          career: selectedCareer?.key,
          projectTitle: selectedProject.title,
          projectDescription: selectedProject.description,
          requirements: selectedProject.requirements,
          skills: selectedProject.skills,
          code: codeToReview
        })
      }
    );


const data = await response.json();

if (!response.ok) {
  const errorMessage =
    data.message ||
    data.error?.message ||
    "حدث خطأ أثناء مراجعة المشروع.";

  if (response.status === 503) {
    throw new Error(
      "خدمة المراجعة الذكية مشغولة حاليًا بسبب ضغط الطلبات. كود مشروعك لم يُحذف، حاول مرة أخرى بعد قليل."
    );
  }

  throw new Error(errorMessage);
}

    setAiReply(data.reply || "لم تصل نتيجة المراجعة.");

    if (data.project) {
      setSavedProjects((prev) => [
        data.project,
        ...prev
      ]);
    }

    console.log("📋 PROJECT REVIEW RESULT:", data);

  } catch (error) {
    console.error("❌ Project Review Error:", error);

setAiReply("");
setStudioMessage(`⚠️ ${error.message || "حدث خطأ أثناء مراجعة المشروع."}`);

  } finally {
    setAiLoading(false);
  }
};

const loadSavedProjects = async () => {
  setProjectsLoading(true);

  try {
    const response = await fetch(
      "/api/projects",
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "تعذر تحميل المشاريع المحفوظة."
      );
    }

    setSavedProjects(
      Array.isArray(data.projects) ? data.projects : []
    );

    console.log("✅ SAVED PROJECTS:", data.projects);

  } catch (error) {
    console.error("❌ Load Saved Projects Error:", error);

  } finally {
    setProjectsLoading(false);
  }
};

const loadFavoriteProjects = async () => {
  try {
    const response = await fetch(
      "/api/projects/favorites",
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "تعذر تحميل المشاريع المفضلة."
      );
    }

    setFavoriteProjects(
      Array.isArray(data.favoriteProjects)
        ? data.favoriteProjects
        : []
    );

    console.log("⭐ FAVORITE PROJECTS:", data.favoriteProjects);

  } catch (error) {
    console.error("❌ Load Favorite Projects Error:", error);
  }
};

const toggleFavoriteProject = async (projectId, career) => {
  const isFavorite = favoriteProjects.some(
    (item) =>
      item.projectId === projectId &&
      item.career === career
  );

  try {
    const response = await fetch(
      "/api/projects/favorites",
      {
        method: isFavorite ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
        },
        body: JSON.stringify({
          projectId,
          career
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "تعذر تحديث المفضلة."
      );
    }

    setFavoriteProjects(
      Array.isArray(data.favoriteProjects)
        ? data.favoriteProjects
        : []
    );

    setStudioMessage(data.message);

  } catch (error) {
    console.error("❌ Toggle Favorite Error:", error);
    alert(error.message || "حدث خطأ أثناء تحديث المفضلة.");
  }
};

const deleteSavedProject = async (submissionId) => {
  const confirmed = window.confirm(
    "هل أنت متأكد من حذف هذه المحاولة؟ لا يمكن التراجع عن الحذف."
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `/api/projects/${submissionId}`,
      {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "تعذر حذف المحاولة."
      );
    }

  await loadSavedProjects();

    setStudioMessage("🗑️ تم حذف المحاولة بنجاح.");

    console.log("🗑️ PROJECT DELETED:", submissionId);

  } catch (error) {
    console.error("❌ Delete Project Error:", error);
    alert(error.message || "حدث خطأ أثناء حذف المحاولة.");
  }
};

  // ==========================================
  // POST: إنشاء مهمة
  // ==========================================

  const addTask = (event) => {

    event.preventDefault();

if (!title.trim()) {

  alert("من فضلك اكتب عنوان المهمة");

  return;

}

setSaving(true);

fetch(API_URL, {
      method: "POST",

headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
},
body: JSON.stringify({
  title,
  description
})
    })

      .then((response) => response.json())

      .then((data) => {

        console.log("✅ Task Created:", data);
        setMessage("✅ تم إضافة المهمة بنجاح");
setSaving(false);
        setTitle("");
        setDescription("");

        loadTasks();

      })

      .catch((error) => {

        console.error("❌ Create Task Error:", error);
setSaving(false);
      });

  };
  // ==========================================
  // PUT: إكمال المهمة
  // ==========================================

  const completeTask = (task) => {
if (task.completed) {
  return;
}
setSaving(true);
fetch(`${API_URL}/${task._id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: task.title,
        description: task.description,
        completed: true
      })

    })

      .then((response) => response.json())

      .then((data) => {

        console.log("✅ Task Completed:", data);
setMessage("✅ تم إكمال المهمة بنجاح");
setSaving(false);
        loadTasks();

      })

.catch((error) => {

  console.error("❌ Backend Error:", error);

  setMessage("❌ تعذر الاتصال بالخادم");

setSaving(false);

});
  };

  // ==========================================
  // DELETE: حذف مهمة
  // ==========================================

const deleteTask = (taskId) => {
  fetch(`${API_URL}/${taskId}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
    }
  })
    .then(async (response) => {
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "فشل حذف المهمة");
      }

      return data;
    })
    .then((data) => {
      console.log("🗑️ Task Deleted:", data);
      setMessage("🗑️ تم حذف المهمة بنجاح");
      loadTasks();
    })
    .catch((error) => {
      console.error("❌ Delete Task Error:", error);
      setMessage(`❌ ${error.message}`);
    });
};
  // ==========================================
  // EDIT: بدء تعديل المهمة
  // ==========================================

  const startEditTask = (task) => {

  setEditingTask(task);

  setTitle(task.title);
  setDescription(task.description);

};
  // ==========================================
  // PUT: حفظ تعديل المهمة
  // ==========================================

  const updateTask = (event) => {
  event.preventDefault();

  if (!editingTask) {
    return;
  }

if (!title.trim()) {

  alert("من فضلك اكتب عنوان المهمة");

  return;
}

setSaving(true);

fetch(`${API_URL}/${editingTask._id}`, {
    method: "PUT",

headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("masarToken")}`
},
    body: JSON.stringify({
      title,
      description,
      completed: editingTask.completed
    })

  })

    .then((response) => response.json())

    .then((data) => {

      console.log("✏️ Task Updated:", data);
      setMessage("✏️ تم تعديل المهمة بنجاح");
setSaving(false);
      setTitle("");
      setDescription("");
      setEditingTask(null);

      loadTasks();

    })

    .catch((error) => {

      console.error("❌ Update Task Error:", error);
setSaving(false);
    });

};
  // ==========================================
  // UI
  // ==========================================
const currentCareerSteps =
  selectedCareer
    ? progressByCareer?.[selectedCareer.key] || []
    : [];

const progressPercent = selectedCareer
  ? Math.round(
      (currentCareerSteps.length / selectedCareer.roadmap.length) * 100
    )
  : 0;
    const taskXP = tasks.filter((task) => task.completed).length * 50;
  const completedTasks = tasks.filter(
  (task) => task.completed
).length;

const pendingTasks = tasks.filter(
  (task) => !task.completed
).length;

const taskProgress =
  tasks.length > 0
    ? Math.round(
        (completedTasks / tasks.length) * 100
      )
    : 0;

const careerKeys = ["web", "ai", "business"];

const achievementXPByCareer = {};

careerKeys.forEach((career) => {
  const careerAchievements = achievementsByCareer?.[career] || [];

  achievementXPByCareer[career] =
    (careerAchievements.includes("first-step") ? 50 : 0) +
    (careerAchievements.includes("three-steps") ? 100 : 0) +
    (careerAchievements.includes("half-way") ? 150 : 0) +
    (careerAchievements.includes("complete-path") ? 300 : 0);
});

const nextXPByCareer = {};

careerKeys.forEach((career) => {
  const steps = progressByCareer?.[career] || [];

  const completedCount = Array.isArray(steps) ? steps.length : 0;

  nextXPByCareer[career] =
    completedCount * 100 +
    achievementXPByCareer[career];
});

const totalCareerXP = Object.values(nextXPByCareer).reduce(
  (total, value) => total + value,
  0
);

const xp = totalCareerXP + taskXP;
const level =
  xp >= 800
    ? "Master 👑"
    : xp >= 600
    ? "Professional 🏆"
    : xp >= 300
    ? "Developer 💻"
    : "Learner 🌱";
    // نقاط المسار المحدد فقط
const currentCareerXP = selectedCareer
  ? nextXPByCareer[selectedCareer.key] || 0
  : 0;


const careerNextLevelXP =
  currentCareerXP < 300
    ? 300
    : currentCareerXP < 600
    ? 600
    : currentCareerXP < 800
    ? 800
    : 1400;

const careerCurrentLevelStart =
  currentCareerXP < 300
    ? 0
    : currentCareerXP < 600
    ? 300
    : currentCareerXP < 800
    ? 600
    : 800;

const careerXPProgress = Math.min(
  100,
  Math.round(
    ((currentCareerXP - careerCurrentLevelStart) /
      (careerNextLevelXP - careerCurrentLevelStart)) *
      100
  )
);

const careerRemainingXP = Math.max(
  careerNextLevelXP - currentCareerXP,
  0
);

const careerLevel =
  currentCareerXP >= 800
    ? "Master 👑"
    : currentCareerXP >= 600
    ? "Professional 🏆"
    : currentCareerXP >= 300
    ? "Developer 💻"
    : "Learner 🌱";
    const xpProgress =
  Math.round((xp / 1400) * 100);
  const nextLevelXP =
  xp < 300
    ? 300
    : xp < 600
    ? 600
    : xp < 1000
    ? 1000
    : 1400;
      const remainingXP = Math.max(nextLevelXP - xp, 0);
const nextStepIndex = selectedCareer
  ? currentCareerSteps.length < selectedCareer.roadmap.length
    ? currentCareerSteps.length
    : null
  : null;
const nextStepName =
  nextStepIndex !== null
    ? selectedCareer.roadmap[nextStepIndex]
    : null;
return (
  <div className="app">


{(!isLoggedIn || resetToken) ? (
    <div className="login-screen">
    {resetToken ? (
      <>
        <h2>تعيين كلمة مرور جديدة 🔐</h2>

        <input
          type="password"
          placeholder="كلمة المرور الجديدة (8 أحرف على الأقل)"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="تأكيد كلمة المرور الجديدة"
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
        />

        <button type="button" onClick={handleResetPassword}>
          حفظ كلمة المرور الجديدة
        </button>
      </>
    ) : (
      <>
        <h2>تسجيل الدخول إلى Masar AI 🔐</h2>

        <input
          type="email"
          placeholder="البريد الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="button" onClick={handleLogin}>
          دخول
        </button>

        <button
          type="button"
          onClick={() => {
            setForgotPasswordEmail(email);
            setShowForgotPassword(true);
          }}
        >
          نسيت كلمة المرور؟
        </button>

        {showForgotPassword && (
          <div className="forgot-password-form">
            <h3>استعادة كلمة المرور 🔐</h3>

            <input
              type="email"
              placeholder="اكتب بريدك الإلكتروني"
              value={forgotPasswordEmail}
              onChange={(e) => setForgotPasswordEmail(e.target.value)}
            />

            <button
              type="button"
              onClick={() => {
                setEmail(forgotPasswordEmail);
                handleForgotPassword();
              }}
            >
              إرسال رابط الاستعادة
            </button>

            <button
              type="button"
              onClick={() => setShowForgotPassword(false)}
            >
              رجوع لتسجيل الدخول
            </button>
          </div>
        )}
      </>
    )}
  </div>
) : (
  <>
    <header className="app-header">
  <h1>Masar AI</h1>
  <p>إدارة مهامك وتقدمك بسهولة</p>

  <button
    type="button"
onClick={() => {
  localStorage.removeItem("masarLoggedIn");
  localStorage.removeItem("masarUser");
  localStorage.removeItem("masarToken");

  setAiChatHistory([]);
  setAiChatHistoryLoadedFor(null);

  setUser(null);
  setIsLoggedIn(false);
}}
  >
    تسجيل الخروج
  </button>
</header>
{/* ==========================================
    CAREER SELECTION
========================================== */}

<section className="careers-section">

  <h2 className="section-title">
    اختر مسارك المهني 🚀
  </h2>

  <div className="careers-grid">

    {careers.map((career) => (

      <div
        className="career-card"
        key={career.key}
      >

        <div className="career-icon">
          {career.icon}
        </div>

        <h3>
          {career.title}
        </h3>

        <p>
          {career.description}
        </p>

        <span className="career-duration">
          ⏱️ {career.duration}
        </span>

        <button
          className="career-btn"
          type="button"
          onClick={() => {
            setSelectedCareer(career);
            setMessage(
              `🎯 تم اختيار مسار ${career.title}`
            );
          }}
        >
          ابدأ المسار 🚀
        </button>

      </div>

    ))}

  </div>

</section>


{/* ==========================================
    CAREER DASHBOARD
========================================== */}

{selectedCareer && (

  <section className="career-dashboard">

    <div className="dashboard-header">

      <span className="dashboard-icon">
        {selectedCareer.icon}
      </span>

      <div>

        <h2>
          {selectedCareer.title}
        </h2>

        <p>
          {selectedCareer.description}
        </p>

      </div>

    </div>


    <div className="dashboard-stats">
<div className="dashboard-stat">
  <span>📊</span>
  <strong>{progressPercent}%</strong>
  <small>نسبة التقدم</small>
</div>
<div className="dashboard-stat">
  <span>⭐</span>
  <strong>{currentCareerXP}</strong>
  <small>XP - المسار الحالي</small>

  <div className="xp-progress">
    <div
      className="xp-progress-bar"
      style={{ width: `${careerXPProgress}%` }}
    ></div>
  </div>

  <small>
    {currentCareerXP >= 1400
      ? "🎉 وصلت لأعلى مستوى!"
      : `باقي ${careerRemainingXP} XP للمستوى التالي`}
  </small>
</div>
<div className="dashboard-stat">
  <span>🏆</span>
  <strong>{careerLevel}</strong>
  <small>المستوى</small>
</div>
<div className="dashboard-stat">

  <strong>
    ✅
  </strong>

  <span>
    المهام المكتملة
  </span>

  <b>
    {completedTasks} من {tasks.length}
  </b>

</div>
<div className="dashboard-stat">

  <strong>
    ⏳
  </strong>

  <span>
    المهام المتبقية
  </span>

  <b>
    {tasks.length - completedTasks}
  </b>
<div className="dashboard-stat">

  <strong>
    📈
  </strong>

  <span>
    نسبة إنجاز المهام
  </span>

  <b>
    {tasks.length > 0
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0}%
  </b>

</div>

</div>
      <div className="dashboard-stat">

        <strong>
          ⏱️
        </strong>

        <span>
          مدة المسار
        </span>

        <b>
          {selectedCareer.duration}
        </b>

      </div>


      <div className="dashboard-stat">

        <strong>
          🗺️
        </strong>

        <span>
          مراحل التعلم
        </span>

        <b>
          {selectedCareer.roadmapCount} مراحل
        </b>

      </div>


      <div className="dashboard-stat">

        <strong>
          📚
        </strong>

        <span>
          الكورسات
        </span>

        <b>
          {selectedCareer.coursesCount} كورسات
        </b>

      </div>


      <div className="dashboard-stat">

        <strong>
          🚀
        </strong>

        <span>
          المشاريع
        </span>

        <b>
          {selectedCareer.projectsCount} مشاريع
        </b>

      </div>

    </div>
    <div className="project-lab-card">
  <div className="project-lab-info">
    <span>🧪</span>
    <h3>Masar AI Project Lab</h3>
    <p>
      حوّل اللي اتعلمته لمشاريع عملية حقيقية،
      وابنِ معرض أعمالك خطوة بخطوة.
    </p>
  </div>

  <button
    type="button"
onClick={() => {
  setShowProjectLab(true);
  setSelectedProject(null);
  loadSavedProjects();
  loadFavoriteProjects();
}}
  >
    🚀 ادخل معمل المشاريع
  </button>
</div>
    {nextStepIndex !== null && (
  <div className="continue-learning-card">
    <div className="continue-learning-icon">
      🎯
    </div>

    <div className="continue-learning-content">
      <span>تابع من حيث توقفت</span>

      <h3>
        {nextStepName}
      </h3>

      <p>
        المرحلة {nextStepIndex + 1} من {selectedCareer.roadmap.length}
        {" • "}
        تقدمك {progressPercent}%
      </p>
    </div>

<button
  type="button"
  className="continue-learning-btn"
  onClick={() => {
    setActiveStep(nextStepIndex);

    setTimeout(() => {
      document
        .getElementById("lesson-section")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  }}
>
  ▶️ متابعة التعلم
</button>
  </div>
)}
{/* ==========================================
    AI MENTOR
========================================== */}

<div className="ai-mentor-card">

  <div className="ai-mentor-icon">
    🤖
  </div>

  <div className="ai-mentor-content">

    <span>
      Masar AI Mentor
    </span>

    <h3>
      مساعدك الشخصي في رحلة التعلم
    </h3>

    <p>
      اسألني عن أي مرحلة في مسارك، وأنا أساعدك في التعلم والتدريب.
    </p>

  </div>

<button
  type="button"
  className="ai-mentor-btn"
  onClick={() => setShowAIMentor(true)}
>
  🤖 ابدأ مع المساعد
</button>
</div>
{/* ==========================================
    AI MENTOR MODAL
========================================== */}

{showAIMentor && (
  <div className="ai-mentor-modal">
    <div className="ai-mentor-modal-card">

<div className="ai-mentor-modal-header">
  <div>
    <span>🤖</span>
    <div>
      <h2>Masar AI Mentor</h2>
      <p>مساعدك الشخصي في رحلة التعلم</p>
    </div>
  </div>

  <div className="ai-mentor-header-actions">
    <button
      type="button"
      className="ai-mentor-clear-chat"
      onClick={() => {
if (window.confirm("هل تريد مسح جميع رسائل المحادثة؟")) {
  setAiChatHistory([]);
  localStorage.removeItem("masarAIChatHistory");
  setAiMessage("");
  setAiReply("");
}
      }}
    >
      🗑️ مسح المحادثة
    </button>

    <button
      type="button"
      className="ai-mentor-close"
      onClick={() => setShowAIMentor(false)}
      aria-label="إغلاق المساعد"
    >
      ✕
    </button>
  </div>
</div>
      <div className="ai-mentor-welcome">
        <h3>👋 أهلاً بك في Masar AI Mentor</h3>
        <p>
          أنا هنا لمساعدتك في فهم الدروس،
          حل التمارين، ومواصلة رحلة التعلم.
        </p>
      </div>

      <div className="ai-mentor-input-area">
        <input
          type="text"
          placeholder="اكتب سؤالك هنا..."
          value={aiMessage}
          onChange={(event) => setAiMessage(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              askAIMentor();
            }
          }}
          disabled={aiLoading}
        />

        <button
          type="button"
          className="ai-mentor-send"
          onClick={askAIMentor}
          disabled={aiLoading}
        >
          {aiLoading ? "⏳ جاري التفكير..." : "🚀 إرسال"}
        </button>
      </div>

      {aiChatHistory.map((chat, index) => (
        <div
          key={index}
          className={`ai-mentor-reply ${
            chat.role === "user" ? "ai-mentor-user-message" : ""
          }`}
        >
<div className="ai-mentor-reply-title">
  <span>
    {chat.role === "user" ? "👤 أنت" : "🤖 Masar AI Mentor"}
  </span>

  {chat.role !== "user" && (
    <button
      type="button"
      className="ai-mentor-copy-answer"
      onClick={async () => {
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(chat.text);
          } else {
            const textArea = document.createElement("textarea");
            textArea.value = chat.text;
            textArea.style.position = "fixed";
            textArea.style.opacity = "0";
            document.body.appendChild(textArea);
            textArea.select();

            const copied = document.execCommand("copy");
            textArea.remove();

            if (!copied) {
              throw new Error("فشل نسخ الإجابة");
            }
          }

          alert("✅ تم نسخ الإجابة كاملة");
        } catch (error) {
          console.error("تعذر نسخ الإجابة:", error);
          alert("تعذر النسخ. تأكد من صلاحيات المتصفح.");
        }
      }}
    >
      📋 نسخ الإجابة كاملة
    </button>
  )}
</div>
          <div className="ai-mentor-message-content">

<ReactMarkdown
  components={{
    pre: ({ children, ...props }) => {
      const codeClass = children?.props?.className || "";
      const isHtmlCode = /\blanguage-html\b/i.test(codeClass);

      const getCode = () => {
        const value = children?.props?.children;

        if (typeof value === "string") {
          return value;
        }

        if (Array.isArray(value)) {
          return value.join("");
        }

        return "";
      };

      return (
        <pre {...props}>
          <button
            type="button"
            className="ai-mentor-copy-code"
            onClick={async () => {
              const code = getCode();

              if (!code) {
                return;
              }

              try {
                if (navigator.clipboard?.writeText) {
                  await navigator.clipboard.writeText(code);
                } else {
                  const textArea = document.createElement("textarea");
                  textArea.value = code;
                  textArea.style.position = "fixed";
                  textArea.style.opacity = "0";
                  document.body.appendChild(textArea);
                  textArea.select();

                  const copied = document.execCommand("copy");
                  textArea.remove();

                  if (!copied) {
                    throw new Error("فشل نسخ الكود");
                  }
                }

                alert("✅ تم نسخ الكود بنجاح");
              } catch (error) {
                console.error("تعذر نسخ الكود:", error);
                alert("تعذر النسخ. تأكد من صلاحيات المتصفح.");
              }
            }}
          >
            📋 نسخ الكود
          </button>

          {isHtmlCode && (
            <button
              type="button"
              className="ai-mentor-preview-code"
              onClick={() => {
                const code = getCode();

                if (code) {
                  openHtmlPreview(code);
                }
              }}
            >
              ▶️ معاينة HTML
            </button>
          )}

          {children}
        </pre>
      );
    },
  }}
>
  {chat.text}
</ReactMarkdown>

          </div>
        </div>
      ))}

  {/* محرر الكود التفاعلي */}

<button
  type="button"
  className="ai-code-editor-example"
  onClick={() => {
    setShowProjectStudio(true);
    setStudioMessage("");
  }}
>
  🚀 فتح استوديو المشروعات
</button>

  <div className="ai-code-editor">
    <div className="ai-code-editor-header">
      <h3>💻 جرّب الكود بنفسك</h3>
      <span>HTML</span>
    </div>

    <textarea
      className="ai-code-editor-input"
      value={editorCode}
      onChange={(event) => setEditorCode(event.target.value)}
      placeholder="اكتب كود HTML هنا..."
      spellCheck={false}
      dir="ltr"
    />

<div className="ai-code-editor-header" style={{ marginTop: "18px" }}>
  <h3>🎨 تنسيقات CSS</h3>
  <span>CSS</span>
</div>

<textarea
  className="ai-code-editor-input"
  value={editorCss}
  onChange={(event) => setEditorCss(event.target.value)}
  placeholder="اكتب تنسيقات CSS هنا..."
  spellCheck={false}
  dir="ltr"
/>
    <button
      type="button"
      className="ai-code-editor-run"
      onClick={runEditorCode}
    >
      ▶️ تشغيل الكود
    </button>

<button
  type="button"
  className="ai-code-editor-reset"
  onClick={resetEditor}
>
  🧹 إعادة ضبط المحرر
</button>

<button
  type="button"
  className="ai-code-editor-example"
  onClick={loadWelcomeExample}
>
  📄 مثال: صفحة ترحيب
</button>

<button
  type="button"
  className="ai-code-editor-example"
  onClick={loadProfileExample}
>
  👤 مثال: بطاقة شخصية
</button>

<button
  type="button"
  className="ai-code-editor-example"
  onClick={loadProductExample}
>
  🛍️ مثال: صفحة منتج
</button>

    {editorPreview !== "" && (
      <div className="ai-code-editor-result">
        <h4>👀 النتيجة</h4>


        <iframe
          title="معاينة المحرر"
          sandbox=""
          srcDoc={editorPreview}
        />
      </div>
    )}
  </div>


      {/* نافذة معاينة HTML */}
      {htmlPreview !== "" && (
        <div className="ai-mentor-preview-overlay">
          <div
            className="ai-mentor-preview-window"
            role="dialog"
            aria-modal="true"
            aria-label="معاينة كود HTML"
          >
            <div className="ai-mentor-preview-header">
              <h3>▶️ معاينة HTML</h3>

              <button
                type="button"
                onClick={() => setHtmlPreview("")}
                aria-label="إغلاق المعاينة"
              >
                ✕
              </button>
            </div>

            <iframe
              title="HTML Preview"
sandbox="allow-scripts"
              srcDoc={htmlPreview}
            />
          </div>
        </div>
      )}

    </div>
  </div>
)}

{/* نافذة معمل المشاريع */}
{showProjectLab && (
  <div className="ai-mentor-preview-overlay">
    <div
      className="ai-mentor-preview-window"
      role="dialog"
      aria-modal="true"
      aria-label="معمل المشاريع"
    >
      <div className="ai-mentor-preview-header">
        <h3>🧪 Masar AI Project Lab</h3>

        <button
          type="button"
          onClick={() => {
            setShowProjectLab(false);
            setSelectedProject(null);
          }}
          aria-label="إغلاق معمل المشاريع"
        >
          ✕
        </button>
      </div>

      <div className="project-lab-content">

        {!selectedProject ? (
          <>
            <h2>🚀 مشاريعك العملية</h2>

            <p>
              اختر مشروعًا وابدأ في تطبيق ما تعلمته.
            </p>

{/* المشاريع المحفوظة سابقًا */}
<div className="saved-projects-section">
  <h3>📁 مشاريعي السابقة</h3>

<div className="project-statistics">
  <div className="project-stat-card">
    <span>📁</span>
    <h4>{savedProjects.length}</h4>
    <p>إجمالي المحاولات</p>
  </div>

  <div className="project-stat-card">
    <span>📊</span>
    <h4>
      {savedProjects.length > 0
        ? Math.round(
            savedProjects.reduce(
              (sum, item) => sum + Number(item.score || 0),
              0
            ) / savedProjects.length
          )
        : 0}
    </h4>
    <p>متوسط التقييم</p>
  </div>

  <div className="project-stat-card">
    <span>🏆</span>
    <h4>
      {savedProjects.length > 0
        ? Math.max(...savedProjects.map(
            (item) => Number(item.score || 0)
          ))
        : 0}
    </h4>
    <p>أعلى تقييم</p>
  </div>

  <div className="project-stat-card">
    <span>🚀</span>
    <h4>
      {new Set(
        savedProjects.map(
          (item) => `${item.career}-${item.projectId}`
        )
      ).size}
    </h4>
    <p>مشاريع مختلفة</p>
  </div>
</div>

<div className="project-search-box">
  <input
    type="text"
    placeholder="🔍 ابحث باسم المشروع..."
    value={projectSearch}
    onChange={(e) => setProjectSearch(e.target.value)}
  />
</div>

<div className="project-career-filters">
  <button
    type="button"
    className={projectCareerFilter === "all" ? "active" : ""}
    onClick={() => setProjectCareerFilter("all")}
  >
    كل المسارات
  </button>

  <button
    type="button"
    className={projectCareerFilter === "web" ? "active" : ""}
    onClick={() => setProjectCareerFilter("web")}
  >
    💻 Web
  </button>

  <button
    type="button"
    className={projectCareerFilter === "ai" ? "active" : ""}
    onClick={() => setProjectCareerFilter("ai")}
  >
    🤖 AI
  </button>

  <button
    type="button"
    className={projectCareerFilter === "business" ? "active" : ""}
    onClick={() => setProjectCareerFilter("business")}
  >
    🚀 Business
  </button>
</div>

  {projectsLoading ? (
    <p>⏳ جاري تحميل مشاريعك...</p>
  ) : savedProjects.length === 0 ? (
    <p>لم تحفظ أي مشاريع حتى الآن.</p>
  ) : (
    <div className="saved-projects-list">
      {savedProjects
        .filter((project) =>
          project.projectTitle.toLowerCase().includes(projectSearch.toLowerCase())
        )
        .filter((project) =>
          projectCareerFilter === "all" || project.career === projectCareerFilter
        )
        .map((project) => (
          <div
            className="saved-project-item"
            key={project._id}
          >

<h4>{project.projectTitle}</h4>

<p>
  🔁 المحاولة رقم: {
    savedProjects.filter(
      (item) =>
        item.projectId === project.projectId &&
        item.career === project.career
    ).length -
    savedProjects.filter(
      (item) =>
        item.projectId === project.projectId &&
        item.career === project.career
    ).findIndex(
      (item) => item._id === project._id
    )
  }
</p>

          <span>
            المسار: {project.career}
          </span>
<p>
  ⭐ التقييم: <span dir="ltr">{project.score} / 100</span>
</p>

<p className="project-score-level">
  {project.score < 50
    ? "🔴 يحتاج إلى تحسين"
    : project.score < 70
    ? "🟠 في مرحلة التطوير"
    : project.score < 85
    ? "🔵 أداء جيد"
    : "🟢 أداء ممتاز"}
</p>

<div className="project-score-bar">
  <div
    className="project-score-fill"
    style={{
      width: `${Math.min(100, Math.max(0, project.score))}%`,
      background:
        project.score < 50
          ? "#dc2626"
          : project.score < 70
          ? "#f97316"
          : project.score < 85
          ? "#2563eb"
          : "#16a34a"
    }}
  />

</div>

<div className="project-score-distribution">
  <h4>📊 توزيع مستويات الأداء</h4>

  {[
    {
      label: "يحتاج إلى تحسين",
      color: "#dc2626",
      count: savedProjects.filter(
        (item) => Number(item.score) < 50
      ).length
    },
    {
      label: "في مرحلة التطوير",
      color: "#f97316",
      count: savedProjects.filter(
        (item) =>
          Number(item.score) >= 50 &&
          Number(item.score) < 70
      ).length
    },
    {
      label: "أداء جيد",
      color: "#2563eb",
      count: savedProjects.filter(
        (item) =>
          Number(item.score) >= 70 &&
          Number(item.score) < 85
      ).length
    },
    {
      label: "أداء ممتاز",
      color: "#16a34a",
      count: savedProjects.filter(
        (item) => Number(item.score) >= 85
      ).length
    }
  ].map((level) => (
    <div className="score-distribution-item" key={level.label}>
      <div className="score-distribution-info">
        <span>{level.label}</span>
        <strong>{level.count}</strong>
      </div>

      <div className="score-distribution-track">
        <div
          className="score-distribution-fill"
          style={{
            width: `${
              savedProjects.length > 0
                ? (level.count / savedProjects.length) * 100
                : 0
            }%`,
            background: level.color
          }}
        />
      </div>
    </div>
  ))}
</div>

<div className="project-score-chart">
  <h4>📈 تطور نتائج مشاريعك</h4>

  <p>
    تابع كيف تطور تقييمك عبر المحاولات.
  </p>

  {savedProjects.length === 0 ? (
    <p>لا توجد نتائج كافية لعرض الرسم البياني.</p>
  ) : (
    <div className="project-chart-bars">
      {[...savedProjects]
        .reverse()
        .map((item, index) => (
<div
  className="project-chart-item"
  key={item._id}
  title={`${item.projectTitle} - ${item.score} / 100`}
>
              <strong>{Number(item.score || 0)}</strong>

            <div className="project-chart-track">
              <div
                className="project-chart-bar"
                style={{
                  height: `${Math.min(
                    100,
                    Math.max(0, Number(item.score || 0))
                  )}%`
                }}
              />
            </div>

<span>
  {new Date(item.submittedAt).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "short"
  })}
</span>
          </div>
        ))}
    </div>
  )}

</div>

{(() => {
  const attempts = savedProjects.filter(
    (item) =>
      item.projectId === project.projectId &&
      item.career === project.career
  );

  const currentIndex = attempts.findIndex(
    (item) => item._id === project._id
  );

  const previousAttempt = attempts[currentIndex + 1];

  if (!previousAttempt) {
    return (
      <p className="project-comparison first">
        🌱 هذه أول محاولة لك في المشروع.
      </p>
    );
  }

  const difference = project.score - previousAttempt.score;

  return (
    <p
      className={`project-comparison ${
        difference > 0
          ? "improved"
          : difference < 0
          ? "declined"
          : "unchanged"
      }`}
    >
      {difference > 0
        ? `📈 تحسن مستواك بمقدار ${difference} درجة`
        : difference < 0
        ? `📉 التقييم أقل بمقدار ${Math.abs(difference)} درجة`
        : "➖ حافظت على نفس التقييم"}
    </p>
  );
})()}
          <p>
            📅 {new Date(project.submittedAt).toLocaleDateString("ar-EG")}
          </p>

          <button
            type="button"
            onClick={() => {
              setAiReply(project.review);
              setProjectSubmission(project.code);
              setSelectedProject(
                projectBank[project.career]?.find(
                  (item) => item.id === project.projectId
                ) || {
                  id: project.projectId,
                  title: project.projectTitle,
                  description: "مشروع محفوظ سابقًا",
                  skills: [],
                  requirements: []
                }
              );
            }}
          >
            📋 عرض المشروع والتقرير
          </button>
                    <button
            type="button"
            onClick={() => deleteSavedProject(project._id)}
          >
            🗑️ حذف هذه المحاولة
          </button>
        </div>
      ))}
    </div>
  )}
{savedProjects.filter((project) =>
  project.projectTitle
    .toLowerCase()
    .includes(projectSearch.trim().toLowerCase()) &&
  (
    projectCareerFilter === "all" ||
    project.career === projectCareerFilter
  )
).length === 0 && (
    <p className="no-project-search-results">
    🔍 لم نعثر على مشروع بهذا الاسم.
  </p>
)}
</div>


{/* ========================================
    مشاريعي المفضلة
======================================== */}

<div className="favorite-projects-section">
  <h2>⭐ مشاريعي المفضلة</h2>

  <p>المشاريع التي اخترتها للرجوع إليها بسهولة.</p>

  <div className="favorite-projects-list">
    {favoriteProjects.map((favorite) => {
      const project = projectBank[favorite.career]?.find(
        (item) => String(item.id) === favorite.projectId
      );

      if (!project) return null;

      return (
        <div
          className="favorite-project-item"
          key={`${favorite.career}-${favorite.projectId}`}
        >
          <h3>{project.title}</h3>

          <span>
            {favorite.career === "web"
              ? "💻 Web"
              : favorite.career === "ai"
              ? "🤖 AI"
              : "🚀 Business"}
          </span>

<button
  type="button"
  onClick={() => {
    console.log("⭐ FAVORITE CAREER:", favorite.career);
    console.log("⭐ FAVORITE PROJECT:", project);

    setSelectedProject({
      ...project,
      career: favorite.career
    });
  }}
>
  📋 عرض تفاصيل المشروع
</button>
          <button
            type="button"
            onClick={() =>
              toggleFavoriteProject(
                favorite.projectId,
                favorite.career
              )
            }
          >
            ☆ إزالة من المفضلة
          </button>
        </div>
      );
    })}

    {favoriteProjects.length === 0 && (
      <p>⭐ لم تضف أي مشاريع للمفضلة حتى الآن.</p>
    )}
  </div>
</div>

<div className="project-lab-list">
  {(projectBank[selectedCareer?.key] || []).map(
    (project) => (
      <div
        className="project-lab-item"
        key={project.id}
      >
        <div className="project-card-header">
          <h3>{project.title}</h3>

          <button
            type="button"
            className="project-favorite-btn"
            onClick={() =>
              toggleFavoriteProject(
                String(project.id),
                selectedCareer.key
              )
            }
          >
            {favoriteProjects.some(
              (item) =>
                item.projectId === String(project.id) &&
                item.career === selectedCareer.key
            )
              ? "⭐"
              : "☆"}
          </button>
        </div>

        <span>{project.level}</span>

        <p>{project.description}</p>

        <p>
          <strong>المهارات:</strong>{" "}
          {project.skills.join(" • ")}
        </p>

        <button
          type="button"
          onClick={() => setSelectedProject(project)}
        >
          📋 عرض تفاصيل المشروع
        </button>
      </div>
    )
  )}

  {(projectBank[selectedCareer?.key] || []).length === 0 && (
    <p>
      لا توجد مشاريع متاحة لهذا المسار حاليًا.
    </p>
  )}
</div>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
            >
              ← العودة إلى المشاريع
            </button>

            <h2>{selectedProject.title}</h2>

            <p>{selectedProject.description}</p>

            <h3>🎯 المهارات المطلوبة</h3>

            <ul>
              {selectedProject.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>

            <h3>✅ متطلبات تنفيذ المشروع</h3>

            <ul>
              {selectedProject.requirements.map(
                (requirement, index) => (
                  <li key={index}>{requirement}</li>
                )
              )}
            </ul>


<div className="project-submission-area">
  <h3>💻 مساحة تنفيذ المشروع</h3>

  <p>
    اكتب الكود الخاص بمشروعك هنا، ثم جهزه للمراجعة.
  </p>
<button
  type="button"
  onClick={() => {
    setStudioActiveProjectId(null);
    setStudioProjectName(selectedProject.title);

    setStudioHtml(
      projectSubmission ||
      `<main>
  <h1>${selectedProject.title}</h1>
  <p>ابدأ تنفيذ مشروعك هنا.</p>
</main>`
    );

    setStudioCss(
      "body { font-family: Arial; padding: 20px; }"
    );

    setStudioCart([]);
    setShowProjectLab(false);
    setShowProjectStudio(true);
  }}
>
  🛠️ تنفيذ المشروع داخل استوديو المشروعات
</button>
  <textarea
    className="project-submission-input"
    value={projectSubmission}
    onChange={(e) => setProjectSubmission(e.target.value)}
    placeholder="اكتب كود HTML أو CSS أو JavaScript هنا..."
    rows={12}
    dir="ltr"
  />

  <p>
    عدد الأحرف: {projectSubmission.length}
  </p>
  <button
  type="button"
onClick={() => reviewProject(projectSubmission)}disabled={aiLoading}>
  🚀 تسليم المشروع للمراجعة
</button>

{aiLoading && (
  <div className="project-review-loading">
    ⏳ جاري مراجعة مشروعك بواسطة Masar AI...
  </div>
)}

{aiReply && (
  <div className="project-review-result">
    <h3>📋 تقرير مراجعة المشروع</h3>

<div className="project-review-text">
  <ReactMarkdown>{aiReply}</ReactMarkdown>
</div>
  </div>
)}

</div>
          </>
        )}

      </div>
    </div>
  </div>
)}
{/* نافذة استوديو المشروعات */}
{showProjectStudio && (
  <div className="ai-mentor-preview-overlay">
    <div
      className="ai-mentor-preview-window"
      role="dialog"
      aria-modal="true"
      aria-label="استوديو المشروعات"
    >
      <div className="ai-mentor-preview-header">
        <h3>🚀 استوديو المشروعات</h3>

        <button
          type="button"
          onClick={() => setShowProjectStudio(false)}
          aria-label="إغلاق الاستوديو"
        >
          ✕
        </button>
      </div>

<button
  type="button"
  onClick={() => {
    setStudioActiveProjectId(null);
    setStudioProjectName("موقعي الشخصي");

    setStudioHtml(`
<header class="hero">
  <h1>أهلاً، أنا أحمد 👋</h1>
  <p>مطور ويب أتعلم وأبني مشروعات جديدة.</p>
  <a href="#about">اعرف المزيد عني</a>
</header>

<section id="about">
  <h2>نبذة عني</h2>
  <p>أحب البرمجة وتصميم المواقع وتعلم التقنيات الحديثة.</p>
</section>

<section>
  <h2>مهاراتي</h2>
  <div class="skills">
    <span>HTML</span>
    <span>CSS</span>
    <span>JavaScript</span>
  </div>
</section>

<footer>
  <p>© 2026 - موقعي الشخصي</p>
</footer>
`);

    setStudioCss(`
body {
  margin: 0;
  font-family: Arial, sans-serif;
  line-height: 1.8;
  color: #1e293b;
  background: #f1f5f9;
}
.hero {
  padding: 50px 20px;
  text-align: center;
  color: white;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}
.hero a {
  display: inline-block;
  margin-top: 15px;
  padding: 10px 20px;
  color: #2563eb;
  background: white;
  border-radius: 8px;
  text-decoration: none;
}
section {
  max-width: 800px;
  margin: 20px auto;
  padding: 24px;
  background: white;
  border-radius: 12px;
}
.skills {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.skills span {
  padding: 8px 14px;
  color: white;
  background: #2563eb;
  border-radius: 8px;
}
footer {
  padding: 20px;
  text-align: center;
}
`);

    setStudioMessage(
      "✨ تم تحميل قالب الصفحة الشخصية. يمكنك تعديله وحفظه كمشروع جديد."
    );
  }}
>
  🌐 قالب صفحة شخصية
</button>

<button
  type="button"
  onClick={() => {
    setStudioActiveProjectId(null);
    setStudioProjectName("صفحة هبوط لخدمة");

    setStudioHtml(`
<header class="hero">
  <h1>اكتشف خدماتنا المميزة 🚀</h1>
  <p>نساعدك على تحقيق أهدافك بحلول بسيطة واحترافية.</p>
  <a href="#contact" class="cta">تواصل معنا</a>
</header>

<section class="features">
  <h2>لماذا تختارنا؟</h2>
  <div class="feature">
    <h3>⚡ سرعة في التنفيذ</h3>
    <p>نقدم لك حلولاً عملية توفر وقتك وجهدك.</p>
  </div>
  <div class="feature">
    <h3>⭐ جودة عالية</h3>
    <p>نهتم بالتفاصيل لنقدم لك أفضل تجربة.</p>
  </div>
  <div class="feature">
    <h3>🤝 دعم مستمر</h3>
    <p>نساعدك في كل خطوة حتى تصل لهدفك.</p>
  </div>
</section>

<section id="contact" class="contact">
  <h2>هل أنت مستعد للبدء؟</h2>
  <p>تواصل معنا لمعرفة المزيد عن خدماتنا.</p>
  <a href="mailto:hello@example.com" class="cta">
    راسلنا الآن
  </a>
</section>

<footer>
  <p>© 2026 - جميع الحقوق محفوظة</p>
</footer>
`);

    setStudioCss(`
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: Arial, sans-serif;
  line-height: 1.8;
  color: #1e293b;
  background: #f8fafc;
}
.hero {
  padding: 65px 20px;
  text-align: center;
  color: white;
  background: linear-gradient(135deg, #0f766e, #2563eb);
}
.hero h1 {
  font-size: 36px;
}
.hero p {
  font-size: 18px;
}
.cta {
  display: inline-block;
  margin-top: 12px;
  padding: 10px 22px;
  color: white;
  background: #ea580c;
  border-radius: 8px;
  text-decoration: none;
}
.features, .contact {
  max-width: 900px;
  margin: 25px auto;
  padding: 25px;
  text-align: center;
}
.feature {
  display: inline-block;
  width: 28%;
  min-width: 190px;
  margin: 8px;
  padding: 18px;
  vertical-align: top;
  background: white;
  border-radius: 12px;
  box-shadow: 0 3px 12px #00000010;
}
.contact {
  background: #e2e8f0;
  border-radius: 12px;
}
footer {
  padding: 18px;
  text-align: center;
}
@media (max-width: 600px) {
  .hero h1 {
    font-size: 27px;
  }
  .feature {
    width: 100%;
    margin: 8px 0;
  }
}
`);

    setStudioMessage(
      "🚀 تم تحميل قالب صفحة الهبوط. يمكنك تعديله وحفظه كمشروع جديد."
    );
  }}
>
  🚀 قالب صفحة هبوط
</button>

<button
  type="button"
  onClick={() => {
    setStudioActiveProjectId(null);
    setStudioProjectName("متجري الإلكتروني");

    setStudioHtml(`
<header class="store-header">
  <h1>🛍️ متجري الإلكتروني</h1>
  <p>منتجات مميزة تناسب احتياجاتك</p>
</header>

<main class="store">
  <h2>منتجاتنا</h2>

  <div class="products">
    <article class="product">
      <div class="product-image">🎧</div>
      <h3>سماعة لاسلكية</h3>
      <p>صوت واضح وتصميم أنيق.</p>
      <strong>750 جنيه</strong>
      <button onclick="addToCart('سماعة لاسلكية', 750)">
        أضف إلى السلة
      </button>
    </article>

    <article class="product">
      <div class="product-image">⌚</div>
      <h3>ساعة ذكية</h3>
      <p>تابع نشاطك اليومي بسهولة.</p>
      <strong>1200 جنيه</strong>
      <button onclick="addToCart('ساعة ذكية', 1200)">
        أضف إلى السلة
      </button>
    </article>

    <article class="product">
      <div class="product-image">🎒</div>
      <h3>حقيبة عصرية</h3>
      <p>عملية ومناسبة للاستخدام اليومي.</p>
      <strong>600 جنيه</strong>
      <button onclick="addToCart('حقيبة عصرية', 600)">
        أضف إلى السلة
      </button>
    </article>
  </div>

  <section class="cart">
    <h2>🛒 سلة المشتريات</h2>
    <p id="cart-count">عدد المنتجات: 0</p>
    <p id="cart-total">الإجمالي: 0 جنيه</p>
    <ul id="cart-items"></ul>

<button type="button" onclick="clearCart()">🗑️ إفراغ السلة</button>
<button type="button" onclick="checkout()">🛍️ إتمام الشراء</button>
  </section>
</main>
<main>
  المحتوى الرئيسي
</main>

<!-- أضف كود مراجعة الطلب هنا -->
<div id="checkout-modal" style="display:none; padding:20px; margin:20px; background:#ecfdf5; border:1px solid #10b981; border-radius:12px;">
  <h2>🛍️ مراجعة الطلب</h2>
  <pre id="checkout-summary" style="white-space:pre-wrap;"></pre>

  <button type="button" onclick="confirmCheckout()">
    ✅ تأكيد الطلب التجريبي
  </button>

  <button type="button" onclick="document.getElementById('checkout-modal').style.display='none'">
    إلغاء
  </button>
</div>

<p id="checkout-message" role="status"></p>

<section>
  قسم من الصفحة
</section>

<footer>
  تذييل الصفحة
</footer>
<footer>
  <p>© 2026 - متجري الإلكتروني</p>
</footer>

<script>

let cart = [];

function notifyParentCart() {
  window.parent.postMessage(
    {
      type: "MASAR_CART_UPDATE",
      cart: cart
    },
    "*"
  );
}

function addToCart(name, price) {
  cart.push({ name, price, quantity: 1 });

  document.getElementById("cart-count").textContent =
    "عدد المنتجات: " +
    cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  document.getElementById("cart-total").textContent =
    "الإجمالي: " +
    cart.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    ) +
    " جنيه";

  document.getElementById("cart-items").innerHTML =
    cart.map((item, index) =>
      "<li>" +
      item.name + " - " + item.price + " جنيه " +
      '<button type="button" onclick="changeQuantity(' + index + ', -1)">➖</button> ' +
      "الكمية: " + (item.quantity || 1) + " " +
      '<button type="button" onclick="changeQuantity(' + index + ', 1)">➕</button> ' +
      '<button type="button" onclick="removeFromCart(' + index + ')">🗑️ حذف</button>' +
      "</li>"
    ).join("");

  notifyParentCart();

}


function removeFromCart(index) {
  cart.splice(index, 1);

  document.getElementById("cart-count").textContent =
    "عدد المنتجات: " +
    cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  document.getElementById("cart-total").textContent =
    "الإجمالي: " +
    cart.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    ) +
    " جنيه";

  document.getElementById("cart-items").innerHTML =
    cart.map((item, index) =>
      "<li>" +
      item.name + " - " + item.price + " جنيه " +
      '<button type="button" onclick="changeQuantity(' + index + ', -1)">➖</button> ' +
      "الكمية: " + (item.quantity || 1) + " " +
      '<button type="button" onclick="changeQuantity(' + index + ', 1)">➕</button> ' +

      '<button type="button" onclick="removeFromCart(' + index + ')">🗑️ حذف</button>' +
      "</li>"
    ).join("");

  notifyParentCart();
}
function changeQuantity(index, amount) {
  const newQuantity = (cart[index].quantity || 1) + amount;

  if (newQuantity < 1) {
    return;
  }

  cart[index].quantity = newQuantity;

  document.getElementById("cart-count").textContent =
    "عدد المنتجات: " +
    cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  document.getElementById("cart-total").textContent =
    "الإجمالي: " +
    cart.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    ) +
    " جنيه";

  document.getElementById("cart-items").innerHTML =
    cart.map((item, index) =>
      "<li>" +
      item.name + " - " + item.price + " جنيه " +
      '<button type="button" onclick="changeQuantity(' + index + ', -1)">➖</button> ' +
      "الكمية: " + (item.quantity || 1) + " " +
      '<button type="button" onclick="changeQuantity(' + index + ', 1)">➕</button> ' +
      '<button type="button" onclick="removeFromCart(' + index + ')">🗑️ حذف</button>' +
      "</li>"
    ).join("");

  notifyParentCart();
}

function renderCart() {
  document.getElementById("cart-count").textContent =
    "عدد المنتجات: " +
    cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-total").textContent =
    "الإجمالي: " +
    cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ) +
    " جنيه";

  document.getElementById("cart-items").innerHTML =
    cart.map((item, index) =>
      "<li>" +
      item.name + " - " + item.price + " جنيه " +
      '<button type="button" onclick="changeQuantity(' + index + ', -1)">➖</button> ' +
      "الكمية: " + item.quantity + " " +
      '<button type="button" onclick="changeQuantity(' + index + ', 1)">➕</button> ' +
      '<button type="button" onclick="removeFromCart(' + index + ')">🗑️ حذف</button>' +
      "</li>"
    ).join("");


}
function checkout() {
  if (cart.length === 0) {
    document.getElementById("checkout-message").textContent =
      "⚠️ سلة المشتريات فارغة! أضف منتجات أولًا.";
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const orderSummary = cart
    .map(
      (item) =>
        item.name +
        " - الكمية: " + item.quantity +
        " - السعر: " + item.price * item.quantity +
        " جنيه"
    )
    .join("\\n");

const summaryElement = document.getElementById("checkout-summary");
const modalElement = document.getElementById("checkout-modal");
const messageElement = document.getElementById("checkout-message");

console.log("checkout-summary:", summaryElement);
console.log("checkout-modal:", modalElement);
console.log("checkout-message:", messageElement);

if (!summaryElement || !modalElement || !messageElement) {
  console.error("عناصر إتمام الشراء غير موجودة في قالب المتجر.");
  return;
}

summaryElement.textContent =
  orderSummary +
  "\\n\\nالإجمالي النهائي: " + total + " جنيه";

modalElement.style.display = "block";
  document.getElementById("checkout-modal").style.display = "block";
}

function confirmCheckout() {
  const message = document.getElementById("checkout-message");

  message.textContent =
    "🎉 تم تأكيد طلبك التجريبي بنجاح! لا يوجد دفع حقيقي.";

  document.getElementById("checkout-modal").style.display = "none";

  cart = [];
  renderCart();
  notifyParentCart();
}
  function clearCart() {
  cart = [];
  renderCart();
  notifyParentCart();
}

window.addEventListener("message", function (event) {
  const data = event.data;

  if (!data || data.type !== "MASAR_CART_INIT") {
    return;
  }

  if (!Array.isArray(data.cart)) {
    return;
  }

  cart = data.cart
    .filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        Number.isFinite(item.price) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    )
    .map((item) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }));

  renderCart();
});

</script>
`);

    setStudioCss(`
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: Arial, sans-serif;
  line-height: 1.7;
  color: #1e293b;
  background: #f1f5f9;
}
.store-header {
  padding: 30px 15px;
  text-align: center;
  color: white;
  background: #0f766e;
}
.store {
  max-width: 1100px;
  margin: auto;
  padding: 20px;
}
.store > h2 {
  text-align: center;
}
.products {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}
.product {
  flex: 1 1 240px;
  max-width: 320px;
  padding: 20px;
  text-align: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px #00000010;
}
.product-image {
  padding: 15px;
  font-size: 55px;
  background: #ccfbf1;
  border-radius: 10px;
}
.product strong {
  display: block;
  margin: 12px;
  color: #0f766e;
}
.product button {
  padding: 10px 14px;
  color: white;
  background: #0f766e;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}
.product button:hover {
  background: #115e59;
}
.cart {
  margin-top: 30px;
  padding: 20px;
  background: white;
  border-radius: 12px;
}
footer {
  padding: 20px;
  text-align: center;
}
`);

    setStudioMessage(
      "🛍️ تم تحميل قالب المتجر الإلكتروني. جرّب إضافة المنتجات إلى السلة."
    );
  }}
>
  🛍️ قالب متجر إلكتروني
</button>

      <div style={{ padding: "16px", overflowY: "auto" }}>
        <label htmlFor="studio-project-name">
          اسم المشروع
        </label>

        <input
          id="studio-project-name"
          type="text"
          value={studioProjectName}
          onChange={(e) => setStudioProjectName(e.target.value)}
          placeholder="مثال: موقعي الشخصي"
          style={{
            display: "block",
            width: "100%",
            margin: "8px 0 16px",
            padding: "10px",
            boxSizing: "border-box",
          }}
        />

        <label htmlFor="studio-html">كود HTML</label>

        <textarea
          id="studio-html"
          value={studioHtml}
          onChange={(e) => setStudioHtml(e.target.value)}
          rows={8}
          spellCheck={false}
          style={{
            display: "block",
            width: "100%",
            margin: "8px 0 16px",
            padding: "10px",
            boxSizing: "border-box",
            direction: "ltr",
            textAlign: "left",
            fontFamily: "monospace",
          }}
        />

        <label htmlFor="studio-css">كود CSS</label>

        <textarea
          id="studio-css"
          value={studioCss}
          onChange={(e) => setStudioCss(e.target.value)}
          rows={6}
          spellCheck={false}
          style={{
            display: "block",
            width: "100%",
            margin: "8px 0 16px",
            padding: "10px",
            boxSizing: "border-box",
            direction: "ltr",
            textAlign: "left",
            fontFamily: "monospace",
          }}
        />


<div
  style={{
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "16px",
  }}
>
  <button
    type="button"
    onClick={saveStudioProject}
  >
    💾 حفظ المشروع
  </button>

{selectedProject && (
  <button
    type="button"
    onClick={() => {
      const studioCode = `
<style>
${studioCss}
</style>

${studioHtml}
`;

      reviewProject(studioCode);
    }}
    disabled={aiLoading}
  >
    {aiLoading
      ? "⏳ جاري المراجعة..."
      : "🤖 إرسال المشروع إلى المراجعة الذكية"}
  </button>
)}

  <button
    type="button"
    onClick={() => {
      setStudioActiveProjectId(null);
      setStudioProjectName("");
      setStudioHtml(
        '<h1>مشروع جديد</h1>\n<p>ابدأ بناء مشروعك هنا 🚀</p>'
      );
      setStudioCss(
        "body { font-family: Arial; padding: 20px; }\nh1 { color: #2563eb; }"
      );
      setStudioMessage("✨ بدأت مشروعًا جديدًا. مشروعك السابق ما زال محفوظًا.");
    }}
  >
    ➕ مشروع جديد
  </button>

<button
  type="button"
  onClick={exportStudioProject}
>
  📦 تصدير المشروع
</button>

<button
  type="button"
  onClick={exportStudioHtml}
>
  🌐 تحميل المشروع HTML
</button>

<button
  type="button"
  onClick={() => {
    document.getElementById("studio-zip-import").click();
  }}
>
  📥 استيراد مشروع ZIP
</button>

<input
  id="studio-zip-import"
  type="file"
  accept=".zip,application/zip"
  style={{ display: "none" }}
  onChange={async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const zip = await JSZip.loadAsync(file);
      const htmlFile = zip.file("index.html");
      const cssFile = zip.file("style.css");

      if (!htmlFile || !cssFile) {
        setStudioMessage(
          "❌ ملف ZIP لازم يحتوي على index.html وstyle.css في المجلد الرئيسي."
        );
        return;
      }

      let html = await htmlFile.async("string");
      const css = await cssFile.async("string");

      html = html.replace(
        /<link\b[^>]*href=["']style\.css["'][^>]*>/gi,
        ""
      );

      const bodyMatch = html.match(
        /<body\b[^>]*>([\s\S]*?)<\/body>/i
      );

      if (!bodyMatch) {
        setStudioMessage("❌ ملف index.html غير صالح.");
        return;
      }

      const titleMatch = html.match(
        /<title\b[^>]*>([\s\S]*?)<\/title>/i
      );

      const importedName = titleMatch
        ? titleMatch[1].trim()
        : file.name.replace(/\.zip$/i, "");

      setStudioActiveProjectId(null);
      setStudioProjectName(importedName);
      setStudioHtml(bodyMatch[1].trim());
      setStudioCss(css);
      setStudioMessage(
        "✅ تم استيراد المشروع! راجعه ثم اضغط حفظ المشروع."
      );
    } catch (error) {
      console.error("ZIP import error:", error);
      setStudioMessage("❌ تعذّر قراءة الملف. تأكد أنه ملف ZIP صالح.");
    } finally {
      event.target.value = "";
    }
  }}
/>

<button
  type="button"
  onClick={() => {
    document.getElementById("studio-html-import").click();
  }}
>
  🌐 استيراد مشروع HTML
</button>

<input
  id="studio-html-import"
  type="file"
  accept=".html,.htm,text/html"
  style={{ display: "none" }}
  onChange={async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const html = await file.text();

      const parser = new DOMParser();
      const doc = parser.parseFromString(
        html,
        "text/html"
      );

      if (!doc.body || !doc.body.innerHTML.trim()) {
        setStudioMessage("❌ ملف HTML غير صالح أو فارغ.");
        return;
      }

      const importedCss = Array.from(
        doc.querySelectorAll("style")
      )
        .map((style) => style.textContent)
        .join("\n");

      doc.querySelectorAll("style").forEach((style) => {
        style.remove();
      });

      const importedName =
        doc.querySelector("title")?.textContent?.trim() ||
        file.name.replace(/\.html?$/i, "");

      setStudioActiveProjectId(null);
      setStudioProjectName(importedName);
      setStudioHtml(doc.body.innerHTML.trim());
      setStudioCss(importedCss);

      setStudioMessage(
        "✅ تم استيراد مشروع HTML! راجعه ثم اضغط حفظ المشروع."
      );
    } catch (error) {
      console.error("HTML import error:", error);
      setStudioMessage("❌ تعذّر قراءة ملف HTML.");
    } finally {
      event.target.value = "";
    }
  }}
/>

<button
  type="button"
  onClick={() => {
    const previewWindow = window.open("", "_blank");

    if (!previewWindow) {
      setStudioMessage(
        "⚠️ المتصفح منع فتح المعاينة. اسمح بالنوافذ المنبثقة وجرب مرة أخرى."
      );
      return;
    }

    const escapedTitle = (studioProjectName || "معاينة المشروع")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    const previewDocument = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapedTitle}</title>
  <style>${studioCss}</style>
</head>
<body>
${studioHtml}
</body>
</html>`;

    previewWindow.document.open();
    previewWindow.document.write(previewDocument);
    previewWindow.document.close();
  }}
>
  👁️ معاينة مستقلة
</button>

</div>


<div style={{ marginBottom: "20px" }}>
  <h4>📂 مشروعاتي المحفوظة</h4>

  {studioProjects.length === 0 ? (
    <p>لسه مفيش مشروعات محفوظة.</p>
  ) : (
    studioProjects.map((project) => (
      <div
        key={project.id}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap",
          padding: "10px",
          marginBottom: "8px",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <span>{project.name}</span>


<div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
  <button
    type="button"
    onClick={() => {
setStudioActiveProjectId(project.id);
studioActiveProjectIdRef.current = project.id;
setStudioProjectName(project.name);
setStudioHtml(project.html);
setStudioCss(project.css);

try {
  const savedCart = JSON.parse(
    localStorage.getItem(`masarStudioCart_${project.id}`) || "[]"
  );

  setStudioCart(Array.isArray(savedCart) ? savedCart : []);
} catch {
  setStudioCart([]);
}

setStudioMessage(`📂 تم فتح مشروع: ${project.name}`);
    }}
  >
    📂 فتح المشروع
  </button>


  <button
    type="button"
    onClick={() => {
      const newName = window.prompt(
        "اكتب الاسم الجديد للمشروع:",
        project.name
      );

      if (newName === null) return;

      const trimmedName = newName.trim();

      if (!trimmedName) {
        window.alert("⚠️ اسم المشروع لا يمكن أن يكون فارغًا.");
        return;
      }

      const updatedProjects = studioProjects.map((item) =>
        item.id === project.id
          ? { ...item, name: trimmedName }
          : item
      );

      setStudioProjects(updatedProjects);

      localStorage.setItem(
        "masarStudioProjects",
        JSON.stringify(updatedProjects)
      );

      if (studioActiveProjectId === project.id) {
        setStudioProjectName(trimmedName);
      }

      setStudioMessage(`✏️ تم تغيير اسم المشروع إلى: ${trimmedName}`);
    }}
  >
    ✏️ إعادة تسمية
  </button>

  <button
    type="button"
    onClick={() => deleteStudioProject(project.id)}
    style={{ backgroundColor: "#dc2626", color: "#fff" }}
  >
    🗑️ حذف
  </button>
</div>
      </div>
    ))
  )}
</div>

        <h4>👀 معاينة المشروع</h4>

<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "12px",
    flexWrap: "wrap",
  }}
>
  <button
    type="button"
    onClick={() => setStudioPreviewMode("desktop")}
    aria-pressed={studioPreviewMode === "desktop"}
  >
    💻 معاينة الكمبيوتر
  </button>

  <button
    type="button"
    onClick={() => setStudioPreviewMode("mobile")}
    aria-pressed={studioPreviewMode === "mobile"}
  >
    📱 معاينة الموبايل
  </button>
</div>

        <iframe
          title="معاينة مشروع الاستوديو"
          ref={studioIframeRef}
sandbox="allow-scripts"
onLoad={() => {
  const projectId = studioActiveProjectIdRef.current;

  let savedCart = [];

  if (projectId !== null) {
    try {
      savedCart = JSON.parse(
        localStorage.getItem(`masarStudioCart_${projectId}`) || "[]"
      );
    } catch (error) {
      console.error("Studio cart load error:", error);
    }
  }

  studioIframeRef.current?.contentWindow?.postMessage(
    {
      type: "MASAR_CART_INIT",
      cart: Array.isArray(savedCart) ? savedCart : []
    },
    "*"
  );
}}
          srcDoc={`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>${studioCss}</style>
</head>
<body>${studioHtml}</body>
</html>`}
          style={{

width: studioPreviewMode === "mobile" ? "375px" : "100%",
maxWidth: "100%",
            minHeight: "260px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            background: "#fff",
          }}
        />

        {studioMessage && (
          <p role="status">{studioMessage}</p>
        )}
        {aiReply && selectedProject && (
  <div className="project-review-result">
    <h3>📋 تقرير مراجعة المشروع</h3>

    <div className="project-review-text">
      <ReactMarkdown>{aiReply}</ReactMarkdown>
    </div>
  </div>
)}
      </div>
    </div>
  </div>
)}

{completedSteps.length === selectedCareer.roadmap.length && (
  <div className="path-complete-card">
    <div className="path-complete-icon">
      🏆

    </div>
{/* ==========================================
    LEARNER PROFILE
========================================== */}

<div className="learner-profile-card">

  <div className="learner-profile-header">

    <div className="learner-avatar">
      👤
    </div>

    <div>
<h3>
  {user?.name || "أحمد حمدان"}
</h3>
      <p>
        متعلم في Masar AI 🚀
      </p>
    </div>

  </div>

<div className="learner-profile-info">

  <div>
    <span>✅ المراحل المكتملة</span>
    <strong>
      {completedSteps.length} / {selectedCareer.roadmap.length}
    </strong>
  </div>

  <div>
    <span>🏆 الإنجازات</span>
    <strong>
      {achievements.length}
    </strong>
  </div>

  <div>
    <span>✅ المهام المكتملة</span>
    <strong>
      {completedTasks} / {tasks.length}
    </strong>
  </div>

  <div>
    <span>💻 المسار</span>
    <strong>
      {selectedCareer.title}
    </strong>
  </div>

  <div>
    <span>📊 التقدم</span>
    <strong>
      {progressPercent}%
    </strong>
  </div>

  <div>
    <span>⭐ XP</span>
    <strong>
      {xp}
    </strong>
  </div>

  <div>
    <span>🏆 المستوى</span>
    <strong>
      {level}
    </strong>
  </div>

  <div>
    <span>📧 البريد الإلكتروني</span>
    <strong>
      {user?.email || "غير متوفر"}
    </strong>
  </div>

</div>

{achievements.length > 0 && (
  <div className="achievements-list">

    <h4>🏆 إنجازاتي</h4>

    <div className="achievements-grid">

      {achievements.map((achievementId) => {
        const achievement = achievementInfo[achievementId];

        if (!achievement) return null;

        return (
          <div
            className="achievement-card"
            key={achievementId}
          >
            <div className="achievement-icon">
              {achievement.icon}
            </div>

            <div className="achievement-info">
              <strong>{achievement.title}</strong>
              <p>{achievement.description}</p>
            </div>
          </div>
        );
      })}

    </div>

  </div>
)}
  {completedSteps.length === selectedCareer.roadmap.length && (

    <div className="learner-certificate-status">
      🎓 الشهادة جاهزة للتحميل
    </div>

  )}

</div>
<button
  type="button"
  className="certificate-btn"
  onClick={() => {
    setShowCertificate(true);
  }}
>
  🎓 عرض شهادة الإنجاز
</button>

<button
  type="button"
  className="certificate-btn"
  onClick={downloadCertificate}
>
  📥 تحميل الشهادة PDF
</button>
  </div>
)}
<button
  type="button"
  className="certificate-btn"
  onClick={() => setShowVerification(true)}
>
  تحقق من الشهادة
</button>

{showCertificate && (
  <div className="certificate-modal">
    <div className="certificate-card">

      <h2>🎓 شهادة إنجاز</h2>

      <p>يشهد Masar AI بأن المتعلم قد أكمل بنجاح</p>

      <h3>
        {user?.name || "أحمد حمدان"}
      </h3>

      <h3>{selectedCareer.title}</h3>

      <p>🏆 المسار مكتمل بنسبة 100%</p>

      <p>
        📅 تاريخ الإنجاز: {certificateDate}
      </p>

      <p>
        🆔 رقم الشهادة: {certificateId}
      </p>

      <button
        type="button"
        onClick={() => setShowCertificate(false)}
      >
        إغلاق الشهادة
      </button>

    </div>
  </div>
)}

{showVerification && (
  <div className="verification-modal">

    <div className="verification-card">

      <h2>🔎 التحقق من الشهادة</h2>

      <p>
        أدخل رقم الشهادة للتحقق من صحتها
      </p>

      <input
        type="text"
        placeholder="مثال: MASAR-2026-123456"
        value={verificationId}
        onChange={(e) => setVerificationId(e.target.value)}
      />

      <button
        type="button"
        className="certificate-btn"
        onClick={verifyCertificate}
      >
        تحقق من الشهادة
      </button>

      <button
        type="button"
className="certificate-btn verification-close-btn"
        onClick={() => setShowVerification(false)}
      >
        إغلاق
      </button>

    </div>

  </div>
)}
  </section>

)}


{/* ==========================================
    ROADMAP
========================================== */}


{selectedCareer?.roadmap && (
  <section className="roadmap-section">

    <h2 className="section-title">
      🗺️ خطة التعلم — {selectedCareer.title}
    </h2>

    <p className="roadmap-subtitle">
      {activeStep !== null
        ? `🚀 أنت تتعلم الآن: ${selectedCareer.roadmap[activeStep]}`
        : "اختر مرحلة من الخطة لبدء التعلم 🚀"}
    </p>

    <div className="roadmap-list">

      {(() => {
        const careerCompletedSteps =
          progressByCareer?.[selectedCareer.key] || [];

        return (
          <>
            <div className="roadmap-progress">
              <div className="roadmap-progress-info">
                <span>
                  {careerCompletedSteps.length} من{" "}
                  {selectedCareer.roadmap.length} مراحل مكتملة
                </span>

                <strong>
                  {Math.round(
                    (careerCompletedSteps.length /
                      selectedCareer.roadmap.length) * 100
                  )}%
                </strong>
              </div>

              <div className="roadmap-progress-bar">
                <div
                  className="roadmap-progress-fill"
                  style={{
                    width: `${
                      (careerCompletedSteps.length /
                        selectedCareer.roadmap.length) * 100
                    }%`
                  }}
                ></div>
              </div>
            </div>

            {selectedCareer.roadmap.map((step, index) => {

              const isCompleted =
                careerCompletedSteps.includes(index);

              const isUnlocked =
                index === 0 ||
                careerCompletedSteps.includes(index - 1);

              const statusClass = isCompleted
                ? "completed"
                : isUnlocked
                ? "unlocked"
                : "locked";

              const statusIcon = isCompleted
                ? "✅"
                : isUnlocked
                ? "🟢"
                : "🔒";

              console.log("🗺️ Roadmap:", JSON.stringify({
                careerKey: selectedCareer?.key,
                step,
                index,
                careerCompletedSteps,
                isCompleted,
                isUnlocked
              }));

              return (
                <div
                  className={`roadmap-step ${statusClass} ${
                    activeStep === index ? "active" : ""
                  }`}
                  key={step}
                  onClick={() => {
                    if (isUnlocked) {
                      setActiveStep(index);

                      setMessage(
                        isCompleted
                          ? `📚 مرحلة ${step} مكتملة بالفعل`
                          : `🚀 بدأت مرحلة ${step}`
                      );
                    }
                  }}
                >

                  <div className="roadmap-number">
                    {index + 1}
                  </div>

                  <div className="roadmap-content">
                    <span>
                      المرحلة {index + 1}
                    </span>

                    <h3>
                      {step}
                    </h3>
                  </div>

                  <div className="roadmap-status">
                    {statusIcon}
                  </div>

                </div>
              );

            })}
          </>
        );
      })()}

    </div>
  </section>
)}
{selectedCareer?.key === "web" && activeStep === 0 && (
  <section className="lesson-section">

<h2 className="section-title">
  {selectedCareer.lessons[selectedCareer.roadmap[0]].icon}{" "}
  {selectedCareer.lessons[selectedCareer.roadmap[0]].title}
</h2>
    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
{selectedCareer.lessons.HTML.goal}
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

<ul>
  {selectedCareer.lessons.HTML.topics.map((topic) => (
    <li key={topic}>
      {topic}
    </li>
  ))}

</ul>
<div className="lesson-explanation">

  <h3>📖 شرح: هيكل صفحة HTML</h3>

  <p>
    كل صفحة HTML لها هيكل أساسي يساعد المتصفح على فهم محتوى الصفحة
    وترتيبه بشكل صحيح.
  </p>

  <pre>
{`<!DOCTYPE html>
<html lang="ar" dir="rtl">

<head>
  <meta charset="UTF-8" />
  <title>صفحتي الأولى</title>
</head>

<body>

  <h1>مرحبًا بك في صفحتي</h1>

  <p>هذه أول صفحة HTML لي.</p>

</body>

</html>`}
  </pre>

  <p>
    🔹 <strong>DOCTYPE</strong> يخبر المتصفح أننا نستخدم HTML5.
  </p>

  <p>
    🔹 <strong>html</strong> هو العنصر الرئيسي الذي يحتوي على الصفحة بالكامل.
  </p>

  <p>
    🔹 <strong>head</strong> يحتوي على معلومات الصفحة التي لا تظهر مباشرةً للمستخدم.
  </p>

  <p>
    🔹 <strong>body</strong> يحتوي على المحتوى الذي يظهر للمستخدم داخل الصفحة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: العناوين والفقرات</h3>

  <p>
    العناوين والفقرات من أهم العناصر في HTML، لأنها تساعدنا على
    تنظيم محتوى الصفحة وجعله سهل القراءة.
  </p>

  <h4>🔹 العناوين Headings</h4>

  <p>
    HTML توفر لنا عناوين من <strong>h1</strong> إلى <strong>h6</strong>.
    ويُستخدم h1 عادةً للعنوان الرئيسي للصفحة، بينما تستخدم العناوين
    الأخرى لتنظيم الأقسام والمحتوى.
  </p>

  <pre>
{`<h1>عنوان الصفحة</h1>
<h2>عنوان القسم</h2>
<h3>عنوان فرعي</h3>`}
  </pre>

  <h4>🔹 الفقرات Paragraphs</h4>

  <p>
    نستخدم العنصر <strong>p</strong> لكتابة الفقرات والنصوص داخل الصفحة.
  </p>

  <pre>
{`<p>
  أنا أتعلم تطوير الويب مع Masar AI 🚀
</p>`}
  </pre>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: الروابط والصور</h3>

  <p>
    الروابط تساعد المستخدم على الانتقال بين الصفحات أو فتح مواقع أخرى،
    بينما الصور تجعل الصفحة أكثر تفاعلاً وجمالًا.
  </p>

  <h4>🔗 الروابط Links</h4>

  <p>
    نستخدم العنصر <strong>a</strong> لإنشاء رابط.
  </p>

  <pre>
{`<a href="https://example.com">
  زيارة الموقع
</a>`}
  </pre>

  <h4>🖼️ الصور Images</h4>

  <p>
    نستخدم العنصر <strong>img</strong> لإضافة صورة داخل الصفحة.
  </p>

  <pre>
{`<img
  src="image.jpg"
  alt="وصف الصورة"
/>`}
  </pre>

  <p>
    🔹 الخاصية <strong>src</strong> تحدد مكان الصورة.
  </p>

  <p>
    🔹 الخاصية <strong>alt</strong> تصف الصورة لتحسين الوصول ومحركات البحث.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: القوائم والجداول</h3>

  <p>
    القوائم والجداول تساعدنا على تنظيم المعلومات وعرضها بطريقة واضحة
    وسهلة القراءة داخل صفحة الويب.
  </p>

  <h4>📋 القوائم Lists</h4>

  <p>
    نستخدم <strong>ul</strong> لإنشاء قائمة غير مرتبة، و
    <strong>ol</strong> لإنشاء قائمة مرتبة.
  </p>

  <pre>
{`<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>`}
  </pre>

  <p>
    🔹 العنصر <strong>li</strong> يمثل عنصرًا داخل القائمة.
  </p>

  <h4>📊 الجداول Tables</h4>

  <p>
    نستخدم الجداول لعرض البيانات في صفوف وأعمدة منظمة.
  </p>

  <pre>
{`<table>
  <tr>
    <th>الاسم</th>
    <th>اللغة</th>
  </tr>

  <tr>
    <td>أحمد</td>
    <td>HTML</td>
  </tr>
</table>`}
  </pre>

  <p>
    🔹 <strong>tr</strong> يمثل صفًا في الجدول.
  </p>

  <p>
    🔹 <strong>th</strong> يمثل عنوان العمود.
  </p>

  <p>
    🔹 <strong>td</strong> يمثل خلية تحتوي على البيانات.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: النماذج Forms</h3>

  <p>
    النماذج من أهم أجزاء صفحات الويب، لأنها تسمح للمستخدم بإدخال
    البيانات وإرسالها، مثل تسجيل الدخول وإنشاء الحسابات والتواصل معنا.
  </p>

  <h4>📝 إنشاء نموذج</h4>

  <p>
    نستخدم العنصر <strong>form</strong> لإنشاء نموذج يحتوي على
    حقول إدخال مختلفة.
  </p>

  <pre>
{`<form>

  <label>الاسم:</label>

  <input
    type="text"
    placeholder="اكتب اسمك"
  />

  <button type="submit">
    إرسال
  </button>

</form>`}
  </pre>

  <h4>🔹 أهم عناصر النموذج</h4>

  <p>
    🔹 <strong>form</strong> يحتوي على عناصر النموذج.
  </p>

  <p>
    🔹 <strong>label</strong> يوضح للمستخدم وظيفة حقل الإدخال.
  </p>

  <p>
    🔹 <strong>input</strong> يستخدم لإدخال البيانات.
  </p>

  <p>
    🔹 <strong>button</strong> يستخدم لتنفيذ إجراء مثل إرسال النموذج.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: عناصر HTML الدلالية</h3>

  <p>
    العناصر الدلالية تساعدنا على تنظيم صفحة HTML بطريقة واضحة،
    وتجعل هيكل الصفحة مفهومًا للمطور ومحركات البحث.
  </p>

  <h4>🏗️ أهم العناصر الدلالية</h4>

  <pre>
{`<header>
  رأس الصفحة
</header>

<nav>
  روابط التنقل
</nav>

<section>
  قسم من الصفحة
</section>

<footer>
  تذييل الصفحة
</footer>`}
  </pre>

  <p>
    🔹 <strong>header</strong> يمثل الجزء العلوي من الصفحة أو القسم.
  </p>

  <p>
    🔹 <strong>nav</strong> يحتوي على روابط التنقل.
  </p>

  <p>
    🔹 <strong>main</strong> يحتوي على المحتوى الرئيسي للصفحة.
  </p>

  <p>
    🔹 <strong>section</strong> يستخدم لتقسيم المحتوى إلى أقسام.
  </p>

  <p>
    🔹 <strong>footer</strong> يمثل الجزء السفلي من الصفحة.
  </p>

  <p>
    💡 استخدام العناصر الدلالية يجعل الكود أكثر تنظيمًا وأسهل في الفهم
    ويساعد محركات البحث وتقنيات الوصول على فهم محتوى الصفحة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: التعليقات والكيانات في HTML</h3>

  <p>
    HTML توفر لنا طرقًا لكتابة ملاحظات داخل الكود وإظهار بعض
    الرموز الخاصة بطريقة صحيحة داخل الصفحة.
  </p>

  <h4>💬 التعليقات Comments</h4>

  <p>
    التعليقات تساعد المطور على كتابة ملاحظات داخل الكود، ولا تظهر
    للمستخدم داخل الصفحة.
  </p>

  <pre>
{`<!-- هذا تعليق داخل كود HTML -->

<h1>مرحبًا بك في Masar AI</h1>`}
  </pre>

  <h4>🔣 الكيانات HTML Entities</h4>

  <p>
    بعض الرموز لها معنى خاص في HTML، لذلك نستخدم الكيانات لعرضها
    بشكل صحيح داخل الصفحة.
  </p>

  <pre>
{`&lt;  ← علامة أصغر من <
&gt;  ← علامة أكبر من >
&amp; ← علامة &
&nbsp; ← مسافة إضافية`}
  </pre>

  <p>
    💡 معرفة الكيانات مهمة عندما نحتاج إلى عرض رموز HTML نفسها
    كنص داخل الصفحة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: الصوت والفيديو في HTML</h3>

  <p>
    HTML تسمح لنا بإضافة محتوى صوتي ومرئي مباشرة داخل صفحات الويب،
    بدون الحاجة إلى إنشاء مشغل خاص من الصفر.
  </p>

  <h4>🎵 إضافة ملف صوتي</h4>

  <p>
    نستخدم العنصر <strong>audio</strong> لإضافة وتشغيل الملفات الصوتية.
  </p>

  <pre>
{`<audio controls>
  <source
    src="music.mp3"
    type="audio/mpeg"
  />
  المتصفح لا يدعم تشغيل الصوت.
</audio>`}
  </pre>

  <h4>🎬 إضافة فيديو</h4>

  <p>
    نستخدم العنصر <strong>video</strong> لإضافة وتشغيل ملفات الفيديو.
  </p>

  <pre>
{`<video controls width="500">
  <source
    src="video.mp4"
    type="video/mp4"
  />
  المتصفح لا يدعم تشغيل الفيديو.
</video>`}
  </pre>

  <p>
    🔹 الخاصية <strong>controls</strong> تظهر أزرار التحكم في التشغيل.
  </p>

  <p>
    🔹 العنصر <strong>source</strong> يحدد مكان ونوع ملف الصوت أو الفيديو.
  </p>

  <p>
    💡 يمكن استخدام الصوت والفيديو لإثراء المحتوى وجعل صفحات الويب
    أكثر تفاعلاً.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: div و span في HTML</h3>

  <p>
    العنصران <strong>div</strong> و<strong>span</strong> من أكثر العناصر
    استخدامًا في HTML لتنظيم وتجميع المحتوى.
  </p>

  <h4>📦 العنصر div</h4>

  <p>
    نستخدم <strong>div</strong> لتجميع مجموعة من العناصر داخل قسم واحد،
    وغالبًا نستخدمه مع CSS لتنسيق وتصميم الصفحة.
  </p>

  <pre>
{`<div>
  <h2>معلومات الطالب</h2>
  <p>أحمد يتعلم تطوير الويب 🚀</p>
</div>`}
  </pre>

  <h4>📝 العنصر span</h4>

  <p>
    نستخدم <strong>span</strong> لتحديد جزء صغير من النص داخل نفس السطر،
    ويمكن استخدامه لتطبيق تنسيق معين على هذا الجزء.
  </p>

  <pre>
{`<p>
  أنا أتعلم
  <span>HTML</span>
  مع Masar AI.
</p>`}
  </pre>

  <p>
    🔹 <strong>div</strong> يستخدم عادةً لتجميع وتنظيم أجزاء أكبر من الصفحة.
  </p>

  <p>
    🔹 <strong>span</strong> يستخدم عادةً لتحديد جزء صغير من النص أو المحتوى.
  </p>

  <p>
    💡 ستستخدم هذين العنصرين كثيرًا أثناء تعلم CSS وReact.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: id و class في HTML</h3>

  <p>
    نستخدم <strong>id</strong> و<strong>class</strong> لإعطاء العناصر
    أسماء تساعدنا على تحديدها وتنظيمها، خصوصًا عند استخدام CSS وJavaScript.
  </p>

  <h4>🎯 الخاصية id</h4>

  <p>
    نستخدم <strong>id</strong> لإعطاء عنصر معيّن معرفًا خاصًا به،
    ويفضل أن يكون هذا المعرف فريدًا داخل الصفحة.
  </p>

  <pre>
{`<h1 id="main-title">
  مرحبًا بك في Masar AI
</h1>`}
  </pre>

  <h4>🏷️ الخاصية class</h4>

  <p>
    نستخدم <strong>class</strong> لتجميع العناصر التي تشترك في نفس
    التنسيق أو السلوك.
  </p>

  <pre>
{`<p class="lesson-text">
  تعلم HTML خطوة بخطوة 🚀
</p>

<p class="lesson-text">
  استمر في التعلم مع Masar AI 💙
</p>`}
  </pre>

  <p>
    🔹 <strong>id</strong> يستخدم عادةً لتحديد عنصر محدد.
  </p>

  <p>
    🔹 <strong>class</strong> يمكن استخدامه مع أكثر من عنصر.
  </p>

  <p>
    💡 ستصبح <strong>id</strong> و<strong>class</strong> مهمتين جدًا
    عندما نبدأ في تنسيق صفحاتنا باستخدام CSS.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: المسارات والملفات في HTML</h3>

  <p>
    عند إنشاء موقع ويب، غالبًا نحتاج إلى التعامل مع ملفات مختلفة
    مثل الصور وملفات CSS وJavaScript. لذلك من المهم فهم كيفية كتابة
    مسارات هذه الملفات بشكل صحيح.
  </p>

  <h4>📁 المسار النسبي Relative Path</h4>

  <p>
    المسار النسبي يحدد مكان الملف بالنسبة إلى الملف الحالي.
  </p>

  <pre>
{`<img src="images/logo.png" alt="شعار الموقع">`}
  </pre>

  <p>
    في المثال السابق، يبحث المتصفح عن الصورة داخل مجلد
    <strong>images</strong>.
  </p>

  <h4>📂 الرجوع إلى مجلد أعلى</h4>

  <p>
    نستخدم <strong>..</strong> للرجوع إلى المجلد الأب.
  </p>

  <pre>
{`<img src="../images/logo.png" alt="شعار الموقع">`}
  </pre>

  <h4>🌐 المسار الكامل</h4>

  <p>
    يمكن أيضًا استخدام عنوان كامل لملف موجود على الإنترنت.
  </p>

  <pre>
{`<img
  src="https://example.com/images/logo.png"
  alt="شعار الموقع"
/>`}
  </pre>

  <p>
    💡 فهم المسارات مهم جدًا لأننا سنتعامل معها باستمرار أثناء
    بناء المشاريع باستخدام HTML وCSS وJavaScript وReact.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: الروابط الداخلية والتنقل داخل الصفحة</h3>

  <p>
    يمكن استخدام الروابط في HTML ليس فقط للانتقال إلى مواقع أخرى،
    ولكن أيضًا للانتقال إلى جزء محدد داخل نفس الصفحة.
  </p>

  <h4>🔗 إنشاء رابط داخلي</h4>

  <p>
    نستخدم علامة <strong>#</strong> مع قيمة <strong>id</strong>
    للانتقال إلى عنصر محدد داخل الصفحة.
  </p>

  <pre>
{`<a href="#about">
  من نحن
</a>

<section id="about">
  <h2>من نحن</h2>
  <p>
    نحن نتعلم تطوير الويب مع Masar AI 🚀
  </p>
</section>`}
  </pre>

  <p>
    عند الضغط على الرابط، سينتقل المتصفح مباشرةً إلى العنصر الذي
    يحمل نفس قيمة <strong>id</strong>.
  </p>

  <h4>⬆️ العودة إلى أعلى الصفحة</h4>

  <p>
    يمكن أيضًا إنشاء رابط للعودة إلى أعلى الصفحة باستخدام معرف
    مثل <strong>top</strong>.
  </p>

  <pre>
{`<body id="top">

  <!-- محتوى الصفحة -->

  <a href="#top">
    العودة إلى الأعلى ⬆️
  </a>

</body>`}
  </pre>

  <p>
    💡 هذه الطريقة مفيدة جدًا في الصفحات الطويلة التي تحتوي على
    أقسام ومحتوى كثير.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: meta وخصائص الصفحة</h3>

  <p>
    عناصر <strong>meta</strong> توفر معلومات مهمة عن صفحة HTML،
    مثل ترميز النصوص ووصف الصفحة وإعدادات العرض على الأجهزة المختلفة.
  </p>

  <h4>🔤 ترميز الصفحة</h4>

  <p>
    نستخدم <strong>charset</strong> لتحديد ترميز الأحرف المستخدم في الصفحة.
    والترميز UTF-8 يدعم اللغة العربية والعديد من اللغات والرموز.
  </p>

  <pre>
{`<meta charset="UTF-8">`}
  </pre>

  <h4>📱 إعدادات الأجهزة</h4>

  <p>
    نستخدم <strong>viewport</strong> لجعل الصفحة تتعامل بشكل مناسب
    مع أحجام الشاشات المختلفة مثل الهاتف والتابلت والكمبيوتر.
  </p>

  <pre>
{`<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0"
/>`}
  </pre>

  <h4>🔎 وصف الصفحة</h4>

  <p>
    يمكن استخدام <strong>description</strong> لإضافة وصف مختصر
    لمحتوى الصفحة.
  </p>

  <pre>
{`<meta
  name="description"
  content="تعلم تطوير الويب مع Masar AI"
/>`}
  </pre>

  <p>
    💡 عناصر meta لا تظهر عادةً داخل محتوى الصفحة، لكنها تساعد
    المتصفح ومحركات البحث والأجهزة على فهم معلومات مهمة عن الموقع.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: إمكانية الوصول Accessibility</h3>

  <p>
    إمكانية الوصول تعني تصميم صفحات الويب بطريقة تسمح لأكبر عدد ممكن
    من المستخدمين باستخدامها، بما في ذلك الأشخاص الذين يعتمدون على
    تقنيات مساعدة مثل قارئات الشاشة.
  </p>

  <h4>🖼️ وصف الصور باستخدام alt</h4>

  <p>
    من المهم إضافة الخاصية <strong>alt</strong> للصور حتى يكون هناك
    وصف نصي لمحتوى الصورة.
  </p>

  <pre>
{`<img
  src="student.jpg"
  alt="طالب يتعلم تطوير الويب"
/>`}
  </pre>

  <h4>🏷️ استخدام label مع input</h4>

  <p>
    عند إنشاء نماذج، يساعد استخدام <strong>label</strong> على توضيح
    وظيفة كل حقل إدخال للمستخدم.
  </p>

  <pre>
{`<label for="email">
  البريد الإلكتروني
</label>

<input
  id="email"
  type="email"
/>`}
  </pre>

  <h4>⌨️ التنقل باستخدام لوحة المفاتيح</h4>

  <p>
    يجب أن تكون عناصر الصفحة التفاعلية مثل الروابط والأزرار قابلة
    للاستخدام بسهولة بواسطة لوحة المفاتيح.
  </p>

  <p>
    💡 الاهتمام بإمكانية الوصول يجعل المواقع أكثر سهولة ووضوحًا
    لمختلف المستخدمين.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: button و input في HTML</h3>

  <p>
    عناصر الإدخال والأزرار من العناصر الأساسية في صفحات الويب
    التفاعلية، ونستخدمها لاستقبال البيانات وتنفيذ الإجراءات.
  </p>

  <h4>⌨️ عنصر input</h4>

  <p>
    يستخدم <strong>input</strong> لإنشاء حقول مختلفة لإدخال البيانات،
    ويمكن تغيير نوع الحقل باستخدام الخاصية <strong>type</strong>.
  </p>

  <pre>
{`<input
  type="text"
  placeholder="اكتب اسمك"
/>

<input
  type="email"
  placeholder="اكتب بريدك الإلكتروني"
/>

<input
  type="password"
  placeholder="اكتب كلمة المرور"
/>`}
  </pre>

  <h4>🔘 عنصر button</h4>

  <p>
    نستخدم <strong>button</strong> لإنشاء زر يمكن للمستخدم الضغط عليه
    لتنفيذ إجراء معين.
  </p>

  <pre>
{`<button type="button">
  اضغط هنا
</button>

<button type="submit">
  إرسال النموذج
</button>`}
  </pre>

  <p>
    🔹 <strong>text</strong> لإدخال النصوص.
  </p>

  <p>
    🔹 <strong>email</strong> لإدخال البريد الإلكتروني.
  </p>

  <p>
    🔹 <strong>password</strong> لإدخال كلمات المرور.
  </p>

  <p>
    🔹 <strong>button</strong> لإنشاء زر لتنفيذ إجراء.
  </p>

  <p>
    💡 ستستخدم عناصر <strong>input</strong> و<strong>button</strong>
    كثيرًا عند بناء صفحات تسجيل الدخول والتسجيل والنماذج التفاعلية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: أنواع input المختلفة</h3>

  <p>
    عنصر <strong>input</strong> يمكن استخدامه بأشكال متعددة حسب نوع
    البيانات التي نريد من المستخدم إدخالها.
  </p>

  <h4>📝 النصوص</h4>

  <pre>
{`<input type="text" placeholder="الاسم">`}
  </pre>

  <h4>📧 البريد الإلكتروني</h4>

  <pre>
{`<input type="email" placeholder="البريد الإلكتروني">`}
  </pre>

  <h4>🔒 كلمة المرور</h4>

  <pre>
{`<input type="password" placeholder="كلمة المرور">`}
  </pre>

  <h4>🔢 الأرقام</h4>

  <pre>
{`<input type="number" min="1" max="100">`}
  </pre>

  <h4>☑️ مربعات الاختيار</h4>

  <pre>
{`<input type="checkbox">
<label>أوافق على الشروط</label>`}
  </pre>

  <h4>🔘 أزرار الاختيار</h4>

  <pre>
{`<input type="radio" name="level" value="beginner">
<label>مبتدئ</label>

<input type="radio" name="level" value="advanced">
<label>متقدم</label>`}
  </pre>

  <p>
    💡 اختيار نوع <strong>input</strong> المناسب يساعد المتصفح على
    التعامل مع البيانات بطريقة أفضل ويجعل النموذج أسهل للمستخدم.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: select و textarea في HTML</h3>

  <p>
    بالإضافة إلى input، توفر HTML عناصر أخرى تساعدنا على إنشاء
    نماذج أكثر تنوعًا، مثل القوائم المنسدلة ومربعات النصوص الكبيرة.
  </p>

  <h4>📋 العنصر select</h4>

  <p>
    نستخدم <strong>select</strong> لإنشاء قائمة منسدلة يستطيع المستخدم
    اختيار قيمة واحدة منها.
  </p>

  <pre>
{`<label for="career">
  اختر المسار:
</label>

<select id="career">

  <option value="web">
    Full Stack Web Developer
  </option>

  <option value="ai">
    AI & Machine Learning
  </option>

  <option value="design">
    UI/UX Designer
  </option>

</select>`}
  </pre>

  <h4>📝 العنصر textarea</h4>

  <p>
    نستخدم <strong>textarea</strong> لإدخال نصوص طويلة مثل الرسائل
    والتعليقات والملاحظات.
  </p>

  <pre>
{`<label for="message">
  رسالتك:
</label>

<textarea
  id="message"
  rows="5"
  placeholder="اكتب رسالتك هنا..."
></textarea>`}
  </pre>

  <p>
    🔹 <strong>select</strong> مناسب عندما نريد من المستخدم اختيار
    قيمة من مجموعة خيارات.
  </p>

  <p>
    🔹 <strong>option</strong> يمثل اختيارًا داخل القائمة.
  </p>

  <p>
    🔹 <strong>textarea</strong> مناسب للنصوص الطويلة.
  </p>

  <p>
    💡 هذه العناصر ستفيدك كثيرًا عند بناء صفحات التسجيل والتواصل
    وإضافة البيانات داخل Masar AI.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: form وإرسال البيانات</h3>

  <p>
    عنصر <strong>form</strong> يجمع بيانات المستخدم، ويمكن إعداده
    لإرسال هذه البيانات إلى خادم لمعالجتها.
  </p>

  <h4>📤 إرسال البيانات</h4>

  <p>
    نستخدم الخاصية <strong>action</strong> لتحديد المكان الذي سيتم
    إرسال البيانات إليه، بينما تحدد <strong>method</strong> طريقة الإرسال.
  </p>

  <pre>
{`<form
  action="/submit"
  method="post"
>

  <label for="name">
    الاسم:
  </label>

  <input
    id="name"
    name="name"
    type="text"
  />

  <button type="submit">
    إرسال
  </button>

</form>`}
  </pre>

  <h4>🔄 أشهر طرق الإرسال</h4>

  <p>
    🔹 <strong>GET</strong> تستخدم عادةً لطلب أو قراءة البيانات،
    وقد تظهر البيانات في عنوان الصفحة.
  </p>

  <p>
    🔹 <strong>POST</strong> تستخدم عادةً لإرسال البيانات إلى الخادم.
  </p>

  <h4>🏷️ الخاصية name</h4>

  <p>
    الخاصية <strong>name</strong> مهمة لأنها تحدد اسم البيانات التي
    سيتم إرسالها مع النموذج.
  </p>

  <pre>
{`<input
  type="email"
  name="email"
  placeholder="البريد الإلكتروني"
/>`}
  </pre>

  <p>
    💡 فهم طريقة إرسال النماذج سيكون مهمًا جدًا عندما نبدأ في ربط
    الواجهة الأمامية بالـ Backend وواجهات API.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: iframe وتضمين المحتوى</h3>

  <p>
    عنصر <strong>iframe</strong> يسمح لنا بتضمين محتوى من صفحة أو
    خدمة أخرى داخل صفحة الويب، مثل الخرائط أو بعض أنواع المحتوى الخارجي.
  </p>

  <h4>🌐 إنشاء iframe</h4>

  <p>
    نستخدم الخاصية <strong>src</strong> لتحديد الصفحة أو المصدر
    الذي نريد عرضه داخل الإطار.
  </p>

  <pre>
{`<iframe
  src="https://example.com"
  width="600"
  height="400"
  title="محتوى خارجي"
></iframe>`}
  </pre>

  <h4>📏 التحكم في الحجم</h4>

  <p>
    يمكن استخدام <strong>width</strong> و<strong>height</strong>
    لتحديد أبعاد الإطار.
  </p>

  <p>
    🔹 <strong>src</strong> يحدد مصدر المحتوى.
  </p>

  <p>
    🔹 <strong>width</strong> يحدد العرض.
  </p>

  <p>
    🔹 <strong>height</strong> يحدد الارتفاع.
  </p>

  <p>
    🔹 <strong>title</strong> يصف محتوى الإطار ويساعد في إمكانية الوصول.
  </p>

  <p>
    💡 يمكن استخدام iframe في حالات متعددة، لكن يجب الانتباه إلى
    سياسات الأمان والسماح بالتضمين الخاصة بالمواقع الخارجية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: head و body في HTML</h3>

  <p>
    كل صفحة HTML تحتوي على أجزاء أساسية تساعد المتصفح على فهم
    الصفحة وتنظيم محتواها، ومن أهمها <strong>head</strong> و<strong>body</strong>.
  </p>

  <h4>🧠 العنصر head</h4>

  <p>
    يحتوي <strong>head</strong> على معلومات وإعدادات الصفحة التي
    يحتاجها المتصفح، ولا تظهر عادةً مباشرةً داخل محتوى الصفحة.
  </p>

  <pre>
{`<head>

  <meta charset="UTF-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <title>Masar AI</title>

</head>`}
  </pre>

  <h4>🖥️ العنصر body</h4>

  <p>
    يحتوي <strong>body</strong> على كل المحتوى الذي يظهر للمستخدم
    داخل الصفحة، مثل العناوين والفقرات والصور والأزرار.
  </p>

  <pre>
{`<body>

  <h1>مرحبًا بك في Masar AI 🚀</h1>

  <p>
    ابدأ رحلة تعلم تطوير الويب.
  </p>

  <button>
    ابدأ الآن
  </button>

</body>`}
  </pre>

  <p>
    🔹 <strong>head</strong> يهتم بمعلومات وإعدادات الصفحة.
  </p>

  <p>
    🔹 <strong>body</strong> يحتوي على المحتوى الظاهر للمستخدم.
  </p>

  <p>
    💡 فهم الفرق بين <strong>head</strong> و<strong>body</strong>
    من أساسيات بناء أي صفحة HTML.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: title و link و script</h3>

  <p>
    هناك عناصر مهمة نضعها داخل <strong>head</strong> لربط الصفحة
    بالملفات الخارجية أو تحديد معلومات أساسية عنها.
  </p>

  <h4>🏷️ العنصر title</h4>

  <p>
    نستخدم <strong>title</strong> لتحديد عنوان الصفحة الذي يظهر
    في تبويب المتصفح.
  </p>

  <pre>
{`<title>
  Masar AI - تعلم تطوير الويب
</title>`}
  </pre>

  <h4>🎨 العنصر link</h4>

  <p>
    نستخدم <strong>link</strong> لربط صفحة HTML بملفات خارجية،
    مثل ملفات CSS.
  </p>

  <pre>
{`<link
  rel="stylesheet"
  href="style.css"
/>`}
  </pre>

  <h4>⚙️ العنصر script</h4>

  <p>
    نستخدم <strong>script</strong> لإضافة أو ربط كود JavaScript
    بالصفحة.
  </p>

  <pre>
{`<script src="app.js"></script>`}
  </pre>

  <p>
    🔹 <strong>title</strong> يحدد اسم الصفحة في المتصفح.
  </p>

  <p>
    🔹 <strong>link</strong> يستخدم لربط الملفات الخارجية مثل CSS.
  </p>

  <p>
    🔹 <strong>script</strong> يستخدم لإضافة JavaScript إلى الصفحة.
  </p>

  <p>
    💡 هذه العناصر مهمة جدًا لأنها تمثل نقطة الربط بين HTML
    وCSS وJavaScript.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: article و aside في HTML</h3>

  <p>
    عناصر HTML الدلالية تساعدنا على تحديد وظيفة كل جزء من محتوى
    الصفحة، ومن بينها <strong>article</strong> و<strong>aside</strong>.
  </p>

  <h4>📰 العنصر article</h4>

  <p>
    نستخدم <strong>article</strong> للمحتوى المستقل الذي يمكن أن
    يكون له معنى خاص به، مثل مقال أو خبر أو منشور.
  </p>

  <pre>
{`<article>

  <h2>تعلم HTML مع Masar AI</h2>

  <p>
    HTML هي الخطوة الأولى في رحلة تطوير الويب.
  </p>

</article>`}
  </pre>

  <h4>📌 العنصر aside</h4>

  <p>
    نستخدم <strong>aside</strong> للمحتوى الجانبي المرتبط بالمحتوى
    الرئيسي، مثل الملاحظات أو الروابط الإضافية.
  </p>

  <pre>
{`<aside>

  <h3>💡 نصيحة</h3>

  <p>
    تدرب على كتابة HTML بنفسك بشكل مستمر.
  </p>

</aside>`}
  </pre>

  <p>
    🔹 <strong>article</strong> مناسب للمحتوى المستقل مثل المقالات والمنشورات.
  </p>

  <p>
    🔹 <strong>aside</strong> مناسب للمحتوى الجانبي المرتبط بالمحتوى الرئيسي.
  </p>

  <p>
    💡 استخدام العناصر الدلالية يجعل هيكل الصفحة أكثر وضوحًا
    ويساعد المتصفح وتقنيات الوصول على فهم المحتوى.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: figure و figcaption في HTML</h3>

  <p>
    يمكن استخدام عناصر <strong>figure</strong> و<strong>figcaption</strong>
    لعرض محتوى بصري مثل الصور مع إضافة وصف أو عنوان واضح له.
  </p>

  <h4>🖼️ العنصر figure</h4>

  <p>
    نستخدم <strong>figure</strong> لتجميع المحتوى المرئي مع الوصف
    المرتبط به في عنصر واحد.
  </p>

  <pre>
{`<figure>

  <img
    src="html-course.jpg"
    alt="تعلم HTML"
  />

  <figcaption>
    بداية رحلة تعلم HTML مع Masar AI 🚀
  </figcaption>

</figure>`}
  </pre>

  <h4>📝 العنصر figcaption</h4>

  <p>
    نستخدم <strong>figcaption</strong> لإضافة وصف أو عنوان للمحتوى
    الموجود داخل <strong>figure</strong>.
  </p>

  <p>
    🔹 <strong>figure</strong> يجمع الصورة أو المحتوى المرتبط بها.
  </p>

  <p>
    🔹 <strong>figcaption</strong> يضيف وصفًا أو عنوانًا للمحتوى.
  </p>

  <p>
    💡 هذه العناصر مفيدة عندما تريد تقديم صورة أو رسم أو مخطط
    مع وصف واضح يشرح محتواه.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: details و summary في HTML</h3>

  <p>
    توفر HTML عناصر تفاعلية بسيطة تسمح للمستخدم بإظهار وإخفاء
    معلومات إضافية بدون الحاجة إلى JavaScript.
  </p>

  <h4>📂 العنصر details</h4>

  <p>
    نستخدم <strong>details</strong> لإنشاء جزء يمكن للمستخدم
    فتحه وإغلاقه لعرض معلومات إضافية.
  </p>

  <h4>🔽 العنصر summary</h4>

  <p>
    نستخدم <strong>summary</strong> لكتابة العنوان الذي يضغط عليه
    المستخدم لفتح أو إغلاق المحتوى.
  </p>

  <pre>
{`<details>

  <summary>
    ما هي HTML؟
  </summary>

  <p>
    HTML هي لغة تستخدم لبناء هيكل صفحات الويب.
  </p>

</details>`}
  </pre>

  <p>
    🔹 <strong>details</strong> يحتوي على المحتوى القابل للفتح والإغلاق.
  </p>

  <p>
    🔹 <strong>summary</strong> يمثل العنوان الذي يضغط عليه المستخدم.
  </p>

  <p>
    💡 هذه العناصر مفيدة جدًا في الأسئلة الشائعة FAQ وعرض المعلومات
    الإضافية بطريقة بسيطة وتفاعلية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: data-* والبيانات المخصصة في HTML</h3>

  <p>
    HTML تسمح لنا بإضافة بيانات مخصصة إلى العناصر باستخدام
    الخصائص التي تبدأ بـ <strong>data-</strong>.
  </p>

  <h4>🏷️ إنشاء بيانات مخصصة</h4>

  <p>
    يمكننا إضافة معلومات إضافية إلى أي عنصر باستخدام
    <strong>data-</strong> ثم اسم البيانات التي نريد تخزينها.
  </p>

  <pre>
{`<div
  data-course="HTML"
  data-level="beginner"
>
  أساسيات HTML
</div>`}
  </pre>

  <h4>⚙️ استخدام البيانات مع JavaScript</h4>

  <p>
    يمكن الوصول إلى هذه البيانات باستخدام خاصية
    <strong>dataset</strong> في JavaScript.
  </p>

  <pre>
{`const course = element.dataset.course;

console.log(course);
// HTML`}
  </pre>

  <p>
    🔹 <strong>data-course</strong> يخزن اسم الدورة.
  </p>

  <p>
    🔹 <strong>data-level</strong> يخزن مستوى الدورة.
  </p>

  <p>
    🔹 <strong>dataset</strong> يسمح لـ JavaScript بقراءة هذه البيانات.
  </p>

  <p>
    💡 ستصبح هذه الطريقة مفيدة جدًا عندما نبدأ في ربط HTML
    مع JavaScript وبناء عناصر تفاعلية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: lang و dir في HTML</h3>

  <p>
    يمكننا استخدام بعض الخصائص في HTML لتحديد لغة الصفحة واتجاه
    النص، وده مهم جدًا خصوصًا عند بناء مواقع تدعم اللغة العربية.
  </p>

  <h4>🌍 الخاصية lang</h4>

  <p>
    نستخدم <strong>lang</strong> لتحديد اللغة الأساسية للمحتوى.
  </p>

  <pre>
{`<html lang="ar">

  <body>
    <h1>مرحبًا بك في Masar AI</h1>
  </body>

</html>`}
  </pre>

  <p>
    في المثال السابق، القيمة <strong>ar</strong> تشير إلى اللغة العربية.
  </p>

  <h4>↔️ الخاصية dir</h4>

  <p>
    نستخدم <strong>dir</strong> لتحديد اتجاه النص، ويمكن أن يكون
    من اليمين إلى اليسار أو من اليسار إلى اليمين.
  </p>

  <pre>
{`<html
  lang="ar"
  dir="rtl"
>
  ...
</html>`}
  </pre>

  <p>
    🔹 <strong>rtl</strong> تعني من اليمين إلى اليسار.
  </p>

  <p>
    🔹 <strong>ltr</strong> تعني من اليسار إلى اليمين.
  </p>

  <p>
    💡 استخدام <strong>lang</strong> و<strong>dir</strong> بشكل صحيح
    مهم جدًا عند بناء مواقع عربية مثل Masar AI.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: أفضل ممارسات كتابة HTML</h3>

  <p>
    كتابة HTML بشكل منظم بتخلي الكود أسهل في القراءة والتعديل،
    وبتساعد المتصفح ومحركات البحث وتقنيات الوصول على فهم الصفحة بشكل أفضل.
  </p>

  <h4>🧱 1. استخدم العناصر المناسبة</h4>

  <p>
    حاول استخدام العنصر المناسب لكل وظيفة بدل الاعتماد على
    <strong>div</strong> في كل شيء.
  </p>

  <pre>
{`<header>
  <h1>Masar AI</h1>
</header>

<main>
  <p>تعلم البرمجة بسهولة.</p>
</main>`}
  </pre>

  <h4>📐 2. حافظ على ترتيب العناصر</h4>

  <p>
    تأكد أن العناصر الداخلية موجودة داخل العناصر الصحيحة
    وأن جميع العناصر التي تحتاج إلى إغلاق يتم إغلاقها.
  </p>

  <pre>
{`<div>
  <h2>عنوان</h2>
  <p>محتوى الصفحة</p>
</div>`}
  </pre>

  <h4>♿ 3. اهتم بإمكانية الوصول</h4>

  <p>
    استخدم <strong>alt</strong> للصور، و<strong>label</strong>
    مع حقول النماذج، واستخدم العناوين والعناصر الدلالية بشكل صحيح.
  </p>

  <h4>🔎 4. اجعل الكود واضحًا</h4>

  <p>
    التنسيق الجيد واستخدام المسافات والترتيب المنطقي للعناصر
    يجعل المشروع أسهل في التطوير مستقبلًا.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: abbr و mark و time و code</h3>

  <p>
    تحتوي HTML على عناصر مفيدة لتحديد نوع بعض النصوص داخل الصفحة.
  </p>

  <h4>🔤 عنصر abbr</h4>

  <p>
    يستخدم لعرض الاختصارات ويمكن إضافة معناها الكامل باستخدام
    الخاصية <strong>title</strong>.
  </p>

  <pre>
{`<abbr title="HyperText Markup Language">
  HTML
</abbr>`}
  </pre>

  <h4>🖍️ عنصر mark</h4>

  <p>
    يستخدم لتحديد أو إبراز جزء مهم من النص.
  </p>

  <pre>
{`<p>
  تعلم <mark>HTML</mark> هو أول خطوة في تطوير الويب.
</p>`}
  </pre>

  <h4>⏰ عنصر time</h4>

  <p>
    يستخدم لتمثيل التاريخ أو الوقت بطريقة يفهمها المتصفح.
  </p>

  <pre>
{`<time datetime="2026-09-23">
  23 سبتمبر 2026
</time>`}
  </pre>

  <h4>💻 عنصر code</h4>

  <p>
    يستخدم لعرض جزء من الأكواد داخل النص.
  </p>

  <pre>
{`<p>
  استخدم <code>console.log()</code>
  لطباعة البيانات.
</p>`}
  </pre>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: الاقتباسات في HTML</h3>

  <p>
    يمكن استخدام HTML لتمثيل الاقتباسات والنصوص المنقولة من مصادر أخرى.
  </p>

  <h4>💬 عنصر q</h4>

  <p>
    يستخدم للاقتباسات القصيرة الموجودة داخل النص.
  </p>

  <pre>
{`<p>
  قال المدرب:
  <q>التعلم المستمر هو طريق النجاح.</q>
</p>`}
  </pre>

  <h4>📜 عنصر blockquote</h4>

  <p>
    يستخدم للاقتباسات الطويلة أو الفقرات المنقولة.
  </p>

  <pre>
{`<blockquote>
  التعلم لا يتوقف عند الوصول إلى مرحلة معينة،
  بل يستمر طوال رحلة التطور.
</blockquote>`}
  </pre>

  <h4>✍️ عنصر cite</h4>

  <p>
    يمكن استخدامه للإشارة إلى اسم العمل أو المصدر المرتبط بالاقتباس.
  </p>

  <pre>
{`<p>
  <cite>Masar AI</cite>
</p>`}
  </pre>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: HTML و SEO</h3>

  <p>
    HTML لها دور مهم في مساعدة محركات البحث على فهم محتوى الصفحة.
  </p>

  <h4>🔎 استخدم العناوين بشكل صحيح</h4>

  <p>
    يجب استخدام <strong>h1</strong> للعنوان الرئيسي ثم
    <strong>h2</strong> و<strong>h3</strong> للعناوين الفرعية
    حسب ترتيب المحتوى.
  </p>

  <pre>
{`<h1>تعلم تطوير الويب</h1>

<h2>HTML</h2>

<h3>العناصر الأساسية</h3>`}
  </pre>

  <h4>📝 اكتب محتوى واضحًا</h4>

  <p>
    تنظيم المحتوى باستخدام العناوين والفقرات والقوائم والعناصر الدلالية
    يجعل الصفحة أسهل في الفهم.
  </p>

  <h4>🌐 استخدم title و meta</h4>

  <p>
    يمكن استخدام عناصر <strong>title</strong> و<strong>meta</strong>
    لتوفير معلومات مهمة عن الصفحة.
  </p>

  <pre>
{`<head>

  <title>تعلم HTML - Masar AI</title>

  <meta
    name="description"
    content="تعلم أساسيات HTML من خلال Masar AI"
  >

</head>`}
  </pre>

  <p>
    💡 HTML ليست مجرد شكل للصفحة، لكنها تساعد أيضًا في تنظيم
    المحتوى وجعل الموقع مفهومًا للمستخدم والمتصفح ومحركات البحث.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: الفرق بين HTML و CSS و JavaScript</h3>

  <p>
    تطوير صفحات الويب يعتمد بشكل أساسي على ثلاث تقنيات مهمة،
    وكل تقنية لها وظيفة مختلفة.
  </p>

  <h4>🏗️ HTML — هيكل الصفحة</h4>

  <p>
    HTML مسؤولة عن بناء محتوى الصفحة والعناصر الموجودة بداخلها.
  </p>

  <pre>
{`<h1>مرحبًا بك في Masar AI</h1>
<p>تعلم تطوير الويب خطوة بخطوة.</p>`}
  </pre>

  <h4>🎨 CSS — تصميم الصفحة</h4>

  <p>
    CSS مسؤولة عن الألوان والأحجام والمسافات والتنسيق والشكل العام.
  </p>

  <pre>
{`h1 {
  color: blue;
  font-size: 32px;
}`}
  </pre>

  <h4>⚙️ JavaScript — التفاعل</h4>

  <p>
    JavaScript تضيف التفاعل والسلوك الديناميكي إلى الصفحة.
  </p>

  <pre>
{`button.addEventListener("click", function () {
  alert("مرحبًا بك!");
});`}
  </pre>

  <p>
    💡 باختصار: <strong>HTML تبني، CSS تصمم، JavaScript تجعل الصفحة تفاعلية.</strong>
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: المسافات والأسطر في HTML</h3>

  <p>
    المتصفح يتعامل مع المسافات والأسطر في HTML بطريقة مختلفة
    عن طريقة كتابتها داخل الكود.
  </p>

  <h4>↩️ عنصر br</h4>

  <p>
    يستخدم لإنشاء سطر جديد داخل المحتوى.
  </p>

  <pre>
{`<p>
  أحمد<br>
  Hamdan
</p>`}
  </pre>

  <h4>➖ عنصر hr</h4>

  <p>
    يستخدم لإنشاء خط فاصل بين أجزاء المحتوى.
  </p>

  <pre>
{`<h2>الجزء الأول</h2>

<hr>

<h2>الجزء الثاني</h2>`}
  </pre>

  <p>
    💡 لا تستخدم <strong>br</strong> لإنشاء مسافات كبيرة بين العناصر،
    لأن التحكم في المسافات والتصميم يكون من خلال CSS.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: الصور في HTML بشكل احترافي</h3>

  <p>
    يمكن استخدام الصور لإضافة محتوى بصري للصفحة، لكن من المهم
    كتابتها بطريقة صحيحة.
  </p>

  <h4>🖼️ الخاصية src</h4>

  <p>
    تحدد مكان الصورة التي يريد المتصفح تحميلها.
  </p>

  <pre>
{`<img src="images/logo.png">`}
  </pre>

  <h4>♿ الخاصية alt</h4>

  <p>
    تصف الصورة في حالة عدم تحميلها، كما تساعد مستخدمي
    برامج قراءة الشاشة.
  </p>

  <pre>
{`<img
  src="images/logo.png"
  alt="شعار Masar AI"
>`}
  </pre>

  <h4>📏 تحديد الأبعاد</h4>

  <p>
    يمكن تحديد عرض وارتفاع الصورة، لكن يفضل استخدام CSS
    للتحكم في التصميم النهائي.
  </p>

  <pre>
{`<img
  src="images/logo.png"
  alt="شعار Masar AI"
  width="300"
>`}
  </pre>

  <p>
    💡 حاول دائمًا كتابة وصف واضح ومفيد داخل <strong>alt</strong>.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: الروابط الخارجية في HTML</h3>

  <p>
    يمكن استخدام عنصر <strong>a</strong> لإنشاء روابط تنقل المستخدم
    إلى صفحات أو مواقع أخرى.
  </p>

  <h4>🔗 رابط بسيط</h4>

  <pre>
{`<a href="https://example.com">
  زيارة الموقع
</a>`}
  </pre>

  <h4>🆕 فتح الرابط في تبويب جديد</h4>

  <pre>
{`<a
  href="https://example.com"
  target="_blank"
  rel="noopener noreferrer"
>
  فتح الموقع
</a>`}
  </pre>

  <h4>📌 لماذا نستخدم rel؟</h4>

  <p>
    عند استخدام <strong>target="_blank"</strong>، من الأفضل استخدام
    <strong>rel="noopener noreferrer"</strong> لتحسين الأمان.
  </p>

  <h4>🌐 مثال عملي</h4>

  <pre>
{`<a
  href="https://www.google.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Google
</a>`}
  </pre>

  <p>
    💡 عنصر <strong>a</strong> من أهم عناصر HTML لأنه يسمح للمستخدم
    بالتنقل بين صفحات ومواقع الويب.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: القوائم المتقدمة في HTML</h3>

  <p>
    HTML توفر أكثر من نوع للقوائم، ويمكن استخدامها لتنظيم
    المعلومات بطريقة واضحة وسهلة القراءة.
  </p>

  <h4>🔢 القائمة المرتبة</h4>

  <pre>
{`<ol>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ol>`}
  </pre>

  <h4>🔘 القائمة غير المرتبة</h4>

  <pre>
{`<ul>
  <li>React</li>
  <li>Node.js</li>
  <li>MongoDB</li>
</ul>`}
  </pre>

  <h4>📚 القوائم المتداخلة</h4>

  <pre>
{`<ul>

  <li>
    Frontend

    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>

  </li>

</ul>`}
  </pre>

  <p>
    💡 القوائم المتداخلة مفيدة جدًا عند بناء القوائم الكبيرة
    مثل قوائم الدروس والمراحل.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: الجداول بشكل منظم</h3>

  <p>
    تستخدم الجداول لعرض البيانات في صفوف وأعمدة، مثل الأسعار
    والنتائج والمعلومات المنظمة.
  </p>

  <h4>📊 الهيكل الأساسي</h4>

  <pre>
{`<table>

  <tr>
    <th>المادة</th>
    <th>الحالة</th>
  </tr>

  <tr>
    <td>HTML</td>
    <td>مكتملة</td>
  </tr>

</table>`}
  </pre>

  <h4>🏷️ العناصر الأساسية</h4>

  <p>
    <strong>table</strong> ينشئ الجدول،
    <strong>tr</strong> ينشئ الصف،
    <strong>th</strong> يمثل عنوان العمود،
    و<strong>td</strong> يمثل البيانات.
  </p>

  <h4>🧩 تنظيم الجدول</h4>

  <pre>
{`<table>

  <thead>
    <tr>
      <th>الدرس</th>
      <th>الحالة</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>HTML</td>
      <td>مكتمل</td>
    </tr>
  </tbody>

</table>`}
  </pre>

  <p>
    💡 استخدام <strong>thead</strong> و<strong>tbody</strong>
    يجعل هيكل الجدول أكثر وضوحًا وتنظيمًا.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: الروابط والبريد الإلكتروني والهاتف</h3>

  <p>
    يمكن استخدام عنصر <strong>a</strong> لإنشاء أنواع مختلفة
    من الروابط، وليس فقط روابط المواقع.
  </p>

  <h4>📧 رابط البريد الإلكتروني</h4>

  <pre>
{`<a href="mailto:info@masar.ai">
  تواصل معنا
</a>`}
  </pre>

  <p>
    عند الضغط على الرابط يمكن فتح تطبيق البريد الإلكتروني
    الموجود على جهاز المستخدم.
  </p>

  <h4>📞 رابط الهاتف</h4>

  <pre>
{`<a href="tel:+201000000000">
  اتصل بنا
</a>`}
  </pre>

  <h4>🔗 رابط موقع</h4>

  <pre>
{`<a href="https://example.com">
  زيارة الموقع
</a>`}
  </pre>

  <p>
    💡 اختيار نوع الرابط المناسب يجعل تجربة المستخدم أسهل
    خصوصًا على الهواتف.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: تحميل الملفات باستخدام HTML</h3>

  <p>
    يمكن استخدام عنصر <strong>a</strong> للسماح للمستخدم بتحميل
    ملفات من الموقع.
  </p>

  <h4>📥 استخدام download</h4>

  <pre>
{`<a
  href="files/course.pdf"
  download
>
  تحميل الملف
</a>`}
  </pre>

  <h4>📄 مثال على ملف PDF</h4>

  <pre>
{`<a
  href="documents/html-course.pdf"
  download="HTML-Course.pdf"
>
  📥 تحميل كورس HTML
</a>`}
  </pre>

  <p>
    الخاصية <strong>download</strong> تخبر المتصفح أن الرابط
    مخصص لتنزيل الملف بدل الانتقال إليه مباشرة.
  </p>

  <p>
    💡 هذه الطريقة يمكن استخدامها مستقبلًا في Masar AI
    لتحميل الشهادات والملفات التعليمية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: عناصر الإدخال في النماذج بشكل متقدم</h3>

  <p>
    عنصر <strong>input</strong> يمكن استخدامه لإنشاء أنواع كثيرة
    من حقول الإدخال حسب نوع البيانات المطلوبة.
  </p>

  <h4>🔢 إدخال رقم</h4>

  <pre>
{`<input
  type="number"
  min="1"
  max="100"
>`}
  </pre>

  <h4>📅 اختيار تاريخ</h4>

  <pre>
{`<input type="date">`}
  </pre>

  <h4>📧 البريد الإلكتروني</h4>

  <pre>
{`<input
  type="email"
  placeholder="أدخل بريدك الإلكتروني"
>`}
  </pre>

  <h4>🔒 كلمة المرور</h4>

  <pre>
{`<input
  type="password"
  placeholder="كلمة المرور"
>`}
  </pre>

  <p>
    💡 اختيار نوع الإدخال المناسب يساعد المتصفح على التعامل
    مع البيانات بشكل أفضل.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: required و placeholder و value</h3>

  <p>
    توجد خصائص مهمة تساعدنا على التحكم في حقول النماذج
    وتحسين تجربة المستخدم.
  </p>

  <h4>⭐ required</h4>

  <p>
    تجعل الحقل إلزاميًا ولا تسمح بإرسال النموذج بدونه.
  </p>

  <pre>
{`<input
  type="text"
  required
>`}
  </pre>

  <h4>💬 placeholder</h4>

  <p>
    تعرض نصًا إرشاديًا داخل الحقل قبل أن يكتب المستخدم.
  </p>

  <pre>
{`<input
  type="text"
  placeholder="اكتب اسمك"
>`}
  </pre>

  <h4>📝 value</h4>

  <p>
    تحدد قيمة ابتدائية للحقل.
  </p>

  <pre>
{`<input
  type="text"
  value="Ahmed"
>`}
  </pre>

  <p>
    💡 هذه الخصائص تستخدم كثيرًا في صفحات تسجيل الدخول
    والتسجيل وإنشاء الحسابات.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: checkbox و radio</h3>

  <p>
    يمكن استخدام <strong>checkbox</strong> عندما نريد السماح
    للمستخدم باختيار أكثر من خيار، بينما <strong>radio</strong>
    يستخدم عادة لاختيار خيار واحد من مجموعة.
  </p>

  <h4>☑️ Checkbox</h4>

  <pre>
{`<label>
  <input
    type="checkbox"
    name="skills"
    value="html"
  >
  HTML
</label>

<label>
  <input
    type="checkbox"
    name="skills"
    value="css"
  >
  CSS
</label>`}
  </pre>

  <h4>🔘 Radio</h4>

  <pre>
{`<label>
  <input
    type="radio"
    name="level"
    value="beginner"
  >
  مبتدئ
</label>

<label>
  <input
    type="radio"
    name="level"
    value="advanced"
  >
  متقدم
</label>`}
  </pre>

  <p>
    💡 في radio يجب استخدام نفس قيمة <strong>name</strong>
    حتى يتعامل المتصفح معها كمجموعة واحدة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: progress و meter</h3>

  <p>
    توفر HTML عناصر مخصصة لعرض التقدم والقيم بشكل دلالي.
  </p>

  <h4>📊 عنصر progress</h4>

  <p>
    يستخدم لعرض مقدار التقدم في مهمة معينة.
  </p>

  <pre>
{`<label>
  تقدم الكورس
</label>

<progress
  value="70"
  max="100"
>
  70%
</progress>`}
  </pre>

  <h4>📈 عنصر meter</h4>

  <p>
    يستخدم لعرض قيمة داخل نطاق معروف، مثل مستوى الطاقة
    أو التقييم أو نسبة الاستخدام.
  </p>

  <pre>
{`<label>
  مستوى التقدم
</label>

<meter
  min="0"
  max="100"
  value="85"
>
  85%
</meter>`}
  </pre>

  <p>
    💡 يمكن استخدام هذه العناصر مستقبلًا في Masar AI
    لعرض تقدم الطالب في المراحل والكورسات.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: عناصر picture و source للصور</h3>

  <p>
    يمكن استخدام <strong>picture</strong> لتوفير أكثر من نسخة
    للصورة واختيار الصورة المناسبة حسب حجم الشاشة أو نوع الجهاز.
  </p>

  <h4>🖼️ مثال أساسي</h4>

  <pre>
{`<picture>

  <source
    media="(max-width: 600px)"
    srcset="mobile.jpg"
  >

  <img
    src="desktop.jpg"
    alt="صورة توضيحية"
  >

</picture>`}
  </pre>

  <p>
    في المثال السابق يمكن للمتصفح استخدام صورة مختلفة
    على الشاشات الصغيرة.
  </p>

  <p>
    💡 هذه الطريقة مفيدة جدًا عند بناء مواقع متجاوبة وسريعة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: تحميل الصور بكفاءة</h3>

  <p>
    عند بناء مواقع حقيقية، من المهم الاهتمام بأداء الصور
    لأنها قد تكون من أكبر الملفات الموجودة في الصفحة.
  </p>

  <h4>⚡ التحميل الكسول Lazy Loading</h4>

  <p>
    يمكن استخدام الخاصية <strong>loading="lazy"</strong>
    لجعل الصور يتم تحميلها عند الحاجة.
  </p>

  <pre>
{`<img
  src="course.jpg"
  alt="كورس HTML"
  loading="lazy"
>`}
  </pre>

  <h4>📐 تحديد الأبعاد</h4>

  <p>
    تحديد أبعاد مناسبة للصورة يساعد المتصفح على تجهيز مساحة
    الصورة قبل تحميلها.
  </p>

  <pre>
{`<img
  src="course.jpg"
  alt="كورس HTML"
  width="800"
  height="450"
>`}
  </pre>

  <p>
    💡 تحسين الصور مهم جدًا عند بناء مواقع كبيرة مثل Masar AI.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: عناصر الحوار dialog</h3>

  <p>
    يوفر HTML عنصر <strong>dialog</strong> لإنشاء نافذة حوار
    يمكن استخدامها لعرض معلومات أو تأكيد إجراء.
  </p>

  <h4>💬 مثال</h4>

  <pre>
{`<dialog open>

  <h2>مرحبًا بك</h2>

  <p>
    هذه نافذة حوار باستخدام HTML.
  </p>

  <button>
    إغلاق
  </button>

</dialog>`}
  </pre>

  <p>
    يمكن التحكم في عنصر <strong>dialog</strong> باستخدام
    JavaScript لفتحه وإغلاقه بشكل تفاعلي.
  </p>

  <p>
    💡 يمكن استخدام هذا المفهوم مستقبلًا في Masar AI
    للنوافذ المنبثقة مثل تأكيد حذف مهمة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: عناصر template</h3>

  <p>
    عنصر <strong>template</strong> يسمح لنا بكتابة HTML
    يتم الاحتفاظ به دون عرضه مباشرة على الصفحة.
  </p>

  <h4>🧩 مثال</h4>

  <pre>
{`<template>

  <div class="course-card">

    <h3>HTML</h3>

    <p>
      تعلم أساسيات HTML.
    </p>

  </div>

</template>`}
  </pre>

  <p>
    يمكن استخدام JavaScript لاحقًا لنسخ محتوى الـ
    <strong>template</strong> وإضافته إلى الصفحة.
  </p>

  <p>
    💡 هذا الأسلوب مفيد عند إنشاء عناصر متكررة
    بطريقة منظمة وديناميكية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📖 شرح: عناصر script و noscript</h3>

  <p>
    عنصر <strong>script</strong> يستخدم لإضافة أو تشغيل
    JavaScript داخل صفحة HTML.
  </p>

  <h4>⚙️ مثال</h4>

  <pre>
{`<script>
  console.log("مرحبًا من Masar AI");
</script>`}
  </pre>

  <h4>🚫 عنصر noscript</h4>

  <p>
    يستخدم لعرض محتوى بديل عندما يكون JavaScript
    غير متاح في المتصفح.
  </p>

  <pre>
{`<noscript>
  يجب تفعيل JavaScript لاستخدام هذه الصفحة.
</noscript>`}
  </pre>

  <p>
    💡 في التطبيقات الحديثة مثل Masar AI، JavaScript
    عنصر أساسي لإضافة التفاعل والوظائف الديناميكية.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: العناصر القابلة للتحرير contenteditable</h3>

  <p>
    يمكن جعل بعض عناصر HTML قابلة للتعديل مباشرة من المستخدم
    باستخدام الخاصية <strong>contenteditable</strong>.
  </p>

  <h4>✏️ مثال</h4>

  <pre>
{`<p contenteditable="true">
  يمكنك تعديل هذا النص.
</p>`}
  </pre>

  <p>
    عند فتح الصفحة يستطيع المستخدم الضغط على النص وتعديله
    مباشرة.
  </p>

  <h4>🧪 مثال آخر</h4>

  <pre>
{`<div contenteditable="true">
  اكتب ملاحظاتك هنا...
</div>`}
  </pre>

  <p>
    💡 يمكن استخدام هذا المفهوم في تطبيقات الملاحظات
    والمحررات النصية، مع ضرورة التعامل مع المحتوى
    المدخل بحذر عند حفظه أو عرضه.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: draggable وسحب العناصر</h3>

  <p>
    توفر HTML خاصية <strong>draggable</strong> التي تسمح
    بجعل بعض العناصر قابلة للسحب.
  </p>

  <h4>🖱️ مثال</h4>

  <pre>
{`<div draggable="true">
  اسحب هذا العنصر
</div>`}
  </pre>

  <p>
    الخاصية وحدها تحدد أن العنصر قابل للسحب، ويمكن استخدام
    JavaScript لبناء نظام Drag & Drop كامل.
  </p>

  <h4>📦 مثال عملي</h4>

  <pre>
{`<div draggable="true">
  📚 درس HTML
</div>

<div draggable="true">
  🎨 درس CSS
</div>`}
  </pre>

  <p>
    💡 يمكن استخدام هذا المفهوم مستقبلًا في Masar AI
    لتنظيم المهام أو ترتيب مراحل التعلم.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📖 شرح: HTML كقاعدة لتطبيقات الويب</h3>

  <p>
    HTML ليست مجرد طريقة لكتابة صفحات ثابتة، لكنها تمثل
    الهيكل الأساسي الذي تعتمد عليه تطبيقات الويب الحديثة.
  </p>

  <h4>🏗️ HTML</h4>

  <p>
    مسؤولة عن بناء هيكل ومحتوى الصفحة.
  </p>

  <h4>🎨 CSS</h4>

  <p>
    مسؤولة عن التصميم والألوان والتخطيط والمظهر.
  </p>

  <h4>⚙️ JavaScript</h4>

  <p>
    مسؤولة عن التفاعل والمنطق والوظائف الديناميكية.
  </p>

  <h4>⚛️ React</h4>

  <p>
    يساعدنا على بناء واجهات مستخدم حديثة تعتمد على المكونات.
  </p>

  <h4>🟢 Node.js</h4>

  <p>
    يسمح بتشغيل JavaScript على الخادم وبناء الـ Backend.
  </p>

  <h4>🍃 MongoDB</h4>

  <p>
    يمكن استخدامها لتخزين بيانات التطبيق مثل المستخدمين
    والمهام والمعلومات المختلفة.
  </p>

  <p>
    🚀 وده بالضبط الطريق اللي ماشيين فيه داخل Masar AI:
    من HTML إلى CSS ثم JavaScript وReact وBackend وقاعدة البيانات.
  </p>

</div>

      <div className="lesson-practice">

<strong>
{selectedCareer.lessons.HTML.task.title}
</strong>

<p>
{selectedCareer.lessons.HTML.task.description}
</p>
<div className="lesson-code">

  <strong>💻 مثال عملي</strong>
<button
  type="button"
  className="copy-code-btn"
  onClick={() =>
    copyCode(
      `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>صفحتي الشخصية</title>
</head>

<body>

  <h1>أحمد حمدان</h1>

  <p>
    مطور ويب في بداية رحلتي البرمجية 🚀
  </p>

  <a href="https://example.com">
    حسابي
  </a>

</body>
</html>`,
      "📋 تم نسخ الكود بنجاح!"
    )
  }
>
  {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
</button>
  <pre>
{`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>صفحتي الشخصية</title>
</head>

<body>

  <h1>أحمد حمدان</h1>

  <p>
    مطور ويب في بداية رحلتي البرمجية 🚀
  </p>

  <a href="https://example.com">
    حسابي
  </a>

</body>
</html>`}
  </pre>

</div>
      </div>
<button
  type="button"
  className="complete-step-btn"

onClick={() => {





setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(0)
    ? prev.web
    : [...prev.web, 0]
}));
if (!achievements.includes("first-step")) {
  setAchievements((prev) => [...prev, "first-step"]);
  setMessage("🏆 حصلت على إنجاز: أول خطوة!");
} else {

  setMessage("🎉 تم إكمال مرحلة HTML بنجاح!");
}

console.log("✅ completedSteps:", [0]);
}}
>
  ✅ أنهيت المرحلة
</button>
<button
  type="button"
  className="next-step-btn"
  onClick={() => {

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(0)
    ? prev.web
    : [...prev.web, 0]
}));
    setActiveStep(1);

    setMessage("🚀 انتقلت إلى مرحلة CSS");

  }}
>
  المرحلة التالية ➡️
</button>

{/* ========================================== */}
{/* HTML SMART ASSESSMENT */}
{/* ========================================== */}

<div className="lesson-card">
  <h3>🧠 اختبار HTML الذكي</h3>

  <p>
    اختبر فهمك لما تعلمته في مرحلة HTML.
    أجب عن الأسئلة الخمسة واحصل على نتيجتك.
  </p>

  <button
    type="button"
    className="complete-step-btn"
    onClick={startAssessment}
  >
    🚀 ابدأ اختبار HTML
  </button>

  {showAssessment && (
    <div className="assessment-questions">

      {assessmentQuestions.map((question, index) => (
        <div key={question.id} className="lesson-explanation">

          <h4>
            السؤال {index + 1}: {question.question}
          </h4>

          {question.options.map((option, optionIndex) => (
            <button
              key={optionIndex}
              type="button"
              className="complete-step-btn"
              disabled={assessmentResult !== null}
              onClick={() =>
                selectAssessmentAnswer(question.id, optionIndex)
              }
            >
              {assessmentAnswers[question.id] === optionIndex
                ? "✅ "
                : ""}
              {option}
            </button>
          ))}

          {assessmentResult && (
            <p className="lesson-success">
              {assessmentAnswers[question.id] === question.correctAnswer
                ? "✅ إجابة صحيحة!"
                : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
              <br />
              💡 {question.explanation}
            </p>
          )}

        </div>
      ))}

      {!assessmentResult && (
        <button
          type="button"
          className="complete-step-btn"
          onClick={submitAssessment}
        >
          📝 تسليم الاختبار
        </button>
      )}

      {assessmentResult && (
        <div className="lesson-card">
          <h3>📊 نتيجتك في الاختبار</h3>

          <h2>
            {assessmentResult.percentage}%
          </h2>

          <p>
            الإجابات الصحيحة: {assessmentResult.correctCount}
            {" "}من{" "}
            {assessmentResult.totalQuestions}
          </p>

          <h3>
            {assessmentResult.passed
              ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
              : "💡 حاول مرة أخرى وراجع الدرس."}
          </h3>

          <button
            type="button"
            className="complete-step-btn"
            onClick={startAssessment}
          >
            🔄 إعادة الاختبار
          </button>
        </div>
      )}

    </div>
  )}
</div>

    </div>

  </section>

)}
{selectedCareer?.key === "ai" && activeStep === 0 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons.Python.icon}{" "}
      {selectedCareer.lessons.Python.title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>{selectedCareer.lessons.Python.goal}</p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons.Python.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

<div className="lesson-practice">
  <strong>🏗️ المهمة العملية</strong>

  <p>{selectedCareer.lessons.Python.task.description}</p>

  <div className="lesson-explanation">
    <h3>💻 مثال عملي: أول برنامج Python</h3>

    <pre>
{`name = "Ahmed"
print("مرحبًا بك يا", name)`}
    </pre>

    <h4>📤 النتيجة المتوقعة</h4>

    <pre>
{`مرحبًا بك يا Ahmed`}
    </pre>

    <p>
      <strong>شرح المثال:</strong>
    </p>

    <ul>
      <li><code>name</code> متغير نخزّن فيه الاسم.</li>
      <li><code>print()</code> تعرض النص والاسم على الشاشة.</li>
    </ul>
  </div>
  <div className="python-practice-editor">
  <h3>🧪 جرّب بنفسك</h3>

  <p>
    غيّر الاسم في الكود، ثم لاحظ كيف تتغير النتيجة.
  </p>

<textarea
  className="python-code-input"
  value={pythonCode}
  onChange={(event) => setPythonCode(event.target.value)}
  rows={5}
  spellCheck={false}
  aria-label="اكتب كود Python هنا"
/>
<button
  type="button"
  className="complete-step-btn"
  onClick={runPythonCode}
  disabled={pythonLoading}
>
  {pythonLoading ? "⏳ جاري تشغيل Python..." : "▶️ تشغيل الكود"}
</button>

{pythonOutput && (
  <div className="python-output">
    <h4>📤 نتيجة التنفيذ</h4>
    <pre>{pythonOutput}</pre>
  </div>
)}
</div>
<div className="python-exercise">
  <h3>🎯 اختبر نفسك</h3>
  <p>
    اكتب اسمك في متغير اسمه <code>name</code>،
    ثم استخدم <code>print()</code> لطباعة رسالة ترحيب باسمك.
  </p>

  <button
    type="button"
    className="complete-step-btn"
    onClick={() => {
if (
  pythonOutput.trim() ===
  `مرحبًا بك يا ${pythonCode.match(/name\s*=\s*["']([^"']+)["']/)?.[1] || ""}`
) {
            setPythonExerciseResult(
          "🎉 أحسنت! استخدمت متغير name ودالة print()."
        );
      } else {
        setPythonExerciseResult(
          "💡 تلميح: أنشئ متغيرًا اسمه name، ثم استخدم print() لطباعة رسالة الترحيب."
        );
      }
    }}
  >
    ✅ تحقق من إجابتي
  </button>

  {pythonExerciseResult && (
    <p>{pythonExerciseResult}</p>
  )}
  <button
  type="button"
  className="complete-step-btn"
  onClick={resetPythonExercise}
>
  🔄 إعادة المحاولة
</button>
</div>
</div>

    </div>

{/* ========================================== */}
{/* PYTHON SMART ASSESSMENT */}
{/* ========================================== */}

<div className="lesson-card">
  <h3>🧠 اختبار Python الذكي</h3>

  <p>
    اختبر فهمك لأساسيات Python.
    أجب عن الأسئلة الخمسة واحصل على نتيجتك.
  </p>

  <button
    type="button"
    className="complete-step-btn"
onClick={() => {
  console.log("Data Analysis button clicked");
  startAssessment();
}}  >
    🚀 ابدأ اختبار Python
  </button>

  {showAssessment && (
    <div className="assessment-questions">
      {assessmentQuestions.map((question, index) => (
        <div key={question.id} className="lesson-explanation">
          <h4>
            السؤال {index + 1}: {question.question}
          </h4>

          {question.options.map((option, optionIndex) => (
            <button
              key={optionIndex}
              type="button"
              className="complete-step-btn"
              disabled={assessmentResult !== null}
              onClick={() =>
                selectAssessmentAnswer(question.id, optionIndex)
              }
            >
              {assessmentAnswers[question.id] === optionIndex
                ? "✅ "
                : ""}
              {option}
            </button>
          ))}

          {assessmentResult && (
            <p className="lesson-success">
              {assessmentAnswers[question.id] === question.correctAnswer
                ? "✅ إجابة صحيحة!"
                : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
              <br />
              💡 {question.explanation}
            </p>
          )}
        </div>
      ))}

      {!assessmentResult && (
        <button
          type="button"
          className="complete-step-btn"
          onClick={submitAssessment}
        >
          📝 تسليم الاختبار
        </button>
      )}

      {assessmentResult && (
        <div className="lesson-card">
          <h3>📊 نتيجتك في الاختبار</h3>
          <h2>{assessmentResult.percentage}%</h2>

          <p>
            الإجابات الصحيحة: {assessmentResult.correctCount}
            {" "}من{" "}
            {assessmentResult.totalQuestions}
          </p>

          <h3>
            {assessmentResult.passed
              ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
              : "💡 حاول مرة أخرى وراجع الدرس."}
          </h3>

          <button
            type="button"
            className="complete-step-btn"
            onClick={startAssessment}
          >
            🔄 إعادة الاختبار
          </button>
        </div>
      )}
    </div>
  )}
</div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={() => {
setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(0)
    ? prev.ai
    : [...prev.ai, 0]
}));
        setMessage("🎉 أحسنت! أنهيت المرحلة الأولى: Python.");
      }}
    >
      ✅ أنهيت الدرس
    </button>

{progressByCareer.ai.includes(0) && (
        <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة الأولى بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setActiveStep(1);
            setMessage("🚀 بدأت المرحلة الثانية: Math & Statistics.");
          }}
        >
          ➡️ الانتقال إلى المرحلة الثانية
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 0 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Entrepreneurship Fundamentals"].icon}{" "}
      {selectedCareer.lessons["Entrepreneurship Fundamentals"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>{selectedCareer.lessons["Entrepreneurship Fundamentals"].goal}</p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Entrepreneurship Fundamentals"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏗️ المهمة العملية</strong>
        <p>
          {selectedCareer.lessons["Entrepreneurship Fundamentals"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار أساسيات ريادة الأعمال
    </button>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>السؤال {index + 1}: {question.question}</h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() => selectAssessmentAnswer(question.id, optionIndex)}
              >
                {assessmentAnswers[question.id] === optionIndex ? "✅ " : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={!showAssessment || !assessmentResult?.passed}
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(0)
            ? prev.business || []
            : [...(prev.business || []), 0],
        }));
        setMessage("🎉 أحسنت! اجتزت الاختبار وأنهيت المرحلة الأولى.");
      }}
    >
      ✅ أنهيت الدرس
    </button>

    {(progressByCareer.business || []).includes(0) && (
      <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة الأولى بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setShowAssessment(false);
            setAssessmentResult(null);
            setAssessmentAnswers({});
            setAssessmentQuestions([]);
            setActiveStep(1);
            setMessage("🚀 بدأت المرحلة الثانية: Idea Generation & Validation.");
          }}
        >
          ➡️ الانتقال إلى المرحلة الثانية
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 1 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Idea Generation & Validation"].icon}{" "}
      {selectedCareer.lessons["Idea Generation & Validation"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>{selectedCareer.lessons["Idea Generation & Validation"].goal}</p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Idea Generation & Validation"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏗️ المهمة العملية</strong>
        <p>
          {selectedCareer.lessons["Idea Generation & Validation"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار توليد الأفكار والتحقق منها
    </button>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>السؤال {index + 1}: {question.question}</h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() => selectAssessmentAnswer(question.id, optionIndex)}
              >
                {assessmentAnswers[question.id] === optionIndex ? "✅ " : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={
        !showAssessment ||
        !assessmentResult?.passed ||
        assessmentQuestions !== assessmentBank.business["Idea Generation & Validation"]
      }
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(1)
            ? prev.business || []
            : [...(prev.business || []), 1],
        }));
        setMessage("🎉 أحسنت! اجتزت الاختبار وأنهيت المرحلة الثانية.");
      }}
    >
      ✅ أنهيت الدرس
    </button>

    {(progressByCareer.business || []).includes(1) && (
      <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة الثانية بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setShowAssessment(false);
            setAssessmentResult(null);
            setAssessmentAnswers({});
            setAssessmentQuestions([]);
            setActiveStep(2);
            setMessage("🚀 بدأت المرحلة الثالثة: Business Model & Strategy.");
          }}
        >
          ➡️ الانتقال إلى المرحلة الثالثة
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 2 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Business Model & Strategy"].icon}{" "}
      {selectedCareer.lessons["Business Model & Strategy"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        {selectedCareer.lessons["Business Model & Strategy"].goal}
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Business Model & Strategy"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏗️ المهمة العملية</strong>
        <p>
          {selectedCareer.lessons["Business Model & Strategy"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار نموذج العمل واستراتيجية المشروع
    </button>

    {showAssessment &&
      assessmentQuestions === assessmentBank.business["Business Model & Strategy"] && (
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="lesson-explanation">
              <h4>
                السؤال {index + 1}: {question.question}
              </h4>

              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  className="complete-step-btn"
                  disabled={assessmentResult !== null}
                  onClick={() =>
                    selectAssessmentAnswer(question.id, optionIndex)
                  }
                >
                  {assessmentAnswers[question.id] === optionIndex
                    ? "✅ "
                    : ""}
                  {option}
                </button>
              ))}

              {assessmentResult && (
                <p className="lesson-success">
                  {assessmentAnswers[question.id] === question.correctAnswer
                    ? "✅ إجابة صحيحة!"
                    : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                  <br />
                  💡 {question.explanation}
                </p>
              )}
            </div>
          ))}

          {!assessmentResult && (
            <button
              type="button"
              className="complete-step-btn"
              onClick={submitAssessment}
            >
              📝 تسليم الاختبار
            </button>
          )}

          {assessmentResult && (
            <div className="lesson-card">
              <h3>📊 نتيجتك في الاختبار</h3>
              <h2>{assessmentResult.percentage}%</h2>

              <p>
                الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
                {assessmentResult.totalQuestions}
              </p>

              <h3>
                {assessmentResult.passed
                  ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                  : "💡 حاول مرة أخرى وراجع الدرس."}
              </h3>

              <button
                type="button"
                className="complete-step-btn"
                onClick={startAssessment}
              >
                🔄 إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={
        !showAssessment ||
        !assessmentResult?.passed ||
        assessmentQuestions !== assessmentBank.business["Business Model & Strategy"]
      }
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(2)
            ? prev.business || []
            : [...(prev.business || []), 2],
        }));

        setMessage(
          "🎉 أحسنت! اجتزت الاختبار وأنهيت المرحلة الثالثة."
        );
      }}
    >
      ✅ أنهيت الدرس
    </button>

    {(progressByCareer.business || []).includes(2) && (
      <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة الثالثة بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setShowAssessment(false);
            setAssessmentResult(null);
            setAssessmentAnswers({});
            setAssessmentQuestions([]);
            setActiveStep(3);
            setMessage(
              "🚀 بدأت المرحلة الرابعة: Market Research & Competitor Analysis."
            );
          }}
        >
          ➡️ الانتقال إلى المرحلة الرابعة
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 3 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Market Research & Competitor Analysis"].icon}{" "}
      {selectedCareer.lessons["Market Research & Competitor Analysis"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        {selectedCareer.lessons["Market Research & Competitor Analysis"].goal}
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Market Research & Competitor Analysis"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏗️ المهمة العملية</strong>
        <p>
          {selectedCareer.lessons["Market Research & Competitor Analysis"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار دراسة السوق وتحليل المنافسين
    </button>

    {showAssessment &&
      assessmentQuestions === assessmentBank.business["Market Research & Competitor Analysis"] && (
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="lesson-explanation">
              <h4>
                السؤال {index + 1}: {question.question}
              </h4>

              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  className="complete-step-btn"
                  disabled={assessmentResult !== null}
                  onClick={() =>
                    selectAssessmentAnswer(question.id, optionIndex)
                  }
                >
                  {assessmentAnswers[question.id] === optionIndex ? "✅ " : ""}
                  {option}
                </button>
              ))}

              {assessmentResult && (
                <p className="lesson-success">
                  {assessmentAnswers[question.id] === question.correctAnswer
                    ? "✅ إجابة صحيحة!"
                    : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                  <br />
                  💡 {question.explanation}
                </p>
              )}
            </div>
          ))}

          {!assessmentResult && (
            <button
              type="button"
              className="complete-step-btn"
              onClick={submitAssessment}
            >
              📝 تسليم الاختبار
            </button>
          )}

          {assessmentResult && (
            <div className="lesson-card">
              <h3>📊 نتيجتك في الاختبار</h3>
              <h2>{assessmentResult.percentage}%</h2>
              <p>
                الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
                {assessmentResult.totalQuestions}
              </p>
              <h3>
                {assessmentResult.passed
                  ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                  : "💡 حاول مرة أخرى وراجع الدرس."}
              </h3>
              <button
                type="button"
                className="complete-step-btn"
                onClick={startAssessment}
              >
                🔄 إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={
        !showAssessment ||
        !assessmentResult?.passed ||
        assessmentQuestions !== assessmentBank.business["Market Research & Competitor Analysis"]
      }
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(3)
            ? prev.business || []
            : [...(prev.business || []), 3],
        }));

        setMessage("🎉 أحسنت! اجتزت الاختبار وأنهيت المرحلة الرابعة.");
      }}
    >
      ✅ أنهيت الدرس
    </button>

    {(progressByCareer.business || []).includes(3) && (
      <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة الرابعة بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setShowAssessment(false);
            setAssessmentResult(null);
            setAssessmentAnswers({});
            setAssessmentQuestions([]);
            setActiveStep(4);
            setMessage(
              "🚀 بدأت المرحلة الخامسة: Business Finance & Pricing."
            );
          }}
        >
          ➡️ الانتقال إلى المرحلة الخامسة
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 4 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Business Finance & Pricing"].icon}{" "}
      {selectedCareer.lessons["Business Finance & Pricing"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        {selectedCareer.lessons["Business Finance & Pricing"].goal}
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Business Finance & Pricing"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏗️ المهمة العملية</strong>
        <p>
          {selectedCareer.lessons["Business Finance & Pricing"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار التمويل والتسعير
    </button>

    {showAssessment &&
      assessmentQuestions === assessmentBank.business["Business Finance & Pricing"] && (
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="lesson-explanation">
              <h4>
                السؤال {index + 1}: {question.question}
              </h4>

              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  className="complete-step-btn"
                  disabled={assessmentResult !== null}
                  onClick={() =>
                    selectAssessmentAnswer(question.id, optionIndex)
                  }
                >
                  {assessmentAnswers[question.id] === optionIndex ? "✅ " : ""}
                  {option}
                </button>
              ))}

              {assessmentResult && (
                <p className="lesson-success">
                  {assessmentAnswers[question.id] === question.correctAnswer
                    ? "✅ إجابة صحيحة!"
                    : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                  <br />
                  💡 {question.explanation}
                </p>
              )}
            </div>
          ))}

          {!assessmentResult && (
            <button
              type="button"
              className="complete-step-btn"
              onClick={submitAssessment}
            >
              📝 تسليم الاختبار
            </button>
          )}

          {assessmentResult && (
            <div className="lesson-card">
              <h3>📊 نتيجتك في الاختبار</h3>
              <h2>{assessmentResult.percentage}%</h2>
              <p>
                الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
                {assessmentResult.totalQuestions}
              </p>
              <h3>
                {assessmentResult.passed
                  ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                  : "💡 حاول مرة أخرى وراجع الدرس."}
              </h3>
              <button
                type="button"
                className="complete-step-btn"
                onClick={startAssessment}
              >
                🔄 إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={
        !showAssessment ||
        !assessmentResult?.passed ||
        assessmentQuestions !== assessmentBank.business["Business Finance & Pricing"]
      }
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(4)
            ? prev.business || []
            : [...(prev.business || []), 4],
        }));

        setMessage("🎉 أحسنت! اجتزت الاختبار وأنهيت المرحلة الخامسة.");
      }}
    >
      ✅ أنهيت الدرس
    </button>

    {(progressByCareer.business || []).includes(4) && (
      <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة الخامسة بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setShowAssessment(false);
            setAssessmentResult(null);
            setAssessmentAnswers({});
            setAssessmentQuestions([]);
            setActiveStep(5);
            setMessage(
              "🚀 بدأت المرحلة السادسة: Marketing & Sales."
            );
          }}
        >
          ➡️ الانتقال إلى المرحلة السادسة
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 5 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Marketing & Sales"].icon}{" "}
      {selectedCareer.lessons["Marketing & Sales"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        {selectedCareer.lessons["Marketing & Sales"].goal}
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Marketing & Sales"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏗️ المهمة العملية</strong>
        <p>
          {selectedCareer.lessons["Marketing & Sales"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار التسويق والمبيعات
    </button>

    {showAssessment &&
      assessmentQuestions === assessmentBank.business["Marketing & Sales"] && (
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="lesson-explanation">
              <h4>
                السؤال {index + 1}: {question.question}
              </h4>

              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  className="complete-step-btn"
                  disabled={assessmentResult !== null}
                  onClick={() =>
                    selectAssessmentAnswer(question.id, optionIndex)
                  }
                >
                  {assessmentAnswers[question.id] === optionIndex ? "✅ " : ""}
                  {option}
                </button>
              ))}

              {assessmentResult && (
                <p className="lesson-success">
                  {assessmentAnswers[question.id] === question.correctAnswer
                    ? "✅ إجابة صحيحة!"
                    : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                  <br />
                  💡 {question.explanation}
                </p>
              )}
            </div>
          ))}

          {!assessmentResult && (
            <button
              type="button"
              className="complete-step-btn"
              onClick={submitAssessment}
            >
              📝 تسليم الاختبار
            </button>
          )}

          {assessmentResult && (
            <div className="lesson-card">
              <h3>📊 نتيجتك في الاختبار</h3>
              <h2>{assessmentResult.percentage}%</h2>
              <p>
                الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
                {assessmentResult.totalQuestions}
              </p>
              <h3>
                {assessmentResult.passed
                  ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                  : "💡 حاول مرة أخرى وراجع الدرس."}
              </h3>
              <button
                type="button"
                className="complete-step-btn"
                onClick={startAssessment}
              >
                🔄 إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={
        !showAssessment ||
        !assessmentResult?.passed ||
        assessmentQuestions !== assessmentBank.business["Marketing & Sales"]
      }
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(5)
            ? prev.business || []
            : [...(prev.business || []), 5],
        }));

        setMessage("🎉 أحسنت! اجتزت الاختبار وأنهيت المرحلة السادسة.");
      }}
    >
      ✅ أنهيت الدرس
    </button>

    {(progressByCareer.business || []).includes(5) && (
      <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة السادسة بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setShowAssessment(false);
            setAssessmentResult(null);
            setAssessmentAnswers({});
            setAssessmentQuestions([]);
            setActiveStep(6);
            setMessage(
              "🚀 بدأت المرحلة السابعة: Business Operations & Growth."
            );
          }}
        >
          ➡️ الانتقال إلى المرحلة السابعة
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 6 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Business Operations & Growth"].icon}{" "}
      {selectedCareer.lessons["Business Operations & Growth"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        {selectedCareer.lessons["Business Operations & Growth"].goal}
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Business Operations & Growth"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏗️ المهمة العملية</strong>
        <p>
          {selectedCareer.lessons["Business Operations & Growth"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار إدارة العمليات ونمو المشروع
    </button>

    {showAssessment &&
      assessmentQuestions === assessmentBank.business["Business Operations & Growth"] && (
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="lesson-explanation">
              <h4>
                السؤال {index + 1}: {question.question}
              </h4>

              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  className="complete-step-btn"
                  disabled={assessmentResult !== null}
                  onClick={() =>
                    selectAssessmentAnswer(question.id, optionIndex)
                  }
                >
                  {assessmentAnswers[question.id] === optionIndex ? "✅ " : ""}
                  {option}
                </button>
              ))}

              {assessmentResult && (
                <p className="lesson-success">
                  {assessmentAnswers[question.id] === question.correctAnswer
                    ? "✅ إجابة صحيحة!"
                    : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                  <br />
                  💡 {question.explanation}
                </p>
              )}
            </div>
          ))}

          {!assessmentResult && (
            <button
              type="button"
              className="complete-step-btn"
              onClick={submitAssessment}
            >
              📝 تسليم الاختبار
            </button>
          )}

          {assessmentResult && (
            <div className="lesson-card">
              <h3>📊 نتيجتك في الاختبار</h3>
              <h2>{assessmentResult.percentage}%</h2>
              <p>
                الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
                {assessmentResult.totalQuestions}
              </p>
              <h3>
                {assessmentResult.passed
                  ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                  : "💡 حاول مرة أخرى وراجع الدرس."}
              </h3>
              <button
                type="button"
                className="complete-step-btn"
                onClick={startAssessment}
              >
                🔄 إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={
        !showAssessment ||
        !assessmentResult?.passed ||
        assessmentQuestions !== assessmentBank.business["Business Operations & Growth"]
      }
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(6)
            ? prev.business || []
            : [...(prev.business || []), 6],
        }));

        setMessage("🎉 أحسنت! اجتزت الاختبار وأنهيت المرحلة السابعة.");
      }}
    >
      ✅ أنهيت الدرس
    </button>

    {(progressByCareer.business || []).includes(6) && (
      <>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة السابعة بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setShowAssessment(false);
            setAssessmentResult(null);
            setAssessmentAnswers({});
            setAssessmentQuestions([]);
            setActiveStep(7);
            setMessage(
              "🚀 بدأت المرحلة الثامنة: Final Business Project."
            );
          }}
        >
          ➡️ الانتقال إلى المرحلة الثامنة
        </button>
      </>
    )}
  </section>
)}

{selectedCareer?.key === "business" && activeStep === 7 && (
  <section className="lesson-section">
    <h2 className="section-title">
      {selectedCareer.lessons["Final Business Project"].icon}{" "}
      {selectedCareer.lessons["Final Business Project"].title}
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        {selectedCareer.lessons["Final Business Project"].goal}
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        {selectedCareer.lessons["Final Business Project"].topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>

      <div className="lesson-practice">
        <strong>🏆 المشروع العملي النهائي</strong>
        <p>
          {selectedCareer.lessons["Final Business Project"].task.description}
        </p>
      </div>
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={startAssessment}
    >
      📝 ابدأ اختبار المشروع النهائي
    </button>

    {showAssessment &&
      assessmentQuestions === assessmentBank.business["Final Business Project"] && (
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="lesson-explanation">
              <h4>
                السؤال {index + 1}: {question.question}
              </h4>

              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  className="complete-step-btn"
                  disabled={assessmentResult !== null}
                  onClick={() =>
                    selectAssessmentAnswer(question.id, optionIndex)
                  }
                >
                  {assessmentAnswers[question.id] === optionIndex ? "✅ " : ""}
                  {option}
                </button>
              ))}

              {assessmentResult && (
                <p className="lesson-success">
                  {assessmentAnswers[question.id] === question.correctAnswer
                    ? "✅ إجابة صحيحة!"
                    : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                  <br />
                  💡 {question.explanation}
                </p>
              )}
            </div>
          ))}

          {!assessmentResult && (
            <button
              type="button"
              className="complete-step-btn"
              onClick={submitAssessment}
            >
              📝 تسليم الاختبار
            </button>
          )}

          {assessmentResult && (
            <div className="lesson-card">
              <h3>📊 نتيجتك في الاختبار</h3>
              <h2>{assessmentResult.percentage}%</h2>
              <p>
                الإجابات الصحيحة: {assessmentResult.correctCount} من{" "}
                {assessmentResult.totalQuestions}
              </p>
              <h3>
                {assessmentResult.passed
                  ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                  : "💡 حاول مرة أخرى وراجع الدرس."}
              </h3>
              <button
                type="button"
                className="complete-step-btn"
                onClick={startAssessment}
              >
                🔄 إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}

    <button
      type="button"
      className="complete-step-btn"
      disabled={
        !showAssessment ||
        !assessmentResult?.passed ||
        assessmentQuestions !== assessmentBank.business["Final Business Project"]
      }
      onClick={() => {
        setProgressByCareer((prev) => ({
          ...prev,
          business: (prev.business || []).includes(7)
            ? prev.business || []
            : [...(prev.business || []), 7],
        }));

        setMessage(
          "🎓 تهانينا! أكملت جميع مراحل مسار ريادة الأعمال بنجاح."
        );
      }}
    >
      🎓 إنهاء مسار ريادة الأعمال
    </button>

    {(progressByCareer.business || []).includes(7) && (
      <div className="lesson-card">
        <h2>🎉 تهانينا! أكملت مسار ريادة الأعمال</h2>
        <p>
          لقد أنهيت المراحل الثماني وتعلمت أساسيات بناء مشروعك
          وإدارته وتسويقه وتطويره.
        </p>
        <p className="lesson-success">
          🏆 تم إكمال مسار Business & Entrepreneurship بنجاح!
        </p>


<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    const confirmed = window.confirm(
      "هل تريد إعادة جميع المسارات من البداية؟ سيتم مسح تقدم Web وAI وBusiness فقط."
    );

    if (!confirmed) return;

    setProgressByCareer((prev) => ({
      ...prev,
      web: [],
      ai: [],
      business: [],
    }));

    setActiveStep(0);
    setShowAssessment(false);
    setAssessmentResult(null);
    setAssessmentAnswers({});
    setAssessmentQuestions([]);

    setMessage(
      "🚀 تمت إعادة جميع المسارات! يمكنك البدء من المرحلة الأولى."
    );
  }}
>
  🔄 إعادة جميع المسارات من البداية
</button>

      </div>
    )}
  </section>
)}

{/* ==========================================
    AI MATH & STATISTICS LESSON
========================================== */}

{selectedCareer?.key === "ai" && activeStep === 1 && (
  <section className="lesson-section">
    <h2 className="section-title">
      📊 Math & Statistics
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        تعلّم أساسيات الرياضيات والإحصاء التي تساعدك
        على فهم البيانات وبناء نماذج الذكاء الاصطناعي.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        <li>المتوسط الحسابي Mean</li>
        <li>الوسيط Median والمنوال Mode</li>
        <li>النسب المئوية والاحتمالات</li>
        <li>مقدمة في المتغيرات والمعادلات</li>
        <li>كيف تساعد الإحصاءات في تحليل البيانات</li>
      </ul>
    </div>

    <div className="lesson-explanation">
      <h3>🧮 مثال عملي: المتوسط الحسابي</h3>

      <p>
        تخيّل أن نموذجًا يتوقع درجات الطلاب التالية:
        60 و80 و100. نحسب المتوسط بجمع القيم وقسمتها
        على عددها.
      </p>

      <pre>{`scores = [60, 80, 100]
mean = sum(scores) / len(scores)
print(mean)`}</pre>

      <h4>📤 النتيجة المتوقعة</h4>
      <pre>{`80.0`}</pre>

      <p>
        فهم المتوسط يساعدك على تلخيص البيانات قبل
        استخدامها في تدريب نماذج Machine Learning.
      </p>
    </div>

    <div className="lesson-practice">
      <h3>🎯 اختبر فهمك</h3>
      <p>
        ما المتوسط الحسابي للأرقام 10 و20 و30؟
      </p>

      <button
        type="button"
        onClick={() =>
          setMessage("💡 اجمع الأرقام الثلاثة ثم اقسم الناتج على 3.")
        }
      >
        💡 عرض تلميح
      </button>

      <button
        type="button"
        className="complete-step-btn"
        onClick={() => {
          setMessage("الإجابة الصحيحة هي 20. اجمع 10 + 20 + 30 ثم اقسم على 3.");
        }}
      >
        عرض الإجابة
      </button>
    </div>

    {/* ========================================== */}
    {/* MATH & STATISTICS SMART ASSESSMENT */}
    {/* ========================================== */}

    <div className="lesson-card">
      <h3>🧠 اختبار Math & Statistics الذكي</h3>

      <p>
        اختبر فهمك لأساسيات الرياضيات والإحصاء.
        أجب عن الأسئلة الخمسة واحصل على نتيجتك.
      </p>

      <button
        type="button"
        className="complete-step-btn"
        onClick={startAssessment}
      >
        🚀 ابدأ اختبار Math & Statistics
      </button>

      {showAssessment && (
        <div className="assessment-questions">
          {assessmentQuestions.map((question, index) => (
            <div key={question.id} className="lesson-explanation">
              <h4>
                السؤال {index + 1}: {question.question}
              </h4>

              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  className="complete-step-btn"
                  disabled={assessmentResult !== null}
                  onClick={() =>
                    selectAssessmentAnswer(question.id, optionIndex)
                  }
                >
                  {assessmentAnswers[question.id] === optionIndex
                    ? "✅ "
                    : ""}
                  {option}
                </button>
              ))}

              {assessmentResult && (
                <p className="lesson-success">
                  {assessmentAnswers[question.id] === question.correctAnswer
                    ? "✅ إجابة صحيحة!"
                    : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                  <br />
                  💡 {question.explanation}
                </p>
              )}
            </div>
          ))}

          {!assessmentResult && (
            <button
              type="button"
              className="complete-step-btn"
              onClick={submitAssessment}
            >
              📝 تسليم الاختبار
            </button>
          )}

          {assessmentResult && (
            <div className="lesson-card">
              <h3>📊 نتيجتك في الاختبار</h3>
              <h2>{assessmentResult.percentage}%</h2>

              <p>
                الإجابات الصحيحة: {assessmentResult.correctCount}
                {" "}من{" "}
                {assessmentResult.totalQuestions}
              </p>

              <h3>
                {assessmentResult.passed
                  ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                  : "💡 حاول مرة أخرى وراجع الدرس."}
              </h3>

              <button
                type="button"
                className="complete-step-btn"
                onClick={startAssessment}
              >
                🔄 إعادة الاختبار
              </button>
            </div>
          )}
        </div>
      )}
    </div>

    <button
      type="button"
      className="complete-step-btn"
      onClick={() => {
setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(1)
    ? prev.ai
    : [...prev.ai, 1]
}));
        setMessage("🎉 تم إكمال مرحلة Math & Statistics!");
      }}
    >
      ✅ أنهيت المرحلة
    </button>

{progressByCareer.ai.includes(1) && (
        <button
        type="button"
        className="next-step-btn"
        onClick={() => {
          setActiveStep(2);
          setMessage("🚀 انتقلت إلى مرحلة Data Analysis");
        }}
      >

        المرحلة التالية ➡️
      </button>
    )}
  </section>
)}

{/* ==========================================
    AI DATA ANALYSIS LESSON
========================================== */}

{selectedCareer?.key === "ai" && activeStep === 2 && (
  <section className="lesson-section">
    <h2 className="section-title">
      📊 مرحلة Data Analysis
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        تعلّم كيفية قراءة البيانات وتنظيمها وتحليلها
        لاستخراج معلومات تساعدنا في بناء تطبيقات الذكاء الاصطناعي.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        <li>ما هو تحليل البيانات Data Analysis؟</li>
        <li>تنظيم البيانات في قوائم وجداول.</li>
        <li>حساب المتوسطات ومقارنة القيم.</li>
        <li>اكتشاف القيم المفقودة والأخطاء.</li>
        <li>مقدمة عن مكتبة Python Pandas.</li>
      </ul>
    </div>

    <div className="lesson-practice">
      <h3>💻 مثال عملي باستخدام Python</h3>
      <p>
        لدينا درجات ثلاثة طلاب. سنحسب المتوسط ونحدد أعلى درجة.
      </p>

      <pre>{`scores = [60, 80, 100]

average = sum(scores) / len(scores)
highest = max(scores)

print("Average:", average)
print("Highest:", highest)`}</pre>

      <h4>📤 النتيجة المتوقعة</h4>
      <pre>{`Average: 80.0
Highest: 100`}</pre>
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبر فهمك</h3>
      <p>
        إذا كانت درجات الطلاب 50 و70 و90، فما المتوسط الحسابي؟
      </p>

      <button
        type="button"
        onClick={() =>
          setMessage("💡 اجمع 50 + 70 + 90 ثم اقسم الناتج على 3.")
        }
      >
        💡 عرض تلميح
      </button>

      <button
        type="button"
        onClick={() =>
          setMessage("✅ الإجابة الصحيحة هي 70.")
        }
      >

        عرض الإجابة
      </button>
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبار Data Analysis الذكي</h3>
      <p>
        اختبر فهمك لتحليل البيانات ومكتبة Pandas.
        أجب عن الأسئلة الخمسة واحصل على نتيجتك.
      </p>

      <button
        type="button"
        className="complete-step-btn"
        onClick={startAssessment}
      >
        🚀 ابدأ الاختبار
      </button>
    </div>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>
              السؤال {index + 1}: {question.question}
            </h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() =>
                  selectAssessmentAnswer(question.id, optionIndex)
                }
              >
                {assessmentAnswers[question.id] === optionIndex
                  ? "✅ "
                  : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount}
              {" "}من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}

    <button
      type="button"
      className="complete-step-btn"


onClick={() => {
  setDataAnalysisCompleted(true);

setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(2)
    ? prev.ai
    : [...prev.ai, 2]
}));
  setMessage("🎉 أحسنت! أنهيت مرحلة Data Analysis.");
}}

    >
      ✅ أنهيت الدرس
    </button>
{progressByCareer.ai.includes(2) && (
    <button
    type="button"
    className="next-step-btn"
    onClick={() => {
      setActiveStep(3);
      setMessage("🚀 انتقلت إلى مرحلة Data Visualization");
    }}
  >

    المرحلة التالية ➡️
  </button>
)}
  </section>
)}

{/* ==========================================
    AI DATA VISUALIZATION LESSON
========================================== */}

{selectedCareer?.key === "ai" && activeStep === 3 && (
  <section className="lesson-section">
    <h2 className="section-title">
      📈 مرحلة Data Visualization
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        تعلّم تحويل البيانات والأرقام إلى رسوم بيانية
        تسهّل فهم النتائج واكتشاف الأنماط.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        <li>لماذا نستخدم التصور البصري للبيانات؟</li>
        <li>مخططات الأعمدة Bar Charts.</li>
        <li>المخططات الخطية Line Charts.</li>
        <li>المخططات الدائرية Pie Charts.</li>
        <li>مقدمة عن مكتبة Python Matplotlib.</li>
      </ul>
    </div>

    <div className="lesson-practice">
      <h3>💻 مثال عملي باستخدام Python</h3>
      <p>
        تخيّل أننا نريد مقارنة درجات ثلاثة طلاب باستخدام مخطط أعمدة.
      </p>

      <pre>{`import matplotlib.pyplot as plt

names = ["Ahmed", "Mona", "Ali"]
scores = [60, 85, 75]

plt.bar(names, scores)
plt.title("Students Scores")
plt.xlabel("Students")
plt.ylabel("Scores")
plt.show()`}</pre>

      <p>
        هذا المثال يوضّح الفكرة. تشغيل الرسم فعليًا يحتاج
        بيئة Python تحتوي على مكتبة Matplotlib.
      </p>
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبار Data Visualization الذكي</h3>
      <p>
        اختبر فهمك للرسوم البيانية ومكتبة Matplotlib.
        أجب عن الأسئلة الخمسة واحصل على نتيجتك.
      </p>

      <button
        type="button"
        className="complete-step-btn"
        onClick={startAssessment}
      >
        🚀 ابدأ الاختبار
      </button>
    </div>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>
              السؤال {index + 1}: {question.question}
            </h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() =>
                  selectAssessmentAnswer(question.id, optionIndex)
                }
              >
                {assessmentAnswers[question.id] === optionIndex
                  ? "✅ "
                  : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount}
              {" "}من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}

<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    setDataVisualizationCompleted(true);

setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(3)
    ? prev.ai
    : [...prev.ai, 3]
}));

    setMessage("🎉 أحسنت! أنهيت مرحلة Data Visualization.");
  }}
>
  ✅ أنهيت المرحلة
</button>
    {dataVisualizationCompleted && (
      <button
        type="button"
        className="next-step-btn"
        onClick={() => {
          setActiveStep(4);
          setMessage("🚀 انتقلت إلى مرحلة Machine Learning");
        }}
      >
        المرحلة التالية ➡️
      </button>
    )}
  </section>
)}

{/* ==========================================
    AI MACHINE LEARNING LESSON
========================================== */}

{selectedCareer?.key === "ai" && activeStep === 4 && (
  <section className="lesson-section">
    <h2 className="section-title">
      🤖 المرحلة الخامسة: Machine Learning
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        تعلّم كيف تستطيع أجهزة الكمبيوتر اكتشاف الأنماط
        من البيانات واستخدامها لإجراء التوقعات.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        <li>ما هو Machine Learning؟</li>
        <li>الفرق بين AI وMachine Learning.</li>
        <li>التعلّم الموجّه Supervised Learning.</li>
        <li>التعلّم غير الموجّه Unsupervised Learning.</li>
        <li>تدريب نموذج بسيط باستخدام Python وScikit-learn.</li>
      </ul>
    </div>

    <div className="lesson-practice">
      <h3>💻 مثال عملي باستخدام Python</h3>
      <p>
        هذا مثال بسيط لتدريب نموذج يتوقع درجة طالب بناءً
        على عدد ساعات المذاكرة.
      </p>

      <pre>{`from sklearn.linear_model import LinearRegression

hours = [[1], [2], [3], [4], [5]]
scores = [50, 55, 65, 70, 80]

model = LinearRegression()
model.fit(hours, scores)

prediction = model.predict([[6]])
print("Expected score:", prediction[0])`}</pre>

      <p>
        المثال تعليمي، وتشغيله يحتاج تثبيت مكتبة
        Scikit-learn في بيئة Python.
      </p>
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبر فهمك</h3>
      <p>
        ما وظيفة نموذج Machine Learning في المثال السابق؟
      </p>

      <p>
        أ) تنسيق ألوان صفحة الويب
        <br />
        ب) توقّع درجة بناءً على ساعات المذاكرة
        <br />
        ج) إنشاء قاعدة بيانات
      </p>
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبار Machine Learning الذكي</h3>
      <p>
        اختبر فهمك لمفاهيم تعلم الآلة وتدريب النماذج.
        أجب عن الأسئلة الخمسة واحصل على نتيجتك.
      </p>

      <button
        type="button"
        className="complete-step-btn"
        onClick={startAssessment}
      >
        🚀 ابدأ الاختبار
      </button>
    </div>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>
              السؤال {index + 1}: {question.question}
            </h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() =>
                  selectAssessmentAnswer(question.id, optionIndex)
                }
              >
                {assessmentAnswers[question.id] === optionIndex
                  ? "✅ "
                  : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount}
              {" "}من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}

    <button
      type="button"
      className="complete-step-btn"
      onClick={() => {
setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(4)
    ? prev.ai
    : [...prev.ai, 4]
}));
        setMessage("🎉 أحسنت! أنهيت مرحلة Machine Learning.");
      }}
    >
      ✅ أنهيت المرحلة
    </button>


{progressByCareer.ai.includes(4) && (
  <>
    <p className="lesson-success">
      🏆 تم إكمال المرحلة الخامسة بنجاح!
    </p>

    <button
      type="button"
      className="next-step-btn"
      onClick={() => {
        setActiveStep(5);
        setMessage("🚀 يلا بينا! بدأت المرحلة السادسة: Model Training & Evaluation.");
      }}
    >
      ➡️ الانتقال إلى المرحلة السادسة
    </button>
  </>
)}
  </section>
)}

{/* ==========================================
    AI MODEL TRAINING & EVALUATION LESSON
========================================== */}

{selectedCareer?.key === "ai" && activeStep === 5 && (
  <section className="lesson-section">
    <h2 className="section-title">
      🎯 المرحلة السادسة: Model Training & Evaluation
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        تعلّم كيفية تدريب نموذج تعلّم آلي، واختبار أدائه،
        وقياس مدى دقة توقعاته على بيانات لم يتدرّب عليها.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        <li>تقسيم البيانات إلى Training Data وTesting Data.</li>
        <li>تدريب النموذج Model Training.</li>
        <li>اختبار النموذج Model Evaluation.</li>
        <li>فهم Accuracy في مسائل التصنيف.</li>
        <li>التعرّف على الفرق بين التعلّم الجيد وOverfitting.</li>
      </ul>
    </div>

    <div className="lesson-practice">
      <h3>💻 مثال عملي باستخدام Python</h3>
      <p>
        سنستخدم بيانات بسيطة لتدريب نموذج تصنيف،
        ثم نقيس دقته على بيانات الاختبار.
      </p>

      <pre>{`from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

X = [[1], [2], [3], [4], [5], [6], [7], [8]]
y = [0, 0, 0, 0, 1, 1, 1, 1]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)

model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)

predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)

print("Model accuracy:", accuracy)`}</pre>

      <p>
        المثال تعليمي. لتشغيله تحتاج إلى تثبيت مكتبة
        Scikit-learn في بيئة Python.
      </p>
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبر فهمك</h3>
      <p>
        لماذا نستخدم Testing Data بعد تدريب النموذج؟
      </p>
      <ul>
        <li>أ) لتغيير ألوان واجهة التطبيق.</li>
        <li>ب) لقياس أداء النموذج على بيانات لم يتدرّب عليها.</li>
        <li>ج) لحذف بيانات التدريب.</li>
      </ul>

    <div className="lesson-card">
      <h3>🧪 جرّب بنفسك: تقييم النموذج</h3>

      <p>
        درّبنا النموذج على بيانات التدريب، ثم اختبرناه على
        4 حالات جديدة. توقّعاته كانت صحيحة في 3 حالات فقط.
      </p>

      <p>
        كم تبلغ دقة النموذج Accuracy؟
      </p>

      {[
        { value: "25", label: "25%" },
        { value: "75", label: "75%" },
        { value: "100", label: "100%" },
      ].map((option) => (
        <button
          key={option.value}
          type="button"
          className="complete-step-btn"
          onClick={() => {
            setMlTestAnswer(option.value);

            if (option.value === "75") {
              setMlTestResult(
                "🎉 إجابة صحيحة! 3 توقعات صحيحة من أصل 4، إذن الدقة 75%."
              );
              setMlTestCompleted(true);
            } else {
              setMlTestResult(
                "💡 حاول مرة أخرى: اقسم عدد التوقعات الصحيحة على إجمالي الحالات، ثم اضرب في 100."
              );
              setMlTestCompleted(false);
            }
          }}
        >
          {option.label}
        </button>
      ))}

      {mlTestResult && (
        <p className="lesson-success">
          {mlTestResult}
        </p>
      )}
    </div>

    </div>


    <div className="lesson-card">
      <h3>🧠 اختبار Model Training & Evaluation الذكي</h3>
      <p>
        اختبر فهمك لتدريب النماذج وتقييم أدائها.
        أجب عن الأسئلة الخمسة واحصل على نتيجتك.
      </p>

      <button
        type="button"
        className="complete-step-btn"
        onClick={startAssessment}
      >
        🚀 ابدأ الاختبار
      </button>
    </div>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>
              السؤال {index + 1}: {question.question}
            </h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() =>
                  selectAssessmentAnswer(question.id, optionIndex)
                }
              >
                {assessmentAnswers[question.id] === optionIndex
                  ? "✅ "
                  : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount}
              {" "}من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}

<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    if (!mlTestCompleted) {
      setMessage(
        "💡 أكمل الاختبار التفاعلي واختر الإجابة الصحيحة قبل إنهاء المرحلة."
      );
      return;
    }

setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(5)
    ? prev.ai
    : [...prev.ai, 5]
}));
    setMessage(
      "🎉 أحسنت! أنهيت مرحلة Model Training & Evaluation."
    );
  }}
>
  ✅ أنهيت المرحلة
</button>

    {progressByCareer.ai.includes(5) && (
      <div>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة السادسة بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setActiveStep(6);
            setMessage("🚀 انتقلت إلى مرحلة Deep Learning");
          }}
        >
          المرحلة التالية ➡️
        </button>
      </div>
    )}
  </section>
)}

{/* ==========================================
    AI DEEP LEARNING LESSON
========================================== */}

{selectedCareer?.key === "ai" && activeStep === 6 && (
  <section className="lesson-section">
    <h2 className="section-title">
      🧠 المرحلة السابعة: Deep Learning
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        التعرّف على التعلّم العميق والشبكات العصبية،
        وكيفية تدريب نموذج يتعلّم الأنماط من البيانات.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>
      <ul>
        <li>ما هو Deep Learning؟</li>
        <li>الفرق بين Machine Learning وDeep Learning.</li>
        <li>مفهوم Neural Networks.</li>
        <li>طبقات الشبكة العصبية: Input وHidden وOutput.</li>
        <li>مقدمة عن مكتبة TensorFlow وKeras.</li>
      </ul>
    </div>

    <div className="lesson-practice">
      <h3>💻 مثال عملي باستخدام Python</h3>
      <p>
        مثال مبسّط لبناء شبكة عصبية تتعلّم العلاقة بين
        المدخلات والمخرجات.
      </p>

      <pre>{`import tensorflow as tf
import numpy as np

# بيانات تدريب بسيطة
X = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([3, 5, 7, 9, 11], dtype=float)

# بناء شبكة عصبية صغيرة
model = tf.keras.Sequential([
    tf.keras.layers.Dense(
        units=1,
        input_shape=[1]
    )
])

model.compile(
    optimizer="sgd",
    loss="mean_squared_error"
)

# تدريب النموذج
model.fit(X, y, epochs=300, verbose=0)

# تجربة توقع جديد
prediction = model.predict(
    np.array([6.0]),
    verbose=0
)

print("Prediction:", prediction[0][0])`}</pre>

      <p>
        المثال تعليمي، وتشغيله يحتاج إلى تثبيت مكتبة
        TensorFlow في بيئة Python متوافقة.
      </p>
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبر فهمك</h3>
      <p>ما المقصود بالشبكة العصبية Neural Network؟</p>
      <ul>
        <li>أ) طريقة لتنسيق صفحات الويب.</li>
        <li>ب) نموذج مستوحى من طريقة ترابط الخلايا العصبية، يتعلّم الأنماط من البيانات.</li>
        <li>ج) قاعدة بيانات لتخزين المستخدمين.</li>
      </ul>

    <div className="lesson-card">
      <h3>🧪 جرّب بنفسك: Neural Networks</h3>

      <p>
        تخيّل أن شبكة عصبية استقبلت بيانات عن مساحة منزل，
        وتعلّمت منها لتتوقع سعره. ما دور الشبكة العصبية هنا？
      </p>

      {[
        { value: "a", label: "أ) تخزين البيانات فقط دون تعلّم" },
        { value: "b", label: "ب) تعلّم الأنماط من البيانات واستخدامها للتوقع" },
        { value: "c", label: "ج) تصميم ألوان واجهة التطبيق" },
      ].map((option) => (
        <button
          key={option.value}
          type="button"
          className="complete-step-btn"
          onClick={() => {
            setDeepLearningAnswer(option.value);

            if (option.value === "b") {
              setDeepLearningResult(
                "🎉 إجابة صحيحة! الشبكة العصبية تتعلّم الأنماط من البيانات وتستخدمها لإجراء التوقعات."
              );
              setDeepLearningCompleted(true);
            } else {
              setDeepLearningResult(
                "💡 حاول مرة أخرى: فكّر في كيف تتعلّم الشبكة العصبية من الأمثلة."
              );
              setDeepLearningCompleted(false);
            }
          }}
        >
          {option.label}
        </button>
      ))}

      {deepLearningResult && (
        <p className="lesson-success">
          {deepLearningResult}
        </p>
      )}
    </div>


    </div>

    {/* اختبار Deep Learning الذكي */}
    <div className="lesson-card">
      <h3>🧠 اختبار Deep Learning الذكي</h3>
      <p>
        اختبر فهمك للتعلم العميق والشبكات العصبية.
        أجب عن الأسئلة الخمسة واحصل على نتيجتك.
      </p>

      <button
        type="button"
        className="complete-step-btn"
        onClick={startAssessment}
      >
        🚀 ابدأ الاختبار
      </button>
    </div>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>
              السؤال {index + 1}: {question.question}
            </h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() =>
                  selectAssessmentAnswer(question.id, optionIndex)
                }
              >
                {assessmentAnswers[question.id] === optionIndex
                  ? "✅ "
                  : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount}
              {" "}من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}

<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    if (!deepLearningCompleted) {
      setMessage(
        "💡 أكمل اختبار Deep Learning واختر الإجابة الصحيحة قبل إنهاء المرحلة."
      );
      return;
    }

setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(6)
    ? prev.ai
    : [...prev.ai, 6]
}));
    setMessage("🎉 أحسنت! أنهيت مرحلة Deep Learning.");
  }}
>
  ✅ أنهيت المرحلة
</button>

    {progressByCareer.ai.includes(6) && (
      <div>
        <p className="lesson-success">
          🏆 تم إكمال المرحلة السابعة بنجاح!
        </p>

        <button
          type="button"
          className="next-step-btn"
          onClick={() => {
            setActiveStep(7);
            setMessage("🚀 انتقلت إلى المرحلة الثامنة: AI Project");
          }}
        >
          المرحلة التالية ➡️
        </button>
      </div>
    )}
  </section>
)}

{/* ==========================================
    AI PROJECT LESSON
========================================== */}

{selectedCareer?.key === "ai" && activeStep === 7 && (
  <section className="lesson-section">
    <h2 className="section-title">
      🚀 المرحلة الثامنة: AI Project
    </h2>

    <div className="lesson-card">
      <h3>🎯 هدف المرحلة</h3>
      <p>
        تطبيق ما تعلمته في مراحل الذكاء الاصطناعي السابقة
        من خلال مشروع عملي صغير لبناء نموذج يتوقع النتائج
        اعتمادًا على البيانات.
      </p>

      <h3>📚 خطوات تنفيذ المشروع</h3>
      <ul>
        <li>تحديد المشكلة التي نريد حلها.</li>
        <li>جمع البيانات وتجهيزها.</li>
        <li>تحليل البيانات واستكشاف الأنماط.</li>
        <li>تدريب نموذج Machine Learning.</li>
        <li>تقييم أداء النموذج.</li>
        <li>تجربة النموذج على بيانات جديدة.</li>
      </ul>
    </div>

    <div className="lesson-practice">
      <h3>💻 مشروع عملي: توقع أسعار المنازل</h3>
      <p>
        مثال تعليمي باستخدام Python وScikit-learn
        لتدريب نموذج يتوقع سعر منزل بناءً على مساحته.
      </p>

      <pre>{`from sklearn.linear_model import LinearRegression

# مساحة المنازل بالمتر المربع
X = [[50], [75], [100], [125], [150]]

# الأسعار الافتراضية بآلاف الوحدات النقدية
y = [100, 150, 200, 250, 300]

# إنشاء النموذج وتدريبه
model = LinearRegression()
model.fit(X, y)

# توقع سعر منزل مساحته 110 متر
prediction = model.predict([[110]])

print("Expected price:", prediction[0])`}</pre>

      <p>
        ملاحظة: البيانات افتراضية للتعلّم فقط،
        والأسعار ليست أسعارًا حقيقية للسوق.
      </p>

<div className="lesson-card">
  <h3>🧪 جرّب النموذج بنفسك</h3>

<div className="lesson-card">
  <h4>📊 بيانات تدريب النموذج</h4>

  <p>
    دي أمثلة افتراضية بيتعلم منها النموذج العلاقة
    بين مساحة المنزل وسعره.
  </p>

  <table>
    <thead>
      <tr>
        <th>مساحة المنزل</th>
        <th>السعر الافتراضي</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>50 م²</td>
        <td>100 ألف</td>
      </tr>
      <tr>
        <td>80 م²</td>
        <td>160 ألف</td>
      </tr>
      <tr>
        <td>100 م²</td>
        <td>200 ألف</td>
      </tr>
      <tr>
        <td>150 م²</td>
        <td>300 ألف</td>
      </tr>
    </tbody>
  </table>

  <p>
    💡 لاحظ إن السعر في الأمثلة دي بيساوي المساحة × 2.
    البيانات للتعلّم فقط وليست أسعار سوق حقيقية.
  </p>
</div>

  <p>
    أدخل مساحة المنزل بالمتر المربع، من 50 إلى 150 مترًا،
    وشاهد التوقع التعليمي للنموذج.
  </p>

  <label htmlFor="house-area">مساحة المنزل (م²)</label>

  <input
    id="house-area"
    type="number"
    min="50"
    max="150"
    step="1"
    value={houseArea}
    onChange={(event) => {
      setHouseArea(event.target.value);
      setHousePrediction(null);
    }}
    placeholder="مثال: 110"
  />

  <button
    type="button"
    className="complete-step-btn"
    onClick={() => {
      if (!houseModelTrained) {
  setHousePrediction("⚠️ درّب النموذج أولًا قبل التوقع.");
  return;
}
      const area = Number(houseArea);

      if (!houseArea.trim() || area < 50 || area > 150) {
        setHousePrediction(
          "⚠️ أدخل مساحة صحيحة من 50 إلى 150 مترًا."
        );
        return;
      }

if (!houseModel) {
  setHousePrediction("⚠️ درّب النموذج أولًا قبل التوقع.");
  return;
}


const price =
  houseModel.slope * area + houseModel.intercept;

const roundedPrice = Number(price.toFixed(2));

setHousePrediction(
  `🏠 السعر المتوقع: ${roundedPrice} ألف وحدة نقدية`
);

setHousePredictionHistory((prev) => [
  ...prev,
  {
    area,
    price: roundedPrice,
  },
]);
    }}
  >
    🔍 توقّع سعر المنزل
  </button>


<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    const trainingData = [
      { area: 50, price: 100 },
      { area: 80, price: 160 },
      { area: 100, price: 200 },
      { area: 150, price: 300 },
    ];

    const count = trainingData.length;

    const meanArea =
      trainingData.reduce((sum, item) => sum + item.area, 0) / count;

    const meanPrice =
      trainingData.reduce((sum, item) => sum + item.price, 0) / count;

    const numerator = trainingData.reduce(
      (sum, item) =>
        sum + (item.area - meanArea) * (item.price - meanPrice),
      0
    );

    const denominator = trainingData.reduce(
      (sum, item) => sum + (item.area - meanArea) ** 2,
      0
    );

    const slope = numerator / denominator;
    const intercept = meanPrice - slope * meanArea;

    setHouseModel({
      slope,
      intercept,
    });

    setHouseModelTrained(true);
    setHousePrediction(null);
  }}
>
  🧠 تدريب النموذج
</button>

<button
  type="button"
  className="complete-step-btn"

onClick={() => {
  if (!houseModel) {
    setHouseEvaluation(null);
    setHouseMAE(null);
    return;
  }

  const testData = [
    { area: 60, actualPrice: 120 },
    { area: 120, actualPrice: 240 },
    { area: 140, actualPrice: 280 },
  ];

  const results = testData.map((item) => {
    const predictedPrice =
      houseModel.slope * item.area + houseModel.intercept;

    return {
      area: item.area,
      actualPrice: item.actualPrice,
      predictedPrice: Number(predictedPrice.toFixed(2)),
      error: Number(
        Math.abs(item.actualPrice - predictedPrice).toFixed(2)
      ),
    };
  });

  const mae =
    results.reduce((sum, item) => sum + item.error, 0) /
    results.length;

setHouseEvaluation({
  ...results[1],
  testArea: results[1].area,
});
  setHouseMAE(Number(mae.toFixed(2)));
}}
>
  📊 تقييم النموذج
</button>


<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    setHouseArea("110");
    setHousePrediction(null);
    setHouseModelTrained(false);
    setHousePredictionHistory([]);
    setHouseModel(null);
    setHouseEvaluation(null);
    setHouseMAE(null);
    setHouseQuizAnswer("");
    setMessage("🔄 تمت إعادة ضبط التجربة. يمكنك البدء من جديد!");
  }}
>
  🔄 إعادة ضبط التجربة
</button>

{houseEvaluation && (
  <div className="lesson-card">
    <h4>📊 نتائج تقييم النموذج</h4>

    <p>🏠 مساحة الاختبار: {houseEvaluation?.testArea ?? "غير متاح"} م²</p>

    <p>
      💰 السعر الافتراضي المعروف: {houseEvaluation.actualPrice} ألف وحدة نقدية
    </p>

    <p>
      🤖 السعر المتوقع: {houseEvaluation.predictedPrice} ألف وحدة نقدية
    </p>

    <p>
      📏 مقدار الخطأ: {houseEvaluation.error} ألف وحدة نقدية
    </p>

<p className="lesson-success">
  {houseEvaluation.predictedPrice > houseEvaluation.actualPrice
    ? "📈 النموذج بالغ في تقدير السعر؛ التوقع أعلى من السعر المعروف."
    : houseEvaluation.predictedPrice < houseEvaluation.actualPrice
    ? "📉 النموذج قلّل من تقدير السعر؛ التوقع أقل من السعر المعروف."
    : "✅ النموذج توقّع السعر المعروف بدقة في هذا الاختبار."}
</p>

<p>
  📊 متوسط الخطأ المطلق (MAE):{" "}
  {houseMAE !== null ? houseMAE.toFixed(2) : "لم يتم التقييم بعد"} ألف وحدة نقدية
</p>

{houseMAE !== null && (
  <p className="lesson-success">
    {houseMAE === 0
      ? "✅ النموذج طابق القيم الافتراضية في أمثلة الاختبار."
      : houseMAE <= 5
      ? "ℹ️ متوسط الخطأ صغير وفق المعيار التعليمي المستخدم هنا."
      : "📌 متوسط الخطأ أكبر من الحد التعليمي المحدد؛ راجع بيانات النموذج."}
  </p>
)}

{houseMAE !== null && (
  <div style={{ margin: "12px 0" }}>
    <p>
      🎯 مستوى الخطأ:{" "}
      {houseMAE === 0
        ? "ممتاز — لا يوجد خطأ في أمثلة الاختبار"
        : houseMAE <= 5
        ? "منخفض — وفق المعيار التعليمي"
        : "مرتفع — النموذج يحتاج إلى مراجعة"}
    </p>

    <div
      style={{
        width: "100%",
        height: "12px",
        background: "#e5e7eb",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${Math.min((houseMAE / 20) * 100, 100)}%`,
          height: "100%",
          background:
            houseMAE === 0
              ? "#16a34a"
              : houseMAE <= 5
              ? "#eab308"
              : "#dc2626",
          borderRadius: "8px",
          transition: "width 0.4s ease",
        }}
      />
    </div>

    <small>كلما قلّ طول الشريط، كان متوسط الخطأ أقل.</small>
  </div>
)}

    <p className="lesson-success">
      {houseEvaluation.error === 0
        ? "✅ التوقع مطابق للقيمة الافتراضية في هذا الاختبار."
        : "ℹ️ يعرض هذا الرقم الفرق بين التوقع والقيمة الافتراضية."}
    </p>

<div style={{ marginTop: "20px" }}>
  <h4>📈 مقارنة الأسعار</h4>

  {[
    {
      label: "السعر المعروف",
      value: houseEvaluation.actualPrice,
    },
    {
      label: "توقع النموذج",
      value: houseEvaluation.predictedPrice,
    },
  ].map((item) => (
    <div key={item.label} style={{ marginBottom: "14px" }}>
      <p style={{ marginBottom: "6px" }}>
        {item.label}: {item.value} ألف وحدة نقدية
      </p>

      <div
        style={{
          width: "100%",
          height: "18px",
          background: "#e5e7eb",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.max(
              0,
              Math.min(
                100,
                (item.value /
                  Math.max(
                    houseEvaluation.actualPrice,
                    houseEvaluation.predictedPrice,
                    1
                  )) *
                  100
              )
            )}%`,
            height: "100%",
            background:
              item.label === "السعر المعروف" ? "#00C8FF" : "#4F8CFF",
            borderRadius: "8px",
            transition: "width 0.4s ease",
          }}
        />
      </div>
    </div>
  ))}
</div>

  </div>
)}

{houseModelTrained && (
  <p className="lesson-success">
    ✅ اكتمل التدريب التعليمي!
    النموذج المبسط جاهز للتجربة.
  </p>
)}

  {housePrediction && (
    <p className="lesson-success">
      {housePrediction}
    </p>
  )}
</div>
{housePredictionHistory.length > 0 && (
  <div className="lesson-card">
    <h3>🧾 سجل التوقعات السابقة</h3>

    <table>
      <thead>
        <tr>
          <th>مساحة المنزل (م²)</th>
          <th>السعر المتوقع</th>
        </tr>
      </thead>

      <tbody>
        {housePredictionHistory.map((item, index) => (
          <tr key={`${item.area}-${index}`}>
            <td>{item.area}</td>
            <td>{item.price} ألف وحدة نقدية</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
    </div>

    <div className="lesson-card">
      <h3>🧠 اختبر فهمك</h3>
      <p>
        ما الخطوة المهمة بعد تدريب نموذج الذكاء الاصطناعي؟
      </p>
      <ul>
        <li>أ) حذف بيانات التدريب فورًا.</li>
        <li>ب) تقييم النموذج واختباره على بيانات مناسبة.</li>
        <li>ج) تغيير لون صفحة الويب.</li>
      </ul>
    </div>

<div className="lesson-card">
  <h3>🎯 اختبر توقعك بنفسك</h3>

  <p>
    النموذج تعلّم من بياناتنا أن السعر الافتراضي يساوي
    مساحة المنزل × 2.
    فما السعر المتوقع لمنزل مساحته 90 مترًا مربعًا؟
  </p>

  {[
    { value: "100", label: "100 ألف وحدة نقدية" },
    { value: "180", label: "180 ألف وحدة نقدية" },
    { value: "200", label: "200 ألف وحدة نقدية" },
  ].map((option) => (
    <button
      key={option.value}
      type="button"
      className="complete-step-btn"

onClick={() => {
  setHouseQuizAnswer(option.value);
  setHouseQuizCompleted(option.value === "180");
}}
    >
      {option.label}
    </button>
  ))}

  {houseQuizAnswer !== "" && (
    <p className="lesson-success">
      {houseQuizAnswer === "180"
        ? "🎉 إجابة صحيحة! 90 × 2 = 180 ألف وحدة نقدية."
        : "💡 حاول مرة أخرى: اضرب مساحة المنزل في 2."}
    </p>
  )}
</div>

    {/* اختبار AI Project الذكي */}
    <div className="lesson-card">
      <h3>🧠 اختبار AI Project الذكي</h3>
      <p>
        اختبر فهمك لبناء مشاريع الذكاء الاصطناعي
        وتدريب النماذج وتقييمها.
      </p>

      <button
        type="button"
        className="complete-step-btn"
        onClick={startAssessment}
      >
        🚀 ابدأ الاختبار
      </button>
    </div>

    {showAssessment && (
      <div className="assessment-questions">
        {assessmentQuestions.map((question, index) => (
          <div key={question.id} className="lesson-explanation">
            <h4>
              السؤال {index + 1}: {question.question}
            </h4>

            {question.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                type="button"
                className="complete-step-btn"
                disabled={assessmentResult !== null}
                onClick={() =>
                  selectAssessmentAnswer(question.id, optionIndex)
                }
              >
                {assessmentAnswers[question.id] === optionIndex
                  ? "✅ "
                  : ""}
                {option}
              </button>
            ))}

            {assessmentResult && (
              <p className="lesson-success">
                {assessmentAnswers[question.id] === question.correctAnswer
                  ? "✅ إجابة صحيحة!"
                  : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
                <br />
                💡 {question.explanation}
              </p>
            )}
          </div>
        ))}

        {!assessmentResult && (
          <button
            type="button"
            className="complete-step-btn"
            onClick={submitAssessment}
          >
            📝 تسليم الاختبار
          </button>
        )}

        {assessmentResult && (
          <div className="lesson-card">
            <h3>📊 نتيجتك في الاختبار</h3>
            <h2>{assessmentResult.percentage}%</h2>
            <p>
              الإجابات الصحيحة: {assessmentResult.correctCount}
              {" "}من{" "}
              {assessmentResult.totalQuestions}
            </p>
            <h3>
              {assessmentResult.passed
                ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
                : "💡 حاول مرة أخرى وراجع الدرس."}
            </h3>
            <button
              type="button"
              className="complete-step-btn"
              onClick={startAssessment}
            >
              🔄 إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    )}


<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    if (!houseQuizCompleted) {
      setMessage(
        "💡 أجب إجابة صحيحة في اختبار توقع سعر المنزل قبل إنهاء المشروع."
      );
      return;
    }

setProgressByCareer((prev) => ({
  ...prev,
  ai: prev.ai.includes(7)
    ? prev.ai
    : [...prev.ai, 7]
}));
    setMessage("🎉 أحسنت! أنهيت مشروع الذكاء الاصطناعي.");
  }}
>
  ✅ أنهيت المشروع
</button>

{progressByCareer.ai.includes(7) && (
    <div>
    <p className="lesson-success">
      🏆 مبروك! أنهيت المرحلة الثامنة والأخيرة
      في مسار الذكاء الاصطناعي.
    </p>

    <button
      type="button"
      className="next-step-btn"
      onClick={() => {
setActiveStep(null);
        setMessage("🗺️ رجعت إلى خريطة مسار الذكاء الاصطناعي.");
      }}
    >
      🗺️ العودة إلى خريطة المسار
    </button>
  </div>
)}
  </section>
)}

{/* ==========================================
    CSS LESSON
========================================== */}

{selectedCareer?.key === "web" && activeStep === 1 && (
  <section className="lesson-section">

    <h2 className="section-title">
      🎨 مرحلة CSS
    </h2>

    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
        في هذه المرحلة ستتعلم أساسيات CSS وكيفية تنسيق صفحات الويب
        وجعلها أكثر جمالًا وتنظيمًا واحترافية.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

      <ul>
        <li>ما هي CSS وكيف تعمل</li>
        <li>Selectors واختيار عناصر HTML</li>
        <li>الألوان والخطوط والنصوص</li>
        <li>المسافات والحدود والخلفيات</li>
        <li>Flexbox و Grid</li>
        <li>تصميم صفحات متجاوبة Responsive Design</li>
</ul>

<div className="css-editor">
  <h3>💻 جرّب CSS بنفسك</h3>

  <textarea
    value={cssCode}
    onChange={(e) => setCssCode(e.target.value)}
    rows="10"
  />
<button
  type="button"
  onClick={() => setPreviewCss(cssCode)}
>
  ▶️ تشغيل CSS
</button>

<button
  type="button"
  onClick={checkCssSolution}
>
  🔍 تحقق من الحل
</button>

<button
  type="button"
  onClick={resetCssCode}
>
  🔄 إعادة الكود الافتراضي
</button>
{cssCheckMessage && (
  <p className="css-check-message">
    {cssCheckMessage}
  </p>
)}
{cssChallengeCompleted && (
  <p>🏆 تم إكمال تحدي CSS بنجاح!</p>
)}
  <div className="css-preview">
    <h4>👀 النتيجة</h4>

    <div
      dangerouslySetInnerHTML={{
        __html: `
          <style>${previewCss}</style>
          <h1>مرحبًا بك في Masar AI</h1>
          <p>هذه تجربة CSS مباشرة.</p>
        `,
      }}
    />
  </div>

</div>

<div className="lesson-practice">
  <strong>
{selectedCareer.lessons.CSS.task.title}
  </strong>

  <p>
{selectedCareer.lessons.CSS.task.description}
  </p>
  <div className="task-challenge">

  <h4>🧩 نفّذ المهمة</h4>

  <p>
    حاول تنفيذ المهمة بنفسك أولًا، ثم استخدم المثال العملي للمراجعة.
  </p>

  <button
    type="button"
    className="complete-task-btn"
    onClick={() => {
      setMessage("🎯 أحسنت! تم تسجيل تنفيذ المهمة العملية.");
    }}
  >
    ✅ أنجزت المهمة
  </button>

</div>
    <div className="lesson-code">

    <strong>💻 مثال عملي - CSS</strong>

    <button
      type="button"
      className="copy-code-btn"
      onClick={() => {

        navigator.clipboard.writeText(
`body {
  background-color: #f5f7fa;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
}

p {
  color: #4b5563;
}`
        );

        setCopied(true);

        setMessage("📋 تم نسخ كود CSS بنجاح!");

        setTimeout(() => {
          setCopied(false);
        }, 2000);

      }}
    >
      {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
    </button>

    <pre>
{`body {
  background-color: #f5f7fa;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2563eb;
}

p {
  color: #4b5563;
}`}
    </pre>

  </div>

</div>

<button
  type="button"
  className="complete-step-btn"
onClick={() => {

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(1)
    ? prev.web
    : [...prev.web, 1]
}));
  setCssChallengeCompleted(true);

  setMessage(
    "🎉 تم إكمال مرحلة CSS بنجاح!"
  );

}}
>
  ✅ أنهيت المرحلة
</button>

{progressByCareer.web.includes(1) && (

  <button
    type="button"
    className="next-step-btn"
    onClick={() => {

      setActiveStep(2);

      setMessage(
        "🚀 انتقلت إلى مرحلة JavaScript"
      );

    }}
  >
    المرحلة التالية ➡️
  </button>

)}

</div>
<div className="lesson-explanation">

  <h3>🎨 شرح: ما هي CSS؟</h3>

  <p>
    CSS اختصار لـ <strong>Cascading Style Sheets</strong>،
    وهي اللغة المسؤولة عن تصميم وتنسيق صفحات الويب.
  </p>

  <p>
    باستخدام CSS نستطيع التحكم في شكل العناصر مثل:
    الألوان، الخطوط، الأحجام، المسافات، الخلفيات،
    وترتيب العناصر داخل الصفحة.
  </p>

  <h4>🏗️ مثال بسيط</h4>

  <pre>
{`<h1>مرحبًا بك في Masar AI</h1>

<style>
  h1 {
    color: blue;
    font-size: 32px;
  }
</style>`}
  </pre>

  <p>
    في المثال السابق استخدمنا CSS لتغيير لون العنوان
    وحجم الخط.
  </p>

  <h4>🔗 العلاقة بين HTML و CSS</h4>

  <p>
    HTML مسؤولة عن بناء هيكل الصفحة،
    بينما CSS مسؤولة عن شكل وتصميم هذا الهيكل.
  </p>

  <p>
    💡 ببساطة:
    <strong>HTML تبني الصفحة، وCSS تجعلها جميلة ومنظمة.</strong>
  </p>
</div>

<div className="lesson-explanation">

  <h3>🎯 شرح: CSS Selectors</h3>

  <p>
    الـ <strong>Selectors</strong> هي الطريقة التي نستخدمها
    لاختيار عناصر HTML التي نريد تطبيق CSS عليها.
  </p>

  <h4>🏷️ 1. اختيار العنصر Element Selector</h4>

  <p>
    يمكن اختيار عنصر HTML مباشرة باستخدام اسم العنصر.
  </p>

  <pre>
{`h1 {
  color: blue;
}

p {
  color: gray;
}`}
  </pre>

  <p>
    في المثال السابق سيتم تطبيق التنسيق على جميع عناصر
    <strong>h1</strong> وجميع عناصر <strong>p</strong>.
  </p>

  <h4>🔵 2. اختيار class</h4>

  <p>
    نستخدم النقطة <strong>.</strong> قبل اسم الـ class.
  </p>

  <pre>
{`.title {
  color: blue;
  font-size: 32px;
}`}
  </pre>

  <p>
    ويمكن استخدام نفس الـ class مع أكثر من عنصر.
  </p>

  <h4>🆔 3. اختيار id</h4>

  <p>
    نستخدم علامة <strong>#</strong> قبل اسم الـ id.
  </p>

  <pre>
{`#main-title {
  color: green;
}`}
  </pre>

  <p>
    الـ id يستخدم عادة لتحديد عنصر معين داخل الصفحة.
  </p>

  <h4>⭐ 4. Universal Selector</h4>

  <p>
    العلامة <strong>*</strong> تختار جميع عناصر الصفحة.
  </p>

  <pre>
{`* {
  box-sizing: border-box;
}`}
  </pre>

  <h4>🔗 5. Group Selector</h4>

  <p>
    يمكن تطبيق نفس التنسيق على أكثر من عنصر في نفس الوقت.
  </p>

  <pre>
{`h1,
h2,
p {
  font-family: Arial, sans-serif;
}`}
  </pre>

  <p>
    💡 فهم الـ Selectors هو أساس كتابة CSS، لأنها تحدد
    بالضبط العناصر التي سيطبق عليها التنسيق.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎨 شرح: الألوان في CSS</h3>

  <p>
    CSS توفر عدة طرق لتحديد ألوان العناصر، ويمكن استخدامها
    مع النصوص والخلفيات والحدود وغيرها.
  </p>

  <h4>🔤 1. أسماء الألوان</h4>

  <p>
    يمكن استخدام أسماء الألوان مباشرة.
  </p>

  <pre>
{`h1 {
  color: blue;
}

p {
  color: red;
}`}
  </pre>

  <h4>🔢 2. نظام HEX</h4>

  <p>
    يمكن كتابة اللون باستخدام قيمة HEX مكونة من ستة أحرف
    أو أرقام بعد علامة <strong>#</strong>.
  </p>

  <pre>
{`h1 {
  color: #2563eb;
}

p {
  color: #333333;
}`}
  </pre>

  <h4>🌈 3. نظام RGB</h4>

  <p>
    يمكن تحديد اللون باستخدام قيم الأحمر والأخضر والأزرق.
  </p>

  <pre>
{`h1 {
  color: rgb(37, 99, 235);
}`}
  </pre>

  <h4>🫥 4. نظام RGBA</h4>

  <p>
    RGBA يشبه RGB، لكنه يضيف قيمة للتحكم في شفافية اللون.
  </p>

  <pre>
{`div {
  background-color: rgba(37, 99, 235, 0.5);
}`}
  </pre>

  <h4>🖌️ 5. لون الخلفية</h4>

  <p>
    نستخدم الخاصية <strong>background-color</strong>
    لتحديد لون خلفية العنصر.
  </p>

  <pre>
{`body {
  background-color: #f5f7fa;
}

.card {
  background-color: white;
}`}
  </pre>

  <p>
    💡 اختيار الألوان بشكل منظم يساعد على بناء واجهة واضحة
    ومريحة للمستخدم.
  </p>

</div>
<div className="lesson-explanation">

  <h3>✍️ شرح: النصوص والخطوط في CSS</h3>

  <p>
    CSS توفر مجموعة كبيرة من الخصائص للتحكم في شكل النصوص
    والخطوط داخل الصفحة.
  </p>

  <h4>🔤 نوع الخط</h4>

  <pre>
{`body {
  font-family: Arial, sans-serif;
}`}
  </pre>

  <h4>📏 حجم الخط</h4>

  <pre>
{`h1 {
  font-size: 32px;
}`}
  </pre>

  <h4>⚖️ سمك الخط</h4>

  <pre>
{`p {
  font-weight: bold;
}`}
  </pre>

  <h4>📐 محاذاة النص</h4>

  <pre>
{`h1 {
  text-align: center;
}`}
  </pre>

  <h4>📏 ارتفاع السطر</h4>

  <pre>
{`p {
  line-height: 1.8;
}`}
  </pre>

  <p>
    💡 التحكم في الخطوط والنصوص من أهم أساسيات تصميم واجهات
    المستخدم باستخدام CSS.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📦 شرح: Box Model في CSS</h3>

  <p>
    كل عنصر HTML يمكن اعتباره صندوقًا، وCSS توفر لنا التحكم
    في هذا الصندوق من خلال Box Model.
  </p>

  <h4>🧱 مكونات Box Model</h4>

  <p>
    يتكون الصندوق من:
    <strong>Content</strong> ثم <strong>Padding</strong>
    ثم <strong>Border</strong> ثم <strong>Margin</strong>.
  </p>

  <pre>
{`.card {
  width: 300px;

  padding: 20px;

  border: 2px solid #2563eb;

  margin: 30px;
}`}
  </pre>

  <h4>📌 Padding</h4>

  <p>
    المسافة بين المحتوى وحدود العنصر.
  </p>

  <h4>📌 Border</h4>

  <p>
    الحدود المحيطة بالعنصر.
  </p>

  <h4>📌 Margin</h4>

  <p>
    المسافة الخارجية بين العنصر والعناصر الأخرى.
  </p>

  <p>
    💡 فهم Box Model ضروري جدًا لأن معظم تصميمات CSS
    تعتمد عليه.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📐 شرح: width و height</h3>

  <p>
    يمكن استخدام CSS لتحديد عرض وارتفاع العناصر.
  </p>

  <h4>↔️ width</h4>

  <pre>
{`.card {
  width: 300px;
}`}
  </pre>

  <h4>↕️ height</h4>

  <pre>
{`.card {
  height: 200px;
}`}
  </pre>

  <h4>📊 استخدام النسبة المئوية</h4>

  <pre>
{`.container {
  width: 80%;
}`}
  </pre>

  <h4>🖥️ استخدام max-width</h4>

  <p>
    تساعد <strong>max-width</strong> في منع العنصر من أن يصبح
    أعرض من القيمة المحددة.
  </p>

  <pre>
{`.container {
  width: 100%;
  max-width: 1200px;
}`}
  </pre>

  <p>
    💡 استخدام النسب وmax-width مهم جدًا عند بناء
    تصميمات Responsive.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🖼️ شرح: Background في CSS</h3>

  <p>
    يمكن التحكم في خلفية العناصر باستخدام مجموعة من خصائص CSS.
  </p>

  <h4>🎨 لون الخلفية</h4>

  <pre>
{`.card {
  background-color: #ffffff;
}`}
  </pre>

  <h4>🖼️ صورة الخلفية</h4>

  <pre>
{`.hero {
  background-image: url("hero.jpg");
}`}
  </pre>

  <h4>🔄 تكرار الصورة</h4>

  <pre>
{`.hero {
  background-repeat: no-repeat;
}`}
  </pre>

  <h4>📍 موضع الصورة</h4>

  <pre>
{`.hero {
  background-position: center;
}`}
  </pre>

  <h4>📐 حجم الصورة</h4>

  <pre>
{`.hero {
  background-size: cover;
}`}
  </pre>

  <p>
    💡 يمكن دمج هذه الخصائص لإنشاء خلفيات احترافية
    للأقسام والكروت والصفحات.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🔲 شرح: Border في CSS</h3>

  <p>
    نستخدم خاصية <strong>border</strong> لإضافة حدود حول العناصر.
  </p>

  <h4>🧱 حدود بسيطة</h4>

  <pre>
{`.card {
  border: 2px solid #2563eb;
}`}
  </pre>

  <h4>📏 سمك الحدود</h4>

  <pre>
{`.card {
  border-width: 3px;
}`}
  </pre>

  <h4>🎨 لون الحدود</h4>

  <pre>
{`.card {
  border-color: #2563eb;
}`}
  </pre>

  <h4>〰️ شكل الحدود</h4>

  <pre>
{`.card {
  border-style: solid;
}`}
  </pre>

  <p>
    💡 يمكن دمج السمك والنوع واللون في سطر واحد باستخدام
    الاختصار <strong>border</strong>.
  </p>

</div>


<div className="lesson-explanation">

  <h3>⭕ شرح: Border Radius</h3>

  <p>
    خاصية <strong>border-radius</strong> تستخدم لتدوير زوايا العناصر.
  </p>

  <h4>🔵 زوايا دائرية بسيطة</h4>

  <pre>
{`.card {
  border-radius: 10px;
}`}
  </pre>

  <h4>⚪ جعل العنصر دائريًا</h4>

  <pre>
{`.profile-image {
  border-radius: 50%;
}`}
  </pre>

  <h4>🎯 تحديد كل زاوية</h4>

  <pre>
{`.card {
  border-radius:
    10px
    20px
    10px
    20px;
}`}
  </pre>

  <p>
    💡 Border Radius تستخدم كثيرًا في تصميم الكروت والأزرار
    والصور وواجهات التطبيقات الحديثة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🌑 شرح: Box Shadow</h3>

  <p>
    خاصية <strong>box-shadow</strong> تضيف ظلًا حول العنصر،
    مما يساعد على إعطاء التصميم عمقًا بصريًا.
  </p>

  <h4>✨ ظل بسيط</h4>

  <pre>
{`.card {
  box-shadow:
    0 4px 10px
    rgba(0, 0, 0, 0.15);
}`}
  </pre>

  <h4>📐 مكونات الظل</h4>

  <p>
    القيم تحدد اتجاه الظل، مقدار التمويه، وحجمه،
    ويمكن أيضًا تحديد لون الظل.
  </p>

  <pre>
{`.card {
  box-shadow:
    0 8px 20px
    rgba(0, 0, 0, 0.2);
}`}
  </pre>

  <p>
    💡 Box Shadow مفيدة جدًا لإظهار الكروت والعناصر
    بشكل أكثر وضوحًا.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📍 شرح: Position في CSS</h3>

  <p>
    خاصية <strong>position</strong> تتحكم في طريقة تحديد
    مكان العنصر داخل الصفحة.
  </p>

  <h4>📌 static</h4>

  <p>
    وهي القيمة الافتراضية لمعظم العناصر.
  </p>

  <pre>
{`.box {
  position: static;
}`}
  </pre>

  <h4>📌 relative</h4>

  <p>
    تسمح بتحريك العنصر بالنسبة إلى مكانه الطبيعي.
  </p>

  <pre>
{`.box {
  position: relative;
  top: 10px;
  left: 20px;
}`}
  </pre>

  <h4>📌 absolute</h4>

  <p>
    تضع العنصر بالنسبة إلى أقرب عنصر أب لديه position مناسب.
  </p>

  <pre>
{`.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}`}
  </pre>

  <h4>📌 fixed</h4>

  <p>
    يجعل العنصر ثابتًا بالنسبة إلى نافذة المتصفح.
  </p>

  <pre>
{`.button {
  position: fixed;
  bottom: 20px;
  right: 20px;
}`}
  </pre>

  <p>
    💡 فهم Position مهم جدًا عند بناء القوائم المنسدلة
    والنوافذ والعناصر الثابتة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📚 شرح: Display في CSS</h3>

  <p>
    خاصية <strong>display</strong> تحدد طريقة ظهور العنصر
    وكيف يتعامل مع العناصر الموجودة حوله.
  </p>

  <h4>📦 block</h4>

  <p>
    العنصر يأخذ عرض السطر بالكامل ويبدأ في سطر جديد.
  </p>

  <pre>
{`.box {
  display: block;
}`}
  </pre>

  <h4>➡️ inline</h4>

  <p>
    العنصر يظهر داخل نفس السطر ولا يأخذ عرضًا كاملًا.
  </p>

  <pre>
{`.text {
  display: inline;
}`}
  </pre>

  <h4>🔲 inline-block</h4>

  <p>
    يجمع بين خصائص inline وإمكانية تحديد العرض والارتفاع.
  </p>

  <pre>
{`.button {
  display: inline-block;
  width: 150px;
}`}
  </pre>

  <h4>🚫 none</h4>

  <p>
    يخفي العنصر بالكامل من الصفحة.
  </p>

  <pre>
{`.hidden {
  display: none;
}`}
  </pre>

  <p>
    💡 فهم display مهم جدًا قبل الانتقال إلى Flexbox وGrid.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📐 شرح: Flexbox في CSS</h3>

  <p>
    Flexbox هو نظام تخطيط يساعدنا على ترتيب العناصر
    داخل الحاويات بطريقة مرنة وسهلة.
  </p>

  <h4>🚀 تفعيل Flexbox</h4>

  <pre>
{`.container {
  display: flex;
}`}
  </pre>

  <h4>↔️ الاتجاه</h4>

  <pre>
{`.container {
  display: flex;
  flex-direction: row;
}`}
  </pre>

  <p>
    ويمكن استخدام <strong>column</strong> لترتيب العناصر
    بشكل رأسي.
  </p>

  <h4>📏 المسافات</h4>

  <pre>
{`.container {
  display: flex;
  gap: 20px;
}`}
  </pre>

  <h4>🎯 المحاذاة</h4>

  <pre>
{`.container {
  display: flex;
  justify-content: center;
  align-items: center;
}`}
  </pre>

  <p>
    💡 Flexbox من أهم الأدوات المستخدمة في تصميم
    واجهات المواقع الحديثة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🧩 شرح: خصائص Flexbox المهمة</h3>

  <p>
    بعد تفعيل Flexbox يمكن استخدام مجموعة من الخصائص
    للتحكم في ترتيب العناصر ومحاذاتها.
  </p>

  <h4>↔️ justify-content</h4>

  <pre>
{`.container {
  display: flex;
  justify-content: space-between;
}`}
  </pre>

  <h4>↕️ align-items</h4>

  <pre>
{`.container {
  display: flex;
  align-items: center;
}`}
  </pre>

  <h4>🔄 flex-wrap</h4>

  <p>
    يسمح للعناصر بالانتقال إلى سطر جديد عندما لا توجد مساحة كافية.
  </p>

  <pre>
{`.container {
  display: flex;
  flex-wrap: wrap;
}`}
  </pre>

  <h4>📏 gap</h4>

  <pre>
{`.container {
  display: flex;
  gap: 16px;
}`}
  </pre>

  <p>
    💡 الجمع بين هذه الخصائص يسمح ببناء تخطيطات مرنة
    بدون الحاجة إلى حلول معقدة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔲 شرح: CSS Grid</h3>

  <p>
    CSS Grid هو نظام تخطيط يستخدم لإنشاء الصفوف والأعمدة
    وتنظيم العناصر في شبكة.
  </p>

  <h4>🚀 تفعيل Grid</h4>

  <pre>
{`.container {
  display: grid;
}`}
  </pre>

  <h4>📊 إنشاء أعمدة</h4>

  <pre>
{`.container {
  display: grid;
  grid-template-columns:
    repeat(3, 1fr);
}`}
  </pre>

  <h4>📏 المسافات</h4>

  <pre>
{`.container {
  display: grid;
  gap: 20px;
}`}
  </pre>

  <h4>🧩 مثال كامل</h4>

  <pre>
{`.cards {
  display: grid;

  grid-template-columns:
    repeat(3, 1fr);

  gap: 20px;
}`}
  </pre>

  <p>
    💡 Grid ممتاز لتصميم الكروت ولوحات التحكم
    والتخطيطات التي تعتمد على الصفوف والأعمدة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📱 شرح: Responsive Design</h3>

  <p>
    التصميم المتجاوب يعني أن الموقع يتكيف مع أحجام الشاشات
    المختلفة مثل الكمبيوتر والتابلت والموبايل.
  </p>

  <h4>📐 استخدام النسب</h4>

  <pre>
{`.container {
  width: 90%;
  max-width: 1200px;
  margin: auto;
}`}
  </pre>

  <h4>📱 Media Query</h4>

  <p>
    نستخدم <strong>@media</strong> لتطبيق CSS مختلفة
    حسب حجم الشاشة.
  </p>

  <pre>
{`@media (max-width: 768px) {

  .container {
    width: 100%;
  }

}`}
  </pre>

  <p>
    💡 Responsive Design أصبح أساسيًا لأن المستخدمين
    يدخلون المواقع من أجهزة وأحجام شاشات مختلفة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🎯 شرح: Pseudo-classes في CSS</h3>

  <p>
    Pseudo-classes تسمح بتطبيق تنسيق على العنصر
    عندما يكون في حالة معينة.
  </p>

  <h4>🖱️ hover</h4>

  <p>
    يستخدم عندما يمر المستخدم بالماوس فوق العنصر.
  </p>

  <pre>
{`button:hover {
  background-color: #2563eb;
  color: white;
}`}
  </pre>

  <h4>🎯 focus</h4>

  <p>
    يستخدم عندما يكون العنصر في حالة التركيز، مثل حقل الإدخال.
  </p>

  <pre>
{`input:focus {
  outline: 2px solid #2563eb;
}`}
  </pre>

  <h4>✅ checked</h4>

  <p>
    يستخدم مع العناصر التي يمكن تحديدها مثل checkbox.
  </p>

  <pre>
{`input:checked {
  accent-color: #2563eb;
}`}
  </pre>

  <p>
    💡 Pseudo-classes مهمة جدًا لإنشاء واجهات تفاعلية
    بدون الحاجة إلى JavaScript في بعض الحالات.
  </p>

</div>


<div className="lesson-explanation">

  <h3>✨ شرح: Pseudo-elements في CSS</h3>

  <p>
    Pseudo-elements تسمح لنا بتنسيق جزء معين من العنصر
    أو إضافة محتوى قبل أو بعده.
  </p>

  <h4>🔹 before</h4>

  <pre>
{`.title::before {
  content: "⭐";
}`}
  </pre>

  <h4>🔹 after</h4>

  <pre>
{`.title::after {
  content: "🚀";
}`}
  </pre>

  <h4>📝 first-letter</h4>

  <p>
    تستخدم لتنسيق أول حرف من النص.
  </p>

  <pre>
{`p::first-letter {
  font-size: 32px;
  font-weight: bold;
}`}
  </pre>

  <p>
    💡 يمكن استخدام Pseudo-elements لإضافة تفاصيل بصرية
    بدون إضافة عناصر HTML جديدة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🎬 شرح: Transitions في CSS</h3>

  <p>
    Transition تجعل تغييرات CSS أكثر سلاسة بدل الانتقال
    المفاجئ من حالة إلى أخرى.
  </p>

  <h4>🖱️ مثال على زر</h4>

  <pre>
{`button {
  background-color: #2563eb;
  color: white;
  transition: 0.3s;
}

button:hover {
  background-color: #1d4ed8;
}`}
  </pre>

  <h4>⏱️ تحديد مدة الانتقال</h4>

  <pre>
{`button {
  transition:
    background-color 0.3s ease;
}`}
  </pre>

  <h4>📦 أكثر من خاصية</h4>

  <pre>
{`.card {
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}`}
  </pre>

  <p>
    💡 Transitions تستخدم كثيرًا في الأزرار والكروت
    والقوائم والعناصر التفاعلية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🔄 شرح: Transform في CSS</h3>

  <p>
    خاصية <strong>transform</strong> تسمح لنا بتغيير شكل أو
    مكان العنصر مثل الدوران والتكبير والتحريك.
  </p>

  <h4>🔍 التكبير باستخدام scale</h4>

  <pre>
{`.card:hover {
  transform: scale(1.05);
}`}
  </pre>

  <h4>🔄 الدوران باستخدام rotate</h4>

  <pre>
{`.icon {
  transform: rotate(45deg);
}`}
  </pre>

  <h4>↔️ التحريك باستخدام translate</h4>

  <pre>
{`.box:hover {
  transform: translateY(-10px);
}`}
  </pre>

  <p>
    💡 Transform تستخدم كثيرًا مع Transitions لإنشاء
    تأثيرات وحركات جميلة في الواجهات.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📏 شرح: وحدات القياس في CSS</h3>

  <p>
    CSS تحتوي على وحدات مختلفة لتحديد الأحجام والمسافات
    مثل العرض والارتفاع وحجم الخط.
  </p>

  <h4>📌 px</h4>

  <p>
    وحدة ثابتة تستخدم لتحديد حجم دقيق.
  </p>

  <pre>
{`.box {
  width: 200px;
}`}
  </pre>

  <h4>📊 %</h4>

  <p>
    النسبة المئوية تعتمد على حجم العنصر الأب.
  </p>

  <pre>
{`.box {
  width: 50%;
}`}
  </pre>

  <h4>🔤 rem</h4>

  <p>
    تعتمد على حجم الخط الأساسي للصفحة.
  </p>

  <pre>
{`h1 {
  font-size: 2rem;
}`}
  </pre>

  <h4>📱 vh و vw</h4>

  <p>
    تستخدم vh بالنسبة لارتفاع الشاشة وvw بالنسبة لعرض الشاشة.
  </p>

  <pre>
{`.hero {
  width: 100vw;
  height: 100vh;
}`}
  </pre>

  <p>
    💡 اختيار الوحدة المناسبة يساعد على إنشاء تصميم
    مرن ومتجاوب.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🎨 شرح: Gradients في CSS</h3>

  <p>
    Gradients تسمح بإنشاء انتقال تدريجي بين لونين أو أكثر
    بدل استخدام لون واحد فقط.
  </p>

  <h4>➡️ Linear Gradient</h4>

  <pre>
{`.box {
  background:
    linear-gradient(
      90deg,
      #2563eb,
      #7c3aed
    );
}`}
  </pre>

  <h4>⭕ Radial Gradient</h4>

  <pre>
{`.box {
  background:
    radial-gradient(
      circle,
      #2563eb,
      #111827
    );
}`}
  </pre>

  <h4>🌈 أكثر من لون</h4>

  <pre>
{`.box {
  background:
    linear-gradient(
      90deg,
      #2563eb,
      #7c3aed,
      #ec4899
    );
}`}
  </pre>

  <p>
    💡 Gradients تستخدم كثيرًا في الخلفيات والأزرار
    والعناصر الحديثة في تصميم المواقع.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🧱 شرح: CSS Variables</h3>

  <p>
    CSS Variables تسمح لنا بتخزين القيم وإعادة استخدامها
    في أكثر من مكان داخل ملف CSS.
  </p>

  <h4>📦 إنشاء متغير</h4>

  <pre>
{`:root {
  --primary-color: #2563eb;
  --text-color: #111827;
}`}
  </pre>

  <h4>🎯 استخدام المتغير</h4>

  <pre>
{`.button {
  background-color: var(--primary-color);
  color: white;
}

.title {
  color: var(--text-color);
}`}
  </pre>

  <h4>🔄 تغيير القيمة</h4>

  <p>
    إذا احتجنا إلى تغيير اللون الأساسي للموقع،
    نستطيع تغيير قيمة المتغير بدل تعديل كل عنصر بشكل منفصل.
  </p>

  <pre>
{`:root {
  --primary-color: #00c8ff;
}`}
  </pre>

  <p>
    💡 CSS Variables تجعل تنظيم وتعديل تصميم المشاريع الكبيرة
    أسهل وأكثر احترافية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📦 شرح: Overflow في CSS</h3>

  <p>
    خاصية <strong>overflow</strong> تتحكم في المحتوى
    عندما يكون أكبر من حجم العنصر.
  </p>

  <h4>👀 visible</h4>

  <p>
    القيمة الافتراضية وتسمح للمحتوى بالخروج خارج العنصر.
  </p>

  <pre>
{`.box {
  overflow: visible;
}`}
  </pre>

  <h4>✂️ hidden</h4>

  <p>
    تخفي الجزء الذي يتجاوز حدود العنصر.
  </p>

  <pre>
{`.box {
  overflow: hidden;
}`}
  </pre>

  <h4>📜 auto</h4>

  <p>
    تضيف شريط تمرير عند الحاجة.
  </p>

  <pre>
{`.box {
  overflow: auto;
}`}
  </pre>

  <p>
    💡 Overflow مفيدة جدًا عند التعامل مع النصوص
    والصور والمحتوى الذي قد يتجاوز مساحة العنصر.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🌫️ شرح: Opacity في CSS</h3>

  <p>
    خاصية <strong>opacity</strong> تتحكم في درجة شفافية العنصر.
  </p>

  <h4>💯 عنصر ظاهر بالكامل</h4>

  <pre>
{`.box {
  opacity: 1;
}`}
  </pre>

  <h4>🌫️ عنصر شفاف جزئيًا</h4>

  <pre>
{`.box {
  opacity: 0.5;
}`}
  </pre>

  <h4>👻 إخفاء العنصر بصريًا</h4>

  <pre>
{`.box {
  opacity: 0;
}`}
  </pre>

  <p>
    💡 يمكن استخدام Opacity لإنشاء تأثيرات بصرية
    جميلة مع Hover وTransitions.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🖱️ شرح: Cursor في CSS</h3>

  <p>
    خاصية <strong>cursor</strong> تحدد شكل مؤشر الماوس
    عندما يمر فوق العنصر.
  </p>

  <h4>👆 pointer</h4>

  <p>
    تستخدم غالبًا مع الأزرار والعناصر القابلة للنقر.
  </p>

  <pre>
{`.button {
  cursor: pointer;
}`}
  </pre>

  <h4>🚫 not-allowed</h4>

  <p>
    توضح أن العنصر غير متاح للاستخدام.
  </p>

  <pre>
{`.disabled {
  cursor: not-allowed;
}`}
  </pre>

  <h4>⌨️ text</h4>

  <p>
    تظهر شكل المؤشر الخاص بتحديد النص.
  </p>

  <pre>
{`.text {
  cursor: text;
}`}
  </pre>

  <p>
    💡 اختيار Cursor مناسب يساعد المستخدم على فهم
    العناصر التي يمكن التفاعل معها.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🖼️ شرح: Object-fit في CSS</h3>

  <p>
    خاصية <strong>object-fit</strong> تتحكم في طريقة
    عرض الصور أو الفيديو داخل مساحة محددة.
  </p>

  <h4>📦 cover</h4>

  <p>
    تجعل الصورة تغطي المساحة بالكامل مع الحفاظ على أبعادها.
  </p>

  <pre>
{`.image {
  width: 300px;
  height: 200px;
  object-fit: cover;
}`}
  </pre>

  <h4>🖼️ contain</h4>

  <p>
    تعرض الصورة بالكامل داخل المساحة المحددة.
  </p>

  <pre>
{`.image {
  width: 300px;
  height: 200px;
  object-fit: contain;
}`}
  </pre>

  <h4>🎯 مثال عملي</h4>

  <pre>
{`.card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 12px;
}`}
  </pre>

  <p>
    💡 Object-fit مهمة جدًا عند تصميم كروت المنتجات
    والمشاريع والصور داخل المواقع.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📚 شرح: z-index في CSS</h3>

  <p>
    خاصية <strong>z-index</strong> تتحكم في ترتيب العناصر
    عندما تتداخل مع بعضها.
  </p>

  <h4>🔢 تحديد ترتيب العنصر</h4>

  <pre>
{`.box {
  position: relative;
  z-index: 2;
}`}
  </pre>

  <h4>📌 مثال</h4>

  <pre>
{`.box-one {
  position: relative;
  z-index: 1;
}

.box-two {
  position: relative;
  z-index: 2;
}`}
  </pre>

  <p>
    في المثال السابق سيكون العنصر الذي يمتلك
    <strong>z-index: 2</strong> فوق العنصر الذي يمتلك
    <strong>z-index: 1</strong> عند التداخل.
  </p>

  <p>
    💡 z-index مفيدة جدًا في القوائم المنسدلة
    والنوافذ والعناصر المتداخلة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎯 شرح: Object-position في CSS</h3>

  <p>
    خاصية <strong>object-position</strong> تحدد مكان ظهور
    الصورة داخل المساحة المخصصة لها.
  </p>

  <h4>🖼️ وضع الصورة في المنتصف</h4>

  <pre>
{`.image {
  width: 300px;
  height: 200px;
  object-fit: cover;
  object-position: center;
}`}
  </pre>

  <h4>⬆️ التركيز على الجزء العلوي</h4>

  <pre>
{`.image {
  object-fit: cover;
  object-position: top;
}`}
  </pre>

  <h4>➡️ التركيز على اليمين</h4>

  <pre>
{`.image {
  object-fit: cover;
  object-position: right;
}`}
  </pre>

  <p>
    💡 Object-position مفيدة عندما نستخدم
    <strong>object-fit: cover</strong> ونريد التحكم في الجزء
    الظاهر من الصورة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎨 شرح: Filter في CSS</h3>

  <p>
    خاصية <strong>filter</strong> تسمح بإضافة تأثيرات بصرية
    على الصور والعناصر.
  </p>

  <h4>🌑 Grayscale</h4>

  <pre>
{`.image {
  filter: grayscale(100%);
}`}
  </pre>

  <h4>☀️ Brightness</h4>

  <pre>
{`.image {
  filter: brightness(0.7);
}`}
  </pre>

  <h4>🌫️ Blur</h4>

  <pre>
{`.image {
  filter: blur(3px);
}`}
  </pre>

  <h4>🎯 أكثر من تأثير</h4>

  <pre>
{`.image {
  filter:
    grayscale(50%)
    brightness(0.9);
}`}
  </pre>

  <p>
    💡 Filter تستخدم كثيرًا في تصميم الصور
    والتأثيرات البصرية الحديثة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🧮 شرح: calc() في CSS</h3>

  <p>
    الدالة <strong>calc()</strong> تسمح بإجراء عمليات حسابية
    داخل قيم CSS.
  </p>

  <h4>📏 الجمع</h4>

  <pre>
{`.container {
  width: calc(100% - 40px);
}`}
  </pre>

  <h4>📐 الجمع بين الوحدات</h4>

  <pre>
{`.box {
  width: calc(100vw - 100px);
}`}
  </pre>

  <h4>📦 مثال عملي</h4>

  <pre>
{`.sidebar {
  width: 250px;
}

.content {
  width: calc(100% - 250px);
}`}
  </pre>

  <p>
    💡 calc() مفيدة جدًا عندما نحتاج إلى إنشاء
    أحجام مرنة تجمع بين النسب والوحدات الثابتة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📏 شرح: min-width و max-width</h3>

  <p>
    الخصائص <strong>min-width</strong> و
    <strong>max-width</strong> تساعدان في التحكم
    في الحد الأدنى والأقصى لعرض العنصر.
  </p>

  <h4>⬅️ min-width</h4>

  <p>
    تحدد أقل عرض يمكن أن يصل إليه العنصر.
  </p>

  <pre>
{`.box {
  min-width: 200px;
}`}
  </pre>

  <h4>➡️ max-width</h4>

  <p>
    تحدد أكبر عرض يمكن أن يصل إليه العنصر.
  </p>

  <pre>
{`.container {
  width: 100%;
  max-width: 1200px;
}`}
  </pre>

  <h4>🎯 مثال عملي</h4>

  <pre>
{`.card {
  width: 100%;
  max-width: 400px;
  min-width: 250px;
}`}
  </pre>

  <p>
    💡 هذه الخصائص مهمة جدًا عند إنشاء تصميم
    متجاوب مع أحجام الشاشات المختلفة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📐 شرح: min-height و max-height</h3>

  <p>
    تستخدم هذه الخصائص للتحكم في الحد الأدنى
    والأقصى لارتفاع العنصر.
  </p>

  <h4>⬆️ min-height</h4>

  <pre>
{`.card {
  min-height: 200px;
}`}
  </pre>

  <h4>⬇️ max-height</h4>

  <pre>
{`.card {
  max-height: 400px;
}`}
  </pre>

  <h4>📦 مع Overflow</h4>

  <pre>
{`.description {
  max-height: 150px;
  overflow: auto;
}`}
  </pre>

  <p>
    💡 الجمع بين max-height وoverflow مفيد جدًا
    عندما يكون لدينا محتوى طويل داخل مساحة محددة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📝 شرح: محاذاة النص وارتفاع السطر</h3>

  <p>
    CSS توفر خصائص مهمة للتحكم في شكل النص
    والمسافات بين أسطره.
  </p>

  <h4>⬅️ text-align</h4>

  <pre>
{`.title {
  text-align: center;
}`}
  </pre>

  <p>
    يمكن استخدام left أو right أو center
    لتحديد محاذاة النص.
  </p>

  <h4>📏 line-height</h4>

  <p>
    تحدد المسافة بين أسطر النص.
  </p>

  <pre>
{`.description {
  line-height: 1.8;
}`}
  </pre>

  <h4>🎯 مثال</h4>

  <pre>
{`.article {
  text-align: right;
  line-height: 1.8;
}`}
  </pre>

  <p>
    💡 line-height مهمة جدًا لجعل النصوص العربية
    والإنجليزية أكثر راحة في القراءة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🔤 شرح: سمك الخط والمسافات بين الحروف</h3>

  <p>
    يمكن التحكم في سمك الخط والمسافة بين الحروف
    باستخدام خصائص CSS.
  </p>

  <h4>💪 font-weight</h4>

  <pre>
{`.title {
  font-weight: 700;
}`}
  </pre>

  <p>
    القيمة 400 تكون عادةً للخط العادي،
    بينما القيم الأعلى تجعل الخط أكثر سمكًا.
  </p>

  <h4>↔️ letter-spacing</h4>

  <pre>
{`.title {
  letter-spacing: 1px;
}`}
  </pre>

  <p>
    تستخدم للتحكم في المسافة بين الحروف.
  </p>

  <h4>🎯 مثال كامل</h4>

  <pre>
{`.title {
  font-weight: 700;
  letter-spacing: 0.5px;
}`}
  </pre>

  <p>
    💡 التحكم في خصائص الخط يساعد على إنشاء
    واجهات أكثر وضوحًا واحترافية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>✏️ شرح: تنسيق النصوص في CSS</h3>

  <p>
    يمكننا التحكم في شكل النص باستخدام خصائص مثل
    <strong>text-decoration</strong> و
    <strong>text-transform</strong>.
  </p>

  <h4>🔗 text-decoration</h4>

  <p>
    تستخدم لإضافة أو إزالة خطوط من النص.
  </p>

  <pre>
{`a {
  text-decoration: none;
}`}
  </pre>

  <p>
    ويمكن استخدامها لإضافة خط أسفل النص.
  </p>

  <pre>
{`.title {
  text-decoration: underline;
}`}
  </pre>

  <h4>🔤 text-transform</h4>

  <pre>
{`.title {
  text-transform: uppercase;
}`}
  </pre>

  <p>
    💡 هذه الخصائص مفيدة للتحكم في شكل العناوين
    والروابط والنصوص داخل الواجهة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📝 شرح: التحكم في التفاف النص</h3>

  <p>
    عندما يكون لدينا نص طويل، يمكن التحكم في طريقة
    التفافه داخل العنصر باستخدام CSS.
  </p>

  <h4>🚫 white-space</h4>

  <p>
    يمكن استخدامها لمنع النص من الانتقال إلى سطر جديد.
  </p>

  <pre>
{`.title {
  white-space: nowrap;
}`}
  </pre>

  <h4>✂️ word-break</h4>

  <p>
    تساعد على التعامل مع الكلمات الطويلة التي قد تتجاوز
    حدود العنصر.
  </p>

  <pre>
{`.text {
  word-break: break-word;
}`}
  </pre>

  <h4>📦 مثال عملي</h4>

  <pre>
{`.card {
  width: 300px;
  overflow: hidden;
}

.card-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`}
  </pre>

  <p>
    💡 هذه الخصائص مهمة جدًا عند التعامل مع العناوين
    والنصوص الطويلة داخل الكروت.
  </p>

</div>
<div className="lesson-explanation">

  <h3>✨ شرح: Transition بشكل احترافي</h3>

  <p>
    يمكن التحكم بشكل أدق في سرعة وطريقة الانتقال
    باستخدام خصائص Transition المختلفة.
  </p>

  <h4>⏱️ مدة الانتقال</h4>

  <pre>
{`.button {
  transition-duration: 0.3s;
}`}
  </pre>

  <h4>🎯 نوع الحركة</h4>

  <pre>
{`.button {
  transition-timing-function: ease;
}`}
  </pre>

  <h4>📦 تحديد الخاصية</h4>

  <pre>
{`.button {
  transition-property: transform;
}`}
  </pre>

  <h4>🚀 اختصار Transition</h4>

  <pre>
{`.button {
  transition:
    transform 0.3s ease,
    background-color 0.3s ease;
}`}
  </pre>

  <p>
    💡 استخدام Transition بشكل صحيح يجعل التفاعل
    مع الواجهة أكثر سلاسة واحترافية.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📦 شرح: box-sizing في CSS</h3>

  <p>
    خاصية <strong>box-sizing</strong> تحدد طريقة حساب
    العرض والارتفاع عندما نستخدم padding وborder.
  </p>

  <h4>📐 content-box</h4>

  <p>
    وهي القيمة الافتراضية، ويُضاف فيها padding وborder
    إلى الحجم المحدد للعنصر.
  </p>

  <pre>
{`.box {
  box-sizing: content-box;
}`}
  </pre>

  <h4>✅ border-box</h4>

  <p>
    تجعل العرض والارتفاع المحددين يشملان
    padding وborder.
  </p>

  <pre>
{`.box {
  box-sizing: border-box;
}`}
  </pre>

  <h4>🌐 استخدام شائع</h4>

  <pre>
{`* {
  box-sizing: border-box;
}`}
  </pre>

  <p>
    💡 border-box من أكثر القيم استخدامًا لأنها تجعل
    حساب أحجام العناصر أسهل وأكثر قابلية للتوقع.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎯 شرح: nth-child في CSS</h3>

  <p>
    تستخدم <strong>:nth-child()</strong> لاختيار عنصر
    معين بناءً على ترتيبه بين العناصر الموجودة داخل العنصر الأب.
  </p>

  <h4>1️⃣ اختيار العنصر الثاني</h4>

  <pre>
{`.card:nth-child(2) {
  background-color: #2563eb;
}`}
  </pre>

  <h4>🔢 اختيار العناصر الزوجية</h4>

  <pre>
{`.card:nth-child(even) {
  background-color: #111827;
}`}
  </pre>

  <h4>🔢 اختيار العناصر الفردية</h4>

  <pre>
{`.card:nth-child(odd) {
  background-color: #374151;
}`}
  </pre>

  <p>
    💡 nth-child مفيدة جدًا عند تنسيق القوائم والكروت
    والجداول بدون الحاجة لإضافة class لكل عنصر.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📌 شرح: Sticky Position</h3>

  <p>
    قيمة <strong>sticky</strong> تسمح للعنصر بالتحرك
    مع التمرير ثم يثبت عند الوصول إلى مكان محدد.
  </p>

  <h4>📍 مثال</h4>

  <pre>
{`.navbar {
  position: sticky;
  top: 0;
}`}
  </pre>

  <p>
    في المثال السابق سيظل شريط التنقل مثبتًا
    في أعلى الصفحة أثناء التمرير.
  </p>

  <h4>🎯 مثال آخر</h4>

  <pre>
{`.sidebar {
  position: sticky;
  top: 20px;
}`}
  </pre>

  <p>
    💡 Sticky مفيدة جدًا في أشرطة التنقل والقوائم الجانبية
    والعناصر التي نريد إبقاءها ظاهرة أثناء التمرير.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🌈 شرح: Linear Gradient بشكل متقدم</h3>

  <p>
    يمكن التحكم في اتجاه الألوان ونقاط بداية ونهاية
    كل لون داخل الـ Gradient.
  </p>

  <h4>↘️ اتجاه قطري</h4>

  <pre>
{`.hero {
  background:
    linear-gradient(
      135deg,
      #2563eb,
      #7c3aed
    );
}`}
  </pre>

  <h4>🎨 تحديد نسبة اللون</h4>

  <pre>
{`.hero {
  background:
    linear-gradient(
      90deg,
      #2563eb 0%,
      #7c3aed 50%,
      #ec4899 100%
    );
}`}
  </pre>

  <h4>🌑 إضافة Overlay</h4>

  <pre>
{`.hero {
  background:
    linear-gradient(
      rgba(0, 0, 0, 0.5),
      rgba(0, 0, 0, 0.5)
    ),
    url("hero.jpg");
}`}
  </pre>

  <p>
    💡 هذه الطريقة تستخدم كثيرًا فوق صور الـ Hero
    لجعل النص أكثر وضوحًا.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🧪 شرح: @supports في CSS</h3>

  <p>
    تستخدم <strong>@supports</strong> لاختبار ما إذا كان
    المتصفح يدعم خاصية CSS معينة قبل استخدامها.
  </p>

  <h4>🔍 مثال بسيط</h4>

  <pre>
{`@supports (display: grid) {

  .container {
    display: grid;
  }

}`}
  </pre>

  <h4>📱 مثال عملي</h4>

  <pre>
{`@supports (backdrop-filter: blur(10px)) {

  .card {
    backdrop-filter: blur(10px);
  }

}`}
  </pre>

  <p>
    إذا كان المتصفح يدعم الخاصية، سيتم تطبيق الكود
    الموجود داخل @supports.
  </p>

  <p>
    💡 هذه الطريقة تساعد في كتابة CSS أكثر توافقًا
    مع المتصفحات المختلفة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎨 شرح: appearance في CSS</h3>

  <p>
    خاصية <strong>appearance</strong> تتحكم في الشكل
    الافتراضي لبعض عناصر HTML التي يعرضها المتصفح.
  </p>

  <h4>🔘 إزالة الشكل الافتراضي</h4>

  <pre>
{`.button {
  appearance: none;
}`}
  </pre>

  <h4>🎯 مثال على زر</h4>

  <pre>
{`.button {
  appearance: none;
  border: none;
  padding: 10px 20px;
}`}
  </pre>

  <p>
    بعد إزالة الشكل الافتراضي يمكننا تصميم العنصر
    بالطريقة التي نريدها باستخدام CSS.
  </p>

  <p>
    💡 هذه الخاصية مفيدة عند إنشاء أزرار وحقول إدخال
    بتصميم مخصص.
  </p>

</div>
<div className="lesson-explanation">

  <h3>↔️ شرح: resize في CSS</h3>

  <p>
    خاصية <strong>resize</strong> تحدد إذا كان المستخدم
    يستطيع تغيير حجم العنصر يدويًا.
  </p>

  <h4>🚫 منع تغيير الحجم</h4>

  <pre>
{`textarea {
  resize: none;
}`}
  </pre>

  <h4>↕️ تغيير رأسي فقط</h4>

  <pre>
{`textarea {
  resize: vertical;
}`}
  </pre>

  <h4>↔️ تغيير أفقي ورأسي</h4>

  <pre>
{`textarea {
  resize: both;
}`}
  </pre>

  <p>
    💡 تستخدم resize بشكل شائع مع عناصر textarea
    في نماذج إدخال البيانات.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎯 شرح: accent-color في CSS</h3>

  <p>
    خاصية <strong>accent-color</strong> تسمح بتغيير
    اللون الأساسي لبعض عناصر HTML التفاعلية.
  </p>

  <h4>☑️ Checkbox</h4>

  <pre>
{`input[type="checkbox"] {
  accent-color: #2563eb;
}`}
  </pre>

  <h4>🔘 Radio Button</h4>

  <pre>
{`input[type="radio"] {
  accent-color: #7c3aed;
}`}
  </pre>

  <h4>🎯 مثال</h4>

  <pre>
{`.form input {
  accent-color: #00c8ff;
}`}
  </pre>

  <p>
    💡 accent-color طريقة بسيطة لإضافة الهوية البصرية
    للموقع إلى بعض عناصر النماذج.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🖱️ شرح: scroll-behavior في CSS</h3>

  <p>
    خاصية <strong>scroll-behavior</strong> تتحكم في
    طريقة انتقال الصفحة عند استخدام روابط التمرير.
  </p>

  <h4>⚡ التمرير العادي</h4>

  <pre>
{`html {
  scroll-behavior: auto;
}`}
  </pre>

  <h4>✨ التمرير السلس</h4>

  <pre>
{`html {
  scroll-behavior: smooth;
}`}
  </pre>

  <h4>🔗 مثال مع رابط</h4>

  <pre>
{`<a href="#courses">
  الكورسات
</a>

<section id="courses">
  الكورسات
</section>`}
  </pre>

  <p>
    عند استخدام <strong>scroll-behavior: smooth</strong>
    يصبح الانتقال إلى القسم أكثر سلاسة.
  </p>

  <p>
    💡 هذه الخاصية مفيدة جدًا في صفحات Landing Page
    وصفحات Dashboard التي تحتوي على أقسام متعددة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>✂️ شرح: clip-path في CSS</h3>

  <p>
    خاصية <strong>clip-path</strong> تسمح لنا بقص جزء من العنصر
    وإنشاء أشكال هندسية مختلفة.
  </p>

  <h4>🔺 مثلث</h4>

  <pre>
{`.triangle {
  width: 200px;
  height: 200px;

  background: #2563eb;

  clip-path:
    polygon(
      50% 0,
      0 100%,
      100% 100%
    );
}`}
  </pre>

  <h4>⭕ دائرة</h4>

  <pre>
{`.circle {
  width: 200px;
  height: 200px;

  background: #7c3aed;

  clip-path: circle(50%);
}`}
  </pre>

  <p>
    💡 clip-path مفيدة لإنشاء أشكال وتصميمات بصرية
    بدون الحاجة إلى صور جاهزة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎨 شرح: mix-blend-mode في CSS</h3>

  <p>
    خاصية <strong>mix-blend-mode</strong> تتحكم في طريقة
    امتزاج عنصر مع العناصر أو الخلفيات الموجودة خلفه.
  </p>

  <h4>🌈 مثال</h4>

  <pre>
{`.title {
  mix-blend-mode: multiply;
}`}
  </pre>

  <h4>✨ مثال آخر</h4>

  <pre>
{`.overlay {
  mix-blend-mode: screen;
}`}
  </pre>

  <p>
    توجد عدة أوضاع مختلفة للامتزاج مثل
    multiply و screen و overlay.
  </p>

  <p>
    💡 تستخدم هذه الخاصية في بعض التصميمات البصرية
    والتأثيرات المتقدمة.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🎓 المشروع النهائي: تطبيق CSS عملي</h3>

  <p>
    الآن سنجمع أهم المفاهيم التي تعلمناها في CSS
    داخل مشروع صغير.
  </p>

  <h4>🏗️ HTML</h4>

  <pre>
{`<div class="card">

  <img src="image.jpg" alt="Project">

  <div class="content">

    <h2>Masar AI</h2>

    <p>
      منصة تعليمية تساعدك على تطوير مهاراتك.
    </p>

    <button>
      ابدأ الآن
    </button>

  </div>

</div>`}
  </pre>

  <h4>🎨 CSS</h4>

  <pre>
{`.card {
  width: 90%;
  max-width: 400px;

  margin: 40px auto;

  background: white;

  border-radius: 16px;

  overflow: hidden;

  box-shadow:
    0 10px 30px
    rgba(0, 0, 0, 0.15);

  transition:
    transform 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
}

.card img {
  width: 100%;
  height: 220px;

  object-fit: cover;
}

.content {
  padding: 20px;

  text-align: right;
}

button {
  padding: 12px 24px;

  border: none;

  border-radius: 8px;

  background: #2563eb;

  color: white;

  cursor: pointer;

  transition:
    0.3s;
}

button:hover {
  opacity: 0.85;
}`}
  </pre>

  <h4>📱 Responsive Design</h4>

  <pre>
{`@media (max-width: 600px) {

  .card {
    width: 95%;
  }

  .card img {
    height: 180px;
  }

}`}
  </pre>

  <p>
    🎉 ممتاز!
  </p>

  <p>
    بهذا المشروع استخدمنا مجموعة كبيرة من المفاهيم
    التي تعلمناها مثل Box Model وBorder وBorder Radius
    وBox Shadow وTransition وTransform وResponsive Design.
  </p>

  <p>
    💡 هذا هو الهدف من التعلم:
    لا نحفظ الخصائص فقط، بل نستخدمها معًا لبناء
    واجهات حقيقية ومنظمة.
  </p>

</div>
{/* ========================================== */}
{/* CSS SMART ASSESSMENT */}
{/* ========================================== */}

<div className="lesson-card">
  <h3>🧠 اختبار CSS الذكي</h3>

  <p>
    اختبر فهمك لما تعلمته في مرحلة CSS.
    أجب عن الأسئلة الخمسة واحصل على نتيجتك.
  </p>

  <button
    type="button"
    className="complete-step-btn"
    onClick={startAssessment}
  >
    🚀 ابدأ اختبار CSS
  </button>

  {showAssessment && (
    <div className="assessment-questions">

      {assessmentQuestions.map((question, index) => (
        <div key={question.id} className="lesson-explanation">

          <h4>
            السؤال {index + 1}: {question.question}
          </h4>

          {question.options.map((option, optionIndex) => (
            <button
              key={optionIndex}
              type="button"
              className="complete-step-btn"
              disabled={assessmentResult !== null}
              onClick={() =>
                selectAssessmentAnswer(question.id, optionIndex)
              }
            >
              {assessmentAnswers[question.id] === optionIndex
                ? "✅ "
                : ""}
              {option}
            </button>
          ))}

          {assessmentResult && (
            <p className="lesson-success">
              {assessmentAnswers[question.id] === question.correctAnswer
                ? "✅ إجابة صحيحة!"
                : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
              <br />
              💡 {question.explanation}
            </p>
          )}

        </div>
      ))}

      {!assessmentResult && (
        <button
          type="button"
          className="complete-step-btn"
          onClick={submitAssessment}
        >
          📝 تسليم الاختبار
        </button>
      )}

      {assessmentResult && (
        <div className="lesson-card">
          <h3>📊 نتيجتك في الاختبار</h3>

          <h2>{assessmentResult.percentage}%</h2>

          <p>
            الإجابات الصحيحة: {assessmentResult.correctCount}
            {" "}من{" "}
            {assessmentResult.totalQuestions}
          </p>

          <h3>
            {assessmentResult.passed
              ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
              : "💡 حاول مرة أخرى وراجع الدرس."}
          </h3>

          <button
            type="button"
            className="complete-step-btn"
            onClick={startAssessment}
          >
            🔄 إعادة الاختبار
          </button>
        </div>
      )}

    </div>
  )}
</div>
</section>

)}



{/* ==========================================
    JAVASCRIPT LESSON
========================================== */}

{selectedCareer?.key === "web" && activeStep === 2 && (
<section id="lesson-section" className="lesson-section">
    <h2 className="section-title">
      ⚡ أساسيات JavaScript
    </h2>

    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
        في هذه المرحلة ستتعلم أساسيات JavaScript وكيفية إضافة
        التفاعل والمنطق إلى صفحات الويب.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

      <ul>
        <li>ما هي JavaScript ولماذا نستخدمها</li>
        <li>المتغيرات Variables</li>
        <li>أنواع البيانات Data Types</li>
        <li>الشروط if / else</li>
        <li>الحلقات Loops</li>
        <li>الدوال Functions</li>
        <li>Arrays و Objects</li>
        <li>التعامل مع عناصر HTML باستخدام DOM</li>
        <li>Events مثل الضغط على الأزرار</li>
      </ul>

      <div className="lesson-practice">

        <strong>🏗️ تطبيق عملي</strong>

        <p>
          أنشئ زرًا في صفحة الويب، وعند الضغط عليه تظهر رسالة
          ترحيب للمستخدم باستخدام JavaScript.
        </p>

        <div className="lesson-code">

          <strong>💻 مثال عملي - JavaScript</strong>

          <button
            type="button"
            className="copy-code-btn"
onClick={() => {
  copyCode(
`const button = document.getElementById("welcomeBtn");

button.addEventListener("click", function () {
  alert("أهلاً بك في Masar AI 🚀");
});`,
    "📋 تم نسخ كود JavaScript بنجاح!"
  );
}}          >
            {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
          </button>

          <pre>
{`const button = document.getElementById("welcomeBtn");

button.addEventListener("click", function () {
  alert("أهلاً بك في Masar AI 🚀");
});`}
          </pre>

        </div>

      </div>


<button
  type="button"
  className="complete-step-btn"
  onClick={() => {
    if (!jsChallengeCompleted) {
      setMessage("⚠️ حل تحدي JavaScript بشكل صحيح أولًا!");
      return;
    }

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(2)
    ? prev.web
    : [...prev.web, 2]
}));
    setMessage("🎉 تم إكمال مرحلة JavaScript بنجاح!");
  }}
>
  ✅ أنهيت المرحلة
</button>

<div className="js-editor">

  <h3>💻 جرّب JavaScript بنفسك</h3>

  <textarea
    value={jsCode}
    onChange={(e) => setJsCode(e.target.value)}
    rows="10"
  />


<div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
  <button
    type="button"
    onClick={runJavaScript}
  >
    ▶️ تشغيل JavaScript
  </button>

  <button
    type="button"
    onClick={() => {
      setJsCode(`let name = "Ahmed";

console.log("مرحبًا " + name);`);

      setPreviewJs("");
      setJsCheckMessage("");
      setJsChallengeCompleted(false);
    }}
  >
    🔄 إعادة الكود الافتراضي
  </button>
</div>
  <div className="js-preview">

    <h4>👀 النتيجة</h4>

    <pre>
      {previewJs || "اضغط تشغيل JavaScript لرؤية النتيجة"}
    </pre>

  </div>

<div className="js-challenge">
  <h3>🎯 تحدي JavaScript</h3>

  <p>
    اكتب كودًا يعرّف متغيرًا اسمه <code>age</code> بقيمة
    <code> 20 </code>، ثم اطبع المتغير باستخدام
    <code> console.log(age) </code>.
  </p>

  <button
    type="button"
    onClick={() => {
      const normalizedCode = jsCode.replace(/\s+/g, "");

      if (
        /letage=20;?/.test(normalizedCode) &&
        /console\.log\(age\);?/.test(normalizedCode)
      ) {
        setJsCheckMessage("✅ أحسنت! إجابتك صحيحة، تقدر تنهي المرحلة.");
        setJsChallengeCompleted(true);
      }

else {
  setJsCheckMessage(
    "❌ لسه محتاج تراجع الحل. عرّف age بقيمة 20 واطبعه باستخدام console.log(age)."
  );
  setJsChallengeCompleted(false);

  setProgressByCareer((prev) => ({
    ...prev,
    web: prev.web.filter((step) => step !== 2)
  }));
}
    }}
  >
    🔍 تحقق من الحل
  </button>

  {jsCheckMessage && <p>{jsCheckMessage}</p>}
</div>

</div>

{progressByCareer.web.includes(2) && (

  <button
    type="button"
    className="next-step-btn"

    onClick={() => {

      setActiveStep(3);

      setMessage(
        "🚀 انتقلت إلى مرحلة Bootstrap"
      );

    }}
  >
    المرحلة التالية ➡️
  </button>

)}
    </div>
<div className="lesson-explanation">

  <h3>🟨 شرح: ما هي JavaScript؟</h3>

  <p>
    JavaScript هي لغة برمجة تُستخدم لإضافة التفاعل والحركة
    والوظائف الديناميكية إلى صفحات ومواقع الويب.
  </p>

  <p>
    باستخدام JavaScript يمكننا جعل الموقع يستجيب لتصرفات المستخدم،
    مثل الضغط على الأزرار، إرسال النماذج، تغيير المحتوى،
    والتحكم في العناصر الموجودة داخل الصفحة.
  </p>

  <p>
    ببساطة يمكننا اعتبار HTML مسؤولًا عن بناء الصفحة،
    وCSS مسؤولًا عن شكلها وتنسيقها،
    بينما JavaScript مسؤولة عن جعل الصفحة تفاعلية وذكية.
  </p>

  <strong>💡 مثال بسيط:</strong>

  <pre>{`let name = "Ahmed";

alert("مرحبًا " + name);`}</pre>

  <p>
    في هذا المثال قمنا بتخزين اسم المستخدم داخل متغير،
    ثم استخدمناه لعرض رسالة ترحيب.
  </p>

</div>
<div className="lesson-explanation">

  <h3>📦 شرح 2: المتغيرات Variables</h3>

  <p>
    المتغير هو مكان نستخدمه لتخزين البيانات داخل البرنامج.
    في JavaScript يمكن إنشاء المتغيرات باستخدام
    let أو const أو var.
  </p>

  <pre>{`let name = "Ahmed";
let age = 35;

const country = "Egypt";`}</pre>

  <p>
    نستخدم <strong>let</strong> عندما يمكن أن تتغير قيمة المتغير،
    بينما نستخدم <strong>const</strong> عندما لا نريد تغيير القيمة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔤 شرح 3: أنواع البيانات Data Types</h3>

  <p>
    JavaScript تتعامل مع أنواع مختلفة من البيانات،
    مثل النصوص والأرقام والقيم المنطقية.
  </p>

  <pre>{`let name = "Ahmed";      // String
let age = 35;            // Number
let isStudent = true;    // Boolean`}</pre>

  <p>
    معرفة نوع البيانات مهمة لأن كل نوع يمكن استخدامه
    بطريقة مختلفة داخل البرنامج.
  </p>

</div>


<div className="lesson-explanation">

  <h3>➕ شرح 4: العمليات الحسابية Operators</h3>

  <p>
    يمكن استخدام JavaScript لإجراء العمليات الحسابية
    مثل الجمع والطرح والضرب والقسمة.
  </p>

  <pre>{`let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);`}</pre>

  <p>
    كما توجد عمليات أخرى مثل باقي القسمة باستخدام
    <strong>%</strong>.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔍 شرح 5: المقارنة Comparison</h3>

  <p>
    نستخدم معاملات المقارنة لمعرفة العلاقة بين قيمتين،
    مثل هل القيمتان متساويتان أو هل قيمة أكبر من الأخرى.
  </p>

  <pre>{`let age = 20;

console.log(age > 18);
console.log(age < 18);
console.log(age === 20);`}</pre>

  <p>
    نتيجة عمليات المقارنة تكون عادة
    <strong>true</strong> أو <strong>false</strong>.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔀 شرح 6: الشروط if / else</h3>

  <p>
    الشروط تسمح للبرنامج باتخاذ قرار بناءً على حالة معينة.
  </p>

  <pre>{`let age = 20;

if (age >= 18) {
  console.log("مسموح");
} else {
  console.log("غير مسموح");
}`}</pre>

  <p>
    إذا كان الشرط صحيحًا يتم تنفيذ الجزء الأول،
    وإذا كان غير صحيح يتم تنفيذ الجزء الموجود داخل
    <strong>else</strong>.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔁 شرح 7: الحلقات Loops</h3>

  <p>
    الحلقات تستخدم لتكرار تنفيذ مجموعة من الأوامر
    أكثر من مرة بدون كتابة نفس الكود كل مرة.
  </p>

  <pre>{`for (let i = 1; i <= 5; i++) {
  console.log(i);
}`}</pre>

  <p>
    الكود السابق يطبع الأرقام من 1 إلى 5.
    وتوجد أنواع أخرى من الحلقات مثل while و for...of.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📋 شرح 8: Arrays المصفوفات</h3>

  <p>
    المصفوفة Array تسمح لنا بتخزين مجموعة من القيم
    داخل متغير واحد.
  </p>

  <pre>{`let skills = [
  "HTML",
  "CSS",
  "JavaScript"
];

console.log(skills[0]);`}</pre>

  <p>
    تبدأ المصفوفات في JavaScript من الرقم 0،
    لذلك skills[0] تعني أول عنصر في المصفوفة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📦 شرح 9: Objects الكائنات</h3>

  <p>
    الـ Object يسمح لنا بتجميع مجموعة من البيانات المرتبطة
    بشيء معين داخل متغير واحد.
  </p>

  <pre>{`const user = {
  name: "Ahmed",
  age: 35,
  role: "Developer"
};

console.log(user.name);
console.log(user.role);`}</pre>

  <p>
    كل معلومة داخل Object تكون مرتبطة باسم يسمى
    <strong>property</strong>.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🛠️ شرح 10: Functions الدوال</h3>

  <p>
    الدالة Function هي مجموعة من الأوامر يمكننا تعريفها
    مرة واحدة ثم استخدامها أكثر من مرة.
  </p>

  <pre>{`function sayHello(name) {
  console.log("مرحبًا " + name);
}

sayHello("Ahmed");
sayHello("Ali");`}</pre>

  <p>
    يمكن للدالة استقبال بيانات تسمى Parameters،
    وتنفيذ مجموعة من الأوامر بناءً عليها.
  </p>

  <p>
    استخدام الدوال يساعدنا على تنظيم الكود وتقليل التكرار
    وجعل البرنامج أسهل في القراءة والتطوير.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🔢 شرح 11: Parameters و Arguments</h3>

  <p>
    الـ Parameter هو المتغير الذي تستقبله الدالة،
    بينما الـ Argument هي القيمة التي نرسلها إلى الدالة عند استدعائها.
  </p>

  <pre>{`function greet(name) {
  console.log("مرحبًا " + name);
}

greet("Ahmed");`}</pre>

  <p>
    في المثال السابق <strong>name</strong> هو Parameter،
    بينما <strong>"Ahmed"</strong> هو Argument.
  </p>

</div>


<div className="lesson-explanation">

  <h3>↩️ شرح 12: return</h3>

  <p>
    تستخدم return لإرجاع نتيجة من الدالة إلى المكان
    الذي تم فيه استدعاء الدالة.
  </p>

  <pre>{`function add(a, b) {
  return a + b;
}

let result = add(10, 5);

console.log(result);`}</pre>

  <p>
    النتيجة هنا ستكون 15، لأن الدالة أعادت مجموع الرقمين.
  </p>

</div>


<div className="lesson-explanation">

  <h3>⚡ شرح 13: Arrow Functions</h3>

  <p>
    Arrow Function هي طريقة مختصرة لكتابة الدوال
    وتستخدم كثيرًا في مشاريع JavaScript الحديثة.
  </p>

  <pre>{`const add = (a, b) => {
  return a + b;
};

console.log(add(5, 3));`}</pre>

  <p>
    ويمكن اختصارها أكثر عندما تحتوي على تعبير واحد فقط:
  </p>

  <pre>{`const add = (a, b) => a + b;`}</pre>

</div>


<div className="lesson-explanation">

  <h3>🧩 شرح 14: Scope</h3>

  <p>
    الـ Scope يحدد المكان الذي يمكننا فيه الوصول إلى المتغير
    واستخدامه داخل البرنامج.
  </p>

  <pre>{`let name = "Ahmed";

if (true) {
  let age = 35;
  console.log(name);
  console.log(age);
}`}</pre>

  <p>
    المتغير الذي يتم تعريفه باستخدام let داخل block
    لا يمكن الوصول إليه من خارج هذا الـ block.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📝 شرح 15: String Methods</h3>

  <p>
    JavaScript توفر مجموعة من الأدوات للتعامل مع النصوص،
    مثل تحويل الحروف إلى Uppercase أو معرفة طول النص.
  </p>

  <pre>{`let name = "Ahmed";

console.log(name.length);
console.log(name.toUpperCase());
console.log(name.toLowerCase());`}</pre>

  <p>
    هذه الأدوات تجعل التعامل مع النصوص أسهل وأكثر مرونة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔎 شرح 16: البحث داخل النصوص</h3>

  <p>
    يمكننا البحث عن نص معين داخل String باستخدام
    includes أو indexOf.
  </p>

  <pre>{`let text = "Welcome to Masar AI";

console.log(text.includes("Masar"));
console.log(text.indexOf("Masar"));`}</pre>

  <p>
    includes تعيد true أو false،
    بينما indexOf تعيد مكان بداية النص أو -1 إذا لم تجده.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📚 شرح 17: Array Methods</h3>

  <p>
    تحتوي Arrays على مجموعة كبيرة من الأدوات التي تساعدنا
    في إضافة وحذف والتعامل مع العناصر.
  </p>

  <pre>{`let skills = ["HTML", "CSS"];

skills.push("JavaScript");

console.log(skills);`}</pre>

  <p>
    push تضيف عنصرًا جديدًا إلى نهاية المصفوفة.
    ويمكن استخدام أدوات أخرى مثل pop و shift و unshift.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔄 شرح 18: map()</h3>

  <p>
    تستخدم map لإنشاء Array جديدة بناءً على عناصر
    Array أخرى.
  </p>

  <pre>{`let numbers = [1, 2, 3, 4];

let doubled = numbers.map((number) => {
  return number * 2;
});

console.log(doubled);`}</pre>

  <p>
    النتيجة ستكون:
    <strong>[2, 4, 6, 8]</strong>
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔍 شرح 19: filter()</h3>

  <p>
    تستخدم filter لإنشاء Array جديدة تحتوي فقط على العناصر
    التي تحقق شرطًا معينًا.
  </p>

  <pre>{`let numbers = [1, 2, 3, 4, 5];

let result = numbers.filter((number) => {
  return number > 3;
});

console.log(result);`}</pre>

  <p>
    النتيجة ستكون:
    <strong>[4, 5]</strong>
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔎 شرح 20: find()</h3>

  <p>
    تستخدم find للبحث عن أول عنصر داخل Array
    يحقق شرطًا معينًا.
  </p>

  <pre>{`let users = [
  { name: "Ahmed", age: 35 },
  { name: "Ali", age: 25 }
];

let user = users.find((item) => {
  return item.name === "Ahmed";
});

console.log(user);`}</pre>

  <p>
    find ترجع أول عنصر يحقق الشرط،
    وإذا لم تجد أي عنصر فإنها ترجع undefined.
  </p>

</div>
<div className="lesson-explanation">

  <h3>🔄 شرح 21: forEach()</h3>

  <p>
    تستخدم forEach لتنفيذ أمر معين على كل عنصر داخل Array،
    وهي مفيدة عندما نريد المرور على جميع العناصر.
  </p>

  <pre>{`let skills = ["HTML", "CSS", "JavaScript"];

skills.forEach((skill) => {
  console.log(skill);
});`}</pre>

  <p>
    في المثال السابق سيتم طباعة كل مهارة واحدة تلو الأخرى.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🧠 شرح 22: Logical Operators</h3>

  <p>
    تستخدم المعاملات المنطقية لدمج أكثر من شرط معًا.
    ومن أشهرها AND و OR و NOT.
  </p>

  <pre>{`let age = 25;
let hasAccount = true;

console.log(age >= 18 && hasAccount);
console.log(age >= 18 || hasAccount);
console.log(!hasAccount);`}</pre>

  <p>
    الرمز <strong>&amp;&amp;</strong> يعني AND،
    والرمز <strong>||</strong> يعني OR،
    والرمز <strong>!</strong> يعكس القيمة المنطقية.
  </p>

</div>


<div className="lesson-explanation">

  <h3>❓ شرح 23: Ternary Operator</h3>

  <p>
    Ternary Operator طريقة مختصرة لكتابة شرط بسيط
    باستخدام ثلاثة أجزاء.
  </p>

  <pre>{`let age = 20;

let message =
  age >= 18
    ? "مسموح"
    : "غير مسموح";

console.log(message);`}</pre>

  <p>
    إذا كان الشرط صحيحًا يتم استخدام القيمة الأولى،
    وإذا كان غير صحيح يتم استخدام القيمة الثانية.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📦 شرح 24: Destructuring</h3>

  <p>
    Destructuring تسمح لنا باستخراج قيم من Array أو Object
    بطريقة سهلة ومختصرة.
  </p>

  <pre>{`const user = {
  name: "Ahmed",
  age: 35
};

const { name, age } = user;

console.log(name);
console.log(age);`}</pre>

  <p>
    بهذه الطريقة نستطيع الوصول إلى الخصائص بدون كتابة
    user.name و user.age كل مرة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📋 شرح 25: Spread Operator</h3>

  <p>
    Spread Operator يستخدم لنسخ أو دمج البيانات الموجودة
    داخل Array أو Object.
  </p>

  <pre>{`const skills = ["HTML", "CSS"];

const newSkills = [
  ...skills,
  "JavaScript"
];

console.log(newSkills);`}</pre>

  <p>
    الثلاث نقاط <strong>...</strong> تقوم بفرد العناصر
    الموجودة داخل المصفوفة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📦 شرح 26: Rest Operator</h3>

  <p>
    Rest Operator يستخدم لجمع مجموعة من القيم
    داخل Array واحدة، وغالبًا يستخدم مع Parameters.
  </p>

  <pre>{`function sum(...numbers) {
  return numbers.reduce((total, number) => {
    return total + number;
  }, 0);
}

console.log(sum(10, 20, 30));`}</pre>

  <p>
    هنا يتم جمع جميع القيم التي تم إرسالها إلى الدالة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🧮 شرح 27: reduce()</h3>

  <p>
    reduce تستخدم لتحويل مجموعة من القيم إلى قيمة واحدة،
    مثل حساب مجموع الأرقام.
  </p>

  <pre>{`let numbers = [10, 20, 30];

let total = numbers.reduce((sum, number) => {
  return sum + number;
}, 0);

console.log(total);`}</pre>

  <p>
    النتيجة ستكون <strong>60</strong>.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🕐 شرح 28: Date</h3>

  <p>
    JavaScript توفر كائن Date للتعامل مع التاريخ والوقت.
  </p>

  <pre>{`const now = new Date();

console.log(now);
console.log(now.getFullYear());
console.log(now.getMonth());
console.log(now.getDate());`}</pre>

  <p>
    يمكن استخدام Date في المشاريع لعرض التواريخ،
    تسجيل وقت إنشاء البيانات، أو التعامل مع المواعيد.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔢 شرح 29: Math</h3>

  <p>
    Math هو كائن يوفر أدوات رياضية جاهزة داخل JavaScript.
  </p>

  <pre>{`console.log(Math.round(4.6));
console.log(Math.floor(4.9));
console.log(Math.ceil(4.1));
console.log(Math.max(10, 20, 30));`}</pre>

  <p>
    يمكن استخدام Math في الألعاب والحسابات
    والتطبيقات التي تحتاج إلى عمليات رياضية.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🎲 شرح 30: Random</h3>

  <p>
    Math.random() تستخدم لإنشاء رقم عشوائي
    بين 0 و 1.
  </p>

  <pre>{`let randomNumber = Math.random();

console.log(randomNumber);`}</pre>

  <p>
    ويمكن استخدامها لإنشاء أرقام عشوائية صحيحة
    مثل رقم من 1 إلى 10.
  </p>

  <pre>{`let number =
  Math.floor(Math.random() * 10) + 1;

console.log(number);`}</pre>

</div>
<div className="lesson-explanation">

  <h3>🌐 شرح 31: DOM</h3>

  <p>
    DOM اختصار لـ Document Object Model، وهو الطريقة التي
    تتعامل بها JavaScript مع عناصر صفحة HTML.
  </p>

  <pre>{`const title = document.querySelector("h1");

console.log(title);`}</pre>

  <p>
    باستخدام DOM يمكننا الوصول إلى العناصر وتغيير محتواها
    أو شكلها أو إضافة تفاعل إليها.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🎯 شرح 32: querySelector()</h3>

  <p>
    تستخدم querySelector للبحث عن أول عنصر في الصفحة
    يطابق Selector معين.
  </p>

  <pre>{`const button =
  document.querySelector("button");

console.log(button);`}</pre>

  <p>
    يمكن استخدامها مع عناصر HTML أو Classes أو IDs.
  </p>

  <pre>{`const card =
  document.querySelector(".card");

const title =
  document.querySelector("#title");`}</pre>

</div>


<div className="lesson-explanation">

  <h3>📝 شرح 33: تغيير محتوى HTML</h3>

  <p>
    يمكن استخدام JavaScript لتغيير محتوى عناصر الصفحة
    باستخدام textContent أو innerHTML.
  </p>

  <pre>{`const title =
  document.querySelector("h1");

title.textContent = "مرحبًا في Masar AI";`}</pre>

  <p>
    بهذه الطريقة يمكن تغيير النص الموجود داخل العنصر
    أثناء تشغيل الموقع.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🎨 شرح 34: تغيير CSS باستخدام JavaScript</h3>

  <p>
    يمكن لـ JavaScript تغيير خصائص CSS للعناصر
    أثناء تشغيل الصفحة.
  </p>

  <pre>{`const title =
  document.querySelector("h1");

title.style.color = "blue";
title.style.fontSize = "40px";`}</pre>

  <p>
    هذا يسمح لنا بإنشاء واجهات تفاعلية تتغير
    بناءً على تصرف المستخدم.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🖱️ شرح 35: Events</h3>

  <p>
    Events هي الأحداث التي تحدث داخل الصفحة،
    مثل الضغط على زر أو تحريك الماوس أو الكتابة داخل input.
  </p>

  <pre>{`const button =
  document.querySelector("button");

button.addEventListener("click", () => {
  alert("تم الضغط على الزر!");
});`}</pre>

  <p>
    باستخدام addEventListener يمكننا تنفيذ كود
    عندما يحدث حدث معين.
  </p>

</div>


<div className="lesson-explanation">

  <h3>⌨️ شرح 36: التعامل مع Input</h3>

  <p>
    يمكن لـ JavaScript قراءة البيانات التي يدخلها المستخدم
    داخل حقول الإدخال.
  </p>

  <pre>{`const input =
  document.querySelector("input");

console.log(input.value);`}</pre>

  <p>
    خاصية value تحتوي على القيمة الحالية الموجودة
    داخل حقل الإدخال.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📋 شرح 37: Forms</h3>

  <p>
    يمكن استخدام JavaScript للتعامل مع النماذج Forms
    والتحقق من البيانات قبل إرسالها.
  </p>

  <pre>{`const form =
  document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  console.log("تم إرسال النموذج");
});`}</pre>

  <p>
    preventDefault تمنع السلوك الافتراضي للنموذج،
    مما يسمح لنا بمعالجة البيانات باستخدام JavaScript.
  </p>

</div>


<div className="lesson-explanation">

  <h3>💾 شرح 38: LocalStorage</h3>

  <p>
    LocalStorage يسمح لنا بتخزين بيانات بسيطة داخل
    متصفح المستخدم بحيث تبقى موجودة حتى بعد إعادة تحميل الصفحة.
  </p>

  <pre>{`localStorage.setItem(
  "name",
  "Ahmed"
);

const name =
  localStorage.getItem("name");

console.log(name);`}</pre>

  <p>
    يمكن استخدامه لحفظ إعدادات المستخدم أو بعض البيانات
    البسيطة داخل المتصفح.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🌐 شرح 39: JSON</h3>

  <p>
    JSON صيغة شائعة لتبادل البيانات بين الواجهة الأمامية
    والسيرفر، وهي مهمة جدًا في تطبيقات الويب.
  </p>

  <pre>{`const user = {
  name: "Ahmed",
  age: 35
};

const jsonData =
  JSON.stringify(user);

console.log(jsonData);`}</pre>

  <p>
    JSON.stringify تحول Object إلى نص JSON،
    بينما JSON.parse تحول نص JSON مرة أخرى إلى Object.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🚀 شرح 40: Fetch API</h3>

  <p>
    Fetch API تستخدم لإرسال واستقبال البيانات من السيرفر
    باستخدام JavaScript.
  </p>

  <pre>{`fetch("/api/tasks")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error);
  });`}</pre>

  <p>
    وهذا المفهوم مهم جدًا في Masar AI لأن الواجهة الأمامية
    تتواصل مع Backend للحصول على البيانات وحفظها.
  </p>

</div>
<div className="lesson-explanation">

  <h3>⏳ شرح 41: setTimeout()</h3>

  <p>
    تستخدم setTimeout لتنفيذ كود معين بعد مرور فترة زمنية محددة.
  </p>

  <pre>{`setTimeout(() => {
  console.log("مرحبًا من JavaScript");
}, 2000);`}</pre>

  <p>
    الرقم 2000 يعني 2000 مللي ثانية، أي ثانيتين.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔁 شرح 42: setInterval()</h3>

  <p>
    تستخدم setInterval لتنفيذ كود بشكل متكرر كل فترة زمنية محددة.
  </p>

  <pre>{`setInterval(() => {
  console.log("Masar AI");
}, 1000);`}</pre>

  <p>
    الكود السابق ينفذ الأمر كل ثانية.
    ويمكن إيقافه باستخدام clearInterval.
  </p>

</div>


<div className="lesson-explanation">

  <h3>⚠️ شرح 43: Error Handling</h3>

  <p>
    أحيانًا يحدث خطأ أثناء تشغيل البرنامج.
    JavaScript توفر try و catch للتعامل مع الأخطاء.
  </p>

  <pre>{`try {
  let result = unknownFunction();
  console.log(result);
} catch (error) {
  console.log("حدث خطأ");
}`}</pre>

  <p>
    إذا حدث خطأ داخل try ينتقل التنفيذ إلى catch
    بدلًا من توقف البرنامج بالكامل.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔄 شرح 44: async و await</h3>

  <p>
    تستخدم async و await للتعامل مع العمليات التي تحتاج
    إلى انتظار نتيجة، مثل الاتصال بالسيرفر.
  </p>

  <pre>{`async function getTasks() {
  const response =
    await fetch("/api/tasks");

  const data =
    await response.json();

  console.log(data);
}`}</pre>

  <p>
    await تجعل JavaScript تنتظر نتيجة العملية قبل الانتقال
    إلى السطر التالي داخل الدالة.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📡 شرح 45: التعامل مع API</h3>

  <p>
    API هي وسيلة تسمح للواجهة الأمامية بالتواصل
    مع السيرفر وإرسال واستقبال البيانات.
  </p>

  <pre>{`fetch("/api/tasks")
  .then((response) => response.json())
  .then((data) => {
    console.log("المهام:", data);
  });`}</pre>

  <p>
    في Masar AI نستخدم هذا المفهوم لربط React
    مع Backend الخاص بالمشروع.
  </p>

</div>


<div className="lesson-explanation">

  <h3>📤 شرح 46: POST Request</h3>

  <p>
    POST تستخدم لإرسال بيانات جديدة إلى السيرفر،
    مثل إنشاء مهمة جديدة.
  </p>

  <pre>{`fetch("/api/tasks", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "تعلم JavaScript",
    description: "مراجعة أساسيات JavaScript"
  })
});`}</pre>

  <p>
    body تحتوي على البيانات التي نرسلها إلى Backend.
  </p>

</div>


<div className="lesson-explanation">

  <h3>✏️ شرح 47: PUT Request</h3>

  <p>
    PUT تستخدم عادة لتحديث بيانات موجودة بالفعل
    على السيرفر.
  </p>

  <pre>{`fetch("/api/tasks/123", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "تعلم JavaScript متقدم"
  })
});`}</pre>

  <p>
    في تطبيقات المهام يمكن استخدام PUT لتعديل
    عنوان المهمة أو حالتها.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🗑️ شرح 48: DELETE Request</h3>

  <p>
    DELETE تستخدم لحذف بيانات من السيرفر.
  </p>

  <pre>{`fetch("/api/tasks/123", {
  method: "DELETE"
})
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });`}</pre>

  <p>
    في Masar AI نستخدم DELETE لحذف المهمة
    التي لم يعد المستخدم يحتاج إليها.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🔐 شرح 49: Authentication Basics</h3>

  <p>
    Authentication تعني التحقق من هوية المستخدم،
    مثل تسجيل الدخول إلى الحساب باستخدام البريد الإلكتروني
    وكلمة المرور.
  </p>

  <pre>{`const user = {
  email: "user@example.com",
  password: "123456"
};

console.log(user.email);`}</pre>

  <p>
    في التطبيقات الحقيقية يتم إرسال بيانات تسجيل الدخول
    إلى Backend للتحقق منها، ولا يجب الاعتماد على
    بيانات المتصفح وحدها لحماية الحساب.
  </p>

</div>


<div className="lesson-explanation">

  <h3>🎯 شرح 50: JavaScript في مشروع Masar AI</h3>

  <p>
    الآن أصبحت لديك صورة واضحة عن دور JavaScript
    في بناء تطبيقات الويب الحديثة.
  </p>

  <ul>
    <li>التعامل مع البيانات والمتغيرات</li>
    <li>إنشاء الدوال والشروط والحلقات</li>
    <li>التعامل مع Arrays و Objects</li>
    <li>التعامل مع DOM والأحداث</li>
    <li>قراءة بيانات المستخدم</li>
    <li>التعامل مع LocalStorage</li>
    <li>إرسال واستقبال البيانات باستخدام Fetch</li>
    <li>التعامل مع API</li>
    <li>إرسال POST و PUT و DELETE</li>
    <li>التعامل مع العمليات غير المتزامنة</li>
  </ul>

  <p>
    وهذه المفاهيم هي الأساس الذي سنبني عليه
    المراحل القادمة في Masar AI، خصوصًا React و Node.js و Express.
  </p>

  <strong>
    🏆 مبروك! أكملت محتوى JavaScript الأساسي.
  </strong>

</div>
{/* ========================================== */}
{/* JAVASCRIPT SMART ASSESSMENT */}
{/* ========================================== */}

<div className="lesson-card">
  <h3>🧠 اختبار JavaScript الذكي</h3>

  <p>
    اختبر فهمك لما تعلمته في مرحلة JavaScript.
    أجب عن الأسئلة الخمسة واحصل على نتيجتك.
  </p>

  <button
    type="button"
    className="complete-step-btn"
    onClick={startAssessment}
  >
    🚀 ابدأ اختبار JavaScript
  </button>

  {showAssessment && (
    <div className="assessment-questions">

      {assessmentQuestions.map((question, index) => (
        <div key={question.id} className="lesson-explanation">

          <h4>
            السؤال {index + 1}: {question.question}
          </h4>

          {question.options.map((option, optionIndex) => (
            <button
              key={optionIndex}
              type="button"
              className="complete-step-btn"
              disabled={assessmentResult !== null}
              onClick={() =>
                selectAssessmentAnswer(question.id, optionIndex)
              }
            >
              {assessmentAnswers[question.id] === optionIndex
                ? "✅ "
                : ""}
              {option}
            </button>
          ))}

          {assessmentResult && (
            <p className="lesson-success">
              {assessmentAnswers[question.id] === question.correctAnswer
                ? "✅ إجابة صحيحة!"
                : `❌ الإجابة الصحيحة: ${question.options[question.correctAnswer]}`}
              <br />
              💡 {question.explanation}
            </p>
          )}

        </div>
      ))}

      {!assessmentResult && (
        <button
          type="button"
          className="complete-step-btn"
          onClick={submitAssessment}
        >
          📝 تسليم الاختبار
        </button>
      )}

      {assessmentResult && (
        <div className="lesson-card">
          <h3>📊 نتيجتك في الاختبار</h3>

          <h2>{assessmentResult.percentage}%</h2>

          <p>
            الإجابات الصحيحة: {assessmentResult.correctCount}
            {" "}من{" "}
            {assessmentResult.totalQuestions}
          </p>

          <h3>
            {assessmentResult.passed
              ? "🎉 ممتاز! اجتزت الاختبار بنجاح."
              : "💡 حاول مرة أخرى وراجع الدرس."}
          </h3>

          <button
            type="button"
            className="complete-step-btn"
            onClick={startAssessment}
          >
            🔄 إعادة الاختبار
          </button>
        </div>
      )}

    </div>
  )}
</div>
  </section>

)}
{/* ==========================================
    BOOTSTRAP LESSON
========================================== */}

{selectedCareer?.key === "web" && activeStep === 3 && (
  <section className="lesson-section">

    <h2 className="section-title">
      🧩 مرحلة Bootstrap
    </h2>

    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
        في هذه المرحلة ستتعلم استخدام Bootstrap لبناء واجهات
        ويب احترافية ومتجاوبة بسرعة وسهولة.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

      <ul>
        <li>ما هو Bootstrap وكيف يعمل</li>
        <li>Grid System</li>
        <li>Containers و Rows و Columns</li>
        <li>Buttons و Cards</li>
        <li>Navbar والقوائم</li>
        <li>Forms وعناصر الإدخال</li>
        <li>Responsive Design</li>
        <li>استخدام Bootstrap Components</li>
      </ul>

      <div className="lesson-practice">

        <strong>🏗️ تطبيق عملي</strong>

        <p>
          قم بإنشاء بطاقة Profile بسيطة باستخدام Bootstrap،
          واستفد من نظام Grid والأزرار والتنسيق المتجاوب.
        </p>

        <div className="lesson-code">

          <strong>💻 مثال عملي - Bootstrap</strong>

          <button
            type="button"
            className="copy-code-btn"
onClick={() => {
  copyCode(
`<div class="container mt-5">

  <div class="row justify-content-center">

    <div class="col-md-6">

      <div class="card shadow">

        <div class="card-body text-center">

          <h2 class="card-title">
            أحمد حمدان
          </h2>

          <p class="card-text">
            Future Full Stack Developer
          </p>

          <button class="btn btn-primary">
            ابدأ التعلم
          </button>

        </div>

      </div>

    </div>

  </div>

</div>`,
    "📋 تم نسخ كود Bootstrap بنجاح!"
  );

              setTimeout(() => {
                setCopied(false);
              }, 2000);

            }}
          >
            {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
          </button>

          <pre>
{`<div class="container mt-5">

  <div class="row justify-content-center">

    <div class="col-md-6">

      <div class="card shadow">

        <div class="card-body text-center">

          <h2 class="card-title">
            أحمد حمدان
          </h2>

          <p class="card-text">
            Future Full Stack Developer
          </p>

          <button class="btn btn-primary">
            ابدأ التعلم
          </button>

        </div>

      </div>

    </div>

  </div>

</div>`}
          </pre>

        </div>

      </div>

      {/* Bootstrap Assessment */}
      <div className="assessment-section">
        <h3>📝 اختبار Bootstrap</h3>

        {!showAssessment ? (
          <button
            type="button"
            className="next-step-btn"
            onClick={startAssessment}
          >
            ابدأ اختبار Bootstrap
          </button>
        ) : (
          <div>
            {assessmentQuestions.map((question, index) => (
              <div key={question.id}>
                <h4>
                  {index + 1}. {question.question}
                </h4>

                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    type="button"
                    onClick={() =>
                      selectAssessmentAnswer(
                        question.id,
                        optionIndex
                      )
                    }
                  >
                    {assessmentAnswers[question.id] === optionIndex
                      ? "✅ "
                      : ""}
                    {option}
                  </button>
                ))}
              </div>
            ))}

            {!assessmentResult ? (
              <button
                type="button"
                className="complete-step-btn"
                onClick={submitAssessment}
              >
                تسليم الاختبار
              </button>
            ) : (
              <div>
                <h4>
                  نتيجتك: {assessmentResult.correctCount} من{" "}
                  {assessmentResult.totalQuestions}
                </h4>

                <p>
                  النسبة: {assessmentResult.percentage}%
                </p>

                {assessmentQuestions.map((question) => (
                  <div key={question.id}>
                    <p>{question.question}</p>
                    <p>
                      {assessmentAnswers[question.id] ===
                      question.correctAnswer
                        ? "✅ إجابة صحيحة"
                        : "❌ إجابة غير صحيحة"}
                    </p>
                    <p>{question.explanation}</p>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={startAssessment}
                >
                  🔄 إعادة الاختبار
                </button>

                <button
                  type="button"
                  onClick={() => setShowAssessment(false)}
                >
                  إغلاق الاختبار
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        className="complete-step-btn"
        onClick={() => {

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(3)
    ? prev.web
    : [...prev.web, 3]
}));
          console.log(
            "✅ progressByCareer:",
            progressByCareer.web
          );

          setMessage(
            "🎉 تم إكمال مرحلة Bootstrap بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>
{progressByCareer.web.includes(3) && (
      <button
    type="button"
    className="next-step-btn"
    onClick={() => {
      setActiveStep(4);
      setMessage(
        "🚀 انتقلت إلى مرحلة React"
      );
    }}
  >
    المرحلة التالية ➡️
  </button>
)}
    </div>

  </section>

)}
{/* ==========================================
    REACT LESSON
========================================== */}

{selectedCareer?.key === "web" && activeStep === 4 && (
  <section className="lesson-section">

    <h2 className="section-title">
      ⚛️ مرحلة React
    </h2>

    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
        في هذه المرحلة ستتعلم أساسيات React وكيفية بناء
        واجهات مستخدم حديثة وتفاعلية باستخدام Components.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

      <ul>
        <li>ما هي React ولماذا نستخدمها</li>
        <li>Components</li>
        <li>JSX</li>
        <li>Props</li>
        <li>State</li>
        <li>Events</li>
        <li>Hooks مثل useState و useEffect</li>
        <li>تنظيم مشروع React</li>
      </ul>

      <div className="lesson-practice">

        <strong>🏗️ تطبيق عملي</strong>

        <p>
          قم ببناء واجهة مهام بسيطة باستخدام React،
          تسمح بإضافة المهام وعرضها وتغيير حالتها.
        </p>

        <div className="lesson-code">

          <strong>💻 مثال عملي - React</strong>

          <button
            type="button"
            className="copy-code-btn"
onClick={() => {
  copyCode(
`import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {

    if (!task.trim()) return;


    setTasks([
      ...tasks,
      task
    ]);

    setTask("");

  }

  return (
    <div>

      <h1>إدارة المهام</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="اكتب مهمة"
      />

      <button onClick={addTask}>
        إضافة المهمة
      </button>

      {tasks.map((item, index) => (
        <p key={index}>
          {item}
        </p>
      ))}

    </div>
  );
}

export default App;`,
    "📋 تم نسخ كود React بنجاح!"
  );

              setTimeout(() => {
                setCopied(false);
              }, 2000);

            }}
          >
            {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
          </button>

          <pre>
{`import { useState } from "react";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {

    if (!task.trim()) return;

    setTasks([
      ...tasks,
      task
    ]);

    setTask("");

  }

  return (
    <div>

      <h1>إدارة المهام</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="اكتب مهمة"
      />

      <button onClick={addTask}>
        إضافة المهمة
      </button>

      {tasks.map((item, index) => (
        <p key={index}>
          {item}
        </p>
      ))}

    </div>
  );
}

export default App;`}
          </pre>

        </div>

      </div>

      {/* React Assessment */}
      <div className="assessment-section">
        <h3>📝 اختبار React</h3>

        {!showAssessment ? (
          <button
            type="button"
            className="next-step-btn"
            onClick={startAssessment}
          >
            ابدأ اختبار React
          </button>
        ) : (
          <div>
            {assessmentQuestions.map((question, index) => (
              <div key={question.id}>
                <h4>
                  {index + 1}. {question.question}
                </h4>

                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    type="button"
                    onClick={() =>
                      selectAssessmentAnswer(
                        question.id,
                        optionIndex
                      )
                    }
                  >
                    {assessmentAnswers[question.id] === optionIndex
                      ? "✅ "
                      : ""}
                    {option}
                  </button>
                ))}
              </div>
            ))}

            {!assessmentResult ? (
              <button
                type="button"
                className="complete-step-btn"
                onClick={submitAssessment}
              >
                تسليم الاختبار
              </button>
            ) : (
              <div>
                <h4>
                  نتيجتك: {assessmentResult.correctCount} من{" "}
                  {assessmentResult.totalQuestions}
                </h4>

                <p>
                  النسبة: {assessmentResult.percentage}%
                </p>

                {assessmentQuestions.map((question) => (
                  <div key={question.id}>
                    <p>{question.question}</p>
                    <p>
                      {assessmentAnswers[question.id] ===
                      question.correctAnswer
                        ? "✅ إجابة صحيحة"
                        : "❌ إجابة غير صحيحة"}
                    </p>
                    <p>{question.explanation}</p>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={startAssessment}
                >
                  🔄 إعادة الاختبار
                </button>

                <button
                  type="button"
                  onClick={() => setShowAssessment(false)}
                >
                  إغلاق الاختبار
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        className="complete-step-btn"
        onClick={() => {

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(4)
    ? prev.web
    : [...prev.web, 4]
}));
          console.log(
            "✅ progressByCareer:",
            progressByCareer.web
          );

          setMessage(
            "🎉 تم إكمال مرحلة React بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>
{progressByCareer.web.includes(4) && (
      <button
    type="button"
    className="next-step-btn"
    onClick={() => {
      setActiveStep(5);
      setMessage(
        "🚀 انتقلت إلى مرحلة Node.js"
      );
    }}
  >
    المرحلة التالية ➡️
  </button>
)}
    </div>

  </section>

)}
{/* ==========================================
    NODE.JS LESSON
========================================== */}

{selectedCareer?.key === "web" && activeStep === 5 && (
  <section className="lesson-section">

    <h2 className="section-title">
      🟢 مرحلة Node.js
    </h2>

    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
        في هذه المرحلة ستتعلم أساسيات Node.js وكيفية تشغيل
        JavaScript خارج المتصفح وبناء Backend لتطبيقات الويب.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

      <ul>
        <li>ما هو Node.js ولماذا نستخدمه</li>
        <li>تثبيت Node.js و npm</li>
        <li>تشغيل JavaScript باستخدام Node.js</li>
        <li>Modules و require و import</li>
        <li>التعامل مع الملفات File System</li>
        <li>إنشاء HTTP Server</li>
        <li>استخدام npm وإدارة الحزم</li>
        <li>إنشاء Backend بسيط</li>
      </ul>

      <div className="lesson-practice">

        <strong>🏗️ تطبيق عملي</strong>

        <p>
          قم بإنشاء مشروع Node.js بسيط، وشغّل Server محلي
          يعرض رسالة عند فتحه من المتصفح.
        </p>

        <div className="lesson-code">

          <strong>💻 مثال عملي - Node.js</strong>

          <button
            type="button"
            className="copy-code-btn"
onClick={() => {
  copyCode(
`const http = require("http");

const server = http.createServer((req, res) => {

  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end("🚀 أهلاً بك في Node.js");

});

server.listen(3000, () => {

  console.log(
    "🚀 Server running on "
  );

});`,
    "📋 تم نسخ كود Node.js بنجاح!"
  );

              setTimeout(() => {
                setCopied(false);
              }, 2000);

            }}
          >
            {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
          </button>

          <pre>
{`const http = require("http");

const server = http.createServer((req, res) => {

  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end("🚀 أهلاً بك في Node.js");

});

server.listen(3000, () => {

  console.log(
    "🚀 Server running on "
  );

});`}
          </pre>

        </div>

      </div>

      <button
        type="button"
        className="complete-step-btn"

        onClick={() => {

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(5)
    ? prev.web
    : [...prev.web, 5]
}));
          console.log(
            "✅ progressByCareer:",
            progressByCareer.web
          );

          setMessage(
            "🎉 تم إكمال مرحلة Node.js بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>

      {/* Node.js Assessment */}
      <div className="assessment-section">
        <h3>📝 اختبار Node.js</h3>

        {!showAssessment ? (
          <button
            type="button"
            className="next-step-btn"
            onClick={startAssessment}
          >
            ابدأ اختبار Node.js
          </button>
        ) : (
          <div>
            {assessmentQuestions.map((question, index) => (
              <div key={question.id}>
                <h4>
                  {index + 1}. {question.question}
                </h4>

                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    type="button"
                    onClick={() =>
                      selectAssessmentAnswer(question.id, optionIndex)
                    }
                  >
                    {assessmentAnswers[question.id] === optionIndex
                      ? "✅ "
                      : ""}
                    {option}
                  </button>
                ))}
              </div>
            ))}

            {!assessmentResult ? (
              <button
                type="button"
                className="complete-step-btn"
                onClick={submitAssessment}
              >
                تسليم الاختبار
              </button>
            ) : (
              <div>
                <h4>
                  نتيجتك: {assessmentResult.correctCount} من{" "}
                  {assessmentResult.totalQuestions}
                </h4>

                <p>النسبة: {assessmentResult.percentage}%</p>

                {assessmentQuestions.map((question) => (
                  <div key={question.id}>
                    <p>{question.question}</p>
                    <p>
                      {assessmentAnswers[question.id] === question.correctAnswer
                        ? "✅ إجابة صحيحة"
                        : "❌ إجابة غير صحيحة"}
                    </p>
                    <p>{question.explanation}</p>
                  </div>
                ))}

                <button type="button" onClick={startAssessment}>
                  🔄 إعادة الاختبار
                </button>

                <button
                  type="button"
                  onClick={() => setShowAssessment(false)}
                >
                  إغلاق الاختبار
                </button>
              </div>
            )}
          </div>
        )}
      </div>

{progressByCareer.web.includes(5) && (
  <button
    type="button"
    className="next-step-btn"
    onClick={() => {


      setActiveStep(6);
      setMessage(
        "🚀 انتقلت إلى مرحلة Express"
      );
    }}
  >
    المرحلة التالية ➡️
  </button>
)}
    </div>

  </section>

)}

{/* ==========================================
    EXPRESS LESSON
========================================== */}

{selectedCareer?.key === "web" && activeStep === 6 && (
  <section className="lesson-section">

    <h2 className="section-title">
      🚂 مرحلة Express
    </h2>

    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
        في هذه المرحلة ستتعلم استخدام Express.js لبناء
        Backend و APIs احترافية باستخدام Node.js.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

      <ul>
        <li>ما هو Express.js ولماذا نستخدمه</li>
        <li>إنشاء مشروع Express</li>
        <li>إنشاء Server باستخدام Express</li>
        <li>Routes و Endpoints</li>
        <li>GET و POST و PUT و DELETE</li>
        <li>Middleware</li>
        <li>التعامل مع JSON</li>
        <li>بناء REST API بسيطة</li>
      </ul>

      <div className="lesson-practice">

        <strong>🏗️ تطبيق عملي</strong>

        <p>
          قم ببناء REST API بسيطة باستخدام Express
          للتعامل مع المهام.
        </p>

        <div className="lesson-code">

          <strong>💻 مثال عملي - Express.js</strong>

          <button
            type="button"
            className="copy-code-btn"
onClick={() => {
  copyCode(
`const express = require("express");

const app = express();

app.use(express.json());

app.get("/api/tasks", (req, res) => {

  res.json([
    {
      id: 1,
      title: "تعلم Express.js",
      completed: false
    }
  ]);

});

app.post("/api/tasks", (req, res) => {

  const task = req.body;

  res.json({
    message: "تمت إضافة المهمة بنجاح",
    task
  });

});

app.listen(3000, "0.0.0.0", () => {

  console.log(
    "🚀 Express Server running on http://0.0.0.0:3000"
  );

});`,
    "📋 تم نسخ كود Express.js بنجاح!"
  );
              setTimeout(() => {
                setCopied(false);
              }, 2000);

            }}
          >
            {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
          </button>

          <pre>
{`const express = require("express");

const app = express();

app.use(express.json());

app.get("/api/tasks", (req, res) => {

  res.json([
    {
      id: 1,
      title: "تعلم Express.js",
      completed: false
    }
  ]);

});

app.post("/api/tasks", (req, res) => {

  const task = req.body;

  res.json({
    message: "تمت إضافة المهمة بنجاح",
    task
  });

});

app.listen(3000, () => {

  console.log(
    "🚀 Express Server running on "
  );

});`}
          </pre>

        </div>

      </div>

      <button
        type="button"
        className="complete-step-btn"

        onClick={() => {

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(6)
    ? prev.web
    : [...prev.web, 6]
}));
          console.log(
            "✅ progressByCareer:",
            progressByCareer.web
          );

          setMessage(
            "🎉 تم إكمال مرحلة Express بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>

      {/* Express Assessment */}
      <div className="assessment-section">
        <h3>📝 اختبار Express.js</h3>

        {!showAssessment ? (
          <button
            type="button"
            className="next-step-btn"
            onClick={startAssessment}
          >
            ابدأ اختبار Express.js
          </button>
        ) : (
          <div>
            {assessmentQuestions.map((question, index) => (
              <div key={question.id}>
                <h4>
                  {index + 1}. {question.question}
                </h4>

                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    type="button"
                    onClick={() =>
                      selectAssessmentAnswer(question.id, optionIndex)
                    }
                  >
                    {assessmentAnswers[question.id] === optionIndex
                      ? "✅ "
                      : ""}
                    {option}
                  </button>
                ))}
              </div>
            ))}

            {!assessmentResult ? (
              <button
                type="button"
                className="complete-step-btn"
                onClick={submitAssessment}
              >
                تسليم الاختبار
              </button>
            ) : (
              <div>
                <h4>
                  نتيجتك: {assessmentResult.correctCount} من{" "}
                  {assessmentResult.totalQuestions}
                </h4>

                <p>النسبة: {assessmentResult.percentage}%</p>

                {assessmentQuestions.map((question) => (
                  <div key={question.id}>
                    <p>{question.question}</p>
                    <p>
                      {assessmentAnswers[question.id] === question.correctAnswer
                        ? "✅ إجابة صحيحة"
                        : "❌ إجابة غير صحيحة"}
                    </p>
                    <p>{question.explanation}</p>
                  </div>
                ))}

                <button type="button" onClick={startAssessment}>
                  🔄 إعادة الاختبار
                </button>

                <button
                  type="button"
                  onClick={() => setShowAssessment(false)}
                >
                  إغلاق الاختبار
                </button>
              </div>
            )}
          </div>
        )}
      </div>

{progressByCareer.web.includes(6) && (
  <button

    type="button"
    className="next-step-btn"
    onClick={() => {
      setActiveStep(7);
      setMessage(
        "🚀 انتقلت إلى مرحلة MongoDB"
      );
    }}
  >
    المرحلة التالية ➡️
  </button>
)}
    </div>

  </section>

)}

{/* ==========================================
    MONGODB LESSON
========================================== */}

{selectedCareer?.key === "web" && activeStep === 7 && (
  <section className="lesson-section">

    <h2 className="section-title">
      🍃 مرحلة MongoDB
    </h2>

    <div className="lesson-card">

      <h3>🎯 هدف المرحلة</h3>

      <p>
        في هذه المرحلة ستتعلم أساسيات MongoDB وكيفية تخزين
        وإدارة بيانات التطبيقات وربط قاعدة البيانات مع Backend.
      </p>

      <h3>📚 ماذا ستتعلم؟</h3>

      <ul>
        <li>ما هي MongoDB ولماذا نستخدمها</li>
        <li>قواعد البيانات Databases</li>
        <li>Collections و Documents</li>
        <li>إضافة وتعديل وحذف البيانات</li>
        <li>البحث والاستعلام عن البيانات</li>
        <li>MongoDB Atlas</li>
        <li>ربط MongoDB مع Node.js</li>
        <li>استخدام Mongoose</li>
      </ul>

      <div className="lesson-practice">

        <strong>🏗️ تطبيق عملي</strong>

        <p>
          قم بربط مشروع Express بقاعدة بيانات MongoDB،
          وأنشئ Collection للمهام تسمح بإضافة وعرض وتعديل وحذف المهام.
        </p>

        <div className="lesson-code">

          <strong>💻 مثال عملي - MongoDB + Mongoose</strong>

          <button
            type="button"
            className="copy-code-btn"
onClick={() => {
  copyCode(
`const mongoose = require("mongoose");

mongoose.connect(
  "mongodb://localhost:27017/masarAI"
)
.then(() => {

  console.log("✅ MongoDB Connected");

})
.catch((error) => {

  console.error(
    "❌ MongoDB Connection Error:",
    error
  );

});

const taskSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  completed: {
    type: Boolean,
    default: false
  }

});

const Task = mongoose.model(
  "Task",
  taskSchema
);`,
    "📋 تم نسخ كود MongoDB بنجاح!"
  );

  setTimeout(() => {
                setCopied(false);
              }, 2000);

            }}
          >
            {copied ? "✅ تم النسخ" : "📋 نسخ الكود"}
          </button>

          <pre>
{`const mongoose = require("mongoose");

mongoose.connect(
  "mongodb://localhost:27017/masarAI"
)
.then(() => {

  console.log("✅ MongoDB Connected");

})
.catch((error) => {

  console.error(
    "❌ MongoDB Connection Error:",
    error
  );

});

const taskSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  completed: {
    type: Boolean,
    default: false
  }

});

const Task = mongoose.model(
  "Task",
  taskSchema
);`}
          </pre>

        </div>

      </div>

      <button
        type="button"
        className="complete-step-btn"

        onClick={() => {

setProgressByCareer((prev) => ({
  ...prev,
  web: prev.web.includes(7)
    ? prev.web
    : [...prev.web, 7]
}));

setActiveStep(0);

console.log(
  "✅ completedSteps:",
  [0, 1, 2, 3, 4, 5, 6, 7]
);

setMessage(
  "🏆 تم إكمال مسار Full Stack Web Developer بالكامل!"
);
        }}
      >
        🏆 أنهيت المسار
      </button>

      {/* MongoDB Assessment */}
      <div className="assessment-section">
        <h3>📝 اختبار MongoDB</h3>

        {!showAssessment ? (
          <button
            type="button"
            className="next-step-btn"
            onClick={startAssessment}
          >
            ابدأ اختبار MongoDB
          </button>
        ) : (
          <div>
            {assessmentQuestions.map((question, index) => (
              <div key={question.id}>
                <h4>
                  {index + 1}. {question.question}
                </h4>

                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    type="button"
                    onClick={() =>
                      selectAssessmentAnswer(question.id, optionIndex)
                    }
                  >
                    {assessmentAnswers[question.id] === optionIndex
                      ? "✅ "
                      : ""}
                    {option}
                  </button>
                ))}
              </div>
            ))}

            {!assessmentResult ? (
              <button
                type="button"
                className="complete-step-btn"
                onClick={submitAssessment}
              >
                تسليم الاختبار
              </button>
            ) : (
              <div>
                <h4>
                  نتيجتك: {assessmentResult.correctCount} من{" "}
                  {assessmentResult.totalQuestions}
                </h4>

                <p>النسبة: {assessmentResult.percentage}%</p>

                {assessmentQuestions.map((question) => (
                  <div key={question.id}>
                    <p>{question.question}</p>

                    <p>
                      {assessmentAnswers[question.id] === question.correctAnswer
                        ? "✅ إجابة صحيحة"
                        : "❌ إجابة غير صحيحة"}
                    </p>

                    <p>{question.explanation}</p>
                  </div>
                ))}

                <button type="button" onClick={startAssessment}>
                  🔄 إعادة الاختبار
                </button>

                <button
                  type="button"
                  onClick={() => setShowAssessment(false)}
                >
                  إغلاق الاختبار
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>

  </section>

)}


{/* ==========================================
    TASKS
========================================== */}

<main className="tasks-section">

  <h2 className="section-title">
    المهام
  </h2>


  {/* رسالة اختيار المسار */}

  {message && (

    <div className="message">
      {message}
    </div>

  )}
{/* ==========================================
    ACHIEVEMENTS
========================================== */}

{achievements.length > 0 && (
  <section className="achievements-section">
    <h2 className="section-title">
      🏆 إنجازاتي
    </h2>

    <div className="achievements-grid">
      {achievements.map((achievementId) => {
        const achievement = achievementInfo[achievementId];

        if (!achievement) return null;

        return (
          <div className="achievement-card" key={achievementId}>
            <div className="achievement-icon">
              {achievement.icon}
            </div>

            <div className="achievement-info">
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  </section>
)}
  {/* ========================================
      ADD / EDIT TASK
  ======================================== */}

  <form
    className="task-form"
    onSubmit={
      editingTask
        ? updateTask
        : addTask
    }
  >

    <input
      type="text"
      placeholder="عنوان المهمة"
      value={title}
      onChange={(event) =>
        setTitle(event.target.value)
      }
    />


    <textarea
      placeholder="وصف المهمة"
      value={description}
      onChange={(event) =>
        setDescription(event.target.value)
      }
    />


    <button
      type="submit"
      disabled={saving}
    >
      {editingTask
        ? "تحديث المهمة"
        : "➕ إضافة مهمة"}
    </button>


    {editingTask && (

      <button
        type="button"
        onClick={() => {

          setEditingTask(null);
          setTitle("");
          setDescription("");

        }}
      >
        إلغاء
      </button>

    )}

  </form>


  {/* ========================================
      TASKS LIST
  ======================================== */}

  <div className="tasks-list">

    {loading ? (

      <p>
        جاري تحميل المهام...
      </p>

    ) : tasks.length === 0 ? (

      <p>
        لا توجد مهام
      </p>

    ) : (

      tasks.map((task) => (

        <div
          className={
            `task-card ${
              task.completed
                ? "completed"
                : ""
            }`
          }
          key={task._id}
        >

          <div className="task-info">

            <h3>
              {task.title}
            </h3>

            <p>
              {task.description}
            </p>

          </div>


          <div className="task-actions">

            {!task.completed && (

              <button
                type="button"
                onClick={() =>
                  completeTask(task)
                }
              >
                ✅ إكمال
              </button>

            )}


            <button
              type="button"
              onClick={() =>
                startEditTask(task)
              }
            >
              ✏️ تعديل
            </button>


            <button
              type="button"
              onClick={() =>
                deleteTask(task._id)
              }
            >
              🗑️ حذف
            </button>

          </div>

        </div>

      ))

    )}

  </div>

</main>
      </>
    )}
  </div>

  );

}
export default App;