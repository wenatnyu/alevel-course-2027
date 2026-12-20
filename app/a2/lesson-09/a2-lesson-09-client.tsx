import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "09",
  chapter: "14",
  chapterTitle: "Communication and Internet Technologies",
  title: "Circuit and packet switching",
  tagline: "Compare a traditional telephone call with the delivery of an email.",
  syllabus: "14.2",
  textbook: "TEXTBOOK CH.17 · pp.330–331",
  objectives: [
    "Describe how a circuit is established, used and released.",
    "Explain how sharing capacity or reserving it affects other users and delivery.",
    "Choose a switching method for a stated application and justify the choice.",
  ],
  starter: {
    prompt: "Two callers on a traditional circuit-switched line pause for ten seconds. Can another call use their reserved capacity during that pause?",
    answer: "No. The channel stays reserved until the call ends. Other channels on the same physical cable may still carry other calls.",
  },
  conceptTitle: "Who gets to use the link?",
  concepts: [
    { label: "Circuit switching", text: "Reserve a channel along a path before sending data. The same path carries the stream until the connection ends." },
    { label: "Packet switching", text: "Divide the message into packets. The network forwards each independently over links shared with other traffic." },
    { label: "Bandwidth", text: "The capacity of a link to carry data. A circuit reserves a share even when idle. Packets from different users can take turns." },
    { label: "Header", text: "Control information sent with a packet. A router uses the destination IP address to decide where to forward it." },
    { label: "Payload", text: "The data a packet carries. Part of an email can be inside the payload." },
    { label: "Reassembly", text: "The receiver puts the parts back in order. For a TCP transfer, sequence information identifies where each part belongs." },
  ],
  model: {
    title: "A circuit lasts for the whole call",
    caption: "Set up the dedicated channel, send a continuous stream along one route, keep the reservation through silence, then release it.",
    code: "Set up → Talk → Pause → Hang up",
    note: "A traditional call needs time to establish its path. Once connected, the callers get a steady share of capacity. During silence that same reservation can waste capacity.",
  },
  worked: {
    title: "Send the same words in an email",
    prompt: "An email contains CALLHOME. In a simplified model the message travels in two parts, CALL and HOME. The second part arrives first.",
    steps: [
      "Each packet carries data and a header with the destination address.",
      "Routers forward the packets independently. One may face a longer queue.",
      "The receiving host uses ordering information to reconstruct the message.",
    ],
    answer: "The receiver puts CALL before HOME to recover CALLHOME. The network needed no dedicated circuit. Reassembly can add delay.",
  },
  comparison: {
    title: "What happens when traffic changes?",
    rows: [
      { term: "Before sending", distinction: "A circuit needs a reserved path.", example: "A packet can leave without reserving an end-to-end channel." },
      { term: "During silence", distinction: "A circuit keeps its capacity.", example: "Other users’ packets can occupy unused capacity." },
      { term: "If a link fails", distinction: "The broken circuit must be replaced.", example: "Later packets can take an available alternative route." },
      { term: "At arrival", distinction: "The circuit carries an ordered stream.", example: "Packets can need reordering, which adds delay." },
    ],
  },
  practice: {
    title: "Choose a link for the school",
    prompt: "A school can reserve a channel for a continuous live audio feed or share capacity for occasional document transfers. Which method suits each task? Give one reason and one cost for each.",
    cues: ["Does the task need a steady rate?", "Can it tolerate short delays?"],
    answer: "A circuit gives the audio feed predictable capacity, but the channel has to be set up. Packet switching lets document transfers share capacity between bursts, but queues and reassembly can increase delay.",
  },
  pitfalls: [
    "A dedicated channel can occupy part of a shared cable. The reservation is what matters.",
    "Packets can take different routes. A stable routing table may send every packet the same way.",
    "Packet networks can carry live voice too. Justify the choice using the stated requirements.",
  ],
  examMethod: [
    "For a difference, compare both methods on the same feature.",
    "For a benefit or drawback, link the feature to an effect on the user.",
    "For suitability, quote a requirement such as a steady rate or occasional bursts.",
  ],
  papers: [
    {
      source: "9618/31 O/N 2024 · Q3(a–b)",
      marks: "5 MARKS",
      prompt: "Describe circuit switching. State one advantage and one disadvantage of using it to transmit data.",
      cues: [
        { label: "Three stages", text: "What happens before, during and after a transfer?" },
        { label: "Effect", text: "What does a reservation mean while speaking and while silent?" },
      ],
      answer: ["The network sets up a dedicated channel before transmission.", "A continuous stream follows that path.", "The connection is released at the end.", "Data arrives in order, but unused capacity cannot be shared during pauses."],
    },
    {
      source: "9618/32 O/N 2024 · Q1(b)",
      marks: "4 MARKS",
      prompt: "State two advantages and two disadvantages of sending a message by packet switching.",
      cues: [
        { label: "Links", text: "Who else can use a link? What happens if it fails?" },
        { label: "Receiver", text: "What work may be needed at the destination?" },
      ],
      answer: ["Many users can share bandwidth.", "Packets can be rerouted around a failed link.", "Reordering packets can delay delivery, and the receiver needs memory to hold packets while it reconstructs the message."],
    },
  ],
  retrieval: ["Why might setting up a circuit delay a short message?", "What is the role of a packet header?", "How can two packets take the same path but have different delays?"],
  retrievalAnswers: [
    "The channel must be reserved before the first data can be sent, even for a few bytes.",
    "It carries control information such as a destination IP address that routers can use.",
    "The queue at a router can be longer when the second packet arrives.",
  ],
  exit: ["Which method reserves a channel?", "Why can packet switching suit email?", "Must packets arrive in sending order?"],
  exitAnswers: [
    "Circuit switching reserves a channel for the connection.",
    "Email is intermittent and can tolerate delay, so sharing capacity between bursts is efficient.",
    "No. Packets travel independently and can arrive out of order.",
  ],
  homework: {
    instructions: "Make each comparison about the same feature. For each recommendation, explain how the method meets the stated need.",
    sections: [
      {
        code: "A", title: "Reserve or share", subtitle: "",
        questions: [
          { prompt: "Describe what happens before, during and after a traditional circuit-switched call.", answer: ["A dedicated channel is established before the call.", "The conversation follows the same route throughout.", "The circuit is released when the call ends."], marks: 3, source: "9618/31 O/N 2024 Q3(a)" },
          { prompt: "A caller pauses. State what happens to the reserved capacity, how this affects another caller and when it can be reused.", answer: ["Capacity remains reserved.", "A second call cannot use that reservation during the pause.", "It becomes available when the first circuit is released."], marks: 3 },
          { prompt: "State one benefit of each switching method. Give two further differences between them.", answer: ["A circuit offers a steady rate.", "Packets can avoid a failed link.", "A circuit requires a path before transmission, while packet switching needs no dedicated path.", "A circuit delivers data in order, while packets can need reordering."], marks: 4, source: "9618/32 O/N 2025 Q4(a–b)" },
        ],
      },
      {
        code: "B", title: "Apply the method", subtitle: "",
        questions: [
          { prompt: "Give two applications suited to packet switching.", answer: ["Sending an email.", "Downloading a document."], marks: 2, source: "9618/32 M/J 2023 Q7(a)" },
          { prompt: "Packets arrive as 3 ‘ET’, 1 ‘SU’, 2 ‘NS’. Recover the text, explain the order used and give two reasons the delays may differ.", answer: ["The text is SUNSET.", "Sort by the sequence labels 1, 2 and 3.", "The packets can use different routes and experience different waiting times in queues."], marks: 4 },
          { prompt: "A library transfers files in short bursts. Recommend a switching method. Explain one efficiency benefit and one possible cost.", answer: ["Choose packet switching.", "Capacity can be shared, so other users transmit between bursts.", "Queuing or reassembly can delay a transfer."], marks: 4 },
        ],
      },
      {
        code: "C", title: "Compare the trade-offs", subtitle: "Paper 3 practice",
        questions: [
          { prompt: "Give two benefits and two drawbacks of circuit switching.", answer: ["A reserved path gives a steady data rate and preserves transmission order.", "Establishing a path takes time and the reserved capacity can be wasted during idle periods."], marks: 4, lines: 5, source: "9618/32 M/J 2025 Q4" },
          { prompt: "Give four paired differences between circuit switching and packet switching.", answer: ["A circuit requires setup while packet switching needs no dedicated path.", "A circuit carries a stream while packet switching divides a message into packets.", "A circuit uses one path while packets may use several.", "Circuits preserve order while packets may arrive out of order."], marks: 4, lines: 6, source: "9618/32 M/J 2023 Q7(b)" },
          { prompt: "A packet-switched route fails. Give one condition and one action that would let later packets arrive.", answer: ["An alternative route must be available.", "Routers can use updated routing information to forward later packets along it."], marks: 2 },
        ],
      },
    ],
    challenge: {
      prompt: "A music studio sends a continuous live feed for 20 minutes, then occasional audio clips for the rest of the day. Explain why the two workloads might justify different choices.",
      answer: ["The live feed can use reserved capacity continuously and benefits from a steady rate.", "During long gaps between clips the same reservation wastes capacity.", "Packet switching shares the link and brief delays are usually acceptable for stored clips."],
    },
  },
  sourceSummary: "Syllabus 14.2, p. 33 · Coursebook Chapter 17, pp. 330–331.",
  sourceDetail: "Section 17.01 introduces the two switching methods. The numbered pieces are a simplified classroom model of ordering. Cited tasks adapt Paper 3 questions and mark schemes. Other tasks are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson09Client() {
  return <PaperThreeLesson spec={spec} />;
}
