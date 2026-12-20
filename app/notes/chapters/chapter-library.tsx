"use client";

import { COURSE_NAME } from "../../_data/site-name";
import { PracticalNotes } from "./practical-notes";
import { useEffect, useMemo, useState } from "react";
import { A2_CHAPTERS, AS_CHAPTERS, directoryHref, type ChapterResource } from "../../_data/chapter-resources";
import { A2_TEXTBOOK_RESOURCES, formatPrintedPages, TEXTBOOK_RESOURCES } from "../../_data/textbook-resources";

const allChapters = [...AS_CHAPTERS, ...A2_CHAPTERS];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function siteHref(href: string) {
  return href.startsWith("/") ? `${basePath}${href}` : href;
}

function chapterHash(chapter: ChapterResource) {
  return `${chapter.stage.toLowerCase()}-${chapter.number}`;
}

function lessonHref(chapter: ChapterResource, lesson: string) {
  if (chapter.stage === "AS") return `../../lesson-${lesson}/`;
  return `../../a2/lesson-${lesson}/`;
}

function renderedPageHref(chapter: ChapterResource, page: number) {
  const base = chapter.pdfHref?.replace("/notes/", "/notes/rendered/").replace(/\.pdf$/, "");
  return siteHref(`${base}/page-${String(page).padStart(2, "0")}.webp`);
}

function ChapterButton({ chapter, selected, onSelect }: { chapter: ChapterResource; selected: boolean; onSelect: (chapter: ChapterResource) => void }) {
  return (
    <a className={selected ? "selected" : ""} href={`#${chapterHash(chapter)}`} onClick={() => onSelect(chapter)} aria-current={selected ? "page" : undefined}>
      <b>{chapter.number}</b><span>{chapter.title}</span><small>L{chapter.lessonStart}–{chapter.lessonEnd}</small>
    </a>
  );
}

export default function ChapterLibrary() {
  const [selected, setSelected] = useState<ChapterResource>(AS_CHAPTERS[0]);

  useEffect(() => {
    const selectFromHash = () => {
      const hash = window.location.hash.slice(1).toLowerCase();
      const match = allChapters.find((chapter) => chapterHash(chapter) === hash);
      if (match) setSelected(match);
    };
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  const compact = selected.stage === "A2";
  const status = useMemo(() => selected.pdfHref ? "PDF READY" : "ONLINE NOTE", [selected]);

  return (
    <main className="chapter-library" data-compact={compact || undefined}>
      <header className="chapter-library-bar">
        {compact ? <>
          <a href={directoryHref(selected.stage, selected.number)}>A2 · Chapter {selected.number}</a>
          <select aria-label="Choose a chapter" value="" onChange={event => {
            window.location.hash = event.currentTarget.value;
            window.scrollTo({ top: 0, behavior: "instant" });
          }}>
            <option value="" disabled>Change chapter</option>
            {allChapters.map(chapter => (
              <option key={chapterHash(chapter)} value={chapterHash(chapter)}>
                {chapter.stage} {chapter.number} · {chapter.title}
              </option>
            ))}
          </select>
        </> : <>
          <a href={directoryHref(selected.stage, selected.number)}><b>CS</b><span>{COURSE_NAME}<br />9618 · Chapter notes</span></a>
          <nav>
            <a href={directoryHref("AS", selected.stage === "AS" ? selected.number : undefined)}>AS course</a>
            <a href={directoryHref("A2", selected.stage === "A2" ? selected.number : undefined)}>A2 course</a>
          </nav>
        </>}
      </header>

      <div className="chapter-library-layout">
        {!compact && <aside className="chapter-list" aria-label="Choose a chapter">
          <section><h2>AS · Chapters 1–12</h2><div>{AS_CHAPTERS.map((chapter) => <ChapterButton chapter={chapter} selected={selected === chapter} onSelect={setSelected} key={chapter.number} />)}</div></section>
          <section><h2>A2 · Chapters 13–20</h2><div>{A2_CHAPTERS.map((chapter) => <ChapterButton chapter={chapter} selected={selected === chapter} onSelect={setSelected} key={chapter.number} />)}</div></section>
        </aside>}

        <article className="chapter-reader" key={chapterHash(selected)}>
          {compact ? <h1>{selected.externalHref ? "Practical notes" : "ZNotes"} · {selected.title}</h1> : <header>
            <div><span>{selected.stage} · {selected.noteType.toUpperCase()} NOTE</span><h2>Chapter {selected.number}<br /><em>{selected.title}</em></h2></div>
            <div className="chapter-status"><b>{status}</b><span>Lessons {selected.lessonStart}–{selected.lessonEnd}</span></div>
          </header>}

          <nav className="chapter-actions" aria-label="Chapter actions">
            {selected.externalHref && <a href={selected.externalHref} target="_blank" rel="noreferrer">ZNotes ↗</a>}
            {selected.vocabularyHref && <a href={siteHref(selected.vocabularyHref)} className="primary">{compact ? "Vocabulary" : `Chapter ${selected.number} vocabulary · L${selected.lessonStart}–${selected.lessonEnd}`}</a>}
            {selected.knowledgeHref && <a href={siteHref(selected.knowledgeHref)} className="primary">Flashcards & knowledge library · L12–14</a>}
            <a href={lessonHref(selected, selected.lessonStart)}>Start Lesson {selected.lessonStart}</a>
            <a href={lessonHref(selected, selected.lessonEnd)}>Final lesson {selected.lessonEnd}</a>
            {selected.pdfHref && <a className="primary" href={siteHref(selected.pdfHref)} target="_blank" rel="noreferrer">{compact ? "Open PDF" : "Open / download PDF"}</a>}
            {selected.extraHref && <a href={siteHref(selected.extraHref)}>Open visual HTML summary</a>}
            {compact && (
              <select aria-label="Textbook by lesson" value="" onChange={event => {
                if (event.currentTarget.value) window.location.assign(event.currentTarget.value);
              }}>
                <option value="" disabled>Textbook by lesson</option>
                {A2_TEXTBOOK_RESOURCES.filter(resource => resource.chapter === selected.number).map(resource => (
                  <option key={resource.lesson} value={siteHref(`/textbook/a2/lesson-${resource.lesson}/`)}>
                    L{resource.lesson} · {resource.title}
                  </option>
                ))}
              </select>
            )}
            {selected.stage === "AS" && TEXTBOOK_RESOURCES.filter((resource) => resource.chapter === selected.number).map((resource) => (
              <a className="textbook" href={siteHref(`/textbook/lesson-${resource.lesson}/`)} key={resource.lesson}>
                Lesson {resource.lesson} textbook · pp.{formatPrintedPages(resource.printedPages)}
              </a>
            ))}
          </nav>

          {selected.pdfHref ? (
            <section className="pdf-reader" aria-label={`Chapter ${selected.number} PDF note`}>
              {!compact && <div className="reader-note"><b>WEB READER</b><span>{selected.pageCount} pages · displayed directly below</span></div>}
              {Array.from({ length: selected.pageCount ?? 0 }, (_, index) => index + 1).map((page) => (
                <figure className="note-page" key={page}>
                  <img
                    src={renderedPageHref(selected, page)}
                    alt={`Chapter ${selected.number} note, page ${page} of ${selected.pageCount}`}
                    loading={page === 1 ? "eager" : "lazy"}
                  />
                  <figcaption>Chapter {selected.number} · page {page} of {selected.pageCount}</figcaption>
                </figure>
              ))}
            </section>
          ) : (
            <PracticalNotes chapter={selected.number} />
          )}

          {selected.pdfHref && <footer>
            <b>RESOURCE USE</b>
            <p>The embedded PDFs are secondary revision notes extracted from the copies supplied by the teacher; they are not the official 2027–2029 syllabus. Original attribution, watermarks and usage notices are preserved. Use the current lesson and syllabus as the authority, keep site access within the authorised school use, and do not redistribute the PDF files.</p>
          </footer>}
        </article>
      </div>
    </main>
  );
}
