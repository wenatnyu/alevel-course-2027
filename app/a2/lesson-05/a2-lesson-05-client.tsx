import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "05",
  chapter: "13",
  chapterTitle: "Data Representation",
  title: "Conversion, normalisation and bit allocation",
  syllabus: "13.3",
  textbook: "TEXTBOOK CH.16 · pp.322–324",
  tagline: "Encode a denary number, make full use of the mantissa and check the result by decoding.",
  objectives: ["Convert positive and negative values to two’s-complement floating point.", "Normalise without changing the value and explain why this matters.", "Relate the mantissa and exponent widths to precision and range."],
  starter: { prompt: "Both 0.0011₂ × 16 and 0.11₂ × 4 equal 3. Which form leaves more room for significant bits?", answer: "0.11₂ × 4. With a fixed field width, the first 1 follows the sign bit and more low-order information can fit." },
  conceptTitle: "When can we stop shifting?",
  concepts: [
    { label: "Positive M", text: "For a normalised positive value, M starts with 01. Its value is at least ½ and below 1." },
    { label: "Negative M", text: "A normalised negative mantissa starts with 10. Its value is at least −1 and strictly below −½." },
    { label: "Normalisation", text: "For a non-zero mantissa with equal leading bits, shift left and append 0. Subtract 1 from E each time, provided it still fits." },
    { label: "Significant bits", text: "Removing redundant sign bits makes room for useful low-order bits. Normalisation cannot restore bits lost earlier." },
    { label: "Precision", text: "More mantissa bits allow more significant digits. At the same exponent, adding one mantissa bit halves the spacing between values." },
    { label: "Range", text: "More exponent bits allow a wider range of scales. With a fixed total width, this leaves fewer bits for the mantissa." },
  ],
  model: {
    title: "Encode +8.75 with 10 + 4 bits",
    caption: "Normalise the binary fraction and fill the remaining mantissa places with zeros.",
    code: "8 = 1000₂     0.75 = 0.11₂\n\n8.75 = 1000.11₂\n     = 0.100011₂ × 2⁴\n\nM = 0100011000\nE = 0100\n\nStored     0100011000 | 0100",
    note: "Move the point four places left. Compensate by multiplying by 16. Pad the mantissa on the right. Check that 0.546875 × 16 = 8.75.",
  },
  worked: {
    title: "Encode −7.75 with 10 + 4 bits",
    prompt: "Use two’s complement. Find a suitable scale, form the negative fraction and check both leading bits.",
    steps: [
      "7.75 = 111.11₂. Scale by 2³ so the positive mantissa is 0111110000.",
      "Invert all ten mantissa bits to get 1000001111. Add 1.",
      "Check prefix 10. The exponent still represents +3.",
    ],
    answer: "1000010000 | 0011. The mantissa is −1 + 1/32. Multiply by 8 to obtain −7.75.",
  },
  comparison: {
    title: "Why does −4 need a different scale?",
    rows: [
      { term: "+4", distinction: "M = ½, E = 3. The prefix is 01.", example: "01000000 | 0011" },
      { term: "−4 first try", distinction: "M = −½, E = 3. The prefix 11 repeats the sign.", example: "11000000 | 0011" },
      { term: "−4 normalised", distinction: "Shift M left once and decrease E. Now M = −1 and E = 2.", example: "10000000 | 0010" },
      { term: "Zero", distinction: "M is all zeros. Stop before testing for a non-zero prefix.", example: "00000000 | 0000 represents zero." },
    ],
  },
  practice: {
    title: "Keep the value while changing the fields",
    prompt: "Normalise 11100100 | 0011 using an eight-bit mantissa and a four-bit exponent. Check the result in denary.",
    cues: ["Count the shifts needed to reach 10.", "What cancels each doubling of the signed mantissa?"],
    answer: "Shift once to 11001000 | 0010. Shift again to 10010000 | 0001. The original gives −0.21875 × 8 = −1.75. The new form gives −0.875 × 2 = −1.75.",
  },
  pitfalls: [
    "Count the sign bit inside the mantissa width. Place the implied point immediately after that bit.",
    "When forming a negative value, take the two’s complement of the mantissa at its full width. Recheck its prefix.",
    "For a left shift of M, reduce E. For zero, skip the shift loop.",
  ],
  examMethod: ["Show the whole and fractional parts in binary.", "Give the shift count and the signed exponent bits.", "Check the two fields separately and decode once."],
  papers: [
    {
      source: "9618/32 M/J 2024 Q1(b)", marks: "3 MARKS",
      prompt: "Encode +54.8125 using a normalised 12-bit mantissa and a four-bit exponent. Both fields use two’s complement. Show your working.",
      cues: [{ label: "Fraction", text: "Use ½, ¼ and 1/16." }, { label: "Scale", text: "How many digits are before the point in 110110.1101₂?" }],
      answer: ["54.8125 = 110110.1101₂ = 0.1101101101₂ × 2⁶.", "E = 6 gives 0110.", "Pad the mantissa to twelve bits.", "The stored word is 011011011010 | 0110."],
    },
    {
      source: "9618/31 O/N 2025 Q2(b)", marks: "4 MARKS",
      prompt: "Encode −76.1875 using a normalised 12-bit mantissa and a four-bit exponent in two’s complement. Show how you form the negative value.",
      cues: [{ label: "Magnitude", text: "76 = 64 + 8 + 4. The fractional part is ⅛ + 1/16." }, { label: "Negative", text: "Invert the twelve mantissa bits and add 1." }],
      answer: ["+76.1875 = 1001100.0011₂.", "At E = 7 its positive mantissa is 010011000011.", "Invert to 101100111100 and add 1.", "The stored word is 101100111101 | 0111."],
    },
  ],
  exit: ["Why normalise a non-zero number?", "What happens to E after three left shifts?", "Which prefix should −½ have after normalisation?"],
  exitAnswers: ["Remove redundant sign bits to maximise available precision.", "Subtract three.", "10. Use M = −1 and E = −1."],
  retrieval: ["How is 0.375 written in binary?", "Which field controls precision?", "Can an all-zero mantissa start with 01 or 10?"],
  retrievalAnswers: ["0.011₂ because ¼ + ⅛ = 0.375.", "The mantissa.", "No. Zero needs a separate case."],
  homework: {
    instructions: "Use two’s complement for both fields throughout. Show the binary conversion and the exponent. Retain the specified widths.",
    sections: [
      { code: "A", title: "Normalisation", subtitle: "", questions: [
        { prompt: "Give the normalised prefixes for both signs. Explain why normalisation helps precision.", answer: ["01 for positive, 10 for negative.", "Removing repeated sign bits gives the available positions to significant bits."], marks: 3 },
        { prompt: "Explain why 00011110 | 00011000 is unnormalised. Normalise this 8 + 8 word.", answer: ["The prefix is 00.", "Shift left twice and change E from 24 to 22.", "The result is 01111000 | 00010110."], source: "9618/31 O/N 2022 Q1(c)", marks: 3 },
        { prompt: "Normalise 11110000 | 0100. Give the shift count, both new fields and the denary check.", answer: ["Three shifts give 10000000 | 0001.", "E falls from 4 to 1.", "Both −0.125 × 16 and −1 × 2 give −2."], marks: 4 },
      ] },
      { code: "B", title: "Encode in normalised two’s complement", subtitle: "", questions: [
        { prompt: "Encode +124.4375 using 12 mantissa bits and 4 exponent bits.", source: "9618/32 M/J 2025 Q2(a)", answer: ["1111100.0111₂ = 0.11111000111₂ × 2⁷.", "Store 011111000111 | 0111."], marks: 3 },
        { prompt: "Encode −25.3125 with a 10-bit mantissa and a 6-bit exponent.", source: "9618/31 M/J 2025 Q2(b)", answer: ["25.3125 = 11001.0101₂.", "E = 5.", "Negate 0110010101 by inverting and adding 1.", "Store 1001101011 | 000101."], marks: 4 },
        { prompt: "Give the normalised 8 + 4 representations of +8 and −8. Explain the different exponents.", answer: ["+8 is 01000000 | 0100.", "−8 is 10000000 | 0011.", "The negative mantissa can equal −1, whereas the positive one cannot reach +1."], marks: 3 },
      ] },
      { code: "C", title: "Signed conversions", subtitle: "", questions: [
        { prompt: "Encode +202 with an 8-bit mantissa and an 8-bit exponent. Show working.", source: "9618/31 O/N 2022 Q1(a)", answer: ["202 = 11001010₂.", "Use E = 8.", "Store 01100101 | 00001000."], marks: 3, lines: 4 },
        { prompt: "Now encode −202 in the same format. Show working.", source: "9618/31 O/N 2022 Q1(b)", answer: ["Invert 01100101 to 10011010 and add 1.", "The prefix is 10.", "Keep E = 8 and store 10011011 | 00001000."], marks: 3, lines: 4 },
        { prompt: "Encode −49.1875 with a 12-bit mantissa and a 4-bit exponent. Give working.", source: "9618/32 O/N 2024 Q4(b)", answer: ["49.1875 = 110001.0011₂.", "At E = 6 the positive mantissa is 011000100110.", "Invert and add 1 to give 100111011010 | 0110."], marks: 4, lines: 5 },
      ] },
    ],
    challenge: { prompt: "A student keeps shifting 00000000 | 0011 left until its first two mantissa bits differ. Explain what goes wrong and how to handle the input.", answer: ["Zero stays zero on every shift, so the stopping test will never succeed.", "Check for an all-zero mantissa before shifting and return a zero word."] },
  },
  sourceDetail: "Coursebook pp. 322–324, including Worked Example 16.01 and Task 16.01. The 8 + 4 notation gives the mantissa width first. Paper references identify adaptations. Other examples are classroom exercises.",
  sourceSummary: "Syllabus 13.3 · Coursebook Chapter 16, pp. 322–324 · Paper 3.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson05Client() {
  return <PaperThreeLesson spec={spec} />;
}
