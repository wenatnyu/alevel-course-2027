"use client";

import { useState } from "react";
import {
  HomeworkSheet,
  LessonShell,
  Mark,
  type HomeworkSection,
  type SlideData,
} from "../_components/lesson-shell";
import { IllustratedSlide, Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import "../_components/reading.css";
import "./visuals.css";

const logoPage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/textbook/rendered/lesson-04/page-06.webp`;
const letter = ["00001000", "00010100", "00100010", "01000001", "01111111", "01000001", "01000001", "00000000"];

function PixelRows() {
  const [row, setRow] = useState(3);
  return (
    <figure className="s4-letter">
      <div role="group" aria-label="Select a row in an eight-by-eight image of the letter A">
        {letter.map((bits, index) => (
          <button type="button" key={index} aria-pressed={row === index} onClick={() => setRow(index)}
            aria-label={`Row ${index + 1}, ${bits.split("").join(" ")}`}>
            <span>{index + 1}</span>
            {[...bits].map((bit, col) => <i key={col} data-bit={bit} />)}
          </button>
        ))}
      </div>
      <figcaption>
        <p>Select a row. Read left to right, using <strong>1 for blue</strong> and 0 for white.</p>
        <p aria-live="polite" aria-atomic="true">Row {row + 1} &nbsp; <strong className="reading-second"><code>{letter[row].slice(0, 4)} {letter[row].slice(4)}</code></strong></p>
        <p>The <strong>file header</strong> gives the width, height and colour depth. Here the software reads eight rows of eight one-bit pixels.</p>
      </figcaption>
    </figure>
  );
}

// Sample the same scene at each pixel centre. Quantise the samples to the selected palette.
function landscape(width: number, depth: number) {
  const height = width / 2;
  const paths = Array<string>(2 ** depth).fill("");
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const x = (col + 0.5) / width;
      const y = (row + 0.5) / height;
      const sun = (2 * (x - .69)) ** 2 + (y - .1875) ** 2 < .128 ** 2;
      const ridge = Math.min(.22 + Math.abs(x - .23) * 1.55, .42 + Math.abs(x - .48) * 1.5, .31 + Math.abs(x - .98) * 1.9);
      let tone = sun ? 1 : .15 + y * .95;
      if (y > ridge) tone = .105 + y * .08;
      if (y > .69) tone = .63 - (y - .69) * .85 + (Math.abs(x - .69) < .33 * (1 - y) ? .29 : 0);
      if (y > .51 + x * .8 || y > .68 + (1 - x) * 1.5) tone = 0;
      const colour = Math.round(tone * (paths.length - 1));
      paths[colour] += `M${col} ${row}h1v1h-1z`;
    }
  }
  return paths.map((path, i) => {
    const t = i / (paths.length - 1);
    const colour = `hsl(${222 - 46 * t} 56% ${20 + t * 77}%)`;
    return <path key={i} fill={colour} d={path} />;
  });
}

function BitmapLab() {
  const [width, setWidth] = useState(32);
  const [depth, setDepth] = useState(2);
  const height = width / 2;
  const size = width * height * depth;
  return (
    <>
      <figure className="s4-lab">
        <svg role="img" viewBox={`0 0 ${width} ${height}`} shapeRendering="crispEdges"
          aria-label={`Sun above a mountain lake sampled at ${width} by ${height} pixels, ${depth} bits per pixel.`}>
          {landscape(width, depth)}
        </svg>
        <figcaption>
          <div role="group" aria-label="Image resolution in pixels">
            <strong>Image resolution</strong>
            {[16, 32, 64].map((w) => (
              <button key={w} type="button" aria-pressed={width === w} onClick={() => setWidth(w)}>{w} × {w / 2}</button>
            ))}
          </div>
          <div role="group" aria-label="Colour depth in bits per pixel">
            <strong>Colour depth</strong>
            {[1, 2, 4].map((d) => (
              <button key={d} type="button" aria-pressed={depth === d} onClick={() => setDepth(d)}>{d} {d === 1 ? "bit" : "bits"}</button>
            ))}
          </div>
        </figcaption>
      </figure>
      <div className="reading-example" aria-live="polite" aria-atomic="true">
        <p>{width * height} pixels · up to <strong>{2 ** depth} colours</strong></p>
        <p>{width} × {height} × {depth} = {size} bits. Divide by 8 to get <strong>{size / 8} bytes</strong> of pixel data.</p>
      </div>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Character data",
    subtitle: "Use supplied character codes · slides 02–04",
    marks: 10,
    questions: [
      {
        id: "l4-1",
        marks: 2,
        lines: 3,
        prompt: <><Mark>PAST PAPER · ADAPTED</Mark><p><b>Explain how text is represented using a character set.</b></p><p className="question-source">Adapted from 9618/13 O/N 2025 · Q1(b)</p></>,
        answer: (
          <MarkPoints>
            <li>Each character has a <strong>unique code</strong> <em>[1]</em></li>
            <li>Each character in the text is replaced, in order, by its code and stored in binary. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-2",
        marks: 3,
        lines: 4,
        prompt: <><b>A supplied table gives A = 65, a = 97 and ! = 33.</b><p>Write each code as one 8-bit binary value.</p></>,
        answer: (
          <MarkPoints note="Keep the specified 8-bit width.">
            <li>A = 0100 0001 <em>[1]</em></li>
            <li>a = 0110 0001 <em>[1]</em></li>
            <li>! = 0010 0001 <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-3",
        marks: 3,
        lines: 3,
        prompt: <><b>Distinguish ASCII, extended ASCII and Unicode.</b></>,
        answer: (
          <MarkPoints>
            <li><strong>ASCII</strong> is a standard 7-bit set with 128 codes. <em>[1]</em></li>
            <li><strong>Extended ASCII</strong> uses an 8th bit but has several incompatible variants. <em>[1]</em></li>
            <li><strong>Unicode</strong> provides code points for characters from a far wider range of writing systems and symbols. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-4",
        marks: 2,
        lines: 3,
        prompt: <><b>Explain one reason Unicode is needed and correct this claim: “Unicode is always 16-bit.”</b></>,
        answer: (
          <MarkPoints note="1 mark for explaining the need for Unicode and 1 for correcting the claim">
            <li>ASCII cannot represent the full range of world scripts and symbols, so Unicode provides a much larger universal repertoire.</li>
            <li>Unicode is <strong>not one fixed-width encoding</strong></li>
            <li>Encodings such as UTF-8 use a variable number of bytes.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Bitmap structure",
    subtitle: "Pixels, headers, resolution and colour depth · slides 05–09",
    marks: 12,
    questions: [
      {
        id: "l4-5",
        marks: 3,
        lines: 4,
        prompt: <><b>Describe how a bitmapped image is encoded.</b></>,
        answer: (
          <MarkPoints>
            <li>The image is divided into a <strong>grid of pixels</strong>. <em>[1]</em></li>
            <li>A binary value stores the colour of <strong>each pixel</strong>. <em>[1]</em></li>
            <li>The colour palette or model and metadata in the <strong>file header</strong> determine how those values are interpreted. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-6",
        marks: 3,
        lines: 3,
        prompt: <><b>State the maximum number of colours represented by colour depths of 1, 4 and 8 bits per pixel.</b></>,
        answer: (
          <MarkPoints>
            <li>Use <strong>2<sup>n</sup></strong>: 1 bit gives <strong>2</strong> colours <em>[1]</em></li>
            <li>4 bits gives <strong>16</strong> <em>[1]</em></li>
            <li>8 bits gives <strong>256</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-7",
        marks: 2,
        lines: 3,
        prompt: <><b>Distinguish image resolution from screen resolution.</b></>,
        answer: (
          <MarkPoints>
            <li><strong>Image resolution</strong> is the width × height in pixels stored for one image. <em>[1]</em></li>
            <li><strong>Screen resolution</strong> is the width × height in pixels available on the display device. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-8",
        marks: 2,
        lines: 3,
        prompt: <><b>Give two items of metadata that a bitmap file header may store.</b></>,
        answer: (
          <MarkPoints note="Any two suitable items · 1 mark each">
            <li>Image width or height</li>
            <li>Colour depth</li>
            <li>File format or encoding method</li>
            <li>Colour palette information</li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-9",
        marks: 2,
        lines: 3,
        prompt: <><b>Explain why magnifying a low-resolution bitmap can reveal a blocky edge.</b></>,
        answer: (
          <MarkPoints>
            <li>The image contains a <strong>fixed grid</strong> of pixels. <em>[1]</em></li>
            <li>Magnification makes each stored pixel cover a larger displayed area, so individual square pixels and stepped edges become visible. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Quality and size",
    subtitle: "Compare changes in image quality and size · slides 07–10",
    marks: 8,
    questions: [
      {
        id: "l4-10",
        marks: 4,
        lines: 4,
        prompt: <><b>An image changes from 800 × 600 at 8-bit colour to 1600 × 1200 at 24-bit colour.</b><p>Explain two effects on quality and two effects on uncompressed file size.</p></>,
        answer: (
          <MarkPoints note="2 marks for image quality and 2 for file size">
            <li>More pixels can represent <strong>finer spatial detail</strong>; more bits per pixel can represent <strong>more colours/smoother colour changes</strong>.</li>
            <li>Pixel count becomes 4 times larger and colour depth 3 times larger, so the pixel data become <strong>12 times larger</strong>.</li>
            <li>Avoid claiming quality must improve if the source contains no extra detail.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l4-11",
        marks: 4,
        lines: 4,
        prompt: <><b>A 32 × 16 monochrome icon uses 1 bit per pixel.</b><p>Calculate its raw pixel data in bits and bytes. Explain why the real file may be larger.</p></>,
        answer: (
          <MarkPoints>
            <li><b>Method.</b> Multiply width × height × bits per pixel. <em>[1]</em></li>
            <li><b>Bits.</b> 32 × 16 × 1 = <strong>512 bits</strong>. <em>[1]</em></li>
            <li><b>Bytes.</b> 512 ÷ 8 = <strong>64 bytes</strong>. <em>[1]</em></li>
            <li><b>File size.</b> A real file also stores a header with metadata. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson04Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect the character data outcome on p.14 with bitmap graphics on p.15.",
      prompt: "Ask what information you would need to interpret 0100 0001. Keep the byte visible for slides 2 and 5.",
      source: "Cambridge 9618 syllabus 2027–2029, 1.1–1.2 pp.14–15 · Coursebook 1.04–1.05, pp.14–20.",
      reference: "Textbook pp. 14–20",
      content: (
        <article className="reading-slide reading-cover s4-cover">
          <h1>Character data and bitmap graphics</h1>
          <p>How can 0100 0001 represent a letter or a row of pixels?</p>
          <SyllabusExtract lesson="04" width={1040} height={470} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Separate the character, its assigned code and the binary representation of that code.",
      prompt: "Trace A to 65 to 0100 0001. Ask what changes for a lower-case a. Explain that codes can also represent controls such as a line feed.",
      source: "Coursebook 1.04 pp.14–15, Table 1.09 · 9618/13 O/N 2025 Q1(b).",
      reference: "Textbook pp. 14–15",
      content: (
        <article className="reading-slide">
          <h2>How does a letter become a byte?</h2>
          <p>A <strong>character set</strong> assigns each character a unique number. The computer stores the binary codes in the same order as the characters in the text.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Character</th><th scope="col">ASCII code</th><th scope="col">Stored in one byte</th></tr></thead>
            <tbody>
              <tr><th scope="row">A</th><td>65</td><td><code>0100 0001</code></td></tr>
              <tr><th scope="row">a</th><td>97</td><td><code>0110 0001</code></td></tr>
              <tr><th scope="row">0</th><td>48</td><td><code>0011 0000</code></td></tr>
            </tbody>
          </table>
          <p>Standard ASCII uses <strong className="reading-second">7 bits</strong>, giving 2⁷ = 128 codes. A leading zero fills the eighth position when each code occupies a byte.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Convert supplied character codes into bytes and preserve their order in a string.",
      prompt: "Use 66 = 64 + 2 as the first example. Ask why a code table alone does not tell the receiver which character came first.",
      source: "Original practice using the ASCII scheme from Table 1.09, p.15. Syllabus 1.1 exempts students from memorising individual codes.",
      reference: "Textbook p. 15",
      content: (
        <article className="reading-slide">
          <h2>Encode a three-character message</h2>
          <p className="reading-question">Use these ASCII codes to store <b>Ba!</b> in three bytes. <strong>[3]</strong></p>
          <figure className="s4-message" aria-label="B has code 66, lower-case a has code 97, and the exclamation mark has code 33.">
            {["B", "a", "!"].map((letter, index) => (
              <div key={letter}><strong>{letter}</strong><span>{[66, 97, 33][index]}</span>
                <code>{revealed.has("ba") ? ["0100 0010", "0110 0001", "0010 0001"][index] : "???? ????"}</code>
              </div>
            ))}
          </figure>
          <Reveal id="ba" visible={revealed.has("ba")} onToggle={toggleReveal} label="bytes">
            <p>66 = 64 + 2, &nbsp; 97 = 64 + 32 + 1, &nbsp; 33 = 32 + 1. Keep all eight bits in each group.</p>
          </Reveal>
          <p className="reading-note">For 2027–2029 you can use the supplied codes. You do not need to memorise the table.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Compare the size and coverage of ASCII, extended ASCII and Unicode.",
      prompt: "Can the same extended ASCII byte above 127 mean different things on two machines? Ask how both users can agree on one meaning.",
      source: "Coursebook pp.15–16 · syllabus 1.1 · 9618/13 O/N 2025 Q1(c).",
      reference: "Textbook pp. 15–16",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can one message mix writing systems?</h2>
          <p>A student wants to send <strong>Hello, <span lang="zh">你好</span>, <bdi lang="ar">مرحبا</bdi></strong> in one message.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Character</th><th scope="col">ASCII</th><th scope="col">Unicode code point</th></tr></thead>
            <tbody>
              {[..."H你م"].map((letter, i) => <tr key={letter}>
                <th scope="row" lang={["en","zh","ar"][i]}>{letter}</th>
                <td>{i === 0 ? "72" : "No code"}</td>
                <td><strong className="reading-second">U+{letter.codePointAt(0)?.toString(16).toUpperCase().padStart(4,"0")}</strong></td>
              </tr>)}
            </tbody>
          </table>
          <p><strong>ASCII</strong> has 128 codes. Extended ASCII has 256, but the extra characters depend on the version. <strong className="reading-second">Unicode</strong> assigns a code point to each of these characters in one standard.</p>
          <p className="reading-note">An encoding such as UTF-8 specifies how to store the code points as bytes.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Read a one-bit bitmap row by row. Position comes from the order and image dimensions.",
      prompt: "Read row 4 first. Compare it with the byte for A on slide 2. Select row 5 and ask how the horizontal stroke is encoded.",
      source: "Coursebook 1.05 pp.18 and 20 · syllabus 1.2, pixels and the file header. Original one-bit image.",
      reference: "Textbook pp. 18, 20",
      content: (
        <article className="reading-slide">
          <h2>From a row of bits to a picture</h2>
          <p>A <strong>bitmap</strong> stores a grid of pixels. Each <strong>pixel</strong> is a single picture element with a position and a colour.</p>
          <PixelRows />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Relate the bits per pixel to the number of available colour codes.",
      prompt: "Ask students to encode a row of blue, teal, navy and white. Then compare four bits per pixel with four colours.",
      source: "Coursebook p.18, colour depth and bit depth. Original four-colour palette.",
      reference: "Textbook p. 18",
      content: (
        <article className="reading-slide">
          <h2>How many colours can a pixel use?</h2>
          <p><strong>Colour depth</strong> is the number of bits used for one pixel. With <strong>n bits</strong>, a pixel can select up to <strong className="reading-second">2ⁿ colours</strong>.</p>
          <figure className="s4-palette" aria-label="Four colours in a two-bit palette">
            {["White", "Blue", "Teal", "Navy"].map((name, index) => (
              <div key={name}><i /><code>{index.toString(2).padStart(2, "0")}</code>{name}</div>
            ))}
          </figure>
          <p>Two bits give four choices. Eight bits per pixel give 2⁸ = 256 choices.</p>
          <p className="reading-note">Check the units. An RGB bit depth of 8 bits per channel means 8 red + 8 green + 8 blue = 24 bits per pixel, or 16,777,216 possible colours.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Distinguish the pixel grid in a file from the grid a screen can display.",
      prompt: "Open the logo comparison. Ask which two images share their original pixel data and where the extra detail in the third image came from.",
      source: "Coursebook pp.18–19, Figure 1.06 on p.19. The illustration is a detail from the course reading.",
      reference: "Textbook pp. 18–19",
      content: (
        <IllustratedSlide title="Image and screen resolution" showLabel="Compare logos" backLabel="Back to definitions"
          illustration={
            <figure className="s4-logos">
              <svg viewBox="91 342 620 258" role="img" aria-label="The small logo in A becomes blurred when enlarged in B. C shows a sharper version created at higher resolution.">
                <image href={logoPage} width="1061" height="1446" />
              </svg>
              <figcaption>
                <p><strong>A and B</strong> use the same stored pixels. Magnification makes the steps along the edges more visible. <strong className="reading-second">C</strong> was created with more pixels and retains finer detail.</p>
                <p className="reading-note">Coursebook p. 19 · Figure 1.06</p>
              </figcaption>
            </figure>
          }>
          <dl className="reading-list">
            <div><dt>Image resolution</dt><dd>The width and height in pixels stored in the file. A photo contains <strong>800 × 600</strong> pixels.</dd></div>
            <div><dt className="reading-second">Screen resolution</dt><dd>The width and height in pixels the display can show. A screen offers <strong className="reading-second">1600 × 1200</strong> pixels.</dd></div>
          </dl>
          <p>When the photo fills this screen, each image pixel can cover a 2 × 2 block of screen pixels. Enlarging the photo reveals no new detail.</p>
        </IllustratedSlide>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Estimate uncompressed data size while holding one variable constant. The model samples a scene afresh at each resolution.",
      prompt: "Start at 32 × 16 and 2 bits. Double both dimensions. Ask why storage quadruples. Return to 32 × 16 and double only the colour depth.",
      source: "Coursebook pp.18–20, bitmap quality and size. Original landscape sampled at the chosen resolution and palette size.",
      reference: "Textbook pp. 18–20",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What changes the size of a bitmap?</h2>
          <p>Pixel data in bits = <strong>width × height × colour depth</strong>. Ignore the header and palette.</p>
          <BitmapLab />
          <p className="reading-note">More pixels sharpen edges. More bits per pixel allow smoother changes in sky colour.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Separate the grid, the mapping from colours to codes and the order of storage.",
      prompt: "Give two minutes for writing. Ask students to underline the point in their answer that explains how the decoder locates each pixel.",
      source: "9618/12 M/J 2024 Q2(d)(i), question paper and published mark scheme.",
      reference: "9618/12 M/J 2024 · Q2(d)(i)",
      content: (
        <article className="reading-slide">
          <h2>Sending a picture to a VR headset</h2>
          <p>A computer sends a video to a headset. Each frame is a bitmap.</p>
          <p className="reading-question"><b>Describe</b> how the data for a bitmapped image is encoded. <strong>[3]</strong></p>
          <Reveal id="headset" visible={revealed.has("headset")} onToggle={toggleReveal}>
            <ol>
              <li>The image consists of <strong>pixels</strong>, each with one colour.</li>
              <li>Each colour has a unique <strong>binary code</strong>.</li>
              <li>The computer stores the colour code of each pixel <strong className="reading-second">in sequence</strong>, for example row by row.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Connect character encoding, uncompressed file size and the effect of changing colour depth.",
      prompt: "Ask which information is stored once per image and which information is repeated for every pixel.",
      source: "Original practice based on syllabus 1.1–1.2 and Coursebook pp.14–20.",
      reference: "Original practice",
      content: (
        <article className="reading-slide">
          <h2>One letter, two files</h2>
          <p>One file stores A as an ASCII character in one byte. Another stores its shape as an <strong>8 × 8 bitmap</strong> using 1 for blue and 0 for white.</p>
          <ol>
            <li>What does 0100 0001 mean in each file?</li>
            <li>How many bytes are needed for the bitmap’s pixel data?</li>
            <li>What changes if each pixel uses two bits?</li>
          </ol>
          <Reveal id="two-files" visible={revealed.has("two-files")} onToggle={toggleReveal} label="answers">
            <p>ASCII code 65 gives <strong>A</strong>. As pixels, the byte gives one row with blue in positions 2 and 8. The grid uses 64 bits or <strong>8 bytes</strong>. Two bits per pixel allow four colours and double the data to <strong className="reading-second">16 bytes</strong>.</p>
          </Reveal>
          <p className="reading-note">Homework 04 · 22 core marks · 8 optional marks</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Distinguish Unicode code points from a specific encoding. No UTF-8 conversion procedure is required for syllabus 1.1.",
      prompt: "Ask why the ASCII byte for A still works in UTF-8. Count the bytes for the three characters together.",
      source: "Coursebook p.16, UTF-8 context. Examples use hexadecimal bytes.",
      reference: "Textbook p. 16",
      content: (
        <article className="reading-slide">
          <h2>How many bytes does a character need?</h2>
          <p><strong>Unicode</strong> identifies characters. <strong className="reading-second">UTF-8</strong> stores each code point in one to four bytes and preserves the ASCII codes.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Character</th><th scope="col">Code point</th><th scope="col">UTF-8 bytes in hex</th></tr></thead>
            <tbody>
              <tr><th scope="row">A</th><td>U+0041</td><td>41</td></tr>
              <tr><th scope="row">é</th><td>U+00E9</td><td>C3 A9</td></tr>
              <tr><th scope="row">中</th><td>U+4E2D</td><td>E4 B8 AD</td></tr>
            </tbody>
          </table>
          <p className="reading-note">UTF-8 byte patterns are textbook context. The 2027–2029 syllabus focuses on how a character set represents text.</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Use sequential character codes to explain how text is represented without memorising codes.",
      prompt: "Ask which pair of letters looks similar but needs different codes. Emphasise that case matters.",
      source: "9618/13 M/J 2024 Q1(d)(ii), question paper and published mark scheme.",
      reference: "9618/13 M/J 2024 · Q1(d)(ii)",
      content: (
        <article className="reading-slide">
          <h2>What does a character set tell us?</h2>
          <p className="reading-question"><b>Explain</b> how the word ‘Clock’ is represented by a character set. <strong>[2]</strong></p>
          <Reveal id="clock" visible={revealed.has("clock")} onToggle={toggleReveal}>
            <ol>
              <li>Each character has a <strong>unique binary code</strong>. Upper-case C and lower-case c have different codes.</li>
              <li>The computer stores the five codes <strong className="reading-second">in order</strong>, from C through to k.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Convert physical dimensions to pixels before calculating the storage required for 24-bit RGB.",
      prompt: "Ask students to label every step with its unit. Divide by 1024 only after converting the data into bytes.",
      source: "Coursebook pp.19–20, Worked Example 1.04. Uncompressed pixel data only.",
      reference: "Textbook pp. 19–20",
      content: (
        <article className="reading-slide">
          <h2>How large is the image for a print?</h2>
          <p>A 5 × 3 inch print needs 72 pixels per inch in each direction. Red, green and blue each use 8 bits per pixel.</p>
          <p className="reading-question">Estimate the uncompressed pixel data in <b>KiB</b>. Ignore the header.</p>
          <Reveal id="print" visible={revealed.has("print")} onToggle={toggleReveal} label="working">
            <ol>
              <li>Width = 5 × 72 = 360 pixels. Height = 3 × 72 = 216 pixels.</li>
              <li>360 × 216 = 77,760 pixels.</li>
              <li>24 bits per pixel gives 3 bytes per pixel. 77,760 × 3 = 233,280 bytes.</li>
              <li>233,280 ÷ 1024 ≈ <strong className="reading-second">227.8 KiB</strong>.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="04"
      title="Character Data & Bitmap Graphics"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 1.1 · SYLLABUS 1.2"
      sourceLabel="TEXTBOOK 1.04-1.05 · pp.14-20"
      instructions="No code-table memorisation is required. Use every supplied value, show binary conversions and write linked explanations using pixel, resolution, colour depth and file header. Answers remain inline for teaching and printing."
      sections={homeworkSections}
      challenge={{
        id: "l4-challenge",
        prompt: <p>A bitmap uses 3 bits per pixel. Explain why exactly 7 colours can be used while one bit pattern remains unused.</p>,
        answer: (
          <MarkPoints>
            <li>Three bits give 2³ = <strong>8 possible codes</strong>.</li>
            <li>A palette may assign seven codes to colours and leave one code unused; colour depth states capacity, not a requirement to use every colour.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="04"
      minimal defaultCoreOnly
      textbookHref="../textbook/lesson-04/"
      textbookLabel="Textbook · pp.14–20"
      chapterNoteHref="../notes/chapters/#as-1"
      chapterNoteLabel="Chapter 1 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-1"
      sourceSummary="Cambridge 9618 (2027–2029) · Syllabus 1.1 p.14 for character data · Syllabus 1.2 p.15 for bitmaps · Coursebook 1.04–1.05, pp.14–20 · Chapter 1 ZNotes."
      sourceDetail="Table 1.09, Figure 1.06 and Worked Example 1.04 support the examples. Paper 1 practice uses 9618/12 M/J 2024 Q2(d)(i), 9618/13 M/J 2024 Q1(d)(ii) and their published mark schemes. Homework combines an adaptation of 9618/13 O/N 2025 Q1(b) with original exercises. UTF-8 byte patterns are optional textbook context."
    />
  );
}
