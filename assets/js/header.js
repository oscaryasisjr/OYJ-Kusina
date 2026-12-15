
document.addEventListener("DOMContentLoaded", () => {

    const navbarToggle = document.getElementById("navbar-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileMenuButton = document.querySelector(".mobile-menu-btn");

    if (!navbarToggle || !navMenu) {
        return;
    }

    // TOGGLE MOBILE NAVIGATION
    navbarToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        navbarToggle.classList.toggle("active", isOpen);

        navbarToggle.setAttribute("aria-expanded", isOpen);

    });


    // CLOSE MENU WHEN A NAV LINK IS CLICKED
    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            navbarToggle.classList.remove("active");

            navbarToggle.setAttribute("aria-expanded", "false");

        });

    });


    // CLOSE MENU WHEN MOBILE VIEW MENU IS CLICKED
    if (mobileMenuButton) {

        mobileMenuButton.addEventListener("click", () => {

            navMenu.classList.remove("active");
            navbarToggle.classList.remove("active");

            navbarToggle.setAttribute("aria-expanded", "false");

        });

    }


    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", (event) => {

        const clickedInsideNavbar = event.target.closest(".navbar");

        if (!clickedInsideNavbar) {

            navMenu.classList.remove("active");
            navbarToggle.classList.remove("active");

            navbarToggle.setAttribute("aria-expanded", "false");

        }

    });

});
