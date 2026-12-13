import { GAMES_CATALOG } from "../data/gamesCatalog.js";
import { getLevelsForGame, calculateEarnedXp } from "../engine/gameEngine.js";

export function renderGameStageView({ gameId, onBackToCategory, onCompleteGame, onUseHint }) {
  const game = GAMES_CATALOG.find((g) => g.id === gameId);
  const section = document.createElement("section");
  section.className = "container";

  if (!game) {
    section.innerHTML = `
      <div class="empty-state">
        <p>Game not found.</p>
        <button type="button" class="btn btn-primary" id="errBack">Back to Explore</button>
      </div>
    `;
    section.querySelector("#errBack").addEventListener("click", () => onBackToCategory(null));
    return section;
  }

  const levels = getLevelsForGame(game);
  let currentLevelIdx = 0;
  let selectedOption = null;
  let correctCount = 0;
  let hintRevealed = false;
  let hintCounted = false;
  let submittedCurrent = false;
  let finished = false;
  let earnedXp = 0;

  function render() {
    section.innerHTML = "";

    const topNav = document.createElement("div");
    topNav.style.marginBottom = "16px";
    topNav.innerHTML = `<button type="button" class="btn btn-ghost" id="backBtn">← Back to Category</button>`;
    topNav.querySelector("#backBtn").addEventListener("click", () => onBackToCategory(game.categoryId));
    section.appendChild(topNav);

    const card = document.createElement("div");
    card.className = "stage-card";

    if (finished) {
      const scorePct = Math.round((correctCount / levels.length) * 100);
      card.innerHTML = `
        <span class="tag tag-${game.difficulty.toLowerCase()}">${game.difficulty}</span>
        <h1 style="margin:10px 0 6px;">${game.title} — Complete!</h1>
        <p style="color:var(--text-secondary);margin:0 0 16px;">
          You solved <strong>${correctCount}</strong> of <strong>${levels.length}</strong> challenges (${scorePct}%).
        </p>
        <div class="prompt-box">
          <strong>XP Earned:</strong> +${earnedXp} XP
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;">
          <button type="button" class="btn btn-primary" id="replayBtn">Play Again</button>
          <button type="button" class="btn btn-secondary" id="catBtn">More in Category</button>
        </div>
      `;
      card.querySelector("#replayBtn").addEventListener("click", () => {
        currentLevelIdx = 0;
        selectedOption = null;
        correctCount = 0;
        hintRevealed = false;
        hintCounted = false;
        submittedCurrent = false;
        finished = false;
        earnedXp = 0;
        render();
      });
      card.querySelector("#catBtn").addEventListener("click", () => onBackToCategory(game.categoryId));
      section.appendChild(card);
      return;
    }

    const lvl = levels[currentLevelIdx];

    card.innerHTML = `
      <div class="game-meta">
        <span>Level ${currentLevelIdx + 1} of ${levels.length} · <strong>${game.title}</strong></span>
        <span>Reward: +${game.xpReward} XP</span>
      </div>
      <h2 style="margin:12px 0 6px;">${lvl.title}</h2>
      <div class="prompt-box">${lvl.prompt}</div>
      <div class="options-list" id="optionsList"></div>
      <div id="hintBox"></div>
      <div id="feedbackBox"></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;">
        <button type="button" class="btn btn-primary" id="submitBtn" ${selectedOption === null || submittedCurrent ? "disabled" : ""}>
          Check Answer
        </button>
        <button type="button" class="btn btn-secondary" id="hintBtn">
          ${hintRevealed ? "Hint Shown" : "Use Hint (-20% XP)"}
        </button>
        ${
          submittedCurrent
            ? `<button type="button" class="btn btn-primary" id="nextBtn">
                ${currentLevelIdx + 1 < levels.length ? "Next Level →" : "Finish Game"}
              </button>`
            : ""
        }
      </div>
    `;

    const optionsList = card.querySelector("#optionsList");
    lvl.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `option-btn ${selectedOption === idx ? "selected" : ""}`;
      btn.textContent = optText;
      btn.disabled = submittedCurrent;
      btn.addEventListener("click", () => {
        selectedOption = idx;
        render();
      });
      optionsList.appendChild(btn);
    });

    if (hintRevealed) {
      const hb = card.querySelector("#hintBox");
      hb.innerHTML = `<div class="prompt-box" style="border-color:rgba(251,191,36,0.4);">💡 <strong>Hint:</strong> ${lvl.hint}</div>`;
    }

    card.querySelector("#hintBtn").addEventListener("click", () => {
      if (!hintRevealed) {
        hintRevealed = true;
        if (!hintCounted) {
          hintCounted = true;
          onUseHint();
        }
        render();
      }
    });

    card.querySelector("#submitBtn").addEventListener("click", () => {
      if (selectedOption === null || submittedCurrent) return;
      submittedCurrent = true;
      const isCorrect = selectedOption === lvl.answerIndex;
      if (isCorrect) correctCount += 1;

      const fb = card.querySelector("#feedbackBox");
      fb.innerHTML = isCorrect
        ? `<div class="feedback-banner feedback-success">✅ Spot on! That matches the evidence/logic.</div>`
        : `<div class="feedback-banner feedback-error">❌ Not quite. Best answer: <strong>${lvl.options[lvl.answerIndex]}</strong></div>`;
      render();
    });

    const nextBtn = card.querySelector("#nextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentLevelIdx + 1 < levels.length) {
          currentLevelIdx += 1;
          selectedOption = null;
          hintRevealed = false;
          submittedCurrent = false;
          render();
        } else {
          finished = true;
          const scorePct = Math.round((correctCount / levels.length) * 100);
          earnedXp = calculateEarnedXp(game.xpReward, correctCount, levels.length, hintCounted);
          onCompleteGame({
            gameId: game.id,
            bestScore: scorePct,
            xpEarned: earnedXp
          });
          render();
        }
      });
    }

    section.appendChild(card);
  }

  render();
  return section;
}