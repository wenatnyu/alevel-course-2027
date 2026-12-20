import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("55", "Use procedures, functions and call interfaces in 9618 Paper 2. Explore module design and local versus global scope in the optional pages.");

const spec = {
  lessonNumber: "55", chapter: "11", chapterTitle: "Programming",
  title: "Procedures and functions", tagline: "One module displays a score. Another returns a value that the caller can use.",
  syllabus: "11.3", textbook: "TEXTBOOK CH.14 · pp.262–269",
  beyondSyllabus: [11,12],
  objectives: ["Read the name, parameters and return type in a header.", "Define and call a procedure.", "Use a function result in an expression."],
  starter: { prompt: "The screen shows 12. Can the caller immediately add 3 to that displayed value?", answer: "Displaying 12 only writes it to the console. A function can return 12 to the caller, which can then add 3." },
  conceptTitle: "Does the caller need a return value?",
  concepts: [
    { label: "Procedure", text: "Performs an action. CALL ShowScore(12) is a complete statement." },
    { label: "Function", text: "Returns one value. In Total ← Double(6) + 3, the value 12 replaces Double(6)." },
    { label: "Interface", text: "The caller needs the name, the parameters in order, their types and passing methods, and any return type." },
    { label: "Module", text: "A named part of a program with a specific task. It can be tested and reused separately." },
    { label: "Local variable", text: "Only the module that declares it can access it. Another module can use the same name independently." },
    { label: "Global variable", text: "Accessible across the program. A change in one module can affect the next module to read it." },
  ],
  model: { title: "A procedure performs an action", code: "PROCEDURE ShowScore(Points : INTEGER)\n   OUTPUT \"Score \", Points\nENDPROCEDURE\n\nPROCEDURE Welcome()\n   OUTPUT \"New game\"\nENDPROCEDURE\n\nCALL Welcome()\nCALL ShowScore(12)", note: "Welcome has no parameters. ShowScore takes one integer. Neither procedure supplies a value to an expression." },
  worked: {
    title: "Return a value for the next calculation",
    prompt: "Define Double to return twice its integer input. Use the result with an extra 5 points.",
    steps: [
      "State the parameter and result types in the header.",
      "Use RETURN for the value and OUTPUT for display."
    ],
    answer: "FUNCTION Double(N : INTEGER) RETURNS INTEGER\n   RETURN N * 2\nENDFUNCTION\nOUTPUT 5 + Double(3)"
  },
  comparison: { title: "How do you call the module?", rows: [
    { term: "Action", distinction: "Print a fixed greeting.", example: "CALL Welcome()" },
    { term: "Action with data", distinction: "Print the score supplied by the caller.", example: "CALL ShowScore(12)" },
    { term: "Calculation", distinction: "Use a returned value as part of a total.", example: "Total ← 5 + Double(3)" },
  ] },
  practice: {
    title: "Should this be a function?",
    prompt: "A game needs a Boolean result that says whether Score is at least 50. Define HasWon and use it in an IF statement.",
    cues: [
      "Choose the type needed by IF.",
      "Return the comparison itself."
    ],
    answer: "FUNCTION HasWon(Score : INTEGER) RETURNS BOOLEAN\n   RETURN Score >= 50\nENDFUNCTION\nIF HasWon(57) THEN\n   OUTPUT \"Winner\"\nENDIF"
  },
  pitfalls: [
    "RETURNS names a type in a function header. RETURN sends the actual result to the caller.",
    "Write CALL for a procedure. Put a function invocation in an expression.",
    "Execution leaves a function immediately at RETURN. Later statements on that path never run."
  ],
  examMethod: [
    "Identify whether the caller needs a value.",
    "Read the input types in the order given.",
    "Replace each function call with its result and finish the expression."
  ],
  papers: [
    {
      source: "9618/23 M/J 2025 · Q6(a)–(b), selected parts", marks: "4 MARKS",
      prompt: "State one difference between a procedure and a function. Write headers for Sub_Part1A, which receives integer R and performs an action, and Sub_Part2A, which takes real T and returns a Boolean.",
      cues: [{ label: "Header", text: "Which module needs RETURNS?" }],
      answer: { checks: ["Distinguish a procedure from a function by its return value.", "Match the parameter types and include the function return type."], code: "// A function returns one value. A procedure does not.\nPROCEDURE Sub_Part1A(R : INTEGER)\nFUNCTION Sub_Part2A(T : REAL) RETURNS BOOLEAN" },
    },
    {
      source: "9618/23 M/J 2025 · Q1(a)", marks: "5 MARKS",
      prompt: "A sports centre program uses modules with local variables. Give two reasons to use modules, one difference between local and global scope and two advantages of local variables.",
      cues: [{ label: "Modules", text: "Think about repeated tasks and testing." }, { label: "Scope", text: "Which code can change each variable?" }],
      answer: ["Modules can be reused and tested separately.", "A local variable is accessible only inside its module, while a global is available across the program.", "Local names can be reused elsewhere and accidental changes from other modules are prevented."],
    },
  ],
  retrieval: [
    "Why choose a procedure for ShowMenu?",
    "What does RETURN do?",
    "Can a function call be part of OUTPUT?"
  ],
  retrievalAnswers: [
    "The task is to display choices.",
    "It sends back a value and ends the function immediately.",
    "Yes. OUTPUT Double(4) displays the returned value 8."
  ],
  exit: [
    "Call the parameterless procedure Start.",
    "Which keyword specifies a function’s result type?",
    "If Triple(4) returns 12, evaluate 2 + Triple(4)."
  ],
  exitAnswers: [
    "CALL Start()",
    "RETURNS.",
    "14. Replace the call with 12."
  ],
  homework: {
    instructions: "Write complete headers with typed parameters. State a return type for each function.",
    sections: [
      { code: "A", title: "Read the interface", subtitle: "Find inputs and results", questions: [
        { prompt: "In FUNCTION Pass2(Count : INTEGER) RETURNS BOOLEAN, identify the function name, parameter and result type.", answer: ["Pass2 is the function name.", "Count is the parameter.", "BOOLEAN is the return type."], marks: 3, lines: 3, source: "9618/23 O/N 2025 Q1(b)(ii), with one extra label" },
        { prompt: "Explain why a function suits a price calculation and a procedure suits printing a receipt. Distinguish their calls.", answer: ["A function returns a price for use in an expression.", "A procedure performs the printing action.", "Invoke the procedure with CALL."], marks: 3, lines: 3 },
        { prompt: "Write calls to display a menu using procedure Menu() and store the result of function Double(6) in Score. Double returns twice its integer input. Give Score and explain whether the assignment displays it.", answer: { checks: ["Call the procedure directly.", "Store the function result in Score."], code: "CALL Menu()\nScore ← Double(6)\n// Score is 12. Assignment stores the result without displaying it." }, marks: 4, lines: 4 },
      ] },
      { code: "B", title: "Write the modules", subtitle: "Use RETURN or OUTPUT", questions: [
        { prompt: "Define ShowName to accept a string Name and display it. Call it with the text Ada.", answer: { checks: ["Declare the STRING parameter and output it in the procedure.", "Use CALL with the example argument."], code: "PROCEDURE ShowName(Name : STRING)\n   OUTPUT Name\nENDPROCEDURE\nCALL ShowName(\"Ada\")" }, marks: 3, lines: 4 },
        { prompt: "Write a function Square that returns the square of an integer. Output its result for 7.", answer: { checks: ["Accept an INTEGER and return an INTEGER.", "Return the square and output the result of the function call."], code: "FUNCTION Square(N : INTEGER) RETURNS INTEGER\n   RETURN N * N\nENDFUNCTION\nOUTPUT Square(7)" }, marks: 4, lines: 5 },
        { prompt: "Correct CALL Square(5) so it adds the result to Total. Give the new Total if it starts at 4 and explain the change.", answer: ["Total ← Total + Square(5).", "The function returns 25, so Total becomes 29.", "Function calls belong in expressions."], marks: 3, lines: 3 },
      ] },
      { code: "C", title: "Paper 2 and extra reading", subtitle: "The scope questions extend syllabus 11.3", questions: [
        { prompt: "Give one difference between procedures and functions. Write headers for Sub_Part1A, an action taking integer R, and Sub_Part2A, a Boolean function taking real T.", answer: { checks: ["Distinguish a procedure from a function by its return value.", "Match the parameter types and include the function return type."], code: "// A function returns a value. A procedure does not.\nPROCEDURE Sub_Part1A(R : INTEGER)\nFUNCTION Sub_Part2A(T : REAL) RETURNS BOOLEAN" }, marks: 4, lines: 4, source: "9618/23 M/J 2025 Q6(a)–(b), selected parts" },
        { prompt: "Beyond the syllabus. Give two benefits of modules, distinguish local and global variables and give two benefits of local variables.", answer: ["Modules support reuse and isolated testing.", "A local variable is visible only inside its module, while globals are program-wide.", "Local variables allow name reuse and avoid accidental changes from other modules."], marks: 5, lines: 5, source: "9618/23 M/J 2025 Q1(a)" },
        { prompt: "A function prints TRUE but has no RETURN statement. What must it add to send TRUE to its caller?", answer: "RETURN TRUE", marks: 1, lines: 2 },
      ] },
    ],
    challenge: { prompt: "Write a call to ShowScore that displays twice 7 plus 5, using Double and no temporary variable.", answer: "CALL ShowScore(Double(7) + 5) displays Score 19." },
  },
  sourceSummary: "Syllabus 11.3 · Coursebook Chapter 14, pp. 262–269 · Pseudocode Guide 2027–2029, pp. 22–24.",
  sourceDetail: "Adapted from 9618/23 M/J 2025 Q6(a) and two headers from Q6(b), plus 9618/23 O/N 2025 Q1(b)(ii). Optional pages 11 and 12 use 9618/23 M/J 2025 Q1(a) to extend the syllabus with scope and module benefits.",
} satisfies PaperTwoLessonSpec;

export default function Lesson55Page() { return <PaperTwoLesson spec={spec} />; }
