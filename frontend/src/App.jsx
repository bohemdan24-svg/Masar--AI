import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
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
const API_URL = "http://localhost:3000/api/tasks";
function App() {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
const [copied, setCopied] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
const [message, setMessage] = useState("");
const [showCertificate, setShowCertificate] = useState(false);
const [showVerification, setShowVerification] = useState(false);
const [verificationId, setVerificationId] = useState("");
const verifyCertificate = () => {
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

  doc.text("Ahmed Hamdan", 105, 125, {
    align: "center",
  });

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

};
const copyCode = async (code, successMessage) => {
  try {
    const textArea = document.createElement("textarea");

    textArea.value = code;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";

    document.body.appendChild(textArea);

    textArea.focus();
    textArea.select();

    document.execCommand("copy");

    document.body.removeChild(textArea);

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
const [completedSteps, setCompletedSteps] = useState(() => {
  const savedProgress = localStorage.getItem("masarCompletedSteps");

  return savedProgress
    ? JSON.parse(savedProgress)
    : [];
});

const [achievements, setAchievements] = useState(() => {
  const savedAchievements =
    localStorage.getItem("masarAchievements");

  return savedAchievements
    ? JSON.parse(savedAchievements)
    : [];
});
    // ==========================================
  // GET: جلب المهام
  // ==========================================

  const loadTasks = () => {

fetch(API_URL)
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

  }, []);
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

  setLoading(false);

});
  };

  // ==========================================
  // DELETE: حذف مهمة
  // ==========================================

  const deleteTask = (taskId) => {

fetch(`${API_URL}/${taskId}`, {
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
const achievementXP =
  (achievements.includes("first-step") ? 50 : 0) +
  (achievements.includes("three-steps") ? 100 : 0) +
  (achievements.includes("half-way") ? 150 : 0) +
  (achievements.includes("complete-path") ? 300 : 0);

const xp =
  completedSteps.length * 100 + achievementXP;  const level =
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
  return (
    

<div className="app">

  <header className="app-header">
    <h1>Masar AI</h1>
    <p>إدارة مهامك وتقدمك بسهولة</p>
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
        أحمد حمدان
      </h3>

      <p>
        متعلم في Masar AI 🚀
      </p>
    </div>

  </div>

  <div className="learner-profile-info">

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

  </div>

  {completedSteps.length === selectedCareer.roadmap.length && (

    <div className="learner-certificate-status">
      🎓 الشهادة جاهزة للتحميل
    </div>

  )}

</div>
    <h3>
      🎓 المسار مكتمل!
    </h3>

    <p>

      أحسنت! لقد أكملت جميع مراحل مسار {selectedCareer.title} بنجاح.
    </p>
    <div className="path-complete-summary">
  <span>✅ 8 / 8 مراحل</span>
  <span>📊 100% تقدم</span>
  <span>⭐ {xp} XP</span>
  <span>🏆 {level}</span>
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
  onClick={verifyCertificate}
>
  تحقق من الشهادة
</button>
{showCertificate && (
  <div className="certificate-modal">
    <div className="certificate-card">

      <h2>🎓 شهادة إنجاز</h2>

      <p>يشهد Masar AI بأن المتعلم قد أكمل بنجاح</p>

<h3>
  أحمد حمدان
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
      >
        تحقق من الشهادة
      </button>

      <button
        type="button"
        className="certificate-btn"
        onClick={() => setShowVerification(false)}
      >
        إغلاق
      </button>

    </div>

  </div>
)}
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
  onClick={() => {

    navigator.clipboard.writeText(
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
</html>`
    );

    setCopied(true);

    setMessage("📋 تم نسخ الكود بنجاح!");

    setTimeout(() => {
      setCopied(false);
    }, 2000);

  }}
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

</section>

)}
{/* ==========================================
    JAVASCRIPT LESSON
========================================== */}

{activeStep === 2 && (

  <section className="lesson-section">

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

          setMessage(
            "🎉 تم إكمال مرحلة JavaScript بنجاح!"
          );

        }}
      >
        ✅ أنهيت المرحلة
      </button>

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

app.listen(3000, () => {

  console.log(
    "🚀 Express Server running on http://localhost:3000"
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
      🏆 الإنجازات
    </h2>


    {/* 🏆 أول خطوة */}

    {achievements.includes("first-step") && (

      <div className="achievement-card">

        <div className="achievement-icon">
          🏆
        </div>

        <div className="achievement-info">

          <h3>
            أول خطوة
          </h3>

          <p>
            أكملت أول مرحلة في مسارك التعليمي بنجاح.
          </p>

        </div>

      </div>

    )}


    {/* 🥉 3 مراحل */}

    {achievements.includes("three-steps") && (

      <div className="achievement-card">

        <div className="achievement-icon">
          🥉
        </div>

        <div className="achievement-info">

          <h3>
            3 مراحل
          </h3>

          <p>
            أكملت 3 مراحل من مسارك التعليمي بنجاح.
          </p>

        </div>

      </div>

    )}


    {/* 🏅 نصف الطريق */}

    {achievements.includes("half-way") && (

      <div className="achievement-card">

        <div className="achievement-icon">
          🏅
        </div>

        <div className="achievement-info">

          <h3>
            نصف الطريق
          </h3>

          <p>
            أكملت نصف مراحل مسارك التعليمي بنجاح.
          </p>

        </div>

      </div>

    )}
    {/* 👑 مسار مكتمل */}

    {achievements.includes("complete-path") && (

      <div className="achievement-card">

        <div className="achievement-icon">
          👑
        </div>

        <div className="achievement-info">

          <h3>
            مسار مكتمل
          </h3>

          <p>
            أكملت جميع مراحل مسارك التعليمي بنجاح.
          </p>

        </div>

      </div>

    )}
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

  </div>

  );

}
export default App;