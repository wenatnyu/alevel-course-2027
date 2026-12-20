import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const readScores = 'def read_scores(filename):\n    scores = []\n    try:\n        with open(filename, "r") as source:\n            for line in source:\n                scores.append(int(line.strip()))\n    except FileNotFoundError:\n        print("File missing")\n    return scores';
const formatReport = 'def format_report(scores):\n    if not scores:\n        return "No scores loaded"\n    total = 0\n    for score in scores:\n        total += score\n    count = len(scores)\n    return f"Count {count}  Total {total}  Mean {total / count:.1f}"';
const readData = 'def ReadData():\n    colours = []\n    try:\n        with open("Data.txt", "r") as source:\n            for line in source:\n                colours.append(line.strip())\n    except FileNotFoundError:\n        print("Data.txt missing")\n    return colours';
const main = "colours = ReadData()\nprint(FormatArray(colours))";
const formatArray = 'def FormatArray(items):\n    result = ""\n    for item in items:\n        if result:\n            result += " "\n        result += item\n    return result';
const readWords = 'def ReadWords(filename):\n    global WordArray, NumberWords\n    WordArray = []\n    NumberWords = 0\n    try:\n        with open(filename, "r") as source:\n            for line in source:\n                WordArray.append(line.strip())\n        NumberWords = max(0, len(WordArray) - 1)\n    except FileNotFoundError:\n        print("Cannot read file")';

const spec = {
  lessonNumber: "P01",
  chapter: "20",
  chapterTitle: "Further Programming",
  title: "Python lab · Files and test evidence",
  syllabus: "20.2",
  textbook: "TEXTBOOK CH.26 · pp.446–458",
  tagline: "Read five scores, check the report and save the evidence that shows your code worked.",
  objectives: [
    "Match a listing and a screenshot to the correct task.",
    "Test a file reader with valid, empty and missing input.",
    "Save the source and place the requested evidence in the supplied document.",
  ],
  starter: {
    prompt: "Your program prints the right total. What still needs to go into the evidence document?",
    answer: "Paste the requested program listing and full output screenshot into the matching numbered parts. Save the document. Work with no evidence there receives no marks.",
  },
  conceptTitle: "Set up your Paper 4 work area",
  concepts: [
    { label: "Time", text: "You have 2 hours 30 minutes for 75 marks. Use a centre computer without internet or email. This lab uses Python in console mode." },
    { label: "Files", text: "Follow the paper’s naming instructions. Save your source, supplied data and evidence document in your work area. Check the centre and candidate details." },
    { label: "Evidence", text: "Read each part before you code. Save regularly. Paste each requested listing or screenshot into the right place while the result is on screen." },
    { label: "Listing", text: "Copy the whole requested routine as text. Keep indentation, parameters and the return statement visible." },
    { label: "Test run", text: "Run the named file with the specified input. Capture the complete output. If it wraps, include every line." },
    { label: "Final check", text: "Match the question numbers. Save the latest code and evidence. After fixing a bug, rerun the test and replace outdated evidence." },
  ],
  model: {
    title: "One file, two different jobs",
    code: "Scores.txt → read_scores → format_report",
    caption: "Read five text lines as integers and calculate a report for those scores.",
    note: "Run from the folder containing Scores.txt. A relative path starts in the current working directory. Keep reading and calculation separate so you can test each function independently.",
  },
  worked: {
    title: "Read the scores one line at a time",
    prompt: "Write read_scores(filename). Each line holds one integer. If the file is missing, report the problem and return an empty list.",
    steps: ["Start with an empty list.", "Use with to close the file even if an exception occurs.", "Convert each line to an integer before appending it."],
    answer: readScores,
  },
  practice: {
    title: "Build the report",
    prompt: "Write format_report(scores). Use a loop to calculate the total. Return the count, total and mean to one decimal place. For an empty list return “No scores loaded”.",
    cues: ["Test the empty case before dividing.", "Read the file once and pass the list into the function."],
    answer: formatReport,
  },
  papers: [
    {
      source: "9618/41 O/N 2024 · Q1(a)", marks: "6 MARKS",
      prompt: "Data.txt contains 45 colour names, one per line. Write ReadData() to read them into a local list and return it. Report a missing file. Save and copy your listing.",
      cues: [{ label: "Read", text: "Open in read mode and iterate over the lines." }, { label: "Return", text: "Remove the line ending and retain each string." }],
      answer: { checks: ["Read every line of Data.txt into a fresh local list, stripping the line ending.", "Report a missing file. Return the list in either case."], code: readData },
    },
    {
      source: "9618/41 O/N 2024 · Q1(b)(i)–(iii)", marks: "6 MARKS",
      prompt: "Write FormatArray(items) using a loop. Return one string with spaces between colours. Call ReadData(), pass its result to FormatArray and print the result. Save both listings and a screenshot of all 45 colours.",
      cues: [{ label: "Between items", text: "Add a separator when the result already has text." }, { label: "Output", text: "Print the returned string once." }],
      answer: { checks: ["Build one string with a space between neighbouring items.", "Pass the list from ReadData to FormatArray and print the returned string."], code: formatArray + "\n\n" + main },
    },
  ],
  pitfalls: ["Are you running from the correct folder?", "Does the function return a list even when the file is missing?", "Does your screenshot show the output of the latest saved version?"],
  examMethod: ["Read the exact data and evidence requirements.", "Code one part and save it. Run the required test.", "Record the listing and result under the right question number."],
  exit: ["What does int(line.strip()) do?", "Why test an empty file?", "What proves a run took place?"],
  exitAnswers: ["It removes surrounding whitespace and converts the text to an integer.", "It checks the program avoids dividing by zero.", "A screenshot of the requested output in the evidence document."],
  comparison: {
    title: "Predict the outcome before you run",
    rows: [
      { term: "Valid file", distinction: "Scores.txt has five integers.", example: "Count 5  Total 70  Mean 14.0" },
      { term: "Empty file", distinction: "The file opens but the loop never runs.", example: "No scores loaded" },
      { term: "Missing file", distinction: "Opening fails. The handler returns control to the program.", example: "File missing, then No scores loaded" },
      { term: "Text in a score", distinction: "The basic reader assumes integers. A non-number breaks that assumption.", example: "Catch ValueError at conversion and report the line." },
    ],
  },
  retrieval: [
    "Run the reader and formatter together. Which two statements do you need?",
    "Change the final score from 12 to 17 in a copy. Predict the output.",
    "Why should you update the screenshot after a fix?",
  ],
  retrievalAnswers: [
    'scores = read_scores("Scores.txt")\nprint(format_report(scores))',
    "Count 5  Total 75  Mean 15.0",
    "It must show the current listing running on the specified data.",
  ],
  homework: {
    instructions: "Use Python. Use Scores.txt for A and B. Download Easy.txt for C. Save each requested listing and result.",
    sections: [
      { code: "A", title: "Read and check the data", subtitle: "Work in the folder containing Scores.txt.", questions: [
        { marks: 6, lines: 4, prompt: "Write read_scores(filename) to return all integer scores in a list. Report a missing file and return an empty list in that case.", answer: { checks: ["Start with an empty list and read the named file one line at a time.", "Convert each line to an integer before appending it.", "Report a missing file and return the empty list in that case."], code: readScores } },
        { marks: 2, prompt: "Explain why a blank file and a missing file take different paths.", answer: ["A blank file opens but has no lines.", "A missing file raises FileNotFoundError when opened."] },
        { marks: 2, prompt: "Why use with when opening the file? Why convert each line?", answer: ["The file closes automatically when the block ends.", "The input is text and we need integers for arithmetic."] },
      ] },
      { code: "B", title: "Produce and verify a report", subtitle: "Save the code and evidence for each test.", questions: [
        { marks: 5, lines: 4, prompt: "Write format_report(scores). Use a loop and return count, total and mean to one decimal place. Return “No scores loaded” for an empty list.", answer: { checks: ["Handle the empty list before dividing.", "Accumulate the total in a loop and count the scores.", "Return one string containing the count, total and mean to one decimal place."], code: formatReport } },
        { marks: 3, prompt: "Read Scores.txt and print the returned report. Give the output for 14, 18, 9, 17, 12.", answer: { checks: ["The output is Count 5  Total 70  Mean 14.0.", "Read Scores.txt and pass its list to format_report.", "Print the returned string and check the count, total and mean."], code: "scores = read_scores(\"Scores.txt\")\nprint(format_report(scores))" } },
        { marks: 2, prompt: "The task asks for a function listing and a test screenshot. What should you paste for each?", answer: ["Place the complete function listing in the requested section as text. Keep its indentation.", "Place a readable screenshot of the entire test output in the matching test section."] },
      ] },
      { code: "C", title: "Count answers in a word file", subtitle: "The first line gives the main word. Every later line holds one possible answer.", questions: [
        { marks: 6, lines: 10, prompt: "Write ReadWords(filename) to store all lines without line endings in the global list WordArray. Line 1 is the main word. Set global NumberWords to the number of answers only. Handle a missing file.", source: "9618/42 M/J 2024 Q1(a)", answer: { checks: ["Reset both globals before reading. Keep the main word at index 0.", "Remove line endings and count only the answers.", "Handle a missing file without retaining old answers."], code: readWords } },
        { marks: 3, lines: 5, prompt: "Ask for easy, medium or hard. Assume valid lower-case input. Call ReadWords with Easy.txt, Medium.txt or Hard.txt as appropriate. Test with easy.", source: "9618/42 M/J 2024 Q1(b)", answer: { checks: ["Read the difficulty and build the matching filename, including the capital and extension.", "Call ReadWords with that filename. Test that easy selects Easy.txt."], code: 'level = input("Enter easy, medium or hard: ")\nfilename = level.capitalize() + ".txt"\nReadWords(filename)' } },
        { marks: 1, lines: 2, prompt: "How many answers does the supplied Easy.txt contain? Which element stores the main word?", answer: ["Four answers.", "WordArray[0] contains house."] },
      ] },
    ],
    challenge: { prompt: "A second file contains only the main word. Predict the list and count. What would happen if you forgot to clear the previous list?", answer: ["WordArray contains the main word only and NumberWords is 0.", "Reusing a populated list mixes the two files, keeps the old main word and overcounts answers."] },
  },
  sourceSummary: "Syllabus 20.2 · Paper 4 · Python console programs and test evidence",
  sourceDetail: "Cambridge 9618 syllabus pp.38, 40 and coursebook Chapter 26. Practice adapts 9618/41 O/N 2024 Q1(a)–(b) and 9618/42 M/J 2024 Q1(a)–(b), with classroom marks. All three test files are original classroom examples. Use the files and submission instructions supplied in the actual exam.",
} satisfies PaperThreeLessonSpec;

export default function A2Lab01Client() {
  return <PaperThreeLesson spec={spec} />;
}
