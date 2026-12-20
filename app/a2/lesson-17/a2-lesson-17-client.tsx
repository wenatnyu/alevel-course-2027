import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "17",
  chapter: "16",
  chapterTitle: "System Software",
  title: "OS resources, processes and states",
  tagline: "Trace what happens on one CPU core while a music player reads a file.",
  syllabus: "16.1",
  textbook: "TEXTBOOK CH.20 · pp.368–375",
  objectives: [
    "Explain how the OS allocates CPU time, main memory, secondary storage and input/output devices.",
    "Describe how the user interface hides hardware complexity.",
    "Distinguish running, ready and blocked by the event that lets a process continue.",
  ],
  starter: {
    prompt: "A music player waits for a disk read. Why can you still type in an editor on a single core?",
    answer: "The disk works while the player waits. The OS can give the editor CPU time during that wait.",
  },
  conceptTitle: "How can two tasks make progress?",
  concepts: [
    { label: "Process", text: "A program is stored code. A process is a live instance with its own data, current state and next instruction." },
    { label: "Multi-tasking", text: "The OS shares CPU time among processes. On one core, short turns give the appearance of simultaneous execution." },
    { label: "Resources", text: "The OS allocates memory, tracks free disk space and queues device requests. It can run another process during slow input or output." },
    { label: "Running", text: "The CPU is executing this process. When its time slice ends, it can return to the ready queue." },
    { label: "Ready", text: "The process has everything it needs except CPU time. Dispatch gives it a turn on the CPU." },
    { label: "Blocked", text: "The process needs an event such as completion of a disk read. Once the event occurs, it becomes ready." },
  ],
  model: {
    title: "Which event changes the state?",
    code: "Ready → Running → Blocked → Ready. A time slice can also end with Running → Ready.",
    caption: "The dispatcher moves a ready process to running. It can return to ready or block for input. Completed input makes it ready.",
    note: "Follow one process at a time. The book calls the blocked state “Waiting”. The question to ask is whether the process could run if the CPU became free now.",
  },
  worked: {
    title: "Follow the music player",
    prompt: "The player is running. It needs a disk block. The editor is ready. Where is each process just after the disk finishes?",
    steps: [
      "The player asks for the block and must wait.",
      "The OS dispatches the editor.",
      "The disk signals completion. The editor still has its turn.",
    ],
    answer: "The player goes running → blocked → ready. The editor goes ready → running. The player now has the data but still needs CPU time.",
  },
  comparison: {
    title: "Which hardware details stay hidden?",
    rows: [
      { term: "Open a file", distinction: "You select a name and folder.", example: "The file system locates the disk blocks and requests a read." },
      { term: "Print", distinction: "You choose a printer and page size.", example: "A driver converts the request into instructions for that model." },
      { term: "Start a program", distinction: "You click an icon.", example: "The OS loads code, allocates memory and prepares a process." },
    ],
  },
  practice: {
    title: "What does the user actually do?",
    prompt: "A student clicks Print and chooses two copies. Explain how the interface and a device driver hide different details of the printer.",
    cues: [
      "What decision can the student make on screen?",
      "Who turns that choice into device-specific commands?",
    ],
    answer: "The print dialog offers a copy count and a printer name. The driver converts the request into commands for that printer, so the student needs no knowledge of its control codes.",
  },
  pitfalls: [
    "A process waiting for the CPU is ready. A process waiting for data is blocked.",
    "A completed read puts the process in the ready queue. Dispatch is a separate event.",
    "For an interface question, identify the user action and the hardware detail it hides.",
  ],
  examMethod: [
    "Name the process whose state you are tracing.",
    "Identify the event and say what that process needs next.",
    "Check that only one process is running on a single core.",
  ],
  papers: [
    {
      source: "9618/32 O/N 2025 · Q5(b)",
      marks: "3 MARKS",
      prompt: "For each state, give a reason why a process could be in that state. Use running, ready and blocked.",
      cues: [
        { label: "Running", text: "Who has the CPU?" },
        { label: "Waiting", text: "What does each of the other two need?" },
      ],
      answer: ["Running has CPU time and is executing instructions.", "Ready can run but is waiting for a CPU turn.", "Blocked is waiting for an event such as keyboard input."],
    },
    {
      source: "9618/31 O/N 2025 · Q4(b)",
      marks: "4 MARKS",
      prompt: "Describe two ways a computer hides hardware complexity from its user. Give a different mechanism and a concrete effect for each.",
      cues: [
        { label: "Interface", text: "What can the user do by pointing or clicking?" },
        { label: "Peripheral", text: "What software knows the device commands?" },
      ],
      answer: ["A graphical interface lets a user open a file by choosing an icon, hiding disk locations.", "A device driver turns a standard print request into printer-specific commands, hiding the control signals."],
    },
  ],
  exit: [
    "Can one stored program have two processes?",
    "A time slice expires with work left. Which state follows?",
    "A disk read completes. What must happen before execution resumes?",
  ],
  exitAnswers: [
    "Yes. Two instances can use the same code with separate data and execution states.",
    "Ready, provided the process can still run.",
    "The process becomes ready, then the scheduler must select it and the dispatcher give it CPU time.",
  ],
  retrieval: [
    "How does switching to the editor improve CPU use?",
    "Why keep separate saved registers for each process?",
    "A user saves a file by name. Which detail does the OS hide?",
  ],
  retrievalAnswers: [
    "The editor does useful work during the player’s disk wait.",
    "Each can resume with its own values and next instruction.",
    "The file system records which physical storage blocks hold the file.",
  ],
  homework: {
    instructions: "Assume one CPU core. For a change of state, name the starting state, event and destination.",
    sections: [
      {
        code: "A", title: "Resources and users", subtitle: "Link each OS action to a benefit.",
        questions: [
          {
            marks: 2,
            prompt: "Give a benefit of a user interface to a new computer user and illustrate it with one example.",
            answer: ["It hides complex hardware operations.", "The user can select a file icon to open it without specifying disk locations."],
            source: "9618/31 O/N 2023 Q7(a)",
          },
          {
            marks: 4,
            prompt: "Explain how an OS manages each of four resources while a document is opened, edited and printed.",
            answer: ["CPU time goes to the editor.", "RAM holds the open document.", "The OS tracks the file’s blocks in secondary storage.", "It queues requests for the printer."],
          },
          {
            marks: 4,
            prompt: "State the purpose of multi-tasking. Explain three ways the OS keeps it efficient.",
            answer: ["Several tasks can progress concurrently.", "The OS tracks process states, schedules a ready task during another’s I/O wait and controls shared devices to avoid conflicting requests."],
            source: "9618/33 O/N 2025 Q5(a–b)",
          },
        ],
      },
      {
        code: "B", title: "Process states", subtitle: "Distinguish waiting for CPU time from waiting for an event.",
        questions: [
          {
            marks: 3,
            prompt: "Name the three process states required in the scheduling model.",
            answer: ["Running", "Ready", "Blocked"],
            source: "9618/32 M/J 2025 Q5(a)",
          },
          {
            marks: 3,
            prompt: "Describe a running process requesting input, the input arriving and the process regaining the CPU.",
            answer: ["Running → blocked when the process needs input.", "Blocked → ready when the input is complete.", "Ready → running when the process is dispatched."],
          },
          {
            marks: 4,
            prompt: "An editor opens twice. Explain how one program can have two processes and why they may be in different states.",
            answer: ["The program is stored code.", "Each launch creates a separate instance with its own data and context.", "One instance can block on a file read while the other runs on the CPU."],
          },
        ],
      },
      {
        code: "C", title: "Apply the state model", subtitle: "Give the reason for each transition.",
        questions: [
          {
            marks: 3,
            prompt: "State what multi-tasking means and describe how a single-core OS implements it.",
            answer: ["Several processes appear to run together.", "They share CPU time.", "The scheduler chooses which ready process runs for each turn."],
            source: "9618/32 O/N 2024 Q9(b)(i–ii)",
          },
          {
            marks: 2,
            prompt: "Give two circumstances that can move a running process back to ready.",
            answer: ["The running process uses up its time slice.", "A higher-priority process causes the OS to pre-empt it."],
            source: "9618/31 O/N 2023 Q7(c)",
          },
          {
            marks: 5,
            prompt: "A runs, B is ready and C waits for a printer. A requests disk input and B takes over. The printer finishes while B continues. Give the three final states and explain the two I/O transitions.",
            answer: ["A is blocked because it needs disk input.", "B is running.", "C is ready because the printer has finished, but B still holds the CPU."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "Beyond the syllabus · Coursebook p. 371, Figure 20.05 adds New and Terminated. Where do these fit around the three syllabus states?",
      answer: ["A newly admitted process enters the ready state.", "A process completing its last instruction leaves running and terminates.", "Waiting in this figure means blocked."],
    },
  },
  sourceSummary: "Syllabus 16.1 · Coursebook Chapter 20, pp.368–375 · Paper 3",
  sourceDetail: "Figures 20.03 and 20.05 show drivers and process states. Section 20.05 covers the user interface. The main diagram uses the three syllabus states. Cited tasks adapt published questions. Unattributed exercises are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson17Client() {
  return <PaperThreeLesson spec={spec} />;
}
