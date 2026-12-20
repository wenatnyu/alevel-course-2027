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

function AggregateLab() {
  const [choice, choose] = useState(0);
  const [filter, change] = useState(0);
  const group = bands.filter(b => !filter || b.size > 2);
  const total = group.reduce((sum, b) => sum + b.size, 0);
  const values = group.map(b => b.size).join(" + ");
  const expression = ["COUNT(*)", "SUM(NumberOfMembers)", "AVG(NumberOfMembers)"][choice];
  return (
    <>
      <Choices label="Summary function" options={["COUNT", "SUM", "AVG"]} selected={choice} onChange={choose} />
      <div className="db-split">
        <BandTable highlights={bands.flatMap((b, i) => group.includes(b) ? [i] : [])} />
        <div className="db-stack" aria-live="polite">
          <Sql>{"SELECT " + expression + "\nFROM BAND" + (filter ? "\nWHERE NumberOfMembers > 2" : "") + ";"}</Sql>
          <p><strong>{[group.length + " bands", values + " = " + total + " members", "(" + values + ") ÷ " + group.length + " = " + total / group.length][choice]}</strong></p>
        </div>
      </div>
      <Choices label="Rows included" options={["All bands", "More than two members"]} selected={filter} onChange={change} />
      <p>COUNT(*) counts rows. SUM adds the values. AVG gives their arithmetic mean.</p>
    </>
  );
}

// A band can play at several bookings. This is a small extract of the agency's link table.
const appearances = [
  ["Orbit", "B1"], ["Pulse", "B1"], ["Orbit", "B2"], ["Kite", "B2"], ["Orbit", "B3"],
];

function GroupLab() {
  const [by, change] = useState(0);
  const field = by === 0 ? "BandName" : "BookingID";
  const names = [...new Set(appearances.map(row => row[by]))].sort();
  const [selected, select] = useState(0);
  const result = names.map(name => [name, appearances.filter(row => row[by] === name).length]);
  return (
    <>
      <div className="db-group-controls">
        <Choices label="Group rows by" options={["By band", "By booking"]} selected={by} onChange={i => { change(i); select(0); }} />
        <Choices label="Highlight one group" options={names} selected={selected} onChange={select} />
      </div>
      <div className="db-split">
        <Rows label="BAND_BOOKING" fields={["BandName", "BookingID"]} rows={appearances}
          highlights={appearances.flatMap((row, i) => row[by] === names[selected] ? [i] : [])} />
        <div aria-live="polite">
          <Sql>{"SELECT " + field + ", COUNT(*)\nFROM BAND_BOOKING\nGROUP BY " + field + "\nORDER BY " + field + ";"}</Sql>
          <Rows label="Result" fields={[field, "COUNT(*)"]} rows={result} highlights={[selected]} />
        </div>
      </div>
      <p className="reading-note">Each group produces one result row. Choose a value above to find the rows counted for it.</p>
    </>
  );
}

const slots = [["B1", "Hall"], ["B2", "Hall"], ["B3", "Park"], ["B4", "Loft"]];
function JoinLab() {
  const [slot, select] = useState(0);
  const [id, venue] = slots[slot];
  const matches = appearances.flatMap(([name, booking], i) => booking === id ? [{ name, i }] : []);
  return (
    <>
      <Choices label="Follow a booking" options={slots.map(row => row[0])} selected={slot} onChange={select} />
      <div className="db-tables">
        <Rows label="BOOKING" fields={["BookingID", "VenueName"]} rows={slots} focus={[0]} highlights={[slot]} />
        <Rows label="BAND_BOOKING" fields={["BandName", "BookingID"]} rows={appearances} focus={[1]} highlights={matches.map(m => m.i)} />
        <div aria-live="polite">
          <Rows label={"Matches for " + id} fields={["VenueName", "BandName"]} rows={matches.map(m => [venue, m.name])} />
          {!matches.length && <p className="reading-note">No matching appearance. This booking contributes no rows.</p>}
        </div>
      </div>
      <p>An <strong>INNER JOIN</strong> produces one row per matching pair. Match the two BookingID columns, even when neither is shown in the result.</p>
    </>
  );
}

function ChangeRows() {
  const [operation, select] = useState(0);
  const [after, apply] = useState(0);
  const source = bands.slice(0, 3);
  const changed = [
    [...source, { name: "Nova", size: 2 }],
    source.map(b => b.name === "Orbit" ? { ...b, size: 6 } : b),
    source.filter(b => b.name !== "Kite"),
  ][operation];
  const visible = after ? changed : source;
  const target = ["Nova", "Orbit", "Kite"][operation];
  const statements = [
    "INSERT INTO BAND\n  (BandName, NumberOfMembers)\nVALUES ('Nova', 2);",
    "UPDATE BAND\nSET NumberOfMembers = 6\nWHERE BandName = 'Orbit';",
    "DELETE FROM BAND\nWHERE BandName = 'Kite';",
  ];
  return (
    <>
      <Choices label="Change a standalone sample table" options={["INSERT", "UPDATE", "DELETE"]} selected={operation} onChange={i => { select(i); apply(0); }} />
      <div className="db-split">
        <div>
          <Sql>{statements[operation]}</Sql>
          <Choices label="Preview data" options={["Before", "After"]} selected={after} onChange={apply} />
        </div>
        <div aria-live="polite">
          <Rows label={"BAND · " + (after ? "after" : "before")} fields={["BandName", "NumberOfMembers"]}
            rows={visible.map(b => [b.name, b.size])}
            highlights={visible.flatMap((band, i) => band.name === target ? [i] : [])} />
        </div>
      </div>
      <p>{["Match each value to its field. Text goes in quotes and the number is unquoted.", "SET says what changes. WHERE limits the change to Orbit. Without WHERE every row would change.", "WHERE limits deletion to Kite. Without it every row would be removed. The table definition would remain."][operation]}</p>
      <p className="reading-note">Each example starts from the same three rows in an independent table with no referencing records.</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Reading a query", subtitle: "Decide what one output row represents", marks: 10,
    questions: [
      {
        id: "l40-1", marks: 4, lines: 4,
        prompt: <><b>Explain the role of SELECT, FROM, WHERE and ORDER BY.</b></>,
        answer: (
          <MarkPoints>
            <li>SELECT lists the columns or expressions returned. <em>[1]</em></li>
            <li>FROM names the source tables. <em>[1]</em></li>
            <li>WHERE filters rows. <em>[1]</em></li>
            <li>ORDER BY sorts the result, ascending by default. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l40-2", marks: 3, lines: 3,
        prompt: <><b>BAND contains four sizes, 3, 2, 5 and 2.</b> Give the results of SUM(NumberOfMembers), COUNT(*) and AVG(NumberOfMembers).</>,
        answer: (
          <MarkPoints>
            <li>SUM adds the values to give 12. <em>[1]</em></li>
            <li>COUNT(*) gives 4 rows. <em>[1]</em></li>
            <li>AVG divides 12 by 4 to give 3. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l40-3", marks: 3, lines: 3,
        prompt: <><b>BAND_BOOKING lists Orbit twice and Pulse once.</b> Explain what GROUP BY does here and give both output rows.<pre className="db-code">{"SELECT BandName, COUNT(*) FROM BAND_BOOKING\nGROUP BY BandName ORDER BY BandName;"}</pre></>,
        answer: (
          <MarkPoints>
            <li>Rows with the same BandName form a group.</li>
            <li>COUNT(*) counts rows in each group.</li>
            <li>The output in order is Orbit, 2 then Pulse, 1.</li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Joining and changing rows", subtitle: "Each question is independent", marks: 10,
    questions: [
      {
        id: "l40-4", marks: 3, lines: 4,
        prompt: <><b>Write SQL to display each book title with its author’s name.</b> Use BOOK(Title, AuthorID) and AUTHOR(AuthorID, AuthorName).</>,
        answer: (
          <><MarkPoints note="Check your query">
            <li>Select the book title and author name.</li>
            <li>Join BOOK and AUTHOR on their matching AuthorID fields.</li>
          </MarkPoints>
          <pre className="db-code">{"SELECT BOOK.Title, AUTHOR.AuthorName\nFROM BOOK INNER JOIN AUTHOR\nON BOOK.AuthorID = AUTHOR.AuthorID;"}</pre></>
        ),
      },
      {
        id: "l40-5", marks: 3, lines: 3,
        prompt: <><b>Update the BOOK row with BookID 17.</b> Set the Boolean field InStock to FALSE.</>,
        answer: (
          <><MarkPoints note="Check your query">
            <li>Set InStock to FALSE in BOOK.</li>
            <li>Restrict the change to BookID 17.</li>
          </MarkPoints>
          <pre className="db-code">{"UPDATE BOOK\nSET InStock = FALSE\nWHERE BookID = 17;"}</pre></>
        ),
      },
      {
        id: "l40-6", marks: 2, lines: 3,
        prompt: <><b>Insert one row into MEMBER(MemberID, MemberName, Active).</b> The values are 205, Ari Khan and TRUE.</>,
        answer: (
          <><MarkPoints note="Check your query">
            <li>Identify the MEMBER fields in order.</li>
            <li>Match each value to its field and quote the text.</li>
          </MarkPoints>
          <pre className="db-code">{"INSERT INTO MEMBER (MemberID, MemberName, Active)\nVALUES (205, 'Ari Khan', TRUE);"}</pre></>
        ),
      },
      {
        id: "l40-7", marks: 2, lines: 2,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Delete all completed placements.</b> The table is PLACEMENT and the Boolean field is Complete.<p className="question-source">Adapted from 9618/11 O/N 2025 Q2(c)(i)</p></>,
        answer: (
          <><MarkPoints note="Check your query">
            <li>Delete rows from PLACEMENT.</li>
            <li>Restrict the deletion to completed placements.</li>
          </MarkPoints>
          <pre className="db-code">{"DELETE FROM PLACEMENT\nWHERE Complete = TRUE;"}</pre></>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 and query practice", subtitle: "Use the schema supplied for each question", marks: 10,
    questions: [
      {
        id: "l40-8", marks: 5, lines: 6,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>List ProductID, ProductName and ComplaintDetails for ratings of 5 or less, highest rating first.</b><p>PRODUCT(ProductID, ProductName, Rating)</p><p>COMPLAINT(ComplaintID, ProductID, ComplaintDetails)</p><p className="question-source">Adapted from 9618/13 O/N 2025 Q5(c)</p></>,
        answer: (
          <><MarkPoints note="Check your query">
            <li>Select the product ID, product name and complaint details.</li>
            <li>Join both tables on the product identifier.</li>
          </MarkPoints>
          <pre className="db-code">{"SELECT PRODUCT.ProductID, PRODUCT.ProductName,\n       COMPLAINT.ComplaintDetails\nFROM PRODUCT INNER JOIN COMPLAINT\nON PRODUCT.ProductID = COMPLAINT.ProductID\nWHERE PRODUCT.Rating <= 5\nORDER BY PRODUCT.Rating DESC;"}</pre></>
        ),
      },
      {
        id: "l40-9", marks: 4, lines: 5,
        prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Write SQL to add this product.</b><p>PRODUCT(ProductID, ProductName, QuantityInBox, Cost, SupplierID)</p><p>Use 002323, Blue ball point 2mm, 50, 5.00 and SFX223, in that order. Both IDs are text.</p><p className="question-source">Adapted from 9618/13 M/J 2025 Q6(b)</p></>,
        answer: (
          <><MarkPoints note="Check your query">
            <li>Use the named PRODUCT fields in the correct order.</li>
            <li>Quote text values and preserve the leading zeros in the product ID.</li>
          </MarkPoints>
          <pre className="db-code">{"INSERT INTO PRODUCT\n  (ProductID, ProductName, QuantityInBox, Cost, SupplierID)\nVALUES ('002323', 'Blue ball point 2mm', 50, 5.00, 'SFX223');"}</pre></>
        ),
      },
      {
        id: "l40-10", marks: 1, lines: 2,
        prompt: <><b>Why must the ProductID above be quoted?</b></>,
        answer: <p>It is text. The quotes preserve the leading zeros in 002323. <em>[1]</em></p>,
      },
    ],
  },
];

export default function Lesson40Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect a booking to multiple rows of the agency’s link table.",
      prompt: "Recall the composite key in BAND_BOOKING. Ask whether five appearances must mean five different bands.",
      source: "Cambridge 9618 syllabus 2027–2029, section 8.3, p. 27. Coursebook Chapter 11, pp. 171–176.",
      reference: "Textbook pp. 171–176",
      content: (
        <article className="reading-slide db-lesson reading-compact reading-cover">
          <h1>SQL · Summaries, joins and changes</h1>
          <p>The agency has five appearances on its list. How many different bands will play, and where?</p>
          <SyllabusExtract lesson="40" width={1467} height={351} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Choose a function and apply it to just the qualifying rows.",
      prompt: "Compare 4, 12 and 3 for all rows. Switch to more than two members and predict 2, 8 and 4. All field values here are present.",
      source: "Coursebook section 11.07. Textbook p. 172 · Aggregates.",
      reference: "Textbook p. 172 · Aggregates",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Are we counting bands or people?</h2>
          <AggregateLab />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 11", core: true,
      focus: "Group the same data by two different fields.",
      prompt: "Choose Orbit and count its three rows. Group by BookingID instead. Point out that ORDER BY makes the output order explicit.",
      source: "Coursebook section 11.07. Textbook p. 172 · GROUP BY.",
      reference: "Textbook p. 172 · GROUP BY",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>What does one row of the answer mean?</h2>
          <GroupLab />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 15", core: true,
      focus: "Follow a join key and account for repeated and unmatched values.",
      prompt: "Select B1, then B3 and B4. Ask how a single booking can contribute two rows or none. Only the selected booking’s contribution is displayed.",
      source: "Coursebook section 11.07. Textbook pp. 172–173 · INNER JOIN.",
      reference: "Textbook pp. 172–173 · INNER JOIN",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Where will each band play?</h2>
          <JoinLab />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Construct SELECT, FROM, INNER JOIN and ON for two tables.",
      prompt: "Cover the ON line and ask which two fields must match. BOOKING holds VenueName and BAND_BOOKING holds BandName.",
      source: "Coursebook section 11.07. Textbook pp. 172–173 · Joining two tables.",
      reference: "Textbook pp. 172–173 · Joining two tables",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>How do we write the join?</h2>
          <div className="db-stack">
            <Sql>{"SELECT BOOKING.VenueName, BAND_BOOKING.BandName\nFROM BOOKING INNER JOIN BAND_BOOKING\nON BOOKING.BookingID = BAND_BOOKING.BookingID\nWHERE BOOKING.BookingID = 'B1';"}</Sql>
          </div>
          <p><strong>ON</strong> matches rows between tables. <strong>WHERE</strong> keeps only B1. Prefixing BookingID with its table name removes ambiguity.</p>
          <p className="reading-question">B1 is at Hall. Orbit and Pulse both play there. What rows appear?</p>
          <Reveal id="join" visible={revealed.has("join")} onToggle={toggleReveal} label="two rows">
            <p>Hall with Orbit, and Hall with Pulse. Either row may appear first because the query has no ORDER BY.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 24", core: true,
      focus: "Compare adding a row, changing a field and removing a row.",
      prompt: "For each statement ask students for the final row count before selecting After. Stress how WHERE controls UPDATE and DELETE.",
      source: "Coursebook section 11.07. Textbook pp. 171, 173 · Data maintenance.",
      reference: "Textbook pp. 171, 173 · Data maintenance",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Which rows will change?</h2>
          <ChangeRows />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 28", core: true,
      focus: "Match the order and types in INSERT INTO to a supplied record.",
      prompt: "Use the product name printed in the question paper. The published example spaces the unit differently. The ProductID and SupplierID are strings.",
      source: "Adapted from 9618/13 M/J 2025 · Q6(b). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/13 M/J 2025 · Q6(b)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Can you preserve the leading zeros?</h2>
          <p className="reading-question">Write SQL to insert this record into <b>PRODUCT</b>. The two IDs are text. <strong>[4]</strong></p>
          <dl className="db-record">
            <div><dt>ProductID</dt><dd>002323</dd></div>
            <div><dt>ProductName</dt><dd>Blue ball point 2mm</dd></div>
            <div><dt>QuantityInBox</dt><dd>50</dd></div>
            <div><dt>Cost</dt><dd>5.00</dd></div>
            <div><dt>SupplierID</dt><dd>SFX223</dd></div>
          </dl>
          <Reveal id="insert" visible={revealed.has("insert")} onToggle={toggleReveal} label="model SQL">
            <Sql>{"INSERT INTO PRODUCT\n  (ProductID, ProductName, QuantityInBox, Cost, SupplierID)\nVALUES ('002323', 'Blue ball point 2mm', 50, 5.00, 'SFX223');"}</Sql>
            <p className="reading-note">Check the table, VALUES with brackets, three quoted strings and two numeric values.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 32", core: true,
      focus: "Assign each requested field to its source before writing SQL.",
      prompt: "Ask students to draw a line between the two ProductID fields. The original rating belongs to PRODUCT. Do not add it to the three requested columns.",
      source: "Adapted from 9618/13 O/N 2025 · Q5(c). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/13 O/N 2025 · Q5(c)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Can Rating sort rows without appearing?</h2>
          <p className="reading-question">List ProductID, ProductName and ComplaintDetails for products rated at most 5, highest rating first. <strong>[5]</strong></p>
          <div className="db-sentence">
            <p><b>PRODUCT</b> (ProductID, ProductName, Rating)</p>
            <p><b>COMPLAINT</b> (ComplaintID, ProductID, ComplaintDetails)</p>
          </div>
          <Reveal id="rating" visible={revealed.has("rating")} onToggle={toggleReveal} label="model SQL">
            <Sql>{"SELECT PRODUCT.ProductID, PRODUCT.ProductName,\n       COMPLAINT.ComplaintDetails\nFROM PRODUCT INNER JOIN COMPLAINT\nON PRODUCT.ProductID = COMPLAINT.ProductID\nWHERE PRODUCT.Rating <= 5\nORDER BY PRODUCT.Rating DESC;"}</Sql>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 36", core: true,
      focus: "Use DELETE FROM with the correct Boolean condition.",
      prompt: "The sample retains the four original placement IDs and completion flags. Reward naming PLACEMENT and applying the Boolean condition.",
      source: "Adapted from 9618/11 O/N 2025 · Q2(c)(i). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q2(c)(i)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Which placements should disappear?</h2>
          <div className="db-split">
            <Rows label="PLACEMENT · two fields shown" fields={["PlacementID", "Complete"]} rows={[["PC001","TRUE"],["PC002","FALSE"],["PC003","FALSE"],["PC004","TRUE"]]} />
            <div>
              <p className="reading-question">Write SQL to delete all completed placements. <strong>[2]</strong></p>
              <p>Predict which IDs will remain.</p>
            </div>
          </div>
          <Reveal id="delete" visible={revealed.has("delete")} onToggle={toggleReveal} label="SQL and remaining IDs">
            <Sql>{"DELETE FROM PLACEMENT\nWHERE Complete = TRUE;"}</Sql>
            <p>PC002 and PC003 remain. Each has Complete set to FALSE.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Read grouped output and explain one missing booking.",
      prompt: "Use the same link rows as slide 3. Ask students to account for all five appearances and to predict the effect of filtering before grouping.",
      source: "Coursebook section 11.07. Textbook pp. 172–173 · Original practice.",
      reference: "Textbook pp. 172–173 · Original practice",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>What happened to the five appearances?</h2>
          <div className="db-split">
            <Rows label="BAND_BOOKING" fields={["BandName", "BookingID"]} rows={appearances} />
            <div>
              <Sql>{"SELECT BandName, COUNT(*)\nFROM BAND_BOOKING\nGROUP BY BandName\nORDER BY BandName;"}</Sql>
              <p>How many bands will play? How many times does each play?</p>
            </div>
          </div>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="result">
            <p>Kite plays once, Orbit three times and Pulse once. Three bands, five appearances.</p>
          </Reveal>
          <p className="reading-note">Homework 40 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Use AS when the question asks for an appropriate title.",
      prompt: "The mark scheme allows a suitable counted field. Without GROUP BY, COUNT(*) returns 0 when no rows qualify. The alias gives the output column its requested name.",
      source: "Adapted from 9618/11 O/N 2025 · Q2(c)(ii). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/11 O/N 2025 · Q2(c)(ii)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Which count needs a name?</h2>
          <p className="reading-question">Count completed rows in PLACEMENT for StudentID LDEA01 at CompanyID NEAM. Give the count a suitable heading. <strong>[4]</strong></p>
          <Reveal id="count" visible={revealed.has("count")} onToggle={toggleReveal} label="model SQL">
            <Sql>{"SELECT COUNT(*) AS TotalPlacements\nFROM PLACEMENT\nWHERE StudentID = 'LDEA01'\n  AND CompanyID = 'NEAM'\n  AND Complete = TRUE;"}</Sql>
            <p>The three conditions must all hold for one row. AS supplies the result heading.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Group only rows with a matching uncollected order.",
      prompt: "The exam calls its table ORDER. The exercise renames it SALES_ORDER to avoid a reserved word. Include CustomerID in the grouping so customers who share a name remain separate.",
      source: "Adapted from 9618/13 M/J 2025 · Q6(c). Paper 1 question paper and published mark scheme.",
      reference: "Adapted from 9618/13 M/J 2025 · Q6(c)",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>What does filtering before grouping change?</h2>
          <p><b>CUSTOMER</b> (CustomerID, CustomerName) and <b>SALES_ORDER</b> (OrderID, CustomerID, Collected) share CustomerID.</p>
          <p className="reading-question">For each customer with uncollected orders, display their name and the number still to collect. Give the count a heading. <strong>[4]</strong></p>
          <Reveal id="orders" visible={revealed.has("orders")} onToggle={toggleReveal} label="model SQL">
            <Sql>{"SELECT CUSTOMER.CustomerName, COUNT(*) AS NotCollected\nFROM CUSTOMER INNER JOIN SALES_ORDER\nON CUSTOMER.CustomerID = SALES_ORDER.CustomerID\nWHERE SALES_ORDER.Collected = FALSE\nGROUP BY CUSTOMER.CustomerID, CUSTOMER.CustomerName;"}</Sql>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Relate a failed delete to a foreign-key constraint.",
      prompt: "Use the full agency example with restrictive foreign-key checks and no automatic cascading delete. The referential action is specified in the question.",
      source: "Coursebook section 11.07. Textbook p. 173 · Referential integrity.",
      reference: "Textbook p. 173 · Referential integrity",
      content: (
        <article className="reading-slide db-lesson reading-compact">
          <h2>Can we delete a band that is still booked?</h2>
          <p>The database rejects deletion of any band referenced by BAND_BOOKING. Orbit has three appearances. The agency has authorised removal of Orbit and all three appearances.</p>
          <p className="reading-question">Which table must change first? Explain why.</p>
          <Reveal id="linked" visible={revealed.has("linked")} onToggle={toggleReveal} label="safe order">
            <Sql>{"DELETE FROM BAND_BOOKING WHERE BandName = 'Orbit';\nDELETE FROM BAND WHERE BandName = 'Orbit';"}</Sql>
            <p>Remove the referencing rows first. Otherwise their BandName would have no matching parent.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="40" title="SQL · Summaries, joins and changes" marks={30} minutes={45}
      syllabusLabel="SYLLABUS 8.3" sourceLabel="TEXTBOOK CH.11 · pp.171–176 + PAPER 1"
      instructions="Predict which rows are affected before writing each statement. Check the field names and the order of values."
      sections={homeworkSections}
      challenge={{
        id: "l40-challenge",
        prompt: <p>Show each club’s name and average score for clubs with results. CLUB(ClubID, ClubName) and RESULT(ClubID, Score) share ClubID. Two clubs may have the same name.</p>,
        answer: <><pre className="db-code">{"SELECT CLUB.ClubName, AVG(RESULT.Score) AS AverageScore\nFROM CLUB INNER JOIN RESULT ON CLUB.ClubID = RESULT.ClubID\nGROUP BY CLUB.ClubID, CLUB.ClubName;"}</pre><p>Grouping by the ID as well as the name keeps clubs with identical names separate.</p></>,
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="40" minimal defaultCoreOnly slides={slides} homework={homework}
      courseMapHref="../#as-8" textbookHref="../textbook/lesson-40/" textbookLabel="Textbook pp.171–176"
      chapterNoteHref="../notes/chapters/#as-8" chapterNoteLabel="Chapter 8 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 8.3 · Coursebook 11.07 pp.171–176 · Chapter 8 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Questions adapted from 9618/13 O/N 2025 Q5(c), 9618/13 M/J 2025 Q6(b)–(c) and 9618/11 O/N 2025 Q2(c)(i)–(ii). The agency tables are classroom examples based on the textbook. The last join exercise renames ORDER to SALES_ORDER."
    />
  );
}
