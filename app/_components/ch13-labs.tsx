"use client";

import { useState } from "react";
import { Choices, StepControls } from "./software-tools";
import "./ch13-labs.css";

function PointerDemo() {
  const [step, setStep] = useState(0);
  const instructions = [
    "Score ← 7", "P ← ^Score", "Copy ← P^", "Score ← 9", "OUTPUT Copy, P^",
  ];
  const notes = [
    "Score is an integer at address 420. P is a pointer to an integer. What will P store?",
    "The prefix ^ takes the address. P now holds 420. What would P^ read?",
    "The suffix ^ reads the value at 420. Copy receives its own integer.",
    "Score changes in place. The address in P stays the same. Predict the two outputs.",
    "The output is 7 then 9. Copy kept the old value. P^ reads the current value of Score.",
  ];
  return <>
    <h2>Which value does the pointer read?</h2>
    <div className="data13-grid">
      <ol className="data13-code">{instructions.map((line, i) =>
        <li key={line} aria-current={step === i ? "step" : undefined}>{line}</li>
      )}</ol>
      <table className="reading-comparison">
        <thead><tr><th>Item</th><th>Address</th><th>Stored value</th></tr></thead>
        <tbody>
          <tr><th>Score</th><td>420</td><td>{step < 3 ? 7 : 9}</td></tr>
          <tr><th>P</th><td>424</td><td>{step < 1 ? "—" : <strong>420</strong>}</td></tr>
          <tr><th>Copy</th><td>428</td><td>{step < 2 ? "—" : 7}</td></tr>
        </tbody>
      </table>
    </div>
    <p aria-live="polite">{notes[step]}</p>
    <StepControls label="Next step" steps={instructions.length} current={step} setCurrent={setStep} />
  </>;
}

function AccessDemo() {
  const [method, setMethod] = useState(0);
  const [task, setTask] = useState(0);
  const target = [30, 25][task];
  const keys = method === 0 ? [40, 10, 50, 30, 20] : [10, 20, 30, 40, 50];
  const found = keys.indexOf(target);
  const stopAt = keys.findIndex(key => key === target || (method === 1 && key > target));
  const visited = method === 2 ? Number(found !== -1) : stopAt === -1 ? keys.length : stopAt + 1;
  return <>
    <h2>How many records must we read?</h2>
    <div className="data13-controls">
      <Choices label="File and access method" options={["Serial scan", "Sorted scan", "Index lookup"]} selected={method} onChange={setMethod} />
      <Choices label="Key to find" options={["Find 30", "Find 25"]} selected={task} onChange={setTask} />
    </div>
    <div className="data13-positions">
      {keys.map((key,i) => {
        const checked = method === 2 ? key === target : i < visited;
        return <div key={i} data-checked={checked}>
          <span>Slot {i + 1}</span>
          <b>{key}</b>
          <span>{checked ? key === target ? "Match" : "Read" : "—"}</span>
        </div>;
      })}
    </div>
    <p aria-live="polite"><strong>{visited} file {visited === 1 ? "record" : "records"} read.</strong>{" "}
      {[
        task ? "The keys follow arrival order. Only the end of the file rules out 25." : "Start at the beginning. A larger key can come before 30.",
        task ? "The keys increase. At 30 we know we have passed 25." : "Read the ordered keys in turn until the first match.",
        task ? "The complete index has no entry for 25. There is no need to read the data file." : "The index entry for 30 points to slot 3. Go straight there. The index search is separate.",
      ][method]}
    </p>
  </>;
}

function CollisionDemo() {
  const [step, setStep] = useState(0);
  const actions = [
    { slot: 4, text: "14 MOD 5 = 4. The home slot is free, so store 14 there." },
    { slot: 4, text: "19 MOD 5 = 4. The stored key is 14. Where can 19 go?" },
    { slot: 0, text: "Wrap to slot 0. It is free, so store 19 there." },
    { slot: 4, text: "24 MOD 5 = 4. This slot holds a different key." },
    { slot: 0, text: "Slot 0 holds 19. Keep searching." },
    { slot: 1, text: "Slot 1 is free. Store 24 here. How will we find it later?" },
    { slot: 4, text: "Find 24. Calculate its home slot again and check the stored key. 14 differs." },
    { slot: 0, text: "Wrap as before. 19 differs too." },
    { slot: 1, text: "24 matches. Return this record. The search followed exactly the insertion path." },
  ];
  const slots = [step >= 2 ? 19 : null, step >= 5 ? 24 : null, null, null, 14];
  const action = actions[step];
  return <>
    <h2>Three keys share a home slot</h2>
    <p>Insert 14, 19 and 24 in order, then find 24. Use Key MOD 5 and linear probing.</p>
    <div className="data13-positions">{slots.map((key, i) =>
      <div key={i} data-checked={action.slot === i}>
        <span>Slot {i}</span>
        <b>{key ?? "—"}</b>
        <span>{action.slot === i ? "↑" : " "}</span>
      </div>
    )}</div>
    <p aria-live="polite">{action.text}</p>
    <StepControls label="Next step" steps={actions.length} current={step} setCurrent={setStep} />
  </>;
}

function signed(bits: string) {
  return parseInt(bits, 2) - (bits[0] === "1" ? 2 ** bits.length : 0);
}

function binary(value: number, width: number) {
  return (value < 0 ? value + 2 ** width : value).toString(2).padStart(width, "0");
}

function DecodeDemo() {
  const initial = "011000000011";
  const [state, setState] = useState(initial);
  const m = state.slice(0, 8);
  const e = state.slice(8);
  const mantissa = signed(m) / 128;
  const exp = signed(e);
  return <>
    <h2>What changes when one bit flips?</h2>
    <p>Flip a sign bit first. Predict whether the value changes sign or changes scale.</p>
    <div className="data13-register">
      {[m, e].map((bits, field) =>
        <div key={field} role="group" aria-label={field ? "Exponent" : "Mantissa"}>
          <p>{field ? "Exponent" : "Mantissa"}</p>
          <div className="data13-bits">{bits.split("").map((bit, i) => {
            const index = i + field * 8;
            const weight = field ? [-8, 4, 2, 1][i] : i ? "1/" + 2 ** i : "−1";
            return <button key={i} type="button" aria-pressed={bit === "1"}
              aria-label={(field ? "Exponent" : "Mantissa") + " bit of weight " + weight}
              onClick={() => setState(state.slice(0, index) + (bit === "1" ? "0" : "1") + state.slice(index + 1))}>
              <b>{bit}</b><small>{weight}</small>
            </button>;
          })}</div>
        </div>
      )}
    </div>
    <p aria-live="polite">M = {mantissa} &nbsp; E = {exp} &nbsp; <strong>{mantissa} × 2<sup>{exp}</sup> = {mantissa * 2 ** exp}</strong></p>
    <div className="sw-steps"><button type="button" disabled={state === initial} onClick={() => setState(initial)}>Reset</button></div>
  </>;
}

function NormaliseDemo() {
  const [mode, setMode] = useState(0);
  const [step, setStep] = useState(0);
  const start = ["00011000", "11101000", "11110000"][mode];
  const rows = [];
  let bits = start;
  let exp = 4;
  while (true) {
    const value = signed(bits) / 128;
    rows.push({ bits, value, exp });
    if (bits[0] !== bits[1]) break;
    bits = bits.slice(1) + "0";
    exp--;
  }
  const last = rows[step];
  return <>
    <h2>Shift the bits and keep the value</h2>
    <Choices label="Choose a starting value" options={["+3", "−3", "−2"]} selected={mode} onChange={i => { setMode(i); setStep(0); }} />
    <table className="reading-comparison data13-shifts">
      <thead><tr><th>M bits</th><th>E bits</th><th>Value</th></tr></thead>
      <tbody>{rows.slice(0, step + 1).map(({ bits, value, exp }) =>
        <tr key={bits}><td><code><strong>{bits.slice(0,2)}</strong>{bits.slice(2)}</code></td>
          <td><code>{binary(exp,4)}</code></td><td>{value} × 2<sup>{exp}</sup> = {value * 2 ** exp}</td></tr>
      )}</tbody>
    </table>
    <p aria-live="polite">{step === rows.length - 1
      ? "Stop at " + last.bits.slice(0, 2) + ". The leading bits differ. Each shift doubled M and halved the scale."
      : "The leading bits match. Shift M left, append 0 and subtract 1 from E."}</p>
    <StepControls label="Shift left" steps={rows.length} current={step} setCurrent={setStep} />
  </>;
}

function PrecisionDemo() {
  const [sample, setSample] = useState(0);
  const [mode, setMode] = useState(0);
  const input = [113.75, 201.125][sample];
  const exponent = Math.floor(Math.log2(input)) + 1;
  const bits = [8, 10, 12][mode];
  const exponentBits = 16 - bits;
  const high = 2 ** (exponentBits - 1) - 1;
  const mantissa = input / 2 ** exponent;
  const integer = Math.trunc(mantissa * 2 ** (bits - 1));
  const stored = integer * 2 ** (exponent - bits + 1);
  return <>
    <h2>Where should the 16 bits go?</h2>
    <div className="data13-controls">
      <Choices label="Input" options={["113.75", "201.125"]} selected={sample} onChange={setSample} />
      <Choices label="Mantissa and exponent widths" options={["8 + 8", "10 + 6", "12 + 4"]} selected={mode} onChange={setMode} />
    </div>
    <p>Before truncation, {input} = <strong>{mantissa.toString(2)}₂ × 2<sup>{exponent}</sup></strong>.</p>
    <div aria-live="polite" className="data13-result">
      <p>{exponentBits} exponent bits allow {-1 - high} to {high}.</p>
      {exponent > high ? <p><strong>Overflow.</strong> E must be {exponent}. This format cannot store the value.</p> : <>
        <p>Stored bits &nbsp; <strong><code>{binary(integer, bits)} | {binary(exponent, exponentBits)}</code></strong></p>
        <p>Stored value <strong>{stored}</strong> <span>Absolute error <strong>{input - stored}</strong></span></p>
      </>}
    </div>
  </>;
}

export function Chapter13Lab({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "01": return <PointerDemo />;
    case "02": return <AccessDemo />;
    case "03": return <CollisionDemo />;
    case "04": return <DecodeDemo />;
    case "05": return <NormaliseDemo />;
    case "06": return <PrecisionDemo />;
    default: return null;
  }
}
