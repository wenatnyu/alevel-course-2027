"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { GateLab, Symbols } from "../_components/logic-diagrams";
import "../_components/reading.css";
import "../_components/logic-diagrams.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Gate functions", subtitle: "Use exact input conditions", marks: 10,
    questions: [
      { id: "l15-1", marks: 6, lines: 5, prompt: <><b>Define the output condition for each gate.</b><p>NOT · AND · OR · NAND · NOR · XOR</p></>, answer: (
        <MarkPoints>
          <li><b>NOT:</b> opposite of input. <em>[1]</em></li>
          <li><b>AND:</b> 1 only when both inputs are 1. <em>[1]</em></li>
          <li><b>OR:</b> 1 when at least one input is 1. <em>[1]</em></li>
          <li><b>NAND:</b> 0 only when both are 1. <em>[1]</em></li>
          <li><b>NOR:</b> 1 only when both are 0. <em>[1]</em></li>
          <li><b>XOR:</b> 1 when inputs differ. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l15-2", marks: 4, lines: 4, prompt: <><b>Explain the difference between OR and XOR.</b><p>State the output of each for inputs 1,1 and 1,0.</p></>, answer: (
        <MarkPoints note="2 marks for the distinction and 2 for the outputs">
          <li>OR is inclusive: it outputs 1 when one or both inputs are 1</li>
          <li>XOR outputs 1 only when exactly one input is 1.</li>
          <li>For 1,1: OR=1, XOR=0.</li>
          <li>For 1,0: both output 1.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Individual truth tables", subtitle: "Use binary row order and check complements", marks: 10,
    questions: [
      { id: "l15-3", marks: 6, lines: 4, prompt: <><b>Write complete truth tables for NOT and AND.</b><p>Include headings and every input combination. NOT has one input; AND has two.</p></>, answer: (
        <MarkPoints>
          <li><b>NOT.</b> Input A → output X gives 0 → 1 and 1 → 0. <em>[2]</em></li>
          <li><b>AND inputs.</b> Label A and B. Use the pairs 00, 01, 10, 11. <em>[2]</em></li>
          <li><b>AND outputs.</b> Label X and enter 0, 0, 0, 1 in that order. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l15-4", marks: 4, lines: 5, prompt: <><b>For AB in the order 00, 01, 10, 11, write the four outputs for OR, NAND, NOR and XOR.</b></>, answer: (
        <MarkPoints>
          <li><b>OR:</b> 0,1,1,1. <em>[1]</em></li>
          <li><b>NAND:</b> 1,1,1,0. <em>[1]</em></li>
          <li><b>NOR:</b> 1,0,0,0. <em>[1]</em></li>
          <li><b>XOR:</b> 0,1,1,0. <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Gate language and a three-input expression", marks: 10,
    questions: [
      { id: "l15-5", marks: 4, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe the operation of NAND, NOR, XOR and OR.</b><p className="question-source">Adapted from 9618/12 M/J 2024 Q1(a)</p></>, answer: (
        <MarkPoints>
          <li><b>NAND:</b> 0 only at 11. <em>[1]</em></li>
          <li><b>NOR:</b> 1 only at 00. <em>[1]</em></li>
          <li><b>XOR:</b> 1 when inputs differ. <em>[1]</em></li>
          <li><b>OR:</b> 0 only at 00. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l15-6", marks: 2, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Complete the output column for:</b><p>X = (A XOR B) NAND (A AND (B XOR C))</p><p>Use ABC rows 000 to 111.</p><p className="question-source">Adapted from 9618/12 O/N 2024 Q1(a)</p></>, answer: (
        <MarkPoints>
          <li>ABC rows 000, 001, 010, 011 → <strong>1, 1, 1, 1</strong> <em>[1]</em></li>
          <li>ABC rows 100, 101, 110, 111 → <strong>1, 0, 1, 1</strong> <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l15-7", marks: 4, lines: 4, prompt: <><b>A student claims: “NAND is OR with a bubble, and XOR means one or more.”</b><p>Identify and correct both errors, then give the 11 output for NAND and XOR.</p></>, answer: (
        <MarkPoints>
          <li>NAND is <strong>AND followed by NOT</strong>, not OR followed by NOT.</li>
          <li>XOR means <strong>exactly one</strong> input is 1, not one or more.</li>
          <li>At 11, NAND=0 and XOR=0.</li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson15Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect a gate symbol to the decision it makes.",
      prompt: "Take a vote before naming the gate. Ask what information is missing.",
      source: "2027–2029 syllabus 3.2, p.18. Coursebook 4.01–4.04, printed pp.66–71.",
      reference: "Textbook pp. 66–71",
      content: (
        <article className="reading-slide reading-cover reading-compact">
          <h1>Logic gates and truth tables</h1>
          <p>Two switches are on. Can the output still be 0?</p>
          <SyllabusExtract lesson="15" width={1467} height={729} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Define the meaning of each bit before combining inputs.",
      prompt: "Ask how the value of A changes if we redefine it as “The door is closed.”",
      source: "Coursebook, printed pp. 67–68.",
      reference: "Textbook pp. 67–68",
      content: (
        <article className="reading-slide">
          <h2>What does a 1 mean?</h2>
          <p>A <strong>Boolean proposition</strong> is a statement that can be true (1) or false (0).</p>
          <dl className="reading-list">
            <div><dt>Input A</dt><dd>“The door is open.” If it is closed, A = 0.</dd></div>
            <div><dt>Input B</dt><dd>“The window is open.” If it is open, B = 1.</dd></div>
            <div><dt>Output X</dt><dd>“The alarm sounds.” A logic gate uses the inputs to decide X.</dd></div>
          </dl>
          <p className="reading-note">The inputs are 0 and 1. What rule would sound the alarm?</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 09", core: true,
      focus: "Identify the distinctive marks on all six Cambridge symbols.",
      prompt: "Compare the flat back of AND with the curved back of OR. Find the extra curve on XOR.",
      source: "Cambridge syllabus 3.2, p.18. Coursebook Figure 4.02 and p.71.",
      reference: "Textbook pp. 70–71",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How to read a gate</h2>
          <p>Inputs enter on the left. One output leaves on the right. A small circle on the output <strong>inverts</strong> the result.</p>
          <Symbols />
          <p className="reading-note">NOT has one input. The other five gates each have two inputs in this syllabus.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 13", core: true,
      focus: "Use the one-input truth table as a model for reading diagrams.",
      prompt: "Ask students to predict the other row. Point out the output bubble.",
      source: "Coursebook, printed pp. 70–71.",
      reference: "Textbook pp. 70–71",
      content: (
        <article className="reading-slide">
          <h2>NOT reverses one input</h2>
          <p>Let A mean “the door is open”. Then <strong>X = NOT A</strong> means “the door is closed”.</p>
          <GateLab key="not" gates={["NOT"]} initial={0} />
          <p className="reading-note">Switch A. The highlighted row shows the current input and output.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 18", core: true,
      focus: "Compare both gates with the same inputs.",
      prompt: "Make a four-row table in binary order. Ask where the two output columns agree.",
      source: "Coursebook, printed pp. 68–70.",
      reference: "Textbook pp. 68–70",
      content: (
        <article className="reading-slide reading-compact">
          <h2>AND and OR</h2>
          <p><strong>AND</strong> gives 1 when both inputs are 1. <strong className="reading-second">OR</strong> gives 1 when at least one input is 1.</p>
          <GateLab key="and-or" gates={["AND", "OR"]} initial={1} />
          <p className="reading-note">Try 01, then 11. Which gate sounds the alarm when only the window is open?</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 23", core: true,
      focus: "Derive the inverted gates by complementing each row.",
      prompt: "Read the symbols as AND followed by NOT and OR followed by NOT. The NAND sentence on printed p.71 contains a typo. Use Figure 4.02.",
      source: "Coursebook, printed pp. 70–71.",
      reference: "Textbook pp. 70–71",
      content: (
        <article className="reading-slide reading-compact">
          <h2>NAND and NOR</h2>
          <p><strong>NAND</strong> inverts AND, so only 11 gives 0. <strong className="reading-second">NOR</strong> inverts OR, so only 00 gives 1.</p>
          <GateLab key="nand-nor" gates={["NAND", "NOR"]} initial={3} />
          <p className="reading-note">Change just one input. Which output changes? Try the other three rows.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Contrast exactly one with at least one.",
      prompt: "Compare 11 with 10. Ask why 00 also produces 0 for XOR.",
      source: "Coursebook, printed pp. 68–70.",
      reference: "Textbook pp. 68–70",
      content: (
        <article className="reading-slide reading-compact">
          <h2>When does XOR differ from OR?</h2>
          <p><strong>Exclusive OR (XOR or EOR)</strong> gives 1 when the inputs differ. Exactly one input must be 1.</p>
          <GateLab key="xor" gates={["OR", "XOR"]} initial={3} />
          <p className="reading-note">Find the only row where the outputs differ. How does the extra curved line help you recognise XOR?</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Construct every input combination before calculating outputs.",
      prompt: "Start A with 0011 and B with 0101. Ask how many rows three inputs would need.",
      source: "Coursebook, printed pp. 69–70.",
      reference: "Textbook pp. 69–70",
      content: (
        <article className="reading-slide">
          <h2>Build a complete truth table</h2>
          <p>Write the inputs in binary order. With <strong>n inputs</strong> there are <strong>2<sup>n</sup> rows</strong>. For two inputs, use 00, 01, 10 and 11.</p>
          <p className="reading-question">Draw columns for A, B, AND, NAND, OR, NOR and XOR. Fill in one output column at a time.</p>
          <Reveal id="columns" visible={revealed.has("columns")} onToggle={toggleReveal} label="output columns">
            <p>Read down each column in the same row order.</p>
            <p>AND <strong>0001</strong>&emsp;NAND <strong>1110</strong>&emsp;OR <strong>0111</strong>&emsp;NOR <strong>1000</strong>&emsp;XOR <strong>0110</strong></p>
            <p className="reading-note">Each inverted pair must have opposite values in every row.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Practise giving one unambiguous condition per mark.",
      prompt: "Ask students to explain why “if one input is 1” is ambiguous for OR and XOR.",
      source: "9618/12 M/J 2024 Q1(a), adapted from the question and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2024 · Q1(a)",
      content: (
        <article className="reading-slide">
          <h2>Describe the operation of four gates</h2>
          <p className="reading-question"><b>Describe</b> NAND, NOR, XOR and OR. Assume two inputs for each gate. <strong>[4]</strong></p>
          <p className="reading-note">Give the precise input condition for a particular output.</p>
          <Reveal id="gate-paper" visible={revealed.has("gate-paper")} onToggle={toggleReveal}>
            <ol>
              <li>NAND outputs 0 only when both inputs are 1.</li>
              <li>NOR outputs 1 only when both inputs are 0.</li>
              <li>XOR outputs 1 only when the inputs differ.</li>
              <li>OR outputs 1 when one or both inputs are 1.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Retrieve the inclusive and exclusive conditions independently.",
      prompt: "Look for OR (0111) and XOR (0110). Ask which row proves the difference.",
      source: "Coursebook, printed pp. 70–71.",
      reference: "Textbook pp. 70–71",
      content: (
        <article className="reading-slide">
          <h2>Which gate fits the alarm?</h2>
          <p>A is 1 when the door is open. B is 1 when the window is open.</p>
          <ol>
            <li>Which gate sounds the alarm if either or both are open?</li>
            <li>Which gate would sound it if exactly one is open?</li>
            <li>Draw both symbols. Write the two output columns for 00, 01, 10 and 11.</li>
          </ol>
          <p className="reading-note">Homework 15 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Revisit visual recognition without printed gate names.",
      prompt: "Have students explain the difference between gates 1 and 4.",
      source: "Coursebook, printed p. 70.",
      reference: "Textbook p. 70",
      content: (
        <article className="reading-slide">
          <h2>Can you identify these symbols?</h2>
          <p>Name each gate. Which symbols invert a result?</p>
          <Symbols quiz />
          <Reveal id="symbols" visible={revealed.has("symbols")} onToggle={toggleReveal} label="gate names">
            <p>1. NOR&emsp; 2. XOR&emsp; 3. NOT&emsp; 4. NAND</p>
            <p>The small circles on 1, 3 and 4 indicate inversion. The extra curve on 2 identifies XOR.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Preview the intermediate columns used in Lesson 16.",
      prompt: "Ask why the final result is 0 for 101 even though both branches produce 1.",
      source: "Adapted from 9618/12 O/N 2024 · Q1(a).",
      reference: "Adapted from 9618/12 O/N 2024 · Q1(a)",
      content: (
        <article className="reading-slide">
          <h2>Trace a three-input expression</h2>
          <p className="reading-question">Complete the X column for ABC from 000 to 111. <strong>[2]</strong></p>
          <p><strong>X = (A XOR B) NAND (A AND (B XOR C))</strong></p>
          <p>Use P = A XOR B, Q = B XOR C and R = A AND Q. Then evaluate P NAND R.</p>
          <Reveal id="trace" visible={revealed.has("trace")} onToggle={toggleReveal}>
            <MarkPoints>
              <li>For 101, P = 1, Q = 1 and R = 1. Only this row has two 1s entering NAND.</li>
              <li>The X column in row order is <strong>1, 1, 1, 1, 1, 0, 1, 1</strong>.</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Check whether moving an inverter changes a function.",
      prompt: "Ask students to draw both circuits and find a second counterexample, 10.",
      source: "Coursebook Task 4.03 and Extension Question 4.01, printed p.71.",
      reference: "Textbook p. 71",
      content: (
        <article className="reading-slide">
          <h2>Where does the inversion go?</h2>
          <p>A student draws two circuits. One inverts the AND output. The other inverts A before the AND gate.</p>
          <ol>
            <li>X = NOT (A AND B)</li>
            <li>Y = (NOT A) AND B</li>
          </ol>
          <p>Are the outputs always equal? Find one row that tests the claim.</p>
          <Reveal id="inversion" visible={revealed.has("inversion")} onToggle={toggleReveal} label="a counterexample">
            <p>Try 00. X = NOT 0 = <strong>1</strong>. Y = 1 AND 0 = <strong>0</strong>. Only the first circuit is equivalent to NAND.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = <HomeworkSheet lessonNumber="15" title="Logic Gates, Symbols, Functions & Truth Tables" marks={30} minutes={45} syllabusLabel="SYLLABUS 3.2 · p.18" sourceLabel="TEXTBOOK CH.4 · pp.66-71 + PAPER 1" instructions="Use input rows in binary order. State gate functions with exact conditions such as both, at least one, neither or different. Past-paper prompts are concise adaptations with original references." sections={homeworkSections}
    challenge={{ id: "l15-challenge", prompt: <p><Mark>CHALLENGE</Mark> Can every output of AND, OR and XOR be inverted using only an output bubble? Name the resulting gates where the syllabus provides one.</p>, answer: (
      <MarkPoints>
        <li>Yes: inversion complements every output.</li>
        <li>AND + NOT gives NAND</li>
        <li>OR + NOT gives NOR.</li>
        <li>An inverted XOR is XNOR, but XNOR is not one of the six gates required by this syllabus section.</li>
      </MarkPoints>
    ) }}
  />;

  return <LessonShell lessonNumber="15" minimal defaultCoreOnly
    textbookHref="../textbook/lesson-15/" textbookLabel="Coursebook reading · pp.66–71"
    chapterNoteHref="../notes/chapters/#as-3" chapterNoteLabel="Chapter 3 ZNotes"
    courseMapHref="../#as-3" slides={slides} homework={homework}
    sourceSummary="Official 2027–2029 syllabus 3.2 p.18 · Coursebook Chapter 4, printed pp.66–71 · Chapter 3 ZNotes · 2024 Paper 1 questions and mark schemes."
    sourceDetail="Practice adapts 9618/12 M/J 2024 Q1(a) and 9618/12 O/N 2024 Q1(a). For NAND, follow Figure 4.02 on p.70. The text on p.71 should say AND followed by NOT." />;
}
