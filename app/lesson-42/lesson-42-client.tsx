import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

const spec = {
  lessonNumber: "42",
  chapter: "9",
  chapterTitle: "Algorithm Design and Problem-solving",
  title: "Designing an algorithm",
  tagline: "Turn the inputs and outputs of a problem into named variables and ordered steps.",
  syllabus: "9.2",
  textbook: "TEXTBOOK CH.12 · pp.180–184, 187",
  objectives: [
    "Describe a solution as a sequence of defined steps.",
    "Select descriptive identifiers and record their types and roles.",
    "Write input, processing and output in pseudocode.",
  ],
  starter: {
    prompt: "A notebook costs 2.50. What does the till need to know before it can show the cost?",
    answer: "It needs the quantity. Multiply that input by the fixed price and display the result.",
  },
  conceptTitle: "How does input become output?",
  concepts: [
    { label: "Input", text: "A value supplied to the algorithm, such as the number of notebooks." },
    { label: "Process", text: "An operation on the data. Multiply the quantity by the unit price." },
    { label: "Output", text: "The result sent to the user, such as the cost of the order." },
    { label: "Identifier", text: "A name for a variable, constant or routine. Use Quantity rather than a vague name such as Thing." },
    { label: "Identifier table", text: "List each name, data type and purpose so another programmer can understand what it represents." },
    { label: "Assignment", text: "Evaluate the expression on the right of ← and store the value in the variable on the left." },
  ],
  model: {
    title: "From the problem to five lines",
    code: "DECLARE Quantity : INTEGER\nDECLARE Cost : REAL\nINPUT Quantity\nCost ← Quantity * 2.50\nOUTPUT Cost",
    note: "An algorithm gives a sequence of defined steps to solve a problem. For three notebooks, Quantity holds 3 and Cost becomes 7.50.",
  },
  worked: {
    title: "Which names can we use?",
    prompt: "A pupil suggests 2Sales, Total Sales, INPUT and TotalSales. Choose a valid name for the daily sales total.",
    steps: [
      "Start with a letter.",
      "Use letters, digits and underscores only.",
      "Avoid keywords. Choose a name that describes the value.",
    ],
    answer: "TotalSales is valid. The others start with a digit, contain a space or use a keyword. TotalSales and Totalsales refer to the same identifier.",
  },
  comparison: {
    title: "What does each name represent?",
    rows: [
      { term: "Quantity", distinction: "INTEGER counts whole items.", example: "3 notebooks" },
      { term: "UnitPrice", distinction: "REAL allows a fraction.", example: "2.50 per notebook" },
      { term: "InStock", distinction: "BOOLEAN records a yes or no answer.", example: "TRUE when an item is available" },
    ],
  },
  practice: {
    title: "A distance converter",
    prompt: "For this model, one mile equals 1.61 km. Input a distance in miles and output the distance in kilometres. Use descriptive identifiers.",
    cues: [
      "Can the input have a fractional part?",
      "Which result belongs on the left of ←?",
    ],
    answer: "DECLARE Miles : REAL\nDECLARE Kilometres : REAL\nINPUT Miles\nKilometres ← Miles * 1.61\nOUTPUT Kilometres",
  },
  pitfalls: [
    "An identifier names a value. The type states what it can hold. The purpose explains why it is needed.",
    "Store a stock code such as 0047 as text when its leading zeros matter.",
    "An assignment updates a variable. Output displays a value to the user.",
  ],
  examMethod: [
    "List the required outputs first.",
    "Work back to each input and its type.",
    "Test the steps using a small order.",
  ],
  papers: [
    {
      source: "9618/21 M/J 2025 · Q1(a)",
      marks: "4 MARKS",
      prompt: "Choose a variable name and type for each stock item detail.\nCategory       \"Fruit\"\nDate sold      20/02/2025\nCost           12.67\nIn stock       TRUE",
      cues: [
        { label: "Look at the values", text: "Which one can contain a fraction?" },
        { label: "Name each value", text: "Use the meaning of the data." },
      ],
      answer: "Category      STRING\nDateSold      DATE\nItemCost      REAL\nItemInStock   BOOLEAN",
    },
    {
      source: "9618/21 M/J 2025 · Q1(b)",
      marks: "5 MARKS",
      prompt: "For each extract, identify every assignment, selection or iteration present.\nA  Result ← CalculateTotal()\nB  WHILE IsClosed\nC  REPEAT\n      INPUT Value\n   UNTIL Sales[4] > Value\nD  IF Sales[Current] <= 150 THEN\n      Discount ← TRUE\n   ENDIF\nE  CASE OF Option",
      cues: [
        { label: "Rows C and D", text: "Consider the statement inside the block too." },
      ],
      answer: ["A → Assignment. [1]", "B → Iteration. [1]", "C → Assignment and iteration, as INPUT stores a value each time. [1]", "D → Selection and assignment. [1]", "E → Selection. [1]"],
    },
  ],
  retrieval: [
    "Does the name Total declare its type?",
    "What does INPUT Quantity do?",
    "Why might Mean need to be REAL?",
  ],
  retrievalAnswers: [
    "No. Specify the type in a declaration.",
    "It reads and stores a value in Quantity.",
    "Dividing an integer total by an integer count can give a fractional result.",
  ],
  exit: [
    "Why can’t a price always be an INTEGER?",
    "Is 2ndCost a valid identifier?",
    "What does OUTPUT Cost change?",
  ],
  exitAnswers: [
    "A price can have a fractional part.",
    "No. It starts with a digit. Use SecondCost.",
    "It displays the value. The stored cost stays the same.",
  ],
  homework: {
    instructions: "Give descriptive names. Show types and the steps in their execution order.",
    sections: [
      {
        code: "A",
        title: "Names and values",
        subtitle: "Choose a name and type",
        questions: [
          { prompt: "Define an algorithm.", answer: ["The steps are clearly defined and ordered.", "Following them solves the problem."], marks: 2 },
          {
            prompt: "Explain why 7Days, Days Left and INPUT are unsuitable identifiers. Give one valid alternative for the first name.",
            answer: ["7Days starts with a digit.", "Days Left contains a space.", "INPUT is a keyword.", "Use DaysInWeek."],
            marks: 4,
          },
          {
            prompt: "A rectangle can have fractional dimensions. Make an identifier table for its length, width and area. Give each name, type and purpose.",
            answer: ["Length → REAL input for the length. [1]", "Width → REAL input for the width. [1]", "Area → REAL output holding the product. [1]", "Clearly separate inputs from the result. [1]"],
            marks: 4,
            lines: 5,
          },
        ],
      },
      {
        code: "B",
        title: "Design a conversion",
        subtitle: "Use F = C × 1.8 + 32",
        questions: [
          {
            prompt: "Identify the input, processing and output when converting Celsius to Fahrenheit using F = C × 1.8 + 32.",
            answer: ["Input the Celsius temperature.", "Multiply it by 1.8 and add 32.", "Output the Fahrenheit result."],
            marks: 3,
          },
          {
            prompt: "Write pseudocode for the same conversion, including declarations.",
            answer: { checks: ["Declare the two real variables and read Celsius.", "Apply the conversion before displaying the Fahrenheit value."], code: "DECLARE Celsius : REAL\nDECLARE Fahrenheit : REAL\nINPUT Celsius\nFahrenheit ← Celsius * 1.8 + 32\nOUTPUT Fahrenheit" },
            marks: 5,
            lines: 5,
          },
          { prompt: "Trace the conversion for 0 and 25 degrees Celsius.", answer: ["0 °C → 32.0 °F", "25 °C → 77.0 °F"], marks: 2 },
        ],
      },
      {
        code: "C",
        title: "Paper 2 and practice",
        subtitle: "Stock control",
        questions: [
          {
            prompt: "Give a variable name and type for each example. The category is \"Fruit\", sale date 20/02/2025, item cost 12.67 and availability TRUE.",
            answer: ["Category → STRING [1]", "DateSold → DATE [1]", "ItemCost → REAL [1]", "ItemInStock → BOOLEAN [1]"],
            marks: 4,
            lines: 4,
            source: "9618/21 M/J 2025 Q1(a)",
          },
          {
            prompt: "For A–E, list all that apply in each extract. Choose from assignment, selection and iteration.\nA  Result ← CalculateTotal()\nB  WHILE IsClosed\nC  REPEAT\n      INPUT Value\n   UNTIL Sales[4] > Value\nD  IF Sales[Current] <= 150 THEN\n      Discount ← TRUE\n   ENDIF\nE  CASE OF Option",
            answer: ["A → Assignment. [1]", "B → Iteration. [1]", "C → Assignment and iteration, as INPUT stores a value each time. [1]", "D → Selection and assignment. [1]", "E → Selection. [1]"],
            marks: 5,
            lines: 5,
            source: "9618/21 M/J 2025 Q1(b)",
          },
          {
            prompt: "Why can A store a result even though no number is written in the statement?",
            answer: "CalculateTotal() returns a value that is assigned to Result.",
            marks: 1,
            lines: 2,
          },
        ],
      },
    ],
    challenge: {
      prompt: "Three tests have integer marks. Write pseudocode to output their mean. Give an example for which the answer is fractional.",
      answer: "DECLARE A : INTEGER\nDECLARE B : INTEGER\nDECLARE C : INTEGER\nDECLARE Mean : REAL\nINPUT A\nINPUT B\nINPUT C\nMean ← (A + B + C) / 3\nOUTPUT Mean\n// 2, 3 and 3 give 8 / 3.",
    },
  },
  sourceSummary: "Cambridge 9618 syllabus 2027–2029 section 9.2 · Coursebook Chapter 12 pp. 180–184, 187 · Chapter 9 ZNotes · Paper 2 questions and mark schemes.",
  sourceDetail: "The input, process and output model follows Coursebook Figure 12.03. The distance task develops the example on p. 187. Identifier rules follow the 2027–2029 Pseudocode Guide p. 7. Paper 2 practice adapts 9618/21 M/J 2025 Q1(a)–(b), including the mark scheme’s treatment of INPUT.",
} satisfies PaperTwoLessonSpec;

export default function Lesson42Client() {
  return <PaperTwoLesson spec={spec} />;
}
