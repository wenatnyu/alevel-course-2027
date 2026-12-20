"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { CycleTrace, InterruptTrace } from "../_components/cpu-diagrams";
import "../_components/reading.css";
import "../_components/cpu-diagrams.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Fetch, decode and execute", subtitle: "Keep addresses separate from memory contents", marks: 10,
    questions: [
      { id: "l19-1", marks: 4, lines: 4, prompt: <><b>Put these fetch transfers in order and explain each one.</b><p>CIR ← [MDR] · MDR ← [[MAR]] · MAR ← [PC] · PC ← [PC] + 1</p></>, answer: (
        <MarkPoints>
          <li><b>MAR ← [PC]</b> copies the address of the next instruction. <em>[1]</em></li>
          <li><b>MDR ← [[MAR]]</b> fetches the contents at that address. <em>[1]</em></li>
          <li><b>PC ← [PC] + 1</b> prepares the next sequential address. This can happen during the fetch. <em>[1]</em></li>
          <li><b>CIR ← [MDR]</b> copies the fetched instruction for decoding. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l19-2", marks: 6, lines: 5, prompt: <><b>Describe a complete fetch-decode-execute cycle after the instruction reaches CIR.</b></>, answer: (
        <MarkPoints note="Any six developed points">
          <li>The CU decodes the opcode and identifies any operand/address</li>
          <li>It sends control signals</li>
          <li>Required data may be fetched into a register</li>
          <li>The ALU or another component performs the operation</li>
          <li>a result may be stored in ACC/memory and flags updated</li>
          <li>The next cycle begins using PC unless a jump/interrupt changes it.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Register transfer notation", subtitle: "Square brackets mean contents", marks: 10,
    questions: [
      { id: "l19-3", marks: 4, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Write the fetch stage using register transfer notation.</b><p className="question-source">Adapted from 9618/13 M/J 2025 Q2(a)(ii)</p></>, answer: (
        <MarkPoints>
          <li><strong>MAR ← [PC]</strong></li>
          <li><strong>PC ← [PC] + 1</strong></li>
          <li><strong>MDR ← [[MAR]]</strong></li>
          <li><strong>CIR ← [MDR]</strong>, with the transfers in a valid fetch order.</li>
        </MarkPoints>
      ) },
      { id: "l19-4", marks: 6, lines: 5, prompt: <><b>Interpret each item in MDR ← [[MAR]].</b><p>Explain MDR, MAR, [MAR], [[MAR]], and the arrow; then state whether the transfer is a read or write.</p></>, answer: (
        <MarkPoints>
          <li>MDR is the destination register <em>[1]</em></li>
          <li>MAR holds an address <em>[1]</em></li>
          <li>[MAR] means the contents of MAR—the address <em>[1]</em></li>
          <li>[[MAR]] means the contents of the memory location at that address <em>[1]</em></li>
          <li>← means the value on the right is copied to the left <em>[1]</em></li>
          <li>This is a <b>memory read</b>. <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Interrupt handling", subtitle: "Detection, priority, state, ISR and return", marks: 10,
    questions: [
      { id: "l19-5", marks: 4, lines: 5, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain how an input-device interrupt is detected and handled.</b><p className="question-source">Adapted from 9618/12 M/J 2025 Q1(c)</p></>, answer: (
        <MarkPoints note="Any four">
          <li>At the start/end of an F-E cycle, pending interrupts and their priority are checked.</li>
          <li>For a sufficiently high-priority interrupt, register contents are saved on the stack and the relevant ISR is called.</li>
          <li>After it finishes, further higher-priority interrupts are checked</li>
          <li>Otherwise state is restored and the next F-E cycle continues.</li>
        </MarkPoints>
      ) },
      { id: "l19-6", marks: 2, lines: 3, prompt: <><b>Give two different causes of interrupts.</b></>, answer: (
        <MarkPoints note="Any two causes">
          <li>Input ready or an I/O request</li>
          <li>A timer signal</li>
          <li>User interaction</li>
          <li>A hardware fault</li>
          <li>A run-time error or out-of-bounds access</li>
        </MarkPoints>
      ) },
      { id: "l19-7", marks: 4, lines: 4, prompt: <><b>Explain why processor state is saved before an ISR and restored afterwards.</b></>, answer: (
        <MarkPoints note="4 linked points">
          <li>The interrupted program has partially completed work</li>
          <li>Registers contain its current values/next address.</li>
          <li>Saving prevents the ISR overwriting that context.</li>
          <li>Restoring returns those values and PC, allowing execution to resume correctly rather than restart or continue from the wrong place.</li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson19Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect the normal instruction cycle to the point at which the CPU can handle a request.",
      prompt: "Ask students to predict whether the CPU should abandon an unfinished addition.",
      source: "Cambridge syllabus 4.1, p.19. Coursebook 5.06–5.08, pp.87–90.",
      reference: "Textbook pp. 87–90",
      content: (
        <article className="reading-slide reading-cover reading-compact">
          <h1>The fetch–execute cycle and interrupts</h1>
          <p>If a key is pressed during an instruction, when can the CPU respond?</p>
          <SyllabusExtract lesson="19" width={1467} height={489} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Place decode inside the cycle and locate the interrupt check.",
      prompt: "Ask which stage identifies an addition and which stage performs it. Refer to the decision after execute in Figure 5.03.",
      source: "Coursebook, printed pp. 87–88.",
      reference: "Textbook pp. 87–88",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What happens in one cycle?</h2>
          <p>The <strong>fetch–execute cycle</strong> includes a decode stage. The CPU repeats the cycle while a program runs.</p>
          <dl className="reading-list">
            <div><dt>Fetch</dt><dd>Use the address in PC to read the next instruction into CIR via MAR and MDR.</dd></div>
            <div><dt>Decode</dt><dd>The control unit interprets the operation code and identifies any operand it needs.</dd></div>
            <div><dt>Execute</dt><dd>The CU sends control signals. The CPU performs the operation and stores any result.</dd></div>
          </dl>
          <p className="reading-note">At the end of the instruction, the CPU checks for pending interrupts.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 10", core: true,
      focus: "Distinguish a register, its contents and the memory contents at that address.",
      prompt: "Read nested brackets from the inside out. Ask what MDR would receive if the outer brackets were removed.",
      source: "Coursebook, printed p. 88.",
      reference: "Textbook p. 88",
      content: (
        <article className="reading-slide">
          <h2>Read register transfer notation</h2>
          <p>In <strong>MAR ← [PC]</strong>, the CPU copies the contents of PC into MAR. The original value stays in PC.</p>
          <dl className="reading-list">
            <div><dt>MAR</dt><dd>The register on the left receives the value.</dd></div>
            <div><dt>[MAR]</dt><dd>The contents of MAR, such as the address 240.</dd></div>
            <div><dt>[[MAR]]</dt><dd>The contents of memory at that address, such as the instruction ADD 80.</dd></div>
          </dl>
          <p>So <strong className="reading-second">MDR ← [[MAR]]</strong> reads the instruction at 240 into MDR.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Model the four register transfers and explain their ordering.",
      prompt: "Point out that the CU issues a read signal and MAR supplies the address. Ask why the fetched word has not yet been executed.",
      source: "Coursebook, printed pp. 87–88.",
      reference: "Textbook pp. 87–88",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Four transfers fetch the instruction</h2>
          <p>The CPU begins with PC = 240. The instruction at 240 is ADD 80.</p>
          <ol>
            <li><strong>MAR ← [PC]</strong> copies 240 into MAR.</li>
            <li><strong>MDR ← [[MAR]]</strong> reads ADD 80 over the data bus.</li>
            <li><strong>PC ← [PC] + 1</strong> advances the next address to 241.</li>
            <li><strong>CIR ← [MDR]</strong> copies ADD 80 into CIR for decoding.</li>
          </ol>
          <p className="reading-note">The read and increment can happen together. MAR already holds 240, so changing PC does not change the read address.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Follow the fetch, decode and execution of ADD 80 using one memory image.",
      prompt: "Pause before each click and predict the changed register. The first read returns ADD 80. The second returns 7. Check that CIR keeps its instruction.",
      source: "Coursebook 5.06–5.07, pp.87–88. Direct ADD example from the Cambridge instruction set on p.21.",
      reference: "Textbook pp. 87–88",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Trace one complete instruction</h2>
          <p><strong>ADD 80</strong> adds the contents of location 80 to ACC. Step through the cycle and look for two separate memory reads.</p>
          <CycleTrace />
          <p className="reading-note">A semicolon in register transfer notation groups simultaneous transfers. A dash means the previous value is irrelevant.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Consolidate instruction fetch and operand read as two uses of the same memory mechanism.",
      prompt: "Ask why ACC becomes 10 instead of 83. For this instruction, 80 is the address where the operand is stored.",
      source: "Coursebook 5.06–5.07. ADD address as defined on syllabus p.21.",
      reference: "Textbook pp. 87–88",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why were there two memory reads?</h2>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Register</th><th scope="col">Fetch instruction</th><th scope="col">Read operand</th></tr></thead>
            <tbody>
              <tr><th scope="row">MAR</th><td>240, from PC</td><td>80, from the instruction</td></tr>
              <tr><th scope="row">MDR</th><td>ADD 80</td><td>7</td></tr>
              <tr><th scope="row">Destination</th><td>CIR holds ADD 80.</td><td>The ALU uses 7 to update ACC.</td></tr>
            </tbody>
          </table>
          <p>Both reads use <strong>MDR ← [[MAR]]</strong>. The address determines what comes back.</p>
          <p className="reading-note">After the addition, ACC = 3 + 7 = 10. PC already holds 241.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Give normal I/O, timer and fault examples and distinguish arrival from detection.",
      prompt: "Ask how the CPU can keep working instead of repeatedly checking a slow printer. Explain that requests can arrive before the boundary.",
      source: "Coursebook, printed pp. 88–89.",
      reference: "Textbook pp. 88–89",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why interrupt the program?</h2>
          <p>An <strong>interrupt</strong> is a signal or event requesting processor attention. Devices can signal when they need service, freeing the CPU to do other work.</p>
          <dl className="reading-list">
            <div><dt>Input or output</dt><dd>A keyboard has a character ready, or a printer has finished a job.</dd></div>
            <div><dt>Timer</dt><dd>A time slice ends. The operating system may schedule another task.</dd></div>
            <div><dt>Fault</dt><dd>A hardware failure or program error may require an error handler.</dd></div>
          </dl>
          <p className="reading-note">In this model the CPU checks pending requests and their priority between instructions. A lower-priority request may wait.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Show how preserving and restoring context enables the interrupted program to continue.",
      prompt: "Compare the live and saved ACC during service. Ask why returning with 65 in ACC would damage the original calculation. The ISR addresses are illustrative.",
      source: "Coursebook 5.08, pp.88–89. Original trace of a keyboard ISR.",
      reference: "Textbook pp. 88–89",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does the program resume?</h2>
          <p>An <strong>interrupt service routine (ISR)</strong> handles a particular event. Follow a keyboard request just after the addition.</p>
          <InterruptTrace />
          <p className="reading-note">The stack keeps the interrupted program’s register values safe while the ISR uses the CPU.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Turn the interrupt demonstration into a linked exam answer.",
      prompt: "Ask students to mark where detection occurs, why state is saved and how the CPU returns to the right instruction.",
      source: "Adapted from 9618/12 M/J 2025 · Q1(c).",
      reference: "Adapted from 9618/12 M/J 2025 · Q1(c)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>An input device requests attention</h2>
          <p className="reading-question"><b>Explain</b> how the processor detects and handles an input-device interrupt. <strong>[4]</strong></p>
          <Reveal id="interrupt" visible={revealed.has("interrupt")} onToggle={toggleReveal}>
            <ol>
              <li>At the end of the current instruction, check pending requests and their priority.</li>
              <li>If the request has sufficient priority, save PC and the other required registers on the stack.</li>
              <li>Load the address of the relevant ISR into PC and run the routine.</li>
              <li>Check for further higher-priority requests. When clear, restore the saved state and resume the program.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Join the fetch and interrupt sequences in one final retrieval task.",
      prompt: "Expect PC = 241 after fetch, priority check at the boundary, restoration of PC, ACC = 10 and other state, then a fetch at 241.",
      source: "Coursebook, printed pp. 87–89.",
      reference: "Textbook pp. 87–89",
      content: (
        <article className="reading-slide">
          <h2>Where does execution continue?</h2>
          <p>The CPU has just finished ADD 80 at address 240. ACC is 10. A keyboard request is waiting.</p>
          <ol>
            <li>What does PC hold, and when did it change?</li>
            <li>What must the CPU check before accepting the request?</li>
            <li>The ISR uses ACC to hold 65. What must be saved and restored?</li>
            <li>Which instruction address will the CPU fetch after it returns?</li>
          </ol>
          <p className="reading-note">Homework 19 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "6 min", core: false,
      focus: "Reproduce the register transfer sequence unaided.",
      prompt: "Check for the double brackets on the memory read and the single pair on a register copy.",
      source: "Adapted from 9618/13 M/J 2025 · Q2(a)(ii).",
      reference: "Adapted from 9618/13 M/J 2025 · Q2(a)(ii)",
      content: (
        <article className="reading-slide">
          <h2>Write the fetch sequence</h2>
          <p className="reading-question">Use <b>register transfer notation</b> to describe the complete fetch stage. <strong>[4]</strong></p>
          <p className="reading-note">Write each destination on the left. Check every pair of brackets.</p>
          <Reveal id="fetch" visible={revealed.has("fetch")} onToggle={toggleReveal}>
            <ol>
              <li>MAR ← [PC]</li>
              <li>MDR ← [[MAR]]</li>
              <li>PC ← [PC] + 1</li>
              <li>CIR ← [MDR]</li>
            </ol>
            <p className="reading-note">The middle transfers can share a clock cycle. The read uses the address already in MAR.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Diagnose confusion about the outer pair of brackets.",
      prompt: "Ask which transfer uses the address bus, data bus and a memory read command. Treat the first line as a notation exercise.",
      source: "Original notation exercise based on Coursebook 5.07 and exam-style question 3 on p.90.",
      reference: "Textbook pp. 88–90",
      content: (
        <article className="reading-slide">
          <h2>What do the brackets change?</h2>
          <p>Suppose MAR holds 80 and memory location 80 contains 7. Predict MDR after each transfer.</p>
          <ol>
            <li>MDR ← [MAR]</li>
            <li>MDR ← [[MAR]]</li>
          </ol>
          <Reveal id="brackets" visible={revealed.has("brackets")} onToggle={toggleReveal} label="values">
            <p>The first transfer copies the <strong>address 80</strong> from a register. The second reads the <strong className="reading-second">value 7</strong> from memory.</p>
            <p className="reading-note">Only the second transfer requires an external memory read.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Apply priority and pending requests to an explicit ordering.",
      prompt: "Ask what changes if the priority order is reversed. These priorities are assumptions for the exercise.",
      source: "Original priority exercise based on Coursebook 5.08.",
      reference: "Textbook pp. 88–89",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which request comes first?</h2>
          <p>A printer reports that it has finished. A timer also signals. Assume both interrupts are enabled, the timer has higher priority and both outrank the running task.</p>
          <ol>
            <li>When are the requests checked?</li>
            <li>Which routine runs first? What happens to the other request?</li>
            <li>How does the original task recover its next address?</li>
          </ol>
          <Reveal id="priority" visible={revealed.has("priority")} onToggle={toggleReveal} label="sequence">
            <p>At the instruction boundary the CPU saves the task’s state and services the timer first. The printer request stays pending until it can be handled. Restoring the saved PC returns execution to the next instruction.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = <HomeworkSheet lessonNumber="19" title="Fetch-Execute Cycle, RTN and Interrupts" marks={30} minutes={45} syllabusLabel="SYLLABUS 4.1 · p.19" sourceLabel="TEXTBOOK CH.5 · PRINTED pp.87-90 / PDF pp.94-97 + PAPER 1" instructions="Use square brackets consistently in register transfer notation. For an interrupt answer, write a sequence from cycle-boundary detection through saved state and ISR to restoration and resumption. Past-paper prompts are concise adaptations with original references." sections={homeworkSections}
    challenge={{ id: "l19-challenge", prompt: <p><Mark>CHALLENGE</Mark> Explain why MDR ← [[MAR]] and PC ← [PC] + 1 can occur together without either transfer using the wrong address.</p>, answer: (
      <MarkPoints>
        <li>MAR already contains the address of the instruction being fetched.</li>
        <li>The memory read uses MAR, while the increment changes PC to prepare the next sequential address.</li>
        <li>They use different source/destination registers.</li>
      </MarkPoints>
    ) }}
  />;

  return <LessonShell lessonNumber="19" minimal defaultCoreOnly
    textbookHref="../textbook/lesson-19/" textbookLabel="Coursebook reading · pp.87–90"
    chapterNoteHref="../notes/chapters/#as-4" chapterNoteLabel="Chapter 4 ZNotes"
    courseMapHref="../#as-4" slides={slides} homework={homework}
    sourceSummary="Official 2027–2029 syllabus 4.1 p.19 · Coursebook Chapter 5, printed pp.87–90 (PDF pp.94–97) · Chapter 4 ZNotes · 2025 Paper 1 questions and mark schemes."
    sourceDetail="Practice adapts 9618/13 M/J 2025 Q2(a)(ii) and 9618/12 M/J 2025 Q1(c). The worked example uses ADD from syllabus p.21. The memory addresses and keyboard interrupt trace are classroom examples." />;
}
