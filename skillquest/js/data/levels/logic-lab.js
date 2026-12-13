export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "Two Guards",
      prompt: "Guard A says: 'At least one of us is a liar.' Guard B says nothing. Assuming each guard always tells the truth or always lies, what follows?",
      options: [
        "Guard A tells the truth and Guard B is a liar",
        "Both guards are liars",
        "Both guards tell the truth"
      ],
      answerIndex: 0,
      hint: "If Guard A lied, then neither would be a liar—contradicting A's lie."
    },
    {
      level: 2,
      title: "Doubling & Step",
      prompt: "What comes next in the sequence: 2, 6, 14, 30, __?",
      options: [
        "62 (multiply previous by 2 and add 2)",
        "46 (add 16)",
        "60 (multiply previous by 2)"
      ],
      answerIndex: 0,
      hint: "2*2+2=6, 6*2+2=14, 14*2+2=30..."
    }
  ]
};