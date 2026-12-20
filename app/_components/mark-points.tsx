import type { ReactNode } from "react";
import "./mark-points.css";

// A bullet is a separate idea, not an implied mark. Keep any allocation,
// alternatives and credit limits in the authored scheme.
export function MarkPoints({ note, children }: { note?: string; children: ReactNode }) {
  return (
    <div className="mark-points">
      {note && <p className="mark-points__note">{note}</p>}
      <ul>{children}</ul>
    </div>
  );
}
