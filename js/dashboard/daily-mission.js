console.log("🔥 DAILY MISSION FILE LOADED");

// ==========================================

// Masar AI Dashboard
// Daily Mission Engine
// Version 6.5
// ==========================================

const DAILY_MISSION_XP = 50;


// ==========================================
// GET TODAY KEY
// ==========================================

function getTodayKey() {

    const today =
        new Date();

    return today
        .toISOString()
        .split("T")[0];

}


// ==========================================
// GET DAILY MISSION
// ==========================================

export function getDailyMission(
    progressData = {}
) {

    const today =
        getTodayKey();


    const completedSteps =
        Array.isArray(
            progressData.completed
        )
            ? progressData.completed.length
            : 0;


    return {

        id:
            `mission_${today}`,

        date:
            today,

        title:
            "أكمل خطوة من مسارك اليوم 🎯",

        description:
            completedSteps > 0
                ? "استمر في رحلة التعلم وأكمل خطوة جديدة من الـ Roadmap."
                : "ابدأ رحلتك اليوم بإكمال أول خطوة من الـ Roadmap.",

        xp:
            DAILY_MISSION_XP,

        completed:
            false

    };

}


// ==========================================
// COMPLETE DAILY MISSION
// ==========================================

export function completeDailyMission() {

    const today =
        getTodayKey();


    const storageKey =
        "masarDailyMission";


    const missionData = {

        date:
            today,

        completed:
            true,

        xp:
            DAILY_MISSION_XP,

        completedAt:
            Date.now()

    };


    localStorage.setItem(
        storageKey,
        JSON.stringify(
            missionData
        )
    );


    console.log(
        "🎯 Daily Mission Completed:",
        missionData
    );


    return missionData;

}


// ==========================================
// CHECK MISSION STATUS
// ==========================================

export function isDailyMissionCompleted() {

    const saved =
        localStorage.getItem(
            "masarDailyMission"
        );


    if (!saved) {

        return false;

    }


    try {

        const data =
            JSON.parse(saved);


        return (
            data &&
            data.date ===
                getTodayKey() &&
            data.completed === true
        );

    }

    catch (error) {

        console.warn(
            "⚠️ Invalid daily mission data.",
            error
        );


        return false;

    }

}


// ==========================================
// GET MISSION XP
// ==========================================

export function getDailyMissionXP() {

    return DAILY_MISSION_XP;

}


// ==========================================
// ENGINE READY
// ==========================================

console.log(
    "🎯 Daily Mission Engine Loaded 🚀"
);