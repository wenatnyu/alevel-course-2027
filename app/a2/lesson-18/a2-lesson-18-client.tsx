import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "18",
  chapter: "16",
  chapterTitle: "System Software",
  title: "CPU scheduling and interrupt handling",
  tagline: "Decide who gets the next CPU turn and what makes the current process give it up.",
  syllabus: "16.1",
  textbook: "TEXTBOOK CH.20 · pp.370–372",
  objectives: [
    "Explain why ready processes need a scheduler and compare four selection rules.",
    "Predict when an arriving process can pre-empt the running one.",
    "Explain how the kernel acts as an interrupt handler and supports low-level scheduling.",
  ],
  starter: {
    prompt: "A long job starts. A one-second job arrives. Should the new job have to wait?",
    answer: "The scheduling rule decides. A non-pre-emptive rule lets the current CPU burst finish or block. A pre-emptive rule can stop it earlier.",
  },
  conceptTitle: "Who gets the next turn?",
  concepts: [
    { label: "First come first served", text: "FCFS takes the front of the ready queue. It is simple and cheap to run. A long CPU burst can delay many short ones." },
    { label: "Shortest job first", text: "SJF chooses the shortest estimated CPU burst among ready jobs. It can reduce average waiting time. Like FCFS, it is non-pre-emptive." },
    { label: "Round robin", text: "RR gives each process a fixed time slice. On expiry, unfinished runnable work goes to the back. Everyone gets a turn." },
    { label: "Kernel", text: "The OS core handles interrupts. On a timer interrupt, the processor enters the kernel and saves the interrupted process’s context, including its program counter." },
    { label: "Interrupt handler", text: "The interrupt vector table identifies the service routine. The timer routine checks whether the process has used its time slice." },
    { label: "Low-level scheduling", text: "On expiry, the kernel requeues the runnable process. The scheduler picks a ready process. The dispatcher restores its registers and resumes execution." },
  ],
  model: {
    title: "Shortest remaining time can interrupt a job",
    code: "Process   Arrival   CPU time\n   A         0          6\n   B         1          2\n   C         3          1\n\nAt time 1\nA has 6 − 1 = 5 left\nB needs 2\nC has yet to arrive",
    caption: "A arrives at 0 and needs 6 CPU units. B arrives at 1 and needs 2. C arrives at 3 and needs 1.",
    note: "Shortest remaining time (SRT) is pre-emptive. Compare the time still needed by each available process. A new short job can finish quickly, but a stream of them can starve a long job.",
  },
  worked: {
    title: "Same arrivals, different results",
    prompt: "A needs 6 units from time 0. B arrives at 1 needing 2. C arrives at 3 needing 1. Trace SJF and SRT with no switching cost.",
    steps: [
      "At 0 only A is ready.",
      "At 1, SJF keeps A. SRT can switch to B.",
      "At each finish, pick the shortest available work.",
    ],
    answer: "SJF runs A 0–6, C 6–7, B 7–9. SRT runs A 0–1, B 1–3, C 3–4, A 4–9. B finishes six time units earlier under SRT.",
  },
  comparison: {
    title: "Which trade-off matters?",
    rows: [
      { term: "Batch queue", distinction: "FCFS requires little scheduling work.", example: "A tiny print job may wait behind a large report." },
      { term: "Interactive work", distinction: "Round robin limits the length of each turn.", example: "Very short slices waste time repeatedly saving and restoring context." },
      { term: "Short jobs", distinction: "SJF and SRT favour short CPU bursts.", example: "A long job may starve if shorter jobs keep arriving. SRT can also interrupt it." },
    ],
  },
  practice: {
    title: "What lets B resume correctly?",
    prompt: "A is running under round robin. B is first in the ready queue. The timer signals the end of A’s slice. Explain how the CPU gets back to B’s next instruction.",
    cues: [
      "Which event transfers control to the kernel?",
      "Which values must survive the interruption?",
      "Who chooses the next process?",
    ],
    answer: "The kernel saves A’s program counter and registers and services the timer interrupt. A goes to the back of the queue. The scheduler selects B. The dispatcher restores B’s saved registers and program counter, then resumes B.",
  },
  pitfalls: [
    "Only jobs that have arrived can be chosen. A blocked process is also ineligible.",
    "Use remaining time for SRT. In SJF a new arrival must wait for the current burst to stop.",
    "An interrupt can return to the same process. A switch occurs when another process is selected.",
  ],
  examMethod: [
    "Name the selection rule and when it runs.",
    "Say what happens to any unfinished process.",
    "Link one benefit to the rule, such as regular turns reducing the risk of starvation.",
  ],
  papers: [
    {
      source: "9618/31 M/J 2025 · Q8(b)",
      marks: "4 MARKS",
      prompt: "Explain how the shortest remaining time scheduling routine operates. Give one benefit.",
      cues: [
        { label: "Selection", text: "Which jobs are eligible and what value is compared?" },
        { label: "Arrival", text: "What if a new job needs less CPU time?" },
      ],
      answer: ["Arriving jobs join the ready queue.", "The process needing the least remaining CPU time runs.", "A shorter arrival can pre-empt it, returning the displaced process to ready.", "Short jobs can finish quickly."],
    },
    {
      source: "9618/32 O/N 2022 · Q9(b)",
      marks: "6 MARKS",
      prompt: "Describe one rule and one benefit for each of shortest job first, round robin and first come first served.",
      cues: [
        { label: "Rule", text: "Compare burst length, time slice and queue position." },
        { label: "Benefit", text: "Which rule favours throughput, fairness or low overhead?" },
      ],
      answer: ["SJF takes the shortest ready burst, so many small jobs can finish quickly.", "Round robin cycles through fixed slices, so each gets a turn.", "FCFS takes jobs in arrival order, so selection has little overhead."],
    },
  ],
  exit: [
    "Why is scheduling needed on one core?",
    "Which two rules can pre-empt a running job?",
    "Why save the program counter?",
  ],
  exitAnswers: [
    "Several processes may be ready. The OS must share the core and keep it busy.",
    "Round robin and shortest remaining time.",
    "It tells the CPU where to resume the interrupted process.",
  ],
  retrieval: [
    "Why can a large time slice make RR behave like FCFS?",
    "An I/O operation finishes. What changes before a new dispatch?",
    "A process has run for 8 of 10 units. A 3-unit job arrives. Who wins under SRT?",
  ],
  retrievalAnswers: [
    "If each burst fits in one turn, the queue runs in arrival order.",
    "The device interrupt signals completion. The waiting process becomes ready.",
    "The current process continues. Its remaining 2 units are fewer than 3.",
  ],
  homework: {
    instructions: "Use one core and ignore switching time in traces. Give intervals with their process names.",
    sections: [
      {
        code: "A", title: "Selection rules", subtitle: "Link a benefit to each rule.",
        questions: [
          {
            marks: 2,
            prompt: "Explain one reason why an OS must schedule processes.",
            answer: ["Scheduling enables multi-tasking.", "Choosing a ready process during another’s I/O wait also minimises CPU idle time."],
            source: "9618/33 M/J 2025 Q6(a)",
          },
          {
            marks: 4,
            prompt: "Describe how shortest job first selects and runs a process. Give one advantage.",
            answer: ["Processes join the ready queue on arrival.", "The shortest estimated CPU burst runs next.", "It keeps the CPU until it finishes or blocks.", "Short jobs can finish sooner, reducing average waiting time."],
            source: "9618/32 M/J 2025 Q5(b)",
          },
          {
            marks: 4,
            prompt: "Describe the operation of round robin and give one advantage.",
            answer: ["Each ready process gets a fixed time slice in queue order.", "At expiry the OS saves any unfinished process’s context, moves it to the back and dispatches the next.", "Regular turns prevent starvation."],
            source: "9618/33 M/J 2025 Q6(b)",
          },
        ],
      },
      {
        code: "B", title: "Interrupts and decisions", subtitle: "Separate interrupt handling from process selection.",
        questions: [
          {
            marks: 2,
            prompt: "Outline two actions of the kernel when handling an interrupt.",
            answer: ["It saves the interrupted program’s register values.", "It uses the interrupt vector table to identify the correct service routine."],
            source: "9618/32 O/N 2024 Q9(a)",
          },
          {
            marks: 4,
            prompt: "A, B and C enter the ready queue at time 0 in that order. They need 4, 1 and 2 units. Give the FCFS and SJF schedules and B’s waiting time for each.",
            answer: ["FCFS runs A 0–4, B 4–5, C 5–7.", "B waits 4.", "SJF runs B 0–1, C 1–3, A 3–7.", "B waits 0."],
          },
          {
            marks: 4,
            prompt: "A arrives at 0 and needs 7 units. B arrives at 2 and needs 2 units. Trace SRT and justify your choice when B arrives.",
            answer: ["A runs 0–2.", "A has 5 remaining, so B pre-empts it and runs 2–4.", "A resumes for 4–9."],
          },
        ],
      },
      {
        code: "C", title: "Evaluate a policy", subtitle: "Consider fairness and overhead.",
        questions: [
          {
            marks: 2,
            prompt: "Describe how interrupt handling supports low-level scheduling when several interrupts are pending.",
            answer: ["Interrupt priorities let critical events be handled first.", "The kernel uses the interrupt vector table to find the service routine for the selected interrupt."],
            source: "9618/32 O/N 2025 Q5(a)",
          },
          {
            marks: 5,
            prompt: "X, Y and Z arrive together in that order and need 5, 2 and 1 units. Give every round-robin turn with a time slice of 2. End each slice early if the job finishes.",
            answer: ["X 0–2, Y 2–4, Z 4–5, X 5–7, X 7–8.", "Only X remains after time 5."],
          },
          {
            marks: 3,
            prompt: "Explain one cost of making the time slice very short and one risk of making it very long.",
            answer: ["Short slices increase context switches, so more CPU time goes on saving and restoring registers.", "Long slices delay the next ready process and can make interaction sluggish."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "A long job waits in a queue. Just before every selection a shorter job arrives. Which policies could make the long job starve?",
      answer: ["SJF and SRT repeatedly prefer shorter jobs.", "FCFS preserves the long job’s place, while round robin gives it regular slices."],
    },
  },
  sourceSummary: "Syllabus 16.1 · Coursebook Chapter 20, pp.370–372 · Paper 3",
  sourceDetail: "Section 20.03 explains low-level scheduling and interrupts. The timelines illustrate the four routines in the syllabus. Cited questions adapt Paper 3. The process names and timings in the traces are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson18Client() {
  return <PaperThreeLesson spec={spec} />;
}
