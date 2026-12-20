import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("51", "Cambridge 9618 linked lists, array implementation and complete Chapter 10 review with Paper 2 practice.");

const spec = {
  lessonNumber: "51",
  chapter: "10",
  chapterTitle: "Data Types and Structures",
  title: "Linked lists and the free list",
  tagline: "How can you insert a name between two others without moving either one?",
  syllabus: "10.4",
  textbook: "TEXTBOOK CH.13 · pp.229–238",
  objectives: [
    "Explain node, link, head/start, null and free-list pointers.",
    "Distinguish logical list order from physical array order.",
    "Trace traversal by following links until null.",
    "Describe insertion, editing and deletion by rewiring an array implementation.",
  ],
  starter: {
    prompt: "Array slots hold C, A, B physically. Links are A→B→C→null. In what order is the list traversed?",
    answer: "A, B, C. Begin at the head and follow the links, even when their indices decrease.",
  },
  conceptTitle: "Follow the links between nodes",
  concepts: [
    { label: "Node", text: "A data item and a link to the next node." },
    { label: "Head pointer", text: "The index of the first active node. In an empty list the head holds the null value." },
    { label: "Null pointer", text: "A special value outside the index range that means there is no node to follow." },
    { label: "Free list", text: "Unused slots form a second chain. FreePointer identifies its first node." },
    { label: "Traversal", text: "Start at the head. Read a node and follow its stored link. Stop at null." },
    { label: "Insertion", text: "Take a free node and change links to place it in the required order." },
  ],
  model: {
    title: "Follow the indices, starting at 1",
    code: "Index    Data     Next\n  1      Mina       4\n  2      Chen      −1\n  3      Free       5\n  4      Ayo        2\n  5      Free      −1\n\nHeadPointer = 1\nFreePointer = 3",
    note: "The active chain is 1 → 4 → 2 → −1. The free chain is 3 → 5 → −1. Both stop at −1 because valid indices are 1 to 5.",
  },
  worked: {
    title: "Insert Bea after Mina",
    prompt: "The active chain is 1 → 4 → 2 and the free chain is 3 → 5. Insert Bea in slot 3.",
    steps: ["Take node 3. Save its old link by moving FreePointer to 5.", "Store Bea at 3 and point node 3 to node 4.", "Change Mina’s link at index 1 to point to 3."],
    answer: "The active order is Mina → Bea → Ayo → Chen. Only node 5 remains free.",
  },
  comparison: {
    title: "Which values need to change?",
    rows: [
      { term: "Edit", distinction: "Replace an unsorted list’s data value.", example: "Keep every pointer unchanged." },
      { term: "Insert", distinction: "Use a free node and link it into the active chain.", example: "Advance the free pointer." },
      { term: "Delete", distinction: "Link around the removed node.", example: "Return its slot to the free chain." },
    ],
  },
  practice: {
    title: "Remove node 4",
    prompt: "The active chain is 1 → 3 → 4 → 2 → −1. Only node 5 is free. Delete 4, then state both chains.",
    cues: ["Which node points to 4?", "Where will the old free chain begin after the change?"],
    answer: "Node 3 now points to 2. Node 4 points to 5 and becomes the first free slot. Active chain 1 → 3 → 2 → −1. Free chain 4 → 5 → −1.",
  },
  pitfalls: [
    "Follow the link stored in the current node. The next node could have a smaller index.",
    "If 0 is a valid index, choose another value for null.",
    "Bypass the removed node before returning it to the free list. Clearing its name alone leaves the link intact.",
  ],
  examMethod: [
    "Copy Head, Free and Null values beside the diagram before any operation.",
    "Show where to start, when to stop, what to output and how to advance.",
    "For insertion/deletion, write the old and new arrows so every active and free node remains reachable.",
  ],
  papers: [
    {
      source: "9618/23 O/N 2024 · Q3(c)",
      marks: "4 MARKS",
      prompt: "List[1:200] contains records with Data and Pointer fields. HeadPointer identifies the first node and 0 means null. Describe how to output all data in logical order in four steps. Use words only.",
      cues: [
        { label: "First", text: "Where does traversal begin?" },
        { label: "Next", text: "Which field controls the next visit?" },
      ],
      answer: ["Copy HeadPointer into a current index.", "Repeat while that index is non-zero.", "Output the current node’s Data field.", "Replace the index with the node’s Pointer field and return to the test."],
    },
    {
      source: "9618/22 O/N 2023 · Q3(b)",
      marks: "4 MARKS",
      prompt: "D32 currently links to D11. The free chain begins F1 → F2. Describe how to insert D6 between D32 and D11 using F1.",
      cues: [
        { label: "Free node", text: "Keep the link to F2 available." },
        { label: "Active nodes", text: "Identify the old successor of D32." },
      ],
      answer: ["Save the free successor F2.", "Store D6 in F1 and link that node to D11.", "Move the free pointer to F2.", "Make D32 point to the new D6 node."],
    },
  ],
  retrieval: ["How can an array implement a linked list?", "Why use a linked list for frequent insertions?", "What happens if the free pointer is null?"],
  exit: ["Give a valid null value for indices 0 to 9.", "Trace Head 4 with links 4 → 1 → 7 → −1.", "How can you edit an unsorted list in place?"],
  homework: {
    instructions: "Draw arrows and state Head, Free and Null conventions. Follow the stored links to determine the order.",
    sections: [
      {
        code: "A",
        title: "Following links",
        subtitle: "",
        questions: [
          {
            prompt: "Define node, head pointer and null pointer.",
            answer: ["A node contains data and a link.", "The head pointer identifies the first active node.", "Null indicates no node."],
            marks: 3,
            lines: 3,
          },
          { prompt: "Head = 3. Next[3] = 1, Next[1] = 4, Next[4] = −1. Give the three indices in visit order.", answer: ["3 → 1 → 4.", "The next link is null."], marks: 3, lines: 2 },
          {
            prompt: "Explain why reading slots 1, 2, 3, 4 in order can give the wrong output for this list.",
            answer: ["Physical indices describe storage.", "The logical chain starts at index 3.", "It continues by links to 1 and then 4.", "Slot 2 is outside the active list."],
            marks: 4,
            lines: 4,
          },
        ],
      },
      {
        code: "B",
        title: "Changing the list",
        subtitle: "",
        questions: [
          { prompt: "Rename one node in an unsorted list. What changes and what stays the same?", answer: ["Update the node’s data.", "Keep all links and pointers unchanged."], marks: 2, lines: 2 },
          {
            prompt: "The active chain is 1 → 4 → 2. The free chain is 3 → 5. Insert Bea after node 1.",
            answer: ["Take node 3 and move Free to 5.", "Write Bea at 3.", "Point 3 to 4.", "Change the link at 1 to 3."],
            marks: 4,
            lines: 4,
          },
          {
            prompt: "After inserting Bea, remove node 4 and return it to the free list. Give both chains.",
            answer: ["Point 3 to 2.", "Link 4 to 5.", "Set the free pointer to 4.", "The active chain is 1 → 3 → 2.", "The free chain is 4 → 5."],
            marks: 4,
            lines: 4,
          },
        ],
      },
      {
        code: "C",
        title: "Chapter review",
        subtitle: "Paper 2 practice",
        questions: [
          {
            prompt: "List[1:200] stores Data and Pointer fields. HeadPointer is the first node index. Null is 0. Describe a complete traversal in four steps. Use words only.",
            answer: ["Set the current index to HeadPointer.", "Repeat while it is non-zero.", "Output the current Data field.", "Move to the stored Pointer index and repeat the test."],
            marks: 4,
            lines: 4,
            source: "9618/23 O/N 2024 Q3(c)",
          },
          {
            prompt: "D32 links to D11. The free list begins F1 → F2. Describe four changes to insert D6 between D32 and D11.",
            answer: ["Save F2 and store D6 in F1.", "Link D6 to D11.", "Set the free pointer to F2.", "Link D32 to D6."],
            marks: 4,
            lines: 4,
            source: "9618/22 O/N 2023 Q3(b)",
          },
          {
            prompt: "Choose a structure for a fixed grid of seat flags and one for saving attendance between runs.",
            answer: ["A 2D BOOLEAN array represents the grid.", "A text file stores the register persistently."],
            marks: 2,
            lines: 2,
          },
        ],
      },
    ],
    challenge: {
      prompt: "The first node is also the last active node. Describe how to delete it.",
      answer: ["Set HeadPointer to null.", "Point the old head to the previous free chain and make it the new FreePointer."],
    },
  },
  sourceSummary: "Syllabus 10.4 · Coursebook Chapter 13, pp.229–238 · Cambridge 9618 Pseudocode Guide 2027–2029.",
  sourceDetail: "The insertion and deletion examples follow the linked-list diagrams on pp. 229–231. All ADT answers use descriptions as required in 2027. Practice adapts 9618/23 O/N 2024 Q3(c) and 9618/22 O/N 2023 Q3(b). Other tasks are classroom examples.",
  exitAnswers: ["−1 lies outside this range.", "Visit 4, 1 and 7. Stop before −1.", "Change only the selected node’s data. Keep its link unchanged."],
  retrievalAnswers: [
    "Each array element can be a record with data and a next index.",
    "Once the position is known, redirect links without shifting later elements.",
    "A fixed array has no free slot for insertion.",
  ],
} satisfies PaperTwoLessonSpec;

export default function Lesson51Page() { return <PaperTwoLesson spec={spec} />; }
