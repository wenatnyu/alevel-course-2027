"use client";

import { useEffect, useState } from "react";
import { ReaderHeading, ReaderNavigation, ResourcePages } from "../../_components/resource-reader";
import { A2_CHAPTERS, AS_CHAPTERS, directoryHref, type ChapterResource } from "../../_data/chapter-resources";
import { A2_TEXTBOOK_RESOURCES, TEXTBOOK_RESOURCES } from "../../_data/textbook-resources";
import { A2_PREVIEW_CATALOG } from "../../_data/a2-course";
import { COURSE_LESSONS } from "../../_data/as-lessons";
import { PracticalNotes } from "./practical-notes";
import { pageSizes } from "./page-sizes";

const allChapters = [...AS_CHAPTERS, ...A2_CHAPTERS];
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function chapterHash(chapter: ChapterResource) {
  return `${chapter.stage.toLowerCase()}-${chapter.number}`;
}

function ChapterPicker({ selected }: { selected: ChapterResource }) {
  return (
    <select
      aria-label="Choose a chapter"
      value={chapterHash(selected)}
      onChange={event => {
        window.location.hash = event.currentTarget.value;
        window.scrollTo({ top: 0, behavior: "instant" });
      }}
    >
      {[AS_CHAPTERS, A2_CHAPTERS].map(chapters => (
        <optgroup key={chapters[0].stage} label={chapters[0].stage}>
          {chapters.map(chapter => (
            <option key={chapter.number} value={chapterHash(chapter)}>
              {chapter.stage} Chapter {chapter.number} · {chapter.title}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

function ChapterActions({ selected }: { selected: ChapterResource }) {
  const { stage, number } = selected;
  const lessons = stage === "AS" ? COURSE_LESSONS : A2_PREVIEW_CATALOG;
  const textbook = stage === "AS" ? TEXTBOOK_RESOURCES : A2_TEXTBOOK_RESOURCES;
  return (
    <>
      <select aria-label="Slides by lesson" value="" onChange={e => window.location.assign(e.currentTarget.value)}>
        <option value="" disabled>Slides</option>
        {lessons.filter(([id]) => id === "P01" ? number === 20 : id >= selected.lessonStart && id <= selected.lessonEnd)
          .map(([id, title]) => (
            <option key={id} value={directoryHref(stage) + (id === "P01" ? "lab-01/" : `lesson-${id}/`)}>
              {id === "P01" ? "Lab 01" : `L${id}`} · {title}
            </option>
          ))}
      </select>
      {selected.vocabularyHref && (
        <a href={base + selected.vocabularyHref}
          title={`Chapter ${number} vocabulary · L${selected.lessonStart}–${selected.lessonEnd}`}>Vocabulary</a>
      )}
      <select aria-label="Textbook by lesson" value="" onChange={e => window.location.assign(e.currentTarget.value)}>
        <option value="" disabled>Textbook</option>
        {textbook.filter(item => item.chapter === number).map(item => (
          <option key={item.lesson} value={`${base}/textbook/${stage === "A2" ? "a2/" : ""}lesson-${item.lesson}/`}>
            L{item.lesson} · {item.title}
          </option>
        ))}
      </select>
      <span aria-current="page">{selected.externalHref ? "Notes" : "ZNotes"}</span>
    </>
  );
}

export default function ChapterLibrary() {
  const [selected, setSelected] = useState<ChapterResource>(AS_CHAPTERS[0]);

  useEffect(() => {
    const selectFromHash = () => {
      const hash = window.location.hash.slice(1).toLowerCase();
      setSelected(allChapters.find(chapter => chapterHash(chapter) === hash) ?? AS_CHAPTERS[0]);
    };
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  const { stage, number, lessonStart, lessonEnd, pdfHref, pageCount } = selected;
  const noteBase = pdfHref?.replace("/notes/", "/notes/rendered/").replace(/\.pdf$/, "");
  const description = `${stage} · Chapter ${number} · Lessons ${lessonStart}–${lessonEnd}`;

  return (
    <main className="chapter-library">
      <ReaderNavigation stage={stage} chapter={number} picker={<ChapterPicker selected={selected} />}>
        <ChapterActions selected={selected} />
      </ReaderNavigation>
      <article className="chapter-library-layout">
        <ReaderHeading
          title={selected.title}
          description={description + (pageCount ? ` · ${pageCount} pages` : " · Practical notes")}
          pdf={pdfHref && base + pdfHref}
        >
          {selected.externalHref && <a href={selected.externalHref} target="_blank" rel="noreferrer">ZNotes ↗</a>}
          {selected.knowledgeHref && <a href={base + selected.knowledgeHref}>Knowledge Base</a>}
          {selected.extraHref && <a href={base + selected.extraHref}>Visual summary</a>}
        </ReaderHeading>
        {pdfHref ? (
          <ResourcePages
            key={chapterHash(selected)}
            label={`${stage} Chapter ${number} ZNotes`}
            pages={pageSizes[number].map(([width, height], index) => ({
              number: index + 1,
              src: `${base}${noteBase}/page-${String(index + 1).padStart(2, "0")}.webp`,
              caption: `Chapter ${number} · Page ${index + 1} of ${pageCount}`,
              width, height,
            }))}
          >
            These ZNotes extracts are for revision. Use the official 2027–2029 syllabus to check exam requirements.
            Keep these copies within the authorised school use and do not redistribute them.
          </ResourcePages>
        ) : <PracticalNotes chapter={number} />}
      </article>
    </main>
  );
}
