/* ============================================
   Kidist Yohanis Portfolio — JavaScript
   Pure Vanilla JS (No frameworks or libraries)
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const themeToggle = document.getElementById("theme-toggle");
  const contactForm = document.getElementById("contact-form");
  const profilePhoto = document.getElementById("profile-photo");

  /* Ensure cached profile photo always hides the placeholder */
  if (profilePhoto && profilePhoto.complete && profilePhoto.naturalWidth > 0) {
    profilePhoto.classList.add("is-loaded");
    profilePhoto.parentElement.classList.add("has-photo");
  }

  /* ------------------------------------------
     1. Theme toggle (remembers user choice)
     ------------------------------------------ */
  const savedTheme = localStorage.getItem("kidist-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = html.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("kidist-theme", next);
    });
  }

  /* ------------------------------------------
     2. Mobile menu toggle
     ------------------------------------------ */
  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------
     3. Active navigation highlight on scroll
     ------------------------------------------ */
  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === sectionId;
      link.classList.toggle("active", isActive);
    });
  }

  function updateActiveSection() {
    const scrollPos = window.scrollY + 180;
    let activeId = "home";

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeId = section.id;
      }
    });

    // Highlight Contact if scrolled all the way to the bottom
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = "contact";
    }

    setActiveNav(activeId);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.dataset.section;
      if (targetId) setActiveNav(targetId);
      closeMenu();
    });
  });

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  updateActiveSection();

  /* ------------------------------------------
     4. Smooth back-to-top button
     ------------------------------------------ */
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveNav("home");
    });
  }

  /* ------------------------------------------
     5. Contact form validation + mailto launch
     ------------------------------------------ */
  if (contactForm) {
    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const messageInput = document.getElementById("sender-message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const formStatus = document.getElementById("form-status");

    const recipientEmail = "kidiyoha9@gmail.com";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showError(input, errorEl, message) {
      input.classList.add("is-invalid");
      errorEl.textContent = message;
      errorEl.classList.add("visible");
    }

    function clearError(input, errorEl) {
      input.classList.remove("is-invalid");
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }

    [
      [nameInput, nameError],
      [emailInput, emailError],
      [messageInput, messageError],
    ].forEach(([input, errorEl]) => {
      input.addEventListener("input", () => {
        clearError(input, errorEl);
        formStatus.textContent = "";
        formStatus.classList.remove("is-error");
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();
      let isValid = true;

      formStatus.textContent = "";
      formStatus.classList.remove("is-error");

      if (!name) {
        showError(nameInput, nameError, "Please enter your name.");
        isValid = false;
      }

      if (!email) {
        showError(emailInput, emailError, "Please enter your email address.");
        isValid = false;
      } else if (!emailPattern.test(email)) {
        showError(emailInput, emailError, "Please enter a valid email address.");
        isValid = false;
      }

      if (!message) {
        showError(messageInput, messageError, "Please write a message.");
        isValid = false;
      } else if (message.length < 5) {
        showError(messageInput, messageError, "Please write a slightly longer message.");
        isValid = false;
      }

      if (!isValid) {
        formStatus.textContent = "Please fix the highlighted fields above.";
        formStatus.classList.add("is-error");
        return;
      }

      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
      formStatus.textContent = "Opening your email app...";
      window.location.href = mailtoUrl;
    });
  }
});
