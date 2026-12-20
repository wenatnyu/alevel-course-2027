import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("45", "Cambridge 9618 data types and records with current 2027 pseudocode and cited Paper 2 practice.");

const spec = {
  lessonNumber: "45",
  chapter: "10",
  chapterTitle: "Data Types and Structures",
  title: "Data types and records",
  tagline: "A book has a title, a page count and a price. Which values belong together?",
  syllabus: "10.1",
  textbook: "TEXTBOOK CH.13 · pp.210–211",
  objectives: [
    "Select and use INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE.",
    "Explain why a record stores related fields of different types under one identifier.",
    "Define a record using current TYPE, DECLARE and ENDTYPE syntax.",
    "Declare a record variable and read or update fields with dot notation.",
  ],
  starter: { prompt: "Which types suit 27, 27.5, 'Y', \"Yes\", TRUE and the date 09/09/2026?", answer: "In order, use INTEGER, REAL, CHAR, STRING, BOOLEAN and DATE. The date uses day/month/year." },
  conceptTitle: "Choose a type for each value",
  concepts: [
    { label: "INTEGER or REAL", text: "Use INTEGER for whole counts. REAL allows a fractional part, such as 2.5 hours." },
    { label: "CHAR or STRING", text: "'A' is a single character. \"A\" is a one-character string. The empty string is \"\"." },
    { label: "BOOLEAN or DATE", text: "Use BOOLEAN for a true/false condition and DATE for a calendar date." },
    { label: "Record", text: "One identifier groups related fields, which may have different data types." },
    { label: "Field", text: "A named part of a record. Book.Price selects one field of one book." },
    { label: "Type and variable", text: "BookRecord describes the fields. Book is a variable of that type." },
  ],
  model: {
    title: "One book, four different fields",
    code: "TYPE BookRecord\n   DECLARE Title : STRING\n   DECLARE Pages : INTEGER\n   DECLARE Price : REAL\n   DECLARE InStock : BOOLEAN\nENDTYPE\nDECLARE Book : BookRecord\nBook.Price ← 8.50\nOUTPUT Book.Price",
    note: "The 2027 guide uses DECLARE inside TYPE. The dot selects a field. This code stores and outputs the price of one book.",
  },
  worked: {
    title: "How should a loan be stored?",
    prompt: "A loan has an ID such as 0047, a due date and a returned flag. Choose the fields and record a return.",
    steps: ["Preserve both leading zeros in the ID.", "Store the due date as a calendar date.", "Use a Boolean for the two possible states."],
    answer: "TYPE LoanRecord\n   DECLARE ID : STRING\n   DECLARE Due : DATE\n   DECLARE Returned : BOOLEAN\nENDTYPE\nDECLARE Loan : LoanRecord\nLoan.Returned ← TRUE",
  },
  comparison: {
    title: "What must the program do with the value?",
    rows: [
      { term: "Code", distinction: "Keep the leading zeros", example: "STRING stores \"0047\"" },
      { term: "Count", distinction: "Count the books returned", example: "INTEGER stores 47" },
      { term: "Flag", distinction: "Test whether a book is available", example: "BOOLEAN stores TRUE" },
    ],
  },
  practice: {
    title: "Read one field and change another",
    prompt: "Book has a title, page count, price and stock flag. Output its title, then increase its price by 2.50.",
    cues: ["Select each field using the record variable.", "Read the old price on the right of the arrow."],
    answer: "OUTPUT Book.Title\nBook.Price ← Book.Price + 2.50",
  },
  pitfalls: [
    "A book code such as 0047 needs its leading zeros. An integer stores only 47.",
    "Start each field with DECLARE. End the type definition with ENDTYPE.",
    "Declare a variable of the new type before assigning values to its fields.",
  ],
  examMethod: [
    "Underline the possible values and required operations before choosing a type.",
    "Explain how a record groups fields of different types under one identifier.",
    "Check each field declaration and the dot in each field access.",
  ],
  papers: [
    {
      source: "9618/23 O/N 2023 · Q1(a)",
      marks: "4 MARKS",
      prompt: "Give the result type of each expression in order. A / B, the date 27/10/2023, \"A / B\" and P AND Q. Assume non-zero B and Boolean flags P and Q.",
      cues: [
        { label: "Syntax", text: "Check the quotation marks." },
        { label: "Operator", text: "Which operation returns a truth value?" },
      ],
      answer: ["REAL, DATE, STRING, BOOLEAN.", "Division gives a real result.", "The quoted expression is text, so it is never evaluated."],
    },
    {
      source: "9618/21 M/J 2021 · Q1(c)",
      marks: "3 MARKS",
      prompt: "A program stores each student’s name as text and test score as a whole number. Suggest and justify one structure for a student.",
      cues: [
        { label: "Group", text: "Which fields describe one student?" },
        { label: "Type", text: "Can their types differ?" },
      ],
      answer: ["Use a record.", "It combines a STRING and an INTEGER under one identifier."],
    },
  ],
  retrieval: ["Why store a phone number as text?", "What does TYPE define?", "How could we store 30 books?"],
  exit: ["Which type suits a price of 12.50?", "Declare a field for the number of pages.", "Output the price stored in Book."],
  homework: {
    instructions: "Use current 2027–2029 pseudocode. Show the value domain behind every type choice and include DECLARE inside each record definition.",
    sections: [
      {
        code: "A",
        title: "Choosing types",
        subtitle: "",
        questions: [
          {
            prompt: "Choose types for a seat count, a mean time in seconds and a paid flag.",
            answer: ["INTEGER stores a count.", "REAL allows fractional seconds.", "BOOLEAN stores paid or unpaid."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "A school stores the ID \"00417\". Select a type and give two reasons.",
            answer: ["STRING preserves the leading zeros.", "The ID identifies a student and requires no arithmetic."],
            marks: 3,
            lines: 3,
          },
          { prompt: "Give an example of each type, in order. CHAR, STRING, BOOLEAN, DATE.", answer: ["CHAR → 'Y'", "STRING → \"Yes\"", "BOOLEAN → TRUE", "DATE → 09/09/2026 (day/month/year)"], marks: 4, lines: 4 },
        ],
      },
      {
        code: "B",
        title: "Records",
        subtitle: "",
        questions: [
          {
            prompt: "Explain why a record suits one employee’s ID, name and pay.",
            answer: ["The three fields describe one employee.", "Their types can differ.", "One identifier groups them."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Define EmployeeRecord with a text ID, a name and a salary that may contain a fraction.",
            answer: { checks: ["Define both text fields and the real salary field inside the record.", "Use ENDTYPE to finish the type."], code: "TYPE EmployeeRecord\n   DECLARE ID : STRING\n   DECLARE Name : STRING\n   DECLARE Salary : REAL\nENDTYPE" },
            marks: 4,
            lines: 5,
          },
          {
            prompt: "Declare Employee of that type. Input its name and set its salary to 2500.00.",
            answer: { checks: ["Declare an EmployeeRecord variable.", "Qualify the name and salary with the record variable."], code: "DECLARE Employee : EmployeeRecord\nINPUT Employee.Name\nEmployee.Salary ← 2500.00" },
            marks: 3,
            lines: 3,
          },
        ],
      },
      {
        code: "C",
        title: "Types in context",
        subtitle: "Paper 2 practice",
        questions: [
          {
            prompt: "Give the types of X / Y, the date 27/10/2023, \"X / Y\" and Flag1 AND Flag2. All expressions are valid.",
            answer: ["X / Y → REAL", "27/10/2023 → DATE", "\"X / Y\" → STRING", "Flag1 AND Flag2 → BOOLEAN"],
            marks: 4,
            lines: 4,
            source: "9618/23 O/N 2023 Q1(a)",
          },
          {
            prompt: "A student has a text name and an integer score. Name and justify a structure to store both.",
            answer: ["A record groups fields under one identifier.", "The fields may have different types."],
            marks: 3,
            lines: 3,
            source: "9618/21 M/J 2021 Q1(c)",
          },
          {
            prompt: "Declare Result of type StudentRecord, input its Score and output the same field.",
            answer: { checks: ["Declare a StudentRecord variable.", "Input and output the same qualified Score field."], code: "DECLARE Result : StudentRecord\nINPUT Result.Score\nOUTPUT Result.Score" },
            marks: 3,
            lines: 3,
          },
        ],
      },
    ],
    challenge: { prompt: "BookRecord already exists. Declare 30 books and set the first title to Orbit.", answer: "DECLARE Books : ARRAY[1:30] OF BookRecord\nBooks[1].Title ← \"Orbit\"" },
  },
  sourceSummary: "Syllabus 10.1 · Coursebook Chapter 13, pp.210–211 · Cambridge 9618 Pseudocode Guide 2027–2029.",
  sourceDetail: "Record syntax follows Pseudocode Guide pp. 13–14. The coursebook uses older field declarations. Practice adapts 9618/23 O/N 2023 Q1(a) and 9618/21 M/J 2021 Q1(c). Other tasks are classroom examples.",
  exitAnswers: ["REAL allows a fractional part.", "DECLARE Pages : INTEGER", "OUTPUT Book.Price"],
  retrievalAnswers: [
    "A leading zero or a plus sign must survive.",
    "The fields and types shared by every record of this type.",
    "Declare an array with 30 elements of type BookRecord.",
  ],
} satisfies PaperTwoLessonSpec;

export default function Lesson45Page() { return <PaperTwoLesson spec={spec} />; }
