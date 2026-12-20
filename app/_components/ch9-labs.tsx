"use client";

import { useId, useState } from "react";
import { Choices, Sequence } from "./software-tools";
import "./ch9-labs.css";

function MapLab() {
  const [mode, choose] = useState(0);
  const station = ["Gate", "Gym", "Library", "Hall"];
  const points = [[52, 122], [220, 38], [226, 190], [396, 122]];
  return <>
    <h2>Can we remove the walking times?</h2>
    <Choices label="Purpose of the map" options={["Fewest paths", "Shortest time"]} selected={mode} onChange={choose} />
    <div className="algorithm-map">
      <svg viewBox="0 0 450 242" role="img" aria-label={mode ?
        "Gate to Gym to Hall takes 3 plus 4 minutes. Direct takes 12. Via Library takes 5 plus 6." :
        "Gate connects directly to Hall and also via Gym or Library."}>
        {[[0, 1, 3], [1, 3, 4], [0, 3, 12], [0, 2, 5], [2, 3, 6]].map(([a,b,t],i) => {
          const [x1,y1] = points[a], [x2,y2] = points[b];
          return <g key={i}>
            <line x1={x1} x2={x2} y1={y1} y2={y2} className={(mode ? i < 2 : i === 2) ? "route-on" : ""} />
            {mode === 1 && <text className="route-cost" x={(x1+x2)/2} y={(y1+y2)/2+5}>{t}</text>}
          </g>;
        })}
        {points.map(([x,y],i) => <g key={i}>
          <rect x={x-45} y={y-18} width="90" height="36" rx="4" />
          <text x={x} y={y+6}>{station[i]}</text>
        </g>)}
      </svg>
      <div aria-live="polite">
        <p><strong>{mode ? "Gate → Gym → Hall" : "Gate → Hall"}</strong></p>
        <p>{mode ? "3 + 4 = 7 minutes. The direct path takes 12 minutes. The route via the library takes 11." :
          "The direct route uses one path. Each alternative uses two. Connections are enough to decide."}</p>
      </div>
    </div>
    <p className="reading-note">The places stay the same. The question decides which facts the model needs.</p>
  </>;
}

function Receipt() {
  const [step, set] = useState(0);
  const quantity = [1, 3, 10][step];
  return <>
    <h2>What changes when the order grows?</h2>
    <Choices label="Number of notebooks" options={["1 notebook", "3 notebooks", "10 notebooks"]} selected={step} onChange={set} />
    <div aria-live="polite">
      <Sequence items={[["Input", "Quantity = " + quantity], ["Process", quantity + " × 2.50"], ["Output", "Cost = " + (quantity * 2.5).toFixed(2)]]} />
    </div>
    <table className="reading-comparison">
      <thead><tr><th scope="col">Identifier</th><th scope="col">Type</th><th scope="col">Purpose</th></tr></thead>
      <tbody><tr><th scope="row">Quantity</th><td>INTEGER</td><td>Number of notebooks ordered</td></tr>
        <tr><th scope="row">Cost</th><td>REAL</td><td>Total price of the order</td></tr></tbody>
    </table>
    <p className="reading-note">The price per notebook stays fixed. Cost can have a fractional part even when Quantity is a whole number.</p>
  </>;
}

function FlowLab() {
  const [option, choose] = useState(1);
  const mark = [49, 50, 72][option];
  const passed = mark >= 50;
  const id = useId();
  const arrow = "url(#" + id + ")";
  return <>
    <h2>Which path does a mark of {mark} take?</h2>
    <Choices label="Input mark" options={["49", "50", "72"]} selected={option} onChange={choose} />
    <div className="algorithm-map algorithm-flow">
      <svg viewBox="0 0 414 322" role="img" aria-label="Start, input Mark, decide if Mark is at least 50. Yes outputs Pass, No outputs Retry. Both paths end.">
        <defs><marker id={id} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="context-stroke" /></marker></defs>
        <rect x="155" y="4" width="104" height="34" rx="17" /><text x="207" y="26">Start</text>
        <path className="flow-edge route-on" d="M207 38V60" markerEnd={arrow} />
        <path className="flow-edge route-on" d="M207 98V120" markerEnd={arrow} />
        <polygon points="145,61 287,61 269,98 127,98" /><text x="207" y="85">Input Mark</text>
        <polygon points="207,121 299,159 207,197 115,159" /><text x="207" y="165">Mark ≥ 50?</text>
        {[true,false].map((yes,i) => {
          const x = yes ? 92 : 322;
          const edge = "flow-edge" + (passed === yes ? " route-on" : "");
          return <g key={i}>
            <path d={yes ? "M115 159H70V214" : "M299 159H344V214"} className={edge} markerEnd={arrow} />
            <text x={yes ? 44 : 369} y="184">{yes ? "Yes" : "No"}</text>
            <polygon points={`${x-65},216 ${x+84},216 ${x+65},254 ${x-84},254`} className={passed === yes ? "selected-output" : ""} />
            <text x={x} y="241">{yes ? "Output Pass" : "Output Retry"}</text>
            <path d={yes ? "M92 254V300H153" : "M322 254V300H261"} className={edge} markerEnd={arrow} />
          </g>;
        })}
        <rect x="155" y="283" width="104" height="34" rx="17" /><text x="207" y="306">End</text>
      </svg>
      <div>
        <pre className="paper-code">{"INPUT Mark\nIF Mark >= 50 THEN\n   OUTPUT \"Pass\"\nELSE\n   OUTPUT \"Retry\"\nENDIF"}</pre>
        <p aria-live="polite"><strong>{mark} ≥ 50 is {passed ? "TRUE" : "FALSE"}.</strong> Only the {passed ? "Yes" : "No"} branch runs. The output is {passed ? "Pass" : "Retry"}.</p>
      </div>
    </div>
  </>;
}

export function QuantityFlow({ description }: { description: string }) {
  const id = useId();
  const arrow = "url(#" + id + ")";
  return <div className="algorithm-map quantity-flow">
    <svg viewBox="0 0 324 384" role="img" aria-label={description}>
      <defs>
        <marker id={id} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0L6 3L0 6Z" fill="context-stroke" />
        </marker>
      </defs>
      <rect x="80" y="3" width="104" height="34" rx="17" /><text x="132" y="26">Start</text>
      <path className="flow-edge" d="M132 37V58" markerEnd={arrow} />
      <polygon points="48,60 234,60 216,100 30,100" /><text x="132" y="86">Input Quantity</text>
      <path className="flow-edge" d="M132 100V120" markerEnd={arrow} />
      <polygon points="132,122 257,162 132,202 7,162" /><text x="132" y="168">Quantity &gt; 0?</text>
      <path className="flow-edge route-on" d="M257 162H311V80H228" markerEnd={arrow} />
      <text x="282" y="151">No</text>
      <path className="flow-edge" d="M132 202V236" markerEnd={arrow} /><text x="162" y="225">Yes</text>
      <rect x="25" y="238" width="214" height="36" /><text x="132" y="262">Total ← 2 * Quantity</text>
      <path className="flow-edge" d="M132 274V292" markerEnd={arrow} />
      <polygon points="48,294 234,294 216,330 30,330" /><text x="132" y="318">Output Total</text>
      <path className="flow-edge" d="M132 330V348" markerEnd={arrow} />
      <rect x="80" y="350" width="104" height="31" rx="15.5" /><text x="132" y="372">End</text>
    </svg>
  </div>;
}

function RefineLab() {
  const [level, choose] = useState(0);
  const steps = [
    ["Save the class list."],
    ["Open the file.", "Check each name and save it if it is present.", "Close the file."],
    ["Open the existing file to append new lines.", "Start with the first of the three names.", "If the name is not empty, add it on a new line.", "Move to the next position until all three have been checked.", "Close the file."],
  ];
  return <>
    <h2>When is a step precise enough?</h2>
    <Choices label="Level of detail" options={["Goal", "Outline", "Detailed steps"]} selected={level} onChange={choose} />
    <div className="paper-worked" aria-live="polite">
      <ol>{steps[level].map(s => <li key={s}>{s}</li>)}</ol>
      <div className="refine-list">
        <p>New names</p><pre className="paper-code">{'["Mia", "", "Leo"]'}</pre>
        {level === 2 ? <><p>File after appending</p><pre className="paper-code">{"Ari\nMia\nLeo"}</pre></> :
          <p className="reading-second">The file already contains Ari. Will this plan keep that line and skip the empty string?</p>}
      </div>
    </div>
  </>;
}

export function Chapter9Lab({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "41": return <MapLab />;
    case "42": return <Receipt />;
    case "43": return <FlowLab />;
    default: return <RefineLab />;
  }
}
