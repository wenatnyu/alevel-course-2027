import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("52", "Programming essentials for 9618 Paper 2. Practise assignment, expressions, keyboard input, output and library routines.");

const spec = {
  lessonNumber: "52", chapter: "11", chapterTitle: "Programming",
  title: "Programming essentials", tagline: "Turn a packing rule into pseudocode that works for any number of pencils.",
  syllabus: "11.1", textbook: "TEXTBOOK CH.14 · pp.243–250, 260–262",
  objectives: ["Translate structured English or a flowchart into pseudocode.", "Declare constants and variables, read input and output results.", "Evaluate expressions and use supplied routines."],
  starter: { prompt: "Four pencils fit in each box. How would you pack 19?", answer: "Fill four boxes and leave three pencils loose. The box size stays fixed. The number of pencils can change." },
  conceptTitle: "Which values can change?",
  concepts: [
    { label: "Constant", text: "Give a fixed value a name. CONSTANT Capacity = 4 sets the box size." },
    { label: "Variable", text: "DECLARE Total : INTEGER gives the input a name and a whole-number type." },
    { label: "Assignment", text: "Full ← Total DIV Capacity evaluates the right side and stores its result in Full." },
    { label: "String", text: "MID(Text, Start, Size) extracts Size characters, counting from 1. LENGTH(Text) counts characters." },
    { label: "Number", text: "INT(4.8) returns 4. RAND(5) returns a real value from 0 up to, but excluding, 5." },
    { label: "Library routine", text: "A reusable operation with a defined purpose, inputs and result. Exams provide string functions and any functions outside the guide." },
  ],
  model: { title: "Read, calculate, then display", code: "CONSTANT Capacity = 4\nDECLARE Total : INTEGER\nDECLARE Full : INTEGER\nDECLARE Loose : INTEGER\nOUTPUT \"Number of pencils?\"\nINPUT Total\nFull ← Total DIV Capacity\nLoose ← Total MOD Capacity\nOUTPUT Full, \" boxes, \", Loose, \" loose\"", note: "Translate these three steps into code. Read a non-negative count, divide it into boxes of four and report both the full boxes and leftovers." },
  worked: {
    title: "Can the pencils fit exactly?",
    prompt: "Total is 20. Evaluate (Total > 0) AND (Total MOD 4 = 0).",
    steps: [
      "Work out the remainder first.",
      "Compare each value to obtain two Boolean results.",
      "AND needs both tests to be true."
    ],
    answer: "20 MOD 4 gives 0. Both tests are TRUE, so the result is TRUE. For 0 pencils the first test fails."
  },
  comparison: { title: "What type does the expression produce?", rows: [
    { term: "Arithmetic", distinction: "/ produces REAL even for exact division.", example: "20 / 4 gives 5.0" },
    { term: "Comparison", distinction: "= compares two values and returns BOOLEAN.", example: "20 MOD 4 = 0 gives TRUE" },
    { term: "Text", distinction: "& joins two strings.", example: "\"Box\" & \"A\" gives \"BoxA\"" },
  ] },
  practice: {
    title: "Use a supplied string routine",
    prompt: "MID(S, Start, Size) returns Size characters from position Start, counting from 1. Extract the two digits in \"BX04Z\" and prefix them with \"Box \".",
    cues: [
      "Count the characters from the left.",
      "Keep the leading zero."
    ],
    answer: "OUTPUT \"Box \" & MID(\"BX04Z\", 3, 2)\n// Displays Box 04"
  },
  pitfalls: [
    "Use ← to store a result. The test Full = 4 only compares values.",
    "Use a literal in a constant declaration. Write CONSTANT Capacity = 4.",
    "Translate each input or output symbol in a flowchart into the matching statement. Use OUTPUT for a prompt and INPUT to read the reply."
  ],
  examMethod: [
    "Mark each design step as input, processing or output.",
    "Trace both the value and its data type.",
    "For a nested call, find the inner result first."
  ],
  papers: [
    {
      source: "9618/23 O/N 2025 · Q1(a)", marks: "3 MARKS",
      prompt: "A programmer could write a routine from scratch. Give three benefits of choosing a standard library routine instead.",
      cues: [{ label: "Testing", text: "How much testing has the routine had?" }, { label: "Time", text: "What work can the team avoid?" }],
      answer: ["It has already been tested.", "Reusing it saves development time.", "The provider can maintain and update it."],
    },
    {
      source: "9618/22 M/J 2023 · Q1(a)", marks: "4 MARKS",
      prompt: "A postal rate of 3.75 occurs throughout a program. Suggest a better way to represent it and explain three advantages.",
      cues: [{ label: "Change", text: "Imagine the rate rises to 4.00." }, { label: "Readability", text: "How will another programmer recognise the rate?" }],
      answer: ["Declare CONSTANT PostalRate = 3.75.", "One edit updates the rate everywhere.", "The name makes its purpose clear.", "Using the same constant prevents inconsistent charges."],
    },
  ],
  retrieval: [
    "Which operator joins strings?",
    "What is the type of 8 / 4?",
    "Which argument tells MID how many characters to take?"
  ],
  retrievalAnswers: [
    "& joins two string values.",
    "REAL, even though the result is 2.0.",
    "The third, the length."
  ],
  exit: [
    "Declare a constant for six seats per table.",
    "What are 23 DIV 6 and 23 MOD 6?",
    "Evaluate (23 > 6) OR FALSE."
  ],
  exitAnswers: [
    "CONSTANT Seats = 6",
    "3 full tables and 5 people left.",
    "TRUE. The first comparison succeeds."
  ],
  homework: {
    instructions: "Use the 2027 pseudocode notation. Show each instruction on a separate line.",
    sections: [
      { code: "A", title: "Values and expressions", subtitle: "Read each operator", questions: [
        { prompt: "Define a constant, a variable and an assignment.", answer: ["A constant has a fixed value.", "A variable holds a value that can change.", "An assignment stores the result of an expression in a variable."], marks: 3, lines: 3 },
        { prompt: "Set a constant Size to 6. Declare Count as an integer and initialise it to zero.", answer: { checks: ["Define Size as a constant.", "Declare Count as INTEGER and initialise it to zero."], code: "CONSTANT Size = 6\nDECLARE Count : INTEGER\nCount ← 0" }, marks: 3, lines: 3 },
        { prompt: "Evaluate 19 DIV 4, 19 MOD 4, 19 / 4 and (19 > 4) AND FALSE.", answer: ["19 DIV 4 → 4", "19 MOD 4 → 3", "19 / 4 → 4.75", "(19 > 4) AND FALSE → FALSE"], marks: 4, lines: 3 },
      ] },
      { code: "B", title: "Implement a design", subtitle: "Write pseudocode", questions: [
        { prompt: "Age is already declared. Prompt for it, then read the response.", answer: { checks: ["Output the prompt before input.", "Store the response in Age."], code: "OUTPUT \"Enter age\"\nINPUT Age" }, marks: 2, lines: 2 },
        { prompt: "Declare two integers. Read positive values into them and output the integer quotient and remainder of the first divided by the second.", answer: { checks: ["Declare and read both integers.", "Use DIV for the quotient and MOD for the remainder."], code: "DECLARE A : INTEGER\nDECLARE B : INTEGER\nINPUT A\nINPUT B\nOUTPUT A DIV B, A MOD B" }, marks: 4, lines: 5 },
        { prompt: "Read a real amount in dollars. Use a constant rate of 7.2 yuan per dollar. Calculate and output the converted amount.", answer: { checks: ["Keep the conversion rate constant and use REAL amounts.", "Read the dollar amount and output the converted value."], code: "CONSTANT Rate = 7.2\nDECLARE Dollars : REAL\nDECLARE Yuan : REAL\nINPUT Dollars\nYuan ← Dollars * Rate\nOUTPUT Yuan" }, marks: 4, lines: 6 },
      ] },
      { code: "C", title: "Paper 2 practice", subtitle: "Apply the supplied definitions", questions: [
        { prompt: "A programmer can write a routine independently. State three other benefits of using a standard library routine.", answer: ["It has been tested.", "Reuse saves development time.", "The provider can supply updates."], marks: 3, lines: 4, source: "9618/23 O/N 2025 Q1(a)" },
        { prompt: "Use D = 23/06/2011 (DATE, day/month/year). Evaluate LENGTH(NUM_TO_STR(2.5)), MONTH(D) > 4 and 15 + STR_TO_NUM(MID(\"35 Lincoln Avenue\", 2, 1)). NUM_TO_STR gives \"2.5\". LENGTH counts characters. MONTH gives the month number. MID(S, Start, Size) takes Size characters from Start, counting from 1. STR_TO_NUM converts numeric text to a number.", answer: ["3, TRUE and 20.", "The decimal point counts as a character.", "June is month 6.", "The second character is \"5\", which becomes the number 5."], marks: 3, lines: 3, source: "9618/23 O/N 2025 Q1(c)" },
        { prompt: "A postal charge of 3.75 is repeated in many calculations. Show a better representation and explain three advantages.", answer: ["Use CONSTANT PostalRate = 3.75.", "A rate change takes one edit, every calculation uses the same rate, and the name makes the code easier to understand."], marks: 4, lines: 5, source: "9618/22 M/J 2023 Q1(a)" },
      ] },
    ],
    challenge: { prompt: "Use INT(X), which takes the integer part, and RAND(6), which returns a real number from 0 up to but excluding 6, to simulate a die roll.", answer: "OUTPUT INT(RAND(6)) + 1 gives an integer from 1 to 6." },
  },
  sourceSummary: "Syllabus 11.1 · Coursebook Chapter 14, pp. 243–250, 260–262 · Pseudocode Guide 2027–2029, pp. 8–9, 15–17.",
  sourceDetail: "Adapted from 9618/23 O/N 2025 Q1(a),(c) and 9618/22 M/J 2023 Q1(a). The pencil example is original. The 2027 guide takes precedence over older textbook syntax.",
} satisfies PaperTwoLessonSpec;

export default function Lesson52Page() { return <PaperTwoLesson spec={spec} />; }
