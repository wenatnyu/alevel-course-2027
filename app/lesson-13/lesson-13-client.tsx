"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { DeviceChoices, DeviceFigure, DevicePath } from "../_components/device-illustrations";
import "../_components/reading.css";
import "../_components/device-illustrations.css";

const diskStages = [
  "One or more magnetic platters spin on a spindle. An actuator moves the head to a track. Rotation brings the required sector under the head.",
  "Current in the write head produces a magnetic field. It sets the magnetisation of small regions on the surface to encode the data.",
  "The read head senses changes in the magnetic field as the platter turns. It produces an electrical signal that the controller decodes as data.",
];

function DiskHead() {
  const [step, setStep] = useState(0);
  return (
    <DeviceFigure subject="disk" highlight={step === 0 ? [390, 126, 30, 22] : [190, 107, 17, 16]}>
      <DeviceChoices label="Hard disk operation" options={["Locate", "Write", "Read"]} value={step} onSelect={setStep} />
      <p aria-live="polite">{diskStages[step]}</p>
      <p className="reading-note">Fig. 3.02 · {step === 0 ? "The ring marks a block on a track." : "The ring marks the head above the platter."}</p>
    </DeviceFigure>
  );
}

const printing = [
  "A roller gives the rotating photoreceptor drum a uniform electrostatic charge.",
  "A laser scans across the drum and discharges selected points. The remaining charge pattern represents the page.",
  "Charged toner particles stick to the exposed areas on the drum in this printer.",
  "An opposite charge behind the paper attracts the toner from the drum onto the sheet.",
  "Heated rollers press and melt the toner onto the paper. The printer cleans and discharges the drum for reuse.",
];

// Centre and radii in pixels relative to the cropped Figure 3.05.
const printerParts = [
  [235, 201, 41, 42], // drum
  [357, 120, 41, 21], // laser
  [169, 179, 37, 34], // hopper
  [237, 238, 42, 22], // transfer to the paper
  [117, 233, 26, 36], // fuser
] as const;

function LaserPrinter() {
  const [step, setStep] = useState(0);
  return (
    <DeviceFigure subject="printer" highlight={printerParts[step]}>
      <DeviceChoices label="Laser printer stages" options={["1 Charge", "2 Expose", "3 Apply toner", "4 Transfer", "5 Fuse"]} value={step} onSelect={setStep} />
      <p aria-live="polite">{printing[step]}</p>
      <p className="reading-note">Fig. 3.05 · Follow the green arrows from the paper tray to the exit.</p>
    </DeviceFigure>
  );
}

function OpticalDrive() {
  const [mode, setMode] = useState(0);
  return (
    <>
      <DeviceChoices label="Optical disc operation" options={["Read a pressed disc", "Write a rewritable disc"]} value={mode} onSelect={setMode} />
      <DevicePath stages={mode
        ? [["Laser pulses", "Heat the recording layer"], ["Alloy", "Changes structure"], ["Written marks", "Reflect light differently"]]
        : [["Low-power laser", "Follows the spiral track"], ["Pits and lands", "Vary reflected intensity"], ["Photodiode", "Converts light to a signal"]]} />
      <p aria-live="polite">{mode
        ? <>Different heating and cooling patterns switch the alloy between <strong>crystalline</strong> and <strong>amorphous</strong> states. A low-power beam can read the resulting pattern.</>
        : <>As the disc spins, the detector senses changes in reflected light. The drive decodes the <strong>pattern of transitions</strong> as data.</>}</p>
    </>
  );
}

function TouchMenu() {
  const [choice, setChoice] = useState(0);
  const names = ["Tea", "Coffee", "Water"];
  return (
    <>
      <DeviceChoices label="Choose an item on the example menu" value={choice} onSelect={setChoice}
        options={names.map((name, i) => name + " · x = " + (i * 100 + 50))} />
      <p aria-live="polite">The controller reports <strong>({choice * 100 + 50}, 40)</strong>. In this menu row, x from {choice * 100} to {choice * 100 + 99} selects <strong className="reading-second">{names[choice]}</strong>.</p>
      <p className="reading-note">Each button simulates a tap at the centre of a 100 × 80 pixel region.</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Printing and audio",
    subtitle: "Write each physical conversion in the correct order",
    marks: 10,
    questions: [
      {
        id: "l13-1",
        marks: 4,
        lines: 5,
        prompt: <><b>Describe four stages in the principal operation of a laser printer.</b></>,
        answer: <p>The printer gives the drum an electrostatic charge. A laser discharges selected points to form the page image. Charged toner sticks to that pattern. Toner transfers to oppositely charged paper. Heated pressure rollers fuse it to the paper. The drum is cleaned and reset. <em>[1 each, max 4]</em></p>,
      },
      {
        id: "l13-2",
        marks: 3,
        lines: 4,
        prompt: <><b>Describe the principal operation of a 3D printer.</b></>,
        answer: <p>Software slices a CAD model into layers. The printer creates one cross-section at a time using an additive process, then repeats at successive heights until the object is complete. A nozzle may deposit heated material, or a UV light may cure resin. <em>[Any three distinct points]</em></p>,
      },
      {
        id: "l13-3",
        marks: 3,
        lines: 4,
        prompt: <><b>Explain how a microphone inputs sound and a speaker outputs sound.</b></>,
        answer: <p>A microphone diaphragm vibrates and a transducer creates an analogue electrical signal, which an ADC samples into digital data. For output, a DAC creates an analogue signal. Current in the speaker coil moves a cone/diaphragm, producing sound waves. <em>[Input conversion, ADC, output conversion]</em></p>,
      },
    ],
  },
  {
    code: "B",
    title: "Secondary storage operation",
    subtitle: "Magnetic, optical and solid-state mechanisms",
    marks: 10,
    questions: [
      {
        id: "l13-4",
        marks: 4,
        lines: 4,
        prompt: <><p><b>Fill in the four blanks about a magnetic hard disk drive.</b></p><p>The ____ rotate on a ____. An arm moves the ____ across the surface. As the head reads, changes in the ____ affect an electric current.</p><p className="question-source">Adapted from 9618/11 M/J 2025 Q6(a)(i). [4]</p></>,
        answer: <p>The <strong>platters</strong> rotate on a <strong>spindle</strong>. An actuator positions a <strong>read/write head</strong>. As it reads, changes in the <strong>magnetic field</strong> affect the current. <em>[1 each]</em></p>,
      },
      {
        id: "l13-5",
        marks: 3,
        lines: 4,
        prompt: <><b>Describe how data is read from a pressed optical disc.</b></>,
        answer: <p>The disc spins while a low-power laser follows a spiral track. The pattern of pits and lands changes the intensity of reflected light. A photodiode detects the reflection changes and the electronics decode them as stored bits. <em>[1 laser/track, 1 reflection, 1 interpretation]</em></p>,
      },
      {
        id: "l13-6",
        marks: 3,
        lines: 4,
        prompt: <><b>Describe how a flash-memory cell stores and reads a bit.</b></>,
        answer: <p>An electrical voltage moves electrons onto or off an insulated floating gate. Trapped charge changes the transistor’s threshold/conduction and remains without power. The controller applies a voltage, senses the current/threshold and interprets the state as data. <em>[1 charge, 1 non-volatile effect, 1 read]</em></p>,
      },
    ],
  },
  {
    code: "C",
    title: "Touch and virtual reality",
    subtitle: "Connect sensing to coordinates and display updates",
    marks: 10,
    questions: [
      {
        id: "l13-7",
        marks: 4,
        lines: 5,
        prompt: <><p><b>Describe how a touchscreen detects a touch and uses it to select a menu item.</b></p><p className="question-source">Adapted from 9618/12 O/N 2025 Q8(b)(i). [4]</p></>,
        answer: <p>Pressure on a resistive screen brings two conductive layers into contact and completes a circuit. Also accept a finger changing the capacitance in a capacitive grid. The controller calculates the x and y coordinates. The software finds the matching region and adds that item to the order. <em>[Up to 2 for detection, up to 2 for coordinates and selection]</em></p>,
      },
      {
        id: "l13-8",
        marks: 4,
        lines: 4,
        prompt: <><b>Describe four features used in the principal operation of a VR headset.</b></>,
        answer: <p>One or two displays show images through lenses. Separate eye views create depth. Speakers provide spatial/surround sound. Gyroscopes and accelerometers detect head direction and movement. Cameras may track position. The computer updates the rendered viewpoint from the sensor data. <em>[Any four]</em></p>,
      },
      {
        id: "l13-9",
        marks: 2,
        lines: 3,
        prompt: <><b>Choose a suitable device for each task.</b><p>(a) durable portable storage with no moving parts. (b) producing a physical prototype from a CAD model.</p></>,
        answer: <p><b>(a)</b> Flash storage, such as a USB drive or memory card. <b>(b)</b> A 3D printer. <em>[1 each]</em></p>,
      },
    ],
  },
];

export default function Lesson13Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Ask for a mechanism behind a familiar device.",
      prompt: "Choose a hard disk, a printer and a microphone. What physically changes when each works?",
      source: "Syllabus 3.1 p.17. Coursebook 3.04–3.07 pp.55–63.",
      reference: "Textbook pp. 55–63",
      content: (
        <article className="reading-slide reading-cover">
          <h1>How hardware devices work</h1>
          <p>How does a device turn a pattern of bits into sound, a printed page or a solid object?</p>
          <SyllabusExtract lesson="13" width={1467} height={177} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Connect movement, magnetic writing and electrical reading.",
      prompt: "Locate the blue block. Ask what moves the head to a track and what brings a sector under the head.",
      source: "Coursebook Figure 3.02 p.55 and discussion p.56. See 9618/11 M/J 2025 Q6(a)(i).",
      reference: "Textbook pp. 55–56",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a magnetic hard disk work?</h2>
          <p>A hard disk drive (HDD) stores data in concentric <strong>tracks</strong> divided into <strong className="reading-second">sectors</strong>.</p>
          <DiskHead />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Separate reading a pressed track from changing a rewritable layer.",
      prompt: "Ask which operation needs enough energy to change the material. Pits do not each represent a single binary digit.",
      source: "Coursebook pp. 56–57.",
      reference: "Textbook pp. 56–57",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does an optical drive use light?</h2>
          <p>An optical disc reader/writer focuses a laser on a <strong>spiral track</strong> as the disc rotates.</p>
          <OpticalDrive />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Trace charge, retention and sensing in a single-bit floating-gate example.",
      prompt: "Ask what remains after the power is removed and how it changes the result of a read.",
      source: "Coursebook pp.57–58. Floating-gate storage is one example of a flash cell.",
      reference: "Textbook pp. 57–58",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does flash memory keep a bit?</h2>
          <p>Solid-state drives and memory cards use <strong>flash memory</strong>. They have no moving read/write head.</p>
          <dl className="reading-list">
            <div><dt>Program</dt><dd>A voltage moves electrons onto an insulated floating gate in a transistor. The trapped charge remains without power.</dd></div>
            <div><dt>Read</dt><dd>The charge changes the voltage needed to make the transistor conduct. The controller tests for current and decodes the bit.</dd></div>
            <div><dt>Erase</dt><dd>In NAND flash, the controller erases a whole block before reusing its pages. It writes new data a page at a time.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Follow one point on the drum before following the sheet.",
      prompt: "Use the labelled diagram to locate the drum, laser, toner and fuser. Ask when the image becomes permanent.",
      source: "Coursebook p.59, steps 1–9. Figure 3.05, p.60.",
      reference: "Textbook pp. 59–60",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a laser printer put toner on paper?</h2>
          <LaserPrinter />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Explain additive manufacture in the order model, layers and construction.",
      prompt: "Ask what the printer needs before it can make the first layer. The pictured example uses several materials.",
      source: "Coursebook Figure 3.06 p.60 and p.61. See 9618/11 O/N 2025 Q10(a).",
      reference: "Textbook pp. 60–61",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a 3D printer build an object?</h2>
          <DeviceFigure subject="ear">
            <ol>
              <li>Software slices a <strong>computer-aided design (CAD)</strong> model into thin cross-sections.</li>
              <li>The printer forms one layer, for example by depositing material through a nozzle.</li>
              <li>It repeats at each height, bonding new layers to those below. The material sets or cures.</li>
            </ol>
            <p className="reading-note">Fig. 3.06 · A 3D-printed bionic ear</p>
          </DeviceFigure>
          <p>This is <strong className="reading-second">additive manufacturing</strong>. Each layer adds material to the object.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Follow the physical and electrical changes in each direction.",
      prompt: "Ask which part vibrates in each device. Expand the two converter names.",
      source: "Coursebook p. 63.",
      reference: "Textbook p. 63",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does sound enter and leave a computer?</h2>
          <dl className="reading-list">
            <div><dt>Microphone</dt><dd>Sound waves vibrate a diaphragm. In a condenser microphone its movement changes capacitance, producing a varying electrical signal.</dd></div>
            <div><dt>Conversion</dt><dd>An analogue-to-digital converter <strong>(ADC)</strong> samples the input. For playback, a digital-to-analogue converter <strong className="reading-second">(DAC)</strong> reconstructs an analogue signal.</dd></div>
            <div><dt>Speaker</dt><dd>Amplified current passes through a coil in a magnetic field. The moving coil drives a cone back and forth, creating sound waves.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Trace detection, coordinates and the software action.",
      prompt: "Select each menu item. Ask which coordinate changes and what would happen at x = 100.",
      source: "Coursebook p.62. Example adapted from the menu context of 9618/12 O/N 2025 Q8(b)(i).",
      reference: "Textbook pp. 61–62",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a touchscreen select an item?</h2>
          <p>A <strong>resistive</strong> screen detects pressure when two conductive layers touch and complete a circuit. A <strong className="reading-second">capacitive</strong> screen detects a change in capacitance near a finger.</p>
          <p>The controller calculates the touch coordinates. The app checks which menu region contains them.</p>
          <TouchMenu />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 35", core: true,
      focus: "Link the input and output devices in a virtual reality headset.",
      prompt: "Ask which sensor detects rotation, what cameras add and why each eye sees a slightly different view.",
      source: "Coursebook p.59. Tracking and audio details from 9618/12 M/J 2024 Q2(a).",
      reference: "Textbook p. 59",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why does the view change when you turn?</h2>
          <p>A <strong>virtual reality (VR) headset</strong> updates the scene as the wearer moves.</p>
          <dl className="reading-list">
            <div><dt>Track</dt><dd>A gyroscope senses rotation. An accelerometer measures acceleration. Cameras can help track position.</dd></div>
            <div><dt>Render</dt><dd>The computer uses the new head position and orientation to redraw the scene from two slightly different viewpoints.</dd></div>
            <div><dt>Present</dt><dd>Lenses direct a separate view to each eye, creating depth. Speakers provide directional sound.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 40", core: true,
      focus: "Give three distinct stages of the process.",
      prompt: "Accept any three relevant points. A list of suitable materials alone cannot explain the operation.",
      source: "Adapted from 9618/11 O/N 2025 · Q10(a).",
      reference: "Adapted from 9618/11 O/N 2025 · Q10(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How would you describe 3D printing?</h2>
          <p className="reading-question">A workshop prints a replica part. Describe the principal operation of the 3D printer. <strong>[3]</strong></p>
          <Reveal id="model" visible={revealed.has("model")} onToggle={toggleReveal}>
            <ol><li>Software takes a digital 3D model and slices it into layers.</li><li>The printer adds material to form the first cross-section.</li><li>It repeats the process for successive layers until the replica is complete.</li></ol>
          </Reveal>
          <p className="reading-note">Homework 13 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Retrieve the headset components by their functions.",
      prompt: "Award one mark for each gap. A gyroscope measures angular velocity.",
      source: "Adapted from 9618/12 M/J 2024 · Q2(a).",
      reference: "Adapted from 9618/12 M/J 2024 · Q2(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which sensor detects a head turn?</h2>
          <p className="reading-question">Fill the four gaps in this description of a VR headset. <strong>[4]</strong></p>
          <p>One or two ____ show the scene. A ____ detects rotation so the computer can update the viewing ____. Digital ____ can help track position.</p>
          <Reveal id="vr" visible={revealed.has("vr")} onToggle={toggleReveal}><p>Displays · gyroscope · direction · cameras</p></Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Compare the storage mechanism in a pressed disc and a rewritable disc.",
      prompt: "Ask what the read laser detects in both cases.",
      source: "Coursebook application · pp. 56–57.",
      reference: "Textbook application · pp. 56–57",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why can a disc be rewritten?</h2>
          <p className="reading-question">Two discs can be read using light. Why can a writer change the recording on a CD-RW but leave a pressed CD-ROM unchanged?</p>
          <Reveal id="disc" visible={revealed.has("disc")} onToggle={toggleReveal} label="answer">
            <p>A pressed disc has a fixed physical pattern of pits and lands. In a CD-RW the writer heats a special layer to switch its structure and reflectivity. Both drives detect changes in reflected light.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Use the paper path to diagnose a symptom.",
      prompt: "Ask which stages must already have worked if the letters are visible.",
      source: "Coursebook application · pp. 59–60.",
      reference: "Textbook application · pp. 59–60",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which part failed?</h2>
          <p className="reading-question">A laser printer produces readable text, but the toner rubs off. Which component should a technician check first?</p>
          <Reveal id="toner" visible={revealed.has("toner")} onToggle={toggleReveal} label="diagnosis">
            <p>Check the <strong>fuser</strong>. The visible text suggests that the toner reached the paper. The rollers may have failed to apply enough heat or pressure to bond it to the sheet.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="13"
      title="How Hardware Devices Work"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 3.1 · p.17"
      sourceLabel="TEXTBOOK CH.3 · pp.55-63 + PAPER 1"
      instructions="Answer operation questions as ordered processes. Name the physical mechanism and the component causing each change. Past-paper prompts are concise adaptations with the exact session, paper, question and mark allocation shown."
      sections={homeworkSections}
      challenge={{
        id: "l13-challenge",
        prompt: <p>A museum scans an object, stores the model, edits it and prints a replica. Trace the data through one input device, primary memory, secondary storage and a 3D printer.</p>,
        answer: <p>A scanner or camera captures data. The processor works on the model held in RAM. The saved CAD file is retained on secondary storage. Slicing software converts it into layers. The 3D printer builds each layer additively until the replica is complete.</p>,
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="13"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-13/"
      textbookLabel="Textbook pp.55–63"
      chapterNoteHref="../notes/chapters/#as-3"
      chapterNoteLabel="Chapter 3 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-3"
      additionalSourceLinks={[{ href: "../notes/hardware/", label: "Hardware study notes" }]}
      sourceSummary="Official 2027–2029 syllabus 3.1 p.17 · Coursebook Chapter 3 pp.55–63 · Chapter 3 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Coursebook Figures 3.02, 3.05 and 3.06 appear alongside the explanations. Past paper practice includes 9618/11 O/N 2025 Q10(a) [3], 9618/11 M/J 2025 Q6(a)(i) [4], 9618/12 O/N 2025 Q8(b)(i) [4] and 9618/12 M/J 2024 Q2(a) [4]."
    />
  );
}
