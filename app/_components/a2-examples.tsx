"use client";

import { useState, type ReactNode } from "react";
import { Choices } from "./software-tools";
import { MapExample } from "./ch15-labs";

// Short worked examples beside the definitions on the core application slide.
function Table({ heads, rows }: { heads: string[]; rows: ReactNode[][] }) {
  return <table className="a2-example-table">
    <thead><tr>{heads.map(head => <th scope="col" key={head}>{head}</th>)}</tr></thead>
    <tbody>{rows.map(([label, ...cells], i) => (
      <tr key={i}><th scope="row">{label}</th>{cells.map((item, j) => <td key={j}>{item}</td>)}</tr>
    ))}</tbody>
  </table>;
}

function Path({ items }: { items: [string, ReactNode][] }) {
  return <ol className="a2-example-path">{items.map(([name, detail]) =>
    <li key={name}><strong>{name}</strong><span>{detail}</span></li>
  )}</ol>;
}

function Word({ m, e }: { m: string; e: string }) {
  return <div className="a2-example-word">
    <span>M · {m.length} bits<code>{m}</code></span>
    <span>E · {e.length} bits<code>{e}</code></span>
  </div>;
}

export function DataWordExample({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "02": return <div className="a2-example">
      <Table heads={["Slot", "0", "1", "2", "3", "4"]} rows={[
        ["Serial", 40, 10, <mark key="serial">50</mark>, 30, 20],
        ["Sequential", 10, 20, 30, 40, <mark key="sequential">50</mark>],
        ["Random", <mark key="random">50</mark>, 10, 20, 30, 40],
      ]} />
      <p>Random slot = (ID DIV 10) MOD 5</p>
      <p>(50 DIV 10) MOD 5 = 5 MOD 5 = <strong>0</strong></p>
    </div>;
    case "03": return <div className="a2-example">
      <p>Seven slots, numbered 0 to 6</p>
      <Table heads={["Key", "Calculation", "Slot"]} rows={[
        ["103", "103 MOD 7", 5],
        ["AB", "(65 + 66) MOD 7", 5],
        ["BA", "(66 + 65) MOD 7", 5],
      ]} />
      <p>ASCII codes &nbsp; A = 65 &nbsp; B = 66</p>
    </div>;
    case "04": return <div className="a2-example">
      <Word m="01100000" e="0011" />
      <Table heads={["Field", "Weights of the 1s", "Value"]} rows={[
        ["M", "½ + ¼", "0.75"],
        ["E", "2 + 1", "+3"],
      ]} />
      <p>0.75 × 2³ = <strong>6</strong></p>
    </div>;
    case "05": return <div className="a2-example">
      <Path items={[
        ["8 + 0.75", <code key="sum">1000.11₂</code>],
        ["Scale", <code key="m">0.100011₂ × 2⁴</code>],
        ["Pad M", <code key="pad">0100011<mark>000</mark></code>],
      ]} />
      <Word m="0100011000" e="0100" />
    </div>;
    case "06": return <div className="a2-example">
      <p>201.125 = 11001001.001₂</p>
      <p><code>0.110010010<del>01</del>₂ × 2⁸</code></p>
      <Word m="0110010010" e="001000" />
      <p>Stored value <strong>201</strong></p>
    </div>;
    default: return null;
  }
}

function AccessSets() {
  const [mode, select] = useState(0);
  return <>
    <Choices label="Combine two sets" options={["Union", "Intersection"]} selected={mode} onChange={select} />
    <svg className="a2-venn" viewBox="0 0 330 172" role="img"
      aria-label={"Maya has gym and pool. Ben has pool and track. " + (mode ? "Pool belongs to both sets." : "All three permissions belong to the union.")}>
      <text x="91" y="19">Maya</text><text x="239" y="19">Ben</text>
      <g fill={mode ? "white" : "#ebf0ff"}>
        <circle cx="120" cy="99" r="70" /><circle cx="210" cy="99" r="70" />
      </g>
      <path d="M165 45.38 A70 70 0 0 1 165 152.62 A70 70 0 0 1 165 45.38 Z" fill={mode ? "#cef3e9" : "#ebf0ff"} />
      <g fill="none" stroke="var(--accent)" strokeWidth="1.8">
        <circle cx="120" cy="99" r="70" /><circle cx="210" cy="99" r="70" />
      </g>
      <text x="96" y="106">G</text><text x="165" y="106">P</text><text x="234" y="106">T</text>
    </svg>
    <p aria-live="polite">{mode ? "Both members can use the pool." : "Together they have gym, pool and track access."}</p>
  </>;
}

function FormatChoice() {
  const [index, setIndex] = useState(1);
  const m = 8 + 2 * index;
  const e = 16 - m;
  const limit = 2 ** (e - 1);
  return <>
    <Choices label="16-bit allocation" options={["8 + 8", "10 + 6", "12 + 4"]} selected={index} onChange={setIndex} />
    <div className="a2-bits" role="img" aria-label={m + " mantissa bits and " + e + " exponent bits"}>
      <span style={{ flex: m }}>M · {m}</span>
      <span style={{ flex: e }}>E · {e}</span>
    </div>
    <div aria-live="polite">
      <p>Spacing at E = 0 &nbsp; <strong>1/{2 ** (m - 1)}</strong></p>
      <p>Exponent range &nbsp; <strong>−{limit} to +{limit - 1}</strong></p>
    </div>
  </>;
}

function Approximation() {
  const [high, set] = useState(1);
  const value = high ? 6.75 : 6.25;
  const nearest = Math.round(value);
  return <>
    <Choices label="Exact reading" options={["6.25", "6.75"]} selected={high} onChange={set} />
    <div className="a2-scale" role="img" aria-label={value + " lies between 6 and 7. Its nearest whole number is " + nearest + "."}>
      <span>6</span><b style={{ left: (value - 6) * 100 + "%" }}>{value}</b><span>7</span>
    </div>
    <div aria-live="polite">
      <p>Step size 1 · M has 4 bits, E = 3</p>
      <p>Truncate to <strong>6</strong>. Round to <strong>{nearest}</strong>.</p>
    </div>
  </>;
}

function Allocation() {
  const [vm, select] = useState(0);
  const a = vm ? 8 : 4;
  return <>
    <Choices label="Guest A memory" options={["A uses 4 GB", "A uses 8 GB"]} selected={vm} onChange={select} />
    <div className="a2-bits" role="img" aria-label={"16 GB total, A uses " + a + " GB, B uses 6 GB, host OS uses 2 GB, " + (8-a) + " GB free."}>
      <span style={{ flex: a }}>A · {a}</span>
      <span style={{ flex: 6 }}>B · 6</span>
      <span style={{ flex: 2 }}>2</span>
      {!vm && <span style={{ flex: 4 }}>Free</span>}
    </div>
    <p aria-live="polite">The host OS uses 2 GB. The guests use {a + 6} GB. <strong>{8-a} GB</strong> of 16 GB remains free.</p>
  </>;
}

function PageFault() {
  const [view, select] = useState(0);
  const lru = view === 1;
  return <>
    <Choices label="Page replacement example" options={["FIFO", "LRU", "RAM photo"]} selected={view} onChange={select} />
    {view === 2 ? <PhysicalExample memory /> : <>
      <p>Two frames · requests A, B, A, C</p>
      <div aria-live="polite" className="a2-frames">
        <Table heads={["Request", "Frame 0", "Frame 1"]} rows={[
          ["A", "A", "—"], ["B", "A", "B"], ["A again", "A", "B"],
          ["C", lru ? "A" : <mark key="f0">C</mark>, lru ? <mark key="f1">C</mark> : "B"],
        ]} />
        <p>{lru ? "Evict B. A was used more recently." : "Evict A. It entered RAM first."}</p>
      </div>
    </>}
  </>;
}

function TwoStacks() {
  const [step, select] = useState(0);
  const states = [
    ["A B", "—", "A arrived first. It must stay first out."],
    ["—", "B A", "Move both items onto the spare stack."],
    ["C", "B A", "Put C at the bottom of the empty main stack."],
    ["A B C", "—", "Move B then A back. The next pop returns A."],
  ];
  const [main, spare, note] = states[step];
  return <>
    <Choices label="Enqueue C" options={["Start", "Move", "Push C", "Restore"]} selected={step} onChange={select} />
    <div aria-live="polite">
      <Table heads={["Stack", "Top → bottom"]} rows={[["Main", main], ["Spare", spare]]} />
      <p>{note}</p>
    </div>
  </>;
}

function FileResult() {
  const [state, select] = useState(0);
  const results = [
    ["No file", "Skipped", "FileNotFoundError"],
    ["File found", "int('abc') fails", "ValueError"],
    ["File found", "int('120') gives 120", "Reject · above 100"],
    ["File found", "int('85') gives 85", "Accept · within 0–100"],
  ];
  const [opened, converted, result] = results[state];
  return <>
    <Choices label="Score file contents" options={["Missing", "abc", "120", "85"]} selected={state} onChange={select} />
    <div aria-live="polite">
      <Path items={[["Open", opened], ["Convert", converted], ["Result", result]]} />
    </div>
  </>;
}

function PhysicalExample({ memory = false }: { memory?: boolean }) {
  const file = memory ? "devices/memory.jpg" : "networking/server-racks.jpg";
  return <figure className="a2-hardware">
    <picture>
      <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/${file}`}
        width={memory ? 1024 : 4288} height={memory ? 768 : 2848}
        alt={memory ? "Three DIMM memory modules." : "Rows of computer racks at the NERSC facility."} />
    </picture>
    <figcaption>
      {memory ? "The OS divides physical memory into fixed-size frames." : "A cluster can divide a large task among many computers in these racks."}
      <a href={"https://commons.wikimedia.org/wiki/File:" + (memory ? "Dimm-ddr.jpg" : "Front_of_server_racks_at_NERSC.jpg")}
        target="_blank" rel="noreferrer">{memory ? "M/ · Public domain" : "Derrick Coetzee · CC0"}</a>
    </figcaption>
  </figure>;
}

function Example({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "01": return <AccessSets />;
    case "02": return <>
      <p>Find ID 40 · slots start at 1</p>
      <Table heads={["Slot", "Key", "Sequential scan"]} rows={[
        [1, 10, "Read"], [2, 20, "Read"], [3, 30, "Read"], [4, <mark key="id">40</mark>, "Match"], [5, 50, "Skip"],
      ]} />
      <p>Direct lookup &nbsp; <strong>40 → slot 4</strong></p>
    </>;
    case "03": return <>
      <p>For keys 14, 19 and 24, Key MOD 5 gives home slot <strong>4</strong>.</p>
      <Table heads={["Method", "Where the records go"]} rows={[
        ["Probe", "Slots 4 → 0 → 1"],
        ["Overflow", "Slot 4, then two extra slots"],
        ["Chain", "4 → [14] → [19] → [24]"],
      ]} />
    </>;
    case "04": return <>
      <p>Check the two leading bits of M</p>
      <Table heads={["Mantissa", "Value", "Normalised?"]} rows={[
        [<code key="pos"><mark>01</mark>100000</code>, "+0.75", "Yes"],
        [<code key="neg"><mark>10</mark>100000</code>, "−0.75", "Yes"],
        [<code key="shift"><mark>11</mark>010000</code>, "−0.375", "Shift left"],
      ]} />
      <p>One shift doubles M. Decrease E by 1 to keep the value.</p>
    </>;
    case "05": return <FormatChoice />;
    case "06": return <Approximation />;
    case "07": return <>
      <p>Send ↓ &nbsp; Receive ↑</p>
      <div className="a2-wrap" role="img" aria-label="A web request is carried in a TCP segment, inside an IP packet, inside an Ethernet frame.">
        Ethernet frame
        <div>IP packet<div>TCP segment<div>HTTP request</div></div></div>
      </div>
    </>;
    case "08": return <>
      <p>Dan reads a message on his phone.</p>
      <Table heads={["Protocol", "What the tablet sees"]} rows={[
        ["IMAP", "Read after sync"],
        ["POP3", "No read-status sync"],
      ]} />
      <p>BitTorrent peers can exchange file pieces directly.</p>
    </>;
    case "09": return <>
      <p>Two TCP segments arrive in reverse order.</p>
      <Table heads={["Arrival", "First byte", "Data"]} rows={[
        ["1st", 104, "HOME"], ["2nd", 100, "CALL"],
      ]} />
      <p>Bytes 100–107 &nbsp; <strong>CALL</strong><strong className="reading-second">HOME</strong></p>
    </>;
    case "10": return <>
      <p>Link A–B fails after packet 1.</p>
      <Table heads={["Packet", "Path", "Arrival"]} rows={[
        [1, "A → B → D", "2nd"], [2, "A → C → D", "1st"],
      ]} />
      <p>At D, TCP uses sequence numbers to deliver the bytes from <strong>1 then 2</strong>.</p>
    </>;
    case "11": return <>
      <p>Six instructions · five stages · no stalls</p>
      <div className="a2-work-bars" role="img" aria-label="Six instructions require 30 cycles without overlap, or 10 cycles with overlap.">
        <span>One at a time · 30 cycles</span><i />
        <span>Pipelined · 10 cycles</span><i />
      </div>
      <p>First result at cycle 5, then five more in cycles 6 to 10.</p>
    </>;
    case "12": return <PhysicalExample />;
    case "13": return <Allocation />;
    case "14": return <>
      <p>Absorption · compare the two end columns</p>
      <Table heads={["A", "B", "A·B", "A + A·B"]} rows={[
        [0, 0, 0, 0], [0, 1, 0, 0], [1, 0, 0, 1], [1, 1, 1, 1],
      ]} />
      <p><strong>A + A·B = A</strong></p>
    </>;
    case "15": return <>
      <p>What happens to the stored bit Q?</p>
      <Table heads={["SR or JK", "NOR latch", "JK at edge"]} rows={[
        ["00", "Hold", "Hold"], ["01", "Reset", "Reset"], ["10", "Set", "Set"],
        ["11", <strong key="sr">Forbidden</strong>, "Toggle"],
      ]} />
    </>;
    case "16": return <>
      <MapExample />
      <p>Solid loop &nbsp; <strong>B</strong></p>
      <p>Dashed loop &nbsp; <strong style={{ color: "var(--warm)" }}>A′·C′</strong></p>
    </>;
    case "17": return <>
      <p>One CPU · the disk read finishes</p>
      <Table heads={["Process", "Before", "After"]} rows={[
        ["Editor", "Running", "Running"], ["Player", "Blocked", "Ready"],
      ]} />
      <p>The player still needs a turn on the CPU.</p>
    </>;
    case "18": return <Path items={[
      ["Timer", "A is running. B is ready."],
      ["Save", "Store A’s PC and registers."],
      ["Check", "A’s time slice has expired."],
      ["Select", "Requeue A. Choose B."],
      ["Restore", "Resume B at its saved PC."],
    ]} />;
    case "19": return <PageFault />;
    case "20": return <>
      <p>Compile <strong>X ← 2 + 3</strong></p>
      <Table heads={["Before", "After optimisation"]} rows={[
        ["Load 2", "Load 5"], ["Add 3", "—"], ["Store X", "Store X"],
      ]} />
      <p>Both store 5. Only the first adds at run time.</p>
    </>;
    case "21": return <>
      <p>Ava signs “Room 5” once.</p>
      <Table heads={["Ben receives", "Same signature verifies?"]} rows={[
        ["Room 5", "Yes"], ["Room 6", <strong key="change">No · text changed</strong>],
      ]} />
      <p>Ben uses <strong>Ava’s trusted public key</strong>. Both messages are readable.</p>
    </>;
    case "22": return <>
      <p>Establishing a shared key</p>
      <Path items={[
        ["Send", "Quantum states travel to the receiver."],
        ["Compare", "Check a sample over an authenticated channel."],
        ["Decide", "Too many differences? Discard this attempt."],
      ]} />
    </>;
    case "23": return <>
      <p>After visiting S and A</p>
      <Table heads={["Open", "g", "h", "f = g + h"]} rows={[
        ["B", <mark key="g">3</mark>, 6, "9"],
        ["C", 4, 2, <mark key="f">6</mark>],
        ["G", 10, 0, "10"],
      ]} />
      <p>Dijkstra takes <strong>B</strong>. A* takes <strong>C</strong>.</p>
    </>;
    case "24": return <>
      <p>Training on one 4 km trip</p>
      <Path items={[
        ["Predict", "15 min in heavy traffic"],
        ["Compare", "Actual 21 min · 6 min too low"],
        ["Backprop", "Find how weights affect the loss."],
        ["Update", "Adjust weights and predict again."],
      ]} />
    </>;
    case "25": return <>
      <p>Key comparisons when sorting descending input into ascending order</p>
      <Table heads={["Items", "Comparisons"]} rows={[
        ["4", "3 + 2 + 1 = 6"], ["8", "7 + 6 + … + 1 = 28"], ["16", "15 + 14 + … + 1 = 120"],
      ]} />
      <p>For both sorts the total is <strong>n(n − 1) / 2</strong>.</p>
    </>;
    case "26": return <TwoStacks />;
    case "27": return <>
      <p>Stack depth during Sum(3)</p>
      <div className="a2-stack-depth" role="img" aria-label="Four calls grow the stack to depth four. Four returns reduce it to zero.">
        {[1, 2, 3, 4, 3, 2, 1, 0].map((depth, i) =>
          <span key={i} style={{ height: depth * 20 + "%" }}>{depth}</span>
        )}
      </div>
      <div className="a2-stack-key"><span>Push calls</span><span>Pop frames</span></div>
    </>;
    case "28": return <>
      <p>Goal &nbsp; <code>discount(Who)</code></p>
      <Table heads={["Who", "Student?", "Train?", "Match?"]} rows={[
        ["ana", "Yes", "Yes", "Yes"], ["ben", "Yes", "No", "No"], ["mei", "No", "Yes", "No"],
      ]} />
      <p>Only <strong>ana</strong> satisfies both conditions.</p>
    </>;
    case "29": return <FileResult />;
    case "P01": return <>
      <p>Evidence for Scores.txt</p>
      <Table heads={["Save as", "Include"]} rows={[
        ["Text", "Complete function listing"],
        ["Screenshot", "Count 5 · Total 70 · Mean 14.0"],
      ]} />
      <p>14 + 18 + 9 + 17 + 12 = <strong>70</strong></p>
    </>;
    default: return null;
  }
}

export function ApplicationExample({ lesson }: { lesson: string }) {
  return <div className="a2-example" key={lesson}><Example lesson={lesson} /></div>;
}
