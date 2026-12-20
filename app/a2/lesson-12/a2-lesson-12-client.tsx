import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "12",
  chapter: "15",
  chapterTitle: "Hardware and Virtual Machines",
  title: "Parallel processing architectures",
  tagline: "Count instruction and data streams to classify a parallel system.",
  syllabus: "15.1",
  textbook: "TEXTBOOK CH.18 · pp.344–346",
  objectives: [
    "Identify SISD, SIMD, MISD and MIMD.",
    "Trace independent and shared instructions on data streams.",
    "Explain how a massively parallel computer coordinates work.",
  ],
  starter: {
    prompt: "Four units brighten four pixels at once. How many instructions are they following if one controller broadcasts ADD 10?",
    answer: "One instruction stream. All four units apply the same instruction to different pixel values, so this is SIMD.",
  },
  conceptTitle: "What should we count?",
  concepts: [
    {
      label: "Instruction stream",
      text: "A sequence of instructions issued by a controller. A single stream can direct many processing units at once.",
    },
    {
      label: "Data stream",
      text: "The sequence of values being processed. Pixel values from different image positions can form separate streams.",
    },
    { label: "Processing unit", text: "Hardware that carries out an operation. Count the streams it follows before choosing an architecture." },
    { label: "Synchronous work", text: "Units following a shared SIMD instruction carry out the same operation in step on different values." },
    { label: "Independent work", text: "MIMD processors can each fetch their own instructions and work at different rates on separate data." },
    {
      label: "Massively parallel computer",
      text: "Very many processors cooperate on parts of a large computation. Networked nodes can exchange messages to combine results.",
    },
  ],
  model: {
    title: "Two questions identify the architecture",
    code: "SISD is single instruction, single data. SIMD is single instruction, multiple data. MISD is multiple instruction, single data. MIMD is multiple instruction, multiple data.",
    note: "Read the row first, then the column. The first pair of letters describes instructions. The second describes data. Different streams can happen to contain the same number.",
    caption: "SISD is single instruction, single data. SIMD is single instruction, multiple data. MISD is multiple instruction, single data. MIMD is multiple instruction, multiple data.",
  },
  worked: {
    title: "Can one sensor feed several algorithms?",
    prompt: "A controller sends the same stream of temperature readings to two independent units. One detects a sudden change. The other checks a fixed limit.",
    steps: [
      "Count the algorithms running independently.",
      "Count the distinct input streams they receive.",
      "Combine the two counts to select the acronym.",
    ],
    answer: "MISD. Multiple instruction streams test one shared data stream. This is a conceptual example of a rare architecture.",
  },
  comparison: {
    title: "Three ways to work in parallel",
    rows: [
      {
        term: "SIMD",
        distinction: "One controller issues the same operation across several data streams.",
        example: "Add 10 to different pixels at the same time.",
      },
      {
        term: "MISD",
        distinction: "Independent instruction streams process the same data stream.",
        example: "Run different safety checks on one sensor feed.",
      },
      {
        term: "MIMD",
        distinction: "Independent processors can run different instructions on different data.",
        example: "Simulate wind in one region while modelling rain elsewhere.",
      },
    ],
  },
  practice: {
    title: "Build a weather forecast",
    prompt: "A forecast splits a large map across thousands of networked computers. Each calculates a region. How do they cooperate, and why are messages needed?",
    cues: [
      "Where does the work divide?",
      "What crosses the boundary of two regions?",
    ],
    answer: "The computers work on separate regions simultaneously. They send neighbouring temperatures and wind speeds across the network so the next time step uses updated boundary values. The results combine into one forecast.",
  },
  pitfalls: [
    "Parallel stages in a pipeline do not by themselves imply SIMD.",
    "Different data streams can hold equal values at a given instant.",
    "A large processor count alone does not describe how the computers cooperate.",
  ],
  examMethod: [
    "Describe both streams before naming the architecture.",
    "Explain whether a controller broadcasts or processors work independently.",
    "For massive parallelism, connect scale to a common task and message exchange.",
  ],
  papers: [
    {
      source: "9618/32 O/N 2023 · Q10",
      marks: "4 MARKS",
      prompt: "Describe SIMD and MISD architectures. Explain what the processing units do in each case.",
      cues: [
        { label: "SIMD", text: "Which item is broadcast?" },
        { label: "MISD", text: "What does every processor receive?" },
      ],
      answer: ["SIMD units carry out one shared instruction on different data streams simultaneously.", "In MISD, different instruction streams operate independently on the same data stream."],
    },
    {
      source: "9618/31 O/N 2023 · Q5",
      marks: "4 MARKS",
      prompt: "Describe the features of SISD and MIMD architectures.",
      cues: [
        { label: "SISD", text: "How is the next instruction selected?" },
        { label: "MIMD", text: "Must every unit execute in step?" },
      ],
      answer: ["In SISD a single processor executes instructions sequentially on one data stream.", "In MIMD several processors work independently and can execute different instructions on different streams of data."],
    },
  ],
  exit: [
    "Which streams differ in SIMD?",
    "Can MIMD processors work at different rates?",
    "Why exchange messages in a parallel forecast?",
  ],
  exitAnswers: [
    "The data streams. The instruction stream is shared.",
    "Yes. They can fetch and execute their instructions independently.",
    "A region may need the latest results from a neighbouring region.",
  ],
  retrieval: [
    "One controller doubles 64 values in parallel. Which architecture?",
    "One unit doubles 64 values in sequence. Which architecture?",
    "What distinguishes massive parallelism?",
  ],
  retrievalAnswers: [
    "SIMD. One instruction controls operations on multiple data streams.",
    "SISD in this model. One processor follows one stream of instructions and data.",
    "Very many interconnected processors cooperate simultaneously on one large task.",
  ],
  homework: {
    instructions: "Use both instruction and data streams to support each classification.",
    sections: [
      {
        code: "A",
        title: "Classify the streams",
        subtitle: "Explain how instructions and data are supplied.",
        questions: [
          {
            marks: 6,
            prompt: "Identify the three architectures other than SISD. Describe each using instruction streams and data streams.",
            answer: ["SIMD applies one instruction stream to multiple data streams.", "MISD applies multiple instruction streams to one data stream.", "MIMD allows independent instruction streams on different data streams."],
            source: "9618/32 M/J 2022 Q5",
          },
          {
            marks: 2,
            prompt: "One processor checks one ticket after another in a single sequence. Classify the system and justify your choice.",
            answer: ["SISD.", "A single instruction stream processes a single sequence of ticket records."],
          },
          {
            marks: 2,
            prompt: "Why can four equal pixel values still form part of a SIMD calculation?",
            answer: ["The positions are independent data items even when the values match.", "One shared instruction operates on them simultaneously."],
          },
        ],
      },
      {
        code: "B",
        title: "Apply the architectures",
        subtitle: "Support each answer using the problem.",
        questions: [
          {
            marks: 3,
            prompt: "Two units apply different checks to the same pressure readings. Identify the architecture and justify both stream counts.",
            answer: ["MISD.", "Separate instructions perform different checks.", "Both units receive the same pressure data stream."],
          },
          {
            marks: 4,
            prompt: "A graphics unit brightens many pixels together. Separately, one processor runs a physics model while another decodes audio. Classify and explain both arrangements.",
            answer: ["SIMD when one instruction brightens separate pixels together.", "MIMD when independent processors run different instructions on physics data and audio data."],
          },
          {
            marks: 3,
            prompt: "Outline the characteristics of a massively parallel computer.",
            answer: ["Very many interconnected processors work simultaneously on coordinated parts of a task.", "They exchange messages across a network."],
            source: "9618/31 M/J 2023 Q8",
          },
        ],
      },
      {
        code: "C",
        title: "From processing units to a network",
        subtitle: "Explain how an architecture solves a problem.",
        questions: [
          {
            marks: 4,
            prompt: "Describe the features of SISD and MIMD.",
            answer: ["SISD executes one instruction stream sequentially on one data stream.", "MIMD has many independent processors that can execute different instructions on separate data streams."],
            source: "9618/31 O/N 2023 Q5",
          },
          {
            marks: 3,
            prompt: "Explain how a massively parallel computer could render a film.",
            answer: ["Divide the frames among a large number of networked computers.", "Render different frames in parallel.", "Send completed frames back for assembly in order."],
          },
          {
            marks: 3,
            prompt: "Why is an overlapped fetch, decode and execute sequence insufficient evidence for SIMD?",
            answer: ["Different instructions occupy different stages.", "They may all belong to one sequential stream.", "SIMD requires the same instruction applied to different data streams simultaneously."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "Two independent processors happen to add at the same instant. Must the system be SIMD?",
      answer: ["No. Independent instruction streams can coincide.", "Check whether both additions came from one broadcast instruction or independent controllers."],
    },
  },
  sourceSummary: "Syllabus 15.1 · Coursebook Chapter 18, pp.344–346 · Paper 3",
  sourceDetail: "See Chapter 18, pp.344–346, on instruction streams and message passing. Paper 3 questions follow 2023 October/November Q5 on variant 31 and Q10 on variant 32. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson12Client() {
  return <PaperThreeLesson spec={spec} />;
}
