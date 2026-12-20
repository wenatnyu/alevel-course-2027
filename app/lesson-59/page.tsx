import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("59", "Cambridge 9618 structure charts, interfaces, parameters, selection and repetition with Paper 2 practice.");

const spec = {
  lessonNumber: "59",
  chapter: "12",
  chapterTitle: "Software Development",
  title: "Structure charts and interfaces",
  tagline: "Draw one module per box and follow what each call sends and receives.",
  syllabus: "12.2",
  textbook: "TEXTBOOK CH.15 · pp.289–292",
  objectives: ["Explain the purpose of a structure chart.", "Construct a hierarchy of calling and called modules.", "Show parameters and return values in the correct direction.", "Use selection and repetition symbols on module calls."],
  starter: { prompt: "Main calls HalfPrice. How can we show the value it needs and the value it returns?", answer: "Connect the two module boxes. Label a downward arrow with the input and an upward arrow with the result." },
  conceptTitle: "Who calls whom, and what data moves?",
  concepts: [
    { label: "Module", text: "A named task shown in a rectangle." },
    { label: "Hierarchy", text: "A line connects a caller to a module it calls. Draw the caller above its children." },
    { label: "Interface", text: "Label arrows beside the call line to show values crossing the interface and their directions." },
    { label: "Open circle", text: "A data value such as a price. The arrowhead shows which module receives it." },
    { label: "Filled circle", text: "A Boolean flag such as Valid. Its arrow may point up or down." },
    { label: "Two arrowheads", text: "The child receives a variable and can change its value in the caller. Use BYREF for this update." },
  ],
  model: { title: "Which way does the price travel?", code: "Price ← 12.00\nCost ← HalfPrice(Price)\n\nPrice ↓ 12.00\nCost  ↑  6.00", note: "The plain line shows the call. Main sends Price down to HalfPrice. The function sends its result back up for Main to store in Cost." },
  worked: { title: "Average two test scores", prompt: "AverageScores calls ReadScores, Calculate and Display. Calculate returns the average of A and B.", steps: ["Place all three children under AverageScores.", "Trace A and B from ReadScores through their parent to Calculate.", "Follow the result back to the parent, then down to Display."], answer: "ReadScores supplies A and B. Calculate receives A and B and returns Mean. Display receives Mean. Children exchange data through the parent." },
  comparison: { title: "Which symbol belongs on the call?", rows: [{ term: "Diamond", distinction: "Select a child", example: "Main calls Print or Email." }, { term: "Curved arrow", distinction: "Repeat the calls it spans", example: "Repeat Read, Check, Store." }, { term: "Filled circle", distinction: "Pass a Boolean flag", example: "Check returns Valid." }] },
  practice: { title: "Draw a ticket kiosk", prompt: "Kiosk calls ReadChoice, which returns a Boolean PrintCopy. Kiosk then calls either Print or Email. Both need TicketID.", cues: ["Use three child boxes.", "Which calls share a diamond?"], answer: "Connect ReadChoice directly to Kiosk and show PrintCopy going up with a filled circle. Place the diamond on the Print and Email branches only. Send TicketID down each branch." },
  pitfalls: ["Draw a line from caller to child. Arrows between siblings would suggest a different relationship.", "Read the arrowhead for direction. A filled circle tells you the value is Boolean.", "A function result travels up. A two-headed arrow shows a variable the child can update."],
  examMethod: ["Place parent and child boxes first.", "Label the values and directions.", "Check the extent of each choice and loop."],
  papers: [
    { source: "9618/23 O/N 2025 · Q7(b)", marks: "4 MARKS", prompt: "Draw the chart. Setup calls either Restart or Confirm. Restart updates a string by reference and repeatedly calls Update then Modify. Update receives a string. Modify returns a Boolean. Confirm takes a string and returns an integer.", cues: [{ label: "Levels", text: "Which two modules belong below Restart?" }, { label: "Symbols", text: "Where do the choice and repetition belong?" }], answer: ["Setup selects Restart or Confirm.", "Show Text both ways at Restart.", "Confirm takes Text down and returns Count up.", "A loop spans Update, which takes Text, and Modify, which returns the Boolean Done."] },
    { source: "9618/23 M/J 2025 · Q6(c)", marks: "3 MARKS", prompt: "Main has a diamond over Sub_A and Sub_B. Under Sub_A a curved arrow spans Sub_Part1A, Sub_Part2A and Sub_Part3A. Explain both symbols using the module names.", cues: [{ label: "Diamond", text: "Which child is selected?" }, { label: "Curve", text: "Name the caller and the sequence." }], answer: ["Main selects either Sub_A or Sub_B at run time.", "Sub_A repeatedly calls Sub_Part1A, then Sub_Part2A, then Sub_Part3A."] },
  ],
  retrieval: ["Where does decomposition appear?", "What does a function header tell us?", "When does a loop span several calls?"],
  exit: ["What does a structure chart show?", "Which way does a result travel?", "How do we show a Boolean flag?"],
  homework: {
    instructions: "Draw a rectangle for each module. Label every data arrow.",
    sections: [
      { code: "A", title: "Read notation", subtitle: "Use each symbol precisely", questions: [
        { prompt: "Explain what the module boxes, connecting lines and labelled arrows mean.", answer: ["Boxes name modules.", "Lines connect callers to children.", "Arrows name and direct data transfers."], marks: 3 },
        { prompt: "Explain the diamond and curved arrow. What does a curve spanning three children mean?", answer: ["The diamond marks selection.", "The curved arrow marks repetition.", "Repeat all three calls in sequence."], marks: 3 },
        { prompt: "Explain an open circle, a filled circle, two arrowheads and a single upward result arrow.", answer: ["Open circle → an ordinary data value", "Filled circle → a Boolean flag", "Two arrowheads → a variable updated through the call", "Single upward arrow → a function result sent to the parent"], marks: 4 },
      ] },
      { code: "B", title: "Draw one chart", subtitle: "Add the labels in stages", questions: [
        { prompt: "Draw Main with three child modules. ReadSize, Calculate and Display are all called by Main.", answer: ["Show Main above three named child boxes.", "Link each directly to Main."], marks: 3, lines: 4 },
        { prompt: "ReadSize supplies Width and Height. Calculate uses both and returns Area. Display takes Area. Add the arrows.", answer: ["Width and Height go up from ReadSize, then down to Calculate.", "Area returns up to Main and goes down to Display."], marks: 4 },
        { prompt: "ReadSize now returns a Boolean Valid. Repeat ReadSize until Valid. Add the two symbols and label the value.", answer: ["Add an upward flag with a filled circle and the label Valid.", "Place a curved arrow around the ReadSize call."], marks: 3 },
      ] },
      { code: "C", title: "Paper 2", subtitle: "Include both control and data", questions: [
        { prompt: "Draw a structure chart. Setup calls either Restart or Confirm. Restart updates a string by reference. It repeatedly calls Update with a string, then Modify, which returns a Boolean. Confirm accepts a string and returns an integer.", answer: ["Place Restart and Confirm below Setup with a selection diamond.", "Show a two-headed string arrow on Restart and a string down and integer up on Confirm.", "Below Restart, repeat Update followed by Modify.", "Send a string down to Update and show the Boolean return from Modify with a filled circle."], marks: 4, source: "9618/23 O/N 2025 Q7(b)", lines: 8 },
        { prompt: "Main has a diamond over Sub_A and Sub_B. Sub_A has a curved arrow over Sub_Part1A, Sub_Part2A and Sub_Part3A. Explain both using all module names.", answer: ["Main selects Sub_A or Sub_B at run time.", "Sub_A repeatedly calls Sub_Part1A, Sub_Part2A and Sub_Part3A in that order."], marks: 3, source: "9618/23 M/J 2025 Q6(c)" },
        { prompt: "A diagram connects two siblings, omits arrow labels and shows a function result pointing down. Correct all three.", answer: ["Connect both children to their caller.", "Label each value.", "Point the result up towards the caller."], marks: 3 },
      ] },
    ],
    challenge: { prompt: "Does a structure chart tell you how Calculate finds the area? Explain.", answer: ["It shows the module’s interface and its place in the hierarchy.", "Its algorithm still needs a calculation such as Area ← Width * Height."] },
  },
  sourceSummary: "Syllabus 12.2 · Coursebook Chapter 15, pp.289–292 · Paper 2",
  sourceDetail: "Practice adapts 9618/23 O/N 2025 Q7(b) and 9618/23 M/J 2025 Q6(c). The demonstration shortens the three lower module names to Read, Check and Store. Text, Count and Done are example parameter labels.",
  retrievalAnswers: ["Each parent task divides into smaller child tasks.", "Its name, parameters and result type.", "When the entire group repeats in order."],
  exitAnswers: ["Module hierarchy and interfaces.", "From child to caller.", "A filled circle on the data arrow."],
} satisfies PaperTwoLessonSpec;

export default function Lesson59Page() { return <PaperTwoLesson spec={spec} />; }
