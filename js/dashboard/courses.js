// ==========================================
// Masar AI Dashboard
// Courses Engine
// Version 6.5
// ==========================================

export function loadCourses(career) {

    const coursesContainer =
        document.getElementById("coursesContainer");


    if (!coursesContainer) {

        console.warn(
            "⚠️ Courses container not found."
        );

        return;

    }


    if (
        !career ||
        !Array.isArray(career.courses)
    ) {

        console.warn(
            "⚠️ No courses available for this career."
        );

        coursesContainer.innerHTML = `
            <div class="course-card">
                <h3>لا توجد كورسات متاحة حاليًا</h3>
                <p>
                    سيتم إضافة محتوى تعليمي لهذا المسار قريبًا.
                </p>
            </div>
        `;

        return;

    }


    coursesContainer.innerHTML = "";


    // ==========================================
    // COURSE STORAGE KEY
    // ==========================================

    const careerKey =
        localStorage.getItem("selectedCareer") ||
        "web";


    const storageKey =
        `masarCourses_${careerKey}`;


let startedCourses = [];


try {

    const saved =
        localStorage.getItem(storageKey);


    if (saved) {

        const parsed =
            JSON.parse(saved);


        if (Array.isArray(parsed)) {

            const validCourseIds =
                career.courses.map(
                    (course, index) =>
                        course.id ||
                        `course_${index}`
                );


            startedCourses =
                parsed.filter(
                    courseId =>
                        validCourseIds.includes(
                            courseId
                        )
                );


            // ==========================================
            // CLEAN OLD COURSE PROGRESS
            // ==========================================

            localStorage.setItem(
                storageKey,
                JSON.stringify(
                    startedCourses
                )
            );

        }

    }

}

catch (error) {

    console.warn(
        "⚠️ Invalid course progress data.",
        error
    );

}

    // ==========================================
    // RENDER COURSES
    // ==========================================

    career.courses.forEach(
        (course, index) => {


            const courseId =
                course.id ||
                `course_${index}`;


const started =
    startedCourses.includes(courseId);


const access =
    course.access || "free";


const isFree =
    access === "free";
                const card =
                document.createElement("div");


            card.className =
                `course-card ${
                    started
                        ? "started"
                        : ""
                }`;


            card.dataset.courseId =
                courseId;

let courseButtonText = "ابدأ التعلم 🚀";

if (started) {

    courseButtonText =
        "أكمل التعلم 📚";

}
            card.innerHTML = `

                <div class="course-icon">

                    ${course.image || "🎓"}

                </div>


                <h3>

                    ${course.title}

                </h3>


                <p>

                    📌 ${course.provider || "مزود تعليمي"}

                </p>


                <div class="course-info">

                    <span>

                        ⏱️
                        ${course.duration || "غير محددة"}

                    </span>


                    <span>

                        ⭐
                        ${course.level || "مبتدئ"}

                    </span>

                </div>


                <div class="course-meta">

                    <span>

                        💰
                        ${course.price || "غير محدد"}

                    </span>


                    <span>

                        🌐
                        ${course.language || "غير محددة"}

                    </span>

                </div>


<a
    href="${course.link || "#"}"
    target="_blank"
    rel="noopener noreferrer"
    class="btn course-start-btn"
    data-course-id="${courseId}">

    ${courseButtonText}

</a>
            `;


            // ==========================================
            // COURSE START EVENT
            // ==========================================

            const button =
                card.querySelector(
                    ".course-start-btn"
                );


            if (button) {

                button.addEventListener(
                    "click",
                    () => {

                        if (
                            !startedCourses.includes(
                                courseId
                            )
                        ) {

                            startedCourses.push(
                                courseId
                            );


                            localStorage.setItem(
                                storageKey,
                                JSON.stringify(
                                    startedCourses
                                )
                            );

                        }


                        button.textContent =
                            "أكمل التعلم 📚";


                        card.classList.add(
                            "started"
                        );


                        console.log(
                            "📚 Course Started:",
                            course.title
                        );

                    }
                );

            }


            coursesContainer.appendChild(
                card
            );

        }
    );


    console.log(
        "🎓 Courses Loaded:",
        {
            total: career.courses.length,
            started: startedCourses.length
        }
    );

}