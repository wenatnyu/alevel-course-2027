"use client";

import { useState, type ReactNode } from "react";
import { directoryHref, type ChapterResource } from "../_data/chapter-resources";
import "./resource-reader.css";

type NavigationProps = {
  stage: ChapterResource["stage"];
  chapter: number;
  picker: ReactNode;
  children: ReactNode;
};

export function ReaderNavigation({ stage, chapter, picker, children }: NavigationProps) {
  return (
    <header className="resource-header">
      <div className="resource-width">
        <a href={directoryHref(stage, chapter)}>Directory</a>
        {picker}
        <nav aria-label="Course materials">{children}</nav>
      </div>
    </header>
  );
}

type ReaderHeadingProps = {
  title: string;
  description: string;
  pdf?: string;
  children?: ReactNode;
};

export function ReaderHeading({ title, description, pdf, children }: ReaderHeadingProps) {
  return (
    <div className="resource-heading resource-width">
      <h1 aria-live="polite">{title}</h1>
      <div className="resource-details">
        <span>{description}</span>
        {children}
        {pdf && <div className="resource-pdf">
          <a href={pdf} target="_blank" rel="noreferrer">Open PDF
            <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 15 15 5M6 5h9v9" /></svg>
          </a>
          <a href={pdf} download aria-label="Download PDF" title="Download PDF">
            <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4" /></svg>
          </a>
        </div>}
      </div>
    </div>
  );
}

export type ResourcePage = {
  src: string;
  caption: string;
  number: number;
  width: number;
  height: number;
};

type PagesProps = {
  label: string;
  pages: ResourcePage[];
  children: ReactNode;
};

export function ResourcePages({ label, pages, children }: PagesProps) {
  const [zoom, setZoom] = useState(false);
  return (
    <>
      <section className="resource-pages" aria-label={label}>
        <div className="resource-width resource-tools">
          <select aria-label="Go to page" value="" onChange={event => {
            document.getElementById(event.currentTarget.value)?.scrollIntoView({ block: "start" });
          }}>
            <option disabled value="">Go to page</option>
            {pages.map(page => <option key={page.number} value={`page-${page.number}`}>Page {page.number}</option>)}
          </select>
          <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <circle cx="8.5" cy="8.5" r="6" />
              <path d="m13 13 5 5M6 8.5h5" />
              {!zoom && <path d="M8.5 6v5" />}
            </svg>
            {zoom ? "Fit width" : "Zoom in"}
          </button>
        </div>
        <div className="resource-sheets" data-zoom={zoom || undefined}>
          {pages.map(({ number, src, caption, width, height }, index) => (
            <figure key={number} id={`page-${number}`} data-column={width === 596 || undefined}>
              <div className="resource-scan">
                {/* Chromium prints unloaded lazy pages as blank sheets. Prioritise the first page instead. */}
                <img src={src} alt={`${label}, page ${number}`} width={width} height={height}
                  fetchPriority={index === 0 ? "high" : "low"} />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <footer className="resource-width resource-footer">{children}</footer>
    </>
  );
}
