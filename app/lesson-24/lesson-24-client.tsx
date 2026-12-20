"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices } from "../_components/asm-tools";
import "../_components/reading.css";
import "../_components/asm-reading.css";
import "./visuals.css";

function byte(value: number) {
  return (value & 255).toString(2).padStart(8, "0");
}

function BitRow({ label, bits, highlight = 0, onSelect }: {
  label: string;
  bits: string;
  highlight?: number;
  onSelect?: (position: number) => void;
}) {
  return (
    <div className="asm-byte">
      <span>{label}</span>
      {Array.from(bits, (bit, index) => {
        const position = 7 - index;
        const selected = Boolean(highlight & (1 << position));
        return onSelect
          ? <button type="button" key={position} aria-pressed={selected} aria-label={"Select bit " + position} onClick={() => onSelect(position)}>{bit}</button>
          : <code key={position} data-active={selected}>{bit}</code>;
      })}
    </div>
  );
}

type ShiftKind = "Logical" | "Arithmetic" | "Cyclic";

function shiftByte(kind: ShiftKind, value: number, left: boolean, count: number) {
  const shifted = left ? value << count : value >> count;
  if (kind === "Cyclic") {
    const wrapped = left ? value >> (8 - count) : value << (8 - count);
    return (shifted | wrapped) & 255;
  }
  if (kind === "Arithmetic" && !left) return ((value - (value >= 128 ? 256 : 0)) >> count) & 255;
  return shifted & 255;
}

function ShiftLab({ kind }: { kind: ShiftKind }) {
  const [direction, select] = useState(kind === "Arithmetic" ? 1 : 0);
  const [distance, choose] = useState(kind === "Arithmetic" ? 2 : 1);
  const count = distance + 1;
  const left = direction === 0;
  // All three left shifts of −12 fit in a signed byte.
  const value = kind === "Arithmetic" ? (left ? 244 : 158) : 202;
  const result = shiftByte(kind, value, left, count);
  const low = (1 << count) - 1;
  const high = low << (8 - count);
  const action = kind === "Logical"
    ? (left ? "LSL #" : "LSR #") + count
    : kind + (left ? " left " : " right ") + count;
  const note = kind === "Cyclic"
    ? "The outgoing bits return at the opposite end in the same order."
    : kind === "Arithmetic"
      ? (left ? "Start at −12. Zeros enter on the right." : "Start at −98. The sign bit fills the left.") + " Result = " + (result - 256) + "."
      : "Discard the highlighted input bits. Fill the new positions with zeros.";
  return (
    <>
      <div className="asm-adjust">
        <Choices label="Direction" options={["Left", "Right"]} active={direction} onSelect={select} />
        <Choices label="Distance" options={["1 place", "2 places", "3 places"]} active={distance} onSelect={choose} />
      </div>
      <figure className="asm-bytes" aria-live="polite">
        <BitRow label="Before" bits={byte(value)} highlight={left ? high : low} />
        <BitRow label="After" bits={byte(result)} highlight={left ? low : high} />
        <figcaption><strong>{action}</strong> · {note}</figcaption>
      </figure>
    </>
  );
}

const actions = ["Test", "Set", "Clear", "Toggle"];
const operators = ["AND", "OR", "AND", "XOR"];

function applyMask(action: number, value: number, bit: number) {
  const target = 1 << bit;
  const mask = action === 2 ? 255 ^ target : target;
  const result = [value & mask, value | mask, value & mask, value ^ mask][action];
  return { mask, result, target };
}

function MaskLab({ start, position }: { start: number; position: number }) {
  const [bit, select] = useState(position);
  const [action, choose] = useState(start);
  const value = 0b10100100;
  const { mask, result, target } = applyMask(action, value, bit);
  const operation = operators[action];
  return (
    <>
      <Choices label="Mask operation" options={actions} active={action} onSelect={choose} />
      <figure className="asm-bytes">
        <BitRow label="Bit" bits="76543210" highlight={target} onSelect={select} />
        <BitRow label="ACC" bits={byte(value)} highlight={target} />
        <BitRow label={operation} bits={byte(mask)} highlight={target} />
        <BitRow label="Result" bits={byte(result)} highlight={target} />
        <figcaption aria-live="polite">
          <strong><code>{operation} B{byte(mask)}</code></strong> · {action === 0
            ? "Bit " + bit + " was " + (result ? "set." : "clear.") + " Other bits in ACC become zero."
            : "Bit " + bit + " becomes " + ((result >> bit) & 1) + ". The other seven bits stay the same."}
        </figcaption>
      </figure>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Shift precisely", subtitle: "Show the fixed-width result and distinguish the shift types", marks: 10,
    questions: [
      {
        id: "l24-1", marks: 6, lines: 5,
        prompt: <><b>Apply each operation to an 8-bit value.</b><p>(a) 11001010 LSL #2 [1] (b) 10011110 LSR #3 [1] (c) 10011110 arithmetic right 3 [1] (d) 11001010 cyclic left 2 [1] (e) Explain the difference between logical and arithmetic right shift. [2]</p><p className="question-source">Original practice · Syllabus 4.3</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> 00101000.</li>
            <li><b>(b)</b> 00010011.</li>
            <li><b>(c)</b> 11110011.</li>
            <li><b>(d)</b> 00101011.</li>
            <li><b>(e)</b> Logical right inserts 0 at the left. Arithmetic right copies the original sign bit/MSB so a two’s-complement number retains its sign. Both discard bits leaving the right.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l24-2", marks: 4, lines: 4,
        prompt: <><b>Explain when a left shift can be described as multiplication by 2, and why the statement is not always safe.</b><p className="question-source">Original practice · Syllabus 4.3</p></>,
        answer: (
          <MarkPoints>
            <li>Each left shift moves every bit one place to a weight twice as large and inserts 0 at the right, so an unsigned value is multiplied by 2 for each place <strong>if no significant bit is lost</strong>.</li>
            <li>In a fixed-width register, high bits are discarded.</li>
            <li>Losing a significant bit can cause overflow.</li>
            <li>For signed values the sign can also change.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Paper 1 operations", subtitle: "Recent shifts, masks and mixed number bases", marks: 10,
    questions: [
      {
        id: "l24-3", marks: 4, lines: 5,
        prompt: <><b>Give the instruction in (a) and the result in (b)–(d). Start each part independently.</b><p>(a) A logical shift changes 00011110 to 01111000. (b) 11100011 XOR &12. (c) 11100011 AND #63. (d) 11100011 OR 100, where M[100]=00110011.</p><p className="question-source">Adapted from 9618/11 O/N 2025 · Q4(a)-(d)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> LSL #2. <em>[1]</em></li>
            <li><b>(b)</b> 11110001. <em>[1]</em></li>
            <li><b>(c)</b> 00100011. <em>[1]</em></li>
            <li><b>(d)</b> 11110011. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l24-4", marks: 3, lines: 4,
        prompt: <><b>Complete three bit-manipulation tasks.</b><p>(i) Set the LSB to 1 without changing the other seven bits. (ii) 01010101 XOR &FE. (iii) 01101011 LSR #5.</p><p className="question-source">Adapted from 9618/11 M/J 2025 · Q8(b)(i)-(iii)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(i)</b> OR B00000001 (also OR #1 / OR &01). <em>[1]</em></li>
            <li><b>(ii)</b> 10101011. <em>[1]</em></li>
            <li><b>(iii)</b> 00000011. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l24-5", marks: 2, lines: 3,
        prompt: <><b>Shift two 8-bit two’s-complement values.</b><p>(i) Logical left 2 on 11001010. (ii) Arithmetic right 3 on 10011110.</p><p className="question-source">Adapted from 9618/13 M/J 2025 · Q7(a)(i)-(ii)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(i)</b> 00101000. <em>[1]</em></li>
            <li><b>(ii)</b> 11110011. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l24-6", marks: 1, lines: 2,
        prompt: <><b>ACC=11110000. Give the result of OR B00001111.</b><p className="question-source">Adapted from 9618/12 M/J 2025 · Q7(b)(i)</p></>,
        answer: <p><strong>11111111</strong>. <em>[1]</em></p>,
      },
    ],
  },
  {
    code: "C", title: "Masks for monitoring and control", subtitle: "Isolate a sensor flag and update one output at a time", marks: 10,
    questions: [
      {
        id: "l24-7", marks: 3, lines: 4,
        prompt: <><b>Explain how bit manipulation can test whether an ACC value is odd, then write the instruction.</b><p className="question-source">Adapted from 9618/12 O/N 2024 · Q8(b)(ii)</p></>,
        answer: (
          <MarkPoints>
            <li>An odd binary integer has LSB=1.</li>
            <li>AND with a mask containing only that bit clears all other bits.</li>
            <li>Compare the result with 1.</li>
            <li>Use <strong>AND B00000001</strong> (also AND #1 / AND &01).</li>
          </MarkPoints>
        ),
      },
      {
        id: "l24-8", marks: 7, lines: 5,
        prompt: <><b>Start each part with 10100100 in ACC. Bit positions run from 7 to 0 from left to right.</b><p>(a) Test bit 5 and give the result. [2] (b) Set bit 1 and give the new byte. [2] (c) Clear bit 7 and give the new byte. [2] (d) Explain why the masks in (b) and (c) preserve the other bits. [1]</p><p className="question-source">Original practice · Syllabus 4.3</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> AND B00100000 → 00100000, so bit 5 is set.</li>
            <li><b>(b)</b> OR B00000010 → 10100110.</li>
            <li><b>(c)</b> AND B01111111 → 00100100.</li>
            <li><b>(d)</b> AND with 1 and OR with 0 both preserve a bit. The test in (a) clears the other bits in ACC.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="24"
    title="Binary shifts and bit masking"
    marks={30}
    minutes={45}
    syllabusLabel="SYLLABUS 4.3 · p.22"
    sourceLabel="TEXTBOOK 6.05 + 7.03 · pp.101-102,115-120 + PAPER 1"
    instructions="Use eight bits. For each mask, show the original byte, the mask and the result. Explain which bit is tested or changed."
    sections={homeworkSections}
    challenge={{
      id: "l24-challenge",
      prompt: <p>Write one instruction that toggles bits 6 and 2 while preserving every other bit.</p>,
      answer: (
        <MarkPoints>
          <li><strong>XOR B01000100</strong>.</li>
          <li>A 1 in mask positions 6 and 2 flips those bits</li>
          <li>The six 0 mask positions preserve their corresponding bits.</li>
        </MarkPoints>
      ),
    }}
  />
);

export default function Lesson24Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Interpret a byte as eight independent device states.",
      prompt: "Ask which bits must be protected when one device changes.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook pp. 101–102, 115–120.",
      reference: "Textbook pp. 101–102, 115–120",
      content: (
        <article className="reading-slide reading-cover reading-compact asm-lesson">
          <h1>Binary shifts and bit masking</h1>
          <p>How can a controller turn on one fan while keeping seven other outputs unchanged?</p>
          <SyllabusExtract lesson="24" width={1467} height={351} />
          <a className="reading-note" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/syllabus/syllabus-page-22.png`} target="_blank" rel="noreferrer"><u>Open the bit manipulation instructions · p. 22 ↗</u></a>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Read individual flags and number bit positions from zero.",
      prompt: "Count positions from the right. Ask which bit has weight 32.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook pp. 115–118.",
      reference: "Textbook pp. 115–118",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which sensor is active?</h2>
          <p>Each bit in this status byte represents a sensor. A <strong>1</strong> means active. Bit 0 is the least significant bit (LSB) on the right.</p>
          <figure className="asm-bytes">
            <BitRow label="Bit" bits="76543210" highlight={32} />
            <BitRow label="Status" bits="10100100" highlight={32} />
          </figure>
          <p>Bit 5 is set. Which two other sensors are active?</p>
          <Reveal id="flags" visible={revealed.has("flags")} onToggle={toggleReveal} label="answer">
            <p>Bits <strong>7</strong> and <strong>2</strong> are also set. Bit 7 is the most significant bit (MSB).</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Perform logical shifts in either direction at a fixed width.",
      prompt: "Try LSL #2 and LSR #2. Ask which end loses bits each time.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook pp. 101–102.",
      reference: "Textbook pp. 101–102",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Where do zeros enter a logical shift?</h2>
          <p><strong>Logical shifts</strong> move every bit the same distance. The accumulator keeps eight bits. Choose the direction and number of places.</p>
          <ShiftLab key="logical" kind="Logical" />
          <p className="reading-note">For unsigned values, a left shift by one doubles the value if no 1 is lost. A right shift by one halves it and rounds down.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Apply sign extension on the right shift and zero fill on the left.",
      prompt: "Use right 3 on −98, then switch to the separate left-shift example. All the left shifts shown fit the signed range.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook p. 102.",
      reference: "Textbook p. 102",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How does a signed shift work?</h2>
          <p>In two’s complement, an <strong>arithmetic right shift</strong> copies the sign bit. For a left shift, zeros enter on the right. Check for signed overflow.</p>
          <ShiftLab key="arithmetic" kind="Arithmetic" />
          <p className="reading-note">The right-shift example starts at −98. The left-shift example uses −12 so the result fits in eight bits.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Follow bits from one end of the byte to the other.",
      prompt: "Rotate left twice. Compare the last two bits with those from LSL #2. Then try rotating right.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook p. 102.",
      reference: "Textbook p. 102",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>What returns in a cyclic shift?</h2>
          <p>In a <strong>cyclic shift</strong>, also called a rotation, a bit leaving one end reappears at the other. Count the ones before and after.</p>
          <ShiftLab key="cyclic" kind="Cyclic" />
          <p className="reading-note">The syllabus instruction table gives <code>LSL</code> and <code>LSR</code> for logical shifts. It describes arithmetic and cyclic shifts without assigning them opcodes.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Isolate a flag using AND.",
      prompt: "Select bit 5, then 4. Why is the first non-zero result 32 rather than 1?",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook p. 115.",
      reference: "Textbook p. 115",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which mask tests a single bit?</h2>
          <p>Choose a bit number. <strong>Test</strong> uses AND with a 1 at the selected position. A non-zero result means the bit was set.</p>
          <MaskLab key="test" start={0} position={5} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Set, clear or toggle a chosen position in a control byte.",
      prompt: "Set bit 1. Clear bit 7 and toggle bit 2, each from the original byte. Ask which mask bit preserves its neighbour.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook p. 115.",
      reference: "Textbook p. 115",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How can one output change safely?</h2>
          <p><strong>OR</strong> with 1 sets a bit. <strong>AND</strong> with 0 clears it. <strong>XOR</strong> with 1 flips it. Each trial starts with the same byte.</p>
          <MaskLab key="set" start={1} position={1} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Read a mask from memory or express it in three bases.",
      prompt: "Ask students to rewrite OR 100 using an immediate operand. Then try AND and XOR.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Instruction set · p. 22.",
      reference: "Instruction set · p. 22",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Is the operand a mask or an address?</h2>
          <p>Suppose M[100] holds <code>00110011</code>. These four instructions all set bits 5, 4, 1 and 0.</p>
          <dl className="reading-list asm-rows">
            <div><dt>Memory</dt><dd><code>OR 100</code> uses the byte at address 100.</dd></div>
            <div><dt>Binary</dt><dd><code>OR B00110011</code> gives the mask directly.</dd></div>
            <div><dt>Denary</dt><dd><code>OR #51</code> uses 32 + 16 + 2 + 1.</dd></div>
            <div><dt>Hexadecimal</dt><dd><code>OR &amp;33</code> gives the same two groups of four bits.</dd></div>
          </dl>
          <p><code>AND</code> and <code>XOR</code> accept the same operand forms.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Connect monitoring to control without overwriting other outputs.",
      prompt: "Trace both sensor states. Ask why the program reloads the output byte instead of storing the test result.",
      source: "Cambridge 9618 syllabus 2027–2029, section 4.3. Textbook pp. 115–118.",
      reference: "Textbook pp. 115–118",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>When should the fan switch on?</h2>
          <p>A sensor sets bit 5 of M[40] when a room is hot. Set bit 1 of M[41] to start a fan. Leave all outputs unchanged if the room is cool.</p>
          <div className="asm-grid">
            <pre>{`      LDD 40\n      AND B00100000\n      CMP #0\n      JPE DONE\n      LDD 41\n      OR B00000010\n      STO 41\nDONE: END`}</pre>
            <div><p><strong>Monitor.</strong> If bit 5 is clear, the AND result is zero. The program jumps to DONE.</p><p><strong className="reading-second">Control.</strong> Otherwise it loads the output byte, sets the fan bit and stores the updated byte.</p></div>
          </div>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Explain a one-bit test and supply its instruction.",
      prompt: "Ask for the bit property and mask reasoning before the instruction.",
      source: "Adapted from 9618/12 O/N 2024 · Q8(b)(ii). Question paper and mark scheme.",
      reference: "Adapted from 9618/12 O/N 2024 · Q8(b)(ii)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How can ACC tell us a number is odd?</h2>
          <p className="reading-question"><b>Explain</b> how bit manipulation can test whether an integer in ACC is odd. <strong>[2]</strong></p>
          <p className="reading-question"><b>Write</b> the masking instruction. <strong>[1]</strong></p>
          <Reveal id="odd" visible={revealed.has("odd")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li>An odd number has a 1 in bit 0. <em>[1]</em></li>
              <li>Clear the other bits, then check for 1. <em>[1]</em></li>
              <li>Use <code>AND B00000001</code>, <code>AND #1</code> or <code>AND &amp;01</code>. <em>[1]</em></li>
            </MarkPoints>
          </Reveal>
          <p className="reading-note">Homework 24 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Apply four independent logical and bitwise operations.",
      prompt: "Reset ACC for each row. Ask students to convert &12 and #63 to eight-bit binary first.",
      source: "Adapted from 9618/11 O/N 2025 · Q4(a)–(d). Question paper and mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q4(a)–(d)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Can you switch between number bases?</h2>
          <p className="reading-question">Use eight bits. Each task is independent. <strong>[4]</strong></p>
          <ol>
            <li>Which shift changes <code>00011110</code> to <code>01111000</code>?</li>
            <li>ACC is <code>11100011</code>. Apply <code>XOR &amp;12</code>.</li>
            <li>ACC is <code>11100011</code>. Apply <code>AND #63</code>.</li>
            <li>ACC is <code>11100011</code>. Apply <code>OR 100</code> with M[100] = <code>00110011</code>.</li>
          </ol>
          <Reveal id="four" visible={revealed.has("four")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints note="In order · 1 mark each">
              <li><code>LSL #2</code></li>
              <li><code>11110001</code></li>
              <li><code>00100011</code></li>
              <li><code>11110011</code></li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Contrast logical and arithmetic shifts under exam conditions.",
      prompt: "Ask students to mark the positions that must be filled before they move the remaining bits.",
      source: "Adapted from 9618/13 M/J 2025 · Q7(a). Question paper and mark scheme.",
      reference: "Adapted from 9618/13 M/J 2025 · Q7(a)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>Which bits enter the register?</h2>
          <p className="reading-question">Give both eight-bit results. <strong>[2]</strong></p>
          <ol><li>Shift <code>11001010</code> logically left by two places.</li><li>Shift <code>10011110</code> arithmetically right by three places.</li></ol>
          <Reveal id="shifts" visible={revealed.has("shifts")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li><code>00101000</code> — two zeros enter on the right. <em>[1]</em></li>
              <li><code>11110011</code> — three copies of the sign bit enter on the left. <em>[1]</em></li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Select a safe mask and calculate two further results.",
      prompt: "Test the first instruction on a byte whose LSB is already 1. Explain why XOR fails this test.",
      source: "Adapted from 9618/11 M/J 2025 · Q8(b). Question paper and mark scheme.",
      reference: "Adapted from 9618/11 M/J 2025 · Q8(b)",
      content: (
        <article className="reading-slide reading-compact asm-lesson">
          <h2>How do you set a bit regardless of its value?</h2>
          <p className="reading-question">Complete three independent tasks. <strong>[3]</strong></p>
          <ol>
            <li>Set bit 0 to 1 without changing any other bit. Give one instruction that works for every byte.</li>
            <li>Start with <code>01010101</code> and apply <code>XOR &amp;FE</code>.</li>
            <li>Start with <code>01101011</code> and apply <code>LSR #5</code>.</li>
          </ol>
          <Reveal id="three" visible={revealed.has("three")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li><code>OR B00000001</code>, <code>OR #1</code> or <code>OR &amp;01</code> <em>[1]</em></li>
              <li><code>10101011</code> <em>[1]</em></li>
              <li><code>00000011</code> <em>[1]</em></li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="24"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-24/"
      textbookLabel="Textbook pp.101–102, 115–120"
      chapterNoteHref="../notes/chapters/#as-4"
      chapterNoteLabel="Chapter 4 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-4"
      sourceSummary="Official 2027–2029 syllabus 4.3 p.22 · Coursebook pp.101–102, 115–120 · Chapter 4 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Use fixed-width shifts and masks to monitor sensors and update outputs. Past paper practice includes 9618/11 O/N 2025 Q4(a)-(d), 9618/11 M/J 2025 Q8(b), 9618/13 M/J 2025 Q7(a), 9618/12 M/J 2025 Q7(b)(i), and 9618/12 O/N 2024 Q8(b)(ii). The sensor and fan program is an original application."
    />
  );
}
