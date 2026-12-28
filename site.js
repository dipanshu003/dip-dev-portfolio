// ========================================
// INITIALIZATION
// ========================================
window.addEventListener("load", () => {
  // Hide loader
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1000);
});

// ========================================
// THEME TOGGLE
// ========================================
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;
const themeIcon = themeToggle.querySelector("i");
const themeText = themeToggle.querySelector("span");

let currentTheme = localStorage.getItem("theme") || "dark";
html.setAttribute("data-theme", currentTheme);
updateThemeButton(currentTheme);

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", currentTheme);
  localStorage.setItem("theme", currentTheme);
  updateThemeButton(currentTheme);
});

function updateThemeButton(theme) {
  if (theme === "light") {
    themeIcon.className = "fas fa-sun";
    themeText.textContent = "Light";
  } else {
    themeIcon.className = "fas fa-moon";
    themeText.textContent = "Dark";
  }
}

// ========================================
// NAVIGATION
// ========================================
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

// Sticky nav
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }

  // Active nav link
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Mobile menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinksContainer = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  navLinksContainer.classList.toggle("active");
  const icon = mobileMenuBtn.querySelector("i");
  icon.className = navLinksContainer.classList.contains("active")
    ? "fas fa-times"
    : "fas fa-bars";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("active");
    mobileMenuBtn.querySelector("i").className = "fas fa-bars";
  });
});

// ========================================
// SCROLL PROGRESS
// ========================================
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const windowHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  scrollProgress.style.transform = `scaleX(${scrolled / 100})`;
});

// ========================================
// SCROLL TO TOP
// ========================================
const scrollTop = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTop.classList.add("visible");
  } else {
    scrollTop.classList.remove("visible");
  }
});

scrollTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========================================
// REVEAL ANIMATIONS
// ========================================
const revealElements = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right",
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.1 },
);

revealElements.forEach((el) => revealObserver.observe(el));

// ========================================
// SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && href !== "") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navHeight = nav.offsetHeight;
        const targetPosition = target.offsetTop - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});
