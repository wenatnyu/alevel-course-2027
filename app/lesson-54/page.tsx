import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("54", "Practise iteration with FOR, WHILE and REPEAT … UNTIL. Trace boundaries and improve loop efficiency for Cambridge 9618.");

const spec = {
  lessonNumber: "54", chapter: "11", chapterTitle: "Programming",
  title: "Iteration and efficient loops", tagline: "Choose a loop from the number of repetitions and the moment a decision can be made.",
  syllabus: "11.2–11.3", textbook: "TEXTBOOK CH.14 · pp.255–260",
  objectives: ["Write and justify FOR, WHILE and REPEAT loops.", "Trace updates and termination.", "Avoid calculating the same result on every pass."],
  starter: { prompt: "You need a valid mark, but nobody has entered one yet. When can you first check it?", answer: "Read a mark before testing it. REPEAT … UNTIL guarantees the first input and stops as soon as the mark is valid." },
  conceptTitle: "When should the loop stop?",
  concepts: [
    { label: "FOR", text: "Count-controlled. Use a known range, such as the 30 entries in a class list." },
    { label: "WHILE", text: "Pre-condition. Continue while the test is TRUE. The body might never run." },
    { label: "REPEAT", text: "Post-condition. Run the body first. Stop when the UNTIL test becomes TRUE." },
    { label: "STEP", text: "Change a FOR counter by a specified integer. STEP -2 counts backwards in twos." },
    { label: "Nested loops", text: "For each outer iteration, the inner loop runs its full range." },
    { label: "Efficiency", text: "Calculate an unchanged result once before the loop, then reuse it." },
  ],
  model: { title: "Stop as soon as a mark is valid", code: "DECLARE Mark : INTEGER\nREPEAT\n   OUTPUT \"Enter a mark from 0 to 100\"\n   INPUT Mark\nUNTIL (Mark >= 0) AND (Mark <= 100)\nOUTPUT \"Accepted \", Mark", note: "Try −1, 101 and 100 in sequence. The prompt appears three times. Only 100 reaches the final output." },
  worked: {
    title: "How many entries contribute?",
    prompt: "Scores[1:3] contains 4, 7 and 2. Trace a FOR loop that adds each score to Total in order.",
    steps: [
      "Start with Total ← 0.",
      "Visit both endpoints of the range."
    ],
    answer: "Total ← 0\nFOR I ← 1 TO 3\n   Total ← Total + Scores[I]\nNEXT I\n// Running totals are 4, 11 and 13."
  },
  comparison: { title: "When does the loop finish?", rows: [
    { term: "FOR", distinction: "Stop after the last reachable counter value.", example: "1 TO 5 STEP 2 visits 1, 3, 5." },
    { term: "WHILE", distinction: "Stop when the test becomes FALSE.", example: "WHILE N < 3 skips the body for N = 3." },
    { term: "REPEAT", distinction: "Stop when the test becomes TRUE.", example: "UNTIL N >= 3 runs after the update." },
  ] },
  practice: {
    title: "Repair the loop",
    prompt: "Count starts at 1. A WHILE loop repeatedly outputs Count while Count <= 3. No statement changes Count. Rewrite the loop and predict the final value.",
    cues: [
      "Identify the variable in the test.",
      "Change it once per pass."
    ],
    answer: "WHILE Count <= 3\n   OUTPUT Count\n   Count ← Count + 1\nENDWHILE\n// Displays 1, 2, 3. Count finishes at 4."
  },
  pitfalls: [
    "With the default step, FOR I ← 1 TO 3 visits all three values.",
    "For an inclusive valid range, UNTIL must become TRUE when the value is valid.",
    "Before moving a calculation outside a loop, check whether its inputs or result can change."
  ],
  examMethod: [
    "Decide whether zero passes are possible.",
    "State the loop type and the requirement that supports it.",
    "Trace the value that controls the next iteration."
  ],
  papers: [
    {
      source: "9618/23 M/J 2024 · Q5(a)", marks: "2 MARKS",
      prompt: "A procedure fills Data[1:1000] in order. Its WHILE loop starts at 1 and increases Index by one after each assignment. Suggest a better loop and justify it.",
      cues: [{ label: "Count", text: "How many assignments must the procedure make?" }],
      answer: ["Use a count-controlled FOR loop from 1 to 1000.", "The number of iterations is known before the loop starts."],
    },
    {
      source: "9618/23 M/J 2024 · Q5(b)", marks: "4 MARKS",
      prompt: "Each even position gets FormatA(Label) and each odd position gets FormatB(Label). Both routines apply fixed changes to an unchanged Label. Explain the waste and propose a faster design.",
      cues: [{ label: "Calls", text: "How many different results can occur?" }],
      answer: ["Each routine gives the same result on every call because Label is unchanged.", "Store FormatA(Label) and FormatB(Label) in two local variables before the loop.", "Use those variables inside it."],
    },
  ],
  retrieval: [
    "What happens with FOR I ← 3 TO 3?",
    "Why does WHILE suit a possibly empty file?",
    "Why keep INPUT inside a validation loop?"
  ],
  retrievalAnswers: [
    "The body runs once, with I equal to 3.",
    "The end-of-file test can prevent the first read.",
    "A new value must be available for the next test."
  ],
  exit: [
    "Process exactly 25 items. Which loop and why?",
    "A test must follow the first input. Which loop?",
    "Which values does 5 TO 1 STEP -2 visit?"
  ],
  exitAnswers: [
    "FOR, because the count is known.",
    "REPEAT … UNTIL.",
    "5, 3 and 1."
  ],
  homework: {
    instructions: "Give a reason for each loop choice. Show the update and the stopping condition.",
    sections: [
      { code: "A", title: "Control and trace", subtitle: "Predict execution", questions: [
        { prompt: "Choose one loop for each task. Process 30 marks, read a possibly empty file, request input until it is valid.", answer: ["FOR for 30 marks.", "WHILE for the file.", "REPEAT … UNTIL for validated input."], marks: 3, lines: 3 },
        { prompt: "List the counter values for FOR I ← 7 TO 2 STEP -2.", answer: ["7, 5, 3.", "The next value 1 would pass the end of the range."], marks: 3, lines: 3 },
        { prompt: "N starts at 3. Trace two loops independently. Both add one per pass. One uses WHILE N < 3, the other REPEAT … UNTIL N >= 3. Give each final N and explain why.", answer: ["WHILE tests before entry, so N remains 3.", "REPEAT performs one update before testing, so N becomes 4."], marks: 4, lines: 4 },
      ] },
      { code: "B", title: "Write a loop", subtitle: "Use the given variables", questions: [
        { prompt: "Use FOR to display the squares of integers 1 to 10. Counter I is already declared.", answer: { checks: ["Include both endpoints from 1 to 10.", "Output the square on each iteration."], code: "FOR I ← 1 TO 10\n   OUTPUT I * I\nNEXT I" }, marks: 3, lines: 4 },
        { prompt: "Use REPEAT to read integer Mark until it is in 0–100 inclusive.", answer: { checks: ["Read the mark before testing it.", "Accept both endpoints and use AND to combine the bounds."], code: "REPEAT\n   INPUT Mark\nUNTIL (Mark >= 0) AND (Mark <= 100)" }, marks: 3, lines: 4 },
        { prompt: "Use WHILE to display 3, 2, 1. Initialise integer N and state its final value.", answer: { checks: ["Start at 3 and check the condition before every output.", "Decrement after output. The loop stops at zero."], code: "N ← 3\nWHILE N > 0\n   OUTPUT N\n   N ← N - 1\nENDWHILE\n// Final N is 0." }, marks: 4, lines: 6 },
      ] },
      { code: "C", title: "Paper 2 practice", subtitle: "Avoid repeated work", questions: [
        { prompt: "A WHILE loop assigns one value to each of 1000 array positions. Which alternative is more suitable? Justify it.", answer: ["Use a count-controlled FOR loop.", "The number of iterations is known in advance, exactly 1000."], marks: 2, lines: 2, source: "9618/23 M/J 2024 Q5(a)" },
        { prompt: "For the same Label, FormatA and FormatB always give fixed results. A loop calls FormatA(Label) at even indices and FormatB(Label) at odd ones. Explain the inefficiency and how to improve it.", answer: ["Label never changes, so each routine repeats the same calculation.", "Store both results in separate local variables before the loop.", "Assign the saved values instead of calling the routines again."], marks: 4, lines: 5, source: "9618/23 M/J 2024 Q5(b)" },
        { prompt: "A and B hold those saved results. Use FOR and IF to assign A to even indices and B to odd indices of Data[1:1000].", answer: { checks: ["Visit all 1000 indices and test the remainder after division by 2.", "Assign the correct value in each branch."], code: "FOR Index ← 1 TO 1000\n   IF Index MOD 2 = 0 THEN\n      Data[Index] ← A\n   ELSE\n      Data[Index] ← B\n   ENDIF\nNEXT Index" }, marks: 4, lines: 8 },
      ] },
    ],
    challenge: { prompt: "A routine uses the current time as well as Label. Is it safe to save just one result for all iterations?", answer: ["Only if the requirement allows a single time for the entire run.", "Otherwise a later call could legitimately return a different result."] },
  },
  sourceSummary: "Syllabus 11.2–11.3 · Coursebook Chapter 14, pp. 255–260 · Pseudocode Guide 2027–2029, pp. 20–21.",
  sourceDetail: "Adapted from 9618/23 M/J 2024 Q5(a)–(b). The final array rewrite is original practice. The 2027 guide uses WHILE without DO and NEXT followed by the counter.",
} satisfies PaperTwoLessonSpec;

export default function Lesson54Page() { return <PaperTwoLesson spec={spec} />; }
