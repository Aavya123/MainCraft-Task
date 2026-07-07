const STORAGE_KEY = "maincraftSubmissions";

function getSubmissions() {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
        return [];
    }

    try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn("Unable to read saved submissions.", error);
        return [];
    }
}

function saveSubmissions(submissions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
}

function setFieldError(field, message) {
    const group = field.closest(".form-group");
    const error = group.querySelector(".error-message");

    group.classList.toggle("invalid", Boolean(message));
    error.textContent = message;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setupNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");

    if (!toggle || !links) {
        return;
    }

    toggle.addEventListener("click", () => {
        const isOpen = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });
}

function setupContactForm() {
    const form = document.querySelector("#contactForm");

    if (!form) {
        return;
    }

    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const message = form.querySelector("#message");
    const status = form.querySelector("#formStatus");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const values = {
            name: name.value.trim(),
            email: email.value.trim(),
            message: message.value.trim()
        };

        let valid = true;

        if (!values.name) {
            setFieldError(name, "Name is required.");
            valid = false;
        } else {
            setFieldError(name, "");
        }

        if (!values.email) {
            setFieldError(email, "Email is required.");
            valid = false;
        } else if (!isValidEmail(values.email)) {
            setFieldError(email, "Enter a valid email address.");
            valid = false;
        } else {
            setFieldError(email, "");
        }

        if (!values.message) {
            setFieldError(message, "Message is required.");
            valid = false;
        } else {
            setFieldError(message, "");
        }

        if (!valid) {
            status.textContent = "Please fix the highlighted fields.";
            status.style.color = "var(--coral)";
            return;
        }

        const submission = {
            id: window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
            ...values,
            createdAt: new Date().toISOString()
        };

        const submissions = getSubmissions();
        submissions.unshift(submission);
        saveSubmissions(submissions);

        form.reset();
        status.textContent = "Message saved successfully.";
        status.style.color = "var(--teal-dark)";
    });

    [name, email, message].forEach((field) => {
        field.addEventListener("input", () => {
            setFieldError(field, "");
            status.textContent = "";
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    setupContactForm();
});
