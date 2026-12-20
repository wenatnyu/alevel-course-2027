import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "06",
  chapter: "13",
  chapterTitle: "Data Representation",
  title: "Approximation, errors and Chapter 13 review",
  syllabus: "13.3",
  textbook: "TEXTBOOK CH.16 · pp.322–325",
  tagline: "Decide whether a stored value is exact, rounded, outside the range or too close to zero.",
  objectives: ["Explain how allocating bits changes precision and range.", "Calculate the stored value and measure the error.", "Distinguish rounding, overflow and underflow, then review Chapter 13."],
  starter: { prompt: "A 16-bit format can store 201 but loses the .125 in 201.125. Would a larger exponent fix the problem?", answer: "The scale already fits. At that scale the mantissa needs more significant bits. A wider exponent taken from the mantissa would make precision worse." },
  conceptTitle: "Which limit did the result reach?",
  concepts: [
    { label: "Approximation", text: "When the exact value lies between two representable values, a finite mantissa stores a nearby value. The difference can affect later calculations." },
    { label: "Overflow", text: "A result is outside the supported range. For example, doubling the largest positive value needs a higher exponent than the format allows." },
    { label: "Underflow", text: "A non-zero result lies closer to zero than the format can represent. Repeated division can cause this." },
    { label: "Truncation", text: "Drop excess low-order bits. For positive values this can give the lower of two neighbouring values." },
    { label: "Rounding to nearest", text: "Choose the nearer representable value. Follow the specified rule for a tie." },
    { label: "Accumulated error", text: "Later calculations use the stored approximations. Small errors can grow over repeated operations. More mantissa bits can reduce the error." },
  ],
  model: {
    title: "Where did the fraction go?",
    caption: "Ten mantissa bits retain the whole number but lose the final fractional bits.",
    code: "Input          201.125\nBinary         11001001.001₂\nScale          0.11001001001₂ × 2⁸\n\n10-bit M       0.110010010 | 01\n               kept         lost\n6-bit E        001000\n\nStored         0110010010 | 001000\nValue          201",
    note: "At E = 8 the last retained bit is worth ½. The nearest choices are 201 and 201.5. Truncating to 201 gives an absolute error of 0.125.",
  },
  worked: {
    title: "The smallest positive value depends on the rules",
    prompt: "Use four mantissa bits and four exponent bits, both in two’s complement. Only normalised non-zero values and zero are allowed. What happens to 1/1024?",
    steps: ["The lowest exponent is −8.", "The smallest normalised positive mantissa is 0100, or ½.", "Multiply ½ by 2⁻⁸. Compare that result with 1/1024."],
    answer: "The smallest positive value is 1/512. A positive result of 1/1024 is too small for this normalised format, so underflow occurs.",
  },
  comparison: {
    title: "A four-bit mantissa and four-bit exponent",
    rows: [
      { term: "Exact", distinction: "M = 0.75 and E = 3.", example: "6 is stored as 0110 | 0011." },
      { term: "Approximate", distinction: "At E = 3 the spacing is 1.", example: "6.75 rounds to 7 or truncates to 6." },
      { term: "Overflow", distinction: "Maximum positive = 0.875 × 128 = 112.", example: "112 × 2 requires an exponent above 7." },
      { term: "Underflow", distinction: "Minimum normalised positive = 1/512.", example: "With only normalised values and zero, halving 1/512 gives underflow." },
    ],
  },
  practice: {
    title: "Why does a small error matter?",
    prompt: "A sensor produces 6.75 every minute. A 4 + 4 system rounds each reading to the nearest representable value before sending it to a larger system. Find the error after 60 readings.",
    cues: ["At E = 3 the nearest choices are 6 and 7.", "Assume the larger system sums the received integers exactly."],
    answer: "Each reading rounds to 7, an excess of 0.25. The exact total is 405. The received total is 420. The excess of 15 shows how an error can accumulate.",
  },
  pitfalls: [
    "Decide first whether the exponent fits. Then check whether every significant mantissa bit fits.",
    "If the exponent fits but non-zero low bits must be discarded, explain the loss of precision.",
    "State the format assumptions. Allowing unnormalised values changes the smallest non-zero magnitude.",
  ],
  examMethod: ["State the width of each field, including its sign bit.", "Show the full binary value and mark the retained bits.", "Decode the stored word to check the size and direction of the error."],
  papers: [
    {
      source: "9618/31 M/J 2023 Q1(a)–(b)", marks: "6 MARKS",
      prompt: "Store 113.75 in two normalised two’s-complement formats, first 10 + 6 and then 8 + 8. Truncate excess bits. Show both words and explain any difference in precision.",
      cues: [{ label: "Magnitude", text: "113.75 = 1110001.11₂." }, { label: "Allocation", text: "Both exponents can store 7. Which mantissa can keep both fractional bits?" }],
      answer: ["With E = 7, 0111000111 | 000111 stores 113.75 exactly.", "The shorter mantissa gives 01110001 | 00000111, storing 113.", "The final two 1s are lost.", "Extra exponent bits do not restore the lost fraction."],
    },
    {
      source: "9618/31 O/N 2023 Q1(a)–(b)", marks: "5 MARKS",
      prompt: "Use a 12-bit mantissa and four-bit exponent in two’s complement. Encode +65.25 in normalised form. Explain why +65.20 would cause a problem.",
      cues: [{ label: "Exact fraction", text: "0.25 is ¼. Express 65 as 64 + 1." }, { label: "Other fraction", text: "The binary expansion of one fifth repeats." }],
      answer: ["65.25 = 1000001.01₂.", "With E = 7 store 010000010100 | 0111.", "The fraction 0.20 repeats in binary.", "A finite mantissa forces an approximation, causing a rounding or truncation error."],
    },
  ],
  exit: ["Why can 0.1 be hard to store?", "Which field widens the scale range?", "How can division cause underflow?"],
  exitAnswers: ["Its binary fraction repeats and the mantissa is finite.", "The exponent.", "A non-zero quotient can be closer to zero than any available non-zero value."],
  retrieval: ["Which type holds one named membership level?", "How could a random file locate the member?", "Which change reduces rounding error in a fee calculation?"],
  retrievalAnswers: ["An enumerated type.", "Hash the ID and check the stored key. Follow the collision rule if needed.", "More mantissa bits give finer spacing, provided the exponent still fits."],
  homework: {
    instructions: "Use two’s complement for both fields. Write the mantissa first. For range questions assume only normalised non-zero values and zero.",
    sections: [
      { code: "A", title: "Precision and range", subtitle: "", questions: [
        { prompt: "A 16-bit word changes from 10 + 6 to 12 + 4. Describe the effect on precision and range.", source: "9618/32 M/J 2024 Q1(a)", answer: ["More mantissa bits improve precision.", "Fewer exponent bits reduce the range."], marks: 2 },
        { prompt: "Explain why the binary value 0101011.111001 cannot be stored exactly in a normalised 10 + 6 word.", source: "9618/32 M/J 2023 Q1(b)", answer: ["The full mantissa 0.101011111001₂ needs 13 bits including the sign.", "Only 10 fit.", "Truncating loses 001, so the stored value differs."], marks: 3 },
        { prompt: "At E = 3 a four-bit mantissa gives a spacing of 1. For 5.875, find the truncated and nearest values, both absolute errors and the better method here.", answer: ["Truncation gives 5, error 0.875.", "Nearest gives 6, error 0.125.", "Rounding to nearest gives the smaller error."], marks: 5, lines: 4 },
      ] },
      { code: "B", title: "Limits of a normalised 4 + 4 word", subtitle: "", questions: [
        { prompt: "Give the signed exponent range and find the largest positive value. Show the mantissa and scale.", answer: ["The range is −8 to 7.", "Maximum M is 0111 = 0.875.", "The largest value is 0.875 × 128 = 112."], marks: 3 },
        { prompt: "State when floating-point underflow occurs. Give an example calculation that can cause it.", source: "9618/32 O/N 2022 Q1(c)", answer: ["An operation produces a non-zero magnitude below the smallest available for that sign.", "For example, halve the smallest positive value."], marks: 2 },
        { prompt: "For each result, choose exact, approximate, overflow or underflow. Justify the last two. The results are 6, 6.125, 120 and 1/2048.", answer: ["6 is exact.", "6.125 is approximate.", "120 overflows because it exceeds 112.", "1/2048 underflows because it is below ½ × 2⁻⁸ = 1/512."], marks: 5, lines: 4 },
      ] },
      { code: "C", title: "Chapter 13 review", subtitle: "", questions: [
        { prompt: "Store +201.125 in a normalised 10 + 6 word, truncating extra bits. Show working and explain the loss of precision.", source: "9618/31 O/N 2024 Q1(a)", answer: ["11001001.001₂ gives E = 8.", "Keep 0110010010 | 001000.", "The final 01 cannot fit, so this stores 201."], marks: 3, lines: 4 },
        { prompt: "A file stores a sensor ID, a reading and a state from Ready, Busy and Failed. Define an enumerated type and a record in pseudocode.", answer: { checks: ["Define the enumeration before the record that uses it.", "Give each field the requested type and use the enumeration for the state."], code: "TYPE SensorState = (Ready, Busy, Failed)\nTYPE Reading\n   DECLARE ID : INTEGER\n   DECLARE Value : REAL\n   DECLARE State : SensorState\nENDTYPE" }, marks: 4, lines: 6 },
        { prompt: "IDs 12 and 19 are inserted into seven empty slots using ID MOD 7 and linear probing. Where does each go? How is 19 found?", answer: ["12 goes to 5.", "19 also hashes to 5, so place it at 6.", "For a read, check 5, reject key 12 and verify 19 at 6."], marks: 3 },
      ] },
    ],
    challenge: { prompt: "Coursebook extension · Table 16.03 allows an unnormalised 0001 | 1000. Find its value and compare it with the smallest positive normalised 4 + 4 word.", answer: ["⅛ × 2⁻⁸ = 1/2048.", "With normalisation, the smallest positive mantissa is ½, giving 1/512.", "Permitting the extra representation reaches a quarter of that magnitude."] },
  },
  sourceDetail: "Coursebook Tables 16.03–16.05, Extension Question 16.03 and p. 325. The worked limits assume normalised non-zero values. The challenge explores the textbook’s alternative. Attributed tasks adapt Paper 3. Other questions are classroom examples.",
  sourceSummary: "Syllabus 13.3 · Coursebook Chapter 16, pp. 322–325 · Paper 3.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson06Client() {
  return <PaperThreeLesson spec={spec} />;
}
