import type { Metadata } from "next";
import { SITE_NAME } from "../_data/site-name";
import { CourseDirectory } from "../_components/course-directory";
import "./a2-hub.css";

const title = `A2 · ${SITE_NAME}`;
const description = "Find A2 Computer Science lessons and resources for Chapters 13–20, including the Paper 4 lab and exam guide.";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/";
const siteUrl = configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`;
const pageUrl = new URL("a2/", siteUrl).toString();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, siteName: SITE_NAME, description, type: "website", url: pageUrl, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function A2Directory() {
  return (
    <CourseDirectory stage="A2">
      <div className="exam-guide-content">
        <section>
          <span>HOW A2 COUNTS TOWARDS A LEVEL</span>
          <p>The full Cambridge International A Level is assessed through Papers 1–4, or through Papers 3–4 with an eligible carried-forward AS result. This course covers the A2-stage content in syllabus Sections 13–20.</p>
        </section>

        <section>
          <header><h2>What to expect in each paper</h2></header>
          <div className="a2-paper-cards">
            <article><span>PAPER 3 · ADVANCED THEORY</span><b>1 h 30 · 75 marks</b><p>Sections 13–20. AO1 60% · AO2 40%. Short responses, extended explanation, calculation, trace and design.</p><ul><li>Average pace: about 1.2 minutes per mark.</li><li>Answer the command word: define, describe and explain require different depth.</li><li>Show working for floating point, Boolean algebra, K-maps and graph algorithms.</li><li>Use precise Cambridge terminology and give distinct points for multi-mark questions.</li></ul></article>
            <article><span>PAPER 4 · PRACTICAL</span><b>2 h 30 · 75 marks</b><p>Practical Sections 19–20, excluding low-level and declarative programming. AO3 100%. Complete code and testing evidence.</p><ul><li>Average pace: about 2 minutes per mark.</li><li>Save after every task; test each procedure or class before moving on.</li><li>Copy every requested code listing and screenshot into the evidence document.</li><li>Match the required file names, data files, prompts and output exactly.</li></ul></article>
          </div>
        </section>

        <section id="paper-4-environment">
          <header><span>PAPER 4 · EXAM COMPUTER</span><h2>Practise in the environment students will actually face.</h2><p>The official syllabus requires centre-owned computers with no internet or email access. A student may use a personal computer for lessons and homework, but not as the examination machine.</p></header>
          <div className="a2-environment-grid">
            <article><span>OWN COMPUTER IN THE EXAM?</span><b>No</b><p>The examination centre must provide computers belonging to the centre.</p></article>
            <article><span>APPROVED LANGUAGES</span><b>Console mode only</b><p>Python, Java, or Visual Basic .NET. Visual Basic 6.0 or earlier is not permitted.</p></article>
            <article><span>SOFTWARE</span><b>Centre-installed tools</b><p>An offline editor or IDE for the approved language, plus software that can open and edit the supplied evidence.docx. Cambridge specifies the language and console mode, not one compulsory IDE.</p></article>
            <article><span>EXAM ACCESS</span><b>Offline work area</b><p>No internet or email. Candidate source files and evidence.docx are supplied; code and screenshots must be saved into the evidence document as instructed.</p></article>
          </div>
          <div className="a2-admin-note"><b>TEACHER CHECK</b><p>Before the exam series, confirm the exact Python/Java/Visual Basic version, editor or IDE, screenshot method, document software, autosave setup and file locations with the school’s exams officer. Students should rehearse on that same setup.</p></div>
        </section>

        <section>
          <header><span>OFFICIAL 2027–2029 SYLLABUS</span><h2>The syllabus appears before every A2 lesson.</h2><p>Each lesson opens with its exact Cambridge section, learning outcome and the relevant part of the official syllabus page. The excerpt changes lesson by lesson across Sections 13–20.</p></header>
          <div className="a2-syllabus-panel">
            <div>
              <span>THE A2 CONTENT BOUNDARY</span>
              <h3>Sections 13–20</h3>
              <p>Data Representation · Communication and Internet Technologies · Hardware and Virtual Machines · System Software · Security · Artificial Intelligence · Computational Thinking and Problem-solving · Further Programming</p>
              <div><b>Paper 3</b><small>assesses all Sections 13–20</small><b>Paper 4</b><small>practical Sections 19–20, excluding low-level and declarative programming</small></div>
            </div>
            <figure><img loading="lazy" src="../syllabus/syllabus-page-32.png" alt="Cambridge 9618 2027-2029 syllabus page 32 showing the beginning of A Level Section 13" /></figure>
          </div>
        </section>
        <a href="https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf" target="_blank" rel="noreferrer">Official syllabus (PDF)</a>
      </div>
    </CourseDirectory>
  );
}
