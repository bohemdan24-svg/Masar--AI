// ==========================================
// Masar AI Dashboard
// XP Engine
// Version 6.5
// ==========================================

import {
    isDailyMissionCompleted,
    getDailyMissionXP
} from "./daily-mission.js";


// ==========================================
// CALCULATE XP
// ==========================================

export function calculateXP(
    progressData,
    projectProgress = {}
) {

    const roadmapXP =
        progressData.completed.length * 100;


    const projectXP =
        Object.values(projectProgress)
            .filter(
                project =>
                    project &&
                    project.completed === true
            )
            .reduce(
                (
                    total,
                    project
                ) =>
                    total +
                    (project.projectXP || 150),
                0
            );


    const dailyMissionXP =
        isDailyMissionCompleted()
            ? getDailyMissionXP()
            : 0;


    return (
        roadmapXP +
        projectXP +
        dailyMissionXP
    );

}
// ==========================================
// MAX XP
// ==========================================

export function getMaxXP(career) {

    const roadmapXP =
        career.roadmap.length * 100;


    const projectCount =
        Array.isArray(career.projects)
            ? career.projects.length
            : 0;


    const projectXP =
        projectCount * 150;


    return roadmapXP + projectXP;

}


// ==========================================
// UPDATE XP UI
// ==========================================

export function updateXP(
    career,
    progressData,
    projectProgress = {}
) {

    const xp =
        calculateXP(
            progressData,
            projectProgress
        );


    const maxXP =
        getMaxXP(
            career
        );


    const xpFill =
        document.getElementById(
            "xpFill"
        );


    const xpPoints =
        document.getElementById(
            "xpPoints"
        );


    if (xpFill) {

        const percent =
            maxXP > 0
                ? Math.min(
                    (xp / maxXP) * 100,
                    100
                )
                : 0;


        xpFill.style.width =
            percent + "%";

    }


    if (xpPoints) {

        xpPoints.textContent =
            `${xp} XP`;

    }


    return xp;

}