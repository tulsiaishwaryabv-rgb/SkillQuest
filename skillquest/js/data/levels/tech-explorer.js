export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "Why Cache?",
      prompt: "When is adding an in-memory cache most effective?",
      options: [
        "Repeatedly read data that tolerates brief staleness",
        "Unique one-time writes that must be strongly consistent",
        "When your database has zero read traffic"
      ],
      answerIndex: 0,
      hint: "Caches shine on hot reads where recomputing or querying is expensive."
    },
    {
      level: 2,
      title: "Idempotent Retries",
      prompt: "Why do payment APIs often accept an `Idempotency-Key` header?",
      options: [
        "So network retries do not charge the customer twice",
        "To compress JSON payloads",
        "To bypass authentication"
      ],
      answerIndex: 0,
      hint: "Think about what happens if a response times out after the server processed the request."
    }
  ]
};