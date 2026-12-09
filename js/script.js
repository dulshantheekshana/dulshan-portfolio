
// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// 2. DYNAMIC COPYRIGHT YEAR
// =====================================

const footer = document.querySelector("footer p");

footer.innerHTML =
    `&copy; ${new Date().getFullYear()} Dulshan Theekshana. All Rights Reserved.`;


// =====================================
// 3. ACTIVE NAVIGATION HIGHLIGHT
// =====================================

const sections = document.querySelectorAll("main section");

function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveLink);


// =====================================
// 4. SCROLL TO TOP BUTTON
// =====================================


// =====================================
// 4. SCROLL TO TOP BUTTON
// =====================================

const scrollTopButton = document.getElementById("scroll-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        scrollTopButton.style.display = "block";
    } else {
        scrollTopButton.style.display = "none";
    }

});

scrollTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    });

});


// Initial navigation state

updateActiveLink();

console.log("Portfolio JavaScript loaded successfully!");



const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const status = document.getElementById("form-status");
        const submitButton = contactForm.querySelector('button[type="submit"]');

        status.textContent = "Sending...";
        status.style.color = "#2563EB";
        submitButton.disabled = true;

        fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        })
        .then(response => {
            if (response.ok) {
                status.textContent = "Message sent successfully!";
                status.style.color = "green";
                contactForm.reset();
            } else {
                status.textContent = "Unable to send. Please try again.";
                status.style.color = "red";
            }
        })
        .catch(() => {
            status.textContent = "Network error. Please try again.";
            status.style.color = "red";
        })
        .finally(() => {
            submitButton.disabled = false;
        });
    });
}

