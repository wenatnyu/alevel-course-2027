import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "08",
  chapter: "14",
  chapterTitle: "Communication and Internet Technologies",
  title: "Application-layer protocols",
  tagline: "Choose a protocol by tracing what moves, who sends it and who receives it.",
  syllabus: "14.1",
  textbook: "TEXTBOOK CH.17 · pp.335–337",
  objectives: [
    "Match HTTP, FTP, SMTP, POP3 and IMAP to specific communication tasks.",
    "Trace how peers exchange pieces of a file using BitTorrent.",
    "Explain the roles of mail clients and mail servers.",
  ],
  starter: {
    prompt: "Mia sends a message from her laptop. Dan reads it on his phone and later sees it marked as read on his tablet. Which steps need different protocols?",
    answer: "SMTP sends the message to a mail server and between servers. IMAP lets both of Dan’s devices access the server mailbox and synchronise the read status.",
  },
  conceptTitle: "What is the user trying to do?",
  concepts: [
    { label: "HTTP", text: "A browser requests a resource and a web server returns a response, such as the HTML for a page." },
    { label: "FTP", text: "A file transfer client can upload a file to a server or download a file from it." },
    { label: "SMTP", text: "A mail app sends a message to its server. The sending server also uses SMTP to pass mail to the recipient’s server." },
    { label: "POP3", text: "A mail app retrieves messages from the server for local use. Settings can allow a copy to stay on the server." },
    { label: "IMAP", text: "Devices work with the same server mailbox. A change such as moving a message into a folder can appear on all devices." },
    { label: "BitTorrent", text: "Peers download pieces from other peers and can upload pieces they already hold. A peer sharing a complete copy is a seed." },
  ],
  model: {
    title: "How does Mia’s email reach Dan?",
    caption: "SMTP carries the message from Mia to her server and on to Dan’s server. Dan synchronises with IMAP or downloads with POP3.",
    code: "Mia → SMTP → sending server → SMTP → receiving server → IMAP or POP3 → Dan",
    note: "Dan can use IMAP to keep the same mailbox on two devices. With POP3, he downloads messages for local use. These are alternative ways to read mail.",
  },
  worked: {
    title: "One file, three peers",
    prompt: "Mia shares a recording in three pieces using BitTorrent. Dan has piece A and Jia has piece B. Who can help Dan get B?",
    steps: [
      "Mia starts with all three pieces. She acts as a seed.",
      "Dan can request B from Jia while Jia requests A from Dan.",
      "Each peer can upload pieces before finishing the download.",
    ],
    answer: "Jia can send B directly to Dan. Mia can also supply B, but she need not send every piece to every peer. The peers share the work of distributing the recording.",
  },
  comparison: {
    title: "Three transfers of the same recording",
    rows: [
      { term: "HTTP", distinction: "The browser requests a resource from a web server.", example: "A student opens a link to the recording." },
      { term: "FTP", distinction: "A file transfer client exchanges files with a server.", example: "A teacher uploads the recording to the school’s FTP server." },
      { term: "BitTorrent", distinction: "Peers exchange pieces directly with one another.", example: "Students can send pieces to classmates while downloading." },
    ],
  },
  practice: {
    title: "What changes when Dan uses webmail?",
    prompt: "Dan opens a webmail page in a browser. The browser displays an email sent from another school. Name a protocol for the web exchange and one for the server-to-server mail transfer.",
    cues: ["What did the browser request?", "Which two computers transferred the message between schools?"],
    answer: "HTTP carries the browser’s request and the web server’s response, usually over a secure connection as HTTPS. SMTP relays the email between the two schools’ mail servers.",
  },
  pitfalls: [
    "SMTP sends mail. POP3 retrieves it. IMAP keeps mailbox changes in sync.",
    "A file extension alone does not identify the protocol. A PDF can travel over HTTP, FTP or BitTorrent.",
    "BitTorrent peers can upload pieces before they hold a complete file. A seed holds a complete copy.",
  ],
  examMethod: [
    "Name the protocol, then state a specific transfer or service.",
    "For mail, identify the sending device, the receiving device and the direction.",
    "For peer-to-peer sharing, describe both a download and an upload by the same peer.",
  ],
  papers: [
    {
      source: "9618/32 O/N 2025 · Q3(b)",
      marks: "4 MARKS",
      prompt: "Describe how BitTorrent distributes a file to several users. Explain what the first sharer and later downloaders can do.",
      cues: [
        { label: "Starting point", text: "Who has the whole file at the start?" },
        { label: "Distribution", text: "What can a peer do after receiving just one piece?" },
      ],
      answer: ["BitTorrent uses a peer-to-peer network.", "An initial seed shares the complete file in pieces.", "Downloaders obtain different pieces directly from other peers.", "As each piece arrives, its recipient can upload that piece to another peer."],
    },
    {
      source: "9618/31 O/N 2025 · Q3(b)",
      marks: "4 MARKS",
      prompt: "A mail app already supports POP3. Name two other protocols for sending or accessing email and describe the job of each.",
      cues: [
        { label: "Outgoing", text: "Which protocol relays mail between servers?" },
        { label: "Incoming", text: "Which protocol keeps a shared view of a server mailbox?" },
      ],
      answer: ["SMTP sends mail from a client to its mail server or relays it between mail servers.", "IMAP gives devices access to the server mailbox and synchronises changes across those devices."],
    },
  ],
  retrieval: ["What does a web server send after an HTTP request?", "What can Dan do with POP3?", "What makes a BitTorrent peer a seed?"],
  retrievalAnswers: [
    "An HTTP response. HTTP defines the exchange. HTML describes the content of a returned web page.",
    "Download messages from a mail server to a local mail app.",
    "The peer has all pieces and makes the complete file available to others.",
  ],
  exit: ["Which protocol relays email between servers?", "Which protocol can upload files to a file server?", "How can Jia supply a piece while her download is incomplete?"],
  exitAnswers: [
    "SMTP.",
    "FTP. A web browser can later retrieve published pages using HTTP.",
    "She can upload any piece she already holds while obtaining others from peers.",
  ],
  homework: {
    instructions: "For each protocol, link the name to the service and identify the devices exchanging data.",
    sections: [
      {
        code: "A", title: "Choose the service", subtitle: "",
        questions: [
          { prompt: "State what HTTP and IMAP each allow a user to do.", answer: ["HTTP lets a browser request and receive web resources.", "IMAP lets a user access and synchronise a mailbox stored on a server."], marks: 2, source: "9618/32 O/N 2025 Q3(a)" },
          { prompt: "Name a protocol for uploading a file to a server and another for relaying mail. Explain each transfer.", answer: ["FTP uploads a file from a client to a file server.", "SMTP relays messages from the sending mail server to the receiving mail server."], marks: 4, source: "9618/32 O/N 2024 Q5(a)" },
          { prompt: "Contrast POP3 and IMAP for someone using a phone and laptop. Recommend one protocol and justify it.", answer: ["POP3 downloads messages for local use.", "IMAP gives both devices access to the server mailbox.", "Choose IMAP so that a message marked as read on one device also appears read on the other."], marks: 4 },
        ],
      },
      {
        code: "B", title: "Mail and file sharing", subtitle: "",
        questions: [
          { prompt: "Name one protocol for sending email and one for receiving it in a mail app.", answer: ["Send using SMTP.", "Retrieve using POP3 or access the mailbox using IMAP."], marks: 2, source: "9618/32 M/J 2024 Q2(b)" },
          { prompt: "A browser displays webmail. Explain two different exchanges that let a message from another school appear there.", answer: ["SMTP relays the message between the schools’ mail servers.", "The browser requests the webmail page using HTTP, normally secured as HTTPS.", "The web server returns the requested page or message data."], marks: 4 },
          { prompt: "Lee holds pieces A and B. Kim holds B and C. The file consists of A, B and C. Explain how both peers can finish without contacting the initial seed.", answer: ["Lee sends A to Kim.", "Kim sends C to Lee.", "Both already have B.", "Both can now assemble the complete file and share it as seeds."], marks: 4 },
        ],
      },
      {
        code: "C", title: "Explain the exchange", subtitle: "Paper 3 practice",
        questions: [
          { prompt: "Identify and describe three application protocols. Choose one each for web pages, local email retrieval and peer-to-peer sharing.", answer: ["HTTP transfers web resources between a browser and a web server.", "POP3 downloads mail from a mail server to a client.", "BitTorrent lets peers exchange pieces of a file directly."], marks: 6, lines: 7, source: "9618/33 O/N 2025 Q4" },
          { prompt: "Explain the peer-to-peer part of BitTorrent file sharing.", answer: ["Users’ computers act as peers on a network.", "They exchange file pieces directly with each other.", "A single central file server need not supply every copy."], marks: 3, lines: 4, source: "9618/32 M/J 2024 Q2(c)" },
          { prompt: "A peer has the entire file but closes the client and stops sharing. Is it still acting as a seed?", answer: "No. A seed must make the complete file available to other peers.", marks: 1, lines: 2 },
        ],
      },
    ],
    challenge: {
      prompt: "Textbook extension, p. 337. A tracker lists peers in a swarm. If none of those peers has piece C, can the tracker supply it merely because it lists them?",
      answer: ["No. In this model a tracker helps peers find one another.", "It does not store the file pieces.", "A peer with C must return before the others can finish."],
    },
  },
  sourceSummary: "Syllabus 14.1, p. 33 · Coursebook Chapter 17, pp. 335–337.",
  sourceDetail: "The six named protocols are HTTP, FTP, SMTP, POP3, IMAP and BitTorrent. Tracker and swarm terminology gives textbook context. The 2025 mark scheme accepts several routes to explaining peer sharing. Cited tasks adapt Paper 3 questions. Other tasks are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson08Client() {
  return <PaperThreeLesson spec={spec} />;
}
