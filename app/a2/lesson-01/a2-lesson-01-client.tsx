import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "01",
  chapter: "13",
  chapterTitle: "Data Representation",
  title: "User-defined data types",
  syllabus: "13.1",
  textbook: "TEXTBOOK CH.16 · pp.313–317",
  tagline: "A club records each member’s activity, permissions and payment status.",
  objectives: [
    "Explain why built-in types alone may not express the rules of a problem.",
    "Define and use enumerated, pointer, set, record and class types.",
    "Choose a type and justify it using the data it must represent.",
  ],
  starter: {
    prompt: "A club allows just three activities. What could go wrong if Choice is a STRING?",
    answer: "A string allows typing errors and unknown names. An enumerated type limits Choice to the three named alternatives.",
  },
  conceptTitle: "How many items does one value hold?",
  concepts: [
    { label: "User-defined type", text: "A programmer defines a type to express a rule or grouping that the built-in types do not provide." },
    { label: "Enumerated type", text: "One named value from an ordered list. Tennis is an identifier. \"Tennis\" is a string. An enumeration is non-composite." },
    { label: "Pointer", text: "One memory address. The pointer type also tells us what type of value lives there. A pointer is non-composite." },
    { label: "Set", text: "A composite collection of distinct values of the same type. Order has no meaning. Union combines members and intersection keeps shared members." },
    { label: "Record", text: "A fixed group of named fields. Each field can use a primitive or user-defined type. Member.Choice selects one field." },
    { label: "Class and object", text: "A class defines attributes and methods. Each object is an instance with its own data. Two club accounts can have different balances." },
  ],
  model: {
    title: "One choice and several permissions",
    code: "TYPE Activity = (Golf, Tennis, Swimming)\nTYPE AccessSet = SET OF CHAR\nDEFINE Basic ('G', 'P') : AccessSet\n\nTYPE ClubMember\n   DECLARE Choice : Activity\n   DECLARE Access : AccessSet\nENDTYPE\nDECLARE Maya : ClubMember\nMaya.Choice ← Tennis\nMaya.Access ← Basic",
    note: "Choice holds one activity. Access can include both gym and pool. G and P are CHAR values, so each needs single quotes. A record groups both fields.",
  },
  worked: {
    title: "Where does the caret go?",
    prompt: "Score is an INTEGER. Define an integer pointer type, declare P, point it at Score and output the value there.",
    steps: [
      "Define the type with ^ before INTEGER.",
      "Declare a variable of that named type.",
      "Read ^Score as the address of Score. Read P^ as the value at that address.",
    ],
    answer: "TYPE TIntPtr = ^INTEGER\nDECLARE P : TIntPtr\nP ← ^Score\nOUTPUT P^",
  },
  comparison: {
    title: "Choose a type for each club requirement",
    rows: [
      { term: "One choice", distinction: "Use an enumeration for a closed list of names.", example: "An activity is Golf, Tennis or Swimming." },
      { term: "Several choices", distinction: "Use a set when duplicates and order do not matter.", example: "A member has gym and pool access." },
      { term: "Related fields", distinction: "Use a record for one group of data.", example: "One name, activity and access set." },
      { term: "Data and actions", distinction: "Use a class to keep the methods with the data.", example: "An account can update its own balance." },
    ],
  },
  practice: {
    title: "Create one object from a class",
    prompt: "Define a class Pass with a private STRING attribute Owner. The constructor should set Owner from a parameter. Create a pass for Maya.",
    cues: ["The constructor is a procedure called NEW.", "Give the new object its own identifier."],
    answer: "CLASS Pass\n   PRIVATE Owner : STRING\n   PUBLIC PROCEDURE NEW(Name : STRING)\n      Owner ← Name\n   ENDPROCEDURE\nENDCLASS\nMayaPass ← NEW Pass(\"Maya\")",
  },
  pitfalls: [
    "Match the punctuation to the value. Use Tennis for the enum, 'T' for a character and \"Tennis\" for a string.",
    "For 2027, a set is composite. One pointer value is a single address, so it is non-composite.",
    "Use ^Score for its address and P^ for the value at that address. The older textbook uses @ for an address.",
  ],
  examMethod: ["Name the type and its category.", "Explain a constraint that follows from that type.", "Show a declaration or use that satisfies the scenario."],
  papers: [
    {
      source: "9618/31 O/N 2025 Q1(b)", marks: "3 MARKS",
      prompt: "Declare Activity with the values Badminton, Football, Golf, Snooker, Swimming and Tennis. Write the field declaration that adds Choice to the ClubMember record.",
      cues: [{ label: "Domain", text: "Use the named values in the order given." }, { label: "Field", text: "What type should follow the colon?" }],
      answer: { checks: ["Define Activity with all six named values in the given order.", "Declare Choice using that type."], code: "TYPE Activity = (Badminton, Football,\n   Golf, Snooker, Swimming, Tennis)\nDECLARE Choice : Activity" },
    },
    {
      source: "9618/31 O/N 2024 Q6(a)–(b)", marks: "7 MARKS",
      prompt: "Describe a set as a user-defined type. Define a type SymbolSet and the set Operators containing the five characters +, -, *, / and ^.",
      cues: [{ label: "Structure", text: "How many types may the elements have?" }, { label: "Syntax", text: "Use TYPE for the type and DEFINE for the named set." }],
      answer: { checks: ["A set is composite.", "Its elements have one declared type, no duplicates and no ordering.", "Define the element type as CHAR.", "Name the set and include each of the five operators exactly once."], code: "TYPE SymbolSet = SET OF CHAR\nDEFINE Operators ('+', '-', '*', '/', '^') : SymbolSet" },
    },
  ],
  exit: ["Why is a set composite?", "What does P^ read?", "How is one object related to its class?"],
  exitAnswers: ["It groups elements of another type.", "The value stored at the address held in P.", "It is one instance with its own attribute values."],
  retrieval: ["Two members share one activity. Does that duplicate a set element?", "How can a record refer to an enumeration?", "What does ^Score return?"],
  retrievalAnswers: ["No. Each member has a separate Choice field.", "Use the enumeration as a field type, e.g. DECLARE Choice : Activity.", "The memory address of Score."],
  homework: {
    instructions: "Use current Cambridge pseudocode. Match each choice of type to the rule it enforces.",
    sections: [
      { code: "A", title: "Choosing a type", subtitle: "", questions: [
        { prompt: "Give two reasons to define a data type for a specific application.", answer: ["A built-in type may allow invalid values.", "A named type can group related data for reuse."], marks: 2 },
        { prompt: "Describe an enumerated type and a pointer type. Give two features of each.", source: "9618/31 O/N 2023 Q3", answer: ["An enumerated type restricts values to a complete list of names.", "The list fixes the order of those values.", "A pointer stores a memory address.", "Its type specifies the kind of data at that address."], marks: 4 },
        { prompt: "Choose and justify types for a student’s unique subject codes and for an account with a balance and a Deposit method.", answer: ["Choose a set of subject codes.", "A set cannot contain duplicate codes.", "Represent the account as a class.", "The class combines a balance attribute with a Deposit method."], marks: 4 },
      ] },
      { code: "B", title: "Definitions and use", subtitle: "", questions: [
        { prompt: "Define Level with the alternatives Bronze, Silver and Gold. Declare Award and set it to Gold.", answer: { checks: ["Define the three named values in order.", "Declare Award with the new type before assigning Gold."], code: "TYPE Level = (Bronze, Silver, Gold)\nDECLARE Award : Level\nAward ← Gold" }, marks: 3 },
        { prompt: "Define the record Order with integer account and order numbers, a price and an order date.", source: "9618/32 O/N 2024 Q3(b)", answer: { checks: ["Use TYPE and ENDTYPE to enclose the four fields.", "Declare both identifiers as INTEGER, the price as REAL and the date as DATE."], code: "TYPE Order\n   DECLARE AccountNumber : INTEGER\n   DECLARE OrderNumber : INTEGER\n   DECLARE OrderPrice : REAL\n   DECLARE OrderDate : DATE\nENDTYPE" }, marks: 4, lines: 6 },
        { prompt: "Name is a STRING. Define a pointer type for it, declare Ptr and store the address of Name in Ptr.", answer: { checks: ["Define a pointer to STRING and declare Ptr with that type.", "Store the address of Name in Ptr."], code: "TYPE TNamePtr = ^STRING\nDECLARE Ptr : TNamePtr\nPtr ← ^Name" }, marks: 3 },
      ] },
      { code: "C", title: "A meeting record", subtitle: "", questions: [
        { prompt: "Define separate enumerations SchoolDay for Monday to Friday and WeekEnd for Saturday and Sunday.", answer: { checks: ["List Monday to Friday as the SchoolDay values.", "Use a separate WeekEnd type for Saturday and Sunday."], code: "TYPE SchoolDay = (Monday, Tuesday, Wednesday, Thursday, Friday)\nTYPE WeekEnd = (Saturday, Sunday)" }, source: "9618/32 M/J 2021 Q2(b)", marks: 2, lines: 3 },
        { prompt: "Define ClubMeet to store first name, last name, one school day and one weekend day. Use both enumerations.", answer: { checks: ["Enclose both STRING fields and both visit fields in one record.", "Use the corresponding enumeration for each day field."], code: "TYPE ClubMeet\n   DECLARE FirstName : STRING\n   DECLARE LastName : STRING\n   DECLARE WeekdayVisit : SchoolDay\n   DECLARE WeekendVisit : WeekEnd\nENDTYPE" }, source: "9618/32 M/J 2021 Q2(c)", marks: 4, lines: 6 },
        { prompt: "Declare Visit of type ClubMeet. Assign Tuesday and Sunday to its day fields. Explain why the fields need different types.", answer: { checks: ["Each field restricts the choice to the right group of days.", "Declare a ClubMeet record and qualify its fields with Visit.", "Assign Tuesday to the weekday and Sunday to the weekend."], code: "DECLARE Visit : ClubMeet\nVisit.WeekdayVisit ← Tuesday\nVisit.WeekendVisit ← Sunday" }, marks: 4 },
      ] },
    ],
    challenge: { prompt: "The club now allows any number of meeting days. Define a type for the seven days, then a set type and a named set for Tuesday and Sunday.", answer: "TYPE Day = (Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday)\nTYPE DaySet = SET OF Day\nDEFINE Visits (Tuesday, Sunday) : DaySet" },
  },
  sourceDetail: "Use the 2027–2029 Pseudocode Guide pp. 12–14 for types, pp. 28–29 for objects and the syllabus for set classification. The address operator on coursebook p. 316 uses older notation. Paper references identify adaptations. Other activities are classroom examples.",
  sourceSummary: "Syllabus 13.1 · Coursebook Chapter 16, pp. 313–317 · Paper 3.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson01Client() {
  return <PaperThreeLesson spec={spec} />;
}
