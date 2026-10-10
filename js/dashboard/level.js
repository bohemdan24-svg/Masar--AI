// ==========================================
// Masar AI Dashboard
// Level Engine
// Version 6.5
// ==========================================

export function calculateLevel(xp) {

    if (xp >= 1200) {

        return "Master 👑";

    }

    if (xp >= 800) {

        return "Professional";

    }

    if (xp >= 500) {

        return "Developer";

    }

    if (xp >= 200) {

        return "Learner";

    }

    return "Explorer";

}