import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "28",
  chapter: "20",
  chapterTitle: "Further Programming",
  title: "Programming paradigms",
  tagline: "A programming paradigm is a way of organising a solution. A ticket system can use several.",
  syllabus: "20.1",
  textbook: "TEXTBOOK CH.25,27–29 · pp.443–445, 459–512",
  objectives: [
    "Compare low-level, imperative, object-oriented and declarative programming.",
    "Trace immediate, direct, indirect, indexed and relative addressing. Write code with the given instruction set.",
    "Design classes and write procedures. Use facts and rules to satisfy a goal.",
  ],
  starter: {
    prompt: "How could one program charge different fares for the same trip?",
    answer: "A paradigm is a way of organising a solution. Python supports both a procedure that checks student status and ticket objects with their own cost() methods.",
  },
  conceptTitle: "Who decides the fare?",
  concepts: [
    { label: "Procedural", text: "Give explicit steps. Store a price in a variable, check for a student discount and add the fare to a running total." },
    { label: "Object-oriented", text: "A class defines attributes and methods. Each ticket object is an instance with its own price. Ask the object for its cost." },
    { label: "Low-level", text: "Use the processor’s instructions and registers. Load the price into the accumulator, subtract the discount and store the result." },
    { label: "Facts", text: "In declarative programming, state what is true. The facts student(ana). and booked(ana, train). describe one passenger and her booking." },
    { label: "Rule", text: "A student who booked a train qualifies for a discount. Write discount(P) IF student(P) AND booked(P, train). The same P must satisfy both conditions." },
    { label: "Goal", text: "Ask discount(Who). The inference engine matches Who to ana, checks both facts and returns Who = ana. The capital letter marks a variable." },
  ],
  model: {
    title: "A student ticket is a ticket",
    code: "StudentTicket inherits Ticket. Booking holds a Ticket.",
    caption: "Ticket holds a private price. StudentTicket inherits Ticket and overrides cost(). Booking contains a Ticket.",
    note: "A StudentTicket inherits Ticket’s methods. Encapsulation keeps price private. A getter reads it and a setter can reject negative prices. A Booking holds a Ticket through aggregation.",
  },
  worked: {
    title: "One call, two different fares",
    prompt: "Ticket(price) stores the price and its cost() returns the full amount. Define StudentTicket in Python. Charge half price and print both fares for a base price of 18.",
    steps: [
      "Inherit the constructor from Ticket.",
      "Override cost() using the public getter.",
      "Call cost() on each instance. Which method runs?",
    ],
    answer: "Polymorphism gives 18 and 9.0.\nclass StudentTicket(Ticket):\n    def cost(self):\n        return self.getPrice() / 2\n\nfor t in [Ticket(18), StudentTicket(18)]:\n    print(t.cost())",
  },
  practice: {
    title: "Write the discount calculation in assembly",
    prompt: "The fare is in memory location 80. Load the literal 6, store it at 81, then subtract this discount from the fare. Store the result at 82. Use LDM, STO, LDD and SUB.",
    cues: ["Use # for the immediate value.", "SUB takes a memory address. What must be in the accumulator before SUB?"],
    answer: "For a fare of 18, location 82 ends up holding 12.\nLDM #6\nSTO 81\nLDD 80\nSUB 81\nSTO 82",
  },
  papers: [
    {
      source: "9618/32 M/J 2024 Q10(c)",
      marks: "4 MARKS",
      prompt: "A client C may book activity A if C is registered, A is offered and C has never done A. Use client(C), activity(A) and done(C, A) to write the rule mayBook(C, A).",
      cues: [
        { label: "Match", text: "Use the same client and activity in every relevant condition." },
        { label: "Exclude", text: "Which single fact must be absent?" },
      ],
      answer: { checks: ["Use the same client and activity throughout the rule.", "Require a registered client, a valid activity and no matching completed activity."], code: "mayBook(C, A) IF client(C)\n    AND activity(A)\n    AND NOT done(C, A)." },
    },
    {
      source: "9618/42 M/J 2025 Q3(b)(i)",
      marks: "4 MARKS",
      prompt: "In Python, inherit from Ticket(price) to create GroupTicket(price, count). Call the parent constructor, initialise a private integer count and add a method addPeople(n) that increases it by n. Include the attribute type in a comment.",
      cues: [
        { label: "Initialisation", text: "Which value belongs to the parent constructor?" },
        { label: "State", text: "Keep each group’s count on that instance. Add to the previous value." },
      ],
      answer: { checks: ["Inherit from Ticket and pass the price to its constructor.", "Store the private integer count and add n to it in addPeople."], code: "class GroupTicket(Ticket):\n    def __init__(self, price, count):\n        super().__init__(price)\n        self.__count = count  # integer\n\n    def addPeople(self, n):\n        self.__count += n" },
    },
  ],
  pitfalls: [
    "Trace each load. LDM #20 gives 20, LDD 20 reads memory at 20 and LDI 20 follows the address stored there.",
    "Choose inheritance for a kind of ticket and containment for a booking that holds a ticket.",
    "Keep arguments in order. In booked(P, train), P names the passenger and train names the service.",
  ],
  examMethod: [
    "Paper 3 can test all four paradigms. Follow the instruction table or the rule syntax supplied.",
    "Paper 4 covers procedural and object-oriented work here. Test each path and save the requested evidence.",
  ],
  exit: [
    "What does LDX 20 read if the index register holds 3?",
    "Why can two objects give different results for cost()?",
    "Does student(ana). alone prove discount(ana)?",
  ],
  exitAnswers: [
    "The contents of address 23. Indexed addressing adds 3 to 20.",
    "Polymorphism lets the actual class of each object determine which implementation runs.",
    "No. The rule also requires booked(ana, train).",
  ],
  comparison: {
    title: "Four ways to describe a booking",
    rows: [
      { term: "Low-level", distinction: "Use a specific instruction set.", example: "LDD 80 copies the stored fare into the accumulator." },
      { term: "Imperative", distinction: "Use variables and control constructs. Procedures perform tasks. Functions return results.", example: "Loop over bookings. If a passenger is eligible, reduce the fare." },
      { term: "Object-oriented", distinction: "Group state and behaviour in classes.", example: "ticket.cost() uses the method for that ticket’s class." },
      { term: "Declarative", distinction: "Describe the conditions an answer must satisfy.", example: "discount(Who) asks which passengers qualify." },
    ],
  },
  retrieval: [
    "BR holds 100. Where does STO [BR] + 20 store the accumulator?",
    "How does a constructor differ from a setter?",
    "How would Cambridge pseudocode create a Ticket with a price of 18?",
  ],
  retrievalAnswers: [
    "At address 120. This textbook example uses a base register for relative addressing.",
    "The constructor initialises a new instance. A setter updates a property and can check the new value.",
    "MyTicket ← NEW Ticket(18)",
  ],
  homework: {
    instructions: "Use the stated language. Run the Python examples and check each output.",
    sections: [
      {
        code: "A",
        title: "Trace instructions and rules",
        subtitle: "Show what each operand or variable represents.",
        questions: [
          {
            marks: 3,
            prompt: "M[20] = 42 and M[42] = 71. State the accumulator after each independent instruction. Use LDM #20, LDD 20 and LDI 20.",
            answer: ["Immediate LDM #20 gives 20.", "Direct LDD 20 gives 42.", "Indirect LDI 20 reads address 42 from location 20, then reads 71."],
          },
          {
            marks: 4, lines: 5,
            prompt: "Memory location 30 holds an address. Load the value at that address, add the contents of 40 and store the result at 50. Write the instructions and give the result if M[30] = 60, M[60] = 8 and M[40] = 3.",
            answer: { checks: ["The result at 50 is 8 + 3 = 11.", "Load indirectly from 30 and add the value at 40.", "Store the sum at 50."], code: "LDI 30\nADD 40\nSTO 50" },
            source: "9618/32 O/N 2025 Q11",
          },
          {
            marks: 3,
            prompt: "Use student, choice1 and choice2 to write three facts. Sam is a student who chooses music first and history second.",
            answer: { checks: ["Use the same student atom in all three facts.", "Keep the first and second choices in the requested order."], code: "student(sam).\nchoice1(sam, music).\nchoice2(sam, history)." },
            source: "9618/31 O/N 2023 Q11(a)",
          },
        ],
      },
      {
        code: "B",
        title: "Build a ticket system",
        subtitle: "Use the same attribute names in the constructor and its methods.",
        questions: [
          {
            marks: 3, lines: 2,
            prompt: "Name the OOP feature that restricts direct access to price. Explain how StudentTicket can reuse and extend Ticket.",
            answer: ["Encapsulation restricts access.", "Through inheritance, StudentTicket receives methods from Ticket and can override cost() to apply a discount."],
            source: "9618/31 M/J 2025 Q11(b)",
          },
          {
            marks: 4,
            prompt: "Write a Python Ticket class and constructor taking a string code and an integer price. Set both private attributes and show their types in comments.",
            answer: { checks: ["Use a constructor that receives the code and price.", "Store them in private attributes and label both types."], code: "class Ticket:\n    def __init__(self, code, price):\n        self.__code = code    # string\n        self.__price = price  # integer" },
            source: "9618/41 O/N 2025 Q2(a)(i)",
          },
          {
            marks: 3, lines: 4,
            prompt: "Add getCode() and getPrice() to your Ticket class. Each method must return the corresponding attribute.",
            answer: { checks: ["Define both instance methods with self.", "Return the corresponding private attribute from each method."], code: "def getCode(self):\n    return self.__code\ndef getPrice(self):\n    return self.__price" },
            source: "9618/41 O/N 2025 Q2(a)(ii)",
          },
        ],
      },
      {
        code: "C",
        title: "Apply each approach",
        subtitle: "Check one successful case and one rejected case.",
        questions: [
          {
            marks: 3, lines: 5,
            prompt: "A supplied Python function reserve(n) returns True if seat n was reserved. Write a loop to try seats 1 to 5 inclusive and print each seat number with Booked or Unavailable.",
            answer: { checks: ["Visit seats 1 through 5 and call reserve once per seat.", "Print the seat number and the outcome in both branches."], code: "for n in range(1, 6):\n    if reserve(n):\n        print(n, \"Booked\")\n    else:\n        print(n, \"Unavailable\")" },
            source: "9618/41 M/J 2025 Q1(c)",
          },
          {
            marks: 4, lines: 6,
            prompt: "A Booking has a list self.__tickets and a limit self.__limit. Write addTicket(self, ticket) in Python. Return False when full. Otherwise store the ticket and return True.",
            answer: { checks: ["Return False if the list has reached its limit.", "Otherwise append the ticket and return True."], code: "def addTicket(self, ticket):\n    if len(self.__tickets) >= self.__limit:\n        return False\n    self.__tickets.append(ticket)\n    return True" },
            source: "9618/41 O/N 2025 Q2(c)(ii)",
          },
          {
            marks: 3, lines: 4,
            prompt: "Given student(S), subject(C) and choice1(S, C), write a rule allowing a student to choose a subject second only if it differs from the first choice.",
            answer: { checks: ["Require both a valid student and a subject.", "Exclude the same student’s first choice."], code: "mayChooseSecond(S, C) IF student(S)\n    AND subject(C)\n    AND NOT choice1(S, C)." },
            source: "9618/31 O/N 2023 Q11(c)",
          },
        ],
      },
    ],
    challenge: {
      prompt: "Use your class from B. Add a setter that refuses negative prices. Start with 18, try −2, then try 0. What does the getter return after each attempt?",
      answer: "The first attempt leaves 18 unchanged. The second sets 0.\ndef setPrice(self, value):\n    if value >= 0:\n        self.__price = value",
    },
  },
  sourceSummary: "Syllabus 20.1 · Coursebook Chapters 25, 27–29 · Papers 3 and 4",
  sourceDetail: "See p.444 for paradigms, pp.459–486 for classes, pp.487–497 for assembly and pp.498–512 for declarative programming. The relative form uses the coursebook’s base register on p.493. Follow the instruction set supplied in each question. The rules use exam notation. Syllabus p.40 excludes low-level and declarative programming from Paper 4. Unattributed exercises are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson28Client() {
  return <PaperThreeLesson spec={spec} />;
}
