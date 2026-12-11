// gamified.js — quest logic for resume.html
// Each quest is locked until the previous one is done. Answering the
// question correctly completes the quest, awards XP, and reveals the reward.

(function () {
  const STORAGE_KEY = "portfolio-quest-progress-v1";
  const XP_DONE = 20;        // XP for finishing a quest
  const XP_FIRST_TRY = 10;   // bonus for answering correctly on the first try
  const LEVELS = [
    { xp: 0, name: "Newcomer" },
    { xp: 30, name: "Apprentice" },
    { xp: 60, name: "Builder" },
    { xp: 100, name: "Maker" },
    { xp: 150, name: "Legend" },
  ];

  const quests = Array.from(document.querySelectorAll(".quest"));
  if (!quests.length) return;

  const maxXp = quests.length * (XP_DONE + XP_FIRST_TRY);
  const el = {
    levelNumber: document.getElementById("level-number"),
    levelName: document.getElementById("level-name"),
    xpValue: document.getElementById("xp-value"),
    xpMax: document.getElementById("xp-max"),
    xpBar: document.getElementById("xp-bar"),
    xpFill: document.getElementById("xp-fill"),
    status: document.getElementById("game-status"),
    finale: document.getElementById("finale"),
  };

  // state.done[id] = "first" | "later" | "revealed"
  let state = load();
  let openId = null;
  const wrongTries = {}; // quests where a wrong answer was picked this session

  quests.forEach(shuffleChoices);
  el.xpMax.textContent = maxXp;
  el.xpBar.setAttribute("aria-valuemax", maxXp);
  render();

  // ---- Events ------------------------------------------------
  document.getElementById("quest-map").addEventListener("click", (event) => {
    const quest = event.target.closest(".quest");
    if (!quest) return;
    const id = quest.dataset.id;

    if (event.target.closest(".quest-toggle")) {
      if (!isUnlocked(quest)) {
        announce("Locked. Finish the previous quest first.");
        return;
      }
      openId = openId === id ? null : id;
      render();
      return;
    }

    const choice = event.target.closest(".choice");
    if (choice && !state.done[id]) answer(quest, choice);
  });

  document.getElementById("reveal-all").addEventListener("click", () => {
    quests.forEach((q) => {
      if (!state.done[q.dataset.id]) state.done[q.dataset.id] = "revealed";
    });
    save();
    openId = null;
    render();
    announce("All quests revealed.");
  });

  document.getElementById("reset").addEventListener("click", () => {
    state = { done: {} };
    Object.keys(wrongTries).forEach((k) => delete wrongTries[k]);
    quests.forEach(shuffleChoices);
    save();
    openId = quests[0].dataset.id;
    render();
    announce("Progress reset. Start again from quest 1.");
  });

  // ---- Game logic --------------------------------------------
  function answer(quest, choice) {
    const id = quest.dataset.id;
    if (choice.dataset.correct === "true") {
      state.done[id] = wrongTries[id] ? "later" : "first";
      save();
      openId = id; // keep it open so the reward is visible
      render();
      announce("Correct. Quest complete.");
    } else {
      wrongTries[id] = true;
      choice.classList.add("is-wrong");
      choice.disabled = true;
      quest.querySelector(".quest-hint").hidden = false;
      announce("Not quite. Try another answer.");
    }
  }

  function isUnlocked(quest) {
    const index = quests.indexOf(quest);
    return index === 0 || Boolean(state.done[quests[index - 1].dataset.id]);
  }

  function totalXp() {
    return Object.values(state.done).reduce((sum, kind) => {
      if (kind === "first") return sum + XP_DONE + XP_FIRST_TRY;
      if (kind === "later") return sum + XP_DONE;
      return sum + XP_DONE + XP_FIRST_TRY; // "revealed" counts as a full completion
    }, 0);
  }

  // ---- Rendering ---------------------------------------------
  function render() {
    // Open the first available quest on a fresh start.
    if (openId === null && Object.keys(state.done).length === 0) {
      openId = quests[0].dataset.id;
    }

    quests.forEach((quest) => {
      const id = quest.dataset.id;
      const done = Boolean(state.done[id]);
      const unlocked = isUnlocked(quest);
      const isOpen = openId === id && unlocked;

      quest.classList.toggle("is-done", done);
      quest.classList.toggle("is-locked", !unlocked);
      quest.classList.toggle("is-available", unlocked && !done);

      const toggle = quest.querySelector(".quest-toggle");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-disabled", String(!unlocked));
      quest.querySelector(".quest-status").textContent = done
        ? "Complete"
        : unlocked ? "Ready" : "Locked";

      quest.querySelector(".quest-panel").hidden = !isOpen;
      quest.querySelector(".quest-reward").hidden = !done;
      quest.querySelector(".quest-challenge").hidden = done;
    });

    const xp = totalXp();
    const levelIndex = LEVELS.reduce((best, lvl, i) => (xp >= lvl.xp ? i : best), 0);
    el.levelNumber.textContent = levelIndex;
    el.levelName.textContent = LEVELS[levelIndex].name;
    el.xpValue.textContent = xp;
    el.xpFill.style.width = Math.min(100, (xp / maxXp) * 100) + "%";
    el.xpBar.setAttribute("aria-valuenow", xp);
    el.finale.hidden = !quests.every((q) => state.done[q.dataset.id]);
  }

  function shuffleChoices(quest) {
    const box = quest.querySelector(".choices");
    const choices = Array.from(box.children);
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    choices.forEach((c) => {
      c.disabled = false;
      c.classList.remove("is-wrong");
      box.appendChild(c);
    });
    quest.querySelector(".quest-hint").hidden = true;
  }

  function announce(message) {
    el.status.textContent = message;
  }

  // ---- Saving (localStorage can be blocked, so always try/catch) ----
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved.done === "object") return saved;
    } catch (error) { /* ignore and start fresh */ }
    return { done: {} };
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) { /* progress just won't persist */ }
  }
})();
