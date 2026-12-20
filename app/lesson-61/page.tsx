import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("61", "Cambridge 9618 faults, syntax/logic/runtime errors and developer testing methods with Paper 2 practice.");

const spec = {
  lessonNumber: "61",
  chapter: "12",
  chapterTitle: "Software Development",
  title: "Faults, errors and developer testing",
  tagline: "Find the first wrong step, explain its effect and test the correction.",
  syllabus: "12.3",
  textbook: "TEXTBOOK CH.15 · pp.296–303",
  objectives: ["Explain why testing aims to expose rather than prove absence of faults.", "Identify and correct syntax, logic and run-time errors.", "Distinguish dry run, walkthrough, white-box and black-box testing.", "Explain integration testing and the role of a stub."],
  starter: { prompt: "A program compiles. Does that prove that it calculates an average correctly?", answer: "No. An incorrect formula can be valid code. Compare the result with a value calculated independently." },
  conceptTitle: "Why can a program give the wrong result?",
  concepts: [
    { label: "Syntax error", text: "A statement breaks a language rule. For example, IF uses an invalid comparison operator." },
    { label: "Logic error", text: "The algorithm behaves incorrectly. It may finish and return a plausible but wrong value." },
    { label: "Run-time error", text: "An illegal operation occurs during execution, such as dividing by zero. The program may stop." },
    { label: "Prevent faults", text: "Clarify requirements, use descriptive names and reuse tested routines." },
    { label: "Dry run", text: "Work through the algorithm manually, tracking variables and outputs in a trace table." },
    { label: "Walkthrough", text: "The author explains the logic step by step to reviewers who challenge assumptions and identify faults." },
  ],
  model: { title: "Three faults, three repairs", code: "IF Score => 50 THEN      // invalid operator\nArea ← Length + Width    // wrong formula\nMean ← Total / Count     // what if Count is 0?", note: "Use >= for the comparison and * for area. Test Count before dividing and decide what the program should do for an empty set." },
  worked: { title: "Which test will expose the fault?", prompt: "The rule says a score of at least 50 passes. The code accepts only Score > 50.", steps: ["Predict the results for 49, 50 and 51.", "Compare the two rules for each value.", "Repair the first discrepancy and rerun all three cases."], answer: "At 50 the expected result is pass but the actual result is fail. This logic error is corrected by Score >= 50." },
  comparison: { title: "What information guides the test?", rows: [{ term: "White-box", distinction: "Use internal code paths.", example: "Choose values to execute both branches." }, { term: "Black-box", distinction: "Use the specification.", example: "Compare results with the published rule." }, { term: "Stub", distinction: "Replace an unfinished module.", example: "Return a known value to test the caller." }] },
  practice: { title: "Can we test the checkout yet?", prompt: "Checkout calls an unfinished payment function. It must display a receipt only if the function returns TRUE.", cues: ["How can a temporary function simulate both outcomes?", "What should each test display?"], answer: "Use a stub with the same parameters and Boolean result. Return TRUE and check that a receipt appears. Return FALSE and check that no receipt appears." },
  pitfalls: ["A compiling program can contain logic and run-time errors. Give a specific input that exposes the fault.", "A stub tests how the caller reacts. The real module still needs testing when it is ready.", "Plan tests from code paths for white-box testing and from stated behaviour for black-box testing."],
  examMethod: ["Identify the operation and input that fail.", "Name the error and show its effect.", "Write the correction, then retest."],
  papers: [
    { source: "9618/22 M/J 2025 · Q2(b)", marks: "6 MARKS", prompt: "Give two valid white-box tests on different bonus paths. Explain stub testing and describe one error black-box testing can reveal.\nHours  Sales≤$2000  Sales>$2000\n1–40       $0           $50\n>40       $10          $100", cues: [{ label: "Tests", text: "Include hours, sales and expected bonus." }, { label: "Stub", text: "What replaces an unfinished module?" }], answer: ["40 hours and $2000 give $0.", "41 hours and $2001 give $100.", "Replace a missing module with a simple one that returns a known value.", "A wrong bonus for valid inputs shows a logic error."] },
    { source: "9618/22 M/J 2024 · Q5(a–b)", marks: "6 MARKS", prompt: "Data has indices 1–200. The code first reads Data[0], ends a WHILE loop with NEXT Index and joins text to integer Index using &. Identify two syntax errors and the other error. Why is OTHERWISE redundant for positive Index MOD 2 with cases 0 and 1? What type of error causes a freeze during execution?", cues: [{ label: "Inspect", text: "Check the loop ending, types and array bounds." }], answer: ["WHILE needs ENDWHILE.", "The concatenation expects text.", "Data[0] is outside the bounds.", "OTHERWISE is unreachable because only 0 and 1 are possible.", "A freeze during execution is a run-time error."] },
  ],
  retrieval: ["What does a trace table record?", "Which array access is invalid for A[1:10]?", "How can teams prevent faults?"],
  exit: ["Wrong area from valid inputs?", "Which test uses internal paths?", "Why use a stub?"],
  homework: {
    instructions: "Use an input and expected result for each test.",
    sections: [
      { code: "A", title: "Find the fault", subtitle: "Use precise terms", questions: [
        { prompt: "Define syntax, logic and run-time errors.", answer: ["Syntax breaks a language rule.", "Logic gives unintended behaviour.", "A run-time error occurs during execution and may stop the program."], marks: 3 },
        { prompt: "Classify the faults in IF X => 5 THEN, Area ← L + W for a rectangle, and Data[11] for Data[1:10].", answer: ["IF X => 5 THEN → syntax error", "Area ← L + W → logic error", "Data[11] for Data[1:10] → out-of-bounds run-time error"], marks: 3 },
        { prompt: "Correct those three faults and give one way of preventing similar errors.", answer: ["Use IF X >= 5 THEN, Area ← L * W and a checked index from 1 to 10.", "Review the design or reuse tested routines."], marks: 4 },
      ] },
      { code: "B", title: "Choose a method", subtitle: "Explain how to test", questions: [
        { prompt: "Distinguish a dry run, a walkthrough and a white-box test.", answer: ["A dry run traces the algorithm manually.", "A walkthrough presents it to reviewers.", "A white-box test uses knowledge of the internal code paths."], marks: 3 },
        { prompt: "Describe a black-box test of a rule that accepts marks from 0 to 100 inclusive.", answer: ["Use only the specification.", "Try 100 and expect acceptance.", "Compare the actual outcome with that expected result."], marks: 3 },
        { prompt: "Checkout expects TRUE for successful payment. Explain how to test it with a stub and then with the completed payment module.", answer: ["Replace the unfinished function with one using the same interface.", "Return TRUE to simulate success.", "Join the actual modules and test that the caller and payment function exchange the right data."], marks: 4 },
      ] },
      { code: "C", title: "Paper 2", subtitle: "Design tests and diagnose faults", questions: [
        { prompt: "Sales up to $2000 earn $0 for 1–40 hours or $10 for more. Higher sales earn $50 or $100 respectively. Give two valid tests on different paths, with expected bonus.", answer: ["40 hours and $2000 give $0.", "41 hours and $2001 give $100."], marks: 2, source: "9618/22 M/J 2025 Q2(b)(i)" },
        { prompt: "Explain stub testing and describe one error that black-box tests can reveal after compilation.", answer: ["A simple replacement for each unfinished module returns a known result or reports its call.", "Black-box testing can expose a logic error when actual pay differs from the expected amount."], marks: 4, source: "9618/22 M/J 2025 Q2(b)(ii)–(iii)" },
        { prompt: "A WHILE loop ends with NEXT Index. Data uses indices 1–200 but the first access is Data[0]. Give both corrections. Why is OTHERWISE redundant when positive Index MOD 2 has cases 0 and 1?", answer: ["End with ENDWHILE.", "Use a valid index such as 1.", "The possible remainders are only 0 and 1, so the two cases already cover every outcome."], marks: 4, source: "9618/22 M/J 2024 Q5(a), adapted extract" },
      ] },
    ],
    challenge: { prompt: "Why might testing averages with only 12 ÷ 3 miss two distinct faults?", answer: ["It cannot expose integer division losing a fraction or division by zero.", "Try 9 ÷ 2 and an empty data set."] },
  },
  sourceSummary: "Syllabus 12.3 · Coursebook Chapter 15, pp.296–303 · Paper 2",
  sourceDetail: "Practice adapts 9618/22 M/J 2025 Q2(b) and 9618/22 M/J 2024 Q5(a–b). The bonus example supplies all four branches. The 2024 error exercise condenses the original loop and keeps its error categories.",
  retrievalAnswers: ["Changes in variables, conditions and outputs.", "A[0] or A[11].", "Agree on requirements and use tested routines."],
  exitAnswers: ["A logic error.", "White-box testing.", "To test a caller before its child module is ready."],
} satisfies PaperTwoLessonSpec;

export default function Lesson61Page() { return <PaperTwoLesson spec={spec} />; }
