"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, Sequence } from "../_components/software-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "../_components/security-reading.css";

function SchoolRecord() {
  const [event, setEvent] = useState(0);
  const record = [
    ["Mia only", "84", "The portal is working. Mia’s result matches the teacher’s record."],
    ["Everyone", "84", "The school shared a private mark with the whole year group. Privacy has been lost even though the mark is accurate."],
    ["Mia only", "48", "A typing error changed 84 to 48. The mark is still private but its integrity has been lost."],
    ["Unavailable", "—", "A server outage prevents Mia from viewing her result. The record may still be intact."],
  ][event];
  return (
    <>
      <Choices label="School portal incident" options={["Original", "Shared publicly", "Mistyped mark", "Server offline"]} selected={event} onChange={setEvent} />
      <table className="reading-comparison" aria-label="Before and after the selected incident">
        <thead><tr><th scope="col">Record</th><th scope="col">Who can see it?</th><th scope="col">Displayed mark</th></tr></thead>
        <tbody>
          <tr><th scope="row">Expected</th><td>Mia only</td><td>84</td></tr>
          <tr><th scope="row">Actual</th><td className={event === 1 || event === 3 ? "sec-change" : ""}>{record[0]}</td><td className={event === 2 ? "sec-change" : ""}>{record[1]}</td></tr>
        </tbody>
      </table>
      <p aria-live="polite">{record[2]}</p>
    </>
  );
}

function WebRoutes() {
  const [route, setRoute] = useState(0);
  return (
    <>
      <Choices label="Journey to a fake site" options={["Phishing", "Pharming"]} selected={route} onChange={setRoute} />
      <Sequence items={[
        ["Starting point", route ? "Mia types the correct address." : "Mia gets a message that appears to come from school."],
        ["What goes wrong", route ? "Her request is redirected to a fake site." : "The message persuades her to follow a misleading link."],
        ["Risk", "A fake page could collect personal details."],
      ]} />
      <p aria-live="polite">{route ? "Pharming redirects a request even when the user supplies the right address." : "Phishing relies on a deceptive message. It can also ask for a reply without using a link."}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Security, privacy and integrity", subtitle: "Apply each term to a specific incident", marks: 10,
    questions: [
      { id: "l29-1", marks: 3, lines: 3, prompt: <><b>Define data security, data privacy and data integrity.</b></>, answer: (
        <MarkPoints>
          <li><strong>Security</strong> is the protection of systems/data from unauthorised access, loss, damage or disruption. <em>[1]</em></li>
          <li><strong>Privacy</strong> is control over authorised collection, access, use and disclosure of personal data. <em>[1]</em></li>
          <li><strong>Integrity</strong> means data remains complete, accurate, consistent and unaltered without authorisation. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l29-2", marks: 3, lines: 3, prompt: <><b>Explain why a hospital must protect both its data and its computer system.</b></>, answer: (
        <MarkPoints note="3 relevant linked points">
          <li>Patient data must remain confidential/accurate so treatment and legal decisions use trustworthy information.</li>
          <li>The system must remain available so staff can retrieve records and operate connected services.</li>
          <li>A breach or outage could harm patients and damage trust.</li>
        </MarkPoints>
      ) },
      { id: "l29-3", marks: 4, lines: 4, prompt: <><b>Identify the asset, vulnerability, threat and impact in this incident.</b><p>An unpatched laptop is infected and examination files are deleted.</p></>, answer: (
        <MarkPoints>
          <li><strong>Asset:</strong> examination files/laptop. <em>[1]</em></li>
          <li><strong>Vulnerability:</strong> missing security patch. <em>[1]</em></li>
          <li><strong>Threat:</strong> malware/attacker exploiting the weakness. <em>[1]</em></li>
          <li><strong>Impact:</strong> files lost, work interrupted or results delayed. <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Recognise the route", subtitle: "Five threats named by syllabus 6.1", marks: 10,
    questions: [
      { id: "l29-4", marks: 4, lines: 4, prompt: <><b>Compare a virus with spyware.</b></>, answer: (
        <MarkPoints note="2 shared features and 2 contrasting behaviours">
          <li>Both are malicious programs that may run without the user&apos;s knowledge.</li>
          <li>A <strong>virus</strong> attaches to a host program and replicates when executed.</li>
          <li>It may corrupt files.</li>
          <li><strong>Spyware</strong> secretly monitors activity or records data and sends it to another party</li>
          <li>Replication is not its defining feature.</li>
        </MarkPoints>
      ) },
      { id: "l29-5", marks: 4, lines: 4, prompt: <><b>Explain one similarity and one difference between phishing and pharming.</b></>, answer: (
        <MarkPoints>
          <li><strong>Similarity.</strong> Both imitate a trusted organisation or website to obtain personal or financial data. <em>[2]</em></li>
          <li><strong>Difference.</strong> Phishing uses a deceptive message to persuade the user to click, reply or enter data. Pharming redirects a user to a fake site even when they request the correct address. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l29-6", marks: 2, lines: 2, prompt: <><b>State what makes a person a hacker in a security context and give one possible impact.</b></>, answer: (
        <MarkPoints>
          <li>In this context a hacker seeks unauthorised access to a computer or its data. <em>[1]</em></li>
          <li>An impact could be theft, alteration/deletion of data, service disruption or disclosure. <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 application", subtitle: "Use precise contrasts, then diagnose a scenario", marks: 10,
    questions: [
      { id: "l29-7", marks: 5, lines: 5, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>(a) Explain the difference between security and integrity. [2]</b><p>(b) Give two similarities and one difference between spyware and a virus. [3]</p><p className="question-source">Adapted from 9618/11 O/N 2021 Q2(a), Q2(c)</p></>, answer: (
        <><MarkPoints note="(a) Security and integrity · 2 marks">
          <li><strong>Security</strong> protects data against loss, corruption or unauthorised access.</li>
          <li><strong>Integrity</strong> means that data remains accurate and consistent.</li>
        </MarkPoints>
        <MarkPoints note="(b) Spyware and viruses · 3 marks">
          <li>Both are malicious programs.</li>
          <li>Both can run without the user noticing.</li>
          <li>A virus replicates and may damage files. Spyware monitors and records activity and sends the information elsewhere.</li>
        </MarkPoints></>
      ) },
      { id: "l29-8", marks: 5, lines: 5, prompt: <><b>A student types the bank&apos;s correct web address but reaches a convincing fake page. Later, login details are stolen.</b><p>Identify the threat and explain how the incident could affect the student.</p></>, answer: (
        <MarkPoints note="1 mark for identification and up to 4 for linked steps">
          <li>The threat is <strong>pharming</strong>.</li>
          <li>Malicious changes redirect the request to a fake site</li>
          <li>The page imitates the bank</li>
          <li>The user submits credentials</li>
          <li>The attacker captures them and can access the account, causing financial loss and loss of privacy.</li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson29Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Distinguish three related properties of stored data.",
      prompt: "Ask whether the number has to change for an incident to matter. Revisit this question on the next slide.",
      source: "Cambridge 9618 syllabus 2027–2029, section 6.1, p.24. Coursebook Chapter 9 pp.133–136.",
      reference: "Textbook pp. 133–136",
      content: (
        <article className="reading-slide reading-compact reading-cover">
          <h1>Security, privacy and data integrity</h1>
          <p>Mia’s mark is correct, but everyone can see it. What has gone wrong?</p>
          <SyllabusExtract lesson="29" width={1467} height={420} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Isolate the effect of each event on the same mark.",
      prompt: "Try each incident separately. Ask which value changed, who can see it and whether the service works.",
      source: "Coursebook Chapter 9, p. 134 · Original example.",
      reference: "Textbook p. 134 · Original example",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What happened to Mia’s result?</h2>
          <p>The teacher recorded <strong>84</strong>. Only Mia should see her mark in the student portal.</p>
          <SchoolRecord />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Define security, privacy and integrity without treating them as mutually exclusive.",
      prompt: "Ask for an example in which more than one property is affected. An unauthorised change can compromise security and integrity.",
      source: "Coursebook Chapter 9, pp. 134–135 · §9.01.",
      reference: "Textbook pp. 134–135 · §9.01",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Three questions to ask about a record</h2>
          <dl className="reading-list sw-notes">
            <div><dt>Security</dt><dd>How are data and systems protected from unauthorised access, loss, corruption or disruption?</dd></div>
            <div><dt>Privacy</dt><dd>Who may collect, use or share personal data, and for what purpose?</dd></div>
            <div><dt>Integrity</dt><dd>Are the data accurate, consistent, complete and up to date?</dd></div>
          </dl>
          <p>One incident can affect several properties. An unauthorised edit can breach security and change an accurate mark into a wrong one.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Separate protection of the data from protection of a working system.",
      prompt: "Ask students to name the harm caused by each event, then connect it to the affected user.",
      source: "Coursebook Chapter 9, p. 135 · §9.01.",
      reference: "Textbook p. 135 · §9.01",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why protect the server as well as the data?</h2>
          <p>Results day starts at 09:00. Students need their marks to choose next term’s courses.</p>
          <dl className="reading-list sw-notes">
            <div><dt>Data security</dt><dd>Protect the records from loss and unauthorised changes. A wrong mark could prevent a student from enrolling.</dd></div>
            <div><dt>System security</dt><dd>Keep the server available and limit who can operate it. An outage could stop everyone from enrolling.</dd></div>
          </dl>
          <p className="reading-question">If the stored marks are accurate but the server is offline, which problem remains?</p>
          <Reveal id="outage" visible={revealed.has("outage")} onToggle={toggleReveal} label="answer">
            <p>The service is unavailable. Students cannot use their data when needed.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Distinguish malicious software by its behaviour.",
      prompt: "Ask for the feature that identifies each example. Both may run without the user noticing.",
      source: "Coursebook Chapter 9, pp. 135–136 · §9.02.",
      reference: "Textbook pp. 135–136 · §9.02",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What is the program doing?</h2>
          <p><strong>Malware</strong> is software designed to cause harm. Two programs can both run in the background but do different things.</p>
          <dl className="reading-list sw-notes">
            <div><dt>Virus</dt><dd>Attaches to a host file or program. When the host runs, the virus can copy itself into other files. It may corrupt schoolwork.</dd></div>
            <div><dt>Spyware</dt><dd>Secretly monitors activity or collects data. It may send private information to another party.</dd></div>
          </dl>
          <p className="reading-note">Look for copying into other files versus gathering information.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 22", core: true,
      focus: "Separate the person responsible, the weakness and the impact.",
      prompt: "Keep this example focused on the consequences and the protective action. Ask what needs protecting.",
      source: "Coursebook Chapter 9, pp. 135–136 · §9.02.",
      reference: "Textbook pp. 135–136 · §9.02",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Is a hacker a type of software?</h2>
          <p>In this question, a <strong>hacker</strong> is a person attempting to gain unauthorised access to a computer system or its data.</p>
          <Sequence items={[["Weakness", "A staff account has more permissions than it needs."], ["Incident", "An intruder uses the account to alter marks."], ["Impact", "Students receive incorrect results."]]} />
          <p>The <b>asset</b> is the mark file. Excess permission is a <b>vulnerability</b> because it increases the damage an intruder could cause.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 27", core: true,
      focus: "Use evidence from the route to distinguish phishing from pharming.",
      prompt: "Switch between the two routes. Ask why a fake page alone is insufficient evidence. Students should report suspected incidents to a trusted member of staff.",
      source: "Coursebook Chapter 9, p. 136 · §9.02.",
      reference: "Textbook p. 136 · §9.02",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How did Mia reach a fake site?</h2>
          <WebRoutes />
          <p className="reading-note">A fake page can appear in either case. Look for the message or the unexpected redirection.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Write two similarities and one comparative difference.",
      prompt: "Allow two minutes to write. Require both sides of the difference. Naming two unrelated features is insufficient.",
      source: "Adapted from 9618/11 O/N 2021 · Q2(c). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2021 · Q2(c)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How are a virus and spyware alike?</h2>
          <p className="reading-question">Give <b>two similarities</b> and <b>one difference</b> between spyware and a virus. <strong>[3]</strong></p>
          <Reveal id="compare" visible={revealed.has("compare")} onToggle={toggleReveal} label="mark scheme">
            <dl className="reading-list sw-notes">
              <div><dt>Similarity 1</dt><dd>Both are malicious software.</dd></div>
              <div><dt>Similarity 2</dt><dd>Both can run without the user’s knowledge.</dd></div>
              <div><dt>Difference</dt><dd>A virus copies itself into other programs. Spyware typically collects information without replicating.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Use a separate, accurate definition for each mark.",
      prompt: "Start with the published comparison. Then ask whether an authorised user could enter an incorrect mark.",
      source: "Adapted from 9618/11 O/N 2021 · Q2(a). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2021 · Q2(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Could a protected file contain a mistake?</h2>
          <p className="reading-question">Explain the difference between data security and data integrity. <strong>[2]</strong></p>
          <Reveal id="definitions" visible={revealed.has("definitions")} onToggle={toggleReveal} label="sample answer">
            <p><b>Security</b> protects data against loss or corruption. <b>Integrity</b> means the data are accurate and consistent.</p>
            <p className="reading-note">For example, a teacher can mistype a mark in a file that only authorised staff can open.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve privacy, integrity and the two commonly confused internet threats.",
      prompt: "Ask for a term and a reason for each. If students answer security, ask which more specific property is affected.",
      source: "Original example for 9618 section 6.1. Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which clue decides the answer?</h2>
          <ol>
            <li>Everyone can see Mia’s correct mark.</li>
            <li>Only Mia can see her mark, but 84 is shown as 48.</li>
            <li>A deceptive message asks Mia to send private information.</li>
            <li>Mia types the right address and is redirected to a fake page.</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> Privacy. <b>2</b> Integrity. <b>3</b> Phishing. <b>4</b> Pharming.</p>
          </Reveal>
          <p className="reading-note">Homework 29 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Recognise non-malicious threats to availability.",
      prompt: "Ask for one impact on a user and one way to reduce the damage.",
      source: "Coursebook Chapter 9, p. 135 · Application.",
      reference: "Textbook p. 135 · Application",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can a security incident be accidental?</h2>
          <p>An employee accidentally deletes the only copy of a timetable. Nobody outside the school has seen it.</p>
          <p className="reading-question">Why is this still a data security problem?</p>
          <Reveal id="loss" visible={revealed.has("loss")} onToggle={toggleReveal} label="answer">
            <p>The school has lost data that staff need. A separate, recent backup could let staff restore the timetable.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Separate authorised use from accuracy and intent.",
      prompt: "Ask for a version of the message that shares only the necessary information.",
      source: "Coursebook Chapter 9, p. 134 · Application.",
      reference: "Textbook p. 134 · Application",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can a real message still breach privacy?</h2>
          <p>A teacher emails the whole class an accurate table of individual exam scores. The message really came from the school.</p>
          <p className="reading-question">Which property is affected? How could the school avoid this particular disclosure?</p>
          <Reveal id="private" visible={revealed.has("private")} onToggle={toggleReveal} label="answer">
            <p>Privacy is affected because each student can see other students’ results. Use the portal to show each student only their own mark.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Connect the named threat to an observable consequence.",
      prompt: "Read the short answer first. Ask the class to add what is recorded and how this affects someone.",
      source: "Coursebook Chapter 9, pp. 135–136 · Original practice.",
      reference: "Textbook pp. 135–136 · Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which part of the explanation is missing?</h2>
          <p>A student writes, “Spyware is dangerous because it is malware.”</p>
          <p className="reading-question">Add a specific behaviour and a consequence for a student using a shared computer.</p>
          <Reveal id="explain" visible={revealed.has("explain")} onToggle={toggleReveal} label="improved answer">
            <p>Spyware could record private messages without the student’s knowledge and send them to someone else. Personal information would be disclosed without permission.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="29"
      title="Security, Privacy, Integrity and Internet Threats"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 6.1"
      sourceLabel="TEXTBOOK CH.9 · pp.133–136 + PAPER 1"
      instructions="Use the exact security vocabulary from the lesson. For every scenario, identify the clue, name the threat, describe its route and connect it to a concrete impact."
      sections={homeworkSections}
      challenge={{
        id: "l29-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> Give one example where data privacy is breached but data integrity remains intact, and one where integrity is breached without public disclosure.</p>,
        answer: (
          <MarkPoints>
            <li><strong>Privacy only:</strong> an unauthorised employee reads an accurate record but does not alter it.</li>
            <li><strong>Integrity only:</strong> an authorised interface accidentally records an incorrect mark, but nobody outside the authorised group sees it.</li>
            <li>The examples show that viewing/disclosure and trustworthiness are separate properties.</li>
          </MarkPoints>
        )
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="29" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-6"
      textbookHref="../textbook/lesson-29/" textbookLabel="Textbook pp.133–136"
      chapterNoteHref="../notes/chapters/#as-6" chapterNoteLabel="Chapter 6 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 6.1 p.24 · Coursebook Chapter 9 pp.133–136 · Chapter 6 ZNotes · Paper 1 and published mark schemes."
      sourceDetail="Paper 1 practice adapts 9618/11 O/N 2021 Q2(a) and Q2(c). Mia’s school portal is an original example. Lesson 30 applies protective measures."
    />
  );
}
