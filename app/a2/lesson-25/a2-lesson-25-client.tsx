import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "25",
  chapter: "19",
  chapterTitle: "Computational Thinking and Problem-solving",
  title: "Search, sort and Big O comparison",
  tagline: "Use the order of the data to decide which comparisons you can skip.",
  syllabus: "19.1",
  textbook: "TEXTBOOK CH.23 · pp.411–415, 429–431",
  objectives: [
    "Write a linear search and a binary search. Explain why only the second needs ordered data.",
    "Trace and implement bubble sort and insertion sort on the same array.",
    "Compare time and auxiliary space using Big O. Explain how size and initial order affect performance.",
  ],
  starter: {
    prompt: "How many values must you check to find 15 in [3, 6, 9, 12, 15, 18, 21]?",
    answer: "A linear scan from the left checks five values. A binary search with a lower midpoint checks three. If you know the array is sorted, you can rule out whole groups of values.",
  },
  conceptTitle: "When can you skip half the array?",
  concepts: [
    { label: "Linear search", text: "Check one item at a time. Stop at the first match or at the end. This works even if the values are out of order." },
    { label: "Binary search", text: "Check the middle of an ascending array. If the target is larger, keep only the items to the right. If it is smaller, keep only those to the left." },
    { label: "Time complexity", text: "Big O describes how cost grows with input size n. In the worst case, a linear scan takes O(n) time. Repeated halving takes O(log n)." },
    { label: "Bubble sort", text: "Scan left to right, swapping adjacent values that are out of order. Each pass places the largest remaining value at the right. Stop early after a pass with no swaps." },
    { label: "Insertion sort", text: "Save the next value. Shift larger items in the sorted left part one place right, then fill the gap. Almost sorted data needs few shifts." },
    { label: "Time and space", text: "Doubling n can roughly quadruple the work in the worst case, O(n²). On sorted input, insertion sort and early-stop bubble sort take O(n). Both use O(1) extra space in place." },
  ],
  model: {
    title: "Three comparisons locate 15",
    code: "Indices 0–6 → 4–6 → 4–4. Values examined 12 → 18 → 15.",
    caption: "Binary search for 15 narrows the inclusive interval from indices 0–6 to 4–6 and finally 4–4.",
    note: "Start with Low = 0 and High = 6. Use Mid = (Low + High) DIV 2. Since 12 is too small, set Low to 4. Since 18 is too large, set High to 4. One candidate remains at index 4.",
  },
  worked: {
    title: "How do we know 16 is missing?",
    prompt: "Search the same array for 16. Start with Low = 0 and High = 6. Which comparison proves that you can stop?",
    steps: [
      "At index 3, the value is 12. Keep indices 4 to 6.",
      "At index 5, the value is 18. Keep index 4.",
      "At index 4, the value is 15. What happens to Low?",
    ],
    answer: "Set Low to 5. Now Low > High, so return −1. Testing only while Low < High would skip the last candidate.",
  },
  practice: {
    title: "Insert a value without losing it",
    prompt: "Write Python to sort a list a in ascending order using insertion sort. Test it on [7, 3, 5, 2]. Which value shifts when you insert 5?",
    cues: ["Start at index 1. Save the value before shifting.", "Check the lower boundary before looking one place left."],
    answer: "Only 7 shifts when 5 enters [3, 7].\nfor i in range(1, len(a)):\n    value = a[i]\n    j = i\n    while j > 0 and a[j - 1] > value:\n        a[j] = a[j - 1]\n        j -= 1\n    a[j] = value",
  },
  pitfalls: [
    "Check that the input is sorted before using binary search. Include the cost of sorting if you have to do it first.",
    "Exclude a failed midpoint from the next search. A one-item interval still needs checking.",
    "Count comparisons as well as moves. A bubble sort with a fixed number of passes still compares sorted values.",
  ],
  examMethod: [
    "Name the operation you count and define n.",
    "Give a time bound for the stated case, then account for extra storage separately.",
    "Test an empty input, a final-position match and a missing target.",
  ],
  papers: [
    {
      source: "9618/32 M/J 2024 · Q8(b)",
      marks: "4 MARKS",
      prompt: "Compare linear and binary search on an array of n items. Explain each method and give its worst-case time in Big O notation.",
      cues: [
        { label: "Order", text: "Which method could work on a newly arrived, unsorted list?" },
        { label: "Progress", text: "How much work remains after each unsuccessful comparison?" },
      ],
      answer: ["Linear search checks successive items until a match or the end.", "It can inspect all n items, O(n).", "Binary search requires sorted data.", "It compares the middle item and rejects half of the remaining range each time, O(log n)."],
    },
    {
      source: "9618/42 O/N 2025 · Q2(c)",
      marks: "5 MARKS",
      prompt: "Write a Python function BubbleSort(a) that returns an integer list sorted into ascending order. Use adjacent swaps, handle any length and avoid built-in sorting methods.",
      cues: [
        { label: "Pass", text: "Which neighbouring indices are safe to compare?" },
        { label: "Stop", text: "Use a shrinking upper bound. How can the function finish early?" },
      ],
      answer: { checks: ["Compare adjacent values and swap only when out of order.", "Shorten the unsorted part after each pass and stop after a pass with no swaps.", "Return the sorted list."], code: "def BubbleSort(a):\n    for end in range(len(a) - 1, 0, -1):\n        swapped = False\n        for j in range(end):\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n                swapped = True\n        if not swapped:\n            break\n    return a" },
    },
  ],
  comparison: {
    title: "How does the cost grow?",
    rows: [
      { term: "Linear search", distinction: "Worst time O(n). Iterative extra space O(1).", example: "An absent name in 1,024 entries takes 1,024 checks." },
      { term: "Binary search", distinction: "Worst time O(log n). Iterative extra space O(1).", example: "At most 11 midpoint checks for 1,024 sorted entries." },
      { term: "Bubble sort", distinction: "Worst time O(n²). In-place extra space O(1).", example: "A no-swap pass lets the optimised version stop after n − 1 comparisons." },
      { term: "Insertion sort", distinction: "Worst time O(n²). In-place extra space O(1).", example: "In reverse order, each new item shifts the whole sorted part." },
    ],
  },
  exit: [
    "Can you use binary search on [5, 1, 9]? Why?",
    "Which value reaches its final position after one left-to-right bubble pass on [7, 3, 5, 2]?",
    "Does O(1) auxiliary space mean the array has one item?",
  ],
  exitAnswers: [
    "No. The order gives no guarantee about which half contains the target.",
    "7 moves to the right end. The array becomes [3, 5, 2, 7].",
    "No. The amount of extra storage stays bounded as the array grows.",
  ],
  retrieval: [
    "If 1,024 sorted items become 2,048, how does the worst-case binary search change?",
    "After two insertions into [7, 3, 5, 2], which part is sorted?",
    "Would you sort a large, unordered list just to search it once?",
  ],
  retrievalAnswers: [
    "One more midpoint check at most, from 11 to 12.",
    "The first three items are [3, 5, 7]. The last item, 2, still has to be inserted.",
    "Usually no. A single O(n) scan avoids sorting the whole list.",
  ],
  homework: {
    instructions: "Use zero-based indices. For code questions, run a small test and check the result.",
    sections: [
      {
        code: "A",
        title: "Search an array",
        subtitle: "Show how the search moves and stops.",
        questions: [
          {
            marks: 4, lines: 5,
            prompt: "Write the body of a pseudocode function to search Names[0:99] linearly for Key. Return its first index or −1. Assume i is declared.",
            answer: { checks: ["Visit indices 0 to 99 in order.", "Return the matching index immediately. Return −1 only after checking every item."], code: "FOR i ← 0 TO 99\n   IF Names[i] = Key THEN\n      RETURN i\n   ENDIF\nNEXT i\nRETURN -1" },
            source: "9618/32 M/J 2024 Q8(a)",
          },
          {
            marks: 3,
            prompt: "State the ordering needed for binary search. In ascending order, how should Low or High change after each possible mismatch at Mid?",
            answer: ["The array must be sorted under the comparison used.", "If the target is larger, set Low ← Mid + 1.", "If smaller, set High ← Mid − 1."],
            source: "9618/31 M/J 2024 Q10(a)–(b)",
          },
          {
            marks: 3,
            prompt: "Search [2, 4, 8, 11, 13, 15, 20] for 14 using binary search. Give the values inspected, the final bounds and the result.",
            answer: ["Inspect 11, 15, then 13.", "Low = 5 and High = 4, so the interval is empty.", "Return −1."],
          },
        ],
      },
      {
        code: "B",
        title: "Sort and compare",
        subtitle: "Track the values moved on each pass.",
        questions: [
          {
            marks: 3,
            prompt: "Show each swap in one left-to-right bubble pass on [6, 2, 4, 5]. What would a later pass with no swaps prove?",
            answer: ["[2, 6, 4, 5] → [2, 4, 6, 5] → [2, 4, 5, 6].", "A full pass without a swap confirms the order is correct, so the sort can stop."],
          },
          {
            marks: 4, lines: 5,
            prompt: "In Python, complete one insertion step. The first i items of a are sorted and value = a[i]. Shift larger items and fill the gap.",
            answer: { checks: ["Keep the insertion value safe and move larger items one place right.", "Check the left boundary before indexing and insert into the resulting gap."], code: "j = i\nwhile j > 0 and a[j - 1] > value:\n    a[j] = a[j - 1]\n    j -= 1\na[j] = value" },
            source: "9618/43 M/J 2025 Q2(b)",
          },
          {
            marks: 3,
            prompt: "How do the size and initial order of the input affect insertion sort? Give its worst-case time complexity.",
            answer: ["More items mean more insertion steps.", "In reverse order, each item shifts all earlier ones, while sorted data needs no shifts.", "Worst-case time is O(n²)."],
            source: "9618/33 M/J 2025 Q12(c)",
          },
        ],
      },
      {
        code: "C",
        title: "Implement and test binary search",
        subtitle: "Use an inclusive range and a clear failure result.",
        questions: [
          {
            marks: 6, lines: 10,
            prompt: "Write an iterative Python function Search(a, key) for an ascending integer list. Return the matching index or −1. Do not use built-in search.",
            answer: { checks: ["Start with the full range. Compare the middle item with the key.", "Exclude the middle item from the next range when it is not a match.", "Return the matching index or −1 when the range is empty."], code: "def Search(a, key):\n    low, high = 0, len(a) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if a[mid] == key:\n            return mid\n        if a[mid] < key:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1" },
            source: "9618/43 M/J 2025 Q2(e)",
          },
          {
            marks: 2,
            prompt: "Explain how the maximum number of midpoint checks grows with n. Give the time complexity.",
            answer: ["Each failed check at least halves the possible positions, so doubling n adds at most one check.", "The worst-case time is O(log n)."],
            source: "9618/31 M/J 2024 Q10(c)",
          },
          {
            marks: 2,
            prompt: "Give two test calls on a one-item list that expose a skipped last candidate or an infinite loop. Give the expected return values.",
            answer: ["Search([8], 8) returns 0.", "Search([8], 9) returns −1 and must terminate even though Low and High started equal."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "A list of 1,024 names will be searched 100 times. Sorting costs 8,000 comparisons. Compare worst-case totals for repeated linear search and for sorting once then using binary search.",
      answer: ["Linear search can take 100 × 1,024 = 102,400 comparisons.", "Sorting and searching takes at most 8,000 + 100 × 11 = 9,100.", "Sorting once pays off in this worst-case comparison."],
    },
  },
  sourceSummary: "Syllabus 19.1 · Coursebook Chapter 23, pp.411–415 and 429–431 · Papers 3 and 4",
  sourceDetail: "Sections 23.01–23.04 cover searching and sorting. Section 23.13 compares time and space complexity. The traces count inspected elements, using inclusive bounds and the lower midpoint. Paper 4 examples use Python. Questions with paper references are adapted, with classroom marks. Other exercises are original.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson25Client() {
  return <PaperThreeLesson spec={spec} />;
}
