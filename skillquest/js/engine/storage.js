const STORAGE_KEY = "skillquest_state_v1";

const DEFAULT_STATE = {
  xp: 0,
  completedGames: {}, // { [gameId]: { bestScore: number, completedAt: string } }
  hintsUsed: 0
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      completedGames: {
        ...DEFAULT_STATE.completedGames,
        ...(parsed.completedGames || {})
      }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return structuredClone(DEFAULT_STATE);
}