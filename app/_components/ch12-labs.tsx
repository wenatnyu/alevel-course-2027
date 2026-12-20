"use client";

import { useId, useState } from "react";
import { Choices } from "./software-tools";
import "./software.css";
import "./ch12-labs.css";

function LifeCycle() {
  const [index, setIndex] = useState(0);
  const stages = [
    ["Analysis", "The librarian reports that two pupils can reserve the last copy.", "Requirement", "Each copy must have at most one active reservation."],
    ["Design", "How will the program prevent a second reservation?", "Algorithm", "Check the copy ID and availability before recording a reservation."],
    ["Coding", "How does the program implement the design?", "Program", "The developer writes the availability check in the chosen language."],
    ["Testing", "Two pupils request the same copy in succession.", "Test record", "Expect the first request to succeed and the second to fail. Compare both results."],
    ["Maintenance", "A second library joins. Both libraries use the same copy numbers.", "Revised system", "Include the library ID in each lookup, update existing records and repeat the tests."],
  ];
  const [, question, evidence, detail] = stages[index];
  return (
    <>
      <h2>Who gets the last library book?</h2>
      <Choices label="Stage of the library project" options={stages.map(row => row[0])} selected={index} onChange={setIndex} />
      <dl className="reading-list" aria-live="polite">
        <div><dt>Problem</dt><dd>{question}</dd></div>
        <div><dt>{evidence}</dt><dd>{detail}</dd></div>
      </dl>
      <p className="reading-note">Follow the same requirement through all five stages. What would send the team back to analysis?</p>
    </>
  );
}

function DevelopmentModels() {
  const [index, setIndex] = useState(0);
  const models = [
    { name: "Waterfall", plan: [["Plan", "Design", "Build", "Test"]], note: "A fixed plan makes milestones clear. Changing the approved design in week 3 may delay testing." },
    { name: "Iterative", plan: [["Build v1", "Review", "Build v2", "Review"]], note: "Review a working version after two weeks. Use the feedback to change the second version. Repeating work costs time." },
    { name: "RAD", plan: [["Prototype", "Review", "Refine", "Integrate"], ["Prototype", "Review", "Refine", "Integrate"]], note: "Two teams prototype separate modules in parallel. They need frequent user feedback and compatible interfaces." },
  ];
  const { plan, note } = models[index];
  return (
    <>
      <h2>When can pupils try the booking app?</h2>
      <Choices label="Project model" options={models.map(m => m.name)} selected={index} onChange={setIndex} />
      <table className="dev-plan">
        <caption>Sample four-week schedules</caption>
        <thead><tr><th scope="col">Work</th>{[1,2,3,4].map(i => <th key={i} scope="col">Week {i}</th>)}</tr></thead>
        <tbody>{plan.map((row, i) => <tr key={i}>
          <th scope="row">{plan.length === 1 ? "App" : i ? "Seats" : "Tickets"}</th>
          {row.map((activity, j) => <td key={j} data-review={activity === "Review"}>{activity}</td>)}
        </tr>)}</tbody>
      </table>
      <p aria-live="polite">{note}</p>
    </>
  );
}

function Arrow({ id }: { id: string }) {
  return <defs><marker id={id} viewBox="0 0 10 10" markerWidth="6" markerHeight="6" refX="8" refY="5" orient="auto-start-reverse">
    <path d="M0 0 10 5 0 10Z" fill="currentColor" />
  </marker></defs>;
}

function Box({ x, y, label, width = 110 }: { x: number; y: number; label: string; width?: number }) {
  return <g><rect x={x - width / 2} y={y} width={width} height={36} /><text x={x} y={y+24}>{label}</text></g>;
}

function InterfaceChart() {
  const id = useId();
  return (
    <svg className="dev-diagram dev-interface" viewBox="0 0 360 176" role="img" aria-label="Main sends Price down to HalfPrice and receives Cost back.">
      <Arrow id={id} />
      <Box x={180} y={3} label="Main" width={136} />
      <path className="dev-line" d="M180 39V136" />
      <g className="dev-transfer">
        <path d="M151 62V117" markerEnd={"url(#" + id + ")"} />
        <path d="M209 114V60" markerEnd={"url(#" + id + ")"} />
        <circle cx="151" cy="57" r="5" /><circle cx="209" cy="119" r="5" />
      </g>
      <text x={111} y={92}>Price</text><text x={251} y={92}>Cost</text>
      <Box x={180} y={136} label="HalfPrice" width={136} />
    </svg>
  );
}

// The paired arrows beside the lines show data. The lines linking boxes show calls.
function SetupChart() {
  const id = useId();
  const head = "url(#" + id + ")";
  return (
    <svg className="dev-diagram dev-setup" viewBox="0 0 560 276" role="img" aria-label="Setup chooses Restart or Confirm. Restart updates Text by reference and repeatedly calls Update and then Modify. Update receives Text, Modify returns a Boolean. Confirm receives Text and returns an integer.">
      <Arrow id={id} />
      <g className="dev-line"><path d="M280 43 155 115 M280 43 416 115 M155 151 67 237 M155 151 245 237" /></g>
      <Box x={280} y={3} label="Setup" />
      <path className="dev-diamond" d="M280 30 297 40 280 50 263 40Z" />
      <Box x={155} y={115} label="Restart" /><Box x={416} y={115} label="Confirm" />
      <Box x={67} y={237} label="Update" /><Box x={245} y={237} label="Modify" />
      <g className="dev-transfer">
        <path d="M224 57 158 95" markerStart={head} markerEnd={head} /><circle cx="191" cy="76" r="5" />
        {["M345 56 412 92", "M382 106 315 70", "M112 168 59 220", "M246 220 193 169"].map(d => <path key={d} d={d} markerEnd={head} />)}
        <circle cx="341" cy="54" r="5" /><circle cx="386" cy="108" r="5" />
        <circle cx="116" cy="164" r="5" /><circle className="dev-boolean" cx="250" cy="224" r="5" />
        <path d="M126 151 Q155 210 184 151" markerEnd={head} />
      </g>
      <text x={138} y={72}>Text</text><text x={403} y={59}>Text</text><text x={310} y={121}>Count</text>
      <text x={52} y={186}>Text</text><text x={281} y={196}>Done</text>
    </svg>
  );
}

function StateAnswer() {
  const id = useId();
  const states = [[70, 72], [70, 212], [242, 72], [242, 212], [156, 312]];
  const transitions: [string, string, number, number][] = [
    ["M70 12V48", "Start", 39, 26],
    ["M70 94V188", "A1 | X1", 36, 148],
    ["M92 72H218", "A2 | X2", 156, 60],
    ["M84 229 140 294", "A4 | X4", 71, 275],
    ["M257 56C316 1 335 125 263 81", "A1", 300, 25],
    ["M225 86 89 196", "A3 | X3", 183, 165],
    ["M242 94V188", "A2 | X4", 277, 147],
    ["M257 196C316 141 335 265 263 221", "A1 | X1", 328, 172],
    ["M220 212H94", "A3", 156, 201],
    ["M228 229 172 294", "A4 | X4", 242, 275],
  ];
  return (
    <svg className="dev-diagram dev-state-answer" viewBox="0 0 370 340" role="img"
      aria-label="Start at S1. S1 goes to S2 on A1 with X1 or S3 on A2 with X2. S2 goes to S5 on A4 with X4. S3 loops on A1, goes to S2 on A3 with X3 or S4 on A2 with X4. S4 loops on A1 with X1, goes to S2 on A3 or S5 on A4 with X4.">
      <Arrow id={id} />
      <circle className="dev-start" cx="70" cy="8" r="4" />
      {states.map(([x, y], i) => <g key={i} className="dev-node">
        <circle cx={x} cy={y} r={22} />
        <text x={x} y={y + 6}>S{i + 1}</text>
      </g>)}
      {transitions.map(([d, label, x, y]) => <g key={d}>
        <path className="dev-line" d={d} markerEnd={"url(#" + id + ")"} />
        <text x={x} y={y}>{label}</text>
      </g>)}
    </svg>
  );
}

export function Chapter12Figure({ lesson, slide }: { lesson: string; slide: number }) {
  if (lesson === "60" && slide === 11) return <StateAnswer />;
  if (lesson !== "59") return null;
  if (slide === 3) return <InterfaceChart />;
  return slide === 8 ? <SetupChart /> : null;
}

function StructureChart() {
  const [index, setIndex] = useState(0);
  const id = useId();
  const notes = [
    "Main can call Sub_A or Sub_B. Only Sub_A calls the three lower modules.",
    "The diamond means Main chooses either Sub_A or Sub_B on this call.",
    "The curved arrow means Sub_A repeats the sequence Read, Check, Store. It covers all three calls.",
  ];
  return <>
    <h2>Which calls repeat?</h2>
    <Choices label="Build a structure chart" options={["Hierarchy", "Add selection", "Add repetition"]} selected={index} onChange={setIndex} />
    <svg viewBox="0 0 490 233" className="dev-diagram dev-structure" role="img" aria-label={notes[index]}>
      <Arrow id={id} />
      <g className="dev-line"><path d="M245 39 175 94 M245 39 420 94 M175 130 54 194 M175 130V194 M175 130 296 194" /></g>
      <Box x={245} y={3} label="Main" />
      {index > 0 && <path className="dev-diamond" d="M245 29 261 39 245 49 229 39Z" />}
      <Box x={175} y={94} label="Sub_A" /><Box x={420} y={94} label="Sub_B" />
      {index === 2 && <g className="dev-transfer"><path d="M134 130 Q175 204 216 130" markerEnd={"url(#" + id + ")"} /></g>}
      {["Read", "Check", "Store"].map((name,i)=><Box key={name} x={54+i*121} y={194} label={name} width={104} />)}
    </svg>
    <p aria-live="polite">{notes[index]}</p>
  </>;
}

function DoorStates() {
  const [unlocked, setUnlocked] = useState(false);
  const [last, setLast] = useState("Start in Locked. Predict the effect of a rejected card.");
  const id = useId();
  const arrow = "url(#" + id + ")";
  const act = (event: string, next: boolean) => {
    const name = (open: boolean) => open ? "Unlocked" : "Locked";
    setLast(name(unlocked) + " → " + name(next) + " · " + event);
    setUnlocked(next);
  };
  return <>
    <h2>Can an event leave the lock unchanged?</h2>
    <svg className="dev-diagram dev-state" viewBox="0 0 540 211" role="img" aria-label="Start in Locked. A rejected card sounds an alarm and keeps the door locked. A valid card unlocks it. A timeout locks it again.">
      <Arrow id={id} />
      <circle className="dev-start" cx="10" cy="135" r="5" />
      {["M15 135H73", "M92 94C16 0 242 0 165 94", "M178 114Q270 53 354 114", "M355 159Q268 216 178 159"].map(d => <path className="dev-line" key={d} d={d} markerEnd={arrow} />)}
      <g className="dev-node" data-active={!unlocked}><circle cx="128" cy="135" r="54" /><text x="128" y="141">Locked</text></g>
      <g className="dev-node" data-active={unlocked}><circle cx="407" cy="135" r="57" /><text x="407" y="141">Unlocked</text></g>
      <text x="39" y="126">Start</text><text x="129" y="17">Invalid card | Alarm</text>
      <text x="268" y="72">Valid card</text><text x="268" y="206">Timeout</text>
    </svg>
    <div className="sw-choices" role="group" aria-label="Door events">
      <button type="button" disabled={unlocked} onClick={() => act("Valid card accepted.", true)}>Valid card</button>
      <button type="button" disabled={unlocked} onClick={() => act("Self-loop. The alarm sounds.", false)}>Invalid card</button>
      <button type="button" disabled={!unlocked} onClick={() => act("The timer expired.", false)}>Timeout</button>
      <button type="button" onClick={() => { setUnlocked(false); setLast("Reset to Locked."); }}>Reset</button>
    </div>
    <p aria-live="polite"><strong>{last}</strong></p>
    <p className="reading-note">Read a paired label as input | output. Disabled events have no specified transition here.</p>
  </>;
}

function DebugAverage() {
  const [choice, select] = useState(0);
  const [repair, setRepair] = useState(0);
  const [total, count] = [[9,3],[9,2],[0,0]][choice];
  const actual = !count ? (repair ? "No scores" : "Run-time error") : repair ? total / count : Math.trunc(total/count);
  return <>
    <h2>Why did the first test pass?</h2>
    <Choices label="Average calculation" options={["Original", "Corrected"]} selected={repair} onChange={setRepair} />
    <pre className="paper-code">{repair ? 'IF Count > 0 THEN\n   OUTPUT Total / Count\nELSE\n   OUTPUT "No scores"\nENDIF' : "OUTPUT Total DIV Count"}</pre>
    <Choices label="Values of Total and Count" options={["9 and 3", "9 and 2", "0 and 0"]} selected={choice} onChange={select} />
    <p aria-live="polite">Expected <strong>{count ? total / count : "No scores"}</strong> · Actual <strong>{actual}</strong></p>
    <p className="reading-note">{!count ? "Check the divisor before dividing." : "DIV discards the fractional part. A whole-number result can conceal that fault."}</p>
  </>;
}

function Bounds() {
  const [fixed, setFixed] = useState(0);
  return <>
    <h2>Which endpoint does the function reject?</h2>
    <p>The rule allows every integer from 24 to 37 inclusive.</p>
    <Choices label="Validation condition" options={["Original", "Corrected"]} selected={fixed} onChange={setFixed} />
    <pre className="paper-code">{"RETURN N >= 24 AND N " + (fixed ? "<=" : "<") + " 37"}</pre>
    <table className="dev-plan" aria-live="polite">
      <thead><tr><th scope="col">Input</th>{[23,24,30,37,38].map(n=><th scope="col" key={n}>{n}</th>)}</tr></thead>
      <tbody>{["Expected","Actual","Result"].map((row,i)=><tr key={row}><th scope="row">{row}</th>
        {[23,24,30,37,38].map(n=>{
          const expected = n >= 24 && n <= 37;
          const actual = n >= 24 && (fixed ? n <= 37 : n < 37);
          return <td key={n} data-fail={i > 0 && expected !== actual}>{i === 2 ? (actual === expected ? "Pass" : "Fail") : String(i ? actual : expected).toUpperCase()}</td>;
        })}
      </tr>)}</tbody>
    </table>
  </>;
}

function WeekendPoints() {
  const [weekend, setWeekend] = useState(1);
  const [change, setChange] = useState(0);
  const actual = 10 + (weekend && change ? 3 : 1);
  return <>
    <h2>Does the amendment preserve weekdays?</h2>
    <p>Each visit used to earn one point. The new rule gives three at weekends.</p>
    <Choices label="Program version" options={["Old rule","New rule"]} selected={change} onChange={setChange} />
    <pre className="paper-code">{change ? "IF Weekend THEN\n   Points ← Points + 3\nELSE\n   Points ← Points + 1\nENDIF" : "Points ← Points + 1"}</pre>
    <Choices label="Day of visit" options={["Weekday", "Weekend"]} selected={weekend} onChange={setWeekend} />
    <p aria-live="polite">Start with 10 · Expected under the new rule <strong>{weekend ? 13 : 11}</strong> · Actual <strong>{actual}</strong></p>
  </>;
}

export function Chapter12Lab({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "57": return <LifeCycle />;
    case "58": return <DevelopmentModels />;
    case "59": return <StructureChart />;
    case "60": return <DoorStates />;
    case "61": return <DebugAverage />;
    case "62": return <Bounds />;
    case "63": return <WeekendPoints />;
    default: return null;
  }
}
