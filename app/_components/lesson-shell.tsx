"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { practicalExamples } from "../_data/a2-course";
import { COURSE_LESSONS } from "../_data/as-lessons";
import { getSyllabusBrief } from "../_data/course-schedule";
import { A2_CHAPTERS, AS_CHAPTERS, directoryHref, getChapterForLesson } from "../_data/chapter-resources";
import { formatPrintedPages, getA2TextbookResource, getTextbookResource } from "../_data/textbook-resources";

export type SlideData = {
  time: string;
  focus: string;
  prompt: string;
  source: string;
  core?: boolean;
  reference?: string;
  beyondSyllabus?: boolean;
  content: ReactNode;
};

export type LessonLink = {
  label: string;
  href: string;
  active?: boolean;
};

export type LessonCatalog = ReadonlyArray<readonly [string, string]>;

type LessonView = "slides" | "homework";

export function useLessonView() {
  const [view, setView] = useState<LessonView>("slides");

  useEffect(() => {
    const readView = () => {
      const params = new URLSearchParams(window.location.search);
      setView(params.get("view") === "homework" ? "homework" : "slides");
    };
    readView();
    window.addEventListener("popstate", readView);
    return () => window.removeEventListener("popstate", readView);
  }, []);

  function selectView(nextView: LessonView) {
    const url = new URL(window.location.href);
    if (nextView === "homework") url.searchParams.set("view", "homework");
    else url.searchParams.delete("view");
    window.history.replaceState(window.history.state, "", url);
    setView(nextView);
  }

  return [view, selectView] as const;
}

export function LessonSwitcher({
  lessonNumber,
  links,
  lessonCatalog = COURSE_LESSONS,
  stage = "AS",
}: {
  lessonNumber: string;
  links?: LessonLink[];
  lessonCatalog?: LessonCatalog;
  stage?: "AS" | "A2";
}) {
  const generatedLinks = lessonCatalog.map(([number]) => ({
    label: number,
    href: `../lesson-${number}/`,
    active: number === lessonNumber,
  }));
  const navigationLinks = links?.length === lessonCatalog.length ? links : generatedLinks;
  const chapters = stage === "AS" ? AS_CHAPTERS : A2_CHAPTERS;
  return (
      <div className="lesson-nav-stack">
        <label className="lesson-picker">
          <span>Lesson</span>
        <select
          aria-label="Choose lesson"
          value={navigationLinks.find((link) => link.active)?.href ?? navigationLinks[0].href}
          onChange={(event) => {
            // Dev URLs omit the trailing slash that static lesson folders have.
            const folder = window.location.pathname.replace(/\/?$/, "/");
            window.location.assign(new URL(event.currentTarget.value, window.location.origin + folder));
          }}
        >
          {chapters.map((chapter) => {
            const start = Number.parseInt(chapter.lessonStart, 10);
            const end = Number.parseInt(chapter.lessonEnd, 10);
            const chapterLinks = navigationLinks.filter((link) => {
              if (link.label === "P01") return stage === "A2" && chapter.number === 20;
              const number = Number.parseInt(link.label, 10);
              return number >= start && number <= end;
            });
            if (!chapterLinks.length) return null;
            return <optgroup label={`Chapter ${chapter.number} · ${chapter.title}`} key={chapter.number}>{chapterLinks.map((link) => {
              const title = lessonCatalog.find(([number]) => number === link.label)?.[1] ?? "Lesson";
              return <option value={link.href} key={link.label}>{link.label} · {title}</option>;
            })}</optgroup>;
          })}
        </select>
        </label>
      </div>
  );
}

export type HomeworkQuestion = {
  id: string;
  prompt: ReactNode;
  marks: number;
  lines?: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 14;
  answer: ReactNode;
};

export type HomeworkSection = {
  code: string;
  title: string;
  subtitle: string;
  marks: number;
  questions: HomeworkQuestion[];
};

export function Mark({ children }: { children: ReactNode }) {
  return <span className="syllabus-mark">{children}</span>;
}

export function InlineAnswer({
  id,
  marks,
  visible,
  onToggle,
  children,
}: {
  id: string;
  marks?: number;
  visible: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) {
  const panelId = `homework-answer-${id}`;

  return (
    <div className="inline-answer-wrap">
      <button
        type="button"
        className="inline-answer-toggle"
        aria-expanded={visible}
        aria-controls={panelId}
        onClick={() => onToggle(id)}
      >
        {visible ? "Hide answer" : "Show answer"}
      </button>
      <aside id={panelId} className={visible ? "inline-answer visible" : "inline-answer"} hidden={!visible}>
        <span className="mark-heading">
          {marks === undefined ? "Sample solution" : "Mark scheme"}
          {marks !== undefined && <small>{marks} {marks === 1 ? "mark" : "marks"}</small>}
        </span>
        <div>{children}</div>
      </aside>
    </div>
  );
}

export function Slide({
  number,
  eyebrow,
  sourceLabel,
  syllabusLabel = "SYLLABUS 1.1",
  title,
  className = "",
  children,
}: {
  number: string;
  eyebrow: string;
  sourceLabel: string;
  syllabusLabel?: string;
  title?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <article className={`lesson-slide ${className}`}>
      <div className="slide-chrome">
        <span>{eyebrow}</span>
        <div className="source-badges"><Mark>{syllabusLabel}</Mark><span className="textbook-mark">{sourceLabel}</span></div>
        <b>{number}</b>
      </div>
      {title && <h2>{title}</h2>}
      {children}
    </article>
  );
}

export function HomeworkSheet({
  lessonNumber,
  title,
  marks,
  minutes,
  sourceLabel,
  syllabusLabel = "SYLLABUS 1.1",
  instructions,
  sections,
  challenge,
  qualificationLabel = "AS COMPUTER SCIENCE · 9618",
  splitCoreHomework = qualificationLabel.startsWith("AS") && Number(lessonNumber) >= 1 && Number(lessonNumber) <= COURSE_LESSONS.length && !["07", "08"].includes(lessonNumber),
}: {
  lessonNumber: string;
  title: string;
  marks: number;
  minutes: number;
  sourceLabel: string;
  syllabusLabel?: string;
  instructions: string;
  sections: HomeworkSection[];
  challenge?: { id: string; prompt: ReactNode; answer: ReactNode };
  qualificationLabel?: string;
  splitCoreHomework?: boolean;
}) {
  const coreSectionCount = splitCoreHomework ? Math.min(2, sections.length) : sections.length;
  const coreMarks = sections.slice(0, coreSectionCount).flatMap(section => section.questions).reduce((sum, question) => sum + question.marks, 0);
  const optionalMarks = sections.slice(coreSectionCount).flatMap(section => section.questions).reduce((sum, question) => sum + question.marks, 0);
  const displayedMinutes = splitCoreHomework ? Math.min(30, minutes) : minutes;
  const answerIds = useMemo(
    () => [...sections.flatMap((section) => section.questions.map((question) => question.id)), ...(challenge ? [challenge.id] : [])],
    [challenge, sections],
  );
  const [revealedAnswers, setRevealedAnswers] = useState<Set<string>>(() => new Set());
  const allAnswersVisible = answerIds.every((id) => revealedAnswers.has(id));
  const sectionStarts = useMemo(
    () => sections.map((_, sectionIndex) => 1 + sections
      .slice(0, sectionIndex)
      .reduce((total, section) => total + section.questions.length, 0)),
    [sections],
  );

  const toggleAnswer = (id: string) => {
    setRevealedAnswers((currentAnswers) => {
      const nextAnswers = new Set(currentAnswers);
      if (nextAnswers.has(id)) nextAnswers.delete(id);
      else nextAnswers.add(id);
      return nextAnswers;
    });
  };

  const toggleAllAnswers = () => {
    setRevealedAnswers(allAnswersVisible ? new Set() : new Set(answerIds));
  };

  return (
    <section className={allAnswersVisible ? "homework-page all-answers-visible" : "homework-page"}>
      <header className="homework-hero">
        <div><span>{qualificationLabel}</span><h1>Homework {lessonNumber}</h1><p>{title}</p></div>
        <div className="homework-stats"><p><b>{splitCoreHomework ? coreMarks : marks}</b><span>core marks</span></p><p><b>{displayedMinutes}</b><span>minutes</span></p><p><b>0</b><span>calculators</span></p></div>
      </header>
      <div className="student-fields"><span>Name __________________________</span><span>Class __________</span><span>Date __________</span></div>
      <div className="homework-instructions">
        <div className="homework-source-badges"><Mark>{syllabusLabel}</Mark><span className="textbook-mark">{sourceLabel}</span></div>
        <p>{instructions}</p>
        <button type="button" onClick={toggleAllAnswers}>{allAnswersVisible ? "Hide all answers" : "Show all answers"}</button>
      </div>

      {sections.map((section, sectionIndex) => {
        const optionalSection = sectionIndex >= coreSectionCount;
        return (
          <section className={optionalSection ? "homework-section homework-section--optional" : "homework-section"} key={section.code}>
            {optionalSection && sectionIndex === coreSectionCount && <div className="homework-optional-banner"><b>OPTIONAL EXTENSION</b><span>{optionalMarks} additional marks · use after the core homework is secure</span></div>}
            <div className="homework-section__title"><span>{section.code}</span><div><h2>{section.title}</h2><p>{section.subtitle}</p></div><b>{section.marks} marks</b></div>
            <ol className="question-list" start={sectionStarts[sectionIndex]}>
              {section.questions.map((question) => (
                <li key={question.id}>
                  <div className="question-copy">{question.prompt}</div><span>[{question.marks}]</span>
                  <div className={`writing-lines lines-${question.lines ?? 3}`} aria-hidden="true">
                    {Array.from({ length: question.lines ?? 3 }, (_, index) => <span key={index} />)}
                  </div>
                  <InlineAnswer id={question.id} marks={question.marks} visible={revealedAnswers.has(question.id)} onToggle={toggleAnswer}>
                    {question.answer}
                  </InlineAnswer>
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      {challenge && (
        <div className="challenge">
          <span>OPTIONAL CHALLENGE</span>
          <div>{challenge.prompt}</div>
          <InlineAnswer id={challenge.id} visible={revealedAnswers.has(challenge.id)} onToggle={toggleAnswer}>
            {challenge.answer}
          </InlineAnswer>
        </div>
      )}
    </section>
  );
}

export function LessonShell({
  lessonNumber,
  slides,
  homework,
  lessonLinks,
  courseMapHref,
  sourceSummary,
  sourceDetail,
  additionalSourceLinks = [],
  lessonCatalog = COURSE_LESSONS,
  courseStageLabel = "AS · 2027",
  qualificationLabel = "LESSON",
  siblingCourseHref = "../a2/",
  siblingCourseLabel = "A2",
  examPapersHref = "../exam-papers/",
  chapterNoteHref,
  chapterNoteLabel = "Chapter note",
  textbookHref,
  textbookLabel = "Textbook",
  defaultCoreOnly = false,
  twoHourSession = false,
  minimal = false,
}: {
  lessonNumber: string;
  slides: SlideData[];
  homework: ReactNode;
  lessonLinks?: LessonLink[];
  courseMapHref: string;
  sourceSummary: string;
  sourceDetail: string;
  additionalSourceLinks?: { href: string; label: string }[];
  lessonCatalog?: LessonCatalog;
  courseStageLabel?: string;
  qualificationLabel?: string;
  siblingCourseHref?: string;
  siblingCourseLabel?: string;
  examPapersHref?: string;
  chapterNoteHref?: string;
  chapterNoteLabel?: string;
  textbookHref?: string;
  textbookLabel?: string;
  defaultCoreOnly?: boolean;
  twoHourSession?: boolean;
  minimal?: boolean;
}) {
  const [view, setView] = useLessonView();
  const [current, setCurrent] = useState(0);
  const [windowMode, setWindowMode] = useState(false);
  const [teacherMode, setTeacherMode] = useState(false);
  const [coreOnly, setCoreOnly] = useState(defaultCoreOnly);
  const deckRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const stage = courseStageLabel.startsWith("A2") ? "A2" : "AS";
  const currentChapter = getChapterForLesson(stage, lessonNumber);
  const example = stage === "A2" && practicalExamples[lessonNumber];
  const resolvedChapterNoteHref = chapterNoteHref ?? (currentChapter
    ? stage === "A2" ? `../../notes/chapters/#a2-${currentChapter.number}` : `../notes/chapters/#as-${currentChapter.number}`
    : undefined);
  const resolvedChapterNoteLabel = chapterNoteHref ? chapterNoteLabel : currentChapter ? `Chapter ${currentChapter.number} ${currentChapter.externalHref ? "practical notes and ZNotes" : "ZNotes"}` : chapterNoteLabel;
  const textbookResource = stage === "AS" ? getTextbookResource(lessonNumber) : getA2TextbookResource(lessonNumber);
  const resolvedTextbookHref = textbookHref ?? (textbookResource
    ? stage === "A2" ? `../../textbook/a2/lesson-${lessonNumber}/` : `../textbook/lesson-${lessonNumber}/`
    : undefined);
  const resolvedTextbookLabel = textbookResource
    ? `Textbook pp.${formatPrintedPages(textbookResource.printedPages)}`
    : textbookLabel;
  const syllabusBrief = getSyllabusBrief(stage, lessonNumber);
  const explicitlyPlannedCore = slides.some((slide) => slide.core !== undefined);
  const defaultCoreLimit = stage === "AS" ? Math.min(8, slides.length) : Math.min(10, slides.length);
  const coreSlides = explicitlyPlannedCore ? slides.filter((slide) => slide.core) : slides.slice(0, defaultCoreLimit);
  const visibleSlides = coreOnly ? coreSlides : slides;
  const currentIsCore = coreSlides.includes(visibleSlides[current]);
  const coreTime = visibleSlides[current].time;

  useEffect(() => {
    if (!minimal) return;
    function readSlide() {
      const match = /^#slide-(\d+)$/.exec(window.location.hash);
      if (!match) {
        if (!window.location.hash) setCurrent(0);
        return;
      }
      const index = Number(match[1]) - 1;
      if (index < 0 || index >= slides.length) return;
      if (index >= coreSlides.length) setCoreOnly(false);
      setCurrent(index);
    }
    readSlide();
    window.addEventListener("hashchange", readSlide);
    return () => window.removeEventListener("hashchange", readSlide);
  }, [minimal, slides.length, coreSlides.length]);

  const goTo = useCallback((next: number) => {
    const index = Math.max(0, Math.min(visibleSlides.length - 1, next));
    setCurrent(index);
    if (minimal) {
      const url = new URL(window.location.href);
      url.hash = index ? `slide-${index + 1}` : "";
      window.history.replaceState(window.history.state, "", url);
      deckRef.current?.scrollTo({ top: 0, behavior: "instant" });
      if (!document.fullscreenElement && window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (!document.fullscreenElement) {
      window.requestAnimationFrame(() => slideRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      }));
    }
  }, [minimal, visibleSlides.length]);

  const toggleFullscreen = useCallback(async () => {
    if (windowMode) {
      setWindowMode(false);
      return;
    }
    const deck = deckRef.current;
    if (!deck) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    // Some embedded browsers disallow native full screen even on a button click.
    try {
      if (deck.requestFullscreen && document.fullscreenEnabled) {
        await deck.requestFullscreen();
        return;
      }
    } catch {
      // Keep the same presentation controls in the browser window.
    }
    if (minimal && deck.isConnected) setWindowMode(true);
  }, [minimal, windowMode]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (view !== "slides") return;
      if (event.key === "Escape") setWindowMode(false);
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (target?.closest("button, a, input, textarea, select, [contenteditable='true']")
        && !(minimal && target.closest(".deck-controls button, .reading-slide button, .reading-options button") && ["ArrowRight", "ArrowLeft", "Home", "End", "f", "n"].includes(event.key))) return;
      if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); goTo(current + 1); }
      if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); goTo(current - 1); }
      if (event.key === "Home") { event.preventDefault(); goTo(0); }
      if (event.key === "End") { event.preventDefault(); goTo(visibleSlides.length - 1); }
      if (event.key.toLowerCase() === "n") setTeacherMode((value) => !value);
      if (event.key.toLowerCase() === "f") toggleFullscreen();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [current, goTo, visibleSlides.length, view, minimal, toggleFullscreen]);

  const sources = (
    <>
      <div><b>{`${qualificationLabel} ${lessonNumber} SOURCES`}</b><span>{sourceSummary}</span></div>
      <div className="source-links"><a href="https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf" target="_blank" rel="noreferrer">Official syllabus</a><a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/past-papers/" target="_blank" rel="noreferrer">Cambridge past papers</a><a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/published-resources/" target="_blank" rel="noreferrer">Endorsed resources</a>{additionalSourceLinks.map((link) => <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label}</a>)}</div>
      <p>{sourceDetail}</p>
    </>
  );

  return (
    <main className={(teacherMode ? "teacher-mode" : "student-mode") + (minimal ? " reading-lesson" : "")}>
      {minimal ? (
        <header className="reading-header" inert={windowMode}>
          <a href={directoryHref(stage, currentChapter?.number)}>Directory</a>
          <LessonSwitcher lessonNumber={lessonNumber} links={lessonLinks} lessonCatalog={lessonCatalog} stage={stage} />
          <nav aria-label="Course materials">
            <button aria-pressed={view === "slides"} onClick={() => setView("slides")}>Slides</button>
            <button aria-pressed={view === "homework"} onClick={() => setView("homework")}>Homework</button>
            {resolvedTextbookHref && <a href={resolvedTextbookHref} title={resolvedTextbookLabel}>Textbook</a>}
            {resolvedChapterNoteHref && <a href={resolvedChapterNoteHref} title={resolvedChapterNoteLabel}>{currentChapter?.externalHref ? "Notes" : "ZNotes"}</a>}
          </nav>
          {view === "homework" && <button onClick={() => window.print()}>Print / PDF</button>}
        </header>
      ) : <>
      <header className="course-bar">
        <button className="course-brand" onClick={() => { setView("slides"); setCurrent(0); }}><b>CS</b><span>Cambridge 9618<br />{courseStageLabel}</span></button>
        <nav aria-label="Course materials">
          <button className={view === "slides" ? "active" : ""} aria-pressed={view === "slides"} onClick={() => setView("slides")}>Slides</button>
          <button className={view === "homework" ? "active" : ""} aria-pressed={view === "homework"} onClick={() => setView("homework")}>Homework</button>
          <a href={currentChapter ? directoryHref(stage, currentChapter.number) : courseMapHref}>Directory</a>
          <a href={examPapersHref}>Papers</a>
          <a href={siblingCourseHref}>{siblingCourseLabel}</a>
        </nav>
        <div className="bar-actions">
          <LessonSwitcher lessonNumber={lessonNumber} links={lessonLinks} lessonCatalog={lessonCatalog} stage={stage} />
          {view === "slides" && <button className={teacherMode ? "notes-toggle active" : "notes-toggle"} aria-pressed={teacherMode} onClick={() => setTeacherMode(!teacherMode)}>Notes {teacherMode ? "ON" : "OFF"}</button>}
          {view !== "slides" && <button className="print-control" onClick={() => window.print()}>Print / PDF</button>}
        </div>
      </header>

      {(resolvedTextbookHref || resolvedChapterNoteHref) && (
        <aside className="textbook-callout" aria-label="Lesson resources">
          <div><b>LESSON RESOURCES</b><span>Matched reading and chapter notes</span></div>
          <div className="lesson-resource-links">
            {resolvedTextbookHref && <a href={resolvedTextbookHref}>{resolvedTextbookLabel} <span aria-hidden="true">→</span></a>}
            {resolvedChapterNoteHref && <a className="notes-resource" href={resolvedChapterNoteHref}>{resolvedChapterNoteLabel} <span aria-hidden="true">→</span></a>}
          </div>
        </aside>
      )}
      </>}

      {view === "slides" && (
        <section className="deck-shell" ref={deckRef} data-window-mode={windowMode || undefined}>
          {!minimal && syllabusBrief && (
            <section className="syllabus-brief" aria-label="Official syllabus focus">
              <div className="syllabus-brief-copy">
                <span>OFFICIAL SYLLABUS · {syllabusBrief.section}</span>
                <h1>{syllabusBrief.title}</h1>
                <p>{syllabusBrief.outcome}</p>
                {twoHourSession
                  ? <div><b>90-minute guided deck</b><small>{slides.length} teaching slides</small><b>30-minute exam clinic</b><small>attempt, mark and repair</small></div>
                  : <div><b>{stage === "AS" ? "40-minute core" : "Core route"}</b><small>{coreSlides.length} essential slides</small><b>Optional extension</b><small>{Math.max(0, slides.length - coreSlides.length)} slides</small></div>}
              </div>
              <figure><img style={{ objectPosition: `center ${syllabusBrief.focus}`, objectFit: syllabusBrief.asset ? "contain" : "cover" }} src={`${stage === "A2" ? "../../" : "../"}syllabus/${syllabusBrief.asset ?? `syllabus-page-${syllabusBrief.page}.png`}`} alt={`Cambridge 9618 2027-2029 syllabus page ${syllabusBrief.page}, section ${syllabusBrief.section}`} /></figure>
            </section>
          )}
          {!minimal && !twoHourSession && <div className="route-toolbar"><div><b>{coreOnly ? "CORE ROUTE" : "FULL DECK"}</b><span>{coreOnly ? "Essential teaching sequence" : "Core teaching + optional extension"}</span></div><button type="button" className={coreOnly ? "active" : ""} onClick={() => { setCoreOnly((value) => !value); setCurrent(0); }}>{coreOnly ? "Show extension" : "Core only"}</button></div>}
          <div className="slide-frame" ref={slideRef}>
            {!minimal && !twoHourSession && !coreOnly && !currentIsCore && <div className="extension-ribbon"><b>OPTIONAL SUPPORT</b><span>Use after the 40-minute core · check the source badge for syllabus or textbook context</span></div>}
            {visibleSlides[current].content}
          </div>
          {minimal ? (
            <div className="deck-controls reading-controls">
              <span className="reading-reference">
                {visibleSlides[current].beyondSyllabus ? <strong>Beyond the syllabus · </strong> : (
                  <>
                    {!currentIsCore && <strong>Optional · </strong>}
                    {syllabusBrief && `Syllabus ${syllabusBrief.section} · `}
                  </>
                )}
                <span className="textbook-mark">{visibleSlides[current].reference}</span>
              </span>
              <div className="reading-pager">
                <button onClick={() => goTo(current - 1)} disabled={current === 0} aria-label="Previous slide">‹</button>
                <span aria-live="polite">{current + 1} / {visibleSlides.length}</span>
                <button onClick={() => goTo(current + 1)} disabled={current === visibleSlides.length - 1} aria-label="Next slide">›</button>
              </div>
              <button className="reading-fullscreen" onClick={toggleFullscreen}>
                <span>Full screen</span><span>Exit full screen</span>
              </button>
            </div>
          ) : (
          <div className="deck-controls">
            <div className="progress-label"><span>{String(current + 1).padStart(2, "0")} / {visibleSlides.length}</span><i><b style={{ width: `${(current + 1) / visibleSlides.length * 100}%` }} /></i></div>
            <div className="arrow-controls"><button onClick={() => goTo(current - 1)} disabled={current === 0} aria-label="Previous slide">←</button><button onClick={() => goTo(current + 1)} disabled={current === visibleSlides.length - 1} aria-label="Next slide">→</button></div>
            <div className="shortcut-line"><button onClick={() => deckRef.current?.requestFullscreen?.()}>Full screen</button><span>← → navigate · F full screen · N notes</span></div>
          </div>
          )}
          <aside className="teacher-notes">
            <div><span>TIME</span><b>{coreTime}</b></div>
            <div><span>TEACHING FOCUS</span><p>{visibleSlides[current].focus}</p></div>
            <div><span>PROMPT</span><p>{visibleSlides[current].prompt}</p></div>
            <div><span>SOURCE</span><p>{visibleSlides[current].source}</p></div>
          </aside>
        </section>
      )}

      {view === "homework" && homework}

      {minimal && (
        <nav className="reading-options" aria-label="Lesson options" inert={windowMode}>
          {view === "slides" && <>
            <button aria-pressed={!coreOnly} onClick={() => {
              if (!currentIsCore) goTo(coreSlides.length - 1);
              setCoreOnly(!coreOnly);
            }}>{coreOnly ? "Show extension" : "Core only"}</button>
            <button aria-pressed={teacherMode} onClick={() => setTeacherMode(!teacherMode)}>Teacher notes</button>
          </>}
          {example && <a download={example} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/notes/a2-practical/${example}`}>Python example ↓</a>}
          <a href={examPapersHref}>Past papers</a>
          <a href={siblingCourseHref}>{siblingCourseLabel}</a>
        </nav>
      )}
      <footer className="source-footer" inert={windowMode}>
        {minimal ? <details><summary>Sources and references</summary>{sources}</details> : sources}
      </footer>
    </main>
  );
}
