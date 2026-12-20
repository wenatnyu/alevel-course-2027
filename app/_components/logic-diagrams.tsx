"use client";

import { useState } from "react";

type Gate = "AND" | "OR" | "NOT" | "XOR" | "NAND" | "NOR";

function result(name: Gate, a: number, b: number) {
  switch (name) {
    case "AND": return a & b;
    case "OR": return a | b;
    case "NOT": return 1 - a;
    case "XOR": return a ^ b;
    case "NAND": return 1 - (a & b);
    case "NOR": return 1 - (a | b);
  }
}

function Wire({ d, bit }: { d: string; bit?: number }) {
  return <path d={d} data-bit={bit} />;
}

// All two-input symbols have their contacts at (0, ±15) and (130, 0).
// The solid gate body covers the ends of the input wires at its curved edge.
function SymbolBody({ name, x, y, a, b }: {
  name: Gate; x: number; y: number; a?: number; b?: number;
}) {
  const invert = name === "NOT" || name === "NAND" || name === "NOR";
  const output = a === undefined ? undefined : result(name, a, b ?? 0);
  const outline = name === "NOT" ? "M38 -30 L95 0 38 30 Z"
    : name === "AND" || name === "NAND" ? "M32 -30 H65 A30 30 0 0 1 65 30 H32 Z"
    : "M26 -30 Q83 -30 95 0 Q83 30 26 30 Q46 0 26 -30 Z";
  return (
    <g transform={`translate(${x} ${y})`}>
      {name === "NOT" ? <Wire d="M0 0H38" bit={a} /> : <>
        <Wire d="M0 -15H44" bit={a} />
        <Wire d="M0 15H44" bit={b} />
      </>}
      <Wire d="M95 0H130" bit={output} />
      <path d={outline} fill="white" />
      {name === "XOR" && <path d="M13 -30 Q33 0 13 30" />}
      {invert && <circle cx="101" cy="0" r="6" fill="white" />}
    </g>
  );
}

function GateIcon({ name, a, b }: { name: Gate; a?: number; b?: number }) {
  return (
    <svg className="lg-drawing" viewBox="-2 -34 134 68" aria-label={name + " gate"} role="img">
      <SymbolBody x={0} y={0} name={name} a={a} b={b} />
    </svg>
  );
}

export function Symbols({ quiz = false }: { quiz?: boolean }) {
  const names: Gate[] = quiz ? ["NOR", "XOR", "NOT", "NAND"] : ["NOT", "AND", "OR", "XOR", "NAND", "NOR"];
  return (
    <div className="lg-symbols" data-quiz={quiz}>
      {names.map((name, i) => <figure key={name}>
        <GateIcon name={name} />
        <figcaption>{quiz ? i + 1 : name}</figcaption>
      </figure>)}
    </div>
  );
}

function Inputs({ row, count, change }: { row: number; count: number; change: (n: number) => void }) {
  return (
    <div className="lg-inputs">
      <span>Switch inputs</span>
      {["A", "B", "C"].slice(0, count).map((label, i) => {
        const mask = 1 << (count - 1 - i);
        const on = Boolean(row & mask);
        return <button type="button" key={label} aria-pressed={on} onClick={() => change(row ^ mask)}>
          {label} <span>{Number(on)}</span>
        </button>;
      })}
    </div>
  );
}

function Values({ labels, rows, current }: { labels: string[]; rows: number[][]; current: number }) {
  return (
    <table className="lg-values" aria-label="Truth table">
      <thead><tr>{labels.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{rows.map((cells, index) =>
        <tr key={index} aria-current={current === index ? "true" : undefined}>
          {cells.map((bit, i) => <td key={labels[i]}>{bit}</td>)}
        </tr>)}</tbody>
    </table>
  );
}

export function GateLab({ gates, initial }: { gates: Gate[]; initial: number }) {
  const unary = gates[0] === "NOT";
  const [row, setRow] = useState(initial);
  const rows = Array.from({ length: unary ? 2 : 4 }, (_, n) => {
    const a = unary ? n : n >> 1;
    const b = n & 1;
    return [...(unary ? [a] : [a, b]), ...gates.map(name => result(name, a, b))];
  });
  const [a, b] = rows[row];
  return (
    <figure className="lg-lab">
      <div>
        <Inputs count={unary ? 1 : 2} row={row} change={setRow} />
        <div aria-live="polite" aria-atomic="true">
          {gates.map(name => <div className="lg-example" key={name}>
            <span>{name}</span>
            <div>{a}{!unary && <><br />{b}</>}</div>
            <GateIcon name={name} a={a} b={b} />
            <strong>{result(name, a, b)}</strong>
          </div>)}
        </div>
      </div>
      <Values labels={[...(unary ? ["A"] : ["A", "B"]), ...gates]} rows={rows} current={row} />
    </figure>
  );
}

type CircuitKind = "alarm" | "cascade" | "lamp";

function trace(n: number, kind: CircuitKind) {
  const a = n >> 2;
  const b = (n >> 1) & 1;
  const c = n & 1;
  const p = kind === "alarm" ? a | b : a & b;
  const q = kind === "alarm" ? 1 - c : c;
  return [a, b, c, p, q, kind === "lamp" ? p | q : p & q];
}

export function Circuit({ kind = "alarm", table = false }: { kind?: CircuitKind; table?: boolean }) {
  const [row, setRow] = useState(kind === "cascade" ? 7 : kind === "lamp" ? 1 : 2);
  const rows = Array.from({ length: 8 }, (_, n) => trace(n, kind));
  const [a, b, c, p, q, x] = rows[row];
  const alarm = kind === "alarm";
  return (
    <figure className="lg-circuit" data-table={table}>
      <div>
        <Inputs count={3} row={row} change={setRow} />
        <svg className="lg-drawing" viewBox="0 0 462 184" aria-label={`A = ${a}, B = ${b}, C = ${c}. P = ${p}, ${alarm ? "Q = " + q + ", " : ""}X = ${x}`} role="img">
          <text x="0" y="40">A</text><text x="0" y="70">B</text><text x="0" y="150">C</text>
          <Wire bit={a} d="M24 33H54" /><Wire bit={b} d="M24 63H54" />
          <SymbolBody x={54} y={48} name={alarm ? "OR" : "AND"} a={a} b={b} />
          <Wire bit={p} d="M184 48H254V81H276" />
          <text x="213" y="36" data-bit={p}>P</text>
          {alarm && <SymbolBody x={54} y={143} name="NOT" a={c} />}
          <Wire bit={c} d={alarm ? "M24 143H54" : "M24 143H184"} />
          <Wire bit={q} d="M184 143H254V111H276" />
          {alarm && <text x="213" y="131" data-bit={q}>Q</text>}
          <SymbolBody x={276} y={96} a={p} b={q} name={kind === "lamp" ? "OR" : "AND"} />
          <Wire bit={x} d="M406 96H431" />
          <text x="442" y="103" data-bit={x}>X</text>
        </svg>
        <p className="lg-readout" aria-live="polite">P = {p}{alarm && <>&emsp; Q = {q}</>}&emsp; <strong>X = {x}</strong></p>
      </div>
      {table && <Values labels={["A", "B", "C", "P", "Q", "X"]} rows={rows} current={row} />}
    </figure>
  );
}

// The two pairs of labelled inputs are the same A and B signals.
export function RowCircuit() {
  const [row, setRow] = useState(1);
  const a = row >> 1;
  const b = row & 1;
  const p = (1 - a) & b;
  const q = a & (1 - b);
  return (
    <figure className="lg-circuit">
      <Inputs count={2} row={row} change={setRow} />
      <svg className="lg-drawing" viewBox="0 0 532 212" role="img" aria-label="Two AND gates detect rows 01 and 10. An OR gate combines them.">
        <text x="0" y="46">A</text><text x="0" y="91">B</text>
        <text x="0" y="135">A</text><text x="0" y="180">B</text>
        <SymbolBody x={24} y={39} name="NOT" a={a} />
        <Wire bit={b} d="M24 84H142V69H154" />
        <Wire bit={a} d="M24 128H142V143H154" />
        <SymbolBody x={24} y={173} name="NOT" a={b} />
        <SymbolBody x={154} y={54} name="AND" a={1-a} b={b} />
        <SymbolBody x={154} y={158} name="AND" a={a} b={1-b} />
        <Wire bit={p} d="M284 54H335V91H362" />
        <Wire bit={q} d="M284 158H335V121H362" />
        <text x="302" y="43">P</text><text x="302" y="147">Q</text>
        <SymbolBody x={362} y={106} name="OR" a={p} b={q} />
        <text x="503" y="113">X</text>
      </svg>
      <p className="lg-readout" aria-live="polite">P = {p}&emsp; Q = {q}&emsp; <strong>X = {p | q}</strong></p>
    </figure>
  );
}
