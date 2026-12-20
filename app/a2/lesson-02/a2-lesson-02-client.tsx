import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "02",
  chapter: "13",
  chapterTitle: "Data Representation",
  title: "File organisation and access",
  syllabus: "13.2",
  textbook: "TEXTBOOK CH.16 · pp.317–320",
  tagline: "Store the same five records in three ways and compare what a search has to read.",
  objectives: ["Distinguish record organisation from the method used to find a record.", "Trace sequential access and direct access.", "Recommend both methods for a given workload."],
  starter: { prompt: "The desk logs visitor IDs 40, 10, 50, 30 and 20. Can a search for 25 stop when it sees 40?", answer: "No. These IDs are in arrival order. A smaller ID might appear later. A failed search must reach the end." },
  conceptTitle: "Which rule places the records?",
  concepts: [
    { label: "Serial", text: "Append each new record at the end. The file preserves arrival order, even if the keys go up and down." },
    { label: "Sequential", text: "Keep records in key-field order. In an ascending file, a search can stop once the current key exceeds the target." },
    { label: "Random", text: "Use a record key to calculate a storage location. Neighbouring keys can occupy distant slots." },
    { label: "Sequential access", text: "Read one record after another from the start. Use this for a serial file or a file in key order." },
    { label: "Direct access", text: "Find the target location without reading every earlier record. Use an index for a sequential file or a calculated address for a random file." },
    { label: "Index", text: "An auxiliary structure pairs keys with record addresses. When a record moves, its entry must change too." },
  ],
  model: {
    title: "The same keys in three files",
    caption: "The position of ID 50 in three file organisations.",
    code: "Slot         0   1   2   3   4\nSerial      40  10  50  30  20\nSequential  10  20  30  40  50\nRandom      50  10  20  30  40\n\nRandom slot ← (ID DIV 10) MOD 5\n50 DIV 10 = 5\n5 MOD 5 = 0",
    note: "Look at ID 50. It arrived third, ranks last by key and maps to slot 0. The random file uses the same calculation every time.",
  },
  worked: {
    title: "Can an ordered file be read directly?",
    prompt: "An ascending file has keys 10, 20, 30, 40, 50 in slots 1 to 5. Use a complete index to retrieve 40.",
    steps: [
      "Keep a key and a slot number in each index entry.",
      "Look up 40 in the index. Its entry gives slot 4.",
      "Move to slot 4 in the data file and check that its key is 40.",
    ],
    answer: "Yes. The organisation is sequential. The access is direct. Only the fourth data record was read, plus the separate index lookup.",
  },
  comparison: {
    title: "Match the file to the job",
    rows: [
      { term: "Daily log", distinction: "Serial file, sequential access.", example: "Append each sale quickly. At closing time read every sale for the total." },
      { term: "Annual report", distinction: "Sequential file, sequential access.", example: "Read every customer in ascending account number order." },
      { term: "One enquiry", distinction: "Sequential file with an index, direct access.", example: "Look up a customer’s address in the index, then read one record." },
      { term: "Live balances", distinction: "Random file, direct access.", example: "Hash the account number, verify the key and update the balance." },
    ],
  },
  practice: {
    title: "Insert one new record",
    prompt: "A serial log and an ascending master file both contain keys 12, 18 and 42 in that order. Key 24 arrives. Give the new orders and explain how an index would change.",
    cues: ["Which file allows a simple append?", "Use one-based slots. Which existing key moves?"],
    answer: "Append to the serial log to get 12, 18, 42, 24. In the master file, insert 24 before 42 to get 12, 18, 24, 42. Add 24 → 3 and update 42 → 4 in the master index.",
  },
  pitfalls: [
    "Answer both questions. Organisation tells us where records sit. Access tells us how the search gets there.",
    "A larger key can occur before a smaller one in a serial file.",
    "An index entry points to a location. A hash calculation gives an expected location, which may need another check.",
  ],
  examMethod: ["Name an organisation and an access method.", "Identify the ordering rule or the source of the address.", "Link the number of reads or the cost of insertion to the workload."],
  papers: [
    {
      source: "9618/31 M/J 2024 Q4(a)–(b)", marks: "5 MARKS",
      prompt: "Describe sequential access. Explain how a search for one key differs between a serial file and an ascending sequential file.",
      cues: [{ label: "Start", text: "Which record do you read first?" }, { label: "Stop", text: "What would prove that a missing key cannot appear later?" }],
      answer: ["Start at the beginning and read one record at a time.", "In arrival order, continue to a match or the end.", "In ascending key order, compare the key each time.", "Stop at a match, at the end or as soon as a larger key appears."],
    },
    {
      source: "9618/32 M/J 2024 Q7(a)–(b)", marks: "6 MARKS",
      prompt: "Outline direct access. Explain how it can locate one record in a sequential file and in a random file.",
      cues: [{ label: "Sequential file", text: "What does the index store?" }, { label: "Random file", text: "What is the input to the location calculation?" }],
      answer: ["Use the key to locate the record without scanning all previous records.", "In a sequential file, search a key-to-address index and read the indicated slot.", "In a random file, hash the record key, go to the calculated slot and verify the key.", "Follow the collision rule if needed."],
    },
  ],
  exit: ["What determines serial order?", "When can a sorted scan stop early?", "Can sequential organisation support direct access?"],
  exitAnswers: ["Arrival time.", "On a match or once the key has passed the target in the sort order.", "Yes. Look up the record location in an index."],
  retrieval: ["What does an index entry store?", "When is a serial file useful?", "Why check a record after hashing?"],
  retrievalAnswers: ["A key and the address of its record.", "A log that receives frequent additions and is later read in full.", "Different keys may give the same location."],
  homework: {
    instructions: "Use ascending order for sorted files and count only data records when asked for read counts.",
    sections: [
      { code: "A", title: "Storage rules", subtitle: "", questions: [
        { prompt: "Distinguish file organisation from file access. Give an example of an access method.", answer: ["Organisation is the arrangement of stored records.", "Access is the route to read or write them.", "Sequential access reads records in turn."], marks: 3 },
        { prompt: "Describe sequential and random file organisation, giving two features of each.", source: "9618/31 O/N 2023 Q4(a)", answer: ["A sequential file has an order determined by a key field.", "A random file has no required key order.", "A calculation on the record key gives the expected location."], marks: 4 },
        { prompt: "Describe serial file organisation and give one use.", source: "9618/32 O/N 2024 Q2(a)–(b)", answer: ["Keep records in arrival order and append new records at the end.", "A sensor log is one use."], marks: 3 },
      ] },
      { code: "B", title: "Finding a record", subtitle: "", questions: [
        { prompt: "Describe the organisation and sequential search of a sequential file.", source: "9618/32 M/J 2023 Q2(a)", answer: ["Order records by a key field.", "Read from the start, one at a time, until the target is found, passed or the file ends."], marks: 3 },
        { prompt: "Find 24 in the serial file 41, 12, 35, 27 and its sorted copy. How many reads for each scan? Explain.", answer: ["Serial needs all four reads because the keys have no order.", "In the sorted copy read 12 then 27.", "Stop after two because 27 exceeds 24."], marks: 4 },
        { prompt: "The sorted file has one-based slots. Give the index entry for 35, then explain how to read it directly.", answer: ["35 → 3.", "Search the index for 35.", "Move to slot 3 in the data file and read it."], marks: 3 },
      ] },
      { code: "C", title: "A bank’s files", subtitle: "", questions: [
        { prompt: "A bank appends every transaction immediately and totals them overnight. Recommend an organisation and access method with reasons.", answer: ["Serial organisation permits quick appends in arrival order.", "Sequential access reads all transactions in one pass for the total."], marks: 4 },
        { prompt: "The bank also needs instant balance enquiries by account number. Explain how to use a random file.", answer: ["Use direct access.", "Hash the account number, read the expected slot and verify the key.", "If it differs, follow the collision rule."], marks: 4 },
        { prompt: "An indexed sequential file is rebuilt. Why must the bank check its index?", answer: ["A record may have moved.", "The old address could now lead to a different account."], marks: 2 },
      ] },
    ],
    challenge: { prompt: "A new key 15 is inserted into the ordered file 10, 20, 30, 40. Rebuild the full one-based index. Explain the cost of repeated insertions near the start.", answer: ["10 → 1, 15 → 2, 20 → 3, 30 → 4, 40 → 5.", "Later records move one slot and many index entries need updating."] },
  },
  sourceDetail: "Coursebook §16.02 describes serial logs, ordered master files and indexed access. Classroom examples use explicit slot numbering. Only exercises with paper references adapt Cambridge questions.",
  sourceSummary: "Syllabus 13.2 · Coursebook Chapter 16, pp. 317–320 · Paper 3.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson02Client() {
  return <PaperThreeLesson spec={spec} />;
}
