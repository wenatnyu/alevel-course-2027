import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "16",
  chapter: "15",
  chapterTitle: "Hardware and Virtual Machines",
  title: "Karnaugh maps and Chapter 15 review",
  tagline: "Use neighbouring cells to simplify a circuit and check the result.",
  syllabus: "15.2",
  textbook: "TEXTBOOK CH.18–19 · pp.340–362",
  objectives: [
    "Transfer a truth table or minterms to a Gray-coded map.",
    "Find large rectangular groups, including wrap-around and overlap.",
    "Read a simplified sum of products and verify it.",
  ],
  starter: {
    prompt: "Why do 00 and 10 sit next to each other across the edges of a Karnaugh map?",
    answer: "They differ in just one bit. The left and right edges touch, so a group can cross the boundary.",
  },
  conceptTitle: "What makes a useful group?",
  concepts: [
    { label: "Gray code", text: "The labels 00, 01, 11, 10 change one bit at a time. The last and first labels also differ by one bit." },
    { label: "Group", text: "Cover 1s with rectangles of 1, 2, 4, 8 or 16 cells. Use large groups and cover every 1 without including a 0." },
    {
      label: "Product term",
      text: "Keep the inputs that stay constant throughout a group. Write a constant 0 as a complemented input. Drop changing inputs.",
    },
    {
      label: "Wrap-around",
      text: "The left and right edges meet. On four-row maps the top and bottom meet too. Diagonal cells alone are never neighbours.",
    },
    { label: "Overlap", text: "A 1 can belong to several groups if this permits larger groups or simpler coverage. Avoid unnecessary groups." },
    {
      label: "Sum of products",
      text: "OR the product terms for the chosen groups. The map makes cancellations visible and can reduce the number of gates.",
    },
  ],
  model: {
    title: "Match a truth-table row to its cell",
    code: "A occupies the rows. BC columns are 00, 01, 11, 10. Only ABC = 000, 010, 011, 110 and 111 have output 1.",
    note: "Start with ABC = 010. A = 0 selects the top row. BC = 10 selects the last column. Moving to its left neighbour changes only C.",
    caption: "A occupies the rows. BC columns are 00, 01, 11, 10. Only ABC = 000, 010, 011, 110 and 111 have output 1.",
  },
  worked: {
    title: "Which variables survive?",
    prompt: "The top row reads 1 0 1 1 and the bottom row 0 0 1 1. Rows are A = 0, 1. Columns are BC = 00, 01, 11, 10.",
    steps: [
      "The four right-hand 1s share B = 1. A and C change.",
      "The remaining top-left 1 pairs with the top-right 1.",
      "Across that pair A = 0 and C = 0. B changes.",
    ],
    answer: "X = B + A′·C′. The top-right cell belongs to both groups. The pair wraps across the edge.",
  },
  comparison: {
    title: "Test a group before writing its term",
    rows: [
      {
        term: "Size",
        distinction: "A group of 2 removes one variable. A group of 4 removes two.",
        example: "A four-cell group on a four-input map leaves two literals.",
      },
      {
        term: "Shape",
        distinction: "The sides must follow rows and columns, including wrap-around.",
        example: "Three in a line or an L shape cannot form one group.",
      },
      {
        term: "Coverage",
        distinction: "Every 1 needs a group. A shared 1 can help cover two regions.",
        example: "An isolated 1 stays as a one-cell group.",
      },
    ],
  },
  practice: {
    title: "Try a four-variable map",
    prompt: "AB labels rows, CD labels columns. Both use 00, 01, 11, 10. Only the four corner cells are 1. Give the simplest expression and explain the grouping.",
    cues: [
      "Imagine joining the top and bottom, then the two side edges.",
      "Which bit is unchanged between 00 and 10?",
    ],
    answer: "One four-cell group wraps in both directions. A and C change. B and D stay 0. The result is B′·D′.",
  },
  pitfalls: [
    "Use the axis order printed on this question. Some papers place AB across the top.",
    "A group of six is illegal. Two overlapping groups of four may cover six cells.",
    "If the question asks for a sum of products, stop before factoring the OR expression.",
  ],
  examMethod: [
    "Place the 1s and fill every other cell with 0.",
    "Draw the fewest useful loops without including a 0.",
    "Write one product per loop. Check a covered row and a zero row.",
  ],
  papers: [
    {
      source: "9618/32 M/J 2024 · Q6(c)",
      marks: "5 MARKS",
      prompt: "X = 1 for ABC = 000, 010, 011, 100, 110 and 111 only. Draw the map with A down and BC across, circle the groups and give the simplified sum of products.",
      cues: [
        { label: "Rows", text: "Place three 1s in each row." },
        { label: "Grouping", text: "Can two groups of four overlap?" },
      ],
      answer: ["The right block gives B.", "Both outer columns give C′.", "So X = B + C′."],
    },
    {
      source: "9618/31 M/J 2023 · Q7(a–d)",
      marks: "7 MARKS",
      prompt: "Z = 1 for ABCD = 0000, 0001, 0100, 0101, 1100 and 1101 only. Put CD down and AB across. Draw the groups, write the simplified sum of products, then factor it.",
      cues: [
        { label: "Order", text: "AB runs across the page in this question." },
        { label: "Overlap", text: "The middle column of 1s can serve both groups." },
      ],
      answer: ["Z = A′·C′ + B·C′.", "Factoring C′ gives C′·(A′ + B)."],
    },
  ],
  exit: [
    "How many cells are in a four-input map?",
    "Can a diagonal pair form a group?",
    "What is the benefit of a larger group?",
  ],
  exitAnswers: [
    "Sixteen, one per input combination.",
    "No. A diagonal move changes two inputs.",
    "More variables change and disappear, shortening the product term.",
  ],
  retrieval: [
    "A pipeline has five stages. When does instruction 3 finish with no stalls?",
    "One controller operates on distinct pixels. Which architecture is this?",
    "Why can an SR latch keep a bit while a half adder cannot?",
  ],
  retrievalAnswers: [
    "Cycle 7 if I1 enters in cycle 1. The first finishes in cycle 5.",
    "SIMD. One instruction operates on multiple data streams.",
    "The latch uses feedback to retain its state. An adder’s outputs depend only on its current inputs.",
  ],
  homework: {
    instructions: "Label axes and groups clearly. Use a prime for NOT, a dot for AND and + for OR.",
    sections: [
      {
        code: "A",
        title: "Build a three-variable map",
        subtitle: "Use A down and BC across.",
        questions: [
          {
            marks: 2,
            prompt: "Give a valid order for the four BC columns and explain why it is used.",
            answer: ["00, 01, 11, 10.", "Neighbours differ in one bit, including the two ends."],
          },
          {
            marks: 5,
            workspace: "map-abc",
            prompt: "X = 1 only for ABC = 000, 001, 100, 101, 110, 111. Draw the map, circle the groups and give a simplified sum of products.",
            answer: ["The rows are 1100 and 1111.", "The left block gives B′.", "The whole lower row gives A.", "X = A + B′."],
            source: "9618/31 M/J 2024 Q6(c)",
          },
          {
            marks: 3,
            prompt: "A student groups all six 1s together. Explain the error and why sharing cells is allowed.",
            answer: ["Six is not a power of two.", "A common 1 may be used in both groups, allowing two legal groups of four to cover every 1."],
          },
        ],
      },
      {
        code: "B",
        title: "Four variables",
        subtitle: "Use rows AB and columns CD unless told otherwise.",
        questions: [
          {
            marks: 4,
            workspace: "map-abcd",
            prompt: "Rows AB and columns CD both use 00, 01, 11, 10. Only the four corners contain a 1. Draw and group the map. Give the product.",
            answer: ["One group joins all four corners using both wrap-around directions.", "B and D stay 0.", "The result is B′·D′."],
            lines: 5,
          },
          {
            marks: 3,
            prompt: "Only row AB = 11 contains 1s. All four cells in that row are 1. Simplify and explain your result.",
            answer: ["A and B remain 1.", "Both C and D change across the row.", "The output is A·B."],
          },
          {
            marks: 3,
            prompt: "Give one benefit of a K-map and explain how a group of four reduces a four-input product.",
            answer: ["Grouping makes adjacent terms visible.", "Two variables change within a four-cell group and drop out.", "The product needs only two literals."],
          },
        ],
      },
      {
        code: "C",
        title: "Chapter 15 review",
        subtitle: "Check the axis order before drawing.",
        questions: [
          {
            marks: 7,
            workspace: "map-cdab",
            prompt: "Z is 1 only on ABCD rows 0000, 0001, 0100, 0101, 1100 and 1101. Put CD down and AB across. Draw the map and loops. Give a simplified sum of products and a factored expression.",
            answer: ["The top two rows each read 1110.", "The last two are 0000.", "The overlapping groups give A′·C′ + B·C′ = C′·(A′ + B)."],
            source: "9618/31 M/J 2023 Q7(a–d)",
            lines: 8,
          },
          {
            marks: 3,
            prompt: "Explain why a VM can help test a logic simulator and why simulator speed might differ from the original computer.",
            answer: ["A compatible guest can run the simulator while isolating many faults from the host.", "Extra software and shared processor time can distort speed."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "What if all 16 cells are 1? Describe the group and simplify the output.",
      answer: ["Group the entire map.", "No variable is fixed.", "The output is the constant 1."],
    },
  },
  sourceSummary: "Syllabus 15.2 · Coursebook Chapters 18–19, pp.340–362 · Paper 3",
  sourceDetail: "Coursebook pp.360–362 introduce maps. Chapter review also uses pp.340–359. The exercises list the original 1-rows instead of printed minterms. M/J 2023 variant 31 Q7 places AB across the top. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson16Client() {
  return <PaperThreeLesson spec={spec} />;
}
