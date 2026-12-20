"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, Listing, Sequence, StepControls } from "../_components/software-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "./visuals.css";

function RunTranslation() {
  const [mode, setMode] = useState(0);
  const [fixed, setFixed] = useState(0);
  const [step, setStep] = useState(0);
  const lines = ['OUTPUT "Ready"', "x ← 3", fixed ? "OUTPUT x" : "OUTPUT )"];
  const passes = mode ? 2 : 3;
  const done = step === passes;
  const error = !fixed && (mode ? step >= 1 : done);
  const output = mode ? (done ? "Ready, 3" : "—") : (!step ? "—" : done && fixed ? "Ready, 3" : "Ready");
  const status = error ? "Syntax error on line 3. Execution stops." :
    mode ? ["Check the complete program first.", "Translation succeeded. The executable is ready.", "The executable has run."][step] :
    ["Start with line 1.", "Line 1 ran. Now assign x.", "x is 3. Check line 3 next.", "All three statements ran."][step];
  return (
    <>
      <div className="tr27-choices">
        <Choices label="Translation model" options={["Interpreter", "Compiler"]} selected={mode} onChange={i => { setMode(i); setStep(0); }} />
        <Choices label="Program version" options={["With error", "Fixed"]} selected={fixed} onChange={i => { setFixed(i); setStep(0); }} />
      </div>
      <div className="sw-grid">
        <Listing lines={lines} active={error ? 2 : mode || done ? undefined : step} />
        <div aria-live="polite">
          <p>Output <strong>{output}</strong></p>
          <p>{error && mode ? "Syntax error on line 3. No executable is produced." : status}</p>
        </div>
      </div>
      <StepControls label={mode ? step ? "Run" : "Compile" : "Step"} steps={mode && !fixed ? 2 : passes + 1} current={step} setCurrent={setStep} />
    </>
  );
}

function JavaPlatforms() {
  const [platform, setPlatform] = useState(0);
  const targets = ["Windows", "Linux", "macOS"];
  return (
    <>
      <Choices label="Run the program on" options={targets} selected={platform} onChange={setPlatform} />
      <Sequence items={[["Java source", <code key="java">Menu.java</code>], ["Compiled bytecode", <code key="class">Menu.class</code>], ["Execution", "JVM for " + targets[platform]]]} />
      <p aria-live="polite">The <b>same bytecode</b> runs on {targets[platform]} because its <strong>Java Virtual Machine (JVM)</strong> can interpret the instructions for that platform.</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Three translators", subtitle: "Describe the input, process and output of each translator", marks: 10,
    questions: [
      { id: "l27-1", marks: 3, lines: 3, prompt: <><b>Describe the purpose of an assembler.</b></>, answer: (
        <MarkPoints note="Any 3 points">
          <li>An assembler translates a program written in assembly language into machine/object code.</li>
          <li>Mnemonic opcodes are replaced by binary opcodes and symbolic labels/addresses are resolved.</li>
          <li>There is generally a one-to-one relationship between assembly instructions and machine instructions.</li>
        </MarkPoints>
      ) },
      { id: "l27-2", marks: 4, lines: 4, prompt: <><b>Describe how a compiler translates a high-level-language program.</b></>, answer: (
        <MarkPoints>
          <li>It analyses/translates the complete source program.</li>
          <li>It reports translation errors.</li>
          <li>A fatal syntax error prevents a successful build.</li>
          <li>If translation succeeds, object code is produced and can be linked with required library code to form an executable.</li>
        </MarkPoints>
      ) },
      { id: "l27-3", marks: 3, lines: 3, prompt: <><b>Describe how an interpreter processes a program containing an error.</b></>, answer: (
        <MarkPoints note="Any 3 points">
          <li>It translates and executes one statement at a time.</li>
          <li>At the erroneous statement it stops and reports the error.</li>
          <li>The programmer can correct it immediately and continue/restart</li>
          <li>No standalone executable is produced.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Choose and combine", subtitle: "Use development, distribution and Java clues", marks: 10,
    questions: [
      { id: "l27-4", marks: 4, lines: 4, prompt: <><b>Justify using an interpreter while an unfinished program is being developed.</b></>, answer: (
        <MarkPoints note="Any 4 points">
          <li>An interpreter can run a partially completed section</li>
          <li>Reports an error when its statement is reached</li>
          <li>Allows immediate/real-time correction</li>
          <li>Can continue from that point</li>
          <li>Avoids waiting for the whole source program to compile after every small change.</li>
        </MarkPoints>
      ) },
      { id: "l27-5", marks: 3, lines: 3, prompt: <><b>Give three reasons to compile a completed, tested program before distribution.</b></>, answer: (
        <MarkPoints note="Any 3 points">
          <li>A native executable typically runs faster than repeated interpretation of the same source</li>
          <li>Users do not need the source code</li>
          <li>Users do not need the compiler at runtime</li>
          <li>The programmer&apos;s source is less exposed</li>
          <li>Repeated runs do not translate the source again.</li>
        </MarkPoints>
      ) },
      { id: "l27-6", marks: 3, lines: 3, prompt: <><b>Explain how Java uses both compilation and a virtual machine.</b></>, answer: (
        <MarkPoints>
          <li>Java source is compiled into platform-independent Java bytecode.</li>
          <li>A Java Virtual Machine designed for the host platform loads and executes/translates that bytecode.</li>
          <li>Therefore the same bytecode can run on different systems that have a compatible JVM.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Recent compiler/interpreter forms and mark-scheme language", marks: 10,
    questions: [
      { id: "l27-7", marks: 4, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Complete the description.</b><p>A successful native build produces ______ that runs without the ______. An interpreter reaches an erroneous line, then ______; the programmer can correct it ______.</p><p className="question-source">Adapted from 9618/13 M/J 2025 Q3(a)</p></>, answer: (
        <MarkPoints note="In order · 1 mark per blank">
          <li>An executable file</li>
          <li>Source code</li>
          <li>Stops</li>
          <li>Immediately</li>
        </MarkPoints>
      ) },
      { id: "l27-8", marks: 4, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain how a programmer can first use an interpreter and then a compiler during development.</b><p className="question-source">Adapted from 9618/12 O/N 2025 Q10(a)</p></>, answer: (
        <MarkPoints note="Max 2 per translator">
          <li><strong>Interpreter:</strong> use while writing to test/debug incomplete code because errors are identified one at a time and can be corrected immediately.</li>
          <li><strong>Compiler:</strong> use after completion to create an executable for repeated use/distribution, without exposing the source.</li>
        </MarkPoints>
      ) },
      { id: "l27-9", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>State two disadvantages of a compiler compared with an interpreter during program development.</b><p className="question-source">Adapted from 9618/13 O/N 2025 Q8(a)</p></>, answer: (
        <MarkPoints note="Any two">
          <li>a large program takes time to compile</li>
          <li>It must be recompiled after changes</li>
          <li>It cannot run while errors remain</li>
          <li>Errors cannot be corrected in real time</li>
          <li>One error may trigger misleading further errors</li>
          <li>Partial code is harder to test.</li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson27Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Compare when translation and execution occur.",
      prompt: "Invite a prediction. Return to it with the two teaching models on slide 5.",
      source: "Cambridge 9618 syllabus 2027–2029, section 5.2, p.23. Coursebook pp.127–129.",
      reference: "Textbook pp. 127–129",
      content: (
        <article className="reading-slide reading-cover sw-cover-tall">
          <h1>Language translators</h1>
          <p>The menu program has a mistake on line 3. Will line 1 still display a message?</p>
          <SyllabusExtract lesson="27" width={735} height={693} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Connect a translator to Chapter 4 assembly language.",
      prompt: "Ask why the programmer uses a label. The numbers show fields rather than an invented binary opcode.",
      source: "Coursebook Chapter 8, pp. 127–128 · §8.05.",
      reference: "Textbook pp. 127–128 · §8.05",
      content: (
        <article className="reading-slide">
          <h2>What does an assembler translate?</h2>
          <p>The CPU executes <b>machine code</b>. An <strong>assembler</strong> translates instructions written in assembly language into machine code.</p>
          <Sequence items={[["Assembly language", <code key="asm">LDD Total</code>], ["Assembler", "Looks up LDD and the address of Total"], ["Machine instruction", "Binary opcode and operand"]]} />
          <p>If <code>Total</code> is at address 80, the operand encodes <b>80</b>. The CPU reads the value stored there when it executes the instruction.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Separate building a program from running the result.",
      prompt: "Draw a line between building and running. Mention that a linker may combine object code and libraries into an executable.",
      source: "Coursebook Chapter 8, p. 128.",
      reference: "Textbook p. 128",
      content: (
        <article className="reading-slide">
          <h2>When does a compiler run?</h2>
          <p>A <strong>compiler</strong> translates a high-level source program before it is run. In this example we build a native executable.</p>
          <Sequence items={[["Source code", "The programmer writes the program."], ["Build", "Compile the program and link any required code."], ["Executable", "Run it again without translating the source again."]]} />
          <p>If a syntax error prevents compilation, the programmer corrects the source and rebuilds it.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Describe interleaved translation and execution in the examination model.",
      prompt: "Use the word reached. A statement may be inside a branch that is never followed.",
      source: "Coursebook Chapter 8, p. 128.",
      reference: "Textbook p. 128",
      content: (
        <article className="reading-slide reading-compact">
          <h2>When does an interpreter run?</h2>
          <p>In the exam model, an <strong>interpreter</strong> translates and executes one statement at a time.</p>
          <dl className="reading-list sw-notes">
            <div><dt>Next statement</dt><dd>Translate it and carry out its action immediately.</dd></div>
            <div><dt>Error encountered</dt><dd>Stop at the faulty statement and report the problem. The programmer can correct it straight away.</dd></div>
            <div><dt>Run again</dt><dd>The interpreter is needed again. Repeated translation can make execution slower.</dd></div>
          </dl>
          <p className="reading-note">An interpreter can run a working section while the rest is unfinished.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Compare observable output for the same syntax error.",
      prompt: "Step three times, then select Compiler and compile. Repeat with Fixed. These are simplified models, not actual Python behaviour.",
      source: "Cambridge 9618 syllabus 5.2 · Classroom model.",
      reference: "Classroom model",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Will the word Ready appear?</h2>
          <RunTranslation />
          <p className="reading-note">This pseudocode illustrates the two exam models. Some real interpreters check syntax before executing any lines.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 22", core: true,
      focus: "Justify a tool at each stage of development.",
      prompt: "Use a language with both tools. Ask students to connect each feature to a development or distribution benefit.",
      source: "Adapted from 9618/12 O/N 2025 · Q10(a). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/12 O/N 2025 · Q10(a)",
      content: (
        <article className="reading-slide">
          <h2>Which translator fits each stage?</h2>
          <p className="reading-question">A developer can use an interpreter and a compiler for the same language. Explain when and why each might be used. <strong>[4]</strong></p>
          <Reveal id="stage" visible={revealed.has("stage")} onToggle={toggleReveal} label="sample response">
            <dl className="reading-list sw-notes">
              <div><dt>Interpreter [2]</dt><dd>During development, test a working section before the whole program is complete. An error can be corrected as soon as it is reached.</dd></div>
              <div><dt>Compiler [2]</dt><dd>For distribution, build an executable so users can run the program repeatedly without the source code or repeated translation.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 27", core: true,
      focus: "Distinguish the portable bytecode from the platform-specific virtual machine.",
      prompt: "Select two systems and ask which file stays the same. Assume each has a compatible JVM and all required libraries.",
      source: "Coursebook Chapter 8, p. 129 · Hybrid translation.",
      reference: "Textbook p. 129 · Hybrid translation",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why does Java use both ideas?</h2>
          <p>A Java <b>compiler</b> converts a console program into <strong>bytecode</strong>, an intermediate form for a virtual machine.</p>
          <JavaPlatforms />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Apply portability to a second computer.",
      prompt: "Ask students to rule out running bytecode directly on the CPU. Assume the program uses only standard Java libraries.",
      source: "Coursebook Chapter 8, p. 129 · Original practice.",
      reference: "Textbook p. 129 · Original practice",
      content: (
        <article className="reading-slide">
          <h2>What changes on a different computer?</h2>
          <p>A student compiles a Java program at school. They take only the resulting class file to a different operating system at home.</p>
          <p className="reading-question">The home computer has no Java runtime. What is missing, and must the source be recompiled?</p>
          <Reveal id="portable" visible={revealed.has("portable")} onToggle={toggleReveal} label="answer">
            <p>Install a compatible Java runtime containing a <strong>JVM for the home platform</strong>. The JVM can execute the existing bytecode, so the source does not need recompiling.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Retrieve the outputs of compilation and the response to an error.",
      prompt: "Ask for one term for each numbered gap before showing the answers.",
      source: "Adapted from 9618/13 M/J 2025 · Q3(a). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/13 M/J 2025 · Q3(a)",
      content: (
        <article className="reading-slide">
          <h2>Can you supply all four terms?</h2>
          <p>A successful native build produces <b>(1) _____</b> that can run without the programmer’s <b>(2) _____</b>.</p>
          <p className="reading-question">An interpreter reaches an invalid statement and <b>(3) _____</b>. The programmer can correct the fault <b>(4) _____</b>. <strong>[4]</strong></p>
          <Reveal id="terms" visible={revealed.has("terms")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> An executable file. <b>2</b> Source code. <b>3</b> Stops. <b>4</b> Immediately.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve each term with a reason.",
      prompt: "Ask for the translator and name its input or output as evidence.",
      source: "Cambridge 9618 syllabus 5.2 · Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which translator am I?</h2>
          <ol>
            <li>I replace assembly mnemonics with binary opcodes.</li>
            <li>I translate each statement as it is executed in the exam model.</li>
            <li>I turn Java source into bytecode.</li>
            <li>I execute that bytecode on a particular platform.</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> Assembler. <b>2</b> Interpreter. <b>3</b> Java compiler. <b>4</b> Java Virtual Machine.</p>
          </Reveal>
          <p className="reading-note">Homework 27 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Distinguish time to build from time to run.",
      prompt: "Allow any two valid disadvantages during development.",
      source: "Adapted from 9618/13 O/N 2025 · Q8(a). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/13 O/N 2025 · Q8(a)",
      content: (
        <article className="reading-slide">
          <h2>Why might a compiler slow development?</h2>
          <p className="reading-question">State two drawbacks of using a compiler instead of an interpreter while developing a program. <strong>[2]</strong></p>
          <Reveal id="drawbacks" visible={revealed.has("drawbacks")} onToggle={toggleReveal} label="two possible points">
            <ol><li>Compiling a large program after changes can take time.</li><li>An error elsewhere in the source can prevent a working section being run and tested.</li></ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Connect translators to a logic error in the next lesson.",
      prompt: "Ask students to compute the expected value before running the code mentally.",
      source: "Cambridge 9618 syllabus 5.2 · Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide">
          <h2>Does translation guarantee correct results?</h2>
          <div className="sw-grid">
            <Listing lines={["price ← 4", "quantity ← 3", "cost ← price + quantity", "OUTPUT cost"]} />
            <p>Three meals cost $4 each. The program translates successfully. Which line is wrong?</p>
          </div>
          <Reveal id="logic" visible={revealed.has("logic")} onToggle={toggleReveal} label="answer">
            <p>Line 3 should multiply. It calculates 7 instead of 12. Both operations are syntactically valid, so testing is needed to find the logic error.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Enrich the exam model without replacing it.",
      prompt: "Return to the core account of compilation to bytecode and execution by the JVM.",
      source: "Additional context on JVM implementation. JIT compilation is outside section 5.2.",
      beyondSyllabus: true,
      reference: "Implementation detail",
      content: (
        <article className="reading-slide">
          <h2>Can a JVM compile while a program runs?</h2>
          <p>A JVM can interpret bytecode. It can also use a <b>just-in-time (JIT) compiler</b> to convert frequently executed bytecode into native machine code while the program runs.</p>
          <p>Later calls can reuse that machine code on this computer.</p>
          <p className="reading-note">For the core Java question, explain the portable bytecode and the compatible JVM.</p>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="27"
      title="Assemblers, Compilers, Interpreters and Java"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 5.2"
      sourceLabel="TEXTBOOK CH.8 · pp.127-129 + PAPER 1"
      instructions="Compare translators against the same criterion and develop every choice with a reason. Past-paper prompts are concise adaptations checked against the published 2025 mark schemes."
      sections={homeworkSections}
      challenge={{
        id: "l27-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> A team develops one Java application for three operating systems. Explain why bytecode improves portability but does not remove the need for platform-specific system software.</p>,
        answer: (
          <MarkPoints>
            <li>The Java compiler produces the same platform-independent bytecode for distribution.</li>
            <li>Each operating system/processor combination still needs its own compatible JVM.</li>
            <li>That JVM is platform-specific software that translates or executes the bytecode using the host system&apos;s services and instructions.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="27" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-5"
      textbookHref="../textbook/lesson-27/" textbookLabel="Textbook pp.127–129"
      chapterNoteHref="../notes/chapters/#as-5" chapterNoteLabel="Chapter 5 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 5.2 p.23 · Coursebook Chapter 8 pp.127–129 · Chapter 5 ZNotes · 2025 Paper 1 and published mark schemes."
      sourceDetail="Practice adapts 9618/13 M/J 2025 Q3(a), 9618/12 O/N 2025 Q10(a) and 9618/13 O/N 2025 Q8(a). The interpreter simulation uses the syllabus model."
    />
  );
}
