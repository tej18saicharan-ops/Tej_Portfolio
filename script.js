const CONTACT_EMAIL = "tej18saicharan@gmail.com";

function sendMessage() {
    const name = document.getElementById("from_name").value.trim();
    const email = document.getElementById("from_email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("form-status");

    if (!name || !email || !message) {
        status.textContent = "Please fill in all fields.";
        status.style.color = "#f87171";
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.style.color = "#f87171";
        return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email app...";
    status.style.color = "#4ade80";
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
        event.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -80px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.animation = "fadeInUp 0.75s ease forwards";
        }
    });
}, observerOptions);

document
    .querySelectorAll(".project-card, .skill-card, .edu-card, .experience-card")
    .forEach((element) => observer.observe(element));
