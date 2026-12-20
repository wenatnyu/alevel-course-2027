"use client";

import { useId, useState } from "react";
import { Steps } from "./asm-tools";
import { Choices, Listing } from "./software-tools";
import "./asm-reading.css";
import "./ch20-labs.css";

function Tickets() {
  return <svg className="prog20-tickets" viewBox="0 0 460 330" role="img"
    aria-label="Booking holds a Ticket. Ticket stores a private price and provides getPrice, setPrice and cost. StudentTicket inherits Ticket and overrides cost to charge half the price.">
    <rect x="2" y="2" width="239" height="172" />
    <text x="121" y="31" className="prog20-name">Ticket</text>
    <path d="M2 43 H241 M2 85 H241" />
    <text x="121" y="71">private price</text>
    <text x="121" y="111">getPrice()</text>
    <text x="121" y="139">setPrice(value)</text>
    <text x="121" y="165">cost()</text>

    <rect x="310" y="21" width="148" height="86" />
    <text x="384" y="51" className="prog20-name">Booking</text>
    <path d="M310 64 H458" />
    <text x="384" y="93">ticket</text>
    <path d="M241 87 H276 L293 77 L310 87 L293 97 L276 87" className="prog20-link" />
    <text x="339" y="144" className="prog20-label">Has a ticket</text>

    <path d="M121 236 V197 M108 197 L121 174 L134 197 Z" className="prog20-link" />
    <text x="208" y="215" className="prog20-label">Is a ticket</text>
    <rect x="2" y="236" width="348" height="90" />
    <text x="176" y="268" className="prog20-name">StudentTicket</text>
    <path d="M2 280 H350" />
    <text x="176" y="311">cost() returns getPrice() / 2</text>
  </svg>;
}

function Records() {
  return <div className="prog20-records">
    <p>Four records · 32 bytes each</p>
    <table aria-label="Byte ranges in a file with four fixed-length records">
      <thead><tr><th scope="col">Index</th>{[0, 1, 2, 3].map(i =>
        <th scope="col" key={i} data-target={i === 2}>{i}</th>)}</tr></thead>
      <tbody><tr><th scope="row">Bytes</th>{[0, 1, 2, 3].map(i =>
        <td key={i} data-target={i === 2}>{32 * i}–{32 * i + 31}</td>)}</tr></tbody>
    </table>
    <p>Seek to byte <strong>2 × 32 = 64</strong>. Read 32 bytes.</p>
  </div>;
}

export function Chapter20Figure({ lesson }: { lesson: string }) {
  return lesson === "28" ? <Tickets /> : <Records />;
}

const memory = [
  { address: 20, value: 42 }, { address: 23, value: 84 },
  { address: 42, value: 71 }, { address: 120, value: 36 },
];

const modes = [
  { name: "Immediate", operation: "LDM #20", rule: "The operand is the value to load.", path: "ACC ← 20", read: [] },
  { name: "Direct", operation: "LDD 20", rule: "The operand gives the address of the value.", path: "ACC ← M[20] = 42", read: [20] },
  { name: "Indirect", operation: "LDI 20", rule: "The first lookup gives the address for the second lookup.", path: "M[20] = 42. ACC ← M[42] = 71", read: [20, 42] },
  { name: "Indexed", operation: "LDX 20", rule: "Add the index register IX to the operand before reading memory.", path: "ACC ← M[20 + 3] = M[23] = 84", read: [23] },
  { name: "Relative", operation: "Load from BR + 20", rule: "In this example add the offset to the base register BR.", path: "ACC ← M[100 + 20] = M[120] = 36", read: [120] },
];

function Addressing() {
  const [mode, select] = useState(0);
  const [show, reveal] = useState(false);
  const id = useId();
  const { operation, rule, path, read } = modes[mode];
  return <>
    <h2>Which value reaches the accumulator?</h2>
    <Choices label="Addressing mode" options={modes.map(m => m.name)} selected={mode}
      onChange={i => { select(i); reveal(false); }} />
    <div className="prog20-pair">
      <div>
        <p>IX = 3 &nbsp; · &nbsp; BR = 100</p>
        <table aria-label="Memory contents">
          <thead><tr><th scope="col">Address</th><th scope="col">Value</th></tr></thead>
          <tbody>{memory.map(({ address, value }) =>
            <tr key={address} data-target={show && address === read.at(-1)} data-pointer={show && read.length === 2 && address === read[0]}>
              <th scope="row">{address}</th><td>{value}</td>
            </tr>)}</tbody>
        </table>
      </div>
      <div className="prog20-operation">
        <h3>{operation}</h3>
        <p>{rule}</p>
        <button type="button" aria-controls={id} aria-expanded={show} onClick={() => reveal(!show)}>
          {show ? "Hide result" : "Show result"}
        </button>
        <p id={id} aria-live="polite">{show && path}</p>
      </div>
    </div>
  </>;
}

const lines = [
  "try:",
  "    with open(\"scores.txt\") as f:",
  "        n = int(f.readline())",
  "    if not 0 <= n <= 100:",
  "        raise ValueError",
  "    print(n)",
  "except FileNotFoundError:",
  "    print(\"Missing file\")",
  "except ValueError:",
  "    print(\"Invalid score\")",
];

const files = ["85", "absent", "105", null];

// Each entry describes the line that has just executed. Lines are numbered from 1.
function scoreTrace(text: string | null) {
  const trace: [number, string][] = [[1, "Enter the try block. Which line might fail?"]];
  if (text === null) {
    trace.push([2, "Opening the missing file raises FileNotFoundError."],
      [7, "This handler matches. The read and conversion never run."], [8, "Output “Missing file”."]);
    return trace;
  }
  trace.push([2, "Open scores.txt in read mode. The with block will close it, even if conversion fails."]);
  const n = Number(text);
  if (Number.isNaN(n)) {
    trace.push([3, "int cannot convert “" + text + "”. It raises ValueError. The file closes."]);
  } else {
    trace.push([3, "Read the first line and convert it to " + n + ". Leave the with block and close the file."]);
    if (n >= 0 && n <= 100) {
      trace.push([4, "The score is in range. Skip the raise statement."], [6, "Output " + n + ". Neither handler runs."]);
      return trace;
    }
    trace.push([4, "Conversion worked, but " + n + " is outside 0 to 100."], [5, "The program raises ValueError explicitly."]);
  }
  trace.push([9, "ValueError matches the second handler."], [10, "Output “Invalid score”."]);
  return trace;
}

const traces = files.map(scoreTrace);

function Exceptions() {
  const [choice, select] = useState(0);
  const [step, move] = useState(0);
  const trace = traces[choice];
  const [line, note] = trace[step];
  return <>
    <h2>Which lines run for each file?</h2>
    <Choices label="First line of scores.txt or missing file" options={["85", "“absent”", "105", "Missing file"]} selected={choice}
      onChange={i => { select(i); move(0); }} />
    <div className="prog20-pair prog20-score">
      <Listing lines={lines} active={line - 1} />
      <div aria-live="polite">
        <h3>{files[choice] === null ? "No scores.txt" : "scores.txt contains “" + files[choice] + "”"}</h3>
        <p>Line {line} · {note}</p>
        <Steps current={step} count={trace.length - 1} action="Next line" onChange={move} />
      </div>
    </div>
  </>;
}

export function Chapter20Lab({ lesson }: { lesson: string }) {
  return lesson === "28" ? <Addressing /> : <Exceptions />;
}
