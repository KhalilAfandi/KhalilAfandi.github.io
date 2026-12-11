// main.js — shared behavior for every page:
// mobile menu toggle, active-page highlighting, footer year.

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  highlightActiveLink();
  setFooterYear();
});

function setupMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after tapping a link or pressing Escape.
  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  function closeMenu() {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
}

function highlightActiveLink() {
  // "/" or "/folder/" means index.html
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[data-page]").forEach((link) => {
    if (link.getAttribute("data-page") === current) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function setFooterYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
