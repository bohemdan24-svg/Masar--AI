// ==========================================
// MASAR AI V4 - Dashboard
// ==========================================

// الحصول على اسم المسار من الرابط
const params = new URLSearchParams(window.location.search);

const careerKey = params.get("career");

// إذا لم يوجد مسار ارجع للاختبار
if (!careerKey || !careerData[careerKey]) {

    window.location.href = "assessment.html";

}

// بيانات المسار
const career = careerData[careerKey];
document.getElementById("statSkills").textContent =
career.skills.length;

document.getElementById("statRoadmap").textContent =
career.roadmap.length;

document.getElementById("statTime").textContent =
career.learningTime;
// العنوان
document.getElementById("dashTitle").textContent =
career.icon + " " + career.title;

// الوصف
document.getElementById("dashDesc").textContent =
career.description;

// المعلومات
document.getElementById("dashTime").textContent =
career.learningTime;

document.getElementById("dashDemand").textContent =
career.demand;

document.getElementById("dashSalary").textContent =
career.salary;

// المهارات
const skills = document.getElementById("dashSkills");

career.skills.forEach(skill => {

    skills.innerHTML += `
        <li>✅ ${skill}</li>
    `;

});

// =========================
// Roadmap + Progress
// =========================

const roadmap = document.getElementById("dashRoadmap");

const progressKey = `progress_${careerKey}`;

let savedProgress =
JSON.parse(localStorage.getItem(progressKey)) || [];

career.roadmap.forEach((step, index) => {

    roadmap.innerHTML += `

    <div class="learning-item">

        <input
            type="checkbox"
            class="lesson-check"
            data-index="${index}"
            ${savedProgress[index] ? "checked" : ""}
        >

        <span>${step}</span>

    </div>

    `;

});

updateProgress();

// =========================
// Progress System
// =========================

const checks =
document.querySelectorAll(".lesson-check");

checks.forEach(check => {

    check.addEventListener("change", () => {

        let progress = [];

        checks.forEach(c => {

            progress.push(c.checked);

        });

        localStorage.setItem(
            progressKey,
            JSON.stringify(progress)
        );

        updateProgress();

    });

});

function updateProgress() {

    const total = checks.length;

    let completed = 0;

    checks.forEach(c => {

        if(c.checked){

            completed++;

        }

    });

    const percent =
    Math.round((completed / total) * 100);

    document.getElementById(
        "learningProgressBar"
    ).style.width = percent + "%";

    document.getElementById(
        "learningProgressText"
    ).textContent = percent + "%";

    if(percent === 100){

        alert("🎉 مبروك! لقد أنهيت هذا المسار بنجاح.");

    }

}

