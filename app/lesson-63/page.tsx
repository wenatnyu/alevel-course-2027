import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("63", "Cambridge 9618 corrective, adaptive and perfective maintenance, program amendment and AS review.");

const spec = {
  lessonNumber: "63",
  chapter: "12",
  chapterTitle: "Software Development",
  title: "Maintenance and program amendment",
  tagline: "Trace a requirement from the original program to an amended and tested version.",
  syllabus: "12.3",
  textbook: "TEXTBOOK CH.15 · pp.306–311",
  objectives: ["Explain why operational software needs maintenance.", "Distinguish corrective, adaptive and perfective maintenance.", "Analyse an existing program and amend it to enhance functionality.", "Plan regression tests and connect all AS Chapters 9–12."],
  starter: { prompt: "Why would a school change a program that already works?", answer: "Requirements or equipment may change. The school may also want faster or more maintainable software." },
  conceptTitle: "What prompted the change?",
  concepts: [
    { label: "Corrective", text: "Repair a fault so the software meets its existing specification." },
    { label: "Adaptive", text: "Respond to a new requirement, platform, law or environment." },
    { label: "Perfective", text: "Improve speed, usability or maintainability while retaining the required behaviour." },
    { label: "Impact analysis", text: "Find the rules, data, modules and interfaces affected by a change." },
    { label: "Regression test", text: "Repeat earlier tests to check that a change did not break working features." },
    { label: "Change record", text: "Document the reason for the edit, affected version and test results." },
  ],
  model: { title: "Which part of the routine must change?", code: "PROCEDURE RecordVisit(BYREF Points : INTEGER)\n   Points ← Points + 1\nENDPROCEDURE\n\nCALL RecordVisit(Score)", note: "The caller stores the updated score. To award three points at weekends, we also need to know which kind of day it is." },
  worked: { title: "Add the new rule", prompt: "Keep one point on weekdays. At weekends give three points in total. The caller supplies a Boolean Weekend.", steps: ["Keep Points as BYREF. Add Weekend as a value parameter.", "Choose one increment inside the procedure. Update every call."], answer: "PROCEDURE RecordVisit(BYREF Points : INTEGER, BYVAL Weekend : BOOLEAN)\n   IF Weekend THEN\n      Points ← Points + 3\n   ELSE\n      Points ← Points + 1\n   ENDIF\nENDPROCEDURE" },
  comparison: { title: "Why did the program change?", rows: [{ term: "Corrective", distinction: "A stated rule was broken.", example: "Weekend points were added twice." }, { term: "Adaptive", distinction: "The agreed rule changed.", example: "A new weekend bonus was introduced." }, { term: "Perfective", distinction: "The same job can be done better.", example: "Remove repeated lookup code." }] },
  practice: { title: "The new code passes one test. Is it ready?", prompt: "Score starts at 8. A weekend visit gives 11. Show how to test two successive visits and the unchanged weekday rule.", cues: ["Write the two calls.", "Predict the score after each."], answer: "Start again at 8. CALL RecordVisit(Score, TRUE) gives 11. CALL RecordVisit(Score, FALSE) then gives 12. Check that both updates reach the caller." },
  pitfalls: ["Identify the reason for a change before naming its type. A new requirement and a broken old rule have different causes.", "An amendment to the parameter list also affects the calls.", "Test the new behaviour and retest an old case that should still work."],
  examMethod: ["Identify the original requirement.", "Locate the smallest relevant change.", "Give an input with the old and new outcomes."],
  papers: [
    { source: "9618/22 M/J 2025 · Q1(b)", marks: "4 MARKS", prompt: "A factory has used a production-line program for several months. Give three distinct reasons for adaptive maintenance and name one other type of maintenance.", cues: [{ label: "Think broadly", text: "Consider the equipment, required behaviour and legal rules." }], answer: ["The factory installs new machinery, changes the production requirements or must follow new legislation.", "Another type is corrective maintenance."] },
    { source: "9618/23 M/J 2022 · Q2", marks: "4 MARKS", prompt: "A web browser already receives perfective maintenance. Name the other two maintenance types and give a browser-specific reason for each.", cues: [{ label: "Cause", text: "Which example fixes an existing fault? Which responds to a change?" }], answer: ["Corrective maintenance fixes a fault such as passwords being visible.", "Adaptive maintenance adds support for a newly introduced HTML standard."] },
  ],
  retrieval: ["A points balance uses 8 unsigned bits. Can 253 + 3 fit?", "How can a database keep two members with the same name distinct?", "How can a test show the weekend update reached the caller?"],
  exit: ["Fixing a wrong answer under an existing rule?", "Introducing the new weekend bonus?", "Making the same calculation faster?"],
  homework: {
    instructions: "Name each change by its cause. Show how you tested the amended program.",
    sections: [
      { code: "A", title: "Maintenance", subtitle: "Reason before label", questions: [
        { prompt: "Define corrective, adaptive and perfective maintenance.", answer: ["Corrective fixes faults.", "Adaptive meets changed requirements or environments.", "Perfective improves performance or maintainability."], marks: 3 },
        { prompt: "Classify a wrong total, support for a new tax law and a faster search with unchanged results.", answer: ["Wrong total → corrective", "New tax law → adaptive", "Faster search with unchanged results → perfective"], marks: 3 },
        { prompt: "A threshold changes from 10 to 12. Explain how this could be either corrective or adaptive.", answer: ["Corrective if the original specification required 12 and the program used 10 in error.", "Adaptive if 10 was previously correct and a new rule now requires 12."], marks: 4 },
      ] },
      { code: "B", title: "Amend a routine", subtitle: "RecordVisit currently adds one point", questions: [
        { prompt: "RecordVisit updates integer Points. Add a Boolean Weekend parameter. Write the new procedure header and a call for a weekend visit using Score.", answer: { checks: ["Pass Points by reference and Weekend by value.", "Call RecordVisit with both arguments in order."], code: "PROCEDURE RecordVisit(BYREF Points : INTEGER, BYVAL Weekend : BOOLEAN)\nCALL RecordVisit(Score, TRUE)" }, marks: 3 },
        { prompt: "Write the procedure body. Weekend visits earn three points in total. Other visits earn one.", answer: { checks: ["Test Weekend and add three for a weekend visit.", "Add one in the other branch."], code: "IF Weekend THEN\n   Points ← Points + 3\nELSE\n   Points ← Points + 1\nENDIF" }, marks: 3, lines: 5 },
        { prompt: "Give four tests with starting score, day type and expected score. Include two starting scores.", answer: ["0 on a weekday gives 1.", "0 at a weekend gives 3.", "10 on a weekday gives 11.", "10 at a weekend gives 13."], marks: 4 },
      ] },
      { code: "C", title: "Paper 2", subtitle: "Apply the definitions", questions: [
        { prompt: "Give three reasons why a factory production-line system needs adaptive maintenance. Name another maintenance type.", answer: ["New control equipment, changed production requirements and new legislation.", "Another type is corrective or perfective."], marks: 4, source: "9618/22 M/J 2025 Q1(b)" },
        { prompt: "A browser already receives perfective maintenance. Name the other two types and give a browser-specific reason for each.", answer: ["Corrective to fix a bug that exposes passwords.", "Adaptive to support a new HTML standard."], marks: 4, source: "9618/23 M/J 2022 Q2" },
        { prompt: "After supporting a new file format, name one new and one existing behaviour to test.", answer: ["Check that the new format imports correctly.", "Test a previously supported file to ensure it still opens."], marks: 2 },
      ] },
    ],
    challenge: { prompt: "Combine Chapters 9–12. How would you add a weekend rule to a file of member records?", answer: ["Separate the lookup, update and save tasks.", "Store points in each member record.", "Pass the selected score and weekend flag to the procedure.", "Test both day types and check the saved record."] },
  },
  sourceSummary: "Syllabus 12.3 · Coursebook Chapter 15, pp.306–311 · Paper 2",
  sourceDetail: "Practice adapts 9618/22 M/J 2025 Q1(b) and 9618/23 M/J 2022 Q2. RecordVisit is a classroom example. Slide 12 adds professional maintenance terminology beyond the named syllabus requirements.",
  retrievalAnswers: ["No. The result 256 exceeds the maximum of 255.", "Use a unique MemberID as the primary key.", "Start at 10. Pass the score by reference and check for 13 after the call."],
  exitAnswers: ["Corrective.", "Adaptive.", "Perfective."],
  beyondSyllabus: [12],
} satisfies PaperTwoLessonSpec;

export default function Lesson63Page() { return <PaperTwoLesson spec={spec} />; }
