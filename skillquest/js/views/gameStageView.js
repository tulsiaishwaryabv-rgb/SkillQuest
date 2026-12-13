import { GAMES_CATALOG } from "../data/gamesCatalog.js";
import { getLevelsForGame, calculateEarnedXp } from "../engine/gameEngine.js";
import { VAULT_CAMPAIGN_BY_DIFFICULTY } from "../data/levels/detective-zone.js";

function formatSeconds(totalSec) {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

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

  // Dedicated Multi-Stage Experience for MAIN GAME: THE LOST PIRATE VAULT
  if (game.id === "lost-pirate-vault") {
    let difficulty = "Beginner";
    let stageIndex = 0;
    let hintsShownCount = 0;
    let totalHintsUsed = 0;
    let solvedStages = 0;
    let submitted = false;
    let isCorrect = false;
    let finished = false;
    let elapsedSec = 0;
    let userInput = "";
    let selectedChoice = null;
    let finalXp = 0;

    let campaign = VAULT_CAMPAIGN_BY_DIFFICULTY[difficulty];

    const timerInterval = setInterval(() => {
      if (!finished) {
        elapsedSec += 1;
        const timerEl = section.querySelector("#vaultTimerValue");
        if (timerEl) timerEl.textContent = formatSeconds(elapsedSec);
      }
    }, 1000);

    // Clean up timer if user navigates away via hashchange
    const cleanupOnHash = () => {
      clearInterval(timerInterval);
      window.removeEventListener("hashchange", cleanupOnHash);
    };
    window.addEventListener("hashchange", cleanupOnHash);

    function resetVault(nextDifficulty = difficulty) {
      difficulty = nextDifficulty;
      campaign = VAULT_CAMPAIGN_BY_DIFFICULTY[difficulty];
      stageIndex = 0;
      hintsShownCount = 0;
      totalHintsUsed = 0;
      solvedStages = 0;
      submitted = false;
      isCorrect = false;
      finished = false;
      elapsedSec = 0;
      userInput = "";
      selectedChoice = null;
      finalXp = 0;
      renderVault();
    }

    function validateStage(stage) {
      if (stage.type === "choice") {
        return selectedChoice === stage.answerIndex;
      }
      const cleaned = userInput.trim().toUpperCase().replace(/\s+/g, " ");
      return stage.accepted.some((ans) => ans.toUpperCase() === cleaned);
    }

    function renderVault() {
      section.innerHTML = "";

      const topBar = document.createElement("div");
      topBar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;";
      topBar.innerHTML = `
        <button type="button" class="btn btn-ghost" id="backCatBtn">← Back to Detective Zone</button>
        <div class="stats-bar">
          <span class="stat-pill">⏱ Time: <strong id="vaultTimerValue">${formatSeconds(elapsedSec)}</strong></span>
          <span class="stat-pill">Clues Solved: <strong>${solvedStages}/${campaign.stages.length}</strong></span>
        </div>
      `;
      topBar.querySelector("#backCatBtn").addEventListener("click", () => {
        cleanupOnHash();
        onBackToCategory(game.categoryId);
      });
      section.appendChild(topBar);

      const card = document.createElement("div");
      card.className = "stage-card";

      // Difficulty selector pills
      const diffRow = document.createElement("div");
      diffRow.className = "filter-pills";
      diffRow.style.marginBottom = "16px";
      for (const level of ["Beginner", "Intermediate", "Advanced"]) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `filter-pill ${difficulty === level ? "active" : ""}`;
        b.textContent = level;
        b.addEventListener("click", () => resetVault(level));
        diffRow.appendChild(b);
      }
      card.appendChild(diffRow);

      if (finished) {
        clearInterval(timerInterval);
        const accuracy = Math.round((solvedStages / campaign.stages.length) * 100);
        const successBox = document.createElement("div");
        successBox.innerHTML = `
          <span class="tag tag-beginner">VAULT UNLOCKED</span>
          <h1 style="margin:10px 0 8px;">🏆 The Lost Pirate Vault — Solved!</h1>
          <p style="color:var(--text-secondary);margin:0 0 16px;">
            Difficulty: <strong>${difficulty}</strong> · Completed in <strong>${formatSeconds(elapsedSec)}</strong> · Accuracy: <strong>${accuracy}%</strong> (${solvedStages}/${campaign.stages.length} stages).
          </p>
          <div class="prompt-box" style="border-color:rgba(16,185,129,0.45);">
            <strong>XP Reward Earned:</strong> +${finalXp} XP &nbsp;|&nbsp; <strong>Hints Used:</strong> ${totalHintsUsed}
          </div>
          <div class="prompt-box">
            <strong>Detective Debrief:</strong> You combined a Caesar cipher shift, an acrostic first-letter clue, a map visual check, and a truth-teller chest deduction to assemble the final vault passkey.
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;">
            <button type="button" class="btn btn-primary" id="playVaultAgain">Play Again</button>
            <button type="button" class="btn btn-secondary" id="returnDetective">All Detective Games</button>
          </div>
        `;
        successBox.querySelector("#playVaultAgain").addEventListener("click", () => resetVault(difficulty));
        successBox.querySelector("#returnDetective").addEventListener("click", () => {
          cleanupOnHash();
          onBackToCategory(game.categoryId);
        });
        card.appendChild(successBox);
        section.appendChild(card);
        return;
      }

      const stage = campaign.stages[stageIndex];

      const headerHtml = document.createElement("div");
      headerHtml.innerHTML = `
        <div class="game-meta">
          <span class="tag tag-${difficulty.toLowerCase()}">${stage.badge}</span>
          <span>Stage ${stageIndex + 1} of ${campaign.stages.length}</span>
        </div>
        <h2 style="margin:12px 0 6px;">${stage.title}</h2>
        <div class="prompt-box">
          <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-secondary);margin-bottom:6px;">
            📜 ${stage.clueCardTitle}
          </div>
          <div>${stage.clueText}</div>
        </div>
        <p style="font-weight:600;margin:14px 0 8px;">${stage.question}</p>
      `;
      card.appendChild(headerHtml);

      if (stage.type === "choice") {
        const list = document.createElement("div");
        list.className = "options-list";
        stage.options.forEach((opt, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `option-btn ${selectedChoice === idx ? "selected" : ""}`;
          btn.textContent = opt;
          btn.disabled = submitted;
          btn.addEventListener("click", () => {
            selectedChoice = idx;
            renderVault();
          });
          list.appendChild(btn);
        });
        card.appendChild(list);
      } else {
        const inputWrap = document.createElement("div");
        inputWrap.style.margin = "12px 0";
        inputWrap.innerHTML = `
          <input
            type="text"
            id="vaultAnswerInput"
            class="search-input"
            placeholder="Type your decoded answer here..."
            value="${userInput.replace(/"/g, "&quot;")}"
            ${submitted ? "disabled" : ""}
          />
        `;
        const inp = inputWrap.querySelector("#vaultAnswerInput");
        inp.addEventListener("input", (e) => {
          userInput = e.target.value;
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !submitted && userInput.trim()) {
            card.querySelector("#checkStageBtn").click();
          }
        });
        card.appendChild(inputWrap);
      }

      // Progressive hints display
      if (hintsShownCount > 0) {
        const hintsContainer = document.createElement("div");
        hintsContainer.style.marginTop = "12px";
        for (let i = 0; i < hintsShownCount; i++) {
          const hDiv = document.createElement("div");
          hDiv.className = "prompt-box";
          hDiv.style.borderColor = "rgba(251,191,36,0.4)";
          hDiv.innerHTML = `💡 <strong>Hint ${i + 1}:</strong> ${stage.hints[i]}`;
          hintsContainer.appendChild(hDiv);
        }
        card.appendChild(hintsContainer);
      }

      // Validation & Learning Explanation
      if (submitted) {
        const fb = document.createElement("div");
        fb.className = `feedback-banner ${isCorrect ? "feedback-success" : "feedback-error"}`;
        const expectedLabel =
          stage.type === "choice" ? stage.options[stage.answerIndex] : stage.accepted[0];
        fb.innerHTML = isCorrect
          ? `<div><strong>✅ Clue Verified!</strong> ${stage.explanation}</div>`
          : `<div><strong>❌ Not quite (Expected: ${expectedLabel}).</strong> ${stage.explanation}</div>`;
        card.appendChild(fb);
      }

      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;";

      const canCheck =
        !submitted &&
        (stage.type === "choice" ? selectedChoice !== null : userInput.trim().length > 0);

      actions.innerHTML = `
        <button type="button" class="btn btn-primary" id="checkStageBtn" ${canCheck ? "" : "disabled"}>
          Validate Clue
        </button>
        <button type="button" class="btn btn-secondary" id="nextHintBtn" ${hintsShownCount >= stage.hints.length || submitted ? "disabled" : ""}>
          ${hintsShownCount >= stage.hints.length ? "All Hints Used" : `Progressive Hint (${hintsShownCount + 1}/${stage.hints.length})`}
        </button>
        ${
          submitted
            ? `<button type="button" class="btn btn-primary" id="advanceStageBtn">
                ${stageIndex + 1 < campaign.stages.length ? "Next Clue →" : "Open Vault"}
              </button>`
            : ""
        }
      `;

      actions.querySelector("#checkStageBtn").addEventListener("click", () => {
        if (!canCheck) return;
        submitted = true;
        isCorrect = validateStage(stage);
        if (isCorrect) solvedStages += 1;
        renderVault();
      });

      actions.querySelector("#nextHintBtn").addEventListener("click", () => {
        if (hintsShownCount < stage.hints.length && !submitted) {
          hintsShownCount += 1;
          totalHintsUsed += 1;
          onUseHint();
          renderVault();
        }
      });

      const advBtn = actions.querySelector("#advanceStageBtn");
      if (advBtn) {
        advBtn.addEventListener("click", () => {
          if (stageIndex + 1 < campaign.stages.length) {
            stageIndex += 1;
            submitted = false;
            isCorrect = false;
            hintsShownCount = 0;
            userInput = "";
            selectedChoice = null;
            renderVault();
          } else {
            const tierMultiplier = difficulty === "Advanced" ? 1.25 : difficulty === "Intermediate" ? 1.1 : 1;
            const baseScaled = Math.round(game.xpReward * tierMultiplier);
            finalXp = calculateEarnedXp(
              baseScaled,
              solvedStages,
              campaign.stages.length,
              totalHintsUsed > 0
            );
            finished = true;
            onCompleteGame({
              gameId: game.id,
              bestScore: Math.round((solvedStages / campaign.stages.length) * 100),
              xpEarned: finalXp
            });
            renderVault();
          }
        });
      }

      card.appendChild(actions);
      section.appendChild(card);
    }

    renderVault();
    return section;
  }

  // Standard Level Runner for all other games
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
import { GAMES_CATALOG } from "../data/gamesCatalog.js";
import { getLevelsForGame, getTieredChallenge, calculateEarnedXp } from "../engine/gameEngine.js";
import { VAULT_CAMPAIGN_BY_DIFFICULTY } from "../data/levels/detective-zone.js";

function formatSeconds(totalSec) {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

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

  // Dedicated Multi-Stage Experience for MAIN GAME: THE LOST PIRATE VAULT
  if (game.id === "lost-pirate-vault") {
    let difficulty = "Beginner";
    let stageIndex = 0;
    let hintsShownCount = 0;
    let totalHintsUsed = 0;
    let solvedStages = 0;
    let submitted = false;
    let isCorrect = false;
    let finished = false;
    let elapsedSec = 0;
    let userInput = "";
    let selectedChoice = null;
    let finalXp = 0;

    let campaign = VAULT_CAMPAIGN_BY_DIFFICULTY[difficulty];

    const timerInterval = setInterval(() => {
      if (!finished) {
        elapsedSec += 1;
        const timerEl = section.querySelector("#vaultTimerValue");
        if (timerEl) timerEl.textContent = formatSeconds(elapsedSec);
      }
    }, 1000);

    const cleanupOnHash = () => {
      clearInterval(timerInterval);
      window.removeEventListener("hashchange", cleanupOnHash);
    };
    window.addEventListener("hashchange", cleanupOnHash);

    function resetVault(nextDifficulty = difficulty) {
      difficulty = nextDifficulty;
      campaign = VAULT_CAMPAIGN_BY_DIFFICULTY[difficulty];
      stageIndex = 0;
      hintsShownCount = 0;
      totalHintsUsed = 0;
      solvedStages = 0;
      submitted = false;
      isCorrect = false;
      finished = false;
      elapsedSec = 0;
      userInput = "";
      selectedChoice = null;
      finalXp = 0;
      renderVault();
    }

    function validateStage(stage) {
      if (stage.type === "choice") {
        return selectedChoice === stage.answerIndex;
      }
      const cleaned = userInput.trim().toUpperCase().replace(/\s+/g, " ");
      return stage.accepted.some((ans) => ans.toUpperCase() === cleaned);
    }

    function renderVault() {
      section.innerHTML = "";

      const topBar = document.createElement("div");
      topBar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;";
      topBar.innerHTML = `
        <button type="button" class="btn btn-ghost" id="backCatBtn">← Back to Detective Zone</button>
        <div class="stats-bar">
          <span class="stat-pill">⏱ Time: <strong id="vaultTimerValue">${formatSeconds(elapsedSec)}</strong></span>
          <span class="stat-pill">Clues Solved: <strong>${solvedStages}/${campaign.stages.length}</strong></span>
        </div>
      `;
      topBar.querySelector("#backCatBtn").addEventListener("click", () => {
        cleanupOnHash();
        onBackToCategory(game.categoryId);
      });
      section.appendChild(topBar);

      const card = document.createElement("div");
      card.className = "stage-card";

      const diffRow = document.createElement("div");
      diffRow.className = "filter-pills";
      diffRow.style.marginBottom = "16px";
      for (const level of ["Beginner", "Intermediate", "Advanced"]) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `filter-pill ${difficulty === level ? "active" : ""}`;
        b.textContent = level;
        b.addEventListener("click", () => resetVault(level));
        diffRow.appendChild(b);
      }
      card.appendChild(diffRow);

      if (finished) {
        clearInterval(timerInterval);
        const accuracy = Math.round((solvedStages / campaign.stages.length) * 100);
        const successBox = document.createElement("div");
        successBox.innerHTML = `
          <span class="tag tag-beginner">VAULT UNLOCKED</span>
          <h1 style="margin:10px 0 8px;">🏆 The Lost Pirate Vault — Solved!</h1>
          <p style="color:var(--text-secondary);margin:0 0 16px;">
            Difficulty: <strong>${difficulty}</strong> · Completed in <strong>${formatSeconds(elapsedSec)}</strong> · Accuracy: <strong>${accuracy}%</strong> (${solvedStages}/${campaign.stages.length} stages).
          </p>
          <div class="prompt-box" style="border-color:rgba(16,185,129,0.45);">
            <strong>XP Reward Earned:</strong> +${finalXp} XP &nbsp;|&nbsp; <strong>Hints Used:</strong> ${totalHintsUsed}
          </div>
          <div class="prompt-box">
            <strong>Detective Debrief:</strong> You combined a Caesar cipher shift, an acrostic first-letter clue, a map visual check, and a truth-teller chest deduction to assemble the final vault passkey.
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;">
            <button type="button" class="btn btn-primary" id="playVaultAgain">Play Again</button>
            <button type="button" class="btn btn-secondary" id="returnDetective">All Detective Games</button>
          </div>
        `;
        successBox.querySelector("#playVaultAgain").addEventListener("click", () => resetVault(difficulty));
        successBox.querySelector("#returnDetective").addEventListener("click", () => {
          cleanupOnHash();
          onBackToCategory(game.categoryId);
        });
        card.appendChild(successBox);
        section.appendChild(card);
        return;
      }

      const stage = campaign.stages[stageIndex];

      const headerHtml = document.createElement("div");
      headerHtml.innerHTML = `
        <div class="game-meta">
          <span class="tag tag-${difficulty.toLowerCase()}">${stage.badge}</span>
          <span>Stage ${stageIndex + 1} of ${campaign.stages.length}</span>
        </div>
        <h2 style="margin:12px 0 6px;">${stage.title}</h2>
        <div class="prompt-box">
          <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-secondary);margin-bottom:6px;">
            📜 ${stage.clueCardTitle}
          </div>
          <div>${stage.clueText}</div>
        </div>
        <p style="font-weight:600;margin:14px 0 8px;">${stage.question}</p>
      `;
      card.appendChild(headerHtml);

      if (stage.type === "choice") {
        const list = document.createElement("div");
        list.className = "options-list";
        stage.options.forEach((opt, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `option-btn ${selectedChoice === idx ? "selected" : ""}`;
          btn.textContent = opt;
          btn.disabled = submitted;
          btn.addEventListener("click", () => {
            selectedChoice = idx;
            renderVault();
          });
          list.appendChild(btn);
        });
        card.appendChild(list);
      } else {
        const inputWrap = document.createElement("div");
        inputWrap.style.margin = "12px 0";
        inputWrap.innerHTML = `
          <input
            type="text"
            id="vaultAnswerInput"
            class="search-input"
            placeholder="Type your decoded answer here..."
            value="${userInput.replace(/"/g, "&quot;")}"
            ${submitted ? "disabled" : ""}
          />
        `;
        const inp = inputWrap.querySelector("#vaultAnswerInput");
        inp.addEventListener("input", (e) => {
          userInput = e.target.value;
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !submitted && userInput.trim()) {
            card.querySelector("#checkStageBtn").click();
          }
        });
        card.appendChild(inputWrap);
      }

      if (hintsShownCount > 0) {
        const hintsContainer = document.createElement("div");
        hintsContainer.style.marginTop = "12px";
        for (let i = 0; i < hintsShownCount; i++) {
          const hDiv = document.createElement("div");
          hDiv.className = "prompt-box";
          hDiv.style.borderColor = "rgba(251,191,36,0.4)";
          hDiv.innerHTML = `💡 <strong>Hint ${i + 1}:</strong> ${stage.hints[i]}`;
          hintsContainer.appendChild(hDiv);
        }
        card.appendChild(hintsContainer);
      }

      if (submitted) {
        const fb = document.createElement("div");
        fb.className = `feedback-banner ${isCorrect ? "feedback-success" : "feedback-error"}`;
        const expectedLabel =
          stage.type === "choice" ? stage.options[stage.answerIndex] : stage.accepted[0];
        fb.innerHTML = isCorrect
          ? `<div><strong>✅ Clue Verified!</strong> ${stage.explanation}</div>`
          : `<div><strong>❌ Not quite (Expected: ${expectedLabel}).</strong> ${stage.explanation}</div>`;
        card.appendChild(fb);
      }

      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;";

      const canCheck =
        !submitted &&
        (stage.type === "choice" ? selectedChoice !== null : userInput.trim().length > 0);

      actions.innerHTML = `
        <button type="button" class="btn btn-primary" id="checkStageBtn" ${canCheck ? "" : "disabled"}>
          Validate Clue
        </button>
        <button type="button" class="btn btn-secondary" id="nextHintBtn" ${hintsShownCount >= stage.hints.length || submitted ? "disabled" : ""}>
          ${hintsShownCount >= stage.hints.length ? "All Hints Used" : `Progressive Hint (${hintsShownCount + 1}/${stage.hints.length})`}
        </button>
        ${
          submitted
            ? `<button type="button" class="btn btn-primary" id="advanceStageBtn">
                ${stageIndex + 1 < campaign.stages.length ? "Next Clue →" : "Open Vault"}
              </button>`
            : ""
        }
      `;

      actions.querySelector("#checkStageBtn").addEventListener("click", () => {
        if (!canCheck) return;
        submitted = true;
        isCorrect = validateStage(stage);
        if (isCorrect) solvedStages += 1;
        renderVault();
      });

      actions.querySelector("#nextHintBtn").addEventListener("click", () => {
        if (hintsShownCount < stage.hints.length && !submitted) {
          hintsShownCount += 1;
          totalHintsUsed += 1;
          onUseHint();
          renderVault();
        }
      });

      const advBtn = actions.querySelector("#advanceStageBtn");
      if (advBtn) {
        advBtn.addEventListener("click", () => {
          if (stageIndex + 1 < campaign.stages.length) {
            stageIndex += 1;
            submitted = false;
            isCorrect = false;
            hintsShownCount = 0;
            userInput = "";
            selectedChoice = null;
            renderVault();
          } else {
            const tierMultiplier = difficulty === "Advanced" ? 1.25 : difficulty === "Intermediate" ? 1.1 : 1;
            const baseScaled = Math.round(game.xpReward * tierMultiplier);
            finalXp = calculateEarnedXp(
              baseScaled,
              solvedStages,
              campaign.stages.length,
              totalHintsUsed > 0
            );
            finished = true;
            onCompleteGame({
              gameId: game.id,
              bestScore: Math.round((solvedStages / campaign.stages.length) * 100),
              xpEarned: finalXp
            });
            renderVault();
          }
        });
      }

      card.appendChild(actions);
      section.appendChild(card);
    }

    renderVault();
    return section;
  }

  // Interactive Multi-Tier Lab Runner for CODING ARENA & LOGIC LAB
  const initialTiered = getTieredChallenge(game.categoryId, game.id, "Beginner");
  if (initialTiered) {
    let activeTier = "Beginner";
    let hintsShown = 0;
    let hintCounted = false;
    let showExample = true;
    let submitted = false;
    let isCorrect = false;
    let textAnswer = "";
    let selectedChoice = null;
    let orderedIndices = [];
    let selectedMemoryTiles = [];

    function resetChallengeState(nextTier) {
      activeTier = nextTier;
      hintsShown = 0;
      hintCounted = false;
      submitted = false;
      isCorrect = false;
      textAnswer = "";
      selectedChoice = null;
      orderedIndices = [];
      selectedMemoryTiles = [];
      renderLab();
    }

    function checkLabAnswer(ch) {
      if (ch.mode === "choice") {
        return selectedChoice === ch.answerIndex;
      }
      if (ch.mode === "order") {
        if (orderedIndices.length !== ch.correctOrder.length) return false;
        return orderedIndices.every((val, idx) => val === ch.correctOrder[idx]);
      }
      if (ch.mode === "memory") {
        const expected = [...ch.highlightIndices].sort((a, b) => a - b);
        const actual = [...selectedMemoryTiles].sort((a, b) => a - b);
        return (
          expected.length === actual.length &&
          expected.every((v, i) => v === actual[i])
        );
      }
      const norm = textAnswer.trim().toLowerCase().replace(/\s+/g, " ");
      return ch.accepted.some((acc) => acc.trim().toLowerCase().replace(/\s+/g, " ") === norm);
    }

    function canSubmitLab(ch) {
      if (submitted) return false;
      if (ch.mode === "choice") return selectedChoice !== null;
      if (ch.mode === "order") return orderedIndices.length === ch.steps.length;
      if (ch.mode === "memory") return selectedMemoryTiles.length > 0;
      return textAnswer.trim().length > 0;
    }

    function renderLab() {
      section.innerHTML = "";
      const { tiers, challenge } = getTieredChallenge(game.categoryId, game.id, activeTier);

      const topNav = document.createElement("div");
      topNav.style.marginBottom = "16px";
      topNav.innerHTML = `<button type="button" class="btn btn-ghost" id="backCat">← Back to Category</button>`;
      topNav.querySelector("#backCat").addEventListener("click", () => onBackToCategory(game.categoryId));
      section.appendChild(topNav);

      const card = document.createElement("div");
      card.className = "stage-card";

      // Tier selector bar (Beginner, Intermediate, Advanced, Expert)
      const tierBar = document.createElement("div");
      tierBar.className = "filter-pills";
      tierBar.style.marginBottom = "14px";
      for (const t of tiers) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter-pill ${activeTier === t ? "active" : ""}`;
        btn.textContent = t;
        btn.addEventListener("click", () => resetChallengeState(t));
        tierBar.appendChild(btn);
      }
      card.appendChild(tierBar);

      const titleRow = document.createElement("div");
      titleRow.innerHTML = `
        <div class="game-meta">
          <span class="tag">${activeTier} Tier</span>
          <span>Base Reward: +${game.xpReward} XP (scaled by tier & accuracy)</span>
        </div>
        <h2 style="margin:10px 0 6px;">${game.title} — ${activeTier}</h2>
      `;
      card.appendChild(titleRow);

      // Practical Example box
      if (challenge.example) {
        const exBox = document.createElement("div");
        exBox.className = "prompt-box";
        exBox.style.borderColor = "rgba(34,211,238,0.35)";
        exBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="color:var(--accent-secondary);">📘 Practical Example</strong>
            <button type="button" class="btn btn-ghost" id="toggleExBtn" style="padding:2px 8px;font-size:0.78rem;">
              ${showExample ? "Hide" : "Show"}
            </button>
          </div>
          ${showExample ? `<div style="margin-top:6px;">${challenge.example}</div>` : ""}
        `;
        exBox.querySelector("#toggleExBtn").addEventListener("click", () => {
          showExample = !showExample;
          renderLab();
        });
        card.appendChild(exBox);
      }

      // Optional code snippet for coding challenges
      if (challenge.codeSnippet) {
        const pre = document.createElement("pre");
        pre.style.cssText =
          "background:#090d16;border:1px solid var(--border-subtle);border-radius:10px;padding:14px;overflow-x:auto;font-size:0.86rem;margin:12px 0;";
        const code = document.createElement("code");
        code.textContent = challenge.codeSnippet;
        pre.appendChild(code);
        card.appendChild(pre);
      }

      const qEl = document.createElement("p");
      qEl.style.cssText = "font-weight:600;margin:12px 0 8px;";
      qEl.textContent = challenge.prompt;
      card.appendChild(qEl);

      // Interactive Mode Renderers
      if (challenge.mode === "choice") {
        const list = document.createElement("div");
        list.className = "options-list";
        challenge.options.forEach((opt, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `option-btn ${selectedChoice === idx ? "selected" : ""}`;
          btn.textContent = opt;
          btn.disabled = submitted;
          btn.addEventListener("click", () => {
            selectedChoice = idx;
            renderLab();
          });
          list.appendChild(btn);
        });
        card.appendChild(list);
      } else if (challenge.mode === "order") {
        const orderArea = document.createElement("div");
        orderArea.style.margin = "12px 0";

        const chosenBox = document.createElement("div");
        chosenBox.className = "prompt-box";
        chosenBox.innerHTML = `<strong>Your Sequence (${orderedIndices.length}/${challenge.steps.length}):</strong>`;
        const ol = document.createElement("ol");
        ol.style.margin = "8px 0 0";
        orderedIndices.forEach((stepIdx) => {
          const li = document.createElement("li");
          li.textContent = challenge.steps[stepIdx];
          ol.appendChild(li);
        });
        chosenBox.appendChild(ol);
        orderArea.appendChild(chosenBox);

        const pool = document.createElement("div");
        pool.className = "options-list";
        challenge.steps.forEach((stepText, idx) => {
          const alreadyPicked = orderedIndices.includes(idx);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `option-btn ${alreadyPicked ? "selected" : ""}`;
          btn.textContent = alreadyPicked ? `✓ ${stepText}` : stepText;
          btn.disabled = submitted || alreadyPicked;
          btn.addEventListener("click", () => {
            orderedIndices = [...orderedIndices, idx];
            renderLab();
          });
          pool.appendChild(btn);
        });
        orderArea.appendChild(pool);

        const orderControls = document.createElement("div");
        orderControls.style.cssText = "display:flex;gap:8px;margin-top:8px;";
        orderControls.innerHTML = `
          <button type="button" class="btn btn-ghost" id="undoStepBtn" ${submitted || orderedIndices.length === 0 ? "disabled" : ""}>Undo Last</button>
          <button type="button" class="btn btn-ghost" id="clearStepBtn" ${submitted || orderedIndices.length === 0 ? "disabled" : ""}>Clear Sequence</button>
        `;
        orderControls.querySelector("#undoStepBtn").addEventListener("click", () => {
          orderedIndices = orderedIndices.slice(0, -1);
          renderLab();
        });
        orderControls.querySelector("#clearStepBtn").addEventListener("click", () => {
          orderedIndices = [];
          renderLab();
        });
        orderArea.appendChild(orderControls);
        card.appendChild(orderArea);
      } else if (challenge.mode === "memory") {
        const size = challenge.gridSize || 3;
        const totalCells = size * size;
        const memWrap = document.createElement("div");
        memWrap.style.margin = "12px 0";

        if (!submitted) {
          const previewGrid = document.createElement("div");
          previewGrid.style.cssText = `display:grid;grid-template-columns:repeat(${size},64px);gap:8px;margin-bottom:14px;`;
          for (let i = 0; i < totalCells; i++) {
            const isHighlighted = challenge.highlightIndices.includes(i);
            const cell = document.createElement("div");
            cell.style.cssText = `height:64px;border-radius:10px;display:grid;place-items:center;font-weight:700;border:1px solid var(--border-subtle);background:${isHighlighted ? "rgba(34,211,238,0.28)" : "var(--bg-elevated)"};color:${isHighlighted ? "#fff" : "var(--text-muted)"};`;
            cell.textContent = isHighlighted ? "★" : String(i);
            previewGrid.appendChild(cell);
          }
          memWrap.appendChild(previewGrid);
        }

        const pickLabel = document.createElement("div");
        pickLabel.style.cssText = "font-size:0.85rem;color:var(--text-secondary);margin-bottom:8px;";
        pickLabel.textContent = `Select tiles (${selectedMemoryTiles.length} selected):`;
        memWrap.appendChild(pickLabel);

        const pickGrid = document.createElement("div");
        pickGrid.style.cssText = `display:grid;grid-template-columns:repeat(${size},64px);gap:8px;`;
        for (let i = 0; i < totalCells; i++) {
          const picked = selectedMemoryTiles.includes(i);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.style.cssText = `height:64px;border-radius:10px;font-weight:700;border:1px solid ${picked ? "var(--accent-secondary)" : "var(--border-subtle)"};background:${picked ? "rgba(99,102,241,0.35)" : "var(--bg-surface)"};`;
          btn.textContent = picked ? `✓ ${i}` : String(i);
          btn.disabled = submitted;
          btn.addEventListener("click", () => {
            selectedMemoryTiles = picked
              ? selectedMemoryTiles.filter((x) => x !== i)
              : [...selectedMemoryTiles, i];
            renderLab();
          });
          pickGrid.appendChild(btn);
        }
        memWrap.appendChild(pickGrid);
        card.appendChild(memWrap);
      } else {
        // Interactive code / query / expression / answer input
        const inpWrap = document.createElement("div");
        inpWrap.style.margin = "12px 0";
        inpWrap.innerHTML = `
          <input
            type="text"
            id="labTextInput"
            class="search-input"
            style="font-family:var(--font-mono);"
            placeholder="Enter your code, query, value, or answer..."
            value="${textAnswer.replace(/"/g, "&quot;")}"
            ${submitted ? "disabled" : ""}
          />
        `;
        const inputEl = inpWrap.querySelector("#labTextInput");
        inputEl.addEventListener("input", (e) => {
          textAnswer = e.target.value;
        });
        inputEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && canSubmitLab(challenge)) {
            card.querySelector("#submitLabBtn").click();
          }
        });
        card.appendChild(inpWrap);
      }

      // Progressive hints
      if (hintsShown > 0) {
        const hWrap = document.createElement("div");
        hWrap.style.marginTop = "12px";
        for (let i = 0; i < hintsShown; i++) {
          const hCard = document.createElement("div");
          hCard.className = "prompt-box";
          hCard.style.borderColor = "rgba(251,191,36,0.4)";
          hCard.innerHTML = `💡 <strong>Hint ${i + 1}:</strong> ${challenge.hints[i]}`;
          hWrap.appendChild(hCard);
        }
        card.appendChild(hWrap);
      }

      // Detailed Right / Wrong Explanation
      if (submitted) {
        const fb = document.createElement("div");
        fb.className = `feedback-banner ${isCorrect ? "feedback-success" : "feedback-error"}`;

        let detailLine = challenge.explanation;
        if (!isCorrect) {
          if (challenge.mode === "choice" && challenge.wrongExplanations && challenge.wrongExplanations[selectedChoice]) {
            detailLine = `${challenge.wrongExplanations[selectedChoice]} — ${challenge.explanation}`;
          } else if (challenge.mode === "choice") {
            detailLine = `Selected: "${challenge.options[selectedChoice]}". Correct option: "${challenge.options[challenge.answerIndex]}". ${challenge.explanation}`;
          } else if (challenge.mode === "order") {
            const expectedOrderText = challenge.correctOrder.map((idx) => challenge.steps[idx]).join(" → ");
            detailLine = `Expected sequence: ${expectedOrderText}. ${challenge.explanation}`;
          } else if (challenge.mode === "memory") {
            detailLine = `Highlighted tiles were [${challenge.highlightIndices.join(", ")}]. ${challenge.explanation}`;
          } else {
            detailLine = `Accepted answer example: \`${challenge.accepted[0]}\`. ${challenge.explanation}`;
          }
        }

        fb.innerHTML = isCorrect
          ? `<div><strong>✅ Correct!</strong> ${detailLine}</div>`
          : `<div><strong>❌ Incorrect.</strong> ${detailLine}</div>`;
        card.appendChild(fb);
      }

      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;margin-top:20px;";

      actions.innerHTML = `
        <button type="button" class="btn btn-primary" id="submitLabBtn" ${canSubmitLab(challenge) ? "" : "disabled"}>
          Check Solution
        </button>
        <button type="button" class="btn btn-secondary" id="hintLabBtn" ${hintsShown >= challenge.hints.length || submitted ? "disabled" : ""}>
          ${hintsShown >= challenge.hints.length ? "All Hints Used" : `Progressive Hint (${hintsShown + 1}/${challenge.hints.length})`}
        </button>
        ${
          submitted
            ? `<button type="button" class="btn btn-secondary" id="tryAnotherTierBtn">Try Another Tier / Replay</button>`
            : ""
        }
      `;

      actions.querySelector("#submitLabBtn").addEventListener("click", () => {
        if (!canSubmitLab(challenge)) return;
        submitted = true;
        isCorrect = checkLabAnswer(challenge);
        const earned = calculateEarnedXp(
          game.xpReward,
          isCorrect ? 1 : 0,
          1,
          hintCounted,
          activeTier
        );
        onCompleteGame({
          gameId: game.id,
          bestScore: isCorrect ? 100 : 25,
          xpEarned: earned
        });
        renderLab();
      });

      actions.querySelector("#hintLabBtn").addEventListener("click", () => {
        if (hintsShown < challenge.hints.length && !submitted) {
          hintsShown += 1;
          if (!hintCounted) {
            hintCounted = true;
            onUseHint();
          }
          renderLab();
        }
      });

      const replayBtn = actions.querySelector("#tryAnotherTierBtn");
      if (replayBtn) {
        replayBtn.addEventListener("click", () => resetChallengeState(activeTier));
      }

      card.appendChild(actions);
      section.appendChild(card);
    }

    renderLab();
    return section;
  }

  // Standard Level Runner for remaining categories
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