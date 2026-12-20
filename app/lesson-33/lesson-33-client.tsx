"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { StakeholderView, TestSchedule } from "../_components/ethics-diagrams";
import "../_components/reading.css";
import "../_components/ethics-reading.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Professional responsibility", subtitle: "Explain why an action matters", marks: 10,
    questions: [
      {
        id: "l33-1", marks: 4, lines: 4,
        prompt: <><b>Explain two purposes of ethics for a computing professional.</b></>,
        answer: (
          <MarkPoints>
            <li>Ethical principles guide decisions where no specific rule covers the situation. <em>[2]</em></li>
            <li>They help protect the public by requiring professionals to consider the harm their work might cause. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l33-2", marks: 3, lines: 3,
        prompt: <><b>Distinguish law, organisational policy and professional ethics.</b></>,
        answer: (
          <MarkPoints>
            <li>Law can be enforced by public authorities. <em>[1]</em></li>
            <li>Policy sets an organisation’s internal rules. <em>[1]</em></li>
            <li>Ethics provides principles for deciding what a professional should do. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l33-3", marks: 3, lines: 3,
        prompt: <><b>A manager asks a developer to hide a known safety defect.</b><p>Explain why following orders is insufficient.</p></>,
        answer: (
          <MarkPoints>
            <li>The developer remains responsible for the decision.</li>
            <li>Hiding the defect could endanger users.</li>
            <li>They should record the fault and raise it with the person responsible for release.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Professional bodies", subtitle: "Apply a code of conduct to a decision", marks: 10,
    questions: [
      {
        id: "l33-4", marks: 4, lines: 4,
        prompt: <><b>Explain four benefits of joining a professional ethical body.</b></>,
        answer: (
          <MarkPoints note="1 mark per developed benefit">
            <li>Guidance can help resolve a difficult decision.</li>
            <li>Training updates skills.</li>
            <li>Contacts can lead to employment.</li>
            <li>Experienced members can advise on unfamiliar problems.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l33-5", marks: 3, lines: 3,
        prompt: <><b>Describe how BCS and IEEE support ethical computing practice.</b></>,
        answer: (
          <MarkPoints>
            <li>Both are professional bodies.</li>
            <li>They publish codes setting out standards of behaviour, encourage members to maintain their skills and support professional discussion to help members make responsible decisions.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l33-6", marks: 3, lines: 3,
        prompt: <><b>State three questions a developer should ask before releasing a facial recognition attendance system.</b></>,
        answer: (
          <MarkPoints>
            <li>How often does the system misidentify pupils? <em>[1]</em></li>
            <li>Who can access their images? <em>[1]</em></li>
            <li>How can a pupil challenge an incorrect record? <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 and further practice", subtitle: "Link each action to an affected person", marks: 10,
    questions: [
      {
        id: "l33-7", marks: 4, lines: 4,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain why a computing professional should act ethically towards colleagues and the public.</b><p className="question-source">Adapted from 9618/12 O/N 2024 Q5(a)</p></>,
        answer: (
          <MarkPoints note="2 marks per group">
            <li><strong>Colleagues</strong> should be treated fairly and given credit so they feel valued.</li>
            <li>For <strong>the public</strong>, the professional should make honest claims about software so that users can trust the information they receive.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l33-8", marks: 3, lines: 3,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe three possible consequences of not joining a professional ethical body.</b><p className="question-source">Adapted from 9618/13 M/J 2025 Q3(d)</p></>,
        answer: (
          <MarkPoints>
            <li>Fewer opportunities to attend training. <em>[1]</em></li>
            <li>Fewer professional contacts who could help find work. <em>[1]</em></li>
            <li>Less access to advice on ethical decisions. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l33-9", marks: 3, lines: 3,
        prompt: <><b>An app can collect unnecessary location data to improve advertising revenue.</b><p>Recommend an ethical action and justify it.</p></>,
        answer: (
          <MarkPoints>
            <li>Keep the extra collection switched off.</li>
            <li>The company might earn more, but users could lose privacy.</li>
            <li>Explain the purpose clearly and give users a genuine choice before collecting additional data.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson33Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Start with a decision before introducing a code of conduct.",
      prompt: "Invite a quick vote on release or delay. Ask what students would want to know before deciding.",
      source: "Cambridge 9618 syllabus 2027–2029, section 7.1, p. 25. Coursebook Chapter 10, pp. 146–150.",
      reference: "Textbook pp. 146–150",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Professional ethics</h1>
          <p>A school wants to launch its attendance app on Monday. Who should speak up if testing is unfinished?</p>
          <SyllabusExtract lesson="33" width={1467} height={504} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Define professional ethics and identify why a programmer needs it.",
      prompt: "Read the two sentences aloud. Ask why a principal might reach different conclusions after hearing them.",
      source: "Coursebook Chapter 10, p. 147 · §10.01.",
      reference: "Textbook p. 147 · §10.01",
      content: (
        <article className="reading-slide reading-compact">
          <h2>When is a test result honest?</h2>
          <p><b>Professional ethics</b> are the principles that guide how computing professionals should act, especially when their decisions affect other people.</p>
          <dl className="reading-list ethics-list">
            <div><dt>Report A</dt><dd>“All tests passed.”</dd></div>
            <div><dt>Report B</dt><dd>“One test passed. We have not yet run the three remaining tests.”</dd></div>
          </dl>
          <Reveal id="reports" visible={revealed.has("reports")} onToggle={toggleReveal} label="which report to send">
            <p><strong>Report B</strong> makes the missing evidence clear. The principal can judge the risk before relying on the app.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Separate the deadline from evidence that the product works.",
      prompt: "Start with one week and ask which checks are missing. Switch to four weeks. The weekly tasks are an illustrative school example.",
      source: "Coursebook Chapter 10, pp. 148–149 · Worked example 10.01 adapted.",
      reference: "Textbook pp. 148–149 · Worked example 10.01 adapted",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What changed when testing was cut?</h2>
          <p>The manager cuts the test period from four weeks to one. The app will match each pupil’s face to a name.</p>
          <TestSchedule />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Identify stakeholders and connect a risk to a practical response.",
      prompt: "Ask for the impact on each person before selecting them. Which response reduces harm today, even if the software is unchanged?",
      source: "Coursebook Chapter 10, pp. 148–150 · Public interest.",
      reference: "Textbook pp. 148–150 · Public interest",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Who could be affected?</h2>
          <p>A <strong>stakeholder</strong> is someone affected by a decision. Imagine that the app records an incorrect absence.</p>
          <StakeholderView />
          <p className="reading-note">The school wants faster registration. Whose interests could be overlooked?</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Distinguish law, organisational rules and professional responsibility.",
      prompt: "Ask why simply following a manager’s instruction can still cause harm. Avoid jurisdiction-specific legal discussion.",
      source: "Coursebook Chapter 10, pp. 147–149 · Professional judgement.",
      reference: "Textbook pp. 147–149 · Professional judgement",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Is following an order enough?</h2>
          <dl className="reading-list ethics-list">
            <div><dt>Law</dt><dd>Rules that public authorities can enforce.</dd></div>
            <div><dt>School policy</dt><dd>The school’s own rules, such as who may correct an attendance record.</dd></div>
            <div><dt>Professional ethics</dt><dd>A duty to report the limits of the testing honestly, even under pressure.</dd></div>
          </dl>
          <p className="reading-question">A manager tells the developer to hide the missing checks. What should the developer do?</p>
          <Reveal id="order" visible={revealed.has("order")} onToggle={toggleReveal} label="answer">
            <p>Record what was tested, explain the risk and ask the responsible person to review the release decision.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 22", core: true,
      focus: "Identify BCS and IEEE and explain the function of a professional code.",
      prompt: "Ask students to give a practical use of guidance. The code supports independent judgement.",
      source: "Coursebook Chapter 10, pp. 147–148 · §10.02.",
      reference: "Textbook pp. 147–148 · §10.02",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a professional body help?</h2>
          <p>Two examples are the <b>British Computer Society (BCS)</b> and the <b>Institute of Electrical and Electronics Engineers (IEEE)</b>.</p>
          <dl className="reading-list ethics-list">
            <div><dt>Code of conduct</dt><dd>Sets expectations. A developer can refer to the duty of honesty when challenging a misleading report.</dd></div>
            <div><dt>Training</dt><dd>Helps members improve their skills and recognise gaps in their own expertise.</dd></div>
            <div><dt>Professional contacts</dt><dd>Give members people to consult when a decision is difficult.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 27", core: true,
      focus: "Explain possible consequences of missing professional support.",
      prompt: "Give students one minute to write three distinct points. Membership does not guarantee ethical conduct.",
      source: "Adapted from 9618/13 M/J 2025 · Q3(d). Question paper and published mark scheme.",
      reference: "Adapted from 9618/13 M/J 2025 · Q3(d)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What might a non-member miss?</h2>
          <p className="reading-question">Describe three possible consequences for a programmer who does not join a professional ethical body. <strong>[3]</strong></p>
          <Reveal id="body" visible={revealed.has("body")} onToggle={toggleReveal} label="three possible points">
            <ol>
              <li>They may have fewer training opportunities to update their skills.</li>
              <li>They may miss professional contacts and job opportunities.</li>
              <li>They may have less access to guidance when facing an ethical problem.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Compare the consequences of two actions and justify a course of action.",
      prompt: "A delayed launch has a cost. Ask students to protect pupils while allowing the school to take attendance.",
      source: "Coursebook Chapter 10, pp. 148–149 · Worked example 10.01 adapted.",
      reference: "Textbook pp. 148–149 · Worked example 10.01 adapted",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What happens after the decision?</h2>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Decision</th><th scope="col">Record the risk</th><th scope="col">Hide the risk</th></tr></thead>
            <tbody>
              <tr><th scope="row">Immediate effect</th><td>Teachers keep using a manual register.</td><td>Teachers assume the app is reliable.</td></tr>
              <tr><th scope="row">Possible result</th><td>Checking takes longer, but teachers can correct a mismatch.</td><td>A pupil may be penalised for an incorrect absence.</td></tr>
            </tbody>
          </table>
          <p className="reading-question">The manager ignores the report. How could the developer protect pupils?</p>
          <Reveal id="escalate" visible={revealed.has("escalate")} onToggle={toggleReveal} label="answer">
            <p>Ask the lead responsible for release to review the evidence. Recommend manual checks until the matching tests pass.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Develop a reason for each of the two groups in the question.",
      prompt: "Allow at most two marks for each group. Point out the action and its consequence in each answer.",
      source: "Adapted from 9618/12 O/N 2024 · Q5(a). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2024 · Q5(a)",
      content: (
        <article className="reading-slide">
          <h2>Why act ethically towards both groups?</h2>
          <p className="reading-question">Explain why a programmer should act ethically towards colleagues and towards the public. <strong>[4]</strong></p>
          <Reveal id="groups" visible={revealed.has("groups")} onToggle={toggleReveal} label="sample response">
            <dl className="reading-list ethics-list">
              <div><dt>Colleagues [2]</dt><dd>Credit the tester who found a fault so that their contribution is recognised and they feel valued.</dd></div>
              <div><dt>Public [2]</dt><dd>Describe the software’s limitations honestly so that people can make informed choices and maintain trust.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Return to the opening question and justify a decision using the available evidence.",
      prompt: "Invite an alternative defensible answer. A limited trial alongside the manual register is reasonable if the risks are managed.",
      source: "Cambridge 9618 syllabus 2027–2029, section 7.1, p. 25. Original practice · End of lesson.",
      reference: "Original practice · End of lesson",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Should the school launch on Monday?</h2>
          <p>One test has passed. Three remain. The head teacher wants a recommendation in two sentences.</p>
          <ol>
            <li>State your action and identify the person you are protecting.</li>
            <li>Explain what evidence would change your recommendation.</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="one recommendation">
            <p>Keep the manual register to protect pupils from unfair absence records. Reconsider the launch after the team tests face matching, investigates errors and verifies the fixes.</p>
          </Reveal>
          <p className="reading-note">Homework 33 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Apply the public interest principle to a mismatch of units.",
      prompt: "Use the coursebook’s space mission example as context. Students need the reasoning, not the historical details.",
      source: "Coursebook Chapter 10, pp. 149–150 · §10.03.",
      reference: "Textbook pp. 149–150 · §10.03",
      content: (
        <article className="reading-slide">
          <h2>Can a small technical error affect the public?</h2>
          <p>Two teams exchange a measurement. One uses imperial units and the other assumes metric units. Both teams report that their calculations passed their own tests.</p>
          <p className="reading-question">What should the project lead check before signing off the work?</p>
          <Reveal id="units" visible={revealed.has("units")} onToggle={toggleReveal} label="answer">
            <p>Agree the units at the interface and test the teams’ software together. Otherwise a unit mismatch could waste public funds even when each component works alone.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Recognise an incentive that could undermine independent judgement.",
      prompt: "Ask who is paying, whose interests the adviser serves and what evidence could be checked.",
      source: "Cambridge 9618 syllabus 2027–2029, section 7.1, p. 25. Original practice · Professional judgement.",
      reference: "Original practice · Professional judgement",
      content: (
        <article className="reading-slide">
          <h2>What if a supplier offers a reward?</h2>
          <p>A developer compares attendance apps for a school. One supplier offers the developer a personal reward if the school chooses its app.</p>
          <p className="reading-question">Explain how accepting the offer could affect the school. Recommend a response.</p>
          <Reveal id="gift" visible={revealed.has("gift")} onToggle={toggleReveal} label="answer">
            <p>The developer might recommend an inferior product for personal gain. Decline the reward, disclose the offer and ask a colleague to check the comparison against the school’s requirements.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Balance public interest and privacy when escalating a fault.",
      prompt: "Accept a response that makes the risk clear to an appropriate audience while protecting personal information.",
      source: "Coursebook Chapter 10, pp. 149–150 · Classroom application.",
      reference: "Textbook pp. 149–150 · Classroom application",
      content: (
        <article className="reading-slide">
          <h2>Who should see a test report?</h2>
          <p>The evidence for a fault includes pupil names and photos. A colleague wants to email the complete report to all parents.</p>
          <p className="reading-question">How could the team communicate the risk while protecting pupils?</p>
          <Reveal id="privacy" visible={revealed.has("privacy")} onToggle={toggleReveal} label="answer">
            <p>Send the detailed evidence only to authorised reviewers. Give families an anonymised explanation of the issue and tell them how to challenge an incorrect absence.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="33" title="Professional ethics"
      marks={30} minutes={45} syllabusLabel="SYLLABUS 7.1"
      sourceLabel="TEXTBOOK CH.10 · pp.146–150 + PAPER 1"
      instructions="For each scenario, name the action, the person affected and a likely consequence. Paper 1 questions are adapted where indicated."
      sections={homeworkSections}
      challenge={{
        id: "l33-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> A developer finds that an accessibility feature creates a small security risk for every user. Recommend a response and say when to review it.</p>,
        answer: (
          <MarkPoints>
            <li>Compare the accessibility benefit with the likelihood and severity of harm.</li>
            <li>Work with users and the security team to redesign the feature, provide an accessible alternative and review after testing or if a new incident is reported.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="33" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-7"
      textbookHref="../textbook/lesson-33/" textbookLabel="Textbook pp.146–150"
      chapterNoteHref="../notes/chapters/#as-7" chapterNoteLabel="Chapter 7 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 7.1 p.25 · Coursebook Chapter 10 pp.146–150 · Chapter 7 ZNotes · Paper 1 questions and published mark schemes."
      sourceDetail="Past paper practice adapts 9618/12 O/N 2024 Q5(a) and 9618/13 M/J 2025 Q3(d). The attendance app adapts Worked Example 10.01 to a school setting."
    />
  );
}
