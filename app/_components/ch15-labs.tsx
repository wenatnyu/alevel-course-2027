"use client";

import { useState } from "react";
import { Choices } from "./software-tools";
import "./software.css";
import "./ch15-labs.css";

function Pipeline() {
  const [cycle, setCycle] = useState(5);
  const [interrupted, setInterrupted] = useState(false);
  const stages = ["IF", "ID", "OF", "IE", "WB"];
  const clocks = Array.from({ length: 10 }, (_, i) => i + 1);
  const active = interrupted ? 5 : cycle;
  return <>
    <h2>Track six instructions across ten cycles</h2>
    <Choices label="Pipeline event" options={["No stalls", "Interrupt after cycle 5"]} selected={Number(interrupted)} onChange={i => setInterrupted(i === 1)} />
    <table className="arch15-table arch15-pipe" aria-label="Five-stage pipeline timing chart">
      <thead><tr><th scope="col">Cycle</th>{clocks.map(c => <th scope="col" key={c} data-current={c === active}>
        {interrupted ? c : <button type="button" aria-pressed={c === cycle} aria-label={"Cycle " + c} onClick={() => setCycle(c)}>{c}</button>}
      </th>)}</tr></thead>
      <tbody>{stages.map((s, i) => <tr key={s}><th scope="row">{s}</th>{clocks.map(c => {
        const item = c - i;
        const valid = item >= 1 && item <= 6 && c <= active;
        const flushed = interrupted && c === 5 && item !== 1;
        return <td key={c} data-current={c === active} data-flush={flushed}>{valid && (flushed ? <del>I{item}</del> : "I" + item)}</td>;
      })}</tr>)}</tbody>
    </table>
    <p aria-live="polite">{interrupted
      ? "I1 has written back. Discard I2 through I5. Save the context, service the interrupt and restart by fetching I2. I6 has not yet entered."
      : <>Choose a cycle number. <strong>{Math.max(0, cycle - 4)} of 6 complete.</strong>{" "}
        {cycle < 5 ? "The pipeline is filling." : cycle < 10 ? "One instruction now finishes each cycle." : "Without overlap, these six instructions would take 30 cycles."}</>}</p>
  </>;
}

const architectures = [
  ["SISD", "One controller handles one data stream in sequence."],
  ["SIMD", "A shared instruction doubles two different inputs at once."],
  ["MISD", "Different instructions process the same incoming value. Both units receive a copy of the stream."],
  ["MIMD", "Independent controllers process different data streams. Each can move on at its own pace."],
];

function Streams() {
  const [mode, select] = useState(1);
  const multiple = mode >= 2;
  const split = mode % 2 === 1;
  return <>
    <h2>Follow one value through each unit</h2>
    <Choices label="Architecture" options={architectures.map(a => a[0])} selected={mode} onChange={select} />
    <div className="arch15-split">
      <table className="arch15-table" aria-label="Operations and results">
        <thead><tr>{["Unit", "Instruction", "Input", "Output"].map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">1</th><td>× 2</td><td>4</td><td>8</td></tr>
          {mode !== 0 && <tr><th scope="row">2</th><td>{multiple ? "+ 1" : "× 2"}</td><td>{split ? 7 : 4}</td><td>{multiple ? split ? 8 : 5 : 14}</td></tr>}
        </tbody>
      </table>
      <div aria-live="polite">
        <p><strong>{multiple ? "Multiple instructions" : "Single instruction"}</strong></p>
        <p><strong>{split ? "Multiple data streams" : "Single data stream"}</strong></p>
        <p>{architectures[mode][1]}</p>
      </div>
    </div>
  </>;
}

function HostDiagram({ event = -1 }: { event?: number }) {
  return <div className="arch15-host">
    {["Library app", "Browser", "Legacy guest OS", "New guest OS", "Virtual disk A", "Virtual disk B", "VM software", "Host OS", "Physical CPU, RAM and SSD"].map((name,i) =>
      <span key={name} data-status={event === 2 || (event === 1 && i < 6 && i % 2 === 0) ? "stop" :
        event === 0 && (i >= 6 || i % 2 === 0) ? "show" : undefined}>{name}</span>)}
  </div>;
}

function Host() {
  const [event, setEvent] = useState(0);
  return <>
    <h2>Which systems are affected?</h2>
    <Choices label="Event" options={["Save a book record", "Guest A crashes", "Host loses power"]} selected={event} onChange={setEvent} />
    <div className="arch15-split">
      <HostDiagram event={event} />
      <p aria-live="polite">{[
        "The library app saves to virtual disk A through its guest OS. VM software and the host OS handle the write to physical storage.",
        "The first guest and its application stop. The second guest and the host can normally continue. Restart the failed guest to use its disk again.",
        "Both guests depend on the physical host. Neither can run until power returns. Stored files can survive, but unsaved changes may be lost.",
      ][event]}</p>
    </div>
  </>;
}

function BooleanCheck() {
  const [law, setLaw] = useState(0);
  const [input, setInput] = useState(1);
  const [a,b] = [input >> 1, input % 2];
  const left = Number(!(law ? a || b : a && b));
  const right = Number(law ? !a && !b : !a || !b);
  return <>
    <h2>Do the two circuits agree?</h2>
    <Choices label="Gate" options={["NAND", "NOR"]} selected={law} onChange={setLaw} />
    <Choices label="Input pair" options={["A = 0, B = 0", "A = 0, B = 1", "A = 1, B = 0", "A = 1, B = 1"]} selected={input} onChange={setInput} />
    <table className="arch15-table" aria-live="polite">
      <thead><tr><th scope="col">Circuit</th><th scope="col">Substitute</th><th scope="col">Output</th></tr></thead>
      <tbody>
        <tr><th scope="row">{law ? "(A + B)′" : "(A·B)′"}</th><td>({a}{law ? " + " : "·"}{b})′</td><td>{left}</td></tr>
        <tr><th scope="row">{law ? "A′·B′" : "A′ + B′"}</th><td>{1-a}{law ? "·" : " + "}{1-b}</td><td>{right}</td></tr>
      </tbody>
    </table>
    <p>Try all four input pairs. Switching the gate and complementing both inputs preserves the output.</p>
  </>;
}

// In the diagrams a junction has a solid dot. Unmarked crossings are separate wires.
function NorPair() {
  return <svg viewBox="0 0 356 176" className="arch15-drawing" role="img" aria-label="Two NOR gates. R and Q prime feed the gate producing Q. S and Q feed the gate producing Q prime.">
    {[0,100].map((offset,i) => <g key={i} transform={"translate(0,"+offset+")"}>
      <path d="M108 8 Q134 38 108 68 Q170 68 198 38 Q170 8 108 8 Z" />
      <circle cx="204" cy="38" r="6" />
      <path d="M210 38H308" /><circle className="arch15-dot" cx="248" cy="38" r="3.5" />
    </g>)}
    <path d="M47 24H118 M47 152H118" />
    <path className="arch15-feedback" d="M248 38V49L80 111V124H118 M248 138V127L80 65V52H118" />
    <text x="26" y="31">R</text><text x="26" y="159">S</text>
    <text x="330" y="45">Q</text><text x="330" y="145">Q′</text>
  </svg>;
}

function JK() {
  return <svg viewBox="0 0 434 206" className="arch15-drawing" role="img" aria-label="JK feedback model. J, clock and Q prime feed one NAND. K, clock and Q feed another. These drive a cross-coupled NAND latch.">
    {[0,100].map((offset,i) => <g key={i} transform={"translate(0,"+offset+")"}>
      {[92,230].map(x => <g key={x}>
        <path transform={"translate("+x+",0)"} d="M0 28H31A25 25 0 0 1 31 78H0Z" />
        <circle cx={x+61} cy="53" r="5" />
      </g>)}
      <path d="M296 53H402" /><circle className="arch15-dot" cx="325" cy="53" r="3.5" />
      <circle className="arch15-dot" cx="370" cy="53" r="3.5" />
    </g>)}
    <path d="M28 53H92 M28 153H92 M50 103H65 M92 68H65V138H92 M158 53H173V42H230 M158 153H173V164H230" />
    <circle className="arch15-dot" cx="65" cy="103" r="3.5" />
    <path className="arch15-feedback" d="M325 53V74L195 130V142H230 M325 153V132L195 76V64H230 M370 53V66L350 140V147A6 6 0 0 0 350 159V193H78V168H92 M370 153V140L350 66V59A6 6 0 0 1 350 47V10H78V38H92" />
    <text x="14" y="60">J</text><text x="14" y="160">K</text>
    <text x="24" y="110">CLK</text><text x="418" y="60">Q</text><text x="418" y="160">Q′</text>
  </svg>;
}

function FullAdder() {
  return <svg viewBox="0 0 496 189" className="arch15-drawing" role="img" aria-label="First half adder takes A and B. Second half adder takes P and Cin. Sum comes from the second half adder. OR combines both carries.">
    <path d="M33 31H65 M33 73H65 M171 31H241 M47 126H184A6 6 0 0 1 196 126H205V73H241 M347 31H428 M171 73H190V163H373 M347 73H353V135H373 M431 149H445" />
    <path d="M363 121 Q389 149 363 177 Q410 177 431 149 Q410 121 363 121 Z" />
    {[65,241].map(x => <g key={x}>
      <rect x={x} y="8" width="106" height="88" rx="4" />
      <text x={x+53} y="45">Half</text><text x={x+53} y="70">adder</text>
    </g>)}
    <text x="18" y="38">A</text><text x="18" y="80">B</text><text x="25" y="133">Cin</text>
    <text x="205" y="22">P</text><text x="460" y="38">Sum</text><text x="471" y="156">Cout</text>
    <text x="270" y="155">A·B</text><text x="308" y="119">P·Cin</text>
  </svg>;
}

function Adders() {
  const [mode, choose] = useState(0);
  const [row, setRow] = useState(5);
  const [q, setQ] = useState(0);
  const [pair, setPair] = useState(2);
  const adder = mode < 2;
  const jk = mode === 3;
  const hold = pair === 0;
  const forbidden = !jk && pair === 3;
  const next = hold ? q : pair === 3 ? 1-q : Number(pair === 2);
  const digits = mode === 0 ? 3 : 2;
  return <>
    <h2>Trace an output bit</h2>
    <Choices label="Circuit" options={["Full adder", "Half adder", "NOR SR", "Clocked JK"]} selected={mode} onChange={i => { choose(i); setQ(0); setPair(2); }} />
    {adder ? <div className="arch15-split">
      <table className="arch15-table arch15-add" aria-label="Choose an input row">
        <thead><tr><th scope="col">{mode ? "A B" : "A B Cin"}</th><th scope="col">Sum</th><th scope="col">Carry</th></tr></thead>
        <tbody>{Array.from({ length: 2 ** digits }, (_, i) => {
          const bits = i.toString(2).padStart(digits, "0");
          const total = [...bits].reduce((sum, b) => sum + Number(b), 0);
          const selected = row % (2 ** digits) === i;
          return <tr key={i} data-current={selected}><th scope="row"><button type="button" aria-pressed={selected} onClick={() => setRow(i)}>{bits}</button></th>
            <td>{total % 2}</td><td>{total >> 1}</td></tr>;
        })}</tbody>
      </table>
      <div aria-live="polite">
        {!mode && <FullAdder />}
        <p>{mode ? "A half adder adds two bits. Sum = A XOR B. Carry = A·B." : "A full adder includes the carry from the previous column."}</p>
        <p><strong>{(row % (2**digits)).toString(2).padStart(digits, "0").split("").join(" + ")} = {((row&1) + ((row>>1)&1) + (mode ? 0 : row>>2)).toString(2).padStart(2,"0")}₂</strong> · Read Carry before Sum.</p>
      </div>
    </div> : <div className="arch15-split">
      <div>
        {jk ? <JK /> : <NorPair />}
        <p className="reading-note">{jk ? "NAND feedback paths only. The table assumes an edge-triggered JK device." : "Crossed wires are separate. Each NOR receives the opposite output."}</p>
      </div>
      <div>
        <table className="arch15-table arch15-state" aria-label="Select an input pair to trace the next state">
          <thead><tr><th scope="col">{jk ? "JK" : "SR"}</th><th scope="col">Action</th><th scope="col">Next Q</th></tr></thead>
          <tbody>{["Hold", "Reset", "Set", jk ? "Toggle" : "Invalid"].map((name, i) =>
            <tr key={i} data-current={pair === i}>
              <th scope="row"><button type="button" aria-pressed={pair === i} onClick={() => setPair(i)}>{i.toString(2).padStart(2,"0")}</button></th>
              <td>{name}</td><td>{["Q", "0", "1", jk ? "Q′" : "—"][i]}</td>
            </tr>)}
          </tbody>
        </table>
        <p aria-live="polite">Stored Q = {q}. {forbidden ? "Both NOR outputs go low. Avoid this input." : "Next Q = " + next + "."}</p>
        <button type="button" disabled={forbidden} className="arch15-apply" onClick={() => setQ(next)}>{jk ? "Rising edge ↑" : "Apply inputs"}</button>
      </div>
    </div>}
  </>;
}

const gray = ["00", "01", "11", "10"];
type Loop = [column: number, row: number, width: number, height: number];

function MapFigure({ rows, axes, groups, title }: {
  rows: string[];
  axes: [string, string];
  groups: Loop[];
  title: string;
}) {
  const labels = rows.length === 2 ? ["0", "1"] : gray;
  // One group may straddle the left and right edges. Draw its two open halves.
  return <svg viewBox={"0 0 354 " + (90 + 47 * rows.length)} role="img" aria-label={title} className="arch15-drawing arch15-map">
    <text x="213" y="18" className="arch15-label">{axes[1]}</text>
    <text x="20" y={57 + 23.5 * rows.length} className="arch15-label">{axes[0]}</text>
    {gray.map((name, i) => <text key={name} x={117 + i*64} y="46">{name}</text>)}
    {rows.map((row,r) => <g key={r}>
      <text x="59" y={87 + 47*r}>{labels[r]}</text>
      {[...row].map((bit,c) => <g key={c}>
        <rect className="arch15-cell" x={85 + c*64} y={56 + 47*r} width="64" height="47" />
        <text className={bit === "1" ? "arch15-on" : ""} x={117 + c*64} y={87 + 47*r}>{bit}</text>
      </g>)}
    </g>)}
    {groups.map(([c,r,w,h], i) => {
      const inset = i ? 8 : 4;
      const top = 56 + r*47 + inset;
      const height = h*47 - inset*2;
      if (c === 3 && r === 3) {
        // The same group continues across both edges of the map.
        return <g key={i} className="arch15-loop">
          <path d="M74 97 H124 Q142 97 142 79 V50 M352 97 H302 Q284 97 284 79 V50
                   M74 203 H124 Q142 203 142 221 V250 M352 203 H302 Q284 203 284 221 V250" />
        </g>;
      }
      const wrap = c === 3 && w === 2;
      return <g key={i} className={"arch15-loop" + (i ? " second" : "")}>
        {wrap ? <path d={"M74 "+top+" H124 q14 0 14 14 v"+(height-28)+" q0 14 -14 14 H74 M352 "+top+" H302 q-14 0 -14 14 v"+(height-28)+" q0 14 14 14 H352"} /> :
          <rect x={85 + c*64 + inset} y={top} width={64*w - inset*2} height={height} rx={15} />}
      </g>;
    })}
  </svg>;
}

const maps: { rows: string[]; axes: [string, string]; groups: Loop[]; notes: string[] }[] = [
  { rows: ["1011", "0011"], axes: ["A", "BC"], groups: [[2,0,2,2], [3,0,2,1]],
    notes: ["Find four 1s for a single group. Which input stays fixed?", "The four right-hand 1s share B = 1. Can the last 1 join a pair?", "The top outer pair shares A = 0 and C = 0. X = B + A′·C′."] },
  { rows: ["1110", "1110", "0000", "0000"], axes: ["CD", "AB"], groups: [[0,0,2,2],[1,0,2,2]],
    notes: ["There are six 1s. Can two groups of four cover them?", "The first group keeps A and C at 0. It contributes A′·C′.", "The second keeps B = 1 and C = 0. X = A′·C′ + B·C′."] },
];
export function MapExample() {
  return <MapFigure {...maps[0]} title="The right block gives B. The two outer cells of row 0 form a second group, A prime AND C prime." />;
}

function MapLab() {
  const [mode, setMode] = useState(0);
  const [step, setStep] = useState(0);
  const map = maps[mode];
  return <>
    <h2>Which inputs stay constant?</h2>
    <Choices label="Map size" options={["Three variables", "Four variables"]} selected={mode} onChange={i => { setMode(i); setStep(0); }} />
    <div className="arch15-split">
      <MapFigure {...map} groups={map.groups.slice(0, step)} title={"Map rows " + map.rows.join(", ") + ". " + map.notes[step]} />
      <div>
        <Choices label="Groups to display" options={["No loops", "First loop", "Both loops"]} selected={step} onChange={setStep} />
        <p aria-live="polite">{map.notes[step]}</p>
      </div>
    </div>
  </>;
}

export function Chapter15Solution({ lesson, source, corners }: { lesson: string; source?: string; corners?: boolean }) {
  if (corners) return <div className="arch15-answer">
    <MapFigure rows={["1001","0000","0000","1001"]} axes={["AB","CD"]} groups={[[3,3,2,2]]}
      title="All four corners form one group. B and D stay at zero." />
  </div>;
  if (!source) return null;
  if (lesson === "15" && source.includes("Q8(a")) return <div className="arch15-answer"><NorPair /></div>;
  if (lesson !== "16") return null;
  if (source.includes("Q7(a")) return <div className="arch15-answer"><MapFigure {...maps[1]} title="The two overlapping groups cover the first three columns of the top two rows. They give A′·C′ and B·C′." /></div>;
  if (!source.includes("Q6(c)")) return null;
  return <div className="arch15-answer">
    {source.includes("/32") ?
      <MapFigure rows={["1011","1011"]} axes={["A","BC"]} groups={[[2,0,2,2],[3,0,2,2]]} title="The right block gives B. The outer columns give C′." /> :
      <MapFigure rows={["1100","1111"]} axes={["A","BC"]} groups={[[0,0,2,2],[0,1,4,1]]} title="The left block gives B′. The lower row gives A." />}
  </div>;
}

export function Chapter15Figure({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "11": return <table className="arch15-table arch15-code">
      <thead><tr><th scope="col">RISC</th><th scope="col">CISC</th></tr></thead>
      <tbody>
        <tr><td>LOAD R1, [X]</td><td rowSpan={3}>INC [X]</td></tr>
        <tr><td>ADD R1, R1, #1</td></tr>
        <tr><td>STORE R1, [X]</td></tr>
      </tbody>
    </table>;
    case "12": return <table className="arch15-table">
      <thead><tr><th scope="col">Instructions</th><th scope="col">One data stream</th><th scope="col">Many data streams</th></tr></thead>
      <tbody>
        <tr><th scope="row">One stream</th><td>SISD</td><td>SIMD</td></tr>
        <tr><th scope="row">Many streams</th><td>MISD</td><td>MIMD</td></tr>
      </tbody>
    </table>;
    case "13": return <HostDiagram />;
    case "14": return <table className="arch15-table">
      <thead><tr><th scope="col">Gate</th><th scope="col">Invert output</th><th scope="col">Invert inputs</th></tr></thead>
      <tbody>
        <tr><th scope="row">NAND</th><td>(A·B)′</td><td>A′ + B′</td></tr>
        <tr><th scope="row">NOR</th><td>(A + B)′</td><td>A′·B′</td></tr>
      </tbody>
    </table>;
    case "15": return <FullAdder />;
    case "16": return <MapFigure {...maps[0]} groups={[]} title="A rows 0 and 1 read 1011 and 0011. Columns follow BC order 00, 01, 11, 10." />;
    default: return null;
  }
}

export function Chapter15Lab({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "11": return <Pipeline />;
    case "12": return <Streams />;
    case "13": return <Host />;
    case "14": return <BooleanCheck />;
    case "15": return <Adders />;
    case "16": return <MapLab />;
    default: return null;
  }
}
