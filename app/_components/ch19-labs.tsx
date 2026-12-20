"use client";

import { useState } from "react";
import { Steps } from "./asm-tools";
import { Choices } from "./software-tools";
import "./asm-reading.css";
import "./ch19-labs.css";

function BinarySearch() {
  const numbers = [3, 6, 9, 12, 15, 18, 21];
  return <table className="alg19-table alg19-search" aria-label="Binary search for 15. Each highlighted cell is the midpoint.">
    <thead><tr><th scope="col">Index</th>{numbers.map((v, i) => <th scope="col" key={v}>{i}</th>)}</tr></thead>
    <tbody>{[[0, 6], [4, 6], [4, 4]].map(([low, high]) =>
      <tr key={low + "-" + high}>
        <th scope="row">{low} … {high}</th>
        {numbers.map((v, i) => <td key={v} data-mid={i === Math.floor((low + high) / 2)}>
          {i < low || i > high ? "–" : v}
        </td>)}
      </tr>)}</tbody>
  </table>;
}

function LinkedList() {
  return <>
    <table className="alg19-table" aria-label="Insert 6 at index 1. The head remains at index 0.">
      <thead>
        <tr><th scope="col" rowSpan={2}>Index</th><th scope="colgroup" colSpan={2}>Before</th><th scope="colgroup" colSpan={2}>After</th></tr>
        <tr><th scope="col">Data</th><th scope="col">Next</th><th scope="col">Data</th><th scope="col">Next</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">0</th><td>3</td><td>2</td><td>3</td><td data-mid>1</td></tr>
        <tr><th scope="row">1</th><td>Free</td><td>−1</td><td data-mid>6</td><td data-mid>2</td></tr>
        <tr><th scope="row">2</th><td>9</td><td>−1</td><td>9</td><td>−1</td></tr>
      </tbody>
    </table>
    <p className="alg19-links">From head 0, follow indices <strong>0 → 1 → 2 → −1</strong>.</p>
  </>;
}

function SumTrace() {
  return <table className="alg19-table" aria-label="Calls from top to bottom. Read the return values from bottom to top.">
    <thead><tr><th scope="col">Call ↓</th><th scope="col">Work</th><th scope="col">Return ↑</th></tr></thead>
    <tbody>
      <tr><th scope="row">Sum(3)</th><td>3 + Sum(2)</td><td>3 + 3 = 6</td></tr>
      <tr><th scope="row">Sum(2)</th><td>2 + Sum(1)</td><td>2 + 1 = 3</td></tr>
      <tr><th scope="row">Sum(1)</th><td>1 + Sum(0)</td><td>1 + 0 = 1</td></tr>
      <tr data-mid><th scope="row">Sum(0)</th><td>Base case</td><td>0</td></tr>
    </tbody>
  </table>;
}

export function Chapter19Figure({ lesson }: { lesson: string }) {
  if (lesson === "25") return <BinarySearch />;
  if (lesson === "26") return <LinkedList />;
  return <SumTrace />;
}

// Count only comparisons between data values, excluding loop bounds.
function sortTrace(input: number[], bubble: boolean) {
  const a = [...input];
  let comparisons = 0;
  let moves = 0;
  const snapshot = (note: string) => ({ values: [...a], comparisons, moves, note });
  const passes = [snapshot(bubble ? "Compare neighbours from left to right. Which value reaches the end?" :
    "The first item starts the sorted prefix. Where will the next item go?")];
  for (let i = 1; i < a.length; i++) {
    if (bubble) {
      const before = moves;
      const end = a.length - i;
      for (let j = 0; j < end; j++) {
        comparisons++;
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          moves++;
        }
      }
      if (before === moves) {
        passes.push(snapshot("No swaps. The array is sorted, so stop here."));
        break;
      }
      const swaps = moves - before;
      passes.push(snapshot(a[end] + " reaches its final position after " + swaps + (swaps === 1 ? " adjacent swap." : " adjacent swaps.")));
    } else {
      const value = a[i];
      let j = i;
      while (j > 0) {
        comparisons++;
        if (a[j - 1] <= value) break;
        a[j] = a[j - 1];
        j--;
        moves++;
      }
      a[j] = value;
      passes.push(snapshot(j === i ? value + " is already in order. No shifts." :
        "Shift " + (i - j) + " larger " + (i - j === 1 ? "item" : "items") + " right. Insert " + value + " at index " + j + "."));
    }
  }
  return passes;
}

const orders = [[7, 3, 5, 2], [2, 3, 5, 7], [7, 5, 3, 2]];
const sorts = orders.map(a => [sortTrace(a, true), sortTrace(a, false)]);

function Sort() {
  const [order, setOrder] = useState(0);
  const [pass, setPass] = useState(0);
  const traces = sorts[order];
  return <>
    <h2>How much work does each sort do?</h2>
    <Choices label="Starting order" options={["Mixed", "Already sorted", "Reversed"]} selected={order}
      onChange={i => { setOrder(i); setPass(0); }} />
    <div className="alg19-pair alg19-sorts" aria-live="polite">
      {traces.map((trace, i) => {
        const current = Math.min(pass, trace.length - 1);
        const { values, comparisons, moves, note } = trace[current];
        const done = current === trace.length - 1;
        return <div key={i}>
          <h3>{i ? "Insertion sort" : "Bubble sort"} · {done ? "Done" : current ? "Pass " + current : "Start"}</h3>
          <div className="alg19-values" role="img" aria-label={"Array " + values.join(", ")}>
            {values.map((v, j) => <span key={v} data-sorted={done || (i ? j <= current : j >= values.length - current)}>{v}</span>)}
          </div>
          <p>Key comparisons <strong>{comparisons}</strong> · {i ? "Shifts" : "Swaps"} <strong>{moves}</strong></p>
          <p>{note}</p>
        </div>;
      })}
    </div>
    <Steps current={pass} count={orders[order].length - 1} action="Next pass" onChange={setPass} />
  </>;
}

// New keys share the same starting tree. Reset the tree when changing the target.
const tree = [
  { key: 8, x: 210, y: 28 },
  { key: 4, x: 92, y: 105 },
  { key: 12, x: 328, y: 105 },
  { key: 6, x: 160, y: 182 },
];
const searches = [
  { path: [8, 4, 6], insert: null },
  { path: [8, 4, 6], insert: { key: 5, x: 92, y: 259 } },
  { path: [8, 12], insert: { key: 10, x: 260, y: 182 } },
];

function Tree() {
  const [choice, setChoice] = useState(0);
  const [step, setStep] = useState(0);
  const { path, insert } = searches[choice];
  const target = insert?.key ?? 6;
  const current = path[step];
  const side = current > target ? "left" : "right";
  const added = insert && step === path.length;
  const nodes = added ? [...tree, insert] : tree;
  const edges = [[0, 1], [0, 2], [1, 3]];
  if (added) edges.push([nodes.findIndex(n => n.key === path.at(-1)), tree.length]);
  const visited = added ? [...path, target] : path.slice(0, step + 1);
  const description = edges.map(([a, b]) => {
    const child = nodes[b];
    return nodes[a].key + (child.x < nodes[a].x ? " left " : " right ") + child.key;
  }).join(", ");
  return <>
    <h2>Which link should we follow?</h2>
    <Choices label="Tree operation" options={["Find 6", "Insert 5", "Insert 10"]} selected={choice}
      onChange={i => { setChoice(i); setStep(0); }} />
    <div className="alg19-pair">
      <svg className="alg19-tree" viewBox="0 0 420 288" role="img" aria-label={"Binary search tree. " + description}>
        {edges.map(([a, b]) => <line key={b} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          data-visited={visited.includes(nodes[b].key)} />)}
        {nodes.map(({ key, x, y }) => <g key={key} data-current={key === visited.at(-1)} data-visited={visited.includes(key)}>
          <circle cx={x} cy={y} r="25" /><text x={x} y={y + 9}>{key}</text>
        </g>)}
      </svg>
      <div aria-live="polite">
        <h3>Path · {visited.join(" → ")}</h3>
        {added ? <p>Attach {target} as the left child of {path.at(-1)}. Both of its child links start empty.</p> :
          current === target ? <p>Found {target} after {visited.length} comparisons. Stop here.</p> :
          <p>{target} is {current > target ? "less" : "greater"} than {current}. {step + 1 === path.length ?
            "The " + side + " link is empty. Where will the new leaf go?" :
            "Follow the " + side + " link. Which value comes next?"}</p>}
      </div>
    </div>
    <Steps current={step} count={path.length - (insert ? 0 : 1)} action="Next step" onChange={setStep} />
  </>;
}

function stackTrace(n: number) {
  const stack: number[] = [];
  const events: { frames: number[]; title: string; note: string }[] = [];
  function sum(k: number): number {
    stack.unshift(k);
    events.push({ frames: [...stack], title: "Call Sum(" + k + ")", note: k ?
      "Keep n = " + k + " and the return address in this frame. Call Sum(" + (k - 1) + ") before adding." :
      "The base case returns 0. No further calls are needed." });
    const child = k === 0 ? 0 : sum(k - 1);
    const value = k + child;
    stack.shift();
    events.push({ frames: [...stack], title: "Sum(" + k + ") returns " + value,
      note: (k ? k + " + " + child + " = " + value + ". " : "") + "Pop the frame. " +
        (stack.length ? "Resume Sum(" + stack[0] + ") with " + stack[0] + " + " + value + "." : "The original caller receives " + value + ".") });
    return value;
  }
  sum(n);
  return events;
}

const sums = [2, 3, 4].map(stackTrace);

function Stack() {
  const [choice, setChoice] = useState(1);
  const [step, setStep] = useState(0);
  const events = sums[choice];
  const { frames, title, note } = events[step];
  return <>
    <h2>What stays on the call stack?</h2>
    <Choices label="Starting call" options={["Sum(2)", "Sum(3)", "Sum(4)"]} selected={choice}
      onChange={i => { setChoice(i); setStep(0); }} />
    <div className="alg19-pair">
      <div className="alg19-stack">
        {frames.length ? frames.map((k, i) => <div key={k}>
          <span>{!i && "Top"}</span><strong>Sum({k})</strong><span>n = {k}</span>
        </div>) : <p>Stack empty</p>}
      </div>
      <div aria-live="polite"><h3>{title}</h3><p>{note}</p></div>
    </div>
    <Steps current={step} count={events.length - 1} action="Next step" onChange={setStep} />
  </>;
}

export function Chapter19Lab({ lesson }: { lesson: string }) {
  if (lesson === "25") return <Sort />;
  if (lesson === "26") return <Tree />;
  return <Stack />;
}
