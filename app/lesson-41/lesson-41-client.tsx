import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

const spec = {
  lessonNumber: "41",
  chapter: "9",
  chapterTitle: "Algorithm Design and Problem-solving",
  title: "Abstraction and decomposition",
  tagline: "Decide what a model needs before dividing the work into modules.",
  syllabus: "9.1",
  textbook: "TEXTBOOK CH.12 · pp.179–180",
  objectives: [
    "Identify information essential to a stated purpose.",
    "Use a map to explain how purpose changes a model.",
    "Break a problem into tasks that can become program modules.",
  ],
  starter: {
    prompt: "A school map shows every tree but leaves out the paths. Can a visitor use it to find the hall?",
    answer: "The map needs places and the paths connecting them. Tree locations add little to this task.",
  },
  conceptTitle: "Which details matter for this task?",
  concepts: [
    { label: "Purpose", text: "State the task first. A visitor needs a way from the gate to the hall." },
    { label: "Abstraction", text: "Keep the essential details and omit the rest. A route map can leave out building colours." },
    { label: "Decomposition", text: "Split the problem into smaller tasks. Find a route, then display the directions." },
    { label: "Model", text: "A simplified representation. A map can show which places connect without reproducing their exact shape." },
    { label: "Operation", text: "Something the system must do with its data, such as checking whether a route is open." },
    { label: "Module", text: "A named part of a program with a defined task. It may be implemented as a procedure or a function." },
  ],
  model: {
    title: "What must the route planner know?",
    code: "Places\n   Gate, Gym, Hall\n\nPaths\n   Gate — Gym     3 minutes\n   Gym  — Hall    4 minutes\n   Gate — Hall   12 minutes\n\nTask\n   Find the quickest route",
    note: "Gate → Gym → Hall takes 7 minutes. Distance on the drawing cannot tell us that. The walking times can.",
  },
  worked: {
    title: "Model a seat booking",
    prompt: "A student chooses a seat for the school play. Prevent two bookings for one seat at the same show.",
    steps: [
      "Identify the show and seat.",
      "Store the student ID against the booking.",
      "Check that the show and seat pair is still free.",
    ],
    answer: "Keep ShowID, SeatID and StudentID. A booking for Friday does not block the same seat on Saturday. The seat colour does not affect availability.",
  },
  comparison: {
    title: "Three decisions in a booking system",
    rows: [
      { term: "Abstraction", distinction: "Choose the facts needed.", example: "Keep SeatID and ShowID. Omit seat colour." },
      { term: "Decomposition", distinction: "Divide the work into tasks.", example: "Check availability, save a booking and send a receipt." },
      { term: "Refinement", distinction: "Add detail to one task.", example: "Look up the selected show and seat together. Reject a match." },
    ],
  },
  practice: {
    title: "Does a library need the cover colour?",
    prompt: "A school library lends individual copies. A pupil can borrow two books with the same title. Choose three essential values and two operations.",
    cues: [
      "How will you tell two copies apart?",
      "Which fact tells you a loan is late?",
    ],
    answer: "Store CopyID, PupilID and DueDate. Record a loan and process a return. A title alone cannot distinguish copies.",
  },
  pitfalls: [
    "Name the task before rejecting a detail. A walking time matters for the fastest route.",
    "Choose operations that act on the data. “Customer ID” is a value. “Record a hire” is an operation.",
    "Explain what each module does and how it could be tested.",
  ],
  examMethod: [
    "State the purpose.",
    "Link one retained fact to a decision.",
    "Name the smaller tasks and give a benefit of the split.",
  ],
  papers: [
    {
      source: "9618/21 O/N 2022 · Q2(a)–(b)",
      marks: "5 MARKS",
      prompt: "Customers hire a car for a number of days. Explain abstraction, give four facts to store per hire and identify two operations.",
      cues: [
        { label: "Data", text: "Who hired what, when and for how long?" },
        { label: "Actions", text: "What changes when a car comes back?" },
      ],
      answer: ["Retain only details needed for car hire [1].", "Store customer ID, car registration, start date and number of days [1 per pair].", "Calculate the cost and record the return [2]."],
    },
    {
      source: "9618/21 M/J 2025 · Q1(c)",
      marks: "3 MARKS",
      prompt: "Explain how decomposition helps a shop develop a stock control program.",
      cues: [
        { label: "Context", text: "Consider a delivery and a sale." },
        { label: "Benefit", text: "What could you test in isolation?" },
      ],
      answer: ["Split stock control into smaller tasks.", "Use separate modules to receive deliveries and subtract sales.", "Test each stock update independently, which helps isolate faults."],
    },
  ],
  retrieval: [
    "Why is a photo a poor route model?",
    "Why name a task CheckSeat rather than Screen2?",
    "Can a smaller model be more useful?",
  ],
  retrievalAnswers: [
    "It includes irrelevant detail and may hide usable paths.",
    "The first name tells us what the module must do.",
    "Yes. Keeping only connections makes a route easier to trace.",
  ],
  exit: [
    "Which detail can a route map omit?",
    "When is walking time essential?",
    "Give two tasks in a route planner.",
  ],
  exitAnswers: [
    "Roof colour, because it does not affect connections.",
    "When the aim is to minimise the time taken.",
    "Find a route and display the directions.",
  ],
  homework: {
    instructions: "State the purpose of each model. Use details from the situation to support your answer.",
    sections: [
      {
        code: "A",
        title: "Choosing essential details",
        subtitle: "Use the purpose of the model",
        questions: [
          {
            prompt: "Explain abstraction and give one benefit for a school route map.",
            answer: ["Keep facts needed to find a route and remove unnecessary detail.", "Showing only places and connections makes the route easier to follow."],
            marks: 3,
          },
          {
            prompt: "Define decomposition. Explain how it helps a programmer build a large system.",
            answer: ["Break a complex problem into smaller tasks.", "Each can become a module and can be tested independently."],
            marks: 3,
          },
          {
            prompt: "For a map showing the fastest walk between classrooms, give two essential details and two you could omit.",
            answer: ["Keep paths between rooms and the time taken on each.", "Omit wall colours and furniture styles."],
            marks: 4,
          },
        ],
      },
      {
        code: "B",
        title: "Booking a seat",
        subtitle: "Apply both techniques",
        questions: [
          {
            prompt: "A school stages several plays. Give four items to store for a seat booking so staff can check the ticket at the door.",
            answer: ["Show identifier", "Performance date and time", "Seat number", "Student ID"],
            marks: 4,
          },
          { prompt: "Decompose booking a seat into four tasks.", answer: ["Collect the request.", "Check availability.", "Save the booking.", "Issue the ticket."], marks: 4 },
          {
            prompt: "Why is CheckAvailability a more useful module name than Screen2?",
            answer: ["It identifies the task.", "It gives the programmer a specific behaviour to test."],
            marks: 2,
          },
        ],
      },
      {
        code: "C",
        title: "Paper 2 and practice",
        subtitle: "Apply the terminology",
        questions: [
          {
            prompt: "A customer hires a car for a number of days. Explain abstraction, give four data items per hire and name two operations.",
            answer: ["Keep only information required for the hire [1].", "Customer ID, registration, start date and duration [1 per pair].", "Start a hire and record a return [2]."],
            marks: 5,
            lines: 6,
            source: "9618/21 O/N 2022 Q2(a)–(b)",
          },
          {
            prompt: "Explain how decomposition helps develop a shop’s stock control system.",
            answer: ["Break the task into sub-problems.", "Create modules to add deliveries and deduct sales.", "Test each module separately to find errors."],
            marks: 3,
            lines: 3,
            source: "9618/21 M/J 2025 Q1(c)",
          },
          {
            prompt: "How does decomposition differ from stepwise refinement?",
            answer: ["Decomposition separates tasks.", "Refinement adds detail to a task until it can be implemented."],
            marks: 2,
          },
        ],
      },
    ],
    challenge: {
      prompt: "A map designed for walking is reused for a wheelchair route. Name one new detail and explain why it matters.",
      answer: ["Store whether a path uses stairs without a ramp.", "A connected path may be inaccessible."],
    },
  },
  sourceSummary: "Cambridge 9618 syllabus 2027–2029 section 9.1 · Coursebook Chapter 12 pp. 179–180 · Chapter 9 ZNotes · Paper 2 questions and mark schemes.",
  sourceDetail: "The map extends Coursebook task 12.01 on p. 179. Classroom examples use a school play and library. Practice adapts 9618/21 O/N 2022 Q2(a)–(b) and 9618/21 M/J 2025 Q1(c).",
} satisfies PaperTwoLessonSpec;

export default function Lesson41Client() {
  return <PaperTwoLesson spec={spec} />;
}
