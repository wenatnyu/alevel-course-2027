import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "15",
  chapter: "15",
  chapterTitle: "Hardware and Virtual Machines",
  title: "Adders and flip-flops",
  tagline: "Calculate a binary sum, then see how feedback stores one bit.",
  syllabus: "15.2",
  textbook: "TEXTBOOK CH.19 · pp.351–356",
  objectives: [
    "Derive truth tables for half adders, full adders and multi-input gates.",
    "Draw an SR circuit and trace a JK flip-flop.",
    "Use previous state and clock events to explain one-bit storage.",
  ],
  starter: {
    prompt: "A and B are both 1. Why does a half adder output 0 for its sum bit?",
    answer: "1 + 1 is binary 10. The units bit is 0 and the carry into the next column is 1.",
  },
  conceptTitle: "Which circuits can store a bit?",
  concepts: [
    { label: "Half adder", text: "Adds two bits. The sum is A XOR B. The carry is A·B. This combinational circuit has no memory." },
    {
      label: "Full adder",
      text: "Adds A, B and a carry-in from the previous column. The sum is 1 for an odd number of ones. Carry-out is 1 for two or three ones.",
    },
    { label: "Flip-flop", text: "Stores one bit using feedback. A sequential circuit can keep its previous state when the inputs change." },
    {
      label: "SR latch",
      text: "Two cross-coupled NOR gates hold a bit. For active-high S and R, 10 sets, 01 resets, 00 holds and 11 is forbidden.",
    },
    {
      label: "JK flip-flop",
      text: "At the active clock edge, JK = 00 holds, 10 sets, 01 resets and 11 toggles Q. Between edges the stored state holds.",
    },
    { label: "Storage", text: "Q is the stored bit. In a valid state Q′ is its complement. Eight such storage elements can hold one byte." },
  ],
  model: {
    title: "Build a full adder from two half adders",
    code: "A and B enter the first half adder. Its sum and Cin enter the second. An OR gate combines both carry outputs.",
    note: "First find P = A XOR B. The sum is P XOR Cin. The carry is A·B + P·Cin. Trace 1, 0, 1 to see the second half adder generate a carry.",
    caption: "A and B enter the first half adder. Its sum and Cin enter the second. An OR gate combines both carry outputs.",
  },
  worked: {
    title: "Build all eight rows",
    prompt: "List ABCin in order from 000 to 111. Compare the sum and carry-out with a single three-input AND.",
    steps: [
      "Count the ones in each row, including Cin.",
      "The low bit of this count is Sum. The next bit is Cout.",
      "An AND with three inputs requires all three to be 1.",
    ],
    answer: "Read each column from row 000 to row 111.\nSum       0 1 1 0 1 0 0 1\nCout      0 0 0 1 0 1 1 1\nA·B·Cin   0 0 0 0 0 0 0 1",
  },
  comparison: {
    title: "Current inputs or stored state?",
    rows: [
      {
        term: "Adder",
        distinction: "Only the present inputs determine the result.",
        example: "A half adder with 11 always gives Sum = 0, Carry = 1.",
      },
      {
        term: "NOR SR",
        distinction: "S = 1 sets Q. R = 1 resets Q. Never assert both together.",
        example: "After a set pulse, SR = 00 holds Q = 1.",
      },
      {
        term: "Rising-edge JK",
        distinction: "The input pair controls the change at each rising edge.",
        example: "With JK = 11, two rising edges return Q to its original state.",
      },
    ],
  },
  practice: {
    title: "Trace one bit through time",
    prompt: "Start with Q = 0. At four rising clock edges the input pairs JK are 10, 00, 11, 01. Write Q after each edge. What happens if J changes between edges?",
    cues: [
      "Use the previous output as the next starting state.",
      "Toggle means invert the old Q.",
    ],
    answer: "Q becomes 1, 1, 0, 0. The actions are set, hold, toggle and reset. An input change between edges does not change Q on this rising-edge device.",
  },
  pitfalls: [
    "Label the outputs before filling a table. Sum is the low bit and Carry is the high bit.",
    "On a NOR SR circuit, R enters the gate producing Q and S enters the gate producing Q′.",
    "A crossing with no dot is not a junction. Keep the two feedback paths separate.",
  ],
  examMethod: [
    "For a combinational circuit, write one column for every intermediate gate.",
    "For a storage circuit, include Q before and Q after.",
    "Specify the active clock edge or the SR gate type before interpreting 11.",
  ],
  papers: [
    {
      source: "9618/32 O/N 2022 · Q8(a–b)",
      marks: "5 MARKS",
      prompt: "Draw an SR flip-flop using two NOR gates. Label S, R, Q and Q′. State what one flip-flop stores.",
      cues: [
        { label: "Connect", text: "Feed each output into the other gate." },
        { label: "Check", text: "Apply R = 1. Which gate must produce 0?" },
      ],
      answer: ["The circuit stores one bit.", "Q = (R + Q′)′ and Q′ = (S + Q)′."],
    },
    {
      source: "9618/32 M/J 2022 · Q6(a–b)",
      marks: "5 MARKS",
      prompt: "Inputs A and B feed an XOR gate with output E and an AND gate with output F. Give both output columns in order 00, 01, 10, 11. Name the circuit and explain each output.",
      cues: [
        { label: "Columns", text: "Which rows have exactly one 1?" },
        { label: "Binary addition", text: "Where does 1 + 1 send its carry?" },
      ],
      answer: ["E gives 0, 1, 1, 0.", "F gives 0, 0, 0, 1.", "This is a half adder.", "E is the sum bit and F is the carry into the next column."],
    },
  ],
  exit: [
    "What does a full adder output for 111?",
    "What does SR = 00 do in a NOR latch?",
    "What does JK = 11 do at a rising edge?",
  ],
  exitAnswers: [
    "Sum = 1, Cout = 1 because the total is binary 11.",
    "It holds the previous state through feedback.",
    "It toggles Q on this rising-edge flip-flop.",
  ],
  retrieval: [
    "Why does an adder need eight rows if it has carry-in?",
    "Why avoid SR = 11 for a NOR pair?",
    "How can a circuit keep a bit with both SR inputs low?",
  ],
  retrievalAnswers: [
    "Three independent bits yield 2³ = 8 input combinations.",
    "Both outputs are forced to 0. On simultaneous release the final state is uncertain.",
    "Each output feeds the other gate, reinforcing a stable pair of complementary outputs.",
  ],
  homework: {
    instructions: "Show the input order. Distinguish the NOR SR latch from a rising-edge JK flip-flop.",
    sections: [
      {
        code: "A",
        title: "Combinational logic",
        subtitle: "List rows in ascending binary input order.",
        questions: [
          {
            marks: 5,
            prompt: "An XOR gate and an AND gate both take A and B. Give both output columns from 00 to 11, name the circuit and state each output’s purpose.",
            answer: ["XOR gives 0, 1, 1, 0.", "AND gives 0, 0, 0, 1.", "This half adder uses XOR for the sum bit and AND for the carry bit."],
            source: "9618/32 M/J 2022 Q6(a–b)",
          },
          {
            marks: 3,
            prompt: "A full adder receives A = 1, B = 1, Cin = 1. Give Sum and Cout and justify them using binary addition.",
            answer: ["1 + 1 + 1 = binary 11.", "Sum is the low bit 1 and Cout the high bit 1."],
          },
          {
            marks: 2,
            prompt: "In which rows of a three-input truth table do AND and OR respectively output 1?",
            answer: ["AND only in row 111.", "OR in every row except 000."],
          },
        ],
      },
      {
        code: "B",
        title: "Store a bit",
        subtitle: "Assume active-high NOR SR and rising-edge JK.",
        questions: [
          {
            marks: 5,
            workspace: "circuit",
            prompt: "Draw two NOR gates as an SR flip-flop. Label S, R, Q and Q′. State its purpose.",
            answer: ["Feed Q′ and R into the gate producing Q, and Q and S into the other.", "The circuit stores one bit."],
            source: "9618/32 O/N 2022 Q8(a–b)",
            lines: 6,
          },
          { marks: 3, prompt: "For SR = 10, 00, 01 in sequence, give Q after each input pair.", answer: ["Set gives 1.", "Hold keeps 1.", "Reset gives 0."] },
          {
            marks: 2,
            prompt: "A JK flip-flop starts at Q = 0 with JK = 11. Give Q after the next two rising edges.",
            answer: ["First edge → the output toggles to 1.", "Second edge → it toggles back to 0."],
          },
        ],
      },
      {
        code: "C",
        title: "Construct and check tables",
        subtitle: "Track all input combinations or previous states.",
        questions: [
          {
            marks: 4,
            workspace: "full-adder",
            prompt: "For a three-input circuit, Y = (A XOR B) XOR C and Z = A·B + (A XOR B)·C. Write a truth table including the intermediate XOR and name the circuit.",
            answer: ["This is a full adder.", "Y is the sum bit and Z is the carry-out."],
            source: "9618/32 M/J 2021 Q7(a–b)",
            lines: 9,
          },
          {
            marks: 4,
            workspace: "jk",
            prompt: "Draw a next-state table for a rising-edge JK flip-flop. Use one row per JK pair and columns for old Q = 0 and old Q = 1.",
            answer: ["For JK = 11 the next state depends on the old one.", "The output toggles."],
            lines: 5,
          },
          {
            marks: 2,
            prompt: "Explain why active-high SR = 11 differs from JK = 11.",
            answer: ["Both NOR outputs are forced low, violating complementarity.", "JK = 11 toggles at the active edge."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "A bank of storage elements must keep a 12-bit word. How many flip-flops are needed, and how can they update together?",
      answer: ["Use 12 flip-flops, one per bit.", "Drive them from a common active clock edge with their required inputs set."],
    },
  },
  sourceSummary: "Syllabus 15.2 · Coursebook Chapter 19, pp.351–356 · Paper 3",
  sourceDetail: "See Chapter 19, Figures 19.03, 19.05 and 19.06. Paper 3 practice adapts M/J 2021 Q7, M/J 2022 Q6 and O/N 2022 Q8 on variant 32. The SR drawing uses active-high NOR gates. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson15Client() {
  return <PaperThreeLesson spec={spec} />;
}
