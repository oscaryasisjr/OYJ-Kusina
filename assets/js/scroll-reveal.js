
/* =====================================
   OYJ KUSINA - SCROLL REVEAL
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".menu-card, " +
        ".about-content, " +
        ".about-image, " +
        ".feature-card, " +
        ".gallery-grid img, " +
        ".contact-item, " +
        ".contact-card, " +
        ".cta-content"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

});
