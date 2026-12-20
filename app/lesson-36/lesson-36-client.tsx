"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choose, Relation } from "../_components/model-diagrams";
import "../_components/reading.css";
import "../_components/model-reading.css";

function AgencyFiles() {
  const [view, select] = useState(0);
  const shared = view === 2;
  const agent = view ? "A09" : "A07";
  return (
    <>
      <Choose label="Agency records" options={["Two copies", "Edit contracts only", "Use one BAND table"]} active={view} select={select} />
      <div className="db8-cols">
        <Relation title={shared ? "BAND" : "Contracts file"} columns={["BandName", "AgentID"]}
          rows={[["Orbit", agent], ["Pulse", "A02"]]} focus={(r, c) => r === 0 && c === 1} />
        {shared ? (
          <Relation title="MEMBER" columns={["MemberID", "BandName"]}
            rows={[["M1", "Orbit"], ["M2", "Orbit"]]} focus={(r, c) => r >= 0 && c === 1} />
        ) : (
          <Relation title="Publicity file" columns={["BandName", "AgentID"]}
            rows={[["Orbit", "A07"], ["Pulse", "A02"]]} focus={(r, c) => r === 0 && c === 1} />
        )}
      </div>
      <p aria-live="polite">{[
        <span key="copies"><strong>Redundancy.</strong> Both files store the same fact. Orbit’s agent is A07.</span>,
        <span key="edit"><strong>Inconsistency.</strong> Contracts now lists A09. Publicity still has A07. Which department will call the wrong agent?</span>,
        <span key="link"><strong>Linked tables.</strong> Each member refers to Orbit. Both departments now look up Orbit’s agent in one BAND row.</span>,
      ][view]}</p>
    </>
  );
}

const members = [["M1", "Liu", "Orbit"], ["M2", "Ali", "Orbit"], ["M3", "Liu", "Pulse"]];
const memberColumns = ["MemberID", "FamilyName", "BandName"];

function ReadTable() {
  const [part, select] = useState(0);
  return (
    <>
      <Choose label="Part of a table" options={["Attribute", "Tuple", "Field value"]} active={part} select={select} />
      <Relation title="MEMBER" columns={memberColumns} rows={members}
        focus={(row, col) => part === 0 ? col === 1 : part === 1 ? row === 1 : row === 1 && col === 1} />
      <p aria-live="polite">{[
        "An attribute is a property of the entity. The FamilyName column holds that property for all members.",
        "A tuple or record is one row. This row describes one particular member, M2.",
        "A field holds one item in a record. The FamilyName field in M2’s record contains Ali.",
      ][part]}</p>
    </>
  );
}

function BandLink() {
  const [target, select] = useState(0);
  const bands = [["Orbit", "A09"], ["Pulse", "A02"]];
  const name = ["Orbit", "Pulse", "Echo"][target];
  const valid = bands.some(([band]) => name === band);
  return (
    <>
      <Choose label="Proposed band for member M4" options={["Orbit", "Pulse", "Echo"]} active={target} select={select} />
      <div className="db8-cols">
        <Relation title="Proposed MEMBER row" columns={["MemberID", "BandName"]} rows={[["M4", name]]} focus={(r, c) => r === 0 && c === 1} />
        <Relation title="Existing BAND rows" columns={["BandName", "AgentID"]} rows={bands} focus={(r, c) => r === target && c === 0} />
      </div>
      <p aria-live="polite">{valid ? <><strong>Accepted.</strong> {name} exists in BAND. More than one member may refer to the same band.</>
        : <><strong>Rejected.</strong> Echo has no matching key in BAND. Create the band first or correct the proposed value.</>}</p>
    </>
  );
}

function IndexLookup() {
  const [step, select] = useState(0);
  return (
    <>
      <Choose label="Find M2" options={["Locate M2", "Follow the pointer"]} active={step} select={select} />
      <div className="db8-cols">
        <Relation title="Index" columns={["MemberID", "Pointer"]} rows={[["M1", "C"], ["M2", "A"], ["M3", "B"]]}
          focus={(r, c) => r === 1 && c === step} />
        <Relation title="Member records" columns={["Slot", "MemberID", "Name"]} rows={[["A", "M2", "Ali"], ["B", "M3", "Liu"], ["C", "M1", "Liu"]]}
          focus={r => step === 1 && r === 0} />
      </div>
      <p aria-live="polite">{step ? "The pointer leads to slot A. The database retrieves Ali’s row without scanning every member record."
        : "An index pairs search values with pointers to records. Find the pointer stored against M2."}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Diagnose the storage model", subtitle: "Limitations, structures and precise terminology", marks: 10,
    questions: [
      {
        id: "l36-1", marks: 4, lines: 4,
        prompt: <><b>Explain two limitations of storing customer data in separate department files.</b></>,
        answer: (
          <MarkPoints note="Any two developed pairs">
            <li>Duplicated data creates redundancy and wastes storage</li>
            <li>Copies can disagree after only one is updated, causing inconsistency</li>
            <li>File structures are tied to programs, so a format change requires program changes</li>
            <li>Sharing and complex retrieval are difficult</li>
            <li>Separate files make central access control and validation harder.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l36-2", marks: 4, lines: 4,
        prompt: <><b>Define entity, attribute, tuple and table in a relational database.</b></>,
        answer: (
          <MarkPoints>
            <li>An <strong>entity</strong> is a distinguishable real-world object/type about which data is stored</li>
            <li>An <strong>attribute</strong> is one property of that entity</li>
            <li>a <strong>tuple</strong> is one row representing one entity instance</li>
            <li>a <strong>table</strong> is the relation containing rows and columns for an entity type.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l36-3", marks: 2, lines: 2,
        prompt: <><b>State two properties of a suitable primary key.</b></>,
        answer: (
          <MarkPoints>
            <li>It must uniquely identify each record and must not be null.</li>
            <li>A stable value is preferable because other tables may rely on it.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Build reliable relations", subtitle: "Keys, integrity and retrieval choices", marks: 10,
    questions: [
      {
        id: "l36-4", marks: 4, lines: 4,
        prompt: <><b>A school stores pupil details and tutor details in one repeated spreadsheet. Explain two relational-database improvements.</b></>,
        answer: (
          <MarkPoints note="Explain two improvements.">
            <li>Store tutor data once in TUTOR. Reference it from PUPIL using TutorID to reduce duplication.</li>
            <li>A single update then keeps all pupils linked to the current tutor details.</li>
            <li>The DBMS can enforce data types and validation rules to reject invalid entries.</li>
            <li>Different views and access rights let users see only the data they need.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l36-5", marks: 3, lines: 3,
        prompt: <><b>Distinguish candidate, primary and secondary keys.</b></>,
        answer: (
          <MarkPoints>
            <li>A candidate key is a minimal set of fields that uniquely identifies each row.</li>
            <li>One candidate key is selected as the primary key.</li>
            <li>In the coursebook, a secondary key is a candidate key that was not chosen as the primary key.</li>
            <li>It can still be used for retrieval.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l36-6", marks: 3, lines: 3,
        prompt: <><b>Explain how a foreign key and referential integrity work together.</b></>,
        answer: (
          <MarkPoints>
            <li>A foreign key stores a value that references a key in another table.</li>
            <li>Referential integrity requires every non-null foreign-key value to match an existing referenced key, preventing invalid links/orphan records.</li>
            <li>A controlled update/delete may be rejected or cascaded.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 practice and key selection", subtitle: "Cambridge Paper 1 concepts and terminology", marks: 10,
    questions: [
      {
        id: "l36-7", marks: 4, lines: 4,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain how a relational database addresses two limitations of a file-based approach.</b><p className="question-source">Adapted from 9618/13 M/J 2023 Q4(a)</p></>,
        answer: (
          <MarkPoints note="Give two paired points. Examples">
            <li>Linked tables store an item once, reducing redundancy</li>
            <li>Changing one stored value makes the current value available everywhere, reducing inconsistency</li>
            <li>Separation of data from programs reduces program-data dependency</li>
            <li>SQL enables more flexible queries</li>
            <li>Views/access rights restrict what users see.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l36-8", marks: 4, lines: 4,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Define entity, tuple, secondary key and foreign key.</b><p className="question-source">Adapted from 9618/13 M/J 2023 Q4(b)</p></>,
        answer: (
          <MarkPoints>
            <li><strong>Entity:</strong> object/type about which data is stored.</li>
            <li><strong>Tuple:</strong> one row/record for an instance.</li>
            <li><strong>Secondary key:</strong> non-primary field/key used to locate records.</li>
            <li><strong>Foreign key:</strong> field that references a key in another table and creates the link.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l36-9", marks: 2, lines: 2,
        prompt: <><b>StudentID and SchoolEmail are required and unique. Email addresses can change. Which are the candidate keys in STUDENT(StudentID, SchoolEmail, FamilyName)? Choose the more stable primary key.</b></>,
        answer: (
          <MarkPoints>
            <li>StudentID and SchoolEmail can both be candidate keys if each is unique.</li>
            <li>StudentID is normally the safer primary key because it is compact, controlled by the system and less likely to change.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="36"
    title="From File-Based Data to Relational Databases"
    marks={30} minutes={45}
    syllabusLabel="SYLLABUS 8.1"
    sourceLabel="TEXTBOOK CH.11 · pp.158-162 + PAPER 1"
    instructions="For each advantage, link a feature to its effect. For each key, explain how it identifies or links records."
    sections={homeworkSections}
    challenge={{
      id: "l36-challenge",
      prompt: <p><Mark>CHALLENGE</Mark> Explain why TutorID may appear in several PUPIL records even when unnecessary duplication has been removed.</p>,
      answer: (
        <MarkPoints>
          <li>Foreign keys repeat referenced key values so that tables can be related.</li>
          <li>This controlled repetition preserves the link and is different from duplicating descriptive facts such as a tutor phone number in many student rows.</li>
        </MarkPoints>
      ),
    }}
  />
);

export default function Lesson36Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Introduce the band agency used throughout the database lessons.",
      prompt: "Ask who should be told if Orbit changes agent. Write down two departments before moving on.",
      source: "Cambridge 9618 syllabus 2027–2029, section 8.1, p. 25. Coursebook Chapter 11, pp. 158–162.",
      reference: "Textbook pp. 158–162",
      content: (
        <article className="reading-slide reading-compact db8 reading-cover">
          <h1>Relational databases and keys</h1>
          <p>Two departments have different agents listed for the same band. How could one change keep both up to date?</p>
          <SyllabusExtract lesson="36" width={1467} height={564} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Separate repeated data from contradictory data.",
      prompt: "Before making the edit, ask whether the copies currently disagree. Switch to the linked version and ask where a second change would go.",
      source: "Coursebook Chapter 11. Textbook pp. 158–159 · Table 11.01.",
      reference: "Textbook pp. 158–159 · Table 11.01",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>What goes wrong with two copies?</h2>
          <p>Orbit changes agent from A07 to A09. Each department maintains a separate file.</p>
          <AgencyFiles />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Explain two more limitations of storing records in separate files.",
      prompt: "Ask why publicity needs a band name but no banking details. Then insert a new field at the start of a positional file.",
      source: "Coursebook Chapter 11. Textbook pp. 158–160.",
      reference: "Textbook pp. 158–160",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Who needs to see which facts?</h2>
          <p>A <b>relational database</b> stores data in tables. Programs can use shared tables and ask for just the fields they need.</p>
          <dl className="reading-list">
            <div><dt>Access</dt><dd>A shared file might expose bank details to publicity staff. A restricted <strong>view</strong> can show only the columns they may see.</dd></div>
            <div><dt>Program–data dependence</dt><dd>If code expects the band in field 4, a layout change can break it. A database query can ask for BandName by name.</dd></div>
            <div><dt>Retrieval</dt><dd>Separate files may need custom code to combine them. A query can retrieve related facts from several tables.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Connect formal vocabulary to one small relation.",
      prompt: "Ask a student to point at the column, row and cell before selecting each term. An entity type is distinct from one instance.",
      source: "Coursebook Chapter 11. Textbook pp. 160, 162 · Table 11.02.",
      reference: "Textbook pp. 160, 162 · Table 11.02",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>How do you read a table?</h2>
          <p>An <b>entity</b> is something we store data about. A <b>table</b> (relation) groups records of the same type, here band members.</p>
          <ReadTable />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Select a key from stated uniqueness rules.",
      prompt: "Cover the IDs and ask for Liu. Explain why a small sample cannot prove uniqueness. The agency guarantees both ID and email are present and unique.",
      source: "Coursebook Chapter 11. Textbook p. 161 · Candidate keys.",
      reference: "Textbook p. 161 · Candidate keys",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can a surname identify a member?</h2>
          <p>IDs and emails are unique. Emails can change. Surnames can repeat.</p>
          <Relation title="MEMBER" columns={["MemberID", "FamilyName", "Email"]} rows={[["M1","Liu","li1@band.test"],["M2","Ali","ali@band.test"],["M3","Liu","li2@band.test"]]} />
          <p className="reading-question">Which fields could identify a member? Which would you choose?</p>
          <Reveal id="candidate" visible={revealed.has("candidate")} onToggle={toggleReveal} label="answer">
            <p>MemberID and Email are <strong>candidate keys</strong>. Each identifies one row. Use MemberID as the <strong>primary key</strong> because it is stable.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Differentiate candidate, primary and secondary keys.",
      prompt: "A minimal set contains no unnecessary attribute. For 9618/13 M/J 2023 Q4(b) an alternative retrieval key is also accepted. Use the coursebook definition here.",
      source: "Coursebook Chapter 11. Textbook p. 161 · Key terms.",
      reference: "Textbook p. 161 · Key terms",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>What happens to the other key?</h2>
          <dl className="reading-list">
            <div><dt>Candidate key</dt><dd>A minimal set of fields that uniquely identifies each row. In our design, MemberID and Email each qualify on their own.</dd></div>
            <div><dt>Primary key</dt><dd>The candidate chosen to identify rows. <strong>MemberID</strong> must be unique and cannot be null.</dd></div>
            <div><dt>Secondary key</dt><dd>The coursebook calls an unchosen candidate a secondary key. We can still look up a member by <strong>Email</strong>.</dd></div>
          </dl>
          <p className="reading-question">Why would adding FamilyName to MemberID be unnecessary?</p>
          <Reveal id="minimal" visible={revealed.has("minimal")} onToggle={toggleReveal} label="answer">
            <p>MemberID alone is enough. The two fields together would no longer form a minimal set.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Connect an actual foreign-key choice to referential integrity.",
      prompt: "The agency guarantees unique band names. Ask whether two members may both join Orbit, then try Echo. A foreign key can repeat on the many side.",
      source: "Coursebook Chapter 11. Textbook p. 161 · Question 11.01.",
      reference: "Textbook p. 161 · Question 11.01",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can a new member join Echo?</h2>
          <p><b>BandName</b> is the primary key of BAND. In MEMBER it is a <strong>foreign key</strong> that refers to that primary key.</p>
          <BandLink />
          <p className="reading-note">Referential integrity requires each non-null foreign key to match an existing referenced key.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Identify the two parts of a database index.",
      prompt: "Slot letters are an illustration of record locations. Ask whether the two tables have to be in the same order and what the index adds.",
      source: "Coursebook Chapter 11. Textbook p. 169 · Lesson 38 extract.",
      reference: "Textbook p. 169 · Lesson 38 extract",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>How can an index speed up a search?</h2>
          <p>We want member M2. The full records are stored in a different order from the index.</p>
          <IndexLookup />
          <p className="reading-note">Find the index definition in the <a href="../textbook/lesson-38/"><u>Lesson 38 textbook extract</u></a>, p. 169.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Build two developed answers, each linking a feature with its effect.",
      prompt: "Allow two minutes for independent writing. Award a pair of marks per explanation and accept separate arguments about access, consistency or independence.",
      source: "Adapted from 9618/13 M/J 2023 · Q4(a). Published question paper and mark scheme.",
      reference: "Adapted from 9618/13 M/J 2023 · Q4(a)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>How would a car rental shop benefit?</h2>
          <p className="reading-question">Describe two ways a relational database can overcome problems with a file-based system. <strong>[4]</strong></p>
          <Reveal id="benefits" visible={revealed.has("benefits")} onToggle={toggleReveal} label="two marking pairs">
            <dl className="reading-list">
              <div><dt>Less redundancy</dt><dd>Store each car’s details once in CAR. A booking only needs its registration number to refer to those details.</dd></div>
              <div><dt>Better privacy</dt><dd>Give the workshop a restricted view. Staff can see car details without access to customers’ contact information.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Check the four database terms in the published question.",
      prompt: "Ask for one term per clue and then reverse the exercise. Ask which table contains the foreign key.",
      source: "Adapted from 9618/13 M/J 2023 · Q4(b). Published question paper and mark scheme.",
      reference: "Adapted from 9618/13 M/J 2023 · Q4(b)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can you name all four?</h2>
          <ol>
            <li>A real-world object that the database describes.</li>
            <li>One row of data about a particular instance.</li>
            <li>A candidate key that was not selected as primary.</li>
            <li>A field in one table that refers to another table’s primary key.</li>
          </ol>
          <Reveal id="terms" visible={revealed.has("terms")} onToggle={toggleReveal} label="four terms">
            <p><b>1</b> Entity. <b>2</b> Tuple. <b>3</b> Secondary key. <b>4</b> Foreign key.</p>
          </Reveal>
          <p className="reading-note">Homework 36 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Contrast a repeated reference with a duplicated descriptive fact.",
      prompt: "Ask whether changing a tutor’s room would require changes to PUPIL in this design.",
      source: "Coursebook Chapter 11. Textbook p. 161 · Original practice.",
      reference: "Textbook p. 161 · Original practice",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Does every repeated value cause a problem?</h2>
          <div className="db8-cols">
            <Relation title="PUPIL" columns={["PupilID","TutorID"]} rows={[["P1","T4"],["P2","T4"]]} />
            <Relation title="TUTOR" columns={["TutorID","Room"]} rows={[["T4","B12"]]} />
          </div>
          <p className="reading-question">Why keep T4 twice in PUPIL but B12 only once in TUTOR?</p>
          <Reveal id="reuse" visible={revealed.has("reuse")} onToggle={toggleReveal} label="answer">
            <p>The two T4 entries describe different pupils’ links. The room is a fact about the tutor and should have one place to update.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Explain why referential integrity matters when a referenced record changes.",
      prompt: "Ask for the rule, the failed operation and its effect. A configured cascade is possible but is not automatic for all relationships.",
      source: "Adapted from 9618/12 M/J 2023 · Q2(b). Published question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2023 · Q2(b)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>What happens if a band is deleted?</h2>
          <p>Two members refer to Orbit. A user tries to delete Orbit from BAND.</p>
          <p className="reading-question">Explain why referential integrity matters here. <strong>[3]</strong></p>
          <Reveal id="delete" visible={revealed.has("delete")} onToggle={toggleReveal} label="sample response">
            <p>Every non-null BandName in MEMBER needs a matching key in BAND. The database can reject the deletion while members still refer to Orbit. This prevents orphan records.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Distinguish integrity constraints from verification.",
      prompt: "Ask which entry a constraint can reject and how the user would check the other.",
      source: "Coursebook Chapter 11. Textbook pp. 158–161 · Original practice.",
      reference: "Textbook pp. 158–161 · Original practice",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can a valid link still be wrong?</h2>
          <p>Orbit and Pulse both exist. A clerk enters Pulse for a musician who actually belongs to Orbit.</p>
          <p className="reading-question">Will the foreign-key check catch the mistake?</p>
          <Reveal id="accuracy" visible={revealed.has("accuracy")} onToggle={toggleReveal} label="answer">
            <p>No. Pulse is a valid key. The clerk needs to verify the entry against the original membership form.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="36" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-8"
      textbookHref="../textbook/lesson-36/" textbookLabel="Textbook pp.158–162"
      chapterNoteHref="../notes/chapters/#as-8" chapterNoteLabel="Chapter 8 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 8.1, p. 25 · Coursebook Chapter 11 pp. 158–162 · Chapter 8 ZNotes · Paper 1 questions and published mark schemes."
      sourceDetail="The band agency is adapted from Coursebook Tables 11.01–11.03. The index example previews p. 169 in Lesson 38. Practice adapts 9618/13 M/J 2023 Q4(a)–(b) and 9618/12 M/J 2023 Q2(b). The secondary key definition follows p. 161 and the alternatives accepted for Q4(b)."
    />
  );
}
