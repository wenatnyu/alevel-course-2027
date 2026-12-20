import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("56", "Trace BYVAL and BYREF parameters in Cambridge 9618. Write calls, procedures and functions for a points scheme.");

const spec = {
  lessonNumber: "56", chapter: "11", chapterTitle: "Programming",
  title: "Parameters, BYVAL and BYREF", tagline: "Follow a score into a procedure and decide which value the caller sees afterwards.",
  syllabus: "11.3", textbook: "TEXTBOOK CH.14 · pp.267–276",
  objectives: ["Distinguish a parameter from an argument.", "Predict the caller’s value after each passing method.", "Write procedures with several parameters and functions that return one result."],
  starter: { prompt: "Score is 10. AddOne increases its parameter by one. Why might Score still be 10 after the call?", answer: "A value parameter receives a copy. The procedure can increase that copy to 11 while the caller’s Score remains 10." },
  conceptTitle: "What can change after a call?",
  concepts: [
    { label: "Parameter", text: "A named input or reference in a module header. In AddOne(X : INTEGER), X is a parameter." },
    { label: "Argument", text: "The actual value or variable supplied by a call. In CALL AddOne(Score), Score is the argument." },
    { label: "Passing method", text: "BYVAL supplies a copy. BYREF lets a procedure access the caller’s variable. Value passing is the default." },
    { label: "Argument order", text: "Match arguments to parameters from left to right. Check the type and role at each position." },
    { label: "Shared method", text: "For consecutive parameters with the same method, the guide allows the keyword to appear once. Repeating it can make intent clear." },
    { label: "One result", text: "A function returns a single value. A procedure can update several caller variables using reference parameters." },
  ],
  model: { title: "Only the balance should change", code: "PROCEDURE Credit(BYREF Balance : INTEGER, BYVAL Bonus : INTEGER)\n   Balance ← Balance + Bonus\nENDPROCEDURE\n\nDECLARE Points : INTEGER\nPoints ← 10\nCALL Credit(Points, 4)\nOUTPUT Points", note: "Balance refers to Points. Bonus receives a copy of 4. The output is 14." },
  worked: {
    title: "Why do we need a temporary variable?",
    prompt: "Swap two integer scores. Red starts at 5 and Blue at 8. Both changes must remain after the call.",
    steps: [
      "Save the old Red value before overwriting it.",
      "Use references to update both originals."
    ],
    answer: "PROCEDURE Swap(BYREF A : INTEGER, BYREF B : INTEGER)\n   DECLARE Temp : INTEGER\n   Temp ← A\n   A ← B\n   B ← Temp\nENDPROCEDURE\nCALL Swap(Red, Blue)"
  },
  comparison: { title: "What can the caller supply?", rows: [
    { term: "BYVAL", distinction: "A compatible value, variable or expression.", example: "A bonus of 4 is valid." },
    { term: "BYREF", distinction: "A writable variable of the correct type.", example: "Points can change. The literal 4 cannot." },
    { term: "Function", distinction: "Pass by value. Use the returned result in an expression.", example: "Points ← NewTotal(Points, 4)" },
  ] },
  practice: {
    title: "Check the argument order",
    prompt: "Credit takes an integer balance by reference, then an integer bonus by value. Correct CALL Credit(4, Points). Predict the result for Points = 10.",
    cues: [
      "Which argument must be writable?",
      "Check the position of the variable."
    ],
    answer: "CALL Credit(Points, 4)\n// Points is writable and becomes 14."
  },
  pitfalls: [
    "Write BYREF in the procedure header. Supply the variable name at the call site.",
    "Give each parameter a type even when several share the same passing method.",
    "Use value parameters for functions in 9618 pseudocode. Assign their return value if the caller needs to keep it."
  ],
  examMethod: [
    "Draw a separate column for each caller variable.",
    "For each BYVAL parameter, copy the starting value.",
    "For each BYREF assignment, change the caller’s column immediately."
  ],
  papers: [
    {
      source: "9618/23 M/J 2025 · Q6(b), third header", marks: "2 MARKS",
      prompt: "Sub_Part3A receives V (integer) and W (Boolean). It must also update the caller’s string U. Write its procedure header in that order.",
      cues: [{ label: "Output", text: "Which original variable must change?" }],
      answer: { checks: ["Declare integer V and Boolean W in that order.", "Use BYREF for the string U."], code: "PROCEDURE Sub_Part3A(V : INTEGER, W : BOOLEAN, BYREF U : STRING)" },
    },
    {
      source: "9618/23 M/J 2025 · Q7(a)(i)", marks: "5 MARKS",
      prompt: "Write UpdateVisit. Add 4 to integer Points if the month number of date LastVisit matches today’s, otherwise add 1. Save today in LastVisit. Both changes must persist. TODAY() gives today’s date and MONTH(D) gives its month number.",
      cues: [{ label: "Sequence", text: "Compare the old date before replacing it." }],
      answer: { checks: ["Pass both variables by reference and compare the month numbers.", "Apply the correct increment and update LastVisit in both cases."], code: "PROCEDURE UpdateVisit(BYREF Points : INTEGER, BYREF LastVisit : DATE)\n   IF MONTH(LastVisit) = MONTH(TODAY()) THEN\n      Points ← Points + 4\n   ELSE\n      Points ← Points + 1\n   ENDIF\n   LastVisit ← TODAY()\nENDPROCEDURE" },
    },
  ],
  retrieval: [
    "A procedure has no parameters. How do you call it?",
    "Which method allows CALL Show(4 + 2)?",
    "Which method can a procedure use to sort the caller’s array in place?"
  ],
  retrievalAnswers: [
    "Use empty parentheses, as in CALL Start().",
    "BYVAL, for a compatible numeric parameter.",
    "BYREF lets the procedure change the original array."
  ],
  exit: [
    "In CALL Credit(Points, 4), name both arguments.",
    "A procedure doubles a copy of Score = 7. What remains in Score?",
    "What changes if that parameter is BYREF?"
  ],
  exitAnswers: [
    "Points and 4.",
    "7. The copy became 14.",
    "Score itself becomes 14."
  ],
  homework: {
    instructions: "Trace each call independently. Name the caller variables that must keep their new values.",
    sections: [
      { code: "A", title: "Parameters and arguments", subtitle: "Trace one call", questions: [
        { prompt: "A procedure has header PROCEDURE Show(N : INTEGER). For CALL Show(Count), identify the parameter, argument and default passing method.", answer: ["The parameter is N.", "The argument is Count.", "The default passing mode is BYVAL."], marks: 3, lines: 3 },
        { prompt: "A procedure executes X ← X * 2. It is called with Score initially 7. Give the final Score and explain the result for BYVAL and BYREF independently.", answer: ["BYVAL doubles a copy, leaving Score at 7.", "BYREF uses Score directly, so Score becomes 14."], marks: 4, lines: 4 },
        { prompt: "Credit takes integer Balance by reference and integer Bonus by value. Explain the fault in CALL Credit(4, Points) and correct it.", answer: ["The first argument must be writable.", "The literal 4 cannot hold a new value.", "Use CALL Credit(Points, 4)."], marks: 3, lines: 3 },
      ] },
      { code: "B", title: "Write an interface", subtitle: "Keep the caller’s changes", questions: [
        { prompt: "Write the procedure header for Sub_Part3A. It receives integer V and Boolean W by value, then updates the caller’s string U.", answer: { checks: ["Declare integer V and Boolean W in that order.", "Use BYREF for the string U."], code: "PROCEDURE Sub_Part3A(V : INTEGER, W : BOOLEAN, BYREF U : STRING)" }, marks: 2, lines: 2, source: "9618/23 M/J 2025 Q6(b), third header" },
        { prompt: "Write a procedure Swap to exchange two caller strings. Call it for First and Second.", answer: { checks: ["Pass both strings by reference and save the first in a temporary variable.", "Complete both assignments and call the procedure."], code: "PROCEDURE Swap(BYREF A : STRING, BYREF B : STRING)\n   DECLARE Temp : STRING\n   Temp ← A\n   A ← B\n   B ← Temp\nENDPROCEDURE\nCALL Swap(First, Second)" }, marks: 5, lines: 7 },
        { prompt: "Define NewTotal to accept two integer values, Points and Bonus, and return their sum.", answer: { checks: ["Accept both integers by value.", "Return the sum as an integer."], code: "FUNCTION NewTotal(Points : INTEGER, Bonus : INTEGER) RETURNS INTEGER\n   RETURN Points + Bonus\nENDFUNCTION" }, marks: 3, lines: 3 },
      ] },
      { code: "C", title: "Paper 2 practice", subtitle: "Customer loyalty points", questions: [
        { prompt: "Write UpdateVisit. Add 4 to integer Points when the month numbers of date LastVisit and today match. Otherwise add 1. Replace LastVisit with today. Both updates must persist. TODAY() gives the current date and MONTH(D) its month number.", answer: { checks: ["Pass both variables by reference and compare the month numbers.", "Apply the correct increment and update LastVisit in both cases."], code: "PROCEDURE UpdateVisit(BYREF Points : INTEGER, BYREF LastVisit : DATE)\n   IF MONTH(LastVisit) = MONTH(TODAY()) THEN\n      Points ← Points + 4\n   ELSE\n      Points ← Points + 1\n   ENDIF\n   LastVisit ← TODAY()\nENDPROCEDURE" }, marks: 5, lines: 8, source: "9618/23 M/J 2025 Q7(a)(i)" },
        { prompt: "DAYINDEX(D) returns a weekday number. Before updating LastVisit, write a condition for the same weekday as today.", answer: "DAYINDEX(LastVisit) = DAYINDEX(TODAY())", marks: 1, lines: 2, source: "9618/23 M/J 2025 Q7(a)(ii)" },
        { prompt: "Write AddBonus with integer Points and Boolean IsMonday. Return an integer with 10 added on Monday, otherwise return the original points.", answer: { checks: ["Accept the points and the Boolean flag.", "Return the increased or unchanged value as appropriate."], code: "FUNCTION AddBonus(Points : INTEGER, IsMonday : BOOLEAN) RETURNS INTEGER\n   IF IsMonday THEN\n      RETURN Points + 10\n   ENDIF\n   RETURN Points\nENDFUNCTION" }, marks: 4, lines: 7, source: "9618/23 M/J 2025 Q7(b)(i), simplified bonus rule" },
      ] },
    ],
    challenge: { prompt: "FindCustomer(ID) returns a line with a six-digit ID, comma, points, comma and eight date digits. For \"100123,132,05032025\", give the start and length for MID(S, Start, Size) to extract the points and generalise for any number of point digits. LENGTH counts characters.", answer: ["The points start at position 8 and occupy 3 characters here.", "In general use MID(Line, 8, LENGTH(Line) - 16).", "The fixed parts use 6 + 2 + 8 characters."] },
  },
  sourceSummary: "Syllabus 11.3 · Coursebook Chapter 14, pp. 267–276 · Pseudocode Guide 2027–2029, pp. 22–24.",
  sourceDetail: "Adapted from 9618/23 M/J 2025 Q6(b) and 9618/23 M/J 2025 Q7(a). Q7(b)(i) is split into shorter classroom tasks. The paper compares month numbers only. A real scheme spanning years would also need a year check.",
} satisfies PaperTwoLessonSpec;

export default function Lesson56Page() { return <PaperTwoLesson spec={spec} />; }
