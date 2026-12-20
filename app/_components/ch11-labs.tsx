"use client";

import { useState } from "react";
import { Choices, Listing, Sequence } from "./software-tools";
import "./software.css";
import "./ch11-labs.css";

function PackLab() {
  const [choice, select] = useState(1);
  const total = [3, 19, 20, 21][choice];
  const full = Math.floor(total / 4);
  const loose = total % 4;
  return (
    <>
      <h2>Which value counts the full boxes?</h2>
      <Choices label="Number of pencils" options={["3 pencils", "19 pencils", "20 pencils", "21 pencils"]} selected={choice} onChange={select} />
      <div className="ch11-boxes" aria-hidden="true">
        {Array.from({ length: 6 }, (_, box) => (
          <div key={box} data-full={box < full}>
            {Array.from({ length: 4 }, (_, slot) => <span key={slot} data-used={box * 4 + slot < total} />)}
          </div>
        ))}
      </div>
      <div aria-live="polite">
        <Sequence items={[
          ["Input", total + " pencils"],
          [total + " DIV 4", full + " full " + (full === 1 ? "box" : "boxes")],
          [total + " MOD 4", loose + " left over"],
        ]} />
      </div>
      <p>Each box holds four. Check the result by counting back. <strong>{full} × 4 + {loose} = {total}</strong>.</p>
    </>
  );
}

function BoundaryLab() {
  const [choice, select] = useState(2);
  const marks = [39, 40, 69, 70, 71];
  const mark = marks[choice];
  const distinction = mark >= 70;
  const pass = mark >= 40;
  return (
    <>
      <h2>At 70, which branch runs?</h2>
      <Choices label="Mark" options={marks.map(value => "Mark " + value)} selected={choice} onChange={select} />
      <div className="ch11-trace">
        <Listing lines={[
          "IF Mark >= 70 THEN",
          '   OUTPUT "Distinction"',
          "ELSE",
          "   IF Mark >= 40 THEN",
          '      OUTPUT "Pass"',
          "   ELSE",
          '      OUTPUT "Retry"',
          "   ENDIF",
          "ENDIF",
        ]} active={distinction ? 1 : pass ? 4 : 6} />
        <div aria-live="polite">
          <p>{mark} ≥ 70 is <strong>{distinction ? "TRUE" : "FALSE"}</strong>.</p>
          <p>{distinction ? "Skip the entire ELSE branch. The second test never runs." : <>{mark} ≥ 40 is <strong>{pass ? "TRUE" : "FALSE"}</strong>.</>}</p>
          <p>Output <strong className="reading-second">{distinction ? "Distinction" : pass ? "Pass" : "Retry"}</strong></p>
        </div>
      </div>
    </>
  );
}

function LoopLab() {
  const [choice, select] = useState(0);
  const start = [3, 2, 0][choice];
  const pre = Array.from({ length: 3 - start }, (_, i) => start + i + 1);
  const post = pre.length ? pre : [start + 1];
  return (
    <>
      <h2>Can the body run zero times?</h2>
      <Choices label="Initial value of N" options={["N starts at 3", "N starts at 2", "N starts at 0"]} selected={choice} onChange={select} />
      <div className="ch11-trace ch11-loops" aria-live="polite">
        <div>
          <pre className="paper-code">{"WHILE N < 3\n   N ← N + 1\nENDWHILE"}</pre>
          <p>Test before adding</p>
          <p><strong>{[start, ...pre].join(" → ")}</strong> · {pre.length} {pre.length === 1 ? "update" : "updates"}</p>
        </div>
        <div>
          <pre className="paper-code">{"REPEAT\n   N ← N + 1\nUNTIL N >= 3"}</pre>
          <p>Test after adding</p>
          <p><strong>{[start, ...post].join(" → ")}</strong> · {post.length} {post.length === 1 ? "update" : "updates"}</p>
        </div>
      </div>
      <p>{pre.length ? "Both loops reach 3. Now start at 3 and compare their final values." : "WHILE skips the update. REPEAT adds one before it can check the condition."}</p>
    </>
  );
}

function ReturnLab() {
  const [step, select] = useState(0);
  return (
    <>
      <h2>Where does the return value go?</h2>
      <Choices label="Evaluate the expression" options={["1 Call", "2 Calculate", "3 Return", "4 Assign"]} selected={step} onChange={select} />
      <div className="ch11-trace">
        <Listing lines={[
          "FUNCTION Double(N : INTEGER) RETURNS INTEGER",
          "   RETURN N * 2",
          "ENDFUNCTION",
          "DECLARE Total : INTEGER",
          "Total ← 5 + Double(3)",
        ]} active={[4, 1, 4, 4][step]} />
        <div aria-live="polite">
          <p><strong>{["5 + Double(3)", "3 × 2 = 6", "5 + 6", "Total ← 11"][step]}</strong></p>
          <p>{[
            "Pass the argument 3 to the function. The parameter N receives 3.",
            "The function evaluates N * 2 and returns the integer 6.",
            "Replace Double(3) with 6. The caller still has to add 5.",
            "Store 11 in Total. No OUTPUT statement ran, so nothing appeared on the console.",
          ][step]}</p>
        </div>
      </div>
    </>
  );
}

function PassingLab() {
  const [mode, choose] = useState(0);
  const [step, select] = useState(0);
  const ref = mode === 1;
  const change = step > 0;
  const caller = ref && change ? 11 : 10;
  return (
    <>
      <h2>Will Score change after the call?</h2>
      <div className="ch11-modes">
        <Choices label="Passing method" options={["BYVAL", "BYREF"]} selected={mode} onChange={choose} />
        <Choices label="Trace the call" options={["On entry", "After adding", "Back in caller"]} selected={step} onChange={select} />
      </div>
      <div className="ch11-trace">
        <Listing lines={[
          "PROCEDURE AddOne(" + (ref ? "BYREF" : "BYVAL") + " X : INTEGER)",
          "   X ← X + 1",
          "ENDPROCEDURE",
          "Score ← 10",
          "CALL AddOne(Score)",
          "OUTPUT Score",
        ]} active={[4, 1, 5][step]} />
        <div aria-live="polite">
          <p>Caller · Score = <strong>{caller}</strong></p>
          <p>{step === 2 ? <>Output · <strong className="reading-second">{caller}</strong></> : <>Procedure · X = <strong>{change ? 11 : 10}</strong></>}</p>
          <p>{ref ? "X refers to Score. An assignment to X writes to Score itself." : "X holds a copy. An assignment to X leaves Score unchanged."}</p>
        </div>
      </div>
    </>
  );
}

export function Chapter11Lab({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "52": return <PackLab />;
    case "53": return <BoundaryLab />;
    case "54": return <LoopLab />;
    case "55": return <ReturnLab />;
    case "56": return <PassingLab />;
    default: return null;
  }
}
