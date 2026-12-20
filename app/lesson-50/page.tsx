import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("50", "Cambridge 9618 abstract data types, stacks and queues with diagram manipulation and Paper 2 practice.");

const spec = {
  lessonNumber: "50",
  chapter: "10",
  chapterTitle: "Data Types and Structures",
  title: "Stacks and queues",
  tagline: "Who goes first when the same three items enter two different structures?",
  syllabus: "10.4",
  textbook: "TEXTBOOK CH.13 · pp.227–229",
  objectives: [
    "Define an abstract data type as data plus permitted operations.",
    "Explain, trace and justify stack LIFO operations.",
    "Explain, trace and justify queue FIFO operations.",
    "Describe array, pointer/count and circular-queue implementations.",
  ],
  starter: {
    prompt: "Undo history and a ticket line both remove an item. Why do they require different ADTs?",
    answer: "Undo removes the most recently added action, so a LIFO stack fits. A ticket line serves the earliest arrival first, so a FIFO queue fits.",
  },
  conceptTitle: "Which item comes out first?",
  concepts: [
    { label: "ADT", text: "A collection of data together with the operations allowed on it." },
    { label: "Stack · LIFO", text: "Push and pop at the top. The last item added comes out first." },
    { label: "Queue · FIFO", text: "Enqueue at the rear and dequeue at the front. The first item added comes out first." },
    { label: "Full or empty", text: "Guards prevent insertion beyond capacity and removal when no item exists." },
    { label: "Pointer and count", text: "Implementation variables record valid positions and the number of stored elements." },
    { label: "Circular queue", text: "Front/rear wrap to the first array index so freed cells can be reused." },
  ],
  model: {
    title: "What do the pointers mean?",
    code: "Stack · Top points to the last item\nIndex     1   2   3   4   5\nData      A   B   C   –   –\nTop = 3      Count = 3\n\nQueue · Rear points to the last item\nIndex     1   2   3   4   5\nData      D   –   –   B   C\nFront = 4    Rear = 1    Count = 3",
    note: "Pop returns C. Dequeue returns B. The queue then contains C and D because the next index after 5 is 1.",
  },
  worked: {
    title: "Trace two removals",
    prompt: "Start with empty structures. Add A, add B, remove one item, add C and remove one item.",
    steps: [
      "After the first two additions, B is on top and A is at the front.",
      "The first removal takes B from the stack and A from the queue.",
      "C becomes the new stack top and the new queue rear.",
    ],
    answer: "The second removal takes C from the stack and B from the queue. The stack retains A. The queue retains C.",
  },
  comparison: {
    title: "Which item must come out first?",
    rows: [
      { term: "stack", distinction: "last in, first out", example: "undo, backtracking, call history" },
      { term: "queue", distinction: "first in, first out", example: "print jobs, customers, messages" },
      { term: "circular queue", distinction: "FIFO plus array-space reuse", example: "fixed-size streaming buffer" },
    ],
  },
  practice: {
    title: "Where does the next item go?",
    prompt: "A circular queue uses slots 1 to 5. A is at the front in slot 5. B is at the rear in slot 1. Enqueue X, then dequeue once.",
    cues: ["Rear identifies the last item added.", "Wrap after slot 5."],
    answer: "Enqueue X in slot 2 and increase Count to 3. Dequeue A from slot 5. Front wraps to 1 and Count returns to 2. B and X remain.",
  },
  pitfalls: [
    "Explain which item must come out first in this situation. State why LIFO or FIFO meets that need.",
    "Read the pointer definition. A stack pointer may identify the top item or the next free slot.",
    "For 2027 AS, describe operations and array representations. Writing ADT pseudocode is outside this requirement.",
  ],
  examMethod: [
    "Draw the initial array, pointers and count before applying operations.",
    "For every add/remove, record returned value, changed pointer and changed count.",
    "For a choice question, name the ADT, state LIFO/FIFO and link that order to the context.",
  ],
  papers: [
    {
      source: "9618/22 O/N 2024 · Q3(a)",
      marks: "3 MARKS",
      prompt: "A stack grows from slot 1 to 60. SP points to the next free slot. OnStack counts occupied slots. Give the initial values and explain why the array cells need no initial values.",
      cues: [
        { label: "Empty", text: "Which slot receives the first push?" },
        { label: "Access", text: "When is a pop permitted?" },
      ],
      answer: ["SP = 1 and OnStack = 0.", "A pop cannot access an unused slot.", "A push writes a new value before the slot can be read."],
    },
    {
      source: "9618/23 O/N 2023 · Q3(a)",
      marks: "3 MARKS",
      prompt: "An eight-slot queue holds D3, D4, D1, D2, D5 from front to rear. Put D3 at index 2. Give the occupied slots, FrontOfQueue and EndOfQueue. The latter points to the last item.",
      cues: [
        { label: "Order", text: "Fill consecutive positions." },
        { label: "Ends", text: "Locate the first and last items." },
      ],
      answer: ["Slots 2 to 6 contain D3, D4, D1, D2 and D5 respectively.", "FrontOfQueue = 2, EndOfQueue = 6."],
    },
  ],
  retrieval: ["How does an ADT differ from an array implementation?", "Which ADT suits print jobs served by arrival time?", "How can you edit the top item of a stack?"],
  exit: ["What does LIFO mean?", "What does FIFO mean?", "A queue can hold five items. When is it full?"],
  homework: {
    instructions: "State the pointer convention before every trace. Describe the operations in words or diagrams. You do not need ADT pseudocode.",
    sections: [
      {
        code: "A",
        title: "Choosing an ADT",
        subtitle: "",
        questions: [
          {
            prompt: "Define an abstract data type and name one operation for a stack.",
            answer: ["An ADT specifies a collection of data together with permitted operations.", "Push adds to a stack."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Explain why a text editor uses a stack for Undo.",
            answer: ["Each action is pushed onto the top.", "Undo pops the latest action first.", "Earlier actions remain for later undo operations."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Why use a queue for print jobs served by arrival time? State where both operations happen.",
            answer: ["Jobs join at the rear and leave at the front.", "This gives FIFO order, so a later job cannot overtake an earlier one."],
            marks: 4,
            lines: 4,
          },
        ],
      },
      {
        code: "B",
        title: "Trace the operations",
        subtitle: "",
        questions: [
          {
            prompt: "The stack is A, B, C with C on top. Pop, push D, pop. Give both returned items and the final stack.",
            answer: ["First pop returns C.", "The second returns D.", "A and B remain, with B on top."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "A queue holds A, B, C from front to rear. Dequeue, enqueue D, dequeue. Give both outputs and the final queue.",
            answer: ["A leaves first, then B.", "C is at the front and D is at the rear."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "A circular queue has slots 1 to 5. C and D occupy slots 4 and 5. Rear is the last occupied index. Enqueue E. Give the position, Front, Rear and Count.",
            answer: ["E wraps into slot 1.", "Front = 4, Rear = 1, Count = 3."],
            marks: 4,
            lines: 4,
          },
        ],
      },
      {
        code: "C",
        title: "Pointer conventions",
        subtitle: "Paper 2 practice",
        questions: [
          {
            prompt: "A stack grows from slot 1 to 60. SP indicates the next free position. Give the initial SP and OnStack count, then explain why the cells need no initial values.",
            answer: ["SP = 1 and OnStack = 0.", "Unused cells cannot be popped.", "Each cell is written by a push before it can be read."],
            marks: 3,
            lines: 3,
            source: "9618/22 O/N 2024 Q3(a)",
          },
          {
            prompt: "Slots 1 to 8 hold a queue. Starting in slot 2, store D3, D4, D1, D2, D5 in order. Give the slot contents and the first and last occupied indices.",
            answer: ["Slots 2 to 6 hold D3, D4, D1, D2 and D5.", "FrontOfQueue = 2.", "EndOfQueue = 6."],
            marks: 3,
            lines: 3,
            source: "9618/23 O/N 2023 Q3(a)",
          },
          {
            prompt: "The queue is circular. Explain how to add one item when the rear currently points to the last occupied slot.",
            answer: ["Check Count is below 8.", "Advance the rear and wrap 9 to 1.", "Store the item at the new rear.", "Increase Count by one."],
            marks: 4,
            lines: 4,
            source: "9618/23 O/N 2023 Q3(b)",
          },
        ],
      },
    ],
    challenge: {
      prompt: "A circular queue has five slots. Front points to the next item to remove. Rear points to the next free slot. If the indices coincide, how can Count distinguish a full queue from an empty one?",
      answer: ["Count is 0 when empty and 5 when full.", "This question uses a next-free rear pointer."],
    },
  },
  sourceSummary: "Syllabus 10.4 · Coursebook Chapter 13, pp.227–229 · Cambridge 9618 Pseudocode Guide 2027–2029.",
  sourceDetail: "The stack and queue traces use occupied positions unless the question specifies a next-free pointer. Syllabus 10.4 requires descriptions and operations without writing ADT algorithms. Practice adapts 9618/22 O/N 2024 Q3(a) and 9618/23 O/N 2023 Q3(a–b). Other tasks are classroom examples.",
  exitAnswers: ["Last in, first out.", "First in, first out.", "When Count equals 5."],
  retrievalAnswers: [
    "An ADT defines data and operations. An array supplies storage.",
    "A FIFO queue serves the earliest job first.",
    "Pop the top item and push its corrected value. The items below it stay in order.",
  ],
} satisfies PaperTwoLessonSpec;

export default function Lesson50Page() { return <PaperTwoLesson spec={spec} />; }
