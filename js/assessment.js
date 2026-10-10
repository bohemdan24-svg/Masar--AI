/* ==========================================
        MASAR AI V4 STABLE
        assessment.js
========================================== */

// ==========================================
// Questions
// ==========================================

const questions = [

{
    question: "ما أكثر شيء تستمتع بفعله؟",
    answers: [
        { text: "💻 البرمجة وتطوير التطبيقات", type: "web" },
        { text: "🎨 التصميم والإبداع", type: "design" },
        { text: "🤖 الذكاء الاصطناعي وتحليل البيانات", type: "ai" },
        { text: "📈 إدارة الأعمال والمشروعات", type: "business" }
    ]
},

{
    question: "ما نوع العمل الذي تفضله؟",
    answers: [
        { text: "بناء مواقع وتطبيقات", type: "web" },
        { text: "تصميم واجهات احترافية", type: "design" },
        { text: "تحليل البيانات والخوارزميات", type: "ai" },
        { text: "قيادة فريق", type: "business" }
    ]
},

{
    question: "أي مادة تحب أكثر؟",
    answers: [
        { text: "البرمجة", type: "web" },
        { text: "الرسم والتصميم", type: "design" },
        { text: "الرياضيات", type: "ai" },
        { text: "إدارة الأعمال", type: "business" }
    ]
},

{
    question: "كيف تحب حل المشكلات؟",
    answers: [
        { text: "بكتابة كود", type: "web" },
        { text: "بأفكار إبداعية", type: "design" },
        { text: "بالتحليل والمنطق", type: "ai" },
        { text: "بالتخطيط والتنظيم", type: "business" }
    ]
},

{
    question: "أي مشروع يثير حماسك؟",
    answers: [
        { text: "إنشاء موقع", type: "web" },
        { text: "تصميم تطبيق", type: "design" },
        { text: "روبوت ذكي", type: "ai" },
        { text: "إنشاء شركة", type: "business" }
    ]
},

{
    question: "ما المهارة التي تريد تعلمها؟",
    answers: [
        { text: "JavaScript", type: "web" },
        { text: "Figma", type: "design" },
        { text: "Python", type: "ai" },
        { text: "Marketing", type: "business" }
    ]
},

{
    question: "ما بيئة العمل المناسبة لك؟",
    answers: [
        { text: "شركة برمجيات", type: "web" },
        { text: "استوديو تصميم", type: "design" },
        { text: "مختبر AI", type: "ai" },
        { text: "شركة ناشئة", type: "business" }
    ]
},

{
    question: "ما هدفك المستقبلي؟",
    answers: [
        { text: "مطور Full Stack", type: "web" },
        { text: "UI/UX Designer", type: "design" },
        { text: "AI Engineer", type: "ai" },
        { text: "Entrepreneur", type: "business" }
    ]
}

];
// ==========================================
// Variables
// ==========================================

let currentQuestion = 0;
let selectedAnswer = null;

let scores = {
    web: 0,
    ai: 0,
    design: 0,
    business: 0
};

const question = document.getElementById("question");
const answers = document.getElementById("answers");

const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");
const progressValue = document.getElementById("progressValue");

const resultBox = document.getElementById("resultBox");

const careerIcon = document.getElementById("careerIcon");
const careerResult = document.getElementById("careerResult");
const careerDescription = document.getElementById("careerDescription");

const careerSkills = document.getElementById("careerSkills");

const careerDifficulty = document.getElementById("careerDifficulty");
const careerLevel = document.getElementById("careerLevel");

const careerProjects = document.getElementById("careerProjects");
const careerRoadmap = document.getElementById("careerRoadmap");

const learningTime = document.getElementById("learningTime");
const careerDemand = document.getElementById("careerDemand");
const careerSalary = document.getElementById("careerSalary");

const matchBar = document.getElementById("matchBar");
const matchPercent = document.getElementById("matchPercent");

const learnPathBtn = document.getElementById("learnPathBtn");
const restartBtn = document.getElementById("restartBtn");

// ==========================================
// Load Question
// ==========================================

function loadQuestion() {

    const q = questions[currentQuestion];

    question.textContent = q.question;

    answers.innerHTML = "";

    selectedAnswer = null;

    q.answers.forEach(answer => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent = answer.text;

        button.onclick = () => {

            document.querySelectorAll(".answer-btn").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedAnswer = answer.type;

        };

        answers.appendChild(button);

    });

    const progress =
        Math.round((currentQuestion / questions.length) * 100);

    progressBar.style.width = progress + "%";

    progressValue.textContent = progress + "%";

}

// ==========================================
// Next Button
// ==========================================

nextBtn.onclick = () => {

    if (!selectedAnswer) {

        alert("من فضلك اختر إجابة أولاً");

        return;

    }

    scores[selectedAnswer]++;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

};

// ==========================================
// Show Result
// ==========================================

function showResult() {

    document.querySelector(".question-box").style.display = "none";
    resultBox.style.display = "block";

    progressBar.style.width = "100%";
    progressValue.textContent = "100%";

    let careerKey = "web";
    let highest = 0;

    for (const key in scores) {

        if (scores[key] > highest) {

            highest = scores[key];
            careerKey = key;

        }

    }

    const career = careerData[careerKey];
// ==========================================
// Save Selected Career
// ==========================================

localStorage.setItem(
    "selectedCareer",
    careerKey
);

console.log(
    "🎯 Selected Career Saved:",
    careerKey
);
    const percent =
        Math.round((highest / questions.length) * 100);

    careerIcon.textContent = career.icon;
    careerResult.textContent = career.title;
    careerDescription.textContent = career.description;

    learningTime.textContent = career.learningTime;
    careerDemand.textContent = career.demand;
    careerSalary.textContent = career.salary;

    careerDifficulty.textContent = career.difficulty;
    careerLevel.textContent = career.level;

    careerSkills.innerHTML = "";

    career.skills.forEach(skill => {

        careerSkills.innerHTML += `<li>✅ ${skill}</li>`;

    });

    careerProjects.innerHTML = "";

    career.projects.forEach(project => {

        careerProjects.innerHTML += `<li>🚀 ${project}</li>`;

    });

    careerRoadmap.innerHTML = "";

    career.roadmap.forEach((step, index) => {

        careerRoadmap.innerHTML += `
            <div class="road-item">
                ${index + 1}️⃣ ${step}
            </div>
        `;

    });

    matchBar.style.width = percent + "%";
    matchPercent.textContent = percent + "%";

    // صفحة المسار
    learnPathBtn.href = `career.html?career=${careerKey}`;

}

// ==========================================
// Restart
// ==========================================

restartBtn.onclick = () => {

    currentQuestion = 0;

    selectedAnswer = null;

    scores = {
        web: 0,
        ai: 0,
        design: 0,
        business: 0
    };

    resultBox.style.display = "none";

    document.querySelector(".question-box").style.display = "block";

    progressBar.style.width = "0%";
    progressValue.textContent = "0%";

    loadQuestion();

};

// ==========================================
// Start
// ==========================================

loadQuestion();