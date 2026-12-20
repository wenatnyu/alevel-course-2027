import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("49", "Cambridge 9618 sequential text files, persistence and current pseudocode with Paper 2 practice.");

const spec = {
  lessonNumber: "49",
  chapter: "10",
  chapterTitle: "Data Types and Structures",
  title: "Sequential text files",
  tagline: "How can the register keep yesterday’s names and add one more today?",
  syllabus: "10.3",
  textbook: "TEXTBOOK CH.13 · pp.226–227",
  objectives: [
    "Explain why programs need files for persistent data.",
    "Select READ, WRITE or APPEND mode from the required effect.",
    "Write current pseudocode to read one or many text lines safely.",
    "Write values and close every opened file on all normal paths.",
  ],
  starter: {
    prompt: "How can an attendance register survive a restart?",
    answer: "Save the names in a file. This provides persistence because a later run can reopen the file and recover its contents.",
  },
  conceptTitle: "Choose a file mode",
  concepts: [
    { label: "READ", text: "Open an existing text file to obtain data without changing it." },
    { label: "WRITE", text: "Create or replace file contents, then write new lines from the start." },
    { label: "APPEND", text: "Preserve existing content and add new lines at the end." },
    { label: "EOF", text: "EOF(File) becomes true when there is no further line to read." },
    { label: "Sequential", text: "Lines are processed in order from the current file position." },
    { label: "File operations", text: "OPENFILE → read/write operations → CLOSEFILE." },
  ],
  model: {
    title: "Read one line at a time",
    code: "DECLARE Line : STRING\nOPENFILE \"Names.txt\" FOR READ\nWHILE NOT EOF(\"Names.txt\")\n   READFILE \"Names.txt\", Line\n   OUTPUT Line\nENDWHILE\nCLOSEFILE \"Names.txt\"",
    note: "The EOF condition is checked before READFILE, so an empty file is safe. Current WHILE syntax has no DO.",
  },
  worked: {
    title: "Add one name without losing the others",
    prompt: "Attendance.txt already contains Ada and Mo on separate lines. Add Kai.",
    steps: ["Choose APPEND to keep existing names.", "Write one new line.", "Close the file before opening it again."],
    answer: "OPENFILE \"Attendance.txt\" FOR APPEND\nWRITEFILE \"Attendance.txt\", \"Kai\"\nCLOSEFILE \"Attendance.txt\"",
  },
  comparison: {
    title: "What happens to the existing lines?",
    rows: [
      { term: "READ", distinction: "obtain existing lines", example: "load saved names" },
      { term: "WRITE", distinction: "start a new/replaced file", example: "create today's report" },
      { term: "APPEND", distinction: "add after existing lines", example: "extend an audit log" },
    ],
  },
  practice: {
    title: "Count every line in the file",
    prompt: "Write the loop that counts lines in Notes.txt, including blank ones. Count and Line are declared. Close the file and output the total.",
    cues: ["What value should an empty file produce?", "Each successful read advances by one line."],
    answer: "Count ← 0\nOPENFILE \"Notes.txt\" FOR READ\nWHILE NOT EOF(\"Notes.txt\")\n   READFILE \"Notes.txt\", Line\n   Count ← Count + 1\nENDWHILE\nCLOSEFILE \"Notes.txt\"\nOUTPUT Count",
  },
  pitfalls: [
    "Opening an existing file for WRITE discards its contents. APPEND preserves them.",
    "A blank line is still a line. EOF is true only when there are no unread lines.",
    "Put CLOSEFILE after the loop so every iteration can read the file.",
  ],
  examMethod: [
    "Choose the mode from the task. Decide whether to load, replace or extend the data.",
    "Write OPENFILE and CLOSEFILE around the operations.",
    "Check EOF before each read, then update any count or total inside the loop.",
  ],
  papers: [
    {
      source: "9618/21 O/N 2024 · Q3(a–b)",
      marks: "5 MARKS",
      prompt: "Result.txt has at least three lines. Keep the last three in order by shifting Y into X, Z into Y and each new line into Z. Describe the file operations and explain the shifts.",
      cues: [
        { label: "Loop", text: "What condition allows another read?" },
        { label: "Order", text: "Which of X, Y and Z holds the oldest retained line?" },
      ],
      answer: ["Open Result.txt for READ.", "While there are unread lines, read the next one and perform the shifts.", "Close the file.", "Output X, Y and Z in order.", "The shifts discard the oldest line while preserving the order of the last three."],
    },
    {
      source: "9618/22 O/N 2023 · Q6(a)",
      marks: "3 MARKS",
      prompt: "FileName already holds \"TestData.002\". Create that file, write the line \"This is File TestData.002\" using FileName and close the file.",
      cues: [
        { label: "Mode", text: "Create a fresh file." },
        { label: "Content", text: "Use & to join two strings." },
      ],
      answer: { checks: ["Open the file for writing and concatenate the text with FileName.", "Write the line and close the same file."], code: "OPENFILE FileName FOR WRITE\nWRITEFILE FileName, \"This is File \" & FileName\nCLOSEFILE FileName" },
    },
  ],
  retrieval: ["What does persistence mean?", "When is EOF true immediately after opening?", "When would APPEND be wrong?"],
  exit: ["Which mode adds to an existing log?", "Read one line from the open file Names.txt.", "After the loop, what closes this file?"],
  homework: {
    instructions: "Use only current text-file pseudocode. Choose the mode deliberately, guard reads with EOF and close every file.",
    sections: [
      {
        code: "A",
        title: "Sequential files",
        subtitle: "",
        questions: [
          {
            prompt: "Why save an attendance register to a file at the end of the day? Give three reasons.",
            answer: ["The array in memory is lost when the program ends.", "The saved file persists.", "A later run can reload it without retyping the names."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Choose a mode for loading settings, replacing a report and adding a line to a log.",
            answer: ["READ loads the settings.", "WRITE replaces the report.", "APPEND extends the log."],
            marks: 3,
            lines: 3,
          },
          {
            prompt: "An opened file contains Ada, a blank line and Mo. Give EOF before reading and after each of three reads.",
            answer: ["FALSE initially.", "FALSE after reading Ada.", "FALSE after the blank line.", "TRUE after Mo."],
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
          {
            prompt: "Replace Message.txt with one line containing the value of Message.",
            answer: { checks: ["Use WRITE to replace the file.", "Write Message and close the file."], code: "OPENFILE \"Message.txt\" FOR WRITE\nWRITEFILE \"Message.txt\", Message\nCLOSEFILE \"Message.txt\"" },
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Add NewName as the last line of Names.txt without losing existing lines.",
            answer: { checks: ["Use APPEND to preserve the existing names.", "Write NewName as a new line and close the file."], code: "OPENFILE \"Names.txt\" FOR APPEND\nWRITEFILE \"Names.txt\", NewName\nCLOSEFILE \"Names.txt\"" },
            marks: 3,
            lines: 3,
          },
          {
            prompt: "Write pseudocode to read and output every line of Notes.txt. The string Line is declared.",
            answer: { checks: ["Open for reading and check for end of file before each read.", "Output every line and close the file after the loop."], code: "OPENFILE \"Notes.txt\" FOR READ\nWHILE NOT EOF(\"Notes.txt\")\n   READFILE \"Notes.txt\", Line\n   OUTPUT Line\nENDWHILE\nCLOSEFILE \"Notes.txt\"" },
            marks: 4,
            lines: 6,
          },
        ],
      },
      {
        code: "C",
        title: "Keeping lines in order",
        subtitle: "Paper 2 practice",
        questions: [
          {
            prompt: "Result.txt has at least three lines. On each read, copy Y to X, Z to Y and the new line to Z. Describe the file operations and explain why X, Y, Z give the last three lines in order.",
            answer: ["Open for READ.", "Repeat while EOF is false, reading the next line and applying the shifts.", "Close the file.", "Each shift removes the oldest retained line, keeping the most recent three in their original order."],
            marks: 5,
            lines: 5,
            source: "9618/21 O/N 2024 Q3(a–b)",
          },
          {
            prompt: "FileName holds \"Data.007\". Create this file and use FileName to write \"This is File Data.007\". Close it.",
            answer: { checks: ["Open the file for writing and concatenate the text with FileName.", "Write the line and close the same file."], code: "OPENFILE FileName FOR WRITE\nWRITEFILE FileName, \"This is File \" & FileName\nCLOSEFILE FileName" },
            marks: 3,
            lines: 3,
            source: "9618/22 O/N 2023 Q6(a)",
          },
          { prompt: "The four lines are A, B, C and D. What do X, Y and Z hold after the third and fourth reads?", answer: ["After three, A, B, C.", "After four, B, C, D."], marks: 2, lines: 2 },
        ],
      },
    ],
    challenge: {
      prompt: "Explain a simple text representation for one record per line.",
      answer: ["Convert fields to strings if needed, join them with a chosen separator and write one record per line.", "Choose a separator that cannot appear inside a field so the file can be read back reliably."],
    },
  },
  sourceSummary: "Syllabus 10.3 · Coursebook Chapter 13, pp.226–227 · Cambridge 9618 Pseudocode Guide 2027–2029.",
  sourceDetail: "The Pseudocode Guide pp. 25–26 specifies the three text file modes. The second exam task focuses on one file within a longer loop, with classroom marks. Practice adapts 9618/21 O/N 2024 Q3(a–b) and 9618/22 O/N 2023 Q6(a). Other tasks are classroom examples.",
  exitAnswers: ["APPEND", "READFILE \"Names.txt\", Line", "CLOSEFILE \"Names.txt\""],
  retrievalAnswers: ["Saved data survives after the program ends.", "When the file is empty.", "When the new data should replace all previous lines."],
} satisfies PaperTwoLessonSpec;

export default function Lesson49Page() { return <PaperTwoLesson spec={spec} />; }
