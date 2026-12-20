"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choose, Dependency, Relation } from "../_components/model-diagrams";
import "../_components/reading.css";
import "../_components/model-reading.css";

function VenueSplit() {
  const [split, select] = useState(0);
  return (
    <>
      <Choose label="Where to store the town" options={["Before the split", "Move town to VENUE"]} active={split} select={select} />
      {split ? (
        <div className="db8-cols">
          <Relation title="BOOKING" columns={["BookingID", "VenueName"]} rows={[["B1", "Hall"], ["B2", "Hall"]]} focus={(r, c) => r >= 0 && c === 1} />
          <Relation title="VENUE" columns={["VenueName", "Town"]} rows={[["Hall", "York"]]} focus={(r, c) => r === 0 && c === 0} />
        </div>
      ) : (
        <Relation title="BOOKING" columns={["BookingID", "VenueName", "Town"]} rows={[["B1", "Hall", "York"], ["B2", "Hall", "York"]]}
          focus={(r, c) => r >= 0 && c === 2} />
      )}
      <p aria-live="polite">{split ? "VenueName is now a foreign key in BOOKING. It points to the primary key in VENUE, where the town is stored once."
        : "Town is repeated for each booking at Hall. Correcting only one copy could make the other booking show a different town."}</p>
    </>
  );
}

function Dictionary() {
  const [entry, select] = useState(0);
  return (
    <>
      <Choose label="Inspect BAND" options={["Data", "Data dictionary"]} active={entry} select={select} />
      {entry ? (
        <Relation title="Metadata about BAND" columns={["Field", "Data type", "Rule"]}
          rows={[["BandName", "Text", "Primary key"], ["Members", "Integer", "At least 1"]]} />
      ) : (
        <Relation title="BAND" columns={["BandName", "Members"]} rows={[["Orbit", "5"], ["Pulse", "3"]]} />
      )}
      <p aria-live="polite">{entry ? "The DBMS maintains metadata, such as field names, data types, keys and validation rules, in its data dictionary."
        : "These rows hold facts about bands. Where would the DBMS find the rule that Members must be an integer?"}</p>
    </>
  );
}

function QueryBands() {
  const [choice, select] = useState(0);
  const rows = [["Orbit", "5"], ["Pulse", "3"], ["Loop", "4"]];
  const limit = [1, 4, 6][choice];
  const result = rows.filter(([, count]) => Number(count) >= limit);
  return (
    <>
      <Choose label="Filter by member count" options={["All bands", "At least 4", "At least 6"]} active={choice} select={select} />
      <div className="db8-cols">
        <Relation title="BAND" columns={["BandName", "Members"]} rows={rows} focus={r => r >= 0 && result.includes(rows[r])} />
        <div aria-live="polite">
          <Relation title={"Result · " + result.length + (result.length === 1 ? " row" : " rows")} columns={["BandName"]} rows={result.map(([name]) => [name])} />
          {!result.length && <p className="reading-note">No band meets this condition.</p>}
        </div>
      </div>
      <p>The <strong>query processor</strong> executes a request and returns matching data. The stored rows remain unchanged by this search.</p>
    </>
  );
}

function ProtectBookings() {
  const [problem, choose] = useState(0);
  const [shown, setShown] = useState(false);
  const cases = [
    ["Unknown venue", "A clerk enters Arena. No venue has this name.", "Data integrity", "Enforce the foreign key. Reject a booking with a venue name missing from VENUE."],
    ["Unauthorised edit", "Publicity staff should see a booking date but must not alter it.", "Access rights", "Grant the publicity group read access to the relevant fields and withhold update rights. Individuals can also be assigned permissions."],
    ["Lost records", "The agency’s disk fails. Yesterday’s booking data is lost.", "Backup and recovery", "Restore a recent, tested backup from separate storage. More frequent backups reduce the amount of new work at risk."],
  ];
  const [, incident, feature, action] = cases[problem];
  return (
    <>
      <Choose label="Database incident" options={cases.map(([name]) => name)} active={problem} select={i => { choose(i); setShown(false); }} />
      <p>{incident}</p>
      <div className="reading-reveal">
        <button type="button" aria-expanded={shown} onClick={() => setShown(!shown)}>{shown ? "Hide" : "Reveal"} DBMS feature</button>
        {shown && <div><p><strong>{feature}.</strong> {action}</p></div>}
      </div>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Reach third normal form", subtitle: "Dependencies, anomalies and complete designs", marks: 10,
    questions: [
      {
        id: "l38-1", marks: 3, lines: 3,
        prompt: <><b>State the conditions for a relation to be in 3NF.</b></>,
        answer: (
          <MarkPoints>
            <li>Each field is atomic and there are no repeating groups (1NF).</li>
            <li>Every non-key field depends on the whole key (2NF).</li>
            <li>No non-key field depends on another non-key field (3NF).</li>
          </MarkPoints>
        ),
      },
      {
        id: "l38-2", marks: 3, lines: 3,
        prompt: <><b>Distinguish partial dependency from transitive dependency.</b></>,
        answer: (
          <MarkPoints>
            <li>A partial dependency is a non-key attribute depending on only part of a composite key and is removed for 2NF.</li>
            <li>A transitive dependency is a non-key attribute depending on another non-key attribute rather than directly on the primary key and is removed for 3NF.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l38-3", marks: 4, lines: 5,
        prompt: <><b>Each employee belongs to one department. DepartmentID determines its name. Normalise EMPLOYEE(<u>EmployeeID</u>, EmployeeName, DepartmentID, DepartmentName) to 3NF.</b></>,
        answer: (
          <MarkPoints>
            <li>EMPLOYEE(<u>EmployeeID</u>, EmployeeName, DepartmentID) and DEPARTMENT(<u>DepartmentID</u>, DepartmentName).</li>
            <li>EMPLOYEE.DepartmentID is a foreign key referencing DEPARTMENT.DepartmentID.</li>
            <li>DepartmentName is moved because EmployeeID → DepartmentID → DepartmentName is a transitive dependency.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Use the DBMS", subtitle: "Metadata, models, integrity, security and tools", marks: 10,
    questions: [
      {
        id: "l38-4", marks: 4, lines: 4,
        prompt: <><b>Explain four DBMS features that address file-based problems.</b></>,
        answer: (
          <MarkPoints note="Any four explained">
            <li>Central data management reduces incompatible copies</li>
            <li>a data dictionary records structure/constraints</li>
            <li>a logical schema separates the model from physical storage</li>
            <li>Integrity constraints maintain valid data/links</li>
            <li>Access rights/views restrict users</li>
            <li>Backup/recovery restores data</li>
            <li>Data modelling documents entities and relationships.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l38-5", marks: 3, lines: 3,
        prompt: <><b>Define a data dictionary and give two examples of what it stores.</b></>,
        answer: (
          <MarkPoints note="Definition and any two examples">
            <li>A data dictionary stores metadata about the database structure.</li>
            <li>Examples include table or field names, data types, sizes, keys and relationships.</li>
            <li>Other examples include validation rules, defaults, indexes, user permissions and views.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l38-6", marks: 3, lines: 3,
        prompt: <><b>Distinguish a developer interface from a query processor.</b></>,
        answer: (
          <MarkPoints>
            <li>The developer interface provides tools to create tables, forms and reports.</li>
            <li>The query processor executes a query such as a SQL search and returns the matching rows.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 practice and transfer", subtitle: "Paper 1 normalisation and terminology", marks: 10,
    questions: [
      {
        id: "l38-7", marks: 4, lines: 5,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Redesign these car-hire records in 3NF. Underline primary keys and mark foreign keys.</b><p>BOOKING(CarRegistration, StartDate, EndDate, CarModel, CarColour, CustomerFirstName)</p><p>CUSTOMER(CustomerFirstName, CustomerLastName, EmailAddress, TelephoneNumber)</p><p>One booking is for one car and one customer. Names may repeat. Keep all fields and add IDs where needed.</p><p className="question-source">Adapted from 9618/13 M/J 2023 Q4(c)</p></>,
        answer: (
          <MarkPoints note="Check the three tables, their primary keys, both foreign keys in BOOKING and the placement of all fields.">
            <li>CAR(<u>CarRegistration</u>, CarModel, CarColour)</li>
            <li>CUSTOMER(<u>CustomerID</u>, CustomerFirstName, CustomerLastName, EmailAddress, TelephoneNumber)</li>
            <li>BOOKING(<u>BookingID</u>, CarRegistration, CustomerID, StartDate, EndDate)</li>
            <li>CarRegistration and CustomerID in BOOKING are foreign keys.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l38-8", marks: 4, lines: 4,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Describe (i) a data dictionary and (ii) a query processor. Name (iii) a product-independent database model and (iv) the tool used to build tables, forms and reports.</b><p className="question-source">Adapted from 9618/12 M/J 2023 Q2(a)</p></>,
        answer: (
          <MarkPoints>
            <li><strong>Data dictionary:</strong> metadata/structure.</li>
            <li><strong>Query processor:</strong> processes query conditions/SQL and returns results.</li>
            <li><strong>Logical schema:</strong> implementation-independent logical database model.</li>
            <li><strong>Developer interface:</strong> tools used to create database objects/interfaces such as tables, forms and reports.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l38-9", marks: 2, lines: 2,
        prompt: <><b>Explain two ways DBMS access rights protect data security.</b></>,
        answer: (
          <MarkPoints>
            <li>Rights can restrict which tables/fields/rows a user or group may view, and can separately restrict operations such as insert, update or delete.</li>
            <li>This applies least privilege and reduces unauthorised disclosure or modification.</li>
          </MarkPoints>
        ),
      },
    ],
  },
];

const homework = (
  <HomeworkSheet
    lessonNumber="38"
    title="Third Normal Form and DBMS Features"
    marks={30} minutes={45}
    syllabusLabel="SYLLABUS 8.1–8.2"
    sourceLabel="TEXTBOOK CH.11 · pp.166-170 + PAPER 1"
    instructions="Show functional dependencies before moving attributes. In every DBMS explanation, name the feature, what it stores or controls, and the problem it addresses."
    sections={homeworkSections}
    challenge={{
      id: "l38-challenge",
      prompt: <p><Mark>CHALLENGE</Mark> Explain why a database can be in 3NF yet still need integrity constraints and backups.</p>,
      answer: (
        <MarkPoints>
          <li>3NF controls structural dependencies and reduces anomalies</li>
          <li>It does not stop an invalid value, unauthorised update, hardware failure or accidental deletion.</li>
          <li>Domain/key/referential constraints protect validity, access rights protect authorised use, and backups support recovery.</li>
        </MarkPoints>
      ),
    }}
  />
);

export default function Lesson38Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Recall the whole-key test and introduce a different reason that a fact may be repeated.",
      prompt: "The booking schema has one field as its primary key. Ask students why a single-field key alone does not guarantee 3NF.",
      source: "Cambridge 9618 syllabus 2027–2029, section 8.1–8.2, pp. 25–26. Coursebook Chapter 11, pp. 166–170.",
      reference: "Textbook pp. 166–170",
      content: (
        <article className="reading-slide reading-compact db8 reading-cover reading-cover-tall">
          <h1>Third normal form and the DBMS</h1>
          <p>Two bookings have the same venue. If the venue’s address is wrong, how many records should we need to correct?</p>
          <SyllabusExtract lesson="38" width={1467} height={1236} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Identify a non-key field that depends on another non-key field.",
      prompt: "Assume each venue has a unique name. Read an arrow as determines. In this example BookingID is the only candidate key.",
      source: "Coursebook Chapter 11. Textbook p. 167 · Step 3.",
      reference: "Textbook p. 167 · Step 3",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can a 2NF table still repeat a fact?</h2>
          <p>Each booking uses one venue. In this agency, each venue name is unique and determines one town.</p>
          <div className="db8-schema">
            <p><b>BOOKING</b> (<u>BookingID</u>, VenueName, Town)</p>
          </div>
          <Dependency fields={["BookingID", "VenueName", "Town"]} />
          <p>This is a <strong>transitive dependency</strong>. BookingID determines Town through VenueName, another non-key field.</p>
          <p className="reading-note">There is no partial dependency because the key has just one field.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Use the dependency to decide which field moves and which field stays.",
      prompt: "Correct York to Leeds in the first layout. Ask how many cells need updating, then split the table and compare.",
      source: "Coursebook Chapter 11. Textbook p. 167 · Third normal form.",
      reference: "Textbook p. 167 · Third normal form",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Where should Town be stored?</h2>
          <p>For these designs, <b>third normal form (3NF)</b> requires 2NF and no non-key field depending on another non-key field.</p>
          <VenueSplit />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Verify that the four relations preserve the required facts.",
      prompt: "Trace an appearance to both BAND and BOOKING, then follow the venue key. This simplified design uses Town for the address and Members for the current band size.",
      source: "Coursebook Chapter 11. Textbook pp. 166–167 · Worked Example 11.02.",
      reference: "Textbook pp. 166–167 · Worked Example 11.02",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can we rebuild the whole booking?</h2>
          <div className="db8-schema">
            <p><b>BAND</b> (<u>BandName</u>, Members)</p>
            <p><b>BOOKING</b> (<u>BookingID</u>, Date, VenueName <i>FK</i>)</p>
            <p><b>VENUE</b> (<u>VenueName</u>, Town)</p>
            <p><b>BAND_BOOKING</b> (<u>BookingID</u> <i>FK</i>, <u>BandName</u> <i>FK</i>, Headlining)</p>
          </div>
          <p className="reading-question">At which table would you start to find the lead band for B1? How would you find its size and the event’s town?</p>
          <Reveal id="rebuild" visible={revealed.has("rebuild")} onToggle={toggleReveal} label="answer">
            <p>Find the B1 row with Headlining = Yes in BAND_BOOKING. Follow BandName to BAND for size. Follow BookingID to BOOKING, then VenueName to VENUE for town.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Distinguish database contents, management software and the logical design.",
      prompt: "Ask for one example of a design decision and one example of an action performed by the DBMS. Relate the first two steps to the coursebook agency.",
      source: "Coursebook Chapter 11. Textbook pp. 168–169 · DBMS.",
      reference: "Textbook pp. 168–169 · DBMS",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Who manages these tables?</h2>
          <p>A <b>Database Management System (DBMS)</b> is software that manages a database and controls access to it.</p>
          <dl className="reading-list">
            <div><dt>Data modelling</dt><dd>Identify entities, attributes and relationships. For example, one venue can host many bookings.</dd></div>
            <div><dt>Logical schema</dt><dd>Describe the tables, keys and links independently of a particular DBMS or physical storage method.</dd></div>
            <div><dt>Data management</dt><dd>Use the DBMS to create and maintain the tables. Shared records reduce the need for separate department files.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Distinguish a record from metadata describing its format.",
      prompt: "Ask what changes if Orbit gains a sixth member. Then ask what changes if the minimum permitted membership is raised to two.",
      source: "Coursebook Chapter 11. Textbook p. 169 · Data dictionary.",
      reference: "Textbook p. 169 · Data dictionary",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Does the database store its own rules?</h2>
          <p>Switch between two views of BAND. Which describes the structure of the table?</p>
          <Dictionary />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 28", core: true,
      focus: "Contrast tools for building database objects with processing a request.",
      prompt: "Before selecting At least 4 ask whether a band with exactly four members appears. Test At least 6 to distinguish an empty result from a failed query.",
      source: "Coursebook Chapter 11. Textbook p. 169 · DBMS tools.",
      reference: "Textbook p. 169 · DBMS tools",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Which tool finds the larger bands?</h2>
          <p>A <b>developer interface</b> provides tools to create database objects such as tables, forms and reports.</p>
          <QueryBands />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Separate correctness of links, permission to act and recovery after failure.",
      prompt: "Run all three scenarios. Ask the class to name the feature and explain the action before revealing each one.",
      source: "Coursebook Chapter 11. Textbook pp. 168–170 · Data security and integrity.",
      reference: "Textbook pp. 168–170 · Data security and integrity",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Which protection would help?</h2>
          <p className="reading-question">Choose a problem, then name the feature and explain how it helps.</p>
          <ProtectBookings />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Produce three complete relations with primary and foreign keys.",
      prompt: "Names can repeat. Allow new IDs. Award one each for the three appropriate tables, correct underlined primary keys, both booking foreign keys, and correct placement of all original fields.",
      source: "Adapted from 9618/13 M/J 2023 · Q4(c). Published question paper and mark scheme.",
      reference: "Adapted from 9618/13 M/J 2023 · Q4(c)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Redesign a car rental database</h2>
          <p>Each booking has one car and one customer. Names can repeat.</p>
          <div className="db8-schema" hidden={revealed.has("car")}>
            <p><b>BOOKING</b> (CarRegistration, StartDate, EndDate, CarModel, CarColour, CustomerFirstName)</p>
            <p><b>CUSTOMER</b> (CustomerFirstName, CustomerLastName, EmailAddress, TelephoneNumber)</p>
          </div>
          <p className="reading-question">Keep all fields. Write a 3NF design with underlined primary keys. <strong>[4]</strong></p>
          <Reveal id="car" visible={revealed.has("car")} onToggle={toggleReveal} label="3NF design">
            <div className="db8-schema">
              <p><b>CAR</b> (<u>CarRegistration</u>, CarModel, CarColour)</p>
              <p><b>CUSTOMER</b> (<u>CustomerID</u>, CustomerFirstName, CustomerLastName, EmailAddress, TelephoneNumber)</p>
              <p><b>BOOKING</b> (<u>BookingID</u>, CarRegistration <i>FK</i>, CustomerID <i>FK</i>, StartDate, EndDate)</p>
            </div>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Retrieve four terms without relying on their position on a diagram.",
      prompt: "Give thirty seconds to recall each term. For the opposite direction, ask a partner for the definition of one named tool.",
      source: "Adapted from 9618/12 M/J 2023 · Q2(a). Published question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2023 · Q2(a)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can you identify each DBMS feature?</h2>
          <p className="reading-question">A riding school stores lesson bookings. Name the four DBMS features. <strong>[4]</strong></p>
          <ol>
            <li>Stores metadata about the tables and fields.</li>
            <li>Executes a request and returns matching data.</li>
            <li>Describes the database independently of a particular product.</li>
            <li>Helps a developer build tables, forms and reports.</li>
          </ol>
          <Reveal id="features" visible={revealed.has("features")} onToggle={toggleReveal} label="four features">
            <p><b>1</b> Data dictionary. <b>2</b> Query processor. <b>3</b> Logical schema. <b>4</b> Developer interface.</p>
          </Reveal>
          <p className="reading-note">Homework 38 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Distinguish partial and transitive dependencies under exam conditions.",
      prompt: "Ask students to identify the determinant in each case. Each product has one description and each customer ID has one customer name.",
      source: "Coursebook Chapter 11. Textbook pp. 166–167 · Original practice.",
      reference: "Textbook pp. 166–167 · Original practice",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Which dependency breaks which rule?</h2>
          <div className="db8-schema">
            <p><b>ORDER_LINE</b> (<u>OrderID</u>, <u>ProductID</u>, Description, Quantity)</p>
            <p><b>SALE</b> (<u>OrderID</u>, CustomerID, CustomerName)</p>
          </div>
          <p>ProductID determines Description. CustomerID determines CustomerName. Which fact would you move in each case?</p>
          <Reveal id="dependencies" visible={revealed.has("dependencies")} onToggle={toggleReveal} label="two repairs">
            <dl className="reading-list">
              <div><dt>Partial</dt><dd>Move Description to PRODUCT. Only part of the order line key determines it, breaking 2NF.</dd></div>
              <div><dt>Transitive</dt><dd>Move CustomerName to CUSTOMER. It depends on OrderID through CustomerID, breaking 3NF.</dd></div>
            </dl>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Connect validation in Chapter 6 with data integrity.",
      prompt: "Award one mark for each valid check described in context, up to two marks in total.",
      source: "Adapted from 9618/12 M/J 2023 · Q2(c)(i). Published question paper and mark scheme.",
      reference: "Adapted from 9618/12 M/J 2023 · Q2(c)(i)",
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>Can a valid value still describe the wrong rider?</h2>
          <p>RiderLevel must be Beginner, Intermediate or Advanced.</p>
          <p className="reading-question">Describe two methods of validating this field. <strong>[2]</strong></p>
          <Reveal id="valid" visible={revealed.has("valid")} onToggle={toggleReveal} label="two checks">
            <p><b>Presence check.</b> Reject a blank entry.</p>
            <p><b>Lookup check.</b> Allow only one of the three permitted levels.</p>
            <p className="reading-note">A valid level may still be inaccurate. Verify it against the rider’s assessment.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Place user views, logical design and physical storage at different levels.",
      prompt: "This is textbook enrichment. The course requires a logical schema and access rights. It does not require memorising all three level names.",
      source: "Coursebook Chapter 11. Textbook p. 168 · Fig. 11.12.",
      reference: "Textbook p. 168 · Fig. 11.12",
      beyondSyllabus: true,
      content: (
        <article className="reading-slide reading-compact db8">
          <h2>How can departments share one database?</h2>
          <p className="reading-note">Textbook extension · Three levels of database design</p>
          <dl className="reading-list">
            <div><dt>External</dt><dd>Publicity staff see event dates and performers. Finance staff see payment details.</dd></div>
            <div><dt>Conceptual</dt><dd>A shared logical model describes how the agency’s tables relate to one another.</dd></div>
            <div><dt>Internal</dt><dd>The DBMS arranges the records and indexes in physical storage.</dd></div>
          </dl>
          <p>Changing the storage device need not change what publicity staff see.</p>
        </article>
      ),
    },
  ];

  return (
    <LessonShell
      lessonNumber="38" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-8"
      textbookHref="../textbook/lesson-38/" textbookLabel="Textbook pp.166–170"
      chapterNoteHref="../notes/chapters/#as-8" chapterNoteLabel="Chapter 8 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 8.1–8.2, pp. 25–26 · Coursebook Chapter 11 pp. 166–170 · Chapter 8 ZNotes · Paper 1 questions and published mark schemes."
      sourceDetail="Booking examples follow Coursebook Worked Example 11.02. Exam practice adapts 9618/13 M/J 2023 Q4(c), 9618/12 M/J 2023 Q2(a) and Q2(c)(i). The three-level architecture in the final slide is additional textbook context."
    />
  );
}
