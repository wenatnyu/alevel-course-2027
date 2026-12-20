import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "20",
  chapter: "16",
  chapterTitle: "System Software",
  title: "Translation software, grammar and RPN",
  tagline: "Follow source code through an interpreter or compiler, then evaluate an expression.",
  syllabus: "16.2",
  textbook: "TEXTBOOK CH.20 · pp.375–382",
  objectives: [
    "Explain interpretation and the compiler stages of lexical analysis, syntax analysis, code generation and optimisation.",
    "Read syntax diagrams and write equivalent Backus–Naur Form (BNF) rules.",
    "Convert expressions to and from Reverse Polish Notation (RPN) and trace a stack.",
  ],
  starter: {
    prompt: "An interpreter stops at line 4. Has it saved an executable file?",
    answer: "No complete executable is needed. It runs the first three statements, then reports the error on line 4.",
  },
  conceptTitle: "How does a translator read a program?",
  concepts: [
    { label: "Interpreter", text: "It checks and runs one statement at a time. An error stops execution. Each run repeats the translation." },
    { label: "Lexical analysis", text: "The lexer turns characters into tokens, ignores comments and unnecessary spaces, and records identifiers in a symbol table." },
    { label: "Syntax analysis", text: "The parser checks token order against grammar rules. It can build a parse tree or report a missing operand." },
    { label: "Code generation", text: "A compiler converts an intermediate representation into target instructions. For example, a subtraction may require loading two operands before subtracting." },
    { label: "Optimisation", text: "Reduce time or memory use while preserving results. A compiler can replace the fixed expression 2 + 3 with 5, saving an addition at run time." },
    { label: "RPN evaluation", text: "An operator follows its operands. Scan left to right. Push each value. For a binary operator pop right, then left. Push the result of left op right." },
  ],
  model: {
    title: "From a syntax diagram to Backus–Naur Form",
    code: "<digit> ::= 0 | 1\n<code>  ::= P <digit>\n          | P <digit> <digit>",
    caption: "Each route starts with P and one digit. A branch allows a second digit. Each digit is 0 or 1.",
    note: "P0 skips the upper branch. P10 takes it. In BNF, ::= means “is defined as” and | separates alternatives.",
  },
  worked: {
    title: "Put each operator after its operands",
    prompt: "In Reverse Polish Notation (RPN), the operator comes last. Convert 8 − (2 + 3), then trace the stack with its top at the right.",
    steps: [
      "Write the bracketed expression as 2 3 +.",
      "Place 8 before it and subtraction after it.",
      "Push numbers. At each operator pop right, then left.",
    ],
    answer: "8 2 3 + −\n8       [8]\n2       [8, 2]\n3       [8, 2, 3]\n+       [8, 5]\n−       [3]    8 − 5",
  },
  comparison: {
    title: "How would a compiler handle X ← 2 + 3?",
    rows: [
      { term: "Lexical analysis", distinction: "Which tokens occur?", example: "Identifier X, assignment, integer 2, addition, integer 3." },
      { term: "Syntax analysis", distinction: "Do the tokens fit an assignment rule?", example: "The expression has two operands. X ← 2 + would fail." },
      { term: "Generation and optimisation", distinction: "Which instructions do we need?", example: "Generate code to store a value in X. Computing 5 at compile time saves a run-time addition." },
    ],
  },
  practice: {
    title: "What if the diagram allows a loop?",
    prompt: "A code now starts with P followed by one or more binary digits. The path can loop back for another digit. Write BNF rules for a digit, a string of digits and a code. Test P, P101 and P2.",
    cues: [
      "Use | to separate the two possible digits.",
      "Allow one digit as the stopping case.",
      "Use the rule’s own name to repeat.",
    ],
    answer: "Only P101 is valid.\n<digit> ::= 0 | 1\n<bits> ::= <digit> | <digit><bits>\n<code> ::= P<bits>",
  },
  pitfalls: [
    "A lexer recognises a token. A parser checks where it can occur. A valid + token can still appear in an invalid position.",
    "A loop in a syntax diagram allows repetition. A bypass makes a part optional.",
    "For subtraction and division, the first value popped is the right operand. Keep earlier stack entries.",
  ],
  examMethod: [
    "Follow one complete path or one rule expansion at a time.",
    "Group the infix expression before moving operators.",
    "Show every push and every result. The final stack must contain one value.",
  ],
  papers: [
    {
      source: "9618/32 M/J 2025 · Q8",
      marks: "4 MARKS",
      prompt: "Explain the work of lexical analysis during compilation. Use Total ← Count + 1 to illustrate one of your points.",
      cues: [
        { label: "Input", text: "What can the lexer discard?" },
        { label: "Output", text: "What does it give the parser? Where are names recorded?" },
      ],
      answer: ["It removes unnecessary spaces and comments, splits characters into tokens and classifies them.", "Count is an identifier and 1 is an integer literal.", "The lexer records identifiers in a symbol table and passes the token stream to the parser."],
    },
    {
      source: "9618/31 O/N 2023 · Q9(a)(i–ii)",
      marks: "6 MARKS",
      prompt: "Convert 5 2 − 5 4 + × 9 / to infix. Show the stack after every token as you evaluate the RPN expression.",
      cues: [
        { label: "Grouping", text: "Rebuild a pair of operands at each operator." },
        { label: "Trace", text: "Keep the first difference below the next two operands." },
      ],
      answer: "(5 − 2) × (5 + 4) / 9\n5  [5]       2  [5, 2]\n−  [3]       5  [3, 5]\n4  [3, 5, 4] +  [3, 9]\n×  [27]      9  [27, 9]\n/  [3]",
    },
  ],
  exit: [
    "Does an interpreter need to save a complete executable?",
    "Which stage checks a valid sequence of tokens?",
    "What does 12 3 / evaluate to?",
  ],
  exitAnswers: [
    "No. It can check and execute each statement as it goes.",
    "Syntax analysis checks the sequence against the grammar.",
    "4. Pop 3 first, then 12, and evaluate 12 / 3.",
  ],
  retrieval: [
    "One core, two ready processes. Who chooses which one runs?",
    "Why might dispatch follow a timer interrupt?",
    "A page loaded first was just accessed again. Is it still first to go under FIFO and LRU?",
  ],
  retrievalAnswers: [
    "The low-level scheduler selects one. The dispatcher gives it the CPU.",
    "An expired slice can return the current process to ready, giving another a turn.",
    "FIFO still removes it first. LRU keeps it if another page was used less recently.",
  ],
  homework: {
    instructions: "Use ::= for BNF rules. Show stack contents from bottom to top, with the top at the right.",
    sections: [
      {
        code: "A", title: "Translation", subtitle: "Identify the stage and its output.",
        questions: [
          {
            marks: 4,
            prompt: "Describe how an interpreter executes a program. Include what happens when it finds an error.",
            answer: ["It translates one statement at a time, executes a valid statement immediately and saves no complete executable.", "On an error it stops and reports the problem.", "Repeated statements may need interpreting again."],
            source: "9618/31 M/J 2025 Q6",
          },
          {
            marks: 4,
            prompt: "Name two compilation stages besides lexical and syntax analysis. Outline the purpose of syntax analysis.",
            answer: ["Code generation and optimisation.", "Syntax analysis checks the token stream against grammar rules and reports syntax errors.", "It can produce a parse tree."],
            source: "9618/32 O/N 2022 Q2(a–b)",
          },
          {
            marks: 2,
            prompt: "Explain one change that optimisation can make and its intended benefit.",
            answer: ["The compiler can simplify a constant expression or remove redundant instructions.", "This can reduce execution time or storage without changing the program’s result."],
            source: "9618/33 O/N 2025 Q7(a)",
          },
        ],
      },
      {
        code: "B", title: "Grammar and evaluation", subtitle: "Check each alternative and every operation.",
        questions: [
          {
            marks: 3,
            prompt: "A name starts with a letter, then any number of letters or digits. Explain why 9K fails. Write a BNF rule for an operator chosen from +, −, *, / and ^. Give a valid name at least four characters long.",
            answer: { checks: ["9K starts with a digit.", "A valid example is AC768.", "Include all five operators as alternatives in a single production."], code: "<operator> ::= + | − | * | / | ^" },
            source: "9618/32 M/J 2025 Q9(a,b,d)",
          },
          {
            marks: 3,
            prompt: "Write ((6 + 12) / (16 − 10)) * 18 in RPN.",
            answer: ["Convert each bracketed expression first. The operands are 6 12 + and 16 10 −.", "Divide, then multiply by 18. The complete RPN is 6 12 + 16 10 − / 18 *."],
            source: "9618/33 O/N 2025 Q7(b)",
          },
          {
            marks: 4,
            prompt: "Trace the stack after every token of c a / b d − * b +, where a = 3, b = 16, c = 9 and d = 6.",
            answer: ["Push c and a → [9] → [9, 3].", "Divide → [3]. Push b and d → [3, 16] → [3, 16, 6].", "Subtract → [3, 10]. Multiply → [30].", "Push b → [30, 16]. Add → [46]."],
            source: "9618/32 O/N 2025 Q8(c)",
          },
        ],
      },
      {
        code: "C", title: "Design and trace", subtitle: "Show how each representation encodes a rule.",
        questions: [
          {
            marks: 3, lines: 5, workspace: "grammar",
            prompt: "Draw a syntax diagram for a variable, then =, then a variable followed by one or more operator–variable pairs.",
            answer: ["Use the path variable → = → variable → operator → variable → exit.", "Add a return arrow after the last variable to just before the operator.", "The first pair is compulsory."],
            source: "9618/32 M/J 2025 Q9(c)",
          },
          {
            marks: 3,
            prompt: "Convert a b − c + c a − * d / to an infix expression. Use brackets to preserve the order.",
            answer: ["Form (a − b) + c and (c − a) separately.", "Multiply the two results and divide by d. The expression is ((a − b) + c) * (c − a) / d."],
            source: "9618/32 O/N 2025 Q8(b)",
          },
          {
            marks: 4,
            prompt: "A ticket begins with A or B, then one or more digits from 1 and 2. Define it in BNF using <letter>, <digit>, <digits> and <ticket>.",
            answer: { checks: ["Define both sets of terminals.", "Require one digit and allow recursion for more.", "Start each ticket with exactly one letter."], code: "<letter> ::= A | B\n<digit> ::= 1 | 2\n<digits> ::= <digit> | <digit><digits>\n<ticket> ::= <letter><digits>" },
          },
        ],
      },
    ],
    challenge: {
      prompt: "Compare 8 2 3 + − with 8 2 − 3 +. Why do the same numbers and operators give different answers?",
      answer: ["The first is 8 − (2 + 3) = 3.", "The second is (8 − 2) + 3 = 9.", "Each operator acts on the two values available at its position."],
    },
  },
  sourceSummary: "Syllabus 16.2 · Coursebook Chapter 20, pp.375–382 · Paper 3",
  sourceDetail: "Figures 20.07–20.10 and Worked Examples 20.01–20.03 link translation, grammar and stack evaluation. The interpreter follows the Paper 3 teaching model. The P-code grammar is a classroom example. Unattributed tasks are original.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson20Client() {
  return <PaperThreeLesson spec={spec} />;
}
