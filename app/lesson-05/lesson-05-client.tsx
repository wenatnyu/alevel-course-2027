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

function PlayButtonDrawing() {
  const [radius, setRadius] = useState(40);
  const [teal, setTeal] = useState(false);
  return (
    <figure className="media05-drawing">
      <svg viewBox="0 0 120 120" role="img" aria-label={`White play triangle inside a ${teal ? "teal" : "blue"} circle with radius ${radius}.`}>
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${10 + i * 10} 10v100M10 ${10 + i * 10}h100`} stroke="var(--hairline)" strokeWidth=".4" />
        ))}
        <g transform="translate(10 10)">
          <circle cx="50" cy="50" r={radius} fill={teal ? "var(--teal)" : "var(--accent)"} />
          <polygon points="40,30 72,50 40,70" fill="white" />
        </g>
      </svg>
      <figcaption>
        <ol aria-live="polite">
          <li><strong>Circle</strong> with centre (50, 50), radius <strong>{radius}</strong> and a <strong className={teal ? "reading-second" : ""}>{teal ? "teal" : "blue"}</strong> fill.</li>
          <li><strong>Triangle</strong> with corners at (40, 30), (72, 50) and (40, 70), filled white.</li>
        </ol>
        <div className="media05-actions">
          <button type="button" onClick={() => setRadius(radius === 40 ? 25 : 40)}>{radius === 40 ? "Shrink" : "Enlarge"} circle</button>
          <button type="button" onClick={() => setTeal(!teal)}>Change fill</button>
        </div>
      </figcaption>
    </figure>
  );
}

// Sample the same shapes at the centre of each pixel in a 16 × 16 grid.
function EnlargedIcons() {
  return (
    <figure className="media05-zoom" aria-label="The same play icon enlarged from a drawing list and from a 16 by 16 bitmap.">
      <div>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="40" fill="var(--accent)" />
          <polygon points="40,30 72,50 40,70" fill="white" />
        </svg>
        <strong>Vector</strong>
      </div>
      <div>
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          {Array.from({ length: 16 * 16 }, (_, i) => {
            const x = ((i % 16) + 0.5) * 100 / 16;
            const y = (Math.floor(i / 16) + 0.5) * 100 / 16;
            const inCircle = Math.hypot(x - 50, y - 50) <= 40;
            const inTriangle = x >= 40 && x <= 72 - Math.abs(y - 50) * 1.6;
            return inCircle && !inTriangle
              ? <rect key={i} x={i % 16} y={Math.floor(i / 16)} width="1" height="1" fill="var(--teal)" />
              : null;
          })}
        </svg>
        <strong className="reading-second">16 × 16 bitmap</strong>
      </div>
    </figure>
  );
}

// One millisecond. Sample times include the start and exclude the next interval.
function amplitude(t: number) {
  return 0.5 + 0.31 * Math.sin(4 * Math.PI * t + 0.4) + 0.16 * Math.sin(6 * Math.PI * t - 0.9);
}

const wavePoints = Array.from({ length: 401 }, (_, i) =>
  `${i},${120 - 112 * amplitude(i / 400)}`
).join(" ");

function SamplingPlot({ mode }: { mode: "rate" | "resolution" }) {
  const [increased, setIncreased] = useState(false);
  const measuring = mode === "rate";
  const rate = measuring && increased ? 16 : 8;
  const bits = increased ? 3 : 2;
  const levels = 2 ** bits;
  const samples = Array.from({ length: rate }, (_, i) => {
    const value = amplitude(i / rate);
    const level = Math.round(value * (levels - 1));
    return { x: 400 * i / rate, y: 120 - value * 112, rounded: 120 - level * 112 / (levels - 1), code: level.toString(2).padStart(bits, "0") };
  });

  return (
    <figure className="media05-wave">
      <div className="media05-key">
        <strong>Analogue signal</strong>
        <strong className="reading-second">{measuring ? "Measured amplitudes" : "Stored levels"}</strong>
      </div>
      <svg viewBox="-7 0 414 128" role="img" aria-label={measuring
        ? `${rate} evenly spaced measurements in one millisecond. Height represents amplitude.`
        : `Eight measurements rounded to the nearest of ${levels} levels. Vertical gaps show rounding errors.`}>
        {Array.from({ length: measuring ? 1 : levels }, (_, index) => {
          const y = measuring ? 64 : 120 - 112 * index / (levels - 1);
          return <line key={index} x1="0" y1={y} x2="400" y2={y} stroke="#bdc6d6" strokeWidth=".8" />;
        })}
        <polyline points={wavePoints} fill="none" stroke="var(--accent)" strokeWidth="2" />
        {samples.map(({ x, y, rounded }) => (
          <g key={x}>
            <line x1={x} x2={x} y1={measuring ? 120 : y} y2={measuring ? y : rounded}
              stroke={measuring ? "var(--teal)" : "var(--warm)"} strokeWidth={measuring ? 1 : 2} strokeDasharray={measuring ? "3 2" : undefined} />
            <circle cx={x} cy={measuring ? y : rounded} r="3.7" fill="var(--teal)" stroke="white" />
          </g>
        ))}
      </svg>
      <figcaption>
        <p aria-live="polite">{measuring
          ? <><strong>{rate},000 Hz</strong> · {rate} samples in 1 ms · {1000 / rate} µs apart</>
          : <><strong>{bits} bits</strong> · {levels} levels <code>{samples.map(({ code }) => code).join(" ")}</code></>}
        </p>
        <button type="button" onClick={() => setIncreased(!increased)}>
          {measuring ? `Try ${increased ? "8,000" : "16,000"} Hz` : `Try ${increased ? 2 : 3} bits`}
        </button>
      </figcaption>
    </figure>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Vector graphics",
    subtitle: "Drawing objects and properties · slides 02–03",
    marks: 10,
    questions: [
      {
        id: "l5-1",
        marks: 3,
        lines: 4,
        prompt: <><b>Describe how a vector graphic is encoded.</b><p>Use the terms drawing list, drawing object and property.</p></>,
        answer: (
          <MarkPoints note="1 mark per required term used correctly">
            <li>A vector file stores a <strong>drawing list</strong> of <strong>drawing objects</strong>.</li>
            <li>Each object is defined by <strong>properties</strong>, such as its coordinates, size, line style and fill colour.</li>
            <li>Software follows the list to redraw the image.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l5-2",
        marks: 3,
        lines: 4,
        prompt: <><b>A simple icon contains a blue circle above a black vertical line.</b><p>Give three suitable items of data that its drawing list could store.</p></>,
        answer: (
          <MarkPoints note="Any three relevant properties · 1 mark each">
            <li>Circle centre coordinates</li>
            <li>Circle radius</li>
            <li>Blue circle fill</li>
            <li>Line start and end coordinates</li>
            <li>Line thickness</li>
            <li>Black stroke colour</li>
          </MarkPoints>
        ),
      },
      {
        id: "l5-3",
        marks: 4,
        lines: 4,
        prompt: <><b>Choose a suitable representation for each task and justify your choice.</b><p>(a) A company logo must be printed on both a pen and a billboard. [2]</p><p>(b) A detailed photograph of a forest is placed on a webpage. [2]</p></>,
        answer: (
          <MarkPoints note="Each part earns 1 mark for the choice and 1 for a linked reason.">
            <li><b>(a) Vector:</b> the objects can be redrawn at different sizes without pixelation, so edges remain smooth.</li>
            <li><b>(b) Bitmap:</b> a photograph contains many irregular colour and tonal variations that are naturally recorded as a pixel grid.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Bitmap file-size calculations",
    subtitle: "Raw data and units · slides 04–05 and extensions 11–12",
    marks: 10,
    questions: [
      {
        id: "l5-4",
        marks: 3,
        lines: 4,
        prompt: <><b>Estimate the raw pixel data for a 1366 × 768 bitmap using 24 bits per pixel.</b><p>Give the result in bits, bytes and MiB.</p></>,
        answer: (
          <MarkPoints>
            <li>1366 × 768 × 24 = <strong>25,178,112 bits</strong>. <em>[1]</em></li>
            <li>25,178,112 ÷ 8 = <strong>3,147,264 bytes</strong>. <em>[1]</em></li>
            <li>3,147,264 ÷ 1,024² ≈ <strong>3.00 MiB</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l5-5",
        marks: 4,
        lines: 4,
        prompt: <><b>A 5 inch × 3 inch image is rendered at 72 pixels per inch and uses 24 bits per pixel.</b><p>Calculate the raw pixel data in bytes and KiB.</p></>,
        answer: (
          <MarkPoints>
            <li>Pixel dimensions: 5 × 72 = <strong>360</strong> and 3 × 72 = <strong>216</strong>. <em>[1]</em></li>
            <li>The image has 360 × 216 = 77,760 pixels. <em>[1]</em></li>
            <li>At 24 bits = 3 bytes per pixel: 77,760 × 3 = <strong>233,280 bytes</strong>. <em>[1]</em></li>
            <li>233,280 ÷ 1,024 = <strong>227.8125 KiB ≈ 227.8 KiB</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l5-6",
        marks: 3,
        lines: 4,
        prompt: <><b>A bitmap&apos;s width and height are both doubled, while its colour depth changes from 8 to 24 bits per pixel.</b><p>State the raw-size multiplier and explain why a real file may not equal the calculated value.</p></>,
        answer: (
          <MarkPoints>
            <li>Doubling both dimensions gives <strong>four times as many pixels</strong>. <em>[1]</em></li>
            <li>Changing from 8 to 24 bits per pixel triples the colour depth. Raw pixel data increases by <strong>4 × 3 = 12 times</strong>. <em>[1]</em></li>
            <li>A real file also stores a header and metadata. This calculation estimates the pixel data alone. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Digital sound",
    subtitle: "Sampling and accuracy · slides 06–09 and extension 13",
    marks: 10,
    questions: [
      {
        id: "l5-7",
        marks: 2,
        lines: 3,
        prompt: <><b>Distinguish analogue data from digital data.</b></>,
        answer: (
          <MarkPoints>
            <li><strong>Analogue data</strong> can vary continuously across a range. <em>[1]</em></li>
            <li><strong>Digital data</strong> uses discrete values represented in binary. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l5-8",
        marks: 2,
        lines: 4,
        prompt: <><b>Explain sampling rate and sampling resolution.</b><p>For each term, state what is measured or controlled.</p></>,
        answer: (
          <MarkPoints>
            <li><strong>Sampling rate</strong> is the number of amplitude samples taken per second. <em>[1]</em></li>
            <li><strong>Sampling resolution</strong> is the number of bits used to store each sample. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l5-9",
        marks: 4,
        lines: 4,
        prompt: <><Mark>PAST PAPER · ADAPTED</Mark><p><b>Explain why increasing sampling rate and sampling resolution improves the precision of a sound recording.</b></p><p className="question-source">Adapted from 9618/13 M/J 2023 Q3(c)(ii). [4]</p></>,
        answer: (
          <MarkPoints note="Max 2 for rate · max 2 for resolution">
            <li>A higher <strong>sampling rate</strong> records the wave more often, leaving smaller time gaps so the digital waveform follows the analogue waveform more closely.</li>
            <li>A higher <strong>sampling resolution</strong> uses more bits and therefore more amplitude levels, so each stored amplitude is closer to the original and quantisation error is reduced.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l5-10",
        marks: 2,
        lines: 4,
        prompt: <><Mark>DERIVED EXAM PRACTICE</Mark> <b>A 20-second mono recording is sampled at 8,000 Hz using 8 bits per sample.</b><p>Calculate its uncompressed size in bytes.</p><p className="question-source">Extension · Sound file size calculation</p></>,
        answer: (
          <MarkPoints note="Extension practice. The syllabus covers the effects of sample rate and resolution, without specifying this file-size calculation.">
            <li>8,000 × 20 × 8 = 1,280,000 bits. <em>[1]</em></li>
            <li>Divide by 8 to obtain <strong>160,000 bytes</strong>. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson05Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Use a podcast page to connect the three kinds of data in this lesson.",
      prompt: "Point to the play button, cover photograph and recording. What would a computer need to store for each?",
      source: "Cambridge 9618 syllabus 2027–2029, section 1.2, p.15. Coursebook 1.05–1.06, pp.17–21.",
      reference: "Textbook pp. 17–21",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Vector graphics and digital sound</h1>
          <p>How does a podcast app store a play button, a photo and a voice?</p>
          <SyllabusExtract lesson="05" width={1040} height={520} />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 07", core: true,
      focus: "Link each drawing object to its own properties and to the order of the drawing list.",
      prompt: "Each grid square is 10 units. Start at the top left. Ask which coordinates will change when you shrink the circle. Then ask what would happen if you drew the circle last.",
      source: "Coursebook 1.05, p.17. Original icon based on Task 1.05.",
      reference: "Textbook p. 17 · Task 1.05",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What draws the play button?</h2>
          <p>A vector file stores a <strong>drawing list</strong>. Each instruction describes a <strong>drawing object</strong> and its <strong>properties</strong>, such as position, size and fill colour.</p>
          <PlayButtonDrawing />
          <p className="reading-note">The software draws the objects in order. What would you see if it drew the circle last?</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 11", core: true,
      focus: "Explain the edge of each enlarged icon in terms of the stored data.",
      prompt: "Trace the diagonal of each triangle. Ask why a camera would have difficulty describing a face with a short list of shapes.",
      source: "Coursebook pp.17–20, Figure 1.06 and image selection. The bitmap uses nearest-neighbour enlargement.",
      reference: "Textbook pp. 17–20",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which image will scale cleanly?</h2>
          <EnlargedIcons />
          <table className="reading-comparison">
            <thead><tr><th scope="col">Feature</th><th scope="col">Vector graphic</th><th scope="col">Bitmap image</th></tr></thead>
            <tbody>
              <tr><th scope="row">Enlargement</th><td>Software redraws each shape with smooth edges at the new size.</td><td>Enlarging a fixed grid of pixels can reveal jagged edges.</td></tr>
              <tr><th scope="row">Best use</th><td>A logo that needs to fit a phone screen and a poster.</td><td>A photograph with fine variations in texture and colour.</td></tr>
            </tbody>
          </table>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 15", core: true,
      focus: "Connect image resolution and colour depth to the number of bits stored.",
      prompt: "Ask where the factor of 24 comes from. Double the width and height together and ask how the pixel count changes.",
      source: "Coursebook 1.05, pp.18–20, laptop screen example and file header.",
      reference: "Textbook pp. 18–20",
      content: (
        <article className="reading-slide">
          <h2>How much space does the photo need?</h2>
          <p>For an uncompressed bitmap, multiply <strong>width × height in pixels</strong> by the <strong className="reading-second">colour depth in bits per pixel</strong>.</p>
          <dl className="reading-list">
            <div><dt>Pixels</dt><dd>1,366 × 768 = 1,049,088 pixels</dd></div>
            <div><dt>Colour</dt><dd>8 bits each for red, green and blue give 24 bits per pixel.</dd></div>
            <div><dt>Raw data</dt><dd>1,049,088 × 24 = 25,178,112 bits</dd></div>
            <div><dt>Bytes</dt><dd>25,178,112 ÷ 8 = 3,147,264 bytes ≈ <strong className="reading-second">3 MiB</strong></dd></div>
          </dl>
          <p className="reading-note">The file header adds information such as image dimensions and colour depth.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Practise the unit changes separately and keep the raw data distinct from the complete file.",
      prompt: "Allow two minutes before revealing. Ask students to explain why 614.4 kB and 600 KiB describe the same data.",
      source: "Coursebook Chapter 1 exam-style Q2, p.24. Bitmap method on pp.19–20.",
      reference: "Textbook p. 24 · Q2",
      content: (
        <article className="reading-slide">
          <h2>A smaller cover image</h2>
          <p>A podcast app uses a 640 × 480 bitmap with a colour depth of 16 bits per pixel.</p>
          <p className="reading-question"><b>Estimate the size</b> of the uncompressed pixel data in KiB. Show your working.</p>
          <Reveal id="cover" visible={revealed.has("cover")} onToggle={toggleReveal} label="working">
            <ol>
              <li>640 × 480 × 16 = <strong>4,915,200 bits</strong></li>
              <li>4,915,200 ÷ 8 = <strong>614,400 bytes</strong></li>
              <li>614,400 ÷ 1,024 = <strong className="reading-second">600 KiB</strong></li>
            </ol>
            <p className="reading-note">For decimal kB, divide the bytes by 1,000. For MiB, divide the bytes by 1,024 twice.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Trace the microphone signal through an analogue-to-digital converter.",
      prompt: "Ask students to count from 000 to 111. Which code would the converter store for a measurement closest to level 5?",
      source: "Coursebook 1.06, pp.20–21, Figure 1.07. The example numbers the levels from 0 to 7.",
      reference: "Textbook pp. 20–21",
      content: (
        <article className="reading-slide">
          <h2>From a voice to binary data</h2>
          <p>A microphone produces an <strong>analogue signal</strong>. Its amplitude varies continuously. An analogue-to-digital converter (ADC) turns the signal into <strong className="reading-second">digital data</strong>.</p>
          <dl className="reading-list">
            <div><dt>Sample</dt><dd>Measure the signal’s amplitude at regular time intervals.</dd></div>
            <div><dt>Quantise</dt><dd>Round each measurement to the nearest available level.</dd></div>
            <div><dt>Encode</dt><dd>Store the binary code for that level.</dd></div>
          </dl>
          <p>With 3 bits, the ADC can choose from 8 levels. It records level 5 as <strong className="reading-second">101</strong>.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Isolate sampling rate. The dots show amplitudes before rounding.",
      prompt: "Follow the blue line from left to right. Double the rate and look for a peak between two of the first measurements. The graph still spans one millisecond.",
      source: "Coursebook p.21, Figure 1.07. Original illustration of evenly spaced samples.",
      reference: "Textbook p. 21",
      content: (
        <article className="reading-slide media05-sampling">
          <h2>How often do we measure the signal?</h2>
          <p>The <strong>sampling rate</strong> is the number of samples taken each second, measured in hertz (Hz). Time runs from left to right. Height shows amplitude.</p>
          <SamplingPlot key="rate" mode="rate" />
          <p>Doubling the rate halves the time between measurements. This can capture faster changes and doubles the raw data for the same duration and bits per sample.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Change only the number of levels. Link greater precision to more bits per sample.",
      prompt: "Count the horizontal levels from zero at the bottom. Read the first binary code. Switch to three bits and ask which measurements now have a smaller rounding error.",
      source: "Coursebook p.21, Figure 1.07. Uniform quantisation of the same eight samples as on slide 7.",
      reference: "Textbook p. 21",
      content: (
        <article className="reading-slide media05-sampling">
          <h2>How accurately can we store amplitude?</h2>
          <p><strong>Sampling resolution</strong> is the number of bits per sample. Each horizontal line marks a possible amplitude. The ADC chooses the nearest one.</p>
          <SamplingPlot key="resolution" mode="resolution" />
          <p>More bits give more levels, reducing the maximum rounding error. Each sample now takes more space, so the raw file grows.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Develop a separate explanation for each recording setting.",
      prompt: "Ask for two linked points about time and two about amplitude. Then ask which change makes the raw recording larger. Both do.",
      source: "Adapted from Cambridge 9618/13 M/J 2023 Q3(c)(ii). Coursebook p.21.",
      reference: "Adapted from 9618/13 M/J 2023 · Q3(c)(ii)",
      content: (
        <article className="reading-slide">
          <h2>Recording a clearer voice</h2>
          <p className="reading-question"><b>Explain</b> how increasing the sampling rate and sampling resolution can improve the accuracy of a sound recording. <strong>[4]</strong></p>
          <Reveal id="voice" visible={revealed.has("voice")} onToggle={toggleReveal}>
            <ol>
              <li>A higher <strong>sampling rate</strong> gives more measurements each second.</li>
              <li>Shorter intervals capture changes that could fall between samples.</li>
              <li>A higher <strong className="reading-second">sampling resolution</strong> gives more bits per sample and more amplitude levels.</li>
              <li>Closer levels reduce the possible error when rounding the amplitude.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Return to the podcast and check all three representations.",
      prompt: "Ask each student to give one explanation, one number with a unit and one prediction. Use the reveal for self-marking.",
      source: "Original practice for syllabus 1.2. Coursebook pp.17–21.",
      reference: "Textbook pp. 17–21",
      content: (
        <article className="reading-slide">
          <h2>Can you explain the podcast files?</h2>
          <ol>
            <li>Why choose a vector graphic for a play button that appears at several sizes?</li>
            <li>How many raw bytes does a 320 × 200 cover image need at 8 bits per pixel?</li>
            <li>The recording changes from 8 to 16 bits per sample. What happens to accuracy and raw size if all other settings stay the same?</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <ol>
              <li>The software redraws the shapes at each size, keeping the edges smooth.</li>
              <li>320 × 200 × 8 ÷ 8 = <strong>64,000 bytes</strong>.</li>
              <li>More levels allow finer amplitude measurements. The raw data doubles.</li>
            </ol>
          </Reveal>
          <p className="reading-note">Homework 05 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Convert both physical dimensions to pixels before using colour depth.",
      prompt: "Ask which quantity is measured per inch and which is measured per pixel. Students should use 72 twice.",
      source: "Coursebook Worked Example 1.04, pp.19–20.",
      reference: "Textbook pp. 19–20 · Example 1.04",
      content: (
        <article className="reading-slide">
          <h2>Printing a podcast poster</h2>
          <p>A 5 × 3 inch photo uses 72 pixels per inch and 8 bits for each of red, green and blue.</p>
          <p className="reading-question"><b>Calculate</b> the raw pixel data in KiB.</p>
          <Reveal id="print" visible={revealed.has("print")} onToggle={toggleReveal} label="working">
            <ol>
              <li>Width is 5 × 72 = 360 pixels. Height is 3 × 72 = 216 pixels.</li>
              <li>360 × 216 = <strong>77,760 pixels</strong>.</li>
              <li>Each pixel uses 24 bits, or 3 bytes. 77,760 × 3 = 233,280 bytes.</li>
              <li>233,280 ÷ 1,024 ≈ <strong className="reading-second">227.8 KiB</strong>.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Separate image resolution from colour depth. Assume the camera can capture extra detail.",
      prompt: "Ask students to predict both multipliers before calculating the combined change.",
      source: "Original comparison based on Coursebook pp.18–20 and syllabus 1.2.",
      reference: "Textbook pp. 18–20",
      content: (
        <article className="reading-slide">
          <h2>Changing two camera settings</h2>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Setting</th><th scope="col">Original</th><th scope="col">New</th></tr></thead>
            <tbody>
              <tr><th scope="row">Resolution</th><td>640 × 480 pixels</td><td>1,280 × 960 pixels</td></tr>
              <tr><th scope="row">Colour depth</th><td>8 bits per pixel</td><td>24 bits per pixel</td></tr>
            </tbody>
          </table>
          <p className="reading-question">How do these changes affect detail, colour and raw file size?</p>
          <Reveal id="camera" visible={revealed.has("camera")} onToggle={toggleReveal} label="explanation">
            <p>Doubling both dimensions gives four times as many pixels to capture fine detail. The camera can record more colours using three times as many bits per pixel. The raw data grows by a factor of <strong>4 × 3 = 12</strong>.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Derive an uncompressed audio size from the number of stored samples.",
      prompt: "Count the samples in one channel first. Ask what changes for stereo and what a file header would add.",
      source: "Derived practice from Coursebook p.21. Syllabus 1.2 specifies the effects of rate and resolution on accuracy and file size.",
      reference: "Textbook p. 21 · Derived practice",
      content: (
        <article className="reading-slide">
          <h2>How large is a ten-second recording?</h2>
          <p>A mono recording uses 8,000 samples per second and 8 bits per sample.</p>
          <dl className="reading-list">
            <div><dt>Samples</dt><dd>8,000 × 10 seconds = 80,000 samples in one channel</dd></div>
            <div><dt>Bits</dt><dd>80,000 × 8 = 640,000 bits</dd></div>
            <div><dt>Bytes</dt><dd>640,000 ÷ 8 = 80,000 bytes</dd></div>
            <div><dt>Stereo</dt><dd>Two channels at these settings need 160,000 bytes.</dd></div>
          </dl>
          <p className="reading-note">This calculation is extra practice. The 2027 syllabus asks how sampling rate and resolution affect accuracy and file size.</p>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="05"
      title="Vector Graphics, Bitmap File Size & Digital Sound"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 1.2"
      sourceLabel="TEXTBOOK 1.05-1.06 · pp.17-21"
      instructions="Show every formula and unit conversion. For justification questions, link a representation feature to the stated task. For sound, use sampling rate and sampling resolution precisely. Answers remain inline for teaching and printing."
      sections={homeworkSections}
      challenge={{
        id: "l5-challenge",
        prompt: <p><Mark>DERIVED EXAM PRACTICE</Mark> A 30-second stereo recording is sampled at 44,100 Hz using 16 bits per sample per channel. Estimate its uncompressed size in MiB.</p>,
        answer: (
          <MarkPoints>
            <li>44,100 × 30 × 16 × 2 = 42,336,000 bits.</li>
            <li>Divide by 8 = 5,292,000 bytes</li>
            <li>Divide by 1,024² = <strong>about 5.05 MiB</strong>.</li>
            <li>Stereo uses two channels.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="05"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-05/"
      textbookLabel="Coursebook reading · pp.17–21"
      chapterNoteHref="../notes/chapters/#as-1"
      chapterNoteLabel="Chapter 1 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-1"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 1.2, p.15 · Coursebook 1.05–1.06, pp.17–21 · Chapter 1 ZNotes."
      sourceDetail="The examples draw on Task 1.05, Worked Example 1.04, Figure 1.07 and Chapter 1 exam-style Q2 on p.24. The sound question adapts 9618/13 M/J 2023 Q3(c)(ii). Related practice includes 9618/11 O/N 2023 Q1(a) and 9618/12 M/J 2024 Q2(d). Sound-size arithmetic is additional practice."
    />
  );
}
