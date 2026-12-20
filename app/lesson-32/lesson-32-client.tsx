"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, Sequence } from "../_components/software-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "../_components/security-reading.css";

// 9618/12 O/N 2025 Q6(c). The rightmost bit is the row parity bit.
const questionData = "0101110";
const receivedBlock = ["10110111", "01110000", "00011011", "01110100", "10100000"];

function ones(bits: string) {
  return [...bits].reduce((sum, digit) => sum + Number(digit), 0);
}

function ReceivedBytes() {
  return (
    <table className="sec-homework-block" aria-label="Received block. P is the parity byte."><tbody>
      {receivedBlock.map((bits, row) => (
        <tr key={row}>
          <th scope="row">{row === 4 ? "P" : "Row " + (row + 1)}</th>
          {[...bits].map((bit, col) => <td key={col}>{bit}</td>)}
        </tr>
      ))}
    </tbody></table>
  );
}

function MakeByte() {
  const [mode, setMode] = useState(0);
  const [bits, setBits] = useState("1010010");
  const count = ones(bits);
  const parity = count % 2 === mode ? 0 : 1;
  return (
    <>
      <div className="sec-toggles">
        <Choices label="Required parity" options={["Even", "Odd"]} selected={mode} onChange={setMode} />
        <div className="sw-choices"><button type="button" onClick={() => { setMode(0); setBits("1010010"); }}>Reset</button></div>
      </div>
      <div className="sec-byte" role="group" aria-label="Seven data bits with a calculated parity bit">
        {[...bits].map((bit, col) => (
          <button type="button" key={col} aria-label={"Data bit " + (col + 1) + " is " + bit} onClick={() => setBits(bits.slice(0, col) + (bit === "1" ? "0" : "1") + bits.slice(col + 1))}>{bit}</button>
        ))}
        <span className="sec-parity" aria-label={"Parity bit " + parity}>{parity}</span>
      </div>
      <p aria-live="polite">Count of 1s in the data: {count}. Set the rightmost bit to <strong>{parity}</strong> for {mode ? "odd" : "even"} parity. The total is {count + parity}.</p>
    </>
  );
}

function ReceiveByte() {
  const [caseIndex, setCaseIndex] = useState(0);
  const original = "10100101";
  const received = [original, "11100101", "11110101"][caseIndex];
  const count = ones(received);
  return (
    <>
      <Choices label="Transmission error" options={["Original", "One change", "Two changes"]} selected={caseIndex} onChange={setCaseIndex} />
      <div className="sec-byte" aria-label="Received byte">
        {[...received].map((bit, col) =>
          <span key={col} data-flipped={bit !== original[col]} className={col === 7 ? "sec-parity" : ""}>{bit}</span>)}
      </div>
      <p aria-live="polite"><b>{count} ones.</b> {[
        "The byte passes even parity. The final 1 was added by the sender.",
        "The byte fails. One change turns an even count into an odd count.",
        "The byte passes despite the two changes. An even number of bit changes preserves parity.",
      ][caseIndex]}</p>
    </>
  );
}

function BlockCheck({ exam = false }: { exam?: boolean }) {
  const [checked, setChecked] = useState(!exam);
  const [selected, setSelected] = useState([0, 1]);
  const block = receivedBlock.map((row, r) => [...row].map((bit, c) => {
    if (exam) return bit;
    // Undo the original question's error, then simulate exactly one selected change.
    const original = Number(bit) ^ Number(r === 1 && c === 4);
    return String(original ^ Number(r === selected[0] && c === selected[1]));
  }).join(""));
  const failingRow = block.findIndex(row => ones(row) % 2 === 1);
  const failingCol = [...block[0]].findIndex((_, c) => ones(block.map(row => row[c]).join("")) % 2 === 1);
  return (
    <div className="sec-block-layout">
      <table className="sec-block" aria-label="Even parity block with seven data columns and a parity column">
        <thead>
          <tr><th scope="col">Row</th>{[...block[0]].map((_, c) =>
            <th key={c} scope="col" className={checked && c === failingCol ? "sec-error" : ""}>{c === 7 ? "P" : c + 1}</th>)}</tr>
        </thead>
        <tbody>
          {block.map((row, r) => (
            <tr key={r}>
              <th scope="row" className={checked && r === failingRow ? "sec-error" : ""}>{r === 4 ? "P" : r + 1}</th>
              {[...row].map((bit, c) => (
                <td key={c} className={checked && r === failingRow && c === failingCol ? "sec-found" : ""}>
                  {exam || r === 4 || c === 7 ? bit :
                    <button type="button" aria-label={"Row " + (r + 1) + ", column " + (c + 1) + " is " + bit}
                      aria-pressed={r === selected[0] && c === selected[1]} onClick={() => setSelected([r, c])}>{bit}</button>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <p>{exam ? "One data bit changed. Identify the row and column that fail." : "Select a data bit to simulate one error. Count the ones in its row and column."}</p>
        <p aria-live="polite">{checked ?
          <><b className="sec-change">Row {failingRow + 1}, column {failingCol + 1}.</b> Both counts are odd. Change {block[failingRow][failingCol]} to {1 - Number(block[failingRow][failingCol])} to restore even parity.</> :
          "Count from 1 at the upper left. Include P when checking each line."}</p>
        {exam && <div className="sw-choices">
          <button type="button" aria-expanded={checked} onClick={() => setChecked(!checked)}>{checked ? "Hide" : "Reveal"} location</button>
        </div>}
      </div>
    </div>
  );
}

function ChecksumExample() {
  const [choice, setChoice] = useState(0);
  const input = [[80, 90, 100], [80, 90, 101], [81, 89, 100]][choice];
  const total = input.reduce((sum, num) => sum + num, 0);
  const value = total % 256;
  return (
    <>
      <Choices label="Received values" options={["No change", "One changed byte", "Two changed bytes"]} selected={choice} onChange={setChoice} />
      <dl className="reading-list sw-notes" aria-live="polite">
        <div><dt>Sent</dt><dd>80 + 90 + 100 = 270. 270 MOD 256 = <strong>14</strong>.</dd></div>
        <div><dt>Received</dt><dd>{input.join(" + ")} = {total}. {total} MOD 256 = <strong>{value}</strong>.</dd></div>
        <div><dt>Compare</dt><dd>{[
          "14 matches 14. No error is detected.",
          "15 differs from 14. Reject the block and request retransmission.",
          "14 matches 14. The two changes cancel out, so this error goes undetected.",
        ][choice]}</dd></div>
      </dl>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Byte parity", subtitle: "Calculate, detect and state the limit", marks: 10,
    questions: [
      { id: "l32-1", marks: 2, lines: 2, prompt: <><b>State the rule for an even parity bit and for an odd parity bit.</b></>, answer: (
        <MarkPoints>
          <li><strong>Even parity:</strong> choose the parity bit so the complete transmitted unit contains an even number of 1s. <em>[1]</em></li>
          <li><strong>Odd parity:</strong> choose it so the complete unit contains an odd number of 1s. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l32-2", marks: 4, lines: 3, prompt: <><b>Add the required parity bit at the right of each seven-bit item.</b><p>(i) 1011010 using even parity &nbsp; (ii) 1100101 using odd parity</p><p>(iii) 0000001 using even parity &nbsp; (iv) 1111111 using odd parity</p></>, answer: (
        <MarkPoints>
          <li>(i) Four 1s, even parity → <strong>0</strong> <em>[1]</em></li>
          <li>(ii) Four 1s, odd parity → <strong>1</strong> <em>[1]</em></li>
          <li>(iii) One 1, even parity → <strong>1</strong> <em>[1]</em></li>
          <li>(iv) Seven 1s, odd parity → <strong>0</strong> <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l32-3", marks: 4, lines: 4, prompt: <><b>Explain why a single parity bit detects any one-bit change but can fail to detect two changed bits.</b></>, answer: (
        <MarkPoints>
          <li>One flipped bit changes the number of 1s by one and reverses the parity, so the check fails.</li>
          <li>Two flips may change the count by zero or two, preserving the expected parity, so the error can pass undetected.</li>
          <li>Parity detects an odd number of bit changes, not every error.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Blocks and checksums", subtitle: "Locate an intersection; compare a recalculated total", marks: 10,
    questions: [
      { id: "l32-4", marks: 4, lines: 4, prompt: <><b>In an even-parity block, row 3 fails and column 2 fails; all other rows/columns pass.</b><p>Identify the most likely erroneous bit and explain the evidence.</p></>, answer: (
        <MarkPoints note="Location + three linked points">
          <li>The likely error is at the <strong>intersection of row 3 and column 2</strong>.</li>
          <li>That changed bit makes both its row and its column contain the wrong parity while the others remain correct.</li>
          <li>Under the single-bit-error assumption, flipping that bit restores both checks.</li>
        </MarkPoints>
      ) },
      { id: "l32-5", marks: 4, lines: 4, prompt: <><b>A stated checksum algorithm adds byte values and takes the remainder modulo 256.</b><p>Calculate the checksum for 100, 55 and 240. The receiver obtains 100, 55 and 241; show how the error is detected.</p></>, answer: (
        <MarkPoints>
          <li>Sender: 100 + 55 + 240 = 395; 395 MOD 256 = <strong>139</strong>.</li>
          <li>Receiver: 100 + 55 + 241 = 396; 396 MOD 256 = <strong>140</strong>.</li>
          <li>Since 140 ≠ transmitted 139, an error is detected.</li>
        </MarkPoints>
      ) },
      { id: "l32-6", marks: 2, lines: 2, prompt: <><b>State what a receiver should do after a parity or checksum mismatch.</b></>, answer: (
        <MarkPoints>
          <li>Reject/flag the corrupted block and request retransmission (or use an agreed error-handling procedure).</li>
          <li>The check normally detects</li>
          <li>It cannot in general reconstruct corrupted data.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 and original practice", subtitle: "Parity calculation and checksum description", marks: 10,
    questions: [
      { id: "l32-7", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Use even parity with the parity bit at the right.</b><p>(i) Supply the missing bit in <code>{questionData}?</code>. [1]</p><p>(ii) Circle the single changed data bit in the received block. P is the parity byte. [1]</p><ReceivedBytes /><p className="question-source">Adapted from 9618/12 O/N 2025 Q6(c)</p></>, answer: (
        <MarkPoints>
          <li>(i) Four 1s, so the missing bit is <strong>0</strong>. <em>[1]</em></li>
          <li>(ii) <strong>Row 2, column 5</strong> contains a 0 that should be 1. This row and column both have an odd number of 1s. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l32-8", marks: 3, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe how a checksum is used to check transferred data.</b><p className="question-source">Adapted from 9618/11 M/J 2025 Q7(c)</p></>, answer: (
        <MarkPoints>
          <li>The sender calculates a checksum from the data and transmits it with the data</li>
          <li>The receiver recalculates the checksum using the same algorithm</li>
          <li>The values are compared and a mismatch indicates an error.</li>
        </MarkPoints>
      ) },
      { id: "l32-9", marks: 5, lines: 5, prompt: <><b>Choose one method per task. [3] Justify (ii) and (iii). [2]</b><p>(i) check the final digit of a typed product code; (ii) locate one changed bit in a small transferred block; (iii) check a large transferred file with a compact value.</p></>, answer: (
        <MarkPoints note="1 mark per method, plus 1 for each explanation in (ii) and (iii).">
          <li>(i) <strong>Check digit validation.</strong> Recalculate the check digit from the code and compare it with the typed digit. <em>[1]</em></li>
          <li>(ii) <strong>Block parity.</strong> The failing row and column intersect at the likely error. <em>[2]</em></li>
          <li>(iii) <strong>Checksum.</strong> Calculate and send a compact value for the file. Recalculate it on receipt and compare the two values. <em>[2]</em></li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson32Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Switch from input checks to data-transfer verification.",
      prompt: "Ask what the receiver could check if the original is no longer in front of it.",
      source: "Cambridge 9618 syllabus 2027–2029, section 6.2, p.24. Coursebook Chapter 9 pp.141–145.",
      reference: "Textbook pp. 141–145",
      content: (
        <article className="reading-slide reading-compact reading-cover">
          <h1>Checking data in transit</h1>
          <p>A mark reaches the school as a different number. How could the computer detect a change?</p>
          <SyllabusExtract lesson="32" width={1467} height={414} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Introduce redundant information and distinguish a check from the original data.",
      prompt: "Use the words calculate, send, recalculate and compare. Explain that a match means no error was detected.",
      source: "Coursebook Chapter 9, p. 141 · Verification during transfer.",
      reference: "Textbook p. 141 · Verification during transfer",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What can the receiver compare?</h2>
          <p>A change from 0 to 1, or from 1 to 0, is a <strong>bit error</strong>. The receiver usually cannot see the original data.</p>
          <Sequence items={[["Sender", "Calculates extra check information from the data."], ["Transfer", "Sends the data and the check information."], ["Receiver", "Repeats the check and compares the results."]]} />
          <p>If the check fails, the receiver can reject the data and request <b>retransmission</b>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 11", core: true,
      focus: "Calculate a parity bit for even and odd parity.",
      prompt: "Ask for predictions before changing the rule. Let students change a data bit. Point out that the sender recalculates the parity bit on this slide.",
      source: "Coursebook Chapter 9, p. 141 · Byte parity.",
      reference: "Textbook p. 141 · Byte parity",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What should the eighth bit be?</h2>
          <p>Count the 1s in the seven data bits. Choose a <b>parity bit</b> so the whole byte contains an even or odd number of 1s, as agreed.</p>
          <MakeByte />
          <p className="reading-note">Select a data bit to change it. The question specifies where the parity bit goes.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 15", core: true,
      focus: "Separate the sender calculating parity from the receiver checking it.",
      prompt: "Switch between zero, one and two changes. The original rightmost parity bit remains fixed. Ask why an even number of changes can pass.",
      source: "Coursebook Chapter 9, p. 141 · Byte parity.",
      reference: "Textbook p. 141 · Byte parity",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can two changed bits pass the check?</h2>
          <p>The sender sent <code>10100101</code> using <strong>even parity</strong>. The last bit stays fixed here. Underlined bits changed in transit.</p>
          <ReceiveByte />
          <p>One parity bit can flag an odd number of changes but cannot tell us which bit changed.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 20", core: true,
      focus: "Read a two-dimensional parity grid under the single-error assumption.",
      prompt: "The book places its parity bit on the left. Here it is on the right to match the upcoming paper. Ask why both an odd row and an odd column appear.",
      source: "Coursebook Chapter 9, pp. 142–143 · Worked example 9.01.",
      reference: "Textbook pp. 142–143 · Worked example 9.01",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a block locate one error?</h2>
          <p>Add a parity bit to each row. Append a <b>parity byte</b> below the block to check the columns. The labels <strong>P</strong> show both sets of even parity checks.</p>
          <BlockCheck />
          <p className="reading-note">With exactly one error, the failing row and column meet at the changed bit.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 24", core: true,
      focus: "Read the parity rule and bit position from the question.",
      prompt: "Ask students to point to the four ones before entering the final bit.",
      source: "Adapted from 9618/12 O/N 2025 · Q6(c)(i). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q6(c)(i)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which bit completes the byte?</h2>
          <p className="reading-question">Use <b>even parity</b>. Supply the missing bit at the right of this byte. <strong>[1]</strong></p>
          <div className="sec-byte">{[...questionData].map((bit, i) => <span key={i}>{bit}</span>)}<span className="sec-parity">?</span></div>
          <Reveal id="byte" visible={revealed.has("byte")} onToggle={toggleReveal} label="working">
            <p>The data contain four 1s. Four is even, so the missing bit is <strong>0</strong>. The full byte is <code>01011100</code>.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 28", core: true,
      focus: "Locate a single error in the actual received bytes.",
      prompt: "Ask students to circle one bit on paper first. Row 2 contains three ones. Column 5 contains one. The expected correction changes 0 to 1.",
      source: "Adapted from 9618/12 O/N 2025 · Q6(c)(ii). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q6(c)(ii)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Where is the changed bit?</h2>
          <p className="reading-question">Four received bytes are followed by parity byte P. Every row and column should have even parity. <strong>[1]</strong></p>
          <BlockCheck exam />
          <p className="reading-note">The rightmost bit of each row is its parity bit.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 33", core: true,
      focus: "Calculate and compare checksums for three example transmissions.",
      prompt: "The algorithm here is supplied for practice. MOD gives the remainder after division. Allow students to calculate before choosing the next set of bytes.",
      source: "Coursebook Chapter 9, p. 141 · Original numerical example.",
      reference: "Textbook p. 141 · Original numerical example",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a checksum work?</h2>
          <p>A <strong>checksum</strong> is a value calculated from a block of data. Here the rule is to add the byte values and take the remainder after dividing by 256.</p>
          <ChecksumExample />
          <p className="reading-note">Use the same algorithm at both ends. Different questions may supply different rules.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 37", core: true,
      focus: "Explain each transfer step without relying on a particular arithmetic rule.",
      prompt: "Ask for the direction of travel and what the recipient compares. A mismatch is evidence of an error.",
      source: "Adapted from 9618/11 M/J 2025 · Q7(c). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 M/J 2025 · Q7(c)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How would you describe the whole process?</h2>
          <p className="reading-question">Explain how a checksum helps verify transferred data. <strong>[3]</strong></p>
          <Reveal id="scheme" visible={revealed.has("scheme")} onToggle={toggleReveal} label="sample answer">
            <ol>
              <li>The sender calculates a checksum and sends it with the data.</li>
              <li>The receiver calculates a fresh checksum from the received data using the same algorithm.</li>
              <li>The receiver compares the two values. A mismatch indicates an error.</li>
            </ol>
            <p className="reading-note">Matching values mean the check passed. Some errors may still go undetected.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Classify verification at entry and during transfer.",
      prompt: "Ask students to classify the four named methods. Remind them that the check digit in section 6.2 is listed as validation.",
      source: "Adapted from 9618/12 O/N 2025 · Q1. Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q1",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which check belongs where?</h2>
          <p className="reading-question">Group these verification methods into <b>data entry</b> and <b>data transfer</b>. <strong>[2]</strong></p>
          <p>Byte parity · Checksum · Visual check · Block parity</p>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <dl className="reading-list sw-notes">
              <div><dt>Data entry</dt><dd>Visual check.</dd></div>
              <div><dt>Data transfer</dt><dd>Byte parity, checksum and block parity.</dd></div>
            </dl>
          </Reveal>
          <p className="reading-note">Homework 32 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Use the textbook convention for an additional calculation.",
      prompt: "Distinguish the position of the parity bit from its value. Each question specifies the convention.",
      source: "Coursebook Chapter 9, pp. 142–143 · Fig. 9.01.",
      reference: "Textbook pp. 142–143 · Fig. 9.01",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why is the parity bit on the left here?</h2>
          <p>The textbook uses the <strong>leftmost</strong> bit for parity. A device sends <code>1010011</code> with even parity.</p>
          <p className="reading-question">Write the complete byte. How would it look with the rightmost position used instead?</p>
          <Reveal id="side" visible={revealed.has("side")} onToggle={toggleReveal} label="answer">
            <p>Four 1s require a 0. On the left, the byte is <code>01010011</code>. On the right, it is <code>10100110</code>.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "State a limitation of a simple sum with numerical evidence.",
      prompt: "Ask students to compare the first and second pairs before calculating the total.",
      source: "Coursebook Chapter 9, p. 144 · Exam-style practice.",
      reference: "Textbook p. 144 · Exam-style practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can different data give the same checksum?</h2>
          <p>One block contains 9, 12, 40. Another contains 10, 11, 40. The checksum is the sum of the three values.</p>
          <p className="reading-question">Would this checksum distinguish the blocks?</p>
          <Reveal id="same" visible={revealed.has("same")} onToggle={toggleReveal} label="answer">
            <p>No. Both sums are 61. The extra 1 in the first byte is offset by the missing 1 in the second.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Integrate data security and data integrity across the whole chapter.",
      prompt: "Ask for a suitable measure at each stage and the specific problem it detects or prevents.",
      source: "Coursebook Chapter 9, pp. 144–145 · Chapter review.",
      reference: "Textbook pp. 144–145 · Chapter review",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Follow one result from paper to portal</h2>
          <ol>
            <li>The mark must be from 0 to 100.</li>
            <li>The mark must match the teacher’s paper record.</li>
            <li>Detect an accidental change during a network transfer.</li>
            <li>Keep the mark confidential in transit.</li>
            <li>Allow only authorised teachers to change the stored mark.</li>
          </ol>
          <Reveal id="chapter" visible={revealed.has("chapter")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> Range check. <b>2</b> Visual check against the paper. <b>3</b> Checksum. <b>4</b> Encryption. <b>5</b> Access rights.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="32"
      title="Parity, Block Checks and Checksums"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 6.2"
      sourceLabel="TEXTBOOK CH.9 · pp.141–145 + PAPER 1"
      instructions="Show every parity count and checksum calculation. Describe sender, receiver and comparison stages in order. State limitations carefully: these methods detect specified error patterns but do not guarantee perfect transfer."
      sections={homeworkSections}
      challenge={{
        id: "l32-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> In a rectangular even-parity block, four data bits at the corners of an imaginary rectangle are flipped. Explain why every affected row and column can still pass.</p>,
        answer: (
          <MarkPoints>
            <li>Each of the two affected rows contains two flipped bits, so its number of 1s changes by an even amount and even parity can remain satisfied.</li>
            <li>The same is true for each of the two affected columns.</li>
            <li>The rectangular four-bit pattern therefore demonstrates that two-dimensional parity cannot detect every multi-bit error.</li>
          </MarkPoints>
        )
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="32" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-6"
      textbookHref="../textbook/lesson-32/" textbookLabel="Textbook pp.141–145"
      chapterNoteHref="../notes/chapters/#as-6" chapterNoteLabel="Chapter 6 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 6.2 p.24 · Coursebook Chapter 9 pp.141–145 · Chapter 6 ZNotes · Paper 1 and published mark schemes."
      sourceDetail="Paper 1 practice uses the data from 9618/12 O/N 2025 Q6(c) and adapts that paper’s Q1 and 9618/11 M/J 2025 Q7(c). The modulo 256 example uses a supplied classroom rule."
    />
  );
}
