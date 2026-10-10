// ==========================================
// Masar AI Dashboard
// Projects Engine
// Version 6.5
// ==========================================

export function loadProjects(career) {

    const projectsContainer =
        document.getElementById("projectsContainer");


    if (!projectsContainer) {

        console.warn(
            "⚠️ Projects container not found."
        );

        return;

    }


    if (
        !career ||
        !Array.isArray(career.projects)
    ) {

        console.warn(
            "⚠️ No projects available for this career."
        );

        return;

    }


    // ==========================================
    // CAREER KEY
    // ==========================================

    const careerKey =
        localStorage.getItem("selectedCareer") ||
        "web";


    const storageKey =
        `masarProjects_${careerKey}`;


    // ==========================================
    // LOAD SAVED PROJECT DATA
    // ==========================================

    let projectProgress = {};


    try {

        const saved =
            localStorage.getItem(storageKey);


        if (saved) {

            const parsed =
                JSON.parse(saved);


            if (
                parsed &&
                typeof parsed === "object" &&
                !Array.isArray(parsed)
            ) {

                projectProgress = parsed;

            }

        }

    }

    catch (error) {

        console.warn(
            "⚠️ Invalid project progress data.",
            error
        );

    }

// ==========================================
// CLEAN OLD PROJECT PROGRESS
// ==========================================

const validProjectIds =
    career.projects.map(
        (_, index) =>
            `project_${index}`
    );


Object.keys(projectProgress).forEach(
    projectId => {

        if (
            !validProjectIds.includes(
                projectId
            )
        ) {

            delete projectProgress[
                projectId
            ];

        }

    }
);


saveProjects();
    // ==========================================
    // SAVE PROJECT DATA
    // ==========================================

    function saveProjects() {

        localStorage.setItem(
            storageKey,
            JSON.stringify(projectProgress)
        );

    }


    // ==========================================
    // CLEAR PROJECTS UI
    // ==========================================

    projectsContainer.innerHTML = "";


    // ==========================================
    // RENDER PROJECTS
    // ==========================================

    career.projects.forEach(
        (project, index) => {

            const projectId =
                `project_${index}`;


            const savedProject =
                projectProgress[projectId] || {};


            const started =
                savedProject.started === true;


            const completed =
                savedProject.completed === true;


            // ==========================================
            // CREATE CARD
            // ==========================================

            const card =
                document.createElement("div");


            card.className =
                `project-card ${
                    started
                        ? "started"
                        : ""
                } ${
                    completed
                        ? "completed"
                        : ""
                }`;


            card.dataset.projectId =
                projectId;


            // ==========================================
            // BUTTON STATE
            // ==========================================

            let buttonText =
                "ابدأ المشروع 🚀";


            if (started && !completed) {

                buttonText =
                    "أكمل المشروع 📚";

            }


            if (completed) {

                buttonText =
                    "✅ المشروع مكتمل";

            }


            // ==========================================
            // CARD CONTENT
            // ==========================================

            card.innerHTML = `

                <div class="project-icon">
                    🚀
                </div>

                <h3>
                    ${project}
                </h3>

                <p>
                    طبق المهارات من خلال مشروع عملي.
                </p>

                <div class="project-status">

                    ${
                        completed
                            ? "✅ تم تسليم المشروع"
                            : started
                                ? "📚 المشروع قيد التنفيذ"
                                : "⭕ المشروع لم يبدأ بعد"
                    }

                </div>

                <button
                    type="button"
                    class="btn project-start-btn"
                    data-project-id="${projectId}">

                    ${buttonText}

                </button>

                ${
                    started && !completed
                        ? `
                            <button
                                type="button"
                                class="btn project-submit-btn"
                                data-project-id="${projectId}">

                                📤 تسليم المشروع

                            </button>
                          `
                        : ""
                }

            `;


            // ==========================================
            // START / CONTINUE BUTTON
            // ==========================================

            const startButton =
                card.querySelector(
                    ".project-start-btn"
                );


            if (startButton) {

                startButton.addEventListener(
                    "click",
                    () => {

                        // --------------------------------
                        // COMPLETED PROJECT
                        // --------------------------------

                        if (completed) {

                            return;

                        }


                        // --------------------------------
                        // FIRST START
                        // --------------------------------

                        if (!started) {

                            projectProgress[projectId] = {

                                started: true,

                                completed: false,

                                startedAt:
                                    Date.now()

                            };


                            saveProjects();


                            // إعادة رسم المشاريع فقط
                            loadProjects(
                                career
                            );


                            console.log(
                                "🚀 Project Started:",
                                project
                            );


                            return;

                        }


                        // --------------------------------
                        // CONTINUE PROJECT
                        // --------------------------------

                        console.log(
                            "📚 Project Continued:",
                            project
                        );

                    }
                );

            }


            // ==========================================
            // SUBMIT PROJECT
            // ==========================================

            const submitButton =
                card.querySelector(
                    ".project-submit-btn"
                );


            if (submitButton) {

                submitButton.addEventListener(
                    "click",
                    () => {

                        // --------------------------------
                        // SAFETY CHECK
                        // --------------------------------

                        if (
                            projectProgress[projectId] &&
                            projectProgress[projectId].completed === true
                        ) {

                            return;

                        }


                        // --------------------------------
                        // CONFIRM
                        // --------------------------------

                        const confirmed =
                            window.confirm(
                                `هل أنهيت مشروع "${project}" وتريد تسليمه؟`
                            );


                        if (!confirmed) {

                            return;

                        }


                        // --------------------------------
                        // COMPLETE PROJECT
                        // --------------------------------

                        const completedAt =
                            Date.now();


                        projectProgress[projectId] = {

                            started: true,

                            completed: true,

                            startedAt:
                                savedProject.startedAt ||
                                completedAt,

                            completedAt:

                                completedAt,

                            projectXP: 150

                        };


                        saveProjects();


                        // --------------------------------
                        // CALCULATE TOTAL PROJECT XP
                        // --------------------------------

                        const totalProjectXP =
                            Object.values(
                                projectProgress
                            )
                            .filter(
                                projectData =>
                                    projectData &&
                                    projectData.completed === true
                            )
                            .reduce(
                                (
                                    total,
                                    projectData
                                ) =>
                                    total +
                                    (
                                        projectData.projectXP ||
                                        0
                                    ),
                                0
                            );


                        console.log(
                            "⭐ Project XP:",
                            totalProjectXP
                        );


                        console.log(
                            "✅ Project Completed:",
                            project
                        );


                        // ==========================================
                        // NOTIFY DASHBOARD
                        // ==========================================

                        document.dispatchEvent(
                            new CustomEvent(
                                "projectCompleted",
                                {
                                    detail: {

                                        projectId,

                                        project,

                                        projectXP: 150

                                    }
                                }
                            )
                        );


                        // ==========================================
                        // IMPORTANT
                        // ==========================================
                        // لا نستدعي loadProjects هنا.
                        //
                        // dashboard.js سيستقبل الحدث
                        // ويعمل تحديث الـ Dashboard.
                        //
                        // هذا يمنع:
                        //
                        // loadProjects
                        // ↓
                        // updateDashboardUI
                        // ↓
                        // loadProjects
                        // ↓
                        // loadProjects ...
                        //
                        // ==========================================

                    }
                );

            }


            // ==========================================
            // APPEND CARD
            // ==========================================

            projectsContainer.appendChild(
                card
            );

        }
    );


    // ==========================================
    // SUMMARY
    // ==========================================

    const startedCount =
        Object.values(
            projectProgress
        )
        .filter(
            project =>
                project &&
                project.started === true
        )
        .length;


    const completedCount =
        Object.values(
            projectProgress
        )
        .filter(
            project =>
                project &&
                project.completed === true
        )
        .length;


    console.log(
        "🚀 Projects Loaded:",
        {
            total:
                career.projects.length,

            started:
                startedCount,

            completed:
                completedCount

        }
    );

}