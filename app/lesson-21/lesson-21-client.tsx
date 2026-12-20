"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, DataPath } from "../_components/asm-tools";
import "../_components/reading.css";
import "../_components/asm-reading.css";

const memory: Record<number, number> = { 30: 50, 31: 17, 32: 26, 33: 9, 50: 12 };

function AddressLab({ indexed = false }: { indexed?: boolean }) {
  const [selection, choose] = useState(0);
  const index = indexed ? selection : 0;
  const mode = indexed ? 3 : selection;
  const operand = 30;
  const address = [null, operand, memory[operand], operand + index][mode];
  const value = address === null ? operand : memory[address];
  const paths = ["Use 30 directly.", "The address is 30.", "M[30] supplies address 50.", "30 + " + index + " = " + address + "."];
  const instructions = ["LDM #30", "LDD 30", "LDI 30", "LDX 30"];
  return (
    <>
      <Choices label={indexed ? "Index register" : "Load instruction"} options={indexed ? [0, 1, 2, 3].map(i => "IX = " + i) : instructions.slice(0, 3)} active={selection} onSelect={choose} />
      <table className="asm-memory" aria-label="Memory contents">
        <tbody>
          <tr><th scope="row">Address</th>{Object.keys(memory).map(key => <td data-pointer={mode === 2 && +key === operand} key={key}>{key}</td>)}</tr>
          <tr><th scope="row">Value</th>{Object.entries(memory).map(([key, item]) => <td data-selected={+key === address} data-pointer={mode === 2 && +key === operand} key={key}>{item}</td>)}</tr>
        </tbody>
      </table>
      <p aria-live="polite"><strong><code>{instructions[mode]}</code></strong> · {paths[mode]} {address !== null && <>Read M[{address}]. </>}<strong className="reading-second">ACC = {value}</strong></p>
    </>
  );
}

function Relocation() {
  const [index, choose] = useState(0);
  const base = [200, 300, 450][index];
  return (
    <>
      <Choices label="Base address" options={["Base 200", "Base 300", "Base 450"]} active={index} onSelect={choose} />
      <DataPath steps={[["Base", base], ["Add offset", "+15"], ["Target address", base + 15]]} />
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Know the five modes", subtitle: "Separate the operand from the effective address", marks: 10,
    questions: [
      {
        id: "l21-1", marks: 5, lines: 5,
        prompt: <><b>State how the operand is used in each addressing mode.</b><p>Immediate · direct · indirect · indexed · relative</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li><b>Immediate:</b> operand is the data. <em>[1]</em></li>
            <li><b>Direct:</b> operand is the address of the data. <em>[1]</em></li>
            <li><b>Indirect:</b> operand addresses a location that stores the address of the data. <em>[1]</em></li>
            <li><b>Indexed:</b> effective address = operand + IX. <em>[1]</em></li>
            <li><b>Relative:</b> effective address = base address + signed offset/distance. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l21-2", marks: 5, lines: 5,
        prompt: <><b>Calculate each result.</b><p>IX=4; M[20]=7, M[21]=40, M[24]=99, M[40]=13. Give the ACC after LDM #20, LDD 20, LDI 21 and LDX 20. Then give the target address for base 200 with relative offset +6.</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li>LDM #20 → 20 <em>[1]</em></li>
            <li>LDD 20 → 7 <em>[1]</em></li>
            <li>LDI 21 → M[M[21]]=M[40]=13 <em>[1]</em></li>
            <li>LDX 20 → M[20+4]=M[24]=99 <em>[1]</em></li>
            <li>Relative target → 200+6=206. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Effective-address calculations", subtitle: "Use current register and memory contents", marks: 10,
    questions: [
      {
        id: "l21-3", marks: 4, lines: 5,
        prompt: <><b>IX=2 and M[98]=8, M[99]=16, M[100]=3, M[101]=98, M[102]=32.</b><p>(i) State what relative addressing means. [1] (ii) Give the ACC after each independent instruction: LDM #98; LDI 101; LDX 100. [3]</p><p className="question-source">Adapted from 9618/12 O/N 2025 · Q3(a)(i) and (b)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(i)</b> The operand is an offset added to a base address. <em>[1]</em></li>
            <li><b>(ii)</b> <code>98</code>, <code>8</code>, <code>32</code>. For LDI, M[101]=98 then M[98]=8; for LDX, 100+IX=102 then M[102]=32. <em>[3]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l21-4", marks: 6, lines: 5,
        prompt: <><b>For direct, indirect and indexed addressing, give the effective address and the loaded value.</b><p>Use operand 30, IX = 3, M[30] = 50, M[33] = 9 and M[50] = 12. Show how you obtain each address.</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints note="Each mode earns 1 mark for the address calculation and 1 for the loaded value.">
            <li><b>Direct:</b> EA=30, load M[30]=50.</li>
            <li><b>Indirect:</b> EA=M[30]=50, load M[50]=12.</li>
            <li><b>Indexed:</b> EA=30+3=33, load M[33]=9.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Definitions, a changed opcode and exam precision", marks: 10,
    questions: [
      {
        id: "l21-5", marks: 3, lines: 4,
        prompt: <><b>Complete three addressing-mode descriptions.</b><p>The operand holds the address of the data; the operand holds an address that stores the address of the data; the operand is the data.</p><p className="question-source">Adapted from 9618/12 M/J 2023 · Q3(b)</p></>,
        answer: (
          <MarkPoints>
            <li>1. Direct <em>[1]</em></li>
            <li>2. Indirect <em>[1]</em></li>
            <li>3. Immediate <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l21-6", marks: 3, lines: 5,
        prompt: <><b>A program runs LDD 10, ADD 12 and CMP 14. These instructions use direct addressing. M[10]=12, M[12]=10 and M[14]=22.</b><p>(i) Explain the effect of changing LDD 10 to LDM #10. [1] (ii) Identify and describe one addressing mode other than direct or immediate. [2]</p><p className="question-source">Adapted from 9618/12 M/J 2025 · Q7(a)(ii)-(iii)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(i)</b> ACC starts with 10. ADD 12 gives 20, so the comparison with 22 fails. <em>[1]</em></li>
            <li><b>(ii)</b> One valid answer is indirect addressing. The operand points to a location that stores the data address. Also accept indexed (operand + IX) or relative (base + offset). <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l21-7", marks: 4, lines: 4,
        prompt: <><b>Correct both statements. Give an example instruction for each correction.</b><p>“Immediate addressing follows one pointer.” “Direct addressing adds IX to the operand.”</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints note="2 marks for corrections and 2 for examples">
            <li>Immediate addressing uses the <strong>operand itself as data</strong>, for example <code>LDM #7</code>.</li>
            <li>Direct addressing uses the <strong>operand as the data address</strong>, for example <code>LDD 40</code>.</li>
            <li>Following a pointer is indirect</li>
            <li>Adding IX is indexed.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="21"
    title="Addressing modes and effective addresses"
    marks={30}
    minutes={45}
    syllabusLabel="SYLLABUS 4.2 · p.20"
    sourceLabel="TEXTBOOK CH.6 · pp.94, 98 + PAPER 1"
    instructions="For memory loads, show the effective address and the value stored there. For an immediate load, identify the literal value."
    sections={homeworkSections}
    challenge={{
      id: "l21-challenge",
      prompt: <p>Explain why indexed addressing is useful when accessing consecutive elements of an array.</p>,
      answer: (
        <MarkPoints>
          <li>The operand can hold the fixed base address while IX holds a changing displacement.</li>
          <li>Incrementing IX selects successive locations without changing the instruction itself.</li>
        </MarkPoints>
      ),
    }}
  />
);

export default function Lesson21Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce the link between addressing mode and operand.",
      prompt: "Write 30 on the board. Ask if the processor can tell what it represents without an opcode.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 94, 98.",
      reference: "Textbook pp. 94, 98",
      content: (
        <article className="reading-slide reading-cover reading-compact asm-lesson">
          <h1>Addressing modes and effective addresses</h1>
          <p>How can the number 30 in an instruction lead to several different values in ACC?</p>
          <SyllabusExtract lesson="21" width={1467} height={105} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Establish the notation used in memory diagrams.",
      prompt: "Ask students to read M[30] aloud. Which number identifies the location?",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 94, 98.",
      reference: "Textbook pp. 94, 98",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>An address and its contents</h2>
          <p>Each memory location has an <strong>address</strong>. We write <code>M[30]</code> for the value stored at address 30.</p>
          <DataPath steps={[["Instruction", "LDD 30"], ["Memory", "M[30] = 50"], ["After loading", "ACC = 50"]]} />
          <p>The <strong className="reading-second">effective address</strong> is the final location the processor uses to access the data. Here the effective address is 30 and the data is 50.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Distinguish a number from a memory address.",
      prompt: "Cover the answers. Ask how many memory reads are needed for the data in each case.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 98.",
      reference: "Textbook p. 98",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Immediate or direct?</h2>
          <p>Suppose <code>M[30] = 50</code>. The addressing mode tells the processor how to interpret the operand.</p>
          <dl className="reading-list">
            <div><dt>Immediate</dt><dd><code>LDM #30</code> supplies the data itself. ACC receives <strong>30</strong> without a separate memory read for data.</dd></div>
            <div><dt>Direct</dt><dd><code>LDD 30</code> supplies the address of the data. The processor reads M[30] and loads <strong className="reading-second">50</strong> into ACC.</dd></div>
          </dl>
          <p>What happens to each result if M[30] changes to 60?</p>
          <Reveal id="direct" visible={revealed.has("direct")} onToggle={toggleReveal} label="answer">
            <p>The immediate load still gives 30. The direct load now gives 60.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Use the first read to find the address for the second read.",
      prompt: "Point to 50 twice, first as a stored value and then as an address.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 98.",
      reference: "Textbook p. 98",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Indirect addressing follows a pointer</h2>
          <p>In <code>LDI 30</code>, the first location holds the <strong>address of the data</strong>. This stored address is called a pointer.</p>
          <DataPath steps={[["First read", "M[30] = 50"], ["Second read", "M[50] = 12"], ["Result", "ACC = 12"]]} />
          <p>The effective address is <strong>50</strong>. The instruction loads <strong className="reading-second">12</strong> into ACC. In symbols, <code>ACC ← M[M[30]]</code>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Check immediate, direct and indirect loads against a single memory state.",
      prompt: "Ask for the effective address and loaded value before changing instructions. The pointer and final data have different colours.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Instruction set · p. 21.",
      reference: "Instruction set · p. 21",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Three loads from one memory table</h2>
          <p>Choose an instruction. Which memory locations does the processor read to obtain the data?</p>
          <AddressLab key="loads" />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Form an indexed address before loading the value.",
      prompt: "Set IX to 3. Ask why the effective address is 33 even though M[30] holds 50.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 98.",
      reference: "Textbook p. 98",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How does IX select a different item?</h2>
          <p><strong>Indexed addressing</strong> adds the contents of IX to the operand. Keep <code>LDX 30</code> fixed and change IX to select successive locations.</p>
          <AddressLab key="indexed" indexed />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Calculate a target from the given base and displacement.",
      prompt: "Select the second and third bases. Ask what can stay fixed when a block moves.",
      source: "Coursebook Table 6.02, p.95. Relative addressing is assessed in 9618/12 O/N 2025 Q3(a)(i).",
      reference: "Textbook pp. 94–95",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Relative addressing uses an offset</h2>
          <p>The operand gives a distance, or <strong>offset</strong>, from a base address. In this example, the data lies 15 locations after the start of the program.</p>
          <Relocation />
          <p>Use the base given in the question. An offset of −4 from a base of 200 gives address <strong className="reading-second">196</strong>.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Extend indirect addressing to a comparison.",
      prompt: "Ask what would happen if the pointer changed to 33 and M[33] contained 9.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Instruction set · p. 21.",
      reference: "Instruction set · p. 21",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Does CMI change the accumulator?</h2>
          <p>ACC contains 12. Memory holds <code>M[30] = 50</code> and <code>M[50] = 12</code>.</p>
          <dl className="reading-list">
            <div><dt><code>CMP #30</code></dt><dd>Compare 12 with 30. The result is false.</dd></div>
            <div><dt><code>CMP 30</code></dt><dd>Compare 12 with M[30], which is 50. The result is false.</dd></div>
            <div><dt><code>CMI 30</code></dt><dd>Follow the pointer to M[50]. Comparing 12 with 12 gives <strong className="reading-second">true</strong>.</dd></div>
          </dl>
          <p>All three comparisons leave <strong>ACC = 12</strong>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Retrieve the three operand definitions.",
      prompt: "Allow a minute to write all three names. Ask students to add a matching opcode beside each.",
      source: "Adapted from 9618/12 M/J 2023 · Q3(b). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2023 · Q3(b)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which mode does each description fit?</h2>
          <p className="reading-question"><b>Name the addressing mode</b> in each case. <strong>[3]</strong></p>
          <ol><li>The operand holds the address of the data.</li><li>The operand identifies a location containing the address of the data.</li><li>The operand is the data itself.</li></ol>
          <Reveal id="terms" visible={revealed.has("terms")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints note="One mark for each name">
              <li>Direct (<code>LDD 30</code>)</li>
              <li>Indirect (<code>LDI 30</code>)</li>
              <li>Immediate (<code>LDM #30</code>)</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Apply load instructions to an unseen memory table.",
      prompt: "Give students two minutes to trace the three instructions independently.",
      source: "Adapted from 9618/12 O/N 2025 · Q3(b). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q3(b)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What value reaches ACC?</h2>
          <p className="reading-question">IX contains 2. Give ACC after each independent instruction. <strong>[3]</strong></p>
          <table className="asm-memory" aria-label="Memory for three independent loads"><tbody>
            <tr><th scope="row">Address</th><td>98</td><td>99</td><td>100</td><td>101</td><td>102</td></tr>
            <tr><th scope="row">Value</th><td>8</td><td>16</td><td>3</td><td>98</td><td>32</td></tr>
          </tbody></table>
          <p><code>LDM #98</code>  ·  <code>LDI 101</code>  ·  <code>LDX 100</code></p>
          <Reveal id="load" visible={revealed.has("load")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li>The literal gives <strong>98</strong>. <em>[1]</em></li>
              <li>M[101] points to M[98], giving <strong>8</strong>. <em>[1]</em></li>
              <li>Address 100 + 2 holds <strong>32</strong>. <em>[1]</em></li>
            </MarkPoints>
          </Reveal>
          <p className="reading-note">Homework 21 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Predict how changing one load alters the comparison.",
      prompt: "Keep ADD 12 fixed. Ask which memory location is no longer read.",
      source: "Adapted from 9618/12 M/J 2025 · Q7(a)(ii). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2025 · Q7(a)(ii)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What changes when LDD becomes LDM?</h2>
          <p>Memory contains M[10] = 12, M[12] = 10 and M[14] = 22.</p>
          <div className="asm-grid">
            <pre>{`LDD 10\nADD 12\nCMP 14`}</pre>
            <p className="reading-question">What changes if the program begins with <code>LDM #10</code>? <strong>[1]</strong></p>
          </div>
          <Reveal id="change" visible={revealed.has("change")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints note="Award 1 mark for the changed load or its correct consequence.">
              <li>The first load now gives 10 instead of 12.</li>
              <li>The sum is 20, so the comparison with 22 is false.</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Separate equality of effective addresses from equality of data.",
      prompt: "Ask whether two different addresses can also store equal values.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 98.",
      reference: "Textbook p. 98",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>When do direct and indexed loads agree?</h2>
          <p>Compare <code>LDD 30</code> with <code>LDX 30</code>. Suppose M[30] = 50 and M[32] = 50.</p>
          <ol><li>Which value of IX makes both instructions access the same address?</li><li>What happens when IX = 2?</li></ol>
          <Reveal id="same" visible={revealed.has("same")} onToggle={toggleReveal} label="explanation">
            <p>With IX = 0, both use address 30. With IX = 2, the indexed load reads address 32. Both still load 50 because the two locations hold equal values.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Connect relative addressing with relocation.",
      prompt: "Ask how two copies of the same program can reach their own data.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook extension · p. 95.",
      beyondSyllabus: true,
      reference: "Textbook p. 95",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Why keep a base address?</h2>
          <p className="reading-note">Textbook extension · Section 4.2 requires relative addressing. The choice of a dedicated base register is processor specific.</p>
          <p>A textbook program stores a variable 15 locations after its first instruction. It uses a register to hold the start address.</p>
          <dl className="reading-list">
            <div><dt>First copy</dt><dd>Base 200 plus 15 gives address <strong>215</strong>.</dd></div>
            <div><dt>Second copy</dt><dd>Base 500 plus 15 gives address <strong className="reading-second">515</strong>.</dd></div>
          </dl>
          <p>The offset stays the same when the whole block moves.</p>
          <a className="reading-note" href="../textbook/lesson-22/"><u>See Table 6.02 on p. 95 in the Lesson 22 extract</u></a>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="21"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-21/"
      textbookLabel="Textbook pp.94, 98"
      chapterNoteHref="../notes/chapters/#as-4"
      chapterNoteLabel="Chapter 4 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-4"
      sourceSummary="Official 2027–2029 syllabus 4.2 pp.20–22 · Coursebook pp.94, 98 · Chapter 4 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Find each effective address before reading the value. Past paper practice includes 9618/12 O/N 2025 Q3(a)(i),(b), 9618/12 M/J 2023 Q3(b), and 9618/12 M/J 2025 Q7(a)(ii)-(iii). The base register in the relocation example is textbook context."
    />
  );
}
