import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "29",
  chapter: "20",
  chapterTitle: "Further Programming",
  title: "File processing and exception handling",
  tagline: "Choose how to find a record, how to change it and how to respond if an operation fails.",
  syllabus: "20.2",
  textbook: "TEXTBOOK CH.26 · pp.446–458",
  objectives: [
    "Open files in read, write and append mode. Read and write records and close each file.",
    "Process serial, sequential and random files. Distinguish a record number from a byte offset.",
    "Explain when exception handling is appropriate and write code that responds to a failure.",
  ],
  starter: {
    prompt: "How can we correct one student’s score without losing the others?",
    answer: "For a text file, copy records to a new file and change the matching line. In a random file, go to the student’s slot and replace just that record.",
  },
  conceptTitle: "How are the records organised?",
  concepts: [
    { label: "Serial", text: "Keep scores in arrival order. Append each new score to the end. A search may need to read the whole file." },
    { label: "Sequential", text: "Keep records in key order, such as ascending student ID. During a scan, stop if the current ID exceeds the target." },
    { label: "Random", text: "Use a key or index to find a record’s address. With fixed-size slots, we can jump to one record and update it in place." },
    { label: "Exception", text: "An exception interrupts normal execution at run time. An uncaught exception can stop the program before the report is saved." },
    { label: "Handle a failure", text: "Put the operation in a try block. Use except FileNotFoundError to report a missing file and except ValueError for a failed integer conversion." },
    { label: "Validate a value", text: "The text “120” converts to an integer. A range check must still reject it as a score out of 100. Give a reason and request a correction." },
  ],
  model: {
    title: "Where does the third record begin?",
    code: "Byte offset = zero-based slot × record size = 2 × 32 = 64",
    caption: "Four records of 32 bytes each start at offsets 0, 32, 64 and 96. Record index 2 begins at byte offset 64.",
    note: "The first slot is 0. To reach slot 2, skip two records of 32 bytes each. A Python binary file uses seek(64). In the next example, Cambridge pseudocode uses the record index 2.",
  },
  worked: {
    title: "Read, change and replace one record",
    prompt: "Scores is a random file with slots numbered from 0. Record R at slot 2 needs its Mark changed to 81. Write the pseudocode. Assume Scores and R are declared.",
    steps: [
      "Open for random access. Seek to slot 2.",
      "Read the record. Change only Mark.",
      "Seek back to slot 2 before writing. Close the file.",
    ],
    answer: "OPENFILE Scores FOR RANDOM\nSEEK Scores, 2\nGETRECORD Scores, R\nR.Mark ← 81\nSEEK Scores, 2\nPUTRECORD Scores, R\nCLOSEFILE Scores",
  },
  practice: {
    title: "Read a whole file safely",
    prompt: "Write Python to print each integer in scores.txt, one per line. Report a missing file. If a line is not an integer, print “Invalid” and continue with the next line.",
    cues: ["Use with open to close the file even if an error occurs.", "Handle a bad conversion inside the loop. Which handler belongs outside it?"],
    answer: "try:\n    with open(\"scores.txt\", \"r\") as f:\n        for line in f:\n            try:\n                print(int(line))\n            except ValueError:\n                print(\"Invalid\")\nexcept FileNotFoundError:\n    print(\"Missing file\")",
  },
  papers: [
    {
      source: "9618/31 M/J 2025 Q12",
      marks: "5 MARKS",
      prompt: "A random file Stock contains strings. Read the record at the supplied valid address Pos. Output “Empty” if Item is an empty string, otherwise output Item. Include opening and closing the file. All identifiers are declared.",
      cues: [
        { label: "Position", text: "Which command moves the file pointer and which reads the record?" },
        { label: "Both branches", text: "Ensure the file closes whichever message you print." },
      ],
      answer: { checks: ["Open for random access. Seek to Pos before reading.", "Distinguish an empty record from a stored value, display the appropriate output and close the file."], code: "OPENFILE Stock FOR RANDOM\nSEEK Stock, Pos\nGETRECORD Stock, Item\nIF Item = \"\" THEN\n   OUTPUT \"Empty\"\nELSE\n   OUTPUT Item\nENDIF\nCLOSEFILE Stock" },
    },
    {
      source: "9618/41 M/J 2025 Q2(c)",
      marks: "5 MARKS",
      prompt: "Write a Python procedure store(scores, name) to append every integer in scores to the named text file, one per line. Handle errors when opening or writing. Assume existing lines end with a newline.",
      cues: [
        { label: "Mode", text: "Preserve the existing contents. Close the file after the loop." },
        { label: "Output", text: "Convert each integer to text and include a line break." },
      ],
      answer: { checks: ["Append the scores without overwriting old lines.", "Write one score per line, close the file and report an I/O failure."], code: "def store(scores, name):\n    try:\n        with open(name, \"a\") as f:\n            for score in scores:\n                f.write(str(score) + \"\\n\")\n    except OSError:\n        print(\"Cannot save scores\")" },
    },
  ],
  pitfalls: [
    "READ retrieves data. WRITE replaces existing contents. APPEND keeps old records and adds new ones at the end.",
    "Check whether a position counts bytes or records. Return to the intended slot before overwriting it.",
    "Handle only the failure you expect. A bad line need not stop processing the next valid one.",
  ],
  examMethod: [
    "Paper 3 uses the question’s record layout and addressing convention. Show the open, access and close operations.",
    "For Paper 4, test the code on copies of the files. Save the requested listings and screenshots in the evidence document.",
  ],
  exit: [
    "How do we add a result to an existing log?",
    "What is the offset of slot 3 in our binary file?",
    "What happens to the lines 81, bad, 65 in our Python loop?",
  ],
  exitAnswers: [
    "Open in append mode, write the result with a line break, then close the file.",
    "3 × 32 = 96 bytes from the start.",
    "It prints 81, Invalid and 65 on separate lines. The inner handler lets the loop continue.",
  ],
  comparison: {
    title: "Which file mode fits the task?",
    rows: [
      { term: "READ", distinction: "Open existing data for input.", example: "Use “r” in Python and loop over each line until the file ends." },
      { term: "WRITE", distinction: "Create a file or clear an existing one.", example: "Use “w” to replace last week’s report." },
      { term: "APPEND", distinction: "Preserve existing data and write at the end.", example: "Use “a” to add today’s scores to a serial log." },
      { term: "RANDOM", distinction: "Move to a specific record to read or update it.", example: "Use “r+b” and seek to a byte offset in an existing Python binary file." },
    ],
  },
  retrieval: [
    "What should a text-file loop do if the source file is empty?",
    "Why might a program copy a sequential file when inserting a record?",
    "What happens to an open file if int(line) fails inside a Python with block?",
  ],
  retrievalAnswers: [
    "Test EOF before reading. The loop runs zero times. Close the file.",
    "Insert the new record before the first larger key, or at the end. Copy the others in order.",
    "The file closes when execution leaves the with block. A matching handler can then report the bad input.",
  ],
  homework: {
    instructions: "Use Cambridge pseudocode or Python as requested. Work on copies of any test files.",
    sections: [
      {
        code: "A",
        title: "Read and organise records",
        subtitle: "Choose how to open each file before processing it.",
        questions: [
          {
            marks: 3, lines: 2,
            prompt: "Choose an open mode for each task. Inspect an existing file, replace a report, and add a score while keeping earlier scores.",
            answer: ["READ opens the existing file for inspection.", "WRITE replaces the old report.", "APPEND adds a score at the end."],
          },
          {
            marks: 3, lines: 2,
            prompt: "Describe how a serial file stores new records and give one suitable use.",
            answer: ["Store records in order of arrival.", "Append each new record at the end.", "A log of student arrivals is one suitable use."],
            source: "9618/32 O/N 2024 Q2(a)–(b)",
          },
          {
            marks: 4, lines: 5,
            prompt: "Write a Python function readData(name) that reads an existing text file of any length and returns a list of its lines without newline characters. Close the file.",
            answer: { checks: ["Start with an empty list. Read the named file and remove each line ending.", "Close the file and return the list in its original order."], code: "def readData(name):\n    rows = []\n    with open(name, \"r\") as f:\n        for line in f:\n            rows.append(line.rstrip(\"\\n\"))\n    return rows" },
            source: "9618/41 M/J 2025 Q2(a)",
          },
        ],
      },
      {
        code: "B",
        title: "Find a record and handle failures",
        subtitle: "Explain what happens when the expected data is unavailable.",
        questions: [
          {
            marks: 3,
            prompt: "How does a sequential file order its records? Explain how a random file can locate and update one record directly.",
            answer: ["A sequential file orders records by a key.", "A random file uses the key to determine an address.", "Seek to the address and overwrite the selected record in place."],
            source: "9618/31 O/N 2023 Q4(a)",
          },
          {
            marks: 3,
            prompt: "Outline how to store a name in the first empty slot of a random file with slots 0 to 99. Report when the file is full.",
            answer: ["Open for random access.", "For slots 0 to 99, SEEK and GETRECORD.", "At the first empty slot, seek back, PUTRECORD and stop searching.", "Report “File full” only if all 100 were occupied.", "Close the file."],
            source: "9618/33 M/J 2025 Q11",
          },
          {
            marks: 4,
            prompt: "Explain how to avoid unexpected program termination when an exception occurs. Give two different causes.",
            answer: ["Put the risky operation in a try block.", "A matching except handler can report the problem and return control safely.", "A user might enter letters for a number, or a disconnected drive might interrupt a write."],
            source: "9618/32 O/N 2025 Q10(a)–(b)",
          },
        ],
      },
      {
        code: "C",
        title: "Produce and check a report",
        subtitle: "Keep the original data intact and test what the report contains.",
        questions: [
          {
            marks: 3, lines: 6,
            prompt: "Write Python to convert one line of input to an integer. Print “Invalid” for non-integers, “Out of range” for scores outside 0 to 100, and the score otherwise.",
            answer: { checks: ["Convert the input inside the try block and catch invalid integers.", "Check both inclusive limits before displaying the score or the range warning."], code: "try:\n    score = int(input())\n    if 0 <= score <= 100:\n        print(score)\n    else:\n        print(\"Out of range\")\nexcept ValueError:\n    print(\"Invalid\")" },
          },
          {
            marks: 5, lines: 8,
            prompt: "Write a Python procedure report(rows). Each row holds three integers. Replace results.txt with one comma-separated row per line. Handle file errors.",
            answer: { checks: ["Replace the old report, writing one comma-separated row per line.", "Ensure the file closes and report an I/O failure."], code: "def report(rows):\n    try:\n        with open(\"results.txt\", \"w\") as f:\n            for a, b, c in rows:\n                f.write(f\"{a},{b},{c}\\n\")\n    except OSError:\n        print(\"Cannot write report\")" },
            source: "9618/42 O/N 2025 Q3(d)",
          },
          {
            marks: 2, lines: 3,
            prompt: "Run report([[2, 50, 1], [3, 75, 2]]) twice. Give the exact final contents of results.txt and explain why only two lines remain.",
            answer: "Opening with “w” clears the previous report each time.\n2,50,1\n3,75,2",
          },
        ],
      },
    ],
    challenge: {
      prompt: "Write pseudocode to copy text file A to file B. In B replace each blank line with the word Missing. Both identifiers are supplied. Adapted from 9618/31 M/J 2023 Q10.",
      answer: "DECLARE Line : STRING\nOPENFILE A FOR READ\nOPENFILE B FOR WRITE\nWHILE NOT EOF(A)\n   READFILE A, Line\n   IF Line = \"\" THEN\n      Line ← \"Missing\"\n   ENDIF\n   WRITEFILE B, Line\nENDWHILE\nCLOSEFILE A\nCLOSEFILE B",
    },
  },
  sourceSummary: "Syllabus 20.2 · Coursebook Chapter 26, pp.446–458 · Papers 3 and 4",
  sourceDetail: "See Table 26.01 on p.448 for modes, Worked Example 26.03 on p.453 for direct record access and Worked Example 26.04 on p.456 for exceptions. The 2027–2029 pseudocode guide covers files on pp.25–27. The challenge adapts 9618/31 M/J 2023 Q10. Other unattributed exercises are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson29Client() {
  return <PaperThreeLesson spec={spec} />;
}
