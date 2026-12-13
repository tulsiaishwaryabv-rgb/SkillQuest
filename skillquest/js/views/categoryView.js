import { CATEGORIES } from "../data/categories.js";
import { GAMES_CATALOG } from "../data/gamesCatalog.js";

export function renderCategoryView({ categoryId, state, onBack, onSelectGame }) {
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const section = document.createElement("section");
  section.className = "container";

  if (!category) {
    section.innerHTML = `
      <div class="empty-state">
        <p>Category not found.</p>
        <button type="button" class="btn btn-primary" id="backBtn">Back to Explore</button>
      </div>
    `;
    section.querySelector("#backBtn").addEventListener("click", onBack);
    return section;
  }

  const games = GAMES_CATALOG.filter((g) => g.categoryId === category.id);
  const clearedCount = games.filter((g) => Boolean(state.completedGames[g.id])).length;

  const header = document.createElement("div");
  header.className = "hero-section";
  header.innerHTML = `
    <div>
      <button type="button" class="btn btn-ghost" id="backToExplore">← Back to Explore</button>
    </div>
    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
      <div class="category-icon" style="width:52px;height:52px;font-size:1.6rem;">${category.icon}</div>
      <div>
        <h1 class="hero-title">${category.title}</h1>
        <p class="hero-subtitle">${category.description}</p>
      </div>
    </div>
    <div class="game-meta" style="justify-content:flex-start;gap:12px;">
      <span class="tag">${clearedCount} / ${games.length} Games Cleared</span>
      <span>${games.length} Sub-Games Available</span>
    </div>
  `;
  header.querySelector("#backToExplore").addEventListener("click", onBack);
  section.appendChild(header);

  const grid = document.createElement("div");
  grid.className = "games-grid";

  games.forEach((game, idx) => {
    const record = state.completedGames[game.id];
    const diffClass = `tag-${game.difficulty.toLowerCase()}`;
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <div>
        <div class="game-meta">
          <span>#${idx + 1} · <span class="tag ${diffClass}">${game.difficulty}</span></span>
          <span>+${game.xpReward} XP</span>
        </div>
        <h4>${game.title}</h4>
        <p>${game.summary}</p>
        ${record ? `<p style="margin-top:8px;color:#34d399;font-size:0.8rem;">Best Score: ${record.bestScore}</p>` : ""}
      </div>
      <button type="button" class="btn btn-primary">
        ${record ? "Play Again" : "Start Challenge"}
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => onSelectGame(game.id));
    grid.appendChild(card);
  });

  section.appendChild(grid);
  return section;
}