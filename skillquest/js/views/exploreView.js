import { CATEGORIES } from "../data/categories.js";
import { GAMES_CATALOG } from "../data/gamesCatalog.js";

export function renderExploreView({ state, filters, onFilterChange, onSelectCategory, onSelectGame }) {
  const { query = "", difficulty = "All" } = filters;
  const normalizedQuery = query.trim().toLowerCase();

  const filteredGames = GAMES_CATALOG.filter((game) => {
    const matchesDifficulty = difficulty === "All" || game.difficulty === difficulty;
    const matchesQuery =
      !normalizedQuery ||
      game.title.toLowerCase().includes(normalizedQuery) ||
      game.summary.toLowerCase().includes(normalizedQuery) ||
      game.categoryId.toLowerCase().includes(normalizedQuery);
    return matchesDifficulty && matchesQuery;
  });

  const section = document.createElement("section");
  section.className = "container";

  // Hero
  const hero = document.createElement("div");
  hero.className = "hero-section";
  hero.innerHTML = `
    <h1 class="hero-title">Explore SkillQuest</h1>
    <p class="hero-subtitle">
      Pick a skill domain or jump straight into any of the ${GAMES_CATALOG.length} interactive mini-games across ${CATEGORIES.length} categories.
    </p>
  `;
  section.appendChild(hero);

  // Search + Difficulty Filters
  const controls = document.createElement("div");
  controls.className = "controls-bar";

  const searchInput = document.createElement("input");
  searchInput.type = "search";
  searchInput.className = "search-input";
  searchInput.placeholder = "Search games or skills (e.g., Phish Radar, Bug Hunter, cache)...";
  searchInput.value = query;
  searchInput.addEventListener("input", (e) => {
    onFilterChange({ query: e.target.value });
  });

  const pillsWrap = document.createElement("div");
  pillsWrap.className = "filter-pills";
  for (const level of ["All", "Beginner", "Intermediate", "Advanced"]) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill ${difficulty === level ? "active" : ""}`;
    btn.textContent = level;
    btn.addEventListener("click", () => onFilterChange({ difficulty: level }));
    pillsWrap.appendChild(btn);
  }

  controls.append(searchInput, pillsWrap);
  section.appendChild(controls);

  // 8 Categories Grid (shown when not actively searching/filtering or always accessible)
  const catHeading = document.createElement("div");
  catHeading.className = "section-heading";
  catHeading.innerHTML = `
    <h2>Categories</h2>
    <span>${CATEGORIES.length} skill zones · ${GAMES_CATALOG.length} total games</span>
  `;
  section.appendChild(catHeading);

  const catGrid = document.createElement("div");
  catGrid.className = "category-grid";

  for (const cat of CATEGORIES) {
    const catGames = GAMES_CATALOG.filter((g) => g.categoryId === cat.id);
    const doneCount = catGames.filter((g) => Boolean(state.completedGames[g.id])).length;
    const pct = catGames.length ? Math.round((doneCount / catGames.length) * 100) : 0;

    const card = document.createElement("article");
    card.className = "category-card";
    card.style.setProperty("--cat-color", cat.color);
    card.innerHTML = `
      <div>
        <div class="category-top">
          <div class="category-icon">${cat.icon}</div>
          <span class="tag">${doneCount}/${catGames.length} cleared</span>
        </div>
        <h3 style="margin-top:12px;">${cat.title}</h3>
        <p>${cat.description}</p>
      </div>
      <div>
        <div class="game-meta">
          <span>Progress</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
    card.addEventListener("click", () => onSelectCategory(cat.id));
    card.style.cursor = "pointer";
    catGrid.appendChild(card);
  }
  section.appendChild(catGrid);

  // Matching / Catalog Games Grid
  const gamesHeading = document.createElement("div");
  gamesHeading.className = "section-heading";
  gamesHeading.innerHTML = `
    <h2>${normalizedQuery || difficulty !== "All" ? "Matching Games" : "All Sub-Games"}</h2>
    <span>${filteredGames.length} ${filteredGames.length === 1 ? "game" : "games"}</span>
  `;
  section.appendChild(gamesHeading);

  if (filteredGames.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `<p>No games matched "<strong>${query}</strong>" at difficulty <strong>${difficulty}</strong>.</p>`;
    section.appendChild(empty);
  } else {
    const gamesGrid = document.createElement("div");
    gamesGrid.className = "games-grid";

    for (const game of filteredGames) {
      const done = Boolean(state.completedGames[game.id]);
      const diffClass = `tag-${game.difficulty.toLowerCase()}`;
      const gCard = document.createElement("article");
      gCard.className = "game-card";
      gCard.innerHTML = `
        <div>
          <div class="game-meta">
            <span class="tag ${diffClass}">${game.difficulty}</span>
            <span>+${game.xpReward} XP ${done ? "· ✅ Cleared" : ""}</span>
          </div>
          <h4>${game.title}</h4>
          <p>${game.summary}</p>
        </div>
        <div>
          <button type="button" class="btn btn-primary" style="width:100%;">
            ${done ? "Replay Game" : "Play Now"}
          </button>
        </div>
      `;
      gCard.querySelector("button").addEventListener("click", () => onSelectGame(game.id));
      gamesGrid.appendChild(gCard);
    }
    section.appendChild(gamesGrid);
  }

  return section;
}