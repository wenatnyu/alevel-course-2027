"use client";

import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { CycleTrace, IndexExample, MemoryRead, ProcessorPaths } from "../_components/cpu-diagrams";
import "../_components/reading.css";
import { PhotoSlide } from "../_components/device-photos";
import "../_components/cpu-diagrams.css";

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Architecture and components", subtitle: "Use stored-program language and state precise roles", marks: 10,
    questions: [
      { id: "l17-1", marks: 4, lines: 4, prompt: <><b>State four features of the basic Von Neumann model.</b></>, answer: (
        <MarkPoints note="Any four, 1 each">
          <li>One processor/CPU</li>
          <li>Processor has direct access to memory</li>
          <li>Instructions and data are stored in the same memory</li>
          <li>a program is stored as instructions</li>
          <li>Instructions are normally executed sequentially unless control flow changes.</li>
        </MarkPoints>
      ) },
      { id: "l17-2", marks: 6, lines: 5, prompt: <><b>Explain the roles of the CU, ALU, system clock and IAS.</b></>, answer: (
        <MarkPoints note="6 linked points">
          <li><b>CU:</b> decodes instructions and sends control signals to coordinate components.</li>
          <li><b>ALU:</b> performs arithmetic and logical operations.</li>
          <li><b>Clock:</b> supplies timing pulses that synchronise processor activity.</li>
          <li><b>IAS:</b> fast, volatile storage holding programs, instructions and data currently in use.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Register roles", subtitle: "Name the register, then say exactly what it holds", marks: 10,
    questions: [
      { id: "l17-3", marks: 7, lines: 5, prompt: <><b>State the role of each register.</b><p>PC · MAR · MDR · CIR · ACC · IX · Status Register</p></>, answer: (
        <MarkPoints>
          <li><b>PC:</b> address of next instruction. <em>[1]</em></li>
          <li><b>MAR:</b> address currently accessed. <em>[1]</em></li>
          <li><b>MDR:</b> data/instruction read from or written to that address. <em>[1]</em></li>
          <li><b>CIR:</b> current instruction being decoded/executed. <em>[1]</em></li>
          <li><b>ACC:</b> value/result used by the ALU. <em>[1]</em></li>
          <li><b>IX:</b> value added to an address for indexed addressing. <em>[1]</em></li>
          <li><b>Status:</b> individual condition flags. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l17-4", marks: 3, lines: 3, prompt: <><b>Distinguish a general-purpose register from a special-purpose register and give one suitable example of each.</b></>, answer: (
        <MarkPoints note="1 mark for the distinction and 1 for each example">
          <li>A general-purpose register can hold working data/results for different operations, for example the <b>ACC in the syllabus instruction model</b>.</li>
          <li>A special-purpose register has a defined control/data-transfer role, for example PC, MAR, MDR, CIR or Status Register.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Recent Cambridge wording, concisely adapted", marks: 10,
    questions: [
      { id: "l17-5", marks: 3, lines: 4, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Correct these three statements.</b><p>PC stores the next instruction. CU sends signals on the data bus. MDR transfers data to the address held in MAR.</p><p className="question-source">Adapted from 9618/12 M/J 2025 Q1(a)</p></>, answer: (
        <MarkPoints>
          <li>PC stores the <b>address</b> of the next instruction. <em>[1]</em></li>
          <li>CU sends control signals on the <b>control bus</b>. <em>[1]</em></li>
          <li>MDR <b>holds</b> data read from, or to be written to, the address held in MAR. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l17-6", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe the Immediate Access Store.</b><p className="question-source">Adapted from 9618/11 O/N 2023 Q5(b)</p></>, answer: (
        <MarkPoints note="Any two valid points">
          <li>It offers fast access.</li>
          <li>It is volatile.</li>
          <li>It holds data, instructions and programs currently in use.</li>
        </MarkPoints>
      ) },
      { id: "l17-7", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe the roles of ACC and CIR.</b><p className="question-source">Adapted from 9618/11 O/N 2025 Q6(a)</p></>, answer: (
        <MarkPoints>
          <li><b>ACC:</b> stores a value before/after an ALU operation. <em>[1]</em></li>
          <li><b>CIR:</b> stores the instruction currently being decoded/executed. <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l17-8", marks: 3, lines: 4, prompt: <><b>An instruction is stored at memory address 240.</b><p>Name the three registers that successively hold 240, the fetched instruction and then the instruction being decoded.</p></>, answer: (
        <MarkPoints>
          <li><b>MAR</b> holds 240 <em>[1]</em></li>
          <li><b>MDR</b> holds the instruction read from memory <em>[1]</em></li>
          <li><b>CIR</b> holds it while decoding/execution. <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson17Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Separate the address of a location from the word stored there.",
      prompt: "Take two guesses before showing the memory diagram. Return to them after the register trace.",
      source: "2027–2029 syllabus 4.1, p.19. Coursebook 5.01–5.02, printed pp.80–83.",
      reference: "Textbook pp. 80–83",
      content: (
        <article className="reading-slide reading-cover reading-compact">
          <h1>Von Neumann architecture and registers</h1>
          <p>Which register holds the address and which holds the instruction?</p>
          <SyllabusExtract lesson="17" width={1467} height={867} />
        </article>
      ),
    },
    {
      time: "3 min · cumulative 05", core: true,
      focus: "Explain why a stored program makes a machine reusable.",
      prompt: "Ask how the same processor can run a game and a spreadsheet. Listen for replacement instructions in memory.",
      source: "Coursebook, printed p. 81.",
      reference: "Textbook p. 81",
      content: (
        <PhotoSlide key="processor" device="processor" title="The stored-program concept" back="Stored program">
          <p>In the basic <strong>Von Neumann model</strong>, one central processing unit (CPU) has direct access to memory. The same memory holds <strong>program instructions</strong> and <strong className="reading-second">data</strong>.</p>
          <dl className="reading-list">
            <div><dt>Program</dt><dd>A program is a sequence of instructions stored in memory.</dd></div>
            <div><dt>Order</dt><dd>The CPU normally executes instructions in sequence. A jump can change which instruction comes next.</dd></div>
            <div><dt>Reuse</dt><dd>Loading a different program changes the task the same hardware performs.</dd></div>
          </dl>
        </PhotoSlide>
      ),
    },
    {
      time: "5 min · cumulative 10", core: true,
      focus: "Use one shared memory to fetch both an instruction and a data value.",
      prompt: "Read 240, then 80. ADD 80 means add the value stored at address 80. Ask why MDR holds 7 on the second read.",
      source: "Coursebook Figure 5.01 and Table 5.01. Example instruction from syllabus p.21.",
      reference: "Textbook pp. 81–83",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What does the CPU read?</h2>
          <p>The <strong>Memory Address Register (MAR)</strong> selects a location. The <strong className="reading-second">Memory Data Register (MDR)</strong> holds the word read from it or ready to write to it.</p>
          <MemoryRead />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Give the CU, ALU and clock separate roles in the addition.",
      prompt: "Select Timing, Control and Data. Ask which component decodes ADD 80, which calculates 10 and which sets the timing.",
      source: "Coursebook 5.02, pp.81–82 and 5.03, p.84.",
      reference: "Textbook pp. 81–82",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Who controls the operation?</h2>
          <p>The CPU must add 7 from address 80 to a running total of 3.</p>
          <ProcessorPaths />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Distinguish flexible working storage from a dedicated register while explaining the two ACC conventions.",
      prompt: "Ask why an instruction address needs its own register. Refer to the exact wording on syllabus pp.19 and 21.",
      source: "Cambridge syllabus 4.1 and the instruction-set note on p.21. Coursebook 5.02, p.82.",
      reference: "Cambridge pp. 19, 21",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Where does the CPU keep working values?</h2>
          <p>A <strong>register</strong> is a small, fast storage location inside the CPU.</p>
          <dl className="reading-list">
            <div><dt>General purpose</dt><dd>Holds working values for different operations. The example instruction set uses the accumulator (ACC) for this role.</dd></div>
            <div><dt>Special purpose</dt><dd>Has a defined task. The program counter (PC) holds the address of the next instruction to fetch.</dd></div>
          </dl>
          <p className="reading-note">Section 4.1 lists ACC among special-purpose registers. The instruction set on p. 21 uses it as the single general-purpose register. Follow the model in the question.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Distinguish PC, MAR, MDR and CIR through a concrete fetch.",
      prompt: "Step through the fetch. Ask why PC has advanced to 241 while the instruction at 240 is in CIR. Full notation follows in Lesson 19.",
      source: "Coursebook Table 5.01 on p.83 and fetch example on pp.87–88.",
      reference: "Textbook p. 83",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Follow an instruction into the CPU</h2>
          <p>The <strong>PC</strong> starts at 240. The <strong className="reading-second">Current Instruction Register (CIR)</strong> holds the fetched instruction during decoding and execution.</p>
          <CycleTrace fetchOnly />
          <p className="reading-note">The arrow points to the register receiving a copy. A dash means its previous value is irrelevant.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Separate a numeric result from the conditions it sets.",
      prompt: "Ask why the zero flag is 1 when ACC is 0. Explain that one bit can record whether a condition holds.",
      source: "Coursebook 5.02, pp.82–83. Zero flag used as an illustrative status bit.",
      reference: "Textbook pp. 82–83",
      content: (
        <article className="reading-slide">
          <h2>Working values and flags</h2>
          <p>The <strong>accumulator (ACC)</strong> holds a working value before an ALU operation and can hold its result afterwards.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Operation</th><th scope="col">ACC afterwards</th><th scope="col">Zero flag</th></tr></thead>
            <tbody>
              <tr><th scope="row">3 + 7</th><td>10</td><td>0</td></tr>
              <tr><th scope="row">10 − 10</th><td>0</td><td>1</td></tr>
            </tbody>
          </table>
          <p>The <strong className="reading-second">status register</strong> holds individual flags. In this example the zero flag is set when the result is zero. Another flag can record overflow.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Show the difference between the offset, the selected address and the loaded value.",
      prompt: "Ask for IX = 2, address = 82 and ACC = 4. Lesson 21 develops indexed addressing.",
      source: "Coursebook Table 5.01 and syllabus 4.1. Numerical example previews the indexed load in section 4.2.",
      reference: "Textbook p. 83",
      content: (
        <article className="reading-slide">
          <h2>How does an index select a value?</h2>
          <p>The <strong>index register (IX)</strong> holds an offset. Add it to a base address to select the memory location for an indexed load.</p>
          <IndexExample />
          <p className="reading-note">Which value of IX loads the contents of address 82?</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 37", core: true,
      focus: "Give a concise account of what the IAS holds and how it behaves.",
      prompt: "Have students close their notes and write a definition. Ask which property distinguishes working memory from persistent storage.",
      source: "Cambridge syllabus 4.1. Coursebook p.85. Adapted from 9618/11 O/N 2023 Q5(b).",
      reference: "Adapted from 9618/11 O/N 2023 · Q5(b)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What is the Immediate Access Store?</h2>
          <p>The <strong>Immediate Access Store (IAS)</strong> provides fast, volatile storage for the instructions and data currently in use.</p>
          <p className="reading-question"><b>Describe</b> the Immediate Access Store. <strong>[2]</strong></p>
          <Reveal id="ias" visible={revealed.has("ias")} onToggle={toggleReveal}>
            <ol>
              <li>It holds programs, instructions and data that the processor is using.</li>
              <li>It provides fast access. The contents are lost when power is removed.</li>
            </ol>
            <p className="reading-note">An example is the main memory holding ADD 80 and its data.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 40", core: true,
      focus: "Retrieve the register roles in context.",
      prompt: "Expect PC, MAR and MDR, CIR, then ACC = 10. Require a distinction between the two different memory reads.",
      source: "Coursebook, printed pp. 81–83.",
      reference: "Textbook pp. 81–83",
      content: (
        <article className="reading-slide">
          <h2>What is in each register?</h2>
          <p>Memory location 240 holds ADD 80. Location 80 holds 7. The running total starts at 3.</p>
          <ol>
            <li>Which register gives the next instruction address?</li>
            <li>Which register selects location 240, and which receives its contents?</li>
            <li>Where does ADD 80 stay while the CU decodes it?</li>
            <li>Where will the ALU store the new total? What is it?</li>
          </ol>
          <p className="reading-note">Homework 17 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Correct three imprecise verbs or nouns.",
      prompt: "Ask students to underline the word they would change before rewriting each sentence.",
      source: "Adapted from 9618/12 M/J 2025 · Q1(a).",
      reference: "Adapted from 9618/12 M/J 2025 · Q1(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Correct the register descriptions</h2>
          <p className="reading-question">Correct each statement. <strong>[3]</strong></p>
          <ol>
            <li>The PC stores the next instruction.</li>
            <li>The CU sends signals on the data bus.</li>
            <li>The MDR transfers data to the address held in MAR.</li>
          </ol>
          <Reveal id="corrections" visible={revealed.has("corrections")} onToggle={toggleReveal}>
            <ol>
              <li>PC stores the <strong>address</strong> of the next instruction.</li>
              <li>The CU sends control signals on the <strong>control bus</strong>.</li>
              <li>MDR <strong>holds</strong> the word read from or to be written to the location selected by MAR.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Match a specific register to the corresponding role.",
      prompt: "Check that the role describes the named register and does not confuse an instruction with its location.",
      source: "Adapted from 9618/12 M/J 2025 · Q1(b).",
      reference: "Adapted from 9618/12 M/J 2025 · Q1(b)",
      content: (
        <article className="reading-slide">
          <h2>Name a register and give its role</h2>
          <p className="reading-question">Apart from PC, MAR and MDR, <b>name</b> a register used in the fetch–execute cycle and <b>describe</b> its role. <strong>[2]</strong></p>
          <Reveal id="register" visible={revealed.has("register")} onToggle={toggleReveal}>
            <MarkPoints>
              <li>Name the <strong>Current Instruction Register (CIR)</strong>.</li>
              <li>It holds the instruction while the CPU decodes and executes it.</li>
            </MarkPoints>
            <p className="reading-note">In our example the instruction is ADD 80. Its address is 240.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Separate the changing result from the stable instruction.",
      prompt: "Ask why CIR is still needed when MDR has already received the instruction. MDR is reused for the data value.",
      source: "Adapted from 9618/11 O/N 2025 · Q6(a).",
      reference: "Adapted from 9618/11 O/N 2025 · Q6(a)",
      content: (
        <article className="reading-slide">
          <h2>What stays in CIR during addition?</h2>
          <p className="reading-question"><b>Describe the roles</b> of ACC and CIR. <strong>[2]</strong></p>
          <p>Use ADD 80, with 7 at address 80 and an initial accumulator value of 3.</p>
          <Reveal id="acc-cir" visible={revealed.has("acc-cir")} onToggle={toggleReveal}>
            <ol>
              <li>ACC holds a value before and after the ALU operation. Here it changes from 3 to 10.</li>
              <li>CIR holds the instruction being decoded and executed. It still contains ADD 80 while the operand is read.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = <HomeworkSheet lessonNumber="17" title="Von Neumann Architecture and Registers" marks={30} minutes={45} syllabusLabel="SYLLABUS 4.1 · p.19" sourceLabel="TEXTBOOK CH.5 · PRINTED pp.80-83 / PDF pp.87-90 + PAPER 1" instructions="Use one precise role per mark. Where a question asks what a register stores, name the item and distinguish an address from the contents at that address. Past-paper prompts are concise adaptations with original references." sections={homeworkSections}
    challenge={{ id: "l17-challenge", prompt: <p><Mark>CHALLENGE</Mark> Explain why PC and MAR can temporarily contain the same value but still have different roles.</p>, answer: (
      <MarkPoints>
        <li>During fetch, the next-instruction address is copied from PC to MAR.</li>
        <li>PC identifies the program sequence and is then incremented or changed by a jump</li>
        <li>MAR identifies the memory location currently being accessed.</li>
      </MarkPoints>
    ) }}
  />;

  return <LessonShell lessonNumber="17" minimal defaultCoreOnly
    textbookHref="../textbook/lesson-17/" textbookLabel="Coursebook reading · pp.80–83"
    chapterNoteHref="../notes/chapters/#as-4" chapterNoteLabel="Chapter 4 ZNotes"
    courseMapHref="../#as-4" slides={slides} homework={homework}
    sourceSummary="Official 2027–2029 syllabus 4.1 p.19 · Coursebook Chapter 5, printed pp.80–83 (PDF pp.87–90) · Chapter 4 ZNotes · 2023 and 2025 Paper 1 questions and mark schemes."
    sourceDetail="Practice adapts 9618/12 M/J 2025 Q1(a)–(b), 9618/11 O/N 2025 Q6(a) and 9618/11 O/N 2023 Q5(b). For ACC, see the architecture list on syllabus p.19 and the instruction set on p.21." />;
}
