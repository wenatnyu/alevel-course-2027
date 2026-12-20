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

const prefixPairs = [
  { decimal: "kilo", binary: "kibi", si: "kB", iec: "KiB" },
  { decimal: "mega", binary: "mebi", si: "MB", iec: "MiB" },
  { decimal: "giga", binary: "gibi", si: "GB", iec: "GiB" },
  { decimal: "tera", binary: "tebi", si: "TB", iec: "TiB" },
];

function format(value: number) {
  return value.toLocaleString("en-GB");
}

function PrefixGap() {
  const [index, setIndex] = useState(0);
  const { si, iec } = prefixPairs[index];
  const decimal = 1000 ** (index + 1);
  const binary = 1024 ** (index + 1);
  return (
    <>
      <div className="l02-choices" role="group" aria-label="Choose a prefix pair">
        {prefixPairs.map((pair, i) => (
          <button key={pair.si} type="button" onClick={() => setIndex(i)} aria-pressed={index === i}>
            {pair.si} and {pair.iec}
          </button>
        ))}
      </div>
      <figure className="l02-bars" aria-live="polite">
        <div>
          <p><strong>1 {si}</strong> {format(decimal)} B</p>
          <span aria-hidden="true" style={{ width: `${decimal / binary * 100}%` }} />
        </div>
        <div>
          <p><strong className="reading-second">1 {iec}</strong> {format(binary)} B</p>
          <span aria-hidden="true" />
        </div>
        <figcaption>One {iec} holds <strong>{format(binary - decimal)} more bytes</strong> than one {si}.</figcaption>
      </figure>
    </>
  );
}

function UnitSteps() {
  const [binary, setBinary] = useState(true);
  const [reverse, setReverse] = useState(false);
  const factor = binary ? 1024 : 1000;
  const steps = [
    { unit: binary ? "MiB" : "MB", amount: 5.5 },
    { unit: binary ? "KiB" : "kB", amount: 5.5 * factor },
    { unit: "B", amount: 5.5 * factor ** 2 },
  ];
  if (reverse) steps.reverse();
  return (
    <>
      <div className="l02-choices" role="group" aria-label="Change the conversion">
        <button type="button" aria-pressed={binary} onClick={() => setBinary(true)}>Binary</button>
        <button type="button" aria-pressed={!binary} onClick={() => setBinary(false)}>Decimal</button>
        <button type="button" onClick={() => setReverse(!reverse)}>Reverse direction</button>
      </div>
      <figure className="l02-steps" aria-live="polite">
        {steps.map(({ amount, unit }, i) => (
          <div key={unit}>
            {i > 0 && <span>{reverse ? "÷" : "×"} {format(factor)}</span>}
            <strong>{format(amount)} {unit}</strong>
          </div>
        ))}
      </figure>
      <p>Each step goes to a <strong>{reverse ? "larger" : "smaller"} unit</strong>. The number gets {reverse ? "smaller" : "larger"}, so {reverse ? "divide" : "multiply"} by {format(factor)} each time.</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Language and scale",
    subtitle: "Choose the correct prefix family, symbol and multiplier",
    marks: 8,
    questions: [
      {
        id: "l2-1",
        marks: 2,
        lines: 3,
        prompt: <><Mark>PAST PAPER · ADAPTED</Mark><p><b>(a) State one difference between a tebibyte and a gigabyte. [1]</b></p><p><b>(b) State one difference between a kibibyte and a kilobyte. [1]</b></p><p className="question-source">Adapted from 9618/11 O/N 2024 Q1(a) + 9618/11 M/J 2023 Q3(d)(i)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> A tebibyte uses the binary scale (2<sup>40</sup> bytes / 1024 GiB), whereas a gigabyte uses the decimal scale (10<sup>9</sup> bytes). <em>[1]</em></li>
            <li><b>(b)</b> A kibibyte is 1024 bytes; a kilobyte is 1000 bytes. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-2",
        marks: 4,
        lines: 3,
        prompt: <><b>Complete the four facts.</b><p>1 kB = ___ B &nbsp; · &nbsp; 1 KiB = ___ B &nbsp; · &nbsp; 1 MB = ___ B &nbsp; · &nbsp; 1 MiB = ___ B</p></>,
        answer: (
          <MarkPoints>
            <li>1 kB = 1,000 B <em>[1]</em></li>
            <li>1 KiB = 1,024 B <em>[1]</em></li>
            <li>1 MB = 1,000,000 B <em>[1]</em></li>
            <li>1 MiB = 1,048,576 B <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-3",
        marks: 2,
        lines: 2,
        prompt: <><b>Explain the difference between b and B in a data quantity.</b><p>Then state how many bits are in one byte.</p></>,
        answer: (
          <MarkPoints>
            <li>Lower-case <strong>b</strong> means bit and upper-case <strong>B</strong> means byte. <em>[1]</em></li>
            <li>One byte contains <strong>8 bits</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Textbook calculations",
    subtitle: "Convert to a sensible magnitude before comparing or dividing",
    marks: 14,
    questions: [
      {
        id: "l2-4",
        marks: 2,
        lines: 3,
        prompt: <><b>Convert 34,560 B to KiB.</b><p>Show the divisor and give an exact answer.</p></>,
        answer: (
          <MarkPoints>
            <li>Divide the byte count by <strong>1,024</strong> to get KiB. <em>[1]</em></li>
            <li>34,560 ÷ 1,024 = <strong>33.75 KiB</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-5",
        marks: 3,
        lines: 3,
        prompt: <><b>Convert 3,456,000 B to MiB.</b><p>Give the answer to three decimal places.</p></>,
        answer: (
          <MarkPoints>
            <li>One MiB is 1,024² = 1,048,576 B. <em>[1]</em></li>
            <li>3,456,000 ÷ 1,048,576 = 3.295898… MiB. <em>[1]</em></li>
            <li>Round to <strong>3.296 MiB</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-6",
        marks: 3,
        lines: 3,
        prompt: <><b>A device has 4 GiB free. How many complete 2.4 MiB files will fit?</b><p>Show the common-unit conversion and round in the correct direction.</p></>,
        answer: (
          <MarkPoints>
            <li>4 GiB = 4 × 1,024 = 4,096 MiB. <em>[1]</em></li>
            <li>4,096 ÷ 2.4 = 1,706.666… so <strong>1,706 complete files</strong> fit. <em>[1]</em></li>
            <li>Always round down for complete files. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-7",
        marks: 4,
        lines: 4,
        prompt: <><b>Convert 5.5 MiB to (a) KiB and (b) bytes.</b></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> 5.5 × 1,024 = <strong>5,632 KiB</strong>. <em>[2]</em></li>
            <li><b>(b)</b> 5.5 × 1,024² = <strong>5,767,168 B</strong>. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-8",
        marks: 2,
        lines: 2,
        prompt: <><b>Complete two recent-paper style conversions.</b><p>(a) 3 KiB = ___ B &nbsp;&nbsp; (b) 2 TB = ___ GB</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> <strong>3,072 B</strong>. <em>[1]</em></li>
            <li><b>(b)</b> <strong>2,000 GB</strong>. The first uses the binary family; the second uses the decimal family. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Exam application",
    subtitle: "Normalise units, compare values and communicate the method",
    marks: 8,
    questions: [
      {
        id: "l2-9",
        marks: 3,
        lines: 3,
        prompt: <><b>Which quantity is largest: 0.3 MB, 3 MiB, 3,300 kB or 3,300 KiB?</b><p>Show enough working to justify the choice.</p></>,
        answer: (
          <MarkPoints note="2 marks for converting to a common unit and 1 for choosing the largest value">
            <li>0.3 MB = 300,000 B</li>
            <li>3 MiB = 3,145,728 B</li>
            <li>3,300 kB = 3,300,000 B</li>
            <li>3,300 KiB = 3,379,200 B.</li>
            <li>Therefore <strong>3,300 KiB</strong> is largest.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-10",
        marks: 3,
        lines: 3,
        prompt: <><b>A drive is advertised as 500 GB. Express this capacity in GiB.</b><p>Explain why the numerical value shown by an operating system may be smaller.</p></>,
        answer: (
          <MarkPoints note="2 marks for the calculation and 1 for the explanation">
            <li>500 GB = 500,000,000,000 B.</li>
            <li>Divide by 1,073,741,824 to obtain <strong>about 465.66 GiB</strong>.</li>
            <li>The byte capacity has not disappeared; the displayed number is smaller because GiB is a larger unit than GB.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l2-11",
        marks: 2,
        lines: 3,
        prompt: <><Mark>BRIDGE TO SYLLABUS 1.2</Mark> <b>A 2,048 × 1,024 image uses 10 bits per pixel. Calculate its size in MiB.</b></>,
        answer: (
          <MarkPoints>
            <li>(2,048 × 1,024 × 10) ÷ 8 = 2,621,440 B. <em>[1]</em></li>
            <li>Divide by 1,048,576: <strong>2.5 MiB</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson02Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Use the same byte count to motivate two families of prefixes.",
      prompt: "Ask what might explain the smaller number. Record guesses and return to the drive after the class has compared GB and GiB.",
      source: "Cambridge 9618 syllabus 2027–2029, section 1.1, p. 14. Coursebook 1.02, pp. 6–8.",
      reference: "Textbook pp. 6–8",
      content: (
        <article className="reading-slide reading-cover l02-cover">
          <h1>Data capacity and prefixes</h1>
          <p>Why can a 500 GB drive show a capacity of about 466 GiB?</p>
          <SyllabusExtract lesson="02" width={530} height={420} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Separate the prefix from the unit. Recall how many bits make up a byte.",
      prompt: "Ask students to read Mb and MB aloud, then say which quantity contains more bits. What happens if both quantities are expressed in bytes?",
      source: "Coursebook pp. 3–4, bit and byte. Section 1.02, pp. 6–7, quantities and prefixes.",
      reference: "Textbook pp. 4, 6–7",
      content: (
        <article className="reading-slide">
          <h2>What does each letter mean?</h2>
          <p>In 23.567 km, <strong>k</strong> means a thousand and <strong className="reading-second">m</strong> means metres. The same idea works for data.</p>
          <div className="l02-symbols">
            <div><strong>M</strong><span>mega</span><span>1,000,000</span></div>
            <div><strong>B</strong><span>byte</span><span>8 bits</span></div>
          </div>
          <p>Lower-case <strong>b</strong> means bit. Upper-case <strong className="reading-second">B</strong> means byte. How many megabytes are in 16 megabits?</p>
          <Reveal id="bits" visible={revealed.has("bits")} onToggle={toggleReveal} label="calculation">
            <p>16 Mb ÷ 8 = <strong className="reading-second">2 MB</strong>. The prefix stays the same.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 10", core: true,
      focus: "Read and use all four prefix pairs required in section 1.1.",
      prompt: "Read each pair aloud. Cover the last row and predict both exponents. Check the lower-case k in kB and capital K in KiB.",
      source: "Coursebook p. 7, Tables 1.06–1.07. Cambridge syllabus 1.1, p. 14.",
      reference: "Textbook p. 7",
      content: (
        <article className="reading-slide">
          <h2>Two families of prefixes</h2>
          <p>Each <strong>decimal</strong> step multiplies the unit size by 1,000. Each <strong className="reading-second">binary</strong> step multiplies it by 1,024.</p>
          <table className="reading-comparison l02-prefixes">
            <thead><tr><th scope="col">Step</th><th scope="col">Decimal · powers of 10</th><th scope="col">Binary · powers of 2</th></tr></thead>
            <tbody>
              {prefixPairs.map(({ decimal, binary, si, iec }, index) => (
                <tr key={si}>
                  <th scope="row">{index + 1}</th>
                  <td>{decimal} · <strong>{si}</strong> = 10<sup>{3 * (index + 1)}</sup> B</td>
                  <td>{binary} · <strong className="reading-second">{iec}</strong> = 2<sup>{10 * (index + 1)}</sup> B</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="reading-note">Look for the i in KiB, MiB, GiB and TiB. It identifies the binary prefix.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Compare two units at the same step in the two families.",
      prompt: "Predict the gap in the second pair before selecting it. Ask why the difference grows faster than 24 bytes per step.",
      source: "Coursebook p. 7, Tables 1.06–1.07. Byte counts are calculated from the listed factors.",
      reference: "Textbook p. 7",
      content: (
        <article className="reading-slide">
          <h2>How far apart are the two units?</h2>
          <p>Compare 10³ with 2¹⁰, then choose another pair to see how the difference grows.</p>
          <PrefixGap />
          <p className="reading-note">The bars use the same scale within each pair. Moving to a new pair changes the scale.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Derive the operation from the direction of the conversion.",
      prompt: "Ask students to predict the middle quantity, then reverse the direction. Switch families and check which multiplier changes.",
      source: "Coursebook pp. 7–8, conversion method. Original example using 5.5 MiB and 5.5 MB.",
      reference: "Textbook pp. 7–8",
      content: (
        <article className="reading-slide">
          <h2>When should you multiply or divide?</h2>
          <p>Follow one quantity across two steps. Choose a family and try the calculation in both directions.</p>
          <UnitSteps />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 23", core: true,
      focus: "Count the number of binary steps and retain the exact divisor until the end.",
      prompt: "Ask which answer needs a second division. Reverse 33.75 × 1,024 to verify the original number in part (a).",
      source: "Coursebook p. 8, examples (a) and (b). The first equation misprints the initial byte count as 344560. The question gives 34560.",
      reference: "Textbook p. 8 · corrected",
      content: (
        <article className="reading-slide">
          <h2>From bytes to KiB and MiB</h2>
          <div className="reading-cases">
            <section>
              <h3>34,560 B to KiB</h3>
              <p>One step to a larger unit gives 34,560 ÷ 1,024 = <strong>33.75 KiB</strong>.</p>
            </section>
            <section>
              <h3>3,456,000 B to MiB</h3>
              <p>How many steps will you need? Give the result to three decimal places.</p>
              <Reveal id="mib" visible={revealed.has("mib")} onToggle={toggleReveal} label="both steps">
                <ol>
                  <li>3,456,000 ÷ 1,024 = 3,375 KiB</li>
                  <li>3,375 ÷ 1,024 = 3.2958984375 MiB ≈ <strong className="reading-second">3.296 MiB</strong></li>
                </ol>
              </Reveal>
            </section>
          </div>
          <p className="reading-note">On p. 8, use 34,560 B from the first question. The first equation contains an extra 4.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Convert capacity and file size to the same unit, then interpret a non-integer result.",
      prompt: "Ask whether the remaining space could hold a final file. Check 1,707 × 2.4 against the drive capacity.",
      source: "Coursebook p. 8, 4 GiB memory stick example. The printed quotient of 1076 is incorrect.",
      reference: "Textbook p. 8 · corrected",
      content: (
        <article className="reading-slide">
          <h2>How many complete files fit?</h2>
          <p>A memory stick has <strong>4 GiB</strong> free. Each file needs <strong className="reading-second">2.4 MiB</strong>. Assume there is no extra storage overhead.</p>
          <ol>
            <li>4 GiB = 4 × 1,024 = <strong>4,096 MiB</strong>.</li>
            <li>4,096 ÷ 2.4 = 1,706.666…</li>
          </ol>
          <p className="reading-question">Would you save 1,706 or 1,707 files? Prove your choice.</p>
          <Reveal id="files" visible={revealed.has("files")} onToggle={toggleReveal} label="capacity check">
            <p><strong>1,706 files</strong> use 4,094.4 MiB. Only 1.6 MiB remains, so another file cannot fit. Round down for complete files.</p>
            <p className="reading-note">This corrects the printed answer of 1,076 files on p. 8.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 33", core: true,
      focus: "Use bytes as an intermediate unit when the source and destination belong to different prefix families.",
      prompt: "Ask students to explain why a larger unit produces a smaller number. Compare the result with their opening predictions.",
      source: "Original drive example applying Coursebook p. 7, Tables 1.06 and 1.07. Ignore formatting and reserved space.",
      reference: "Textbook p. 7 · application",
      content: (
        <article className="reading-slide">
          <h2>Where did the missing space go?</h2>
          <p>A drive maker quotes <strong>500 GB</strong>. A utility reports the same capacity in <strong className="reading-second">GiB</strong>.</p>
          <dl className="reading-list">
            <div><dt>GB to bytes</dt><dd>500 × 10⁹ = 500,000,000,000 B</dd></div>
            <div><dt>Size of 1 GiB</dt><dd>2³⁰ B = 1,073,741,824 B</dd></div>
            <div><dt>Bytes to GiB</dt><dd>500,000,000,000 ÷ 1,073,741,824 ≈ <strong className="reading-second">465.66 GiB</strong></dd></div>
          </dl>
          <p>The byte count stays the same. Each GiB holds more bytes than a GB, so the display shows a smaller number.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 37", core: true,
      focus: "Make each comparison explicit using both byte counts or both powers.",
      prompt: "Have each student write two complete comparisons. Check that they have used the correct exponent for tebi and giga.",
      source: "Adapted from 9618/11 O/N 2024 Q1(a) and 9618/11 M/J 2023 Q3(d)(i).",
      reference: "9618/11 O/N 2024 · M/J 2023",
      content: (
        <article className="reading-slide">
          <h2>Comparing units in Paper 1</h2>
          <ol className="reading-question">
            <li>State one difference between a <b>tebibyte</b> and a <b>gigabyte</b>. <strong>[1]</strong></li>
            <li>State one difference between a <b>kibibyte</b> and a <b>kilobyte</b>. <strong>[1]</strong></li>
          </ol>
          <p className="reading-note">In each answer, use the same unit for both quantities.</p>
          <Reveal id="exams" visible={revealed.has("exams")} onToggle={toggleReveal}>
            <ol>
              <li>One <strong className="reading-second">TiB</strong> contains 2⁴⁰ bytes. One <strong>GB</strong> contains 10⁹ bytes.</li>
              <li>One <strong className="reading-second">KiB</strong> contains 1,024 bytes. One <strong>kB</strong> contains 1,000 bytes.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Check that students can choose a multiplier, direction and suffix independently.",
      prompt: "Expect 3,072 B, 2,000 GB and 4 MB. Ask how to check the last conversion by multiplying back.",
      source: "Original practice based on Coursebook 1.02 and syllabus 1.1, p. 14.",
      reference: "Textbook pp. 6–8",
      content: (
        <article className="reading-slide">
          <h2>Can you choose the right factor?</h2>
          <p>For each quantity, write the operation, the factor and the answer with its unit.</p>
          <ol>
            <li>Convert <strong>3 KiB</strong> to bytes.</li>
            <li>Convert <strong>2 TB</strong> to gigabytes.</li>
            <li>Convert <strong>32 Mb</strong> to megabytes.</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <p>3 × 1,024 = <strong>3,072 B</strong> &nbsp; · &nbsp; 2 × 1,000 = <strong>2,000 GB</strong> &nbsp; · &nbsp; 32 ÷ 8 = <strong>4 MB</strong></p>
          </Reveal>
          <p className="reading-note">Homework 02 · Questions 1–8 · 22 marks · 30 minutes</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Revisit number bases from Lesson 01 before working with powers of two and ten.",
      prompt: "Give 90 seconds for each direction. Ask students how the base in a number differs from a prefix on a unit.",
      source: "Coursebook p. 6, Task 1.01. Retrieval from Lesson 01.",
      reference: "Textbook p. 6 · Task 1.01",
      content: (
        <article className="reading-slide">
          <h2>Changing a base or changing a unit?</h2>
          <p>Express the same byte count in two ways. Keep track of what the subscript means.</p>
          <ol>
            <li>Write 96, 215 and 374 in hexadecimal.</li>
            <li>Write B4, FF and 3A2C in denary.</li>
            <li>Express 374 bytes in kB.</li>
          </ol>
          <Reveal id="base" visible={revealed.has("base")} onToggle={toggleReveal} label="answers">
            <ol>
              <li>60<sub>16</sub>, D7<sub>16</sub> and 176<sub>16</sub></li>
              <li>180, 255 and 14,892</li>
              <li>374 B = 0.374 kB. Both 374<sub>10</sub> B and 176<sub>16</sub> B describe this quantity.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Compare unlike quantities after converting each to bytes.",
      prompt: "Ask students to identify two answers they can rule out quickly, then prove the final comparison in bytes.",
      source: "Original practice applying Coursebook pp. 7–8 and the section 1.1 prefix pairs.",
      reference: "Textbook pp. 7–8 · practice",
      content: (
        <article className="reading-slide">
          <h2>Which file is largest?</h2>
          <p className="reading-question">Rank these sizes from smallest to largest. Give the byte count for each file.</p>
          <p><strong>3,300 kB</strong> &nbsp; · &nbsp; 3 MiB &nbsp; · &nbsp; <strong className="reading-second">3,300 KiB</strong> &nbsp; · &nbsp; 0.3 MB</p>
          <Reveal id="rank" visible={revealed.has("rank")} onToggle={toggleReveal} label="byte counts">
            <ol>
              <li>0.3 × 1,000² = 300,000 B</li>
              <li>3 × 1,024² = 3,145,728 B</li>
              <li>3,300 × 1,000 = 3,300,000 B</li>
              <li>3,300 × 1,024 = <strong className="reading-second">3,379,200 B</strong></li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Preview the bitmap calculation in section 1.2. Keep the emphasis on changing bits to bytes and bytes to MiB.",
      prompt: "Ask where the factor of 8 comes from and why there are two divisions by 1,024.",
      source: "Original preview of 2027–2029 syllabus 1.2. Lesson 04 covers bitmap graphics.",
      reference: "Preview · Syllabus 1.2",
      content: (
        <article className="reading-slide">
          <h2>From pixels to mebibytes</h2>
          <p className="reading-note">Preview of Lesson 04 · Syllabus 1.2</p>
          <p>A bitmap has <strong>2,048 × 1,024 pixels</strong>. Each pixel uses <strong className="reading-second">10 bits</strong>. Assume the bits are packed together with no extra data or compression.</p>
          <p className="reading-question">Calculate the size of the image data in MiB. <strong>[2]</strong></p>
          <Reveal id="image" visible={revealed.has("image")} onToggle={toggleReveal} label="working">
            <ol>
              <li>2,048 × 1,024 × 10 ÷ 8 = 2,621,440 B</li>
              <li>2,621,440 ÷ 1,024² = <strong className="reading-second">2.5 MiB</strong></li>
            </ol>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="02"
      title="Binary magnitudes and decimal/binary prefixes"
      marks={30}
      minutes={40}
      sourceLabel="TEXTBOOK 1.02 · pp.6-8"
      instructions="Work without a calculator. Write the unit at every step and round only the final answer. Question 11 previews bitmap graphics in section 1.2."
      sections={homeworkSections}
      challenge={{
        id: "l2-challenge",
        prompt: <p>By how many bytes is 3 GiB larger than 3 GB? Show both byte values before subtracting.</p>,
        answer: (
          <MarkPoints>
            <li>3 GiB = 3 × 1,073,741,824 = 3,221,225,472 B.</li>
            <li>3 GB = 3,000,000,000 B.</li>
            <li>Difference = <strong>221,225,472 B</strong>.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="02" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-1"
      textbookHref="../textbook/lesson-02/" textbookLabel="Textbook pp. 6–8"
      chapterNoteHref="../notes/chapters/#as-1" chapterNoteLabel="Chapter 1 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029, section 1.1, p. 14 · Coursebook Chapter 1 · Chapter 1 ZNotes."
      sourceDetail="Coursebook 1.02, pp. 6–8, Tables 1.05–1.07. The p. 8 examples use the corrected values of 34,560 B and 1,706 complete files. Retrieval uses Task 1.01. Paper 1 comparisons are adapted from 9618/11 O/N 2024 Q1(a) and 9618/11 M/J 2023 Q3(d)(i). Additional references include 9618/12 O/N 2023 Q3(a), 9618/12 M/J 2024 Q7(a) and 9618/13 M/J 2024 Q1(a). The optional image calculation previews syllabus 1.2."
    />
  );
}
