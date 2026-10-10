// ==========================================
// Masar AI Dashboard
// Achievement Engine
// Version 6.5
// ==========================================

const achievements = [

    {
        id: "first_step",

        title: "🚀 أول خطوة",

        description: "أكملت أول درس.",

        check(
            progressData,
            xp,
            projectProgress
        ) {

            return (
                progressData.completed.length >= 1
            );

        }

    },


    {
        id: "three_steps",

        title: "📚 بداية قوية",

        description: "أكملت 3 دروس.",

        check(
            progressData,
            xp,
            projectProgress
        ) {

            return (
                progressData.completed.length >= 3
            );

        }

    },


    {
        id: "halfway",

        title: "🔥 نصف الطريق",

        description: "وصلت إلى 50٪ من المسار.",

        check(
            progressData,
            xp,
            projectProgress
        ) {

            return (
                progressData.percent >= 50
            );

        }

    },


    {
        id: "completed_path",

        title: "🏆 أنهيت المسار",

        description: "أكملت المسار بالكامل.",

        check(
            progressData,
            xp,
            projectProgress
        ) {

            return (
                progressData.percent >= 100
            );

        }

    },


    {
        id: "xp_1000",

        title: "⭐ محترف",

        description: "جمعت 1000 نقطة XP.",

        check(
            progressData,
            xp,
            projectProgress
        ) {

            return xp >= 1000;

        }

    },


    // ==========================================
    // PROJECT ACHIEVEMENT
    // ==========================================

    {
        id: "first_project",

        title: "🚀 أول مشروع",

        description: "أكملت أول مشروع عملي.",

        check(
            progressData,
            xp,
            projectProgress = {}
        ) {

            return Object.values(
                projectProgress
            ).some(
                project =>
                    project &&
                    project.completed === true
            );

        }

    }

];


// ==========================================
// Calculate Achievements
// ==========================================

export function calculateAchievements(
    progressData,
    xp,
    projectProgress = {}
) {

    return achievements.filter(

        achievement =>
            achievement.check(
                progressData,
                xp,
                projectProgress
            )

    );

}