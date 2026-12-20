"use client";

import { ReaderHeading, ReaderNavigation, ResourcePages } from "./resource-reader";
import { directoryHref, getChapterForLesson } from "../_data/chapter-resources";
import { A2_TEXTBOOK_RESOURCES, TEXTBOOK_RESOURCES, formatPrintedPages, getA2TextbookResource, getTextbookResource } from "../_data/textbook-resources";

type TextbookReaderProps = { lesson: string; stage?: "AS" | "A2" };

const readingFocus: Record<string, [string, number][]> = {
  "10": [["Routers", 333]],
  "16": [["Karnaugh maps", 360]],
  "17": [["Process states", 371]],
  "20": [["RPN evaluation", 382]],
  "22": [["TLS and quantum cryptography", 393]],
  "25": [["Sorting", 413], ["Big O", 429]],
  "26": [["Trees", 418], ["Stacks", 421], ["Queues", 422], ["Graphs", 424], ["Dictionaries", 428]],
  "27": [["Tracing", 437], ["Call stack", 439]],
  "28": [["Paradigms", 444], ["Classes", 461], ["Instructions", 488], ["Addressing", 493], ["Declarative", 498]],
  "29": [["File operations", 448], ["Random access", 453], ["Exceptions", 456]],
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function TextbookReader({ lesson, stage = "AS" }: TextbookReaderProps) {
  const asset = (path: string) => `${basePath}${path}`;
  const resource = stage === "A2" ? getA2TextbookResource(lesson) : getTextbookResource(lesson);
  if (!resource) return null;
  const { chapter, title, printedPages } = resource;
  const textbook = stage === "A2" ? A2_TEXTBOOK_RESOURCES : TEXTBOOK_RESOURCES;
  const focus = stage === "A2" && readingFocus[lesson];
  const lessonHref = directoryHref(stage) + `lesson-${lesson}/`;
  const prefix = stage === "A2" ? "a2/" : "";
  const noteAnchor = `${stage.toLowerCase()}-${chapter}`;
  const hasExternalNotes = getChapterForLesson(stage, lesson)?.externalHref;

  const picker = (
    <select
      className="resource-lesson-picker"
      aria-label="Textbook by lesson"
      value={lesson}
      onChange={event => window.location.assign(asset(`/textbook/${prefix}lesson-${event.currentTarget.value}/`))}
    >
      {textbook.map(item => (
        <option value={item.lesson} key={item.lesson}>{stage} Lesson {item.lesson} · {item.title}</option>
      ))}
    </select>
  );

  return (
    <main className="textbook-reader" data-compact="true">
      <ReaderNavigation stage={stage} chapter={chapter} picker={picker}>
        <a href={lessonHref}>Slides</a>
        <a href={lessonHref + "?view=homework"}>Homework</a>
        <span aria-current="page">Textbook</span>
        <a href={asset(`/notes/chapters/#${noteAnchor}`)}>{hasExternalNotes ? "Notes" : "ZNotes"}</a>
      </ReaderNavigation>
      <ReaderHeading
        title={title}
        description={`${stage} · Chapter ${chapter} · Lesson ${lesson} · pp. ${formatPrintedPages(printedPages)}`}
        pdf={asset(`/textbook/${prefix}lesson-${lesson}.pdf`)}
      />
      {focus && <nav className="resource-focus resource-width" aria-label="Jump to topic">
        {focus.map(([label, page]) => <a key={page} href={`#page-${page}`}>{label} · p. {page}</a>)}
      </nav>}
      <ResourcePages
        label={`${stage} Lesson ${lesson} coursebook extract`}
        pages={printedPages.map((number, index) => ({
          number,
          src: asset(`/textbook/rendered/${prefix}lesson-${lesson}/page-${String(index + 1).padStart(2, "0")}.webp`),
          caption: `Coursebook · p. ${number}`,
          width: 1061,
          height: 1446,
        }))}
      >
        This extract from the teacher’s coursebook is for authorised classroom reading.
        The publisher retains the copyright and original page design. Do not redistribute these files.
      </ResourcePages>
    </main>
  );
}
