(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navOverlay = document.getElementById("navOverlay");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formSuccess = document.getElementById("formSuccess");
  const yearEl = document.getElementById("year");

  const sections = document.querySelectorAll("section[id]");
  const revealElements = document.querySelectorAll(".reveal");

  /* ----- Footer year ----- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ----- Mobile navigation ----- */
  function setNavOpen(open) {
    navMenu.classList.toggle("nav--open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    document.body.style.overflow = open ? "hidden" : "";
  }

  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isOpen);
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setNavOpen(false);
    });
  });

  if (navOverlay) {
    navOverlay.addEventListener("click", function () {
      setNavOpen(false);
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      setNavOpen(false);
    }
  });

  /* ----- Header scroll state ----- */
  function updateHeader() {
    header.classList.toggle("header--scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ----- Active nav link on scroll ----- */
  function updateActiveNav() {
    const scrollY = window.scrollY + varHeaderOffset();

    let currentId = "hero";

    sections.forEach(function (section) {
      const top = section.offsetTop - 100;
      if (scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      const isActive = href === "#" + currentId;
      link.classList.toggle("nav__link--active", isActive);
    });
  }

  function varHeaderOffset() {
    return parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-height"), 10) || 72;
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ----- Scroll reveal ----- */
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ----- Contact form validation ----- */
  const validators = {
    name: function (value) {
      if (!value.trim()) return "이름을 입력해 주세요.";
      if (value.trim().length < 2) return "이름은 2자 이상이어야 합니다.";
      return "";
    },
    email: function (value) {
      if (!value.trim()) return "이메일을 입력해 주세요.";
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(value.trim())) return "올바른 이메일 형식이 아닙니다.";
      return "";
    },
    message: function (value) {
      if (!value.trim()) return "메시지를 입력해 주세요.";
      if (value.trim().length < 10) return "메시지는 10자 이상 입력해 주세요.";
      return "";
    },
  };

  function showFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + "Error");
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  function validateForm() {
    let valid = true;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    ["name", "email", "message"].forEach(function (field) {
      const value = field === "name" ? name : field === "email" ? email : message;
      const err = validators[field](value);
      showFieldError(field, err);
      if (err) valid = false;
    });

    return valid;
  }

  ["name", "email", "message"].forEach(function (fieldId) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    input.addEventListener("input", function () {
      showFieldError(fieldId, validators[fieldId](input.value));
    });
    input.addEventListener("blur", function () {
      showFieldError(fieldId, validators[fieldId](input.value));
    });
  });

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    formSuccess.hidden = true;

    if (!validateForm()) return;

    submitBtn.classList.add("is-loading");
    submitBtn.disabled = true;

    /* 데모: 실제 전송 API가 없으므로 짧은 지연 후 성공 표시 */
    setTimeout(function () {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;
      formSuccess.hidden = false;
      contactForm.reset();
      ["name", "email", "message"].forEach(function (field) {
        showFieldError(field, "");
      });
    }, 1200);
  });
})();
