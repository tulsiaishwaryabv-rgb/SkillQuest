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