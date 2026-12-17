/* ==========================================================================
   BookQuest - Interactividad basica (Menu movil y selector de modo oscuro)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* 1. Menu hamburguesa accesible en movil */
  var menuBtn = document.getElementById("menu-toggle");
  var mainNav = document.getElementById("main-nav");

  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* 2. Alternador de modo oscuro (clase .theme-dark en :root) */
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var savedTheme = localStorage.getItem("bookquest-theme");

  if (savedTheme === "dark") {
    root.classList.add("theme-dark");
  } else if (savedTheme === "light") {
    root.classList.add("theme-light");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var currentlyDark =
        root.classList.contains("theme-dark") ||
        (isSystemDark && !root.classList.contains("theme-light"));

      if (currentlyDark) {
        root.classList.remove("theme-dark");
        root.classList.add("theme-light");
        localStorage.setItem("bookquest-theme", "light");
      } else {
        root.classList.remove("theme-light");
        root.classList.add("theme-dark");
        localStorage.setItem("bookquest-theme", "dark");
      }
    });
  }
});
