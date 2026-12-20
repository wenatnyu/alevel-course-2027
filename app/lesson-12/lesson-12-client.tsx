"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { DeviceChoices } from "../_components/device-illustrations";
import "../_components/reading.css";
import { PhotoSlide } from "../_components/device-photos";
import "../_components/device-illustrations.css";
import "./visuals.css";

function ControllerPower() {
  const [reading, setReading] = useState<number | null>(21);
  const on = reading !== null;
  return (
    <>
      <div className="device-actions">
        <button type="button" onClick={() => setReading(on ? null : 21)}>{on ? "Switch power off" : "Restart at 21 °C"}</button>
        <button type="button" disabled={!on} onClick={() => setReading(value => value === null ? null : value + 1)}>Raise temperature by 1 °C</button>
      </div>
      <table className="reading-comparison" aria-live="polite">
        <thead><tr><th>Controller</th><th>RAM</th><th>ROM</th></tr></thead>
        <tbody>
          <tr><th scope="row">Normal use</th><td>Read and write</td><td>Read instructions</td></tr>
          <tr><th scope="row">{on ? "Power on" : "Power off"}</th><td>{on ? "Reading of " + reading + " °C" : "Reading lost"}</td><td>Startup code retained</td></tr>
        </tbody>
      </table>
      <p><strong>Volatile</strong> RAM loses its contents without power. <strong className="reading-second">Non-volatile</strong> ROM keeps the firmware for the next start.</p>
    </>
  );
}

function CellRefresh() {
  const [age, setAge] = useState(0);
  const lost = age >= 4;
  const level = 100 - age * 20;
  return (
    <>
      <p>Both cells start with a 1. Keep the power on and see what happens if the DRAM refresh is delayed.</p>
      <figure className="cell-model" aria-live="polite">
        <div><b>SRAM latch</b><strong>1</strong><span>Stable while powered</span></div>
        <div><b>DRAM capacitor</b><div className="cell-charge" aria-hidden="true"><i style={{ width: level + "%" }} /></div>
          <span>{lost ? "Bit no longer reliable" : age === 0 ? "Charge restored" : "Charge leaking away"}</span></div>
      </figure>
      <div className="device-actions">
        <button type="button" disabled={lost} onClick={() => setAge(age + 1)}>Wait without refresh</button>
        <button type="button" onClick={() => setAge(0)}>{lost ? "Write 1 again" : "Refresh DRAM"}</button>
      </div>
      <p className="reading-note">Simplified model · Refresh reads and restores a valid bit before too much charge leaks away.</p>
    </>
  );
}

const updates = [
  ["PROM", "A manufacturer sets a calibration value once. PROM can be programmed once after manufacture."],
  ["EPROM", "A technician removes the chip and exposes it to ultraviolet light to erase the whole chip before reprogramming."],
  ["EEPROM", "An electrical signal erases selected bytes. A technician can update a setting repeatedly with the chip still in the device."],
];
function FirmwareChoice() {
  const [method, setMethod] = useState(0);
  return (
    <>
      <DeviceChoices label="How will the chip be changed?" value={method} onSelect={setMethod}
        options={["One write", "UV erasure", "Electrical erasure"]} />
      <p aria-live="polite"><strong>{updates[method][0]}</strong> · {updates[method][1]}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "RAM and ROM",
    subtitle: "Use volatility, access and contents precisely",
    marks: 10,
    questions: [
      {
        id: "l12-1",
        marks: 4,
        lines: 4,
        prompt: <><b>Give two differences between RAM and ROM.</b></>,
        answer: (
          <MarkPoints note="Any two paired differences · 2 marks per comparison">
            <li>RAM is volatile. ROM is non-volatile.</li>
            <li>RAM is routinely read and written. ROM is normally only read during everyday use.</li>
            <li>RAM holds running programs and data. ROM holds firmware or startup instructions.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l12-2",
        marks: 2,
        lines: 3,
        prompt: <><b>State one item normally stored in RAM and one in ROM.</b></>,
        answer: (
          <MarkPoints>
            <li><strong>RAM</strong> holds part of a running program, its data or part of the operating system. <em>[1]</em></li>
            <li><strong>ROM</strong> holds startup instructions, firmware or BIOS code. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l12-3",
        marks: 4,
        lines: 4,
        prompt: <><b>Explain why an embedded controller may need both RAM and ROM.</b></>,
        answer: (
          <MarkPoints note="2 linked points for each">
            <li>ROM retains the controller firmware when power is removed, so the fixed control program is available at startup.</li>
            <li>RAM provides read/write working space for changing sensor readings, variables and intermediate results while the program runs.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "SRAM and DRAM",
    subtitle: "Link cell design to refresh, speed, density and use",
    marks: 10,
    questions: [
      {
        id: "l12-4",
        marks: 4,
        lines: 4,
        prompt: <><b>Describe two differences between SRAM and DRAM.</b></>,
        answer: (
          <MarkPoints note="Any two paired differences · 2 marks per comparison">
            <li>SRAM uses a transistor latch. A DRAM cell uses a transistor and capacitor.</li>
            <li>Powered SRAM needs no refresh. Leaking capacitors mean DRAM needs periodic refresh.</li>
            <li>SRAM generally provides faster access than DRAM.</li>
            <li>DRAM costs less per bit and stores more bits per chip area than SRAM.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l12-5",
        marks: 4,
        lines: 4,
        prompt: <><b>Choose SRAM or DRAM for each use and explain why.</b><p>(a) CPU cache [2] &nbsp; (b) main memory [2]</p></>,
        answer: (
          <MarkPoints note="Each part earns 1 mark for the choice and 1 for a linked reason.">
            <li><b>(a)</b> SRAM gives the processor rapid access to cached data.</li>
            <li><b>(b)</b> DRAM offers high density and low cost per bit, so large main memory is affordable.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l12-6",
        marks: 2,
        lines: 3,
        prompt: <><b>Explain why DRAM must be refreshed.</b></>,
        answer: (
          <MarkPoints note="1 mark for charge leakage and 1 for how the charge is restored">
            <li>A DRAM bit is represented by charge stored in a capacitor.</li>
            <li>The charge leaks away, so the value must be read and restored periodically while power is supplied.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Programmable ROM families",
    subtitle: "Compare how each memory is erased and updated",
    marks: 10,
    questions: [
      {
        id: "l12-7",
        marks: 3,
        lines: 4,
        prompt: <><p><b>(a) Give one benefit of DRAM over SRAM in an embedded system. [1]</b></p><p><b>(b) Give two differences between EPROM and EEPROM. [2]</b></p><p className="question-source">Adapted from 9618/12 O/N 2024 Q2(b)-(c). [3]</p></>,
        answer: (
          <><MarkPoints note="(a) One benefit · 1 mark">
            <li>DRAM costs less or holds more bits per chip than SRAM.</li>
          </MarkPoints>
          <MarkPoints note="(b) Any two differences · 2 marks">
            <li>EPROM uses ultraviolet light for erasure. EEPROM uses electrical signals.</li>
            <li>EPROM usually has to be removed. EEPROM can stay in the circuit.</li>
            <li>EPROM erases the whole chip. EEPROM can erase selected parts.</li>
          </MarkPoints></>
        ),
      },
      {
        id: "l12-8",
        marks: 4,
        lines: 4,
        prompt: <><b>Choose PROM, EPROM or EEPROM for each situation and justify.</b><p>(a) A permanent calibration written once after manufacture. [2]</p><p>(b) Firmware updated by the user while the chip remains installed. [2]</p></>,
        answer: (
          <MarkPoints note="Each part earns 1 mark for the choice and 1 for a linked reason.">
            <li><b>(a)</b> PROM can be programmed once after manufacture and then remains fixed.</li>
            <li><b>(b)</b> EEPROM allows repeated electrical updates with the chip still installed.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l12-9",
        marks: 3,
        lines: 4,
        prompt: <><b>Correct three errors in this statement.</b><p>“SRAM uses capacitors, needs refreshing, and is normally chosen for high-capacity main memory because it is cheaper.”</p></>,
        answer: (
          <MarkPoints note="1 mark per valid correction, up to 3 marks">
            <li>SRAM uses transistor latches and needs no refresh while powered.</li>
            <li>Its high speed suits cache, but its high cost limits capacity.</li>
            <li>DRAM is the usual high-capacity main-memory choice.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson12Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Start with a thermostat that must recover after power loss.",
      prompt: "Ask what the controller must remember when the battery is replaced.",
      source: "Syllabus 3.1 p.17. Coursebook 3.03 pp.53–54. Lesson 11 introduces buffers.",
      reference: "Textbook pp. 53–54",
      content: (
        <article className="reading-slide reading-cover">
          <h1>RAM, ROM and programmable memory</h1>
          <p>Why does a thermostat remember how to start but lose its last reading?</p>
          <SyllabusExtract lesson="12" width={1467} height={450} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Identify both memories as primary memory and compare their behaviour.",
      prompt: "Change the reading before switching off. Ask where the restart instructions are kept.",
      source: "Coursebook pp. 53–54.",
      reference: "Textbook pp. 53–54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What survives a power cut?</h2>
          <p><strong>Random Access Memory (RAM)</strong> and <strong className="reading-second">Read Only Memory (ROM)</strong> are both primary memory.</p>
          <ControllerPower />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Apply the distinction to two devices with different working data.",
      prompt: "Ask what happens to an unsaved edit. Separate the saved document from the copy being edited.",
      source: "Coursebook 3.03 pp.53–54. See 9618/11 M/J 2025 Q6(a)(ii).",
      reference: "Textbook pp. 53–54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What goes into each memory?</h2>
          <table className="reading-comparison">
            <thead><tr><th>Device</th><th>RAM</th><th>ROM or programmable ROM</th></tr></thead>
            <tbody>
              <tr><th scope="row">Laptop</th><td>Running software, part of the operating system and open documents</td><td>Boot instructions that start the machine</td></tr>
              <tr><th scope="row">Washing machine</th><td>Time remaining and the current water level</td><td>Firmware containing the wash programs</td></tr>
            </tbody>
          </table>
          <p>More RAM can keep more active data close to the processor, reducing transfers to slower secondary storage.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Describe the storage element rather than simply expanding the initials.",
      prompt: "Ask which design can fit more bits on the same area of silicon.",
      source: "Coursebook p. 53.",
      reference: "Textbook p. 53",
      content: (
        <PhotoSlide key="memory" device="memory" title="How does RAM store a bit?" back="SRAM vs DRAM">
          <dl className="reading-list">
            <div><dt>Static RAM<br />(SRAM)</dt><dd>Several transistors form a latch, often called a flip-flop. It holds either 0 or 1 as long as power is supplied.</dd></div>
            <div><dt>Dynamic RAM<br />(DRAM)</dt><dd>A transistor controls access to a capacitor. Its charge represents a bit. Charge leaks away, so the memory needs periodic refresh.</dd></div>
          </dl>
          <p>Both kinds of RAM are <strong>volatile</strong>. The word <em>static</em> describes what happens while power is on.</p>
        </PhotoSlide>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Distinguish lost charge from loss of the power supply.",
      prompt: "Let some charge leak, refresh, then allow it to fall too low. The bar illustrates charge and does not specify a real refresh interval.",
      source: "Coursebook p. 53.",
      reference: "Textbook p. 53",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why refresh DRAM?</h2>
          <CellRefresh />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Pair speed, cost per bit and density with a use.",
      prompt: "Compare a small cache with several gigabytes of working memory. Ask for one paired difference per mark.",
      source: "Coursebook p.53. See 9618/11 O/N 2025 Q6(c) and 9618/13 O/N 2024 Q2(a).",
      reference: "Textbook p. 53",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which memory suits each job?</h2>
          <table className="reading-comparison">
            <thead><tr><th>Feature</th><th>SRAM</th><th>DRAM</th></tr></thead>
            <tbody>
              <tr><th scope="row">Access</th><td>Faster, no refresh needed</td><td>Slower, periodic refresh</td></tr>
              <tr><th scope="row">Cost per bit</th><td>Higher</td><td>Lower</td></tr>
              <tr><th scope="row">Density</th><td>Fewer bits per chip area</td><td>More bits per chip area</td></tr>
              <tr><th scope="row">Typical use</th><td>CPU cache for rapid access</td><td>Large main memory at an affordable cost</td></tr>
            </tbody>
          </table>
          <p className="reading-note">An embedded controller needing very little working memory may use SRAM alone.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Distinguish everyday reads from special programming operations.",
      prompt: "Choose a method and ask whether a second update is possible.",
      source: "Coursebook p. 54.",
      reference: "Textbook p. 54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can firmware change?</h2>
          <p>Manufacturers can fix ROM contents during production. <strong>Programmable ROM</strong> lets the designer write the contents later.</p>
          <FirmwareChoice />
          <p className="reading-note">Each type keeps its contents with the power off. The way to change them differs.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Expand each name and compare the method and extent of erasure.",
      prompt: "Ask which chip a user could update while it stays installed. Explain that some uses require a special programming mode.",
      source: "Coursebook p.54. See 9618/13 O/N 2025 Q4(c).",
      reference: "Textbook p. 54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How are the three types erased?</h2>
          <dl className="reading-list">
            <div><dt>PROM</dt><dd><strong>Programmable ROM.</strong> A single write sets its contents. A later change requires a new chip.</dd></div>
            <div><dt>EPROM</dt><dd><strong>Erasable Programmable ROM.</strong> Remove the chip and use ultraviolet light to erase all its data. Then program it again.</dd></div>
            <div><dt>EEPROM</dt><dd><strong>Electrically Erasable Programmable ROM.</strong> Erase and rewrite selected bytes electrically while the chip stays in the circuit.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 35", core: true,
      focus: "Explain the benefit of electrically updating firmware in a sealed device.",
      prompt: "Collect one method and two consequences for the owner.",
      source: "Adapted from 9618/12 M/J 2024 · Q2(c).",
      reference: "Adapted from 9618/12 M/J 2024 · Q2(c)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which chip suits a headset?</h2>
          <p className="reading-question">A virtual reality headset receives new firmware. Explain why EEPROM is suitable. <strong>[3]</strong></p>
          <Reveal id="headset" visible={revealed.has("headset")} onToggle={toggleReveal}>
            <ol>
              <li>EEPROM supports repeated electrical erasure and rewriting.</li>
              <li>The manufacturer can change selected bytes without erasing the entire chip.</li>
              <li>The owner can install new features with the chip still in the headset.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 40", core: true,
      focus: "Retrieve five facts, then give three differences between the ROM types.",
      prompt: "Allow three minutes in pairs. Require both sides of each comparison.",
      source: "Adapted from 9618/11 M/J 2022 · Q2(a)(i)–(ii).",
      reference: "Adapted from 9618/11 M/J 2022 · Q2(a)(i)–(ii)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can you complete the memory facts?</h2>
          <p className="reading-question"><b>(i)</b> RAM and ROM are both ____ memory. RAM can hold ____ and ROM can hold ____. SRAM uses ____ to store a bit. A DRAM cell uses ____. <strong>[5]</strong></p>
          <p className="reading-question"><b>(ii)</b> Give three differences among PROM, EPROM and EEPROM. <strong>[3]</strong></p>
          <Reveal id="memory" visible={revealed.has("memory")} onToggle={toggleReveal}>
            <MarkPoints>
              <li><b>(i)</b> Primary · running program · boot code · transistor latch · transistor and capacitor</li>
              <li><b>(ii)</b> PROM allows one write. The others allow repeated writes.</li>
              <li>EPROM uses UV light and erases the whole chip. EEPROM uses electricity and can erase selected bytes.</li>
            </MarkPoints>
          </Reveal>
          <p className="reading-note">Homework 12 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Correct the meaning of static and non-volatile.",
      prompt: "Ask students to explain what the word static tells them during normal operation.",
      source: "Coursebook application · p. 53.",
      reference: "Textbook application · p. 53",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Would static RAM keep a shopping list?</h2>
          <p className="reading-question">A student stores a shopping list in SRAM because it needs no refresh. Will the list still be there when the battery is removed?</p>
          <Reveal id="static" visible={revealed.has("static")} onToggle={toggleReveal} label="answer">
            <p><strong>No.</strong> A latch needs power to keep its state. Saving the list in non-volatile storage before shutdown preserves it.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Use erasure as the identification test.",
      prompt: "Ask for all three names before revealing them.",
      source: "Adapted from 9618/13 O/N 2025 · Q4(c).",
      reference: "Adapted from 9618/13 O/N 2025 · Q4(c)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can you identify the chip?</h2>
          <p className="reading-question">Identify the type of programmable ROM in each description. <strong>[3]</strong></p>
          <ol><li>A voltage pulse can erase selected data in the installed chip.</li><li>A technician removes the chip and erases it with ultraviolet light.</li><li>The customer can write data once after manufacture.</li></ol>
          <Reveal id="chips" visible={revealed.has("chips")} onToggle={toggleReveal}>
            <MarkPoints note="In order">
              <li>EEPROM</li>
              <li>EPROM</li>
              <li>PROM</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Link memory components with temporary storage in a real device.",
      prompt: "Ask what would happen if the printer used the same memory for the queue and boot code and then lost power.",
      source: "Coursebook application · p. 54.",
      reference: "Textbook application · p. 54",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a buffer use RAM?</h2>
          <p className="reading-question">A printer holds a queue of incoming blocks and runs firmware at startup. Explain why different memories suit these jobs.</p>
          <Reveal id="printer" visible={revealed.has("printer")} onToggle={toggleReveal} label="example">
            <p><strong>RAM</strong> lets the printer write arriving data and reuse space as it prints each block.</p>
            <p><strong className="reading-second">ROM</strong> keeps the boot instructions available even after the printer has been unplugged.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="12"
      title="RAM, ROM and Programmable Memory"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 3.1 · p.17"
      sourceLabel="TEXTBOOK 3.03 · pp.53-54 + PAPER 1"
      instructions="For every comparison, describe the same property on both sides. Use precise terms such as volatile, refresh, flip-flop, capacitor, ultraviolet and in-circuit. Past-paper prompts are concise adaptations with their original references and marks."
      sections={homeworkSections}
      challenge={{
        id: "l12-challenge",
        prompt: <p>A wearable device needs very fast cache, affordable working memory and user-updatable firmware. Select three memory technologies and justify each.</p>,
        answer: (
          <MarkPoints>
            <li>Use <strong>SRAM</strong> for cache because it is fast and needs no refresh.</li>
            <li>Select <strong>DRAM</strong> for working memory because it has high density and lower cost.</li>
            <li>Choose <strong>EEPROM</strong> for firmware because it is non-volatile and can be updated electrically while installed.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="12"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-12/"
      textbookLabel="Textbook pp.53–54"
      chapterNoteHref="../notes/chapters/#as-3"
      chapterNoteLabel="Chapter 3 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-3"
      additionalSourceLinks={[{ href: "../notes/hardware/", label: "Hardware study notes" }]}
      sourceSummary="Official 2027–2029 syllabus 3.1 p.17 · Coursebook Chapter 3 pp.53–54 · Chapter 3 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Past paper practice includes 9618/11 M/J 2022 Q2(a)(i)-(ii) [8], 9618/12 M/J 2024 Q2(c) [3], 9618/12 O/N 2024 Q2(b)-(c) [3] and 9618/13 O/N 2025 Q4(c) [3]. See also 9618/11 O/N 2025 Q6(c), 9618/13 O/N 2024 Q2(a) and 9618/11 M/J 2025 Q6(a)(ii)."
    />
  );
}
