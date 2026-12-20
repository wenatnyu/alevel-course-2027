"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, Listing, Sequence, StepControls } from "../_components/software-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "./visuals.css";

function FormatCode() {
  const [view, setView] = useState(0);
  return (
    <>
      <Choices label="Editor view" options={["Original", "Prettyprint", "Fold function"]} selected={view} onChange={setView} />
      <div className="sw-grid">
        <Listing numbers={view === 2 ? [1, 6] : undefined} lines={view === 2 ? ["def bill(prices): …", "print(bill([4, 6]))"] :
          view === 1 ? ["def bill(prices):", "    total = 0", "    for price in prices:", "        total += price", "    return total", "print(bill([4, 6]))"] :
            ["def bill(prices):", " total=0", " for price in prices:", "  total+=price", " return total", "print(bill([4,6]))"]} />
        <div aria-live="polite">
          <p><strong>{["Original code", "Prettyprint", "Code folding"][view]}</strong></p>
          <p>{["The code works, but the loop body is hard to pick out.", "The editor uses consistent spacing and indentation to make each block easier to follow.", "The editor hides a block so the programmer can focus on the call. Expanding it restores the view."][view]}</p>
        </div>
      </div>
    </>
  );
}

function SyntaxCheck() {
  const [fixed, setFixed] = useState(0);
  return (
    <>
      <Choices label="Python loop" options={["As typed", "Add colon"]} selected={fixed} onChange={setFixed} />
      <div className="sw-grid">
        <Listing lines={["total = 0", "for price in [4, 6]" + (fixed ? ":" : ""), "    total = price", "print(total)"]} active={fixed ? undefined : 1} />
        <div aria-live="polite">
          <p><strong>Report window</strong></p>
          <p>{fixed ? "No syntax errors. Is the result correct?" : "Line 2. Expected a colon after the loop header."}</p>
        </div>
      </div>
    </>
  );
}

// Pause immediately before the assignment, then execute exactly one line per step.
function TraceBill({ repaired = false }: { repaired?: boolean }) {
  const [step, setStep] = useState(0);
  const lines = ["total = 0", "for price in [4, 6]:", repaired ? "    total = total + price" : "    total = price", "print(total)"];
  const final = repaired ? 10 : 6;
  const trace = [
    [2, 0, 4, "Paused before line 3. Predict the new total."],
    [1, 4, 4, "First price processed. Select the next price."],
    [2, 4, 6, "Second price selected. What should total become?"],
    [1, final, 6, repaired ? "Both prices are included." : "The second assignment replaced 4 with 6. The sum should be 10."],
    [3, final, 6, "No prices remain. Run the print statement."],
    [-1, final, 6, "Output is " + final + ". Expected 10."],
  ] as const;
  const [line, total, price, status] = trace[step];
  return (
    <>
      <div className="sw-grid">
        <Listing lines={lines} active={line} breakpoint={2} />
        <dl className="reading-list watch28" aria-live="polite">
          <div><dt>total</dt><dd>{total}</dd></div>
          <div><dt>price</dt><dd>{price}</dd></div>
          <div><dt>total + price</dt><dd>{total + price}</dd></div>
        </dl>
      </div>
      <p aria-live="polite">{status}</p>
      <StepControls label="Step" steps={trace.length} current={step} setCurrent={setStep} />
      <p className="reading-note">The dot marks a breakpoint. Blue shows the next line. Read total + price before line 3 to predict the sum.</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "IDE feature families", subtitle: "Name the feature and explain its benefit", marks: 10,
    questions: [
      { id: "l28-1", marks: 2, lines: 2, prompt: <><b>Define an Integrated Development Environment (IDE).</b></>, answer: (
        <MarkPoints>
          <li>An IDE brings development tools together in one software environment. <em>[1]</em></li>
          <li>Its tools let users edit, translate, run, test and debug source code. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l28-2", marks: 4, lines: 4, prompt: <><b>Describe two presentation features of an IDE and give one benefit of each.</b></>, answer: (
        <MarkPoints note="Choose two features. Link each feature to a benefit.">
          <li><strong>Prettyprinting</strong> automatically formats and indents code, making structure clearer and errors easier to spot.</li>
          <li><strong>Syntax colouring</strong> helps distinguish language elements.</li>
          <li><strong>Expanding and collapsing blocks</strong> hides detail and reduces scrolling.</li>
        </MarkPoints>
      ) },
      { id: "l28-3", marks: 4, lines: 4, prompt: <><b>Contrast a context-sensitive prompt with a dynamic syntax check.</b></>, answer: (
        <MarkPoints>
          <li>A context-sensitive prompt predicts valid keywords/identifiers or gives help appropriate to the current insertion point, helping the programmer enter code. <em>[2]</em></li>
          <li>A dynamic syntax check analyses code while it is typed and highlights/reports invalid syntax, helping locate errors early. <em>[2]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Debugging in the IDE", subtitle: "Use breakpoints, stepping and variable inspection", marks: 10,
    questions: [
      { id: "l28-4", marks: 3, lines: 3, prompt: <><b>Explain how a breakpoint helps investigate a logic error.</b></>, answer: (
        <MarkPoints>
          <li>The programmer marks a chosen source line</li>
          <li>Execution runs normally until that point and then pauses</li>
          <li>The programmer can inspect state or step through the suspicious section rather than tracing from the start.</li>
        </MarkPoints>
      ) },
      { id: "l28-5", marks: 4, lines: 4, prompt: <><b>A loop produces the wrong total. Explain how single stepping and a variable watch can locate the cause.</b></>, answer: (
        <MarkPoints>
          <li>Execute one statement at a time through each iteration</li>
          <li>Display the current values of the total, index and input value</li>
          <li>Compare each value with the expected result</li>
          <li>Identify the first statement/iteration where the value becomes incorrect.</li>
        </MarkPoints>
      ) },
      { id: "l28-6", marks: 3, lines: 3, prompt: <><b>Name the most useful IDE feature for each need:</b><p>(i) reduce scrolling in a long procedure; (ii) list identifiers valid at the cursor; (iii) stop just before a faulty calculation.</p></>, answer: (
        <MarkPoints>
          <li>(i) Expand or collapse code blocks <em>[1]</em></li>
          <li>(ii) Context-sensitive prompts or auto-completion <em>[1]</em></li>
          <li>(iii) Breakpoint <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 + Chapter 5 consolidation", subtitle: "Keep IDE categories precise and connect the system-software chain", marks: 10,
    questions: [
      { id: "l28-7", marks: 2, lines: 2, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Identify two presentation features in a typical IDE.</b><p className="question-source">Adapted from 9618/11 O/N 2025 Q5(c)</p></>, answer: (
        <MarkPoints note="Any two published answers">
          <li><strong>prettyprint</strong></li>
          <li><strong>expanding and collapsing code blocks</strong></li>
          <li><strong>automatic/smart indentation or formatting</strong>.</li>
        </MarkPoints>
      ) },
      { id: "l28-8", marks: 6, lines: 5, prompt: <><b>A student writes, tests and distributes a file-compression program.</b><p>Explain the role of (i) the OS, (ii) a program library/DLL and (iii) a language translator in this process.</p></>, answer: (
        <MarkPoints>
          <li><strong>OS:</strong> supplies the interface and manages memory, files, hardware and processes while the program is developed/run. <em>[2]</em></li>
          <li><strong>Library/DLL:</strong> supplies a reusable tested compression routine that can be linked/called. <em>[2]</em></li>
          <li><strong>Translator:</strong> an interpreter can support incremental testing, while a compiler can produce the final executable. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l28-9", marks: 2, lines: 3, prompt: <><b>A syntax check reports no errors, but the program calculates the wrong answer.</b><p>Name two IDE debugging features that should be used next.</p></>, answer: (
        <MarkPoints note="Any two features">
          <li>Breakpoints</li>
          <li>Single stepping</li>
          <li>Variable watch or report window</li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson28Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce an IDE with one failing example.",
      prompt: "Ask how we might locate the first incorrect value. Students need no experience of a particular IDE.",
      source: "Cambridge 9618 syllabus 2027–2029, section 5.2, p.23. Coursebook pp.129–132.",
      reference: "Textbook pp. 129–132",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Working in an IDE</h1>
          <p>Two meals cost $4 and $6. Why does the program print 6 instead of 10?</p>
          <SyllabusExtract lesson="28" width={1467} height={420} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Explain how the tools fit together.",
      prompt: "Ask which tools students already use in their own editor. The demonstrations use Python as an example.",
      source: "Coursebook Chapter 8, pp. 129–130.",
      reference: "Textbook pp. 129–130",
      content: (
        <article className="reading-slide">
          <h2>What is an IDE?</h2>
          <p>An <b>Integrated Development Environment (IDE)</b> brings tools for writing, running and debugging programs together in one application.</p>
          <Sequence items={[["Editor", "Write and format the code."], ["Run tools", "Use a translator and run the program."], ["Debugger", "Pause and inspect what the code is doing."]]} />
          <p>A <strong>report window</strong> displays messages such as the type of error and the line where it was detected.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Distinguish help at the cursor from detection of an error.",
      prompt: "Ask what identifier is in scope beginning with pri. The prompt is an example, as the exact interface varies.",
      source: "Coursebook Chapter 8, p. 130 · Context-sensitive prompts.",
      reference: "Textbook p. 130 · Context-sensitive prompts",
      content: (
        <article className="reading-slide">
          <h2>What can the editor suggest as you type?</h2>
          <div className="sw-grid">
            <Listing lines={["prices = [4, 6]", "for price in pri▏"]} active={1} />
            <p>The name <code>prices</code> is already defined. What could the editor suggest at the cursor?</p>
          </div>
          <Reveal id="prompt" visible={revealed.has("prompt")} onToggle={toggleReveal} label="suggestion">
            <p>A <strong>context-sensitive prompt</strong> suggests <code>prices</code> because it matches the letters typed and is available here. The programmer can accept it to complete the name.</p>
          </Reveal>
          <p className="reading-note">An editor can also show the parameters of a function as you call it.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Identify a grammar error and distinguish it from a logic error.",
      prompt: "Select Add colon. Ask for the predicted output before moving on. Python uses the colon to introduce the block.",
      source: "Coursebook Chapter 8, p. 130 · Dynamic syntax checks.",
      reference: "Textbook p. 130 · Dynamic syntax checks",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Is the code valid as you type?</h2>
          <p>A <b>dynamic syntax check</b> flags broken language rules while editing, before the program runs.</p>
          <SyntaxCheck />
          <p className="reading-note">A valid statement can still perform the wrong calculation.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Compare two presentation features using the same function.",
      prompt: "Switch to Prettyprint and then fold the function. Ask students whether the hidden code still runs. In Python indentation must retain block structure.",
      source: "Coursebook Chapter 8, pp. 129–130 · Figs. 8.02–8.04.",
      reference: "Textbook pp. 129–130 · Figs. 8.02–8.04",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How can we see the structure?</h2>
          <FormatCode />
          <p>Both features change how the code is presented. Folding a function leaves its instructions in the program.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 22", core: true,
      focus: "Set a breakpoint before the first potentially incorrect calculation.",
      prompt: "Start with a known test case. Explain that running to a breakpoint skips manual stepping through the earlier statements.",
      source: "Coursebook Chapter 8, p. 131 · Fig. 8.05.",
      reference: "Textbook p. 131 · Fig. 8.05",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Where should execution pause?</h2>
          <p>We expect <strong>10</strong> but see <strong>6</strong>. Set a <b>breakpoint</b> on line 3 to pause just before the assignment is executed.</p>
          <div className="sw-grid">
            <Listing lines={["total = 0", "for price in [4, 6]:", "    total = price", "print(total)"]} active={2} breakpoint={2} />
            <p>Execution has paused for the first time. What values do <code>total</code> and <code>price</code> hold now?</p>
          </div>
          <Reveal id="paused" visible={revealed.has("paused")} onToggle={toggleReveal} label="values">
            <p><b>total</b> is 0. The loop has selected the first <b>price</b>, 4. Line 3 has not run yet.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 27", core: true,
      focus: "Use a watch on two variables and an expression.",
      prompt: "Advance one line at a time. On the second visit to line 3 the watch expression is 10. Ask the class to predict the next value of total, then step.",
      source: "Coursebook Chapter 8, p. 131 · Debugging.",
      reference: "Textbook p. 131 · Debugging",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Single-step through the faulty loop</h2>
          <TraceBill key="fault" />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Check the fix against the same inputs and expected result.",
      prompt: "Reset and repeat if needed. The expression watch is re-evaluated whenever execution pauses. Only compare it to the next total before line 3.",
      source: "Cambridge 9618 syllabus 5.2 · Guided debugging.",
      reference: "Guided debugging",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Does the corrected line pass the test?</h2>
          <TraceBill key="fix" repaired />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Select features within the precise category asked for.",
      prompt: "Require two distinct presentation features. Reject suggestions about executing a program or inspecting variables.",
      source: "Adapted from 9618/11 O/N 2025 · Q5(c). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q5(c)",
      content: (
        <article className="reading-slide">
          <h2>Which features change presentation?</h2>
          <p className="reading-question">Identify two presentation features available in a typical IDE. <strong>[2]</strong></p>
          <Reveal id="presentation" visible={revealed.has("presentation")} onToggle={toggleReveal} label="two possible answers">
            <ol><li>Prettyprinting, such as consistent automatic indentation.</li><li>Expanding and collapsing blocks of code.</li></ol>
            <p>A breakpoint helps with debugging, so it does not answer this question.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Choose a feature for each concrete task.",
      prompt: "Require the specific feature name. In the last case ask why viewing a variable alone cannot show the sequence of changes.",
      source: "Cambridge 9618 syllabus 5.2 · Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which tool would you use next?</h2>
          <ol>
            <li>Suggest the name of a variable as the programmer types.</li>
            <li>Flag a missing colon while the code is being entered.</li>
            <li>Pause just before a calculation inside a loop.</li>
            <li>Follow one line at a time and inspect the running total.</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> Context-sensitive prompt. <b>2</b> Dynamic syntax check. <b>3</b> Breakpoint. <b>4</b> Single stepping with a variable watch.</p>
          </Reveal>
          <p className="reading-note">Homework 28 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Choose a test that can reveal a logic error.",
      prompt: "Try one meal, then two non-zero prices. This is a testing application rather than an additional IDE feature.",
      source: "Cambridge 9618 syllabus 5.2 · Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide">
          <h2>Would one meal expose the error?</h2>
          <p>The faulty assignment <code>total = price</code> is back. The only test uses one meal costing $4.</p>
          <p className="reading-question">Will the test fail? What input would distinguish the two programs?</p>
          <Reveal id="case" visible={revealed.has("case")} onToggle={toggleReveal} label="answer">
            <p>Both programs print 4 for a single meal. With prices 4 and 6, the faulty one prints 6 and the corrected one prints 10.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Select an appropriate response to each message.",
      prompt: "Ask students to separate a syntax report, a runtime error and an unexpected but valid output.",
      source: "Coursebook Chapter 8, pp. 130–131 · Extra practice.",
      reference: "Textbook pp. 130–131 · Extra practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What does the report actually mean?</h2>
          <dl className="reading-list sw-notes">
            <div><dt>Syntax error</dt><dd>The editor flags a missing colon before the loop body.</dd></div>
            <div><dt>Runtime error</dt><dd>A test stops when the program divides by zero.</dd></div>
            <div><dt>Wrong result</dt><dd>The program finishes, but the bill shows 6 instead of 10.</dd></div>
          </dl>
          <p className="reading-question">Which case needs comparison with an expected answer?</p>
          <Reveal id="report" visible={revealed.has("report")} onToggle={toggleReveal} label="answer">
            <p>The third. A logic error may produce no diagnostic message. Compare the actual output with the expected result and trace the values.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Connect the four lessons without conflating their tools.",
      prompt: "Read one action at a time and ask for a tool or component. Finish with the difference between a utility and a library.",
      source: "Coursebook Chapter 8, p. 132 · Original chapter review.",
      reference: "Textbook p. 132 · Original chapter review",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Chapter 5 in one restaurant</h2>
          <p>The till shares CPU time between apps, backs up sales, calls pre-written image code, translates a program and pauses it for inspection.</p>
          <p className="reading-question">Which five tools or features make those actions possible?</p>
          <Reveal id="all" visible={revealed.has("all")} onToggle={toggleReveal} label="chapter review">
            <ol>
              <li>The OS scheduler allocates CPU time.</li>
              <li>A backup utility saves copies of sales data.</li>
              <li>A program library supplies the image routine.</li>
              <li>A language translator converts the program.</li>
              <li>A breakpoint in the IDE pauses execution.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="28"
      title="IDE Features and Chapter 5 Consolidation"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 5.1–5.2"
      sourceLabel="TEXTBOOK CH.8 · pp.129-132 + PAPER 1"
      instructions="Match every IDE feature to the category requested and explain what it does before giving its benefit. The past-paper prompt is a concise adaptation checked against the published 2025 mark scheme."
      sections={homeworkSections}
      challenge={{
        id: "l28-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> A program is syntactically valid but gives the correct output for small inputs and the wrong output for large inputs. Design a three-step IDE debugging investigation.</p>,
        answer: (
          <MarkPoints>
            <li>Set a breakpoint immediately before the calculation or loop where values change.</li>
            <li>Run a failing large input and inspect relevant variables in a watch/report window.</li>
            <li>Single-step through the calculation, comparing actual and expected values after each statement until the first divergence identifies the faulty condition, operation or boundary.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="28" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-5"
      textbookHref="../textbook/lesson-28/" textbookLabel="Textbook pp.129–132"
      chapterNoteHref="../notes/chapters/#as-5" chapterNoteLabel="Chapter 5 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 5.2 p.23 · Coursebook Chapter 8 pp.129–132 · Chapter 5 ZNotes · 2025 Paper 1 and published mark schemes."
      sourceDetail="Presentation practice adapts 9618/11 O/N 2025 Q5(c). The menu examples are original Python demonstrations of the IDE features in section 5.2."
    />
  );
}
