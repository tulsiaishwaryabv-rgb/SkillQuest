export const GAMES_CATALOG = [
  // 1. Detective Zone (5)
  { id: "alibi-breaker", categoryId: "detective-zone", title: "Alibi Breaker", difficulty: "Beginner", xpReward: 120, summary: "Test suspect timelines against timestamped evidence." },
  { id: "clue-chain", categoryId: "detective-zone", title: "Clue Chain", difficulty: "Beginner", xpReward: 120, summary: "Link physical and digital clues in order." },
  { id: "witness-contradiction", categoryId: "detective-zone", title: "Witness Contradiction", difficulty: "Intermediate", xpReward: 160, summary: "Pinpoint conflicting statements across testimonies." },
  { id: "forensic-ledger", categoryId: "detective-zone", title: "Forensic Ledger", difficulty: "Intermediate", xpReward: 170, summary: "Trace hidden transfers and anomalous entries." },
  { id: "mastermind-casefile", categoryId: "detective-zone", title: "Mastermind Casefile", difficulty: "Advanced", xpReward: 220, summary: "Synthesize multi-layered evidence to name the culprit." },

  // 2. Coding Arena (5)
  { id: "bug-hunter", categoryId: "coding-arena", title: "Bug Hunter", difficulty: "Beginner", xpReward: 120, summary: "Find off-by-one and scope defects in short functions." },
  { id: "output-oracle", categoryId: "coding-arena", title: "Output Oracle", difficulty: "Beginner", xpReward: 130, summary: "Predict exact runtime values and type coercions." },
  { id: "complexity-duel", categoryId: "coding-arena", title: "Complexity Duel", difficulty: "Intermediate", xpReward: 170, summary: "Choose faster time and space approaches for scale." },
  { id: "async-race-lab", categoryId: "coding-arena", title: "Async Race Lab", difficulty: "Intermediate", xpReward: 180, summary: "Resolve promise ordering, retries, and race conditions." },
  { id: "refactor-forge", categoryId: "coding-arena", title: "Refactor Forge", difficulty: "Advanced", xpReward: 220, summary: "Simplify tangled logic while preserving behavior." },

  // 3. Logic Lab (5)
  { id: "truth-tellers", categoryId: "logic-lab", title: "Truth Tellers & Liars", difficulty: "Beginner", xpReward: 120, summary: "Deduce who tells the truth from conditional claims." },
  { id: "sequence-smith", categoryId: "logic-lab", title: "Sequence Smith", difficulty: "Beginner", xpReward: 120, summary: "Uncover rules behind numeric and symbolic progressions." },
  { id: "grid-deduction", categoryId: "logic-lab", title: "Grid Deduction", difficulty: "Intermediate", xpReward: 160, summary: "Eliminate possibilities using relational constraints." },
  { id: "paradox-breaker", categoryId: "logic-lab", title: "Paradox Breaker", difficulty: "Intermediate", xpReward: 180, summary: "Spot hidden assumptions in tricky reasoning puzzles." },
  { id: "boolean-forge", categoryId: "logic-lab", title: "Boolean Forge", difficulty: "Advanced", xpReward: 220, summary: "Evaluate compound propositions and equivalence." },

  // 4. Cyber Quest (5)
  { id: "phish-radar", categoryId: "cyber-quest", title: "Phish Radar", difficulty: "Beginner", xpReward: 120, summary: "Identify spoofed domains, lures, and urgency traps." },
  { id: "auth-vault", categoryId: "cyber-quest", title: "Auth Vault", difficulty: "Beginner", xpReward: 130, summary: "Pick strong authentication and token practices." },
  { id: "header-inspector", categoryId: "cyber-quest", title: "Header Inspector", difficulty: "Intermediate", xpReward: 170, summary: "Spot misconfigurations in HTTP and email headers." },
  { id: "incident-triage", categoryId: "cyber-quest", title: "Incident Triage", difficulty: "Intermediate", xpReward: 180, summary: "Contain active threats without destroying forensics." },
  { id: "zero-trust-architect", categoryId: "cyber-quest", title: "Zero-Trust Architect", difficulty: "Advanced", xpReward: 220, summary: "Design least-privilege boundaries across services." },

  // 5. SpeakUp Zone (5)
  { id: "elevator-pitch", categoryId: "speakup-zone", title: "30-Second Pitch", difficulty: "Beginner", xpReward: 120, summary: "Lead with value and clarity in tight time windows." },
  { id: " objection-flip", categoryId: "speakup-zone", title: "Objection Flip", difficulty: "Beginner", xpReward: 130, summary: "Acknowledge pushback and pivot to evidence." },
  { id: "stakeholder-brief", categoryId: "speakup-zone", title: "Stakeholder Brief", difficulty: "Intermediate", xpReward: 160, summary: "Tailor updates to executives, peers, and users." },
  { id: "blameless-postmortem", categoryId: "speakup-zone", title: "Blameless Retro", difficulty: "Intermediate", xpReward: 170, summary: "Frame incidents around systems rather than blame." },
  { id: "high-stakes-negotiation", categoryId: "speakup-zone", title: "High-Stakes Ask", difficulty: "Advanced", xpReward: 210, summary: "Align incentives and set clear boundaries." },

  // 6. Tech Explorer (5)
  { id: "cache-vs-db", categoryId: "tech-explorer", title: "Cache vs. Database", difficulty: "Beginner", xpReward: 120, summary: "Balance read speed, staleness, and invalidation." },
  { id: "api-contracts", categoryId: "tech-explorer", title: "API Contracts", difficulty: "Beginner", xpReward: 130, summary: "Design predictable endpoints, status codes, and errors." },
  { id: "ai-prompt-eval", categoryId: "tech-explorer", title: "AI Eval & Guardrails", difficulty: "Intermediate", xpReward: 170, summary: "Test model reliability, latency, and failure modes." },
  { id: "queue-backpressure", categoryId: "tech-explorer", title: "Queues & Backpressure", difficulty: "Intermediate", xpReward: 180, summary: "Absorb traffic spikes smoothly without cascading failures." },
  { id: "distributed-tradeoffs", categoryId: "tech-explorer", title: "Scale Trade-Offs", difficulty: "Advanced", xpReward: 220, summary: "Navigate consistency, availability, and latency." },

  // 7. Observation Zone (5)
  { id: "spot-the-drift", categoryId: "observation-zone", title: "Spot the Drift", difficulty: "Beginner", xpReward: 120, summary: "Catch tiny shifts between baseline and current states." },
  { id: "log-anomaly", categoryId: "observation-zone", title: "Log Anomaly", difficulty: "Beginner", xpReward: 130, summary: "Notice subtle pattern breaks in event streams." },
  { id: "ui-detail-check", categoryId: "observation-zone", title: "UI Detail Check", difficulty: "Intermediate", xpReward: 160, summary: "Detect alignment, label, and state mismatches." },
  { id: "chart-distortion", categoryId: "observation-zone", title: "Chart Distortion", difficulty: "Intermediate", xpReward: 170, summary: "Catch truncated axes and misleading comparisons." },
  { id: "micro-signal-hunt", categoryId: "observation-zone", title: "Micro-Signal Hunt", difficulty: "Advanced", xpReward: 220, summary: "Connect weak early indicators before escalation." },

  // 8. Decision Master (5)
  { id: "priority-matrix", categoryId: "decision-master", title: "Priority Matrix", difficulty: "Beginner", xpReward: 120, summary: "Rank urgent vs. high-leverage tasks under pressure." },
  { id: "launch-readiness", categoryId: "decision-master", title: "Ship or Hold?", difficulty: "Beginner", xpReward: 130, summary: "Decide when to release now or fix blockers first." },
  { id: "budget-allocation", categoryId: "decision-master", title: "Resource Allocation", difficulty: "Intermediate", xpReward: 170, summary: "Distribute limited time and budget across bets." },
  { id: "risk-mitigation", categoryId: "decision-master", title: "Risk vs. Reward", difficulty: "Intermediate", xpReward: 180, summary: "Select controls proportional to likelihood and impact." },
  { id: "crisis-command", categoryId: "decision-master", title: "Crisis Command", difficulty: "Advanced", xpReward: 220, summary: "Make fast, reversible calls with incomplete info." }
].map((g) => ({ ...g, title: g.title.trim() }));