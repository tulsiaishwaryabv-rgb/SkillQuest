export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "Loop Boundary Check",
      prompt: "Given `const items = ['a', 'b', 'c']`, which loop prints every item once without `undefined`?",
      options: [
        "for (let i = 0; i < items.length; i++) console.log(items[i]);",
        "for (let i = 0; i <= items.length; i++) console.log(items[i]);",
        "for (let i = 1; i < items.length; i++) console.log(items[i]);"
      ],
      answerIndex: 0,
      hint: "Array indices run from 0 to `length - 1`."
    },
    {
      level: 2,
      title: "Strict vs Loose Equality",
      prompt: "What does `[] == false` evaluate to in JavaScript?",
      options: [
        "true (both coerce to 0 in abstract equality)",
        "false (arrays are always truthy)",
        "ReferenceError"
      ],
      answerIndex: 0,
      hint: "Abstract `==` converts both sides to primitives/numbers."
    }
  ]
};