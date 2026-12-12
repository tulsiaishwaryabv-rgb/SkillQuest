import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';

const page = document.body.dataset.page || 'home';
renderNavbar(page);
renderFooter();

const STORAGE_KEY = 'skillquest_progress_v1';

const defaultProgress = {
  xp: 1240,
  streak: 7,
  completedChallenge: false,
  selectedOption: null,
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProgress };
  }
}

function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode issues
  }
}

function updateProgressionUI(state) {
  const xpEls = document.querySelectorAll('[data-xp-display]');
  xpEls.forEach((el) => {
    el.textContent = `${state.xp.toLocaleString()} XP`;
  });

  const streakEls = document.querySelectorAll('[data-streak-display]');
  streakEls.forEach((el) => {
    el.textContent = `${state.streak} Days`;
  });

  const levelEl = document.getElementById('sq-level-badge');
  if (levelEl) {
    const level = Math.max(1, Math.floor(state.xp / 250) + 1);
    levelEl.textContent = `LVL ${level}`;
  }
}

function initDailyChallenge(state) {
  const container = document.getElementById('daily-challenge-options');
  const feedback = document.getElementById('daily-challenge-feedback');
  if (!container || !feedback) return;

  const correctIndex = 1;
  const xpReward = 75;
  const explanations = [
    'Not quite — linear scan checks items one by one, taking up to O(n) steps.',
    'Spot on! Binary search halves the remaining search space each step, achieving O(log n) time on sorted data.',
    'Not quite — sorting first takes O(n log n) and isn’t needed to search an already sorted array.',
  ];

  const buttons = Array.from(container.querySelectorAll('.sq-option-btn'));

  function applyVisualState(chosenIdx) {
    buttons.forEach((btn, idx) => {
      btn.classList.remove('is-correct', 'is-wrong');
      if (idx === correctIndex && state.completedChallenge) {
        btn.classList.add('is-correct');
      } else if (idx === chosenIdx && idx !== correctIndex) {
        btn.classList.add('is-wrong');
      }
    });
  }

  if (state.completedChallenge) {
    applyVisualState(correctIndex);
    feedback.textContent = `Completed! +${xpReward} XP earned today. ${explanations[correctIndex]}`;
  } else if (state.selectedOption !== null) {
    applyVisualState(state.selectedOption);
    feedback.textContent = explanations[state.selectedOption] || '';
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      state.selectedOption = idx;
      if (idx === correctIndex) {
        if (!state.completedChallenge) {
          state.completedChallenge = true;
          state.xp += xpReward;
          saveProgress(state);
          updateProgressionUI(state);
        }
        applyVisualState(idx);
        feedback.textContent = `Correct! +${xpReward} XP added to your profile. ${explanations[idx]}`;
      } else {
        saveProgress(state);
        applyVisualState(idx);
        feedback.textContent = explanations[idx];
      }
    });
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.sq-reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

async function checkApiStatus() {
  const el = document.getElementById('api-status');
  if (!el) return;

  try {
    const res = await fetch('/api/health');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    el.textContent = `API: ${data.status.toUpperCase()} • Supabase: ${data.supabaseConfigured ? 'Connected' : 'Ready for Setup'}`;
  } catch (err) {
    el.textContent = `API: Offline (${err.message})`;
  }
}

const progressState = loadProgress();
updateProgressionUI(progressState);
initDailyChallenge(progressState);
initScrollReveal();
checkApiStatus();