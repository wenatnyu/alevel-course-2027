"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { DeviceChoices, DevicePath } from "../_components/device-illustrations";
import "../_components/reading.css";
import { RecordingPath } from "../_components/as-visuals";
import "../_components/device-illustrations.css";
import "./visuals.css";

function SoundPath() {
  const [play, setPlay] = useState(0);
  return (
    <>
      <DeviceChoices label="Audio task" options={["Record a message", "Play it back"]} value={play} onSelect={setPlay} />
      <DevicePath stages={play
        ? [["File", "Saved samples"], ["Processor", "Decodes the audio"], ["Speaker", "Sound waves"]]
        : [["Microphone", "Sound input"], ["Processor", "Encodes the audio"], ["File", "Saved samples"]]} />
      <p aria-live="polite">{play
        ? <>An <strong className="reading-second">output device</strong> receives data from the computer and presents a result. The speaker turns a signal into sound.</>
        : <>An <strong>input device</strong> supplies data to the computer. The microphone turns sound into a signal that can be digitised.</>}</p>
    </>
  );
}

function PrintBuffer() {
  // Each tick prints one waiting block before accepting a new burst of up to three.
  const [state, setState] = useState({ sent: 3, printed: 0 });
  const { sent, printed } = state;
  const waiting = sent - printed;
  const free = 6 - waiting;
  function tick(send: boolean) {
    const consumed = Math.min(waiting, 1);
    setState({ sent: sent + (send ? Math.min(3, free + consumed) : 0), printed: printed + consumed });
  }
  return (
    <>
      <p>Each second the printer takes one waiting block. The computer can then send up to three blocks into the free spaces.</p>
      <figure className="printer-queue" aria-live="polite" aria-atomic="true">
        <div>{Array.from({ length: 6 }, (_, i) => <span key={i} data-used={i < waiting}>{i < waiting ? printed + i + 1 : "–"}</span>)}</div>
        <figcaption>{printed} printed · {waiting} waiting · {free} free</figcaption>
      </figure>
      <div className="device-actions">
        <button type="button" onClick={() => tick(true)}>Send and print</button>
        <button type="button" disabled={!waiting} onClick={() => tick(false)}>Print only</button>
        <button type="button" onClick={() => setState({ sent: 3, printed: 0 })}>Reset</button>
      </div>
      <p aria-live="polite">{free === 0
        ? <><strong>Buffer full.</strong> The sender must wait for space. Only one new block can enter in the next second.</>
        : waiting ? <>The printer takes block <strong>{printed + 1}</strong> next. Blocks leave in the order they arrived.</>
        : <>The buffer is empty. The printer must wait for more data.</>}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Hardware roles and storage",
    subtitle: "Classify by purpose before choosing an example",
    marks: 10,
    questions: [
      {
        id: "l11-1",
        marks: 4,
        lines: 4,
        prompt: <><b>Distinguish an input device from an output device.</b><p>Give one suitable example of each.</p></>,
        answer: (
          <MarkPoints note="Each device earns 1 mark for its purpose and 1 for an example.">
            <li>An <strong>input device</strong> sends data or instructions into a computer, for example a microphone.</li>
            <li>An <strong>output device</strong> receives data from the computer and presents a result or causes an action, for example a speaker.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l11-2",
        marks: 4,
        lines: 4,
        prompt: <><b>Explain two differences between primary storage and secondary storage.</b></>,
        answer: (
          <MarkPoints note="Any two paired differences · 2 marks per comparison">
            <li><strong>Purpose.</strong> Primary storage holds data and instructions currently needed by the processor. Secondary storage retains them for longer.</li>
            <li><strong>Access.</strong> The CPU can access primary memory directly. Data in secondary storage normally needs to be loaded into memory first.</li>
            <li><strong>Capacity and speed.</strong> Secondary storage typically has greater capacity and slower access than primary memory.</li>
            <li><strong>Retention.</strong> Secondary storage is usually non-volatile. Working RAM loses its contents without power.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l11-3",
        marks: 2,
        lines: 3,
        prompt: <><b>What makes a storage medium removable?</b><p>Give one example.</p></>,
        answer: (
          <MarkPoints note="1 mark for the definition and 1 for an example">
            <li>It can be physically detached from one device and transported or connected elsewhere, for example a USB flash drive, memory card or optical disc.</li>
            <li>“Removable” describes portability.</li>
            <li>These examples all provide secondary storage.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Embedded systems and buffers",
    subtitle: "Link each feature to a real hardware constraint",
    marks: 10,
    questions: [
      {
        id: "l11-4",
        marks: 4,
        lines: 4,
        prompt: <><b>Describe four characteristics of an embedded system.</b></>,
        answer: (
          <MarkPoints note="1 mark each · maximum 4">
            <li>It is built into a larger device and performs a small set of dedicated tasks.</li>
            <li>It includes a processor, memory and input/output.</li>
            <li>It normally runs firmware with limited resources.</li>
            <li>Other valid characteristics include low power use or little user reprogramming.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l11-5",
        marks: 4,
        lines: 4,
        prompt: <><b>Explain how a buffer helps when a fast computer sends data to a slower printer.</b></>,
        answer: (
          <MarkPoints note="1 mark each for storage, rates, release and benefit">
            <li>The buffer temporarily stores data sent at computer speed.</li>
            <li>The printer removes data at its own slower rate, so the processor can continue other work and the printer is not overloaded.</li>
            <li>The buffer absorbs short bursts.</li>
            <li>The print speed stays the same.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l11-6",
        marks: 2,
        lines: 3,
        prompt: <><b>Correct the claim.</b><p>“A buffer permanently increases the transfer speed of the slow device.”</p></>,
        answer: (
          <MarkPoints>
            <li>A buffer only stores data temporarily and smooths a mismatch or burst.</li>
            <li>Long-term throughput is still limited by the slower device.</li>
            <li>If data arrives too quickly for too long, the buffer can fill.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Paper 1 and original practice",
    subtitle: "Use an exact feature, then explain its effect",
    marks: 10,
    questions: [
      {
        id: "l11-7",
        marks: 2,
        lines: 3,
        prompt: <><p><b>A video doorbell is an embedded system. Identify two characteristics that show this.</b></p><p className="question-source">Adapted from 9618/11 M/J 2024 Q2(a). [2]</p></>,
        answer: (
          <MarkPoints note="1 mark each · maximum 2">
            <li>It performs specific doorbell/security tasks.</li>
            <li>Its camera or sensors are built into a larger product.</li>
            <li>Its processor, memory, storage and software are dedicated to those tasks.</li>
            <li>Limited processing needs allow a dedicated microprocessor.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l11-8",
        marks: 3,
        lines: 4,
        prompt: <><p><b>Explain how a buffer is used while a computer writes data to an optical disc.</b></p><p className="question-source">Adapted from 9618/11 O/N 2024 Q3(d)(ii). [3]</p></>,
        answer: (
          <MarkPoints note="Any three distinct points">
            <li>The computer and writer operate at different speeds.</li>
            <li>Data is placed in a temporary buffer quickly, then supplied to the writer at its slower rate.</li>
            <li>This prevents overload and lets the computer continue processing.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l11-9",
        marks: 5,
        lines: 5,
        prompt: <><b>A smart thermostat stores its firmware, current sensor values and a year of temperature history.</b><p>Classify the system and state where each item should be stored. Justify each choice.</p></>,
        answer: (
          <MarkPoints note="Classification [1] · Locations [3] · Justification [1]">
            <li>It is an <strong>embedded system</strong> because it is built into a larger product for a dedicated control task.</li>
            <li>Firmware belongs in non-volatile primary memory such as ROM.</li>
            <li>Current values belong in RAM for fast working access.</li>
            <li>Long-term history belongs in non-volatile secondary storage because it needs greater capacity and must survive power loss.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson11Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Start from a familiar recording device.",
      prompt: "Ask which parts of a phone capture, keep and replay a message.",
      source: "Syllabus 3.1, p.17. Coursebook 3.01–3.04, pp.51–58. Lesson 13 covers individual device operations.",
      reference: "Textbook pp. 50–58",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Hardware, embedded systems and buffers</h1>
          <p>How can a phone record a message, keep it after shutdown and play it back?</p>
          <SyllabusExtract lesson="11" width={1467} height={483} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Classify devices by the direction of data relative to the computer.",
      prompt: "Switch tasks. Ask where a touchscreen fits when it displays the play button and when it detects a tap.",
      source: "Coursebook p. 52.",
      reference: "Textbook p. 52",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which way does the data travel?</h2>
          <SoundPath />
          <p className="reading-note">A touchscreen does both jobs. It displays a button and detects a tap.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Distinguish direct working access from long-term storage.",
      prompt: "Ask students to trace a saved file back into RAM during playback.",
      source: "Coursebook pp. 51–54.",
      reference: "Textbook pp. 51–54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Where does the recording go?</h2>
          <p>The processor needs fast access to instructions and data while it runs the recording app.</p>
          <RecordingPath />
          <p><strong>Primary memory</strong> is directly accessible to the processor. RAM holds the running app and samples. ROM can hold startup instructions.</p>
          <p><strong className="reading-second">Secondary storage</strong> keeps the saved file when the phone loses power.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Compare the same property on both sides and avoid treating ROM as volatile.",
      prompt: "Ask why a large SSD cannot replace all of a laptop’s RAM.",
      source: "Coursebook pp. 51–54.",
      reference: "Textbook pp. 51–54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why use two kinds of storage?</h2>
          <table className="reading-comparison">
            <thead><tr><th>Feature</th><th>Working RAM</th><th>Secondary storage</th></tr></thead>
            <tbody>
              <tr><th scope="row">Access</th><td>Fast, direct access by the processor</td><td>Slower transfers through a storage controller</td></tr>
              <tr><th scope="row">Capacity</th><td>Usually smaller and more expensive per byte</td><td>Usually larger and cheaper per byte</td></tr>
              <tr><th scope="row">Power off</th><td>Contents lost</td><td>Saved files retained</td></tr>
            </tbody>
          </table>
          <p className="reading-note">ROM is also primary memory. Unlike working RAM, it retains its contents without power.</p>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 17", core: true,
      focus: "Separate physical portability from the purpose of storage.",
      prompt: "Ask how to move footage from a camera with no network connection.",
      source: "Coursebook pp. 51–52.",
      reference: "Textbook pp. 51–52",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What makes storage removable?</h2>
          <p>A photographer saves images on a <strong>removable memory card</strong>. She can take the card out of the camera and insert it into a laptop.</p>
          <dl className="reading-list">
            <div><dt>Built in</dt><dd>An internal solid-state drive stores the laptop’s files between sessions.</dd></div>
            <div><dt>Removable</dt><dd>A USB flash drive or an optical disc can carry files to another machine or hold a separate backup.</dd></div>
          </dl>
          <p>All three examples provide <strong className="reading-second">secondary storage</strong>.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 21", core: true,
      focus: "Define an embedded system and identify its parts.",
      prompt: "Ask which features would still work if the user never installed another application.",
      source: "Coursebook pp. 52–53.",
      reference: "Textbook pp. 52–53",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What makes a doorbell a computer?</h2>
          <p>An <strong>embedded system</strong> is a computer built into a larger product to perform a dedicated task or a small set of related tasks.</p>
          <DevicePath stages={[["Input", "Motion sensor"], ["Processor", "Runs the doorbell firmware"], ["Output", "Sounds the chime"]]} />
          <p>The controller uses <strong>memory</strong> for its program and current readings. A microcontroller can combine the processor, memory and input/output on one chip.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 25", core: true,
      focus: "Link benefits and drawbacks to the design of an embedded system.",
      prompt: "Ask whether a cheap controller also makes a fault cheap to repair. Award reasons tied to the product.",
      source: "Coursebook 3.02 pp.52–53. See 9618/12 O/N 2024 Q2(a) on drawbacks.",
      reference: "Textbook pp. 52–53",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why build a dedicated controller?</h2>
          <dl className="reading-list">
            <div><dt>Cost</dt><dd>A manufacturer can use a small processor and little memory. Making many identical units reduces the cost per doorbell.</dd></div>
            <div><dt>Power</dt><dd>Simple hardware can sleep between events, so a battery can last longer.</dd></div>
            <div><dt>Flexibility</dt><dd>Limited memory can rule out new features. Some controllers need a specialist to update or repair them.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 29", core: true,
      focus: "Define a buffer as a finite temporary queue and explain the benefit.",
      prompt: "Ask when the computer can return to editing the document.",
      source: "Coursebook p. 54.",
      reference: "Textbook p. 54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why does a printer need a buffer?</h2>
          <p>A <strong>buffer</strong> is a temporary area of memory used while data moves between devices or processes that work at different rates.</p>
          <DevicePath stages={[["Computer", "Sends a burst"], ["Buffer", "Queues the blocks"], ["Printer", "Takes one at a time"]]} />
          <p>Once the buffer accepts the burst, the computer can do other work. The printer takes each block when it is ready.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 34", core: true,
      focus: "Use a six-place queue to show the limit of buffering.",
      prompt: "Start with three blocks. Send twice, predict the next block number, then drain the queue. Each click advances one second.",
      source: "Original example based on the queue on p.54. In this model the sender waits when full.",
      reference: "Textbook p. 54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What if the buffer fills up?</h2>
          <PrintBuffer />
        </article>
      ),
    },
    {
      time: "6 min · cumulative 40", core: true,
      focus: "Retrieve two features of an embedded system and three points about buffering.",
      prompt: "Give three minutes for independent writing. Ask for the two different rates in the second answer.",
      source: "Adapted from 9618/11 M/J 2024 Q2(a) [2] and 9618/11 O/N 2024 Q3(d)(ii) [3].",
      reference: "9618/11 M/J 2024 Q2(a) · O/N 2024 Q3(d)(ii)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can you explain both devices?</h2>
          <p className="reading-question"><b>(a)</b> A video doorbell contains an embedded system. Identify two characteristics that show this. <strong>[2]</strong></p>
          <p className="reading-question"><b>(b)</b> Explain how a buffer helps a computer write data to an optical disc. <strong>[3]</strong></p>
          <Reveal id="devices" visible={revealed.has("devices")} onToggle={toggleReveal}>
            <MarkPoints>
              <li><b>(a)</b> The camera is built into the doorbell. Its processor runs dedicated security tasks.</li>
              <li><b>(b)</b> The computer and the writer run at different speeds.</li>
              <li>The computer puts data in temporary memory quickly. The writer reads it at its own slower rate.</li>
            </MarkPoints>
          </Reveal>
          <p className="reading-note">Homework 11 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Explain practical limitations of a dedicated design.",
      prompt: "Accept distinct drawbacks. Ask why the owner might need to replace the entire unit.",
      source: "Adapted from 9618/12 O/N 2024 · Q2(a).",
      reference: "Adapted from 9618/12 O/N 2024 · Q2(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What can go wrong with a smart lock?</h2>
          <p className="reading-question">A manufacturer puts an embedded controller in a door lock. Give three drawbacks of using an embedded system. <strong>[3]</strong></p>
          <Reveal id="lock" visible={revealed.has("lock")} onToggle={toggleReveal}>
            <ol><li>The owner may find firmware updates difficult.</li><li>A fault may require expensive specialist repair.</li><li>Limited resources make it hard to add new functions.</li></ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Calculate the net rate of filling under an explicit timing model.",
      prompt: "Ask for the number of unprinted blocks after each second. Treat inflow and outflow as continuous here.",
      source: "Extension · Buffer capacity.",
      beyondSyllabus: true,
      reference: "Buffer capacity",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How long can a burst last?</h2>
          <p className="reading-note">Optional calculation based on the buffer on p. 54</p>
          <p>A recorder has 12 MB of free buffer space. Audio arrives at 5 MB/s while the drive writes 3 MB/s continuously.</p>
          <p className="reading-question">How long until the buffer is full?</p>
          <Reveal id="rate" visible={revealed.has("rate")} onToggle={toggleReveal} label="calculation">
            <p>Each second, 5 − 3 = <strong>2 MB</strong> builds up. The 12 MB of free space lasts <strong>12 ÷ 2 = 6 seconds</strong>.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Apply three storage roles to an unfamiliar example.",
      prompt: "Ask what survives a battery change. Then ask what happens if the camera captures faster than the card writes.",
      source: "Coursebook application · pp. 51–54.",
      reference: "Textbook application · pp. 51–54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Where should a camera keep its data?</h2>
          <p className="reading-question">A wildlife camera records a burst of photographs. Where should it keep its startup instructions, waiting images and finished files?</p>
          <Reveal id="camera" visible={revealed.has("camera")} onToggle={toggleReveal} label="example">
            <dl className="reading-list">
              <div><dt>ROM</dt><dd>Keeps the startup instructions when the battery runs flat.</dd></div>
              <div><dt>RAM</dt><dd>Buffers frames while the card catches up.</dd></div>
              <div><dt>Memory card</dt><dd>Retains the files and can be carried to a computer.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="11"
      title="Hardware Roles, Embedded Systems & Buffers"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 3.1 · p.17"
      sourceLabel="TEXTBOOK CH.3 · pp.50-58 + PAPER 1"
      instructions="Use precise hardware roles. For every explanation, state the feature, its mechanism and its effect in the given situation. Past-paper prompts are concise adaptations with the original reference and mark allocation shown."
      sections={homeworkSections}
      challenge={{
        id: "l11-challenge",
        prompt: <p>Design the data path in a wildlife camera from sensor input to long-term storage. Include one reason for a buffer.</p>,
        answer: (
          <MarkPoints>
            <li>Light reaches an image sensor, which inputs digital image data.</li>
            <li>The processor applies instructions held in primary memory.</li>
            <li>A buffer temporarily holds frames when capture and writing rates differ.</li>
            <li>Non-volatile secondary storage retains the files.</li>
            <li>A removable memory card would also allow physical transfer.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="11"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-11/"
      textbookLabel="Textbook pp.50–58"
      chapterNoteHref="../notes/chapters/#as-3"
      chapterNoteLabel="Chapter 3 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-3"
      additionalSourceLinks={[{ href: "../notes/hardware/", label: "Hardware study notes" }]}
      sourceSummary="Official 2027–2029 syllabus 3.1 p.17 · Coursebook Chapter 3 pp.50–58 · Chapter 3 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Past paper practice adapted from 9618/11 M/J 2024 Q2(a), 9618/11 O/N 2024 Q3(d)(ii) and 9618/12 O/N 2024 Q2(a). Buffer capacity calculations are optional."
    />
  );
}
