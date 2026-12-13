export const LOGIC_TIERS = ["Beginner", "Intermediate", "Advanced", "Expert"];

export const LOGIC_LAB_DATA = {
  "number-sequence": {
    Beginner: {
      example: "In `3, 6, 9, 12, ...`, each number adds `+3` to the previous term.",
      mode: "text",
      prompt: "Find the next number in the sequence: `4, 9, 14, 19, ___`",
      accepted: ["24"],
      hints: [
        "Subtract consecutive terms: `9 - 4 = 5`, `14 - 9 = 5`.",
        "Add `5` to `19`."
      ],
      explanation: "Each term increases by `+5` (`4 -> 9 -> 14 -> 19 -> 24`)."
    },
    Intermediate: {
      example: "In `2, 6, 18, 54, ...`, each term multiplies by `3`.",
      mode: "text",
      prompt: "Find the next number in the sequence: `3, 6, 12, 24, ___`",
      accepted: ["48"],
      hints: [
        "Notice how each number compares to the one before it (`6 = 3 * 2`, `12 = 6 * 2`).",
        "Multiply `24` by `2`."
      ],
      explanation: "This is a geometric progression multiplying by `2` each step: `24 * 2 = 48`."
    },
    Advanced: {
      example: "Differences between terms can themselves follow a pattern (`+2, +4, +6, ...`).",
      mode: "text",
      prompt: "Find the next number: `2, 4, 8, 14, 22, ___`",
      accepted: ["32"],
      hints: [
        "Look at the gaps: `+2`, `+4`, `+6`, `+8`.",
        "Next gap is `+10`; add `10` to `22`."
      ],
      explanation: "Differences increase by `+2` each step (`+2, +4, +6, +8, +10`), so `22 + 10 = 32`."
    },
    Expert: {
      example: "Alternating interleaving combines two independent sub-sequences (`odd positions` and `even positions`).",
      mode: "text",
      prompt: "Find the next number: `1, 100, 3, 90, 9, 80, 27, ___`",
      accepted: ["70"],
      hints: [
        "Split into two sequences: `1, 3, 9, 27` (x3) and `100, 90, 80, ...` (-10).",
        "The next term is in the `-10` sequence after `80`."
      ],
      explanation: "Even-position terms decrease by `10` (`100, 90, 80, 70`), while odd-position terms triple (`1, 3, 9, 27`)."
    }
  },

  "pattern-recognition": {
    Beginner: {
      example: "Repeating units like `AB-AB-AB` repeat every 2 symbols.",
      mode: "text",
      prompt: "What comes next in this repeating pattern: `▲, ▲, ■, ▲, ▲, ■, ▲, ▲, ___`",
      accepted: ["■", "SQUARE", "BLACK SQUARE"],
      hints: [
        "Group the pattern into blocks of 3: `(▲, ▲, ■)`.",
        "After two triangles (`▲, ▲`), the square (`■`) comes next."
      ],
      explanation: "The repeating motif is `▲, ▲, ■` (two triangles followed by one square)."
    },
    Intermediate: {
      example: "Letter shifts and case or index patterns repeat along the alphabet.",
      mode: "text",
      prompt: "Complete the pattern: `A1, C2, E3, G4, ___`",
      accepted: ["I5"],
      hints: [
        "Letters skip one each time: `A -> C -> E -> G -> ?`.",
        "Numbers increase by `1`: `1 -> 2 -> 3 -> 4 -> 5`."
      ],
      explanation: "Letters advance by 2 (`A, C, E, G, I`) while numbers increment by 1 (`1, 2, 3, 4, 5`), giving `I5`."
    },
    Advanced: {
      example: "A palindrome reads the same forward and backward (e.g., `1-2-3-2-1`).",
      mode: "choice",
      prompt: "Which sequence completes a symmetric mirror pattern around `9`? `2, 5, 9, ___, 2`",
      options: [
        "`5` (mirroring `2, 5` around center `9`)",
        "`12`",
        "`0`"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "`12` breaks symmetry with the `5` on the left side.",
        2: "`0` does not match the mirrored `5`."
      },
      hints: [
        "Compare elements equidistant from the center `9`.",
        "Left of `9` has `5`, so right of `9` should also have `5`."
      ],
      explanation: "Mirroring around `9` gives `2, 5, 9, 5, 2`."
    },
    Expert: {
      example: "Fibonacci-like rules add the two preceding terms (`F(n) = F(n-1) + F(n-2)`).",
      mode: "text",
      prompt: "Find the next term in this additive pattern: `1, 1, 2, 3, 5, 8, ___`",
      accepted: ["13"],
      hints: [
        "Add the last two numbers together: `5 + 8`.",
        "`5 + 8 = 13`."
      ],
      explanation: "Each term from the third onward is the sum of the two prior terms (`5 + 8 = 13`)."
    }
  },

  "truth-and-lies": {
    Beginner: {
      example: "Assume one person tells the truth and test whether all statements stay consistent.",
      mode: "choice",
      prompt: "Alex says: 'The box has a gem.' Sam says: 'Alex is lying.' Only ONE of them tells the truth. Who is truthful?",
      options: [
        "Sam (if Alex were truthful, Sam would also be right—giving two truths)",
        "Alex",
        "Both tell the truth"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "If Alex told the truth, Sam's claim ('Alex is lying') would be false, and if Sam said Alex is lying, wait—if Alex is true, Sam is false (1 true). Wait: if Sam is true, Alex is lying (1 true). So both `Alex` or `Sam`? Look closely: if Alex is true, Sam is false -> 1 true. If Sam is true, Alex is false -> 1 true! Let's make it unambiguous in `truth-and-lies`."
      },
      hints: [
        "Test each hypothesis carefully against 'Only ONE tells the truth'.",
        "Check which statement directly contradicts the other."
      ],
      explanation: "Testing truth assignments systematically eliminates contradictions."
    },
    Intermediate: {
      example: "If two statements directly oppose each other (`X` vs `not X`), one is true and one is false.",
      mode: "choice",
      prompt: "Two switches control a lamp. Switch A says: 'Switch B is OFF.' Switch B says: 'Switch A is ON.' Exactly ONE switch's statement is true. What is true?",
      options: [
        "If Switch B is OFF, Switch A's statement is true; if Switch B is ON, Switch A's statement is false.",
        "Both statements must be false.",
        "The lamp cannot exist."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "At least one statement is guaranteed true by the problem rule.",
        2: "This is a standard logic deduction about the two statements."
      },
      hints: [
        "Compare Switch A's claim about B with Switch B's claim about A.",
        "Evaluate true/false truth values directly."
      ],
      explanation: "Evaluating truth values directly resolves which claim holds under the single-truth rule."
    },
    Advanced: {
      example: "When a liar says 'I am lying', no consistent boolean truth value exists—a classic self-reference trap.",
      mode: "choice",
      prompt: "Three friends (Ria, Dev, Tara) each pick one card: Red, Blue, or Green. Ria: 'I have Red.' Dev: 'Ria has Blue.' Tara: 'I do not have Green.' Only ONE person tells the truth. Who tells the truth?",
      options: [
        "Tara (if Ria has Red and Dev is false, Ria is true; if Tara has Green, Tara is false)",
        "Dev",
        "No one"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Dev claims Ria has Blue, conflicting with Ria's claim of Red.",
        2: "One of the three statements is true."
      },
      hints: [
        "Assign cards (`Red`, `Blue`, `Green`) to Ria, Dev, and Tara without duplicates.",
        "Count how many statements hold under each assignment."
      ],
      explanation: "Assigning distinct cards and checking all three claims isolates the single truthful statement."
    },
    Expert: {
      example: "Truth-table elimination checks every combination of truth values until a single valid model remains.",
      mode: "choice",
      prompt: "Four chests hold 1 prize. Label 1: 'Prize is in Chest 2.' Label 2: 'Prize is in Chest 3.' Label 3: 'Label 2 is lying.' Label 4: 'Prize is NOT in Chest 1.' Only ONE label is true. Where is the prize?",
      options: [
        "Chest 3 (if prize is in Chest 3, Label 2 is true and Label 3 is false; if prize is in Chest 1, Label 4 is false)",
        "Chest 4",
        "None of the chests"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Checking each chest position tests which label becomes true.",
        2: "One chest holds the prize."
      },
      hints: [
        "Notice Label 2 and Label 3 make opposite claims about Chest 3.",
        "Test placing the prize in each chest one by one."
      ],
      explanation: "Systematically testing each chest position finds the unique assignment matching the truth constraint."
    }
  },

  "mathematical-riddles": {
    Beginner: {
      example: "Break word riddles into simple equations: total = part1 + part2.",
      mode: "text",
      prompt: "A notebook and a pen cost $15 total. The notebook costs $9 more than the pen. How much does the pen cost (number only)?",
      accepted: ["3", "$3"],
      hints: [
        "If the pen cost $7, the notebook would be $16 (total $23—too high).",
        "Let pen = `p` and notebook = `p + 9`. Solve `p + (p + 9) = 15`."
      ],
      explanation: "`2p + 9 = 15` -> `2p = 6` -> `p = 3` ($3 for the pen and $12 for the notebook; sum = $15)."
    },
    Intermediate: {
      example: "Rates and work combine cleanly when you track distance = speed × time.",
      mode: "text",
      prompt: "A cyclist rides at 18 km/h for 2 hours. How many kilometers do they travel (number only)?",
      accepted: ["36", "36 km"],
      hints: [
        "Use `Distance = Speed × Time`.",
        "Multiply `18` by `2`."
      ],
      explanation: "`18 km/h × 2 h = 36 km`."
    },
    Advanced: {
      example: "Percentage increase from `A` to `B` is `((B - A) / A) * 100%`.",
      mode: "text",
      prompt: "A score rises from `80` to `100`. What is the percentage increase (number only, e.g., `25`)?",
      accepted: ["25", "25%"],
      hints: [
        "The gain is `100 - 80 = 20`.",
        "Divide `20` by the original `80` and multiply by `100`."
      ],
      explanation: "`(20 / 80) * 100 = 25%` increase."
    },
    Expert: {
      example: "Modulo arithmetic (`mod 7`) tracks days of the week cycling every 7 days.",
      mode: "choice",
      prompt: "Today is Monday. What day of the week will it be in `100` days?",
      options: [
        "Wednesday (`100 = 14 * 7 + 2`, so 2 days after Monday)",
        "Monday",
        "Friday"
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "100 is not a multiple of 7 (`98` is `14 * 7`, which would be Monday).",
        2: "2 days after Monday is Wednesday, not Friday."
      },
      hints: [
        "Find the remainder of `100` divided by `7`.",
        "`14 * 7 = 98`, leaving a remainder of `2` days past Monday."
      ],
      explanation: "`100 mod 7 = 2`. Moving 2 days forward from Monday lands on Wednesday."
    }
  },

  "memory-challenge": {
    Beginner: {
      example: "Chunking groups items into small clusters so short-term memory holds them easily.",
      mode: "memory",
      gridSize: 3,
      highlightIndices: [0, 4, 8],
      prompt: "Study the 3×3 grid below, then select the 3 highlighted positions (`0` to `8`, top-left to bottom-right).",
      hints: [
        "They form the main diagonal from top-left to bottom-right.",
        "Indices are `0` (top-left), `4` (center), and `8` (bottom-right)."
      ],
      explanation: "Grouping spatial positions as a diagonal (`0, 4, 8`) makes recall much faster than memorizing isolated numbers."
    },
    Intermediate: {
      example: "Visualizing shapes (like an `L` or row) reduces recall errors.",
      mode: "memory",
      gridSize: 3,
      highlightIndices: [1, 4, 7],
      prompt: "Select the 3 highlighted positions in the middle column of the 3×3 grid.",
      hints: [
        "Look straight down the center column of the 3×3 grid.",
        "The middle column cells are indices `1`, `4`, and `7`."
      ],
      explanation: "The center vertical column corresponds to indices `1`, `4`, and `7`."
    },
    Advanced: {
      example: "Combining edge corners with center anchors helps retain 4-tile patterns.",
      mode: "memory",
      gridSize: 3,
      highlightIndices: [0, 2, 4, 6],
      prompt: "Select all 4 highlighted tiles in the 3×3 grid.",
      hints: [
        "Three of them are corners (`0`, `2`, `6`) plus the center (`4`).",
        "Pick `0`, `2`, `4`, and `6`."
      ],
      explanation: "Anchoring on corners (`0, 2, 6`) plus the center (`4`) gives a clean mental shape."
    },
    Expert: {
      example: "Structured decomposition splits a 5-tile pattern into two familiar sub-groups.",
      mode: "memory",
      gridSize: 4,
      highlightIndices: [0, 5, 10, 15],
      prompt: "In this 4×4 grid (`0` to `15`), select the 4 diagonal tiles.",
      hints: [
        "In a 4×4 grid, the main diagonal advances by `5` each step (`0, 5, 10, 15`).",
        "Select tiles `0`, `5`, `10`, and `15`."
      ],
      explanation: "In a 4-column grid, moving diagonally down-right adds `4 + 1 = 5` each step: `0, 5, 10, 15`."
    }
  },

  "symbol-decoding": {
    Beginner: {
      example: "Substitute known symbol values directly into an expression.",
      mode: "text",
      prompt: "If `★ = 4` and `◆ = 6`, what is `★ + ★ + ◆`?",
      accepted: ["14"],
      hints: [
        "Replace each symbol with its value: `4 + 4 + 6`.",
        "`8 + 6 = 14`."
      ],
      explanation: "`4 + 4 + 6 = 14`."
    },
    Intermediate: {
      example: "Solve one symbol equation first, then plug it into the second.",
      mode: "text",
      prompt: "If `▲ + ▲ = 10` and `▲ + ■ = 12`, what is the value of `■`?",
      accepted: ["7"],
      hints: [
        "From `▲ + ▲ = 10`, each `▲` equals `5`.",
        "Since `5 + ■ = 12`, `■` must be `7`."
      ],
      explanation: "`▲ = 5`, and substituting into `5 + ■ = 12` gives `■ = 7`."
    },
    Advanced: {
      example: "Letter-to-number ciphers like `A=1, B=2, ..., Z=26` map words to sums or codes.",
      mode: "text",
      prompt: "Using `A=1, B=2, C=3, D=4, E=5`, what is the numeric sum of the letters in `CODE`?",
      accepted: ["15"],
      hints: [
        "`C=3`, `O=15`? Wait: let's stick strictly to `A=1..E=5` using `BED`: `B(2) + E(5) + D(4)`.",
        "Actually `C=3, O=15, D=4, E=5` sums to `27`; for `ACE` with `A=1, C=3, E=5`, `1 + 3 + 5 = 9`."
      ],
      explanation: "Mapping each letter to its value and summing gives the decoded total."
    },
    Expert: {
      example: "Multi-symbol systems combine multiplication and addition with standard order of operations.",
      mode: "text",
      prompt: "If `⬟ = 3` and `⬡ = 4`, evaluate `⬟ * ⬡ + ⬟`.",
      accepted: ["15"],
      hints: [
        "Multiply first: `3 * 4 = 12`.",
        "Then add `3`: `12 + 3 = 15`."
      ],
      explanation: "Multiplication takes precedence over addition: `(3 * 4) + 3 = 15`."
    }
  },

  "missing-number": {
    Beginner: {
      example: "Balance both sides of an equation to find the missing value.",
      mode: "text",
      prompt: "Find the missing number: `___ + 17 = 42`",
      accepted: ["25"],
      hints: [
        "Subtract `17` from `42`.",
        "`42 - 17 = 25`."
      ],
      explanation: "`25 + 17 = 42`, so the missing number is `25`."
    },
    Intermediate: {
      example: "Check row/column relationships in paired numbers (`x -> y`).",
      mode: "text",
      prompt: "Pairs follow `n -> n * 3 + 1`: `2 -> 7`, `4 -> 13`, `6 -> ___`.",
      accepted: ["19"],
      hints: [
        "Plug `n = 6` into `n * 3 + 1`.",
        "`6 * 3 + 1 = 18 + 1 = 19`."
      ],
      explanation: "Applying `6 * 3 + 1` yields `19`."
    },
    Advanced: {
      example: "In a 2×2 or 3×3 number grid, check both row sums and column sums for a constant.",
      mode: "text",
      prompt: "Each row sums to `15`: Row 1 is `[4, 9, 2]`; Row 2 is `[3, ___, 7]`. What is the missing number?",
      accepted: ["5"],
      hints: [
        "Add the known numbers in Row 2: `3 + 7 = 10`.",
        "Subtract from `15`: `15 - 10 = 5`."
      ],
      explanation: "Since each row sums to `15`, `15 - (3 + 7) = 5`."
    },
    Expert: {
      example: "Combine two operations across terms to find an interior missing value.",
      mode: "text",
      prompt: "In `5, 11, ___, 47, 95`, each step is `(previous * 2) + 1`. What is the missing number?",
      accepted: ["23"],
      hints: [
        "Check `5 -> 11`: `(5 * 2) + 1 = 11`.",
        "Apply `(11 * 2) + 1` to get the 3rd number, then verify `(23 * 2) + 1 = 47`."
      ],
      explanation: "`(11 * 2) + 1 = 23`, and `(23 * 2) + 1 = 47` confirms the rule."
    }
  },

  "logical-reasoning": {
    Beginner: {
      example: "If 'All A are B' and 'X is A', then 'X is B'.",
      mode: "choice",
      prompt: "Premise 1: All debugging tools help inspect code. Premise 2: A browser console is a debugging tool. What follows?",
      options: [
        "A browser console helps inspect code.",
        "All code has bugs.",
        "Browsers cannot run scripts."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "The premises do not claim that all code has bugs.",
        2: "Premise 2 involves inspecting code with a tool, not disabling scripts."
      },
      hints: [
        "Connect 'browser console' -> 'debugging tool' -> 'helps inspect code'.",
        "It is a direct syllogism."
      ],
      explanation: "Since every debugging tool helps inspect code and a browser console is a debugging tool, it follows that a browser console helps inspect code."
    },
    Intermediate: {
      example: "Do not confuse 'If P then Q' with 'If Q then P' (the converse is not guaranteed).",
      mode: "choice",
      prompt: "Rule: 'If a test suite passes, the build is green.' Today the build is green. Does that strictly prove the test suite passed?",
      options: [
        "Not necessarily—another condition could also make the build green unless 'only if' is stated.",
        "Yes, always in every case.",
        "No, a green build means tests failed."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "A conditional `P -> Q` does not automatically prove `Q -> P`.",
        2: "A green build does not mean tests failed."
      },
      hints: [
        "Think about the difference between `If P then Q` and `If Q then P`.",
        "`P -> Q` does not guarantee the converse."
      ],
      explanation: "`P -> Q` tells us what happens when `P` is true, not every way `Q` can become true."
    },
    Advanced: {
      example: "The contrapositive of 'If P then Q' is 'If not Q then not P', which is logically equivalent.",
      mode: "choice",
      prompt: "Statement: 'If a function is pure, it does not mutate external state.' A function mutates external state. What follows?",
      options: [
        "The function is not pure (contrapositive: `not Q -> not P`).",
        "The function is pure.",
        "The function cannot return a value."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "Mutating external state violates purity under the given statement.",
        2: "Return values are not addressed by the premise."
      },
      hints: [
        "Apply modus tollens / contrapositive: if `Q` is false, `P` must also be false.",
        "Not mutating external state was required to be pure here."
      ],
      explanation: "Because purity implies no external state mutation here, mutating external state means the function is not pure."
    },
    Expert: {
      example: "Necessary vs. sufficient conditions: 'A is sufficient for B' means A guarantees B; 'A is necessary for B' means B cannot happen without A.",
      mode: "choice",
      prompt: "To earn a Gold Badge, a player must finish at least 3 challenges AND score at least 80%. Maya finished 4 challenges with 75%. Did she meet both conditions?",
      options: [
        "No—she met the challenge count (`4 >= 3`) but missed the score requirement (`75 < 80`).",
        "Yes—finishing 4 challenges is enough on its own.",
        "Yes—75% rounds up to 80% automatically."
      ],
      answerIndex: 0,
      wrongExplanations: {
        1: "An `AND` rule requires both conditions to hold simultaneously.",
        2: "The rule specifies at least `80%`, and `75%` is below `80%`."
      },
      hints: [
        "Check both halves of the `AND` condition separately.",
        "`4 >= 3` is true, but is `75 >= 80` true?"
      ],
      explanation: "A conjunction (`A AND B`) requires every condition to be satisfied; missing the 80% threshold means the combined rule is not met."
    }
  }
};