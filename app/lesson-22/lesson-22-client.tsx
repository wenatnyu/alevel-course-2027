"use client";

import { Fragment, useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, DataPath, Steps } from "../_components/asm-tools";
import "../_components/reading.css";
import "../_components/asm-reading.css";

const listing = [
  { label: "", code: "LDD VALUE" },
  { label: "LOOP", code: "DEC ACC" },
  { label: "", code: "CMP #0" },
  { label: "", code: "JPN LOOP" },
  { label: "", code: "END" },
  { label: "VALUE", code: "3" },
];

function PassWalk({ pass }: { pass: 1 | 2 }) {
  const [step, advance] = useState(0);
  const symbols = listing.flatMap(({ label }, address) => label && (pass === 2 || step > address) ? [{ label, address }] : []);
  const current = listing[step - 1];
  const resolved = current && symbols.reduce((code, item) => code.replace(item.label, String(item.address)), current.code);
  return (
    <>
      <div className="asm-grid">
        <div className="asm-listing">
          {listing.map(({ label, code }, i) => (
            <Fragment key={i}>
              <span aria-current={step === i + 1 ? "step" : undefined}>{pass === 2 || i < step ? i : "·"}</span>
              <code aria-current={step === i + 1 ? "step" : undefined}>{(label ? label + ":" : "").padEnd(7)}{code}</code>
            </Fragment>
          ))}
        </div>
        <div aria-live="polite">
          <h3>Symbol table</h3>
          <p>{symbols.length ? symbols.map(item => item.label + " → " + item.address).join("  ·  ") : "No definitions yet."}</p>
          {pass === 1
            ? <p>{!current ? "Start the address counter at 0." : current.label ? "Record " + current.label + " at address " + (step - 1) + "." : "This line takes one location. It defines no label."}</p>
            : <p>{!current ? "Look up each symbolic operand." : <>{resolved === current.code ? "Keep" : "Substitute"} <strong><code>{resolved}</code></strong> at address {step - 1}.</>}</p>}
        </div>
      </div>
      <Steps action={pass === 1 ? "Scan line" : "Resolve line"} current={step} count={listing.length} onChange={advance} />
    </>
  );
}

function AddressCounter() {
  const [choice, choose] = useState(0);
  const start = [0, 40, 200][choice];
  return (
    <>
      <Choices label="First address" options={["Start at 0", "Start at 40", "Start at 200"]} active={choice} onSelect={choose} />
      <DataPath steps={[["First instruction", start], ["LOOP (+1)", start + 1], ["VALUE (+5)", start + 5]]} />
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Pass responsibilities", subtitle: "Assign each action to the correct pass", marks: 10,
    questions: [
      {
        id: "l22-1", marks: 6, lines: 5,
        prompt: <><b>State whether each action occurs in pass 1, pass 2 or both.</b><p>Read the source one line at a time; remove comments/whitespace; validate opcodes; add labels to the symbol table; substitute label addresses; generate object code.</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li>Both <em>[1]</em></li>
            <li>Pass 1 <em>[1]</em></li>
            <li>Pass 1 <em>[1]</em></li>
            <li>Pass 1 <em>[1]</em></li>
            <li>Pass 2 <em>[1]</em></li>
            <li>Pass 2. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l22-2", marks: 4, lines: 4,
        prompt: <><b>Explain why two passes are needed when a program contains a forward reference.</b><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints note="4 linked points">
            <li>A forward reference uses a label before its definition has been scanned.</li>
            <li>Pass 1 reads the whole source and records each label with its address in a symbol table.</li>
            <li>Pass 2 can then look up the earlier reference, substitute the address and generate object/machine code.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Paper 1 practice", subtitle: "Match the actions to each pass, then replace two labels", marks: 10,
    questions: [
      {
        id: "l22-3", marks: 3, lines: 4,
        prompt: <><b>Match each action to the first pass, second pass or both.</b><p>generate object code; read source line by line; remove whitespace; add labels to the symbol table.</p><p className="question-source">Adapted from 9618/12 M/J 2023 · Q3(a)</p></>,
        answer: (
          <MarkPoints>
            <li>Generate object code → <b>second</b>.</li>
            <li>Read source line by line → <b>both</b>.</li>
            <li>Remove whitespace and add labels to the symbol table → <b>first</b>.</li>
            <li>The published scheme awards the final mark only when both of those last actions are linked to pass 1.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l22-4", marks: 2, lines: 4,
        prompt: <><b>State which pass or passes perform each task.</b><p>remove comments; read the assembly program line by line; generate object code; check that an opcode is in the instruction set.</p><p className="question-source">Adapted from 9618/11 O/N 2022 · Q6(c)</p></>,
        answer: (
          <MarkPoints note="1 mark for each correct pair of rows in the original table">
            <li>Remove comments—first</li>
            <li>Read line by line—both</li>
            <li>Generate object code—second</li>
            <li>Check opcode—first.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l22-5", marks: 1, lines: 2,
        prompt: <><b>Identify the purpose of the first pass of a two-pass assembler.</b><p className="question-source">Adapted from 9618/11 O/N 2023 · Q8(a)</p></>,
        answer: <p>To <strong>create a symbol table</strong>. <em>[1]</em></p>,
      },
      {
        id: "l22-6", marks: 4, lines: 4,
        prompt: <><b>Pass 1 assigns addresses 0–5 to five instructions followed by one data item.</b><p>The labels are LOOP on instruction address 1 and TOTAL on data address 5. Write the two symbol-table entries and state what happens to <code>JMP LOOP</code> and <code>STO TOTAL</code> in pass 2.</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li>Symbol table entry → LOOP = 1 <em>[1]</em></li>
            <li>Symbol table entry → TOTAL = 5 <em>[1]</em></li>
            <li>Pass 2 substitutes the address in <code>JMP 1</code>. <em>[1]</em></li>
            <li>Pass 2 substitutes the address in <code>STO 5</code>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Apply both passes", subtitle: "Build a symbol table, resolve labels and describe output", marks: 10,
    questions: [
      {
        id: "l22-7", marks: 10, lines: 5,
        prompt: <><b>Apply a two-pass assembler to this source, starting at address 0.</b><pre className="asm-source">      LDM #3{"\n"}      STO COUNT{"\n"}LOOP: LDD COUNT{"\n"}      DEC ACC{"\n"}      STO COUNT{"\n"}      CMP #0{"\n"}      JPN LOOP{"\n"}      END{"\n"}COUNT: 0</pre><p>(a) Assign addresses. [2] (b) Give the symbol table. [2] (c) Identify every forward reference. [2] (d) Give all label substitutions made in pass 2. [3] (e) State the pass-2 output. [1]</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> Lines occupy addresses 0–8 in order.</li>
            <li><b>(b)</b> LOOP = 2 and COUNT = 8.</li>
            <li><b>(c)</b> COUNT is a forward reference in <code>STO COUNT</code>, <code>LDD COUNT</code> and the later <code>STO COUNT</code> at addresses 1, 2 and 4 respectively. LOOP in JPN is a backward reference.</li>
            <li><b>(d)</b> STO 8, LDD 8, STO 8 and JPN 2.</li>
            <li><b>(e)</b> Object/machine code.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="22"
    title="The two-pass assembler"
    marks={30}
    minutes={45}
    syllabusLabel="SYLLABUS 4.2 · p.20"
    sourceLabel="TEXTBOOK CH.6 · pp.95-97 + PAPER 1"
    instructions="Name the pass or passes for each action. In worked examples, assign addresses, build the symbol table and show how each label is replaced."
    sections={homeworkSections}
    challenge={{
      id: "l22-challenge",
      prompt: <p>A label is defined twice. Explain why this must be reported as an assembler error.</p>,
      answer: (
        <MarkPoints>
          <li>A symbol table requires one unambiguous address for each label.</li>
          <li>Two definitions would give the same symbolic operand two possible targets, so the assembler cannot substitute a unique address safely.</li>
        </MarkPoints>
      ),
    }}
  />
);

export default function Lesson22Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce a forward reference as the reason for two scans.",
      prompt: "Show JPE DONE and ask what information is still missing.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 95–97.",
      reference: "Textbook pp. 95–97",
      content: (
        <article className="reading-slide reading-cover reading-compact asm-lesson">
          <h1>The two-pass assembler</h1>
          <p>How can the assembler translate a jump to a label it has yet to read?</p>
          <SyllabusExtract lesson="22" width={1467} height={99} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Identify an instruction label and a data label.",
      prompt: "Point to the line that defines VALUE. Ask what number the instruction needs as its operand.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 95–96.",
      reference: "Textbook pp. 95–96",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>A name can stand for an address</h2>
          <p>A label followed by a colon <strong>defines</strong> a name. An operand can <strong className="reading-second">use</strong> the name without the colon.</p>
          <div className="asm-grid">
            <pre>{`       LDD VALUE\nLOOP:  DEC ACC\n       CMP #0\n       JPN LOOP\n       END\nVALUE: 3`}</pre>
            <div><p><code>LOOP</code> names the instruction that decreases ACC.</p><p><code>VALUE</code> names the location containing the number 3.</p></div>
          </div>
          <p>Each instruction and data item takes one location in this example.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Distinguish the first use of a label from its definition.",
      prompt: "Read down the source once. Stop at the first line and ask whether VALUE has been defined yet.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 96.",
      reference: "Textbook p. 96",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which reference points forward?</h2>
          <dl className="reading-list">
            <div><dt>Forward</dt><dd><code>LDD VALUE</code> uses <strong>VALUE</strong> before its definition on the final line. The address is still unknown on the first reading.</dd></div>
            <div><dt>Backward</dt><dd><code>JPN LOOP</code> uses <strong className="reading-second">LOOP</strong> after its definition on the second line.</dd></div>
          </dl>
          <p>A <strong>two-pass assembler</strong> first records where every label is defined. It can then translate both references using the completed table.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Explain scanning, validation and address allocation.",
      prompt: "Ask whether a comment takes a memory address. Check that students count data after END.",
      source: "Coursebook pp.95–96 and 9618/11 O/N 2022 Q6(c), 9618/12 M/J 2023 Q3(a).",
      reference: "Textbook pp. 95–96",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What happens on the first pass?</h2>
          <ol>
            <li>Read the source line by line. Remove comments and unnecessary whitespace.</li>
            <li>Check each opcode against the processor’s instruction set.</li>
            <li>Enter each label and its address in the <strong>symbol table</strong>.</li>
            <li>Advance the address counter for each instruction or data item.</li>
          </ol>
          <p>A label shares the address of the item it names. It uses no extra location.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Assign addresses and record both labels.",
      prompt: "Pause after the first line. A reference to VALUE does not define it. Continue beyond END to scan the data.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 96.",
      reference: "Textbook p. 96",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Pass 1 · Build the symbol table</h2>
          <p>Scan in source order, starting at address 0. Add a symbol only when its definition appears.</p>
          <PassWalk key="first" pass={1} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Calculate absolute addresses for a different origin.",
      prompt: "Ask for both entries before changing the start address. Explain the difference between a stored value and its address.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 95–96.",
      reference: "Textbook pp. 95–96",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What changes if we start at 40?</h2>
          <p>The program still contains five instructions followed by one data item. <code>LOOP</code> is the second instruction and <code>VALUE</code> is the data item.</p>
          <AddressCounter />
          <p>The absolute addresses change. The number stored at <strong>VALUE</strong> stays 3.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Resolve both operands using a complete symbol table.",
      prompt: "Ask why LDD 5 is correct even though the data is 3. Verify that CMP #0 keeps its literal.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 96–97.",
      reference: "Textbook pp. 96–97",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Pass 2 · Replace the labels</h2>
          <p>Return to the original program at address 0. Read each line again. Replace a symbolic operand with the address from the table.</p>
          <PassWalk key="second" pass={2} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Distinguish the symbol table from the opcode lookup table.",
      prompt: "Ask which table supplies 5 and which supplies the binary opcode for LDD.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 96–97.",
      reference: "Textbook pp. 96–97",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How does the assembler finish?</h2>
          <dl className="reading-list asm-rows">
            <div><dt>Symbol table</dt><dd>The program defines <code>VALUE</code> at address 5. The assembler resolves <code>LDD VALUE</code> to <strong>LDD 5</strong>.</dd></div>
            <div><dt>Opcode table</dt><dd>The processor’s instruction set supplies the binary code for <code>LDD</code>.</dd></div>
            <div><dt>Object code</dt><dd>The assembler encodes the opcode and operand in binary. It outputs the translated instructions and data.</dd></div>
          </dl>
          <p><code>LDD 5</code> shows the substitution in readable form. The final instruction is <strong className="reading-second">machine code</strong>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Apply both passes to a fresh program with a forward jump.",
      prompt: "Ask students to annotate the five addresses in order before writing the table.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Original practice · pp. 95–97.",
      reference: "Original practice · pp. 95–97",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Can you resolve both references?</h2>
          <p className="reading-question">Start at address 10. Give both symbol table entries and resolve both label operands. <strong>[4]</strong></p>
          <pre>{`       LDD COUNT\n       CMP #0\n       JPE DONE\n       INC ACC\nDONE:  END\nCOUNT: 5`}</pre>
          <Reveal id="apply" visible={revealed.has("apply")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li>DONE → 14 <em>[1]</em></li>
              <li>COUNT → 15 <em>[1]</em></li>
              <li><code>LDD 15</code> <em>[1]</em></li>
              <li><code>JPE 14</code> <em>[1]</em></li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve the purpose of each scan.",
      prompt: "Have students write 1, 2 or both for each action. Check the two first-pass actions together.",
      source: "Adapted from 9618/12 M/J 2023 · Q3(a). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2023 · Q3(a)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>First pass, second pass or both?</h2>
          <p className="reading-question"><b>Match each action to its pass or passes.</b> <strong>[3]</strong></p>
          <ol><li>Generate object code.</li><li>Read the source one line at a time.</li><li>Remove unnecessary whitespace.</li><li>Add labels to the symbol table.</li></ol>
          <Reveal id="passes" visible={revealed.has("passes")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li>Row 1 → second pass <em>[1]</em></li>
              <li>Row 2 → both passes <em>[1]</em></li>
              <li>Rows 3 and 4 → first pass for both <em>[1]</em></li>
            </MarkPoints>
          </Reveal>
          <p className="reading-note">Homework 22 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Practise the pass distinction with a second question.",
      prompt: "Ask which action must happen twice.",
      source: "Adapted from 9618/11 O/N 2022 · Q6(c). Question paper and mark scheme.",
      reference: "Adapted from 9618/11 O/N 2022 · Q6(c)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which checks happen before translation?</h2>
          <p className="reading-question">For each task, choose first pass, second pass or both. <strong>[2]</strong></p>
          <ol><li>Remove comments.</li><li>Read the program line by line.</li><li>Generate object code.</li><li>Check whether the opcode belongs to the instruction set.</li></ol>
          <Reveal id="checks" visible={revealed.has("checks")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints note="1 mark for each correct pair of rows">
              <li>Row 1 → first</li>
              <li>Row 2 → both</li>
              <li>Row 3 → second</li>
              <li>Row 4 → first</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Diagnose an ambiguous symbolic address.",
      prompt: "Distinguish using a label twice from defining a label twice.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Extension · symbol table errors.",
      beyondSyllabus: true,
      reference: "symbol table errors",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Can two lines use the same label?</h2>
          <p className="reading-note">Optional error analysis beyond the two passes specified in section 4.2</p>
          <pre>{`       LDD SIZE\n       ADD SIZE\n       END\nSIZE:  4\nSIZE:  7`}</pre>
          <p>Which two lines cause a problem for the assembler?</p>
          <Reveal id="duplicate" visible={revealed.has("duplicate")} onToggle={toggleReveal} label="explanation">
            <p>Both data lines define SIZE. The assembler cannot assign a unique address to that name. The two instructions may both use the same name once it has a single definition.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Prepare for tracing by separating assembly from execution.",
      prompt: "Contrast the order of translation with the order of execution.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 95–97.",
      reference: "Textbook pp. 95–97",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Does the assembler follow a jump?</h2>
          <p>The source starts at address 0. Each line occupies one location.</p>
          <pre>{`       JMP DONE\n       INC ACC\nDONE:  END`}</pre>
          <p>Which lines does the assembler translate? Which instructions does the processor execute?</p>
          <Reveal id="order" visible={revealed.has("order")} onToggle={toggleReveal} label="answer">
            <p>The assembler translates all three instructions. The processor executes <code>JMP 2</code> followed by <code>END</code>, so ACC is unchanged.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="22"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-22/"
      textbookLabel="Textbook pp.95–97"
      chapterNoteHref="../notes/chapters/#as-4"
      chapterNoteLabel="Chapter 4 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-4"
      sourceSummary="Official 2027–2029 syllabus 4.2 pp.20–22 · Coursebook pp.95–97 · Chapter 4 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Use a symbol table to resolve forward and backward references. Past paper practice includes 9618/12 M/J 2023 Q3(a), 9618/11 O/N 2022 Q6(c), and 9618/11 O/N 2023 Q8(a). Each worked example allocates one location per instruction or data item."
    />
  );
}
