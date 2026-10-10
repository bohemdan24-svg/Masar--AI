import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import ReactMarkdown from "react-markdown";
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
  },
  {
    key: "design",
    title: "UI / UX Designer",
    description: "تعلم تصميم تجارب وواجهات مستخدم احترافية.",
    duration: "4 - 6 أشهر",
    icon: "🎨",
  },
  {
    key: "business",
    title: "Business & Entrepreneurship",
    description: "تعلم أساسيات ريادة الأعمال وبناء المشاريع.",
    duration: "3 - 6 أشهر",
    icon: "🚀",
  },
];
import "./App.css";
const API_URL = "http://192.168.1.12:3000/api/tasks";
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
function App() {
const [isLoggedIn, setIsLoggedIn] = useState(() => {
  return localStorage.getItem("masarLoggedIn") === "true";
});
const [email, setEmail] = useState("");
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
"http://192.168.1.12:3000/api/auth/login", 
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
  try {
    const logs = [];

    const originalLog = console.log;

    console.log = (...args) => {
      logs.push(args.join(" "));
    };

    new Function(jsCode)();

    console.log = originalLog;

    setPreviewJs(logs.join("\n") || "تم تشغيل الكود بنجاح ✅");
  } catch (error) {
    console.log = console.log;
    setPreviewJs("❌ خطأ: " + error.message);
  }
};
  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
const [message, setMessage] = useState("");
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
  
const runJavaScript = () => {
  try {
    const result = eval(jsCode);
const runJavaScript = () => {
  try {
    const result = eval(jsCode);

    if (result !== undefined) {
      setPreviewJs(String(result));
    } else {
      setPreviewJs("✅ تم تشغيل الكود بنجاح");
    }
  } catch (error) {
    setPreviewJs(`❌ خطأ: ${error.message}`);
  }
};
    if (result !== undefined) {
      setPreviewJs(String(result));
    } else {
      setPreviewJs("✅ تم تشغيل الكود بنجاح");
    }
  } catch (error) {
    setPreviewJs(`❌ خطأ: ${error.message}`);
  }
};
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

const [showAIMentor, setShowAIMentor] = useState(false);

const [aiMessage, setAiMessage] = useState("");
const [aiReply, setAiReply] = useState("");
const [aiLoading, setAiLoading] = useState(false);
const [aiChatHistory, setAiChatHistory] = useState([]);
const [htmlPreview, setHtmlPreview] = useState("");
const [editorCode, setEditorCode] = useState(
  '<h1>أهلاً بك في Masar AI</h1>\n<p>ابدأ رحلة التعلم</p>'
);

const [editorPreview, setEditorPreview] = useState("");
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

const [achievements, setAchievements] = useState(() => {
  return user?.achievements || [];
});
    // ==========================================
  // GET: جلب المهام
  // ==========================================

  const loadTasks = () => {
if (!user) {
  return;
}

fetch(`${API_URL}?userId=${user.id}`)
      .then((response) => response.json())

      .then((data) => {

        console.log("📦 Tasks from Backend:", data);

setTasks(Array.isArray(data) ? data : []);
        setLoading(false);

      })

      .catch((error) => {

        console.error("❌ Backend Error:", error);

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
    return;
  }

  setCompletedSteps(user.completedSteps || []);
  setAchievements(user.achievements || []);
}, [user]);
useEffect(() => {
  if (!user) {
    return;
  }
console.log("🔍 BEFORE SAVE:", {
  completedSteps,
  achievements,
  xp,
  userProgress: user.completedSteps
});
  fetch(`http://localhost:3000/api/auth/progress/${user.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      completedSteps,
      achievements,
      xp
    })
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("💾 Progress saved:", data);
    })
    .catch((error) => {
      console.error("❌ Progress save error:", error);
    });

}, [completedSteps, achievements]);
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

  // 🏆 الإنجاز الأول
  if (
    completedSteps.length >= 1 &&
    !achievements.includes("first-step")
  ) {

    setAchievements((prev) => [...prev, "first-step"]);
    setMessage("🏆 حصلت على إنجاز: أول خطوة!");

    return;
  }


  // 🥉 إنجاز 3 مراحل
  if (
    completedSteps.length >= 3 &&
    !achievements.includes("three-steps")
  ) {

    setAchievements((prev) => [...prev, "three-steps"]);
    setMessage("🥉 حصلت على إنجاز: 3 مراحل!");

    return;
  }
// 🏅 إنجاز نصف الطريق
if (
  completedSteps.length >= 4 &&
  !achievements.includes("half-way")
) {

  setAchievements((prev) => [...prev, "half-way"]);
  setMessage("🏅 حصلت على إنجاز: نصف الطريق!");

  return;
}
  // 👑 إنجاز إكمال المسار
  if (
    completedSteps.length >= 8 &&
    !achievements.includes("complete-path")
  ) {

    setAchievements((prev) => [...prev, "complete-path"]);
    setMessage("👑 حصلت على إنجاز: مسار مكتمل!");

    return;
  }
}, [completedSteps, achievements]);


const askAIMentor = async () => {
  const question = aiMessage.trim();

  if (!question || aiLoading) {
    return;
  }

  setAiLoading(true);
  setAiReply("");

  setAiChatHistory((prev) => [
    ...prev,
    { role: "user", text: question }
  ]);

  try {
    const response = await fetch("http://localhost:3000/api/ai/mentor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
body: JSON.stringify({
  message: question,
  history: aiChatHistory
})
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
        "Content-Type": "application/json"
      },

body: JSON.stringify({
  title,
  description,
  userId: user.id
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

fetch(`${API_URL}/${taskId}?userId=${user.id}`, {
  method: "DELETE"
})
      .then((response) => response.json())

      .then((data) => {

        console.log("🗑️ Task Deleted:", data);
setMessage("🗑️ تم حذف المهمة بنجاح");
        loadTasks();

      })

      .catch((error) => {

        console.error("❌ Delete Task Error:", error);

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
      "Content-Type": "application/json"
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
const progressPercent = selectedCareer
  ? Math.round(
      (completedSteps.length / selectedCareer.roadmap.length) * 100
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
const achievementXP =
  (achievements.includes("first-step") ? 50 : 0) +
  (achievements.includes("three-steps") ? 100 : 0) +
  (achievements.includes("half-way") ? 150 : 0) +
  (achievements.includes("complete-path") ? 300 : 0);

const xp =
  completedSteps.length * 100 + achievementXP + taskXP;
     const level =
  xp >= 800
    ? "Master 👑"
    : xp >= 600
    ? "Professional 🏆"
    : xp >= 300
    ? "Developer 💻"
    : "Learner 🌱";
const nextLevelXP =
  xp < 300
    ? 300
    : xp < 600
    ? 600
    : xp < 1000
    ? 1000
    : 1400;
const xpProgress =
  Math.round((xp / 1400) * 100);
      const remainingXP = Math.max(nextLevelXP - xp, 0);
      const nextStepIndex = selectedCareer
  ? completedSteps.length < selectedCareer.roadmap.length
    ? completedSteps.length
    : null
  : null;

const nextStepName =
  nextStepIndex !== null
    ? selectedCareer.roadmap[nextStepIndex]
    : null;
return (
  <div className="app">

    {!isLoggedIn ? (
      <div className="login-screen">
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
<button
  type="button"
onClick={() => {
  handleLogin();
}}>
  دخول
</button>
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
  <strong>{xp}</strong>
  <small>XP</small>

  <div className="xp-progress">
    <div
      className="xp-progress-bar"
      style={{ width: `${xpProgress}%` }}
    ></div>
    
  </div>

<small>
  {xp >= 800
    ? "🎉 وصلت لأعلى مستوى!"
    : `باقي ${remainingXP} XP للمستوى التالي`}
</small>
</div>
<div className="dashboard-stat">
  <span>🏆</span>
  <strong>{level}</strong>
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

        <button
          type="button"
          className="ai-mentor-close"
          onClick={() => setShowAIMentor(false)}
        >
          ✕
        </button>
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
            {chat.role === "user" ? "👤 أنت" : "🤖 Masar AI Mentor"}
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
              sandbox=""
              srcDoc={htmlPreview}
            />
          </div>
        </div>
      )}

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

  <div className="roadmap-progress">
    <div className="roadmap-progress-info">
<span>
  {completedSteps.length} من {selectedCareer.roadmap.length} مراحل مكتملة
</span>
      <strong>
        {Math.round(
          (completedSteps.length /
            selectedCareer.roadmap.length) * 100
        )}%
      </strong>
    </div>

    <div className="roadmap-progress-bar">
      <div
        className="roadmap-progress-fill"
        style={{
          width: `${
            (completedSteps.length /
              selectedCareer.roadmap.length) * 100
          }%`
        }}
      ></div>
    </div>
  </div>
{selectedCareer.roadmap.map((step, index) => {

  const isCompleted =
    completedSteps.includes(index);

  const isUnlocked =
    index === 0 ||
    completedSteps.includes(index - 1);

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

  console.log("🗺️ Roadmap:", {
    step,
    index,
    completedSteps,
    isCompleted,
    isUnlocked
  });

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
    </div>
      </section>

)}

{activeStep === 0 && (

  <section className="lesson-section">
    
<h2 className="section-title">
  {selectedCareer.lessons.HTML.icon}{" "}
  {selectedCareer.lessons.HTML.title}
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

<main>
  المحتوى الرئيسي
</main>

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
setCompletedSteps((prev) =>
  prev.includes(0)
    ? prev
    : [...prev, 0]
);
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

    setCompletedSteps((prev) =>
      prev.includes(0)
        ? prev
        : [...prev, 0]
    );

    setActiveStep(1);

    setMessage("🚀 انتقلت إلى مرحلة CSS");

  }}
>
  المرحلة التالية ➡️
</button>
    </div>

  </section>

)}
{/* ==========================================
    CSS LESSON
========================================== */}

{activeStep === 1 && (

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

  setCompletedSteps((prev) =>
    prev.includes(1)
      ? prev
      : [...prev, 1]
  );

  setCssChallengeCompleted(true);

  setMessage(
    "🎉 تم إكمال مرحلة CSS بنجاح!"
  );

}}
>
  ✅ أنهيت المرحلة
</button>

{completedSteps.includes(1) && (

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

</section>

)}



{/* ==========================================
    JAVASCRIPT LESSON
========================================== */}

{activeStep === 2 && (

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

    setCompletedSteps((prev) =>
      prev.includes(2)
        ? prev
        : [...prev, 2]
    );

    setJsChallengeCompleted(true);

    setMessage(
      "🎉 تم إكمال مرحلة JavaScript بنجاح!"
    );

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

  <button
    type="button"
    onClick={runJavaScript}
  >
    ▶️ تشغيل JavaScript
  </button>

  <div className="js-preview">

    <h4>👀 النتيجة</h4>

    <pre>
      {previewJs || "اضغط تشغيل JavaScript لرؤية النتيجة"}
    </pre>

  </div>

</div>

{completedSteps.includes(2) && (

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

  <pre>{`fetch("http://localhost:3000/api/tasks")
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
    await fetch("http://localhost:3000/api/tasks");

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

  <pre>{`fetch("http://localhost:3000/api/tasks")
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

  <pre>{`fetch("http://localhost:3000/api/tasks", {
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

  <pre>{`fetch("http://localhost:3000/api/tasks/123", {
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

  <pre>{`fetch("http://localhost:3000/api/tasks/123", {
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

  </section>

)}
{/* ==========================================
    BOOTSTRAP LESSON
========================================== */}

{activeStep === 3 && (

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

      <button
        type="button"
        className="complete-step-btn"
        onClick={() => {

          setCompletedSteps([0, 1, 2, 3]);

          console.log(
            "✅ completedSteps:",
            [0, 1, 2, 3]
          );

          setMessage(
            "🎉 تم إكمال مرحلة Bootstrap بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>
{completedSteps.includes(3) && (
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

{activeStep === 4 && (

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

      <button
        type="button"
        className="complete-step-btn"
        onClick={() => {

          setCompletedSteps([0, 1, 2, 3, 4]);

          console.log(
            "✅ completedSteps:",
            [0, 1, 2, 3, 4]
          );

          setMessage(
            "🎉 تم إكمال مرحلة React بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>
{completedSteps.includes(4) && (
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

{activeStep === 5 && (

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
    "🚀 Server running on http://localhost:3000"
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
    "🚀 Server running on http://localhost:3000"
  );

});`}
          </pre>

        </div>

      </div>

      <button
        type="button"
        className="complete-step-btn"
        onClick={() => {

          setCompletedSteps([0, 1, 2, 3, 4, 5]);

          console.log(
            "✅ completedSteps:",
            [0, 1, 2, 3, 4, 5]
          );

          setMessage(
            "🎉 تم إكمال مرحلة Node.js بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>
{completedSteps.includes(5) && (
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

{activeStep === 6 && (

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
    "🚀 Express Server running on http://localhost:3000"
  );

});`}
          </pre>

        </div>

      </div>

      <button
        type="button"
        className="complete-step-btn"

        onClick={() => {

          setCompletedSteps([0, 1, 2, 3, 4, 5, 6]);

          console.log(
            "✅ completedSteps:",
            [0, 1, 2, 3, 4, 5, 6]
          );

          setMessage(
            "🎉 تم إكمال مرحلة Express بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>
{completedSteps.includes(6) && (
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

{activeStep === 7 && (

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

          setCompletedSteps([0, 1, 2, 3, 4, 5, 6, 7]);

setCompletedSteps([0, 1, 2, 3, 4, 5, 6, 7]);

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