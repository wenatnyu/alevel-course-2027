"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices } from "../_components/software-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "../_components/security-reading.css";

function MarkEntry() {
  const [choice, setChoice] = useState(0);
  const entered = [84, 48, 184][choice];
  const valid = entered >= 0 && entered <= 100;
  const same = entered === 84;
  return (
    <>
      <Choices label="Mark entered" options={["Enter 84", "Enter 48", "Enter 184"]} selected={choice} onChange={setChoice} />
      <table className="reading-comparison" aria-label="Comparing the two checks">
        <thead><tr><th scope="col">Input</th><th scope="col">Validation</th><th scope="col">Verification</th></tr></thead>
        <tbody>
          <tr><th scope="row">Question</th><td>Between 0 and 100?</td><td>Same as the original 84?</td></tr>
          <tr><th scope="row">{entered}</th>
            <td className={valid ? "sec-valid" : "sec-change"}>{valid ? "Pass" : "Fail"}</td>
            <td className={same ? "sec-valid" : "sec-change"}>{same ? "Pass" : "Fail"}</td>
          </tr>
        </tbody>
      </table>
      <p aria-live="polite">{[
        "Both checks pass. We still rely on the source mark being correct.",
        "48 is in range. Comparing it with the original reveals the copying error.",
        "184 is out of range and differs from the source. Reject it and check the original.",
      ][choice]}</p>
    </>
  );
}

function CourseChecks() {
  const [choice, setChoice] = useState(0);
  const codes = ["", "CS12", "4321CS", "CS1000", "CS2048"];
  const code = codes[choice];
  const checks = [
    ["Presence", "A value was entered", code.length > 0],
    ["Length", "Exactly six characters", code.length === 6],
    ["Format", "Two capital letters, then four digits", /^[A-Z]{2}[0-9]{4}$/.test(code)],
    ["Existence", "In the school list (CS1024, CS2048)", ["CS1024", "CS2048"].includes(code)],
  ] as const;
  return (
    <>
      <Choices label="Course code entered" options={["Blank", ...codes.slice(1)]} selected={choice} onChange={setChoice} />
      <table className="reading-comparison" aria-label="The four rules applied separately">
        <thead><tr><th scope="col">Check</th><th scope="col">Rule</th><th scope="col">Result</th></tr></thead>
        <tbody aria-live="polite">
          {checks.map(([name, rule, passed]) => (
            <tr key={name}><th scope="row">{name}</th><td>{rule}</td>
              <td className={passed ? "sec-valid" : "sec-change"}>{passed ? "Pass" : "Fail"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function CheckDigit() {
  const [choice, setChoice] = useState(0);
  const options = ["3142", "3143", "3140"];
  const digits = [...options[choice]].map(Number);
  const weights = [1, 3, 1, 3];
  const products = digits.map((digit, i) => digit * weights[i]);
  const sum = products.reduce((acc, item) => acc + item, 0);
  const digit = (10 - sum % 10) % 10;
  return (
    <>
      <Choices label="Four data digits" options={options} selected={choice} onChange={setChoice} />
      <dl className="sec-calc">
        <div><dt>Data digits</dt>{digits.map((d, i) => <dd key={i}>{d}</dd>)}</div>
        <div><dt>Weight</dt>{weights.map((w, i) => <dd key={i}>× {w}</dd>)}</div>
        <div><dt>Product</dt>{products.map((p, i) => <dd key={i}>{p}</dd>)}</div>
      </dl>
      <p aria-live="polite">{products.join(" + ")} = {sum}. Add <b className="sec-valid">{digit}</b> to reach {sum + digit}. Full code <strong>{options[choice]}{digit}</strong>.</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Choosing a data check", subtitle: "Validation, verification and rule types", marks: 10,
    questions: [
      { id: "l31-1", marks: 4, lines: 4, prompt: <><b>Distinguish validation from verification and explain how each supports data integrity.</b></>, answer: (
        <MarkPoints note="Neither check guarantees the original source is correct.">
          <li><strong>Validation</strong> checks whether input follows rules or is reasonable. It rejects or flags invalid values before they are stored. <em>[2]</em></li>
          <li><strong>Verification</strong> compares the entry with the source. It helps catch copying errors before data is used. <em>[2]</em></li>
        </MarkPoints>
      ) },
      { id: "l31-2", marks: 4, lines: 3, prompt: <><b>Name the most specific validation check for each rule.</b><p>(i) must not be blank; (ii) exactly eight characters; (iii) begins with two letters then four digits; (iv) appears in the registered Course table.</p></>, answer: (
        <MarkPoints>
          <li>(i) Presence <em>[1]</em></li>
          <li>(ii) Length <em>[1]</em></li>
          <li>(iii) Format <em>[1]</em></li>
          <li>(iv) Existence <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l31-3", marks: 2, lines: 2, prompt: <><b>Distinguish a range check from a limit check.</b></>, answer: (
        <MarkPoints note="Boundaries may be inclusive if specified.">
          <li>A <strong>range check</strong> uses both a lower and an upper boundary. <em>[1]</em></li>
          <li>A <strong>limit check</strong> uses one boundary, either a minimum or a maximum. <em>[1]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "B", title: "Design and use the checks", subtitle: "Inputs, double entry and a supplied check-digit algorithm", marks: 10,
    questions: [
      { id: "l31-4", marks: 4, lines: 4, prompt: <><b>A concert form collects Age (12–18), EmailAddress and TicketCode (two letters followed by four digits).</b><p>Choose two fields and describe one suitable validation check for each.</p></>, answer: (
        <MarkPoints note="Choose two fields. Each earns 1 mark for a suitable check and 1 for the rule.">
          <li><strong>Age · range check.</strong> Accept only 12 ≤ Age ≤ 18.</li>
          <li><strong>EmailAddress · presence check.</strong> Reject blank input.</li>
          <li><strong>TicketCode · format check.</strong> Require two letters followed by four digits (LLDDDD).</li>
        </MarkPoints>
      ) },
      { id: "l31-5", marks: 3, lines: 3, prompt: <><b>Compare visual checking with double entry verification.</b></>, answer: (
        <MarkPoints>
          <li>Visual checking displays/reads back the entered value so a person compares it with the source</li>
          <li>It can miss an error.</li>
          <li>Double entry requires the value to be entered twice, usually independently, and the computer compares both versions</li>
          <li>Matching repeated mistakes can still pass.</li>
        </MarkPoints>
      ) },
      { id: "l31-6", marks: 3, lines: 3, prompt: <><b>Calculate the check digit and complete code for 4725.</b><p>Multiply alternate digits by 1,3,1,3. Add the products. Choose a final digit that makes the total a multiple of 10.</p></>, answer: (
        <MarkPoints note="Working, digit, code">
          <li>4×1 + 7×3 + 2×1 + 5×3 = 4 + 21 + 2 + 15 = <strong>42</strong>.</li>
          <li>The next multiple of 10 is 50, so the check digit is <strong>8</strong> and the full code is <strong>47258</strong>.</li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 and original practice", subtitle: "Recognise checks from their algorithmic evidence", marks: 10,
    questions: [
      { id: "l31-7", marks: 3, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Name a different validation method for each algorithm.</b><p>(i) Reject values below 1 or above 26. (ii) Accept only R, G or B. (iii) Search all characters and reject text without an @ symbol.</p><p className="question-source">Adapted from 9618/13 O/N 2025 Q7(e)</p></>, answer: (
        <MarkPoints>
          <li>(i) Range check <em>[1]</em></li>
          <li>(ii) Existence check <em>[1]</em></li>
          <li>(iii) Format check <em>[1]</em></li>
        </MarkPoints>
      ) },
      { id: "l31-8", marks: 4, lines: 4, prompt: <><b>A product code must contain exactly nine characters and exist in ProductTable.</b><p>Explain what each check tests and why a code of the right length might still be rejected.</p></>, answer: (
        <MarkPoints note="1 mark for each check and 1 for each explanation">
          <li>A <strong>length check</strong> rejects values that are not nine characters, but a nine-character invented code could pass.</li>
          <li>An <strong>existence check</strong> confirms a match in ProductTable; together they reject malformed and unknown values and better protect integrity.</li>
        </MarkPoints>
      ) },
      { id: "l31-9", marks: 3, lines: 3, prompt: <><b>A user twice enters the wrong but plausible date, 12/06/2027, instead of 21/06/2027. Explain why validation and double-entry verification can both pass.</b></>, answer: (
        <MarkPoints>
          <li>The wrong date has a valid format and plausible day/month/year, so validation passes.</li>
          <li>The same wrong value was entered twice, so the two entries match and verification passes.</li>
          <li>These checks reduce errors but cannot prove real-world accuracy/truth.</li>
        </MarkPoints>
      ) },
    ],
  },
];

export default function Lesson31Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce the difference between possible and correctly copied.",
      prompt: "Invite students to name a rule that accepts 48. Keep the mark 84 visible as the original.",
      source: "Cambridge 9618 syllabus 2027–2029, section 6.2, p.24. Coursebook Chapter 9 pp.140–142.",
      reference: "Textbook pp. 140–142",
      content: (
        <article className="reading-slide reading-compact reading-cover">
          <h1>Checking data at entry</h1>
          <p>Mia scored 84. The teacher enters 48 and the form accepts it. Why?</p>
          <SyllabusExtract lesson="31" width={1467} height={456} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Use two checks on the same entered number.",
      prompt: "Predict what each column will show for 48 and for 184. Make clear that a form can reject invalid values before comparison.",
      source: "Coursebook Chapter 9, pp. 140–141 · §9.05.",
      reference: "Textbook pp. 140–141 · §9.05",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Could 48 be a valid mark?</h2>
          <p>The paper record shows <strong>84</strong>. Marks must be from 0 to 100 inclusive. Try three entries.</p>
          <MarkEntry />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Explain how each check can protect integrity and give an example.",
      prompt: "Repeat the two comparisons before asking for examples. Award one point for each description and one for each valid example.",
      source: "Adapted from 9618/11 O/N 2021 · Q2(b). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2021 · Q2(b)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What does each check compare?</h2>
          <p className="reading-question">Describe how <b>validation</b> and <b>verification</b> protect data integrity at entry. Give an example of each. <strong>[4]</strong></p>
          <Reveal id="checks" visible={revealed.has("checks")} onToggle={toggleReveal} label="sample answer">
            <dl className="reading-list sw-notes">
              <div><dt>Validation [2]</dt><dd>Checks whether the input is sensible under a rule. A range check rejects 184 because a mark cannot exceed 100.</dd></div>
              <div><dt>Verification [2]</dt><dd>Checks whether the input matches the source. A teacher compares the displayed mark with the mark on the paper.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Differentiate a range check from a limit check.",
      prompt: "Specify whether boundaries are inclusive. Ask which rule accepts 11 and whether both accept 18.",
      source: "Coursebook Chapter 9, p. 140 · Numerical checks.",
      reference: "Textbook p. 140 · Numerical checks",
      content: (
        <article className="reading-slide reading-compact">
          <h2>One boundary or two?</h2>
          <dl className="reading-list sw-notes">
            <div><dt>Range check</dt><dd>For a school trip, the age must lie between two bounds, <b>12 ≤ age ≤ 18</b>.</dd></div>
            <div><dt>Limit check</dt><dd>An activity allows at most 18 pupils per group. The upper limit alone tests <b>size ≤ 18</b>.</dd></div>
          </dl>
          <p className="reading-question">Does 11 pass each rule? What about 18?</p>
          <Reveal id="bounds" visible={revealed.has("bounds")} onToggle={toggleReveal} label="answer">
            <p>11 fails the age range but passes the group-size limit. 18 is allowed by both rules.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Apply presence, length, format and existence independently.",
      prompt: "Select each example in order. An unknown code can have the correct format. A real code may be the wrong choice for this student.",
      source: "Coursebook Chapter 9, p. 140 · Validation methods.",
      reference: "Textbook p. 140 · Validation methods",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which rule catches this course code?</h2>
          <CourseChecks />
          <p className="reading-note">Each check runs independently here. Can a code pass all four and still be the wrong course?</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Explain visual checking and double entry with their limitations.",
      prompt: "Distinguish comparing the screen against a source from simply reading the screen. Ask what a mismatch proves.",
      source: "Coursebook Chapter 9, p. 140 · Verification.",
      reference: "Textbook p. 140 · Verification",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How can the school spot copying errors?</h2>
          <dl className="reading-list sw-notes">
            <div><dt>Visual check</dt><dd>Display the entered mark. A person compares it with the source document and corrects any difference.</dd></div>
            <div><dt>Double entry</dt><dd>Enter the value twice independently. The computer compares the two entries and flags a mismatch.</dd></div>
          </dl>
          <p className="reading-question">First entry 84. Second entry 48. Which is correct?</p>
          <Reveal id="match" visible={revealed.has("match")} onToggle={toggleReveal} label="answer">
            <p>The mismatch reveals a problem but cannot tell us which entry is correct. Check the source document again.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Use an example rule and handle the zero case.",
      prompt: "Work out 3142 before showing another code. The first sum is 16, the next is 19 and the third is 10. Ask what happens if the sum is already a multiple of 10.",
      source: "Coursebook Chapter 9, p. 140 · Supplied example rule.",
      reference: "Textbook p. 140 · Supplied example rule",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How is a check digit calculated?</h2>
          <p>A <strong>check digit</strong> is an extra digit calculated from the others. Here, multiply by 1, 3, 1, 3 and add the products. Append the digit that makes the total a multiple of 10.</p>
          <CheckDigit />
          <p className="reading-note">Use the rule supplied in the question. A total already divisible by 10 needs a check digit of 0.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Apply check-digit validation to a mistyped code.",
      prompt: "The incoming digit is the final 4. Have students cover it, recalculate, then compare. Point out that recalculation detects an error but does not find the correct value.",
      source: "Coursebook Chapter 9, p. 140 · Original practice.",
      reference: "Textbook p. 140 · Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Would the saved digit still match?</h2>
          <p>The correct code is <b>31424</b>. Someone types <strong>31434</strong>. Use weights 1, 3, 1, 3 on the first four digits.</p>
          <p className="reading-question">Recalculate the digit and decide whether the code is accepted.</p>
          <Reveal id="digit" visible={revealed.has("digit")} onToggle={toggleReveal} label="working">
            <p>3 × 1 + 1 × 3 + 4 × 1 + 3 × 3 = <b>19</b>. The digit needed to reach 20 is <strong>1</strong>.</p>
            <p>The entered digit is 4. It differs from 1, so reject the code and request re-entry.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Recognise checks from the operations in the published algorithms.",
      prompt: "Read each rule as the equivalent of the original algorithm. For the second, the valid set is written directly in the code. For the third, this is a partial format check.",
      source: "Adapted from 9618/13 O/N 2025 · Q7(e). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/13 O/N 2025 · Q7(e)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which validation method is used?</h2>
          <p className="reading-question">Name a different validation check for each algorithm. <strong>[3]</strong></p>
          <ol>
            <li>Reject a value below 1 or above 26.</li>
            <li>Accept a code only if it is one of R, G or B.</li>
            <li>Loop through the text and reject it if it contains no @ symbol.</li>
          </ol>
          <Reveal id="algorithms" visible={revealed.has("algorithms")} onToggle={toggleReveal} label="mark scheme">
            <MarkPoints>
              <li>Range</li>
              <li>Existence, using the allowed set</li>
              <li>Format, testing one part of the required pattern</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Show why passing checks cannot guarantee real-world accuracy.",
      prompt: "Ask for one reason for each successful check and one action that could detect the mistake.",
      source: "Original example for 9618 section 6.2. Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can a wrong value pass both checks?</h2>
          <p>The intended course is <b>CS1024</b>. A student twice enters <strong>CS2048</strong>, a different registered course with the correct format.</p>
          <p className="reading-question">Why do validation and double entry both accept it? What might reveal the mistake?</p>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answer">
            <p>The code meets the rules and exists. Both copies match. Comparing the entry with the original course request could reveal the error.</p>
          </Reveal>
          <p className="reading-note">Homework 31 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Label this extra textbook check separately from the seven named validation methods.",
      prompt: "Ask how a whole number could be the right type yet out of range.",
      source: "Coursebook Chapter 9, p. 140 · Type check.",
      reference: "Textbook p. 140 · Type check",
      beyondSyllabus: true,
      content: (
        <article className="reading-slide reading-compact">
          <h2>Is the data type right?</h2>
          <p>A <b>type check</b> asks whether a value has the required data type. If a whole number is required, 12.5 would fail.</p>
          <p className="reading-question">Could 184 pass a type check for an integer mark?</p>
          <Reveal id="type" visible={revealed.has("type")} onToggle={toggleReveal} label="answer">
            <p>Yes. It is an integer. A range check is needed to reject a mark above 100.</p>
          </Reveal>
          <p className="reading-note">The textbook includes type checks. Section 6.2 does not list them as a separate required method.</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Recognise a limitation of the supplied weighted rule.",
      prompt: "Give students the same weights. Compare the first and third positions, which have the same weight.",
      source: "Original example for 9618 section 6.2. Original practice · Check digits.",
      reference: "Original practice · Check digits",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can two different codes have the same digit?</h2>
          <p>Use the same 1, 3, 1, 3 weights. The original digits are 3142. Swap the first and third digits to get 4132.</p>
          <p className="reading-question">Would the check digit detect this particular swap?</p>
          <Reveal id="swap" visible={revealed.has("swap")} onToggle={toggleReveal} label="answer">
            <p>Both sums are 16. Both codes need 4 to reach 20. The swap is missed because the changed positions carry equal weights.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Distinguish input rules from comparing an entry with its source.",
      prompt: "Ask pairs to supply each rule in words or pseudocode. Mention that the course code itself does not guarantee availability.",
      source: "Coursebook Chapter 9, p. 140 · Original practice.",
      reference: "Textbook p. 140 · Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Design checks for a ticket</h2>
          <p>A ticket code has two capital letters and four digits. It must be listed in the school’s booking system.</p>
          <p className="reading-question">Choose two validation checks and one verification method for a clerk copying the code from a printed ticket.</p>
          <Reveal id="ticket" visible={revealed.has("ticket")} onToggle={toggleReveal} label="example checks">
            <dl className="reading-list sw-notes">
              <div><dt>Format</dt><dd>Check for two capital letters followed by four digits.</dd></div>
              <div><dt>Existence</dt><dd>Look up the complete code in the booking system.</dd></div>
              <div><dt>Visual check</dt><dd>Compare the displayed code with the code on the printed ticket.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="31"
      title="Validation and Verification at Entry"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 6.2"
      sourceLabel="TEXTBOOK CH.9 · pp.140–142 + PAPER 1"
      instructions="Name each method exactly, write the explicit acceptance/comparison rule and explain what error it can detect. Validation and verification reduce errors; neither guarantees truth. Use only the supplied check-digit algorithm."
      sections={homeworkSections}
      challenge={{
        id: "l31-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> Design a value that passes presence, length, format and existence checks but is still the wrong input for the user. Explain why every check passes.</p>,
        answer: (
          <MarkPoints>
            <li>Example: the intended registered course is CS1024, but the user selects CS2048, which is another real course.</li>
            <li>It is non-blank, has the correct six-character format/length and exists in the Course table, yet it is not the intended course.</li>
            <li>This demonstrates that validation tests rules, not intention or truth.</li>
          </MarkPoints>
        )
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="31" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-6"
      textbookHref="../textbook/lesson-31/" textbookLabel="Textbook pp.140–142"
      chapterNoteHref="../notes/chapters/#as-6" chapterNoteLabel="Chapter 6 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 6.2 p.24 · Coursebook Chapter 9 pp.140–142 · Chapter 6 ZNotes · Paper 1 and published mark schemes."
      sourceDetail="Practice adapts 9618/13 O/N 2025 Q7(e) and 9618/11 O/N 2021 Q2(b). The weighted check-digit rule is an original classroom example. The type check is extra textbook material."
    />
  );
}
