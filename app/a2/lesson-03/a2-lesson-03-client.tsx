import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "03",
  chapter: "13",
  chapterTitle: "Data Representation",
  title: "Hashing for file access",
  syllabus: "13.2",
  textbook: "TEXTBOOK CH.16 · pp.318–319",
  tagline: "Calculate a home slot, handle a collision and retrace the route to read the record.",
  objectives: ["Use numerical and text keys to calculate a file address.", "Trace insertion and lookup after collisions.", "Explain how a separate index can preserve a sequential file’s key order."],
  starter: { prompt: "Keys 14 and 19 both give remainder 4 when divided by 5. Can a file keep both records?", answer: "Yes. Keep the first record and use a collision rule to place the second. Apply that same rule when reading it back." },
  conceptTitle: "How does a key become an address?",
  concepts: [
    { label: "Record key", text: "The value used to locate the record, such as a membership ID. Keep the full key in the record for verification." },
    { label: "Hash function", text: "A repeatable calculation on a key. For five slots numbered 0 to 4, use Key MOD 5." },
    { label: "Home slot", text: "The expected location. Two different keys can have the same home slot. This is a collision." },
    { label: "Linear probing", text: "Inspect successive slots, wrapping to the start. Stop at the matching key, a never-used slot or after one full cycle." },
    { label: "Overflow area", text: "Keep extra slots apart from the main file. Store a displaced record in a free overflow slot and search that area on a mismatch." },
    { label: "Chaining", text: "Keep a link to the first record for each home slot. Follow the links until the key matches or the chain ends." },
  ],
  model: {
    title: "Two ways to calculate a slot",
    caption: "Three keys map to the same home slot.",
    code: "Numeric key    103\n103 MOD 7 = 5\n\nText key       AB\nA = 65     B = 66     (ASCII)\n(65 + 66) MOD 7 = 5\n\nText key       BA\n(66 + 65) MOD 7 = 5",
    note: "A sum of character codes ignores their order. AB and BA will always collide with this rule. A useful function is quick, repeatable and spreads the expected keys across the available slots.",
  },
  worked: {
    title: "A match needs the full key",
    prompt: "Slots 0 to 6 use Key MOD 7 and linear probing. Slot 5 contains 103. All others are unused. Insert 110 and then look it up.",
    steps: ["110 = 15 × 7 + 5. Inspect slot 5.", "The stored key 103 differs. Probe slot 6 and write 110.", "For a read, recalculate 5. Compare the keys at slots 5 and 6."],
    answer: "The record is at slot 6. A read of slot 5 alone would return the wrong record. There were two slot checks for insertion and two for retrieval.",
  },
  comparison: {
    title: "Where does the hash lead?",
    rows: [
      { term: "Random file", distinction: "Hash the key to a data slot.", example: "Check the key there. Probe further on a collision." },
      { term: "Sequential file", distinction: "Hash into a separate index to preserve the ordered data file.", example: "Read the matching index entry and use its address to reach the data." },
      { term: "After an insert", distinction: "Keep the index consistent with the file.", example: "If sorted records move, update their addresses in the index." },
    ],
  },
  practice: {
    title: "Can we stop at the first mismatch?",
    prompt: "Slots 0 to 4 contain 19, 24, empty, empty, 14. Use Key MOD 5 with linear probing. No record has been deleted. Trace a search for 29.",
    cues: ["Which slot do you inspect after slot 4?", "What does a never-used slot prove?"],
    answer: "29 MOD 5 = 4. Check 4 → 0 → 1 → 2. The keys 14, 19 and 24 differ. Slot 2 has never been used. If 29 had been inserted, it would have occupied this slot or an earlier one on the path.",
  },
  pitfalls: [
    "MOD gives a remainder. With Key MOD 7 the home slots are 0 to 6.",
    "An occupied slot with a different key signals a collision. Preserve that record.",
    "After SEEK, use GETRECORD to read and PUTRECORD to write. Verify the slot first. Writing replaces its previous contents.",
  ],
  examMethod: ["Show the key, formula and remainder.", "List every slot inspected, including wrap-around.", "Explain why the final key or unused slot justifies stopping."],
  papers: [
    {
      source: "9618/31 O/N 2024 Q5(a)–(b)", marks: "5 MARKS",
      prompt: "Explain how a hashing algorithm helps with file access. Outline two ways to handle different keys that produce the same storage location.",
      cues: [{ label: "Input and output", text: "Which field is used, and what is calculated?" }, { label: "Storage", text: "Where else can a record go?" }],
      answer: ["A mathematical rule uses the record key to calculate an expected address for direct access.", "One solution searches forward to the next free slot.", "Another places the new record in the next available slot in a separate overflow area."],
    },
    {
      source: "9618/31 M/J 2023 Q3(a)–(b)", marks: "6 MARKS",
      prompt: "Using Key MOD 3, find the hash values of 1050 and 1025. Explain how a collision affects storage and retrieval when another key has already used the home slot.",
      cues: [{ label: "Remainders", text: "Try multiples 1050 and 1023." }, { label: "Consistency", text: "Trace the same route twice." }],
      answer: ["1050 gives 0.", "1025 gives 2.", "A collision means a different key occupies the expected slot.", "On insertion, scan forward until a free slot is found and store the record.", "On retrieval, repeat the scan from the home slot and compare full keys until the required record is reached."],
    },
  ],
  exit: ["What does a file hash return?", "Can different keys share a slot calculation?", "When does a bounded probe end in a full file?"],
  exitAnswers: ["An expected slot or index location.", "Yes. This is a collision.", "When the key matches or all slots have been checked once."],
  retrieval: ["Why can AB and BA collide?", "What must you store for verification?", "How do we read a record at a known location?"],
  retrievalAnswers: ["Adding the character codes gives the same sum in either order.", "The full record key.", "Use a file opened for random access.\nOPENFILE F FOR RANDOM\nSEEK F, Location\nGETRECORD F, Customer\nCLOSEFILE F"],
  homework: {
    instructions: "Number slots from zero. Show the remainder and the slots visited. Assume no deletions.",
    sections: [
      { code: "A", title: "Computing addresses", subtitle: "", questions: [
        { prompt: "Explain how a record key, hash function and home address are related.", answer: ["The key is the input.", "A repeatable calculation maps it to the expected address of the record."], marks: 3 },
        { prompt: "Calculate the hash values for keys 1029 and 7630 using Key MOD 5.", source: "9618/32 M/J 2023 Q2(b)", answer: ["1029 = 205 × 5 + 4, giving 4.", "7630 = 1526 × 5 + 0, giving 0."], marks: 2 },
        { prompt: "A = 65, B = 66 and C = 67. Add the character codes and take MOD 7 for AC, CA and BC. Explain the collision and one drawback of this rule.", answer: ["AC and CA both give 132 MOD 7 = 6.", "BC gives 133 MOD 7 = 0.", "Different keys can give the same slot.", "All rearrangements of the same letters collide."], marks: 5, lines: 4 },
      ] },
      { code: "B", title: "Reading and writing", subtitle: "", questions: [
        { prompt: "Insert 13, 18, 23 and 8 into five empty slots using Key MOD 5 and linear probing. Give the final slot of each.", answer: ["All start at 3.", "Store 13 at 3, 18 at 4, 23 at 0 and 8 at 1."], marks: 4 },
        { prompt: "In that file, trace a search for 28. Give the slots in order and explain the result.", answer: ["28 MOD 5 = 3.", "Visit 3, 4, 0, 1, 2.", "Slot 2 is unused, so 28 is absent."], marks: 3 },
        { prompt: "Explain how to handle a collision when writing to a random file. Use an overflow area.", source: "9618/32 O/N 2023 Q3(b)", answer: ["Leave the original record in place.", "Start at the overflow area, check slots in order and write the new record in the first free slot."], marks: 3 },
      ] },
      { code: "C", title: "Comparing designs", subtitle: "", questions: [
        { prompt: "Assume no collisions. Write four lines to open AccountFile in random mode, use Hash(Customer.AccountNumber) to calculate Location, move to it and read the Customer record. All variables are ready.", source: "9618/31 O/N 2023 Q8(a), four lines", answer: { checks: ["Open the file for random access and hash the account number.", "Seek to that location before reading the record into Customer."], code: "OPENFILE AccountFile FOR RANDOM\nLocation ← Hash(Customer.AccountNumber)\nSEEK AccountFile, Location\nGETRECORD AccountFile, Customer" }, marks: 4, lines: 5 },
        { prompt: "Explain how to use a hash index to read a record in a sequential file while keeping the records sorted.", answer: ["Hash the key to an index slot.", "Verify the full key, following the collision rule.", "Use the stored record address to read from the ordered file."], marks: 3 },
        { prompt: "A new record is inserted near the start of that sorted file. What changes must be made in the index?", answer: ["Add an entry for the new key.", "Store its data address and replace the addresses of records that moved."], marks: 3 },
      ] },
    ],
    challenge: { prompt: "Beyond 13.2 · An occupied slot is deleted inside a probe path. Why could treating that slot as never used make a later key disappear from a search? Suggest a marker that prevents this.", answer: ["A lookup could stop at the cleared slot before reaching a displaced key.", "Keep a deleted marker so lookups continue while future insertions may reuse the slot."] },
  },
  sourceDetail: "Coursebook pp. 318–319 covers remainder and character-code hashing, linear searches, overflow and linked lists. See the 2027–2029 Pseudocode Guide pp. 26–27 for random file commands (also §20.2). Deletion markers extend 13.2. Referenced questions adapt Paper 3. Other tasks are classroom examples.",
  sourceSummary: "Syllabus 13.2 · Coursebook Chapter 16, pp. 318–319 · Paper 3.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson03Client() {
  return <PaperThreeLesson spec={spec} />;
}
