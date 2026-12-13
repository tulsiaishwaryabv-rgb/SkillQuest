import { loadState, saveState, resetState } from "./engine/storage.js";
import { getRankFromXp } from "./engine/gameEngine.js";
import { renderExploreView } from "./views/exploreView.js";
import { renderCategoryView } from "./views/categoryView.js";
import { renderGameStageView } from "./views/gameStageView.js";

const appEl = document.getElementById("app");

let state = loadState();
let filters = { query: "", difficulty: "All" };

function parseHash() {
  const hash = window.location.hash || "#/explore";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] === "category" && parts[1]) {
    return { view: "category", categoryId: parts[1] };
  }
  if (parts[0] === "play" && parts[1]) {
    return { view: "play", gameId: parts[1] };
  }
  return { view: "explore" };
}

function navigate(hash) {
  window.location.hash = hash;
}

function renderTopbar() {
  const header = document.createElement("header");
  header.className = "topbar";

  const clearedTotal = Object.keys(state.completedGames).length;
  const rank = getRankFromXp(state.xp);

  header.innerHTML = `
    <div class="topbar-inner">
      <a href="#/explore" class="brand">
        <span class="brand-badge">SQ</span>
        <span>SkillQuest</span>
      </a>
      <div class="stats-bar">
        <span class="stat-pill">Rank: <strong>${rank}</strong></span>
        <span class="stat-pill">XP: <strong>${state.xp}</strong></span>
        <span class="stat-pill">Cleared: <strong>${clearedTotal}/40</strong></span>
        <button type="button" class="btn btn-ghost" id="resetProgressBtn" title="Reset saved progress">
          Reset
        </button>
      </div>
    </div>
  `;

  header.querySelector("#resetProgressBtn").addEventListener("click", () => {
    state = resetState();
    renderApp();
  });

  return header;
}

function renderApp() {
  appEl.innerHTML = "";
  appEl.appendChild(renderTopbar());

  const route = parseHash();

  if (route.view === "category") {
    appEl.appendChild(
      renderCategoryView({
        categoryId: route.categoryId,
        state,
        onBack: () => navigate("#/explore"),
        onSelectGame: (gameId) => navigate(`#/play/${gameId}`)
      })
    );
    return;
  }

  if (route.view === "play") {
    appEl.appendChild(
      renderGameStageView({
        gameId: route.gameId,
        onBackToCategory: (catId) => navigate(catId ? `#/category/${catId}` : "#/explore"),
        onUseHint: () => {
          state = { ...state, hintsUsed: state.hintsUsed + 1 };
          saveState(state);
        },
        onCompleteGame: ({ gameId, bestScore, xpEarned }) => {
          const prev = state.completedGames[gameId];
          const updatedBest = prev ? Math.max(prev.bestScore, bestScore) : bestScore;
          state = {
            ...state,
            xp: state.xp + xpEarned,
            completedGames: {
              ...state.completedGames,
              [gameId]: {
                bestScore: updatedBest,
                completedAt: new Date().toISOString()
              }
            }
          };
          saveState(state);
        }
      })
    );
    return;
  }

  appEl.appendChild(
    renderExploreView({
      state,
      filters,
      onFilterChange: (patch) => {
        filters = { ...filters, ...patch };
        renderApp();
      },
      onSelectCategory: (catId) => navigate(`#/category/${catId}`),
      onSelectGame: (gameId) => navigate(`#/play/${gameId}`)
    })
  );
}

window.addEventListener("hashchange", renderApp);
renderApp();