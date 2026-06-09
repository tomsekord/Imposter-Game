// ---- Game state ----
const state = {
  lang: localStorage.getItem("imposter-lang") || "en",
  players: ["Player 1", "Player 2", "Player 3"],
  selectedCategories: Object.keys(CATEGORIES), // all selected by default
  impostersCount: 1,
  difficulty: "normal", // "easy" | "normal" | "hard" | "impossible"
  // per-round
  category: null,
  word: null, // word object {en, he}
  imposterIndices: [],
  revealIndex: 0,
  turnOrder: [],
};

// ---- Helpers ----
const $ = (id) => document.getElementById(id);
const screens = ["setup", "reveal", "discuss", "results"];
const t = (key) => STRINGS[state.lang][key];

function showScreen(name) {
  screens.forEach((s) => $(s).classList.toggle("active", s === name));
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleIndices(n, count) {
  return shuffle([...Array(n).keys()]).slice(0, count);
}

function weightedPick(items, weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

// ---- Language ----
function applyLanguage() {
  const s = STRINGS[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = s.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  $("lang-btn").textContent = s.otherLangLabel;

  // Re-render dynamic content that contains data text.
  setDifficulty(state.difficulty); // refreshes the explain line for new language
  renderPlayers();
  renderCategories();
  if (state.turnOrder.length) renderTurnOrder();

  // Refresh any word/hint already on screen so it matches the language.
  if (state.word) {
    if ($("results").classList.contains("active")) {
      $("results-word").textContent = state.word[state.lang];
    }
    if (
      $("reveal").classList.contains("active") &&
      !$("reveal-card").classList.contains("hidden")
    ) {
      showWord();
    }
  }
}

function toggleLanguage() {
  state.lang = state.lang === "en" ? "he" : "en";
  localStorage.setItem("imposter-lang", state.lang);
  applyLanguage();
}

// ---- Setup: players ----
function renderPlayers() {
  const list = $("player-list");
  list.innerHTML = "";
  state.players.forEach((name, i) => {
    const row = document.createElement("div");
    row.className = "player-row";

    const input = document.createElement("input");
    input.className = "name-input";
    input.value = name;
    input.maxLength = 20;
    input.setAttribute("aria-label", t("editName"));
    input.oninput = () => (state.players[i] = input.value);
    input.onblur = () => {
      if (!input.value.trim()) {
        input.value = state.players[i] = `Player ${i + 1}`;
      }
    };

    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "✕";
    remove.title = t("removePlayer");
    remove.onclick = () => {
      state.players.splice(i, 1);
      renderPlayers();
    };

    row.append(input, remove);
    list.append(row);
  });
}

function addPlayer() {
  const input = $("player-name");
  const name = input.value.trim();
  state.players.push(name || `Player ${state.players.length + 1}`);
  input.value = "";
  input.focus();
  renderPlayers();
}

// ---- Setup: categories ----
function updateCatCount() {
  const total = Object.keys(CATEGORIES).length;
  $("cat-count").textContent = `${state.selectedCategories.length}/${total} ${t("selected")}`;
}

function renderCategories() {
  const grid = $("category-grid");
  grid.innerHTML = "";
  Object.entries(CATEGORIES).forEach(([key, cat]) => {
    const card = document.createElement("button");
    card.className = "category-card";
    if (state.selectedCategories.includes(key)) card.classList.add("selected");
    card.innerHTML =
      `<span class="emoji">${cat.emoji}</span>` +
      `<span class="cat-name">${cat.name[state.lang]}</span>`;
    card.onclick = () => {
      const idx = state.selectedCategories.indexOf(key);
      if (idx === -1) state.selectedCategories.push(key);
      else state.selectedCategories.splice(idx, 1);
      card.classList.toggle("selected");
      updateCatCount();
    };
    grid.append(card);
  });
  updateCatCount();
}

// ---- Setup: imposters ----
function maxImposters() {
  return Math.max(1, state.players.length - 2);
}
function updateImpostersUI() {
  $("imposters-count").textContent = state.impostersCount;
}

// ---- Setup: difficulty ----
const DIFFICULTIES = ["easy", "normal", "hard", "impossible"];
function setDifficulty(mode) {
  state.difficulty = mode;
  DIFFICULTIES.forEach((d) =>
    $("diff-" + d).classList.toggle("active", d === mode)
  );
  const key = "expl" + mode.charAt(0).toUpperCase() + mode.slice(1);
  $("difficulty-explain").textContent = t(key);
}

// ---- Start a round ----
function startGame() {
  const err = $("setup-error");
  err.textContent = "";

  if (state.players.length < 3) {
    err.textContent = t("errMinPlayers");
    return;
  }
  if (state.selectedCategories.length === 0) {
    err.textContent = t("errNoCategory");
    return;
  }
  // Keep at least one non-imposter (handles the "kept a high count" case).
  if (state.impostersCount >= state.players.length) {
    state.impostersCount = state.players.length - 1;
    updateImpostersUI();
  }

  state.category = pick(state.selectedCategories);
  state.word = pick(CATEGORIES[state.category].words);
  state.imposterIndices = shuffleIndices(state.players.length, state.impostersCount);
  state.revealIndex = 0;
  state.turnOrder = [];

  startRevealStep();
  showScreen("reveal");
}

// ---- Reveal screen ----
function startRevealStep() {
  $("reveal-name").textContent = state.players[state.revealIndex];
  $("reveal-show-btn").classList.remove("hidden");
  $("reveal-card").classList.add("hidden");
  $("reveal-back-btn").classList.toggle("hidden", state.revealIndex === 0);
}

function showWord() {
  const isImposter = state.imposterIndices.includes(state.revealIndex);
  const wordEl = $("reveal-word");
  const label = $("reveal-card-label");
  const hintBlock = $("reveal-hint-block");

  if (isImposter) {
    wordEl.textContent = t("youAreImposter");
    wordEl.classList.add("imposter");
    label.classList.add("hidden");

    const diff = state.difficulty;
    const subBlock = $("reveal-subhint-block");
    if (diff === "impossible") {
      hintBlock.classList.add("hidden"); // no help at all
    } else {
      // easy / normal / hard all show the category
      $("reveal-hint-cat").textContent =
        CATEGORIES[state.category].name[state.lang];
      hintBlock.classList.remove("hidden");
      if (diff === "hard") {
        subBlock.classList.add("hidden"); // category only
      } else {
        const hintObj =
          diff === "easy" ? state.word.hintSpecific : state.word.hintBroad;
        $("reveal-hint").textContent = hintObj[state.lang];
        subBlock.classList.remove("hidden");
      }
    }
  } else {
    wordEl.textContent = state.word[state.lang];
    wordEl.classList.remove("imposter");
    label.classList.remove("hidden");
    hintBlock.classList.add("hidden");
  }

  $("reveal-show-btn").classList.add("hidden");
  $("reveal-card").classList.remove("hidden");
}

function nextReveal() {
  state.revealIndex++;
  if (state.revealIndex >= state.players.length) {
    buildTurnOrder();
    renderTurnOrder();
    showScreen("discuss");
  } else {
    startRevealStep();
  }
}

function backReveal() {
  if (state.revealIndex > 0) state.revealIndex--;
  startRevealStep();
}

// ---- Turn order (weighted so imposter is less likely to go first) ----
function buildTurnOrder() {
  const n = state.players.length;
  const impSet = new Set(state.imposterIndices);
  // The less help the imposter has, the harder going first is, so the rarer we
  // make it. Impossible (no hint at all) makes the imposter first very rarely.
  const WEIGHTS = { easy: 0.85, normal: 0.65, hard: 0.5, impossible: 0.2 };
  const impWeight = WEIGHTS[state.difficulty] ?? 0.5;

  const indices = [...Array(n).keys()];
  const weights = indices.map((i) => (impSet.has(i) ? impWeight : 1));
  const first = weightedPick(indices, weights);
  const rest = shuffle(indices.filter((i) => i !== first));
  state.turnOrder = [first, ...rest];
}

function renderTurnOrder() {
  const ol = $("turn-order");
  ol.innerHTML = "";
  state.turnOrder.forEach((playerIdx, pos) => {
    const li = document.createElement("li");
    if (pos === 0) li.classList.add("first");

    const num = document.createElement("span");
    num.className = "turn-num";
    num.textContent = pos + 1;

    const name = document.createElement("span");
    name.className = "turn-name";
    name.textContent = state.players[playerIdx];

    li.append(num, name);
    ol.append(li);
  });
}

// ---- Results screen ----
function showResults() {
  $("results-imposters").textContent = state.imposterIndices
    .map((i) => state.players[i])
    .join(", ");
  $("results-word").textContent = state.word[state.lang];
  $("results-word-block").classList.add("hidden");
  $("reveal-word-btn").classList.remove("hidden");
  showScreen("results");
}

function revealWord() {
  $("results-word-block").classList.remove("hidden");
  $("reveal-word-btn").classList.add("hidden");
}

function hideWord() {
  $("results-word-block").classList.add("hidden");
  $("reveal-word-btn").classList.remove("hidden");
}

// ---- Init ----
function init() {
  applyLanguage();
  updateImpostersUI();
  setDifficulty(state.difficulty);

  $("lang-btn").onclick = toggleLanguage;

  $("add-player-btn").onclick = addPlayer;
  $("player-name").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addPlayer();
  });

  $("imposters-minus").onclick = () => {
    state.impostersCount = Math.max(1, state.impostersCount - 1);
    updateImpostersUI();
  };
  $("imposters-plus").onclick = () => {
    // Cap increases at players-2, but a previously-set higher value can stay.
    if (state.impostersCount < maxImposters()) {
      state.impostersCount++;
      updateImpostersUI();
    }
  };

  $("cat-all").onclick = () => {
    state.selectedCategories = Object.keys(CATEGORIES);
    renderCategories();
  };
  $("cat-none").onclick = () => {
    state.selectedCategories = [];
    renderCategories();
  };

  DIFFICULTIES.forEach((d) => {
    $("diff-" + d).onclick = () => setDifficulty(d);
  });

  $("start-btn").onclick = startGame;
  $("reveal-show-btn").onclick = showWord;
  $("reveal-next-btn").onclick = nextReveal;
  $("reveal-back-btn").onclick = backReveal;
  $("reveal-answer-btn").onclick = showResults;
  $("reveal-word-btn").onclick = revealWord;
  $("hide-word-btn").onclick = hideWord;
  $("play-again-btn").onclick = startGame;
  $("new-setup-btn").onclick = () => showScreen("setup");
}

init();
