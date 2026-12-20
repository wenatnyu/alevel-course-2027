import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "14",
  chapter: "15",
  chapterTitle: "Hardware and Virtual Machines",
  title: "Boolean algebra and De Morgan’s laws",
  tagline: "Preserve a circuit’s output while reducing the number of gates.",
  syllabus: "15.2",
  textbook: "TEXTBOOK CH.19 · pp.356–359",
  objectives: [
    "Interpret Boolean expressions and derive products from truth-table rows.",
    "Apply both of De Morgan’s laws.",
    "Simplify an expression and check its truth table.",
  ],
  starter: {
    prompt: "An alarm sounds unless both doors are closed. Does it sound when only one door is closed?",
    answer: "Yes. If A and B mean the two doors are closed, the alarm is (A·B)′. It sounds whenever either door is open.",
  },
  conceptTitle: "Which part does the NOT affect?",
  concepts: [
    { label: "Complement", text: "A′ means NOT A. The complement of 1 is 0. Brackets specify the full expression to invert." },
    { label: "Product", text: "A·B means A AND B. The product is 1 only when both inputs are 1." },
    { label: "Sum", text: "A + B means A OR B. Either input being 1 is sufficient, so 1 + 1 = 1 in Boolean algebra." },
    { label: "Identity and null", text: "A + 0 = A and A·1 = A. In contrast, A + 1 = 1 and A·0 = 0." },
    { label: "Complement laws", text: "A + A′ = 1 and A·A′ = 0. Complementing twice restores the original value, so (A′)′ = A." },
    { label: "Absorption", text: "A + A·B = A. If A is 0, both terms are 0. If A is 1, the first term already guarantees 1." },
  ],
  model: {
    title: "Move a NOT through a gate",
    code: "A NAND gate has the same output as an OR gate with its two inputs inverted. A NOR gate matches an AND gate with its inputs inverted.",
    note: "De Morgan’s laws invert every input and exchange AND with OR. A prime after brackets applies to the entire group. A prime after a letter applies only to that input.",
    caption: "A NAND gate has the same output as an OR gate with its two inputs inverted. A NOR gate matches an AND gate with its inputs inverted.",
  },
  worked: {
    title: "When does an input stop mattering?",
    prompt: "A circuit gives X = A·B + A·B′. Can we remove an input?",
    steps: [
      "Factor out the common A using the distributive law.",
      "Replace B + B′ with 1.",
      "Apply the identity A·1 = A.",
    ],
    answer: "X = A·(B + B′) = A·1 = A. Replace the whole circuit with a connection from A. Changing B can never change X.",
  },
  comparison: {
    title: "Read a truth table as a sum of products",
    rows: [
      { term: "Row 01", distinction: "A = 0 needs A′. B = 1 needs B.", example: "A′·B is 1 only on row 01." },
      { term: "Row 11", distinction: "Both inputs are 1, so use both letters without complements.", example: "A·B is 1 only on row 11." },
      { term: "Combine", distinction: "If just these two rows output 1, OR their products.", example: "A′·B + A·B = (A′ + A)·B = B." },
    ],
  },
  practice: {
    title: "Simplify a three-input circuit",
    prompt: "An OR gate receives A and B′. Its output and C enter a NAND gate. Write the expression and simplify it using De Morgan’s laws.",
    cues: [
      "Write the OR result inside brackets.",
      "The last NAND inverts the full product.",
      "Watch for a double complement.",
    ],
    answer: "X = ((A + B′)·C)′ = (A + B′)′ + C′ = A′·B + C′. If C = 0, the output is always 1. This checks the scope of the NOT.",
  },
  pitfalls: [
    "Move a complement across one pair of brackets at a time.",
    "Switch the operator as you invert both operands.",
    "Check a row with mixed inputs. Equal inputs can hide an AND/OR error.",
  ],
  examMethod: [
    "Write the unchanged starting expression.",
    "Show one transformation per line. Factor out a shared product before cancelling complements.",
    "Give the simplest expression, then check one input where a tempting wrong answer would differ.",
  ],
  papers: [
    {
      source: "9618/32 O/N 2023 · Q7(b–c)",
      marks: "4 MARKS",
      prompt: "Apply De Morgan’s law to (A + B + C)′. Then simplify T = X·Y·Z + X·Y′·Z + X′. Show the stages.",
      cues: [
        { label: "First part", text: "Complement all three inputs." },
        { label: "Second part", text: "Factor X·Z. Then use P + Q·R = (P + Q)·(P + R)." },
      ],
      answer: "The first expression becomes A′·B′·C′.\nT = X·Z·(Y + Y′) + X′\n  = X·Z + X′\n  = (X′ + X)·(X′ + Z)\n  = X′ + Z",
    },
    {
      source: "9618/31 O/N 2023 · Q6(b)",
      marks: "3 MARKS",
      prompt: "Simplify the expression and show your working.\nY = A′·B′·C′·D′ + A′·B′·C·D′\n  + A′·B·C′·D′ + A′·B·C·D′",
      cues: [
        { label: "Common term", text: "Every product contains A′ and D′." },
        { label: "Pairs", text: "Combine the pairs differing only in C." },
      ],
      answer: "Factor A′·D′ first.\nY = A′·D′·(B′·(C′+C) + B·(C′+C))\n  = A′·D′·(B′ + B)\n  = A′·D′",
    },
  ],
  exit: [
    "What is (A + B)′?",
    "Simplify P + P·Q.",
    "Which product selects ABC = 101?",
  ],
  exitAnswers: [
    "A′·B′. Both original inputs must be 0.",
    "P by absorption.",
    "A·B′·C. Only B is complemented.",
  ],
  retrieval: [
    "Simplify (A·B′)′.",
    "Why is A + A = A?",
    "How can you prove two three-input circuits equivalent?",
  ],
  retrievalAnswers: [
    "A′ + B. The two complements on B cancel.",
    "OR with the same bit gives the original bit for both 0 and 1.",
    "Check that all eight input combinations give matching outputs.",
  ],
  homework: {
    instructions: "Show each simplification step. A prime after a bracket complements the entire expression inside.",
    sections: [
      {
        code: "A",
        title: "Expressions and truth tables",
        subtitle: "Use a prime for NOT, a dot for AND and + for OR.",
        questions: [
          { marks: 2, prompt: "For A = 0 and B = 1, evaluate (A·B)′ and A′·B′.", answer: ["(0·1)′ = 1.", "The other expression gives 1·0 = 0."] },
          {
            marks: 4,
            prompt: "Write the output column of (A + B)′ in input order 00, 01, 10, 11. Apply De Morgan’s law and explain why your result agrees.",
            answer: ["Only 00 produces 1, giving 1, 0, 0, 0.", "De Morgan gives A′·B′.", "Both complemented inputs are 1 only on row 00."],
          },
          {
            marks: 4,
            prompt: "X is 1 only for ABC = 001 and 101. Write the sum of products and simplify it. Show working.",
            answer: ["Factor out B′·C to get (A′ + A)·B′·C.", "A′ + A = 1, so the result is 1·B′·C.", "X = B′·C."],
          },
        ],
      },
      {
        code: "B",
        title: "Simplify gate networks",
        subtitle: "Write the input to each gate before applying the complement.",
        questions: [
          {
            marks: 3,
            prompt: "Simplify Y = A′·B′·C′·D′ + A′·B′·C·D′ + A′·B·C′·D′ + A′·B·C·D′. Show working.",
            answer: ["Factor out A′·D′ to get A′·D′·(B′·(C′ + C) + B·(C′ + C)).", "Replace each C′ + C with 1 to get A′·D′·(B′ + B).", "B′ + B = 1, so Y = A′·D′."],
            source: "9618/31 O/N 2023 Q6(b)",
          },
          {
            marks: 3,
            prompt: "An AND gate takes A and B. Its output feeds a NOR gate with C. Write X and remove the outer complement.",
            answer: ["Apply De Morgan’s law to the outer complement. X = (A·B)′·C′.", "Expand (A·B)′ to give X = (A′ + B′)·C′."],
          },
          {
            marks: 4,
            prompt: "Simplify X = A + A′·B. Show how the distributive law helps. Explain the effect on the required gates.",
            answer: ["X = (A + A′)·(A + B) = 1·(A + B) = A + B.", "Just one OR gate is needed instead of a NOT, an AND and an OR."],
          },
        ],
      },
      {
        code: "C",
        title: "Paper 3 and verification",
        subtitle: "Keep each algebraic step visible.",
        questions: [
          {
            marks: 4,
            prompt: "Apply De Morgan to (A + B + C)′. Then simplify X·Y·Z + X·Y′·Z + X′ with working.",
            answer: ["First A′·B′·C′.", "Then X·Z·(Y + Y′) + X′ = X·Z + X′ = (X′ + X)·(X′ + Z) = X′ + Z."],
            source: "9618/32 O/N 2023 Q7(b–c)",
          },
          {
            marks: 3,
            prompt: "Simplify ((P + Q′)·R′)′. Show both applications of De Morgan’s laws.",
            answer: ["Keep the two complemented terms separate. (P + Q′)′ + (R′)′ = P′·(Q′)′ + R.", "Remove the remaining double complement to get P′·Q + R."],
          },
          {
            marks: 3,
            prompt: "A student replaces (A + B)′ with A′ + B′. Give a counterexample and correct the expression.",
            answer: ["A = 0, B = 1 gives 0 for the original and 1 for the replacement.", "Use A′·B′."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "Show why X·Y + X′·Z + Y·Z = X·Y + X′·Z.",
      answer: ["Replace Y·Z by (X + X′)·Y·Z.", "After expansion, X·Y absorbs X·Y·Z and X′·Z absorbs X′·Y·Z."],
    },
  },
  sourceSummary: "Syllabus 15.2 · Coursebook Chapter 19, pp.356–359 · Paper 3",
  sourceDetail: "See Chapter 19, Table 19.05 and Worked Example 19.01. Paper 3 exercises preserve the complemented terms from O/N 2023 variants 31 and 32. A prime replaces the original overbar. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson14Client() {
  return <PaperThreeLesson spec={spec} />;
}
