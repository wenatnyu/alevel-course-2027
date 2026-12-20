"use client";

export function Choices({ label, options, active, onSelect }: {
  label: string;
  options: string[];
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="asm-options" role="group" aria-label={label}>
      {options.map((text, index) => (
        <button type="button" key={text} aria-pressed={active === index} onClick={() => onSelect(index)}>{text}</button>
      ))}
    </div>
  );
}

export function Steps({ current, count, onChange, action }: {
  current: number;
  count: number;
  onChange: (step: number) => void;
  action: string;
}) {
  return (
    <div className="asm-steps">
      <button type="button" disabled={!current} onClick={() => onChange(current - 1)}>Back</button>
      <span>{current} / {count}</span>
      <button type="button" disabled={current === count} onClick={() => onChange(current + 1)}>{action}</button>
      <button type="button" disabled={!current} onClick={() => onChange(0)}>Reset</button>
    </div>
  );
}

export function DataPath({ steps }: { steps: [string, string | number][] }) {
  return (
    <figure className="asm-path" aria-live="polite">
      {steps.map(([label, value]) => <div key={label}><span>{label}</span><code>{value}</code></div>)}
    </figure>
  );
}
