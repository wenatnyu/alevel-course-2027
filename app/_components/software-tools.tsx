"use client";

import type { ReactNode } from "react";

export function Choices({ label, options, selected, onChange }: {
  label: string;
  options: string[];
  selected: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="sw-choices" role="group" aria-label={label}>
      {options.map((name, i) => (
        <button key={name} type="button" aria-pressed={i === selected} onClick={() => onChange(i)}>{name}</button>
      ))}
    </div>
  );
}

export function Sequence({ items }: { items: [string, ReactNode][] }) {
  return (
    <ol className="sw-sequence">
      {items.map(([name, detail]) => <li key={name}><strong>{name}</strong><span>{detail}</span></li>)}
    </ol>
  );
}

export function StepControls({ label, steps, current, setCurrent }: {
  label: string;
  steps: number;
  current: number;
  setCurrent: (n: number) => void;
}) {
  return (
    <div className="sw-steps">
      <button type="button" disabled={!current} onClick={() => setCurrent(0)}>Reset</button>
      <span>{current + 1} / {steps}</span>
      <button type="button" disabled={current === steps - 1} onClick={() => setCurrent(current + 1)}>{label} →</button>
    </div>
  );
}

export function Listing({ lines, active, breakpoint, numbers }: {
  lines: string[];
  active?: number;
  breakpoint?: number;
  numbers?: number[];
}) {
  return (
    <div className="sw-listing" aria-label="Program listing">
      {lines.map((line, i) => (
        <div key={i} aria-current={i === active ? "step" : undefined}>
          <span>{i === breakpoint && <b aria-label="Breakpoint">●</b>}{numbers?.[i] ?? i + 1}</span>
          <code>{line}</code>
        </div>
      ))}
    </div>
  );
}
