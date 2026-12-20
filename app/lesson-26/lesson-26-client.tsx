"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, Sequence } from "../_components/software-tools";
import "../_components/reading.css";
import { SharedLibrary } from "../_components/as-visuals";
import "../_components/software.css";
import "./visuals.css";

function DiskBlocks() {
  const [packed, setPacked] = useState(0);
  const blocks = packed ? "AAAABBCC--" : "AABBA-CA-C";
  const runs = [...blocks].filter((b, i) => b === "A" && blocks[i - 1] !== "A").length;
  return (
    <>
      <Choices label="HDD layout" options={["Before", "After defragmentation"]} selected={packed} onChange={setPacked} />
      <div className="disk26-track" aria-label="Ten adjacent blocks on a magnetic disk">
        {[...blocks].map((file, i) => (
          <span key={i} data-file={file}>{file === "-" ? "–" : file}<small>{i + 1}</small></span>
        ))}
      </div>
      <p aria-live="polite">File A occupies <b>four blocks</b> in <strong>{runs === 1 ? "one continuous run" : "three separate runs"}</strong>. Two blocks are still free (–).</p>
    </>
  );
}

const problems = [
  ["New disk", "The school buys an empty drive. It has no file system.", "Disk formatter", "Creates a file system so files can be stored. Formatting a used drive can destroy access to existing data."],
  ["Corrupt index", "The drive lists some files incorrectly. The file system may be damaged.", "Disk analysis and repair", "Checks the file system for inconsistencies and fixes recoverable errors. It can also identify bad sectors."],
  ["Suspicious file", "A file from a USB stick might contain a virus.", "Virus checker", "Scans for signs of malware and can quarantine infected files. Updates supply signatures for newly identified threats."],
];
function ChooseUtility() {
  const [which, setWhich] = useState(0);
  const [shown, setShown] = useState(false);
  const [, problem, tool, reason] = problems[which];
  return (
    <>
      <Choices label="Disk problem" options={problems.map(([name]) => name)} selected={which} onChange={i => { setWhich(i); setShown(false); }} />
      <p>{problem}</p>
      <button className="disk26-show" type="button" aria-expanded={shown} onClick={() => setShown(!shown)}>{shown ? "Hide utility" : "Show utility"}</button>
      {shown && <p><strong>{tool}.</strong> {reason}</p>}
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Choose the utility", subtitle: "Match each maintenance problem to a precise utility", marks: 10,
    questions: [
      { id: "l26-1", marks: 2, lines: 2, prompt: <><b>Define utility software.</b></>, answer: (
        <MarkPoints note="Any 2 points">
          <li>A utility is system software that performs a maintenance, protection or optimisation task.</li>
          <li>It may come with the OS or be installed separately.</li>
          <li>It can run on demand or on a schedule.</li>
        </MarkPoints>
      ) },
      { id: "l26-2", marks: 6, lines: 5, prompt: <><b>Name the most appropriate utility for each need:</b><p>(i) prepare a reused disk; (ii) detect malware; (iii) place split magnetic-disk file blocks together; (iv) find bad sectors; (v) reduce an email attachment; (vi) create a restorable second copy.</p></>, answer: (
        <MarkPoints>
          <li>(i) Disk formatter <em>[1]</em></li>
          <li>(ii) Virus checker <em>[1]</em></li>
          <li>(iii) Defragmentation software <em>[1]</em></li>
          <li>(iv) Disk contents analysis or disk repair software <em>[1]</em></li>
          <li>(v) File compression software <em>[1]</em></li>
          <li>(vi) Backup software <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l26-3", marks: 2, lines: 3, prompt: <><b>Explain why a virus checker needs regular updates.</b></>, answer: (
        <MarkPoints>
          <li>New malware appears after the utility is released. <em>[1]</em></li>
          <li>The checker needs updated signatures or detection rules to recognise it. <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Libraries and DLLs", subtitle: "Explain reuse, linking and the dependency trade-off", marks: 10,
    questions: [
      { id: "l26-4", marks: 3, lines: 3, prompt: <><b>Explain three benefits of using a program-library routine.</b></>, answer: (
        <MarkPoints note="Any three">
          <li>Saves coding time because code is pre-written</li>
          <li>Saves testing time because a routine is already tested/documented</li>
          <li>Increases reliability</li>
          <li>Provides complex functionality the programmer may not be able to write</li>
          <li>Can improve readability because a named routine is called.</li>
        </MarkPoints>
      ) },
      { id: "l26-5", marks: 4, lines: 4, prompt: <><b>Contrast copying a library routine into every executable with using a DLL.</b></>, answer: (
        <MarkPoints note="2 marks for static linking and 2 for a DLL">
          <li>A copied/static routine becomes part of each executable, increasing storage and possibly duplicating it in memory.</li>
          <li>A DLL remains separate</li>
          <li>Executables include a link and processes can share one loaded copy, reducing executable size and memory use.</li>
        </MarkPoints>
      ) },
      { id: "l26-6", marks: 3, lines: 3, prompt: <><b>Describe one benefit and one risk of replacing a DLL with a newer version.</b></>, answer: (
        <MarkPoints note="1 mark each for a benefit, a risk and a developed consequence">
          <li><strong>Benefit:</strong> programs using the shared routine can receive a fix or improvement without each executable being rebuilt.</li>
          <li><strong>Risk:</strong> the new DLL may be missing, incompatible, corrupt or buggy, causing dependent programs to fail or give incorrect results.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Utility and program-library forms from 2025", marks: 10,
    questions: [
      { id: "l26-7", marks: 2, lines: 2, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Image files on a restaurant touchscreen have become corrupted.</b><p>Identify two utilities that could recover the images.</p><p className="question-source">Adapted from 9618/12 O/N 2025 Q8(b)(ii)</p></>, answer: (
        <MarkPoints>
          <li>Disk repair or disk contents analysis software <em>[1]</em></li>
          <li>Backup software <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l26-8", marks: 3, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain how program libraries benefit a programmer during development.</b><p className="question-source">Adapted from 9618/13 O/N 2025 Q8(b)</p></>, answer: (
        <MarkPoints note="Any three">
          <li>Save programming time through pre-written code</li>
          <li>Save testing time because routines are tested/documented</li>
          <li>Improve reliability</li>
          <li>Provide complex procedures</li>
          <li>Routines may be updated or improved.</li>
        </MarkPoints>
      ) },
      { id: "l26-9", marks: 4, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe one benefit and one drawback of library routines.</b><p>Develop each point.</p><p className="question-source">Adapted from 9618/11 O/N 2025 Q5(b)</p></>, answer: (
        <MarkPoints note="Each point earns 1 mark, plus 1 for developing it.">
          <li><strong>Benefit:</strong> for example, less code is written because the routine is pre-written, reducing development time.</li>
          <li><strong>Drawback:</strong> for example, compatibility or quality is not guaranteed, so the routine may cause unexpected errors or require editing and retesting.</li>
        </MarkPoints>
      ) },
      { id: "l26-10", marks: 1, lines: 2, prompt: <><b>A large log file must be transmitted but remain bit-for-bit exact.</b><p>Name the relevant utility action.</p></>, answer: <p>Use <strong>lossless file compression</strong>, then decompress at the destination. <em>[1]</em></p> },
    ],
  },
];

export default function Lesson26Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Separate maintaining a system from writing a program.",
      prompt: "Ask whether making an image smaller helps if the image has already been lost.",
      source: "Cambridge 9618 syllabus 2027–2029, section 5.1, p.23. Coursebook pp.124–127.",
      reference: "Textbook pp. 124–127",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Utilities and program libraries</h1>
          <p>A restaurant loses its menu photos. Which tools could bring them back?</p>
          <SyllabusExtract lesson="26" width={1467} height={498} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Associate utility software with a particular maintenance task.",
      prompt: "Try all three cases. Ask for the name and the action before showing it. Draw attention to the risk of formatting.",
      source: "Coursebook Chapter 8, pp. 124–125.",
      reference: "Textbook pp. 124–125",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What does a utility do?</h2>
          <p>A <b>utility</b> is system software that performs a specific task to maintain, protect or improve a computer system.</p>
          <ChooseUtility />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Read the block layout and predict what will change.",
      prompt: "Ask the class to count the separate runs of A and the free blocks before switching. The diagram models a magnetic HDD.",
      source: "Coursebook Chapter 8, p. 125 · Fig. 8.01.",
      reference: "Textbook p. 125 · Fig. 8.01",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why can reading one file take longer?</h2>
          <p>On a magnetic disk, the head may have to move between scattered parts of a file. This is <b>fragmentation</b>.</p>
          <DiskBlocks />
          <p>A <strong>defragmenter</strong> moves file blocks together so the head usually travels less. It does not compress the file.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 15", core: true,
      focus: "Distinguish reducing size from keeping a recovery copy.",
      prompt: "A backup can itself be compressed. Ask where the copy should be stored if the original drive fails.",
      source: "Coursebook Chapter 8, p. 126.",
      reference: "Textbook p. 126",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Small enough to send, safe enough to restore?</h2>
          <dl className="reading-list sw-notes">
            <div><dt>Compression</dt><dd>Encodes a file using fewer bits when possible. Choose lossless compression if the exact original must be recovered.</dd></div>
            <div><dt>Backup</dt><dd>Saves a separate copy of data, often on a schedule. A working copy from before the damage can be restored.</dd></div>
          </dl>
          <p className="reading-question">All the files, including a ZIP archive, were on one failed drive. Can the archive help?</p>
          <Reveal id="zip" visible={revealed.has("zip")} onToggle={toggleReveal} label="answer">
            <p>No. Both copies are on the failed drive. Keep a backup on separate storage.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Select tools for recovery from file corruption.",
      prompt: "Require two names. A formatter is a poor choice here. Recovery is not guaranteed.",
      source: "Adapted from 9618/12 O/N 2025 · Q8(b)(ii). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q8(b)(ii)",
      content: (
        <article className="reading-slide">
          <h2>Which two tools might recover the photos?</h2>
          <p className="reading-question">Image files on a restaurant touchscreen are corrupt. Name two utilities that could help recover them. <strong>[2]</strong></p>
          <Reveal id="photos" visible={revealed.has("photos")} onToggle={toggleReveal} label="mark scheme">
            <dl className="reading-list sw-notes">
              <div><dt>Disk repair [1]</dt><dd>A disk analysis and repair utility may correct file system errors.</dd></div>
              <div><dt>Backup [1]</dt><dd>A backup utility can restore a previous, undamaged copy.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Introduce a program library through a concrete call.",
      prompt: "Ask which part the app developer writes and which part has already been implemented.",
      source: "Coursebook Chapter 8, p. 126 · §8.04.",
      reference: "Textbook p. 126 · §8.04",
      content: (
        <article className="reading-slide">
          <h2>How does the menu app resize a photo?</h2>
          <p>A <b>program library</b> is a collection of pre-written routines that other programs can call.</p>
          <Sequence items={[["Menu app", "Supplies a photo and a width"], ["Library routine", <code key="resize">Resize(photo, 240)</code>], ["Menu app result", "Displays the smaller image"]]} />
          <p>The developer uses the documented inputs and result without having to implement the resizing algorithm.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Describe dynamic linking, sharing and version dependency.",
      prompt: "Ask what would happen if the library file were missing. The example DLL name is illustrative.",
      source: "Coursebook Chapter 8, pp. 126–127.",
      reference: "Textbook pp. 126–127",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can two programs share one routine?</h2>
          <p>A <b>dynamic link library (DLL)</b> stores compiled routines in a separate file. A program links to the routines when it loads or runs.</p>
          <SharedLibrary />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Develop three distinct benefits for the programmer.",
      prompt: "Ask for one answer about time, one about expertise and one about reliability. Testing the final program is still necessary.",
      source: "Adapted from 9618/13 O/N 2025 · Q8(b). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/13 O/N 2025 · Q8(b)",
      content: (
        <article className="reading-slide">
          <h2>How does a library help its programmer?</h2>
          <p className="reading-question">Explain three benefits of using program libraries during development. <strong>[3]</strong></p>
          <Reveal id="reuse" visible={revealed.has("reuse")} onToggle={toggleReveal} label="three possible points">
            <ol>
              <li>A pre-written routine saves time that would be spent coding it.</li>
              <li>The programmer can use a complex algorithm without knowing how to implement it.</li>
              <li>A widely tested routine is less likely to introduce faults than a new implementation.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Explain one benefit and one drawback with a consequence for each.",
      prompt: "Give two minutes to write. Award the second mark for developing each point.",
      source: "Adapted from 9618/11 O/N 2025 · Q5(b)(i)–(ii). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q5(b)(i)–(ii)",
      content: (
        <article className="reading-slide">
          <h2>What could go wrong after an update?</h2>
          <p className="reading-question">A programmer uses library routines. Describe one benefit and one drawback. Explain the effect of each. <strong>[4]</strong></p>
          <Reveal id="trade" visible={revealed.has("trade")} onToggle={toggleReveal} label="sample response">
            <dl className="reading-list sw-notes">
              <div><dt>Benefit [2]</dt><dd>The routines have already been tested. This reduces the time needed to test the individual routines.</dd></div>
              <div><dt>Drawback [2]</dt><dd>A new version may be incompatible. Existing calls may fail, so the programmer must change the application.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve the distinction between utilities and reusable code.",
      prompt: "Require the specific utility rather than the category system software.",
      source: "Coursebook Chapter 8, pp. 124–127 · Original practice.",
      reference: "Textbook pp. 124–127 · Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which tool belongs to each task?</h2>
          <ol>
            <li>Prepare a blank drive for storing files.</li>
            <li>Rearrange scattered blocks on a magnetic disk.</li>
            <li>Keep yesterday’s menu in case the current copy is damaged.</li>
            <li>Let two Windows apps call the same compiled routine at run time.</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> Disk formatter. <b>2</b> Defragmenter. <b>3</b> Backup utility. <b>4</b> Dynamic link library.</p>
          </Reveal>
          <p className="reading-note">Homework 26 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Revisit the virus checker.",
      prompt: "Ask for what an update adds and why it matters.",
      source: "Cambridge 9618 syllabus 5.1 · Extra practice.",
      reference: "Extra practice",
      content: (
        <article className="reading-slide">
          <h2>Why does the scanner need updates?</h2>
          <p>Yesterday the scanner successfully checked a set of files. Today it downloads a new signature database.</p>
          <p className="reading-question">Why is a recent scan insufficient evidence that the files are safe?</p>
          <Reveal id="scan" visible={revealed.has("scan")} onToggle={toggleReveal} label="answer">
            <p>The old database may not recognise recently identified malware. An update adds new detection patterns, so a new scan may identify a previously missed threat.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Apply dynamic linking to a simplified storage calculation.",
      prompt: "Assume the library size is fixed. Ignore linking information, file system overhead and unused routines.",
      source: "Coursebook Chapter 8, p. 127 · Beyond the syllabus.",
      beyondSyllabus: true,
      reference: "Textbook p. 127 · Storage example",
      content: (
        <article className="reading-slide">
          <h2>How much space can sharing save?</h2>
          <p>Three apps each include a complete 2 MiB copy of the same routine. The developer replaces those copies with one shared 2 MiB DLL.</p>
          <p className="reading-question">Ignoring overhead, how much disk space is saved?</p>
          <Reveal id="space" visible={revealed.has("space")} onToggle={toggleReveal} label="answer">
            <p>Three copies take 6 MiB. One copy takes 2 MiB. The saving is <strong>4 MiB</strong>.</p>
          </Reveal>
          <p className="reading-note">Illustrative calculation. Real executables and libraries include other data.</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Reason about backup timing.",
      prompt: "Ask which file version exists on separate storage before revealing.",
      source: "Cambridge 9618 syllabus 5.1 · Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide">
          <h2>Was last night’s backup enough?</h2>
          <Sequence items={[["18:00", "A backup of the menu completes."], ["19:00", "A new dish is added."], ["20:00", "The original file is lost."]]} />
          <p className="reading-question">What will be missing when the backup is restored?</p>
          <Reveal id="version" visible={revealed.has("version")} onToggle={toggleReveal} label="answer">
            <p>The restored file is the 18:00 version. The new dish was added later. Back up again after important changes.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="26"
      title="Utility Software, Libraries and DLLs"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 5.1"
      sourceLabel="TEXTBOOK CH.8 · pp.124-127 + PAPER 1"
      instructions="Name utilities precisely and develop library benefits or drawbacks with a consequence. Past-paper prompts are concise adaptations checked against the published 2025 mark schemes."
      sections={homeworkSections}
      challenge={{
        id: "l26-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> Explain why replacing many copied library routines with one DLL can reduce storage and memory use, yet make the programs less independent.</p>,
        answer: (
          <MarkPoints>
            <li>Copied routines are included in every executable and may be loaded separately for every process.</li>
            <li>With a DLL, executables hold a small link and processes can use one shared loaded copy.</li>
            <li>This saves storage and memory, but every dependent program relies on that separate DLL remaining present, compatible and correct.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="26" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-5"
      textbookHref="../textbook/lesson-26/" textbookLabel="Textbook pp.124–127"
      chapterNoteHref="../notes/chapters/#as-5" chapterNoteLabel="Chapter 5 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 5.1 p.23 · Coursebook Chapter 8 pp.124–127 · Chapter 5 ZNotes · 2025 Paper 1 and published mark schemes."
      sourceDetail="Practice adapts 9618/12 O/N 2025 Q8(b)(ii), 9618/13 O/N 2025 Q8(b) and 9618/11 O/N 2025 Q5(b). The disk blocks and software examples are classroom models."
    />
  );
}
