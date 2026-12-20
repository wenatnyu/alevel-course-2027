"use client";

import { useState } from "react";
import {
  HomeworkSheet,
  LessonShell,
  Mark,
  type HomeworkSection,
  type SlideData,
} from "../_components/lesson-shell";

import { IllustratedSlide, Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import "../_components/reading.css";
import "./visuals.css";

function Branch({ city }: { city: string }) {
  return (
    <div className="l7-branch">
      <strong>{city} <span>LAN</span></strong>
      <svg viewBox="0 0 212 110" aria-hidden="true">
        {[4, 66].map((y) => (
          <g key={y} transform={`translate(3 ${y})`}>
            <rect width="46" height="30" rx="3" />
            <path d="M23 30v8m-11 0h22" />
          </g>
        ))}
        <path d="M49 19h24v30h21M49 81h24V61h21" />
        <rect x="94" y="44" width="44" height="22" rx="3" />
        <path d="M102 55h1m6 0h1m6 0h1m6 0h5m10 0h25" />
        <circle cx="184" cy="55" r="21" />
        <path d="M173 50h21l-4-4m5 14h-21l4 4" />
        <path className="l7-wan-port" d="M205 55h7" />
      </svg>
    </div>
  );
}

function BranchNetwork() {
  return (
    <figure className="l7-branches" aria-label="Computers share a LAN within each bank branch. A wide area link connects the two LANs in Shanghai and Beijing.">
      <Branch city="Shanghai" />
      <div className="l7-wan"><strong>WAN link</strong></div>
      <Branch city="Beijing" />
    </figure>
  );
}

function Peer({ name, provides }: { name: string; provides: boolean }) {
  return (
    <div className={provides ? "reading-device reading-second" : "reading-device"}>
      <svg aria-hidden="true" viewBox="0 0 60 46">
        <rect x="7" y="3" width="46" height="33" rx="3" />
        <path d="M7 36H3l3 6h48l3-6h-4m-28 0h10" />
      </svg>
      <strong>{name}</strong><span>{provides ? "Server" : "Client"}</span>
    </div>
  );
}

function PeerExchange() {
  const [reversed, setReversed] = useState(false);
  return (
    <figure className="l7-peers" aria-label="File sharing between two peers">
      <div className="reading-exchange" aria-live="polite" aria-atomic="true">
        <Peer name="Mei" provides={reversed} />
        <div className="reading-messages" data-reversed={reversed}>
          <div><b>Request</b>{reversed ? "Send me the video" : "Send me the photo"}</div>
          <div><b>Response</b>{reversed ? "Video file" : "Photo file"}</div>
        </div>
        <Peer name="Sam" provides={!reversed} />
      </div>
      <figcaption>
        <button type="button" onClick={() => setReversed(!reversed)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h17l-4-4M21 16H4l4 4" /></svg>
          Swap roles
        </button>
      </figcaption>
    </figure>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "LAN purpose and characteristics",
    subtitle: "Authentic Paper 1 questions · core slides 03–04",
    marks: 6,
    questions: [
      {
        id: "l7-1",
        marks: 2,
        lines: 3,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>A company has a LAN (local area network).</p><b>Give two benefits of connecting computers to a LAN.</b><p className="question-source">9618/12 M/J 2023 · Q1(a)</p></>,
        answer: (
          <MarkPoints note="Any two distinct benefits · 1 mark each">
            <li>Share files or data, or communicate between devices.</li>
            <li>Share hardware or software resources.</li>
            <li>Manage backups or security centrally.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l7-2",
        marks: 2,
        lines: 3,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><b>Give two characteristics of a LAN.</b><p className="question-source">9618/12 M/J 2023 · Q1(b)</p></>,
        answer: (
          <MarkPoints>
            <li>A LAN covers a small geographical area. <em>[1]</em></li>
            <li>The infrastructure is privately owned or controlled locally. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l7-3",
        marks: 2,
        lines: 4,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><b>Identify two differences between a WAN and a LAN (local area network).</b><p className="question-source">9618/13 M/J 2023 · Q2(a)</p></>,
        answer: (
          <MarkPoints note="Any two paired differences · 1 mark per comparison">
            <li>A WAN covers a larger area than a LAN.</li>
            <li>A WAN can use public or leased infrastructure. A LAN is usually privately owned.</li>
            <li>A WAN is often slower than a LAN.</li>
            <li>A WAN generally has greater exposure to external security threats.</li>
            <li>A WAN needs long-distance links between sites. A LAN connects devices locally.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Client-server model",
    subtitle: "Two authentic scenarios · core slides 05 and 07",
    marks: 8,
    questions: [
      {
        id: "l7-4",
        marks: 4,
        lines: 6,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>A bank allows customers to access their accounts using an application that they can download onto a device such as a smartphone. The system is a client-server model.</p><b>Describe the roles of the different devices in this model.</b><p className="question-source">9618/11 M/J 2024 · Q5(a)</p></>,
        answer: (
          <MarkPoints>
            <li>The bank system is the <strong>server</strong>. <em>[1]</em></li>
            <li>It receives and processes requests. <em>[1]</em></li>
            <li>The smartphone app is the <strong>client</strong>. <em>[1]</em></li>
            <li>It sends a request, waits for the reply and displays the result. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l7-5",
        marks: 4,
        lines: 7,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>A computer game lets users play from any computer with internet access using a web browser. The game allows users to interact with other users.</p><b>Explain why the statement ‘This computer game uses a client-server model’ is correct.</b><p className="question-source">9618/13 M/J 2025 · Q3(c)</p></>,
        answer: (
          <MarkPoints>
            <li>A web server stores each player’s data. <em>[1]</em></li>
            <li>Each player’s computer or browser is a client. <em>[1]</em></li>
            <li>The client sends requests over the internet. <em>[1]</em></li>
            <li>The server performs the action or updates the game data and returns the result. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Peer-to-peer and thick clients",
    subtitle: "Authentic Paper 1 questions · core slides 06 and 08",
    marks: 8,
    questions: [
      {
        id: "l7-6",
        marks: 2,
        lines: 4,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>Melinda and her friends set up a peer-to-peer network between their computers to share data.</p><b>Describe the key features of a peer-to-peer network.</b><p className="question-source">9618/11 M/J 2021 · Q4(a)</p></>,
        answer: (
          <MarkPoints note="Any two features · 1 mark each">
            <li>All computers have equal status.</li>
            <li>Each computer can provide access to data or resources.</li>
            <li>Data is distributed across the network.</li>
            <li>Computers communicate and share resources directly.</li>
            <li>Each computer manages its own security.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l7-7",
        marks: 4,
        lines: 7,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><b>Describe two drawbacks to Melinda and her friends of using a peer-to-peer network.</b><p className="question-source">9618/11 M/J 2021 · Q4(b)</p></>,
        answer: (
          <MarkPoints note="Explain two drawbacks · up to 2 marks per linked explanation">
            <li><strong>No central security.</strong> One poorly protected computer can put the network at risk.</li>
            <li><strong>No central backup.</strong> Melinda may lose a file if nobody has backed it up.</li>
            <li><strong>No central file management.</strong> Friends may work on inconsistent versions.</li>
            <li><strong>Processing overhead.</strong> A computer may slow down while serving other users.</li>
            <li><strong>Availability.</strong> Shared files are inaccessible when the computer hosting them is off.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l7-8",
        marks: 2,
        lines: 4,
        prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>The network runs as a thick-client model.</p><b>Describe what is meant by a thick-client model.</b><p className="question-source">9618/12 M/J 2023 · Q1(e)</p></>,
        answer: (
          <MarkPoints>
            <li>The server does relatively little processing for the client. <em>[1]</em></li>
            <li>The client does most processing locally and can work independently because most resources are installed on it. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson07Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce one clear lesson question: how should computers share resources?",
      prompt: "Ask students to name one thing that becomes easier after two computers are connected.",
      source: "2027–2029 syllabus 2.1 p.16; Coursebook Chapter 2, printed pp.26–29.",
      reference: "Textbook pp. 26–29",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Network foundations and models</h1>
          <p>When you check your bank balance, which computer does the work?</p>
          <SyllabusExtract lesson="07" width={1065} height={510} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Connect the four questions to the official syllabus extract on the opening slide.",
      prompt: "Ask how a network’s geographical scope differs from the roles of its computers.",
      source: "Official Cambridge 9618 syllabus 2027–2029, section 2.1, p.16.",
      reference: "Cambridge p. 16",
      content: (
        <article className="reading-slide">
          <h2>Four questions about a network</h2>
          <dl className="reading-list">
            <div><dt>Purpose</dt><dd>What can people share when their devices are connected?</dd></div>
            <div><dt>Scope</dt><dd>Does the network cover one site or connect distant sites?</dd></div>
            <div><dt>Roles</dt><dd>Who requests a resource and who provides it? Why does that model suit the users?</dd></div>
            <div><dt>Processing</dt><dd>Does the client or the server do most of the work?</dd></div>
          </dl>
          <p className="reading-note">Lesson 08 covers network topologies, packet paths and cloud computing.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 10", core: true,
      focus: "Link concrete benefits to the LAN/WAN distinction.",
      prompt: "Classify a school building and three offices in different cities, then give one networking benefit.",
      source: "Coursebook 2.01, printed pp.27–28; 9618/12 M/J 2023 Q1(a)–(b).",
      reference: "Textbook pp. 27–28",
      content: (
        <article className="reading-slide l7-scope">
          <h2>LAN and WAN</h2>
          <p>Staff share files and printers on a branch’s <strong>LAN</strong>. A <strong className="reading-second">WAN</strong> connects the branches.</p>
          <BranchNetwork />
          <table className="reading-comparison">
            <thead><tr><th scope="col">Feature</th><th scope="col">Local area network (LAN)</th><th scope="col">Wide area network (WAN)</th></tr></thead>
            <tbody>
              <tr><th scope="row">Coverage</th><td>A small area, such as one office.</td><td>A large area, often across cities.</td></tr>
              <tr><th scope="row">Infrastructure</th><td>Usually owned by the organisation.</td><td>Often uses public or leased links.</td></tr>
            </tbody>
          </table>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 13", core: true,
      focus: "Check that students can form paired differences rather than isolated facts.",
      prompt: "Students answer aloud using the sentence frame before the reveal.",
      source: "9618/13 M/J 2023 Q2(a), verified against the published mark scheme.",
      reference: "9618/13 M/J 2023 · Q2(a)",
      content: (
        <article className="reading-slide">
          <h2>Comparing networks</h2>
          <p className="reading-question"><b>Identify two differences</b> between a WAN and a LAN (local area network). <strong>[2]</strong></p>
          <p className="reading-note">Compare the same feature in each sentence. “A LAN …, whereas a WAN …”</p>
          <Reveal id="lan-wan" visible={revealed.has("lan-wan")} onToggle={toggleReveal}>
            <ol>
              <li>A LAN covers a <strong>small area</strong>, whereas a WAN covers a <strong className="reading-second">large area</strong>.</li>
              <li>A LAN usually uses <strong>privately owned infrastructure</strong>, whereas a WAN often uses <strong className="reading-second">public or leased links</strong>.</li>
            </ol>
            <p className="reading-note">Other valid comparisons include speed, security exposure and connection types.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 18", core: true,
      focus: "Teach client-server through a visible request-response sequence.",
      prompt: "Trace the balance request from the app to the bank. Ask what the app displays when the bank replies. Discuss the costs of running and maintaining the server.",
      source: "Coursebook 2.01, printed pp.28–29; 9618/11 M/J 2024 Q5(a).",
      reference: "Textbook pp. 28–29",
      content: (
        <IllustratedSlide
          title="The client–server model"
          showLabel="Server photo"
          backLabel="Back to diagram"
          illustration={
            <figure className="reading-photo">
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/networking/server-racks.jpg`}
                width={4288} height={2848} alt="Rows of server racks in a computing facility." />
              <figcaption>
                <h3>Server racks</h3>
                <p>One rack can hold many computers. A computer acts as a <strong className="reading-second">server</strong> when it provides a service to a client.</p>
                <p>Could a laptop do the same job?</p>
                <small><a href="https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg" target="_blank" rel="noreferrer">NERSC · Photo by Derrick Coetzee</a> · CC0</small>
              </figcaption>
            </figure>
          }
        >
          <p>The <strong>client</strong> requests a service. The <strong className="reading-second">server</strong> processes the request and sends back a response.</p>
          <figure className="reading-exchange" aria-label="The banking app asks for the balance. The bank checks access and sends the balance back to the same app.">
            <div className="reading-device">
              <svg aria-hidden="true" viewBox="0 0 56 56"><rect x="14" y="3" width="28" height="50" rx="5" /><path d="M24 8h8M25 47h6" /></svg>
              <strong>Client</strong><span>Banking app</span>
            </div>
            <div className="reading-messages">
              <div><b>Request</b>Check my balance</div>
              <div><b>Response</b>Your balance is £250</div>
            </div>
            <div className="reading-device reading-second">
              <svg aria-hidden="true" viewBox="0 0 56 56"><rect x="4" y="7" width="48" height="18" rx="3" /><rect x="4" y="31" width="48" height="18" rx="3" /><path d="M11 16h1m6 0h1m14 0h11M11 40h1m6 0h1m14 0h11" /></svg>
              <strong>Server</strong><span>Bank’s system</span>
            </div>
          </figure>
          <dl className="reading-list reading-tradeoffs">
            <div><dt>Benefit</dt><dd>The bank can control access to one set of records and back them up centrally.</dd></div>
            <div><dt>Drawback</dt><dd>If the server is unavailable, the app cannot display the latest balance.</dd></div>
          </dl>
        </IllustratedSlide>
      ),
    },
    {
      time: "5 min · cumulative 23", core: true,
      focus: "Make the equal status and dual role of peers explicit.",
      prompt: "Ask who has the photo. Before swapping roles, ask which way the request and the video will travel. Both laptops can act as client or server.",
      source: "Coursebook p.29; 9618/11 M/J 2021 Q4(a)–(b).",
      reference: "Textbook p. 29",
      content: (
        <article className="reading-slide">
          <h2>The peer-to-peer model</h2>
          <p>Peers have equal status. Either laptop can request a file as a <strong>client</strong> or share one as a <strong className="reading-second">server</strong>.</p>
          <PeerExchange />
          <dl className="reading-list reading-tradeoffs">
            <div><dt>Benefit</dt><dd>Setup costs are low because the friends need no dedicated server.</dd></div>
            <div><dt>Drawback</dt><dd>Each friend manages security and backups. Files on an offline laptop are unavailable.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Turn feature recall into justified model selection.",
      prompt: "Ask which requirement makes each model a good choice.",
      source: "Syllabus 2.1: justify the use of a model for a given situation; Coursebook pp.28–29.",
      reference: "Textbook pp. 28–29",
      content: (
        <article className="reading-slide">
          <h2>Which model fits the situation?</h2>
          <div className="reading-cases">
            <section><h3>A hospital needs to protect patient records.</h3>
              <p>Choose <strong>client–server</strong>. A central server checks staff permissions so that only authorised people can access each record.</p></section>
            <section><h3>Three friends want to share photos at home.</h3>
              <p>Choose <strong className="reading-second">peer-to-peer</strong>. They can share files directly and avoid paying for a dedicated server.</p></section>
          </div>
          <p className="reading-note">To justify a choice, link a feature of the model to a specific need.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Distinguish clients by where processing and resources reside.",
      prompt: "Ask where the program runs and what happens when the server or connection fails.",
      source: "Coursebook pp.28–29; syllabus 2.1 thin/thick clients; 9618/12 M/J 2023 Q1(e).",
      reference: "Textbook pp. 28–29",
      content: (
        <article className="reading-slide">
          <h2>Thin and thick clients</h2>
          <p>The key question is <strong>where the processing happens</strong>.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Feature</th><th scope="col">Thin client</th><th scope="col">Thick client</th></tr></thead>
            <tbody>
              <tr><th scope="row">Processing</th><td>The server does most of the work. The client sends input and displays output.</td><td>The client runs most of the software locally.</td></tr>
              <tr><th scope="row">Connection</th><td>Most work stops if the connection fails.</td><td>Local tasks can often continue offline.</td></tr>
              <tr><th scope="row">Maintenance</th><td>Software updates can be applied centrally.</td><td>Each client needs local updates and security.</td></tr>
            </tbody>
          </table>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Use an authentic past paper scenario to combine roles and request-response language.",
      prompt: "Students write four separate marking points before revealing the scheme.",
      source: "9618/11 M/J 2024 Q5(a), verified against the published mark scheme.",
      reference: "Adapted from 9618/11 M/J 2024 · Q5(a)",
      content: (
        <article className="reading-slide">
          <h2>Banking on a smartphone</h2>
          <p>A customer uses a smartphone app to access a bank account. The system uses the client–server model.</p>
          <p className="reading-question"><b>Describe the roles</b> of the different devices in this model. <strong>[4]</strong></p>
          <Reveal id="bank-model" visible={revealed.has("bank-model")} onToggle={toggleReveal}>
            <ol>
              <li>The smartphone app is the <strong>client</strong>.</li>
              <li>It sends a request, waits for the response and displays the result.</li>
              <li>The bank’s system is the <strong className="reading-second">server</strong>.</li>
              <li>It receives and processes the request and returns the result.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Close with a compact decision sequence students can retrieve next lesson.",
      prompt: "Look for one shared version, WAN, client–server and thin clients. Ask for evidence from the scenario.",
      source: "Syllabus 2.1 synthesis; Coursebook pp.26–29.",
      reference: "Textbook pp. 26–29",
      content: (
        <article className="reading-slide">
          <h2>Can you explain this network?</h2>
          <p>A school connects two campuses in different cities. Staff use a central server to run the timetable software. Their terminals send input and display the results.</p>
          <ol className="reading-prompts">
            <li>What do staff gain by sharing one timetable?</li>
            <li>Is the link between the campuses a <strong>LAN</strong> or a <strong className="reading-second">WAN</strong>? Why?</li>
            <li>Which device requests the timetable? Which provides it?</li>
            <li>Are the terminals <strong>thin</strong> or <strong className="reading-second">thick</strong> clients? What tells you?</li>
          </ol>
          <p className="reading-note">Homework 07 · 8 Paper 1 questions · 22 marks</p>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Provide a slower worked example for students who need more concrete network benefits.",
      prompt: "For each benefit, ask what is shared and who gains.",
      source: "Coursebook pp.27–28; syllabus 2.1 purpose and benefits.",
      reference: "Textbook pp. 27–28",
      content: (
        <article className="reading-slide">
          <h2>Why connect computers?</h2>
          <dl className="reading-list">
            <div><dt>Share data</dt><dd>Teachers open the same up-to-date timetable.</dd></div>
            <div><dt>Share resources</dt><dd>A whole class can use a single printer.</dd></div>
            <div><dt>Communicate</dt><dd>Staff send messages between campuses.</dd></div>
            <div><dt>Manage access</dt><dd>One administrator can set permissions and schedule backups.</dd></div>
          </dl>
          <p className="reading-note">When you give a benefit, name the task that becomes easier and who benefits.</p>
        </article>
      ),
    },
    {
      time: "7 min", core: false,
      focus: "Offer additional model-selection practice without adding new syllabus content.",
      prompt: "Students complete both justification chains orally or in writing.",
      source: "Syllabus-style original practice based on 2.1 model justification.",
      reference: "Original practice",
      content: (
        <article className="reading-slide">
          <h2>Choose a network model</h2>
          <p>For each situation, choose <strong>client–server</strong> or <strong className="reading-second">peer-to-peer</strong>. Explain how one feature meets a specific need.</p>
          <div className="reading-cases">
            <section><h3>An online shop</h3><p>Customers need secure accounts. Every order must update the same stock records immediately.</p></section>
            <section><h3>A temporary project team</h3><p>Four people need to share files for one afternoon. They have no budget for a dedicated server.</p></section>
          </div>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Repair three common misconceptions explicitly.",
      prompt: "Students correct every statement using one precise sentence.",
      source: "Misconception check derived from syllabus 2.1 and Coursebook pp.27–29.",
      reference: "Textbook pp. 27–29",
      content: (
        <article className="reading-slide">
          <h2>Correct these three statements</h2>
          <div className="reading-cases reading-corrections">
            <section><h3>“A WAN is the internet.”</h3><p>A WAN links distant sites. A bank can operate a private WAN.</p></section>
            <section><h3>“A server must be a powerful computer.”</h3><p>Any computer that provides a service to a client can act as a server.</p></section>
            <section><h3>“A thin client is a small computer.”</h3><p>A thin client relies on the server for most processing, whatever its size.</p></section>
          </div>
        </article>
      ),
    },
  ];

  const homework = <HomeworkSheet lessonNumber="07" title="Network Foundations and Models" marks={22} minutes={35} syllabusLabel="SYLLABUS 2.1 · p.16" sourceLabel="8 AUTHENTIC PAPER 1 QUESTIONS" instructions="Answer every question. All wording is taken from Cambridge 9618 question papers; the answer toggle gives a concise version of the corresponding published mark scheme. Write one distinct point for each mark." sections={homeworkSections} />;

  return <LessonShell lessonNumber="07" minimal defaultCoreOnly textbookHref="../textbook/lesson-07/" textbookLabel="Coursebook reading · pp.26–29" chapterNoteHref="../notes/chapters/#as-2" chapterNoteLabel="Chapter 2 ZNotes" slides={slides} homework={homework} courseMapHref="../#as-2" additionalSourceLinks={[{ href: "https://znotes.org/caie/as-level/computer-science-9618/theory/communication/", label: "ZNotes Communication" }]} sourceSummary="Official 2027–2029 syllabus 2.1 p.16 · Coursebook Chapter 2 printed pp.26–29 · Chapter 2 ZNotes · original 2021 and 2023–2025 Paper 1 question papers and published mark schemes." sourceDetail="Homework questions come from 9618/11 M/J 2021 Q4(a)–(b), 9618/12 M/J 2023 Q1(a),(b),(e), 9618/13 M/J 2023 Q2(a), 9618/11 M/J 2024 Q5(a), and 9618/13 M/J 2025 Q3(c)." />;
}
