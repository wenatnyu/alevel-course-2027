import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("62", "Cambridge 9618 test strategy, test plans, test data and release testing with Paper 2 practice.");

const spec = {
  lessonNumber: "62",
  chapter: "12",
  chapterTitle: "Software Development",
  title: "Test strategy, test data and release",
  tagline: "Choose inputs that expose faults at the edges of a valid range.",
  syllabus: "12.3",
  textbook: "TEXTBOOK CH.15 · pp.304–306",
  objectives: ["Explain the purpose and contents of a test strategy and detailed test plan.", "Select normal, abnormal, extreme and boundary data with expected results.", "Distinguish integration, alpha, beta and acceptance testing.", "Interpret actual results and record pass/fail plus corrective action."],
  starter: { prompt: "A program must accept ages 18 to 65 inclusive. If 40 passes, what have we still not tested?", answer: "We have no evidence about the endpoints or invalid ages. Test 17, 18, 65 and 66 as well." },
  conceptTitle: "Plan tests for the whole range",
  concepts: [
    { label: "Test strategy", text: "Decide the scope, methods, resources, people and timing of testing." },
    { label: "Test plan", text: "Turn the strategy into repeatable cases. Record the purpose, inputs, expected and actual results and outcome." },
    { label: "Test data", text: "Use typical valid values, invalid values and values at and around each limit. Predict results before running the tests." },
    { label: "Alpha", text: "Internal testers try a pre-release product in the developer’s organisation." },
    { label: "Beta", text: "Selected users try a pre-release version in their own environment and report problems." },
    { label: "Acceptance", text: "The customer checks the system against agreed requirements before signing it off." },
  ],
  model: { title: "What makes a test repeatable?", code: "Rule       Accept integer ages 18 to 65 inclusive\nTest ID    AGE-04\nPurpose    Check the upper valid limit\nInput      65\nExpected   TRUE\nActual     FALSE\nOutcome    Fail", note: "Write the expected result from the rule before running the program. After a fix, repeat this case and relevant neighbouring tests." },
  worked: { title: "How close to the limit should we go?", prompt: "A quantity must be an integer from 1 to 99 inclusive. Choose four tests to catch a one-unit error at either end.", steps: ["Find the smallest and largest valid inputs.", "Choose the nearest invalid input at each end."], answer: "0 → reject, 1 → accept, 99 → accept, 100 → reject. A typical valid case such as 50 would add evidence away from the limits." },
  comparison: { title: "Does the input belong to the range?", rows: [{ term: "Normal", distinction: "A typical valid value", example: "50 is accepted in 1–99." }, { term: "Abnormal", distinction: "A value the rule excludes", example: "−6 must be rejected." }, { term: "Boundary", distinction: "At or immediately around a limit", example: "99 passes. 100 fails and is also abnormal." }] },
  practice: { title: "Which test comes next?", prompt: "A working age check is joined to a registration form. The form stores a rejected age. Both modules passed their separate tests.", cues: ["What changed between the tests?", "Which result should the form receive?"], answer: "Use integration testing. Enter 17 and check that the age function returns FALSE, the form receives it and no record is saved." },
  pitfalls: ["A boundary value can be valid or invalid. State the expected result for every input.", "A test plan names specific cases. A strategy describes the overall approach and resources.", "Beta users report real-world issues. The customer decides whether to accept a commissioned system."],
  examMethod: ["State the exact range and type.", "Pair each input with a predicted outcome.", "Record actual results and compare."],
  papers: [
    { source: "9618/21 O/N 2024 · Q5(b)", marks: "5 MARKS", prompt: "A function returns TRUE for integers 24–37 inclusive. A normal case of 30 is supplied. Add four rows with type, value and expected result to test both limits. Name the testing used when the function is joined to other modules.", cues: [{ label: "Coverage", text: "Check both sides of each endpoint." }], answer: ["23 abnormal → FALSE.", "24 lower limit → TRUE.", "37 upper limit → TRUE.", "38 abnormal → FALSE.", "Testing the joined modules is integration testing."] },
    { source: "9618/21 M/J 2023 · Q5(b)", marks: "3 MARKS", prompt: "A console website is ready for a small group of potential customers to try before general release. Name the testing stage and describe two things these users do.", cues: [{ label: "Evidence", text: "Who tests it, in what setting and to what end?" }], answer: ["Beta testing.", "The group uses the website in real conditions and sends defects or improvement suggestions to the developers."] },
  ],
  retrieval: ["What does integration testing check?", "Why write expected results first?", "Who signs off acceptance?"],
  exit: ["Choose four tests for integers 10–20 inclusive.", "Who performs alpha and beta tests?", "Name three test-plan fields."],
  homework: {
    instructions: "For each test, specify the input and what should happen.",
    sections: [
      { code: "A", title: "Testing documents", subtitle: "From plans to evidence", questions: [
        { prompt: "Give the purpose of a test strategy and name two decisions it contains.", answer: ["It coordinates testing so important areas are covered.", "Choose the testing methods and who will carry them out."], marks: 3 },
        { prompt: "Name three fields in a test case besides its ID, actual result and pass/fail status.", answer: ["Test purpose", "Input data", "Expected result"], marks: 3 },
        { prompt: "Seats 1–40 are valid. A test with input 40 returns FALSE. Give the expected result, outcome, possible cause and next action.", answer: ["Expect TRUE.", "The test fails.", "The code may use < 40 instead of <= 40.", "Inspect the condition, correct it and retest."], marks: 4 },
      ] },
      { code: "B", title: "Test data", subtitle: "Check the boundaries", questions: [
        { prompt: "Classify 50, 1 and 0 for integer quantities 1–99 inclusive.", answer: ["50 is normal.", "1 is the lower valid boundary.", "0 is abnormal and just below the boundary."], marks: 3 },
        { prompt: "Give the expected results for 98, 99 and 100 under the same rule.", answer: ["98 → accepted", "99 → accepted", "100 → rejected"], marks: 3 },
        { prompt: "Give four password lengths and expected results to test both limits of the valid range 8–20 inclusive.", answer: ["7 → rejected", "8 → accepted", "20 → accepted", "21 → rejected"], marks: 4 },
      ] },
      { code: "C", title: "Paper 2", subtitle: "Limits and release testing", questions: [
        { prompt: "A function accepts integers 24–37 inclusive. Add four rows around the limits to the given normal case 30 → TRUE. Give type, value and Boolean result. Name testing after modules are combined.", answer: ["Abnormal 23 → FALSE.", "Lower boundary 24 → TRUE.", "Upper boundary 37 → TRUE.", "Abnormal 38 → FALSE.", "Integration testing."], marks: 5, source: "9618/21 O/N 2024 Q5(b)" },
        { prompt: "A few customers try a website at home before general release. Identify the stage and describe two activities.", answer: ["Beta testing.", "Use the website under real conditions and report problems or suggestions to developers."], marks: 3, source: "9618/21 M/J 2023 Q5(b)" },
        { prompt: "Who carries out alpha testing and who carries out acceptance testing?", answer: ["Alpha uses internal testers.", "The customer or representatives conduct acceptance testing."], marks: 2 },
      ] },
    ],
    challenge: { prompt: "A check accepts 24 and 37. Could it still be wrong? Give a fault and a test that would detect it.", answer: ["A condition accepting only the two endpoints would reject a valid middle value.", "Test 30 and expect TRUE."] },
  },
  sourceSummary: "Syllabus 12.3 · Coursebook Chapter 15, pp.304–306 · Paper 2",
  sourceDetail: "Practice adapts 9618/21 O/N 2024 Q5(b) and 9618/21 M/J 2023 Q5(b). Age and seat examples are original. The classroom demonstration uses the published range of 24 to 37.",
  retrievalAnswers: ["Interaction between joined modules.", "The specification must guide the judgement.", "The customer or authorised user."],
  exitAnswers: ["9 fails, 10 passes, 20 passes, 21 fails.", "Internal testers, then selected external users.", "Input, expected result and actual result."],
} satisfies PaperTwoLessonSpec;

export default function Lesson62Page() { return <PaperTwoLesson spec={spec} />; }
