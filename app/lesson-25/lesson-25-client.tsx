"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, Sequence, StepControls } from "../_components/software-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "./visuals.css";

function MemoryMap() {
  const [step, setStep] = useState(0);
  const blocks = [
    ["OS", "Editor", "Editor", "Browser", "Browser", "Free", "Free", "Free"],
    ["OS", "Editor", "Editor", "Browser", "Browser", "Player", "Player", "Free"],
    ["OS", "Editor", "Editor", "Free", "Free", "Player", "Player", "Free"],
  ][step];
  return (
    <>
      <Choices label="Memory example" selected={step} onChange={setStep} options={["Start", "Open player", "Then close browser"]} />
      <figure className="os-memory" aria-live="polite">
        {blocks.map((name, i) => <div key={i} data-owner={name}><small>{i}</small><span>{name}</span></div>)}
        <figcaption>Free blocks · {blocks.filter(name => name === "Free").length} of 8</figcaption>
      </figure>
      <p aria-live="polite">{[
        "The OS tracks which blocks are free and which process owns each allocated block.",
        "The OS allocates blocks 5 and 6 to the player. It protects the editor’s memory from the new process.",
        "Closing the browser releases blocks 3 and 4. Another process can use them even though the player is still running.",
      ][step]}</p>
    </>
  );
}

function PrintQueue() {
  const [step, setStep] = useState(0);
  const jobs = ["Mia’s report", "Sam’s chart", "Liu’s map"];
  return (
    <>
      <dl className="reading-list sw-notes" aria-live="polite">
        <div><dt>Printing now</dt><dd><strong className="reading-second">{jobs[step] ?? "Printer idle"}</strong></dd></div>
        <div><dt>Waiting in order</dt><dd>{jobs.slice(step + 1).join(" → ") || "Queue empty"}</dd></div>
        <div><dt>Completed</dt><dd>{jobs.slice(0, step).join(", ") || "None"}</dd></div>
      </dl>
      <StepControls label="Finish current job" current={step} setCurrent={setStep} steps={4} />
    </>
  );
}

function CpuTurn() {
  const [turn, setTurn] = useState(0);
  const names = ["Editor", "Player", "Browser"];
  return (
    <>
      <div className="os-cpu" aria-live="polite">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} aria-current={i === turn ? "step" : undefined}>
            <small>Slice {i + 1}</small>{i <= turn ? names[i % 3] : "–"}
          </span>
        ))}
      </div>
      <StepControls label="Next time slice" current={turn} setCurrent={setTurn} steps={6} />
      <p aria-live="polite"><strong>{names[turn % 3]}</strong> has the core now. The OS saves each paused process’s state so it can resume later.</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Why an operating system?", subtitle: "Explain the platform between users, programs and hardware", marks: 10,
    questions: [
      { id: "l25-1", marks: 4, lines: 4, prompt: <><b>A school PC cannot load its usual operating system.</b><p>Explain two facilities that the user would lose and why each facility matters.</p></>, answer: (
        <MarkPoints note="Any two developed pairs, for example · 1 facility + 1 explanation each">
          <li>No <strong>user interface</strong>, so the user cannot conveniently communicate with the computer</li>
          <li>No <strong>program-hardware interface</strong>, so applications would need to control hardware directly</li>
          <li>No resource management, so processes could conflict for memory, processor time or devices.</li>
        </MarkPoints>
      ) },
      { id: "l25-2", marks: 6, lines: 5, prompt: <><b>Distinguish system software from application software.</b><p>Give one example of each and explain how they interact when a user prints a document.</p></>, answer: (
        <MarkPoints note="Definitions [2] · Examples [2] · Interaction [2]">
          <li><strong>System software</strong> operates or supports the computer, for example an OS or device driver.</li>
          <li><strong>Application software</strong> performs a user task, for example a word processor.</li>
          <li>The application sends a print request to the OS</li>
          <li>The OS uses the printer driver, schedules access to the device and transfers the output.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "The five management tasks", subtitle: "Apply memory, file, security, hardware and process management", marks: 10,
    questions: [
      { id: "l25-3", marks: 3, lines: 3, prompt: <><b>A program tries to write into memory allocated to another process.</b><p>Describe how memory management protects the system.</p></>, answer: (
        <MarkPoints>
          <li>The OS allocates a suitable area of memory to each process.</li>
          <li>It tracks which locations are in use.</li>
          <li>It protects one process’s memory from unauthorised access by other processes.</li>
        </MarkPoints>
      ) },
      { id: "l25-4", marks: 3, lines: 3, prompt: <><b>A user saves coursework into a named folder.</b><p>State three file-management tasks involved.</p></>, answer: (
        <MarkPoints note="Any three tasks">
          <li>Apply a file-naming convention.</li>
          <li>Maintain the directory structure.</li>
          <li>Record where the file is stored.</li>
          <li>Enforce access permissions.</li>
          <li>Support creating, saving or deleting files.</li>
        </MarkPoints>
      ) },
      { id: "l25-5", marks: 2, lines: 2, prompt: <><b>A printer and webcam are connected.</b><p>State two hardware-management tasks.</p></>, answer: (
        <MarkPoints note="Any 2 points">
          <li>Install/use the appropriate device drivers</li>
          <li>Manage communication and access to the devices</li>
          <li>Handle their hardware interrupts.</li>
        </MarkPoints>
      ) },
      { id: "l25-6", marks: 2, lines: 2, prompt: <><b>Three applications are open together.</b><p>State two process-management tasks.</p></>, answer: (
        <MarkPoints note="Any two tasks">
          <li>Schedule processor time between processes.</li>
          <li>Resolve conflicts over shared resources.</li>
          <li>Allocate resources to processes.</li>
          <li>Ensure fair access.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Recent 2025 operating-system question forms", marks: 10,
    questions: [
      { id: "l25-7", marks: 5, lines: 5, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>A newly purchased computer includes an operating system.</b><p>Describe five purposes of the OS.</p><p className="question-source">Adapted from 9618/11 M/J 2025 Q6(b)</p></>, answer: (
        <MarkPoints note="One mark per valid purpose. Developed details can also earn credit, up to 5 marks.">
          <li>Provide a user interface.</li>
          <li>Manage memory.</li>
          <li>Manage files.</li>
          <li>Manage hardware and input/output.</li>
          <li>Manage processes and processor time.</li>
          <li>Manage security.</li>
        </MarkPoints>
      ) },
      { id: "l25-8", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>State two tasks carried out by hardware management.</b><p className="question-source">Adapted from 9618/11 O/N 2025 Q5(a)(i)</p></>, answer: (
        <MarkPoints note="Any 2 points">
          <li>Install driver software for devices</li>
          <li>Manage communication between devices</li>
          <li>Manage hardware interrupts.</li>
        </MarkPoints>
      ) },
      { id: "l25-9", marks: 3, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Memory management is already given.</b><p>Name three other key management tasks performed by an OS.</p><p className="question-source">Adapted from 9618/13 O/N 2025 Q8(d)</p></>, answer: (
        <MarkPoints note="Any 3 points">
          <li>File management</li>
          <li>Security management</li>
          <li>Hardware/peripheral or input/output management</li>
          <li>Process management.</li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson25Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Start from a familiar action and identify the resources involved.",
      prompt: "Ask students to name the file, a device and two running programs.",
      source: "Cambridge 9618 syllabus 2027–2029, section 5.1, p.23. Coursebook pp.121–124.",
      reference: "Textbook pp. 121–124",
      content: (
        <article className="reading-slide reading-cover">
          <h1>The operating system</h1>
          <p>You click Print while music is playing. What keeps both tasks running?</p>
          <SyllabusExtract lesson="25" width={1467} height={429} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Separate system software from application software.",
      prompt: "Which layer would change if we replaced the printer with another model?",
      source: "Coursebook Chapter 8, p. 122 · §8.01.",
      reference: "Textbook p. 122 · §8.01",
      content: (
        <article className="reading-slide">
          <h2>What does the operating system do?</h2>
          <p>An <strong>operating system (OS)</strong> manages hardware resources and provides services that applications use to run.</p>
          <Sequence items={[["Application", "The editor requests a printed copy."], ["Operating system", "The OS queues the job and uses a driver."], ["Printer", "The printer produces the pages."]]} />
          <p>The user can choose <strong className="reading-second">Print</strong> without knowing the commands for a particular printer.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Explain how users and programs interact with hardware through system software.",
      prompt: "Ask for the action that both interfaces request and which component checks permission.",
      source: "Coursebook Chapter 8, pp. 122–123 · §8.02.",
      reference: "Textbook pp. 122–123 · §8.02",
      content: (
        <article className="reading-slide">
          <h2>One file, two ways to open it</h2>
          <p>The OS provides a <strong>user interface</strong> and services for programs. Both can request the same file.</p>
          <dl className="reading-list sw-notes">
            <div><dt>Graphical interface</dt><dd>Double-click <code>report.txt</code> in a folder.</dd></div>
            <div><dt>Command line</dt><dd>Type a command such as <code>open report.txt</code> on a system that supports it.</dd></div>
            <div><dt>OS service</dt><dd>The OS locates the file, checks access rights and makes the data available to the editor.</dd></div>
          </dl>
          <p className="reading-note">The command is an example. Its spelling depends on the operating system.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 15", core: true,
      focus: "Explain allocation, protection and release of memory.",
      prompt: "Open the player, then close the browser. Have the class identify the free blocks before each change.",
      source: "Coursebook Chapter 8, p. 123 · Memory management.",
      reference: "Textbook p. 123 · Memory management",
      content: (
        <article className="reading-slide">
          <h2>Who can use these memory blocks?</h2>
          <p>Each running program needs space for its code and data. Here, eight equal blocks represent <strong>main memory</strong>.</p>
          <MemoryMap />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Distinguish file management from security management.",
      prompt: "Ask why seeing the file name does not imply permission to edit.",
      source: "Coursebook Chapter 8, pp. 123–124.",
      reference: "Textbook pp. 123–124",
      content: (
        <article className="reading-slide">
          <h2>Can Sam change Mia’s report?</h2>
          <p>Mia saves her report in the class folder. Sam can open it but cannot overwrite it.</p>
          <dl className="reading-list sw-notes">
            <div><dt>File management</dt><dd>The OS records the file name, its folder and the location of the data. It supports creating, moving and deleting files.</dd></div>
            <div><dt>Security management</dt><dd>The OS checks the user’s identity and enforces access rights. Mia has write permission. Sam has read permission only.</dd></div>
          </dl>
          <Reveal id="rights" visible={revealed.has("rights")} onToggle={toggleReveal} label="why saving fails">
            <p>The OS checks Sam’s <strong>write permission</strong> before allowing a save. He may read the original, but he cannot replace it.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Link the driver and queue to one shared device.",
      prompt: "Predict which job becomes active at each step. A queue in arrival order is one example.",
      source: "Coursebook Chapter 8, p. 123 · Hardware management.",
      reference: "Textbook p. 123 · Hardware management",
      content: (
        <article className="reading-slide">
          <h2>Three jobs, one printer</h2>
          <p>A <strong>device driver</strong> lets the OS communicate with the printer. The OS queues competing requests so pages from different jobs stay together.</p>
          <PrintQueue />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Distinguish a program from a process and explain scheduling.",
      prompt: "Advance the schedule. Explain that the particular order is illustrative and a named algorithm is not required.",
      source: "Coursebook Chapter 8, p. 123 · Process management.",
      reference: "Textbook p. 123 · Process management",
      content: (
        <article className="reading-slide">
          <h2>How can one core run three programs?</h2>
          <p>A <strong>process</strong> is a program in execution. The OS schedules ready processes to share processor time. This example uses one core.</p>
          <CpuTurn />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Use different verbs for hardware and security tasks.",
      prompt: "Give the class a minute to write four distinct actions. Do not award a mark for repeating the heading.",
      source: "Adapted from 9618/11 O/N 2025 · Q5(a). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q5(a)",
      content: (
        <article className="reading-slide">
          <h2>Which management task earns the mark?</h2>
          <p className="reading-question">State two tasks carried out by <b>hardware management</b> and two by <b>security management</b>. <strong>[4]</strong></p>
          <Reveal id="os4" visible={revealed.has("os4")} onToggle={toggleReveal} label="mark scheme">
            <dl className="reading-list sw-notes">
              <div><dt>Hardware</dt><dd>Installs or uses the correct device driver. Handles interrupts from attached devices.</dd></div>
              <div><dt>Security</dt><dd>Authenticates users when they sign in. Enforces permissions when users access files.</dd></div>
            </dl>
            <p className="reading-note">One mark for each distinct action, up to two in each category.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Develop an answer about the purpose of the OS.",
      prompt: "Ask for actions or consequences. A list of device names does not describe OS functions.",
      source: "Adapted from 9618/11 M/J 2025 · Q6(b). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 M/J 2025 · Q6(b)",
      content: (
        <article className="reading-slide">
          <h2>Why does the school PC need an OS?</h2>
          <p className="reading-question">Describe the purpose of an operating system in a computer. <strong>[5]</strong></p>
          <Reveal id="os5" visible={revealed.has("os5")} onToggle={toggleReveal} label="five possible points">
            <ol>
              <li>Provides a user interface for giving commands.</li>
              <li>Allocates memory so running programs can store data.</li>
              <li>Organises files into folders so users can retrieve them.</li>
              <li>Controls input and output through device drivers.</li>
              <li>Schedules processes to give them access to the CPU.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve all five management tasks from one scenario.",
      prompt: "Read the actions aloud and ask for the matching tasks before revealing.",
      source: "Coursebook Chapter 8, pp. 123–124 · Original practice.",
      reference: "Textbook pp. 123–124 · Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What happens when you click Print?</h2>
          <p>Mia signs in, opens a report, edits it while music plays and prints a copy.</p>
          <ol>
            <li>Which tasks check Mia’s identity and locate the report?</li>
            <li>Which tasks allocate RAM and share CPU time?</li>
            <li>Which task communicates with the printer?</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <p><strong>1</strong> Security and file management. <strong>2</strong> Memory and process management. <strong>3</strong> Hardware management, using the printer driver.</p>
          </Reveal>
          <p className="reading-note">Homework 25 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Distinguish a naming task from a description.",
      prompt: "Count three different categories and exclude the one already supplied.",
      source: "Adapted from 9618/13 O/N 2025 · Q8(d). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/13 O/N 2025 · Q8(d)",
      content: (
        <article className="reading-slide">
          <h2>Name three more management tasks</h2>
          <p className="reading-question">Memory management is one OS task. Name <b>three other</b> key management tasks. <strong>[3]</strong></p>
          <Reveal id="other" visible={revealed.has("other")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints note="Any three management categories">
              <li>File management</li>
              <li>Security management</li>
              <li>Hardware management</li>
              <li>Process management</li>
            </MarkPoints>
            <p className="reading-note">Managing the printer and managing the keyboard both belong to hardware management. They count as one category.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Recognise that an event may require several OS services.",
      prompt: "Link the waiting job to interrupts from Lesson 19. This is an application, not a new management category to memorise.",
      source: "Coursebook Chapter 8, pp. 123–124 · Task 8.01.",
      reference: "Textbook pp. 123–124 · Task 8.01",
      content: (
        <article className="reading-slide">
          <h2>The printer has run out of paper</h2>
          <p>The printer signals a fault. The editor still accepts keystrokes. What decisions allow work to continue?</p>
          <dl className="reading-list sw-notes">
            <div><dt>Hardware</dt><dd>The OS receives a device signal and uses the driver to read the printer status.</dd></div>
            <div><dt>Process</dt><dd>The print process waits. Another ready process can use the processor.</dd></div>
            <div><dt>User interface</dt><dd>The OS displays the problem. Once paper is available, printing can resume.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Use the opening story of Chapter 8 to motivate the OS.",
      prompt: "Compare one historical step with one modern service. No historical sequence needs to be memorised.",
      source: "Coursebook Chapter 8, p. 122 · Historical context.",
      beyondSyllabus: true,
      reference: "Textbook p. 122 · Historical context",
      content: (
        <article className="reading-slide">
          <h2>How did operators run a job by hand?</h2>
          <p className="reading-note">Textbook context beyond section 5.1</p>
          <Sequence items={[["Load", "An operator puts punched cards into a reader."], ["Run", "The operator starts the job using physical controls."], ["Collect", "The operator retrieves the printed output."]]} />
          <p>Which two steps can the user now request through software?</p>
          <Reveal id="history" visible={revealed.has("history")} onToggle={toggleReveal} label="answer">
            <p>A user can select a program to load, start it and send the output to a print queue. The OS coordinates the devices.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="25"
      title="Operating Systems and Management Tasks"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 5.1"
      sourceLabel="TEXTBOOK CH.8 · pp.121-124 + PAPER 1"
      instructions="Use precise management verbs and make each mark point distinct. Recent-paper questions are concise adaptations; answers follow the published 2025 mark schemes."
      sections={homeworkSections}
      challenge={{
        id: "l25-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> A video call, virus scan and backup run together while a student prints. Explain how three OS management tasks interact to keep the system responsive and safe.</p>,
        answer: (
          <MarkPoints>
            <li>Process management schedules processor time between the call, scan, backup and print process.</li>
            <li>Memory management allocates and protects their working areas.</li>
            <li>Hardware management coordinates camera, microphone, storage and printer through drivers and interrupts.</li>
            <li>Security management controls permissions, and file management coordinates files read or written.</li>
            <li>Any three linked explanations are valid.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="25" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-5"
      textbookHref="../textbook/lesson-25/" textbookLabel="Textbook pp.121–124"
      chapterNoteHref="../notes/chapters/#as-5" chapterNoteLabel="Chapter 5 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 5.1 p.23 · Coursebook Chapter 8 pp.121–124 · Chapter 5 ZNotes · 2025 Paper 1 and published mark schemes."
      sourceDetail="Paper 1 practice adapts 9618/11 M/J 2025 Q6(b), 9618/11 O/N 2025 Q5(a) and 9618/13 O/N 2025 Q8(d). The memory blocks and CPU schedule are illustrative. The historical example is optional."
    />
  );
}
