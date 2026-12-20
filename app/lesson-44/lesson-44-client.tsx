import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

const spec = {
  lessonNumber: "44",
  chapter: "9",
  chapterTitle: "Algorithm Design and Problem-solving",
  title: "Stepwise refinement",
  tagline: "Refine a task until a programmer can implement it without guessing the rules.",
  syllabus: "9.2",
  textbook: "TEXTBOOK CH.12 · pp.199–208",
  objectives: [
    "Refine a design into precise ordered steps.",
    "Translate a broad instruction into a decision with a testable boundary.",
    "Trace a refined solution and check its outputs.",
  ],
  starter: {
    prompt: "Could two people both follow “apply the discount” and produce different fares?",
    answer: "Yes. They need the qualifying distance, the percentage and the amount to which it applies.",
  },
  conceptTitle: "When is a step precise enough?",
  concepts: [
    { label: "Goal", text: "Say what must be achieved. Calculate the final fare for a journey." },
    { label: "Refinement", text: "Expand a broad step into more precise steps. Define the standard fare, test the distance and apply a discount." },
    { label: "Stopping point", text: "Stop when each instruction gives enough detail to write code without guessing a rule." },
    { label: "Decomposition", text: "Separate responsibilities such as pricing and printing receipts." },
    { label: "Selection", text: "Use a condition to decide whether an action is needed, such as writing a non-empty name." },
    { label: "Iteration", text: "Repeat a complete step for each item, including items that will be skipped." },
  ],
  model: {
    title: "How do the rows of a pyramid grow?",
    code: "1   Draw a centred pyramid\n1.1 Start with one star\n1.2 Print the row\n    a  Print the leading spaces\n    b  Print the stars\n    c  Move to a new line\n1.3 Add two stars to the row width\n1.4 Repeat until the last row is drawn",
    note: "For a base width of five, the star counts are 1, 3 and 5. The leading spaces are 2, 1 and 0. Once you know the counts, “print the row” has a precise meaning.",
  },
  worked: {
    title: "Make the discount rule testable",
    prompt: "A taxi charges 4 plus 2 per kilometre. Journeys over 20 km get 10% off the whole fare. What happens at 20 and 21 km?",
    steps: [
      "Calculate the standard fare first.",
      "Test whether distance exceeds 20.",
      "Only then reduce the whole fare by 10%.",
    ],
    answer: "20 km costs 44. The test is false. At 21 km, the standard fare is 46 and the discounted fare is 46 × 0.90 = 41.40.",
  },
  comparison: {
    title: "Which instruction is ready to program?",
    rows: [
      { term: "Calculate fare", distinction: "Missing the charging rule.", example: "Add the base fare to distance multiplied by the rate." },
      { term: "Discount long trips", distinction: "Missing the boundary and amount.", example: "For more than 20 km, multiply the fare by 0.90." },
      { term: "Show the result", distinction: "Missing the required output.", example: "Display the final fare to two decimal places." },
    ],
  },
  practice: {
    title: "Does the first blank end the list?",
    prompt: "A file contains Ari. Add the non-empty names from Mia, an empty string and Leo. Give ordered English steps that keep Ari and do not skip Leo.",
    cues: [
      "How do you retain the existing names?",
      "When should the position advance?",
    ],
    answer: "Open the file to append. Visit each of the three positions. Write the name on a new line only if it is non-empty. Move on even after an empty name. Close the file. The result is Ari, Mia, Leo on separate lines.",
  },
  pitfalls: [
    "State what the loop visits and how it finishes.",
    "Check each item before writing it. Advance the position even when the item is empty.",
    "Use ordinary English when asked for steps. Save formal statements for questions that request pseudocode.",
  ],
  examMethod: [
    "Underline the number of positions and output format.",
    "Mark the step that tests the content.",
    "Trace an empty item between two non-empty items.",
  ],
  papers: [
    {
      source: "9618/23 O/N 2025 · Q2(a)",
      marks: "6 MARKS",
      prompt: "A 1D array holds 65 strings. Append each non-empty string to an existing text file, one per line. Describe up to six steps in English. Do not write pseudocode.",
      cues: [
        { label: "Position", text: "Start at the first element." },
        { label: "Control", text: "Count elements visited, including blanks." },
      ],
      answer: ["1. Open the file to append.", "2. Set the index to the first position.", "3. Read the item at this index.", "4. If non-empty, write it on a new line.", "5. Advance and repeat from 3 until all 65 positions have been checked.", "6. Close the file."],
    },
    {
      source: "9618/23 O/N 2025 · Q2(b)",
      marks: "2 MARKS",
      prompt: "A loop visits 65 strings and appends only non-empty strings to a file. Identify another construct the algorithm uses and explain its role.",
      cues: [
        { label: "What decision is made?", text: "A blank item must be skipped." },
      ],
      answer: ["Selection tests whether each string is empty.", "Only non-empty strings are written.", "Sequence is also valid if you explain why the steps must happen in order."],
    },
  ],
  retrieval: [
    "Which task does abstraction solve?",
    "What does decomposition produce?",
    "What does an identifier table add?",
  ],
  retrievalAnswers: [
    "Choosing the essential data for a purpose.",
    "Smaller tasks that can become separate modules.",
    "A clear name, type and purpose for each data item.",
  ],
  exit: [
    "What is missing from “discount long trips”?",
    "Does a 20 km trip qualify?",
    "When should refinement stop?",
  ],
  exitAnswers: [
    "The distance threshold, rate and amount to discount.",
    "No. The condition is strictly greater than 20.",
    "When every step can be coded without inventing details.",
  ],
  homework: {
    instructions: "Use numbered English steps where requested. Make each condition and stopping rule explicit.",
    sections: [
      {
        code: "A",
        title: "Refine a task",
        subtitle: "Move from a goal to precise steps",
        questions: [
          {
            prompt: "Explain stepwise refinement and its purpose.",
            answer: ["Start with a broad solution.", "Repeatedly expand its steps into smaller instructions until they can be programmed."],
            marks: 3,
          },
          {
            prompt: "A pattern has centred rows of 1, 3 and 5 stars. State the leading spaces for each row, the increase in stars and the stopping rule.",
            answer: ["Use 2, 1 and 0 spaces.", "Add two stars per row.", "Stop after printing the five-star row."],
            marks: 3,
          },
          {
            prompt: "Refine “calculate the order total” for a list of items. Each has a unit price and a quantity.",
            answer: ["Set the total to zero.", "Visit each item.", "Multiply its unit price by its quantity and add the product to the total.", "Display the total after all items."],
            marks: 4,
          },
        ],
      },
      {
        code: "B",
        title: "Taxi fare",
        subtitle: "Base fare 4, then 2 per kilometre",
        questions: [
          {
            prompt: "A taxi charges 4 plus 2 per kilometre. Distances may be fractional. Give names and types for the distance, base fare, rate and final fare.",
            answer: ["DistanceKm REAL, BaseFare REAL, RatePerKm REAL and TotalFare REAL.", "Integers are also suitable for the two fixed whole-number prices in this example."],
            marks: 4,
          },
          {
            prompt: "Refine the calculation in English. A journey over 20 km receives a 10% discount on the whole fare.",
            answer: ["Input the distance.", "Add 4 to twice the distance.", "If the distance exceeds 20 km, multiply the result by 0.90.", "Display the final fare."],
            marks: 4,
            lines: 5,
          },
          { prompt: "Trace the final fares at 20 km and 21 km.", answer: ["At 20 km the fare stays 44.", "At 21 km the fare is 46 × 0.90 = 41.40."], marks: 2 },
        ],
      },
      {
        code: "C",
        title: "Paper 2 and practice",
        subtitle: "Array to file",
        questions: [
          {
            prompt: "A 1D array contains 65 strings. Append every non-empty string to an existing file on its own line. Give up to six English steps. Do not use pseudocode.",
            answer: ["1. Open the file to append.", "2. Start at position one.", "3. Read the current item.", "4. If non-empty, write it on a new line.", "5. Move on and repeat from step 3 until all 65 positions are checked.", "6. Close the file."],
            marks: 6,
            lines: 8,
            source: "9618/23 O/N 2025 Q2(a)",
          },
          {
            prompt: "Besides iteration, name one construct used in the algorithm above and explain its role.",
            answer: ["Selection tests whether the string is empty before writing it.", "Alternatively, sequence ensures the file opens before writing begins."],
            marks: 2,
            lines: 2,
            source: "9618/23 O/N 2025 Q2(b)",
          },
          {
            prompt: "The index advances only after a write. What goes wrong at an empty string? How should the step change?",
            answer: ["The loop remains at the empty string.", "Advance after checking each item, outside the decision."],
            marks: 2,
          },
        ],
      },
    ],
    challenge: {
      prompt: "For a centred pyramid of width 7, list the four pairs of leading spaces and stars. Give a general rule for the spaces in a row.",
      answer: ["The pairs are (3, 1), (2, 3), (1, 5) and (0, 7).", "Use (base width − stars in this row) ÷ 2."],
    },
  },
  sourceSummary: "Cambridge 9618 syllabus 2027–2029 section 9.2 · Coursebook Chapter 12 pp. 199–208 · Chapter 9 ZNotes · Paper 2 questions and mark schemes.",
  sourceDetail: "The pattern follows Coursebook Worked Example 12.10 on pp. 199–201. The taxi fare is a classroom example. Questions adapt 9618/23 O/N 2025 Q2(a)–(b). The original requests English steps. Formal text file handling follows in Lesson 49.",
} satisfies PaperTwoLessonSpec;

export default function Lesson44Client() {
  return <PaperTwoLesson spec={spec} />;
}
