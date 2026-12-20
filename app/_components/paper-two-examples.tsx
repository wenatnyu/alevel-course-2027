"use client";

import { useState, type ReactNode } from "react";
import { Chapter12Figure } from "./ch12-labs";
import { Code } from "./paper-tools";
import "./paper-two-examples.css";

function Trace({ caption, headings, rows, active = -1 }: {
  caption: string; headings: string[]; rows: ReactNode[][]; active?: number | number[];
}) {
  return (
    <table className="algo-trace">
      <caption>{caption}</caption>
      <thead><tr>{headings.map(value => <th key={value} scope="col">{value}</th>)}</tr></thead>
      <tbody>{rows.map(([label, ...cells], index) =>
        <tr key={index} data-highlight={(Array.isArray(active) ? active.includes(index) : index === active) || undefined}>
          <th scope="row">{label}</th>
          {cells.map((cell, i) => <td key={i}>{cell}</td>)}
        </tr>)}</tbody>
    </table>
  );
}

function WalkTime() {
  return (
    <svg className="algo-map" viewBox="0 0 340 166" role="img" aria-label="Direct from Gate to Hall takes 12 minutes. Via Gym takes 3 plus 4 minutes.">
      <path d="M42 105H298" stroke="var(--subtle)" strokeWidth="2" strokeDasharray="6 4"/>
      <path d="M42 105 170 33 298 105" fill="none" stroke="var(--teal)" strokeWidth="4" />
      {[[42,105],[170,33],[298,105]].map(([x,y]) =>
        <circle key={x} cx={x} cy={y} r="7" fill="var(--teal)"/>)}
      <text x="42" y="145">Gate</text><text x="298" y="145">Hall</text><text x="170" y="19">Gym</text>
      <g fill="var(--teal)"><text x="85" y="52">3 min</text><text x="255" y="52">4 min</text></g>
      <text x="170" y="135">12 min</text>
    </svg>
  );
}

function BubblePass() {
  const [step, setStep] = useState(0);
  const values = [5, 1, 4, 2];
  for (let i = 0; i < step; i++) {
    if (values[i] > values[i + 1]) [values[i], values[i + 1]] = [values[i + 1], values[i]];
  }
  return (
    <figure>
      <figcaption>First pass · {step} of 3 comparisons</figcaption>
      <div className="algo-values">{values.map((n,i) =>
        <span key={i} data-cursor={n === 5}>{n}</span>)}</div>
      <p aria-live="polite">{step === 3 ? "5 is in its final position." : `Compare ${values[step]} with ${values[step+1]}. Swap?`}</p>
      <button type="button" onClick={() => setStep((step + 1) % 4)}>{step === 3 ? "Start again" : "Next comparison"}</button>
    </figure>
  );
}

function FillGrid() {
  const [count, setCount] = useState(4);
  const index = count - 1;
  return (
    <figure>
      <figcaption>Fill one row at a time</figcaption>
      <div className="algo-grid" aria-hidden="true">{Array.from({ length: 9 }, (_,i) =>
        <span key={i} data-cursor={i === index}>{i < count ? "0" : "·"}</span>)}</div>
      <p aria-live="polite">Grid[{Math.floor(index / 3) + 1}, {index % 3 + 1}] ← 0</p>
      <button type="button" onClick={() => setCount(count % 9 + 1)}>{count === 9 ? "Start again" : "Next assignment"}</button>
    </figure>
  );
}

function PencilBoxes() {
  const [total, setTotal] = useState(19);
  const full = Math.floor(total / 4);
  const loose = total % 4;
  return (
    <figure>
      <figcaption>{total} pencils · 4 per box</figcaption>
      <div className="algo-boxes" aria-hidden="true">
        {Array.from({ length: full }, (_, i) => <span key={i}><b /><b /><b /><b /></span>)}
        {loose > 0 && <i>{Array.from({length: loose}, (_, i) => <b key={i} />)}</i>}
      </div>
      <p aria-live="polite">DIV → {full} full boxes<br />MOD → {loose} loose</p>
      <button type="button" onClick={() => setTotal(total === 20 ? 17 : total + 1)}>{total === 20 ? "Try 17 pencils" : "Add one pencil"}</button>
    </figure>
  );
}

function LinkedNodes({ code, note }: { code: string; note: string }) {
  const [free, setFree] = useState(false);
  const [table, pointers] = code.split("\n\n");
  const [headings, ...rows] = table.split("\n").map(line => line.trim().split(/\s+/));
  const start = pointers.split("\n")[free ? 1 : 0];
  const chain: number[] = [];
  let index = rows.findIndex(row => row[0] === start.split(" = ")[1]);
  while (index >= 0 && !chain.includes(index)) {
    chain.push(index);
    const next = rows[index][2];
    index = rows.findIndex(row => row[0] === next);
  }
  return (
    <div className="paper-model as-example">
      <Trace caption="Nodes in memory" headings={headings} rows={rows} active={chain} />
      <div className="algo-side">
        <figure className="algo-nodes">
          <figcaption>{start}</figcaption>
          <div className="algo-chain" aria-live="polite">
            {chain.map(n => <span key={n}>{rows[n][0]} · {rows[n][1]}</span>)}
            <span>−1 · stop</span>
          </div>
          <button type="button" onClick={() => setFree(!free)}>Follow the {free ? "active" : "free"} list</button>
        </figure>
        <p>{note}</p>
      </div>
    </div>
  );
}

function SideExample({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "41": return <WalkTime />;
    case "42": return <Trace caption="Three notebooks" headings={["Stage", "Value"]}
      rows={[["Input", "3"], ["Process", "3 × 2.50"], ["Output", "7.50"]]} active={2} />;
    case "43": return <Trace caption="Two inputs, one output" headings={["Mark", "Valid?", "Action"]}
      rows={[[105, "No", "Repeat"], [50, "Yes", "Pass"]]} active={1} />;
    case "44": return <Trace caption="Five positions per row" headings={["Spaces", "Stars", "Output"]}
      rows={[2,1,0].map(n => [n,5-2*n,<code key={n} style={{whiteSpace: "pre"}}>{" ".repeat(n)}{"*".repeat(5-2*n)}</code>])} />;
    case "45": return <Trace caption="BookRecord" headings={["Field", "Type"]}
      rows={[["Title","STRING"],["Pages","INTEGER"],["Price","REAL"],["InStock","BOOLEAN"]]} active={2} />;
    case "46": return <Trace caption="Target = 6" headings={["Index","Data","Action"]}
      rows={[[1,8,"Continue"],[2,3,"Continue"],[3,6,"Stop"],[4,1,"Skipped"],[5,6,"Skipped"]]} active={2} />;
    case "47": return <BubblePass />;
    case "48": return <FillGrid />;
    case "49": return <Trace caption="Names.txt · two lines" headings={["Check", "EOF?", "Action"]}
      rows={[[1,"FALSE","Read Mei"],[2,"FALSE","Read Jo"],[3,"TRUE","Exit loop"]]} active={2} />;
    case "50": return <Trace caption="Removal order" headings={["Step", "Pop", "Dequeue"]}
      rows={[[1,"C","B"],[2,"B","C"],[3,"A","D"]]} active={0} />;
    case "52": return <PencilBoxes />;
    case "53": return <Trace caption="Trace the two tests" headings={["Mark","≥ 70?","≥ 40?","Output"]}
      rows={[[70,"Yes","Skip","Distinction"],[69,"No","Yes","Pass"],[39,"No","No","Retry"]]} active={1} />;
    case "54": return <Trace caption="REPEAT … UNTIL" headings={["Try","Mark","Condition"]}
      rows={[[1,"−1","FALSE"],[2,"101","FALSE"],[3,"100","TRUE"]]} active={2} />;
    case "55": return <Trace caption="Calls in order" headings={["Procedure","Input","Display"]}
      rows={[["Welcome","None","New game"],["ShowScore","12","Score 12"]]} />;
    case "56": return <Trace caption="One shared location" headings={["Name","Before","After"]}
      rows={[["Points",10,14],["Balance",10,14],["Bonus (copy)",4,4]]} active={1} />;
    case "57": return <Trace caption="Two requests for one copy" headings={["Request","Before","Outcome"]}
      rows={[["First","Free","Booked"],["Second","Booked","Rejected"]]} active={1} />;
    case "58": return <Trace caption="What can the user review?" headings={["Model","Example"]}
      rows={[["Waterfall","Agreed requirements"],["Iterative","Each working version"],["RAD","Early prototype"]]} />;
    case "59": return <Chapter12Figure lesson={lesson} slide={3} />;
    case "60": return <Trace caption="How the caller gets a result" headings={["Operation","Effect"]}
      rows={[["HalfPrice(12)","Returns 6"],["Clear(Items)","Sets Items to 0"]]} />;
    case "61": return <Trace caption="Where does it go wrong?" headings={["Fault","Evidence"]}
      rows={[["Syntax","Invalid operator"],["Logic","3 + 4 gives 7 instead of 12"],["Run time","Count is zero"]]} />;
    case "62": return <Trace caption="Expected at the edges" headings={["Age","Accept?"]}
      rows={[[17,"No"],[18,"Yes"],[65,"Yes"],[66,"No"]]} active={2} />;
    case "63": return <Trace caption="Score starts at 10" headings={["Visit","Current","Proposed"]}
      rows={[["Weekday",11,11],["Weekend",11,13]]} active={1} />;
    default: return null;
  }
}

// Several examples are data tables in the lesson source, not pseudocode.
// Render their original columns as accessible tables, keeping actual code intact.
function ModelData({ lesson, code }: { lesson: string; code: string }) {
  if (lesson === "50") {
    return <div className="algo-stores">{code.split("\n\n").map(part => {
      const [label, indices, values, pointers] = part.split("\n");
      return <figure key={label}>
        <Trace caption={label} headings={indices.split(/\s+/)} rows={[values.split(/\s+/)]} />
        <figcaption>{pointers}</figcaption>
      </figure>;
    })}</div>;
  }
  if (lesson === "57" || lesson === "58" || lesson === "62") {
    const [caption, first, second] = lesson === "57" ? ["Library system","Stage","Action"]
      : lesson === "58" ? ["Development process","Model","Sequence"] : ["Test record","Field","Value"];
    return <Trace caption={caption} headings={[first,second]} rows={code.split("\n").map(line=>line.split(/\s{2,}/))} />;
  }
  return <Code text={code} />;
}

export function PaperTwoExample({ lesson, model }: {
  lesson: string; model: { code: string; note: string };
}) {
  if (lesson === "51") return <LinkedNodes {...model} />;
  return (
    <div className={"paper-model as-example" + (model.code.split("\n").length > 10 ? " paper-long" : "")}>
      <ModelData lesson={lesson} code={model.code} />
      <div className="algo-side">
        <SideExample lesson={lesson} />
        <p>{model.note}</p>
      </div>
    </div>
  );
}
