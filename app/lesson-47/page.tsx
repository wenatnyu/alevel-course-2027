import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("47", "Cambridge 9618 bubble sort tracing, pseudocode and efficiency with authentic Paper 2 practice.");

const spec = {
  lessonNumber: "47",
  chapter: "10",
  chapterTitle: "Data Types and Structures",
  title: "Bubble sort",
  tagline: "How far can one value travel in a single pass?",
  syllabus: "10.2",
  textbook: "TEXTBOOK CH.13 · pp.215–218",
  objectives: [
    "Trace ascending bubble-sort passes accurately.",
    "Write nested-loop bubble-sort pseudocode using adjacent indices.",
    "Keep parallel data associated during every swap.",
    "Improve efficiency with a shrinking boundary and no-swap termination.",
  ],
  starter: {
    prompt: "After one ascending bubble-sort pass through 7, 2, 9, 4, where must the largest value be?",
    answer: "At the rightmost position. The pass produces 2, 7, 4, 9. Adjacent swaps move 9 to its final position.",
  },
  conceptTitle: "What moves during one pass?",
  concepts: [
    { label: "Pass", text: "One left-to-right scan of the current unsorted portion." },
    { label: "Adjacent pair", text: "Compare A[I] with its neighbour A[I + 1]." },
    { label: "Swap", text: "Use temporary storage so neither value is lost." },
    { label: "Boundary", text: "After each pass, one largest remaining value is fixed at the right." },
    { label: "Swap flag", text: "Swapped stays FALSE for a complete pass if every adjacent pair is in order." },
    { label: "Associated data", text: "When keys move, linked names, IDs or record fields must move with them." },
  ],
  model: {
    title: "Sort four values in ascending order",
    code: "EndPos ← 4\nREPEAT\n   Swapped ← FALSE\n   FOR I ← 1 TO EndPos - 1\n      IF A[I] > A[I + 1] THEN\n         Temp ← A[I]\n         A[I] ← A[I + 1]\n         A[I + 1] ← Temp\n         Swapped ← TRUE\n      ENDIF\n   NEXT I\n   EndPos ← EndPos - 1\nUNTIL NOT Swapped OR EndPos = 1",
    note: "A[1:4] holds integers. I, EndPos and Temp are integers. Swapped is Boolean. A pass fixes the largest remaining value at EndPos.",
  },
  worked: {
    title: "Trace the first pass",
    prompt: "Start with 5, 1, 4, 2. What changes after each comparison?",
    steps: ["5 and 1 swap → 1, 5, 4, 2.", "5 and 4 swap → 1, 4, 5, 2.", "5 and 2 swap → 1, 4, 2, 5."],
    answer: "Five is in its final position. The next pass compares only the first three values. Swapped resets to FALSE at the start of that pass.",
  },
  comparison: {
    title: "When is it safe to stop?",
    rows: [
      { term: "Shorter pass", distinction: "The last position just became final.", example: "Decrease EndPos by one." },
      { term: "No swaps", distinction: "The remaining values are already in order.", example: "Exit after this complete pass." },
      { term: "One left", distinction: "All other positions are final.", example: "Exit when EndPos is 1." },
    ],
  },
  practice: {
    title: "Who owns the highest score?",
    prompt: "CandidateID holds J, K, L. Score holds 9, 7, 12. Show both arrays after one descending pass.",
    cues: ["Compare each adjacent pair using <.", "Keep each ID beside its score."],
    answer: "Keep 9 and 7. Swap 7 with 12 and K with L. Score is now 9, 12, 7 and CandidateID is J, L, K. Another pass will move L to the front.",
  },
  pitfalls: [
    "Stop the inner loop at EndPos − 1. The comparison also reads I + 1.",
    "Reset Swapped before each pass. Only a swap should set it to TRUE.",
    "When two arrays are linked by index, move both values together.",
  ],
  examMethod: [
    "Write the outer pass control, reset flag and current boundary before the comparison.",
    "Show adjacent comparison and the full three-assignment swap.",
    "Finish with flag update, inner-loop end, reduced boundary and correct termination.",
  ],
  papers: [
    {
      source: "9618/21 O/N 2021 · Q2(a)",
      marks: "6 MARKS",
      prompt: "Use structured English to refine this plan. Move the largest value to the end, then repeat until the array is sorted.",
      cues: [
        { label: "Comparison", text: "Which two indices will you inspect?" },
        { label: "Efficiency", text: "Which positions are already final?" },
      ],
      answer: ["Repeat passes while swaps occur and more than one value remains.", "In each pass, loop through adjacent pairs by index.", "If left exceeds right, save left, copy right to left and copy the saved value to right.", "Reduce the upper limit by one."],
    },
    {
      source: "9618/22 O/N 2022 · Q7(b)",
      marks: "3 MARKS",
      prompt: "In a sort by ascending ErrCode, adjacent codes at J and J + 1 have just swapped. Write the three assignments that keep their ErrText strings aligned. TempStr is available.",
      cues: [
        { label: "Save", text: "Which string would be lost?" },
        { label: "Swap", text: "Use the same indices." },
      ],
      answer: { checks: ["Save the left value before replacing it with the right value.", "Write the saved value into the right position."], code: "TempStr ← ErrText[J]\nErrText[J] ← ErrText[J + 1]\nErrText[J + 1] ← TempStr" },
    },
  ],
  retrieval: ["Why can one pass leave the array unsorted?", "What does a pass with no swaps prove?", "Why swap the associated names too?"],
  exit: ["Trace one ascending pass on 3, 2, 1.", "What is the last valid comparison index?", "What is stored in Temp?"],
  homework: {
    instructions: "Show every pass or write complete current pseudocode. Keep associated values together and label every efficiency feature.",
    sections: [
      {
        code: "A",
        title: "Trace a pass",
        subtitle: "",
        questions: [
          {
            prompt: "Start with 7, 2, 9, 4. Show the array after each comparison in one ascending pass.",
            answer: ["2, 7, 9, 4 → 2, 7, 9, 4 → 2, 7, 4, 9.", "The middle comparison leaves the order unchanged."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Sort 3, 1, 2 in ascending order. Show each pass and explain when to stop.",
            answer: ["Pass 1 gives 1, 2, 3 with swaps.", "Pass 2 keeps 1, 2, 3.", "The swap flag stays false, so stop."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Explain two changes that reduce unnecessary comparisons.",
            answer: ["Shorten each pass by one because the sorted tail grows.", "Stop after a pass with no swaps because the active range is already ordered."],
            marks: 4,
            lines: 4,
          },
        ],
      },
      {
        code: "B",
        title: "Pseudocode",
        subtitle: "",
        questions: [
          { prompt: "Use Temp to exchange A[I] and A[I + 1].", answer: { checks: ["Save the left value before replacing it with the right value.", "Write the saved value into the right position."], code: "Temp ← A[I]\nA[I] ← A[I + 1]\nA[I + 1] ← Temp" }, marks: 3, lines: 3 },
          {
            prompt: "Give the descending comparison. Explain why the last I is EndPos − 1.",
            answer: ["Compare A[I] < A[I + 1].", "The right index is I + 1.", "Stopping at EndPos − 1 keeps both elements in range."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Write one ascending pass over A[1:10]. Set Swapped to FALSE before the loop and TRUE on a swap. You may use CALL SwapPair(I) to swap adjacent values.",
            answer: { checks: ["Reset the flag before checking all nine adjacent pairs.", "Swap out-of-order pairs and set the flag only when a swap occurs."], code: "Swapped ← FALSE\nFOR I ← 1 TO 9\n   IF A[I] > A[I + 1] THEN\n      CALL SwapPair(I)\n      Swapped ← TRUE\n   ENDIF\nNEXT I" },
            marks: 4,
            lines: 7,
          },
        ],
      },
      {
        code: "C",
        title: "Efficient sorting",
        subtitle: "Paper 2 practice",
        questions: [
          {
            prompt: "In structured English, explain how to sort a 1D array in ascending order using an efficient bubble sort. Include the swap.",
            answer: ["Repeat passes.", "Use an index to compare adjacent values up to the current boundary.", "If left exceeds right, save left, copy right to left and put the saved value on the right.", "Decrease the boundary after each pass.", "Stop when no swap occurs or one value remains."],
            marks: 6,
            lines: 6,
            source: "9618/21 O/N 2021 Q2(a)",
          },
          {
            prompt: "ErrCode[J] and ErrCode[J + 1] have swapped. Write three assignments to swap their matching ErrText values.",
            answer: { checks: ["Save the left value before replacing it with the right value.", "Write the saved value into the right position."], code: "TempStr ← ErrText[J]\nErrText[J] ← ErrText[J + 1]\nErrText[J + 1] ← TempStr" },
            marks: 3,
            lines: 3,
            source: "9618/22 O/N 2022 Q7(b)",
          },
          { prompt: "What could happen if only the codes were moved?", answer: "An error code could display another error’s message.", marks: 1, lines: 2 },
        ],
      },
    ],
    challenge: {
      prompt: "Sort paired entries A 4 and B 4. What changes if the comparison uses >= instead of >?",
      answer: ["Equal scores exchange places.", "The result B 4, A 4 reverses their original order.", "The strict comparison preserves it."],
    },
  },
  sourceSummary: "Syllabus 10.2 · Coursebook Chapter 13, pp.215–218 · Cambridge 9618 Pseudocode Guide 2027–2029.",
  sourceDetail: "Figure 13.04 on p. 216 shows the sorted tail growing. The second exam exercise isolates the linked swap with classroom marks. Practice adapts 9618/21 O/N 2021 Q2(a) and 9618/22 O/N 2022 Q7(b). Other tasks are classroom examples.",
  exitAnswers: ["2, 3, 1 then 2, 1, 3.", "EndPos − 1 because the second index is I + 1.", "The left value before it is overwritten."],
  retrievalAnswers: [
    "A small value can move only one place left in a left-to-right pass.",
    "Every adjacent pair is already in order.",
    "A score must remain attached to the correct person.",
  ],
} satisfies PaperTwoLessonSpec;

export default function Lesson47Page() { return <PaperTwoLesson spec={spec} />; }
