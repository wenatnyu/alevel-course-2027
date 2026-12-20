"use client";

import { Fragment } from "react";

export function Choose({ label, options, active, select }: {
  label: string;
  options: string[];
  active: number;
  select: (n: number) => void;
}) {
  return (
    <div role="group" className="db8-controls" aria-label={label}>
      {options.map((text, i) => (
        <button key={text} type="button" aria-pressed={active === i} onClick={() => select(i)}>{text}</button>
      ))}
    </div>
  );
}

export function Relation({ title, columns, rows, focus }: {
  title: string;
  columns: string[];
  rows: string[][];
  focus?: (row: number, col: number) => boolean;
}) {
  return (
    <table className="db8-grid">
      <caption>{title}</caption>
      <thead><tr>{columns.map((name, c) => <th key={name} scope="col" data-selected={focus?.(-1, c)}>{name}</th>)}</tr></thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r}>{row.map((value, c) => <td key={c} data-selected={focus?.(r, c)}>{value}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

// The coursebook's simplified diagrams show maximum cardinality at each end.
type Cardinality = "1" | "M";
function Edge({ left, right }: { left: Cardinality; right: Cardinality }) {
  return (
    <div className="db8-edge" aria-hidden="true">
      <svg viewBox="0 0 30 24">{left === "M" && <path d="M0 1 L26 12 L0 23" />}</svg>
      <b>{left}</b><b>{right}</b>
      <svg viewBox="0 0 30 24">{right === "M" && <path d="M0 1 L26 12 L0 23" />}</svg>
    </div>
  );
}

export function ER({ left, right, link, from = "1", to = "M" }: {
  left: string;
  right: string;
  link?: string;
  from?: Cardinality;
  to?: Cardinality;
}) {
  const text = link ? left + " one to many " + link + ", " + right + " one to many " + link
    : left + " " + from + " to " + to + " " + right;
  return (
    <figure className="db8-er" data-triple={!!link} role="img" aria-label={text}>
      <span>{left}</span>
      {link ? (
        <>
          <Edge left="1" right="M" />
          <span data-link="true">{link}</span>
          <Edge left="M" right="1" />
        </>
      ) : <Edge left={from} right={to} />}
      <span>{right}</span>
    </figure>
  );
}

export function Dependency({ fields }: { fields: string[] }) {
  return (
    <div className="db8-chain">
      {fields.map((field, i) => <Fragment key={field}>{i > 0 && <span> → </span>}{field}</Fragment>)}
    </div>
  );
}
