import { lessonMetadata } from "../_components/lesson-metadata";
import { PaperTwoLesson, type PaperTwoLessonSpec } from "../_components/paper-two-lesson";

export const dynamic = "force-static";
export const metadata = lessonMetadata("58", "Cambridge 9618 waterfall, iterative and RAD life cycle models with benefits, drawbacks and Paper 2 practice.");

const spec = {
  lessonNumber: "58",
  chapter: "12",
  chapterTitle: "Software Development",
  title: "Waterfall, iterative development and RAD",
  tagline: "Choose a project model by deciding when users must see working software.",
  syllabus: "12.1",
  textbook: "TEXTBOOK CH.15 · pp.287–289",
  objectives: ["Describe the principles of Waterfall, iterative and RAD models.", "Explain contextual benefits and drawbacks of each.", "Recognise why different programs need different life cycles.", "Recommend and justify a model from project evidence."],
  starter: { prompt: "A school changes its booking rules each week. When should pupils see a working version?", answer: "Early. A working version lets pupils reveal problems while there is still time to change the design." },
  conceptTitle: "When do users see working software?",
  concepts: [
    { label: "Waterfall", text: "Finish each agreed stage before starting the next. Returning to an earlier stage can mean expensive rework." },
    { label: "Iterative", text: "Build a small working solution, review it and improve it through repeated cycles." },
    { label: "RAD", text: "Rapid application development uses short cycles, prototypes and frequent user feedback. Teams may build modules in parallel." },
    { label: "Prototype", text: "A trial version lets users test an idea before the final product is complete." },
    { label: "Increment", text: "A usable addition to the system, such as seat selection after booking is available." },
    { label: "Feedback", text: "A user explains what worked and what should change in the next version." },
  ],
  model: { title: "How soon can a user respond?", code: "Waterfall   Agree → Design → Build → Test\nIterative   Build v1 → Review → Build v2 → Review\nRAD         Prototype ⇄ User feedback → Integrate", note: "All three need analysis, design, code and tests. They differ in when those activities recur and how quickly users can try a version." },
  worked: { title: "Two projects, two decisions", prompt: "A payroll replacement has fixed rules and formal sign-off. An event app has a six-week deadline and daily access to users.", steps: ["Match formal approval to clear stage outputs.", "Match the short deadline to early prototypes."], answer: "Waterfall gives the payroll project clear approval points. RAD allows users to review the app early, provided skilled developers and users are available." },
  comparison: { title: "Where does each model carry risk?", rows: [{ term: "Waterfall", distinction: "Clear milestones", example: "A late rule change can undo design work." }, { term: "Iterative", distinction: "Early working versions", example: "Repeated revisions cost time." }, { term: "RAD", distinction: "Fast prototypes", example: "Users must be available to review them." }] },
  practice: { title: "What if the client can meet only monthly?", prompt: "A school needs a large system. Its forms will change after staff try them. Staff can review one release each month.", cues: ["Which model works with monthly feedback?", "What will each cycle deliver?"], answer: "Choose iterative development. Deliver a working form each month and revise it after staff feedback. Agree on priorities so revisions do not absorb all the time." },
  pitfalls: ["Waterfall can revisit a stage, but a late change may affect several approved outputs.", "Iterative development can improve an existing feature as well as add a new one.", "RAD still needs planning, testing and integration. It depends on frequent feedback."],
  examMethod: ["Name the project constraint.", "Explain which feature of the model helps.", "Describe the trade-off in this project."],
  papers: [
    { source: "9618/21 M/J 2023 · Q5(a)", marks: "3 MARKS", prompt: "A retailer must launch a website for a new console ahead of competitors. Explain two drawbacks of Waterfall here and name a different model.", cues: [{ label: "Timing", text: "When is the first working version available?" }, { label: "Change", text: "What if the product details change?" }], answer: ["Working software may arrive too late to beat rivals.", "New product details can force earlier stages to be repeated.", "An alternative is RAD or iterative development."] },
    { source: "9618/23 O/N 2022 · Q1(c)", marks: "4 MARKS", prompt: "A shopping site uses RAD. State one principle, two benefits and one drawback.", cues: [{ label: "Distinguish", text: "A principle describes how the team works. A benefit describes its effect." }], answer: ["Teams build prototypes in parallel.", "This can shorten development and let customers review early versions.", "Frequent reviews are difficult if customers are unavailable."] },
  ],
  retrieval: ["What comes before coding in Waterfall?", "What is an early trial version called?", "What could an iteration change?"],
  exit: ["Which model favours fixed stages?", "How can iteration reduce risk?", "Why might RAD stall?"],
  homework: {
    instructions: "Support each recommendation with project evidence.",
    sections: [
      { code: "A", title: "Models", subtitle: "How teams organise work", questions: [
        { prompt: "Give one principle each of Waterfall, iterative development and RAD.", answer: ["Waterfall completes agreed stages in order.", "Iterative development repeats cycles to refine a working version.", "RAD builds prototypes rapidly with user feedback."], marks: 3 },
        { prompt: "Explain one benefit of each model.", answer: ["Waterfall makes progress easy to monitor at stage boundaries.", "Iteration exposes design faults early.", "Parallel RAD prototypes can shorten delivery time."], marks: 3 },
        { prompt: "Give one drawback per model and one factor that influences model choice.", answer: ["Late changes in Waterfall are expensive.", "Repeated iterations may consume more resources.", "RAD needs frequent user involvement.", "Consider how stable the requirements are."], marks: 4 },
      ] },
      { code: "B", title: "Project decisions", subtitle: "Recommend and justify", questions: [
        { prompt: "Tax rules are fixed and each stage needs formal approval. Recommend a model and justify it twice.", answer: ["Waterfall.", "Stable rules reduce the risk of late rework.", "Each stage produces an output the client can approve."], marks: 3 },
        { prompt: "A large portal has changing requirements. Staff can review monthly. Choose a model and explain how to use it.", answer: ["Iterative development.", "Release a small working version each month.", "Revise the design after staff review, before adding the next feature."], marks: 3 },
        { prompt: "A team has six weeks to build a ticket app. Developers can split seat selection and payment. Explain two benefits of RAD, one risk and a way to manage it.", answer: ["Parallel development saves time.", "Early prototypes expose confusing screens.", "The modules may use incompatible booking IDs, so agree the interface first."], marks: 4 },
      ] },
      { code: "C", title: "Paper 2", subtitle: "Evaluate project choices", questions: [
        { prompt: "A console website must launch before competitors. Explain two disadvantages of Waterfall and name an alternative.", answer: ["Late delivery of the first working version risks losing sales.", "Changes in console details may require costly redesign.", "Iterative development or RAD."], marks: 3, source: "9618/21 M/J 2023 Q5(a)" },
        { prompt: "For a shopping site, state one RAD principle, two benefits and one drawback.", answer: ["Build modules as prototypes.", "Teams can work in parallel, reducing development time.", "Users can review features early.", "Clients may be unavailable for frequent reviews."], marks: 4, source: "9618/23 O/N 2022 Q1(c)" },
        { prompt: "Why might a school with no access to end users reject RAD? Give an alternative and one condition favouring it.", answer: ["Prototypes cannot receive timely feedback.", "Waterfall is a possible alternative if requirements are already complete and stable."], marks: 3 },
      ] },
    ],
    challenge: { prompt: "Could an iterative project deliver a late result even after an early prototype?", answer: "Yes. Repeated changes may consume time if the team has no agreed release criteria." },
  },
  sourceSummary: "Syllabus 12.1 · Coursebook Chapter 15, pp.287–289 · Paper 2",
  sourceDetail: "Practice adapts 9618/21 M/J 2023 Q5(a) and 9618/23 O/N 2022 Q1(c). The schedules in the demonstration are examples, not fixed durations.",
  retrievalAnswers: ["Design.", "A prototype.", "It could improve a booking form after a review."],
  exitAnswers: ["Waterfall.", "An early working version exposes design faults.", "Users may be unavailable to review prototypes."],
} satisfies PaperTwoLessonSpec;

export default function Lesson58Page() { return <PaperTwoLesson spec={spec} />; }
