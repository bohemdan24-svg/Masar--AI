/* ==========================================
        MASAR AI V6
        DASHBOARD ENGINE
        CLEAN STABLE CONTROLLER
========================================== */

import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


import { calculateXP } from "./dashboard/xp.js";

import { calculateLevel } from "./dashboard/level.js";

import { calculateAchievements } from "./dashboard/achievements.js";

import { calculateBadges } from "./dashboard/badges.js";

import { updateAnalytics } from "./dashboard/analytics.js";
import { syncProgress } from "./dashboard/progress.sync.js";
import {
    updateHero,
    updateStats,
    updateProgress,
    updateLevelUI,
    updateProfileUI,
    updateXPUI,
    updateAchievements,
    updateBadges
} from "./dashboard/ui.js";

import { loadRoadmap }
from "./dashboard/roadmap.js";

import { loadCourses }
from "./dashboard/courses.js";

import { loadProjects }
from "./dashboard/projects.js";
console.log("🧪 BEFORE DAILY MISSION IMPORT");
import { careerData } from "./career-data.js";
import {
    getDailyMission,
    completeDailyMission,
    isDailyMissionCompleted,
    getDailyMissionXP
} from "./dashboard/daily-mission.js";

console.log("🧪 AFTER DAILY MISSION IMPORT");
console.log("🎯 Daily Mission Import Check:", {
    getDailyMission,
    completeDailyMission,
    isDailyMissionCompleted,
    getDailyMissionXP
});
/* ==========================================
        DASHBOARD STATE
========================================== */

let currentCareerKey = null;

let currentCareer = null;

let progressData = {

    completed: [],

    percent: 0

};

let userStats = {

    xp: 0,

    level: "Explorer",

    achievements: [],

    badges: []

};


/* ==========================================
        LOG
========================================== */

console.log(
    "Masar AI V6 Dashboard Loaded 🚀"
);


/* ==========================================
        GET CAREER KEY
========================================== */

function getCareerKey() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    return (
        params.get("career") ||
        localStorage.getItem("selectedCareer") ||
        "web"
    );

}


/* ==========================================
        LOAD CAREER
========================================== */

function loadCareer() {

    currentCareerKey =
        getCareerKey();


    /*
        careerData is loaded before dashboard.js
        from dashboard.html.
    */

    if (
        typeof careerData === "undefined"
    ) {

        console.error(
            "❌ careerData is not available."
        );

        return false;

    }


    currentCareer =
        careerData[currentCareerKey];


    if (!currentCareer) {

        console.warn(
            "⚠️ Career not found:",
            currentCareerKey
        );

        currentCareerKey = "web";

        currentCareer =
            careerData.web;

    }


    localStorage.setItem(
        "selectedCareer",
        currentCareerKey
    );


    console.log(
        "Current Career:",
        currentCareerKey
    );


    return true;

}


/* ==========================================
        LOAD LOCAL PROGRESS
========================================== */

function loadProgress() {

    const key =
        `masarProgress_${currentCareerKey}`;


    const saved =
        localStorage.getItem(key);


    if (saved) {

        try {

            const parsed =
                JSON.parse(saved);


            progressData = {

                completed:
                    Array.isArray(parsed.completed)
                        ? parsed.completed
                        : [],

                percent:
                    Number(parsed.percent) || 0

            };

        }

        catch (error) {

            console.warn(
                "⚠️ Invalid progress data. Resetting.",
                error
            );

            progressData = {

                completed: [],

                percent: 0

            };

        }

    }


    console.log(
        "Progress Loaded:",
        progressData
    );

}

// ==========================================
// LOAD PROJECT PROGRESS
// ==========================================

function loadProjectProgress() {

    const key =
        `masarProjects_${currentCareerKey}`;

    const saved =
        localStorage.getItem(key);

    if (!saved) {

        return {};

    }

    try {

        const parsed =
            JSON.parse(saved);

        if (
            parsed &&
            typeof parsed === "object" &&
            !Array.isArray(parsed)
        ) {

            return parsed;

        }

    }

    catch (error) {

        console.warn(
            "⚠️ Invalid project progress data.",
            error
        );

    }

    return {};

}
/* ==========================================
        CALCULATE USER STATS
========================================== */

function calculateUserStats() {

    /*
        XP
    */

const projectProgress =
    loadProjectProgress();


userStats.xp =
    calculateXP(
        progressData,
        projectProgress
    );

    /*
        Level
        level.js expects percent.
    */
userStats.level =
    calculateLevel(
        userStats.xp
    );

console.log(
    "🏆 Calculated Level:",
    userStats.level
);    /*
        Achievements
    */

userStats.achievements =
    calculateAchievements(
        progressData,
        userStats.xp,
        projectProgress
    );

    /*
        Badges
    */

    userStats.badges =
        calculateBadges(
            userStats.achievements
        );


    console.log(
        "User Stats:",
        userStats
    );

}






/* ==========================================
        ROADMAP STEP TOGGLE
========================================== */

async function handleRoadmapStep(index) {

    if (!currentCareer) {

        console.warn(
            "⚠️ Career not loaded."
        );

        return;
    }


    // ==========================================
    // TOGGLE STEP
    // ==========================================

    const position =
        progressData.completed.indexOf(index);

    if (position === -1) {

        // Complete step
        progressData.completed.push(index);

        // Complete daily mission once per day
        if (!isDailyMissionCompleted()) {

            completeDailyMission();

            console.log(
                "🎯 Daily Mission Completed +50 XP"
            );
        }

    } else {

        // Uncomplete step
        progressData.completed.splice(
            position,
            1
        );
    }


    // ==========================================
    // SORT COMPLETED STEPS
    // ==========================================

    progressData.completed.sort(
        (a, b) => a - b
    );


    // ==========================================
    // CALCULATE PERCENT
    // ==========================================

    const totalSteps =
        currentCareer.roadmap.length;

    progressData.percent =
        totalSteps > 0
            ? Math.round(
                (
                    progressData.completed.length /
                    totalSteps
                ) * 100
            )
            : 0;


    console.log(
        "📈 Progress Updated:",
        progressData
    );


    // ==========================================
    // RECALCULATE STATS
    // ==========================================

    calculateUserStats();


    // ==========================================
    // UPDATE UI
    // ==========================================

    updateDashboardUI();


    // ==========================================
    // ANALYTICS
    // ==========================================

    updateDashboardAnalytics();


    // ==========================================
    // SAVE LOCAL
    // ==========================================

    saveLocalProgress();


    // ==========================================
    // SYNC FIREBASE
    // ==========================================

    await syncProgress(

        currentCareerKey,

        progressData,

        userStats

    );


    console.log(
        "🔄 Roadmap Progress Synced"
    );

    updateDailyMission();
}
/* ==========================================
        UPDATE DASHBOARD UI
========================================== */

function updateDashboardUI() {

    if (!currentCareer) return;


    /*
        Hero
    */

    updateHero(
        currentCareer
    );


    /*
        Statistics
    */

    updateStats(
        currentCareer
    );


    /*
        Progress
    */

    updateProgress(
        progressData,
        currentCareer.roadmap.length
    );


    /*
        XP
    */

updateXPUI(
    userStats.xp,
    currentCareer
);

updateLevelUI(
    userStats.level
);

updateProfileUI(
    progressData,
    userStats.xp
);

updateAchievements(
    userStats.achievements
);
/*
    Badges
*/

updateBadges(
    userStats.badges
);

    /*
        Roadmap
    */

loadRoadmap(
    currentCareer,
    progressData,
    handleRoadmapStep
);

    /*
        Courses
    */

    loadCourses(
        currentCareer
    );


    /*
        Projects
    */

    loadProjects(
        currentCareer
    );


    console.log(
        "🎨 Dashboard UI Updated"
    );

}


/* ==========================================
        SAVE LOCAL PROGRESS
========================================== */

function saveLocalProgress() {

    const key =
        `masarProgress_${currentCareerKey}`;


    localStorage.setItem(
        key,
        JSON.stringify(progressData)
    );


    console.log(
        "💾 Local Progress Saved"
    );

}


/* ==========================================
        UPDATE ANALYTICS
========================================== */

function updateDashboardAnalytics() {

    if (!currentCareer) return;

    const projectProgress =
        loadProjectProgress();

    updateAnalytics(
        currentCareer,
        progressData,
        userStats.xp,
        projectProgress
    );

}

/* ==========================================
        FIREBASE PROFILE DATA
========================================== */

async function saveDashboardData() {

    const synced =
        await syncProgress(
            currentCareerKey,
            progressData,
            userStats
        );

    if (synced) {

        console.log(
            "☁️ Dashboard Data Saved"
        );

    }

}
/* ==========================================
        WAIT FOR FIREBASE AUTH
========================================== */

function waitForUser() {

    return new Promise(
        (resolve) => {

            const unsubscribe =
                onAuthStateChanged(
                    auth,
                    (user) => {

                        unsubscribe();

                        resolve(user);

                    }
                );

        }
    );

}

/* ==========================================
        UPDATE DAILY MISSION
========================================== */

function updateDailyMission() {

    const container =
        document.getElementById(
            "dailyMissionContainer"
        );

    if (!container) {

        console.warn(
            "⚠️ Daily Mission Container not found."
        );

        return;

    }

    const mission =
        getDailyMission(
            progressData
        );

    const completed =
        isDailyMissionCompleted();

    container.innerHTML = `

        <div class="daily-mission-card">

            <h3>
                ${mission.title}
            </h3>

            <p>
                ${mission.description}
            </p>

            <strong>
                +${getDailyMissionXP()} XP
            </strong>

            <div>

                ${
                    completed
                        ? "✅ تمت المهمة اليوم"
                        : "🎯 المهمة متاحة"
                }

            </div>

        </div>

    `;

    console.log(
        "🎯 Daily Mission UI Updated:",
        {
            mission,
            completed
        }
    );

}
/* ==========================================
        DASHBOARD INITIALIZATION
========================================== */

async function initDashboard() {
    updateDailyMission();
    console.log(
        "🚀 Initializing Dashboard..."
    );


    /*
        1
        Load Career
    */

    const careerLoaded =
        loadCareer();


    if (!careerLoaded) {

        return;

    }


    /*
        2
        Load Local Progress
    */

    loadProgress();


    /*
        3
        Calculate XP / Level /
        Achievements / Badges
    */

    calculateUserStats();


    /*
        4
        Update UI
    */

    updateDashboardUI();


    /*
        5
        Analytics
    */

    updateDashboardAnalytics();


    /*
        6
        Wait for Firebase Auth
    */

    const user =
        await waitForUser();


    if (user) {

        console.log(
            "🔐 Firebase User Ready:",
            user.email
        );


        /*
            7
            Save dashboard data
        */

        await saveDashboardData();

    }

    else {

        console.warn(
            "⚠️ No authenticated Firebase user."
        );

    }


    /*
        8
        Save local progress
    */

    saveLocalProgress();


    console.log(
        "Masar AI V6 Dashboard Ready 🚀"
    );

}


/* ==========================================
        START DASHBOARD
========================================== */

initDashboard();