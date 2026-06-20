/* =========================
   DOM READY
========================= */
document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     MENU TOGGLE
  ========================= */
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");

      menuToggle.innerHTML =
        navMenu.classList.contains("active") ? "&times;" : "☰";
    });
  }

  /* =========================
     SCROLL ANIMATION
  ========================= */
  const elements = document.querySelectorAll(
    ".slide-left, .slide-right, .fade"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  elements.forEach((el) => observer.observe(el));

  /* =========================
     THEME TOGGLE (DARK / LIGHT)
  ========================= */
  const themeBtn = document.getElementById("theme-toggle");

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  function updateIcon() {
    if (!themeBtn) return;

    themeBtn.textContent =
      document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode") ? "dark" : "light"
      );

      updateIcon();
    });

    updateIcon();
  }

});