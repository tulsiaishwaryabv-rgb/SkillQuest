export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "Baseline Shift",
      prompt: "API error rate usually sits at `0.1%–0.2%`. Over the last 20 minutes it is `0.15%`, while p99 latency jumped from `120ms` to `950ms`. What is happening?",
      options: [
        "Latency is degrading even though error status codes have not spiked yet",
        "The system is completely healthy with zero change",
        "Error rate dropped to zero"
      ],
      answerIndex: 0,
      hint: "Look closely at p99 latency compared to the normal 120ms baseline."
    },
    {
      level: 2,
      title: "Axis Check",
      prompt: "A bar chart shows 'Monthly Signups' starting the y-axis at `9,800` instead of `0`, making `9,900` look twice as tall as `9,850`. What is the risk?",
      options: [
        "Visual exaggeration of a small ~0.5% difference",
        "Negative signups",
        "Automatic data corruption in the database"
      ],
      answerIndex: 0,
      hint: "Check where the baseline of the bar chart starts."
    }
  ]
};