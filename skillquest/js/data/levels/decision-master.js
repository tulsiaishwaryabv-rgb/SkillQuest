export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "Launch Blocker vs Polish",
      prompt: "Release is in 2 hours. Checkout works cleanly, but a footer icon is 2px off-center. What is the best call?",
      options: [
        "Ship on schedule and log the 2px alignment fix as a minor follow-up",
        "Delay the entire launch by three days",
        "Rewrite the checkout flow before releasing"
      ],
      answerIndex: 0,
      hint: "Weigh user impact and reversibility against release cost."
    },
    {
      level: 2,
      title: "Reversible vs Irreversible",
      prompt: "Which decision is generally easiest to test quickly with low downside?",
      options: [
        "A reversible feature flag change on 5% of traffic",
        "Permanently deleting backups before testing migrations",
        "Signing a non-refundable multi-year lock-in without a pilot"
      ],
      answerIndex: 0,
      hint: "Two-way door (reversible) decisions allow faster learning."
    }
  ]
};