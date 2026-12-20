import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "10",
  chapter: "14",
  chapterTitle: "Communication and Internet Technologies",
  title: "Routers and Chapter 14 review",
  tagline: "Explain one forwarding decision, then trace an entire message from one host to another.",
  syllabus: "14.2",
  textbook: "TEXTBOOK CH.17 · pp.329–339",
  objectives: [
    "Identify the information a router needs to forward a packet.",
    "Predict a next hop using a routing table and explain what changes after a failure.",
    "Connect packet switching with the four TCP/IP layers and a user’s application.",
  ],
  starter: {
    prompt: "A packet is addressed to D. Router A passes it to B. Has A sent it to the wrong destination?",
    answer: "B can be the next hop on a route towards D. The destination IP still identifies D. B makes its own forwarding decision.",
  },
  conceptTitle: "What does a router need to know?",
  concepts: [
    { label: "Destination IP", text: "The router reads this address from the packet header to identify the destination network or host." },
    { label: "Routing table", text: "The router looks up a matching destination. The table tells it which next hop or outgoing interface to use." },
    { label: "Next hop", text: "The next device to receive the packet. This may be another router or the final host on a directly connected network." },
    { label: "Route change", text: "After a failure, an updated routing table may direct later packets towards a different neighbour." },
    { label: "Sequence number", text: "TCP uses sequence information to restore byte order at the destination. A router can forward the packet without reordering the message." },
    { label: "Retransmission", text: "If data fails to arrive intact, a reliable transport protocol such as TCP can cause the sender to send the affected data again." },
  ],
  model: {
    title: "One destination, two possible next hops",
    caption: "Router A on the left can reach D on the right through either router B above or router C below.",
    code: "A → B → D or A → C → D",
    note: "A receives a packet for D. Its routing table can point to B or C. A chooses the next hop and forwards the packet. The next router uses its own table.",
  },
  worked: {
    title: "A link fails after the first packet",
    prompt: "A currently reaches D via B. After packet 1, the A–B link fails. A updates its table to use C.",
    steps: [
      "Packet 1 has already crossed A–B and can continue from B to D.",
      "Packet 2 reaches A. Its header still identifies D.",
      "A now forwards packet 2 to C. C forwards it to D.",
    ],
    answer: "Both packets can reach D by different paths. If packet 2 arrives first, TCP uses sequence information to restore order. No router has to store the complete original message.",
  },
  comparison: {
    title: "Who does what on the journey?",
    rows: [
      { term: "Sender", distinction: "Prepare the message for transmission.", example: "TCP creates segments. IP adds addresses to the packets." },
      { term: "Router", distinction: "Choose the next hop for each packet.", example: "Read destination D, look up D and forward to C." },
      { term: "Receiver", distinction: "Recover the message at the destination.", example: "TCP restores order. Missing data can be retransmitted." },
    ],
  },
  practice: {
    title: "Which part of the upload is missing?",
    prompt: "Packets carrying a file arrive at D in order 3, 1, 4. The receiver expects four parts. What can it deliver now, what is missing and what can the sender do?",
    cues: ["Which part begins the file?", "Where is the first gap?", "Who can send the missing data again?"],
    answer: "Part 1 is available in order. Part 2 is missing. The receiver can buffer 3 and 4. Missing acknowledgements or a timeout can trigger retransmission by the sender. Once 2 arrives, the receiver can restore 1, 2, 3, 4.",
  },
  pitfalls: [
    "Read the destination IP from the header before looking for a route.",
    "A router makes a local decision. Each later router uses its own table.",
    "A route change can help future packets. Data already lost may still need retransmission.",
  ],
  examMethod: [
    "For a router question, describe the address, table entry, next hop and forwarding action.",
    "For a whole-message question, include preparation, independent forwarding and destination recovery.",
    "Read any exclusions before writing. A question may leave out error recovery.",
  ],
  papers: [
    {
      source: "9618/33 M/J 2025 · Q4(b)",
      marks: "4 MARKS",
      prompt: "Describe the steps a router takes when forwarding a packet in a packet-switched network.",
      cues: [
        { label: "Header", text: "Which address is the router looking for?" },
        { label: "Decision", text: "What information does the table supply? What happens next?" },
      ],
      answer: ["The router reads the destination IP address in the packet header.", "It consults its routing table for the destination network.", "The entry identifies an available next hop or gateway.", "The router forwards the packet through the appropriate interface."],
    },
    {
      source: "9618/33 O/N 2025 · Q3",
      marks: "4 MARKS",
      prompt: "Describe how packet switching carries a message across a network. Leave out completeness checks and retransmission.",
      cues: [
        { label: "Preparation", text: "How does each piece carry enough information to reach its destination?" },
        { label: "Journey", text: "What can vary between packets? Where does the message come back together?" },
      ],
      answer: ["The message is divided into packets.", "Each carries a header with the source and destination IP addresses.", "Routers forward packets independently, so they can follow different routes.", "The receiver reassembles the data in order."],
    },
  ],
  retrieval: ["Which protocol relays an email between mail servers?", "Which layer handles the next local frame?", "Why can packet switching suit an occasional email?"],
  retrievalAnswers: [
    "SMTP at the Application layer.",
    "Link. It transfers the frame to the next device on the local network.",
    "Other traffic can share the link between emails and the message can tolerate some delay.",
  ],
  exit: ["What field does a router inspect?", "When can two packets for D leave A by different routes?", "Who restores the TCP data to its original order?"],
  exitAnswers: [
    "The destination IP address in the packet header.",
    "A change to the routing table between arrivals can select a different next hop.",
    "TCP at the receiving host, using sequence information.",
  ],
  homework: {
    instructions: "State the final destination and the next hop separately. For a complete journey, include the work done by both hosts.",
    sections: [
      {
        code: "A", title: "Read the route", subtitle: "",
        questions: [
          { prompt: "Describe how a router forwards a packet in a packet-switched network.", answer: ["Read the destination IP from the header.", "Consult the routing table for a matching destination.", "Select the next hop and forward the packet to it."], marks: 3, source: "9618/31 O/N 2021 Q6(b)" },
          { prompt: "A reaches D via B at cost 3 or C at cost 5. Choose the route with the lower cost. Give the next hop, the final destination and a reason.", answer: ["B is next because its cost of 3 is lower than 5.", "D is the final destination."], marks: 3 },
          { prompt: "The route via B fails. A’s updated table lists only C for D. Explain what happens to a new packet and how C decides what to do.", answer: ["A still reads D as the destination.", "Its new entry sends the packet to C.", "C checks D against its own routing table and forwards the packet to the listed next hop or directly to D if connected."], marks: 4 },
        ],
      },
      {
        code: "B", title: "Recover the message", subtitle: "",
        questions: [
          { prompt: "Describe how a packet-switched network carries a message from the sender to the receiver.", answer: ["Split the data into packets.", "Headers include the destination IP.", "Routers forward packets independently and the receiver reassembles the message in order."], marks: 4, source: "9618/31 M/J 2025 Q3(b)" },
          { prompt: "Explain two ways delivery can still succeed if a packet is lost or a route is blocked.", answer: ["The endpoints detect a gap in the transfer and the sender can retransmit missing data.", "Routers can forward packets independently and choose another available route after a failure."], marks: 4, source: "9618/31 O/N 2025 Q3(c)" },
          { prompt: "Explain why a router can forward a packet without waiting for all parts of an email.", answer: ["Each packet has its own destination address.", "The receiving host handles message reconstruction."], marks: 2 },
        ],
      },
      {
        code: "C", title: "Chapter 14 review", subtitle: "Paper 3 practice",
        questions: [
          { prompt: "Describe the purposes of the Application and Transport layers. Cover both layers.", answer: ["Application provides network services to programs and defines the rules for exchanging messages.", "Transport delivers data to the intended application.", "TCP divides outgoing data into segments and reconstructs an ordered stream on receipt, recovering lost data when needed."], marks: 5, lines: 6, source: "9618/31 M/J 2025 Q3(a)" },
          { prompt: "Two schools use different software. Why can following the same protocols let them exchange messages?", answer: ["Both systems follow a standard set of communication rules.", "This makes the exchange independent of the particular software used."], marks: 2, source: "9618/32 M/J 2024 Q2(a)" },
          { prompt: "Show how one packet carrying a web request uses HTTP, IP and a local frame.", answer: ["HTTP defines the request.", "IP carries the data towards the web server’s IP address.", "Link puts the packet inside a frame for the next local transfer."], marks: 3, lines: 4 },
        ],
      },
    ],
    challenge: {
      prompt: "A file reaches the destination successfully even though the route changes halfway through. Explain how the IP address, next hop and TCP sequence information play different roles.",
      answer: ["The destination IP identifies the same host throughout this example.", "Each router chooses a next hop using its current table, so later packets may take a new path.", "TCP uses sequence information to restore the byte stream even if the packets arrive out of order."],
    },
  },
  sourceSummary: "Syllabus 14.2 with 14.1 review, p. 33 · Coursebook Chapter 17, pp. 329–339.",
  sourceDetail: "The router discussion is on p. 333. The routing costs illustrate the decision in a simplified classroom model. Cited tasks adapt Paper 3 questions and mark schemes. Other tasks are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson10Client() {
  return <PaperThreeLesson spec={spec} />;
}
