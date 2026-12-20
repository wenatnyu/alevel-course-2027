import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "27",
  chapter: "19",
  chapterTitle: "Computational Thinking and Problem-solving",
  title: "Recursion, stacks and unwinding",
  tagline: "Follow each call down to a known answer, then finish the pending calculations in reverse order.",
  syllabus: "19.2",
  textbook: "TEXTBOOK CH.24 · pp.434–442",
  objectives: [
    "Write a recursive function with a base case and a smaller subproblem.",
    "Trace winding and unwinding. Explain what the compiler must arrange for each call.",
    "Decide when recursion makes a solution easier to express and identify the cost of deep calls.",
  ],
  starter: {
    prompt: "If Sum(2) already gives 1 + 2, what work is left for Sum(3)?",
    answer: "Add 3 to the result of Sum(2). That gives 3 + 3 = 6. The pending addition explains why Sum(3) must remember its own value of n.",
  },
  conceptTitle: "What makes a recursive function stop?",
  concepts: [
    { label: "Recursive call", text: "A subroutine calls itself, directly or through another subroutine. For n ≥ 0, let Sum(n) add all the integers from 1 to n." },
    { label: "Base case", text: "Give an answer without making another call. Sum(0) returns 0 because there are no numbers left to add." },
    { label: "General case", text: "For n > 0, return n + Sum(n − 1). Each call reduces n by 1, so the base case is reachable." },
    { label: "Compiler", text: "The compiler generates instructions to create and remove a stack frame for each call. The same function code can run again while an earlier call is waiting." },
    { label: "Winding", text: "Each call pushes a frame containing its parameters, local variables and return address. Sum(3) and Sum(2) keep different values of n." },
    { label: "Unwinding", text: "Each return removes the top frame and resumes the caller at the saved address. Last in, first out means the most recent unfinished calculation resumes first." },
  ],
  model: {
    title: "Four calls, four return values",
    code: "Sum(3) → Sum(2) → Sum(1) → Sum(0). Returns 0, 1, 3, 6.",
    caption: "Sum(3) descends to Sum(0). Returning through the waiting calls produces 0, 1, 3 and 6.",
    note: "Sum(0) returns 0. Every other call returns n + Sum(n − 1). On the way down, each addition waits. On the way back, use the returned value to finish one addition at a time.",
  },
  worked: {
    title: "Write a function that adds from 1 to n",
    prompt: "For a non-negative integer n, write Sum(n) in pseudocode. Which line runs when n = 0?",
    steps: [
      "Give the function an integer input and result.",
      "Return 0 immediately at the base case.",
      "Use the result of the smaller call in the addition.",
    ],
    answer: "FUNCTION Sum(n : INTEGER) RETURNS INTEGER\n   IF n = 0 THEN\n      RETURN 0\n   ENDIF\n   RETURN n + Sum(n - 1)\nENDFUNCTION",
  },
  practice: {
    title: "What changes when a call has two branches?",
    prompt: "Fib(0) = 0 and Fib(1) = 1. For n ≥ 2, Fib(n) returns Fib(n − 1) + Fib(n − 2). Trace every call for Fib(3), evaluating the left branch first.",
    cues: ["Expand the first call to Fib(2) before starting the second branch of Fib(3).", "Record each base return, even if you have already seen that input."],
    answer: "Call order is Fib(3), Fib(2), Fib(1), Fib(0), Fib(1). The first two base calls return 1 and 0, so Fib(2) returns 1. The final Fib(1) returns 1. Fib(3) returns 1 + 1 = 2.",
  },
  pitfalls: [
    "Check the smallest valid input. A missing or unreachable base case can exhaust the call stack.",
    "Show the change in the argument. Calling Sum(n) again with the same n cannot reach 0 from 3.",
    "Return the result of a recursive function. Simply calling it can discard the answer a caller needs.",
  ],
  examMethod: [
    "Trace each call with its own parameter values.",
    "Write the pending expression before going deeper.",
    "At each return, substitute the value into the waiting expression and resume the correct caller.",
  ],
  papers: [
    {
      source: "9618/32 O/N 2023 · Q9(c)",
      marks: "4 MARKS",
      prompt: "Explain how a compiler supports the execution of a recursive function. Include what is saved on the stack and when it is restored.",
      cues: [
        { label: "Translation", text: "What instructions must the compiler generate?" },
        { label: "Execution", text: "How can one call resume with its own local values?" },
      ],
      answer: ["The compiler generates code to push a stack frame on each call.", "The frame saves the return address, parameters and local values.", "At a return, generated code pops the frame and restores the caller’s state.", "Execution continues at the saved address."],
    },
    {
      source: "9618/42 M/J 2024 · Q3(d)(i)",
      marks: "6 MARKS",
      prompt: "Write Search(a, lo, hi, key) in Python. Use recursive binary search on an ascending array with inclusive bounds. Return the matching index or −1 if absent.",
      cues: [
        { label: "Stop", text: "What if the range is empty? What if the middle item matches?" },
        { label: "Progress", text: "Exclude the tested index. Return the result from the remaining half." },
      ],
      answer: { checks: ["Return −1 for an empty range and the middle index for a match.", "Recurse on the correct smaller range, excluding the midpoint.", "Return the recursive result to the caller."], code: "def Search(a, lo, hi, key):\n    if lo > hi:\n        return -1\n    mid = (lo + hi) // 2\n    if a[mid] == key:\n        return mid\n    if key < a[mid]:\n        return Search(a, lo, mid - 1, key)\n    return Search(a, mid + 1, hi, key)" },
    },
  ],
  comparison: {
    title: "When does recursion help?",
    rows: [
      { term: "Tree traversal", distinction: "Each subtree has the same structure as the whole tree.", example: "Visit the left subtree, the node and the right subtree. An empty subtree needs no work." },
      { term: "Binary search", distinction: "Each step solves the same problem on a smaller interval.", example: "The recursive version can use O(log n) frames. A loop uses O(1) extra space." },
      { term: "Simple total", distinction: "A loop can keep just one running total.", example: "Sum(100) uses 101 calls including Sum(0). Large n can exhaust the stack." },
      { term: "Fibonacci", distinction: "The direct recursive form repeats some subproblems.", example: "Even Fib(3) calls Fib(1) twice. A loop can carry just the last two results." },
    ],
  },
  exit: [
    "What is waiting when Sum(2) calls Sum(1)?",
    "How many frames for Sum are live when Sum(3) reaches Sum(0)?",
    "Why does a recursive binary search exclude the midpoint after a mismatch?",
  ],
  exitAnswers: [
    "Sum(2) must still add 2 to the returned value.",
    "Four, one each for n = 3, 2, 1 and 0.",
    "The next interval must shrink, even when only one item remains.",
  ],
  retrieval: [
    "What is the usual base case for traversing a tree?",
    "What happens if a function calls a second function that calls the first?",
    "Does returning from the base case finish the whole calculation?",
  ],
  retrievalAnswers: [
    "Return immediately at a null link. There is no subtree to process.",
    "This is indirect recursion. The chain still needs a reachable stopping condition.",
    "Only the deepest call has finished. Earlier calls must finish their pending work.",
  ],
  homework: {
    instructions: "Show calls in execution order. Record return values separately. Use Python for practical tasks.",
    sections: [
      {
        code: "A",
        title: "Write and trace a recursive function",
        subtitle: "Check the smallest input first.",
        questions: [
          {
            marks: 2,
            prompt: "Describe recursion. Include how further calls stop.",
            answer: ["A subroutine calls itself directly or indirectly.", "When a base case is reached, it returns without another recursive call."],
            source: "9618/31 M/J 2025 Q4(b)",
          },
          {
            marks: 4, lines: 5,
            prompt: "Write a recursive pseudocode function Product(n) for n ≥ 0. Return 1 for n = 0. Otherwise multiply n by Product(n − 1).",
            answer: { checks: ["Return 1 when n is zero.", "Multiply n by the result for n − 1 and return the product."], code: "FUNCTION Product(n : INTEGER) RETURNS INTEGER\n   IF n = 0 THEN\n      RETURN 1\n   ENDIF\n   RETURN n * Product(n - 1)\nENDFUNCTION" },
          },
          {
            marks: 4,
            prompt: "Fib(n) returns n for n ≤ 1, otherwise Fib(n − 1) + Fib(n − 2). For Fib(4), list every call left first and the return values in completion order.",
            answer: ["Call arguments are 4, 3, 2, 1, 0, 1, 2, 1, 0.", "Returns are 1, 0, 1, 1, 2, 1, 0, 1, 3.", "The two branches of Fib(4) return 2 and 1, giving 3."],
            source: "9618/31 M/J 2023 Q12(b)",
          },
        ],
      },
      {
        code: "B",
        title: "Explain what runs",
        subtitle: "Connect the code to the saved state.",
        questions: [
          {
            marks: 3,
            prompt: "Explain why a stack suits recursive calls. Refer to winding and unwinding.",
            answer: ["Each call pushes its state when winding.", "The most recent caller must resume first.", "The stack pops frames in last-in, first-out order as the calls unwind."],
            source: "9618/32 O/N 2025 Q12(b)",
          },
          {
            marks: 4, lines: 5,
            prompt: "Write a recursive Python function Vowels(s) to count lowercase vowels a, e, i, o, u. Test it with the empty string and with “imagine”.",
            answer: { checks: ["An empty string contributes zero.", "Count the first character only if it is a lowercase vowel.", "Recurse on the remaining characters and return the combined count."], code: "def Vowels(s):\n    if not s:\n        return 0\n    extra = 1 if s[0] in \"aeiou\" else 0\n    return extra + Vowels(s[1:])\n\nprint(Vowels(\"\"), Vowels(\"imagine\"))  # 0 4" },
            source: "9618/41 O/N 2023 Q1(b)(i)–(iii)",
          },
          {
            marks: 3,
            prompt: "A tree has root 10, left child 5 and right child 20. The right child of 5 is 7. A recursive traversal visits left, node, right. Give the output, the stopping condition and why recursion fits.",
            answer: ["Output 5, 7, 10, 20.", "A null link returns immediately.", "The same traversal applies to each smaller subtree."],
            source: "9618/41 M/J 2025 Q3(d)–(e)",
          },
        ],
      },
      {
        code: "C",
        title: "Apply recursion to a list",
        subtitle: "Work on a smaller sequence each time.",
        questions: [
          {
            marks: 3,
            prompt: "Describe when recursion can simplify a solution. Give a suitable application and explain why it fits.",
            answer: ["A problem may split into smaller instances of itself, including several branches.", "For example, to list files, apply the same procedure to each subfolder.", "The call stack remembers which folder to resume."],
            source: "9618/33 O/N 2025 Q11",
          },
          {
            marks: 5, lines: 6,
            prompt: "Write Count(a, key) in Python to count occurrences of key recursively. Return 0 for an empty list. Compare the first item, then pass the rest of the list to the next call.",
            answer: { checks: ["Return zero for an empty list.", "Count the first item if it matches and recurse on the remaining items in both branches."], code: "def Count(a, key):\n    if not a:\n        return 0\n    if a[0] == key:\n        return 1 + Count(a[1:], key)\n    return Count(a[1:], key)" },
            source: "9618/43 O/N 2025 Q3(a)(i)",
          },
          {
            marks: 2,
            prompt: "Test Count with [0, 5, 1, 0] and the keys 0 and 7. Give the expected output for each call.",
            answer: ["Count([0, 5, 1, 0], 0) returns 2.", "Count([0, 5, 1, 0], 7) returns 0."],
            source: "9618/43 O/N 2025 Q3(a)(ii)",
          },
        ],
      },
    ],
    challenge: {
      prompt: "Beyond the syllabus · In Python, a[1:] copies the remaining list. Rewrite Count to avoid copying. What storage is still needed?",
      answer: "Each call still needs a stack frame.\ndef Count(a, key, i=0):\n    if i == len(a):\n        return 0\n    extra = 1 if a[i] == key else 0\n    return extra + Count(a, key, i + 1)",
    },
  },
  sourceSummary: "Syllabus 19.2 · Coursebook Chapter 24, pp.434–442 · Papers 3 and 4",
  sourceDetail: "Sections 24.01–24.05 cover recursive definitions, writing and tracing, stack frames and trade-offs. Traces evaluate the left operand first and show repeated calls. Practical examples use Python. Referenced tasks adapt the named papers and mark schemes. Other exercises are original.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson27Client() {
  return <PaperThreeLesson spec={spec} />;
}
