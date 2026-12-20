"use client";

import { useState } from "react";
import { Choices } from "./software-tools";

const testScores = ["14", "18", "9", "17", "12"];
const samples = [
  { lines: testScores, reason: "The reader appends five integers. Divide their sum by the count." },
  { lines: [], reason: "Opening succeeds. The loop runs zero times and the report checks for an empty list." },
  { lines: null, reason: "Opening raises FileNotFoundError. The handler prints a warning. The function returns the empty list." },
];

export function LabFiles({ homework = false }: { homework?: boolean }) {
  const files = homework ? ["Scores.txt", "Easy.txt"] : ["Scores.txt", "Data.txt"];
  return <span className="practice-files">Test files
    {files.map(name => <a key={name} download={name}
      href={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/notes/a2-practical/" + name}>{name} ↓</a>)}
  </span>;
}

export function ScoreFigure() {
  const values = testScores.map(Number);
  return <table className="reading-comparison">
    <thead><tr><th scope="col">Line</th><th scope="col">Integer</th><th scope="col">Total</th></tr></thead>
    <tbody>{values.map((value, i) => <tr key={i}><th scope="row">&quot;{value}&quot;</th><td>{value}</td>
      <td>{values.slice(0, i + 1).reduce((a, b) => a + b, 0)}</td></tr>)}</tbody>
  </table>;
}

export function ScoreLab() {
  const [index, select] = useState(0);
  const [visible, show] = useState(false);
  const { lines, reason } = samples[index];
  const values = lines?.map(Number) ?? [];
  const total = values.reduce((a, b) => a + b, 0);
  const output = values.length
    ? "Count " + values.length + "  Total " + total + "  Mean " + (total / values.length).toFixed(1)
    : (lines ? "" : "File missing\n") + "No scores loaded";
  return <>
    <h2>Which lines will the program print?</h2>
    <p>The reader reports a missing file. The report function displays a message for an empty list.</p>
    <Choices label="File test" options={["Five scores", "Empty file", "Missing file"]} selected={index}
      onChange={i => { select(i); show(false); }} />
    <div className="paper-worked">
      <div><h3>Scores.txt</h3>
        <pre className="paper-code">{lines ? lines.join("\n") || "(no lines)" : "(file absent)"}</pre>
      </div>
      <div className="reading-reveal">
        <button type="button" aria-expanded={visible} onClick={() => show(!visible)}>{visible ? "Hide output" : "Check prediction"}</button>
        <div aria-live="polite">{visible && <><pre className="paper-code">{output}</pre><p>{reason}</p></>}</div>
      </div>
    </div>
  </>;
}
