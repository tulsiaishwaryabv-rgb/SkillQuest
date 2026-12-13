import { LEVELS as detectiveLevels } from "../data/levels/detective-zone.js";
import { CODING_ARENA_DATA, CODING_TIERS } from "../data/levels/coding-arena.js";
import { LOGIC_LAB_DATA, LOGIC_TIERS } from "../data/levels/logic-lab.js";

const LEVEL_MODULES = {
  "detective-zone": detectiveLevels
};

const TIER_MULTIPLIER = {
  Beginner: 1.0,
  Intermediate: 1.2,
  Advanced: 1.45,
  Expert: 1.75
};

export function getTieredChallenge(categoryId, gameId, tier = "Beginner") {
  if (categoryId === "coding-arena") {
    const gameSet = CODING_ARENA_DATA[gameId];
    if (!gameSet) return null;
    const validTier = CODING_TIERS.includes(tier) ? tier : "Beginner";
    return {
      tiers: CODING_TIERS,
      activeTier: validTier,
      challenge: gameSet[validTier] || gameSet.Beginner
    };
  }

  if (categoryId === "logic-lab") {
    const gameSet = LOGIC_LAB_DATA[gameId];
    if (!gameSet) return null;
    const validTier = LOGIC_TIERS.includes(tier) ? tier : "Beginner";
    return {
      tiers: LOGIC_TIERS,
      activeTier: validTier,
      challenge: gameSet[validTier] || gameSet.Beginner
    };
  }

  return null;
}

export function getLevelsForGame(game) {
  const mod = LEVEL_MODULES[game.categoryId] || {};
  if (Array.isArray(mod[game.id]) && mod[game.id].length > 0) {
    return mod[game.id];
  }
  if (Array.isArray(mod._default) && mod._default.length > 0) {
    return mod._default;
  }
  return [
    {
      level: 1,
      title: `${game.title} — Warmup`,
      prompt: `Ready to test your skills in ${game.title}? Choose the strongest approach for: ${game.summary}`,
      options: [
        "Analyze constraints, test assumptions, and pick the evidence-backed option",
        "Guess at random without checking clues",
        "Ignore edge cases completely"
      ],
      answerIndex: 0,
      hint: "Look for the option that directly addresses evidence and edge cases."
    }
  ];
}

export function calculateEarnedXp(baseXp, correctCount, totalLevels, hintUsed, tier = "Beginner") {
  if (totalLevels <= 0) return 0;
  const ratio = correctCount / totalLevels;
  const mult = TIER_MULTIPLIER[tier] || 1;
  const hintFactor = hintUsed ? 0.8 : 1;
  return Math.max(25, Math.round(baseXp * mult * ratio * hintFactor));
}

export function getRankFromXp(xp) {
  if (xp >= 1500) return "Grandmaster";
  if (xp >= 800) return "Strategist";
  if (xp >= 350) return "Explorer";
  return "Rookie";
}