"use client";

import { useId, useState, type ReactNode } from "react";
import { getSyllabusBrief } from "../_data/course-schedule";

export function SyllabusExtract({ lesson, width, height, stage = "AS", part }: {
  stage?: "AS" | "A2";
  lesson: string;
  width: number;
  height: number;
  part?: { suffix: string; description: string };
}) {
  const brief = getSyllabusBrief(stage, lesson);
  if (!brief?.asset) return null;
  const url = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/syllabus/${brief.asset}`;
  const src = part ? url.replace(/\.png$/, `-${part.suffix}.png`) : url;
  return (
    <a className="reading-syllabus" href={url} target="_blank" rel="noreferrer">
      <img src={src} width={width} height={height}
        alt={`Official Cambridge 9618 syllabus ${brief.section}, ${typeof brief.page === "number" ? "page" : "pages"} ${brief.page}. ${part?.description ?? brief.outcome}`} />
    </a>
  );
}

// Keep each answer open when the teacher goes back a slide. A diagram can use
// the same state to show the solution only after the class has attempted it.
export function useReveals() {
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  function toggleReveal(id: string) {
    setRevealed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  return { revealed, toggleReveal };
}

export function Reveal({ id, visible, onToggle, children, label = "mark scheme" }: {
  id: string;
  visible: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
  label?: string;
}) {
  const panelId = useId();
  return (
    <div className="reading-reveal">
      <button type="button" onClick={() => onToggle(id)} aria-expanded={visible} aria-controls={panelId}>
        {visible ? "Hide" : "Reveal"} {label}
      </button>
      <div id={panelId} hidden={!visible}>{children}</div>
    </div>
  );
}

export function IllustratedSlide({ title, showLabel, backLabel, illustration, children, className = "", initiallyShown = false }: {
  title: string;
  showLabel: string;
  backLabel: string;
  illustration: ReactNode;
  children: ReactNode;
  className?: string;
  initiallyShown?: boolean;
}) {
  const [showing, setShowing] = useState(initiallyShown);
  return (
    <article className={`reading-slide ${className}`}>
      <div className="reading-heading">
        <h2>{title}</h2>
        <button type="button" onClick={() => setShowing(!showing)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {showing ? <path d="M21 12H3m7-7-7 7 7 7" /> : <>
              <rect x="2.5" y="3.5" width="19" height="17" rx="2" />
              <circle cx="8" cy="9" r="1.6" />
              <path d="M3 18l5-5 3 3 5-6 5 6" />
            </>}
          </svg>
          {showing ? backLabel : showLabel}
        </button>
      </div>
      {showing ? illustration : children}
    </article>
  );
}
