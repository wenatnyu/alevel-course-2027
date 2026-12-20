"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, Mark, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { Choices, Sequence } from "../_components/software-tools";
import "../_components/reading.css";
import "../_components/software.css";
import "../_components/security-reading.css";

const permissions = [
  ["Own mark only", "No", "No"],
  ["Own class", "Own class", "No"],
  ["All classes", "All classes", "Yes"],
];
function AccessRights() {
  const [role, setRole] = useState(0);
  const roles = ["Student", "Teacher", "Exams officer"];
  return (
    <>
      <Choices label="Signed-in account" selected={role} onChange={setRole} options={roles} />
      <table className="reading-comparison" aria-label="Permissions for the school marks file">
        <thead><tr><th scope="col">Action</th><th scope="col">Access right</th><th scope="col">Allowed?</th></tr></thead>
        <tbody>
          {["Read a mark", "Edit a mark", "Delete a record"].map((action, i) => {
            const right = permissions[role][i];
            return (
              <tr key={action}>
                <th scope="row">{action}</th><td>{["Read", "Write", "Delete"][i]}</td>
                <td className={right === "No" ? "sec-change" : "sec-valid"}>{right}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p aria-live="polite"><b>{roles[role]}</b> signed in successfully. {[
        "Students can see their own mark but cannot change it.",
        "Teachers can correct marks for their own class. They cannot delete a record.",
        "This officer maintains the entire register, so the policy permits deletion.",
      ][role]}</p>
    </>
  );
}

function SignatureCheck() {
  const [changed, setChanged] = useState(0);
  return (
    <>
      <Choices label="Document received with the original signature" selected={changed} onChange={setChanged} options={["Unchanged", "Changed in transit"]} />
      <Sequence items={[
        ["Sender", "Signs the document showing 84 using a private key."],
        ["Received", "Document showing " + (changed ? "48" : "84") + " and original signature."],
        ["Receiver", "Checks the signature using the sender’s trusted public key."],
      ]} />
      <p aria-live="polite">{changed ?
        <><b className="sec-change">Check fails.</b> The signature does not match the received document. Ask the sender to confirm the result.</> :
        <><b className="sec-valid">Check passes.</b> The signed content matches. The signature supports authenticity and integrity.</>}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Identity before permission", subtitle: "Accounts, passwords and authentication", marks: 10,
    questions: [
      { id: "l30-1", marks: 4, lines: 4, prompt: <><b>Distinguish authentication from authorisation. Use a school network example.</b></>, answer: (
        <MarkPoints note="2 definitions + 2 linked examples">
          <li><strong>Authentication</strong> checks that a user is who they claim to be, for example a student supplies a password and fingerprint.</li>
          <li><strong>Authorisation</strong> decides what an authenticated account may access/do, for example the student can read their folder but cannot edit staff records.</li>
        </MarkPoints>
      ) },
      { id: "l30-2", marks: 3, lines: 3, prompt: <><b>Explain why a long, unique passphrase plus a second authentication factor is safer than one short reused password.</b></>, answer: (
        <MarkPoints>
          <li>Length increases the number of possible guesses</li>
          <li>Uniqueness stops one breached service exposing other accounts</li>
          <li>a second factor means the stolen password alone is insufficient.</li>
        </MarkPoints>
      ) },
      { id: "l30-3", marks: 3, lines: 3, prompt: <><b>Give one advantage and two limitations of biometric authentication.</b></>, answer: (
        <><MarkPoints note="One advantage · 1 mark">
          <li>Biometric data is tied to the user and is difficult to forget or share casually.</li>
        </MarkPoints>
        <MarkPoints note="Any two limitations · 2 marks">
          <li>The system can falsely accept or reject a user.</li>
          <li>Sensors can be expensive.</li>
          <li>Injury or environmental conditions may affect readings.</li>
          <li>Compromised biometric data is difficult to replace.</li>
        </MarkPoints></>
      ) },
    ],
  },
  {
    code: "B", title: "Choosing protective measures", subtitle: "Network, endpoint and data protection", marks: 10,
    questions: [
      { id: "l30-4", marks: 3, lines: 3, prompt: <><b>Describe how a firewall protects a network and state one limitation.</b></>, answer: (
        <MarkPoints note="2 marks for operation and 1 for a limitation">
          <li>It monitors incoming/outgoing network traffic, compares packets/connections with configured rules and allows or blocks them.</li>
          <li>It cannot stop every malicious attachment, trusted insider or social-engineering attack.</li>
        </MarkPoints>
      ) },
      { id: "l30-5", marks: 3, lines: 3, prompt: <><b>Describe how anti-virus or anti-spyware software restricts risk.</b></>, answer: (
        <MarkPoints>
          <li>Scan files, memory or activity for signatures and suspicious behaviour.</li>
          <li>Use regularly updated definitions or detection rules.</li>
          <li>Block, quarantine or remove detected malware.</li>
        </MarkPoints>
      ) },
      { id: "l30-6", marks: 4, lines: 4, prompt: <><b>Explain how encryption and access rights protect the same payroll file in different ways.</b></>, answer: (
        <MarkPoints>
          <li><strong>Encryption</strong> uses a key to transform plaintext into ciphertext. An interceptor cannot read the contents without the right key. <em>[2]</em></li>
          <li><strong>Access rights</strong> restrict authorised accounts to specified operations, such as reading, writing or deleting files. <em>[2]</em></li>
        </MarkPoints>
      ) },
    ],
  },
  {
    code: "C", title: "Paper 1 practice", subtitle: "Digital signatures and protection software", marks: 10,
    questions: [
      { id: "l30-7", marks: 5, lines: 5, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Explain how a digital signature can authenticate a transmitted document and show whether it changed.</b><p className="question-source">Adapted from 9618/13 M/J 2023 Q6(a)</p></>, answer: (
        <MarkPoints>
          <li>The sender hashes the document to produce a digest, signs it with the sender’s private key and sends the document and signature.</li>
          <li>The receiver verifies the signature using the corresponding public key and compares the signed digest with a fresh digest of the received document.</li>
          <li>A match supports origin and integrity.</li>
        </MarkPoints>
      ) },
      { id: "l30-8", marks: 2, lines: 3, prompt: <><Mark>PAST PAPER PRACTICE</Mark> <b>Name and describe two types of software that protect a computer against network threats.</b><p className="question-source">Adapted from 9618/13 M/J 2023 Q6(b)</p></>, answer: (
        <MarkPoints note="1 mark per correct name and action">
          <li><strong>Anti-virus</strong> scans for known virus patterns and quarantines infected files.</li>
          <li>A <strong>firewall</strong> checks traffic against rules and blocks unauthorised connections.</li>
        </MarkPoints>
      ) },
      { id: "l30-9", marks: 3, lines: 3, prompt: <><b>A school uses passwords and a firewall but pupils can still overwrite staff files.</b><p>Identify the missing control and explain two settings it needs.</p></>, answer: (
        <><MarkPoints>
          <li><strong>Control.</strong> Configure access rights or permissions. <em>[1]</em></li>
        </MarkPoints>
        <MarkPoints note="Settings · 2 marks">
          <li>Give pupil accounts no access or read-only access to staff areas.</li>
          <li>Give authorised staff groups only the read and write permissions needed. Restrict delete and administrator rights further.</li>
        </MarkPoints></>
      ) },
    ],
  },
];

export default function Lesson30Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Connect access control to the result shown in Lesson 29.",
      prompt: "Start with the difference between proving an identity and granting permission.",
      source: "Cambridge 9618 syllabus 2027–2029, section 6.1, p.24. Coursebook Chapter 9 pp.137–140.",
      reference: "Textbook pp. 137–140",
      content: (
        <article className="reading-slide reading-compact reading-cover">
          <h1>Protecting systems and data</h1>
          <p>Mia can sign in and read her result. Why can’t she edit it?</p>
          <SyllabusExtract lesson="30" width={1467} height={513} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Distinguish identification, authentication and authorisation.",
      prompt: "Ask why knowing another user’s account name should not be enough to prove identity. Compare a shared computer with a school network.",
      source: "Coursebook Chapter 9, pp. 137, 139 · §§9.03–9.04.",
      reference: "Textbook pp. 137, 139 · §§9.03–9.04",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Who are you, and what may you do?</h2>
          <dl className="reading-list sw-notes">
            <div><dt>User account</dt><dd>A username identifies the account. Each user can have separate files, settings and permissions.</dd></div>
            <div><dt>Authentication</dt><dd>The system checks the claimed identity, for example by checking a password.</dd></div>
            <div><dt>Authorisation</dt><dd>The system decides whether that account may perform a particular action on a particular resource.</dd></div>
          </dl>
          <p>Separate accounts help on a shared PC and across a network.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Apply access rights to a shared marks file.",
      prompt: "Switch from Student to Teacher to Exams officer. Ask which rights a teacher needs to amend an error without deleting a record.",
      source: "Coursebook Chapter 9, p. 139 · Original example.",
      reference: "Textbook p. 139 · Original example",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which account can change a mark?</h2>
          <p>The school gives each role only the <strong>access rights</strong> it needs. Try the same file with different accounts.</p>
          <AccessRights />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Explain password and biometric authentication, including a limitation.",
      prompt: "Ask why a password and a fingerprint are different kinds of evidence. Relate a failed scan to a user unable to sign in.",
      source: "Coursebook Chapter 9, pp. 137–138 · §9.03.",
      reference: "Textbook pp. 137–138 · §9.03",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What evidence can a user provide?</h2>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Factor</th><th scope="col">Example</th><th scope="col">Limitation</th></tr></thead>
            <tbody>
              <tr><th scope="row">Something you know</th><td>A password or passphrase</td><td>A reused password can expose several accounts.</td></tr>
              <tr><th scope="row">Something you have</th><td>A registered security token</td><td>The owner may lose it.</td></tr>
              <tr><th scope="row">Something you are</th><td>A fingerprint compared with a stored biometric template</td><td>A sensor may reject a valid user.</td></tr>
            </tbody>
          </table>
          <p><strong>Two factors</strong> combine different kinds of evidence. A password and a security token qualify. A password and a PIN both rely on knowledge.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Describe firewall operation with an incoming request.",
      prompt: "Ask for the input, the comparison and the resulting action. A firewall can be hardware or software.",
      source: "Coursebook Chapter 9, p. 138 · §9.03.",
      reference: "Textbook p. 138 · §9.03",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What does a firewall decide?</h2>
          <p>A <strong>firewall</strong> controls incoming and outgoing network traffic by applying a set of rules.</p>
          <Sequence items={[["Incoming request", "A laptop requests a connection to the school server."], ["Rule check", "The firewall checks whether the connection is permitted."], ["Decision", "It allows matching approved traffic and blocks prohibited traffic."]]} />
          <p className="reading-question">Does an allowed connection guarantee that every downloaded file is safe?</p>
          <Reveal id="firewall" visible={revealed.has("firewall")} onToggle={toggleReveal} label="answer">
            <p>No. A permitted connection can still carry a harmful file. The receiving computer should check the file too.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 22", core: true,
      focus: "Identify and describe two protective programs.",
      prompt: "Allow one mark per suitable program with its action. A firewall with a description is another accepted choice. Link to Coursebook p.138.",
      source: "Adapted from 9618/13 M/J 2023 · Q6(b). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/13 M/J 2023 · Q6(b)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which software checks the file?</h2>
          <p className="reading-question">Identify and describe <b>two</b> types of software that can protect a computer from network threats. <strong>[2]</strong></p>
          <Reveal id="software" visible={revealed.has("software")} onToggle={toggleReveal} label="sample answer">
            <dl className="reading-list sw-notes">
              <div><dt>Anti-virus</dt><dd>Scans files for known virus patterns and quarantines or removes infected files.</dd></div>
              <div><dt>Anti-spyware</dt><dd>Checks for software that secretly monitors the user and blocks or removes detected spyware.</dd></div>
            </dl>
          </Reveal>
          <p className="reading-note">Keep detection data up to date so the software can recognise newly identified threats.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 26", core: true,
      focus: "Explain encryption as protection for confidentiality.",
      prompt: "Start with the threat to an exam mark in transit. Ask what happens to the content and what the recipient needs.",
      source: "Adapted from 9618/12 M/J 2024 · Q3(a)(ii). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/12 M/J 2024 · Q3(a)(ii)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What if someone sees a copy in transit?</h2>
          <p className="reading-question">An examiner sends marks to a server. Name a security measure that protects the data in transit and explain how it works. <strong>[3]</strong></p>
          <Reveal id="encryption" visible={revealed.has("encryption")} onToggle={toggleReveal} label="sample answer">
            <Sequence items={[["Plaintext", "The original marks are readable."], ["Encryption", "An algorithm uses a key to produce ciphertext."], ["Decryption", "The recipient uses the appropriate key to recover the marks."]]} />
            <p>Someone who intercepts the ciphertext cannot understand the marks without the correct decryption key.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 31", core: true,
      focus: "Separate evidence of origin and integrity from confidentiality.",
      prompt: "Compare both copies. Verification assumes a trusted public key. The example illustrates the result without performing cryptographic operations.",
      source: "Coursebook Chapter 9, p. 138 · Digital signatures.",
      reference: "Textbook p. 138 · Digital signatures",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Has the signed mark changed?</h2>
          <p>A <strong>digital signature</strong> helps the receiver check who signed a document and whether the content has changed since signing.</p>
          <SignatureCheck />
          <p className="reading-note">A signature alone leaves the contents readable. Encryption is needed for confidentiality.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Trace the published exam model of a signature from sender to receiver.",
      prompt: "Define digest as a short value calculated from data. For this question the mark scheme describes signing as encrypting the digest. This is a simplified model.",
      source: "Adapted from 9618/13 M/J 2023 · Q6(a). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/13 M/J 2023 · Q6(a)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does the receiver check a signature?</h2>
          <p className="reading-question">Explain how a digital signature authenticates a document sent over a network. <strong>[5]</strong></p>
          <Reveal id="sign" visible={revealed.has("sign")} onToggle={toggleReveal} label="worked answer">
            <ol>
              <li>The sender hashes the document to produce a digest.</li>
              <li>The sender signs that digest using their private key.</li>
              <li>The document and signature travel together.</li>
              <li>The receiver checks the signature with the sender’s public key and hashes the received document using the same algorithm.</li>
              <li>A match with the signed digest supports authenticity and integrity.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Choose a control based on what needs protection.",
      prompt: "Ask students to give a reason for each choice. Contrast a readable signed file with an encrypted one.",
      source: "Original example for 9618 section 6.1. Original practice.",
      reference: "Original practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which measure fits the risk?</h2>
          <ol>
            <li>A pupil signs in but must be unable to change marks.</li>
            <li>Only the intended recipient should understand a message in transit.</li>
            <li>The recipient needs to check who signed the document.</li>
            <li>A network connection violates the school’s traffic rules.</li>
          </ol>
          <Reveal id="exit" visible={revealed.has("exit")} onToggle={toggleReveal} label="answers">
            <p><b>1</b> Read-only access. <b>2</b> Encryption. <b>3</b> A digital signature. <b>4</b> A firewall to block the connection.</p>
          </Reveal>
          <p className="reading-note">Homework 30 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Answer a question with an excluded method.",
      prompt: "Ask students to underline the exclusion before they select a measure.",
      source: "Adapted from 9618/12 M/J 2024 · Q3(a)(i). Paper 1 question and published mark scheme.",
      reference: "Adapted from 9618/12 M/J 2024 · Q3(a)(i)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How can the school protect its server?</h2>
          <p className="reading-question">Apart from authentication, name and describe one measure that helps protect the school server against unauthorised network access. <strong>[3]</strong></p>
          <Reveal id="server" visible={revealed.has("server")} onToggle={toggleReveal} label="sample answer">
            <p>A <strong>firewall</strong> monitors incoming connection requests, compares them with the configured rules and blocks requests that are prohibited.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "3 min", core: false,
      focus: "Connect everyday precautions to the lesson on threats.",
      prompt: "Require one specific action for each concern. Ask what the action prevents.",
      source: "Coursebook Chapter 9, p. 138 · Good practice.",
      reference: "Textbook p. 138 · Good practice",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How can Mia reduce the risk?</h2>
          <ol>
            <li>Mia is leaving a signed-in computer in a shared study area.</li>
            <li>A message asks her to confirm her school password urgently.</li>
            <li>Someone offers her a USB stick from an unknown source.</li>
          </ol>
          <Reveal id="precautions" visible={revealed.has("precautions")} onToggle={toggleReveal} label="precautions">
            <p>Lock or sign out to prevent access. Report the suspicious request through an established school channel. Leave the unknown drive disconnected and ask school IT for help.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Relate recovery to Chapter 5 backup software.",
      prompt: "Explain that the backup example revisits a previous lesson. Avoid treating a specific backup schedule as a section 6.1 requirement.",
      source: "Coursebook Chapter 9, p. 139 · Recovery example.",
      reference: "Textbook p. 139 · Recovery example",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can access rights restore a lost file?</h2>
          <p>An authorised officer accidentally deletes the wrong record. The access policy was working as designed.</p>
          <p className="reading-question">How can the school recover it? Which marks might still be missing?</p>
          <Reveal id="restore" visible={revealed.has("restore")} onToggle={toggleReveal} label="answer">
            <p>Restore the latest intact backup. Any changes since that backup may be missing. A separate copy also helps if the original drive fails.</p>
          </Reveal>
          <p className="reading-note">Review of backup software from section 5.1.</p>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="30"
      title="Protecting Systems and Data"
      marks={30} minutes={45}
      syllabusLabel="SYLLABUS 6.1"
      sourceLabel="TEXTBOOK CH.9 · pp.137–140 + PAPER 1"
      instructions="For every protective measure, describe its action, connect that action to a named risk and avoid absolute claims. For a signature, explain what both the sender and the receiver do."
      sections={homeworkSections}
      challenge={{
        id: "l30-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> A signed document is sent without encryption. State what a successful signature check proves and what it does not prove.</p>,
        answer: (
          <MarkPoints>
            <li>It supports that the signature was produced with the sender&apos;s corresponding private key and that the received document matches the signed digest, so origin/authenticity and integrity are supported.</li>
            <li>It does <strong>not</strong> prove confidentiality: anyone able to access the unencrypted document may read it.</li>
          </MarkPoints>
        )
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="30" minimal defaultCoreOnly
      slides={slides} homework={homework} courseMapHref="../#as-6"
      textbookHref="../textbook/lesson-30/" textbookLabel="Textbook pp.137–140"
      chapterNoteHref="../notes/chapters/#as-6" chapterNoteLabel="Chapter 6 ZNotes"
      sourceSummary="Cambridge 9618 syllabus 2027–2029 section 6.1 p.24 · Coursebook Chapter 9 pp.137–140 · Chapter 6 ZNotes · Paper 1 and published mark schemes."
      sourceDetail="Practice adapts 9618/13 M/J 2023 Q6(a)–(b) and 9618/12 M/J 2024 Q3(a)(i)–(ii). The school access policy is an original example."
    />
  );
}
