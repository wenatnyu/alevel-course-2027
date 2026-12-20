"use client";

import { useState } from "react";
import { Choices } from "./software-tools";
import "./ch16-labs.css";

function Controls({ step, count, move }: { step: number; count: number; move: (s: number) => void }) {
  return <div className="sw-steps" role="group" aria-label="Trace controls">
    <button type="button" onClick={() => move(0)} disabled={!step}>Reset</button>
    <button type="button" onClick={() => move(step - 1)} disabled={!step}>Back</button>
    <span>{step + 1} / {count}</span>
    <button type="button" onClick={() => move(step + 1)} disabled={step === count - 1}>Next step</button>
  </div>;
}

const transitions = [
  { name: "Dispatch", path: "M121 54 H318", arrow: "M318 48 L329 54 L318 60 Z", x: 225, y: 42 },
  { name: "Slice expires", path: "M329 85 H132", arrow: "M132 79 L121 85 L132 91 Z", x: 225, y: 111 },
  { name: "I/O request", path: "M388 103 V208 H301", arrow: "M301 202 L290 208 L301 214 Z", x: 388, y: 246 },
  { name: "I/O complete", path: "M160 208 H62 V114", arrow: "M56 114 L62 103 L68 114 Z", x: 68, y: 246 },
];
const states = [
  { name: "Ready", x: 62, y: 70, width: 118 },
  { name: "Running", x: 388, y: 70, width: 118 },
  { name: "Blocked", x: 225, y: 208, width: 130 },
];

function StateDiagram({ active, event }: { active?: string; event?: number }) {
  return <svg className="os16-figure" viewBox="0 0 450 258" role="img"
    aria-label="Dispatch sends a ready process to running. Expiry returns it to ready. Waiting for I/O blocks the process. Completion makes it ready.">
    {transitions.map(({ name, path, arrow, x, y }, i) => (
      <g key={name} data-active={event === i}>
        <path d={path} />
        <path className="os16-arrow" d={arrow} />
        <text x={x} y={y}>{name}</text>
      </g>
    ))}
    {states.map(({ name, x, y, width }) => (
      <g key={name} data-active={active === name}>
        <rect x={x - width / 2} y={y - 33} width={width} height="66" rx="8" />
        <text x={x} y={y + 8}>{name}</text>
      </g>
    ))}
  </svg>;
}

function GrammarDiagram() {
  return <svg className="os16-figure" viewBox="0 0 450 176" role="img"
    aria-label="A code starts with P, then one digit. The route can pass through a second digit or bypass it.">
    <path d="M5 109 H27 M83 109 H121 M203 109 H415 M236 109 V37 H267 M349 37 H386 V109" />
    <path className="os16-arrow" d="M22 103 l11 6 -11 6 Z M110 103 l11 6 -11 6 Z M256 31 l11 6 -11 6 Z M380 96 l6 11 6 -11 Z M412 103 l11 6 -11 6 Z" />
    <g data-active="true">
      <rect x="33" y="84" width="50" height="50" rx="25" />
      <text x="58" y="117">P</text>
    </g>
    <rect x="121" y="84" width="82" height="50" />
    <text x="162" y="117">digit</text>
    <rect x="267" y="12" width="82" height="50" />
    <text x="308" y="45">digit</text>
    <text x="308" y="144">Skip</text>
  </svg>;
}

export function ExpressionSolution() {
  return <svg className="os16-figure os16-solution" viewBox="0 0 652 122" role="img"
    aria-label="Variable, equals, variable, then one or more operator and variable pairs.">
    <path d="M5 84 H26 M126 84 H155 M193 84 H219 M319 84 H366 M474 84 H506 M606 84 H644 M618 84 V22 H342 V84" />
    <path className="os16-arrow" d="M15 78 l11 6 -11 6 Z M144 78 l11 6 -11 6 Z M208 78 l11 6 -11 6 Z M355 78 l11 6 -11 6 Z M495 78 l11 6 -11 6 Z M636 78 l11 6 -11 6 Z M484 16 l-11 6 11 6 Z M336 64 l6 11 6 -11 Z" />
    {[26,219,506].map(x => <g key={x}>
      <rect x={x} y="62" width="100" height="44" />
      <text x={x+50} y="92">variable</text>
    </g>)}
    <rect x="155" y="62" width="38" height="44" rx="19" />
    <text x="174" y="92">=</text>
    <rect x="366" y="62" width="108" height="44" />
    <text x="420" y="92">operator</text>
  </svg>;
}

export function Chapter16Figure({ lesson }: { lesson: string }) {
  if (lesson === "17") return <StateDiagram />;
  if (lesson === "18") return <>
    <JobTable />
    <p className="os16-example">At time 1, A has 6 − 1 = 5 units left. B needs 2. C has yet to arrive.</p>
  </>;
  if (lesson === "19") return <>
    <PageTable />
    <p className="os16-example">Each frame holds 16 locations. Frame 1 covers addresses 16–31 and frame 3 covers 48–63.</p>
  </>;
  if (lesson === "20") return <GrammarDiagram />;
  return null;
}

const player = [
  { state: "Ready", event: undefined, note: "The editor runs on the only CPU. The music player can run as soon as it gets CPU time." },
  { state: "Running", event: 0, note: "The editor’s slice ends. The scheduler chooses the player and the dispatcher gives it the CPU." },
  { state: "Blocked", event: 2, note: "The player needs more audio data from disk. It must wait for the read to finish. The editor can run again." },
  { state: "Ready", event: 3, note: "A disk interrupt signals that the data has arrived. The player can run again, but the editor still has the CPU." },
  { state: "Running", event: 0, note: "The player gets its next turn on the CPU. It processes the new audio data." },
  { state: "Ready", event: 1, note: "The player uses its time slice. It has more data to process and only needs CPU time, so it returns to ready." },
];

function ProcessTrace() {
  const [step, move] = useState(0);
  const { state, event, note } = player[step];
  return <>
    <h2>What is the music player waiting for?</h2>
    <div className="os16-split">
      <StateDiagram active={state} event={event} />
      <div aria-live="polite">
        <h3>{event === undefined ? state : transitions[event].name + " → " + state}</h3>
        <p>{note}</p>
      </div>
    </div>
    <Controls step={step} count={player.length} move={move} />
  </>;
}

const jobs = [
  { id: "A", start: 0, burst: 6 },
  { id: "B", start: 1, burst: 2 },
  { id: "C", start: 3, burst: 1 },
];
const policies = ["FCFS", "SJF", "Round robin", "SRT"] as const;
const rules = [
  "First come first served. A runs to completion. B arrived before C, so B goes next.",
  "Shortest job first. A is the only job at time 0. When A finishes, C has the shorter burst.",
  "Each turn lasts at most 2 units. At time 4, A is ahead of C because A rejoined the queue at time 2.",
  "Shortest remaining time. At time 1, B needs 2 units and A still needs 5. B pre-empts A. At time 3, C needs just 1 unit.",
];

// One CPU, no I/O and zero switching cost. Each block spans a continuous run.
function schedule(policy: typeof policies[number]) {
  const waiting = jobs.map(job => ({ ...job, left: job.burst }));
  const queue: typeof waiting = [];
  const blocks: { id: string; start: number; end: number }[] = [];
  let time = 0;
  const admit = () => {
    while (waiting.length && waiting[0].start <= time) queue.push(waiting.shift()!);
  };
  admit();
  while (queue.length) {
    if (policy === "SJF" || policy === "SRT") queue.sort((a, b) => a.left - b.left || a.start - b.start);
    const job = queue.shift()!;
    const limit = policy === "Round robin" ? 2 : policy === "SRT" && waiting.length ? waiting[0].start - time : job.left;
    const length = Math.min(job.left, limit);
    blocks.push({ id: job.id, start: time, end: time + length });
    time += length;
    job.left -= length;
    admit();
    if (job.left) queue.push(job);
  }
  return { blocks, time };
}

function JobTable({ blocks }: { blocks?: ReturnType<typeof schedule>["blocks"] }) {
  return <table className="os16-table" aria-label="Jobs on one CPU">
    <thead><tr><th>Job</th><th>Arrival</th><th>CPU time</th>{blocks && <th>Finish</th>}</tr></thead>
    <tbody>{jobs.map(job => <tr key={job.id}>
      <th scope="row">{job.id}</th><td>{job.start}</td><td>{job.burst}</td>
      {blocks && <td>{blocks.filter(block => block.id === job.id).at(-1)?.end}</td>}
    </tr>)}</tbody>
  </table>;
}

function Scheduling() {
  const [policy, setPolicy] = useState(0);
  const { blocks, time } = schedule(policies[policy]);
  return <>
    <h2>Who gets the CPU next?</h2>
    <Choices label="Scheduling policy" options={[...policies]} selected={policy} onChange={setPolicy} />
    <div className="os16-split" aria-live="polite">
      <JobTable blocks={blocks} />
      <p>{rules[policy]}</p>
    </div>
    <div className="os16-gantt" role="img" aria-label={policies[policy] + ". " + blocks.map(b => b.id + " runs from " + b.start + " to " + b.end).join(". ")}>
      <div>{blocks.map(block => <strong key={block.start} data-job={block.id} style={{ flex: block.end - block.start }}>{block.id}</strong>)}</div>
      <div>{Array.from({ length: time + 1 }, (_, i) => <span key={i}>{i}</span>)}</div>
    </div>
    <p className="reading-note">One CPU · Time in units · No switching cost</p>
  </>;
}

const paging = [
  { page: 1, title: "Page hit", note: "Page 1 is in frame 3. With 16 bytes per page, offset 5 maps to byte 3 × 16 + 5 = 53 in RAM." },
  { page: 2, title: "Page fault", note: "The next read needs page 2, offset 5. The present bit is 0. The process must wait while the OS fetches the page from disk." },
  { page: 0, title: "Choose a victim", note: "Both allocated frames are full. FIFO selects page 0 because it arrived first. It is unchanged, so the OS can discard its copy in RAM." },
  { page: 2, title: "Update the page table", note: "The OS marks page 0 absent and loads page 2 into frame 1. It records that mapping and marks page 2 present." },
  { page: 2, title: "Retry the read", note: "Page 2 is now in frame 1. The offset stays 5. The physical address is 1 × 16 + 5 = 21." },
];

function PageTable({ replaced = false, page }: { replaced?: boolean; page?: number }) {
  const frames = replaced ? [null, 3, 1] : [1, 3, null];
  return <table className="os16-table" aria-label="Page table">
    <thead><tr><th>Page</th><th>Present</th><th>Frame</th></tr></thead>
    <tbody>{frames.map((frame, i) =>
      <tr key={i} aria-current={page === i ? "step" : undefined}>
        <th scope="row">{i}</th><td>{Number(frame !== null)}</td><td>{frame ?? "—"}</td>
      </tr>
    )}</tbody>
  </table>;
}

function Paging() {
  const [step, move] = useState(0);
  const { page, title, note } = paging[step];
  return <>
    <h2>What if the page is missing?</h2>
    <div className="os16-split">
      <PageTable replaced={step >= 3} page={page} />
      <div aria-live="polite"><h3>{title}</h3><p>{note}</p></div>
    </div>
    <Controls step={step} count={paging.length} move={move} />
  </>;
}

const expressions = [[8, 2, 3, "+", "−"], [8, 2, "−", 3, "+"]] as const;

function Rpn() {
  const [example, choose] = useState(0);
  const [step, move] = useState(0);
  const expression = expressions[example];
  const stack: number[] = [];
  let action = "Read from left to right. Push each number. An operator uses the top two values.";
  for (const token of expression.slice(0, step)) {
    if (typeof token === "number") {
      stack.push(token);
      action = "Push " + token + " onto the stack.";
    } else {
      const right = stack.pop()!;
      const left = stack.pop()!;
      const result = token === "+" ? left + right : left - right;
      stack.push(result);
      action = `Pop ${right} first, then ${left}. Calculate ${left} ${token} ${right} = ${result}. Push ${result}.`;
    }
  }
  return <>
    <h2>Which value comes off the stack first?</h2>
    <Choices label="Expression" options={["8 − (2 + 3)", "(8 − 2) + 3"]} selected={example} onChange={i => { choose(i); move(0); }} />
    <div className="os16-split">
      <div className="os16-stack" role="img" aria-label={stack.length ? "Stack from bottom to top. " + stack.join(", ") : "Empty stack"}>
        {[2, 1, 0].map(i => <div key={i} data-top={i === stack.length - 1}>
          <strong>{stack[i]}</strong><span>{i === stack.length - 1 && "← Top"}</span>
        </div>)}
      </div>
      <div aria-live="polite">
        <div className="os16-rpn">RPN {expression.map((token, i) =>
          <span aria-current={step === i + 1 ? "step" : undefined} key={i}>{token}</span>
        )}</div>
        <p>{action}</p>
        {step === expression.length && <h3>Final result · {stack[0]}</h3>}
      </div>
    </div>
    <Controls step={step} count={expression.length + 1} move={move} />
  </>;
}

export function Chapter16Lab({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "17": return <ProcessTrace />;
    case "18": return <Scheduling />;
    case "19": return <Paging />;
    case "20": return <Rpn />;
    default: return null;
  }
}
