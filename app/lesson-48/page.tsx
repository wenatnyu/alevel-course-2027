import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("48", "Cambridge 9618 two-dimensional arrays and arrays of records with current pseudocode and Paper 2 practice.");

const spec = {
  lessonNumber: "48",
  chapter: "10",
  chapterTitle: "Data Types and Structures",
  title: "2D arrays and arrays of records",
  tagline: "A seat needs a row and a column. How would you find the score of one player?",
  syllabus: "10.2",
  textbook: "TEXTBOOK CH.13 · pp.218–225",
  objectives: [
    "Select a 2D array for rectangular row-and-column data.",
    "Declare and access a 2D array using two inclusive index ranges.",
    "Process every cell with correctly nested loops.",
    "Declare and traverse an array whose elements are records.",
  ],
  starter: {
    prompt: "A cinema has 12 rows and 20 seats per row. What array shape and how many elements are required?",
    answer: "A 12 × 20 two-dimensional array, for example ARRAY[1:12,1:20], stores 240 elements of one declared type.",
  },
  conceptTitle: "Locate a value by row and column",
  concepts: [
    { label: "Row index", text: "In Seats[4,11], the first index selects row 4." },
    { label: "Column index", text: "The second index selects a position within that row." },
    { label: "Cell", text: "One element addressed by both indices, such as Seats[4,11]." },
    { label: "Nested loops", text: "The inner loop visits every column for each value of the outer row loop." },
    { label: "Array of records", text: "Every indexed element has the same record type and contains all its fields." },
    { label: "Field access", text: "Players[I].Score combines array indexing with record dot notation." },
  ],
  model: {
    title: "Give every cell an initial value",
    code: "DECLARE Grid : ARRAY[1:3,1:3] OF INTEGER\nDECLARE Row : INTEGER\nDECLARE Col : INTEGER\nFOR Row ← 1 TO 3\n   FOR Col ← 1 TO 3\n      Grid[Row, Col] ← 0\n   NEXT Col\nNEXT Row",
    note: "For each row, the column counter starts again at 1. Nine cells receive 0. The demonstration later uses a filled grid.",
  },
  worked: {
    title: "Which cell holds the highest score?",
    prompt: "A grid contains 3, 1, 7 in row 1 and 4, 8, 5 in row 2. Trace the largest value so far.",
    steps: ["Start with the value of Grid[1,1], which is 3.", "Row 1 raises the maximum to 7.", "Row 2 starts with 4. Its next value is 8."],
    answer: "Grid[2,2] holds 8. The final 5 does not replace it. The algorithm checks all six cells before giving its answer.",
  },
  comparison: {
    title: "Which structure fits these values?",
    rows: [
      { term: "1D array", distinction: "one index through a sequence", example: "30 daily temperatures" },
      { term: "2D array", distinction: "two indices through a grid", example: "marks by student and test" },
      { term: "array of records", distinction: "many entities, each with mixed fields", example: "Results[I].ID and Results[I].Mark" },
    ],
  },
  practice: {
    title: "Read a field from each record",
    prompt: "Results[1:30] contains records with a text ID and an integer Mark. Output the ID of each student who scored at least 60.",
    cues: ["Use the same index for both fields.", "The threshold includes 60."],
    answer: "FOR I ← 1 TO 30\n   IF Results[I].Mark >= 60 THEN\n      OUTPUT Results[I].ID\n   ENDIF\nNEXT I",
  },
  pitfalls: [
    "Use one pair of brackets with both indices, as in Grid[2,3].",
    "Use different counters for the two loops. NEXT Col comes before NEXT Row.",
    "For an array of records, choose the element first. Results[I].Mark reads its Mark field.",
  ],
  examMethod: [
    "For each dimension, state both bounds.",
    "Write the outer header, inner header, cell operation, NEXT inner and NEXT outer in that order.",
    "For a record array, write the index in brackets before the dot and field name.",
  ],
  papers: [
    {
      source: "9618/22 O/N 2024 · Q2(b)(i)",
      marks: "2 MARKS",
      prompt: "CardNumber must store 100 cards. Column 1 holds the original number as text, and column 2 holds the masked version. Declare the array.",
      cues: [
        { label: "Dimensions", text: "How many rows per card?" },
        { label: "Type", text: "Which type can also store asterisks?" },
      ],
      answer: { checks: ["Declare CardNumber with 100 rows and two columns, indexed from 1.", "Use STRING as the element type."], code: "DECLARE CardNumber : ARRAY[1:100,1:2] OF STRING" },
    },
    {
      source: "9618/22 O/N 2024 · Q8(a)",
      marks: "3 MARKS",
      prompt: "Character[1:45] holds records. Player = 0 means available. For an existing index I, assign the character to player 3 only if it is available and its Role is Builder.",
      cues: [
        { label: "Conditions", text: "Both requirements must hold." },
        { label: "Update", text: "Which field identifies the owner?" },
      ],
      answer: { checks: ["Test availability and the Builder role on the same record.", "Make the required change only inside that branch."], code: "IF Character[I].Player = 0 AND Character[I].Role = \"Builder\" THEN\n   Character[I].Player ← 3\nENDIF" },
    },
  ],
  retrieval: ["Compare Board[2,3] with Player[2].Score.", "Why multiply rows by columns?", "How could we store a weekly timetable?"],
  exit: ["Declare an 8 × 6 Boolean grid.", "Give its loop headers, rows first.", "Read the price of the ninth product."],
  homework: {
    instructions: "Write both indices in one bracket pair. Use separate loop counters for rows and columns.",
    sections: [
      {
        code: "A",
        title: "Grid operations",
        subtitle: "",
        questions: [
          { prompt: "Declare a 7 × 5 INTEGER array A with indices starting at 1. Assign 9 to row 2, column 4.", answer: { checks: ["Declare both dimensions in the correct order with integer elements.", "Use both indices in the assignment."], code: "DECLARE A : ARRAY[1:7,1:5] OF INTEGER\nA[2,4] ← 9" }, marks: 3, lines: 2 },
          { prompt: "Calculate the number of cells in ARRAY[3:8,0:4]. Show the two dimensions.", answer: ["8 − 3 + 1 = 6 rows.", "4 − 0 + 1 = 5 columns.", "There are 30 cells."], marks: 3, lines: 3 },
          {
            prompt: "Use nested loops to set every cell of Grid[1:10,1:12] to FALSE. Counters R and C are declared.",
            answer: { checks: ["Visit every row and every column with nested loops.", "Set each Boolean cell to FALSE."], code: "FOR R ← 1 TO 10\n   FOR C ← 1 TO 12\n      Grid[R,C] ← FALSE\n   NEXT C\nNEXT R" },
            marks: 4,
            lines: 5,
          },
        ],
      },
      {
        code: "B",
        title: "Records",
        subtitle: "",
        questions: [
          { prompt: "Why is a weekly grid of subject names suitable for a 2D array?", answer: ["Day and period provide two indices.", "Every cell stores a string."], marks: 2, lines: 2 },
          {
            prompt: "Define ResultRecord with a text ID and integer Mark. Declare 200 Results.",
            answer: { checks: ["Define the record with a text ID and an integer Mark.", "Use the record type as the element type of the array."], code: "TYPE ResultRecord\n   DECLARE ID : STRING\n   DECLARE Mark : INTEGER\nENDTYPE\nDECLARE Results : ARRAY[1:200] OF ResultRecord" },
            marks: 4,
            lines: 5,
          },
          {
            prompt: "Use I to loop through Results and output each ID whose Mark is at least 60.",
            answer: { checks: ["Visit all 200 records and test the Mark field.", "Output the ID only when the mark is at least 60."], code: "FOR I ← 1 TO 200\n   IF Results[I].Mark >= 60 THEN\n      OUTPUT Results[I].ID\n   ENDIF\nNEXT I" },
            marks: 4,
            lines: 5,
          },
        ],
      },
      {
        code: "C",
        title: "Paper 2 applications",
        subtitle: "Paper 2 practice",
        questions: [
          {
            prompt: "Declare CardNumber with 100 rows. Each row stores the original and masked card numbers as strings.",
            answer: { checks: ["Declare CardNumber with 100 rows and two columns, indexed from 1.", "Use STRING as the element type."], code: "DECLARE CardNumber : ARRAY[1:100,1:2] OF STRING" },
            marks: 2,
            lines: 2,
            source: "9618/22 O/N 2024 Q2(b)(i)",
          },
          {
            prompt: "Character[1:45] contains records with Player, Role and Name. Player 0 means free. Output every available Builder’s name.",
            answer: { checks: ["Test availability and the Builder role on the same record.", "Make the required change only inside that branch."], code: "FOR I ← 1 TO 45\n   IF Character[I].Player = 0 AND Character[I].Role = \"Builder\" THEN\n      OUTPUT Character[I].Name\n   ENDIF\nNEXT I" },
            marks: 4,
            lines: 6,
            source: "9618/22 O/N 2024 Q8(a)",
          },
          {
            prompt: "Instead, assign only the first available Builder to player 3. Explain how to stop and how to report failure.",
            answer: ["Start with a false flag.", "On a match, set Player to 3, set the flag to true and stop the search.", "After the scan, report unavailability if the flag is still false."],
            marks: 4,
            lines: 5,
            source: "9618/22 O/N 2024 Q8(a)",
          },
        ],
      },
    ],
    challenge: {
      prompt: "Explain how to traverse a 2D array stored with non-1 lower bounds.",
      answer: ["Use each dimension’s declared bounds for its loop.", "The cell remains Grid[Row,Col]."],
    },
  },
  sourceSummary: "Syllabus 10.2 · Coursebook Chapter 13, pp.218–225 · Cambridge 9618 Pseudocode Guide 2027–2029.",
  sourceDetail: "Worked Example 13.04 on p. 219 models nested loops. The character task isolates the condition and assignment with classroom marks. Practice adapts 9618/22 O/N 2024 Q2(b)(i) and 9618/22 O/N 2024 Q8(a). Other tasks are classroom examples.",
  exitAnswers: ["DECLARE Grid : ARRAY[1:8,1:6] OF BOOLEAN", "FOR Row ← 1 TO 8 and FOR Col ← 1 TO 6.", "OUTPUT Product[9].Price"],
  retrievalAnswers: [
    "One selects a grid cell and the other a field in a record.",
    "Each row contains the same number of columns.",
    "Use a 2D STRING array indexed by day and period.",
  ],
} satisfies PaperTwoLessonSpec;

export default function Lesson48Page() { return <PaperTwoLesson spec={spec} />; }
