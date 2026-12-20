"use client";

import { useState } from "react";
import {
  HomeworkSheet,
  LessonShell,
  Mark,
  type HomeworkSection,
  type SlideData,
} from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import "../_components/reading.css";
import "./visuals.css";

const weights = [128, 64, 32, 16, 8, 4, 2, 1];

function SignedByte() {
  const [byte, setByte] = useState(177);
  const negative = byte >= 128;
  const lower = byte & 127;
  const terms = weights.slice(1).filter((weight) => lower & weight).join(" + ") || "0";
  const inverted = (255 - byte).toString(2).padStart(8, "0");
  return (
    <>
      <div className="s3-switches" role="group" aria-label="Flip a bit of the eight-bit number">
        {weights.map((weight, index) => (
          <button type="button" key={weight} aria-pressed={Boolean(byte & weight)}
            aria-label={`Bit ${7 - index}, two’s complement weight ${index === 0 ? -128 : weight}`}
            onClick={() => setByte(byte ^ weight)}>
            <span>{index === 0 ? "−128" : weight}</span>
            <b>{byte & weight ? 1 : 0}</b>
          </button>
        ))}
      </div>
      <div className="s3-controls" role="group" aria-label="Example bit patterns">
        <span>Try</span>
        {[177, 128, 255].map((value) => (
          <button key={value} type="button" aria-pressed={byte === value} onClick={() => setByte(value)}>
            {value.toString(2).slice(0, 4)} {value.toString(2).slice(4)}
          </button>
        ))}
      </div>
      <dl className="s3-readings" aria-live="polite" aria-atomic="true">
        <div><dt>Unsigned</dt><dd>{negative && "128 + "}{terms}</dd><dd>{byte}</dd></div>
        <div><dt>One’s complement</dt>
          <dd>{negative ? <>Invert to find the magnitude <code>{inverted.slice(0, 4)} {inverted.slice(4)}</code></> : terms}</dd>
          <dd>{negative ? `−${255 - byte}` : byte}</dd>
        </div>
        <div><dt>Two’s complement</dt><dd>{negative && "−128 + "}{terms}</dd><dd>{negative ? `−${256 - byte}` : byte}</dd></div>
      </dl>
    </>
  );
}

const additionSteps = [
  "Start at the units. What is 0 + 1?",
  "0 + 1 = 1. Write 1 in the units column.",
  "1 + 1 = 10₂. Write 0 and carry 1 into the fours.",
  "1 + 0 + 1 = 10₂. Write 0 and carry 1 into the eights.",
  "1 + 1 + 1 = 11₂. Write 1 and carry 1 into the sixteens.",
  "The last carry gives the fifth bit. 11001₂ = 16 + 8 + 1 = 25.",
];

function ColumnAddition() {
  const [step, setStep] = useState(0);
  const rows = [
    ["Place", ["16", "8", "4", "2", "1"]],
    ["Carry", [step >= 4 ? "1" : "", step >= 3 ? "1" : "", step >= 2 ? "1" : "", "", ""]],
    ["14", ["", "1", "1", "1", "0"]],
    ["+ 11", ["", "1", "0", "1", "1"]],
    ["Sum", [..."11001"].map((bit, index) => index >= 5 - step ? bit : "·")],
  ] as const;
  return (
    <>
      <table className="s3-add" aria-label="Add 14 and 11 in binary, one column at a time">
        <tbody>
          {rows.map(([name, digits]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {digits.map((digit, index) => <td key={index} data-active={index === 5 - step}>{digit}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="s3-controls">
        <button type="button" disabled={!step} onClick={() => setStep(step - 1)}>Previous column</button>
        <button type="button" disabled={step === 5} onClick={() => setStep(step + 1)}>Next column</button>
        <button type="button" onClick={() => setStep(0)}>Reset</button>
      </div>
      <p aria-live="polite">{additionSteps[step]}</p>
    </>
  );
}

function BcdClock() {
  const [later, setLater] = useState(false);
  const digits = later ? [1, 3, 0, 0] : [1, 2, 5, 9];
  return (
    <figure className="s3-clock">
      <div aria-live="polite" aria-atomic="true" role="img" aria-label={later ? "13:00 in BCD, 0001 0011 0000 0000" : "12:59 in BCD, 0001 0010 0101 1001"}>
        {digits.map((digit, index) => (
          <div key={index}><b>{digit}</b><code>{digit.toString(2).padStart(4, "0")}</code></div>
        ))}
      </div>
      <figcaption className="reading-reveal">
        <button type="button" onClick={() => setLater(!later)}>{later ? "Back to 12:59" : "Advance one minute"}</button>
      </figcaption>
    </figure>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Signed representations",
    subtitle: "Complements and fixed-width ranges · slides 02–04",
    marks: 10,
    questions: [
      {
        id: "l3-1",
        marks: 2,
        lines: 3,
        prompt: <><Mark>PAST PAPER · 9618/12 M/J 2023 Q4(b)</Mark><p><b>Give the 8-bit one’s complement representation of -120.</b></p><p>Show the positive binary value before taking the complement.</p><p className="question-source">Adapted from 9618/12 M/J 2023 · Q4(b)</p></>,
        answer: (
          <MarkPoints>
            <li>+120 = <strong>0111 1000</strong>. <em>[1]</em></li>
            <li>Invert every bit to obtain <strong>1000 0111</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-2",
        marks: 2,
        lines: 3,
        prompt: <><b>Give the 8-bit two’s complement representation of -37.</b><p>Show both complement steps.</p></>,
        answer: (
          <MarkPoints note="1 mark for a valid method and 1 for the answer">
            <li>+37 = 0010 0101</li>
            <li>One’s complement = 1101 1010</li>
            <li>Add 1 = <strong>1101 1011</strong>.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-3",
        marks: 2,
        lines: 3,
        prompt: <><b>Convert the 8-bit two’s complement integer 1110 0010 to denary.</b><p>Show your working.</p></>,
        answer: (
          <MarkPoints>
            <li>Invert and add 1: 1110 0010 -&gt; 0001 1101 + 1 = 0001 1110 = 30. <em>[1]</em></li>
            <li>The original value is <strong>-30</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-4",
        marks: 2,
        lines: 2,
        prompt: <><b>State the smallest and largest 8-bit two’s complement integers.</b><p>Give each bit pattern and its denary value.</p></>,
        answer: (
          <MarkPoints>
            <li>Smallest: <strong>1000 0000 = -128</strong>. <em>[1]</em></li>
            <li>Largest: <strong>0111 1111 = +127</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-5",
        marks: 2,
        lines: 3,
        prompt: <><b>Give two differences between one’s complement and two’s complement signed representations.</b></>,
        answer: (
          <MarkPoints note="Choose two differences. Each comparison earns 1 mark.">
            <li><b>Method.</b> One’s complement inverts the bits. Two’s complement inverts the bits and adds 1.</li>
            <li><b>Zero.</b> One’s complement has two zero codes, two’s complement only one.</li>
            <li><b>Range.</b> In 8 bits, one’s complement represents −127 to +127 and two’s complement represents −128 to +127.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Binary arithmetic and overflow",
    subtitle: "Show carries and interpret the result · slides 05–07",
    marks: 10,
    questions: [
      {
        id: "l3-6",
        marks: 2,
        lines: 3,
        prompt: <><b>Complete the unsigned binary addition.</b><p>1011 0000 + 0001 1011</p></>,
        answer: (
          <MarkPoints>
            <li>Add from the right, carrying a 1 from the 16s column to the 32s column and again to the 64s column. <em>[1]</em></li>
            <li>1011 0000 + 0001 1011 = <strong>1100 1011</strong>. The result is 203, which fits in 8 bits. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-7",
        marks: 3,
        lines: 4,
        prompt: <><b>Add all three unsigned 8-bit values and include any overflow bit.</b><p>1001 1110 + 0110 0001 + 0001 1001</p></>,
        answer: (
          <MarkPoints>
            <li>Show the carries. The first two values sum to 1111 1111, then add 0001 1001. <em>[1]</em></li>
            <li>The complete sum is (1) 0001 1000. The register stores <strong>0001 1000</strong>. <em>[1]</em></li>
            <li>The extra leading 1 is the overflow bit. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-8",
        marks: 3,
        lines: 4,
        prompt: <><b>Subtract denary 23 from the 8-bit two’s complement integer 0100 1010.</b><p>Use addition of the two’s complement of 23.</p></>,
        answer: (
          <MarkPoints>
            <li>23 = 0001 0111, so -23 = 1110 1001. <em>[1]</em></li>
            <li>Then 0100 1010 + 1110 1001 = (1) 0011 0011. <em>[1]</em></li>
            <li>Discard the final carry: <strong>0011 0011 = 51</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-9",
        marks: 2,
        lines: 3,
        prompt: <><b>Name and describe the error that may occur when binary arithmetic is performed in a fixed-width register.</b></>,
        answer: (
          <MarkPoints>
            <li><strong>Overflow</strong> <em>[1]</em></li>
            <li>The result is outside the range that can be represented by the available bits, so the stored pattern is incorrect. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "BCD and mixed exam practice",
    subtitle: "Encode digits and justify the application · slides 08–10",
    marks: 8,
    questions: [
      {
        id: "l3-10",
        marks: 2,
        lines: 3,
        prompt: <><b>Complete both BCD conversions.</b><p>(a) 108<sub>10</sub> to BCD &nbsp;&nbsp; (b) BCD 1000 0110 0101 to denary</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> <strong>0001 0000 1000</strong> <em>[1]</em></li>
            <li><b>(b)</b> <strong>865</strong>. Each group of four bits represents one decimal digit. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-11",
        marks: 2,
        lines: 3,
        prompt: <><b>Give one practical application of BCD and justify why BCD is suitable.</b></>,
        answer: (
          <MarkPoints note="1 mark for the application and 1 for the linked justification">
            <li>Example: a <strong>digital clock</strong>.</li>
            <li>Its output contains separate decimal digits, so converting each stored BCD nibble to the displayed digit is straightforward.</li>
            <li>Financial values are also acceptable when linked to exact decimal digits and avoidance of binary rounding error.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l3-12",
        marks: 4,
        lines: 4,
        prompt: <><b>Complete the mixed representation check.</b><p>(a) Write -196 as a 12-bit two’s complement integer. [1]</p><p>(b) Convert denary 964 to BCD. [1]</p><p>(c) Add signed 8-bit values 0110 0100 and 0011 1100; state whether overflow occurs. [2]</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> 1111 0011 1100. <em>[1]</em></li>
            <li><b>(b)</b> 1001 0110 0100. <em>[1]</em></li>
            <li><b>(c)</b> 1010 0000; <strong>signed overflow</strong> occurs because +100 + +60 = +160, outside -128 to +127, and two positive operands produced a negative-sign bit. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson03Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Establish why an integer needs a representation and a bit width.",
      prompt: "Ask for the unsigned value of 1011 0001. Keep the answer 177 on the board for slide 4.",
      source: "Cambridge 9618 syllabus 2027–2029, 1.1 p.14 · Coursebook 1.03, pp.8–14.",
      reference: "Textbook pp. 8–14",
      content: (
        <article className="reading-slide reading-cover s3-cover">
          <h1>Signed binary, arithmetic and BCD</h1>
          <p>How can the same eight bits represent both 177 and −79?</p>
          <SyllabusExtract lesson="03" width={1040} height={360} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Form an eight-bit negative integer by inverting every bit, including leading zeros.",
      prompt: "Check why +120 uses the 64, 32, 16 and 8 places. Ask the class to flip the bits of zero.",
      source: "Coursebook p.8 · 9618/12 M/J 2023 Q4(b), question and mark scheme.",
      reference: "Textbook p. 8",
      content: (
        <article className="reading-slide">
          <h2>One’s complement</h2>
          <p>Write +120 in eight bits, including the leading 0. To change the sign, <strong>invert every bit</strong>. Each 0 becomes 1 and each 1 becomes 0.</p>
          <figure className="s3-invert" aria-label="Positive 120 is 01111000. Inverting each bit gives 10000111, negative 120 in one’s complement.">
            <strong>+120</strong>{[..."01111000"].map((bit, i) => <span key={i}>{bit}</span>)}
            <strong>−120</strong>{[..."10000111"].map((bit, i) => <span key={i}>{bit}</span>)}
          </figure>
          <p>In eight bits the range is <strong className="reading-second">−127 to +127</strong>. Zero has two codes, <code>0000 0000</code> and <code>1111 1111</code>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 11", core: true,
      focus: "Contrast the two complement rules. Write the magnitude at the full width before inverting.",
      prompt: "Pause before adding 1. Ask which value the class has written so far. In the 12-bit task check for three complete nibbles.",
      source: "Coursebook pp.8–9 · 9618/13 O/N 2025 Q2(b), adapted with working.",
      reference: "Textbook pp. 8–9",
      content: (
        <article className="reading-slide">
          <h2>Two’s complement</h2>
          <p>To write −37 in eight bits, <strong>invert</strong> the bits of +37, then <strong className="reading-second">add 1</strong>.</p>
          <dl className="reading-list">
            <div><dt>Write +37</dt><dd><code>0010 0101</code> &nbsp; 32 + 4 + 1 = 37</dd></div>
            <div><dt>Invert</dt><dd><code>1101 1010</code></dd></div>
            <div><dt className="reading-second">Add 1</dt><dd><code>1101 1011</code> &nbsp; −37 in two’s complement</dd></div>
          </dl>
          <p className="reading-question">Write <b>−108</b> in 12-bit two’s complement. <strong>[1]</strong></p>
          <Reveal id="minus-108" visible={revealed.has("minus-108")} onToggle={toggleReveal} label="working">
            <p><code>0000 0110 1100</code> → <code>1111 1001 0011</code> → <strong className="reading-second"><code>1111 1001 0100</code></strong></p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 16", core: true,
      focus: "Read one byte three ways. The most significant bit in eight-bit two’s complement has weight −128.",
      prompt: "Check −79 by inverting and adding 1 to get 0100 1111, or 79, then restore the minus sign. Try all ones and flip the leftmost bit to find +127.",
      source: "Coursebook Worked Example 1.03, p.9 and Table 1.08, p.10. Interactive comparison extends the example.",
      reference: "Textbook pp. 9–10",
      content: (
        <article className="reading-slide s3-byte reading-compact">
          <h2>What does this byte mean?</h2>
          <p>In eight-bit <strong>two’s complement</strong>, the first bit is worth <strong>−128</strong>. Try switching it.</p>
          <SignedByte />
          <p className="reading-note">Eight-bit two’s complement has one zero. Its range is −128 to +127.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 20", core: true,
      focus: "Add two unsigned values, recording the carry above the column that receives it.",
      prompt: "Ask what to write and what to carry before each step. Predict what would be lost in a four-bit register.",
      source: "Coursebook p.11, worked addition of 14 and 11.",
      reference: "Textbook p. 11",
      content: (
        <article className="reading-slide">
          <h2>Where does the carry go?</h2>
          <p>Add <strong>14 + 11</strong> as unsigned integers. Work from right to left. Each pair of ones contributes 1 to the next column.</p>
          <ColumnAddition />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 25", core: true,
      focus: "Subtract by adding a negative two’s complement operand at a fixed width.",
      prompt: "Check −35 by adding it to +35 first. Ask why dropping a carry can still leave the correct signed answer.",
      source: "Coursebook p.13, Task 1.04. Eight-bit subtraction using two’s complement.",
      reference: "Textbook p. 13 · Task 1.04",
      content: (
        <article className="reading-slide">
          <h2>Subtracting by adding a negative</h2>
          <p>Calculate <strong>67 − 35</strong> in one byte. Rewrite the calculation as <strong className="reading-second">67 + (−35)</strong>.</p>
          <dl className="reading-list">
            <div><dt>Write +35</dt><dd><code>0010 0011</code></dd></div>
            <div><dt>Find −35</dt><dd><code>1101 1100</code> + 1 = <code>1101 1101</code></dd></div>
            <div><dt>Add to +67</dt><dd><code>0100 0011</code> + <code>1101 1101</code> = <code><span className="s3-out">(1)</span> 0010 0000</code></dd></div>
          </dl>
          <p>Discard the carry outside the eight bits. The register holds <strong className="reading-second"><code>0010 0000</code> = 32</strong>. The result fits.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 29", core: true,
      focus: "Distinguish a carry out from overflow in signed arithmetic.",
      prompt: "Compare both examples with 67 + (−35). Only one of the overflowing sums has a carry out.",
      source: "Coursebook p.12, addition of +96 and of −96 · 9618/13 M/J 2024 Q1(c).",
      reference: "Textbook p. 12",
      content: (
        <article className="reading-slide">
          <h2>When does a sum overflow?</h2>
          <p><strong>Overflow</strong> occurs when the correct result lies outside the range the available bits can represent. Here the limits are −128 and +127.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Eight bits</th><th scope="col">+96 + 96</th><th scope="col">−96 + (−96)</th></tr></thead>
            <tbody>
              <tr><th scope="row">Add</th><td><code>0110 0000</code> twice</td><td><code>1010 0000</code> twice</td></tr>
              <tr><th scope="row">True sum</th><td>+192</td><td>−192</td></tr>
              <tr><th scope="row">Stored bits</th><td><code>1100 0000</code> = −64</td><td><code>0100 0000</code> = +64</td></tr>
            </tbody>
          </table>
          <p>When you add two numbers of <strong className="reading-second">the same sign</strong> in two’s complement, a result with the opposite sign means overflow.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 33", core: true,
      focus: "Encode one decimal digit per nibble and justify BCD for a digital display.",
      prompt: "Predict which digits change at 13:00. Read back the four nibbles. Ask why a BCD digit can never have the code 1010.",
      source: "Coursebook p.13, Figure 1.01 · 9618/12 O/N 2023 Q3(c), digital display example.",
      reference: "Textbook p. 13",
      content: (
        <article className="reading-slide">
          <h2>How can a clock store its digits?</h2>
          <p><strong>Binary coded decimal (BCD)</strong> stores each decimal digit in four bits, called a nibble. A clock can send each digit to its own display position.</p>
          <BcdClock />
          <p>Only <strong className="reading-second">0000 to 1001</strong> represent digits 0 to 9. Packed BCD stores two digits in one byte.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 37", core: true,
      focus: "Practise moving between representations and giving a reason for using BCD.",
      prompt: "Give two minutes for individual work. Award one mark per conversion, then one for an application and one for a linked reason.",
      source: "9618/12 O/N 2023 Q3(b)(i)–(ii), (c). Selected parts adapted from the question paper and published mark scheme.",
      reference: "9618/12 O/N 2023 · Q3(b–c)",
      content: (
        <article className="reading-slide">
          <h2>Which rule should you use?</h2>
          <ol>
            <li>Write <strong>−196</strong> in 12-bit two’s complement. [1]</li>
            <li>Convert the BCD value <strong>1000 0110 0101</strong> to denary. [1]</li>
            <li>Give one practical application of BCD and justify its use. [2]</li>
          </ol>
          <Reveal id="mixed" visible={revealed.has("mixed")} onToggle={toggleReveal}>
            <ol>
              <li>Invert <code>0000 1100 0100</code> and add 1 to get <strong>1111 0011 1100</strong>.</li>
              <li>Read the nibbles separately to get <strong>865</strong>.</li>
              <li>A <strong className="reading-second">calculator</strong> can display each decimal digit directly from its own nibble.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Return to the opening question and test whether students choose the correct interpretation.",
      prompt: "Ask students to explain why 128 works for one answer and −128 for the other. Check both interpretations before discussing overflow.",
      source: "Original practice based on syllabus 1.1 and Coursebook pp.9–13.",
      reference: "Original practice",
      content: (
        <article className="reading-slide">
          <h2>Can you trust the stored answer?</h2>
          <p>A sensor adds <strong>0110 0100</strong> and <strong>0011 1100</strong>. Its eight-bit register holds <strong className="reading-second">1010 0000</strong>.</p>
          <ol>
            <li>What is the true sum in denary?</li>
            <li>Has overflow occurred for unsigned integers? For two’s complement?</li>
            <li>Could the register hold two valid BCD digits?</li>
          </ol>
          <Reveal id="sensor" visible={revealed.has("sensor")} onToggle={toggleReveal} label="answers">
            <p>100 + 60 = <strong>160</strong>. It fits the unsigned range 0 to 255. It exceeds +127, so signed overflow gives −96. The nibble 1010 is invalid in BCD.</p>
          </Reveal>
          <p className="reading-note">Homework 03 · 20 core marks · 8 optional marks</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Use sign and magnitude as a textbook comparison. The 2027–2029 syllabus names the complement forms.",
      prompt: "Ask students to explain how 1011 and 111011 can have the same two’s complement value.",
      source: "Coursebook pp.8–10, Table 1.08 and Tasks 1.02–1.03.",
      reference: "Textbook p. 10",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What happens when the width changes?</h2>
          <p>In <strong>sign and magnitude</strong>, the first bit gives the sign and the remaining bits store the size. A 1 in the first position means negative.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Value</th><th scope="col">Sign and magnitude</th><th scope="col">Two’s complement</th></tr></thead>
            <tbody>
              <tr><th scope="row">−5 in 4 bits</th><td>1011</td><td>1011</td></tr>
              <tr><th scope="row">−5 in 6 bits</th><td>100101</td><td>111011</td></tr>
              <tr><th scope="row">Zero in 4 bits</th><td>0000 and 1000</td><td>0000</td></tr>
            </tbody>
          </table>
          <p>To extend a two’s complement number, <strong className="reading-second">repeat its leading bit</strong>. Here −32 + 16 + 8 + 2 + 1 still gives −5.</p>
          <p className="reading-note">Sign and magnitude is additional textbook context for 2027–2029.</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Model unsigned subtraction directly, then compare it with the signed example on slide 6.",
      prompt: "Work right to left. Ask which bit has already been borrowed when the class reaches the twos column.",
      source: "Coursebook pp.11–12, direct binary subtraction of 11 from 14.",
      reference: "Textbook pp. 11–12",
      content: (
        <article className="reading-slide">
          <h2>Borrowing in binary</h2>
          <p>Work out <strong>1110 − 1011</strong> using unsigned binary. A 1 borrowed from the next column is worth <strong className="reading-second">10₂</strong> in the current column.</p>
          <dl className="reading-list">
            <div><dt>Units</dt><dd>Borrow from the twos. Now 10₂ − 1 = 1.</dd></div>
            <div><dt>Twos</dt><dd>The previous borrow left 0. Borrow from the fours to get 10₂ − 1 = 1.</dd></div>
            <div><dt>Fours</dt><dd>After the second borrow, 0 − 0 = 0.</dd></div>
            <div><dt>Eights</dt><dd>1 − 1 = 0.</dd></div>
          </dl>
          <p>Read the result from left to right. <strong className="reading-second">0011 = 3</strong>, which agrees with 14 − 11.</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Show why adding two valid BCD digits can produce an invalid result.",
      prompt: "Ask how many unused patterns lie between 1001 and the next four-bit boundary. Use that gap to explain the correction of six.",
      source: "Coursebook pp.13–14, Figures 1.02–1.03. Simplified single-digit example.",
      reference: "Textbook pp. 13–14",
      content: (
        <article className="reading-slide">
          <h2>Why does BCD addition need a correction?</h2>
          <p>The digits 6 and 5 should give 11. The display needs <strong>two decimal digits</strong>.</p>
          <dl className="reading-list">
            <div><dt>Add</dt><dd><code>0110 + 0101 = 1011</code>. This is 11 in binary, outside the BCD digit range.</dd></div>
            <div><dt>Correct</dt><dd>Add six to skip the six unused codes. <code>1011 + 0110 = 1 0001</code>.</dd></div>
            <div><dt>Regroup</dt><dd>The carry supplies the tens digit. <strong className="reading-second">0001 0001</strong> represents 11 in BCD.</dd></div>
          </dl>
          <p className="reading-note">The 2027–2029 syllabus requires BCD conversions and applications. BCD arithmetic is textbook enrichment.</p>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="03"
      title="Signed Binary, Arithmetic, Overflow & BCD"
      marks={28}
      minutes={45}
      sourceLabel="TEXTBOOK 1.03 · pp.8-14"
      instructions="No calculator. Keep every binary value at the stated width, group long codes in nibbles, show carries or complement working, and interpret every overflow result. Answers remain inline for teaching and printing."
      sections={homeworkSections}
    />
  );

  return (
    <LessonShell
      lessonNumber="03"
      minimal defaultCoreOnly
      textbookHref="../textbook/lesson-03/"
      textbookLabel="Textbook · pp.8–14"
      chapterNoteHref="../notes/chapters/#as-1"
      chapterNoteLabel="Chapter 1 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-1"
      sourceSummary="Cambridge 9618 syllabus 1.1 p.14 (2027–2029) · Coursebook 1.03, pp.8–14 · Chapter 1 ZNotes."
      sourceDetail="Worked Example 1.03, Table 1.08 and Task 1.04 support the signed examples. Paper 1 practice draws on 9618/12 M/J 2023 Q4(b), 9618/12 O/N 2023 Q3(b–c), 9618/13 M/J 2024 Q1(c), 9618/12 M/J 2025 Q2(b–c) and 9618/13 O/N 2025 Q2(b). Homework includes adapted questions and original exercises. Sign and magnitude and the BCD correction are textbook extensions."
    />
  );
}
