import { useId, useState } from "react";
import type { HomeworkQuestion } from "./lesson-shell";
import { MarkPoints } from "./mark-points";

type Workspace = "grammar" | "circuit" | "full-adder" | "jk" | "map-abc" | "map-abcd" | "map-cdab";

export type PaperCard = { label: string; text: string };
export type PaperRow = { term: string; distinction: string; example: string };
type Solution = string | string[] | { checks: string[]; code: string };
export type PaperQuestion = { prompt: string; answer: Solution; marks: number; source?: string; lines?: HomeworkQuestion["lines"]; workspace?: Workspace };
type PaperPractice = {
  source: string;
  marks: string;
  prompt: string;
  cues: PaperCard[];
  answer: Solution;
};

export type PaperLessonSpec<Chapter extends string> = {
  lessonNumber: string;
  chapter: Chapter;
  chapterTitle: string;
  title: string;
  tagline: string;
  syllabus: string;
  textbook: string;
  objectives: string[];
  starter: { prompt: string; answer: string };
  conceptTitle: string;
  concepts: PaperCard[];
  model: { title: string; code: string; note: string; caption?: string };
  worked: { title: string; prompt: string; steps: string[]; answer: string };
  comparison: { title: string; rows: PaperRow[] };
  practice: { title: string; prompt: string; cues: string[]; answer: string };
  pitfalls: string[];
  examMethod: string[];
  papers: [PaperPractice, PaperPractice];
  retrieval: string[];
  exit: string[];
  exitAnswers: string[];
  retrievalAnswers: string[];
  beyondSyllabus?: number[];
  homework: {
    instructions: string;
    sections: [
      { code: string; title: string; subtitle: string; questions: PaperQuestion[] },
      { code: string; title: string; subtitle: string; questions: PaperQuestion[] },
      { code: string; title: string; subtitle: string; questions: PaperQuestion[] },
    ];
    challenge: { prompt: string; answer: Solution };
  };
  sourceSummary: string;
  sourceDetail: string;
};

const keywords = /("[^"\n]*"|'[^'\n]*'|\b(?:CLASS|ENDCLASS|PRIVATE|PUBLIC|NEW|DEFINE|SET|CONSTANT|DECLARE|ARRAY|OF|TYPE|ENDTYPE|IF|THEN|ELSE|ENDIF|CASE|ENDCASE|OTHERWISE|FOR|TO|STEP|NEXT|WHILE|ENDWHILE|REPEAT|UNTIL|INPUT|OUTPUT|OPENFILE|CLOSEFILE|RANDOM|SEEK|GETRECORD|PUTRECORD|INHERITS|SUPER|WRITEFILE|READFILE|PROCEDURE|ENDPROCEDURE|CALL|FUNCTION|RETURNS|RETURN|ENDFUNCTION|BYVAL|BYREF|TRUE|FALSE|AND|OR|NOT|MOD|DIV)\b)/g;

export function Code({ text }: { text: string }) {
  return <pre className="paper-code"><code>{text.split(keywords).map((piece, i) =>
    i % 2 === 0 ? piece : /^["']/.test(piece) ? <span key={i}>{piece}</span> : <b key={i}>{piece}</b>
  )}</code></pre>;
}

// Preserve indentation for programs. A prose instruction may precede the code.
export function Copy({ text, question = false }: { text: string; question?: boolean }) {
  const [first, ...rest] = text.split("\n");
  const prose = <p className={question ? "paper-prompt" : undefined}>{first}</p>;
  if (!rest.length) return prose;
  if (!/^(?:async |def |class |if |else:|elif |for |while |with |try:|except |finally:)/.test(first) && /[.?:]$/.test(first) && !first.includes("←")) return <>{prose}<Code text={rest.join("\n")} /></>;
  return <Code text={text} />;
}

export function PaperAnswer({ value }: { value: Solution }) {
  if (typeof value === "string") return <Copy text={value} />;
  const points = Array.isArray(value) ? value : value.checks;
  return <>
    <MarkPoints note={Array.isArray(value) ? undefined : "Check your solution"}>
      {points.map((text, i) => <li key={i}>{text}</li>)}
    </MarkPoints>
    {!Array.isArray(value) && <Code text={value.code} />}
  </>;
}

export function Terms({ items }: { items: PaperCard[] }) {
  return <dl className="reading-list paper-terms">{items.map(({ label, text }) =>
    <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
  )}</dl>;
}

export function Steps({ items }: { items: string[] }) {
  return <ol>{items.map(item => <li key={item}>{item}</li>)}</ol>;
}

export function PaperTask({ prompt, hints, answer, figure }: { prompt: string; figure?: React.ReactNode; hints: React.ReactNode; answer: React.ReactNode }) {
  const [mode, setMode] = useState<"hint" | "answer" | null>(null);
  const panel = useId();
  return (
    <div className="paper-task">
      <div className="paper-statement"><Copy text={prompt} />{figure}</div>
      <div className="paper-feedback">
        <div className="paper-actions">
          <button type="button" aria-expanded={mode === "hint"} aria-controls={panel}
            onClick={() => setMode(mode === "hint" ? null : "hint")}>
            {mode === "hint" ? "Hide hints" : "Show hints"}
          </button>
          <button type="button" aria-expanded={mode === "answer"} aria-controls={panel}
            onClick={() => setMode(mode === "answer" ? null : "answer")}>
            {mode === "answer" ? "Hide answer" : "Reveal answer"}
          </button>
        </div>
        <div aria-live="polite" id={panel}>{mode === "answer" ? answer : mode === "hint" ? hints : null}</div>
      </div>
    </div>
  );
}
