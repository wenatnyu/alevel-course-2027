"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Circuit, RowCircuit } from "../_components/logic-diagrams";
import "../_components/reading.css";
import "../_components/logic-diagrams.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Statements and expressions", subtitle: "Define variables, preserve grouping and use two-input gates", marks: 10,
    questions: [
      { id: "l16-1", marks: 4, lines: 4, prompt: <><b>A greenhouse fan runs when the temperature is high AND the window is NOT open.</b><p>Let T=temperature high and W=window open. Write the expression and describe a valid two-gate circuit.</p></>, answer: (
        <MarkPoints>
          <li>Expression → <strong>X = T AND (NOT W)</strong> <em>[2]</em></li>
          <li>Circuit → Feed W into a NOT gate. Feed T and NOT W into a two-input AND gate. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l16-2", marks: 6, lines: 5, prompt: <><b>An alarm sounds if a door is open OR a window is open, but only while the system is armed.</b><p>Let D, W and A represent the three conditions. Write the expression, state the first gate and describe the complete circuit.</p></>, answer: (
        <MarkPoints note="Expression [2] · First gate [1] · Complete circuit [3]">
          <li><strong>X = (D OR W) AND A.</strong> First combine D and W with OR.</li>
          <li>Feed that output and A into AND.</li>
          <li>The brackets preserve the required order.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Truth-table conversions", subtitle: "Use intermediate columns and write a sum-of-products expression", marks: 10,
    questions: [
      { id: "l16-3", marks: 6, lines: 5, prompt: <><b>Complete the output column for X = (A OR B) AND (NOT C).</b><p>Use rows ABC = 000, 001, 010, 011, 100, 101, 110, 111. Show the two intermediate columns.</p></>, answer: (
        <MarkPoints>
          <li>A OR B → <strong>0, 0, 1, 1, 1, 1, 1, 1</strong> <em>[2]</em></li>
          <li>NOT C → <strong>1, 0, 1, 0, 1, 0, 1, 0</strong> <em>[2]</em></li>
          <li>First four X values → <strong>0, 0, 1, 0</strong> <em>[1]</em></li>
          <li>Final four X values → <strong>1, 0, 1, 0</strong> <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l16-4", marks: 4, lines: 5, prompt: <><b>A truth table has X=1 only for rows 001, 010 and 100.</b><p>Write an expression that exactly represents these three rows.</p></>, answer: (
        <MarkPoints>
          <li>Row 001 → (NOT A) AND (NOT B) AND C</li>
          <li>Row 010 → (NOT A) AND B AND (NOT C)</li>
          <li>Row 100 → A AND (NOT B) AND (NOT C)</li>
          <li>Join the terms with OR. <strong>X = ((NOT A) AND (NOT B) AND C) OR ((NOT A) AND B AND (NOT C)) OR (A AND (NOT B) AND (NOT C)).</strong> Cascade two-input AND gates for each three-input term.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Circuit, expression and problem-statement skills", marks: 10,
    questions: [
      { id: "l16-5", marks: 4, lines: 5, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Work in both directions.</b><p>(i) Draw the circuit for Q = NOT ((A NAND B) XOR ((NOT A) OR (NOT C))). [2]</p><p>(ii) A truth table has Q=1 only for RST rows 110 and 001. Write its expression. [2]</p><p className="question-source">Adapted from 9618/11 O/N 2025 Q3(a)-(b)</p></>, answer: (
        <MarkPoints>
          <li><b>(i)</b> Form <strong>A NAND B</strong> and <strong>(NOT A) OR (NOT C)</strong>, feed both to XOR, then invert the output. <em>[2]</em></li>
          <li><b>(ii)</b> <strong>Q = (R AND S AND (NOT T)) OR ((NOT R) AND (NOT S) AND T)</strong>. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l16-6", marks: 2, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>A security system defines A=external daylight is low, B=front door open, C=person within 2 m, D=back door open and E=system on.</b><p>Write X for the outside light: system on, daylight low and person close. Write Y for the alarm: system on and at least one of B, C or D.</p><p className="question-source">Adapted from 9618/11 O/N 2024 Q5(b)</p></>, answer: (
        <MarkPoints note="Use cascaded two-input gates for each three-input operation.">
          <li><strong>X = E AND A AND C</strong> <em>[1]</em></li>
          <li><strong>Y = E AND (B OR C OR D)</strong> <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l16-7", marks: 3, lines: 5, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>A greenhouse output is true only when both conditions hold:</b><p>(1) T is true and W is false; (2) at least one of R or M is false.</p><p>Describe the branch gates and final connection.</p><p className="question-source">Adapted from 9618/12 O/N 2022 Q3(a)</p></>, answer: (
        <MarkPoints>
          <li>Build <strong>T AND (NOT W)</strong> for the first branch. <em>[1]</em></li>
          <li>Build <strong>(NOT R) OR (NOT M)</strong> for the second branch. <em>[1]</em></li>
          <li>Feed both branch outputs into a final AND gate. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l16-8", marks: 1, lines: 2, prompt: <><b>State one final check that can detect a conversion error.</b></>, answer: <p>Test one or more input rows through both representations and confirm the outputs match; or compare every row of their truth tables. <em>[1]</em></p> },
    ],
  },
];

export default function Lesson16Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect problems, expressions, circuits and truth tables.",
      prompt: "Ask which representation makes it easiest to spot a single wrong output.",
      source: "2027–2029 syllabus 3.2, p.18. Coursebook 4.04, printed pp.71–75.",
      reference: "Textbook pp. 71–75",
      content: (
        <article className="reading-slide reading-cover reading-compact">
          <h1>Logic circuits and expressions</h1>
          <p>How can we check that a circuit follows a written rule for every possible input?</p>
          <SyllabusExtract lesson="16" width={1467} height={639} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Define what makes each input true before selecting operators.",
      prompt: "Ask why the reset condition must apply to both the door and the window.",
      source: "Original alarm example using the method in Coursebook Worked Example 4.02.",
      reference: "Textbook pp. 71–72",
      content: (
        <article className="reading-slide">
          <h2>From a statement to an expression</h2>
          <p>An alarm sounds if <strong>a door or window is open</strong>, provided the <strong className="reading-second">reset button is not pressed</strong>.</p>
          <dl className="reading-list">
            <div><dt>Inputs</dt><dd>A = door open, B = window open, C = reset pressed.</dd></div>
            <div><dt>Opening</dt><dd>A OR B allows either opening or both.</dd></div>
            <div><dt>Reset</dt><dd>NOT C is 1 when the button is released.</dd></div>
          </dl>
          <p>The alarm output is <strong>X = (A OR B) AND (NOT C)</strong>.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 10", core: true,
      focus: "Build the two branches, then wire their outputs to the final gate.",
      prompt: "Trace the highlighted wires. Test 100 and 101 to check that reset also silences an open door.",
      source: "Coursebook, printed pp. 72–73.",
      reference: "Textbook pp. 72–73",
      content: (
        <article className="reading-slide reading-compact">
          <h2>From the expression to a circuit</h2>
          <p>For <strong>X = (A OR B) AND (NOT C)</strong>, draw OR and NOT first. Their outputs P and Q feed a two-input AND gate.</p>
          <Circuit key="alarm" />
          <p className="reading-note">Green wires carry 1. With the window open, press reset by setting C to 1.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 15", core: true,
      focus: "Give each intermediate signal its own column.",
      prompt: "Select 010, 011 and 110. Ask students to explain what the three rows where X is 1 have in common.",
      source: "Coursebook Worked Example 4.03, pp.72–73. Original three-input alarm circuit.",
      reference: "Textbook pp. 72–73",
      content: (
        <article className="reading-slide reading-compact">
          <h2>From the circuit to a truth table</h2>
          <p>Write the eight input rows in binary order. Calculate <strong>P = A OR B</strong> and <strong>Q = NOT C</strong> before finding <strong className="reading-second">X = P AND Q</strong>.</p>
          <Circuit key="alarm-table" table />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Read a circuit without losing the grouping of its inputs.",
      prompt: "A lamp turns on in darkness with motion, or whenever the override is on. Ask which input is the override.",
      source: "Syllabus 3.2 circuit to expression. Original lamp example.",
      reference: "Textbook pp. 73–74",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Read a new circuit from left to right</h2>
          <p>Write the expression for wire P. Which two signals feed the last gate?</p>
          <Circuit key="lamp" kind="lamp" />
          <Reveal id="lamp" visible={revealed.has("lamp")} onToggle={toggleReveal} label="expression">
            <p>P = A AND B. The final gate gives <strong>X = (A AND B) OR C</strong>. When C = 1, X is always 1.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Show how to cascade two-input gates for three conditions.",
      prompt: "Try switching off each input separately. Ask how many rows of the truth table produce 1.",
      source: "Cambridge syllabus 3.2, p.18. Coursebook p.72.",
      reference: "Cambridge p. 18",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Three conditions, two AND gates</h2>
          <p>A machine starts only if the guard is closed (A), the power is on (B) and the start button is pressed (C).</p>
          <Circuit key="cascade" kind="cascade" />
          <p>Use <strong>P = A AND B</strong>, then <strong>X = P AND C</strong>. Every gate except NOT takes exactly two inputs in this syllabus.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Build an expression from the rows that give 1.",
      prompt: "For row 01, ask which factor becomes 0 if A switches to 1. Repeat with row 10.",
      source: "Method from Coursebook Table 4.04, printed p.74. Two-input teaching example.",
      reference: "Textbook p. 74",
      content: (
        <article className="reading-slide reading-compact">
          <h2>From a truth table to an expression</h2>
          <p>The output is 1 only for rows <strong>01</strong> and <strong>10</strong>. Build one AND term per matching row. Invert every input that must be 0.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Inputs AB</th><th scope="col">Output X</th><th scope="col">Matching term</th></tr></thead>
            <tbody>
              <tr><th scope="row">00</th><td>0</td><td>—</td></tr>
              <tr><th scope="row">01</th><td>1</td><td>P = (NOT A) AND B</td></tr>
              <tr><th scope="row">10</th><td>1</td><td>Q = A AND (NOT B)</td></tr>
              <tr><th scope="row">11</th><td>0</td><td>—</td></tr>
            </tbody>
          </table>
          <p>Either term can make X true, so <strong>X = P OR Q</strong>.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Convert the matching terms into two branches with one final OR gate.",
      prompt: "Point to both copies of A. Toggle A and check that both labels represent the same signal. Ask why both terms cannot be 1 together.",
      source: "Coursebook, printed p. 74.",
      reference: "Textbook p. 74",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Draw the circuit for those two rows</h2>
          <p>P detects 01. Q detects 10. Both branches use the same inputs A and B.</p>
          <RowCircuit />
          <p className="reading-note">Test all four input pairs. The outputs 0, 1, 1, 0 match a single XOR gate.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Apply the row method to three variables.",
      prompt: "Ask students to trace one included row and one excluded row. Require OR between the complete terms.",
      source: "Adapted from 9618/11 O/N 2025 · Q3(b).",
      reference: "Adapted from 9618/11 O/N 2025 · Q3(b)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which rows make Q true?</h2>
          <p className="reading-question">A truth table has Q = 1 only for RST = 110 and 001. <b>Write a logic expression</b> for Q. <strong>[2]</strong></p>
          <p className="reading-note">Use all three variables in each AND term.</p>
          <Reveal id="rows" visible={revealed.has("rows")} onToggle={toggleReveal}>
            <ol>
              <li>110 gives R AND S AND (NOT T).</li>
              <li>001 gives (NOT R) AND (NOT S) AND T.</li>
            </ol>
            <p>Join the terms with OR.</p>
            <p><strong>Q = (R AND S AND (NOT T)) OR ((NOT R) AND (NOT S) AND T)</strong></p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Check the complete conversion from words to gates and selected table rows.",
      prompt: "Expected expression (A AND B) OR C. The outputs are 1, 0, 1. Row 001 isolates the override.",
      source: "Original application of syllabus 3.2.",
      reference: "Original practice",
      content: (
        <article className="reading-slide">
          <h2>Does the circuit meet the rule?</h2>
          <p>A lamp comes on when it is dark (A) and it detects motion (B), or when the override is on (C).</p>
          <ol>
            <li>Write the expression. Which gate comes first?</li>
            <li>Draw the circuit with two gates and label the intermediate wire.</li>
            <li>Check the outputs for 001, 100 and 110. Which row tests the override by itself?</li>
          </ol>
          <p className="reading-note">Homework 16 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Handle a repeated input and an inversion of the whole expression.",
      prompt: "Ask which gate sits immediately before Q. Check that the NAND receives A directly.",
      source: "Adapted from 9618/11 O/N 2025 · Q3(a).",
      reference: "Adapted from 9618/11 O/N 2025 · Q3(a)",
      content: (
        <article className="reading-slide">
          <h2>Work from the innermost brackets</h2>
          <p className="reading-question">Draw the circuit for this expression. <strong>[2]</strong></p>
          <p><strong>Q = NOT ((A NAND B) XOR ((NOT A) OR (NOT C)))</strong></p>
          <Reveal id="branches" visible={revealed.has("branches")} onToggle={toggleReveal} label="construction steps">
            <ol>
              <li>Use NAND on A and B to produce P.</li>
              <li>Invert A and C separately, then combine them with OR to produce R.</li>
              <li>Feed P and R into XOR, then invert its output to produce Q.</li>
            </ol>
            <p className="reading-note">A supplies two gates. Put a junction dot where its wire branches.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "7 min", core: false,
      focus: "Translate between a gate list and a fully grouped expression.",
      prompt: "Require all original operations. Ask why the inverted A wire can branch in the second circuit.",
      source: "Adapted from 9618/13 O/N 2024 · Q1(b)–(c).",
      reference: "Adapted from 9618/13 O/N 2024 · Q1(b)–(c)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Convert in both directions</h2>
          <p className="reading-question">P = A NOR B, Q = A OR B and R = B AND C. An AND gate combines P and Q. A NAND gate combines that result with R. Write X. <strong>[2]</strong></p>
          <p className="reading-question">Draw the circuit for X = (((NOT A) AND (B AND C)) OR (B NAND C)) AND (NOT A). <strong>[2]</strong></p>
          <Reveal id="exam" visible={revealed.has("exam")} onToggle={toggleReveal} label="solutions">
            <p>1. <strong>X = ((A NOR B) AND (A OR B)) NAND (B AND C)</strong></p>
            <p>2. Invert A. Feed this signal and B AND C into an AND gate. OR the result with B NAND C. Finally, AND that output with the inverted A signal.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Interpret at least one false correctly.",
      prompt: "Test R = 0 and M = 1. A circuit requiring both inputs to be false will fail this case.",
      source: "Adapted from 9618/12 O/N 2022 · Q3(a).",
      reference: "Adapted from 9618/12 O/N 2022 · Q3(a)",
      content: (
        <article className="reading-slide">
          <h2>Two greenhouse conditions</h2>
          <p>A greenhouse controller produces X = 1 when both conditions hold.</p>
          <ol><li>T is true and W is false.</li><li>At least one of R and M is false.</li></ol>
          <p className="reading-question">Draw the two branches and their final connection. <strong>[3]</strong></p>
          <Reveal id="greenhouse" visible={revealed.has("greenhouse")} onToggle={toggleReveal}>
            <MarkPoints>
              <li>P = T AND (NOT W)</li>
              <li>Q = (NOT R) OR (NOT M)</li>
              <li>Feed P and Q into a final AND gate. <strong>X = P AND Q</strong>.</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = <HomeworkSheet lessonNumber="16" title="Logic Representation Conversions" marks={30} minutes={45} syllabusLabel="SYLLABUS 3.2 · p.18" sourceLabel="TEXTBOOK CH.4 · pp.71-75 + PAPER 1" instructions="Show intermediate expressions and truth-table columns. Except for NOT, build every multi-condition rule from two-input gates. Past-paper prompts are concise adaptations with original references." sections={homeworkSections}
    challenge={{ id: "l16-challenge", prompt: <p><Mark>CHALLENGE</Mark> Write an expression for a 2-out-of-3 majority decision, where X=1 when at least two of A, B and C are 1.</p>, answer: (
      <MarkPoints>
        <li><strong>X = (A AND B) OR (A AND C) OR (B AND C).</strong> Each pair detects one way that at least two inputs are 1</li>
        <li>Cascade the final OR operations using two-input gates.</li>
      </MarkPoints>
    ) }}
  />;

  return <LessonShell lessonNumber="16" minimal defaultCoreOnly
    textbookHref="../textbook/lesson-16/" textbookLabel="Coursebook reading · pp.71–75"
    chapterNoteHref="../notes/chapters/#as-3" chapterNoteLabel="Chapter 3 ZNotes"
    courseMapHref="../#as-3" slides={slides} homework={homework}
    sourceSummary="Official 2027–2029 syllabus 3.2 p.18 · Coursebook Chapter 4, printed pp.71–75 · Chapter 3 ZNotes · 2022–2025 Paper 1 questions and mark schemes."
    sourceDetail="Practice adapts 9618/11 O/N 2025 Q3(a)–(b), 9618/13 O/N 2024 Q1(b)–(c), 9618/11 O/N 2024 Q5(b) and 9618/12 O/N 2022 Q3(a). The circuits use two-input gates except for NOT. Boolean simplification, De Morgan’s laws and Karnaugh maps fall outside this AS section." />;
}
