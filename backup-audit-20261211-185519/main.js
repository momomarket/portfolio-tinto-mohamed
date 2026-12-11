/* =====================================
   PORTFOLIO TINTO MOHAMED
   MENU ET INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    // Vérification des éléments
    if (!menuToggle || !navLinks) {
        return;
    }

    // Ouvrir et fermer le menu mobile
    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const menuOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", menuOpen);

        menuToggle.textContent = menuOpen ? "✕" : "☰";

    });

    // Fermer le menu après un clic sur un lien
    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

});