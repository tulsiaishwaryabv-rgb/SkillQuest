export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "Leading With the Point",
      prompt: "A busy VP asks for a 30-second status update on a project delay. What is the strongest opening?",
      options: [
        "State the new date, why it shifted, and what we need to unblock it",
        "Read every daily task completed over the past three weeks",
        "Apologize for two minutes before mentioning the date"
      ],
      answerIndex: 0,
      hint: "Put the bottom line up front (BLUF) before supporting context."
    },
    {
      level: 2,
      title: "Handling Pushback",
      prompt: "A teammate says: 'This new workflow will slow us down.' How do you respond constructively?",
      options: [
        "Validate the concern, share where it saves time later, and propose a 1-week trial",
        "Tell them they aren't seeing the big picture",
        "Drop the idea immediately without testing"
      ],
      answerIndex: 0,
      hint: "Acknowledge the real cost first, then anchor on evidence and low-risk testing."
    }
  ]
};