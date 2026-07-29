/* ==========================================
        MASAR AI V2 - ANIMATIONS
========================================== */

// Fade In عند تحميل الصفحة

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// ظهور العناصر أثناء التمرير

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

// العناصر التي ستتحرك

document.querySelectorAll(
".hero, .feature-card, .career-card, .road-item, .project-card, .tool-card, .timeline-item"
).forEach((element) => {

    observer.observe(element);

});