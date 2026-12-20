import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

const spec = {
  lessonNumber: "43",
  chapter: "9",
  chapterTitle: "Algorithm Design and Problem-solving",
  title: "Logic, loops and flowcharts",
  tagline: "Follow the same decisions in structured English, a flowchart and pseudocode.",
  syllabus: "9.2",
  textbook: "TEXTBOOK CH.12 · pp.184–198",
  objectives: [
    "Use sequence, selection and iteration.",
    "Translate between a flowchart, structured English and pseudocode.",
    "Choose logical expressions and test their boundaries.",
  ],
  starter: { prompt: "An exam mark of 50 is a pass. Does Mark > 50 implement the rule?", answer: "No. The comparison is false at exactly 50. Use Mark >= 50." },
  conceptTitle: "How does the next step change?",
  concepts: [
    { label: "Sequence", text: "Run steps in order. Read a mark before testing it." },
    { label: "Selection", text: "Choose a branch using a condition. Output Pass or Retry." },
    { label: "Iteration", text: "Repeat a group of steps. Ask for another mark while the value is outside the valid range." },
    { label: "Terminator", text: "An oval or rounded rectangle marks the start or end." },
    { label: "Input or output", text: "A parallelogram shows the data being read or displayed." },
    { label: "Process and decision", text: "A rectangle represents a process. A diamond tests a condition. Label both exits so the reader can trace a path." },
  ],
  model: {
    title: "Read, validate, decide",
    code: "DECLARE Mark : INTEGER\nREPEAT\n   INPUT Mark\nUNTIL (Mark >= 0) AND (Mark <= 100)\nIF Mark >= 50 THEN\n   OUTPUT \"Pass\"\nELSE\n   OUTPUT \"Retry\"\nENDIF",
    note: "The loop checks whether the mark is valid. The IF then decides the grade. For inputs 105 and 50, only the second value reaches the IF.",
  },
  worked: {
    title: "Which condition accepts 0 and 100?",
    prompt: "A mark must be in the range 0 to 100 inclusive. Try −1, 0, 100 and 101.",
    steps: [
      "Check that the value is at least 0.",
      "Check that it is at most 100.",
      "Combine the two tests with AND.",
    ],
    answer: "(Mark >= 0) AND (Mark <= 100) accepts only 0 and 100 among the four examples. Using OR would accept all four.",
  },
  comparison: {
    title: "Follow the same decision in three forms",
    rows: [
      { term: "Structured English", distinction: "Describe the action in words.", example: "If the mark is at least 50, display Pass. Otherwise display Retry." },
      { term: "Flowchart", distinction: "Trace arrows from a decision diamond.", example: "Mark ≥ 50? Yes leads to Pass. No leads to Retry." },
      { term: "Pseudocode", distinction: "Use IF, THEN, ELSE and ENDIF.", example: "Only the OUTPUT on the chosen branch runs." },
    ],
  },
  practice: {
    title: "Draw a loop with an exit",
    prompt: "Draw a flowchart to read a positive quantity. Repeat the input if the quantity is zero or negative. Output twice the accepted quantity.",
    cues: [
      "Where must the No path go?",
      "Which symbol calculates a value?",
    ],
    answer: "Start → input Quantity → decision Quantity > 0? No returns to the input. Yes goes to a process box for Total ← 2 * Quantity, then output Total and end.",
  },
  pitfalls: [
    "Generate the secret once, before the loop. Each attempt must use the same target.",
    "Keep the prompt and input inside the loop so every attempt reads a fresh guess.",
    "Test equality separately. A correct guess should produce only the success message.",
  ],
  examMethod: [
    "Try a low guess, a high guess and an exact guess.",
    "Trace the loop back to the next input.",
    "Check that the success message runs exactly once.",
  ],
  papers: [
    {
      source: "9618/21 M/J 2025 · Q3",
      marks: "8 MARKS",
      prompt: "Write pseudocode for a guessing game. Generate a random integer from 1 to 100 inclusive. Prompt for guesses until correct. Give high or low feedback for each miss and a success message at the end. Declare the variables.",
      cues: [
        { label: "Random value", text: "RAND(100) returns a real value from 0 up to, but excluding, 100." },
        { label: "Loop", text: "Which steps happen for every attempt?" },
      ],
      answer: { checks: ["Declare integers and generate one secret in the range 1–100.", "Prompt and repeat until the guess matches. Handle both kinds of miss.", "Print success once, after the loop."], code: "DECLARE Secret : INTEGER\nDECLARE Guess : INTEGER\nSecret ← INT(RAND(100)) + 1\nREPEAT\n   OUTPUT \"Guess from 1 to 100\"\n   INPUT Guess\n   IF Guess > Secret THEN\n      OUTPUT \"Too high\"\n   ENDIF\n   IF Guess < Secret THEN\n      OUTPUT \"Too low\"\n   ENDIF\nUNTIL Guess = Secret\nOUTPUT \"Correct\"" },
    },
    {
      source: "9618/21 M/J 2025 · Q1(b)",
      marks: "5 MARKS",
      prompt: "List every assignment, selection or iteration in each extract.\nA  Result ← CalculateTotal()\nB  WHILE IsClosed\nC  REPEAT\n      INPUT Value\n   UNTIL Sales[4] > Value\nD  IF Sales[Current] <= 150 THEN\n      Discount ← TRUE\n   ENDIF\nE  CASE OF Option",
      cues: [
        { label: "Nested actions", text: "INPUT stores a value. The IF contains a second statement." },
      ],
      answer: ["A → Assignment. [1]", "B → Iteration. [1]", "C → Assignment and iteration, as INPUT stores a value each time. [1]", "D → Selection and assignment. [1]", "E → Selection. [1]"],
    },
  ],
  retrieval: [
    "What shape indicates a decision?",
    "When does NOT HasPermission hold?",
    "How does the game avoid a target of zero?",
  ],
  retrievalAnswers: [
    "A diamond with labelled branches.",
    "When HasPermission is FALSE.",
    "INT gives 0 to 99. Adding 1 gives 1 to 100.",
  ],
  exit: [
    "What is the output for a valid mark of 49?",
    "Which test rejects marks outside 0 to 100?",
    "Why does the input loop run at least once?",
  ],
  exitAnswers: [
    "Retry.",
    "(Mark < 0) OR (Mark > 100).",
    "REPEAT tests the stopping condition after the body.",
  ],
  homework: {
    instructions: "Use standard flowchart symbols and label branches. Indent pseudocode and show the stopping condition.",
    sections: [
      {
        code: "A",
        title: "Choose the control structure",
        subtitle: "Order, decisions and repetition",
        questions: [
          {
            prompt: "Explain sequence, selection and iteration.",
            answer: ["Sequence runs statements in order.", "Selection chooses a path using a condition.", "Iteration repeats steps."],
            marks: 3,
          },
          {
            prompt: "Write a condition for ages 12 to 18 inclusive with permission. Use Age and the Boolean HasPermission.",
            answer: ["Include both boundaries with >= 12 and <= 18.", "Require permission as well. The full expression is (Age >= 12) AND (Age <= 18) AND HasPermission."],
            marks: 3,
          },
          {
            prompt: "Choose and justify a loop for each task. Read exactly five scores. Ask for a score until it is valid.",
            answer: ["Use FOR for the known count of five.", "Use REPEAT for validation because at least one input must occur before the check."],
            marks: 4,
          },
        ],
      },
      {
        code: "B",
        title: "Change the representation",
        subtitle: "Preserve the decisions",
        questions: [
          {
            prompt: "Draw and label the flowchart symbols for start or end, input or output, processing and a decision.",
            answer: ["Start or end → oval or rounded terminator", "Input or output → parallelogram", "Processing → rectangle", "Decision → diamond"],
            marks: 4,
            lines: 5,
          },
          {
            prompt: "Mark is an integer. Read it until it is in the range 0 to 100 inclusive. Output Pass for at least 50, otherwise Retry. Write pseudocode.",
            answer: { checks: ["Repeat until the input lies between 0 and 100 inclusive.", "Use the validated mark for the comparison with 50."], code: "REPEAT\n   INPUT Mark\nUNTIL (Mark >= 0) AND (Mark <= 100)\nIF Mark >= 50 THEN\n   OUTPUT \"Pass\"\nELSE\n   OUTPUT \"Retry\"\nENDIF" },
            marks: 6,
            lines: 8,
          },
        ],
      },
      {
        code: "C",
        title: "Paper 2 and practice",
        subtitle: "A guessing game",
        questions: [
          {
            prompt: "Write pseudocode with declarations. Pick a random integer from 1 to 100 inclusive. Repeatedly prompt for a guess. Report too high or too low after each miss and announce success when correct. RAND(x) gives a real from 0 up to but excluding x.",
            answer: { checks: ["Declare integers and generate one secret in the range 1–100.", "Prompt and repeat until the guess matches. Handle both kinds of miss.", "Print success once, after the loop."], code: "DECLARE Secret : INTEGER\nDECLARE Guess : INTEGER\nSecret ← INT(RAND(100)) + 1\nREPEAT\n   OUTPUT \"Guess from 1 to 100\"\n   INPUT Guess\n   IF Guess > Secret THEN\n      OUTPUT \"Too high\"\n   ENDIF\n   IF Guess < Secret THEN\n      OUTPUT \"Too low\"\n   ENDIF\nUNTIL Guess = Secret\nOUTPUT \"Correct\"" },
            marks: 8,
            lines: 14,
            source: "9618/21 M/J 2025 Q3",
          },
          {
            prompt: "Explain why the secret must be generated before the loop and the guess read inside it.",
            answer: ["The target must stay the same.", "Each new guess must be read so the stopping condition can change."],
            marks: 2,
          },
        ],
      },
    ],
    challenge: {
      prompt: "Convert the validation loop to a WHILE loop. How do you ensure the condition can be evaluated before the first repetition?",
      answer: "INPUT Mark\nWHILE (Mark < 0) OR (Mark > 100)\n   INPUT Mark\nENDWHILE\n// Read the first value before testing it.",
    },
  },
  sourceSummary: "Cambridge 9618 syllabus 2027–2029 section 9.2 · Coursebook Chapter 12 pp. 184–198 · Chapter 9 ZNotes · Paper 2 questions and mark schemes.",
  sourceDetail: "Coursebook pp. 184–198 cover control structures and representations. The 2027–2029 Pseudocode Guide pp. 16–21 covers logic, RAND, selection and loops. Paper 2 practice adapts 9618/21 M/J 2025 Q3 and Q1(b).",
} satisfies PaperTwoLessonSpec;

export default function Lesson43Client() {
  return <PaperTwoLesson spec={spec} />;
}
