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

const layouts = [
  { name: "BUS", description: "All hosts share one backbone cable." },
  { name: "STAR", description: "Each host has its own link to a central device." },
  { name: "MESH", description: "There are several routes between hosts." },
  { name: "HYBRID", description: "Different layouts join to form one network." },
] as const;

type Layout = (typeof layouts)[number]["name"];

function Switch({ x }: { x: number }) {
  return (
    <g className="l8-switch">
      <rect x={x - 46} y="68" width="92" height="44" rx="5" />
      <text x={x} y="91">Switch</text>
    </g>
  );
}

function Arrow({ x, y, angle = 0 }: { x: number; y: number; angle?: number }) {
  return <path d="M-5 -6 2 0 -5 6" transform={`translate(${x} ${y}) rotate(${angle})`} />;
}

function Topology({ type, trace = false, broken = false }: {
  type: Layout;
  trace?: boolean;
  broken?: boolean;
}) {
  function host(label: string, x: number, y: number) {
    const active = trace && (label === "A" || label === "D");
    return (
      <g className={active ? "l8-endpoint" : undefined}>
        <circle cx={x} cy={y} r="21" />
        <text x={x} y={y + 1}>{label}</text>
      </g>
    );
  }

  const descriptions = {
    BUS: "Four hosts tap into a single cable with a terminator at each end.",
    STAR: "All four hosts connect directly to a central switch.",
    MESH: broken ? "The link from A to D has failed. Five of the six links remain." : "Six links connect every pair of hosts directly.",
    HYBRID: "A and B share a bus. A switch connects that bus to a star containing C and D.",
  };
  const routes = {
    BUS: "A sends a signal that reaches B, C and D. Only D accepts the packet.",
    STAR: "The path from A to D goes through the switch.",
    MESH: broken ? "The highlighted route goes from A through B to D." : "A sends directly to D.",
    HYBRID: "The signal from A reaches B and the switch. The switch forwards the packet to D.",
  };

  return (
    <svg className="l8-network" viewBox="0 0 320 180" role="img"
      aria-label={`${descriptions[type]}${trace ? " " + routes[type] : ""}`}>
      {type === "BUS" && <>
        <path className="l8-wire" d="M12 117H308 M40 44V117 M120 44V117 M200 44V117 M280 44V117" />
        {trace && <g className="l8-flow">
          <path d="M40 44V117 M12 117H308 M120 117V44 M200 117V44 M280 117V44" />
          <Arrow x={40} y={93} angle={90} />
          <Arrow x={24} y={117} angle={180} />
          <Arrow x={80} y={117} />
          <Arrow x={160} y={117} />
          <Arrow x={240} y={117} />
          <Arrow x={120} y={85} angle={-90} />
          <Arrow x={200} y={85} angle={-90} />
          <Arrow x={280} y={85} angle={-90} />
        </g>}
        <path className="l8-terminal" d="M12 107V127 M308 107V127" />
        {host("A", 40, 44)}{host("B", 120, 44)}{host("C", 200, 44)}{host("D", 280, 44)}
        <text className="l8-label" x="160" y="152">Shared backbone</text>
      </>}
      {type === "STAR" && <>
        <path className="l8-wire" d="M44 32L276 148 M44 148L276 32" />
        {trace && <g className="l8-flow">
          <path d="M44 32L160 90 276 32" />
          <Arrow x={90} y={55} angle={26.6} />
          <Arrow x={230} y={55} angle={-26.6} />
        </g>}
        <Switch x={160} />
      </>}
      {type === "MESH" && <>
        <path className="l8-wire" d="M44 32V148H276V32 M44 32L276 148" />
        <path className="l8-crossing" d="M44 148L276 32" />
        <path className="l8-wire" d="M44 148L276 32" />
        {broken ? <g className="l8-cut">
          <path d="M44 32H140 M180 32H276" strokeDasharray="7 7" />
          <path d="M151 23L169 41 M151 41L169 23" />
        </g> : <path className="l8-wire" d="M44 32H276" />}
        {trace && <g className="l8-flow">
          {broken ? <>
            <path d="M44 32V148L276 32" />
            <Arrow x={44} y={90} angle={90} />
            <Arrow x={200} y={70} angle={-26.6} />
          </> : <>
            <path d="M44 32H276" />
            <Arrow x={160} y={32} />
          </>}
        </g>}
      </>}
      {(type === "STAR" || type === "MESH") && <>
        {host("A", 44, 32)}{host("B", 44, 148)}{host("C", 276, 148)}{host("D", 276, 32)}
      </>}
      {type === "HYBRID" && <>
        <path className="l8-wire" d="M90 12V168 M34 32H90 M34 148H90 M90 90H176 M284 32L176 90 284 148" />
        {trace && <g className="l8-flow">
          <path d="M90 12V168 M34 32H90 M34 148H90 M90 90H176L284 32" />
          <Arrow x={73} y={32} />
          <Arrow x={90} y={62} angle={90} />
          <Arrow x={112} y={90} />
          <Arrow x={243} y={54} angle={-28.2} />
        </g>}
        <path className="l8-terminal" d="M80 12H100 M80 168H100" />
        <Switch x={176} />
        {host("A", 34, 32)}{host("B", 34, 148)}{host("C", 284, 148)}{host("D", 284, 32)}
        <text className="l8-label" x="34" y="91">Bus</text>
        <text className="l8-label" x="284" y="91">Star</text>
      </>}
    </svg>
  );
}

function MeshRoute() {
  const [broken, setBroken] = useState(false);
  return (
    <section>
      <h3>Mesh</h3>
      <Topology type="MESH" trace broken={broken} />
      <p aria-live="polite">
        {broken
          ? <>The direct link has failed. B can relay the packet along <strong className="reading-second">A → B → D</strong>.</>
          : <>In a full mesh, every pair has a direct link. A can send straight to <strong className="reading-second">D</strong>.</>}
      </p>
      <div className="reading-reveal">
        <button type="button" onClick={() => setBroken(!broken)}>
          {broken ? "Restore the A–D link" : "Break the A–D link"}
        </button>
      </div>
    </section>
  );
}

function StarQuestionDiagram() {
  return <div className="l8-homework-star" role="img" aria-label="Five computers, one server and a central switch with connection lines left for the student to draw"><span>Computer</span><span>Computer</span><span>Computer</span><span>Computer</span><span>Computer</span><span>Server</span><b>Switch</b></div>;
}

const homeworkSections: HomeworkSection[] = [
  { code: "A", title: "Topologies and packet paths", subtitle: "Authentic Paper 1 questions · core slides 03–07", marks: 11, questions: [
    { id: "l8-1", marks: 2, lines: 2, prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>A local area network (LAN) has five computers, one switch and one server.</p><b>Complete the following diagram to show how these devices are connected in a star topology.</b><StarQuestionDiagram/><p className="question-source">9618/12 O/N 2025 · Q5(b) · diagram redrawn for print clarity</p></>, answer: (
      <MarkPoints>
        <li>Connect all five computers <strong>directly to the switch</strong>, with no computer-to-computer links. <em>[1]</em></li>
        <li>Connect the server <strong>directly to the switch</strong>. <em>[1]</em></li>
      </MarkPoints>
    ) },
    { id: "l8-2", marks: 3, lines: 5, prompt: <><Mark>PAST PAPER · VERBATIM</Mark><b>Describe how packets are transmitted between two hosts using a star topology.</b><p className="question-source">9618/12 O/N 2025 · Q5(c)</p></>, answer: (
      <MarkPoints>
        <li>The sending device sends the packets to the switch. <em>[1]</em></li>
        <li>The switch checks the destination address on each packet. <em>[1]</em></li>
        <li>It forwards each packet to the intended receiver only. <em>[1]</em></li>
      </MarkPoints>
    ) },
    { id: "l8-3", marks: 2, lines: 4, prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>In one building there are five computers connected in a mesh topology.</p><b>Describe what is meant by a mesh topology.</b><p className="question-source">9618/13 M/J 2023 · Q2(b)(i)</p></>, answer: (
      <MarkPoints>
        <li>Each computer connects to at least one other device. <em>[1]</em></li>
        <li>Multiple routes exist between devices, so computers can relay packets towards the destination. <em>[1]</em></li>
      </MarkPoints>
    ) },
    { id: "l8-4", marks: 2, lines: 5, prompt: <><Mark>PAST PAPER · VERBATIM</Mark><b>Give two advantages of using a mesh topology instead of a bus topology.</b><p className="question-source">9618/13 M/J 2023 · Q2(b)(ii)</p></>, answer: (
      <MarkPoints note="Any two benefits · 1 mark each">
        <li>An alternative route remains if a link fails.</li>
        <li>There are fewer or no collisions.</li>
        <li>A new node can be added without interrupting others.</li>
        <li>A dedicated connection can improve security.</li>
      </MarkPoints>
    ) },
    { id: "l8-5", marks: 2, lines: 5, prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>A new classroom is being set up with 20 computers and a switch.</p><b>Explain one advantage of implementing a star topology instead of a bus topology in the new classroom.</b><p className="question-source">9618/11 O/N 2023 · Q2(d)</p></>, answer: (
      <MarkPoints note="Choose one advantage [1] and link it to a reason [1].">
        <li><strong>Resilience.</strong> A cable failure affects only the computer connected by that cable.</li>
        <li><strong>Fewer collisions.</strong> Each computer has its own link.</li>
        <li><strong>Easy expansion or fault finding.</strong> Each connection is independent.</li>
      </MarkPoints>
    ) },
  ]},
  { code: "B", title: "Cloud computing", subtitle: "Authentic Paper 1 questions · core slides 08–09", marks: 12, questions: [
    { id: "l8-6", marks: 6, lines: 8, prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>A company uses cloud computing.</p><p><b>(a)</b> Define cloud computing. [1]</p><p><b>(b)</b> State what is meant by a public cloud and a private cloud. [2]</p><p><b>(c)</b> Give two benefits and one drawback of using cloud computing. [3]</p><p className="question-source">9618/13 M/J 2022 · Q8(a)–(c)</p></>, answer: (
      <><MarkPoints>
        <li><b>(a)</b> The user accesses files, software or a service on a remote server. <em>[1]</em></li>
        <li><b>(b) Public cloud.</b> A third party offers its services to customers over the public internet. <em>[1]</em></li>
        <li><b>(b) Private cloud.</b> Access is limited to selected users or one organisation. <em>[1]</em></li>
      </MarkPoints>
      <MarkPoints note="(c) Give two benefits [2] and one drawback [1].">
        <li>Benefits include access from different locations, provider-managed backups or security, less need for specific hardware or software and easy file sharing.</li>
        <li>A drawback is dependence on internet access, server availability or the provider’s security or backup arrangements.</li>
      </MarkPoints></>
    ) },
    { id: "l8-7", marks: 6, lines: 9, prompt: <><Mark>PAST PAPER · VERBATIM</Mark><p>A company sells online Computer Science courses to students in different countries. The courses are stored on a public cloud.</p><p><b>(i)</b> Explain why the company uses a public cloud to store these courses. [2]</p><p><b>(ii)</b> Describe two disadvantages of storing data on a public cloud compared to storing data on a server in a Local Area Network (LAN). [4]</p><p className="question-source">9618/13 O/N 2023 · Q3(a)(i)–(ii)</p></>, answer: (
      <><MarkPoints note="(i) Two reasons · 2 marks">
        <li>Students in different countries can access the courses online.</li>
        <li>Shared infrastructure can reduce costs.</li>
      </MarkPoints>
      <MarkPoints note="(ii) Explain two disadvantages · 4 marks">
        <li>The company has less control because the provider stores its files remotely.</li>
        <li>Recovery may depend on the provider’s backups and security arrangements.</li>
        <li>An internet outage can block access even if the LAN is working.</li>
        <li>Recurring provider fees can add up over time compared with owning a local server.</li>
      </MarkPoints></>
    ) },
  ]},
];

export default function Lesson08Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect the syllabus to the journey of a course file.",
      prompt: "Ask where the file might be stored and which devices it might pass through.",
      source: "Cambridge 9618 syllabus 2027–2029, section 2.1, p.16. Coursebook pp.29–32 and 39.",
      reference: "Textbook pp. 29–32, 39",
      content: (
        <article className="reading-slide reading-cover l8-cover">
          <h1>Network topologies and cloud computing</h1>
          <p>When you open a course file, how does it reach your computer?</p>
          <SyllabusExtract lesson="08" width={530} height={350} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Distinguish the devices, the data they exchange and the connections between them.",
      prompt: "Ask students to sketch two ways to connect four hosts. Which links could a packet use to reach D from A?",
      source: "Coursebook 2.02, printed pp.29–30. Syllabus 2.1 on packet transmission between hosts.",
      reference: "Textbook pp. 29–30",
      content: (
        <article className="reading-slide">
          <h2>How does a file travel?</h2>
          <p>A teacher sends a file from computer <strong>A</strong> to computer <strong className="reading-second">D</strong>.</p>
          <dl className="reading-list">
            <div><dt>Hosts</dt><dd>A and D are devices on the network. A sends the data and D receives it.</dd></div>
            <div><dt>Packets</dt><dd>A splits the file into small units. Each carries part of the file and the destination address.</dd></div>
            <div><dt>Topology</dt><dd>The way the devices connect determines which paths a packet can take.</dd></div>
          </dl>
          <p className="reading-note">If one cable breaks, can the packet still reach D?</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 09", core: true,
      focus: "Identify each topology from its connections, even when the drawing changes shape.",
      prompt: "Ask students to point to the backbone, the switch and two different routes from A to D. Which two topologies form the hybrid?",
      source: "Coursebook 2.02, printed pp.30–32, Figures 2.02–2.04 and the hybrid network definition.",
      reference: "Textbook pp. 30–32",
      content: (
        <article className="reading-slide">
          <h2>Four ways to connect the same hosts</h2>
          <div className="l8-layouts">
            {layouts.map(({ name, description }) => (
              <figure key={name}>
                <Topology type={name} />
                <figcaption><strong className="l8-name">{name}</strong>{description}</figcaption>
              </figure>
            ))}
          </div>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 13", core: true,
      focus: "Separate receiving a signal from accepting a packet addressed to one host.",
      prompt: "Ask why B and C ignore the packet. Compare a break in the shared cable with a fault in one host’s own connection.",
      source: "Coursebook 2.02, printed p.30, Figure 2.02. Syllabus 2.1 on transmission and topology choice.",
      reference: "Textbook p. 30",
      content: (
        <article className="reading-slide">
          <h2>A bus shares one cable</h2>
          <div className="l8-trace">
            <Topology type="BUS" trace />
            <ol>
              <li>A puts a packet addressed to <strong>D</strong> on the shared cable.</li>
              <li>The signal travels in both directions along the <strong>backbone</strong>.</li>
              <li>B, C and D check the address. Only <strong className="reading-second">D</strong> accepts the packet.</li>
            </ol>
          </div>
          <dl className="reading-list reading-tradeoffs">
            <div><dt>Benefit</dt><dd>Sharing a cable can keep installation costs low on a small network.</dd></div>
            <div><dt>Drawback</dt><dd>A break in the backbone can stop the whole network. Simultaneous transmissions can collide.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 17", core: true,
      focus: "Describe a transfer through a switch in three distinct steps.",
      prompt: "Assume the switch has learned the port for D. Have students trace the path before revealing it. Ask why B and C receive no copy.",
      source: "Past paper practice from 9618/12 O/N 2025 Q5(c) and its published mark scheme. Coursebook p.31.",
      reference: "9618/12 O/N 2025 · Q5(c)",
      content: (
        <IllustratedSlide
          title="A star uses a central switch"
          showLabel="Switch photo"
          backLabel="Back to diagram"
          illustration={
            <figure className="reading-photo">
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/networking/five-port-switch.jpg`}
                width={1674} height={660} alt="The five numbered Ethernet ports on the back of a network switch." />
              <figcaption>
                <h3>Five Ethernet ports</h3>
                <p>Each line in the star diagram represents a cable plugged into a <strong>separate port</strong>.</p>
                <p>If you connect the four computers in the diagram, is there a port left for a server?</p>
                <small><a href="https://commons.wikimedia.org/wiki/File:Ethernet_switch_Atlantis_A02-F5P_5_ports_backend_detail.jpg" target="_blank" rel="noreferrer">Photo by Sub · Wikimedia Commons</a> · Public domain</small>
              </figcaption>
            </figure>
          }
        >
          <p className="reading-question"><b>Describe</b> how packets are transmitted between two hosts using a star topology. <strong>[3]</strong></p>
          <div className="l8-trace">
            <Topology type="STAR" trace={revealed.has("star")} />
            <div>
              <p>Trace A to D. The switch knows D’s port.</p>
              <Reveal id="star" visible={revealed.has("star")} onToggle={toggleReveal}>
                <ol>
                  <li>A sends the packets to the <strong>switch</strong>.</li>
                  <li>The switch checks each packet’s <strong>destination address</strong>.</li>
                  <li>It forwards the packets <strong className="reading-second">only to D</strong>.</li>
                </ol>
              </Reveal>
            </div>
          </div>
          <p className="reading-note">If the central switch fails, none of these hosts can reach each other.</p>
        </IllustratedSlide>
      ),
    },
    {
      time: "4 min · cumulative 21", core: true,
      focus: "Compare an alternative path in a mesh with a path across two sections of a hybrid network.",
      prompt: "Before breaking the link, ask students to predict another route. After the break, can C also relay the packet? In the hybrid, which hosts see the signal on the bus?",
      source: "Coursebook 2.02, printed pp.30–32. 9618/13 M/J 2023 Q2(b) and its published mark scheme.",
      reference: "Textbook pp. 30–32",
      content: (
        <article className="reading-slide">
          <h2>Which route can the packet take?</h2>
          <div className="l8-routes">
            <MeshRoute />
            <section>
              <h3>Hybrid</h3>
              <Topology type="HYBRID" trace />
              <p>A sends the packet on the <strong>bus</strong>. B ignores it. The switch forwards it to D on the <strong className="reading-second">star</strong> side.</p>
            </section>
          </div>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 26", core: true,
      focus: "Justify a choice by explaining what a feature means for the users.",
      prompt: "Ask what the other 19 students can still do. Then consider whether the cost of extra links is justified at the emergency centres.",
      source: "Classroom scenario adapted from 9618/11 O/N 2023 Q2(d). Second scenario is original practice for syllabus 2.1.",
      reference: "Textbook pp. 30–32",
      content: (
        <article className="reading-slide">
          <h2>Which topology fits the situation?</h2>
          <div className="reading-cases">
            <section>
              <h3>A classroom has 20 computers and a switch.</h3>
              <p>Choose a <strong>star</strong>. Each computer has its own cable to the switch. If one cable breaks, the other 19 students can keep working.</p>
            </section>
            <section>
              <h3>Emergency centres must stay in contact if a link fails.</h3>
              <p>Choose a <strong className="reading-second">mesh</strong>. Extra links cost more to install, but another centre can relay urgent messages when a direct link fails.</p>
            </section>
          </div>
          <p className="reading-note">To justify your choice, explain how a feature meets a specific need.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 31", core: true,
      focus: "Define cloud computing and distinguish who can use the infrastructure from who may read a particular file.",
      prompt: "Can an outside provider host a private cloud? Yes, if the service is dedicated to one organisation. Ask who can open a student’s private file in a public cloud.",
      source: "Coursebook p.39. 9618/13 M/J 2022 Q8(a)–(b) and its published mark scheme.",
      reference: "Textbook p. 39",
      content: (
        <article className="reading-slide">
          <h2>Who can use a cloud service?</h2>
          <p><strong>Cloud computing</strong> lets users access files or software on remote servers.</p>
          <table className="reading-comparison">
            <thead>
              <tr><th scope="col">Feature</th><th scope="col"><span className="l8-name">PUBLIC CLOUD</span></th><th scope="col"><span className="l8-name">PRIVATE CLOUD</span></th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Access</th><td>A provider offers services to many customers over the internet.</td><td>One organisation reserves the service for its authorised users.</td></tr>
              <tr><th scope="row">Hosting</th><td>The provider owns and runs the infrastructure.</td><td>The organisation or a provider can host it on-site or remotely.</td></tr>
              <tr><th scope="row">Trade-off</th><td>Sharing resources can lower costs.</td><td>Greater control can cost more.</td></tr>
            </tbody>
          </table>
          <p className="reading-note">A school can keep a student’s work private even when it uses a public cloud.</p>
        </article>
      ),
    },
    {
      time: "6 min · cumulative 37", core: true,
      focus: "Give two reasons for using a public cloud and develop each disadvantage with a consequence.",
      prompt: "Give students time to write. Ask them to underline the part of each answer that explains how the company or its students are affected.",
      source: "9618/13 O/N 2023 Q3(a)(i)–(ii), with example answers based on the published mark scheme.",
      reference: "9618/13 O/N 2023 · Q3(a)",
      content: (
        <article className="reading-slide l8-exam">
          <h2>Online courses in the cloud</h2>
          <p>A company sells online Computer Science courses to students in different countries. The courses are stored on a public cloud.</p>
          <p className="reading-question">(i) <b>Explain</b> why the company uses a public cloud to store these courses. <strong>[2]</strong></p>
          <p className="reading-question">(ii) <b>Describe two disadvantages</b> of storing data on a public cloud compared to storing data on a server in a Local Area Network (LAN). <strong>[4]</strong></p>
          <Reveal id="cloud" visible={revealed.has("cloud")} onToggle={toggleReveal}>
            <MarkPoints>
              <li><b>(i)</b> Students worldwide can access the courses. Shared servers can reduce costs.</li>
              <li><b>(ii)</b> An internet outage blocks access even if the company’s LAN is still working.</li>
              <li><b>(ii)</b> The company has less control over its data when the provider manages backups.</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Check whether students can identify a topology, trace a packet, justify the design and evaluate cloud access.",
      prompt: "Listen for a star, a destination check at the switch, independent cables, and a public cloud with a specific benefit and drawback.",
      source: "Original review of syllabus 2.1. Coursebook pp.29–32 and 39.",
      reference: "Textbook pp. 29–32, 39",
      content: (
        <article className="reading-slide">
          <h2>Can you explain the school network?</h2>
          <p>Every computer in a lab connects to one switch. Students save their projects with a cloud provider that also serves other schools.</p>
          <ol className="reading-prompts">
            <li>Which topology does the lab use?</li>
            <li>How does a packet get from computer A to computer D?</li>
            <li>Why can the class carry on if one computer’s cable breaks?</li>
            <li>Which type of cloud does the school use? Give one benefit and one drawback for students.</li>
          </ol>
          <p className="reading-note">Homework 08 · 7 Paper 1 questions · 23 marks</p>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Recognise a partial mesh and trace more than one route through it.",
      prompt: "The missing link is A–D. Ask students to point to A → B → D and A → C → D. A crossing of cables is not a device.",
      source: "Coursebook pp.30–31. Original diagram exercise based on the mesh properties in 9618/13 M/J 2023 Q2(b).",
      reference: "Textbook pp. 30–31",
      content: (
        <article className="reading-slide">
          <h2>Is this still a mesh?</h2>
          <p>The link between A and D has failed. Find two routes that still work.</p>
          <div className="l8-trace">
            <Topology type="MESH" broken />
            <ol>
              <li>Which hosts can A reach directly?</li>
              <li>Which of them can pass a packet on to D?</li>
              <li>Trace both routes with your finger.</li>
            </ol>
          </div>
          <p>A <strong>full mesh</strong> connects every pair directly. The working links here form a <strong className="reading-second">partial mesh</strong> with several routes between A and D.</p>
        </article>
      ),
    },
    {
      time: "7 min", core: false,
      focus: "Develop a two-mark justification about the effect of one cable failure in a classroom.",
      prompt: "Award a mark for the advantage and one for explaining its effect. Accept a linked explanation about fewer collisions or adding computers more easily.",
      source: "9618/11 O/N 2023 Q2(d) and the published mark scheme.",
      reference: "9618/11 O/N 2023 · Q2(d)",
      content: (
        <article className="reading-slide">
          <h2>Choosing a classroom network</h2>
          <p>A new classroom is being set up with 20 computers and a switch.</p>
          <p className="reading-question"><b>Explain one advantage</b> of implementing a star topology instead of a bus topology in the new classroom. <strong>[2]</strong></p>
          <Reveal id="classroom" visible={revealed.has("classroom")} onToggle={toggleReveal}>
            <ol>
              <li>A star is <strong>more resilient to cable faults</strong> than a bus.</li>
              <li>Each computer has a separate cable, so a break affects <strong className="reading-second">only one student</strong>. A break in a bus backbone could interrupt the whole class.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Correct three common misconceptions about packet paths and cloud access.",
      prompt: "Read the statements aloud before discussing the corrections. Ask students to sketch an example for each one.",
      source: "Coursebook pp.30–32 and 39. Syllabus 2.1.",
      reference: "Textbook pp. 30–32, 39",
      content: (
        <article className="reading-slide">
          <h2>What would you correct?</h2>
          <div className="reading-cases reading-corrections">
            <section><h3>“In a star, A sends straight to D.”</h3><p>A sends to the switch. The switch checks the destination address and forwards the packet to D.</p></section>
            <section><h3>“Every mesh connects every pair directly.”</h3><p>Only a full mesh does. In a partial mesh, some packets need a relay.</p></section>
            <section><h3>“A private cloud must be on the school site.”</h3><p>A provider can host it remotely and reserve it for the school’s users.</p></section>
          </div>
        </article>
      ),
    },
  ];

  const homework = <HomeworkSheet lessonNumber="08" title="Topologies, Packet Paths and Cloud Computing" marks={23} minutes={40} syllabusLabel="SYLLABUS 2.1 · p.16" sourceLabel="7 AUTHENTIC PAPER 1 QUESTION PARTS" instructions="Answer every question. All wording is taken from Cambridge 9618 question papers; each answer toggle condenses the corresponding published mark scheme. Write one distinct developed point for each mark." sections={homeworkSections} />;

  return (
    <LessonShell
      lessonNumber="08"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-08/"
      textbookLabel="Coursebook reading · pp.29–32, 39"
      chapterNoteHref="../notes/chapters/#as-2"
      chapterNoteLabel="Chapter 2 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-2"
      additionalSourceLinks={[{ href: "https://znotes.org/caie/as-level/computer-science-9618/theory/communication/", label: "ZNotes Communication" }]}
      sourceSummary="Official 2027–2029 syllabus 2.1 p.16 · Coursebook printed pp.29–32 and 39 · Chapter 2 ZNotes · original 2022–2025 Paper 1 questions and published mark schemes."
      sourceDetail="Homework questions come from 9618/12 O/N 2025 Q5(b)–(c), 9618/13 M/J 2023 Q2(b)(i)–(ii), 9618/11 O/N 2023 Q2(d), 9618/13 M/J 2022 Q8(a)–(c) and 9618/13 O/N 2023 Q3(a)(i)–(ii)."
    />
  );
}
