// ==========================================
// Masar AI Dashboard
// Firebase Progress Sync
// Version 6.5
// ==========================================

import { auth } from "../firebase-config.js";

import { saveUserProgress } from "../dashboard-firebase.js";


// ==========================================
// Sync Progress
// ==========================================

export async function syncProgress(
    career,
    progressData,
    stats = {}
) {

    // ==========================================
    // Validate Progress
    // ==========================================

    if (!progressData) {

        console.warn(
            "⚠️ No progress data to sync."
        );

        return false;

    }


    // ==========================================
    // Wait for authenticated user
    // ==========================================

    const user = auth.currentUser;


    if (!user) {

        console.warn(
            "⚠️ No logged in user."
        );

        return false;

    }


    try {

        // ==========================================
        // Prepare data
        // ==========================================

        const data = {

            career,

            progress:
                Number(progressData.percent) || 0,

            completed:
                Array.isArray(progressData.completed)
                    ? progressData.completed
                    : [],

            xp:
                Number(stats.xp) || 0,

            level:
                stats.level || "Explorer",

            achievements:
                Array.isArray(stats.achievements)
                    ? stats.achievements
                    : [],

            badges:
                Array.isArray(stats.badges)
                    ? stats.badges
                    : [],

            updatedAt:
                Date.now()

        };

        // ==========================================
        // Save to Firebase
        // ==========================================

        const saved =
            await saveUserProgress(data);


        if (!saved) {

            console.warn(
                "⚠️ Progress Sync Failed."
            );

            return false;

        }


        console.log(
            "☁️ Progress Synced Successfully"
        );


        return true;

    }

    catch (error) {

        console.error(
            "❌ Progress Sync Error:",
            error
        );


        return false;

    }

}