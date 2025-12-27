/* ==============================
   1. HAMBURGER MENU LOGIC
================================*/
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  if (!menu || !icon) return;

  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

/* ==============================
   2. EXTRA FEATURES (Mobile UX)
================================*/
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  const links = document.querySelectorAll(".menu-links a");

  if (!menu || !icon) return;

  // A) Link par click -> menu close
  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("open")) {
        toggleMenu();
      }
    });
  });

  // B) Bahar click -> menu close
  document.addEventListener("click", (event) => {
    const isClickInsideMenu = menu.contains(event.target);
    const isClickOnIcon = icon.contains(event.target);

    if (menu.classList.contains("open") && !isClickInsideMenu && !isClickOnIcon) {
      menu.classList.remove("open");
      icon.classList.remove("open");
    }
  });
});

/* ==============================
   3. TYPING EFFECT
================================*/
document.addEventListener("DOMContentLoaded", () => {
  const typedEl = document.querySelector(".typed-text");

  // Agar Typed.js loaded hai tabhi run karo
  if (typedEl && window.Typed) {
    new Typed(".typed-text", {
      strings: [
        "Graduate Engineer Trainee",
        "Full-Stack Web Developer",
        "Electronics & Comm. Engineer",
        "Python & Automation Enthusiast"
      ],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });
  }
});