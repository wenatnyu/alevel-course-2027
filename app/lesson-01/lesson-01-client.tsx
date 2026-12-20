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

function binary(value: number) {
  return value.toString(2).padStart(8, "0");
}

function hex(value: number) {
  return value.toString(16).toUpperCase().padStart(2, "0");
}

function ByteDiagram({ value, showHex = false }: { value: number; showHex?: boolean }) {
  return (
    <figure className="l01-byte">
      {[0, 1].map((index) => {
        const bits = binary(value).slice(index * 4, index * 4 + 4);
        return (
          <div key={index}>
            <div className="l01-digits">
              {bits.split("").map((bit, position) => <span key={position}>{bit}</span>)}
            </div>
            <div className="l01-bracket">
              {showHex ? <><span>{parseInt(bits, 2)}<sub>10</sub></span> = <strong>{hex(value)[index]}<sub>16</sub></strong></> : "1 nibble"}
            </div>
          </div>
        );
      })}
      <figcaption>{showHex
        ? <>{binary(value)}<sub>2</sub> = <strong>{hex(value)}<sub>16</sub></strong> = {value}<sub>10</sub></>
        : "1 byte = 8 bits"}</figcaption>
    </figure>
  );
}

function ByteBuilder() {
  const [value, setValue] = useState(46);
  const parts = weights.filter((weight) => value & weight);
  return (
    <>
      <div className="l01-switches" role="group" aria-label="Toggle bits by place value">
        {weights.map((weight) => (
          <button key={weight} type="button" aria-label={`Toggle ${weight} bit`}
            aria-pressed={Boolean(value & weight)} onClick={() => setValue(value ^ weight)}>
            {weight}<span>{value & weight ? 1 : 0}</span>
          </button>
        ))}
      </div>
      <p className="l01-sum" aria-live="polite">
        {binary(value)}<sub>2</sub> = {parts.length > 1 && <>{parts.join(" + ")} = </>}<strong className="reading-second">{value}<sub>10</sub></strong>
      </p>
      <div className="l01-actions">
        <button type="button" onClick={() => setValue(0)}>Clear bits</button>
        <button type="button" onClick={() => setValue(255)}>Set all bits</button>
        <button type="button" onClick={() => setValue(46)}>Restore 46</button>
      </div>
    </>
  );
}

function NibblePairs() {
  const [value, setValue] = useState(182);
  return (
    <>
      <div className="l01-actions" role="group" aria-label="Choose a binary example">
        {[182, 46, 10, 255].map((sample) =>
          <button key={sample} type="button" aria-pressed={sample === value}
            onClick={() => setValue(sample)}>{sample.toString(2)}<sub>2</sub></button>
        )}
      </div>
      <div aria-live="polite"><ByteDiagram value={value} showHex /></div>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Foundations + past paper",
    subtitle: "Vocabulary, place value and cited Paper 1 conversion",
    marks: 8,
    questions: [
      {
        id: "l1-1",
        marks: 3,
        lines: 3,
        prompt: <><b>Define each term.</b><p>(a) bit &nbsp;&nbsp; (b) nibble &nbsp;&nbsp; (c) byte</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> A bit is one binary digit. <em>[1]</em></li>
            <li><b>(b)</b> A nibble is four bits. <em>[1]</em></li>
            <li><b>(c)</b> A byte is eight bits. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l1-2",
        marks: 3,
        lines: 3,
        prompt: <><Mark>PAST PAPER · ADAPTED</Mark><p><b>(a) Convert the unsigned binary integer 110001100111 into hexadecimal. [1]</b></p><p><b>(b) Convert A04<sub>16</sub> into denary. Show working. [2]</b></p><p className="question-source">Adapted from 9618/11 O/N 2024 Q1(b)(i) + 9618/12 M/J 2023 Q4(c)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> Group into nibbles: 1100 0110 0111 = <strong>C67<sub>16</sub></strong>. <em>[1]</em></li>
            <li><b>(b)</b> 10×16² + 0×16 + 4 = 2560 + 4 = <strong>2564<sub>10</sub></strong>. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l1-3",
        marks: 2,
        lines: 2,
        prompt: <><b>State the range of an 8-bit unsigned integer.</b><p>Give both the minimum and maximum values.</p></>,
        answer: (
          <MarkPoints>
            <li>Minimum → <strong>0</strong> <em>[1]</em></li>
            <li>Maximum → <strong>255</strong> <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Textbook practice",
    subtitle: "Coursebook Task 1.01 and Worked Example 1.02",
    marks: 14,
    questions: [
      {
        id: "l1-4",
        marks: 6,
        lines: 4,
        prompt: <><b>Coursebook Task 1.01 — complete all six conversions.</b><p>Denary → hexadecimal: (a) 96 &nbsp; (b) 215 &nbsp; (c) 374</p><p>Hexadecimal → denary: (d) B4 &nbsp; (e) FF &nbsp; (f) 3A2C</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> 60<sub>16</sub> <em>[1]</em></li>
            <li><b>(b)</b> D7<sub>16</sub> <em>[1]</em></li>
            <li><b>(c)</b> 176<sub>16</sub> <em>[1]</em></li>
            <li><b>(d)</b> 180<sub>10</sub> <em>[1]</em></li>
            <li><b>(e)</b> 255<sub>10</sub> <em>[1]</em></li>
            <li><b>(f)</b> 14892<sub>10</sub>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l1-5",
        marks: 4,
        lines: 4,
        prompt: <><b>Use successive division by 2 to convert 246<sub>10</sub> to binary.</b><p>Show the remainder at every stage and state how the remainders are read.</p></>,
        answer: (
          <MarkPoints>
            <li>Divide 246 by 2 repeatedly. The quotients are 123, 61, 30, 15, 7, 3, 1 and 0. The remainders are 0, 1, 1, 0, 1, 1, 1 and 1. <em>[2]</em></li>
            <li>Read the remainders <strong>from bottom to top</strong>. <em>[1]</em></li>
            <li>The result is <strong>11110110<sub>2</sub></strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l1-6",
        marks: 4,
        lines: 4,
        prompt: <><b>Convert between binary and hexadecimal.</b><p>(a) 01101101<sub>2</sub> → hex &nbsp;&nbsp; (b) 10101011<sub>2</sub> → hex</p><p>(c) F05<sub>16</sub> → binary &nbsp;&nbsp; (d) 3C<sub>16</sub> → binary</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> 6D <em>[1]</em></li>
            <li><b>(b)</b> AB <em>[1]</em></li>
            <li><b>(c)</b> 1111 0000 0101 <em>[1]</em></li>
            <li><b>(d)</b> 0011 1100. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Coursebook exam application",
    subtitle: "Exam-style Question 1(a-b), then two checks",
    marks: 8,
    questions: [
      {
        id: "l1-7",
        marks: 5,
        lines: 4,
        prompt: <><b>Coursebook Exam-style Question 1 — two successive bytes are 10010101 00110011.</b><p>(a)(i) Calculate the unsigned denary value. [2]</p><p>(a)(ii) Calculate the hexadecimal value. [2] &nbsp; (b) Give one use of hexadecimal representation. [1]</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)(i)</b> <strong>38195<sub>10</sub></strong>. <em>[2]</em></li>
            <li><b>(a)(ii)</b> <strong>9533<sub>16</sub></strong>. <em>[2]</em></li>
            <li><b>(b)</b> memory dump. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l1-8",
        marks: 2,
        lines: 3,
        prompt: <><b>Explain why the maximum unsigned value in 8 bits is 255, not 256.</b></>,
        answer: (
          <MarkPoints>
            <li>Eight bits give <strong>2⁸ = 256 different patterns</strong>. <em>[1]</em></li>
            <li>The unsigned range begins at zero, so the largest value is <strong>2⁸ − 1 = 255</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l1-9",
        marks: 1,
        lines: 2,
        prompt: <><b>Complete the fixed-width representations.</b><p>10<sub>10</sub> = ________<sub>2</sub> as one byte = ____<sub>16</sub> as two hexadecimal digits.</p></>,
        answer: <p><strong>00001010<sub>2</sub> = 0A<sub>16</sub></strong>. All leading zeros shown are required for these fixed widths.</p>,
      },
    ],
  },
];

export default function Lesson01Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce unsigned integer conversions and a practical use of hexadecimal.",
      prompt: "Ask which symbol looks least like a number. Return to the E when the class reaches base 16.",
      source: "Cambridge 9618 syllabus 2027–2029, section 1.1, p. 14. Coursebook 1.01, pp. 3–6.",
      reference: "Textbook pp. 3–6",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Binary, denary and hexadecimal</h1>
          <p>How can 101110, 46 and 2E all represent the same number?</p>
          <SyllabusExtract lesson="01" width={1040} height={210} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Distinguish a digit, its place value and its contribution to the total.",
      prompt: "Start at the right. Ask what the leftmost 1 contributes in each row. Then try 11 in both bases.",
      source: "Coursebook p. 3, Tables 1.01 and 1.02. The comparison using 101 is an original example.",
      reference: "Textbook p. 3",
      content: (
        <article className="reading-slide">
          <h2>What is the first 1 in 101 worth?</h2>
          <p>The subscript tells you the <strong>base</strong>. The rightmost place is worth 1. Each step left multiplies the place value by the base.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Place value</th><th scope="col">Denary · base 10</th><th scope="col">Binary · base 2</th></tr></thead>
            <tbody>
              <tr><th scope="row">Digits</th><td>0 to 9</td><td>0 and 1</td></tr>
              <tr><th scope="row">Places</th><td>100, 10, 1</td><td>4, 2, 1</td></tr>
              <tr><th scope="row">Value</th><td>101<sub>10</sub> = 100 + 0 + 1 = <strong>101</strong></td><td>101<sub>2</sub> = 4 + 0 + 1 = <strong className="reading-second">5</strong></td></tr>
            </tbody>
          </table>
          <p>In 346<sub>10</sub>, the 3 contributes <strong>3 × 100</strong>. In binary, each digit contributes its place value or zero.</p>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 09", core: true,
      focus: "Link two physical states to a binary digit and group eight bits into two nibbles.",
      prompt: "Point to one bit, then one nibble. Could a program interpret this byte as a character? Character codes return in Lesson 04.",
      source: "Coursebook pp. 3–4, key terms and discussion of binary codes.",
      reference: "Textbook pp. 3–4",
      content: (
        <article className="reading-slide">
          <h2>Bits, nibbles and bytes</h2>
          <p>A circuit can distinguish two states, such as low and high voltage. A <strong>bit</strong> records one of them as 0 or 1.</p>
          <ByteDiagram value={65} />
          <p>Four bits make a <strong>nibble</strong>. Two nibbles make a <strong className="reading-second">byte</strong>.</p>
          <p className="reading-note">A program can read 01000001 as the unsigned number 65 or the ASCII character A. The interpretation depends on the code.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 14", core: true,
      focus: "Add the active place values. Explain the difference between a pattern count and the largest unsigned integer.",
      prompt: "Before switching on 16, ask for the new value. Clear the byte and build 46 again. Set all bits and explain why the result is 255.",
      source: "Coursebook p. 3, Table 1.02 and p. 6, unsigned range tip.",
      reference: "Textbook pp. 3, 6",
      content: (
        <article className="reading-slide">
          <h2>Build an unsigned byte</h2>
          <p>Choose a bit to switch it on or off. Add the place values above the <strong>1s</strong>.</p>
          <ByteBuilder />
          <p>Eight bits give 2⁸ = 256 patterns. Counting from zero gives the unsigned range <strong>0 to 255</strong>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Convert denary to binary by subtracting the largest power of two that fits the remainder.",
      prompt: "After subtracting 64, ask why both 32 and 16 receive a zero. Trace the ones back to the sum to check.",
      source: "Coursebook p. 5, conversion of 78 and Worked Example 1.02. Division by two is an alternative method.",
      reference: "Textbook p. 5",
      content: (
        <article className="reading-slide reading-compact l01-working">
          <h2>Write 78 as eight bits</h2>
          <p>Subtract the largest power of two that fits. Repeat until you reach zero.</p>
          <div className="reading-example">
            <p>78 − <strong>64</strong> = 14 &nbsp; → &nbsp; 14 − <strong>8</strong> = 6 &nbsp; → &nbsp; 6 − <strong>4</strong> = 2 &nbsp; → &nbsp; 2 − <strong>2</strong> = 0</p>
          </div>
          <p className="reading-question">Which four columns get a 1? Fill every other place with a 0.</p>
          <Reveal id="powers" visible={revealed.has("powers")} onToggle={toggleReveal} label="the byte">
            <div className="l01-switches">
              {weights.map((weight) => <div key={weight}>{weight}<span className={78 & weight ? "l01-set" : ""}>{78 & weight ? 1 : 0}</span></div>)}
            </div>
            <p className="l01-sum">01001110<sub>2</sub> = 64 + 8 + 4 + 2 = <strong className="reading-second">78<sub>10</sub></strong></p>
          </Reveal>
          <Reveal id="division" visible={revealed.has("division")} onToggle={toggleReveal} label="division method">
            <p>Divide by 2 until the quotient is zero. Read the remainders <strong>0, 1, 1, 1, 0, 0, 1</strong> in reverse and add a leading zero to make one byte.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 24", core: true,
      focus: "Apply positional notation in base 16 and reverse the process using quotient and remainder.",
      prompt: "Which digit represents 14? Ask for the contribution of A before working from 46 back to 2E.",
      source: "Coursebook p. 4, Table 1.03 and p. 6, hexadecimal conversions.",
      reference: "Textbook pp. 4, 6",
      content: (
        <article className="reading-slide">
          <h2>Hexadecimal uses sixteen digits</h2>
          <p>After 0–9, the letters <strong>A, B, C, D, E, F</strong> stand for 10, 11, 12, 13, 14 and 15.</p>
          <div className="l01-places">
            <div>16² = 256<strong>2</strong><span>2 × 256</span></div>
            <div>16¹ = 16<strong>A</strong><span>10 × 16</span></div>
            <div>16⁰ = 1<strong>6</strong><span>6 × 1</span></div>
          </div>
          <p className="l01-sum">2A6<sub>16</sub> = 512 + 160 + 6 = <strong className="reading-second">678<sub>10</sub></strong></p>
          <p>In reverse, 46 ÷ 16 gives 2 remainder 14. Write 2 in the sixteens place and E in the units place to get <strong>2E<sub>16</sub></strong>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 29", core: true,
      focus: "Connect four bits to the sixteen possible values of one hexadecimal digit.",
      prompt: "Ask for the two digits before choosing each example. Try 1010 and explain the zero in 0A when writing a full byte.",
      source: "Coursebook p. 4, Table 1.04 and p. 6, grouping bits for hexadecimal conversion. Related practice in 9618/11 M/J 2023 Q3(d)(iii).",
      reference: "Textbook pp. 4, 6",
      content: (
        <article className="reading-slide">
          <h2>One nibble gives one hex digit</h2>
          <p>Group the bits in fours from the <strong>right</strong>. Add leading zeros on the left to fill a byte. Each group has 2⁴ = 16 possible patterns.</p>
          <NibblePairs />
          <p>To go back to binary, expand each hex digit to <strong>four bits</strong>. Keep the zeros within each group.</p>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 32", core: true,
      focus: "Describe a practical application of hexadecimal and explain the benefit for a programmer.",
      prompt: "Ask students to find the third byte in each row. What must the programmer retain to convert the hex view back to binary?",
      source: "Coursebook p. 4, memory dumps and character code charts. Cambridge syllabus 1.1, p. 14.",
      reference: "Textbook p. 4",
      content: (
        <article className="reading-slide">
          <h2>Reading a memory dump</h2>
          <p>After a crash, a programmer can inspect a copy of the bytes in memory. Find the byte containing <strong>10110110</strong>.</p>
          <div className="l01-dump">
            {[46, 10, 182, 255].map((value, index) => (
              <div key={value}><span>Byte {index + 1}</span><strong>{binary(value)}</strong><strong className="reading-second">{hex(value)}</strong></div>
            ))}
          </div>
          <p>The programmer can look for <strong className="reading-second">B6</strong> in the hex display. Two digits per byte make a long dump easier to scan. The computer still stores the same bits.</p>
          <p className="reading-note">Character code charts also use hexadecimal. For example, 41<sub>16</sub> represents the ASCII code for A.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Apply nibble grouping and positional notation to two adapted Paper 1 questions.",
      prompt: "Ask for a separator between nibbles and one written line for the powers of 16. Reveal once both methods are visible.",
      source: "Adapted from 9618/11 O/N 2024 Q1(b)(i) and 9618/12 M/J 2023 Q4(c).",
      reference: "9618/11 O/N 2024 · 9618/12 M/J 2023",
      content: (
        <article className="reading-slide">
          <h2>Two Paper 1 conversions</h2>
          <ol className="reading-question">
            <li>Convert the unsigned integer <b>110001100111<sub>2</sub></b> to hexadecimal. <strong>[1]</strong></li>
            <li>Convert <b>A04<sub>16</sub></b> to denary. Show your working. <strong>[2]</strong></li>
          </ol>
          <Reveal id="exam" visible={revealed.has("exam")} onToggle={toggleReveal}>
            <ol>
              <li>1100 · 0110 · 0111 gives <strong className="reading-second">C67<sub>16</sub></strong>.</li>
              <li>10 × 256 + 0 × 16 + 4 × 1 = 2560 + 4 = <strong className="reading-second">2564<sub>10</sub></strong>.</li>
            </ol>
            <p className="reading-note">The zero holds the sixteens place, so A is in the 256s column.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Connect all three representations and check the unsigned range independently.",
      prompt: "Look for 0010 1110, E = 14, and 127. Ask for a practical reason to display bytes in hexadecimal.",
      source: "Coursebook pp. 3–6, including Question 1.01. Lesson 03 covers signed binary and BCD.",
      reference: "Textbook pp. 3–6",
      content: (
        <article className="reading-slide">
          <h2>Can you prove that 46 equals 2E?</h2>
          <ol>
            <li>Write <strong>46<sub>10</sub></strong> as one byte. Show the place values you used.</li>
            <li>Split the byte into nibbles. Which group gives <strong className="reading-second">E</strong>?</li>
            <li>Why would a programmer choose to display this byte as 2E?</li>
            <li>What is the largest unsigned integer you could write with seven bits?</li>
          </ol>
          <p className="reading-note">Homework 01 · Questions 1–6 · 22 marks · 30 minutes</p>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Demonstrate alternative conversion methods. The 2027 syllabus requires conversions without prescribing an algorithm.",
      prompt: "For the first example, ask what happens when a zero arrives. In the second, mark the first remainder as the units bit.",
      source: "Coursebook p. 5, Worked Examples 1.01 and 1.02.",
      reference: "Textbook p. 5",
      content: (
        <article className="reading-slide">
          <h2>Two more ways to convert</h2>
          <div className="reading-cases">
            <section>
              <h3>Binary to denary · 11001<sub>2</sub></h3>
              <p>Start with the first bit. Double the running total and add the next bit.</p>
              <p>1 → 2 + 1 = 3 → 6 + 0 = 6 → 12 + 0 = 12 → 24 + 1 = <strong>25</strong></p>
            </section>
            <section>
              <h3>Denary to binary · 246<sub>10</sub></h3>
              <p>Divide by 2 repeatedly. The first remainder gives the rightmost bit.</p>
              <div className="l01-division">
                {[246, 123, 61, 30, 15, 7, 3, 1].map((n) => (
                  <div key={n}>{n} ÷ 2 = {Math.floor(n / 2)} <strong>r{n % 2}</strong></div>
                ))}
              </div>
              <p>Read the remainders in reverse to get <strong className="reading-second">11110110<sub>2</sub></strong>.</p>
            </section>
          </div>
        </article>
      ),
    },
    {
      time: "7 min", core: false,
      focus: "Practise both directions of conversion between denary and hexadecimal.",
      prompt: "Pairs take one direction each. Check 374 by expanding 176 in powers of 16. Ask why the final digit of 60 must be zero.",
      source: "Coursebook p. 6, Task 1.01.",
      reference: "Textbook p. 6 · Task 1.01",
      content: (
        <article className="reading-slide">
          <h2>Six conversions with a partner</h2>
          <p>One partner converts each number. The other checks it by converting back.</p>
          <div className="reading-cases">
            <section>
              <h3>Denary to hexadecimal</h3><p>96 &nbsp; · &nbsp; 215 &nbsp; · &nbsp; 374</p>
              <Reveal id="to-hex" visible={revealed.has("to-hex")} onToggle={toggleReveal} label="hexadecimal values">
                <p><strong>60 · D7 · 176</strong> &nbsp; For example, 374 = 1 × 256 + 7 × 16 + 6.</p>
              </Reveal>
            </section>
            <section>
              <h3>Hexadecimal to denary</h3><p>B4 &nbsp; · &nbsp; FF &nbsp; · &nbsp; 3A2C</p>
              <Reveal id="to-denary" visible={revealed.has("to-denary")} onToggle={toggleReveal} label="denary values">
                <p><strong className="reading-second">180 · 255 · 14,892</strong> &nbsp; The last sum is 3 × 4096 + 10 × 256 + 2 × 16 + 12.</p>
              </Reveal>
            </section>
          </div>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Treat two bytes as one unsigned integer. Reserve the signed interpretation for Lesson 03.",
      prompt: "Ask how many hexadecimal digits are needed. Establish that the first byte contributes 256 times its unsigned value.",
      source: "Coursebook p. 24, exam-style Question 1(a)–(b), adapted.",
      reference: "Textbook p. 24 · Q1(a)–(b)",
      content: (
        <article className="reading-slide">
          <h2>One integer in two bytes</h2>
          <p>The first byte holds the most significant bits of <strong>10010101 00110011</strong>.</p>
          <ol className="reading-question">
            <li>Calculate the unsigned denary value. <strong>[2]</strong></li>
            <li>Write the number in hexadecimal. <strong>[2]</strong></li>
            <li>Give one use of hexadecimal. <strong>[1]</strong></li>
          </ol>
          <Reveal id="two-bytes" visible={revealed.has("two-bytes")} onToggle={toggleReveal} label="worked answers">
            <ol>
              <li>149 × 256 + 51 = <strong>38,195<sub>10</sub></strong>.</li>
              <li>1001 · 0101 · 0011 · 0011 gives <strong className="reading-second">9533<sub>16</sub></strong>.</li>
              <li>A programmer can inspect a memory dump in hexadecimal.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="01"
      title="Binary, denary and hexadecimal"
      marks={30}
      minutes={30}
      sourceLabel="COURSEBOOK 1.01 · pp. 3–6, 24"
      instructions="Show working for every conversion. Use subscripts or clearly label each number base. Complete without a calculator."
      sections={homeworkSections}
      challenge={{
        id: "l1-challenge",
        prompt: <p>What is the minimum number of unsigned bits needed to represent 1000<sub>10</sub>? Justify your answer using a range.</p>,
        answer: (
          <MarkPoints>
            <li><strong>10 bits.</strong> The 9-bit maximum, 2⁹ − 1 = 511, is too small.</li>
            <li>The 10-bit maximum, 2¹⁰ − 1 = 1023, includes 1000.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="01" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-1"
      textbookHref="../textbook/lesson-01/" textbookLabel="Textbook pp. 3–6"
      chapterNoteHref="../notes/chapters/#as-1" chapterNoteLabel="Chapter 1 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029, section 1.1, p. 14 · Coursebook Chapter 1 · Chapter 1 ZNotes."
      sourceDetail="Coursebook 1.01, pp. 3–6, Tables 1.01–1.04, Worked Examples 1.01–1.02 and Task 1.01. Exam-style Question 1(a)–(b) is on p. 24. Paper 1 conversions are adapted from 9618/11 O/N 2024 Q1(b)(i) and 9618/12 M/J 2023 Q4(c). Lesson 03 covers BCD, signed binary and arithmetic."
    />
  );
}
