import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("46", "Cambridge 9618 one-dimensional arrays and linear search with current pseudocode and Paper 2 practice.");

const spec = {
  lessonNumber: "46",
  chapter: "10",
  chapterTitle: "Data Types and Structures",
  title: "1D arrays and linear search",
  tagline: "How can a program find the first match without reading beyond the array?",
  syllabus: "10.2",
  textbook: "TEXTBOOK CH.13 · pp.212–215",
  objectives: [
    "Use index, lower bound and upper bound accurately.",
    "Declare, initialise, traverse and update a one-dimensional array.",
    "Select an array when many values share one type and purpose.",
    "Write and trace a linear search with a defined not-found result.",
  ],
  starter: { prompt: "How many elements are in ARRAY[4:12], and which indices are valid?", answer: "There are 12 − 4 + 1 = 9 elements. Valid indices are every integer from 4 through 12 inclusive." },
  conceptTitle: "Which indices can we use?",
  concepts: [
    { label: "Array", text: "All elements share one type. DECLARE Data : ARRAY[1:5] OF INTEGER creates five slots." },
    { label: "Index", text: "An integer that selects one element. Data[4] is the value at index 4." },
    { label: "Bounds", text: "Include the lower bound (first index) and upper bound (last index). Size = upper − lower + 1." },
    { label: "Traversal", text: "Visit each required element using its index." },
    { label: "Linear search", text: "Compare elements in sequence. To find the first match, stop when a comparison succeeds." },
    { label: "Missing value", text: "Return an index outside the valid range or a separate flag to signal failure." },
  ],
  model: {
    title: "Find the first match",
    code: "Index ← 1\nPosition ← 0\nWHILE Index <= 5 AND Position = 0\n   IF Data[Index] = Target THEN\n      Position ← Index\n   ENDIF\n   Index ← Index + 1\nENDWHILE\nOUTPUT Position",
    note: "Data[1:5] holds five integers. Target, Index and Position are integers. Position stays 0 if no value matches.",
  },
  worked: {
    title: "Search for 6",
    prompt: "Data holds 8, 3, 6, 1, 6 at indices 1 to 5. Which value is output?",
    steps: [
      "The first comparison tests 8 against 6. Position stays 0.",
      "The second comparison tests 3. Keep going.",
      "The third comparison succeeds. Set Position to 3.",
    ],
    answer: "Index moves to 4, but Position is no longer 0. The loop stops and outputs 3. The second 6 is never visited.",
  },
  comparison: {
    title: "Three ways to use one array",
    rows: [
      { term: "direct access", distinction: "known index selects one element", example: "Scores[7]" },
      { term: "full traversal", distinction: "every valid element is processed", example: "sum all 30 scores" },
      { term: "linear search", distinction: "stop on a match or after last index", example: "find first occurrence of a name" },
    ],
  },
  practice: {
    title: "Find the coldest hour",
    prompt: "Temperatures[1:24] stores hourly readings. Output the index of the first minimum. Use integer variables Best and Index.",
    cues: ["Start from a real measurement.", "Use < to keep the first index when temperatures tie."],
    answer: "Best ← 1\nFOR Index ← 2 TO 24\n   IF Temperatures[Index] < Temperatures[Best] THEN\n      Best ← Index\n   ENDIF\nNEXT Index\nOUTPUT Best",
  },
  pitfalls: [
    "In ARRAY[4:12] the first index is 4. The number of elements is 9.",
    "The condition must test the bound before the loop body reads Data[Index].",
    "A first-match search can stop early. A minimum search usually needs the whole array.",
  ],
  examMethod: [
    "Copy the declared bounds into the loop before writing its body.",
    "Initialise best-value searches from a real array element and preserve its index.",
    "For a search, show comparison, update/advance, termination and found/not-found output.",
  ],
  papers: [
    {
      source: "9618/23 O/N 2023 · Q2(b–c)",
      marks: "4 MARKS",
      prompt: "Explain two benefits of using one array for 30 integers. Redeclare Data for 120 values that may contain fractions.",
      cues: [
        { label: "Storage", text: "How many identifiers are needed?" },
        { label: "Traversal", text: "How can one loop visit every value?" },
      ],
      answer: { checks: ["One identifier stores all the values.", "A loop can process them by index, simplifying the algorithm.", "Declare one array with the required bounds and element type."], code: "DECLARE Data : ARRAY[1:120] OF REAL" },
    },
    {
      source: "9618/21 O/N 2022 · Q3",
      marks: "5 MARKS",
      prompt: "Data holds 200 unique integers. Describe how to output the largest value. Use words only.",
      cues: [
        { label: "Start", text: "What if every value is negative?" },
        { label: "Finish", text: "When is the largest value certain?" },
      ],
      answer: ["Create an integer maximum and copy the first element into it.", "Loop over indices 2 to 200.", "Compare each value with the maximum and replace it when the value is larger.", "Output the maximum after the loop."],
    },
  ],
  retrieval: ["Why can an array hold records?", "How many elements are in ARRAY[0:7]?", "How does the five-element search avoid Data[6]?"],
  exit: ["Declare 40 real readings.", "Which indices are valid in ARRAY[5:9]?", "How can a search report failure in that array?"],
  homework: {
    instructions: "Write current pseudocode with inclusive bounds. For every search, show initialisation, safe termination and both outcomes.",
    sections: [
      {
        code: "A",
        title: "Array foundations",
        subtitle: "",
        questions: [
          { prompt: "For ARRAY[-2:6], state both bounds and the size.", answer: ["Lower bound → −2", "Upper bound → 6", "Number of elements → 6 − (−2) + 1 = 9"], marks: 3, lines: 3 },
          { prompt: "Declare Ages for 25 integers, indexed from 1. Store 16 in the fifth element.", answer: { checks: ["Select the bounds 1 to 25 and type INTEGER.", "Assign 16 to element 5."], code: "DECLARE Ages : ARRAY[1:25] OF INTEGER\nAges[5] ← 16" }, marks: 3, lines: 2 },
          {
            prompt: "Assume Ages is filled. Count entries of at least 18 and output the result. I and Count are integers.",
            answer: { checks: ["Initialise the count and visit all 25 ages.", "Increment only for values of at least 18 and output the final count."], code: "Count ← 0\nFOR I ← 1 TO 25\n   IF Ages[I] >= 18 THEN\n      Count ← Count + 1\n   ENDIF\nNEXT I\nOUTPUT Count" },
            marks: 4,
            lines: 7,
          },
        ],
      },
      {
        code: "B",
        title: "Linear search",
        subtitle: "",
        questions: [
          { prompt: "Data[1:5] holds 8, 3, 6, 1, 6. List the indices tested to find the first 6.", answer: ["Visit indices 1, 2 and 3 in order.", "Stop at the first match."], marks: 3, lines: 2 },
          {
            prompt: "A search advances I until Data[I] equals Target. Explain the risk if Target is absent.",
            answer: ["Every comparison fails.", "I reaches 6.", "Reading Data[6] is out of bounds and may cause a run-time error."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Write a loop to find the first Target in Codes[1:50]. I starts at 1 and Position at 0. Leave Position at 0 if absent.",
            answer: { checks: ["Stay within the array and stop once Position has changed.", "Record the first matching index and advance the search on a miss."], code: "WHILE I <= 50 AND Position = 0\n   IF Codes[I] = Target THEN\n      Position ← I\n   ENDIF\n   I ← I + 1\nENDWHILE" },
            marks: 4,
            lines: 6,
          },
        ],
      },
      {
        code: "C",
        title: "Array design",
        subtitle: "Paper 2 practice",
        questions: [
          {
            prompt: "Explain two advantages of an array over 30 separate variables. Declare Data for 120 decimal values.",
            answer: { checks: ["One identifier groups related values.", "A loop can visit them by index.", "Declare one array with the required bounds and element type."], code: "DECLARE Data : ARRAY[1:120] OF REAL" },
            marks: 4,
            lines: 4,
            source: "9618/23 O/N 2023 Q2(b–c)",
          },
          {
            prompt: "Describe in words how to output the largest of 200 unique integers in Data[1:200].",
            answer: ["Set an integer maximum to the first element.", "Loop over indices 2 to 200.", "Compare each value with the maximum and replace it if larger.", "Output the maximum after the loop."],
            marks: 5,
            lines: 5,
            source: "9618/21 O/N 2022 Q3",
          },
          { prompt: "Why could starting the maximum at 0 give an incorrect answer?", answer: "An all-negative array would leave 0 as the result.", marks: 1, lines: 2 },
        ],
      },
    ],
    challenge: {
      prompt: "Modify a linear search so it counts every occurrence rather than stopping at the first.",
      answer: ["Initialise Count to 0, traverse the complete valid range and increment Count whenever the current element equals Target.", "Do not use Found to stop early."],
    },
  },
  sourceSummary: "Syllabus 10.2 · Coursebook Chapter 13, pp.212–215 · Cambridge 9618 Pseudocode Guide 2027–2029.",
  sourceDetail: "Worked Example 13.03 on p. 214 introduces linear search. The classroom trace uses five values and a result of 0 for a missing target. Practice adapts 9618/23 O/N 2023 Q2(b–c) and 9618/21 O/N 2022 Q3. Other tasks are classroom examples.",
  exitAnswers: ["DECLARE Readings : ARRAY[1:40] OF REAL", "5, 6, 7, 8 and 9.", "Return 0 because 0 lies outside 5 to 9."],
  retrievalAnswers: ["Every element has the same record type.", "Eight. Include both endpoints.", "The test Index <= 5 fails before the body runs."],
} satisfies PaperTwoLessonSpec;

export default function Lesson46Page() { return <PaperTwoLesson spec={spec} />; }
