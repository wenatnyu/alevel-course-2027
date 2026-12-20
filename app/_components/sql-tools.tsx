import type { ReactNode } from "react";

// Keep the SQL as text so students can select it or copy a whole statement.
const keyword = /\b(SELECT|FROM|INNER JOIN|ON|WHERE|GROUP BY|ORDER BY|DESC|ASC|COUNT|AVG|SUM|AS|AND|OR|CREATE TABLE|CREATE DATABASE|PRIMARY KEY|FOREIGN KEY|REFERENCES|ALTER TABLE|ADD|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM)\b/g;

export function Sql({ children }: { children: string }) {
  return (
    <pre className="db-sql"><code>{children.split(keyword).map((part, i) =>
      i % 2 ? <b key={i}>{part}</b> : part
    )}</code></pre>
  );
}

type Cell = ReactNode;
export function Rows({ label, fields, rows, focus = [], highlights = [] }: {
  label: string;
  fields: string[];
  rows: Cell[][];
  focus?: number[];
  highlights?: number[];
}) {
  return (
    <table className="db-rows">
      <caption>{label}</caption>
      <thead><tr>{fields.map((field, col) =>
        <th key={field} scope="col" data-key={focus.includes(col)}>{field}</th>
      )}</tr></thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} data-match={highlights.includes(i)}>
            {row.map((cell, col) => <td key={fields[col]} data-key={focus.includes(col)}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const bands = [
  { name: "Pulse", size: 3 },
  { name: "Kite", size: 2 },
  { name: "Orbit", size: 5 },
  { name: "Nova", size: 2 },
];

export function BandTable({ highlights }: { highlights?: number[] }) {
  return (
    <Rows label="BAND" fields={["BandName", "NumberOfMembers"]}
      rows={bands.map(b => [b.name, b.size])} highlights={highlights} />
  );
}
