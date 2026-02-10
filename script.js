const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".nav-list a");

function closeMenu() {
  if (!siteNav || !navToggle) {
    return;
  }

  siteNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
  if (!siteNav || !navToggle) {
    return;
  }

  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    const firstLink = siteNav.querySelector(".nav-list a");
    if (firstLink) {
      firstLink.focus();
    }
  }
}

if (navToggle) {
  navToggle.addEventListener("click", toggleMenu);
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) {
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    closeMenu();
  });
});

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-category]");

function filterProjects(category) {
  projectCards.forEach((card) => {
    const matches = category === "all" || card.dataset.category === category;
    card.hidden = !matches;
  });

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.setAttribute("aria-pressed", String(isActive));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter || "all";
    filterProjects(category);
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox__image");
const lightboxCaption = document.querySelector(".lightbox__caption");
const imageButtons = document.querySelectorAll(".project-image-button");
let lastFocusedElement = null;

function openLightbox(button) {
  const image = button.querySelector("img");
  if (!lightbox || !lightboxImage || !lightboxCaption || !image) {
    return;
  }

  lastFocusedElement = document.activeElement;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent =
    button.getAttribute("data-title") || image.alt || "Project preview";
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  const closeButton = lightbox.querySelector("[data-lightbox-close]");
  if (closeButton) {
    closeButton.focus();
  }
}

function closeLightbox() {
  if (!lightbox) {
    return;
  }

  if (document.activeElement && lightbox.contains(document.activeElement)) {
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    } else {
      document.body.focus();
    }
  }

  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

imageButtons.forEach((button) => {
  button.addEventListener("click", () => openLightbox(button));
});

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    const closeTrigger = event.target.closest("[data-lightbox-close]");
    if (closeTrigger) {
      closeLightbox();
      return;
    }

    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeMenu();
  }
});

const form = document.querySelector("#contact-form");
const statusMessage = document.querySelector(".form-status");

const fields = {
  name: {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    label: "name",
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    label: "email address",
  },
  message: {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    label: "message",
  },
};

function setFieldError(field, message) {
  if (!field.input || !field.error) {
    return;
  }

  field.input.setAttribute("aria-invalid", "true");
  field.error.textContent = message;
}

function clearFieldError(field) {
  if (!field.input || !field.error) {
    return;
  }

  field.input.removeAttribute("aria-invalid");
  field.error.textContent = "";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateField(field) {
  if (!field.input) {
    return true;
  }

  const value = field.input.value.trim();
  if (!value) {
    setFieldError(field, `Please enter your ${field.label}.`);
    return false;
  }

  if (field.input.type === "email" && !isValidEmail(value)) {
    setFieldError(field, "Please enter a valid email address.");
    return false;
  }

  if (field.input.id === "message" && value.length < 10) {
    setFieldError(field, "Please write at least 10 characters.");
    return false;
  }

  clearFieldError(field);
  return true;
}

Object.values(fields).forEach((field) => {
  if (!field.input) {
    return;
  }

  field.input.addEventListener("input", () => validateField(field));
  field.input.addEventListener("blur", () => validateField(field));
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = Object.values(fields).every((field) =>
      validateField(field)
    );

    if (!isValid) {
      if (statusMessage) {
        statusMessage.textContent = "Please fix the highlighted fields.";
      }
      return;
    }

    if (statusMessage) {
      statusMessage.textContent = "Thanks! Your message has been sent.";
    }
    form.reset();
    Object.values(fields).forEach(clearFieldError);
  });
}
