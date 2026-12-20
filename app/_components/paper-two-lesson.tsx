"use client";

import type { ReactNode } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkQuestion, type HomeworkSection, type SlideData } from "./lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "./reading-tools";
import { Code, Copy, Steps, Terms, type PaperLessonSpec } from "./paper-tools";
import { Chapter9Lab, QuantityFlow } from "./ch9-labs";
import { Chapter10Lab } from "./ch10-labs";
import { Chapter11Lab } from "./ch11-labs";
import { Chapter12Figure, Chapter12Lab } from "./ch12-labs";
import "./reading.css";
import "./software.css";
import "./paper-two-reading.css";

export type PaperTwoLessonSpec = PaperLessonSpec<"9" | "10" | "11" | "12">;

// The official rows with no guidance use only the objectives column at 3x.
const singleColumn = new Set(["42", "43", "44", "49", "53", "54", "57"]);
const extractHeights: Record<string, number> = {
  41: 459, 42: 453, 43: 849, 44: 303,
  45: 456, 46: 453, 47: 393, 48: 339, 49: 288, 50: 558, 51: 558,
  52: 750, 53: 315, 54: 636, 55: 600, 56: 498,
  57: 360, 58: 459, 59: 336, 60: 444, 61: 573, 62: 420, 63: 375,
};

const labs = { "9": Chapter9Lab, "10": Chapter10Lab, "11": Chapter11Lab, "12": Chapter12Lab };

function homeworkSections(spec: PaperTwoLessonSpec): HomeworkSection[] {
  let index = 0;
  return spec.homework.sections.map(section => ({
    ...section,
    marks: section.questions.reduce((sum, q) => sum + q.marks, 0),
    questions: section.questions.map(q => ({
      id: `l${spec.lessonNumber}-${++index}`,
      marks: q.marks,
      lines: q.lines ?? Math.max(2, q.marks) as HomeworkQuestion["lines"],
      prompt: <>
        {q.source && <Mark>PAST PAPER PRACTICE · PAPER 2</Mark>}
        <Copy text={q.prompt} question />
        {q.source && <p className="question-source">Adapted from {q.source}</p>}
      </>,
      answer: <>
        {spec.lessonNumber === "59" && q.source === "9618/23 O/N 2025 Q7(b)" &&
          <Chapter12Figure lesson={spec.lessonNumber} slide={8} />}
        <Copy text={q.answer} />
      </>,
    })),
  }));
}

export function PaperTwoLesson({ spec }: { spec: PaperTwoLessonSpec }) {
  const { revealed, toggleReveal } = useReveals();
  const { lessonNumber: lesson, starter, model, worked, comparison, practice, papers, homework } = spec;
  const Lab = labs[spec.chapter];
  const book = spec.textbook.replace(/^TEXTBOOK CH\.\s*\d+\s*·\s*/i, "Textbook ").replace("pp.", "pp. ");
  const height = extractHeights[lesson];
  const width = singleColumn.has(lesson) ? 735 : 1467;
  const open = (id: string, children: ReactNode, label = "answer") => (
    <Reveal id={id} visible={revealed.has(id)} onToggle={toggleReveal} label={label}>{children}</Reveal>
  );
  const slide = (body: ReactNode, extra = "") => (
    <article className={"reading-slide reading-compact paper-reading " + extra}>{body}</article>
  );

  // Keep prompts visible while the class checks an answer. Hints and the
  // solution share one area so they never push each other off the projector.
  function task(id: string, heading: string, prompt: string, hints: ReactNode, answer: ReactNode) {
    const showing = revealed.has(id);
    const hint = id + "-hint";
    return slide(<>
      <h2>{heading}</h2>
      <div className="paper-task">
        <div className="paper-statement"><Copy text={prompt} /></div>
        <div className="paper-feedback">
          <div className="paper-actions">
            <button type="button" aria-expanded={!showing && revealed.has(hint)}
              onClick={() => { if (showing) toggleReveal(id); if (!showing || !revealed.has(hint)) toggleReveal(hint); }}>
              {!showing && revealed.has(hint) ? "Hide hints" : "Show hints"}
            </button>
            <button type="button" aria-expanded={showing} onClick={() => toggleReveal(id)}>
              {showing ? "Hide answer" : "Reveal answer"}
            </button>
          </div>
          <div aria-live="polite">{showing ? answer : revealed.has(hint) ? hints : null}</div>
        </div>
      </div>
    </>, "paper-task-page" + ((lesson === "59" && id === "paper0") || (lesson === "60" && id === "paper1") ? " paper-figure" : ""));
  }

  function paper(i: 0 | 1) {
    const item = papers[i];
    return task("paper" + i, "Paper 2 practice · " + item.marks.toLowerCase(), item.prompt, <Terms items={item.cues} />,
      (lesson === "59" && i === 0) || (lesson === "60" && i === 1)
        ? <Chapter12Figure lesson={lesson} slide={i === 0 ? 8 : 11} /> : <Copy text={item.answer} />);
  }

  function review(id: string, questions: string[], answers: string[]) {
    return <div className="paper-checks">{questions.map((question, i) =>
      <section key={question}>
        <p>{question}</p>
        {answers?.[i] && open(id + i, <Copy text={answers[i]} />)}
      </section>
    )}</div>;
  }

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: spec.tagline, prompt: spec.objectives.join(" "),
      source: spec.sourceSummary,
      content: slide(<>
        <h1>{spec.title}</h1>
        <p>{starter.prompt}</p>
        <SyllabusExtract lesson={lesson} width={width} height={height} />
      </>, "reading-cover" + (width === 735 ? " paper-column" : "") + (height / width >= .5 ? " reading-cover-tall" : "")),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: spec.objectives[0], prompt: starter.prompt, source: book,
      content: slide(<>
        <h2>{spec.conceptTitle}</h2>
        <Terms items={spec.concepts.slice(0, 3)} />
        <p className="reading-question">{starter.prompt}</p>
        {open("starter", <Copy text={starter.answer} />)}
      </>, "paper-intro"),
    },
    {
      time: "5 min · cumulative 11", core: true,
      focus: model.title, prompt: model.note, source: book,
      content: slide(<>
        <h2>{model.title}</h2>
        <div className={"paper-model" + (model.code.split("\n").length > 10 ? " paper-long" : "")}>
          <Code text={model.code} />
          <div><Chapter12Figure lesson={lesson} slide={3} /><p>{model.note}</p></div>
        </div>
      </>),
    },
    {
      time: "4 min · cumulative 15", core: true,
      focus: worked.title, prompt: worked.prompt, source: book,
      content: slide(<>
        <h2>{worked.title}</h2>
        <div><Copy text={worked.prompt} question /></div>
        <div className="paper-worked"><Steps items={worked.steps} />
          {open("worked", <Copy text={worked.answer} />, "worked answer")}
        </div>
      </>),
    },
    {
      time: "6 min · cumulative 21", core: true,
      focus: spec.objectives[1] ?? spec.title,
      prompt: "Ask for a prediction before changing the example. Which value or rule explains the result?",
      source: book + " · Classroom example",
      content: slide(<Lab lesson={lesson} />),
    },
    {
      time: "3 min · cumulative 24", core: true,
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
      time: "5 min · cumulative 29", core: true,
      focus: practice.title, prompt: practice.cues.join(" "), source: book + " · Classroom practice",
      content: task("practice", practice.title, practice.prompt, <Steps items={practice.cues} />,
        lesson === "43" ? <QuantityFlow description={practice.answer} /> : <Copy text={practice.answer} />),
    },
    {
      time: "5 min · cumulative 34", core: true,
      focus: papers[0].prompt, prompt: spec.examMethod.join(" "),
      source: "Adapted from " + papers[0].source, content: paper(0),
    },
    {
      time: "3 min · cumulative 37", core: true,
      focus: "Check a solution against the requirements.", prompt: spec.pitfalls.join(" "), source: book,
      content: slide(<>
        <h2>Check your answer</h2>
        <Steps items={spec.pitfalls} />
        {open("method", <Steps items={spec.examMethod} />, "exam method")}
      </>),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Check what each student can do independently.", prompt: spec.exit.join(" "), source: book,
      content: slide(<>
        <h2>{lesson === "63" ? "AS review" : "Before you leave"}</h2>
        {review("exit", spec.exit, spec.exitAnswers)}
        <p className="reading-note">Homework {lesson} · 20 core marks · 10 optional marks</p>
      </>),
    },
    {
      time: "6 min", core: false, focus: papers[1].prompt, prompt: papers[1].cues.map(c => c.text).join(" "),
      source: "Adapted from " + papers[1].source, content: paper(1),
    },
    {
      time: "3 min", core: false, focus: spec.title, prompt: spec.objectives.join(" "), source: book,
      content: slide(<>
        <h2>Terms in context</h2>
        <Terms items={spec.concepts.slice(3)} />
      </>),
    },
    {
      time: "4 min", core: false, focus: "Recall and apply the lesson.", prompt: spec.retrieval.join(" "), source: book,
      content: slide(<>
        <h2>Connect the ideas</h2>
        {review("recall", spec.retrieval, spec.retrievalAnswers)}
      </>),
    },
  ];

  const deck = slides.map((s, index) => ({
    ...s,
    reference: index === 0 ? book : s.source,
    beyondSyllabus: spec.beyondSyllabus?.includes(index + 1),
  }));

  return <LessonShell lessonNumber={lesson} minimal defaultCoreOnly slides={deck}
    courseMapHref={"../#as-" + spec.chapter} sourceSummary={spec.sourceSummary} sourceDetail={spec.sourceDetail}
    additionalSourceLinks={[{ href: "https://www.cambridgeinternational.org/Images/697401-2027-2029-pseudocode-guide.pdf", label: "Pseudocode guide" }]}
    homework={<HomeworkSheet lessonNumber={lesson} title={spec.title} marks={30} minutes={45}
      syllabusLabel={"SYLLABUS " + spec.syllabus + " · PAPER 2"} sourceLabel={spec.textbook + " + PAPER 2"}
      instructions={homework.instructions} sections={homeworkSections(spec)}
      challenge={{ id: "l" + lesson + "-challenge", prompt: <Copy text={homework.challenge.prompt} />,
        answer: <Copy text={homework.challenge.answer} /> }} />}
  />;
}
