const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle?.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#0d0c10" : "#f7f6f8");
}

themeToggle?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

const savedTheme = localStorage.getItem("umut-portfolio-theme");
const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || "dark");
themeToggle?.addEventListener("click", () => {
  localStorage.setItem("umut-portfolio-theme", root.dataset.theme);
});

function closeMobileNav() {
  mobileNav?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = mobileNav?.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mobileNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileNav));
document.querySelector("#year").textContent = new Date().getFullYear();


// Render the small set of interface icons used throughout the portfolio.
if (window.lucide) {
  window.lucide.createIcons({ attrs: { "stroke-width": 1.7 } });
}


// Hide the navbar while scrolling down; reveal it when scrolling back up.
const siteHeader = document.querySelector(".site-header");
let previousScrollY = window.scrollY;
let scrollTicking = false;
function updateHeaderOnScroll() {
  const currentY = window.scrollY;
  const movingDown = currentY > previousScrollY;
  if (currentY < 24 || mobileNav?.classList.contains("is-open")) {
    siteHeader?.classList.remove("is-hidden");
  } else if (Math.abs(currentY - previousScrollY) > 3) {
    siteHeader?.classList.toggle("is-hidden", movingDown);
  }
  previousScrollY = currentY;
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateHeaderOnScroll);
    scrollTicking = true;
  }
}, { passive: true });

// Keep the section markers synchronized with the section nearest the reading line.
const railLinks = [...document.querySelectorAll(".section-rail-link")];
const railLabel = document.querySelector("#section-rail-label");
const observedSections = railLinks
  .map(link => document.getElementById(link.dataset.section))
  .filter(Boolean);

let sectionSpyTicking = false;
function updateActiveSection() {
  const readingLine = window.scrollY + window.innerHeight * 0.42;
  let activeSection = observedSections[0];

  for (const section of observedSections) {
    if (section.offsetTop <= readingLine) activeSection = section;
    else break;
  }

  if (activeSection) {
    const activeId = activeSection.id;
    railLinks.forEach(link => {
      const active = link.dataset.section === activeId;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (railLabel) railLabel.textContent = (sectionNames[activeId] || activeId).replace("SELECTED WORK", "WORK");
  }
  sectionSpyTicking = false;
}

function requestSectionSpyUpdate() {
  if (!sectionSpyTicking) {
    window.requestAnimationFrame(updateActiveSection);
    sectionSpyTicking = true;
  }
}

window.addEventListener("scroll", requestSectionSpyUpdate, { passive: true });
window.addEventListener("resize", requestSectionSpyUpdate);
updateActiveSection();
