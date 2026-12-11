document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.addEventListener("click", function () {

        const menuOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(menuOpen));
        menuToggle.setAttribute(
            "aria-label",
            menuOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

        menuToggle.textContent = menuOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");

        });

    });

});