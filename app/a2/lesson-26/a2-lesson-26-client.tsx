import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "26",
  chapter: "19",
  chapterTitle: "Computational Thinking and Problem-solving",
  title: "Abstract Data Types and their algorithms",
  tagline: "Decide which item should come out next, then choose how to store it.",
  syllabus: "19.1",
  textbook: "TEXTBOOK CH.23 · pp.415–429",
  objectives: [
    "Implement stack and queue operations and handle full and empty states.",
    "Find, insert and delete linked list items. Find and insert keys in a binary search tree.",
    "Build one ADT from another ADT. Choose a dictionary, binary tree or graph for a particular task.",
  ],
  starter: {
    prompt: "If A, B and C arrive in that order, which comes out first in a print queue? What about Undo?",
    answer: "A prints first. Undo reverses C first because C was the last change. The same arrivals can produce different results depending on the operations allowed.",
  },
  conceptTitle: "Which item can we remove?",
  concepts: [
    { label: "Abstract Data Type", text: "An ADT specifies the data and operations, including what each operation does. An implementation chooses how to store the data and perform those operations." },
    { label: "Stack · LIFO", text: "Last in, first out. Push adds to the top. Pop removes the top. In a fixed array, check for space before pushing and for an item before popping." },
    { label: "Queue · FIFO", text: "First in, first out. Enqueue at the rear and dequeue at the front. In a circular array, wrap the indices and use a count to distinguish full from empty." },
    { label: "Stack from a list", text: "Use the head of a linked list as the top. To push, link a new node to the old head, then move the head. To pop, save the head value and advance to its successor." },
    { label: "Dictionary", text: "Map each unique key to a value. Store key–value pairs in a list. To update a score, find the student ID and change its value. If the key is new, add a pair." },
    { label: "Queue from stacks", text: "Let a stack hold the queue with the oldest item on top. Where must a new arrival go? Use a second stack to move the older items out of the way." },
  ],
  model: {
    title: "How can we insert 6 without losing 9?",
    code: "Start → 3 → 9 → null. After insertion, Start → 3 → 6 → 9 → null.",
    caption: "A linked list uses array indices as pointers. Slot 1 receives 6 between the nodes in slots 0 and 2.",
    note: "Each node stores a value and a next index. Find 3 at the head. Take slot 1 from the free list, leaving Free = −1. Store 6 there. Copy the old link to 9 into slot 1 before pointing slot 0 at slot 1.",
  },
  worked: {
    title: "Remove 6 and reuse the slot",
    prompt: "The list now reads 3 → 6 → 9. These values occupy slots 0, 1 and 2. The free list is empty. Which links change when 6 is deleted?",
    steps: [
      "Start at the head and follow each link. Keep the previous index as you go.",
      "At slot 1, copy its next index to the previous node.",
      "Return the removed slot to the front of the free list.",
    ],
    answer: "Set Next[0] to 2. Then set Next[1] to −1 and Free to 1. The live list is 3 → 9. To delete the head, move Head to the next node instead.",
  },
  practice: {
    title: "Which structure can describe a bus network?",
    prompt: "Two bus routes join the same stops. Some roads are one-way and each journey takes a different time. Justify a graph ADT for this network. No graph code is required.",
    cues: ["Choose a vertex and an edge.", "How could the model store both direction and cost?"],
    answer: "Each stop is a vertex. A directed edge records a permitted journey and its weight stores minutes. Multiple paths and cycles can represent alternative routes or a return journey. An adjacency list can store each stop’s outgoing connections.",
  },
  pitfalls: [
    "State what each pointer means. Rear may indicate the last occupied slot or the next free slot. Update it to match the question.",
    "Save a link before overwriting it. Handle an empty list and deletion at the head separately.",
    "Check the ordering rule before searching a tree. A binary tree allows up to two children. Only an ordered search tree tells you which branch to take.",
  ],
  examMethod: [
    "Draw the state before and after one operation.",
    "Check the result, then check the pointers and the number of items.",
    "Try the operation at a boundary such as an empty structure or the final space.",
  ],
  papers: [
    {
      source: "9618/31 M/J 2023 · Q11(c)",
      marks: "4 MARKS",
      prompt: "Stack 1 holds a queue with A on top, then B. Stack 2 is empty. Explain how to add C at the rear and leave the queue in Stack 1.",
      cues: [
        { label: "Reverse", text: "What is on top after you move both items to Stack 2?" },
        { label: "Restore", text: "Where should C go before the older items move back?" },
      ],
      answer: ["Pop A then B from Stack 1, pushing each onto Stack 2.", "B is now on top.", "Push C onto empty Stack 1.", "Pop B then A from Stack 2 and push each back onto Stack 1.", "From top to bottom the order is A, B, C."],
    },
    {
      source: "9618/42 M/J 2025 · Q1(c)",
      marks: "4 MARKS",
      prompt: "Write Pop() in Python. The global array Stack stores strings. Top is the index of the last item, or −1 when empty. Return the top string, or the string \"-1\" on an empty stack.",
      cues: [
        { label: "Guard", text: "An empty stack must leave Top unchanged." },
        { label: "Order", text: "Which value do you need to save before changing Top?" },
      ],
      answer: { checks: ["Use the global top index. An empty stack returns the string “-1”.", "Save the top item before decrementing Top and returning the saved item."], code: "def Pop():\n    global Top\n    if Top == -1:\n        return \"-1\"\n    item = Stack[Top]\n    Top -= 1\n    return item" },
    },
  ],
  comparison: {
    title: "Which link should change?",
    rows: [
      { term: "Stack", distinction: "Push increments Top before storing. Pop reads before decrementing.", example: "Start at −1. Push A into slot 0. Pop A to return to −1." },
      { term: "Circular queue", distinction: "Write at the rear. Read at the front. Advance that index modulo capacity.", example: "With four slots, index 3 wraps to 0. Update the count." },
      { term: "Linked list", distinction: "Follow Next from Head until the key or null. Insert by linking through a new node. Delete by bypassing it.", example: "To remove B from A → B → C, set the next link of A to C." },
      { term: "Binary search tree", distinction: "Go left for smaller keys and right for larger ones. Insert at a null link.", example: "Find 6 from 8 by going left to 4 then right to 6." },
    ],
  },
  exit: [
    "A stack and a queue receive 3 then 5. What leaves each first?",
    "In a search tree, 4 is left of 8 and 6 is right of 4. Where does 5 go?",
    "What makes a dictionary useful for storing student scores?",
  ],
  exitAnswers: [
    "Pop returns 5. Dequeue returns 3.",
    "Follow 8 → 4 → 6, then attach 5 as the left child of 6 if that link is null.",
    "A unique student ID can retrieve or update the corresponding score.",
  ],
  retrieval: [
    "What happens if you overwrite the old next link too early during insertion?",
    "How can a circular queue distinguish full and empty when the front and next free indices coincide?",
    "Why can a transport network need a graph?",
  ],
  retrievalAnswers: [
    "You can lose access to the rest of the list. Save the successor first.",
    "Keep a count. Zero means empty and capacity means full.",
    "Directed, weighted edges allow cycles, several routes and different journey times.",
  ],
  homework: {
    instructions: "Use the pointer meanings given in each question. Show the final state after each operation.",
    sections: [
      {
        code: "A",
        title: "Stacks and queues",
        subtitle: "Check before changing state.",
        questions: [
          {
            marks: 4, lines: 5,
            prompt: "Write the body of Push(Item) in pseudocode. Stack[0:99] holds strings. Top is the last occupied index or −1. Report a full stack.",
            answer: { checks: ["Check for space before incrementing Top and storing Item.", "Report a full stack without changing it."], code: "IF Top < 99 THEN\n   Top ← Top + 1\n   Stack[Top] ← Item\nELSE\n   OUTPUT \"Stack full\"\nENDIF" },
            source: "9618/32 O/N 2025 Q12(a)(i)",
          },
          {
            marks: 3,
            prompt: "A linear queue Q[0:19] starts with Head = Tail = −1. Tail marks the last item. Explain how to enqueue A into this empty queue and how to reject an overflow.",
            answer: ["Check Tail first.", "If it is 19, return FALSE without changing the queue.", "Otherwise set Head to 0 for the first item.", "Increase Tail to 0, store A in Q[0] and return TRUE."],
            source: "9618/41 M/J 2024 Q3(b)",
          },
          {
            marks: 3,
            prompt: "A circular queue Q[0:3] has Front = 3 and Length = 2. Q[3] holds P and Q[0] holds R. Give the value returned by Dequeue and both updated variables.",
            answer: ["Return P from Q[3].", "Front wraps to (3 + 1) MOD 4 = 0.", "Length decreases to 1."],
            source: "9618/31 M/J 2023 Q11(b)",
          },
        ],
      },
      {
        code: "B",
        title: "Follow and change links",
        subtitle: "Show values and pointer updates.",
        questions: [
          {
            marks: 3,
            prompt: "A linked list contains 7 → 2 → 8. Explain how to find and remove the first 2. What should happen if the search fails?",
            answer: ["Start at the head and keep the previous node while following links.", "When 2 is found, make the node holding 7 link to the node holding 8.", "If null is reached without a match, leave the list unchanged and return FALSE."],
            source: "9618/43 M/J 2025 Q3(b)(iv)",
          },
          {
            marks: 4,
            prompt: "A binary search tree has root 20, left child 8 and right child 30. Insert 4, 11 and 25 in order. Give their parent and side, then the search path for 11.",
            answer: ["4 goes left of 8, 11 right of 8, and 25 left of 30.", "The search for 11 visits 20, 8, 11."],
            source: "9618/31 M/J 2025 Q4(a)",
          },
          {
            marks: 3,
            prompt: "A map needs to show a one-way road, a journey time and two different paths to one destination. Explain how a graph represents these features.",
            answer: ["Use directed edges for one-way roads.", "Give each edge a weight equal to its journey time.", "Different sequences of edges can end at the same destination vertex."],
          },
        ],
      },
      {
        code: "C",
        title: "Build one ADT from another",
        subtitle: "Connect each operation to an implementation.",
        questions: [
          {
            marks: 4,
            prompt: "Write the Python method InsertNode(self, value) to add a new Node(value) at the head of a linked list. Use SetNextNode() and self.HeadNode.",
            answer: { checks: ["Create a node and link it to the current head.", "Make the new node the head, including when the original list is empty."], code: "def InsertNode(self, value):\n    new = Node(value)\n    new.SetNextNode(self.HeadNode)\n    self.HeadNode = new" },
            source: "9618/43 M/J 2025 Q3(b)(ii)",
          },
          {
            marks: 3,
            prompt: "Explain how the method above could implement Push. Why might dynamically allocated nodes help when the maximum stack size is unknown?",
            answer: ["Treat the list head as the top, so adding a node there pushes the new item.", "A fixed array has a preset capacity.", "A linked implementation can allocate and release nodes as needed, subject to available memory."],
            source: "9618/32 O/N 2023 Q9(b)",
          },
          {
            marks: 3,
            prompt: "A dictionary is stored as a list of ID–score pairs [(7, 61), (9, 81)]. Describe how to store 75 for ID 7 and 90 for ID 8. Show the final list.",
            answer: ["Search by ID.", "Replace the score for existing key 7.", "Append a pair for missing key 8.", "The list is [(7, 75), (9, 81), (8, 90)]."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "A queue pushes arrivals onto In. To remove an item, it moves all of In to Out only if Out is empty, then pops Out. Enqueue A and B, dequeue once, enqueue C, then dequeue again. Why wait until Out is empty?",
      answer: ["The first transfer puts A above B.", "The first dequeue returns A.", "C joins In while B waits in Out.", "The next dequeue returns B.", "Moving C too soon would put it above B and violate FIFO."],
    },
  },
  sourceSummary: "Syllabus 19.1 · Coursebook Chapter 23, pp.415–429 · Papers 3 and 4",
  sourceDetail: "Sections 23.05–23.12 cover ADTs and their implementations. Examples use distinct search tree keys. A graph requires description and justification only. Candidates are not required to write graph code. Paper 4 examples use Python. Referenced tasks adapt the named questions and mark schemes. Other exercises are original.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson26Client() {
  return <PaperThreeLesson spec={spec} />;
}
