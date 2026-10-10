import { calculateLevel } from "./level.js";
import { calculateAchievements } from "./achievements.js";

// ==========================================
// Masar AI Dashboard
// Analytics Engine
// ==========================================

export function updateAnalytics(
    career,
    progressData,
    xp,
    projectProgress
) {
    const analyticsCourses =
        document.getElementById("analyticsCourses");

    const analyticsHours =
        document.getElementById("analyticsHours");

    const analyticsLevel =
        document.getElementById("analyticsLevel");

    const analyticsAchievements =
        document.getElementById("analyticsAchievements");

    if (analyticsCourses) {

        analyticsCourses.textContent =
            career.courses.length;

    }

    if (analyticsHours) {

        analyticsHours.textContent =
            career.learningTime;

    }

const level =
    calculateLevel(xp);

    if (analyticsLevel) {

        analyticsLevel.textContent =
            level;

    }

const achievements =
    calculateAchievements(
        progressData,
        xp,
        projectProgress
    );
    
    if (analyticsAchievements) {

analyticsAchievements.textContent =
    achievements.length;
    }

    console.log("📊 Analytics Updated");

}