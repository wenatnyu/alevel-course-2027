"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { BusDiagram, PortExamples, WidthExample } from "../_components/cpu-diagrams";
import "../_components/reading.css";
import { CacheRead, CoreSchedule } from "../_components/as-visuals";
import "../_components/cpu-diagrams.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "The system bus", subtitle: "Name what each bus carries and its exam-model direction", marks: 10,
    questions: [
      { id: "l18-1", marks: 6, lines: 5, prompt: <><b>Describe the address bus, data bus and control bus.</b><p>For each, state what it carries and its direction.</p></>, answer: (
        <MarkPoints>
          <li><b>Address bus.</b> Carries a memory or I/O address from the CPU in one direction. <em>[2]</em></li>
          <li><b>Data bus.</b> Carries data and instructions in both directions between the CPU, memory and I/O. <em>[2]</em></li>
          <li><b>Control bus.</b> Carries command, timing and status signals in both directions. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l18-2", marks: 4, lines: 4, prompt: <><b>Explain one effect of increasing address-bus width and one effect of increasing data-bus width.</b></>, answer: (
        <MarkPoints>
          <li>An n-bit address bus can identify <b>2ⁿ locations</b>, so a wider address bus allows more memory locations to be addressed. <em>[2]</em></li>
          <li>A wider data bus transfers more bits in one operation, reducing the number of transfers for the same data and potentially increasing throughput. <em>[2]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Performance and ports", subtitle: "Make a cause-and-effect link for every factor", marks: 10,
    questions: [
      { id: "l18-3", marks: 4, lines: 4, prompt: <><b>Explain how clock speed and cache memory can affect computer performance.</b></>, answer: (
        <MarkPoints>
          <li>A higher clock speed allows more F-E cycles each second, so more instructions/data may be processed. <em>[2]</em></li>
          <li>A larger/effective cache can hold more frequently used data/instructions close to the CPU, reducing access to slower RAM. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l18-4", marks: 3, lines: 3, prompt: <><b>Identify the most suitable syllabus port for each connection.</b><p>Digital monitor with sound · older analogue monitor · keyboard</p></>, answer: (
        <MarkPoints note="In order">
          <li>HDMI <em>[1]</em></li>
          <li>VGA <em>[1]</em></li>
          <li>USB <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l18-5", marks: 3, lines: 4, prompt: <><b>Explain why doubling the number of processor cores does not always double performance.</b></>, answer: (
        <MarkPoints note="Any three">
          <li>Software may not divide into parallel tasks</li>
          <li>Some instructions remain sequential</li>
          <li>Cores share resources such as cache/memory buses</li>
          <li>Another component may be the bottleneck.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Four recent mark-scheme patterns", marks: 10,
    questions: [
      { id: "l18-6", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain how the CU and system clock work together.</b><p className="question-source">Adapted from 9618/13 M/J 2025 Q2(a)(i)</p></>, answer: (
        <MarkPoints>
          <li>The clock produces timing signals</li>
          <li>The CU uses each timing signal to synchronise processor activity by sending commands/signals along the control bus.</li>
        </MarkPoints>
      ) },
      { id: "l18-7", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe one benefit of cache memory.</b><p className="question-source">Adapted from 9618/13 M/J 2025 Q2(b)</p></>, answer: (
        <MarkPoints>
          <li>Cache stores frequently used instructions and data close to the CPU.</li>
          <li>The processor can access them faster than it could from RAM.</li>
        </MarkPoints>
      ) },
      { id: "l18-8", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain how HDMI connects a peripheral.</b><p className="question-source">Adapted from 9618/13 M/J 2025 Q2(c)</p></>, answer: (
        <MarkPoints note="Any two features">
          <li>HDMI transmits digital audio and video over one cable.</li>
          <li>It has high bandwidth.</li>
          <li>It can carry uncompressed digital signals.</li>
        </MarkPoints>
      ) },
      { id: "l18-9", marks: 4, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain why a higher clock speed and a larger cache can improve performance.</b><p className="question-source">Adapted from 9618/12 O/N 2025 Q3(c)</p></>, answer: (
        <MarkPoints>
          <li>Higher clock speed means more F-E cycles per second, allowing more instructions/data to be processed. <em>[2]</em></li>
          <li>Larger cache stores more frequently used instructions/data, reducing access to slower RAM. <em>[2]</em></li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson18Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect the route data takes to the time needed for a task.",
      prompt: "Ask students to identify a part of the system that can slow down a transfer even with a fast CPU.",
      source: "2027–2029 syllabus 4.1, p.19. Coursebook 5.03–5.05, printed pp.83–86.",
      reference: "Textbook pp. 83–86",
      content: (
        <article className="reading-slide reading-cover reading-compact">
          <h1>System buses, performance and ports</h1>
          <p>Why might a faster CPU still have to wait for data?</p>
          <SyllabusExtract lesson="18" width={1467} height={645} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Match each bus to its contents, direction and CPU connection.",
      prompt: "Ask students to draw one arrow for the address bus and two-way arrows for data and control.",
      source: "Coursebook, printed pp. 83–84.",
      reference: "Textbook pp. 83–84",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Three parts of the system bus</h2>
          <p>A <strong>bus</strong> is a set of signal lines. The system bus connects the CPU, memory and input/output (I/O) controllers.</p>
          <dl className="reading-list">
            <div><dt>Address bus</dt><dd>The MAR supplies a memory or I/O address. In this model, addresses travel <strong>out from the CPU</strong>.</dd></div>
            <div><dt>Data bus</dt><dd>Instructions and data can travel <strong className="reading-second">in either direction</strong> between the MDR and memory or I/O.</dd></div>
            <div><dt>Control bus</dt><dd>Commands, timing and status signals travel <strong className="reading-second">in either direction</strong>. The CU can send a read command or receive a request.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 10", core: true,
      focus: "Distinguish the direction of a single transfer from the possible directions of each bus.",
      prompt: "Select Write. The address stays at 80 while data direction reverses. Then show the incoming interrupt request on the control bus.",
      source: "Coursebook Figure 5.02 and bus descriptions on p.84. Interrupt request from syllabus 4.1.",
      reference: "Textbook p. 84",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which way does the signal travel?</h2>
          <p>Compare a memory read, a memory write and a keyboard interrupt. Each example starts independently.</p>
          <BusDiagram />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Distinguish the number of possible addresses from the number of bits per transfer.",
      prompt: "Hold the data bus at 16 bits and vary the address width. Then change only the data width. Assume full-width aligned transfers.",
      source: "Coursebook 5.04, p.85. Original 64-bit transfer example.",
      reference: "Textbook p. 85",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Address width and data width</h2>
          <p>A wider <strong>address bus</strong> selects more locations. A wider <strong className="reading-second">data bus</strong> carries more bits per transfer. Each shaded block is one transfer.</p>
          <WidthExample />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Explain why a clock cycle and a completed instruction are different units.",
      prompt: "Compare two processors at the same frequency. Ask whether they must finish the same program together.",
      source: "Cambridge syllabus 4.1, processor type and clock speed. Coursebook 5.04, p.85.",
      reference: "Textbook p. 85",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Clock speed and processor type</h2>
          <p>A 3 GHz clock produces <strong>three billion cycles per second</strong>. One instruction may take several clock cycles.</p>
          <dl className="reading-list">
            <div><dt>Clock speed</dt><dd>On the same processor, a faster clock can complete more cycles per second. A task needing the same number of cycles may finish sooner.</dd></div>
            <div><dt>Processor type</dt><dd>Different designs can complete different amounts of work per cycle. Clock speed alone cannot rank two designs.</dd></div>
          </dl>
          <p className="reading-note">A CPU waiting for memory may gain little from a higher clock speed.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Connect parallelism to the structure of the task.",
      prompt: "Ask why doubling the cores may leave run time almost unchanged for a sequential program.",
      source: "Coursebook 5.04, p.85 and syllabus 4.1. Original task comparison.",
      reference: "Textbook p. 85",
      content: (
        <article className="reading-slide reading-compact">
          <h2>When do more cores help?</h2>
          <p>A <strong>core</strong> can execute its own instruction stream. Multiple cores can run independent tasks in parallel.</p>
          <CoreSchedule />
          <p className="reading-note">Cores may also have to share the same memory bus.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Link fast local storage to fewer slow memory accesses.",
      prompt: "Ask what happens if the program never needs the same data again. A larger cache helps when useful copies remain available.",
      source: "Coursebook 5.04, p.85. Application of 9618/13 M/J 2025 Q2(b).",
      reference: "Textbook p. 85",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does cache reduce waiting?</h2>
          <p><strong>Cache</strong> is small, fast memory close to the CPU. It holds copies of frequently or recently used instructions and data.</p>
          <CacheRead />
          <p className="reading-note">A larger cache can keep more useful copies and reduce the average access time.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Identify USB, HDMI and VGA by their applications and signals.",
      prompt: "Visit all three connectors. Ask which one carries both digital video and sound to the television. Connector shapes are illustrations, not a separate recall task.",
      source: "Coursebook 5.05, p.86 and Cambridge syllabus 4.1. Socket drawings are illustrative.",
      reference: "Textbook p. 86",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which port fits the device?</h2>
          <p>A <strong>port</strong> connects a peripheral to the computer through an I/O controller. Select a connector to see what it carries.</p>
          <PortExamples />
          <p className="reading-note">Choose a port for a keyboard, a TV with speakers and an older analogue monitor. The USB example shows a Type-A socket.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Build two separate cause-and-effect explanations.",
      prompt: "Award one mark for each change and one for its consequence. Challenge claims that a higher frequency guarantees proportional gains.",
      source: "Adapted from 9618/12 O/N 2025 · Q3(c).",
      reference: "Adapted from 9618/12 O/N 2025 · Q3(c)",
      content: (
        <article className="reading-slide">
          <h2>Would this upgrade help?</h2>
          <p className="reading-question"><b>Explain</b> why a higher clock speed and a larger cache could improve performance. <strong>[4]</strong></p>
          <p className="reading-note">Give a change and its effect for each factor.</p>
          <Reveal id="upgrade" visible={revealed.has("upgrade")} onToggle={toggleReveal}>
            <ol>
              <li>A higher clock speed gives more cycles per second. With the same work per cycle, more instructions can finish in the same time.</li>
              <li>A larger cache can hold more frequently used instructions and data. This reduces the need to wait for slower main memory.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Retrieve each bus role and connect performance to a practical choice.",
      prompt: "Expect address, control, memory to CPU, four transfers, a faster cached copy and HDMI.",
      source: "Coursebook, printed pp. 83–86.",
      reference: "Textbook pp. 83–86",
      content: (
        <article className="reading-slide">
          <h2>Can you explain the whole transfer?</h2>
          <p>A computer reads a 64-bit word from memory over a 16-bit data bus and sends a film to a TV with speakers.</p>
          <ol>
            <li>Which bus selects the location? Which carries the read command?</li>
            <li>Which way does the word travel? How many transfers does it need?</li>
            <li>How might cache help on the next read?</li>
            <li>Which port carries the picture and sound together?</li>
          </ol>
          <p className="reading-note">Homework 18 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Explain synchronisation using a concrete memory access.",
      prompt: "Ask which component supplies timing and which sends the command.",
      source: "Adapted from 9618/13 M/J 2025 · Q2(a)(i).",
      reference: "Adapted from 9618/13 M/J 2025 · Q2(a)(i)",
      content: (
        <article className="reading-slide">
          <h2>How does the CU use the clock?</h2>
          <p className="reading-question"><b>Explain</b> how the control unit and system clock work together. <strong>[2]</strong></p>
          <Reveal id="clock" visible={revealed.has("clock")} onToggle={toggleReveal}>
            <ol>
              <li>The system clock produces regular timing signals.</li>
              <li>The CU uses these signals to time commands on the control bus so that components act together.</li>
            </ol>
            <p className="reading-note">For example, the memory must have a valid address when it receives the read command.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Use one fact and one consequence for each explanation.",
      prompt: "Ask for the specific signals HDMI carries. Avoid relying on the connector name alone.",
      source: "Adapted from 9618/13 M/J 2025 · Q2(b)–(c).",
      reference: "Adapted from 9618/13 M/J 2025 · Q2(b)–(c)",
      content: (
        <article className="reading-slide">
          <h2>Two short explanations</h2>
          <p className="reading-question">Describe one benefit of cache memory. <strong>[2]</strong></p>
          <p className="reading-question">Explain how HDMI provides a connection to a peripheral. <strong>[2]</strong></p>
          <Reveal id="connections" visible={revealed.has("connections")} onToggle={toggleReveal}>
            <MarkPoints>
              <li><strong>Cache</strong> stores frequently used instructions and data close to the CPU. Reading a cached copy is faster than reading from main memory.</li>
              <li><strong>HDMI</strong> carries digital video and audio through a single high-bandwidth cable, for example to a television.</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Check powers of two for addressing and division for data transfers.",
      prompt: "Discuss why an address count only gives a byte capacity if the size of each location is known.",
      source: "Original application of Coursebook 5.04, p.85.",
      reference: "Textbook p. 85",
      content: (
        <article className="reading-slide">
          <h2>What can a 24-bit address select?</h2>
          <p>A processor has a 24-bit address bus and an 8-bit data bus.</p>
          <ol>
            <li>How many distinct memory locations can it select?</li>
            <li>How many transfers are needed for a 32-bit word?</li>
            <li>Which answer changes if the data bus doubles in width?</li>
          </ol>
          <Reveal id="width" visible={revealed.has("width")} onToggle={toggleReveal} label="working">
            <p>The CPU can select <strong>2²⁴ = 16,777,216 locations</strong>. Each transfer carries 8 bits, so 32 ÷ 8 = 4 transfers. With a 16-bit data bus the word needs 2 transfers. The address range stays the same.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = <HomeworkSheet lessonNumber="18" title="Buses, Performance and Ports" marks={30} minutes={45} syllabusLabel="SYLLABUS 4.1 · p.19" sourceLabel="TEXTBOOK CH.5 · PRINTED pp.83-86 / PDF pp.90-93 + PAPER 1" instructions="For every performance factor, write a cause-and-effect chain. For buses, always state both what is carried and the direction used in the Cambridge model. Past-paper prompts are concise adaptations with original references." sections={homeworkSections}
    challenge={{ id: "l18-challenge", prompt: <p><Mark>CHALLENGE</Mark> A processor has a 24-bit address bus. How many distinct locations can it address, and why does this not state the amount of data transferred per operation?</p>, answer: (
      <MarkPoints>
        <li><strong>2²⁴ = 16,777,216 locations.</strong> Address width selects locations</li>
        <li>Data transferred per operation depends on the separate data-bus width.</li>
      </MarkPoints>
    ) }}
  />;

  return <LessonShell lessonNumber="18" minimal defaultCoreOnly
    textbookHref="../textbook/lesson-18/" textbookLabel="Coursebook reading · pp.83–86"
    chapterNoteHref="../notes/chapters/#as-4" chapterNoteLabel="Chapter 4 ZNotes"
    courseMapHref="../#as-4" slides={slides} homework={homework}
    sourceSummary="Official 2027–2029 syllabus 4.1 p.19 · Coursebook Chapter 5, printed pp.83–86 (PDF pp.90–93) · Chapter 4 ZNotes · 2025 Paper 1 questions and mark schemes."
    sourceDetail="Practice adapts 9618/13 M/J 2025 Q2(a)(i), (b) and (c), and 9618/12 O/N 2025 Q3(c). The drawings illustrate typical USB, HDMI and VGA connectors. Version numbers and speed tables are outside the scope of section 4.1." />;
}
