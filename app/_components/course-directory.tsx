"use client";

import { useEffect, useState, type ReactNode } from "react";
import { COURSE_NAME } from "../_data/site-name";
import { A2_PREVIEW_CATALOG } from "../_data/a2-course";
import { COURSE_LESSONS } from "../_data/as-lessons";
import { AS_CHAPTERS, A2_CHAPTERS, directoryHref, getChapterForLesson, type ChapterResource } from "../_data/chapter-resources";
import { getTextbookResource, getA2TextbookResource } from "../_data/textbook-resources";
import "./course-directory.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
type Stage = ChapterResource["stage"];

const icons = {
  papers: "M6 3h9l5 5v13H6z M15 3v6h5 M10 13h6 M10 17h4 M3 6v12",
  chevron: "m9 6 6 6-6 6",
  notes: "M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM4 17h15M8 8h7m-7 4h5",
  cards: "m6 7 13-3 3 13-13 3zM5 16l-3-1 3-12 8 2",
  library: "M3 4h4v16H3zM10 4h3v16h-3zM16 5l3-1 3 15-3 1z",
  slides: "M3 4h18v13H3zM12 17v4m-5 0h10M10 8l5 2.5-5 2.5z",
  textbook: "M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14",
  homework: "M9 4H5v17h14V4h-4M9 2h6v4H9zM8.5 13l2.5 2.5 5-5",
  summary: "M3 3h18v18H3zM3 9h18M10 9v12",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

function ChapterLinks({ chapter }: { chapter: ChapterResource }) {
  const anchor = `${chapter.stage.toLowerCase()}-${chapter.number}`;
  return (
    <nav className="directory-resources" aria-label={`Chapter ${chapter.number} resources`}>
      <a href={chapter.externalHref ?? `${base}/notes/chapters/#${anchor}`}><Icon name="notes" />ZNotes</a>
      {chapter.externalHref && <a href={`${base}/notes/chapters/#${anchor}`}><Icon name="library" />Practical notes</a>}
      {chapter.vocabularyHref && <a href={base + chapter.vocabularyHref}><Icon name="cards" />Vocabulary</a>}
      {chapter.knowledgeHref && <a href={base + chapter.knowledgeHref}><Icon name="library" />Knowledge Base</a>}
      {chapter.extraHref && <a href={base + chapter.extraHref}><Icon name="summary" />Visual summary</a>}
    </nav>
  );
}

function LessonRow({ stage, lesson }: { stage: Stage; lesson: readonly [string, string] }) {
  const [number, title] = lesson;
  const lab = number === "P01";
  const label = lab ? "Lab 01" : `Lesson ${number}`;
  const href = directoryHref(stage) + (lab ? "lab-01/" : `lesson-${number}/`);
  const reading = stage === "AS" ? getTextbookResource(number) : getA2TextbookResource(lab ? "29" : number);
  return (
    <li className="directory-lesson">
      <a className="directory-title" href={href}><span>{label}</span>{title}</a>
      <nav aria-label={`${stage} ${label} materials`}>
        <a href={href}><Icon name="slides" />Slides</a>
        {reading && <a href={`${base}/textbook/${stage === "A2" ? "a2/" : ""}lesson-${reading.lesson}/`}><Icon name="textbook" />Textbook</a>}
        <a href={href + "?view=homework"}><Icon name="homework" />Homework</a>
      </nav>
    </li>
  );
}

export function CourseDirectory({ stage, children }: { stage: Stage; children?: ReactNode }) {
  const chapters = stage === "AS" ? AS_CHAPTERS : A2_CHAPTERS;
  const catalog = stage === "AS" ? COURSE_LESSONS : A2_PREVIEW_CATALOG;
  const [expanded, setExpanded] = useState("");
  const storageKey = `9618:chapter:${stage}`;
  const showGuide = expanded === "exam-guide" || expanded === "paper-4-environment";

  useEffect(() => {
    function restore() {
      let id = window.location.hash.slice(1);
      if (stage === "A2" && (id === "exam-guide" || id === "paper-4-environment")) {
        setExpanded(id);
        return;
      }
      const valid = (value: string) => chapters.some(({ number }) => value === `${stage.toLowerCase()}-${number}`);
      if (valid(id)) {
        try { localStorage.setItem(storageKey, id); } catch { /* Storage is optional. */ }
      } else if (!id) {
        try { id = localStorage.getItem(storageKey) ?? ""; } catch { /* Storage is optional. */ }
      }
      setExpanded(valid(id) ? id : "");
    }
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, [chapters, stage, storageKey]);

  useEffect(() => {
    if (!expanded) return;
    const target = document.getElementById(expanded);
    if (!target) return;
    const top = target.getBoundingClientRect().top;
    // Keep the heading and first few lessons in view when another chapter collapses.
    if (top < 0 || top > window.innerHeight * 0.5) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, [expanded]);

  function toggle(id: string) {
    const next = expanded === id || (id === "exam-guide" && showGuide) ? "" : id;
    setExpanded(next);
    const url = new URL(window.location.href);
    url.hash = next;
    window.history.replaceState(window.history.state, "", url);
    try {
      if (!next) localStorage.removeItem(storageKey);
      else if (next !== "exam-guide") localStorage.setItem(storageKey, next);
    } catch { /* The URL still records the selection. */ }
  }

  return (
    <div className="course-directory">
      <header className="directory-header">
        <div className="directory-width">
          <h1>
            <svg aria-hidden="true" width="38" height="38" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="11" fill="currentColor" />
              <path d="m13 14-6 6 6 6m14-12 6 6-6 6m-4-16-6 20" stroke="white" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {COURSE_NAME} <span>Cambridge 9618</span>
          </h1>
          <a href={`${base}/exam-papers/`}><Icon name="papers" />Past Papers</a>
        </div>
      </header>
      <main className="directory-width">
        <nav className="directory-levels" aria-label="Course level">
          {(["AS", "A2"] as const).map((level) => (
            <a key={level} href={directoryHref(level)} aria-current={stage === level ? "page" : undefined}>{level}</a>
          ))}
        </nav>
        {chapters.map((chapter) => {
          const id = `${stage.toLowerCase()}-${chapter.number}`;
          const open = expanded === id;
          const lessons = catalog.filter(([number]) => getChapterForLesson(stage, number)?.number === chapter.number);
          const hasLab = lessons.some(([number]) => number === "P01");
          return (
            <section id={id} className="directory-chapter" key={id}>
              <h2>
                <button aria-expanded={open} aria-controls={id + "-materials"} onClick={() => toggle(id)}>
                  <Icon name="chevron" />
                  <span className="directory-number">{`Chapter ${String(chapter.number).padStart(2, "0")}`}</span>
                  <span className="directory-topic">{chapter.title}</span>
                  <span className="directory-count">{hasLab ? `${lessons.length - 1} lessons + 1 lab` : `${lessons.length} lessons`}</span>
                </button>
              </h2>
              <div id={id + "-materials"} hidden={!open}>
                <ChapterLinks chapter={chapter} />
                <ul>{lessons.map((lesson) => <LessonRow key={lesson[0]} stage={stage} lesson={lesson} />)}</ul>
              </div>
            </section>
          );
        })}
        {children && (
          <section className="directory-guide" id="exam-guide">
            <button onClick={() => toggle("exam-guide")} aria-expanded={showGuide} aria-controls="guide-content">
              <Icon name="chevron" />Paper 3 &amp; 4 exam guide
            </button>
            <div id="guide-content" hidden={!showGuide}>{children}</div>
          </section>
        )}
      </main>
    </div>
  );
}
