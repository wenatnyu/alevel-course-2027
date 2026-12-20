"use client";

import { useState } from "react";
import { Choices } from "./software-tools";
import "./ch10-labs.css";

function Stepper({ step, last, move, first = 0 }: { step: number; last: number; first?: number; move: (next: number) => void }) {
  return (
    <div className="sw-steps" role="group" aria-label="Trace controls">
      <button type="button" onClick={() => move(first)} disabled={step === first}>Reset</button>
      <button type="button" onClick={() => move(step - 1)} disabled={step === first}>Back</button>
      <span>Step {step} / {last}</span>
      <button type="button" onClick={() => move(step + 1)} disabled={step === last}>Next step</button>
    </div>
  );
}

function RecordLab() {
  const [field, setField] = useState(1);
  const [after, toggle] = useState(0);
  const rows = [
    ["Title", "STRING", '"Orbit"', '"Tides"'],
    ["Pages", "INTEGER", "120", "132"],
    ["Price", "REAL", "8.50", "9.00"],
    ["InStock", "BOOLEAN", "TRUE", "FALSE"],
  ];
  const [name, , original, value] = rows[field];
  return (
    <>
      <h2>Which field changes?</h2>
      <Choices label="Field to update" options={rows.map(row => row[0])} selected={field}
        onChange={i => { setField(i); toggle(0); }} />
      <div className="ds10-split">
        <table className="ds10-table">
          <thead><tr><th>Book</th><th>Type</th><th>Value</th></tr></thead>
          <tbody>{rows.map(([key, type, before, changed], i) =>
            <tr key={key} data-current={field === i}><th scope="row">{key}</th><td>{type}</td><td>{field === i && after ? changed : before}</td></tr>
          )}</tbody>
        </table>
        <div>
          <code>Book.{name} ← {value}</code>
          <Choices label="Assignment preview" options={["Before", "After"]} selected={after} onChange={toggle} />
          <p aria-live="polite">{after ? <>The new value is <strong>{value}</strong>. The other three fields keep their values.</> : <>Book.{name} currently holds <strong>{original}</strong>. Predict the result of the assignment.</>}</p>
        </div>
      </div>
    </>
  );
}

function SearchLab() {
  const [choice, select] = useState(0);
  const [step, move] = useState(0);
  const data = [8, 3, 6, 1, 6];
  const targets = [6, 4, 8];
  const target = targets[choice];
  const first = data.indexOf(target);
  const last = first < 0 ? data.length : first + 1;
  const found = step === first + 1 && first >= 0;
  return (
    <>
      <h2>When does a linear search stop?</h2>
      <Choices label="Search target" options={targets.map(n => "Find " + n)} selected={choice}
        onChange={i => { select(i); move(0); }} />
      <table className="ds10-table ds10-line">
        <tbody>
          <tr><th>Index</th>{data.map((v, i) => <th data-current={i + 1 === step} key={i}>{i + 1}</th>)}</tr>
          <tr><th>Data</th>{data.map((v, i) => <td key={i} data-done={i < step} data-current={i + 1 === step}>{v}</td>)}</tr>
        </tbody>
      </table>
      <p aria-live="polite">{!step ? "Start at index 1. Report the first matching index or 0 if the target is missing."
        : found ? <><strong>Match at index {step}.</strong> Stop after {step} {step === 1 ? "comparison" : "comparisons"}. Position = {step}.</>
        : step === last ? <>No match in all {step} cells. <strong>Position = 0.</strong> The loop ends before it reads Data[6].</>
        : <>Data[{step}] is {data[step - 1]}. It differs from {target}, so compare Data[{step + 1}] next.</>}</p>
      <Stepper step={step} last={last} move={move} />
    </>
  );
}

// Snapshots are taken after each comparison. The pass boundary is inclusive.
function traceSort(input: number[]) {
  const data = [...input];
  const trace = [{ values: [...data], left: -1, fixed: data.length, note: "Compare the first two values. For ascending order, swap only if the left value is larger." }];
  for (let end = data.length - 1; end > 0; end--) {
    let changed = false;
    for (let i = 0; i < end; i++) {
      const a = data[i], b = data[i + 1];
      if (a > b) {
        [data[i], data[i + 1]] = [b, a];
        changed = true;
      }
      const passEnds = i + 1 === end;
      const done = passEnds && (!changed || end === 1);
      const action = a > b ? "Swap" : "Keep";
      const result = !passEnds ? "" : !changed ? " No swaps this pass. Stop."
        : done ? " Only one value remains outside the sorted tail. Stop." : " " + data[end] + " is in place. Shorten the next pass.";
      trace.push({ values: [...data], left: i, fixed: done ? 0 : passEnds ? end : end + 1,
        note: "Pass " + (data.length - end) + ". " + action + " " + a + " and " + b + "." + result });
    }
    if (!changed) break;
  }
  return trace;
}

function SortLab() {
  const [choice, select] = useState(0);
  const [step, move] = useState(0);
  const trace = traceSort(choice ? [1, 2, 4, 5] : [5, 1, 4, 2]);
  const { values, left, fixed, note } = trace[step];
  return (
    <>
      <h2>Follow one adjacent pair at a time</h2>
      <Choices label="Starting array" options={["Unsorted", "Already sorted"]} selected={choice}
        onChange={i => { select(i); move(0); }} />
      <table className="ds10-table ds10-line">
        <tbody>
          <tr><th>Index</th>{values.map((_, i) => <th key={i}>{i + 1}</th>)}</tr>
          <tr><th>Value</th>{values.map((v, i) => <td key={i} data-pair={left >= 0 && (i === left || i === left + 1)} data-current={i >= fixed}>{v}</td>)}</tr>
        </tbody>
      </table>
      <p className="reading-note">The underline marks the pair just compared. Shading marks final positions.</p>
      <p aria-live="polite">{note}</p>
      <Stepper step={step} last={trace.length - 1} move={move} />
    </>
  );
}

function GridLab() {
  const grid = [[3, 1, 7], [4, 8, 5], [9, 2, 6]];
  const [cell, setCell] = useState(0);
  const row = Math.floor(cell / grid[0].length), col = cell % grid[0].length;
  return (
    <>
      <h2>Which index changes first?</h2>
      <p>Select any cell or step through the nested loops. The outer loop chooses the row.</p>
      <div className="ds10-split">
        <table className="ds10-table ds10-grid">
          <thead><tr><th>Grid</th>{grid[0].map((_, i) => <th scope="col" key={i} data-current={col === i}>Col {i + 1}</th>)}</tr></thead>
          <tbody>{grid.map((line, r) =>
            <tr key={r}>
              <th scope="row" data-current={r === row}>Row {r + 1}</th>
              {line.map((val, c) => <td key={c} data-current={r === row && c === col}>
                <button type="button" aria-pressed={r === row && c === col} onClick={() => setCell(r * grid[0].length + c)}
                  aria-label={"Row " + (r + 1) + ", column " + (c + 1) + ", value " + val}>{val}</button>
              </td>)}
            </tr>
          )}</tbody>
        </table>
        <div aria-live="polite">
          <p>Grid[{row + 1}, {col + 1}] holds <strong>{grid[row][col]}</strong>.</p>
          <p>{cell === 8 ? "Both loops have finished. All nine values have been visited."
            : col === 2 ? "The row is complete. Advance the row and reset the column to 1."
            : "Stay on row " + (row + 1) + " and advance to column " + (col + 2) + "."}</p>
        </div>
      </div>
      <Stepper step={cell + 1} first={1} last={9} move={i => setCell(Math.max(i - 1, 0))} />
    </>
  );
}

function FileLab() {
  const [empty, select] = useState(0);
  const [step, move] = useState(0);
  const lines = empty ? [] : ["Ada", "Kai", "Mo", "Lin"];
  const read = lines.slice(0, step);
  const eof = step === lines.length;
  return (
    <>
      <h2>Is another line available?</h2>
      <Choices label="Names.txt contents" options={["Four lines", "Empty file"]} selected={empty}
        onChange={i => { select(i); move(0); }} />
      <div className="ds10-split">
        <table className="ds10-table">
          <thead><tr><th>Names.txt</th><th>Line</th><th>State</th></tr></thead>
          <tbody>
            {lines.length ? lines.map((v, i) => <tr key={v} data-current={step === i}><td>{i + 1}</td><td>{v}</td><td>{i < step ? "Read" : i === step ? "Next" : "Waiting"}</td></tr>)
              : <tr><td colSpan={3}>No lines</td></tr>}
          </tbody>
        </table>
        <div aria-live="polite">
          <p>EOF(&quot;Names.txt&quot;) is <strong>{eof ? "TRUE" : "FALSE"}</strong>.</p>
          <p>{eof ? "Leave the loop and close the file." : "The next READFILE will read " + lines[step] + "."}</p>
          <p>Output so far · {read.length ? read.join(", ") : "none"}</p>
        </div>
      </div>
      <Stepper step={step} last={lines.length} move={move} />
    </>
  );
}

function EndsLab() {
  const [step, move] = useState(0);
  const operations = ["Add A", "Add B", "Remove", "Add C", "Remove"];
  const stack: string[] = [], queue: string[] = [];
  let message = "Both structures start empty. Predict the next item removed from each.";
  for (const action of operations.slice(0, step)) {
    if (action === "Remove") {
      message = "The stack returns " + stack.pop() + " (latest). The queue returns " + queue.shift() + " (earliest).";
    } else {
      const item = action.slice(-1);
      stack.push(item);
      queue.push(item);
      message = "Push " + item + " onto the stack. Enqueue " + item + " at the rear of the queue.";
    }
  }
  return (
    <>
      <h2>Same operations, different removals</h2>
      <p>{operations.map((op, i) => <span key={i}>{i > 0 && " → "}<span className={step === i + 1 ? "ds10-mark" : ""}>{op}</span></span>)}</p>
      <table className="ds10-table">
        <thead><tr><th>Structure</th><th>Contents</th><th>Next out</th></tr></thead>
        <tbody>
          <tr><th scope="row">Stack · bottom first</th><td>{stack.join(" · ") || "Empty"}</td><td data-current={!!stack.length}>{stack[stack.length - 1] ?? "—"}</td></tr>
          <tr><th scope="row">Queue · front first</th><td>{queue.join(" · ") || "Empty"}</td><td data-current={!!queue.length}>{queue[0] ?? "—"}</td></tr>
        </tbody>
      </table>
      <p aria-live="polite">{message}</p>
      <Stepper step={step} last={operations.length} move={move} />
    </>
  );
}

function LinkLab() {
  const [step, move] = useState(0);
  const names = ["Mina", "Chen", step ? "Bea" : "Free", step === 3 ? "Free" : "Ayo", "Free"];
  const links = [step ? 3 : 4, -1, step === 3 ? 2 : step ? 4 : 5, step === 3 ? 5 : 2, -1];
  if (step >= 2) names[2] = "Beatrice";
  const free = [3, 5, 5, 4][step];
  function follow(first: number) {
    const chain = [];
    for (let i = first; i !== -1; i = links[i - 1]) chain.push(i);
    return chain;
  }
  return (
    <>
      <h2>Which links change?</h2>
      <Choices label="Linked list operation" options={["Start", "1 Insert Bea", "2 Rename Bea", "3 Delete Ayo"]} selected={step} onChange={move} />
      <div className="ds10-split">
        <table className="ds10-table">
          <thead><tr><th>Index</th><th>Data</th><th>Next</th></tr></thead>
          <tbody>{names.map((name, i) =>
            <tr key={i} data-current={step > 0 && (i === 2 || (step === 1 && i === 0) || (step === 3 && i === 3))}>
              <th scope="row">{i + 1}</th><td>{name}</td><td>{links[i]}</td>
            </tr>
          )}</tbody>
        </table>
        <div aria-live="polite">
          <p>Head · <strong>{follow(1).join(" → ")} → −1</strong></p>
          <p>Free · {follow(free).join(" → ")} → −1</p>
          <p>{["Start at node 1. The next name is at node 4. A link of −1 ends a chain.",
            "Take free node 3, point it to 4, then link 1 to 3. The free list now starts at 5.",
            "Change only Data at index 3. The links stay the same.",
            "Link 3 to 2 to bypass 4. Return 4 to the front of the free list."][step]}</p>
        </div>
      </div>
    </>
  );
}

export function Chapter10Lab({ lesson }: { lesson: string }) {
  const labs: Record<string, () => React.JSX.Element> = { "45": RecordLab, "46": SearchLab, "47": SortLab, "48": GridLab, "49": FileLab, "50": EndsLab, "51": LinkLab };
  const Lab = labs[lesson];
  return Lab ? <Lab /> : null;
}
