export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "The Badge Swipe",
      prompt: "A server room door logs a badge swipe at 21:14, yet CCTV shows the hallway empty from 21:00 to 21:30. What is the strongest lead?",
      options: [
        "A cloned badge or tailgating without a new swipe",
        "The server clock is definitely broken",
        "No one ever enters server rooms at night"
      ],
      answerIndex: 0,
      hint: "Compare how a swipe is recorded versus what the camera sees in the corridor."
    },
    {
      level: 2,
      title: "The Missing Receipt",
      prompt: "A courier claims they were in North City at 14:00, but their toll tag scanned in South City at 13:55 (45 minutes' drive away). What does this prove?",
      options: [
        "The courier's vehicle or transponder was elsewhere at 13:55",
        "South City tolls run 45 minutes fast",
        "The courier drove through a wormhole"
      ],
      answerIndex: 0,
      hint: "Check travel distance and time between the two timestamps."
    }
  ]
};