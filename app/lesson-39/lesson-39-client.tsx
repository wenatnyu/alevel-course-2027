"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices } from "../_components/software-tools";
import { BandTable, Rows, Sql, bands } from "../_components/sql-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "../_components/sql-reading.css";

function BandDefinition() {
  const [part, setPart] = useState(0);
  const commands = [
    "CREATE DATABASE BandBooking;",
    "CREATE TABLE BAND (\n  BandName VARCHAR(25),\n  NumberOfMembers INTEGER\n);",
    "ALTER TABLE BAND\nADD PRIMARY KEY (BandName);",
  ];
  return (
    <>
      <Choices label="DDL step" options={["1 Database", "2 Table", "3 Primary key"]} selected={part} onChange={setPart} />
      <div className="db-split">
        <Sql>{commands[part]}</Sql>
        <div aria-live="polite">
          <p><strong>{["Create the database", "Define two fields", "Make the name unique"][part]}</strong></p>
          <p>{[
            "Create an empty database. Select BandBooking in the DBMS before running the next statement.",
            "Each field has a name and a type. A comma separates the definitions. The table has no rows yet.",
            "In this agency, every band name is unique. The DBMS now rejects a duplicate or missing name.",
          ][part]}</p>
        </div>
      </div>
      <p className="reading-note">The field called Members in Lesson 38 is NumberOfMembers in the textbook SQL.</p>
    </>
  );
}

function KeyCheck() {
  const [trial, setTrial] = useState(0);
  const name = ["Pulse", "Orbit", "Drift"][trial];
  const exists = bands.some(b => b.name === name);
  const repeated = name === "Orbit";
  return (
    <>
      <p>The link table already contains <b>(Orbit, B1)</b>. Its primary key is the pair (BandName, BookingID). Booking B1 exists.</p>
      <Choices label="Add a performance at B1" options={["Pulse", "Orbit", "Drift"]} selected={trial} onChange={setTrial} />
      <div className="db-split">
        <BandTable highlights={bands.flatMap((b, i) => b.name === name ? [i] : [])} />
        <div aria-live="polite">
          <p>Try to add <b>({name}, B1)</b>.</p>
          <p><strong>{!exists ? "Foreign key fails." : repeated ? "Primary key fails." : "Both checks pass."}</strong></p>
          <p>{!exists ? "There is no Drift row in BAND." : repeated ? "This band is already booked for B1. The pair would be duplicated." : "Pulse exists in BAND. This pair of values is new."}</p>
        </div>
      </div>
    </>
  );
}

function SingleTableQuery() {
  const [step, setStep] = useState(0);
  const hits = bands.filter(b => !step || b.size > 2);
  if (step === 2) hits.sort((a, b) => a.name.localeCompare(b.name));
  const query = "SELECT BandName\nFROM BAND" + (step ? "\nWHERE NumberOfMembers > 2" : "") + (step === 2 ? "\nORDER BY BandName" : "") + ";";
  return (
    <>
      <Choices label="Query clauses" options={["Select names", "Filter rows", "Sort names"]} selected={step} onChange={setStep} />
      <div className="db-tables">
        <BandTable highlights={bands.flatMap((b, i) => hits.includes(b) ? [i] : [])} />
        <Sql>{query}</Sql>
        <div aria-live="polite">
          <Rows label={"Result · " + hits.length + " rows"} fields={["BandName"]} rows={hits.map(b => [b.name])} />
        </div>
      </div>
      <p>{[
        "SELECT chooses the output columns. FROM names the source table. Without ORDER BY the row order is not guaranteed.",
        "WHERE keeps only bands with more than two members. We can test a field without displaying it.",
        "ORDER BY sorts the result in ascending order by default. Add DESC after BandName to reverse it.",
      ][step]}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Choosing fields", subtitle: "Match the storage type to the values", marks: 10,
    questions: [
      {
        id: "l39-1", marks: 3, lines: 3,
        prompt: <><b>Distinguish DDL, DML and SQL.</b></>,
        answer: (
          <MarkPoints>
            <li>DDL defines or changes the structure. <em>[1]</em></li>
            <li>DML reads or changes rows. <em>[1]</em></li>
            <li>SQL is the standard language that includes both sets of statements. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l39-2", marks: 4, lines: 4,
        prompt: <><b>Choose one SQL type for each field.</b> IsActive is yes or no. BirthDate is a calendar date. Score can include fractions. FamilyName holds up to 40 characters.</>,
        answer: (
          <MarkPoints>
            <li>IsActive → BOOLEAN <em>[1]</em></li>
            <li>BirthDate → DATE <em>[1]</em></li>
            <li>Score → REAL <em>[1]</em></li>
            <li>FamilyName → VARCHAR(40) <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l39-3", marks: 3, lines: 3,
        prompt: <><b>Explain how primary and foreign keys protect data integrity.</b></>,
        answer: (
          <MarkPoints>
            <li>A primary key is unique and cannot be null, so every row is identifiable.</li>
            <li>A foreign key links to another key.</li>
            <li>Each non-null foreign-key value must match a referenced row.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Defining tables", subtitle: "Use the same identifiers in each statement", marks: 10,
    questions: [
      {
        id: "l39-4", marks: 2, lines: 2,
        prompt: <><b>Write SQL to create a database called LibraryDB.</b></>,
        answer: (
          <><MarkPoints note="Check your statement">
            <li>Use CREATE DATABASE and the required database name.</li>
          </MarkPoints>
          <pre className="db-code">{"CREATE DATABASE LibraryDB;"}</pre></>
        ),
      },
      {
        id: "l39-5", marks: 6, lines: 6,
        prompt: <><b>Create the AUTHOR table.</b> AuthorID is its integer primary key. AuthorName has up to 60 characters. BirthDate stores a calendar date.</>,
        answer: (
          <><MarkPoints note="Check your statement">
            <li>Declare the three named fields with the specified data types and string length.</li>
            <li>Set AuthorID as the primary key.</li>
          </MarkPoints>
          <pre className="db-code">{"CREATE TABLE AUTHOR (\n  AuthorID INTEGER,\n  AuthorName VARCHAR(60),\n  BirthDate DATE,\n  PRIMARY KEY (AuthorID)\n);"}</pre></>
        ),
      },
      {
        id: "l39-6", marks: 2, lines: 3,
        prompt: <><b>BOOK already contains AuthorID.</b> Add a foreign key that links it to AUTHOR.AuthorID.</>,
        answer: (
          <><MarkPoints note="Check your statement">
            <li>Alter BOOK and name AuthorID as the foreign key.</li>
            <li>Reference the matching AUTHOR primary key.</li>
          </MarkPoints>
          <pre className="db-code">{"ALTER TABLE BOOK\nADD FOREIGN KEY (AuthorID)\nREFERENCES AUTHOR (AuthorID);"}</pre></>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 and query practice", subtitle: "Read field names and constraints before writing", marks: 10,
    questions: [
      {
        id: "l39-7", marks: 4, lines: 7,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Define STAFF using SQL.</b> Use the integer key StaffID, text fields StaffFirstName and StaffLastName, a one-letter Department and a yes/no flag RemoteWorker.<p className="question-source">Adapted from 9618/13 O/N 2025 Q5(b)</p></>,
        answer: (
          <><MarkPoints note="Check your statement">
            <li>Include every requested field, its type and any required string length.</li>
            <li>Use StaffID as the primary key.</li>
          </MarkPoints>
          <pre className="db-code">{"CREATE TABLE STAFF (\n  StaffID INTEGER,\n  StaffFirstName VARCHAR(40),\n  StaffLastName VARCHAR(40),\n  Department CHARACTER,\n  RemoteWorker BOOLEAN,\n  PRIMARY KEY (StaffID)\n);"}</pre></>
        ),
      },
      {
        id: "l39-8", marks: 2, lines: 3,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>EXAM_QUESTION has an ExamID field.</b> Use SQL to link it to the existing primary key ExamID in EXAM.<p className="question-source">Adapted from 9618/12 M/J 2024 Q4(c)</p></>,
        answer: (
          <><MarkPoints note="Check your statement">
            <li>Alter EXAM_QUESTION and identify ExamID as the foreign key.</li>
            <li>Reference EXAM and its matching key.</li>
          </MarkPoints>
          <pre className="db-code">{"ALTER TABLE EXAM_QUESTION\nADD FOREIGN KEY (ExamID)\nREFERENCES EXAM (ExamID);"}</pre></>
        ),
      },
      {
        id: "l39-9", marks: 4, lines: 4,
        prompt: <><b>Describe the result of this query.</b><pre className="db-code">{"SELECT StaffLastName FROM STAFF\nWHERE RemoteWorker = TRUE\nORDER BY StaffLastName;"}</pre></>,
        answer: (
          <MarkPoints>
            <li>Read the STAFF table. <em>[1]</em></li>
            <li>Keep rows where RemoteWorker is true. <em>[1]</em></li>
            <li>Return only the last names. <em>[1]</em></li>
            <li>Sort them in ascending order. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson39Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect normalisation to the statements that implement a design.",
      prompt: "Ask students which of the two tasks needs existing rows. The final query uses the first part of the DML list on page 27.",
      source: "Cambridge 9618 syllabus 2027–2029, section 8.3, pp. 26–27. Coursebook Chapter 11, pp. 170–172.",
      reference: "Textbook pp. 170–172",
      content: (
        <article className="reading-slide db-lesson reading-compact reading-cover reading-cover-tall">
          <h1>SQL · Defining tables and reading rows</h1>
          <p>The agency has designed its band tables. How do we create them and find bands with more than two members?</p>
          <SyllabusExtract lesson="39" width={1467} height={1359} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Identify SQL as the language used by the DBMS for both DDL and DML.",
      prompt: "Show the two statements and ask which could run on an empty database. The course follows the syllabus convention of treating SELECT as DML.",
      source: "Coursebook section 11.07. Textbook pp. 170–171 · §11.07.",
      reference: "Textbook pp. 170–171 · §11.07",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Are we changing the table or using its rows?</h2>
          <p><strong>Structured Query Language (SQL)</strong> is the standard language we use to give instructions to a relational DBMS.</p>
          <dl className="reading-list sw-notes">
            <div><dt>DDL</dt><dd><b>Data Definition Language</b> creates or alters the structure. For example, create BAND with two fields.</dd></div>
            <div><dt>DML</dt><dd><b>Data Manipulation Language</b> reads or changes stored data. For example, list band names or change one band’s size.</dd></div>
          </dl>
          <p className="reading-question">Add a field for the manager’s name. Then enter a name. Which is which?</p>
          <Reveal id="classify" visible={revealed.has("classify")} onToggle={toggleReveal} label="answer">
            <p>Adding the field is DDL. Storing a value in it is DML.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Select all seven named types and preserve identifiers with leading zeros.",
      prompt: "Ask students to point to a field for each example. The date and time shown are sample values, not SQL literals.",
      source: "Coursebook section 11.07. Textbook pp. 170–171 · Syllabus p. 26.",
      reference: "Textbook pp. 170–171 · Syllabus p. 26",
      content: (
        <article className="reading-slide db-lesson reading-compact db-types">
          <h2>Which data type keeps the value intact?</h2>
          <Rows label="Example fields for an agency" fields={["Value", "SQL type", "Reason"]} rows={[
            ["Y", "CHARACTER", "One character"],
            ["0047", "VARCHAR(8)", "A code of up to eight characters"],
            ["TRUE", "BOOLEAN", "A yes or no flag"],
            ["5", "INTEGER", "A whole number of members"],
            ["2.5", "REAL", "A duration in hours with a fraction"],
            ["2027-04-16", "DATE", "A calendar date"],
            ["19:30", "TIME", "A time of day"],
          ]} />
          <p className="reading-note">An integer stores 0047 as 47. Use text when the leading zeros are part of the identifier.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 15", core: true,
      focus: "Read and write CREATE DATABASE, CREATE TABLE and ALTER TABLE.",
      prompt: "Select the three steps in order. The agency assumes that no two bands use the same name. Ask what changes after each statement.",
      source: "Coursebook section 11.07. Textbook p. 170 · BandBooking.",
      reference: "Textbook p. 170 · BandBooking",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Build the BAND table in three steps</h2>
          <BandDefinition />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Reference the parent key from an existing child field.",
      prompt: "The original book uses a hyphen in the link name. We use BAND_BOOKING as a simple SQL identifier. BOOKING and its key already exist.",
      source: "Coursebook section 11.07. Textbook pp. 167, 170 · Linked tables.",
      reference: "Textbook pp. 167, 170 · Linked tables",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Where does the foreign key go?</h2>
          <p>One band can appear at many bookings. Each highlighted row references the same band.</p>
          <div className="db-split">
            <Rows label="BAND · primary key" fields={["BandName", "NumberOfMembers"]} rows={[["Orbit", 5], ["Kite", 2]]} focus={[0]} highlights={[0]} />
            <Rows label="BAND_BOOKING · foreign key to BAND" fields={["BandName", "BookingID"]} rows={[["Orbit", "B1"], ["Orbit", "B2"]]} focus={[0]} highlights={[0, 1]} />
          </div>
          <div className="db-split">
            <Sql>{"ALTER TABLE BAND_BOOKING\nADD FOREIGN KEY (BandName)\nREFERENCES BAND (BandName);"}</Sql>
            <div>
              <p><strong>ALTER TABLE</strong> names the table that holds the link.</p>
              <p><strong>REFERENCES</strong> names the table and key that supply valid values.</p>
            </div>
          </div>
          <p className="reading-question">Which table would you alter to link BookingID to BOOKING?</p>
          <Reveal id="fk" visible={revealed.has("fk")} onToggle={toggleReveal} label="SQL">
            <Sql>{"ALTER TABLE BAND_BOOKING\nADD FOREIGN KEY (BookingID) REFERENCES BOOKING (BookingID);"}</Sql>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Test duplicate pairs separately from a missing parent row.",
      prompt: "Ask the class to predict each outcome before choosing a band. The trials are independent and do not change the source table.",
      source: "Coursebook section 11.07. Textbook pp. 167, 170 · Key constraints.",
      reference: "Textbook pp. 167, 170 · Key constraints",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Which booking will be accepted?</h2>
          <KeyCheck />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Differentiate columns, filtering and order in a SELECT query.",
      prompt: "At each step ask the class to name the rows that remain. Predict the effect of >= 2 instead of > 2.",
      source: "Coursebook section 11.07. Textbook pp. 171–172 · Query.",
      reference: "Textbook pp. 171–172 · Query",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>How do four bands become two names?</h2>
          <SingleTableQuery />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 32", core: true,
      focus: "Write a complete CREATE TABLE statement with an appropriate primary key.",
      prompt: "The abbreviated layout uses the five original fields. Award structure, text types, numeric and Boolean types, and the primary key. Accept suitable lengths.",
      source: "Adapted from 9618/13 O/N 2025 · Q5(b). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/13 O/N 2025 · Q5(b)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Can you define STAFF from one record?</h2>
          <p className="reading-question">Define <b>STAFF</b>. StaffID is a unique whole number. StaffFirstName and StaffLastName are text. Department is one letter. RemoteWorker is yes or no. <strong>[4]</strong></p>
          <Reveal id="staff" visible={revealed.has("staff")} onToggle={toggleReveal} label="model SQL and marks">
            <div className="db-split">
              <Sql>{"CREATE TABLE STAFF (\n  StaffID INTEGER,\n  StaffFirstName VARCHAR(40),\n  StaffLastName VARCHAR(40),\n  Department CHARACTER,\n  RemoteWorker BOOLEAN,\n  PRIMARY KEY (StaffID)\n);"}</Sql>
              <ol>
                <li>Table name, brackets and commas.</li>
                <li>Suitable types for both names and Department.</li>
                <li>Suitable types for StaffID and RemoteWorker.</li>
                <li>StaffID as primary key.</li>
              </ol>
            </div>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Choose ALTER rather than creating another table.",
      prompt: "One mark for changing the correct table, one for a correct foreign key and reference. ExamID is already a field in EXAM_QUESTION.",
      source: "Adapted from 9618/12 M/J 2024 · Q4(c). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/12 M/J 2024 · Q4(c)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>How do we link an existing exam question?</h2>
          <p><b>EXAM</b> has primary key ExamID. Each <b>EXAM_QUESTION</b> row already has an ExamID, but the link has not been defined.</p>
          <p className="reading-question">Write SQL to enforce this relationship. <strong>[2]</strong></p>
          <Reveal id="exam" visible={revealed.has("exam")} onToggle={toggleReveal} label="model SQL">
            <Sql>{"ALTER TABLE EXAM_QUESTION\nADD FOREIGN KEY (ExamID)\nREFERENCES EXAM (ExamID);"}</Sql>
            <p>Alter the child table. Reference the existing key in EXAM.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Predict the output and describe its order without showing the field used for filtering.",
      prompt: "Ask for the number of output columns, the effect of the condition and the order. Refer back to the agency’s opening question.",
      source: "Coursebook section 11.07. Textbook p. 172 · Original practice.",
      reference: "Textbook p. 172 · Original practice",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Read this query without running it</h2>
          <div className="db-split">
            <BandTable />
            <div>
              <Sql>{"SELECT BandName\nFROM BAND\nWHERE NumberOfMembers > 2\nORDER BY BandName DESC;"}</Sql>
              <p>Which column and which rows appear, in what order?</p>
            </div>
          </div>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="result">
            <p>Only BandName appears. Pulse comes first, then Orbit. Kite and Nova have exactly two members, so they fail the condition.</p>
          </Reveal>
          <p className="reading-note">Homework 39 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Design fields from sample values rather than their apparent numeric appearance.",
      prompt: "An example ExamID starts with 00. Use a character type. Accept other appropriate lengths. The question uses Level as the field name.",
      source: "Adapted from 9618/12 M/J 2024 · Q4(b). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/12 M/J 2024 · Q4(b)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>What happens to the zeros in ExamID?</h2>
          <p className="reading-question">Define <b>EXAM</b> from these values. ExamID uniquely identifies an exam and must retain its leading zeros. <strong>[3]</strong></p>
          <dl className="db-record" aria-label="EXAM sample row">
            <div><dt>ExamID</dt><dd>00956124</dd></div>
            <div><dt>Subject</dt><dd>Computer Science</dd></div>
            <div><dt>Level</dt><dd>2</dd></div>
            <div><dt>TotalMarks</dt><dd>75</dd></div>
          </dl>
          <Reveal id="examcreate" visible={revealed.has("examcreate")} onToggle={toggleReveal} label="model SQL">
            <Sql>{"CREATE TABLE EXAM (\n  ExamID VARCHAR(8), Subject VARCHAR(40),\n  Level INTEGER, TotalMarks INTEGER,\n  PRIMARY KEY (ExamID)\n);"}</Sql>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Find a missing comma and an invalid primary key reference.",
      prompt: "Ask students to separate the punctuation error from the undefined field. Band names are unique in this model.",
      source: "Coursebook section 11.07. Textbook p. 170 · Original practice.",
      reference: "Textbook p. 170 · Original practice",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Find the two mistakes</h2>
          <div className="db-split">
            <Sql>{"CREATE TABLE BAND (\n  BandName VARCHAR(25)\n  NumberOfMembers INTEGER,\n  PRIMARY KEY (BandID)\n);"}</Sql>
            <p>The agency uses the name of the band as its unique identifier. Which two edits will make this statement match the design?</p>
          </div>
          <Reveal id="repair" visible={revealed.has("repair")} onToggle={toggleReveal} label="corrections">
            <p>Insert a comma after <code>VARCHAR(25)</code>. Replace <code>BandID</code> with <code>BandName</code> because that is the key field defined in the table.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Recognise the difference between a schema change and a query.",
      prompt: "Keep the focus on choosing the operation. Row changes are covered in Lesson 40.",
      source: "Coursebook section 11.07. Textbook pp. 170–172 · Original practice.",
      reference: "Textbook pp. 170–172 · Original practice",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Is it a new field or a new value?</h2>
          <ol>
            <li>Add a field to store a band’s rehearsal time.</li>
            <li>Store 18:30 for Orbit in the new field.</li>
            <li>Display every field for all bands in name order.</li>
          </ol>
          <Reveal id="next" visible={revealed.has("next")} onToggle={toggleReveal} label="classification and query">
            <p>The first change needs DDL and a TIME field. The second uses DML to update Orbit’s row. The third is a DML query.</p>
            <Sql>{"SELECT * FROM BAND\nORDER BY BandName;"}</Sql>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="39" title="SQL · Defining tables and reading rows" marks={30} minutes={45}
      syllabusLabel="SYLLABUS 8.3" sourceLabel="TEXTBOOK CH.11 · pp.170–172 + PAPER 1"
      instructions="Use the field names given. Check the type of each field and the table that owns each key."
      sections={homeworkSections}
      challenge={{
        id: "l39-challenge",
        prompt: <p>Write SQL to create TEAM(TeamID, TeamName) and PLAYER(PlayerID, PlayerName, TeamID). Use integer IDs and a foreign key. Why create TEAM first?</p>,
        answer: <><pre className="db-code">{"CREATE TABLE TEAM (\n  TeamID INTEGER PRIMARY KEY, TeamName VARCHAR(40)\n);\nCREATE TABLE PLAYER (\n  PlayerID INTEGER PRIMARY KEY, PlayerName VARCHAR(40),\n  TeamID INTEGER, FOREIGN KEY (TeamID) REFERENCES TEAM (TeamID)\n);"}</pre><p>The referenced TEAM key must exist before we define the link in PLAYER.</p></>,
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="39" minimal defaultCoreOnly slides={slides} homework={homework}
      courseMapHref="../#as-8" textbookHref="../textbook/lesson-39/" textbookLabel="Textbook pp.170–172"
      chapterNoteHref="../notes/chapters/#as-8" chapterNoteLabel="Chapter 8 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 8.3 · Coursebook 11.07 pp.170–172 · Chapter 8 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Practice adapts 9618/13 O/N 2025 Q5(b) and 9618/12 M/J 2024 Q4(b)–(c). The agency examples follow Worked example 11.02 with classroom records. BAND_BOOKING uses an underscore for the link table."
    />
  );
}
