/* =====================================
   ANIMATIONS AU DEFILEMENT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".section-label, .section-title, .about-description, .skill-card, .empty-projects, .education-card, .contact-information"
    );

    elements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Vérifier si le navigateur supporte IntersectionObserver
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        elements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        elements.forEach(function (element) {
            element.classList.add("visible");
        });

    }

});