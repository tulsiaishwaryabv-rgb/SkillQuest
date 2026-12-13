import { LEVELS as detectiveLevels } from "../data/levels/detective-zone.js";
import { LEVELS as codingLevels } from "../data/levels/coding-arena.js";
import { LEVELS as logicLevels } from "../data/levels/logic-lab.js";
import { LEVELS as cyberLevels } from "../data/levels/cyber-quest.js";
import { LEVELS as speakupLevels } from "../data/levels/speakup-zone.js";
import { LEVELS as techLevels } from "../data/levels/tech-explorer.js";
import { LEVELS as observationLevels } from "../data/levels/observation-zone.js";
import { LEVELS as decisionLevels } from "../data/levels/decision-master.js";

const LEVEL_MODULES = {
  "detective-zone": detectiveLevels,
  "coding-arena": codingLevels,
  "logic-lab": logicLevels,
  "cyber-quest": cyberLevels,
  "speakup-zone": speakupLevels,
  "tech-explorer": techLevels,
  "observation-zone": observationLevels,
  "decision-master": decisionLevels
};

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

export function calculateEarnedXp(baseXp, correctCount, totalLevels, hintUsed) {
  if (totalLevels <= 0) return 0;
  const ratio = correctCount / totalLevels;
  const hintPenalty = hintUsed ? 0.8 : 1;
  return Math.max(25, Math.round(baseXp * ratio * hintPenalty));
}

export function getRankFromXp(xp) {
  if (xp >= 1500) return "Grandmaster";
  if (xp >= 800) return "Strategist";
  if (xp >= 350) return "Explorer";
  return "Rookie";
}