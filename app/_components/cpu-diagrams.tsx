"use client";

import { useState } from "react";

function Choices({ label, options, active, choose }: {
  label: string; options: string[]; active: number; choose: (index: number) => void;
}) {
  return (
    <div className="cp-choices" role="group" aria-label={label}>
      <span>{label}</span>
      {options.map((name, i) => <button type="button" key={name} onClick={() => choose(i)} aria-pressed={i === active}>{name}</button>)}
    </div>
  );
}

function Steps({ step, count, select }: { step: number; count: number; select: (n: number) => void }) {
  return (
    <div className="cp-choices">
      <button type="button" disabled={!step} onClick={() => select(step - 1)}>Previous step</button>
      <span>{step + 1} / {count}</span>
      {step < count - 1
        ? <button type="button" onClick={() => select(step + 1)}>Next step</button>
        : <button type="button" onClick={() => select(0)}>Restart</button>}
    </div>
  );
}

// The same memory image is used for instruction fetch and operand read in lessons 17–19.
const program = [
  { address: 240, word: "ADD 80", type: "instruction" },
  { address: 241, word: "END", type: "instruction" },
  { address: 80, word: "7", type: "data value" },
];

export function MemoryRead() {
  const [index, setIndex] = useState(0);
  const { address, word, type } = program[index];
  return (
    <figure className="cp-demo">
      <Choices label="Read address" options={program.map(loc => String(loc.address))} active={index} choose={setIndex} />
      <div className="cp-memory" aria-live="polite">
        <div>
          <strong>CPU</strong>
          <span>MAR <b>{address}</b></span>
          <span>MDR <b>{word}</b></span>
        </div>
        <div className="cp-links">
          <span className="cp-arrow">Address</span>
          <span className="cp-arrow cp-left">Contents</span>
        </div>
        <table aria-label="Main memory">
          <thead><tr><th colSpan={2}>Main memory</th></tr></thead>
          <tbody>{program.map(loc => <tr key={loc.address} aria-current={loc.address === address ? "true" : undefined}>
            <th scope="row">{loc.address}</th><td>{loc.word}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <figcaption>The CPU reads the {type} <strong>{word}</strong> from location <strong>{address}</strong>.</figcaption>
    </figure>
  );
}

const processorPaths = [
  {
    title: "Timing",
    wires: "M65 54V103m-5-6 5 6 5-6",
    text: "The system clock supplies regular pulses. The control unit (CU) uses them to synchronise operations.",
  },
  {
    title: "Control",
    wires: "M162 30H138V116H120m6-5-6 5 6 5M120 141H181m-6-5 6 5-6 5",
    text: "The CU decodes ADD 80 in the current instruction register (CIR). It sends a control signal to select addition.",
  },
  {
    title: "Data",
    wires: "M355 54V79H260V103m-5-6 5 6 5-6M360 119H289m6-5-6 5 6 5M289 145H360m-6-5 6 5-6 5",
    text: "The arithmetic and logic unit (ALU) adds 7 from MDR to 3 from the accumulator (ACC). The result, 10, returns to ACC. The ALU can also perform logic operations such as AND.",
  },
];

export function ProcessorPaths() {
  const [selected, setSelected] = useState(0);
  return (
    <figure className="cp-demo cp-paths">
      <Choices label="Follow a signal" options={processorPaths.map(path => path.title)} active={selected} choose={setSelected} />
      <svg role="img" aria-label="The clock and CIR supply the control unit. It directs the ALU, which reads MDR and ACC and returns its result to ACC." viewBox="0 0 480 168">
        {processorPaths.map(({ title, wires }, index) =>
          <path key={title} d={wires} data-active={index === selected} />)}
        <rect x="10" y="6" width="110" height="48" />
        <rect x="162" y="6" width="95" height="48" />
        <rect x="300" y="6" width="110" height="48" />
        <rect x="10" y="103" width="110" height="54" />
        <rect x="181" y="103" width="108" height="54" />
        <rect x="360" y="103" width="110" height="54" />
        <text x="65" y="37">Clock</text><text x="210" y="37">CIR</text><text x="355" y="37">MDR</text>
        <text x="65" y="137">CU</text><text x="235" y="137">ALU</text><text x="415" y="137">ACC</text>
        <text x="308" y="72">7</text><text x="324" y="112">3</text><text x="324" y="165">10</text>
      </svg>
      <figcaption aria-live="polite">{processorPaths[selected].text}</figcaption>
    </figure>
  );
}

export function IndexExample() {
  const [offset, setOffset] = useState(0);
  const word = [7, 0, 4][offset];
  return (
    <figure className="cp-demo">
      <Choices label="Index register (IX)" options={["0", "1", "2"]} active={offset} choose={setOffset} />
      <div className="cp-index" aria-live="polite">
        <span>Address<strong>80 + {offset} = {80 + offset}</strong></span>
        <span>Memory at {80 + offset}<strong>{word}</strong></span>
        <span>ACC after load<strong>{word}</strong></span>
      </div>
      <figcaption>Changing IX selects a different location. The base address stays at 80.</figcaption>
    </figure>
  );
}

export function BusDiagram() {
  const [mode, setMode] = useState(0);
  const read = mode === 0;
  const interrupt = mode === 2;
  const data = read ? "7" : "10";
  return (
    <figure className="cp-demo">
      <Choices label="Transfer" options={["Read", "Write", "Interrupt"]} active={mode} choose={setMode} />
      <div className="cp-buses" aria-live="polite">
        <strong>CPU</strong><span /><strong>{interrupt ? "Keyboard" : "Memory"}</strong>
        <b>MAR</b>
        <div className={interrupt ? "cp-idle" : "cp-arrow"}>{interrupt ? "Address idle" : "Address bus · 80"}</div>
        <b>{interrupt ? "—" : "80"}</b>
        <b>CU</b>
        <div className={interrupt ? "cp-arrow cp-left" : "cp-arrow"}>Control · {interrupt ? "request" : read ? "read" : "write"}</div>
        <b>{interrupt ? "Key ready" : "Controller"}</b>
        <b>MDR</b>
        <div className={interrupt ? "cp-idle" : read ? "cp-arrow cp-left" : "cp-arrow"}>{interrupt ? "Data idle" : "Data bus · " + data}</div>
        <b>{interrupt ? "—" : data}</b>
      </div>
      <figcaption>{interrupt ? "The device requests attention. The key data will be read later."
        : read ? "The CPU selects address 80. Memory returns 7 to the MDR."
        : "The CPU sends 10 from the MDR to location 80, replacing 7."}</figcaption>
    </figure>
  );
}

export function WidthExample() {
  const [address, setAddress] = useState(0);
  const [data, setData] = useState(1);
  const addressBits = [8, 12, 16][address];
  const width = [8, 16, 32, 64][data];
  return (
    <figure className="cp-demo cp-width">
      <Choices label="Address bus" options={["8 bits", "12 bits", "16 bits"]} active={address} choose={setAddress} />
      <p aria-live="polite">2<sup>{addressBits}</sup> = <strong>{(2 ** addressBits).toLocaleString("en-US")} locations</strong></p>
      <Choices label="Data bus" options={["8 bits", "16 bits", "32 bits", "64 bits"]} active={data} choose={setData} />
      <div className="cp-word" aria-hidden="true">
        {Array.from({ length: 64 / width }, (_, i) => <span key={i}>{width}</span>)}
      </div>
      <p aria-live="polite">64 ÷ {width} = <strong>{64 / width} {width === 64 ? "transfer" : "transfers"}</strong> for one 64-bit word</p>
    </figure>
  );
}

const ports = [
  { label: "USB", name: "Universal Serial Bus", explanation: "A keyboard sends digital data. The same cable can supply power.",
    drawing: <><rect x="12" y="11" width="76" height="32" rx="2" /><path d="M17 16H83V25H17ZM26 25v5m16-5v5m16-5v5m16-5v5" /></> },
  { label: "HDMI", name: "High-Definition Multimedia Interface", explanation: "A TV receives digital video and audio through one cable.",
    drawing: <><path d="M10 12H90V31L80 42H20L10 31Z" /><path d="M20 22H80V27H20Z" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${23+i*6} 27v3`} />)}</> },
  { label: "VGA", name: "Video Graphics Array", explanation: "An older monitor receives analogue video. Sound needs a separate connection.",
    drawing: <><path d="M17 10H83L77 44H23Z" /><circle cx="7" cy="27" r="4" /><circle cx="93" cy="27" r="4" />
      {[0, 1, 2].map(row => [0, 1, 2, 3, 4].map(col => <circle key={col} cx={28 + col*10 + (row%2)*5} cy={18 + row*9} r="1.5" />))}</> },
];

export function PortExamples() {
  const [selected, setSelected] = useState(1);
  const port = ports[selected];
  return (
    <figure className="cp-demo">
      <div className="cp-ports" role="group" aria-label="Choose a port">
        {ports.map(({ label, drawing }, i) => <button type="button" key={label} aria-pressed={selected === i} onClick={() => setSelected(i)}>
          <svg viewBox="0 0 100 54" aria-hidden="true">{drawing}</svg>
          {label}
        </button>)}
      </div>
      <figcaption aria-live="polite"><strong>{port.name}</strong><p>{port.explanation}</p></figcaption>
    </figure>
  );
}

const { address: start, word: instruction } = program[0];
const { address: operandAddress, word: operand } = program[2];
const cycle = [
  ["Ready", "PC = 240", "Location 240 contains ADD 80. Location 80 contains 7. The accumulator starts at 3."],
  ["Fetch", "MAR ← [PC]", "Copy the next instruction address, 240, into MAR."],
  ["Fetch", "MDR ← [[MAR]]  ;  PC ← [PC] + 1", "Memory sends ADD 80 to MDR. At the same time, PC advances to 241."],
  ["Fetch", "CIR ← [MDR]", "Copy the instruction into CIR. MDR still holds a copy."],
  ["Decode", "ADD 80", "The CU selects addition and identifies 80 as the address of the operand."],
  ["Execute", "MAR ← 80", "Select the operand address from the instruction. CIR still holds ADD 80."],
  ["Execute", "MDR ← [[MAR]]", "Read 7 from location 80 into MDR. This read supplies data."],
  ["Execute", "ACC ← [ACC] + [MDR]", "The ALU adds 3 and 7. ACC now holds 10. Check for interrupts before fetching at 241."],
];

export function CycleTrace({ fetchOnly = false }: { fetchOnly?: boolean }) {
  const [step, setStep] = useState(0);
  const [stage, transfer, description] = cycle[step];
  const registers = [
    ["PC", step < 2 ? start : start + 1, step === 2],
    ["MAR", !step ? "—" : step < 5 ? start : operandAddress, step === 1 || step === 5],
    ["MDR", step < 2 ? "—" : step < 6 ? instruction : operand, step === 2 || step === 6],
    ["CIR", step < 3 ? "—" : instruction, step === 3 || step === 4],
    ["ACC", step < 7 ? 3 : 3 + Number(operand), step === 7],
  ] as const;
  return (
    <figure className="cp-demo cp-trace">
      <Steps step={step} count={fetchOnly ? 4 : cycle.length} select={setStep} />
      <div aria-live="polite" aria-atomic="true">
        <p className="cp-operation"><strong>{stage}</strong> {transfer}</p>
        <dl className="cp-registers">{registers.map(([register, value, active]) =>
          <div key={register} data-active={active}><dt>{register}</dt><dd>{value}</dd></div>)}</dl>
        <p>{description}</p>
      </div>
    </figure>
  );
}

const handler = [
  ["Request", "241", "10", "—", "A key is ready. The CPU completes the current instruction and checks pending requests."],
  ["Save", "241", "10", "241, 10", "The request has sufficient priority. Save the PC, ACC, status flags and other required registers on the stack."],
  ["Handle", "600", "10", "241, 10", "Load the starting address of the keyboard interrupt service routine (ISR) into PC."],
  ["Service", "601", "65", "241, 10", "The routine reads key code 65 into ACC. The saved values still belong to the interrupted program."],
  ["Return", "241", "10", "—", "The ISR finishes. No higher-priority request is pending. Restore the registers and resume at address 241."],
];

export function InterruptTrace() {
  const [step, setStep] = useState(0);
  const [stage, pc, acc, saved, explanation] = handler[step];
  return (
    <figure className="cp-demo cp-trace">
      <Steps step={step} count={handler.length} select={setStep} />
      <div aria-live="polite" aria-atomic="true">
        <div className="cp-index">
          <span>Live PC<strong>{pc}</strong></span>
          <span>Live ACC<strong>{acc}</strong></span>
          <span>Saved PC, ACC<strong>{saved}</strong></span>
        </div>
        <p><strong>{stage}.</strong> {explanation}</p>
      </div>
    </figure>
  );
}
