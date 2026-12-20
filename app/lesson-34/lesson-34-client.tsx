"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { LabLicences, LicenceChoice } from "../_components/ethics-diagrams";
import "../_components/reading.css";
import "../_components/ethics-reading.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Ownership and permission", subtitle: "Explain what a licence permits", marks: 10,
    questions: [
      {
        id: "l34-1", marks: 4, lines: 4,
        prompt: <><b>Distinguish copyright from a software licence.</b></>,
        answer: (
          <MarkPoints>
            <li>Copyright protects the rights holder’s original work, including control over copying. <em>[2]</em></li>
            <li>A licence gives specified permissions to a user and sets conditions such as an installation limit. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l34-2", marks: 3, lines: 3,
        prompt: <><b>Explain why copyright legislation is needed for software.</b></>,
        answer: (
          <MarkPoints>
            <li>Recognises ownership of original code.</li>
            <li>Enables the rights holder to challenge unauthorised copying.</li>
            <li>Helps protect potential income from distribution.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l34-3", marks: 3, lines: 3,
        prompt: <><b>A school buys one copy and wants to install it on 200 computers.</b><p>Explain what the school should check before proceeding.</p></>,
        answer: (
          <MarkPoints>
            <li>Buying a copy does not give unlimited installation rights.</li>
            <li>Check the device or user limit in the licence.</li>
            <li>If it is insufficient, obtain permission covering all required installations.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Software licences", subtitle: "Describe the permissions, price and limits", marks: 10,
    questions: [
      {
        id: "l34-4", marks: 2, lines: 2,
        prompt: <><b>Describe the Free Software Foundation view of free software.</b></>,
        answer: (
          <MarkPoints>
            <li>Users have the freedom to run, study, change and share the program.</li>
            <li>Access to source code is necessary for study and modification.</li>
            <li>A copy can still be sold.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l34-5", marks: 2, lines: 2,
        prompt: <><b>Describe software distributed under an OSI-approved licence.</b></>,
        answer: (
          <MarkPoints>
            <li>The source is available.</li>
            <li>The licence allows users to modify and redistribute the software under its conditions.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l34-6", marks: 2, lines: 2,
        prompt: <><b>Describe shareware.</b></>,
        answer: (
          <MarkPoints>
            <li>The user can try software for a limited time or with limited features.</li>
            <li>Full or continued use may require payment or registration.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l34-7", marks: 2, lines: 2,
        prompt: <><b>Describe a typical paid commercial licence for proprietary software.</b></>,
        answer: (
          <MarkPoints>
            <li>A fee grants specified use, often with a limit on users or installations.</li>
            <li>The supplier usually keeps the source private and restricts changes or redistribution.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l34-8", marks: 2, lines: 2,
        prompt: <><b>Explain how open-source software can be commercial.</b></>,
        answer: (
          <MarkPoints>
            <li>The open-source licence permits modification and redistribution.</li>
            <li>A business can still sell copies or charge customers for maintenance.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 and further practice", subtitle: "Choose precise terms and justify a licence", marks: 10,
    questions: [
      {
        id: "l34-9", marks: 6, lines: 6,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe copyright, open source, shareware and a software licence. [4]</b><p>Describe the purpose of a code of conduct. [2]</p><p className="question-source">Adapted from 9618/12 O/N 2025 Q2(a)–(b)</p></>,
        answer: (
          <><MarkPoints note="Key terms · 4 marks">
            <li><strong>Copyright</strong> protects ownership of original work.</li>
            <li><strong>Open source</strong> permits copying, modification and redistribution under licence.</li>
            <li><strong>Shareware</strong> offers a trial or limited features before payment may be needed.</li>
            <li>A <strong>licence</strong> defines rights of use.</li>
          </MarkPoints>
          <MarkPoints note="Code of conduct · 2 marks">
            <li>It sets expectations for professional behaviour.</li>
            <li>It helps staff follow good practice, preserving public trust.</li>
          </MarkPoints></>
        ),
      },
      {
        id: "l34-10", marks: 4, lines: 4,
        prompt: <><b>A company wants to inspect and adapt code, share its new version and obtain specialist support.</b><p>Recommend a licensing route and explain what it must check.</p></>,
        answer: (
          <MarkPoints>
            <li>Choose an open-source or free software licence.</li>
            <li>It gives access to source code for inspection and changes.</li>
            <li>Check the conditions for redistributing the modified program and obtain an agreement covering specialist support.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson34Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Invite students to identify which document contains the answer.",
      prompt: "Ask what the receipt proves. Save the question about installation limits for slide 4.",
      source: "Cambridge 9618 syllabus 2027–2029, section 7.1, p. 25. Coursebook Chapter 10, pp. 150–153.",
      reference: "Textbook pp. 150–153",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Copyright and software licences</h1>
          <p>The school paid for one copy of an app. Can it install that copy on every computer in the lab?</p>
          <SyllabusExtract lesson="34" width={1467} height={369} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Distinguish the rights in an original work from permission to use it.",
      prompt: "Use a school timetable app as the example. The class only needs the general concepts of copyright and licensing.",
      source: "Coursebook Chapter 10, pp. 150–151 · §10.04.",
      reference: "Textbook pp. 150–151 · §10.04",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Who owns the work?</h2>
          <p>A developer writes a timetable app. The school buys permission to use it.</p>
          <dl className="reading-list ethics-list">
            <div><dt>Copyright</dt><dd>Protects the rights holder’s original work, such as the program code. It gives control over copying and distribution.</dd></div>
            <div><dt>Software licence</dt><dd>An agreement that states what a user may do with the software and which conditions apply.</dd></div>
          </dl>
          <p className="reading-question">Can the school sell copies just because it paid for the app?</p>
          <Reveal id="sell" visible={revealed.has("sell")} onToggle={toggleReveal} label="answer">
            <p>No. Buying a user licence does not by itself transfer copyright or give permission to redistribute the software.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Explain the need for copyright legislation through a concrete consequence.",
      prompt: "Ask what would happen to the original developer if another supplier sold copies without permission.",
      source: "Coursebook Chapter 10, p. 151 · Copyright.",
      reference: "Textbook p. 151 · Copyright",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why protect computer programs?</h2>
          <p>It took a team a year to write the program. Someone else could copy the file in seconds.</p>
          <dl className="reading-list ethics-list">
            <div><dt>Recognition</dt><dd>The original work belongs to a rights holder. Other people cannot simply claim it as their own.</dd></div>
            <div><dt>Income</dt><dd>Control over distribution lets the rights holder earn money from copies or licences.</dd></div>
            <div><dt>Remedy</dt><dd>Copyright legislation gives the rights holder a way to challenge unauthorised copying.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Apply a specific installation limit to a school lab.",
      prompt: "Each tick represents an installation the example licence permits. Select each limit and ask for the shortfall. A real licence may instead count users or simultaneous sessions.",
      source: "Coursebook Chapter 10, pp. 151–152 · Classroom example.",
      reference: "Textbook pp. 151–152 · Classroom example",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How many computers are covered?</h2>
          <p>This lab has <strong>20 computers</strong>. The example licence limits how many devices can have the app installed.</p>
          <LabLicences />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Explain the freedoms associated with the Free Software Foundation.",
      prompt: "Ask which freedoms depend on access to source code. Distinguish free software from a program offered at zero price.",
      source: "Coursebook Chapter 10, pp. 152–153 · §10.05.",
      reference: "Textbook pp. 152–153 · §10.05",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What does free software let you do?</h2>
          <p>For the <b>Free Software Foundation (FSF)</b>, “free” describes the user’s freedom to work with software.</p>
          <dl className="reading-list ethics-list">
            <div><dt>Run</dt><dd>Use the program for any purpose.</dd></div>
            <div><dt>Study and change</dt><dd>Inspect the source code and adapt it to your needs.</dd></div>
            <div><dt>Share</dt><dd>Give other people copies of the original or your modified version, following the licence.</dd></div>
          </dl>
          <p className="reading-note">A supplier can charge for a copy or for support.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 22", core: true,
      focus: "Explain the Open Source Initiative and the permissions associated with open source.",
      prompt: "Ask students to look for the permission to change and share code. Explain that free software and open source overlap.",
      source: "Coursebook Chapter 10, p. 152 · Open licensing.",
      reference: "Textbook p. 152 · Open licensing",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Is seeing the source code enough?</h2>
          <p>The <b>Open Source Initiative (OSI)</b> approves open-source licences. Users can access the source, modify the software and redistribute it under the licence terms.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Offer</th><th scope="col">Can read code</th><th scope="col">Can change and share</th></tr></thead>
            <tbody>
              <tr><th scope="row">A · View only</th><td>Yes</td><td>No</td></tr>
              <tr><th scope="row">B · Open source</th><td>Yes</td><td>Yes, under the licence</td></tr>
            </tbody>
          </table>
          <p className="reading-question">Which offer lets pupils add a translation and share it with another school?</p>
          <Reveal id="osi" visible={revealed.has("osi")} onToggle={toggleReveal} label="answer">
            <p>Offer B. It authorises both the change and redistribution of the new version.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 27", core: true,
      focus: "Distinguish a time-limited or feature-limited trial from a typical paid proprietary licence.",
      prompt: "Ask what happens on day 31. Explain that these examples describe particular offers. A commercial supplier can also sell open-source software.",
      source: "Coursebook Chapter 10, pp. 151–153 · §10.05.",
      reference: "Textbook pp. 151–153 · §10.05",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Is the trial enough for a school year?</h2>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Example</th><th scope="col">Shareware trial</th><th scope="col">Commercial package</th></tr></thead>
            <tbody>
              <tr><th scope="row">Period</th><td>Try it for 30 days.</td><td>Pay for one year of use.</td></tr>
              <tr><th scope="row">Conditions</th><td>Payment may be needed for full or continued use.</td><td>This licence permits 20 installations and includes updates.</td></tr>
              <tr><th scope="row">Source code</th><td>No source is promised.</td><td>This supplier keeps it private.</td></tr>
            </tbody>
          </table>
          <p><strong>Shareware</strong> lets users try software. <strong>Commercial</strong> describes software supplied as part of a business. The supplier sets the terms of its offer.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Justify a recommendation from the stated requirement.",
      prompt: "Try all three requirements. Ask students to name one licence condition to check before revealing each answer. Accept alternatives that meet the need.",
      source: "Coursebook Chapter 10, pp. 152–153 · Original practice.",
      reference: "Textbook pp. 152–153 · Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which offer fits the club?</h2>
          <p>The computing club wants a timetable app. Choose a requirement and decide which offer would meet it.</p>
          <LicenceChoice />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Justify a suitable licence with two reasons tied to the scenario.",
      prompt: "Accept the Open Source Initiative or Free Software Foundation route. Ask what the business may do and what the developer can charge for.",
      source: "Adapted from 9618/12 O/N 2024 · Q5(b)(i). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2024 · Q5(b)(i)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can a developer earn money from open code?</h2>
          <p>A business needs to modify the source code. It pays the developer for maintenance and security updates.</p>
          <p className="reading-question">Identify a suitable type of licence and explain why it fits. <strong>[3]</strong></p>
          <Reveal id="business" visible={revealed.has("business")} onToggle={toggleReveal} label="sample response">
            <p>Choose an <strong>OSI-approved open-source licence</strong>. The business can inspect and adapt the source to its needs. The developer can still charge for ongoing updates.</p>
            <p className="reading-note">One mark for the licence and two for relevant reasons.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve four terms before practising the reverse direction in homework.",
      prompt: "The original paper supplies terms and asks for descriptions. Here students retrieve each term first. Ask for one distinguishing feature afterwards.",
      source: "Adapted from 9618/12 O/N 2025 · Q2(a). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q2(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which term matches each description?</h2>
          <ol>
            <li>Protects the rights holder’s original program.</li>
            <li>Allows source inspection, adaptation and redistribution.</li>
            <li>Gives a trial before full use may require payment.</li>
            <li>Sets the conditions under which software may be used.</li>
          </ol>
          <Reveal id="terms" visible={revealed.has("terms")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> Copyright. <b>2</b> Open source. <b>3</b> Shareware. <b>4</b> Software licence.</p>
          </Reveal>
          <p className="reading-note">Homework 34 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false, beyondSyllabus: true,
      focus: "Clarify an easily confused textbook term outside the named syllabus list.",
      prompt: "Tell students that freeware is additional vocabulary. Zero cost alone tells us nothing about source access.",
      source: "Coursebook Chapter 10, pp. 152–153 · Freeware.",
      reference: "Textbook pp. 152–153 · Freeware",
      content: (
        <article className="reading-slide">
          <h2>Does freeware give the same freedoms?</h2>
          <p>A publisher offers a program free of charge with no time limit, but forbids changes and supplies only the executable.</p>
          <p className="reading-question">Does it meet the FSF definition of free software?</p>
          <Reveal id="freeware" visible={revealed.has("freeware")} onToggle={toggleReveal} label="answer">
            <p>No. This is an example of <b>freeware</b>. The price is zero, but the user lacks permission and the source code needed to study and change it.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Distinguish two purposes of copyright from the benefits of one particular licence.",
      prompt: "Ask for one point about ownership and one about unauthorised copying.",
      source: "Adapted from 9618/12 O/N 2024 · Q5(b)(ii). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2024 · Q5(b)(ii)",
      content: (
        <article className="reading-slide">
          <h2>Why should the author care about copyright?</h2>
          <p className="reading-question">Explain two reasons why a programmer wants copyright protection for an original program. <strong>[2]</strong></p>
          <Reveal id="purpose" visible={revealed.has("purpose")} onToggle={toggleReveal} label="sample response">
            <ol><li>It recognises their ownership of the work.</li><li>It gives them a way to challenge someone who copies the program without permission.</li></ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Recall the purpose of a code of conduct from Lesson 33.",
      prompt: "The question is about professional behaviour. Avoid answering with terms governing software use.",
      source: "Adapted from 9618/12 O/N 2025 · Q2(b). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q2(b)",
      content: (
        <article className="reading-slide">
          <h2>What guides the person issuing the licence?</h2>
          <p>A developer must decide whether to tell customers that support ends after one year.</p>
          <p className="reading-question">Describe the purpose of a code of conduct. <strong>[2]</strong></p>
          <Reveal id="code" visible={revealed.has("code")} onToggle={toggleReveal} label="sample response">
            <p>It sets out the behaviour expected of staff and gives them clear guidance for particular decisions. For example, transparent information about support helps preserve customer trust.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="34" title="Copyright and software licensing"
      marks={30} minutes={45} syllabusLabel="SYLLABUS 7.1"
      sourceLabel="TEXTBOOK CH.10 · pp.150–153 + PAPER 1"
      instructions="Distinguish ownership from permission. Support each choice with the conditions the user needs. The Paper 1 task is adapted."
      sections={homeworkSections}
      challenge={{
        id: "l34-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> Explain how a program can be commercial, open source and protected by copyright at the same time.</p>,
        answer: (
          <MarkPoints>
            <li>The rights holder retains copyright and issues an open-source licence that allows changes and redistribution under its terms.</li>
            <li>A company can earn money from distributing copies, customising the software or providing support.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="34" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-7"
      textbookHref="../textbook/lesson-34/" textbookLabel="Textbook pp.150–153"
      chapterNoteHref="../notes/chapters/#as-7" chapterNoteLabel="Chapter 7 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 7.1 p.25 · Coursebook Chapter 10 pp.150–153 · Chapter 7 ZNotes · Paper 1 questions and published mark schemes."
      sourceDetail="Past paper practice adapts 9618/12 O/N 2025 Q2(a)–(b) and 9618/12 O/N 2024 Q5(b)(i)–(ii). The lab installation limits are examples. Freeware is additional textbook vocabulary."
    />
  );
}
