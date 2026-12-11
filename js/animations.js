document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".section-label, .section-title, .section-subtitle, .about-description, .skill-card, .projects-placeholder, .formation-card, .contact-card, .contact-description, .contact-footer"
    );

    if (!("IntersectionObserver" in window)) {
        elements.forEach(function (element) {
            element.classList.add("visible");
        });
        return;
    }

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    elements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });

});