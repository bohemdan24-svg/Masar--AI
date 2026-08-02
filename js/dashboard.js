/* ==========================================
        MASAR AI V5
        DASHBOARD ENGINE
        PART 1
========================================== */


let currentCareer = null;
let progressKey = "";

let progressData = {
    completed: [],
    percent: 0
};
document.addEventListener(
"DOMContentLoaded",
()=>{


console.log(
"Dashboard V5 Loaded 🚀"
);



/* ==========================
        GET CAREER
========================== */


const urlParams =
new URLSearchParams(
window.location.search
);



const careerKey =
urlParams.get("career")
||
localStorage.getItem(
"selectedCareer"
)
||
"web";
progressKey =
`masarProgress_${careerKey}`;


console.log(
"Career:",
careerKey
);




currentCareer =
careerData[careerKey];





if(!currentCareer){


console.error(
"Career Not Found"
);


return;


}

const analyticsCourses =
document.getElementById("analyticsCourses");

const analyticsHours =
document.getElementById("analyticsHours");

if(analyticsCourses){

analyticsCourses.textContent =
currentCareer.courses.length;

}

if(analyticsHours){

analyticsHours.textContent =
currentCareer.learningTime;

}




/* ==========================
        SAVE CAREER
========================== */


localStorage.setItem(
"selectedCareer",
careerKey
);







/* ==========================
        HERO
========================== */


const title =
document.getElementById(
"dashboardCareer"
);



const description =
document.getElementById(
"dashboardDescription"
);





if(title){

title.innerHTML =
`
${currentCareer.icon}
${currentCareer.title}
`;

}




if(description){

description.textContent =
currentCareer.description;

}







/* ==========================
        STATS
========================== */



const coursesCount =
document.getElementById(
"coursesCount"
);



const projectsCount =
document.getElementById(
"projectsCount"
);



const learningHours =
document.getElementById(
"learningHours"
);





if(coursesCount){

coursesCount.textContent =
currentCareer.courses.length;

}





if(projectsCount){

projectsCount.textContent =
currentCareer.projects.length;

}





if(learningHours){

learningHours.textContent =
currentCareer.learningTime;

}





/* ==========================
        ROADMAP
========================== */


const roadmapContainer =
document.getElementById(
"roadmapContainer"
);




if(roadmapContainer){



roadmapContainer.innerHTML="";



currentCareer.roadmap.forEach(
(step,index)=>{



roadmapContainer.innerHTML +=

`

<div class="road-card">


<div class="road-number">

${index+1}

</div>



<div class="road-title">

${step}

</div>



</div>

`;



});


}







/* ==========================
        COURSES
========================== */


const coursesContainer =
document.getElementById(
"coursesContainer"
);



if(coursesContainer){


coursesContainer.innerHTML="";



currentCareer.courses.forEach(
(course)=>{


coursesContainer.innerHTML +=

`

<div class="course-card">


<div class="course-icon">

${course.image || "🎓"}

</div>



<h3>

${course.title}

</h3>



<p>

📌 ${course.provider}

</p>



<div class="course-info">

<span>

⏱️ ${course.duration || "غير محددة"}

</span>


<span>

⭐ ${course.level || "مبتدئ"}

</span>


</div>



<a

href="${course.link}"

target="_blank"

class="btn">

ابدأ التعلم 🚀

</a>



</div>

`;



});


}
/* ==========================
        PROJECTS
========================== */


const projectsContainer =
document.getElementById(
"projectsContainer"
);




if(projectsContainer){


projectsContainer.innerHTML="";



currentCareer.projects.forEach(
(project)=>{


projectsContainer.innerHTML +=

`

<div class="project-card">


<div class="project-icon">

🚀

</div>



<h3>

${project}

</h3>



<p>

طبق المهارات من خلال مشروع عملي.

</p>



</div>

`;



});


}




console.log(
"Dashboard Part 1 Ready ✅"
);



});


/* ==========================================
        MASAR AI V5
        PROGRESS SYSTEM
========================================== */



const savedProgress =
localStorage.getItem(progressKey);
if(savedProgress){

    try{

        progressData =
        JSON.parse(savedProgress);

    }catch(e){

        console.error(
            "Progress Load Error",
            e
        );

        progressData = {
            completed: [],
            percent: 0
        };

    }

}



function updateProgress(){



const total =
currentCareer.roadmap.length;



const completed =
progressData.completed.length;



let percent = 0;



if(total){

percent =
Math.round(
(completed / total) * 100
);

}



progressData.percent =
percent;



localStorage.setItem(
progressKey,
JSON.stringify(progressData)
);

updateAchievements();

const progressPercent =
document.getElementById(
"progressPercent"
);



if(progressPercent){

progressPercent.textContent =
percent + "%";
const completedBox =
document.getElementById("completedLessons");


if(completedBox){

    completedBox.style.transform="scale(1.1)";

    setTimeout(()=>{

        completedBox.style.transform="scale(1)";

    },250);

}}
const progressFill =
document.getElementById(
"progressFill"
);

if(progressFill){

progressFill.style.width =
percent + "%";

}
/* ==========================
        LIVE STATS
========================== */

const completedLessons =
document.getElementById("completedLessons");

const remainingLessons =
document.getElementById("remainingLessons");

const totalLessons =
document.getElementById("totalLessons");

if(completedLessons){

completedLessons.textContent = completed;

}

if(remainingLessons){

remainingLessons.textContent =
total - completed;

}

if(totalLessons){

totalLessons.textContent =
total;

}

}







function activateRoadmap(){



const roadmapCards =
document.querySelectorAll(
".road-card"
);

console.log(
"Saved Progress:",
progressData.completed
);


roadmapCards.forEach(
(card,index)=>{



if(
progressData.completed.includes(index)
){

card.classList.add(
"completed"
);

console.log(
"Completed Class Added",
card
);
}




card.onclick = ()=>{


if(
progressData.completed.includes(index)
){

return;

}


progressData.completed.push(index);



card.classList.add(
"completed"
);



updateProgress();
const analyticsLevel =
document.getElementById("analyticsLevel");


if(analyticsLevel){

    let level = "";

    if(progressData.percent < 20){

        level = "Explorer";

    }
    else if(progressData.percent < 40){

        level = "Learner";

    }
    else if(progressData.percent < 60){

        level = "Developer";

    }
    else if(progressData.percent < 80){

        level = "Professional";

    }
    else{

        level = "Master 👑";

    }


    analyticsLevel.textContent = level;

}const xpFill =
document.getElementById("xpFill");

if(xpFill){

const maxXP =
currentCareer.roadmap.length * 100;

xpFill.style.width =
(xp / maxXP) * 100 + "%";

}
const xpPoints =
document.getElementById("xpPoints");

if(xpPoints){

xpPoints.textContent =
xp + " XP";

}
updateAchievements();



console.log(
"Completed Step:",
index
);


};


});


}







setTimeout(()=>{

activateRoadmap();

updateProgress();

},100);




console.log(
"Progress System Ready ✅"
);


/* ==========================================
        MASAR AI V5
        ACHIEVEMENTS + CERTIFICATE
        PART 3
========================================== */



function updateAchievements(){


const achievementCount =
document.getElementById(
"achievementCount"
);



let achievements = 0;




if(
progressData.completed.length >= 1
){

achievements++;

}





if(
progressData.completed.length >= 3
){

achievements++;

}





if(
progressData.percent >= 100
){

achievements++;

}






if(achievementCount){


achievementCount.textContent =
achievements;
const analyticsAchievements =
document.getElementById(
"analyticsAchievements"
);

if(analyticsAchievements){

analyticsAchievements.textContent =
achievements;

}

}



}







updateAchievements();







/* ==========================
        CERTIFICATE
========================== */


const certificateBtn =
document.getElementById(
"certificateBtn"
);





if(certificateBtn){


certificateBtn.addEventListener(
"click",
()=>{



if(
progressData.percent < 100
){


alert(
"🔒 أكمل المسار بنسبة 100% للحصول على الشهادة"
);


return;


}





alert(
"🎉 مبروك! يمكنك إصدار شهادة Masar AI"
);



});



}







/* ==========================
        LAST VISIT
========================== */


localStorage.setItem(
"lastDashboardVisit",
new Date().toLocaleDateString()
);




console.log(
"Dashboard V5 Complete 🚀"
);