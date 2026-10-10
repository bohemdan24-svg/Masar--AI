// ==========================================
// Masar AI Dashboard
// Roadmap Engine
// Version 6.5
// ==========================================

export function loadRoadmap(
    career,
    progressData,
    onStepClick
) {

    const roadmapContainer =
        document.getElementById("roadmapContainer");


    // ==========================================
    // VALIDATE ROADMAP CONTAINER
    // ==========================================

    if (!roadmapContainer) {

        console.warn(
            "⚠️ Roadmap container not found."
        );

        return;

    }


    // ==========================================
    // VALIDATE CAREER ROADMAP
    // ==========================================

    if (
        !career ||
        !Array.isArray(career.roadmap)
    ) {

        console.warn(
            "⚠️ Invalid career roadmap."
        );

        roadmapContainer.innerHTML = "";

        return;

    }


    // ==========================================
    // PREPARE PROGRESS
    // ==========================================

    const totalSteps =
        career.roadmap.length;


    const completedSteps =
        Array.isArray(progressData?.completed)
            ? progressData.completed.filter(
                index =>
                    Number.isInteger(index) &&
                    index >= 0 &&
                    index < totalSteps
            )
            : [];


    // ==========================================
    // LEARNING PATH
    // ==========================================

    const learningPath =
        career.learningPath || {};


    // ==========================================
    // CLEAR ROADMAP
    // ==========================================

    roadmapContainer.innerHTML = "";


    // ==========================================
    // RENDER ROADMAP
    // ==========================================

    career.roadmap.forEach(
        (step, index) => {

            // ==========================================
            // STEP STATE
            // ==========================================

            const completed =
                completedSteps.includes(index);


            const current =
                !completed &&
                completedSteps.length === index;


            const locked =
                !completed &&
                !current;


            // ==========================================
            // LEARNING JOURNEY DATA
            // ==========================================

            const journey =
                learningPath[step] || null;


            const courseName =
                journey?.course ||
                "سيتم تحديد الكورس";


            const projectName =
                journey?.project ||
                "سيتم تحديد المشروع";


            // ==========================================
            // CREATE CARD
            // ==========================================

            const card =
                document.createElement("div");


            card.className =
                `road-card ${
                    completed
                        ? "completed"
                        : current
                            ? "current"
                            : "locked"
                }`;


            card.dataset.index =
                index;


            card.dataset.state =
                completed
                    ? "completed"
                    : current
                        ? "current"
                        : "locked";


            // ==========================================
            // CARD CONTENT
            // ==========================================

            card.innerHTML = `

                <div class="road-number">

                    ${index + 1}

                </div>


                <div class="road-title">

                    ${step}

                </div>


                <div class="road-learning">

                    <div class="road-course">

                        🎓
                        <strong>الكورس:</strong>
                        ${courseName}

                    </div>


                    <div class="road-project">

                        🚀
                        <strong>المشروع:</strong>
                        ${projectName}

                    </div>

                </div>


<div class="road-status">

    ${
        completed
            ? "✅ مكتملة"
            : current
                ? "🟢 المرحلة الحالية"
                : "🔒 مرحلة قادمة"
    }

</div>


<div class="road-actions">

    ${
        journey?.course
            ? `
                <a
                    href="${(
                        career.courses?.find(
                            course =>
                                course.title === journey.course
                        )?.link
                    ) || "#"}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn road-course-btn">

                    🎓 فتح الكورس

                </a>
              `
            : ""
    }


    ${
        journey?.project
            ? `
                <button
                    type="button"
                    class="btn road-project-btn">

                    🚀 ابدأ المشروع

                </button>
              `
            : ""
    }

</div>
            `;

// ==========================================
// COURSE BUTTON
// ==========================================

const courseButton =
    card.querySelector(
        ".road-course-btn"
    );


if (courseButton) {

    courseButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

        }
    );

}


// ==========================================
// PROJECT BUTTON
// ==========================================

const projectButton =
    card.querySelector(
        ".road-project-btn"
    );


if (projectButton) {

    projectButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            const projectCards =
                document.querySelectorAll(
                    "#projectsContainer .project-card"
                );


            let targetProject = null;


            projectCards.forEach(
                projectCard => {

                    const title =
                        projectCard.querySelector(
                            "h3"
                        );


                    if (
                        title &&
                        title.textContent.trim() ===
                        projectName.trim()
                    ) {

                        targetProject =
                            projectCard;

                    }

                }
            );


            if (targetProject) {

                targetProject.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });


                targetProject.style.outline =
                    "3px solid #00d4ff";


                setTimeout(
                    () => {

                        targetProject.style.outline =
                            "";

                    },
                    1800
                );


                console.log(
                    "🚀 Project Opened From Roadmap:",
                    projectName
                );

            }

        }
    );

}
            // ==========================================
            // CLICK EVENT
            // ==========================================

            card.addEventListener(
                "click",
                () => {

                    if (
                        typeof onStepClick !== "function"
                    ) {

                        return;

                    }


                    onStepClick(index);

                }
            );


            // ==========================================
            // APPEND CARD
            // ==========================================

            roadmapContainer.appendChild(
                card
            );

        }
    );


    // ==========================================
    // LOG
    // ==========================================

    console.log(
        "🛣️ Roadmap Loaded",
        {
            totalSteps,
            completedSteps,
            learningJourney:
                Object.keys(
                    learningPath
                ).length
        }
    );

}