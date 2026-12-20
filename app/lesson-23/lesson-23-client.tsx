"use client";

import { Fragment, useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, DataPath, Steps } from "../_components/asm-tools";
import "../_components/reading.css";
import "../_components/asm-reading.css";
import "./visuals.css";

type Program = { start: number; code: string[]; memory: Record<number, number> };

const add: Program = {
  start: 100, memory: { 10: 12, 11: 11, 12: 10, 13: 22, 14: 22 },
  code: ["LDD 10", "ADD 12", "STO 11", "CMP 14", "JPE 107", "INC ACC", "JMP 101", "STO 10", "END"],
};
const indirect: Program = {
  start: 200, memory: { 80: 10, 81: 8, 82: 80, 83: 81 },
  code: ["LDD 81", "INC ACC", "STO 83", "LDI 82", "CMP 83", "JPE 209", "LDD 83", "ADD #10", "JMP 210", "DEC ACC", "STO 81", "END"],
};
const loop: Program = {
  start: 500, memory: { 50: 47, 51: 48, 52: 49, 53: 50 },
  code: ["LDM #50", "DEC ACC", "CMP 51", "JPE 505", "JMP 501", "STO 50", "SUB #10", "STO 51", "END"],
};
const characters: Program = {
  start: 40, memory: { 90: 65, 91: 66 },
  code: ["LDR #0", "LDX 90", "OUT", "INC IX", "LDX 90", "OUT", "END"],
};
const countdown: Program = {
  start: 60, memory: { 20: 2 },
  code: ["LDD 20", "DEC ACC", "STO 20", "CMP #0", "JPN 61", "END"],
};

// These short examples use only the instructions below. Save a separate memory
// snapshot for each step so stepping back also reverses stores and output.
function trace({ start, code, memory }: Program) {
  let next = start;
  let acc: number | null = null;
  let ix = 0;
  let comparison: boolean | null = null;
  let output = "";
  const data = { ...memory };
  const history: number[] = [];
  function snapshot(note: string, ended = false) {
    return { acc, ix, output, comparison, data: { ...data }, path: history.join(" → "), next: ended ? null : next, note };
  }
  const frames = [snapshot("Predict the first change, then run one instruction.")];
  while (history.length < 64) {
    const pc = next;
    const [opcode, operand] = code[pc - start].split(" ");
    const address = Number(operand);
    const value = operand?.startsWith("#") ? Number(operand.slice(1)) : data[address];
    const before: number = acc ?? 0;
    history.push(pc);
    next = pc + 1;
    let note = "";
    switch (opcode) {
      case "LDM": acc = value; note = "Load the literal " + value + "."; break;
      case "LDD": acc = value; note = "Read " + value + " from address " + operand + "."; break;
      case "LDI": acc = data[value]; note = "M[" + operand + "] points to " + value + ". Load " + acc + "."; break;
      case "LDR": ix = value; note = "Set IX to " + ix + "."; break;
      case "LDX": acc = data[address + ix]; note = "Read address " + address + " + " + ix + " = " + (address + ix) + "."; break;
      case "INC":
        if (operand === "IX") ix++;
        else acc = before + 1;
        note = "Increase " + operand + " by one.";
        break;
      case "DEC": acc = before - 1; note = "Decrease ACC by one."; break;
      case "ADD": acc = before + value; note = before + " + " + value + " = " + acc + "."; break;
      case "SUB": acc = before - value; note = before + " − " + value + " = " + acc + "."; break;
      case "STO": data[address] = before; note = "Copy " + before + " into M[" + address + "]. ACC stays the same."; break;
      case "CMP":
        comparison = before === value;
        note = "Is " + before + " equal to " + value + "? " + (comparison ? "Yes." : "No.");
        break;
      case "JMP":
      case "JPE":
      case "JPN": {
        const taken = opcode === "JMP" || (opcode === "JPE" ? comparison : !comparison);
        if (taken) next = address;
        note = taken ? "Jump to " + address + "." : "Continue at " + next + ".";
        break;
      }
      case "OUT": output += String.fromCharCode(before); note = "Display the character with ASCII code " + before + "."; break;
      case "END": return [...frames, snapshot("Return control to the operating system.", true)];
      default: throw new Error("Unknown example instruction " + opcode);
    }
    frames.push(snapshot(note));
  }
  throw new Error("The example program must terminate within 64 steps.");
}

function TraceWalk({ program }: { program: Program }) {
  const [step, advance] = useState(0);
  const frames = trace(program);
  const frame = frames[step];
  const previous = frames[step - 1] ?? frame;
  const hasOutput = program.code.includes("OUT");
  return (
    <>
      <div className="asm-run">
        <div className="asm-listing">
          {program.code.map((line, i) => {
            const address = program.start + i;
            const current = address === frame.next ? "step" : undefined;
            return <Fragment key={address}><span aria-current={current}>{address}</span><code aria-current={current}>{line}</code></Fragment>;
          })}
        </div>
        <div aria-live="polite" aria-atomic="true" className="asm-state">
          <h3>{frame.next === null ? "Finished" : "Next instruction · " + frame.next}</h3>
          <div className="asm-registers">
            <span data-new={frame.acc !== previous.acc}>ACC <b>{frame.acc ?? "—"}</b></span>
            {hasOutput ? <>
              <span data-new={frame.ix !== previous.ix || step === 1}>IX <b>{step ? frame.ix : "—"}</b></span>
              <span data-new={frame.output !== previous.output}>Output <b>{frame.output || "—"}</b></span>
            </> : <span data-new={frame.comparison !== previous.comparison}>Last compare <b>{frame.comparison === null ? "—" : String(frame.comparison)}</b></span>}
          </div>
          <table className="asm-memory" aria-label="Current memory"><tbody>
            <tr><th scope="row">Address</th>{Object.keys(frame.data).map(key => <td key={key}>{key}</td>)}</tr>
            <tr><th scope="row">Value</th>{Object.entries(frame.data).map(([key, item]) => <td key={key} data-selected={item !== previous.data[+key]}>{item}</td>)}</tr>
          </tbody></table>
          <p>{frame.note}</p>
          <p className="reading-note">Executed · {frame.path || "—"}</p>
        </div>
      </div>
      <Steps action="Run one step" current={step} count={frames.length - 1} onChange={advance} />
    </>
  );
}

function Branch() {
  const [choice, choose] = useState(0);
  const [test, select] = useState(0);
  const jump = ["JPE", "JPN", "JMP"][choice];
  const taken = choice === 2 || choice === test;
  return (
    <>
      <Choices label="Jump opcode at 104" options={["JPE 107", "JPN 107", "JMP 107"]} active={choice} onSelect={choose} />
      <Choices label="Comparison result" options={["True", "False"]} active={test} onSelect={select} />
      <DataPath steps={[["Address 104", jump + " 107"], ["Decision", taken ? "Jump" : "Continue"], ["Next address", taken ? 107 : 105]]} />
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Instruction groups and effects", subtitle: "Predict what changes before tracing", marks: 10,
    questions: [
      {
        id: "l23-1", marks: 5, lines: 4,
        prompt: <><b>Give one valid opcode for each instruction group.</b><p>Data movement · input/output · arithmetic · compare · conditional/unconditional jump</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints note="1 suitable opcode per group">
            <li><b>data movement</b> LDM/LDD/LDI/LDX/LDR/MOV/STO</li>
            <li><b>I/O</b> IN/OUT</li>
            <li><b>arithmetic</b> ADD/SUB/INC/DEC</li>
            <li><b>compare</b> CMP/CMI</li>
            <li><b>jump</b> JMP/JPE/JPN.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l23-2", marks: 5, lines: 5,
        prompt: <><b>State the effect of each instruction.</b><p>LDM #7 · LDI 20 · STO 31 · CMP #0 · JPN LOOP</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li><b>LDM #7:</b> ACC←7. <em>[1]</em></li>
            <li><b>LDI 20:</b> ACC←M[M[20]]. <em>[1]</em></li>
            <li><b>STO 31:</b> M[31]←ACC. <em>[1]</em></li>
            <li><b>CMP #0:</b> compare ACC with 0 without changing ACC. <em>[1]</em></li>
            <li><b>JPN LOOP:</b> jump to LOOP if the previous comparison was false. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Three Paper 1 traces", subtitle: "Enter executed addresses and only the state changes", marks: 10,
    questions: [
      {
        id: "l23-3", marks: 3, lines: 5,
        prompt: <><b>M[10]=12, M[11]=11, M[12]=10, M[13]=22, M[14]=22.</b><pre className="asm-source">100 LDD 10{"\n"}101 ADD 12{"\n"}102 STO 11{"\n"}103 CMP 14{"\n"}104 JPE 107{"\n"}105 INC ACC{"\n"}106 JMP 101{"\n"}107 STO 10{"\n"}108 END</pre><p>Trace the program.</p><p className="question-source">Adapted from 9618/12 M/J 2025 · Q7(a)(i)</p></>,
        answer: (
          <MarkPoints note="3 shaded trace sections in the published scheme">
            <li>Trace-table addresses before END: <b>100, 101, 102, 103, 104, 107</b>.</li>
            <li>State changes: 100 ACC=12; 101 ACC=22; 102 M[11]=22; 107 M[10]=22.</li>
            <li>CMP finds 22=22, so JPE takes the branch and execution then reaches END.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l23-4", marks: 4, lines: 5,
        prompt: <><b>M[80]=10, M[81]=8, M[82]=80, M[83]=81.</b><pre className="asm-source">{indirect.code.map((line, i) => (indirect.start + i) + "  " + line).join("\n")}</pre><p>Trace the program.</p><p className="question-source">Adapted from 9618/11 M/J 2025 · Q8(a)</p></>,
        answer: (
          <MarkPoints>
            <li>Executed before END · <b>200, 201, 202, 203, 204, 205, 206, 207, 208, 210</b>.</li>
            <li>The published table omits the untaken jump at 205.</li>
            <li>Changes: ACC 8→9; M[83]=9; indirect load gives ACC=M[M[82]]=M[80]=10; compare with 9 is false; LDD 83 gives ACC=9; ADD #10 gives ACC=19; M[81]=19.</li>
            <li>Instruction 209 is skipped; execution then reaches END.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l23-5", marks: 3, lines: 5,
        prompt: <><b>M[50]=47, M[51]=48, M[52]=49, M[53]=50.</b><pre className="asm-source">{loop.code.map((line, i) => (loop.start + i) + "  " + line).join("\n")}</pre><p>Trace the program.</p><p className="question-source">Adapted from 9618/13 M/J 2025 · Q5(a)(i)</p></>,
        answer: (
          <MarkPoints>
            <li>Executed before END · <b>500, 501, 502, 503, 504, 501, 502, 503, 505, 506, 507</b>.</li>
            <li>The published table omits the first 503 because the jump is not taken.</li>
            <li>ACC becomes 50, then 49; comparison with M[51]=48 is false, so it loops.</li>
            <li>ACC becomes 48; comparison is true; M[50]=48; ACC becomes 38; M[51]=38; execution then reaches END.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Read and trace", subtitle: "Combine classification, state and control flow", marks: 10,
    questions: [
      {
        id: "l23-6", marks: 3, lines: 3,
        prompt: <><b>Name the groups for a memory load, a register increment and a jump.</b><p className="question-source">Adapted from 9618/13 O/N 2025 · Q6(c)</p></>,
        answer: (
          <MarkPoints note="1 mark for each accepted instruction group">
            <li>Data movement</li>
            <li>Arithmetic operations</li>
            <li>Conditional and unconditional jump instructions.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l23-7", marks: 7, lines: 5,
        prompt: <><b>M[20]=3, M[21]=1 and M[22]=0. Trace this countdown.</b><pre className="asm-source">100 LDD 20{"\n"}101 SUB 21{"\n"}102 STO 20{"\n"}103 CMP 22{"\n"}104 JPE 107{"\n"}105 JMP 100{"\n"}107 END</pre><p>Give the executed-address pattern, all changes to ACC/M[20], the number of SUB executions and the program’s effect.</p><p className="question-source">Original practice · Syllabus 4.2</p></>,
        answer: (
          <MarkPoints>
            <li>First cycle: ACC 3→2, M[20]→2; compare false, jump to 100.</li>
            <li>Second: ACC 2→1, M[20]→1; loop.</li>
            <li>Third: ACC 1→0, M[20]→0; comparison true, jump to 107.</li>
            <li>Pattern is <b>100–105 twice, then 100–104 and 107</b>.</li>
            <li>SUB executes <b>three</b> times.</li>
            <li>The program repeatedly decreases M[20] until it is zero.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="23"
    title="Tracing assembly programs"
    marks={30}
    minutes={45}
    syllabusLabel="SYLLABUS 4.2 · pp.20-21"
    sourceLabel="TEXTBOOK CH.6 · pp.98-106 + PAPER 1"
    instructions="Trace each executed instruction. Keep the latest values, write down changes and follow the actual branch path. The answers explain where a published table omits an untaken jump."
    sections={homeworkSections}
    challenge={{
      id: "l23-challenge",
      prompt: <p>Explain how a trace reveals an infinite loop without running forever.</p>,
      answer: (
        <MarkPoints>
          <li>Identify a repeated machine state at the same instruction address.</li>
          <li>Look for the same registers, memory contents and comparison result.</li>
          <li>Once that state repeats with no external input, the execution cycle will repeat indefinitely.</li>
        </MarkPoints>
      ),
    }}
  />
);

export default function Lesson23Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce a trace as the history of executed instructions.",
      prompt: "Ask whether every line in a program necessarily executes.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Syllabus pp. 20–21.",
      reference: "Textbook pp. 98–106 · Syllabus pp. 20–21",
      content: (
        <article className="reading-slide reading-cover reading-compact asm-lesson">
          <h1>Tracing assembly programs</h1>
          <p>When a jump skips two instructions, which addresses belong in the trace?</p>
          <SyllabusExtract lesson="23" width={1467} height={63} />
          <a className="reading-note" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/syllabus/syllabus-page-21.png`} target="_blank" rel="noreferrer"><u>Open the instruction set · p. 21 ↗</u></a>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Distinguish the current instruction address from a data address.",
      prompt: "Start with the initial values. Ask students to point to the column that can change after STO.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 99–101.",
      reference: "Textbook pp. 99–101",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What goes in a trace table?</h2>
          <p>Follow the instructions the CPU executes. Each step starts with the values left by the previous step.</p>
          <dl className="reading-list asm-rows">
            <div><dt>Address</dt><dd>Record the address of the instruction being executed.</dd></div>
            <div><dt>ACC and IX</dt><dd>Track the accumulator and the index register separately.</dd></div>
            <div><dt>Memory</dt><dd>Keep each data location in its own column. <code>STO 11</code> writes to address 11.</dd></div>
            <div><dt>Output</dt><dd>For <code>OUT</code>, write the character whose ASCII code is in ACC.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Use blank cells to indicate unchanged values.",
      prompt: "Ask what the blank in the ACC column at 102 means.",
      source: "Adapted from 9618/12 M/J 2025 · Q7(a)(i). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2025 · Q7(a)(i)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which cells change?</h2>
          <p>Initially M[10] = 12, M[11] = 11 and M[12] = 10. Record only changes in the last two columns.</p>
          <table className="asm-memory" aria-label="Trace of a load, an addition and a store">
            <thead><tr><th>Address</th><th>Instruction</th><th>ACC</th><th>M[11]</th></tr></thead>
            <tbody>
              <tr><th scope="row">100</th><td><code>LDD 10</code></td><td data-selected="true">12</td><td /></tr>
              <tr><th scope="row">101</th><td><code>ADD 12</code></td><td data-selected="true">22</td><td /></tr>
              <tr><th scope="row">102</th><td><code>STO 11</code></td><td /><td data-selected="true">22</td></tr>
            </tbody>
          </table>
          <p>The blank for ACC at 102 means its value remains <strong>22</strong>. The store writes a copy into M[11].</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Decide whether to jump or continue in sequence.",
      prompt: "Try false with JPE, then switch to JPN. Ask why neither comparison outcome affects JMP.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook p. 100.",
      reference: "Textbook p. 100",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which address comes next?</h2>
          <p>At address 103, <code>CMP 14</code> compares ACC with M[14]. Choose the instruction at 104, then change the comparison result.</p>
          <Branch />
          <p><code>JPE</code> jumps on true. <code>JPN</code> jumps on false. <code>JMP</code> always jumps.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Combine data movement and a taken jump in a full trace.",
      prompt: "Ask for the next address before each step. At 104, explain why 105 and 106 never execute. The display shows all current values.",
      source: "Adapted from 9618/12 M/J 2025 · Q7(a)(i). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2025 · Q7(a)(i)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Trace a jump that skips two lines</h2>
          <TraceWalk key="add" program={add} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Follow a conditional jump backwards and find its stopping condition.",
      prompt: "Ask students to track ACC and M[20] on paper before using the stepper. Count how many times 61 executes.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Original trace · instruction set p. 21.",
      reference: "Original trace · instruction set p. 21",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What happens when the comparison is false?</h2>
          <TraceWalk key="count" program={countdown} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Combine indexed loads with character output.",
      prompt: "Pause before each OUT. Ask for the value of IX and the effective address used in the previous load.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Textbook pp. 98–99.",
      reference: "Textbook pp. 98–99",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What appears on the screen?</h2>
          <p>The data contains two ASCII codes. Predict the output before running the program.</p>
          <TraceWalk key="letters" program={characters} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Read through a pointer and compare with updated memory.",
      prompt: "Ask what ACC holds after LDI 82. Trace the effect of overwriting 83 before CMP 83.",
      source: "Adapted from 9618/11 M/J 2025 · Q8(a). Question paper and mark scheme.",
      reference: "Adapted from 9618/11 M/J 2025 · Q8(a)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How does an indirect load affect the trace?</h2>
          <p>At the start, M[82] = 80 and M[80] = 10. A previous instruction has just stored 9 in M[83].</p>
          <div className="asm-grid">
            <pre>{`203  LDI 82\n204  CMP 83\n205  JPE 209\n206  LDD 83`}</pre>
            <p>What does <code>LDI 82</code> load? Does the jump go to 209 or does the CPU continue at 206?</p>
          </div>
          <Reveal id="indirect" visible={revealed.has("indirect")} onToggle={toggleReveal} label="trace">
            <p>M[82] points to address 80, so ACC becomes <strong>10</strong>. Comparing 10 with 9 gives false. The CPU continues at 206 and loads <strong>9</strong> into ACC.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Trace repeated instructions using the latest state.",
      prompt: "Ask for each comparison result before pressing Run one step. The first JPE is tested but the jump is not taken.",
      source: "Adapted from 9618/13 M/J 2025 · Q5(a)(i). Question paper and mark scheme.",
      reference: "Adapted from 9618/13 M/J 2025 · Q5(a)(i)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Why does the loop run twice?</h2>
          <TraceWalk key="loop" program={loop} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Independently trace a loop and identify the final store.",
      prompt: "Check both visits to 11. Ask which instruction changes memory and why the program stops.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Original practice · p. 21.",
      reference: "Original practice · p. 21",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Can you trace the loop by hand?</h2>
          <p className="reading-question">M[30] holds 0. Give the addresses executed before END, the successive ACC values and the final value in M[30]. <strong>[3]</strong></p>
          <pre>{`10  LDM #2\n11  DEC ACC\n12  CMP #0\n13  JPN 11\n14  STO 30\n15  END`}</pre>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li>Addresses → <strong>10, 11, 12, 13, 11, 12, 13, 14</strong> <em>[1]</em></li>
              <li>ACC changes from 2 to 1 to 0. <em>[1]</em></li>
              <li>M[30] ends at 0. <em>[1]</em></li>
            </MarkPoints>
          </Reveal>
          <p className="reading-note">Homework 23 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Check a complete trace involving an indirect load and an unconditional jump.",
      prompt: "At address 205 the CPU tests JPE and continues. The published table omits that untaken jump row. This demonstration includes every executed instruction.",
      source: "Adapted from 9618/11 M/J 2025 · Q8(a). Question paper and mark scheme.",
      reference: "Adapted from 9618/11 M/J 2025 · Q8(a)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What is stored at address 81?</h2>
          <TraceWalk key="indirect" program={indirect} />
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Distinguish executed instructions from entries in a supplied trace format.",
      prompt: "Ask which instruction was tested even though the mark scheme omits its row.",
      source: "9618/13 M/J 2025 Q5(a)(i), question paper p.10 and mark scheme p.9.",
      reference: "9618/13 M/J 2025 · Q5(a)(i)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How do we read the published trace?</h2>
          <p>When ACC is 49 and M[51] is 48, <code>CMP 51</code> gives false. The CPU still executes <code>JPE 505</code> at 503.</p>
          <dl className="reading-list asm-rows">
            <div><dt>CPU path</dt><dd><code>502 → 503 → 504 → 501</code></dd></div>
            <div><dt>Published table</dt><dd><code>502 → 504 → 501</code></dd></div>
          </dl>
          <p>This published answer omits the untaken jump. Follow the question’s table format and keep track of every comparison.</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Reason about a repeated state in a deterministic program.",
      prompt: "Ask which values would have to repeat for the future path to repeat.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.2. Extension · program behaviour.",
      beyondSyllabus: true,
      reference: "program behaviour",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Can this loop ever finish?</h2>
          <p className="reading-note">Optional reasoning beyond completing a finite trace in section 4.2</p>
          <pre>{`10  LDM #2\n11  CMP #0\n12  JPN 11\n13  END`}</pre>
          <p>No external input changes the state. Will the processor reach <code>END</code>? Give a reason.</p>
          <Reveal id="forever" visible={revealed.has("forever")} onToggle={toggleReveal} label="explanation">
            <p>No. ACC remains 2. Each comparison gives false and each jump returns to 11. Once the same state recurs at the same address, these steps repeat indefinitely.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="23"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-23/"
      textbookLabel="Textbook pp.98–106"
      chapterNoteHref="../notes/chapters/#as-4"
      chapterNoteLabel="Chapter 4 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-4"
      sourceSummary="Official 2027–2029 syllabus 4.2 pp.20–22 · Coursebook pp.98–106 · Chapter 4 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Interactive traces show every executed instruction, including untaken conditional jumps. Past paper practice includes 9618/12 M/J 2025 Q7(a)(i), 9618/11 M/J 2025 Q8(a), 9618/13 M/J 2025 Q5(a)(i), and 9618/13 O/N 2025 Q6(c). The published trace tables for 9618/11 and 9618/13 omit a row for an untaken jump."
    />
  );
}
