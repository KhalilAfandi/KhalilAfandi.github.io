// main.js — shared behavior for every page:
// mobile menu toggle, active-page highlighting, footer year,
// and the color-palette picker for the aurora background.

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  highlightActiveLink();
  setFooterYear();
  setupThemePicker();
  setupVideos();
});

/* ---------- Navigation ---------- */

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

/* ---------- Aurora color palettes ---------- */

const PALETTES = [
  { name: "Aurora", colors: ["#50c8ff", "#8b5cf6", "#ff6ec8"] },
  { name: "Sunset", colors: ["#ffb347", "#ff4d8d", "#c4a1ff"] },
  { name: "Ocean",  colors: ["#2de2e6", "#3b82f6", "#a5b4fc"] },
  { name: "Mint",   colors: ["#5eead4", "#34d399", "#bef264"] },
  { name: "Ember",  colors: ["#ff8a8a", "#ffb347", "#d8b4fe"] },
  { name: "Candy",  colors: ["#f9a8d4", "#a78bfa", "#67e8f9"] },
];
const THEME_KEY = "portfolio-palette"; // "auto" or a palette number
const AUTO_DELAY_MS = 14000;           // how often auto mode blends to a new palette

function setupThemePicker() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mode = readSetting();            // "auto" or an index
  let current = mode === "auto" ? randomIndex(-1) : mode;
  let timer = null;

  applyPalette(current);
  const ui = buildPicker();

  function refreshUi() {
    ui.auto.setAttribute("aria-pressed", String(mode === "auto"));
    ui.swatches.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(mode !== "auto" && i === current));
    });
  }

  function startAuto() {
    stopAuto();
    if (reduceMotion) return; // no moving colors for people who asked for less motion
    timer = setInterval(() => {
      current = randomIndex(current);
      applyPalette(current);
      refreshUi();
    }, AUTO_DELAY_MS);
  }
  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  ui.swatches.forEach((button, i) => {
    button.addEventListener("click", () => {
      mode = i;
      current = i;
      stopAuto();
      applyPalette(i);
      saveSetting(i);
      refreshUi();
    });
  });
  ui.auto.addEventListener("click", () => {
    mode = "auto";
    current = randomIndex(current);
    applyPalette(current);
    saveSetting("auto");
    startAuto();
    refreshUi();
  });

  ui.toggle.addEventListener("click", () => {
    const open = ui.panel.hidden;
    ui.panel.hidden = !open;
    ui.toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePanel();
  });
  document.addEventListener("click", (event) => {
    if (!ui.root.contains(event.target)) closePanel();
  });
  function closePanel() {
    ui.panel.hidden = true;
    ui.toggle.setAttribute("aria-expanded", "false");
  }

  refreshUi();
  if (mode === "auto") startAuto();
}

function applyPalette(index) {
  const [c1, c2, c3] = PALETTES[index].colors;
  const root = document.documentElement.style;
  root.setProperty("--c1", c1);
  root.setProperty("--c2", c2);
  root.setProperty("--c3", c3);
}

function randomIndex(exclude) {
  let next;
  do { next = Math.floor(Math.random() * PALETTES.length); } while (next === exclude);
  return next;
}

function buildPicker() {
  const root = document.createElement("div");
  root.className = "theme-picker";
  root.innerHTML = `
    <div class="theme-panel" id="theme-panel" hidden>
      <p>Pick a color mood, or let them blend.</p>
      <div class="swatches"></div>
      <button type="button" class="theme-auto" aria-pressed="false">Auto blend</button>
    </div>
    <button type="button" class="theme-toggle" aria-label="Change page colors" aria-expanded="false" aria-controls="theme-panel"></button>`;

  const swatchBox = root.querySelector(".swatches");
  const swatches = PALETTES.map((palette) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "swatch";
    button.setAttribute("aria-label", palette.name + " colors");
    button.setAttribute("aria-pressed", "false");
    button.title = palette.name;
    button.style.setProperty("--s1", palette.colors[0]);
    button.style.setProperty("--s2", palette.colors[1]);
    button.style.setProperty("--s3", palette.colors[2]);
    swatchBox.appendChild(button);
    return button;
  });

  document.body.appendChild(root);
  return {
    root,
    swatches,
    panel: root.querySelector(".theme-panel"),
    toggle: root.querySelector(".theme-toggle"),
    auto: root.querySelector(".theme-auto"),
  };
}

// localStorage can be blocked, so every access is wrapped in try/catch.
function readSetting() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === null || saved === "auto") return "auto";
    const index = Number(saved);
    if (Number.isInteger(index) && index >= 0 && index < PALETTES.length) return index;
  } catch (error) { /* use the default */ }
  return "auto";
}

function saveSetting(value) {
  try { localStorage.setItem(THEME_KEY, String(value)); } catch (error) { /* ignore */ }
}


/* ---------- Project videos ----------
   Each video shows a thumbnail first; the YouTube player only loads on click. */

function setupVideos() {
  document.querySelectorAll(".project-video").forEach((box) => {
    const button = box.querySelector(".video-play");
    const id = box.dataset.video;
    if (!button || !id) return;
    button.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      frame.title = button.getAttribute("aria-label").replace("Play video: ", "");
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      button.replaceWith(frame);
    });
  });
}
