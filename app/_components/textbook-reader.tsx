import { directoryHref } from "../_data/chapter-resources";
import { formatPrintedPages, getA2TextbookResource, getTextbookResource } from "../_data/textbook-resources";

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
  const compact = stage === "A2";
  const focus = compact && readingFocus[lesson];
  const lessonHref = stage === "A2"
    ? asset(`/a2/lesson-${lesson}/`)
    : asset(`/lesson-${lesson}/`);
  const resourcePrefix = stage === "A2" ? "/textbook/a2" : "/textbook";
  const renderPrefix = stage === "A2" ? "/textbook/rendered/a2" : "/textbook/rendered";
  const noteAnchor = stage === "A2" ? `a2-${chapter}` : `as-${chapter}`;

  return (
    <main className="textbook-reader" data-compact={compact || undefined}>
      <header className="textbook-bar">
        {compact ? <a href={directoryHref(stage, chapter)}>A2 · Chapter {chapter}</a> : <a href={lessonHref}><b>CS</b><span>Cambridge 9618<br />{stage} Lesson {lesson}</span></a>}
        <nav>
          <a href={lessonHref}>{compact ? `Lesson ${lesson}` : "Back to lesson"}</a>
          <a href={asset(`/notes/chapters/#${noteAnchor}`)}>{compact ? (chapter >= 19 ? "Notes" : "ZNotes") : `Chapter ${chapter} notes`}</a>
          {!compact && <a href={directoryHref(stage, chapter)}>Directory</a>}
        </nav>
      </header>

      <section className="textbook-hero">
        {compact ? (
          <div>
            <h1>{title}</h1>
            <p>Coursebook · pp. {formatPrintedPages(printedPages)}
              {focus && focus.map(([label, page]) => <a key={page} href={`#page-${page}`}>{label} · p. {page} ↓</a>)}
            </p>
          </div>
        ) : <div><span>COURSEBOOK READING · {stage} LESSON {lesson}</span><h1>{title}</h1><p>Chapter {chapter} · printed pages {formatPrintedPages(printedPages)}</p></div>}
        <a href={asset(`${resourcePrefix}/lesson-${lesson}.pdf`)} target="_blank" rel="noreferrer">{compact ? "Open PDF" : "Open / download PDF"}</a>
      </section>

      <section className="textbook-pages" aria-label={`Lesson ${lesson} coursebook reading`}>
        {!compact && <div className="textbook-reading-note"><b>READ IN ORDER</b><span>{printedPages.length} original coursebook pages · page numbers are preserved</span></div>}
        {printedPages.map((printedPage, index) => (
          <figure key={`${printedPage}-${index}`} id={`page-${printedPage}`}>
            <img
              src={asset(`${renderPrefix}/lesson-${lesson}/page-${String(index + 1).padStart(2, "0")}.webp`)}
              alt={`Lesson ${lesson} coursebook extract, printed page ${printedPage}`}
              width={compact ? 1061 : undefined}
              height={compact ? 1446 : undefined}
              loading={index === 0 ? "eager" : "lazy"}
            />
            <figcaption>Lesson {lesson} · coursebook printed p.{printedPage}</figcaption>
          </figure>
        ))}
      </section>

      <footer><b>CLASSROOM USE</b><p>This is a limited extract from the coursebook supplied by the teacher, shown for authorised classroom reading. Copyright and original page design remain with the publisher. Do not redistribute these files.</p></footer>
    </main>
  );
}
