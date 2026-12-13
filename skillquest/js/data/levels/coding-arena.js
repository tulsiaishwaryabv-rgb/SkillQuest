export const CODING_TIERS = ["Beginner", "Intermediate", "Advanced", "Expert"];

export const CODING_ARENA_DATA = {
  "find-the-bug": {
    Beginner: {
      example: "In `for (let i = 0; i <= arr.length; i++)`, using `<=` reaches `arr[arr.length]`, which is `undefined`.",
      mode: "choice",
      codeSnippet: `function sumScores(scores) {\n  let total = 0;\n  for (let i = 0; i <= scores.length; i++) {\n    total += scores[i];\n  }\n  return total;\n}\nconsole.log(sumScores([10, 20, 30])); // NaN`,
      prompt: "Why does `sumScores([10, 20, 30])` return `NaN`?",
      options: [
        "The loop condition `i <= scores.length` reads index 3 (`undefined`), and adding `undefined` to a number produces `NaN`.",
        "`total` must be initialized to `null` instead of `0`.",
        "`scores.length` returns the last element instead of the count."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Initializing `total` to `null` would still hit `undefined` at index 3; `0` is the right starting value for addition.",
        2: "`scores.length` is `3`, which is a valid count—the bug is using `<=` instead of `<`."
      },
      hints: [
        "Check what `scores[3]` evaluates to when `scores` has length 3.",
        "Change `i <= scores.length` to `i < scores.length` so the loop stops at index 2."
      ],
      explanation: "Arrays are 0-indexed (`0` to `length - 1`). At `i = 3`, `scores[3]` is `undefined`, and `30 + undefined` evaluates to `NaN`."
    },
    Intermediate: {
      example: "Comparing strings with `<` or `>` compares lexicographically (ASCII/UTF-16), so `'10' < '2'` is `true`!",
      mode: "text",
      codeSnippet: `function isPassing(scoreText) {\n  const score = Number(scoreText);\n  if (score = 50) {\n    return true;\n  }\n  return false;\n}`,
      prompt: "Type the exact buggy condition inside `if (...)` that assigns `50` instead of checking equality.",
      accepted: ["score = 50"],
      hints: [
        "Look at the operator inside `if (...)`—single `=` is assignment, not comparison.",
        "The buggy token sequence is `score = 50` (should be `score >= 50`)."
      ],
      explanation: "`score = 50` assigns `50` to `score` and evaluates to `50` (truthy), making `isPassing('0')` return `true`. Use `score >= 50` for threshold checks."
    },
    Advanced: {
      example: "Mutating an array inside `.forEach()` while tracking an index can skip elements.",
      mode: "choice",
      codeSnippet: `function removeEven(nums) {\n  for (let i = 0; i < nums.length; i++) {\n    if (nums[i] % 2 === 0) {\n      nums.splice(i, 1);\n    }\n  }\n  return nums;\n}\nconsole.log(removeEven([2, 4, 5]));`,
      prompt: "What bug occurs when `splice(i, 1)` runs inside this forward loop?",
      options: [
        "Splicing shifts later items left by 1, so `i++` skips checking the item that moved into index `i`.",
        "`nums.splice` throws a TypeError on arrays.",
        "`nums[i] % 2 === 0` is `false` for all even numbers."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`Array.prototype.splice` is standard and mutates in place; the issue is index shifting.",
        2: "`2 % 2 === 0` is `true`; the bug happens right after removal when `i` increments."
      },
      hints: [
        "Trace what happens at `i = 0` when `2` is spliced out of `[2, 4, 5]`.",
        "`4` moves to index `0`, and then `i` becomes `1`—skipping `4`!"
      ],
      explanation: "Removing index `0` shifts `4` into index `0`, and incrementing `i` to `1` skips inspecting `4`. Iterating backward or filtering avoids skipped elements."
    },
    Expert: {
      example: "Async callbacks inside loops or missing `await` cause promises to resolve before work finishes.",
      mode: "choice",
      codeSnippet: `async function fetchAll(urls) {\n  const results = [];\n  urls.forEach(async (u) => {\n    const data = await fakeFetch(u);\n    results.push(data);\n  });\n  return results;\n}`,
      prompt: "Why does `fetchAll(urls)` typically return `[]` immediately?",
      options: [
        "`forEach` does not await async callbacks, so `return results` runs before `fakeFetch` resolves.",
        "`async` functions cannot use `push` on arrays.",
        "`return results` executes inside the `forEach` callback."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Arrays support `push` inside `async` functions; the issue is timing.",
        2: "`return results` is outside `forEach` and runs synchronously before pending promises finish."
      },
      hints: [
        "Does `Array.prototype.forEach` wait for returned Promises?",
        "Use a `for...of` loop with `await` or `await Promise.all(...)`."
      ],
      explanation: "`forEach` fires each async callback and moves on immediately. Using `for (const u of urls) { results.push(await fakeFetch(u)); }` waits for each step."
    }
  },

  "predict-the-output": {
    Beginner: {
      example: "String concatenation with `+` when one operand is a string converts the other to a string.",
      mode: "text",
      codeSnippet: `const a = "7";\nconst b = 3;\nconsole.log(a + b);\nconsole.log(Number(a) + b);`,
      prompt: "What is the first `console.log` output?",
      accepted: ["73"],
      hints: [
        "`a` is the string `\"7\"` and `b` is the number `3`.",
        "In JS, `\"7\" + 3` concatenates into `\"73\"` (type `73`)."
      ],
      explanation: "Because `\"7\"` is a string, `+` performs string concatenation and outputs `73`, whereas `Number(a) + b` outputs `10`."
    },
    Intermediate: {
      example: "Post-increment `x++` returns the old value first, then increments `x`.",
      mode: "text",
      codeSnippet: `let x = 5;\nconst y = x++ + 2;\nconsole.log(y);`,
      prompt: "What value is logged for `y`?",
      accepted: ["7"],
      hints: [
        "`x++` evaluates to `5` before `x` becomes `6`.",
        "Add `5 + 2` to get `y`."
      ],
      explanation: "`x++` yields `5` for the expression `5 + 2 = 7`, and `x` becomes `6` afterward. (Pre-increment `++x` would yield `6 + 2 = 8`.)"
    },
    Advanced: {
      example: "Closures capture variables by reference, not a snapshot of their value at creation time.",
      mode: "choice",
      codeSnippet: `const fns = [];\nfor (let i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1](), fns[2]());`,
      prompt: "What does `console.log(fns[1](), fns[2]())` print?",
      options: [
        "`1 2` because `let` creates a fresh binding per loop iteration",
        "`3 3` because the loop finishes at `3`",
        "`0 0` because `i` resets to `0`"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`3 3` happens with `var` (function-scoped), not block-scoped `let`.",
        2: "`fns[1]` was created when `i` was `1`, and `fns[2]` when `i` was `2`."
      },
      hints: [
        "Notice `let i = 0` inside the `for` header.",
        "Each iteration of `let` binds its own `i` (`0`, `1`, `2`)."
      ],
      explanation: "With `let`, each iteration gets its own lexical binding, so `fns[1]()` returns `1` and `fns[2]()` returns `2`."
    },
    Expert: {
      example: "Microtasks (Promises) run after the current call stack empties and before macrotasks (`setTimeout`).",
      mode: "choice",
      codeSnippet: `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");`,
      prompt: "In what order are the letters logged?",
      options: [
        "`A`, `D`, `C`, `B`",
        "`A`, `B`, `C`, `D`",
        "`A`, `C`, `D`, `B`"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`setTimeout` queues a macrotask, which runs after synchronous code and microtasks.",
        2: "Promise `.then()` callbacks are microtasks and run after `D`, before `B`."
      },
      hints: [
        "Synchronous statements `A` and `D` run first.",
        "Promise microtask (`C`) runs before `setTimeout` macrotask (`B`)."
      ],
      explanation: "Sync code runs `A` then `D`. Next, the microtask queue drains (`C`), and finally the timer macrotask runs (`B`) -> `A, D, C, B`."
    }
  },

  "complete-missing-code": {
    Beginner: {
      example: "Array `.filter(item => condition)` returns a new array containing only matching items.",
      mode: "text",
      codeSnippet: `const prices = [120, 45, 300, 80];\nconst affordable = prices.filter((p) => ___);`,
      prompt: "Complete the filter condition to keep prices less than or equal to 100.",
      accepted: ["p <= 100"],
      hints: [
        "The parameter is named `p`.",
        "Write a comparison checking if `p` is at most `100` (`p <= 100`)."
      ],
      explanation: "`p <= 100` keeps `45` and `80` while filtering out `120` and `300`."
    },
    Intermediate: {
      example: "`.reduce((acc, val) => acc + val, 0)` accumulates a total starting from `0`.",
      mode: "text",
      codeSnippet: `const xpList = [50, 75, 100];\nconst totalXp = xpList.reduce((sum, xp) => ___, 0);`,
      prompt: "Complete the reducer body to add each `xp` value into `sum`.",
      accepted: ["sum + xp", "xp + sum"],
      hints: [
        "The accumulator is `sum` and current element is `xp`.",
        "Return `sum + xp`."
      ],
      explanation: "Adding `sum + xp` folds `[50, 75, 100]` starting from `0` into `225`."
    },
    Advanced: {
      example: "A binary search midpoint avoids overflow and narrows `[low, high]` by half each step.",
      mode: "text",
      codeSnippet: `function hasValue(sorted, target) {\n  let lo = 0, hi = sorted.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (sorted[mid] === target) return true;\n    if (sorted[mid] < target) lo = mid + 1;\n    else ___;\n  }\n  return false;\n}`,
      prompt: "Complete the `else` branch to search the left half when `sorted[mid] > target`.",
      accepted: ["hi = mid - 1"],
      hints: [
        "If `sorted[mid]` is too large, move the upper bound `hi` left of `mid`.",
        "Write `hi = mid - 1`."
      ],
      explanation: "When `sorted[mid] > target`, setting `hi = mid - 1` discards `mid` and everything above it."
    },
    Expert: {
      example: "Memoization caches computed results by key so repeated subproblems run in O(1) lookup.",
      mode: "text",
      codeSnippet: `function memoize(fn) {\n  const cache = new Map();\n  return function (key) {\n    if (cache.has(key)) return ___;\n    const val = fn(key);\n    cache.set(key, val);\n    return val;\n  };\n}`,
      prompt: "What should be returned on a cache hit when `cache.has(key)` is true?",
      accepted: ["cache.get(key)"],
      hints: [
        "Use the `Map` method that reads a stored value for `key`.",
        "Write `cache.get(key)`."
      ],
      explanation: "`cache.get(key)` retrieves the previously computed result without recomputing `fn(key)`."
    }
  },

  "html-tag-challenge": {
    Beginner: {
      example: "Use `<button type=\"button\">` for interactive buttons inside forms or UI panels.",
      mode: "text",
      codeSnippet: `<nav aria-label="Primary">\n  <!-- Add a clickable link to #/explore -->\n</nav>`,
      prompt: "Write an anchor tag linking to `#/explore` with text `Explore` (e.g., `<a href=\"#/explore\">Explore</a>`).",
      accepted: ['<a href="#/explore">Explore</a>', "<a href='#/explore'>Explore</a>"],
      hints: [
        "Anchor elements use `<a>` with an `href` attribute.",
        "Use `<a href=\"#/explore\">Explore</a>`."
      ],
      explanation: "Semantic `<a href=\"...\">` elements support keyboard navigation, screen readers, and native link behavior."
    },
    Intermediate: {
      example: "Pair `<label for=\"email\">` with `<input id=\"email\">` so clicking the label focuses the input.",
      mode: "text",
      codeSnippet: `<label for="username">Player Name</label>\n<!-- Add text input with id="username" -->`,
      prompt: "Write a text `<input>` with `id=\"username\"` (e.g., `<input id=\"username\" type=\"text\" />`).",
      accepted: [
        '<input id="username" type="text" />',
        '<input id="username" type="text">',
        '<input type="text" id="username" />',
        '<input type="text" id="username">',
        '<input id="username" />',
        '<input id="username">'
      ],
      hints: [
        "Include `id=\"username\"` so it matches `for=\"username\"`.",
        "Use `<input id=\"username\" type=\"text\" />`."
      ],
      explanation: "Matching `for` and `id` links the label to the control for accessibility and focusability."
    },
    Advanced: {
      example: "Landmark elements like `<main>` and `<section>` clarify document structure.",
      mode: "choice",
      codeSnippet: `<div class="page">\n  <div class="header">SkillQuest</div>\n  <div class="content">40 Games</div>\n</div>`,
      prompt: "Which semantic refactor improves accessibility and landmark structure best?",
      options: [
        "Use `<header>` for the top bar and `<main>` for the primary game content",
        "Replace every element with `<span>`",
        "Use multiple `<h1>` tags for every card title"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`<span>` is inline and carries no landmark or section meaning.",
        2: "Reserve `<h1>` for the main page heading and use `<h2>`/`<h3>` for subsections."
      },
      hints: [
        "Look for landmark tags that represent page header and main content.",
        "`<header>` and `<main>` give clear structure to assistive technologies."
      ],
      explanation: "`<header>` and `<main>` define clear document landmarks while keeping styling flexible."
    },
    Expert: {
      example: "Accessible images need meaningful `alt` text describing what is shown, or `alt=\"\"` when purely decorative.",
      mode: "choice",
      codeSnippet: `<img src="cipher-wheel.png" alt="___" />`,
      prompt: "When a diagram is essential to solving a puzzle, how should you write `alt`?",
      options: [
        "Describe the key visual details/labels shown in the diagram clearly and concisely",
        "Leave `alt` out completely so screen readers skip it",
        "Write `alt=\"image of picture\"`"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Omitting `alt` forces screen readers to read the filename instead of useful context.",
        2: "Redundant filler phrases like 'image of' add noise without conveying content."
      },
      hints: [
        "Think about what a user who cannot see the diagram needs to know.",
        "Concise description of the diagram's content is best."
      ],
      explanation: "Clear `alt` text communicates essential visual information; `alt=\"\"` is only for purely decorative images."
    }
  },

  "css-styling-challenge": {
    Beginner: {
      example: "Setting `display: flex; gap: 12px;` arranges child items in a row or column with spacing.",
      mode: "text",
      codeSnippet: `.row-bar {\n  /* Make children align horizontally */\n  ___: flex;\n  gap: 12px;\n}`,
      prompt: "Which CSS property name goes before `: flex;`?",
      accepted: ["display"],
      hints: [
        "It controls the formatting context of the element.",
        "The property is `display`."
      ],
      explanation: "`display: flex;` turns `.row-bar` into a flex container with `12px` spacing between items."
    },
    Intermediate: {
      example: "CSS Grid `grid-template-columns: repeat(3, 1fr);` creates three equal columns.",
      mode: "text",
      codeSnippet: `.three-col {\n  display: grid;\n  grid-template-columns: repeat(3, ___);\n  gap: 16px;\n}`,
      prompt: "Complete `repeat(3, ___)` using fractional grid units so all 3 columns share equal width.",
      accepted: ["1fr"],
      hints: [
        "Fractional track sizing in CSS Grid uses the `fr` unit.",
        "Type `1fr`."
      ],
      explanation: "`repeat(3, 1fr)` creates 3 equal-width columns that adapt smoothly to container width."
    },
    Advanced: {
      example: "A class selector (`.card`) has higher specificity than a type selector (`div`), and an ID (`#hero`) has higher specificity than a class.",
      mode: "choice",
      codeSnippet: `/* Rule A */ .btn { color: gray; }\n/* Rule B */ .btn.primary { color: white; }`,
      prompt: "An element has `class=\"btn primary\"`. Which color wins and why?",
      options: [
        "`white` from `.btn.primary` because two classes have higher specificity than one class",
        "`gray` because `.btn` appeared first",
        "Neither; colors cannot be overridden in CSS"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Source order only breaks ties when specificity is equal; `.btn.primary` is more specific.",
        2: "CSS cascade rules resolve overrides deterministically via specificity and order."
      },
      hints: [
        "Count class selectors in `.btn` (1) vs `.btn.primary` (2).",
        "Higher specificity wins over lower specificity."
      ],
      explanation: "`.btn.primary` matches two classes (specificity 0,2,0) versus one class in `.btn` (0,1,0), so `color: white` wins."
    },
    Expert: {
      example: "`box-sizing: border-box;` includes `padding` and `border` inside declared `width` and `height`.",
      mode: "choice",
      codeSnippet: `.panel {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #334155;\n}`,
      prompt: "What is the rendered outer width of `.panel`?",
      options: [
        "`300px` because `border-box` includes padding and border within `width: 300px`",
        "`344px` (`300 + 40 + 4`)",
        "`320px`"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`300 + 2*20 + 2*2 = 344px` would apply under `content-box`, not `border-box`.",
        2: "`320px` ignores the left/right borders and half the padding."
      },
      hints: [
        "Check `box-sizing: border-box` on `.panel`.",
        "With `border-box`, `width: 300px` already includes padding and border."
      ],
      explanation: "Under `border-box`, `width: 300px` is the total width including padding and border, preventing unexpected layout overflow."
    }
  },

  "javascript-logic": {
    Beginner: {
      example: "Use `===` (strict equality) to avoid unexpected type coercion.",
      mode: "text",
      codeSnippet: `function isEven(n) {\n  return n % 2 ___ 0;\n}`,
      prompt: "Fill in the strict equality operator (`===`).",
      accepted: ["==="],
      hints: [
        "Compare `n % 2` strictly with `0`.",
        "Type `===`."
      ],
      explanation: "`n % 2 === 0` checks whether the remainder of dividing `n` by `2` is strictly equal to `0`."
    },
    Intermediate: {
      example: "Nullish coalescing (`??`) falls back only for `null` or `undefined`, preserving `0` or `\"\"`.",
      mode: "choice",
      codeSnippet: `const streak = 0;\nconst shownA = streak || 1;\nconst shownB = streak ?? 1;`,
      prompt: "Why does `shownB` stay `0` while `shownA` becomes `1`?",
      options: [
        "`||` treats `0` as falsy and falls back to `1`, whereas `??` only falls back on `null` or `undefined`.",
        "`??` throws an error on numbers.",
        "`||` only works on strings."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`??` works on any type and evaluates to `1` only when the left side is `null` or `undefined`.",
        2: "`||` works on all types based on truthiness/falsiness."
      },
      hints: [
        "Is `0` falsy in JavaScript?",
        "`0` is falsy for `||`, but not `null` or `undefined` for `??`."
      ],
      explanation: "When `0` is a valid count (like a `0` streak), `??` prevents accidental replacement while still handling missing `null`/`undefined` values."
    },
    Advanced: {
      example: "`.map()` transforms elements 1-to-1; `.some()` checks if at least one element matches.",
      mode: "text",
      codeSnippet: `const tasks = [{ done: true }, { done: false }];\nconst hasPending = tasks.___((t) => !t.done);`,
      prompt: "Which array method returns `true` if at least one task has `!t.done`?",
      accepted: ["some"],
      hints: [
        "It tests whether *some* elements pass the predicate.",
        "Type `some`."
      ],
      explanation: "`tasks.some(t => !t.done)` returns `true` as soon as it finds one pending task."
    },
    Expert: {
      example: "Debouncing delays execution until quiet time passes; throttling enforces at most one call per interval.",
      mode: "choice",
      codeSnippet: `// Search box firing API calls on every keystroke`,
      prompt: "Which pattern best avoids firing a request on every rapid keystroke while waiting for the user to pause?",
      options: [
        "Debounce: reset a timer on each keystroke and run after e.g. 250ms of inactivity",
        "Infinite `while (true)` loop polling the input",
        "Blocking synchronous sleep inside `keydown`"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "A `while (true)` loop freezes the browser tab.",
        2: "Synchronous blocking stalls UI rendering and typing."
      },
      hints: [
        "Think about waiting until the user pauses typing.",
        "Debouncing resets a short delay timer on each input event."
      ],
      explanation: "Debouncing waits until typing pauses for a short window, cutting unnecessary intermediate network requests."
    }
  },

  "java-programming-quiz": {
    Beginner: {
      example: "In Java, `int / int` performs integer division and truncates decimals toward zero.",
      mode: "text",
      codeSnippet: `int points = 7 / 2;\nSystem.out.println(points);`,
      prompt: "What integer does `System.out.println(points)` print?",
      accepted: ["3"],
      hints: [
        "Both `7` and `2` are `int` literals.",
        "Integer division `7 / 2` drops `.5` and gives `3`."
      ],
      explanation: "Because both operands are `int`, `7 / 2` uses integer division and outputs `3` (whereas `7 / 2.0` would print `3.5`)."
    },
    Intermediate: {
      example: "Use `.equals(...)` to compare `String` contents in Java rather than `==` reference equality.",
      mode: "choice",
      codeSnippet: `String a = new String("quest");\nString b = new String("quest");\nSystem.out.println(a.equals(b));`,
      prompt: "Why is `a.equals(b)` preferred over `a == b` for `String` values?",
      options: [
        "`equals` compares character sequences, while `==` checks whether both references point to the exact same object.",
        "`==` never compiles for `String` in Java.",
        "`equals` mutates `a` to match `b`."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`==` compiles for object references, but compares object identity rather than text content.",
        2: "`String` is immutable; `equals` only checks value equality."
      },
      hints: [
        "`a` and `b` are two distinct `new String` objects.",
        "`equals` checks text content (`true`)."
      ],
      explanation: "`a.equals(b)` compares the characters inside both strings and returns `true`, whereas `==` checks reference identity."
    },
    Advanced: {
      example: "Method overriding occurs in a subclass with the same signature and `@Override`.",
      mode: "choice",
      codeSnippet: `class Base { int bonus() { return 10; } }\nclass Pro extends Base {\n  @Override int bonus() { return 25; }\n}\nBase ref = new Pro();\nSystem.out.println(ref.bonus());`,
      prompt: "What does `ref.bonus()` output at runtime?",
      options: [
        "`25` due to dynamic method dispatch on the `Pro` instance",
        "`10` because the variable type is `Base`",
        "Compiler error"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Instance methods use runtime dynamic dispatch based on the actual object (`Pro`), not the compile-time reference type.",
        2: "Overriding `bonus()` with the same signature and compatible return type is valid."
      },
      hints: [
        "The actual object created on the heap is `new Pro()`.",
        "`Pro` overrides `bonus()` to return `25`."
      ],
      explanation: "Java resolves overridden instance methods dynamically at runtime using the actual object type (`Pro`), printing `25`."
    },
    Expert: {
      example: "`ArrayList.get(index)` is O(1), while `ArrayList.remove(0)` shifts remaining elements in O(n).",
      mode: "choice",
      codeSnippet: `List<String> queue = new ArrayList<>();\n// Repeatedly calling queue.remove(0) on a large list`,
      prompt: "Why can frequent `remove(0)` on an `ArrayList` become slow for large lists?",
      options: [
        "Every element from index `1` onward must shift left by one slot (O(n) per removal).",
        "`ArrayList` cannot hold `String` items.",
        "`remove(0)` sorts the list every time."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`ArrayList<String>` is standard and generic-safe.",
        2: "`remove(0)` shifts elements; it does not sort."
      },
      hints: [
        "Think about what happens to indices `1..n-1` when index `0` is removed.",
        "Shifting `n - 1` elements takes linear O(n) time."
      ],
      explanation: "Removing from the front of an `ArrayList` shifts subsequent elements left; for heavy queue workloads, `ArrayDeque` is typically a better fit."
    }
  },

  "sql-query-challenge": {
    Beginner: {
      example: "`SELECT col1, col2 FROM table WHERE condition;` retrieves matching rows.",
      mode: "text",
      codeSnippet: `-- Table: players(id, name, xp)\n-- Return all columns for players with xp >= 500`,
      prompt: "Write a SQL query to select all columns from `players` where `xp >= 500`.",
      accepted: [
        "SELECT * FROM players WHERE xp >= 500;",
        "SELECT * FROM players WHERE xp >= 500"
      ],
      hints: [
        "Start with `SELECT * FROM players`.",
        "Add `WHERE xp >= 500;`."
      ],
      explanation: "`SELECT * FROM players WHERE xp >= 500;` filters rows in `players` to those meeting `xp >= 500`."
    },
    Intermediate: {
      example: "`ORDER BY col DESC` sorts highest values first.",
      mode: "text",
      codeSnippet: `-- Table: scores(player_name, points)\n-- Show top scorers from highest to lowest points`,
      prompt: "Write a SQL query selecting `player_name, points` from `scores` ordered by `points` descending.",
      accepted: [
        "SELECT player_name, points FROM scores ORDER BY points DESC;",
        "SELECT player_name, points FROM scores ORDER BY points DESC"
      ],
      hints: [
        "Use `ORDER BY` followed by the column name.",
        "Add `DESC` for descending order."
      ],
      explanation: "`ORDER BY points DESC` sorts rows from highest `points` to lowest."
    },
    Advanced: {
      example: "`GROUP BY` groups rows before aggregate functions like `COUNT(*)` or `SUM(...)`.",
      mode: "choice",
      codeSnippet: `SELECT category, COUNT(*) AS total_games\nFROM games\nGROUP BY category\nHAVING COUNT(*) >= 5;`,
      prompt: "Why is `HAVING` used instead of `WHERE` for `COUNT(*) >= 5` here?",
      options: [
        "`HAVING` filters aggregated groups after `GROUP BY`, whereas `WHERE` filters individual rows before grouping.",
        "`WHERE` is only valid for `DELETE` queries.",
        "`HAVING` renames columns."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`WHERE` is widely used in `SELECT`, `UPDATE`, and `DELETE` on row-level conditions.",
        2: "`AS` aliases columns; `HAVING` filters groups."
      },
      hints: [
        "`COUNT(*)` is an aggregate function over each `category` group.",
        "Group filters belong in `HAVING`."
      ],
      explanation: "Row conditions go in `WHERE` before grouping; conditions on aggregate results like `COUNT(*)` belong in `HAVING`."
    },
    Expert: {
      example: "`INNER JOIN` returns matching rows from both tables; `LEFT JOIN` keeps all left rows even if no right match exists.",
      mode: "choice",
      codeSnippet: `SELECT u.name, p.badge_title\nFROM users u\nLEFT JOIN badges p ON u.id = p.user_id;`,
      prompt: "What happens to a user who has earned zero badges in this `LEFT JOIN`?",
      options: [
        "The user still appears once with `NULL` for `badge_title`.",
        "The user is excluded from the result set.",
        "The query fails with a join error."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Excluding unmatched left rows is what an `INNER JOIN` does, not a `LEFT JOIN`.",
        2: "Joining on `u.id = p.user_id` is standard when foreign keys match primary keys."
      },
      hints: [
        "`users` is on the left side of `LEFT JOIN`.",
        "Unmatched right-side columns become `NULL`."
      ],
      explanation: "`LEFT JOIN` preserves all rows from the left table (`users`) and fills unmatched right columns (`badges`) with `NULL`."
    }
  },

  "algorithm-puzzle": {
    Beginner: {
      example: "Linear search checks items one by one from start to end (`O(n)` worst-case).",
      mode: "order",
      codeSnippet: `// Task: Put Linear Search steps in the right order`,
      prompt: "Order these steps from first to last for Linear Search:",
      steps: [
        "Start at index 0 of the list",
        "Compare current element with target value",
        "If equal, return current index; else move to next index",
        "If end of list is reached without match, return -1"
      ],
      correctOrder: [0, 1, 2, 3],
      hints: [
        "Begin at index 0 before comparing anything.",
        "Check match -> advance if not matched -> return -1 if exhausted."
      ],
      explanation: "Linear search starts at index `0`, checks each element, advances until found, and returns `-1` if absent."
    },
    Intermediate: {
      example: "Binary search requires a sorted array and halves the search interval each iteration (`O(log n)`).",
      mode: "order",
      codeSnippet: `// Task: Order Binary Search steps`,
      prompt: "Arrange these Binary Search steps in execution order:",
      steps: [
        "Set `lo = 0` and `hi = n - 1`",
        "Compute `mid` between `lo` and `hi`",
        "Narrow `lo` or `hi` based on comparing `arr[mid]` with `target`",
        "Repeat while `lo <= hi`"
      ],
      correctOrder: [0, 3, 1, 2],
      hints: [
        "Initialize pointers `lo` and `hi` first.",
        "Loop while `lo <= hi`, find `mid`, then adjust `lo` or `hi`."
      ],
      explanation: "Initialize bounds (`lo`, `hi`), loop while `lo <= hi`, inspect `mid`, and shrink the search half each step."
    },
    Advanced: {
      example: "Two pointers can find a pair summing to `target` in a sorted array in `O(n)` time.",
      mode: "choice",
     
    codeSnippet: "// Sorted array `a`, `left = 0`, `right = a.length - 1`\\n// Current sum `s = a[left] + a[right]`",

      prompt: "When `s > target` in a sorted ascending array, which pointer should move?",
      options: [
        "Decrement `right` (`right--`) to decrease the sum",
        "Increment `left` (`left++`) to decrease the sum",
        "Stop immediately and return no match"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Because `a` is sorted ascending, increasing `left` increases `a[left]` and makes the sum larger.",
        2: "Moving `right` left lowers `a[right]` and may reach `target`."
      },
      hints: [
        "The sum `s` is currently too large.",
        "Moving `right` left picks a smaller number."
      ],
      explanation: "Since the array is sorted ascending, decrementing `right` lowers `a[right]` and reduces the pair sum toward `target`."
    },
    Expert: {
      example: "BFS explores level-by-level using a queue (shortest path in unweighted graphs); DFS goes deep using a stack/recursion.",
      mode: "choice",
      codeSnippet: `// Unweighted graph shortest hop count from start to goal`,
      prompt: "Which traversal naturally finds the minimum number of edges first in an unweighted graph?",
      options: [
        "Breadth-First Search (BFS) using a FIFO queue",
        "Depth-First Search (DFS) without visited tracking",
        "Random walk"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Without visited tracking, DFS can cycle infinitely and does not guarantee fewest hops first.",
        2: "Random walks do not guarantee shortest paths."
      },
      hints: [
        "Which traversal visits all nodes at distance 1, then distance 2, etc.?",
        "Queue-based Breadth-First Search explores layer by layer."
      ],
      explanation: "BFS visits nodes in increasing order of distance from the source, so the first time it reaches `goal` it has found a shortest unweighted path."
    }
  },

  "flowchart-builder": {
    Beginner: {
      example: "A login flow starts, checks credentials, and branches to Dashboard or Retry.",
      mode: "order",
      codeSnippet: `// Flowchart: Password Check`,
      prompt: "Arrange these flowchart nodes from Start to End:",
      steps: [
        "[Start] Enter username & password",
        "<Decision> Are credentials valid?",
        "[Process] Open student dashboard",
        "[End] Session active"
      ],
      correctOrder: [0, 1, 2, 3],
      hints: [
        "Every flowchart begins with Start/input.",
        "Check validity before opening the dashboard and ending."
      ],
      explanation: "Input comes first, followed by the decision check, the valid action, and the end state."
    },
    Intermediate: {
      example: "Retry loops check attempt count before making another attempt.",
      mode: "order",
      codeSnippet: `// Flowchart: Quiz Hint Check`,
      prompt: "Order these steps for using a hint:",
      steps: [
        "[Start] Click 'Need Hint'",
        "<Decision> Are hints remaining?",
        "[Process] Reveal next hint & update XP multiplier",
        "[End] Display hint or 'No hints left'"
      ],
      correctOrder: [0, 1, 2, 3],
      hints: [
        "Start when the hint button is clicked.",
        "Verify hints remain before revealing the next hint."
      ],
      explanation: "Checking remaining hints prevents showing out-of-bounds hints and keeps state consistent."
    },
    Advanced: {
      example: "Guard clauses validate inputs early before running heavier processing.",
      mode: "choice",
      codeSnippet: `[Start] -> <Is input non-empty?> --No--> [Show prompt error] -> [End]\n                     --Yes--> [Run solver] -> [End]`,
      prompt: "Why place `<Is input non-empty?>` right after `[Start]`?",
      options: [
        "It rejects empty input early before running unnecessary solver logic.",
        "It makes empty inputs crash the page.",
        "It skips `[End]`."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Handling empty input explicitly prevents bad or empty solver calls.",
        2: "Both branches reach `[End]` cleanly."
      },
      hints: [
        "Think about what happens if `[Run solver]` ran on blank input.",
        "Early validation saves work and gives clear feedback."
      ],
      explanation: "Validating preconditions early keeps downstream steps simple and gives immediate feedback on empty inputs."
    },
    Expert: {
      example: "State machines prevent invalid transitions (like advancing before submitting an answer).",
      mode: "choice",
      codeSnippet: `State: ANSWER_SUBMITTED --(click Next)--> [Load Next Level | Finish Screen]`,
      prompt: "Why should the 'Next Level' transition only be enabled after validation completes?",
      options: [
        "It prevents skipping score recording or advancing without evaluating the current attempt.",
        "Buttons cannot have conditions in web apps.",
        "It disables keyboard accessibility."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "State-gated transitions are standard in interactive apps and games.",
        2: "Properly gated buttons remain keyboard accessible."
      },
      hints: [
        "What would happen if a player clicked Next before checking their answer?",
        "Gating progression enforces clean state transitions."
      ],
      explanation: "Enforcing state transitions guarantees every stage is evaluated before moving forward or computing final XP."
    }
  }
};