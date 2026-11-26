
/* =========================================
   RAVINTOLA HIMALAYAS
   Main JavaScript
========================================= */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNav.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close navigation after clicking a link

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

    // Close navigation when clicking outside

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = mainNav.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            mainNav.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}


// CURRENT YEAR IN FOOTER

const yearElement = document.getElementById("currentYear");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// RESERVATION FORM VALIDATION

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {

    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!reservationForm.checkValidity()) {

            reservationForm.reportValidity();

            return;

        }

        const formData = new FormData(reservationForm);

        const customerName = formData.get("name");

        const message = document.getElementById("formMessage");

        if (message) {

            message.textContent =
                "Thank you, " + customerName +
                "! Your demo reservation request has been received.";

            message.classList.add("success-message");

        }

        reservationForm.reset();

    });

}


// GALLERY SLIDESHOW

const slides = document.querySelectorAll(".gallery-slide");

const previousButton = document.getElementById("previousSlide");

const nextButton = document.getElementById("nextSlide");

const slideCounter = document.getElementById("slideCounter");

let currentSlide = 0;

function showSlide(index) {

    if (slides.length === 0) {
        return;
    }

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {

        slide.classList.toggle("active", i === currentSlide);

    });

    if (slideCounter) {

        slideCounter.textContent =
            (currentSlide + 1) + " / " + slides.length;

    }

}

if (slides.length > 0) {

    showSlide(0);

}

if (previousButton) {

    previousButton.addEventListener("click", function () {

        showSlide(currentSlide - 1);

    });

}

if (nextButton) {

    nextButton.addEventListener("click", function () {

        showSlide(currentSlide + 1);

    });

}

