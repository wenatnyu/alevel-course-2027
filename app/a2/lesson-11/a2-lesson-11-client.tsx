import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "11",
  chapter: "15",
  chapterTitle: "Hardware and Virtual Machines",
  title: "RISC, CISC and pipelining",
  tagline: "Compare processor designs and follow six instructions through the pipeline.",
  syllabus: "15.1",
  textbook: "TEXTBOOK CH.18 · pp.340–343",
  objectives: [
    "Compare classic RISC and CISC processors.",
    "Explain how registers support pipelining.",
    "Trace interrupt handling with and without a pipeline.",
  ],
  starter: {
    prompt: "A processor finishes one instruction every cycle. Did each instruction take just one cycle?",
    answer: "No. In a full five-stage pipeline, each instruction may take five cycles while a different one finishes every cycle.",
  },
  conceptTitle: "How does a processor organise its work?",
  concepts: [
    {
      label: "RISC",
      text: "A Reduced Instruction Set Computer uses a small set of relatively simple instructions. Regular formats make decoding easier.",
    },
    {
      label: "CISC",
      text: "A Complex Instruction Set Computer offers many operations. One instruction may combine a memory access and arithmetic.",
    },
    {
      label: "Register",
      text: "A small, fast storage location inside the processor. Keeping operands in registers avoids repeated main memory accesses.",
    },
    {
      label: "Pipelining",
      text: "Different instructions occupy different stages at the same time. Stage registers keep each instruction’s intermediate data separate.",
    },
    {
      label: "Throughput",
      text: "The number of instructions completed per unit of time. A full pipeline can increase this even if the time per instruction stays the same.",
    },
    {
      label: "Interrupt",
      text: "A request for the processor’s attention. An interrupt service routine (ISR) handles the event before the saved program resumes.",
    },
  ],
  model: {
    title: "Add one to a value in memory",
    code: "RISC loads X into a register, adds one and stores it back. A CISC instruction can increment X in memory.",
    note: "These are illustrative instructions. In the RISC example only LOAD and STORE access memory. The CISC example hides several operations behind one instruction.",
    caption: "RISC loads X into a register, adds one and stores it back. A CISC instruction can increment X in memory.",
  },
  worked: {
    title: "What happens in cycle 6?",
    prompt: "Six instructions use five one-cycle stages. IF fetches, ID decodes, OF fetches operands, IE executes and WB writes back. Assume no stalls.",
    steps: [
      "I1 starts in cycle 1 and writes back in cycle 5.",
      "I2 follows one cycle later. It finishes in cycle 6.",
      "Work backwards from write-back to fetch for the other instructions.",
    ],
    answer: "I2 writes back, I3 executes, I4 fetches operands, I5 decodes and I6 is fetched. I6 finishes in cycle 10.",
  },
  comparison: {
    title: "Compare the classic designs",
    rows: [
      {
        term: "Format",
        distinction: "RISC typically has fewer, fixed-length formats. CISC may use several lengths.",
        example: "A decoder can locate the next fixed-length instruction easily.",
      },
      {
        term: "Operands",
        distinction: "RISC arithmetic usually uses registers. CISC offers more addressing modes.",
        example: "A CISC operation can use a memory operand directly.",
      },
      {
        term: "Control",
        distinction: "Classic RISC often uses hardwired control. CISC can use microcode.",
        example: "Several internal steps may implement one CISC instruction. Both designs can pipeline.",
      },
    ],
  },
  practice: {
    title: "Pause the program safely",
    prompt: "A sequential CISC processor accepts a keyboard interrupt just after instruction 20. What must it save and how does it resume?",
    cues: [
      "Which instruction should run on return?",
      "Which registers might the handler change?",
    ],
    answer: "Save the return PC for instruction 21, status flags and working registers, for example on the stack. Run the keyboard ISR. Restore the saved context and resume at instruction 21.",
  },
  pitfalls: [
    "In a timing diagram, move to the next stage and next cycle together.",
    "A single stage cannot serve two instructions in one cycle in this model.",
    "Flushing unfinished work does not undo a completed write-back.",
  ],
  examMethod: [
    "Name a feature, then explain its effect.",
    "For interrupts, give a safe stopping point and a restart point.",
    "State which instructions complete and which must be fetched again.",
  ],
  papers: [
    {
      source: "9618/31 M/J 2024 · Q11(b–c)",
      marks: "6 MARKS",
      prompt: "Outline interrupt handling on either processor. Explain the extra work when a RISC pipeline contains unfinished instructions.",
      cues: [
        { label: "Context", text: "What will the ISR change?" },
        { label: "Pipeline", text: "Which instructions have not yet finished?" },
      ],
      answer: ["Accept the interrupt at an instruction boundary, save registers, run the ISR and restore the context.", "Several instructions may be active.", "In the flush model, finish write-back and discard younger work.", "Restart at the first discarded instruction."],
    },
    {
      source: "9618/32 M/J 2023 · Q8(a–b)",
      marks: "6 MARKS",
      prompt: "Explain the benefit of pipelining. Draw a timing table for six instructions using IF, ID, OF, IE and WB. Each stage takes one cycle.",
      cues: [
        { label: "Start", text: "Put I1 in IF at cycle 1." },
        { label: "Continue", text: "Start I2 one cycle later." },
      ],
      answer: "Overlapping stages increases throughput. Each row below lists the stages’ cycle numbers.\n     IF ID OF IE WB\nI1    1  2  3  4  5\nI2    2  3  4  5  6\nI3    3  4  5  6  7\nI4    4  5  6  7  8\nI5    5  6  7  8  9\nI6    6  7  8  9 10",
    },
  ],
  exit: [
    "What does a stage register hold?",
    "How many cycles for four instructions in this model?",
    "Why save the PC?",
  ],
  exitAnswers: [
    "Intermediate data needed by the next stage.",
    "Eight. The first finishes in cycle 5 and the last in cycle 8.",
    "It identifies where execution should resume after the ISR.",
  ],
  retrieval: [
    "Why do many registers help a load/store design?",
    "Could CISC use pipelining?",
    "What if I3 writes back as an interrupt is accepted?",
  ],
  retrievalAnswers: [
    "The ALU can reuse operands and results without loading them again.",
    "Yes. Simpler uniform instructions make it easier to organise the stages, but both designs can overlap them.",
    "In this model I3 completes. Discard unfinished instructions and resume at I4 after the ISR.",
  ],
  homework: {
    instructions: "Use the classic processor models. Show working for the timing questions.",
    sections: [
      {
        code: "A",
        title: "Processor design",
        subtitle: "Compare features and their consequences.",
        questions: [
          {
            marks: 4,
            prompt: "Identify four typical features of a CISC processor.",
            answer: ["A large instruction set.", "Many addressing modes.", "Variable-length instructions.", "Complex instructions that can take several cycles."],
            source: "9618/32 O/N 2024 Q8",
          },
          {
            marks: 2,
            prompt: "State two typical RISC processor features.",
            answer: ["Fixed-length instructions.", "Many general-purpose registers."],
            source: "9618/31 M/J 2024 Q11(a)",
          },
          {
            marks: 4,
            prompt: "Explain how a RISC processor uses registers for arithmetic and for pipelining.",
            answer: ["Loads put operands in registers.", "Arithmetic can reuse these values without another memory access.", "Stage registers preserve intermediate results, allowing different instructions to progress at once."],
          },
        ],
      },
      {
        code: "B",
        title: "Timing and interrupts",
        subtitle: "Use a five-stage pipeline with one cycle per stage and no stalls.",
        questions: [
          {
            marks: 3,
            prompt: "Six instructions each use IF, ID, OF, IE and WB. Each stage takes one cycle with no stalls. Compare total cycles with and without pipelining.",
            answer: ["Sequentially 6 × 5 = 30 cycles.", "Pipelined, the first takes 5 cycles and five more finish in the next 5 cycles, giving 10."],
          },
          { marks: 3, prompt: "At cycle 5, which instructions occupy WB, IE and IF respectively?", answer: ["WB → I1", "IE → I2", "IF → I5"] },
          {
            marks: 4,
            prompt: "An interrupt is accepted as I1 finishes write-back in cycle 5. Describe a flush strategy and identify where execution resumes.",
            answer: ["Let I1 finish.", "Discard younger instructions I2 to I5.", "Save the context, run the ISR and restore the context.", "Fetch I2 again."],
          },
        ],
      },
      {
        code: "C",
        title: "Paper 3 review",
        subtitle: "Give each step in execution order.",
        questions: [
          {
            marks: 4,
            prompt: "Describe a RISC and a CISC design using two features of each.",
            answer: ["RISC uses relatively few simple operations, usually with fixed-length instructions.", "CISC supports more complex operations and can use multiple instruction lengths."],
            source: "9618/31 M/J 2022 Q4(a)",
          },
          {
            marks: 3,
            prompt: "Outline how a processor services an interrupt once it is accepted.",
            answer: ["Save the PC and register contents.", "Run the relevant ISR.", "Restore the saved state to continue the interrupted program."],
            source: "9618/31 M/J 2024 Q11(b)",
          },
          {
            marks: 3,
            prompt: "Explain how pipelining complicates the return from an interrupt.",
            answer: ["Several instructions may be partially complete.", "Keep the result at write-back and flush younger instructions.", "Restart at the earliest discarded instruction after service."],
            source: "9618/31 M/J 2024 Q11(c)",
          },
        ],
      },
    ],
    challenge: {
      prompt: "A four-stage pipeline runs seven instructions. Two idle cycles delay the remaining work. How long does it take?",
      answer: ["4 + 6 + 2 = 12 cycles.", "Four cycles fill the pipeline and finish I1, six complete the others and two account for the delay."],
    },
  },
  sourceSummary: "Syllabus 15.1 · Coursebook Chapter 18, pp.340–343 · Paper 3",
  sourceDetail: "See Chapter 18, Table 18.01 and Figure 18.01. The timing exercise follows 9618/32 M/J 2023 Q8. The interrupt example uses the flush strategy accepted in 9618/31 M/J 2024 Q11. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson11Client() {
  return <PaperThreeLesson spec={spec} />;
}
