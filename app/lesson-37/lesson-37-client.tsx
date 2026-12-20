"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choose, ER, Relation } from "../_components/model-diagrams";
import "../_components/reading.css";
import "../_components/model-reading.css";

function Cardinality() {
  const [choice, select] = useState(1);
  return (
    <>
      <Choose label="Agency relationship" options={["1 to 1", "1 to many", "Many to many"]} active={choice} select={select} />
      <ER left={["MEMBER", "BAND", "BAND"][choice]} right={["PASS", "MEMBER", "BOOKING"][choice]}
        from={choice === 2 ? "M" : "1"} to={choice === 0 ? "1" : "M"} />
      <div className="reading-example" aria-live="polite">
        <p>{["One member has at most one current pass.", "One band can have many members.", "One band can play at many bookings."][choice]}</p>
        <p>{["Each pass belongs to one member.", "Each member belongs to one band in this agency.", "One booking can include many bands."][choice]}</p>
      </div>
    </>
  );
}

function LinkEntity() {
  const [split, select] = useState(0);
  return (
    <>
      <Choose label="E-R model" options={["Original relationship", "Insert link entity"]} active={split} select={select} />
      <ER left="BAND" right="BOOKING" from="M" link={split ? "BAND_BOOKING" : undefined} />
      {split ? (
        <>
          <p>Each row of <strong>BAND_BOOKING</strong> records one appearance. It holds two foreign keys, BandName and BookingID.</p>
          <p>The forks touch BAND_BOOKING because many of its rows can refer to the same band or the same booking.</p>
        </>
      ) : (
        <p>One BandName field in BOOKING would hold only one band. How could we record a second band without adding another column?</p>
      )}
    </>
  );
}

const appearances = [
  ["B1", "Orbit", "5", "Yes"],
  ["B1", "Pulse", "3", "No"],
  ["B2", "Orbit", "5", "No"],
];
const headings = ["BookingID", "BandName", "Members", "Headlining"];

function RepeatingGroup() {
  const [split, select] = useState(0);
  return (
    <>
      <Choose label="Normalisation step" options={["Booking sheet", "Convert to 1NF"]} active={split} select={select} />
      {split ? (
        <div className="db8-cols">
          <Relation title="BOOKING" columns={["BookingID", "VenueName"]} rows={[["B1", "Hall"]]} />
          <Relation title="BAND_BOOKING" columns={["BookingID", "BandName", "Members"]} rows={[["B1", "Orbit", "5"], ["B1", "Pulse", "3"]]} />
        </div>
      ) : (
        <Relation title="One sheet with a list of bands" columns={["BookingID", "VenueName", "Band and members"]}
          rows={[["B1", "Hall", "Orbit (5), Pulse (3)"]]} focus={(r, c) => r === 0 && c === 2} />
      )}
      <p aria-live="polite">{split ? "Keep the booking once. Move the repeating group into a second table. Include BookingID in each new row to preserve the link."
        : "Band name and member count form a repeating group. One cell contains more than one band."}</p>
    </>
  );
}

function CompositeKey() {
  const [test, select] = useState(0);
  return (
    <>
      <Choose label="Test a proposed key" options={["BookingID", "BandName", "Both fields"]} active={test} select={select} />
      <Relation title="BAND_BOOKING" columns={headings} rows={appearances}
        focus={(r, c) => test === 2 ? c < 2 : c === test && (r < 0 || appearances[r][c] === appearances[0][c])} />
      <p aria-live="polite">{["B1 occurs twice. The booking ID cannot tell the two bands apart.",
        "Orbit occurs twice. The band name cannot tell the two bookings apart.",
        "Each pair is unique. Underline both fields to show one composite primary key."][test]}</p>
    </>
  );
}

function PartialDependency() {
  const [test, select] = useState(0);
  return (
    <>
      <Choose label="Check dependency" options={["Member count", "Headlining status"]} active={test} select={select} />
      <Relation title="BAND_BOOKING" columns={headings} rows={appearances}
        focus={(r, c) => (test === 0 ? r !== 1 && (c === 1 || c === 2) : c !== 2)} />
      <p aria-live="polite">{test === 0 ?
        <><strong>BandName alone</strong> determines Members. Orbit has five members at both events. Storing the count here creates a partial dependency.</>
        : <><strong>The pair</strong> determines Headlining. Orbit leads at B1 but not B2. At B1 only Orbit leads. Neither key field works alone.</>}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Read the model", subtitle: "Cardinality, keys and E-R structure", marks: 10,
    questions: [
      {
        id: "l37-1", marks: 3, lines: 3,
        prompt: <><b>Distinguish one-to-one, one-to-many and many-to-many relationships.</b></>,
        answer: (
          <MarkPoints>
            <li>1:1 means one instance on each side can relate to at most one on the other.</li>
            <li>1:M means one parent can relate to many child rows, while each child relates to one parent.</li>
            <li>M:M means many instances on each side can relate to many on the other and normally needs a link entity.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l37-2", marks: 4, lines: 4,
        prompt: <><b>Each student may join each club once. Explain how to replace the many-to-many STUDENT–CLUB relationship.</b></>,
        answer: (
          <MarkPoints>
            <li>Create MEMBERSHIP(<u>StudentID</u>, <u>ClubID</u>).</li>
            <li>These two foreign keys form one composite primary key.</li>
            <li>STUDENT and CLUB each have a one-to-many relationship with MEMBERSHIP.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l37-3", marks: 3, lines: 3,
        prompt: <><b>Describe three features that a complete logical E-R diagram should show.</b></>,
        answer: (
          <MarkPoints>
            <li>Named entities or tables <em>[1]</em></li>
            <li>Relationships with the correct cardinality (1:1, 1:M or resolved M:M) <em>[1]</em></li>
            <li>Key attributes or foreign-key links where the notation requires them <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Normalise the data", subtitle: "Atomic values, repeating groups and partial dependencies", marks: 10,
    questions: [
      {
        id: "l37-4", marks: 3, lines: 3,
        prompt: <><b>State the conditions for a relation to be in 1NF.</b></>,
        answer: (
          <MarkPoints>
            <li>Give each field one atomic value.</li>
            <li>Remove repeating groups, using a separate row for each occurrence.</li>
            <li>Choose a key that uniquely identifies each row.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l37-5", marks: 3, lines: 3,
        prompt: <><b>Define partial dependency and explain why it violates 2NF.</b></>,
        answer: (
          <MarkPoints>
            <li>A partial dependency exists when a non-key attribute depends on only part of a composite primary key.</li>
            <li>2NF requires 1NF and every non-key attribute to depend on the whole primary key, so the partially dependent attribute belongs in a separate table.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l37-6", marks: 4, lines: 5,
        prompt: <><b>Each student has one name and each course one title. Normalise ENROLMENT(StudentID, StudentName, CourseID, CourseTitle) to 2NF. The primary key is (StudentID, CourseID).</b></>,
        answer: (
          <MarkPoints>
            <li>STUDENT(<u>StudentID</u>, StudentName)</li>
            <li>COURSE(<u>CourseID</u>, CourseTitle)</li>
            <li>ENROLMENT(<u>StudentID</u>, <u>CourseID</u>), with both ENROLMENT fields also foreign keys.</li>
            <li>StudentName depends only on StudentID and CourseTitle only on CourseID, so both partial dependencies are removed.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 practice and transfer", subtitle: "STUDENT, PLACEMENT and COMPANY", marks: 10,
    questions: [
      {
        id: "l37-7", marks: 2, lines: 2,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Draw an E-R diagram for STUDENT, PLACEMENT and COMPANY. Show both cardinalities.</b><p>A student may have several placements, even at the same company. Each placement links one student and one company. A company can host many placements.</p><p className="question-source">Adapted from 9618/11 O/N 2025 Q2(a)</p></>,
        answer: (
          <MarkPoints>
            <li>STUDENT 1:M PLACEMENT and COMPANY 1:M PLACEMENT.</li>
            <li>One student/company can have many placement rows</li>
            <li>Each placement references one student and one company.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l37-8", marks: 3, lines: 3,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain referential integrity using the three-table placement design.</b><p className="question-source">Adapted from 9618/11 O/N 2025 Q2(d)</p></>,
        answer: (
          <MarkPoints>
            <li>Every non-null PLACEMENT.StudentID must match STUDENT.StudentID and every PLACEMENT.CompanyID must match COMPANY.CompanyID.</li>
            <li>A change that would break a link can be blocked, or cascaded if configured, so no placement is orphaned.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l37-9", marks: 2, lines: 2,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Give two reasons why these tables are in 3NF (Lesson 38 preview).</b><p>STUDENT(<u>StudentID</u>, FirstName, TelephoneNumber, UniversityName), COMPANY(<u>CompanyID</u>, CompanyName, MaxStudentsPerPlacement), PLACEMENT(<u>PlacementID</u>, StudentID, CompanyID, StartDate, EndDate, Complete).</p><p className="question-source">Adapted from 9618/11 O/N 2025 Q2(b)</p></>,
        answer: (
          <MarkPoints note="Any two valid reasons">
            <li>The tables have no repeating groups.</li>
            <li>Each table uses a single ID, so there is no partial dependency.</li>
            <li>Company and student details are separate from placements, avoiding transitive dependencies.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l37-10", marks: 3, lines: 3,
        prompt: <><b>Explain why normalisation can improve integrity but does not by itself guarantee accurate input.</b></>,
        answer: (
          <MarkPoints>
            <li>Normalisation gives each fact one appropriate home and reduces update/insert/delete anomalies, so consistent updates are easier.</li>
            <li>Incorrect data can still be entered into a valid table unless validation, verification and other integrity constraints are also applied.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="37"
    title="Relationships, E-R Diagrams and Normalisation to 2NF"
    marks={30} minutes={45}
    syllabusLabel="SYLLABUS 8.1"
    sourceLabel="TEXTBOOK CH.11 · pp.162-166 + PAPER 1"
    instructions="Read each link in both directions. Underline primary keys. In a question about normalisation, name the dependency you remove."
    sections={homeworkSections}
    challenge={{
      id: "l37-challenge",
      prompt: <p><Mark>CHALLENGE</Mark> Explain why replacing a many-to-many relationship with a link entity can preserve extra facts about the relationship itself.</p>,
      answer: <p>The link entity represents each participation as its own row, so attributes such as JoinedDate, Role or Grade can describe that specific Student–Club or Student–Course pairing without belonging incorrectly to either parent entity.</p>,
    }}
  />
);

export default function Lesson37Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Return to the band agency with a new booking sheet.",
      prompt: "Draw B1 with two bands. Ask how a programmer could store a third band without changing the table design.",
      source: "Cambridge 9618 syllabus 2027–2029, section 8.1, p. 25. Coursebook Chapter 11, pp. 162–166.",
      reference: "Textbook pp. 162–166",
      content: (
        <article className="reading-slide reading-compact db8 reading-cover">
          <h1>E-R diagrams and normalisation</h1>
          <p>Orbit and Pulse play at the same event. Orbit also plays at another event. How many rows do we need?</p>
          <SyllabusExtract lesson="37" width={1467} height={546} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Read maximum cardinality from the symbol next to the other entity.",
      prompt: "Hold a finger on BAND. Ask how many members can belong to it. Reverse the question. For 1:1 assume one current access pass per member.",
      source: "Coursebook Chapter 11. Textbook pp. 162–164 · Figs. 11.03–11.08.",
      reference: "Textbook pp. 162–164 · Figs. 11.03–11.08",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Read every link in both directions</h2>
          <p>An <b>entity–relationship (E-R) diagram</b> connects entity types. The fork marks the <strong>many</strong> end. Cardinality here means the maximum number of related records.</p>
          <Cardinality />
          <p className="reading-note">Start at one box and read the symbol next to the other box.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Replace a many-to-many relationship with a link entity.",
      prompt: "Ask what one link row represents. Draw the two one-to-many relationships separately before joining them.",
      source: "Coursebook Chapter 11. Textbook p. 164 · Fig. 11.09.",
      reference: "Textbook p. 164 · Fig. 11.09",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Where does a band’s appearance belong?</h2>
          <LinkEntity />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Transfer the link model to placements with repeat visits.",
      prompt: "Award one mark per link. The original design includes a separate PlacementID because the same pair can recur.",
      source: "Adapted from 9618/11 O/N 2025 · Q2(a). Published question paper and mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q2(a)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Which ends need a fork?</h2>
          <p>A student can have multiple placements, even with the same company. Each placement is for one student at one company. One company hosts many placements.</p>
          <p className="reading-question">Draw the links between STUDENT, PLACEMENT and COMPANY. <strong>[2]</strong></p>
          <Reveal id="placement" visible={revealed.has("placement")} onToggle={toggleReveal} label="diagram">
            <ER left="STUDENT" link="PLACEMENT" right="COMPANY" />
            <p>Each parent has a <b>one-to-many</b> relationship with PLACEMENT. Both forks touch PLACEMENT.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Convert one repeating group to atomic values.",
      prompt: "Normalisation organises data to reduce unnecessary repetition. Here a booking has one venue and can involve any number of bands. Ask students to count the resulting rows.",
      source: "Coursebook Chapter 11. Textbook pp. 165–166 · Worked Example 11.02.",
      reference: "Textbook pp. 165–166 · Worked Example 11.02",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Give each field one value</h2>
          <p><b>First normal form (1NF)</b> requires one atomic value per field and no repeating groups.</p>
          <RepeatingGroup />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Build the composite primary key from business rules.",
      prompt: "Unlike placements, each band appears at most once in a particular booking. The rule guarantees uniqueness. Ask why the two single fields fail.",
      source: "Coursebook Chapter 11. Textbook pp. 165–166 · Table 11.04.",
      reference: "Textbook pp. 165–166 · Table 11.04",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Which fields identify one appearance?</h2>
          <p>Each band appears at most once per booking. We now record whether the band headlines that event.</p>
          <CompositeKey />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Find a partial dependency using a contrasting non-key attribute.",
      prompt: "Assume the agency stores a single current member count per band. A snapshot alone does not establish the dependency. Change to Headlining and ask for two counterexamples.",
      source: "Coursebook Chapter 11. Textbook p. 166 · Step 2.",
      reference: "Textbook p. 166 · Step 2",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Does the fact need the whole key?</h2>
          <p>Our key is <b>(BookingID, BandName)</b>. Each band has one current member count, but it can headline at some events and not others.</p>
          <PartialDependency />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Complete the split and mark both keys in the link table.",
      prompt: "Read each field aloud. Ask where to change a member count, then where to change headlining for just one event. Venue and date details are abbreviated.",
      source: "Coursebook Chapter 11. Textbook p. 166 · Second normal form.",
      reference: "Textbook p. 166 · Second normal form",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Move Members to BAND</h2>
          <p><b>Second normal form (2NF)</b> requires 1NF and no partial dependencies. Each non-key field must depend on the whole key.</p>
          <div className="db8-schema">
            <p><b>BOOKING</b> (<u>BookingID</u>, VenueName)</p>
            <p><b>BAND</b> (<u>BandName</u>, Members)</p>
            <p><b>BAND_BOOKING</b> (<u>BookingID</u> <i>FK</i>, <u>BandName</u> <i>FK</i>, Headlining)</p>
          </div>
          <p className="reading-note">An underline marks a primary key. FK marks a foreign key. The last table has one two-field primary key.</p>
          <p>Orbit’s size is stored once in BAND. Its role in each event stays in BAND_BOOKING.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Apply a referential integrity rule to the specific fields in the question.",
      prompt: "For three marks include both a general rule and a concrete example. The published scheme caps purely generic responses at two.",
      source: "Adapted from 9618/11 O/N 2025 · Q2(d). Published question paper and mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q2(d)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Could a placement refer to a missing company?</h2>
          <p>COMPANY uses CompanyID as its primary key. PLACEMENT stores CompanyID as a foreign key.</p>
          <p className="reading-question">Explain referential integrity and how it applies to this design. <strong>[3]</strong></p>
          <Reveal id="integrity" visible={revealed.has("integrity")} onToggle={toggleReveal} label="sample response">
            <ol>
              <li>Each non-null foreign key must match an existing referenced key.</li>
              <li>PLACEMENT.CompanyID must refer to a CompanyID in COMPANY.</li>
              <li>Deleting a company can be blocked while placements reference it, preventing orphan records.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve the 2NF test in a new situation.",
      prompt: "Ask students to underline the two key fields, circle the partial dependency and write two relations.",
      source: "Coursebook Chapter 11. Textbook p. 166 · Original practice.",
      reference: "Textbook p. 166 · Original practice",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Which fact is in the wrong table?</h2>
          <p>A student can join each club once. A club has one name. The join date depends on the student and club together.</p>
          <div className="db8-schema">
            <p><b>MEMBERSHIP</b> (<u>StudentID</u>, <u>ClubID</u>, ClubName, JoinedDate)</p>
          </div>
          <p className="reading-question">Which field breaks 2NF? Show a repair.</p>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answer">
            <p>ClubID alone determines ClubName. Keep JoinedDate with the pair.</p>
            <div className="db8-schema">
              <p><b>CLUB</b> (<u>ClubID</u>, ClubName)</p>
              <p><b>MEMBERSHIP</b> (<u>StudentID</u> <i>FK</i>, <u>ClubID</u> <i>FK</i>, JoinedDate)</p>
            </div>
          </Reveal>
          <p className="reading-note">Homework 37 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Distinguish a relationship that can recur from one that cannot.",
      prompt: "The data here are simplified. Have students write a uniqueness rule before choosing the key.",
      source: "Classroom example based on 9618/11 O/N 2025 Q2. The identifiers are simplified.",
      reference: "9618/11 O/N 2025 · Q2 scenario",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can we use the same key for placements?</h2>
          <Relation title="PLACEMENT" columns={["ID", "Student", "Company", "Year"]} rows={[["P1", "S3", "C2", "2023"], ["P2", "S3", "C2", "2024"]]} />
          <p className="reading-question">Why does the pair (StudentID, CompanyID) fail as the primary key?</p>
          <Reveal id="repeat" visible={revealed.has("repeat")} onToggle={toggleReveal} label="answer">
            <p>The same student can return to the same company. Give each placement a unique PlacementID and keep the other two IDs as foreign keys.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Show the consequence of leaving a partial dependency.",
      prompt: "Ask students to count the stale values if the agency only edits the first row.",
      source: "Coursebook Chapter 11. Textbook p. 166 · Original practice.",
      reference: "Textbook p. 166 · Original practice",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Which column would you update twice?</h2>
          <p>The agency keeps one current member count for each band. Orbit gains a sixth member.</p>
          <Relation title="Before the 2NF split" columns={["BookingID","BandName","Members"]} rows={[["B1","Orbit","5"],["B2","Orbit","5"]]} />
          <Reveal id="duplicate" visible={revealed.has("duplicate")} onToggle={toggleReveal} label="effect">
            <p>Two copies of Members must change. Editing only one leaves conflicting counts. A separate BAND row makes one update sufficient.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Preview two points accepted in the 3NF question.",
      prompt: "These two observations earn marks in this question but do not prove 3NF by themselves. Lesson 38 checks transitive dependencies.",
      source: "Adapted from 9618/11 O/N 2025 · Q2(b). Published question paper and mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q2(b)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>How far can we check the placement design?</h2>
          <p>The placement database uses one unique ID per table. Each field holds a single value. A separate row records each placement.</p>
          <p className="reading-question">Give two features of this design consistent with third normal form. <strong>[2]</strong></p>
          <Reveal id="preview" visible={revealed.has("preview")} onToggle={toggleReveal} label="two accepted points">
            <p>There are no repeating groups. The link table resolves the many-to-many relationship between students and companies.</p>
          </Reveal>
          <p className="reading-note">Lesson 38 preview · A full check for 3NF must also consider transitive dependencies.</p>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="37" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-8"
      textbookHref="../textbook/lesson-37/" textbookLabel="Textbook pp.162–166"
      chapterNoteHref="../notes/chapters/#as-8" chapterNoteLabel="Chapter 8 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 8.1, p. 25 · Coursebook Chapter 11 pp. 162–166 · Chapter 8 ZNotes · Paper 1 questions and published mark schemes."
      sourceDetail="The agency model simplifies Worked Examples 11.01 and 11.02. Each band has a unique name and appears at most once per booking. Practice adapts 9618/11 O/N 2025 Q2(a), Q2(b) and Q2(d). Third normal form is previewed on optional slide 13 and taught in Lesson 38."
    />
  );
}
