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
import { ShadeExample } from "../_components/as-visuals";

function TransferExample() {
  return (
    <figure className="compression06-transfer" aria-label="At 2 MiB per second, the 24 MiB original transfers in 12 seconds and the 6 MiB copy transfers in 3 seconds.">
      <div><strong>Original</strong><span>24 MiB</span><b>12 seconds</b></div>
      <div><strong>Compressed</strong><span>6 MiB</span><b>3 seconds</b></div>
      <figcaption>Both transfers use the same connection at 2 MiB per second.</figcaption>
    </figure>
  );
}

function findRuns(row: string) {
  const runs: { value: string; count: number; start: number }[] = [];
  for (let i = 0; i < row.length; i++) {
    const last = runs[runs.length - 1];
    if (last && row[i] === last.value) last.count++;
    else runs.push({ value: row[i], count: 1, start: i });
  }
  return runs;
}

function PixelRow({ row, start = 0, length = row.length }: {
  row: string;
  start?: number;
  length?: number;
}) {
  return (
    <div className="compression06-pixels" role="img" aria-label={`Pixel values in order: ${row.split("").join(" ")}`}>
      {row.split("").map((value, i) => (
        <span key={i} data-value={value} data-active={i >= start && i < start + length}>{value}</span>
      ))}
    </div>
  );
}

const pictureRow = "WWWWWWRRRBBBBBWW";

function RunWalkthrough() {
  const row = "BBBBBGGWWWBB";
  const runs = findRuns(row);
  const [index, setIndex] = useState(0);
  const current = runs[index];
  const encoded = runs.slice(0, index + 1);
  const complete = index === runs.length - 1;
  return (
    <figure className="compression06-walk">
      <PixelRow row={row} start={current.start} length={current.count} />
      <figcaption>
        <div aria-live="polite" aria-atomic="true">
          <p>Run {index + 1} · {current.count} consecutive {current.value} pixels</p>
          <div className="compression06-pairs">
            {encoded.map(({ count, value, start }) => <code key={start}>({count}, {value})</code>)}
          </div>
        </div>
        <div className="compression06-actions">
          <button type="button" disabled={!index} onClick={() => setIndex(index - 1)}>Previous run</button>
          <button type="button" onClick={() => setIndex(complete ? 0 : index + 1)}>{complete ? "Start again" : "Next run"}</button>
        </div>
      </figcaption>
    </figure>
  );
}

const examples = [
  { name: "Long runs", row: "BBBBBBWWWWWW" },
  { name: "Pairs", row: "BBWWBBWWBBWW" },
  { name: "Alternating", row: "BWBWBWBWBWBW" },
];

function RunCost() {
  const [index, setIndex] = useState(0);
  const row = examples[index].row;
  const count = findRuns(row).length;
  const size = count * 2;
  const difference = row.length - size;
  return (
    <figure className="compression06-cost">
      <div className="compression06-actions" role="group" aria-label="Arrange twelve pixels">
        {examples.map(({ name }, i) =>
          <button type="button" key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>{name}</button>
        )}
      </div>
      <PixelRow row={row} />
      <figcaption aria-live="polite" aria-atomic="true" className="reading-example">
        <p>Original · {row.length} pixels × 1 byte = {row.length} bytes</p>
        <p>Encoded · {count} runs × 2 bytes = {size} bytes</p>
        <p><strong>{difference === 0 ? "The size stays the same." : difference > 0
          ? `RLE saves ${difference} bytes.`
          : `RLE adds ${-difference} bytes.`}</strong></p>
      </figcaption>
    </figure>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Compression principles",
    subtitle: "Definitions and choices · slides 02–03 and 08",
    marks: 10,
    questions: [
      {
        id: "l6-1",
        marks: 2,
        lines: 3,
        prompt: <><b>Explain two reasons why files are compressed.</b></>,
        answer: (
          <MarkPoints note="Any two distinct benefits">
            <li>A smaller file takes up less storage space.</li>
            <li>Fewer bytes can be transferred in less time at a given data rate.</li>
            <li>A smaller download uses less of the user’s data allowance.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l6-2",
        marks: 4,
        lines: 4,
        prompt: <><b>Distinguish lossless compression from lossy compression.</b><p>Refer to discarded data and whether the original can be recovered.</p></>,
        answer: (
          <MarkPoints note="For each method, explain what happens to the data [1] and whether it can be recovered [1].">
            <li><strong>Lossless</strong> compression does not discard information, so decoding can reconstruct the original file exactly.</li>
            <li><strong>Lossy</strong> compression permanently removes or modifies some information, so the exact original cannot be reconstructed.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l6-3",
        marks: 4,
        lines: 4,
        prompt: <><Mark>PAST PAPER · ADAPTED</Mark><p><b>(a) A sound file is compressed by reducing its sampling rate. State whether this is lossy or lossless and justify. [2]</b></p><p><b>(b) Explain why lossless compression is more appropriate than lossy compression for a text file. [2]</b></p><p className="question-source">Adapted from 9618/12 O/N 2025 Q6(a) + 9618/12 O/N 2022 Q8(c)(ii)</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a) Lossy:</b> samples are permanently removed, so the original cannot be reconstructed exactly. <em>[2]</em></li>
            <li><b>(b) Lossless:</b> all characters/data are required; losing data could corrupt the text or change its meaning. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Run-length encoding and file types",
    subtitle: "Runs and file types · slides 04–07",
    marks: 10,
    questions: [
      {
        id: "l6-4",
        marks: 4,
        lines: 4,
        prompt: <><b>This question uses the pair (count, value).</b><p>Use RLE to encode: R R R R R B B W W W W G G G</p></>,
        answer: (
          <MarkPoints>
            <li>Identify the runs <strong>RRRRR BB WWWW GGG</strong>. <em>[1]</em></li>
            <li>The counts are 5, 2, 4 and 3. <em>[1]</em></li>
            <li>The values in order are R, B, W and G. <em>[1]</em></li>
            <li>The complete encoding is <strong>(5,R) (2,B) (4,W) (3,G)</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l6-5",
        marks: 2,
        lines: 3,
        prompt: <><b>Decode this RLE data using (count, value):</b><p>(3,A) (1,B) (4,C)</p></>,
        answer: (
          <MarkPoints note="Read each pair as the count followed by the value.">
            <li>The first two runs give <strong>A A A B</strong>. <em>[1]</em></li>
            <li>The final run gives <strong>C C C C</strong>. The full sequence is <strong>A A A B C C C C</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l6-6",
        marks: 2,
        lines: 3,
        prompt: <><b>Explain when RLE is effective and when it may increase file size.</b></>,
        answer: (
          <MarkPoints>
            <li>RLE is effective when there are <strong>long runs of the same value</strong>. <em>[1]</em></li>
            <li>With frequent changes, many count/value pairs are required and their overhead may use <strong>more data than the original</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l6-7",
        marks: 2,
        lines: 3,
        prompt: <><b>State one suitable compression change for a bitmap and one for a sound file.</b></>,
        answer: (
          <MarkPoints>
            <li><b>Bitmap</b> — use RLE for repeated colours, or reduce resolution or colour depth. <em>[1]</em></li>
            <li><b>Sound</b> — reduce the sampling rate or resolution, or use RLE for consecutive identical samples. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Past paper practice",
    subtitle: "Question 8 adapts 9618/13 M/J 2024 Q2(b) · slides 07 and 09",
    marks: 10,
    questions: [
      {
        id: "l6-8",
        marks: 5,
        lines: 5,
        prompt: <><Mark>ADAPTED FROM PAST PAPER</Mark><p><b>An image is compressed before it is transferred online.</b></p><p>(a) State three benefits of using lossy rather than lossless compression. [3]</p><p>(b) Explain how RLE can compress the bitmap data. [2]</p><p className="question-source">Adapted from 9618/13 M/J 2024 · Q2(b)(i)–(ii)</p></>,
        answer: (
          <><MarkPoints note="(a) Any three benefits compared with lossless compression · 3 marks">
            <li>Less storage space</li>
            <li>Faster transfers or downloads</li>
            <li>Lower bandwidth requirement for the same transfer time</li>
            <li>Less data allowance used</li>
          </MarkPoints>
          <MarkPoints note="(b) Run-length encoding · 2 marks">
            <li>Identify consecutive pixels with the same colour.</li>
            <li>Store the colour and repetition count together.</li>
          </MarkPoints></>
        ),
      },
      {
        id: "l6-9",
        marks: 5,
        lines: 5,
        prompt: <><b>Describe one suitable way that each file type can be compressed:</b><p>text, bitmap image, vector graphic and sound.</p><p>For one example, explain why the method is lossy or lossless.</p></>,
        answer: (
          <MarkPoints note="1 mark per file type for a suitable method, plus 1 for explaining the compression category">
            <li><strong>Text:</strong> use RLE for consecutive repeated characters or shorter codes for frequent symbols.</li>
            <li><strong>Bitmap:</strong> use RLE for repeated pixel colours, or reduce resolution/colour depth lossily.</li>
            <li><strong>Vector:</strong> apply lossless text/pattern coding to repeated drawing-list or markup tokens.</li>
            <li><strong>Sound:</strong> use RLE for repeated samples, or lossily reduce sampling rate/resolution.</li>
            <li>The explanation must correctly link discarded information to lossy, or exact recovery to lossless.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson06Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce compression through a publishing decision. Separate the size of a file from what the recipient must recover.",
      prompt: "Would you accept a tiny change to a preview photo? Would you accept a one-character change to an exam result?",
      source: "Cambridge 9618 syllabus 2027–2029, section 1.3, p.15. Coursebook 1.07, pp.21–23.",
      reference: "Textbook pp. 21–23",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Compression</h1>
          <p>What can we leave out of a file and still give the reader what they need?</p>
          <SyllabusExtract lesson="06" width={1040} height={380} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Explain why a smaller file can take less time to transfer at a fixed data rate.",
      prompt: "The example ignores transfer overheads. Ask how much storage each pupil saves, then multiply by 30 copies. The class saves 540 MiB.",
      source: "Coursebook 1.07, p.21. Original transfer example for syllabus 1.3.",
      reference: "Textbook p. 21",
      content: (
        <article className="reading-slide">
          <h2>Why compress the class photo?</h2>
          <p>A teacher uses <strong>compression</strong> to reduce the number of bits needed to store and send a photo.</p>
          <TransferExample />
          <p>Each pupil saves <strong>18 MiB of storage</strong>, uses less mobile data and finishes the download <strong className="reading-second">9 seconds sooner</strong>.</p>
          <p className="reading-note">How much storage would the class save across 30 copies?</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 09", core: true,
      focus: "Define the two methods by comparing the original data with the decoded data.",
      prompt: "Ask for the original value of a pixel that is now grey. If several shades have become the same grey, can a decoder tell which one it was?",
      source: "Coursebook pp.21–23, lossless and lossy compression and reduced colour depth.",
      reference: "Textbook pp. 21–23",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can we recover the original?</h2>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Question</th><th scope="col">Lossless</th><th scope="col">Lossy</th></tr></thead>
            <tbody>
              <tr><th scope="row">How?</th><td>Encode patterns without losing data.</td><td>Discard some detail permanently.</td></tr>
              <tr><th scope="row">Example</th><td>Store a pixel value and its run length.</td><td>Merge similar shades of grey.</td></tr>
              <tr><th scope="row">After decoding</th><td>Every pixel value is restored exactly.</td><td>The original shades are lost.</td></tr>
            </tbody>
          </table>
          <ShadeExample />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 14", core: true,
      focus: "Model a left-to-right scan. Start a new run whenever the value changes.",
      prompt: "Predict each pair before advancing. Ask why the last two blue pixels need their own pair even though blue has already appeared.",
      source: "Coursebook p.22, run-length encoding. Original bitmap row using count first.",
      reference: "Textbook p. 22",
      content: (
        <article className="reading-slide">
          <h2>Run-length encoding (RLE)</h2>
          <p>A <strong>run</strong> is a sequence of consecutive identical values. Read the row from left to right. Replace each run with a <strong className="reading-second">(count, value)</strong> pair.</p>
          <RunWalkthrough />
          <p className="reading-note">B means blue, G means green and W means white. Always follow the pair order specified in the question.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Practise both directions of RLE. Students should preserve order and check the total count.",
      prompt: "Give a minute to mark the boundaries. Ask another student to decode the pairs. Count the white pixels at each end separately.",
      source: "Original practice based on Coursebook p.22 and syllabus 1.3.",
      reference: "Textbook p. 22 · Practice",
      content: (
        <article className="reading-slide">
          <h2>Can you rebuild the row?</h2>
          <p className="reading-question"><b>Encode</b> the 16 pixels below using (count, colour). Use W for white, R for red and B for blue.</p>
          <PixelRow row={pictureRow} />
          <Reveal id="row" visible={revealed.has("row")} onToggle={toggleReveal} label="pairs">
            <p><strong>(6, W) (3, R) (5, B) (2, W)</strong> gives 6 + 3 + 5 + 2 = 16 pixels.</p>
          </Reveal>
          <p className="reading-question"><b>Decode</b> a different row from (4, B) (1, W) (3, B).</p>
          <Reveal id="decode" visible={revealed.has("decode")} onToggle={toggleReveal} label="row">
            <p><strong>B B B B W B B B</strong> · Repeating each colour the stated number of times restores every pixel. RLE is lossless.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 22", core: true,
      focus: "Keep the pixel counts and colours fixed while varying their order. Show why RLE can increase the size.",
      prompt: "Predict each encoded size before selecting the arrangement. Ask why two pixels per run break even in this format. Ignore headers throughout.",
      source: "Coursebook p.22, one byte for each count and one byte for each value. Original comparison.",
      reference: "Textbook p. 22",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Does RLE always save space?</h2>
          <p>Each pixel takes <strong>1 byte</strong>. In this format, each run takes <strong className="reading-second">2 bytes</strong>, one for the count and one for the colour. Rearrange the same twelve pixels.</p>
          <RunCost />
          <p className="reading-note">Long runs spread the cost of a count over many pixels. Short runs can make the file larger.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 27", core: true,
      focus: "Cover all four file types in section 1.3. Link the method to the data being encoded.",
      prompt: "Ask which examples let the decoder restore the original exactly. For sound, discuss why lowering the sampling resolution can change recorded amplitudes.",
      source: "Coursebook pp.22–23. Syllabus 1.3 lists text, bitmap, vector and sound files.",
      reference: "Textbook pp. 22–23",
      content: (
        <article className="reading-slide">
          <h2>What can we compress in each file?</h2>
          <dl className="reading-list">
            <div><dt>Text</dt><dd>Give frequent characters shorter codes. A shared code table lets the decoder recover every character.</dd></div>
            <div><dt>Bitmap</dt><dd>Use RLE for runs of identical pixels. If some detail can be lost, reduce colour depth and map pixels to the nearest remaining colours.</dd></div>
            <div><dt>Vector</dt><dd>Replace repeated instructions in the drawing list with short codes. Store the key so each instruction can be restored.</dd></div>
            <div><dt>Sound</dt><dd>Encode repeated sample values losslessly, or use fewer bits per sample and accept less precise amplitudes.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Justify a compression choice from what the recipient needs to do.",
      prompt: "Ask for the consequence of losing one character in the code and of losing a little detail in the preview. Would the same answer work for an archive copy?",
      source: "Syllabus 1.3, choice of method. Sound and text examples adapted from 9618/12 O/N 2025 Q6(a) and 9618/12 O/N 2022 Q8(c)(ii).",
      reference: "Textbook pp. 22–23 · Practice",
      content: (
        <article className="reading-slide">
          <h2>Which copy can lose detail?</h2>
          <div className="reading-cases">
            <section>
              <h3>A backup of a computer program</h3>
              <p>The programmer needs to restore the source code and run it again.</p>
              <Reveal id="code" visible={revealed.has("code")} onToggle={toggleReveal} label="choice">
                <p>Use <strong>lossless</strong> compression. Changing even one character could alter an instruction or cause a syntax error.</p>
              </Reveal>
            </section>
            <section>
              <h3>A short music preview</h3>
              <p>Listeners want a quick download. They accept a small drop in sound quality.</p>
              <Reveal id="sound" visible={revealed.has("sound")} onToggle={toggleReveal} label="choice">
                <p>Use <strong className="reading-second">lossy</strong> compression. Lowering the sampling rate removes samples, so less data travels over the connection.</p>
              </Reveal>
            </section>
          </div>
        </article>
      ),
    },
    {
      time: "6 min · cumulative 37", core: true,
      focus: "Distinguish benefits of a smaller image from the mechanism of run-length encoding.",
      prompt: "Allow four minutes of writing. For part one, count distinct resources saved. For part two, listen for consecutive pixels and a count with a value.",
      source: "Adapted from 9618/13 M/J 2024 Q2(b)(i)–(ii).",
      reference: "Adapted from 9618/13 M/J 2024 · Q2(b)",
      content: (
        <article className="reading-slide">
          <h2>Sending an image online</h2>
          <p>The lossy version of a bitmap is smaller than the lossless version.</p>
          <p className="reading-question"><b>State three benefits</b> of using the lossy version. <strong>[3]</strong></p>
          <p className="reading-question"><b>Explain</b> how RLE could compress the original bitmap. <strong>[2]</strong></p>
          <Reveal id="paper" visible={revealed.has("paper")} onToggle={toggleReveal}>
            <ol>
              <li>The smaller file needs less storage, transfers faster at the same data rate and uses less of the user’s data allowance.</li>
              <li>Find <strong>consecutive pixels of the same colour</strong>. Store the <strong className="reading-second">count and colour</strong> once for each run.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Check exact recovery, pair order and the reason for choosing a method.",
      prompt: "Collect three short answers individually. If the first and last runs are merged, ask a partner to decode the result.",
      source: "Original exit task based on syllabus 1.3 and Coursebook pp.21–23.",
      reference: "Textbook pp. 21–23",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Saving the school logo</h2>
          <p>A designer keeps an editable vector logo and makes a bitmap preview for the school website.</p>
          <ol>
            <li>Which kind of compression preserves every drawing instruction?</li>
            <li>Encode the row <strong>B B B B W W B</strong> using (count, colour).</li>
            <li>When might lossy compression suit the preview?</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <ol>
              <li>Lossless compression restores the exact drawing list.</li>
              <li><strong>(4, B) (2, W) (1, B)</strong></li>
              <li>When a small loss of detail is acceptable and the smaller preview loads faster.</li>
            </ol>
          </Reveal>
          <p className="reading-note">Homework 06 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Read a binary pair with a fixed field width. Match it to the repeated byte in the Coursebook.",
      prompt: "Ask why the first byte is interpreted as a count. Both sender and receiver use the same declared format.",
      source: "Coursebook p.22, worked RLE byte sequence.",
      reference: "Textbook p. 22 · RLE in binary",
      content: (
        <article className="reading-slide">
          <h2>Reading an RLE pair in binary</h2>
          <p>The first byte stores the count. The second stores a repeated value.</p>
          <dl className="reading-list">
            <div><dt>Count</dt><dd><code>00000100</code></dd></div>
            <div><dt>Value</dt><dd><code>01100110</code></dd></div>
          </dl>
          <p className="reading-question"><b>Decode</b> the pair and calculate the space saved.</p>
          <Reveal id="bytes" visible={revealed.has("bytes")} onToggle={toggleReveal} label="bytes">
            <p>The count is 4. The original sequence was <strong>01100110 01100110 01100110 01100110</strong>.</p>
            <p>The pair takes two bytes, saving two of the original four bytes.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Use an example of variable-length coding to show how a decoder can recover text.",
      prompt: "Read the bits left to right. Stop at each complete code. Students can check their answer by encoding the word again.",
      source: "Coursebook p.22, Table 1.10. Four entries from the example Huffman code.",
      reference: "Textbook p. 22 · Table 1.10",
      content: (
        <article className="reading-slide">
          <h2>Can shorter codes still be lossless?</h2>
          <p>Huffman coding can assign shorter codes to more frequent characters. No complete code is the start of another code in the table.</p>
          <p className="compression06-codes">
            <span><strong>h</strong> = 110</span><span><strong>e</strong> = 10</span>
            <span><strong>l</strong> = 0001</span><span><strong>o</strong> = 111</span>
          </p>
          <p className="reading-question"><b>Decode</b> the bit stream <code>1101000010001111</code>.</p>
          <Reveal id="codes" visible={revealed.has("codes")} onToggle={toggleReveal} label="word">
            <p>110 · 10 · 0001 · 0001 · 111 gives <strong className="reading-second">hello</strong>.</p>
          </Reveal>
          <p className="reading-note">Huffman coding is textbook context. The 2027 syllabus names RLE in section 1.3.</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Distinguish the representation of data from the step that actually reduces its size.",
      prompt: "Ask what the decoder must restore for the vector logo. In the sound example, ask which step loses information.",
      source: "Coursebook p.23, SVG and frequency-domain sound examples. Both are additional context for syllabus 1.3.",
      reference: "Textbook p. 23 · Extra context",
      content: (
        <article className="reading-slide">
          <h2>How can a publisher shrink two files?</h2>
          <div className="reading-cases">
            <section><h3>An editable logo</h3>
              <p>Scalable Vector Graphics (SVG) describes shapes in text. A lossless compressor can replace repeated text with shorter references and restore the original instructions when needed.</p>
            </section>
            <section><h3>A music preview</h3>
              <p>An encoder can separate sound into frequency components. It can save space by storing less audible components with reduced precision. This step loses detail permanently.</p>
            </section>
          </div>
          <p className="reading-note">These textbook examples go beyond the named methods in the 2027 syllabus.</p>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="06"
      title="Lossy, Lossless & Run-Length Encoding"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 1.3"
      sourceLabel="TEXTBOOK 1.07 · pp.21-23"
      instructions="Use the declared count/value order for every RLE question. For compression choices, name the category and link it to what the task must preserve. Questions 3 and 8 adapt past papers. Answers remain inline for teaching and printing."
      sections={homeworkSections}
      challenge={{
        id: "l6-challenge",
        prompt: <p>A 16-pixel row alternates black and white throughout. Encode it using (count, colour), then explain why RLE may make this representation larger rather than smaller.</p>,
        answer: (
          <MarkPoints>
            <li>The encoding needs 16 separate runs: <strong>(1,B) (1,W)</strong> repeated eight times.</li>
            <li>Every one-pixel run needs both a count and a value, so the added counts can create more data than storing the original pixel values.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="06"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-06/"
      textbookLabel="Coursebook reading · pp.21–23"
      chapterNoteHref="../notes/chapters/#as-1"
      chapterNoteLabel="Chapter 1 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-1"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 1.3, p.15 · Coursebook 1.07, pp.21–23 · Chapter 1 ZNotes."
      sourceDetail="The questions adapt 9618/13 M/J 2024 Q2(b)(i)–(ii), 9618/12 O/N 2025 Q6(a) and 9618/12 O/N 2022 Q8(c)(ii). RLE is named in the syllabus. Huffman coding, SVG and frequency-domain examples provide extra textbook context."
    />
  );
}
