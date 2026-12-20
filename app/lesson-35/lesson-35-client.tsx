"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { EnergyUse, ReadLabel } from "../_components/ethics-diagrams";
import "../_components/reading.css";
import "../_components/ethics-reading.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "AI applications", subtitle: "Link the input, task and output", marks: 10,
    questions: [
      {
        id: "l35-1", marks: 2, lines: 2,
        prompt: <><b>Define artificial intelligence.</b></>,
        answer: (
          <MarkPoints>
            <li>A computer performs a task normally associated with human intelligence.</li>
            <li>Examples include drawing a conclusion from evidence or recognising an object in an image.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l35-2", marks: 4, lines: 4,
        prompt: <><b>An accessibility app reads a bus timetable aloud. It says “six” instead of “eight”.</b><p>Describe the roles of OCR, language processing and speech synthesis. Suggest where the mistake could begin.</p></>,
        answer: (
          <MarkPoints>
            <li>OCR converts pixel patterns into characters.</li>
            <li>Language processing interprets the text, such as the time of departure.</li>
            <li>Speech synthesis creates the audio.</li>
            <li>OCR might have misread a blurred 8 as 6.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l35-3", marks: 4, lines: 4,
        prompt: <><b>For each situation, identify an AI task and a decision a human should review.</b><p>(i) Hospital scan triage. (ii) Bank transaction monitoring.</p></>,
        answer: (
          <MarkPoints note="2 marks per situation">
            <li>Image recognition flags scans for review and a clinician evaluates the findings.</li>
            <li>A bank’s AI flags unusual payments and staff check whether the payments were authorised.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "AI impacts", subtitle: "Develop the consequence of each change", marks: 10,
    questions: [
      {
        id: "l35-4", marks: 4, lines: 4,
        prompt: <><b>Explain one positive and one negative social impact of an AI translation assistant.</b></>,
        answer: (
          <MarkPoints>
            <li>Translation can help people understand a lesson in an unfamiliar language and participate in class. <em>[2]</em></li>
            <li>A mistranslation may mislead a pupil and cause them to follow the wrong instructions. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l35-5", marks: 3, lines: 3,
        prompt: <><b>Explain one positive and one negative economic impact of workplace AI.</b></>,
        answer: (
          <MarkPoints>
            <li>Handling routine queries automatically can lower the cost per query.</li>
            <li>Some support staff may lose paid hours or need new training, reducing their income or increasing the employer’s costs.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l35-6", marks: 3, lines: 3,
        prompt: <><b>Explain one way AI could help the environment and two ways it could cause harm.</b></>,
        answer: (
          <MarkPoints>
            <li>AI can reduce wasted heating in empty rooms.</li>
            <li>Computing equipment consumes electricity and replacing it creates electronic waste.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Apply AI to shopping and homework", marks: 10,
    questions: [
      {
        id: "l35-7", marks: 6, lines: 6,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>A shopper photographs a product label. Explain how AI turns the words into speech in a chosen language. [4]</b><p>State two social benefits. [2]</p><p className="question-source">Adapted from 9618/12 M/J 2025 Q3(a)–(b)</p></>,
        answer: (
          <><MarkPoints note="From image to speech · 4 marks">
            <li>Optical character recognition locates characters and converts pixels into letters.</li>
            <li>Language processing groups the letters into words.</li>
            <li>A translation system converts the text to the chosen language.</li>
            <li>Text-to-speech software generates the audio waveform.</li>
          </MarkPoints>
          <MarkPoints note="Social benefits · 2 marks">
            <li>Shoppers with limited sight can identify products.</li>
            <li>Shoppers unfamiliar with the original language can understand the label.</li>
          </MarkPoints></>
        ),
      },
      {
        id: "l35-8", marks: 4, lines: 4,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe two social impacts of students using AI to complete homework.</b><p className="question-source">Adapted from 9618/11 O/N 2025 Q8(c)</p></>,
        answer: (
          <MarkPoints note="Other developed social effects can also earn credit.">
            <li>Relying on generated solutions may reduce independent practice, so pupils may struggle with new problems.</li>
            <li>Extra explanations let learners work at their own pace and may increase confidence.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson35Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Identify the task before evaluating the technology.",
      prompt: "Ask what a camera captures. Which extra abilities are needed to turn the photograph into speech?",
      source: "Cambridge 9618 syllabus 2027–2029, section 7.1, p. 25. Coursebook Chapter 10, pp. 153–156.",
      reference: "Textbook pp. 153–156",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Artificial intelligence and its impacts</h1>
          <p>A shopper points a phone at a product label. How can it read the words aloud in another language?</p>
          <SyllabusExtract lesson="35" width={1467} height={282} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Define AI through observable tasks and distinguish it from simple automation.",
      prompt: "Ask students to identify the intelligent behaviour in each task. Emphasise that some AI uses rules and some learns from examples.",
      source: "Coursebook Chapter 10, pp. 153–154 · §10.06.",
      reference: "Textbook pp. 153–154 · §10.06",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which task uses artificial intelligence?</h2>
          <p><b>Artificial intelligence (AI)</b> allows a computer to perform tasks associated with human intelligence, such as recognising images, understanding language or solving problems.</p>
          <dl className="reading-list ethics-list">
            <div><dt>Camera A</dt><dd>Saves a photo when a shopper presses a button.</dd></div>
            <div><dt>Camera B</dt><dd>Recognises the words printed on a product in the photo.</dd></div>
          </dl>
          <Reveal id="camera" visible={revealed.has("camera")} onToggle={toggleReveal} label="the AI task">
            <p><strong>Camera B</strong> uses visual recognition to identify characters. Saving an image on command is simple automation.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 11", core: true,
      focus: "Trace a sequence of AI applications, explaining the output of each stage.",
      prompt: "Ask what each stage receives and produces. This is a visual model of the process. The last picture represents a waveform and plays no audio.",
      source: "Adapted from 9618/12 M/J 2025 · Q3(a). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 M/J 2025 · Q3(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>From a photograph to spoken words</h2>
          <p>A shopper chooses Spanish. Follow one label through each stage of the app.</p>
          <ReadLabel />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 15", core: true,
      focus: "Connect perception, reasoning, problem solving and learning to tasks.",
      prompt: "Ask which input evidence justifies each output. A human can review a decision even when a system proposes the answer.",
      source: "Coursebook Chapter 10, pp. 153–154 · AI applications.",
      reference: "Textbook pp. 153–154 · AI applications",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Where else could we use these abilities?</h2>
          <dl className="reading-list ethics-list">
            <div><dt>Perception</dt><dd>A parking assistant interprets camera images to locate a space.</dd></div>
            <div><dt>Problem solving</dt><dd>A chess program explores possible moves and selects one.</dd></div>
            <div><dt>Reasoning</dt><dd>A rule-based system uses facts about a fault to suggest its cause.</dd></div>
            <div><dt>Learning</dt><dd>A spam filter learns from labelled messages to classify new email.</dd></div>
          </dl>
          <p className="reading-note">For any example, name the input, the task and the useful output.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Distinguish a social benefit from a technical feature.",
      prompt: "Ask for two distinct groups. Repeating the technical process alone does not explain how people benefit.",
      source: "Adapted from 9618/12 M/J 2025 · Q3(b). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 M/J 2025 · Q3(b)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Who benefits from reading a label aloud?</h2>
          <p>“The app produces speech” describes a feature. A <b>social impact</b> describes what changes for people.</p>
          <p className="reading-question">State two social benefits of the label-reading app. <strong>[2]</strong></p>
          <Reveal id="shop" visible={revealed.has("shop")} onToggle={toggleReveal} label="two possible answers">
            <ol>
              <li>Shoppers with limited sight can identify products more independently.</li>
              <li>Shoppers who cannot read the original language can understand a translated label.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Connect productivity and costs to different people.",
      prompt: "Ask which claims depend on the amount of time saved. The numbers in the next example are hypothetical.",
      source: "Coursebook Chapter 10, pp. 154–155 · Economic impact.",
      reference: "Textbook pp. 154–155 · Economic impact",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What changes for workers and employers?</h2>
          <p>A shop uses AI to answer routine product questions. An <b>economic impact</b> affects costs, income, jobs or productivity.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Who?</th><th scope="col">Possible gain</th><th scope="col">Possible cost</th></tr></thead>
            <tbody>
              <tr><th scope="row">Shop owner</th><td>More queries answered per hour</td><td>Software fees and staff training</td></tr>
              <tr><th scope="row">Employees</th><td>New skills in checking translations</td><td>Fewer paid hours for routine work</td></tr>
            </tbody>
          </table>
          <p className="reading-question">What should the owner measure before claiming that the system saves money?</p>
          <Reveal id="cost" visible={revealed.has("cost")} onToggle={toggleReveal} label="answer">
            <p>Compare the value of staff time saved with the fees, training costs and time spent correcting errors.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Compare resource use with the savings made elsewhere.",
      prompt: "Switch from a cold week to a mild one. The bars share one scale. These invented figures concern electricity only, leaving out manufacture and disposal.",
      source: "Coursebook Chapter 10, pp. 154–155 · Illustrative energy example.",
      reference: "Textbook pp. 154–155 · Illustrative energy example",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Does AI always save energy?</h2>
          <p>An AI controller reduces electric heating in empty classrooms. The controller itself also uses electricity.</p>
          <EnergyUse />
          <p className="reading-note">Illustrative figures. For a wider environmental impact, consider the materials needed to make the equipment and the waste when it is replaced.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Develop an exam answer by describing operations, not only naming tools.",
      prompt: "Allow one minute to write. Underline each stage and circle the operation it performs. Several creditworthy points are shown.",
      source: "Adapted from 9618/12 M/J 2025 · Q3(a). Question paper and published mark scheme.",
      reference: "Adapted from 9618/12 M/J 2025 · Q3(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does the app produce speech?</h2>
          <p className="reading-question">Explain how AI turns a photograph of a product label into speech in the shopper’s chosen language. <strong>[4]</strong></p>
          <Reveal id="mechanism" visible={revealed.has("mechanism")} onToggle={toggleReveal} label="sample response">
            <dl className="reading-list ethics-list">
              <div><dt>OCR</dt><dd>Locates printed characters and converts their pixel patterns into letters.</dd></div>
              <div><dt>NLP</dt><dd>Groups the letters into words and translates the text into the selected language.</dd></div>
              <div><dt>Text-to-speech</dt><dd>Generates the audio waveform for the translated words.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Develop two distinct social effects.",
      prompt: "This is a describe question. Either positive or negative effects can earn credit. Do not insist on one of each.",
      source: "Adapted from 9618/11 O/N 2025 · Q8(c). Question paper and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q8(c)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What if AI completes a pupil’s homework?</h2>
          <p className="reading-question">Describe two social impacts of students using AI to complete homework. <strong>[4]</strong></p>
          <Reveal id="pupils" visible={revealed.has("pupils")} onToggle={toggleReveal} label="sample response">
            <dl className="reading-list ethics-list">
              <div><dt>Independent work</dt><dd>Copying finished answers reduces practice, so students may struggle to solve a new problem alone.</dd></div>
              <div><dt>Access to help</dt><dd>A pupil can request a simpler explanation and work at a comfortable pace. This may improve confidence.</dd></div>
            </dl>
          </Reveal>
          <p className="reading-note">For each impact, show what changes and how it affects the student.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve the three impact categories through a new context.",
      prompt: "Ask groups for different impacts and one condition for a trial. A recommendation must respond to the consequences they identified.",
      source: "Coursebook Chapter 10, p. 156 · Original chapter review.",
      reference: "Textbook p. 156 · Original chapter review",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Should the school trial an AI tutor?</h2>
          <p>A tutor gives pupils individual hints after class. The school pays a monthly fee and plans to buy new devices.</p>
          <p className="reading-question">Give one social, one economic and one environmental impact. Recommend one condition for a trial.</p>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="one response">
            <p>Hints may help pupils study independently. Fees raise school costs. Replacing devices early creates electronic waste. Trial the tutor on existing devices and check whether pupils improve on tasks completed without help.</p>
          </Reveal>
          <p className="reading-note">Homework 35 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Explain a human decision after an automated recommendation.",
      prompt: "Ask what an incorrect result could mean in each example. No technical details of model training are needed.",
      source: "Coursebook Chapter 10, pp. 153–155 · Application practice.",
      reference: "Textbook pp. 153–155 · Application practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Who should review an AI prediction?</h2>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Context</th><th scope="col">AI task</th><th scope="col">Human review</th></tr></thead>
            <tbody>
              <tr><th scope="row">Hospital</th><td>Flag a scan that may need attention.</td><td>A clinician checks the image and other evidence.</td></tr>
              <tr><th scope="row">Bank</th><td>Flag an unusual transaction.</td><td>Staff check whether the customer made the payment.</td></tr>
            </tbody>
          </table>
          <p className="reading-question">Why might a human reviewer disagree with the bank’s flag?</p>
          <Reveal id="review" visible={revealed.has("review")} onToggle={toggleReveal} label="answer">
            <p>A genuine purchase made while travelling may look unusual. The customer can provide information the system lacked.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Investigate what happens when an early stage produces the wrong result.",
      prompt: "Ask whether improving the speaker can repair a mistake made by OCR. Accept retaking the photograph or confirming the original label.",
      source: "Coursebook Chapter 10, p. 154 · Classroom application.",
      reference: "Textbook p. 154 · Classroom application",
      content: (
        <article className="reading-slide">
          <h2>When does a small reading error matter?</h2>
          <p>A blurred photograph shows <strong>15 bags</strong>. OCR reads <strong>75 bags</strong>. The language and speech stages process that text correctly.</p>
          <p className="reading-question">What will the shopper hear? Where should the app ask for a check?</p>
          <Reveal id="digit" visible={revealed.has("digit")} onToggle={toggleReveal} label="answer">
            <p>The shopper hears 75. Ask for a clearer photo or confirmation of the uncertain digit before translation. Clear speech cannot correct the original recognition error.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Use ethics, software permissions and AI impacts together.",
      prompt: "Ask for a concrete next step under each heading, then one recommendation about release.",
      source: "Cambridge 9618 syllabus 2027–2029, section 7.1, p. 25. Original practice · Chapter 7 synthesis.",
      reference: "Original practice · Chapter 7 synthesis",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can we publish the school’s AI tutor?</h2>
          <p>The tutor uses a third-party program. It sometimes gives misleading advice. A school wants to distribute a modified copy to other schools.</p>
          <Reveal id="synthesis" visible={revealed.has("synthesis")} onToggle={toggleReveal} label="three checks">
            <dl className="reading-list ethics-list">
              <div><dt>Ethics</dt><dd>Report the known errors and clearly describe the limitations.</dd></div>
              <div><dt>Ownership</dt><dd>Check whether the licence permits changes and redistribution. Follow its conditions.</dd></div>
              <div><dt>AI impact</dt><dd>Test whether incorrect advice misleads learners. Arrange teacher review before wider use.</dd></div>
            </dl>
          </Reveal>
          <p className="reading-note">What would you need to see before recommending release?</p>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="35" title="Artificial intelligence and its impacts"
      marks={30} minutes={45} syllabusLabel="SYLLABUS 7.1"
      sourceLabel="TEXTBOOK CH.10 · pp.153–156 + PAPER 1"
      instructions="Explain the task the system carries out. For an impact, say who is affected and what changes. Paper 1 questions are adapted."
      sections={homeworkSections}
      challenge={{
        id: "l35-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> Design four ways to measure the effect of an AI tutor over a school term. Cover learning, fairness, staff time and the environment.</p>,
        answer: <p>Compare independent assessment scores, differences in access between groups, teacher hours saved after review time and electricity use before and after the trial.</p>,
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="35" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-7"
      textbookHref="../textbook/lesson-35/" textbookLabel="Textbook pp.153–156"
      chapterNoteHref="../notes/chapters/#as-7" chapterNoteLabel="Chapter 7 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 7.1 p.25 · Coursebook Chapter 10 pp.153–156 · Chapter 7 ZNotes · Paper 1 questions and published mark schemes."
      sourceDetail="Past paper practice adapts 9618/12 M/J 2025 Q3(a)–(b) and 9618/11 O/N 2025 Q8(c). The product label and energy figures are classroom examples. The linked readings are optional background."
      additionalSourceLinks={[{ href: "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics", label: "UNESCO AI ethics" }, { href: "https://www.iea.org/reports/energy-and-ai", label: "IEA Energy and AI" }]}
    />
  );
}
