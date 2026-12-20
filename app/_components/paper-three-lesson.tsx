"use client";

import { useState, type ReactNode } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkQuestion, type HomeworkSection, type SlideData } from "./lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "./reading-tools";
import { Code, Copy, Steps, Terms, PaperTask, PaperAnswer, type PaperLessonSpec, type PaperQuestion } from "./paper-tools";
import { A2_PREVIEW_CATALOG, buildA2LessonLinks } from "../_data/a2-course";
import { Chapter13Lab } from "./ch13-labs";
import { Chapter14Lab, Chapter14Figure } from "./ch14-labs";
import { Chapter15Lab, Chapter15Figure, Chapter15Solution } from "./ch15-labs";
import { Chapter16Lab, Chapter16Figure, ExpressionSolution } from "./ch16-labs";
import { Chapter17Lab, Chapter17Figure } from "./ch17-labs";
import { Chapter18Graph, Chapter18Lab, Chapter18Figure } from "./ch18-labs";
import { ScoreLab, ScoreFigure, LabFiles } from "./score-practice";
import { Chapter19Lab, Chapter19Figure } from "./ch19-labs";
import { Chapter20Lab, Chapter20Figure } from "./ch20-labs";
import { ApplicationExample, DataWordExample } from "./a2-examples";
import "./reading.css";
import "./software.css";
import "./paper-two-reading.css";
import "./paper-three-reading.css";
import "./a2-examples.css";

export type PaperThreeLessonSpec = PaperLessonSpec<"13" | "14" | "15" | "16" | "17" | "18" | "19" | "20">;

const extractHeights: Record<string, number> = {
  "01": 459, "02": 414, "03": 228, "04": 402, "05": 462, "06": 366,
  "07": 549, "08": 228, "09": 231, "10": 360, "11": 366, "12": 327,
  "13": 276, "14": 321, "15": 402, "16": 240,
  "17": 423, "18": 522, "19": 375, "20": 642,
  "21": 555, "22": 561, "23": 354, "24": 465,
  "25": 825, "26": 741, "27": 477, "28": 1551, "29": 468, P01: 468,
};

const labs = {
  "13": Chapter13Lab, "14": Chapter14Lab, "15": Chapter15Lab,
  "16": Chapter16Lab, "17": Chapter17Lab, "18": Chapter18Lab, "19": Chapter19Lab, "20": Chapter20Lab,
};
const figures = {
  "13": DataWordExample,
  "14": Chapter14Figure, "15": Chapter15Figure, "16": Chapter16Figure, "17": Chapter17Figure,
  "18": Chapter18Figure, "19": Chapter19Figure, "20": Chapter20Figure,
};
const signatureReference = { label: "NIST · Digital signatures", href: "https://csrc.nist.gov/glossary/term/digital_signature" };

function readingLinks(lesson: string, chapter: string) {
  if (["13", "19", "20"].includes(chapter)) return [{ href: "https://www.cambridgeinternational.org/Images/697401-2027-2029-pseudocode-guide.pdf", label: "Pseudocode guide" }];
  if (lesson === "21") return [signatureReference];
  if (lesson === "22") return [
    signatureReference,
    { label: "TLS handshake", href: "https://www.rfc-editor.org/rfc/rfc9846.html#section-2" },
    { label: "Certificate issuance", href: "https://letsencrypt.org/how-it-works/" },
    { label: "Quantum key distribution", href: "https://www.nsa.gov/Cybersecurity/Quantum-Key-Distribution-QKD-and-Quantum-Cryptography-QC/" },
  ];
  return [];
}

const application: Record<string, string> = {
  "01": "How do we group related values?",
  "02": "How do we reach a record?",
  "03": "Where can a second key go?",
  "04": "Read the bits in context",
  "05": "How many bits should each field get?",
  "06": "What happens to discarded bits?",
  "07": "How do neighbouring layers exchange data?",
  "08": "How does the recipient get the data?",
  "09": "What travels in a packet?",
  "10": "What if a route changes?",
  "11": "When can instructions overlap?",
  "12": "How do processors share work?",
  "13": "What do the guests share?",
  "14": "Which terms can we remove?",
  "15": "How can a circuit store one bit?",
  "16": "How can fewer groups cover every 1?",
  "17": "What is the process waiting for?",
  "18": "What happens at a timer interrupt?",
  "19": "What if all frames are in use?",
  "20": "What happens after syntax analysis?",
  "21": "How can Ben check who sent a notice?",
  "22": "How can two sites share a secret key?",
  "23": "How does A* choose the next node?",
  "24": "How does a network improve?",
  "25": "What changes the cost of sorting?",
  "26": "How can we build one ADT from another?",
  "27": "What does a recursive call need to save?",
  "28": "How can a rule answer a booking query?",
  "29": "Which failures can we recover from?",
  P01: "What should the examiner see?",
};

function ParadigmExtract() {
  const [part, setPart] = useState(0);
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/syllabus/syllabus-a2-lesson-28";
  const labels = ["Low-level & procedural", "Objects & declarative"];
  return <>
    <div className="paradigm-tabs">
      {labels.map((label, i) => <button type="button" key={label} aria-pressed={part === i} onClick={() => setPart(i)}>{label}</button>)}
      <a href={base + ".png"} target="_blank" rel="noreferrer">Full extract ↗</a>
    </div>
    <SyllabusExtract stage="A2" lesson="28" width={1467} height={part ? 966 : 810}
      part={{ suffix: part ? "objects" : "methods", description: labels[part] + " programming." }} />
  </>;
}

function paperNumber(source: string) {
  return source.startsWith("9618/4") ? 4 : 3;
}

function LogicWorkspace({ kind, solved = false }: { kind: NonNullable<PaperQuestion["workspace"]>; solved?: boolean }) {
  if (kind === "circuit" || kind === "grammar") return <div className="logic-space circuit-space" />;
  const adder = kind === "full-adder";
  const jk = kind === "jk";
  const inputs = adder ? 3 : 2;
  const columns = adder ? ["A", "B", "C", "A XOR B", "Y", "Z"] :
    jk ? ["J", "K", "Next Q if Q = 0", "Next Q if Q = 1"] :
    [kind === "map-abc" ? "A / BC" : kind === "map-cdab" ? "CD / AB" : "AB / CD", "", "", "", ""];
  const rows = adder ? 8 : kind === "map-abc" ? 2 : 4;
  return <table className={solved ? "logic-table" : "logic-space logic-table"}>
    <thead><tr>{columns.map((name,i) => <th scope="col" key={i}>{name}</th>)}</tr></thead>
    <tbody>{Array.from({ length: rows }, (_, i) => {
      const bits = i.toString(2).padStart(inputs, "0").split("").map(Number);
      const total = bits.reduce((a,b) => a + b, 0);
      const result = adder ? [bits[0] ^ bits[1], total % 2, total >> 1] : [[0,1],[0,0],[1,1],[1,0]][i];
      return <tr key={i}>{columns.map((_, c) =>
        <td key={c}>{adder || jk ? (c < inputs ? bits[c] : solved ? result[c - inputs] : null) : null}</td>
      )}</tr>;
    })}</tbody>
  </table>;
}

function homeworkSections(spec: PaperThreeLessonSpec): HomeworkSection[] {
  let index = 0;
  return spec.homework.sections.map(section => ({
    ...section,
    marks: section.questions.reduce((sum, q) => sum + q.marks, 0),
    questions: section.questions.map(q => ({
      id: `a2-${spec.lessonNumber}-${++index}`,
      marks: q.marks,
      lines: q.lines ?? Math.max(2, q.marks) as HomeworkQuestion["lines"],
      prompt: <>
        {q.source && <Mark>PAST PAPER PRACTICE · PAPER {paperNumber(q.source)}</Mark>}
        <Copy text={q.prompt} question />
        {spec.lessonNumber === "23" && <Chapter18Graph source={q.source} />}
        {q.source && <p className="question-source">{["19", "20"].includes(spec.chapter) && `Paper ${paperNumber(q.source)} · `}Adapted from {q.source}</p>}
        {q.workspace && <LogicWorkspace kind={q.workspace} />}
      </>,
      answer: <>
        {spec.chapter === "15" && <Chapter15Solution lesson={spec.lessonNumber} source={q.source} corners={q.workspace === "map-abcd"} />}
        {q.workspace === "grammar" && <ExpressionSolution />}
        {(q.workspace === "jk" || q.workspace === "full-adder") && <LogicWorkspace kind={q.workspace} solved />}
        <PaperAnswer value={q.answer} />
      </>,
    })),
  }));
}

export function PaperThreeLesson({ spec }: { spec: PaperThreeLessonSpec }) {
  const { revealed, toggleReveal } = useReveals();
  const { lessonNumber: lesson, starter, model, worked, comparison, practice, papers, homework } = spec;
  const isLab = lesson === "P01";
  const papersLabel = isLab ? "PAPER 4" : ["19", "20"].includes(spec.chapter) ? "PAPERS 3 & 4" : "PAPER 3";
  const Lab = isLab ? ScoreLab : labs[spec.chapter];
  const Figure = isLab ? ScoreFigure : figures[spec.chapter];
  const book = spec.textbook.replace(/^TEXTBOOK CH\.\S+ · /i, "Textbook ").replace("pp.", "pp. ");
  const height = extractHeights[lesson];
  const width = 1467;
  const open = (id: string, children: ReactNode, label = "answer") => (
    <Reveal id={id} visible={revealed.has(id)} onToggle={toggleReveal} label={label}>{children}</Reveal>
  );
  const slide = (body: ReactNode, extra = "") => (
    <article className={"reading-slide reading-compact paper-reading advanced-reading " + extra}>{body}</article>
  );

  // Keep prompts visible while the class checks an answer. Hints and the
  // solution share one area so they never push each other off the projector.
  function task(id: string, heading: string, prompt: string, hints: ReactNode, answer: ReactNode, figure?: ReactNode) {
    return slide(<>
      <h2>{heading}</h2>
      {isLab && <LabFiles />}
      <PaperTask key={id} prompt={prompt} hints={hints} answer={answer} figure={figure} />
    </>, "paper-task-page");
  }

  function paper(i: 0 | 1) {
    const item = papers[i];
    return task("paper" + i, "Paper " + paperNumber(item.source) + " practice · " + item.marks.toLowerCase(), item.prompt,
      <Terms items={item.cues} />, <>
        {spec.chapter === "15" && <Chapter15Solution lesson={lesson} source={item.source} />}
        <PaperAnswer value={item.answer} />
      </>, lesson === "23" && <Chapter18Graph source={item.source} />);
  }

  function review(id: string, questions: string[], answers: string[]) {
    return <div className="paper-checks">{questions.map((question, i) =>
      <section key={question}>
        <p>{question}</p>
        {answers?.[i] && open(id + i, <Copy text={answers[i]} />)}
      </section>
    )}</div>;
  }

  // A pair of 60-minute lessons fits one A2 session. For a single topic,
  // allow 30 more minutes of consolidation and 30 minutes to attempt, mark and retry.
  const slides: SlideData[] = [
    {
      time: "3 min · cumulative 03", core: true,
      focus: spec.tagline, prompt: "For two topics, use the 60-minute core for each. For one topic, use the 90-minute guided deck and 30-minute exam clinic. " + spec.objectives.join(" "),
      source: spec.sourceSummary,
      content: slide(<>
        <h1>{spec.title}</h1>
        <p>{starter.prompt}</p>
        {isLab && <LabFiles />}
        {lesson === "28" ? <ParadigmExtract /> : <SyllabusExtract stage="A2" lesson={lesson} width={width} height={height} />}
      </>, lesson === "28" ? "reading-cover paradigm-cover" : height > 700 ? "reading-cover reading-cover-tall" : height >= 550 ? "reading-cover paper-cover-dense" : "reading-cover"),
    },
    {
      time: "6 min · cumulative 09", core: true,
      focus: spec.objectives[0], prompt: starter.prompt, source: book,
      content: slide(<>
        <h2>{spec.conceptTitle}</h2>
        <Terms items={spec.concepts.slice(0, 3)} />
        <p className="reading-question">{starter.prompt}</p>
        {open("starter", <Copy text={starter.answer} />)}
      </>, "paper-intro"),
    },
    {
      time: "7 min · cumulative 16", core: true,
      focus: model.title, prompt: model.note, source: book,
      content: slide(<>
        <h2>{model.title}</h2>
        <div className={"paper-model" + (model.caption ? " paper-visual" : model.code.split("\n").length > 10 ? " paper-long" : "")}>
          {model.caption
            ? <figure aria-label={model.caption}>
                <Figure lesson={lesson} />
              </figure>
            : <Code text={model.code} />}
          {lesson === "20" ? <div className="grammar-key"><p>{model.note}</p><Code text={model.code} /></div> : <p>{model.note}</p>}
        </div>
      </>),
    },
    {
      time: "6 min · cumulative 22", core: true,
      focus: worked.title, prompt: worked.prompt, source: book,
      content: slide(<>
        <h2>{worked.title}</h2>
        {lesson === "23" ? (
          <div className="paper-worked ai18-walk">
            <div><Chapter18Figure lesson={lesson} /><Copy text={worked.prompt} question /></div>
            <div><Steps items={worked.steps} />{open("worked", <Copy text={worked.answer} />, "worked answer")}</div>
          </div>
        ) : <>
          <div><Copy text={worked.prompt} question /></div>
          <div className="paper-worked"><Steps items={worked.steps} />
            {open("worked", <Copy text={worked.answer} />, "worked answer")}
          </div>
        </>}
      </>),
    },
    {
      time: "9 min · cumulative 31", core: true,
      focus: spec.objectives[1] ?? spec.title,
      prompt: "Ask for a prediction before changing the example. Which value or rule explains the result?",
      source: book + " · Classroom example",
      content: slide(<Lab lesson={lesson} />),
    },
    {
      time: "6 min · cumulative 37", core: true, focus: application[lesson], prompt: spec.objectives.at(-1) ?? spec.title, source: book,
      content: slide(<>
        <h2>{application[lesson]}</h2>
        <div className="a2-application">
          <ApplicationExample lesson={lesson} />
          <Terms items={spec.concepts.slice(3)} />
        </div>
      </>),
    },
    {
      time: "6 min · cumulative 43", core: true,
      focus: practice.title, prompt: practice.cues.join(" "), source: book + " · Classroom practice",
      content: task("practice", practice.title, practice.prompt, <Steps items={practice.cues} />, <>
        {lesson === "16" && <Chapter15Solution lesson={lesson} corners />}
        <Copy text={practice.answer} />
      </>),
    },
    {
      time: "8 min · cumulative 51", core: true,
      focus: papers[0].prompt, prompt: spec.examMethod.join(" "),
      source: "Adapted from " + papers[0].source, content: paper(0),
    },
    {
      time: "5 min · cumulative 56", core: true,
      focus: "Check a solution against the requirements.", prompt: spec.pitfalls.join(" "), source: book,
      content: slide(<>
        <h2>Check your answer</h2>
        <Steps items={spec.pitfalls} />
        {open("method", <Steps items={spec.examMethod} />, "exam method")}
      </>),
    },
    {
      time: "4 min · cumulative 60", core: true,
      focus: "Check what each student can do independently.", prompt: spec.exit.join(" "), source: book,
      content: slide(<>
        <h2>Before you leave</h2>
        {review("exit", spec.exit, spec.exitAnswers)}
        <p className="reading-note">Homework {lesson} · 20 core marks · 10 optional marks</p>
      </>),
    },
    {
      time: "12 min · cumulative 72", core: false,
      focus: comparison.title, prompt: "Ask for a second example for each row.", source: book,
      content: slide(<>
        <h2>{comparison.title}</h2>
        <table className="reading-comparison">
          <thead><tr><th scope="col">Topic</th><th scope="col">Key distinction</th><th scope="col">Example</th></tr></thead>
          <tbody>{comparison.rows.map(r => <tr key={r.term}><th scope="row">{r.term}</th><td>{r.distinction}</td><td>{r.example}</td></tr>)}</tbody>
        </table>
      </>),
    },
    {
      time: "18 min · cumulative 90", core: false, focus: "Recall and apply the lesson.", prompt: "Answer from memory. Explain one answer using the example on slide 5 and try a different input.", source: book,
      content: slide(<>
        <h2>Connect the ideas</h2>
        {review("recall", spec.retrieval, spec.retrievalAnswers)}
      </>),
    },
    {
      time: "30 min · cumulative 120", core: false, focus: "Write a timed answer, then mark and improve it.",
      prompt: paperNumber(papers[1].source) === 4 ? "Allow around two minutes per mark. Run the program with the specified data and save each requested listing or screenshot. Review and retry." : "Allow about 1.2 minutes per mark. Compare with the answer. Explain each change and retry from memory.",
      source: "Adapted from " + papers[1].source, content: paper(1),
    },
  ];

  const deck = slides.map((s, index) => ({
    ...s,
    reference: index === 0 ? book : s.source,
    beyondSyllabus: spec.beyondSyllabus?.includes(index + 1),
  }));

  return <LessonShell lessonNumber={lesson} minimal defaultCoreOnly slides={deck}
    lessonLinks={buildA2LessonLinks(lesson)} lessonCatalog={A2_PREVIEW_CATALOG}
    courseMapHref={"../#a2-" + spec.chapter} courseStageLabel="A2 · 2027" qualificationLabel={isLab ? "A2 LAB" : "A2 LESSON"}
    textbookHref={isLab ? "../../textbook/a2/lesson-29/" : undefined}
    siblingCourseHref="../../" siblingCourseLabel="AS" examPapersHref="../../exam-papers/"
    sourceSummary={spec.sourceSummary} sourceDetail={spec.sourceDetail}
    additionalSourceLinks={readingLinks(lesson, spec.chapter)}
    homework={<>
      {isLab && <div className="lab-files-header"><LabFiles homework /></div>}
      <HomeworkSheet lessonNumber={lesson} title={spec.title} marks={30} minutes={45}
        qualificationLabel="A2 COMPUTER SCIENCE · 9618" splitCoreHomework
        syllabusLabel={"SYLLABUS " + spec.syllabus + " · " + papersLabel} sourceLabel={spec.textbook}
        instructions={homework.instructions} sections={homeworkSections(spec)}
        challenge={{ id: "a2-" + lesson + "-challenge", prompt: <Copy text={homework.challenge.prompt} />,
          answer: <PaperAnswer value={homework.challenge.answer} /> }} />
    </>}
  />;
}
