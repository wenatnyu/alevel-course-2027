"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, DataPath } from "../_components/asm-tools";
import "../_components/reading.css";
import "../_components/asm-reading.css";

function CharacterPath() {
  const [index, choose] = useState(0);
  const keys = ["A", "a", "0", "7", "?"];
  const value = keys[index].charCodeAt(0);
  return (
    <>
      <Choices label="Character typed" options={keys} active={index} onSelect={choose} />
      <DataPath steps={[["Key pressed", keys[index]], ["ACC after IN", value], ["Screen after OUT", keys[index]]]} />
      <p>Choose <code>7</code>. Why does the register hold <strong>55</strong> while the screen displays a single digit?</p>
    </>
  );
}

function InstructionEffect() {
  const [index, choose] = useState(0);
  const examples = [
    ["ADD #4", "10 + 4", "ACC = 14"],
    ["ADD 4", "10 + 7", "ACC = 17"],
    ["SUB #4", "10 − 4", "ACC = 6"],
    ["SUB 4", "10 − 7", "ACC = 3"],
    ["INC IX", "2 + 1", "IX = 3"],
    ["DEC IX", "2 − 1", "IX = 1"],
  ];
  const [instruction, calculation, result] = examples[index];
  return (
    <>
      <Choices label="Arithmetic instruction" options={examples.map(([name]) => name)} active={index} onSelect={choose} />
      <DataPath steps={[["Instruction", instruction], ["Calculation", calculation], ["Updated register", result]]} />
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Assembly and machine code", subtitle: "Explain how instructions are represented", marks: 10,
    questions: [
      {
        id: "l20-1", marks: 4, lines: 4,
        prompt: <><b>Explain the relationship between an assembly-language instruction and machine code.</b><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li>Assembly uses mnemonics and readable operands. <em>[1]</em></li>
            <li>Machine code represents the operation and any operands in binary. <em>[1]</em></li>
            <li>Both depend on the processor’s instruction set. <em>[1]</em></li>
            <li>An assembler translates assembly into machine code. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l20-2", marks: 6, lines: 5,
        prompt: <><b>For <code>ADD &amp;2A</code>, identify the opcode, operand, number base, destination register, operation and one equivalent denary operand.</b><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li>Opcode → <b>ADD</b> <em>[1]</em></li>
            <li>Operand → <b>&amp;2A</b> <em>[1]</em></li>
            <li>Number base → <b>hexadecimal</b> <em>[1]</em></li>
            <li>Destination register → <b>ACC</b> <em>[1]</em></li>
            <li>Operation → Add the operand to the value in ACC and store the result in ACC. <em>[1]</em></li>
            <li>Equivalent denary operand → <b>#42</b>, since 2 × 16 + 10 = 42. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Instruction groups", subtitle: "Classify first, then state the effect", marks: 10,
    questions: [
      {
        id: "l20-3", marks: 5, lines: 4,
        prompt: <><b>Give the instruction group for each example.</b><p>LDD 200 · IN · SUB #4 · JPN LOOP · CMI 300</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li>Data movement <em>[1]</em></li>
            <li>Input and output <em>[1]</em></li>
            <li>Arithmetic <em>[1]</em></li>
            <li>Unconditional and conditional instructions <em>[1]</em></li>
            <li>Compare instructions. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l20-4", marks: 5, lines: 5,
        prompt: <><b>State the exact effect of each instruction.</b><p>LDR #3 · MOV IX · INC ACC · CMP #65 · OUT</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li><b>LDR #3</b> loads 3 into IX. <em>[1]</em></li>
            <li><b>MOV IX</b> copies ACC to IX. <em>[1]</em></li>
            <li><b>INC ACC</b> adds 1 to ACC. <em>[1]</em></li>
            <li><b>CMP #65</b> records whether ACC equals 65. <em>[1]</em></li>
            <li><b>OUT</b> displays the character whose ASCII value is in ACC. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Classify instructions and supply operands", marks: 10,
    questions: [
      {
        id: "l20-5", marks: 3, lines: 4,
        prompt: <><b>Using this list, give one valid instruction for each group.</b><p>LDR #n · STO address · ADD address · INC register · JPE address · OUT</p><p>Use the data movement, arithmetic and conditional jump groups.</p><p className="question-source">Adapted from 9618/11 O/N 2023 · Q8(b)(i)</p></>,
        answer: (
          <MarkPoints>
            <li>Data movement → <b>LDR #50</b> or <b>STO 201</b> <em>[1]</em></li>
            <li>Arithmetic → <b>ADD 100</b> or <b>INC IX</b> <em>[1]</em></li>
            <li>Conditional jump → <b>JPE 96</b> <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l20-6", marks: 3, lines: 3,
        prompt: <><b>Name the instruction groups for loading ACC, incrementing IX and branching to another address.</b><p className="question-source">Adapted from 9618/13 O/N 2025 · Q6(c)</p></>,
        answer: (
          <MarkPoints>
            <li>Data movement <em>[1]</em></li>
            <li>Arithmetic operations <em>[1]</em></li>
            <li>Conditional and unconditional (jump) instructions. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l20-7", marks: 4, lines: 4,
        prompt: <><b>Give one valid instruction for each group listed below.</b><p>Input/output · arithmetic · jump · compare.</p><p className="question-source">Adapted from 9618/12 O/N 2021 · Q8(b)(ii)</p></>,
        answer: (
          <MarkPoints note="One example per instruction group · 1 mark each">
            <li><code>IN</code></li>
            <li><code>INC ACC</code></li>
            <li><code>JPN 120</code></li>
            <li><code>CMP 100</code></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="20"
    title="Assembly language and instruction groups"
    marks={30}
    minutes={45}
    syllabusLabel="SYLLABUS 4.2 · pp.20-21"
    sourceLabel="TEXTBOOK CH.6 · PRINTED pp.91-100 / PDF pp.98-107 + PAPER 1"
    instructions="Use the syllabus instruction set. Supply an operand where required. For each effect, name the source and destination or explain how the next instruction is chosen."
    sections={homeworkSections}
    challenge={{
      id: "l20-challenge",
      prompt: <p>Start with ACC = 65 for each instruction. Explain the different effects of OUT, ADD #1 and MOV IX without tracing a full program.</p>,
      answer: (
        <MarkPoints>
          <li><b>OUT</b> displays the ASCII character A and leaves ACC unchanged.</li>
          <li><b>ADD #1</b> changes ACC to 66.</li>
          <li><b>MOV IX</b> copies 65 from ACC into IX and leaves ACC unchanged.</li>
        </MarkPoints>
      ),
    }}
  />
);

export default function Lesson20Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect familiar keyboard input with the accumulator.",
      prompt: "Ask for the character and its code. Return to both predictions on slide 6.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 91–100.",
      reference: "Textbook pp. 91–100",
      content: (
        <article className="reading-slide reading-cover reading-compact asm-lesson">
          <h1>Assembly language and instruction groups</h1>
          <p>If you type A, what does IN store and what does OUT display?</p>
          <SyllabusExtract lesson="20" width={1467} height={534} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Link a mnemonic to its binary encoding.",
      prompt: "Ask which form a programmer would edit and which form the processor executes.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 92–93.",
      reference: "Textbook pp. 92–93",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How does the CPU read a program?</h2>
          <p>In <strong>assembly language</strong>, a programmer uses short names called mnemonics. Each basic instruction represents a machine instruction for a particular processor.</p>
          <DataPath steps={[["Assembly", "LDM #5"], ["Translator", "assembler"], ["CPU executes", "binary code"]]} />
          <p>An <strong className="reading-second">assembler</strong> translates the source into machine code. Different processors can use different bit patterns for the same operation.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Read the operation separately from its operand.",
      prompt: "Ask which part changes if the program must subtract 5 instead.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 92–93.",
      reference: "Textbook pp. 92–93",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What does each part mean?</h2>
          <p>Suppose the accumulator (<strong>ACC</strong>) contains 12. The next instruction is <code>ADD #5</code>.</p>
          <dl className="reading-list">
            <div><dt>Opcode</dt><dd><code>ADD</code> tells the processor to add.</dd></div>
            <div><dt>Operand</dt><dd><code>#5</code> supplies the denary number 5.</dd></div>
            <div><dt>Result</dt><dd>The processor stores 12 + 5 = <strong className="reading-second">17</strong> in ACC.</dd></div>
          </dl>
          <p>Other operands can name a register or a memory address. <code>IN</code>, <code>OUT</code> and <code>END</code> need no operand.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Match each literal to its base using the current instruction table.",
      prompt: "Ask students to justify 4A using 4 × 16 + 10 and to identify the three set bits.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Instruction set · p. 21.",
      reference: "Instruction set · p. 21",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Three ways to write 74</h2>
          <p>These three instructions each add <strong>74</strong> to ACC. The first character of the operand identifies its number base.</p>
          <dl className="reading-list asm-rows">
            <div><dt><code>ADD #74</code></dt><dd>Denary uses <code>#</code>.</dd></div>
            <div><dt><code>ADD B01001010</code></dt><dd>Binary uses <code>B</code>. Add 64 + 8 + 2.</dd></div>
            <div><dt><code>ADD &amp;4A</code></dt><dd>Hexadecimal uses <code>&amp;</code>. Calculate 4 × 16 + 10.</dd></div>
          </dl>
          <p>With <code>ADD 74</code>, the operand is an <strong className="reading-second">address</strong>. The processor adds the value stored there.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Classify data movement by destination.",
      prompt: "Point to each destination. Ask whether MOV IX erases the contents of ACC.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 98–99.",
      reference: "Textbook pp. 98–99",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Where does the value go?</h2>
          <p>The <strong>data movement</strong> group copies values between registers and memory. IX is the index register.</p>
          <dl className="reading-list">
            <div><dt>Into ACC</dt><dd><code>LDM #5</code> loads 5. <code>LDD</code>, <code>LDI</code> and <code>LDX</code> each fetch a value from memory using a different addressing mode.</dd></div>
            <div><dt>Into IX</dt><dd><code>LDR #5</code> loads 5 into IX. <code>MOV IX</code> copies ACC into IX.</dd></div>
            <div><dt>Into memory</dt><dd><code>STO 80</code> copies ACC to address 80. ACC keeps its value.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Relate input and output to the ASCII code in ACC.",
      prompt: "Choose 0. Ask whether ACC contains zero or 48.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 99.",
      reference: "Textbook p. 99",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What does OUT display?</h2>
          <p><code>IN</code> reads one character and stores its ASCII code in ACC. <code>OUT</code> displays the character represented by the current code.</p>
          <CharacterPath />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Distinguish literal, memory and register operands in arithmetic.",
      prompt: "Compare ADD #4 with ADD 4. Then select INC IX and ask what stays the same.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 100.",
      reference: "Textbook p. 100",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which register changes?</h2>
          <p>Each example starts with <strong>ACC = 10</strong>, IX = 2 and the number 7 stored at address 4. Choose one arithmetic instruction.</p>
          <InstructionEffect />
          <p><code>ADD</code> and <code>SUB</code> update ACC. <code>INC</code> and <code>DEC</code> increase or decrease the named register, ACC or IX, by one.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Separate comparison from control flow.",
      prompt: "Use ACC = 65 and then ACC = 66. Ask which conditional jump would be taken in each case.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 99–100.",
      reference: "Textbook pp. 99–100",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How does a comparison affect a jump?</h2>
          <p><code>CMP #65</code> checks whether ACC equals 65. It records <strong>true</strong> or <strong>false</strong> and leaves ACC unchanged. <code>CMP 65</code> compares with the value at address 65. <code>CMI</code> uses indirect addressing.</p>
          <dl className="reading-list">
            <div><dt><code>JPE 120</code></dt><dd>Jump to 120 if the comparison was true.</dd></div>
            <div><dt><code>JPN 120</code></dt><dd>Jump to 120 if it was false.</dd></div>
            <div><dt><code>JMP 120</code></dt><dd>Always jump to 120. This jump is unconditional.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Follow a symbolic address through a short program.",
      prompt: "Read the program with inputs A, B, X. Ask why the first two characters lead back to IN.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Instruction set · pp. 21–22.",
      reference: "Instruction set · pp. 21–22",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which character ends the loop?</h2>
          <p><code>LOOP</code> is a <strong>label</strong>. It names the address of the input instruction.</p>
          <div className="asm-grid">
            <pre>{`LOOP: IN\n      CMP #88\n      JPN LOOP\n      END`}</pre>
            <p>ASCII codes for A, B and X are 65, 66 and 88. Predict how many times <code>IN</code> runs if the user types A, then B, then X.</p>
          </div>
          <Reveal id="loop" visible={revealed.has("loop")} onToggle={toggleReveal} label="explanation">
            <p><strong>Three times.</strong> A and B both cause JPN to jump. X makes the comparison true, so execution reaches END and returns control to the operating system.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve the five group names through three examined actions.",
      prompt: "After marking, ask for the two other groups and one instruction from each.",
      source: "Adapted from 9618/13 O/N 2025 · Q6(c). Question paper and mark scheme.",
      reference: "Adapted from 9618/13 O/N 2025 · Q6(c)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Can you name the instruction groups?</h2>
          <p className="reading-question"><b>Name the instruction group</b> for each action. <strong>[3]</strong></p>
          <ol><li>Load a value into ACC.</li><li>Increment IX.</li><li>Branch to another instruction address.</li></ol>
          <Reveal id="groups" visible={revealed.has("groups")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li>Data movement <em>[1]</em></li>
              <li>Arithmetic operations <em>[1]</em></li>
              <li>Unconditional and conditional instructions (jumps) <em>[1]</em></li>
            </MarkPoints>
            <p className="reading-note">The other groups are input/output and compare.</p>
          </Reveal>
          <p className="reading-note">Homework 20 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Write one complete instruction for each specified group.",
      prompt: "Require a valid operand on each instruction. Accept different valid addresses and numbers.",
      source: "Adapted from 9618/11 O/N 2023 · Q8(b)(i). Question paper and mark scheme.",
      reference: "Adapted from 9618/11 O/N 2023 · Q8(b)(i)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Can you supply the operands?</h2>
          <p className="reading-question">Give one instruction for each group using these opcodes. <strong>[3]</strong></p>
          <dl className="reading-list asm-rows">
            <div><dt>Data movement</dt><dd><code>LDR</code> or <code>STO</code></dd></div>
            <div><dt>Arithmetic</dt><dd><code>ADD</code> or <code>INC</code></dd></div>
            <div><dt>Conditional jump</dt><dd><code>JPE</code></dd></div>
          </dl>
          <Reveal id="op" visible={revealed.has("op")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints note="One possible set · 1 mark per complete instruction">
              <li><code>LDR #50</code></li>
              <li><code>INC IX</code></li>
              <li><code>JPE 96</code></li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Retrieve less familiar instruction groups.",
      prompt: "Check that students leave the operand blank for IN or OUT.",
      source: "Adapted from 9618/12 O/N 2021 · Q8(b)(ii). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 O/N 2021 · Q8(b)(ii)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which instructions fit these groups?</h2>
          <p className="reading-question">A table already lists <code>LDM #2</code> under data movement. Give an example for each remaining group. <strong>[4]</strong></p>
          <ol><li>Input and output of data</li><li>Arithmetic operations</li><li>Unconditional and conditional instructions</li><li>Compare instructions</li></ol>
          <Reveal id="examples" visible={revealed.has("examples")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints note="One possible set in order · 1 mark each">
              <li><code>OUT</code></li>
              <li><code>INC ACC</code></li>
              <li><code>JPN 100</code></li>
              <li><code>CMP 100</code></li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Interpret a supplied encoding without memorising opcode values.",
      prompt: "Use Table 6.04. Ask which bits change for LDM #6.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook extension · pp. 96–97.",
      beyondSyllabus: true,
      reference: "Textbook pp. 96–97",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How does an assembler encode LDM?</h2>
          <p className="reading-note">Textbook extension · Section 4.2 gives no fixed binary opcode values.</p>
          <p>This textbook processor uses eight bits for the opcode and sixteen for a number. Its lookup table assigns <code>00100001</code> to <code>LDM</code>.</p>
          <dl className="reading-list">
            <div><dt>Source</dt><dd><code>LDM #5</code></dd></div>
            <div><dt>Machine code</dt><dd><code><strong>00100001</strong> <strong className="reading-second">0000000000000101</strong></code></dd></div>
          </dl>
          <p>Changing the operand to 6 changes the last four bits to <code>0110</code>.</p>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="20"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-20/"
      textbookLabel="Textbook pp.91–100"
      chapterNoteHref="../notes/chapters/#as-4"
      chapterNoteLabel="Chapter 4 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-4"
      sourceSummary="Official 2027–2029 syllabus 4.2 pp.20–22 · Coursebook pp.91–100 · Chapter 4 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Classify instructions by their effect on ACC, IX, memory or the next address. Past paper practice includes 9618/13 O/N 2025 Q6(c), 9618/11 O/N 2023 Q8(b)(i), and 9618/12 O/N 2021 Q8(b)(ii). The optional binary encoding uses the example processor in Coursebook Table 6.04."
    />
  );
}
