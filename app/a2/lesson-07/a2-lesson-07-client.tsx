import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "07",
  chapter: "14",
  chapterTitle: "Communication and Internet Technologies",
  title: "Protocols and the TCP/IP stack",
  tagline: "Follow one request from a browser to a web server.",
  syllabus: "14.1",
  textbook: "TEXTBOOK CH.17 · pp.331–335",
  objectives: [
    "Explain why computers need agreed communication rules.",
    "Trace a message down one stack and up another.",
    "Distinguish the jobs of the Application, Transport, Internet and Link layers.",
  ],
  starter: {
    prompt: "A laptop sends 04/05. The server reads 5 April. How could the laptop have meant 4 May?",
    answer: "One side uses day/month and the other uses month/day. Agreeing on the field order makes the same message mean the same thing to both computers.",
  },
  conceptTitle: "How do computers agree on meaning?",
  concepts: [
    { label: "Protocol", text: "An agreed set of rules for communication. It can define the message format, the order of exchanges and the expected response." },
    { label: "Interoperability", text: "Different devices can exchange and interpret messages if they follow the same rules." },
    { label: "Protocol stack", text: "Protocols work in layers. Each layer uses the services of the one below and serves the one above." },
    { label: "Interface", text: "The agreed way two neighbouring layers pass data and requests to one another on a host." },
    { label: "Encapsulation", text: "As data moves down the stack, a layer can add its own control information around the data it receives." },
    { label: "Decapsulation", text: "On receipt, each layer checks and removes its own control information before passing the contents up." },
  ],
  model: {
    title: "Four layers carry one request",
    caption: "At the sender, HTTP forms the request. TCP adds port and sequence information, IP adds addresses and Link sends a frame.",
    code: "Application → Transport → Internet → Link",
    note: "Use four layers in 2027. In coursebook Figure 17.02, Network maps to Internet. Data Link + Physical map to Link. The extra split is textbook context only.",
  },
  worked: {
    title: "Which information gets the page to you?",
    prompt: "A server sends a timetable back. Your laptop is running a browser and a mail app at the same time.",
    steps: [
      "The server puts the timetable in an HTTP response.",
      "TCP divides the data into segments and adds port and sequence information.",
      "IP addresses the packets to your laptop. Link sends each packet in a frame to the next device.",
    ],
    answer: "At your laptop, Link passes the packet to Internet. TCP uses the connection’s ports to deliver the ordered data to the browser. The browser interprets the HTTP response.",
  },
  comparison: {
    title: "Which layer answers each question?",
    rows: [
      { term: "Application", distinction: "What service does the program need?", example: "HTTP defines a web request and response." },
      { term: "Transport", distinction: "Which application gets the data?", example: "TCP uses ports and restores byte order." },
      { term: "Internet", distinction: "Which host is the destination?", example: "IP addresses guide routing across networks." },
      { term: "Link", distinction: "How does the packet cross this link?", example: "Ethernet carries it in a local frame." },
    ],
  },
  practice: {
    title: "A gap in the timetable",
    prompt: "TCP segments arrive out of order and some data is missing. Explain how the browser can still receive a complete page in order.",
    cues: ["What tells TCP where the bytes belong?", "What happens if the sender receives no acknowledgement?"],
    answer: "TCP uses sequence numbers to put received data in order. Acknowledgements indicate what has arrived. A gap or timeout can cause the sender to retransmit missing data. TCP delivers the ordered stream to the browser.",
  },
  pitfalls: [
    "The browser uses Application protocols. The browser itself is a program.",
    "A destination IP address identifies the host. A TCP port helps identify the application on that host.",
    "The Link layer handles one local transfer. IP supports delivery across networks.",
  ],
  examMethod: [
    "For interaction, trace both directions and mention the interface between neighbours.",
    "For purpose, give an action and the information each layer uses.",
    "For a 2027 stack diagram, label all four layers in order.",
  ],
  papers: [
    {
      source: "9618/32 M/J 2025 · Q3(b)",
      marks: "4 MARKS",
      prompt: "Trace the use of the TCP/IP stack as a message goes between two hosts over the internet. Focus on the handovers. Omit the individual layers’ functions.",
      cues: [
        { label: "Sender", text: "Where does the message enter the stack?" },
        { label: "Receiver", text: "Which way does the message travel and which layers can exchange data?" },
      ],
      answer: ["At the sender, the application supplies the message at the top of the stack.", "Data passes down to Link.", "Each handover occurs between adjacent layers through their interface.", "At the receiver, the message moves up from Link to Application."],
    },
    {
      source: "9618/33 M/J 2025 · Q4(a)",
      marks: "5 MARKS",
      prompt: "Describe the purposes of the Internet and Link layers. Give at least two points for each layer.",
      cues: [
        { label: "Internet", text: "How is the destination host identified across networks?" },
        { label: "Link", text: "What carries an IP packet between directly connected devices?" },
      ],
      answer: ["Internet adds the source and destination IP addresses, identifies the target network and host, and supports routing towards that host.", "Link packages the IP packet in a frame and transfers it across the local link to the next device."],
    },
  ],
  retrieval: ["What makes up a protocol suite?", "How can a receiver find the HTTP request inside a frame?", "Which layers work directly with Transport?"],
  retrievalAnswers: [
    "Several protocols cooperate to deliver a communication service. HTTP, TCP and IP each perform a different part of a web transfer.",
    "Link extracts the IP packet, Internet extracts the TCP segment and Transport delivers the ordered request data to Application.",
    "Application above and Internet below.",
  ],
  exit: ["Why can two different operating systems exchange a page?", "Give the four layers in receiving order.", "Which layer uses sequence numbers in this example?"],
  exitAnswers: [
    "Both systems implement the same protocols and interpret the messages consistently.",
    "Link → Internet → Transport → Application.",
    "Transport. TCP uses sequence numbers to put data in order.",
  ],
  homework: {
    instructions: "Use the four 2027 layer names. Make clear whether you are describing the sender or the receiver.",
    sections: [
      {
        code: "A", title: "Communication rules", subtitle: "",
        questions: [
          { prompt: "Why do computers need protocols to communicate?", answer: ["Protocols set agreed rules.", "This lets computers from different manufacturers interpret each other’s messages."], marks: 2, source: "9618/31 O/N 2025 Q3(a)" },
          { prompt: "List the four TCP/IP layers in order from a sending program to the network.", answer: ["1. Application [1]", "2. Transport [1]", "3. Internet [1]", "4. Link [1]"], marks: 4, lines: 2 },
          { prompt: "A new email program uses the Application layer. Explain three things this layer does and give one example of an application protocol.", answer: ["It provides network services to programs, defines how they exchange messages and passes data to or from Transport.", "SMTP is an example used to send mail."], marks: 4 },
        ],
      },
      {
        code: "B", title: "One web request", subtitle: "",
        questions: [
          { prompt: "Explain how the different layers of a TCP/IP stack interact on a host.", answer: ["A program uses the top layer.", "Only adjacent layers exchange data through defined interfaces.", "Layers add control information as the message passes down.", "Link accesses the network hardware."], marks: 4, source: "9618/31 O/N 2024 Q4" },
          { prompt: "For a web request, distinguish the destination IP address from the destination TCP port. Name each layer and its task.", answer: ["Internet uses the IP address to identify the destination host across networks.", "Transport uses the port to deliver the data to the correct service on that host."], marks: 4 },
          { prompt: "Why does a web server need TCP sequence numbers if it already knows the sender’s IP address?", answer: ["An IP address identifies a host.", "Sequence numbers tell TCP where the bytes belong so it can put the data in the correct order."], marks: 2 },
        ],
      },
      {
        code: "C", title: "Layer responsibilities", subtitle: "Paper 3 practice",
        questions: [
          { prompt: "Outline what Transport and Internet do when sending data. Cover both layers.", answer: ["At Transport, TCP segments the data, numbers the bytes and handles retransmission when needed.", "Internet adds source and destination IP addresses and supports routing each packet towards its destination."], marks: 5, lines: 6, source: "9618/31 O/N 2022 Q2" },
          { prompt: "Explain the role of the Application layer when a browser requests a page.", answer: ["It provides access to a network service for the browser.", "HTTP defines the request and response.", "The layer passes request data to Transport and receives the response data from it."], marks: 3, lines: 4, source: "9618/32 O/N 2024 Q5(b)" },
          { prompt: "A student labels the bottom of a four-layer stack ‘Data Link’ and ‘Physical’. How should the diagram change for 2027?", answer: ["Combine those lower functions into a single Link layer.", "Place Internet directly above it."], marks: 2 },
        ],
      },
    ],
    challenge: {
      prompt: "A web page still loads after the laptop changes from Ethernet to Wi-Fi. Which part of the model changed, and why can the web exchange use the same rules?",
      answer: ["Link handles a different local frame and medium.", "Its interface still lets Internet send IP packets.", "The browser and server can therefore use the same HTTP rules over a new connection."],
    },
  },
  sourceSummary: "Syllabus 14.1, p. 33 · Coursebook Chapter 17, pp. 331–335.",
  sourceDetail: "The 2027 syllabus uses Application, Transport, Internet and Link. Figure 17.02 in the coursebook shows an alternative five-layer model. Cited tasks adapt Paper 3 questions and mark schemes. Other tasks are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson07Client() {
  return <PaperThreeLesson spec={spec} />;
}
