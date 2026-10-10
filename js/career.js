/* ==========================================
        MASAR AI V4 STABLE
        career.js
========================================== */

const params = new URLSearchParams(window.location.search);

const careerKey = params.get("career") || "web";

const career = careerData[careerKey];

if (!career) {

    window.location.href = "assessment.html";

}

//========================
// العناصر
//========================

const careerIcon = document.getElementById("careerIcon");
const careerTitle = document.getElementById("careerTitle");
const careerDescription = document.getElementById("careerDescription");

const learningTime = document.getElementById("learningTime");
const careerDemand = document.getElementById("careerDemand");
const careerSalary = document.getElementById("careerSalary");
const careerLevel = document.getElementById("careerLevel");

const skillsContainer = document.getElementById("skillsContainer");
const roadmapContainer = document.getElementById("roadmapContainer");
const coursesContainer = document.getElementById("coursesContainer");
const toolsContainer = document.getElementById("toolsContainer");
const projectsContainer = document.getElementById("projectsContainer");
const jobsContainer = document.getElementById("jobsContainer");
const careerTip = document.getElementById("careerTip");

const startLearningBtn =
document.getElementById("startLearningBtn");

//========================
// البيانات الأساسية
//========================

careerIcon.textContent = career.icon;

careerTitle.textContent = career.title;

careerDescription.textContent =
career.description;

learningTime.textContent =
career.learningTime;

careerDemand.textContent =
career.demand;

careerSalary.textContent =
career.salary;

careerLevel.textContent =
career.level;

//========================
// Skills
//========================

career.skills.forEach(skill => {

    skillsContainer.innerHTML += `
        <div class="skill-card">
            ✅ ${skill}
        </div>
    `;

});

//========================
// Roadmap
//========================

career.roadmap.forEach((step,index)=>{

    roadmapContainer.innerHTML += `
        <div class="road-item">

            ${index+1}️⃣ ${step}

        </div>
    `;

});

//========================
// Courses
//========================

career.courses.forEach(course=>{

coursesContainer.innerHTML += `

<div class="course-card">

<h3>${course.image || "🎓"} ${course.title}</h3>

<p>${course.provider}</p>

<a href="${course.link}"
target="_blank"
class="btn">

فتح الكورس

</a>

</div>

`;

});

//========================
// Tools
//========================

career.tools.forEach(tool=>{

toolsContainer.innerHTML +=`

<div class="tool-card">

🛠 ${tool}

</div>

`;

});

//========================
// Projects
//========================

career.projects.forEach(project=>{

projectsContainer.innerHTML +=`

<div class="project-card">

🚀 ${project}

</div>

`;

});

//========================
// Jobs
//========================

career.jobs.forEach(job=>{

jobsContainer.innerHTML +=`

<div class="job-card">

💼 ${job}

</div>

`;

});

//========================
// Tip
//========================

careerTip.textContent =
career.tip;

//========================
// Dashboard
//========================

startLearningBtn.href =
`dashboard(2).html?career=${careerKey}`;
