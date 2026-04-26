// ─────────────────────────────────────────────────────
// EMAILJS SETUP — 4 quick steps:
//
// 1. Go to https://www.emailjs.com → Sign up FREE
// 2. Add Email Service → choose Gmail → connect manasahs120@gmail.com
//    → copy the SERVICE ID shown
// 3. Create an Email Template → use these exact variable names:
//       {{from_name}}   {{from_email}}   {{message}}
//    → copy the TEMPLATE ID
// 4. Go to Account → API Keys → copy your PUBLIC KEY
//
// Then replace the three values below and you're done!
// ─────────────────────────────────────────────────────

const EMAILJS_PUBLIC_KEY  = "ztkUUtKVcLkmPRjbx";
const EMAILJS_SERVICE_ID  = "service_k0gwnhm";
const EMAILJS_TEMPLATE_ID = "template_k8zf8q6";

// Initialise EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// ─── Send Message Function ────────────────────────────
function sendMessage() {
    const name    = document.getElementById("from_name").value.trim();
    const email   = document.getElementById("from_email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status  = document.getElementById("form-status");
    const btn     = document.querySelector(".form-btn");

    // Validate fields
    if (!name || !email || !message) {
        status.textContent = "⚠️ Please fill in all fields.";
        status.style.color = "#f87171";
        return;
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        status.textContent = "⚠️ Please enter a valid email address.";
        status.style.color = "#f87171";
        return;
    }

    // Show sending state
    btn.textContent    = "Sending...";
    btn.disabled       = true;
    status.textContent = "";

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  name,
        from_email: email,
        message:    message,
        to_email:   "manasahs120@gmail.com"
    })
    .then(() => {
        status.textContent = "✅ Request sent! I'll get back to you soon.";
        status.style.color = "#4ade80";
        btn.textContent    = "Send Message ➤";
        btn.disabled       = false;
        // Clear form fields
        document.getElementById("from_name").value  = "";
        document.getElementById("from_email").value = "";
        document.getElementById("message").value    = "";
    })
    .catch((error) => {
        status.textContent = "❌ Something went wrong. Please try again.";
        status.style.color = "#f87171";
        btn.textContent    = "Send Message ➤";
        btn.disabled       = false;
        console.error("EmailJS error:", error);
    });
}

// ─── Smooth Scroll for Nav Links (your original code) ─
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ─── Scroll Animations (your original code) ───────────
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

// Extended to include edu-card and experience-card too
document.querySelectorAll(
    '.project-card, .skill-card, .edu-card, .experience-card'
).forEach(el => {
    observer.observe(el);
});