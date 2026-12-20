import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("60", "Cambridge 9618 structure-chart-to-pseudocode derivation and state-transition diagrams with Paper 2 practice.");

const spec = {
  lessonNumber: "60",
  chapter: "12",
  chapterTitle: "Software Development",
  title: "From structure charts to code and states",
  tagline: "Turn data arrows into a module interface and trace how events change a system.",
  syllabus: "12.2",
  textbook: "TEXTBOOK CH.15 · pp.292–296",
  objectives: ["Derive procedure/function headers and calls from a structure chart.", "Translate parameter and return arrows into current BYVAL/BYREF syntax.", "Explain the purpose of a state-transition diagram.", "Trace and complete states, events, outputs and labelled transitions."],
  starter: { prompt: "Main sends a price to HalfPrice and receives a number. Is HalfPrice a procedure or a function?", answer: "A function. Its call supplies a value that Main can use in an expression." },
  conceptTitle: "Read a call and track its effect",
  concepts: [
    { label: "Header", text: "Use incoming values as parameters. For a function, add RETURNS followed by the result type." },
    { label: "Call", text: "CALL runs a procedure. A function call forms part of an expression." },
    { label: "State", text: "A named condition of a system. Its current state determines how it responds to the next input." },
    { label: "Transition", text: "An arrow from the current state to the next state. It can return to the same state." },
    { label: "Event", text: "The trigger for a transition, such as entering a valid card." },
    { label: "Output", text: "An action or value produced on a transition. Read A1 | X1 as input A1 with output X1." },
  ],
  model: { title: "How does the caller receive a value?", code: "FUNCTION HalfPrice(Price : REAL) RETURNS REAL\n   RETURN Price / 2\nENDFUNCTION\n\nPROCEDURE Clear(BYREF Count : INTEGER)\n   Count ← 0\nENDPROCEDURE", note: "Cost ← HalfPrice(12.00) stores 6 in Cost. CALL Clear(Items) changes the caller’s integer variable Items to 0." },
  worked: { title: "When does the door change state?", prompt: "A door starts locked. A valid card unlocks it. A timeout relocks it. An invalid card while locked sounds an alarm.", steps: ["Draw a start arrow to Locked.", "Connect Locked and Unlocked using the two events that change state.", "Decide where the door is after an invalid card."], answer: "The invalid card produces an alarm and returns to Locked. Draw a loop labelled Invalid card | Alarm." },
  comparison: { title: "Choose a representation", rows: [{ term: "Structure chart", distinction: "Which module calls which?", example: "Main calls Check." }, { term: "Pseudocode", distinction: "What exact operations occur?", example: "Valid ← Check(CardID)" }, { term: "State diagram", distinction: "How does the system react?", example: "A valid card moves Locked to Unlocked." }] },
  practice: { title: "Trace the traffic lights", prompt: "Start at Red. Each Timer event advances one state in the cycle Red → RedAmber → Green → Amber → Red. Draw it, then trace five events.", cues: ["Use one node per colour state.", "Label every arrow, including the last."], answer: "Draw four Timer arrows in a cycle and a start arrow into Red. After four events the lights are Red again. Event five gives RedAmber." },
  pitfalls: ["Use BYREF when the child must change a caller variable. A function result uses RETURNS.", "Write states inside circles. Put the triggering events and any outputs on the arrows.", "A self-loop records what a specified input does. A missing arrow leaves that response unspecified."],
  examMethod: ["Find the starting state.", "Read one event at a time from the current state.", "Record any output before following the next arrow."],
  papers: [
    { source: "9618/22 O/N 2025 · Q7(b)", marks: "4 MARKS", prompt: "Write three pseudocode headers. Analyse receives the integer Count. Update takes the string Key and returns an integer. Sort updates the caller’s Boolean P2. Analyse and Sort return no value.", cues: [{ label: "Result", text: "Which header needs RETURNS?" }, { label: "Update in place", text: "Which argument must be passed by reference?" }], answer: { checks: ["Match the parameter names and types.", "Give Update an INTEGER return type and pass P2 by reference in Sort."], code: "PROCEDURE Analyse(Count : INTEGER)\nFUNCTION Update(Key : STRING) RETURNS INTEGER\nPROCEDURE Sort(BYREF P2 : BOOLEAN)" } },
    { source: "9618/21 O/N 2025 · Q7(a)", marks: "5 MARKS", prompt: "Draw the missing transitions. Start at S1. Include the given arrow S1 → S3 labelled A2 | X2. A dash means no output.\nState  Input  Output  Next\nS1     A1     X1      S2\nS2     A4     X4      S5\nS3     A1     –       S3\nS3     A3     X3      S2\nS3     A2     X4      S4\nS4     A1     X1      S4\nS4     A3     –       S2\nS4     A4     X4      S5", cues: [{ label: "Check", text: "Include self-loops at S3 and S4." }], answer: ["S1 → S2 (A1 | X1).", "S2 → S5 (A4 | X4).", "S3 loops on A1, goes to S2 on A3 | X3 or S4 on A2 | X4.", "S4 loops on A1 | X1, goes to S2 on A3 or S5 on A4 | X4."] },
  ],
  retrieval: ["Which mark shows an updated parameter?", "Why record a current state?", "What does A4 | X4 mean?"],
  exit: ["Write a function header for Twice with an integer input and result.", "What does a self-loop do?", "From Locked, try a valid card then a timeout."],
  homework: {
    instructions: "Write full headers. For each transition include the starting state, input and destination.",
    sections: [
      { code: "A", title: "Module interfaces", subtitle: "Use the chart information", questions: [
        { prompt: "Display receives integer N and returns no value. Write its header and call it with 12.", answer: { checks: ["Declare an integer parameter in a procedure header.", "Use CALL with an integer argument."], code: "PROCEDURE Display(N : INTEGER)\nCALL Display(12)" }, marks: 3 },
        { prompt: "Classify takes real X and returns a string. Write its header and assign the result for 6.5 to Label.", answer: { checks: ["Declare a REAL parameter and a STRING return type.", "Store the result of the function call."], code: "FUNCTION Classify(X : REAL) RETURNS STRING\nLabel ← Classify(6.5)" }, marks: 3 },
        { prompt: "Reset changes its caller’s integer Count to zero. Write the complete procedure and call it with Items.", answer: { checks: ["Pass Count by reference and set it to zero.", "Call the procedure with the caller’s variable."], code: "PROCEDURE Reset(BYREF Count : INTEGER)\n   Count ← 0\nENDPROCEDURE\nCALL Reset(Items)" }, marks: 4 },
      ] },
      { code: "B", title: "State changes", subtitle: "Trace events before drawing", questions: [
        { prompt: "Define state, event and transition.", answer: ["A state is a current condition.", "An event is an input or trigger.", "A transition describes the response and next state."], marks: 3 },
        { prompt: "A lamp starts Off. Pressing Power toggles it. Draw both states, the start marker and the two transitions.", answer: ["Start → Off.", "Off → On and On → Off are both labelled Power."], marks: 3, lines: 4 },
        { prompt: "A download begins Idle. Start begins a download, Finish completes it and Reset returns to Idle. Draw a state diagram.", answer: ["Start marker → Idle.", "Idle → Downloading on Start.", "Downloading → Complete on Finish.", "Complete → Idle on Reset."], marks: 4, lines: 5 },
      ] },
      { code: "C", title: "Paper 2", subtitle: "Modules and states", questions: [
        { prompt: "Write the headers for procedures Analyse and Sort and function Update. Analyse gets integer Count. Update takes string Key and returns an integer. Sort changes Boolean P2 in the caller.", answer: { checks: ["Match the parameter names and types.", "Give Update an INTEGER return type and pass P2 by reference in Sort."], code: "PROCEDURE Analyse(Count : INTEGER)\nFUNCTION Update(Key : STRING) RETURNS INTEGER\nPROCEDURE Sort(BYREF P2 : BOOLEAN)" }, marks: 4, source: "9618/22 O/N 2025 Q7(b)" },
        { prompt: "Draw these transitions from S3. A1 gives no output and stays in S3. A3 gives X3 and moves to S2. A2 gives X4 and moves to S4.", answer: ["Add a self-loop labelled A1 at S3.", "Draw S3 → S2 labelled A3 | X3 and S3 → S4 labelled A2 | X4."], marks: 3, source: "9618/21 O/N 2025 Q7(a), adapted extract", lines: 5 },
        { prompt: "Convert repeatedly calls Analyse, Update and Sort in order. Explain the curved arrow and say where it goes.", answer: ["It means repetition.", "Convert repeats Analyse, then Update, then Sort.", "Draw the curve across all three call branches."], marks: 3, source: "9618/22 O/N 2025 Q7(a), extended" },
      ] },
    ],
    challenge: { prompt: "Two transitions carry the input Power, one from Off and one from On. Is the model ambiguous?", answer: ["No. The current state determines which transition to follow.", "Two different outcomes for the same input from the same state would need an additional condition."] },
  },
  sourceSummary: "Syllabus 12.2 · Coursebook Chapter 15, pp.292–296 · Paper 2",
  sourceDetail: "Practice adapts 9618/22 O/N 2025 Q7(b) and 9618/21 O/N 2025 Q7(a). The door is a simplified classroom model. The state table is re-expressed as text and the homework uses an extract. Pseudocode follows the 2027–2029 guide, pp. 22–24.",
  retrievalAnswers: ["Two arrowheads.", "The same input can have a different effect in another state.", "Input A4 produces output X4."],
  exitAnswers: ["FUNCTION Twice(N : INTEGER) RETURNS INTEGER", "It handles an event without changing state.", "Unlocked, then Locked."],
} satisfies PaperTwoLessonSpec;

export default function Lesson60Page() { return <PaperTwoLesson spec={spec} />; }
