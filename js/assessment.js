alert("assessment.js Loaded");

/* ==========================================
        MASAR AI V2 - Assessment
========================================== */
// =========================
// الأسئلة
// =========================

const questions = [

{
    question: "ما أكثر شيء تستمتع بفعله؟",
    answers: [
        { text: "💻 البرمجة وتطوير التطبيقات", type: "web" },
        { text: "🎨 التصميم والإبداع", type: "design" },
        { text: "📊 تحليل البيانات", type: "ai" },
        { text: "💼 إدارة المشاريع", type: "business" }
    ]
},

{
    question: "ما نوع العمل الذي تفضله؟",
    answers: [
        { text: "💻 العمل على الكمبيوتر وبناء التطبيقات", type: "web" },
        { text: "🎨 ابتكار أفكار وتصميمات جديدة", type: "design" },
        { text: "📊 تحليل المعلومات والبيانات", type: "ai" },
        { text: "💼 قيادة فريق وإدارة مشروع", type: "business" }
    ]
},

{
    question: "أي مادة تفضل؟",
    answers: [
        { text: "🔢 الرياضيات والمنطق", type: "ai" },
        { text: "🎨 الرسم والفنون", type: "design" },
        { text: "📈 الإحصاء وتحليل الأرقام", type: "ai" },
        { text: "💼 إدارة الأعمال", type: "business" }
    ]
},

{
    question: "كيف تحب حل المشكلات؟",
    answers: [
        { text: "💻 كتابة كود وبناء حلول تقنية", type: "web" },
        { text: "💡 التفكير الإبداعي", type: "design" },
        { text: "📊 تحليل البيانات واستخراج النتائج", type: "ai" },
        { text: "📋 وضع خطة وتنظيم العمل", type: "business" }
    ]
},

{
    question: "أي نوع من المشاريع يثير حماسك أكثر؟",
    answers: [
        { text: "🌐 إنشاء موقع إلكتروني", type: "web" },
        { text: "🤖 تطوير نظام ذكي", type: "ai" },
        { text: "🎨 تصميم تطبيق احترافي", type: "design" },
        { text: "💼 إدارة فريق عمل", type: "business" }
    ]
},

{
    question: "عندما تتعلم شيئًا جديدًا، ماذا تفضل؟",
    answers: [
        { text: "💻 كتابة الأكواد", type: "web" },
        { text: "📊 تحليل البيانات", type: "ai" },
        { text: "🎨 تصميم واجهات جميلة", type: "design" },
        { text: "📋 تنظيم المهام", type: "business" }
    ]
},

{
    question: "ما المهارة التي ترغب في تطويرها؟",
    answers: [
        { text: "⚛ برمجة التطبيقات", type: "web" },
        { text: "🧠 الذكاء الاصطناعي", type: "ai" },
        { text: "🖌 التصميم الإبداعي", type: "design" },
        { text: "👥 القيادة والإدارة", type: "business" }
    ]
},

{
    question: "ما بيئة العمل التي تناسبك؟",
    answers: [
        { text: "💻 تطوير مواقع وتطبيقات", type: "web" },
        { text: "🤖 مختبرات الذكاء الاصطناعي", type: "ai" },
        { text: "🎨 استوديو تصميم", type: "design" },
        { text: "🏢 إدارة شركة أو مشروع", type: "business" }
    ]
}

];

// =========================
// المتغيرات
// =========================

let currentQuestion = 0;
let selectedType = null;

let scores = {
    web: 0,
    ai: 0,
    design: 0,
    business: 0
};

const questionTitle = document.getElementById("question");
const answersBox = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");
const progressValue = document.getElementById("progressValue");

const resultBox = document.getElementById("resultBox");
const careerResult = document.getElementById("careerResult");
const careerDescription = document.getElementById("careerDescription");
const careerSkills = document.getElementById("careerSkills");
const careerDifficulty = document.getElementById("careerDifficulty");

const careerLevel = document.getElementById("careerLevel");

const careerProjects = document.getElementById("careerProjects");
const careerRoadmap = document.getElementById("careerRoadmap");
const matchBar = document.getElementById("matchBar");
const matchPercent = document.getElementById("matchPercent");

const learnPathBtn = document.getElementById("learnPathBtn");
const restartBtn = document.getElementById("restartBtn");

// =========================
// تحميل السؤال
// =========================

function loadQuestion() {

    const q = questions[currentQuestion];

    questionTitle.textContent = q.question;

    answersBox.innerHTML = "";

    selectedType = null;

    q.answers.forEach(answer => {

        const btn = document.createElement("button");

        btn.className = "answer-btn";

        btn.textContent = answer.text;

        btn.onclick = () => {

            document.querySelectorAll(".answer-btn").forEach(b => {
                b.classList.remove("active");
            });

            btn.classList.add("active");

            selectedType = answer.type;

        };

        answersBox.appendChild(btn);

    });

    const percent = Math.round((currentQuestion / questions.length) * 100);

    progressBar.style.width = percent + "%";

    progressValue.textContent = percent + "%";

}

// ==========================================
// زر التالي
// ==========================================

nextBtn.onclick = () => {

    if (!selectedType) {

        alert("من فضلك اختر إجابة أولاً");

        return;

    }

    // إضافة نقطة للمسار المختار
    scores[selectedType]++;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

};

// ==========================================
// عرض النتيجة
// ==========================================

function showResult() {

    document.querySelector(".question-box").style.display = "none";
    resultBox.style.display = "block";

    progressBar.style.width = "100%";
    progressValue.textContent = "100%";

    let careerKey = "";
    let percent = 0;

    if (
        scores.web >= scores.ai &&
        scores.web >= scores.design &&
        scores.web >= scores.business
    ) {

        careerKey = "web";
percent = Math.round(
(scores.web / questions.length) * 100
);
    }

    else if (
        scores.ai >= scores.web &&
        scores.ai >= scores.design &&
        scores.ai >= scores.business
    ) {

        careerKey = "ai";
        percent = scores.ai * 25;

    }

    else if (
        scores.design >= scores.web &&
        scores.design >= scores.ai &&
        scores.design >= scores.business
    ) {

        careerKey = "design";
        percent = scores.design * 25;

    }

    else {

        careerKey = "business";
        percent = scores.business * 25;

    }

    // بيانات المسار
    const career = careerData[careerKey];
document.getElementById("careerIcon").textContent = career.icon;
const pages = {
    web: "web.html",
    ai: "AI.html",
    design: "design.html",
    business: "business.html"
};
const statProgress = document.getElementById("statProgress");

if (statProgress) {
    statProgress.textContent = percent + "%";
}learnPathBtn.setAttribute(
    "href",
    `dashboard.html?career=${careerKey}`
);
console.log("الصفحة المطلوبة:", pages[careerKey]);

console.log("فتح المسار:", pages[careerKey]);


careerResult.textContent = `${career.icon} ${career.title}`;   
    careerDescription.textContent = career.description;
document.getElementById("learningTime").textContent =
career.learningTime;

document.getElementById("careerDemand").textContent =
career.demand;

document.getElementById("careerSalary").textContent =
career.salary;
    careerSkills.innerHTML = "";

    career.skills.forEach(skill => {
        careerSkills.innerHTML += `<li>✅ ${skill}</li>`;
    });
// =========================
// معلومات المسار
// =========================

const learningTime = document.getElementById("learningTime");
const careerDemand = document.getElementById("careerDemand");
const careerSalary = document.getElementById("careerSalary");


learningTime.textContent = career.learningTime;

careerDemand.textContent = career.demand;

careerSalary.textContent = career.salary;
// =========================
// بيانات إضافية للمسار
// =========================

careerDifficulty.textContent = career.difficulty;

careerLevel.textContent = career.level;


careerProjects.innerHTML = "";

career.projects.forEach(project => {

    careerProjects.innerHTML += `<li>🚀 ${project}</li>`;

});
// =========================
// Roadmap المسار
// =========================

careerRoadmap.innerHTML = "";

career.roadmap.forEach((step, index) => {

    careerRoadmap.innerHTML += `
    
        <div class="road-item">

            ${index + 1}️⃣ ${step}

        </div>

    `;

});
    // تحريك نسبة التوافق
    let current = 0;

    matchBar.style.width = "0%";

    const animation = setInterval(() => {

        if (current >= percent) {

            clearInterval(animation);

        } else {

            current++;

            matchPercent.textContent = current + "%";
            matchBar.style.width = current + "%";

        }

    }, 20);

}
// ==========================================
// بدء الاختبار
// ==========================================

loadQuestion();


// ==========================================
// إعادة الاختبار
// ==========================================

restartBtn.onclick = () => {

    currentQuestion = 0;

    selectedType = null;

    scores = {
        web: 0,
        ai: 0,
        design: 0,
        business: 0
    };

    document.querySelector(".question-box").style.display = "block";

    resultBox.style.display = "none";

    progressBar.style.width = "0%";

    progressValue.textContent = "0%";

    matchBar.style.width = "0%";

    matchPercent.textContent = "0%";

    loadQuestion();

};
