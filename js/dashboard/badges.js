// ==========================================
// Masar AI Dashboard
// Badge Engine
// ==========================================

const badgeMap = {

    first_step: {

        id: "beginner",

        icon: "🟢",

        title: "Beginner"

    },

    three_steps: {

        id: "learner",

        icon: "🔵",

        title: "Learner"

    },

    halfway: {

        id: "dedicated",

        icon: "🟣",

        title: "Dedicated"

    },

    completed_path: {

        id: "master",

        icon: "🟡",

        title: "Master"

    },

    xp_1000: {

        id: "legend",

        icon: "🔥",

        title: "Legend"

    },

    first_project: {

        id: "project_builder",

        icon: "🚀",

        title: "Project Builder"

    }

};
// ==========================================
// Calculate Badges
// ==========================================

export function calculateBadges(achievements) {

    return achievements

        .map(item => badgeMap[item.id])

        .filter(Boolean);

}