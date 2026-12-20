import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("53", "Practise selection with IF, nested IF, CASE OF and grade boundaries for 9618 Paper 2.");

const spec = {
  lessonNumber: "53", chapter: "11", chapterTitle: "Programming",
  title: "Selection with IF and CASE", tagline: "Follow one mark through a set of decisions, then test the values at each boundary.",
  syllabus: "11.2", textbook: "TEXTBOOK CH.14 · pp.250–255",
  objectives: ["Use IF, ELSE and nested IF.", "Write a CASE structure with ranges and OTHERWISE.", "Check both sides of a boundary."],
  starter: { prompt: "A mark of 70 qualifies for a distinction and a pass. How can we print only the highest award?", answer: "Test for the distinction first. Put the pass test inside ELSE so it runs only when the distinction test fails." },
  conceptTitle: "How can we select just one branch?",
  concepts: [
    { label: "IF", text: "Evaluate a Boolean condition. Execute the THEN branch when it is true." },
    { label: "ELSE", text: "Choose the alternative when the test is false. Omit ELSE if nothing needs to happen." },
    { label: "Nested IF", text: "Place a second decision inside a branch. Give each IF its own ENDIF." },
    { label: "Inclusive range", text: "In CASE, 40 TO 69 includes 40 and 69. Both endpoints are accepted." },
    { label: "First match", text: "After one clause runs, execution continues after ENDCASE." },
    { label: "OTHERWISE", text: "An optional last clause that covers every unmatched value." },
  ],
  model: { title: "Write one decision inside another", code: "IF Mark >= 70 THEN\n   OUTPUT \"Distinction\"\nELSE\n   IF Mark >= 40 THEN\n      OUTPUT \"Pass\"\n   ELSE\n      OUTPUT \"Retry\"\n   ENDIF\nENDIF", note: "Assume Mark is an integer from 0 to 100. Reaching the second IF already tells us that Mark is less than 70." },
  worked: {
    title: "Translate the award rule to CASE",
    prompt: "Mark is an integer. Award distinction for 70–100, pass for 40–69 and retry for 0–39. Reject other values.",
    steps: [
      "Use Mark as the selector.",
      "Cover every valid mark once."
    ],
    answer: "CASE OF Mark\n   70 TO 100 : OUTPUT \"Distinction\"\n   40 TO 69 : OUTPUT \"Pass\"\n   0 TO 39 : OUTPUT \"Retry\"\n   OTHERWISE : OUTPUT \"Invalid\"\nENDCASE"
  },
  comparison: { title: "Which decision fits the rule?", rows: [
    { term: "IF", distinction: "Perform an action only on success.", example: "Print a warning if Balance < 0." },
    { term: "IF … ELSE", distinction: "Choose between two actions.", example: "Accept a mark in 0–100 or reject it." },
    { term: "CASE OF", distinction: "Match one variable against values or ranges.", example: "Map an integer mark to an award." },
  ] },
  practice: {
    title: "Can one mark print two messages?",
    prompt: "Two independent IF statements test Mark >= 40 and Mark >= 70, in that order. They output Pass and Distinction respectively. Trace 72 and fix the rule.",
    cues: [
      "Test each comparison separately.",
      "Make the two tests mutually exclusive."
    ],
    answer: "Both messages appear. Change the first test to (Mark >= 40) AND (Mark < 70). Now only Distinction appears for 72."
  },
  pitfalls: [
    "Test the highest threshold first when using nested >= comparisons.",
    "Use AND between a lower and upper limit. OR would admit values outside the range.",
    "In CASE OF Mark use 70 TO 100 as the label. Put OTHERWISE last."
  ],
  examMethod: [
    "State the valid input range.",
    "Try one value immediately below, on and above a boundary.",
    "Follow only the branch taken before checking the next statement."
  ],
  papers: [
    {
      source: "9618/23 O/N 2024 · Q4(a)", marks: "4 MARKS",
      prompt: "GB[1:5] holds five grade boundaries. Check marks within two points of any boundary. Fill the four gaps.\nFOR Index ← 1 TO ___\n   Lower ← GB[Index] - 2\n   Upper ← ___\n   IF Mark ___ AND Mark ___ THEN\n      OUTPUT \"Check this paper\"\n   ENDIF\nNEXT Index",
      cues: [{ label: "Endpoints", text: "Both endpoints count." }],
      answer: ["First gap → 5", "Second gap → GB[Index] + 2", "Third gap → >= Lower", "Fourth gap → <= Upper"],
    },
    {
      source: "9618/23 O/N 2025 · Q5(b)", marks: "3 MARKS",
      prompt: "For CaseVar 1 and 2, first add Index to Num[Index]. Then increase both Index and Count by 1 for case 1 or by 2 for case 2. Case 3 doubles Num[Index] instead. Which two clauses can be merged? Write the replacement.",
      cues: [{ label: "Order", text: "Which statement needs the old Index?" }],
      answer: { checks: ["Use one case for values 1 and 2. Update Num before changing Index.", "Advance Index by CaseVar and update the counter."], code: "1 TO 2 : Num[Index] ← Num[Index] + Index\n         Index ← Index + CaseVar\n         Count ← Count + CaseVar" },
    },
  ],
  retrieval: [
    "Why does the inner IF run for 69?",
    "What happens after a matching CASE clause?",
    "How would you test the lower boundary 40?"
  ],
  retrievalAnswers: [
    "The first test, Mark >= 70, fails.",
    "Execution continues after ENDCASE.",
    "Use 39, 40 and 41. Expect Retry, Pass and Pass."
  ],
  exit: [
    "Write a test for an integer in 1–5 inclusive.",
    "How many ENDIFs close two nested IFs?",
    "What does OTHERWISE handle?"
  ],
  exitAnswers: [
    "(N >= 1) AND (N <= 5)",
    "Two, one for each IF.",
    "Any value missed by all preceding cases."
  ],
  homework: {
    instructions: "Assume marks are integers. Include both endpoints when a range is inclusive.",
    sections: [
      { code: "A", title: "Choose a path", subtitle: "Trace the branch", questions: [
        { prompt: "Explain what IF, ELSE and ENDIF do.", answer: ["IF tests a Boolean expression.", "ELSE begins the alternative for a false result.", "ENDIF closes the selection."], marks: 3, lines: 3 },
        { prompt: "70 or more gives Distinction, 40–69 gives Pass and below 40 gives Retry. Give the outputs for 39, 40, 69 and 70.", answer: ["39 → Retry", "40 → Pass", "69 → Pass", "70 → Distinction"], marks: 4, lines: 3 },
        { prompt: "Explain why (Mark >= 0) OR (Mark <= 100) accepts −1. Give a corrected inclusive range test.", answer: ["For −1, the first comparison is false and the second is true.", "OR therefore gives TRUE.", "Use (Mark >= 0) AND (Mark <= 100)."], marks: 3, lines: 3 },
      ] },
      { code: "B", title: "Write a selection", subtitle: "Use clear indentation", questions: [
        { prompt: "Write IF … ELSE to output Pass for scores of 40 or more and Retry otherwise. Use Score.", answer: { checks: ["Include 40 in the passing branch.", "Display the other message in the ELSE branch."], code: "IF Score >= 40 THEN\n   OUTPUT \"Pass\"\nELSE\n   OUTPUT \"Retry\"\nENDIF" }, marks: 3, lines: 5 },
        { prompt: "Use CASE on integer Choice to display View for 1, Edit for 2–4 and Error for other values.", answer: { checks: ["Use the specified single value and range.", "Include a default branch and close the CASE."], code: "CASE OF Choice\n   1 : OUTPUT \"View\"\n   2 TO 4 : OUTPUT \"Edit\"\n   OTHERWISE : OUTPUT \"Error\"\nENDCASE" }, marks: 4, lines: 6 },
        { prompt: "One IF outputs Pass for Score >= 40. A separate IF outputs Distinction for Score >= 70. Trace 72 and correct the first test.", answer: ["72 prints Pass and Distinction because both comparisons succeed.", "Use (Score >= 40) AND (Score < 70) for Pass."], marks: 3, lines: 3 },
      ] },
      { code: "C", title: "Paper 2 practice", subtitle: "Apply the rules", questions: [
        { prompt: "Check marks within two points of each of five boundaries in GB[1:5]. Complete the gaps.\nFOR Index ← 1 TO ___\n   Lower ← GB[Index] - 2\n   Upper ← ___\n   IF Mark ___ AND Mark ___ THEN\n      OUTPUT \"Check\"\n   ENDIF\nNEXT Index", answer: ["First gap → 5", "Second gap → GB[Index] + 2", "Third gap → >= Lower", "Fourth gap → <= Upper"], marks: 4, lines: 5, source: "9618/23 O/N 2024 Q4(a)" },
        { prompt: "For a boundary of 43, which of 40, 41 and 45 require a check? Give a reason.", answer: ["40 is outside the band.", "Both 41 and 45 qualify because the interval 41–45 includes its endpoints."], marks: 3, lines: 3 },
        { prompt: "For CaseVar 1 or 2, add Index to Num[Index], then increase Index and Count by the case number. Case 3 doubles Num[Index] instead. Identify the pair to combine and write one CASE clause.", answer: { checks: ["Use one case for values 1 and 2. Update Num before changing Index.", "Advance Index by CaseVar and update the counter."], code: "1 TO 2 : Num[Index] ← Num[Index] + Index\n         Index ← Index + CaseVar\n         Count ← Count + CaseVar" }, marks: 3, lines: 4, source: "9618/23 O/N 2025 Q5(b)" },
      ] },
    ],
    challenge: { prompt: "For a valid mark, explain how the test Mark >= 40 can select only 40–69 without an upper bound.", answer: ["Put the test in the ELSE of IF Mark >= 70.", "Reaching ELSE guarantees Mark < 70."] },
  },
  sourceSummary: "Syllabus 11.2 · Coursebook Chapter 14, pp. 250–255 · Pseudocode Guide 2027–2029, pp. 18–19.",
  sourceDetail: "Adapted from 9618/23 O/N 2024 Q4(a) and 9618/23 O/N 2025 Q5(b). The award thresholds are classroom examples, independent of the paper’s check rule.",
} satisfies PaperTwoLessonSpec;

export default function Lesson53Page() { return <PaperTwoLesson spec={spec} />; }
