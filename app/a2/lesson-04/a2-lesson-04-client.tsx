import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "04",
  chapter: "13",
  chapterTitle: "Data Representation",
  title: "Floating-point format and decoding",
  syllabus: "13.3",
  textbook: "TEXTBOOK CH.16 · pp.320–323",
  tagline: "Read the two signed fields separately, then use the exponent to scale the mantissa.",
  objectives: [
    "Describe the binary point and place values in a two’s-complement mantissa.",
    "Decode a signed exponent and predict its effect on magnitude.",
    "Show working when converting a floating-point word to denary.",
  ],
  starter: {
    prompt: "Two words have the same positive mantissa. If one exponent is negative, is that number negative too?",
    answer: "No. A negative exponent scales the mantissa down by a positive factor. The mantissa determines the sign.",
  },
  conceptTitle: "Which field controls the sign?",
  concepts: [
    { label: "Mantissa M", text: "A signed binary fraction. The implied point follows the sign bit. Its weights start at −1, then ½, ¼ and ⅛." },
    { label: "Exponent E", text: "A signed integer. Four exponent bits have weights −8, 4, 2 and 1. Read this field separately." },
    { label: "Stored value", text: "Multiply M by 2 raised to E. For E = 3 multiply by 8. For E = −3 divide by 8." },
    { label: "Field width", text: "An 8 + 4 format has eight mantissa bits and four exponent bits. Both widths include the sign bit." },
    { label: "Normalised word", text: "For a non-zero value, the first two mantissa bits differ. A positive mantissa starts 01 and a negative one starts 10." },
    { label: "Sign extension", text: "When extra places are needed on the left of a signed number, repeat the sign bit. The signed-fraction method avoids having to move bits." },
  ],
  model: {
    title: "Decode one word in three lines",
    caption: "An eight-bit fraction followed by a four-bit exponent.",
    code: "Stored      01100000 | 0011\n\nM weights    −1  ½  ¼  ⅛  …\nM bits        0  1  1  0  …\nE weights    −8  4  2  1\nE bits        0  0  1  1\n\nM = ½ + ¼ = 0.75\nE = 2 + 1 = 3\nValue = 0.75 × 8 = 6",
    note: "The vertical line separates the fields. It takes no space in memory. The implied point in M gives 0.1100000₂.",
  },
  worked: {
    title: "Both fields start with 1",
    prompt: "Decode 10100000 | 1110. Use an eight-bit mantissa and four-bit exponent in two’s complement.",
    steps: ["The mantissa begins 1.01, so add −1 and ¼.", "The exponent is −8 + 4 + 2.", "Use the exponent as a power of 2. Check the sign and magnitude."],
    answer: "M = −0.75 and E = −2. The scale factor is ¼. The stored value is −0.75 ÷ 4 = −0.1875.",
  },
  comparison: {
    title: "Change one field at a time",
    rows: [
      { term: "Start", distinction: "01100000 | 0011 gives E = 3.", example: "0.75 × 8 = 6" },
      { term: "Change E", distinction: "01100000 | 1110 gives E = −2.", example: "0.75 ÷ 4 = 0.1875" },
      { term: "Change M", distinction: "10100000 | 1110 keeps E = −2.", example: "−0.75 ÷ 4 = −0.1875" },
      { term: "Set E to 0", distinction: "10100000 | 0000 gives E = 0.", example: "−0.75 × 1 = −0.75" },
    ],
  },
  practice: {
    title: "Check the sign before doing arithmetic",
    prompt: "Decode 10010000 | 0010. A student gives −0.5 by treating the first bit as a separate minus sign. Find the error.",
    cues: ["Which weight belongs to the first bit of the mantissa?", "Which fraction must be added to that weight?"],
    answer: "The first bit contributes −1. The fourth bit adds ⅛, so M = −0.875. E = 2 gives a scale factor of 4. The result is −3.5.",
  },
  pitfalls: [
    "Use the widths in the question. Each field includes its own sign bit.",
    "Start the mantissa with a weight of −1. Start a four-bit exponent with a weight of −8.",
    "A negative exponent means divide by a power of two. A zero exponent gives a scale factor of one.",
  ],
  examMethod: ["Draw a separator between the fields.", "Write the signed value of E and show how M changes scale.", "Convert the remaining places to denary and check the sign."],
  papers: [
    {
      source: "9618/32 O/N 2025 Q2(a)", marks: "3 MARKS",
      prompt: "Decode 0111100101 | 001011. Both fields use two’s complement. Show how the exponent moves the point and give the denary value.",
      cues: [{ label: "Exponent", text: "Use 8, 2 and 1." }, { label: "Scale", text: "There are only nine places after the implied point. What fills the remaining places?" }],
      answer: ["E = 8 + 2 + 1 = 11.", "Move the point in 0.111100101₂ eleven places right, adding two zeros.", "The result 11110010100₂ gives 1024 + 512 + 256 + 128 + 16 + 4 = 1940."],
    },
    {
      source: "9618/32 M/J 2025 Q2(b)", marks: "3 MARKS",
      prompt: "Decode 101000101011 | 0110. Both fields use two’s complement. Show the signed place values after applying the exponent.",
      cues: [{ label: "Sign", text: "The mantissa sign contributes −1 before scaling." }, { label: "Scale", text: "What is the new weight of that sign bit?" }],
      answer: ["E = 6.", "Scaling 1.01000101011₂ by 64 gives 1010001.01011₂.", "Add −64 + 16 + 1 + ¼ + 1/16 + 1/32 to obtain −46.65625."],
    },
  ],
  exit: ["Which bit determines the number’s sign?", "What is 1101 as a four-bit exponent?", "What happens if E increases by 1?"],
  exitAnswers: ["The first mantissa bit.", "−8 + 4 + 1 = −3.", "With M fixed, the value doubles."],
  retrieval: ["Where is the point in M?", "Which prefixes show normalisation?", "What is M for 11000000?"],
  retrievalAnswers: ["Immediately after the sign bit.", "01 or 10 for non-zero numbers.", "−1 + ½ = −0.5."],
  homework: {
    instructions: "All fields use two’s complement. The point in the mantissa follows its first bit. Show each exponent and the resulting scale.",
    sections: [
      { code: "A", title: "Field values", subtitle: "", questions: [
        { prompt: "Explain the two fields in an 8 + 4 floating-point word. State how they combine to give a value.", answer: ["M is an eight-bit signed fraction.", "E is a four-bit signed integer.", "The value is M × 2 raised to E."], marks: 3 },
        { prompt: "Convert the four-bit exponents 0111, 1110, 1000 and 0000 to denary.", answer: ["0111 → 4 + 2 + 1 = 7", "1110 → −8 + 4 + 2 = −2", "1000 → −8", "0000 → 0"], marks: 4, lines: 3 },
        { prompt: "Evaluate the mantissas 01000000, 10000000 and 10110000. Give signed fractions or decimals.", answer: ["01000000 → ½", "10000000 → −1", "10110000 → −1 + ¼ + ⅛ = −0.625"], marks: 3 },
      ] },
      { code: "B", title: "Decode both fields in two’s complement", subtitle: "", questions: [
        { prompt: "Decode 0100111100 | 001001. Show the scale factor.", source: "9618/31 M/J 2024 Q1(a)", answer: ["E = 9.", "M = 79/128.", "Multiply by 512 to obtain 316."], marks: 3 },
        { prompt: "Decode 1010110011 | 000101. Show your working.", source: "9618/31 O/N 2024 Q1(b)", answer: ["E = 5.", "The signed result is 101011.0011₂, so −32 + 8 + 2 + 1 + ⅛ + 1/16 = −20.8125."], marks: 3 },
        { prompt: "Decode 01010000 | 1111 and 01010000 | 0001. Explain their ratio.", answer: ["M = 0.625.", "The exponents are −1 and 1, giving 0.3125 and 1.25.", "Two more powers of two make the second value four times the first."], marks: 4 },
      ] },
      { code: "C", title: "Larger words and signs", subtitle: "", questions: [
        { prompt: "Decode 010001110111 | 0111 and show the shifted point.", source: "9618/32 O/N 2024 Q4(a)", answer: ["E = 7.", "The shifted value is 01000111.0111₂, giving 71 + ¼ + ⅛ + 1/16 = 71.4375."], marks: 2 },
        { prompt: "Decode 10110010011 | 01001 and show your working.", source: "9618/32 O/N 2022 Q1(b)", answer: ["E = 9.", "The shifted value is 1011001001.1₂, giving −512 + 128 + 64 + 8 + 1 + ½ = −310.5."], marks: 3 },
        { prompt: "Using M = 10100000, evaluate the words with E = 1110 and E = 0010. Explain why both answers have the same sign and how their magnitudes compare.", answer: ["M = −0.75.", "E = −2 gives −0.1875.", "E = 2 gives −3.", "Both scale factors are positive.", "The exponent difference of four gives a magnitude ratio of 16."], marks: 5 },
      ] },
    ],
    challenge: { prompt: "Find two different 8 + 4 words for +2. Which one is normalised? Explain.", answer: ["01000000 | 0010 and 00100000 | 0011 both give 2.", "The first has prefix 01.", "The second uses a redundant leading zero."] },
  },
  sourceDetail: "Coursebook §16.03, Tables 16.02–16.05. The exercises use signed two’s-complement fields with the point after the first mantissa bit. The displayed divider and point are reading aids. Other than the attributed adaptations, the tasks are classroom examples.",
  sourceSummary: "Syllabus 13.3 · Coursebook Chapter 16, pp. 320–323 · Paper 3.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson04Client() {
  return <PaperThreeLesson spec={spec} />;
}
