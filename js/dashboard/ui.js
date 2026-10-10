// ==========================================
// Masar AI Dashboard
// UI Engine
// ==========================================


// ==========================================
// UPDATE HERO
// ==========================================

export function updateHero(career) {

    const title =
        document.getElementById("dashboardCareer");

    const description =
        document.getElementById("dashboardDescription");


    if (title) {

        title.innerHTML =
            `${career.icon} ${career.title}`;

    }


    if (description) {

        description.textContent =
            career.description;

    }

}


// ==========================================
// UPDATE STATS
// ==========================================

export function updateStats(career) {

    const coursesCount =
        document.getElementById("coursesCount");

    const projectsCount =
        document.getElementById("projectsCount");

    const learningHours =
        document.getElementById("learningHours");


    if (coursesCount) {

        coursesCount.textContent =
            career.courses.length;

    }


    if (projectsCount) {

        projectsCount.textContent =
            career.projects.length;

    }


    if (learningHours) {

        learningHours.textContent =
            career.learningTime;

    }

}


// ==========================================
// UPDATE PROGRESS
// ==========================================

export function updateProgress(
    progressData,
    totalSteps
) {

    const percent =
        progressData.percent;


    const progressFill =
        document.getElementById(
            "progressFill"
        );


    const progressPercent =
        document.getElementById(
            "progressPercent"
        );


    const completedLessons =
        document.getElementById(
            "completedLessons"
        );


    const remainingLessons =
        document.getElementById(
            "remainingLessons"
        );


    const totalLessons =
        document.getElementById(
            "totalLessons"
        );


    if (progressFill) {

        progressFill.style.width =
            percent + "%";

    }


    if (progressPercent) {

        progressPercent.textContent =
            percent + "%";

    }


    if (completedLessons) {

        completedLessons.textContent =
            progressData.completed.length;

    }


    if (remainingLessons) {

        remainingLessons.textContent =
            Math.max(
                totalSteps -
                progressData.completed.length,
                0
            );

    }


    if (totalLessons) {

        totalLessons.textContent =
            totalSteps;

    }


    console.log(
        "🎨 Progress UI Updated"
    );

}


// ==========================================
// UPDATE LEVEL
// ==========================================

export function updateLevelUI(level) {

    const levelElement =
        document.getElementById(
            "userLevel"
        );


    if (!levelElement) {

        return;

    }


    levelElement.textContent =
        level || "Explorer";

}


// ==========================================
// UPDATE PROFILE
// ==========================================

export function updateProfileUI(
    progressData,
    xp
) {

    const profileProgress =
        document.getElementById(
            "profileProgress"
        );


    const profileXP =
        document.getElementById(
            "profileXP"
        );


    const percent =
        progressData &&
        Number.isFinite(
            Number(progressData.percent)
        )
            ? Number(progressData.percent)
            : 0;


    const safeXP =
        Number.isFinite(
            Number(xp)
        )
            ? Number(xp)
            : 0;


    if (profileProgress) {

        profileProgress.textContent =
            `${percent}%`;

    }


    if (profileXP) {

        profileXP.textContent =
            `${safeXP} XP`;

    }

}


// ==========================================
// UPDATE XP
// ==========================================

export function updateXPUI(
    xp,
    career
) {

    const xpPoints =
        document.getElementById(
            "xpPoints"
        );


    const xpFill =
        document.getElementById(
            "xpFill"
        );


    const safeXP =
        Number.isFinite(
            Number(xp)
        )
            ? Number(xp)
            : 0;


    if (xpPoints) {

        xpPoints.textContent =
            `${safeXP} XP`;

    }


    if (
        !xpFill ||
        !career ||
        !Array.isArray(career.roadmap)
    ) {

        return;

    }


    const totalXP =
        career.roadmap.length * 100;


    const percent =
        totalXP > 0
            ? Math.min(
                Math.max(
                    (safeXP / totalXP) * 100,
                    0
                ),
                100
            )
            : 0;


    xpFill.style.width =
        `${percent}%`;

}


// ==========================================
// UPDATE ACHIEVEMENTS
// ==========================================

export function updateAchievements(
    achievements
) {
const achievementCount =
    document.getElementById(
        "achievementCount"
    );

if (achievementCount) {

    achievementCount.textContent =
        Array.isArray(achievements)
            ? achievements.length
            : 0;

}
    const container =
        document.querySelector(
            ".achievements-grid"
        );


    if (!container) {

        console.warn(
            "⚠️ Achievements container not found."
        );

        return;

    }


    container.innerHTML = "";


    if (
        !Array.isArray(achievements) ||
        achievements.length === 0
    ) {

        container.innerHTML = `

            <div class="achievement-card">

                <i class="fas fa-lock"></i>

                <h3>
                    لا توجد إنجازات بعد
                </h3>

                <p>
                    أكمل مراحل المسار لفتح إنجازات جديدة.
                </p>

            </div>

        `;


        console.log(
            "🏆 No Achievements Yet"
        );

        return;

    }


    achievements.forEach(
        achievement => {

            const card =
                document.createElement("div");


            card.className =
                "achievement-card";


            card.innerHTML = `

                <i class="fas fa-trophy"></i>

                <h3>
                    ${achievement.title}
                </h3>

                <p>
                    ${achievement.description}
                </p>

            `;


            container.appendChild(
                card
            );

        }
    );


    console.log(
        "🏆 Achievements UI Updated:",
        achievements
    );

}


// ==========================================
// UPDATE BADGES
// ==========================================

export function updateBadges(
    badges
) {

    const container =
        document.getElementById(
            "badgesContainer"
        );


    if (!container) {

        console.warn(
            "⚠️ Badges container not found."
        );

        return;

    }


    container.innerHTML = "";


    // ==========================================
    // ALL AVAILABLE BADGES
    // ==========================================

    const allBadges = [

        {
            id: "beginner",
            icon: "🟢",
            title: "Beginner",
            description:
                "أكملت أول خطوة في رحلتك."
        },

        {
            id: "learner",
            icon: "🔵",
            title: "Learner",
            description:
                "أكملت 3 مراحل من المسار."
        },

        {
            id: "dedicated",
            icon: "🟣",
            title: "Dedicated",
            description:
                "وصلت إلى 50% من المسار."
        },

        {
            id: "master",
            icon: "🟡",
            title: "Master",
            description:
                "أكملت المسار بالكامل."
        },

        {
            id: "legend",
            icon: "🔥",
            title: "Legend",
            description:
                "جمعت 1000 XP."
        }

    ];


    // ==========================================
    // RENDER BADGES
    // ==========================================

    allBadges.forEach(
        badge => {

            const earned =
                Array.isArray(badges) &&
                badges.some(
                    item =>
                        item &&
                        item.id === badge.id
                );


            const card =
                document.createElement("div");


            card.className =
                earned
                    ? "badge-card earned"
                    : "badge-card locked";


            card.innerHTML = `

                <div class="badge-icon">

                    ${
                        earned
                            ? badge.icon
                            : "🔒"
                    }

                </div>

                <h3>
                    ${badge.title}
                </h3>

                <p>
                    ${badge.description}
                </p>

                ${
                    earned
                        ? `
                            <span class="badge-status">
                                ✓ مكتسبة
                            </span>
                          `
                        : `
                            <span class="badge-status">
                                🔒 لم تُكتسب بعد
                            </span>
                          `
                }

            `;


            container.appendChild(
                card
            );

        }
    );


    console.log(
        "🏅 Badges UI Updated:",
        badges
    );

}