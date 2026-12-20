import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("57", "Cambridge 9618 program development life cycle purpose and five stages with authentic Paper 2 practice.");

const spec = {
  lessonNumber: "57",
  chapter: "12",
  chapterTitle: "Software Development",
  title: "The program development life cycle",
  tagline: "A library keeps reserving the last copy twice. Follow the fix from interview to release.",
  syllabus: "12.1",
  textbook: "TEXTBOOK CH.15 · pp.285–287",
  objectives: ["Explain the purpose of a program development life cycle.", "Distinguish analysis, design, coding, testing and maintenance.", "Map realistic activities and deliverables to the correct stage.", "Explain why stages communicate and may be revisited."],
  starter: { prompt: "Why interview the librarian before writing any code?", answer: "Analysis identifies the real problem. The librarian can explain when and how duplicate reservations occur." },
  conceptTitle: "From a user’s problem to working code",
  concepts: [
    { label: "Analysis", text: "Investigate the current system. Agree what the new system must do." },
    { label: "Design", text: "Plan the data, algorithms, interfaces and tests that meet the requirements." },
    { label: "Coding", text: "Translate the design into a program in a suitable language." },
    { label: "Testing", text: "Compare actual results with the expected results and report discrepancies." },
    { label: "Maintenance", text: "Fix faults, respond to change or improve software already in use." },
    { label: "Life cycle", text: "Each stage produces evidence the next stage needs. A failed test can send the team back to design." },
  ],
  model: { title: "One rule connects all five stages", code: "Analysis     A copy can have one reservation.\nDesign       Check availability before saving.\nCoding       Implement the check.\nTesting      Try to book the same copy twice.\nMaintenance  Support a second library.", note: "Named outputs make progress measurable. Test results show whether a requirement has been met." },
  worked: { title: "Is a test plan part of testing?", prompt: "One developer writes expected results. Another runs the program and records what happens.", steps: ["First identify which activity can happen before code exists.", "Then identify the activity that produces an observed result."], answer: "Planning expected results belongs to design. Running the program and comparing results belongs to testing." },
  comparison: { title: "Follow the evidence", rows: [{ term: "Analysis", distinction: "What must happen?", example: "A reservation rule agreed with staff" }, { term: "Design", distinction: "How will it happen?", example: "Pseudocode for checking the copy ID" }, { term: "Testing", distinction: "Did it happen?", example: "Two requests produce one booking" }] },
  practice: { title: "Where should work resume?", prompt: "A test fails because two branches share a copy ID. The specification assumes one branch.", cues: ["Was the original rule complete?", "Which data must change?"], answer: "Return to analysis to agree how branches identify copies. Redesign the key to include branch and copy IDs, update the code and rerun tests." },
  pitfalls: ["Interviewing a user about the current problem belongs to analysis. Selecting data structures belongs to design.", "Implementing an algorithm means coding it. Writing pseudocode belongs to design.", "A program can compile and still produce a wrong answer. Test its behaviour against the requirements."],
  examMethod: ["Underline the action in each activity.", "Identify what the activity produces.", "Choose the stage responsible for that output."],
  papers: [
    { source: "9618/21 O/N 2024 · Q5(a)", marks: "5 MARKS", prompt: "Name the stage for each activity in order. A team walks through code, implements an algorithm, interviews a client, modifies a released program for new hardware and defines record structures.", cues: [{ label: "Purpose", text: "Which steps discover, plan, build, check or change?" }], answer: ["1 Testing · 2 Coding · 3 Analysis · 4 Maintenance · 5 Design.", "Each correct match earns one mark."] },
    { source: "9618/22 O/N 2025 · Q5(a)", marks: "4 MARKS", prompt: "Identify the stages for drawing a structure chart, updating a program for new hardware, identifying customer requirements and using IDE auto-completion to write code.", cues: [{ label: "Clue", text: "What does the developer produce in each case?" }], answer: ["Drawing a structure chart → design", "Updating for new hardware → maintenance", "Identifying requirements → analysis", "Writing code using IDE auto-completion → coding"] },
  ],
  retrieval: ["When do we decompose the solution into modules?", "When are expected results first written?", "Why return to analysis?"],
  exit: ["Name the five stages in order.", "Who defines the record fields?", "A new release must support a new OS. Which stage?"],
  homework: {
    instructions: "Name the stage and explain the evidence for your choice.",
    sections: [
      { code: "A", title: "The life cycle", subtitle: "Purpose and outputs", questions: [
        { prompt: "Give two reasons to use a development life cycle.", answer: ["It divides the work into manageable stages.", "Each stage provides deliverables that can be checked against planned progress."], marks: 2 },
        { prompt: "Name the five stages in their usual order.", answer: ["Analysis, design, coding, testing and maintenance.", "One mark per correct position."], marks: 5 },
        { prompt: "Give one output each for analysis, design and testing.", answer: ["A requirements specification.", "An algorithm or data design.", "A record of test results."], marks: 3 },
      ] },
      { code: "B", title: "The library", subtitle: "A copy cannot be reserved twice", questions: [
        { prompt: "Give two questions to ask the librarian and name the stage.", answer: ["Stage → analysis.", "How is each copy identified?", "When does a reservation end?"], marks: 3 },
        { prompt: "Name one design decision and one coding task for preventing duplicate reservations.", answer: ["Design the record fields.", "Implement a check for an existing reservation before saving."], marks: 2 },
        { prompt: "Give two consecutive requests and their expected results for an available copy.", answer: ["Reserve copy 42 for Lee and expect success.", "Reserve the same copy for Jo and expect rejection."], marks: 4 },
        { prompt: "The system is amended after a library merger. Name the stage.", answer: "Maintenance.", marks: 1 },
      ] },
      { code: "C", title: "Paper 2", subtitle: "Match activities to stages", questions: [
        { prompt: "Name the stage for a walkthrough, implementing an algorithm, interviewing a client, supporting new hardware after release and defining file structures.", answer: ["Walkthrough → testing", "Implementing an algorithm → coding", "Interviewing a client → analysis", "Supporting new hardware after release → maintenance", "Defining file structures → design"], marks: 5, source: "9618/21 O/N 2024 Q5(a)" },
        { prompt: "Match each activity to a stage. Draw a structure chart, update for new hardware, identify requirements and use IDE auto-completion to write code.", answer: ["Drawing a structure chart → design", "Updating for new hardware → maintenance", "Identifying requirements → analysis", "Writing code using IDE auto-completion → coding"], marks: 4, source: "9618/22 O/N 2025 Q5(a)" },
        { prompt: "A new requirement invalidates the old specification. Which stage must be revisited first?", answer: "Analysis.", marks: 1 },
      ] },
    ],
    challenge: { prompt: "A test fails even though the code follows its design. Give two possible causes.", answer: ["The design may misinterpret a requirement.", "The test plan may also contain the wrong expected result."] },
  },
  sourceSummary: "Syllabus 12.1 · Coursebook Chapter 15, pp.285–287 · Paper 2",
  sourceDetail: "Practice adapts 9618/21 O/N 2024 Q5(a) and 9618/22 O/N 2025 Q5(a). The library reservation scenario is a classroom example.",
  retrievalAnswers: ["During design.", "During test planning, usually in design.", "A change in user needs may alter the requirements."],
  exitAnswers: ["Analysis, design, coding, testing, maintenance.", "The designer, during design.", "Maintenance."],
} satisfies PaperTwoLessonSpec;

export default function Lesson57Page() { return <PaperTwoLesson spec={spec} />; }
