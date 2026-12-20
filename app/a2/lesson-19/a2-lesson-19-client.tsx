import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "19",
  chapter: "16",
  chapterTitle: "System Software",
  title: "Paging, virtual memory and segmentation",
  tagline: "Follow a memory request from its logical address to the correct frame in RAM.",
  syllabus: "16.1",
  textbook: "TEXTBOOK CH.20 · pp.372–375",
  objectives: [
    "Explain why a process can use a larger address space than the available RAM.",
    "Use a page table and distinguish paging from segmentation.",
    "Explain page replacement and how repeated faults can cause disk thrashing.",
  ],
  starter: {
    prompt: "A program has three pages of code. Can it run with space in RAM for just two?",
    answer: "Yes. Only the pages it currently needs must be resident. The OS can bring in a missing page from storage when needed.",
  },
  conceptTitle: "What actually sits in RAM?",
  concepts: [
    { label: "Virtual memory", text: "Each process uses logical addresses. The OS can keep inactive data on secondary storage, allowing a larger address space than the RAM available." },
    { label: "Pages and frames", text: "Paging divides the logical space into equal-sized pages. Each resident page fits into one same-sized frame in physical memory." },
    { label: "Page table", text: "Use the page number to find its entry. The presence flag says whether the page is in RAM. If present, the entry gives its frame number." },
    { label: "Page fault", text: "A valid page is absent. The process must wait while the OS obtains the page from storage. Another ready process can run." },
    { label: "Page replacement", text: "With no free frame, evict a page. First in first out (FIFO) removes the oldest arrival. Least recently used (LRU) checks last access. Save any changes first." },
    { label: "Disk thrashing", text: "Active pages keep replacing each other. The system spends more time transferring pages between RAM and disk than doing useful work." },
  ],
  model: {
    title: "A page number can change into a frame number",
    code: "Logical page   Present   Frame\n     0            1        1\n     1            1        3\n     2            0        —\n\nOne page = 16 locations\nFrame 1 holds addresses 16–31\nFrame 3 holds addresses 48–63",
    caption: "Pages of 16 locations. Page 0 is in frame 1, page 1 in frame 3 and page 2 is absent.",
    note: "Read across row 1. The process sees page 1, but RAM holds it in frame 3. Keep the position within the page, called the offset. Figure 20.06 starts counting at 0.",
  },
  worked: {
    title: "Where is logical address 19?",
    prompt: "A page holds 16 locations. Page 0 maps to frame 1. Page 1 maps to frame 3. Page 2 is absent.",
    steps: [
      "Split 19 into a page number and an offset.",
      "Look up that page’s frame.",
      "Start at the frame’s first address and add the same offset.",
    ],
    answer: "19 = 1 × 16 + 3. Page 1 is in frame 3, so the physical address is 3 × 16 + 3 = 51. A request for address 32 would instead cause a page fault.",
  },
  comparison: {
    title: "Paging vs segmentation",
    rows: [
      { term: "Division", distinction: "Pages have a fixed size. Segments can vary in size.", example: "One logical segment may hold code and another the data." },
      { term: "Address", distinction: "A page number selects a frame. A segment number selects a base address and size.", example: "An offset measures the position from the start of either block." },
      { term: "Placement", distinction: "Any free frame fits a page. A segment needs a large enough continuous space in simple segmentation.", example: "Separate gaps of 2 and 3 units cannot hold a single 4-unit segment." },
    ],
  },
  practice: {
    title: "What if the blocks have different sizes?",
    prompt: "Segmentation gives a program variable-sized logical blocks, such as code and data. A segment table lists each block’s start and length. Segment 2 starts at 400 and has length 60. Which offsets are valid? How does this differ from paging?",
    cues: [
      "Start the offset at 0.",
      "Think about whether every block must have the same length.",
    ],
    answer: "Offsets 0–59 are valid, giving addresses 400–459. Other segments can have different lengths. In paging every page has the same length and can fit in any free frame.",
  },
  pitfalls: [
    "A page belongs to logical memory. A frame is a slot in physical RAM.",
    "A page fault needs a replacement only if no suitable free frame exists.",
    "One fault is normal. Thrashing describes repeated transfers that dominate processing time.",
  ],
  examMethod: [
    "Identify the missing page and the frame to use.",
    "Explain what happens to the old page, then the new one.",
    "Update both page-table entries before retrying the interrupted instruction.",
  ],
  papers: [
    {
      source: "9618/31 O/N 2024 · Q8(a)",
      marks: "4 MARKS",
      prompt: "Describe how an OS can use segmentation to manage a program’s memory. Include how a logical address locates data.",
      cues: [
        { label: "Division", text: "What gives each logical unit its size?" },
        { label: "Lookup", text: "Which part of the address selects a table entry?" },
      ],
      answer: ["Divide the logical space into variable-sized segments.", "Give each a number and length.", "Load the required segments into RAM.", "The segment number indexes a table giving the base and length.", "Add a valid offset to the base."],
    },
    {
      source: "9618/32 O/N 2023 · Q5(a–b)",
      marks: "5 MARKS",
      prompt: "Why might an OS need virtual memory? Explain the circumstances under which disk thrashing can occur.",
      cues: [
        { label: "Capacity", text: "What if several running programs need more than the available RAM?" },
        { label: "Pattern", text: "What if the next instruction needs the page just removed?" },
      ],
      answer: ["Several programs may need more memory than the available RAM.", "Inactive pages can stay on disk.", "If the active pages cannot fit, a process may repeatedly need pages it just evicted.", "Faults and disk transfers then consume more time than execution."],
    },
  ],
  exit: [
    "Does a presence flag of 0 mean the page contains zeros?",
    "What does FIFO evict?",
    "Why can a segment be larger than another segment?",
  ],
  exitAnswers: [
    "No. In this table the page is absent from RAM.",
    "The page that entered the replacement pool earliest.",
    "Segment sizes can follow the sizes of logical units such as code or data.",
  ],
  retrieval: [
    "Why can the process still run if its frames are separated?",
    "A was loaded before B, but A was just read. Which page does LRU evict?",
    "What happens to a process waiting for its missing page to arrive?",
  ],
  retrievalAnswers: [
    "The page table maps each page independently to its own frame.",
    "B, if only A and B are eligible and B was used less recently.",
    "It blocks during the read and becomes ready when the page is available.",
  ],
  homework: {
    instructions: "Number pages, frames and offsets from 0. Give the reason for each replacement decision.",
    sections: [
      {
        code: "A", title: "Logical and physical memory", subtitle: "Use the correct unit for each address.",
        questions: [
          {
            marks: 3,
            prompt: "Explain what virtual memory is and how secondary storage makes it possible.",
            answer: ["The logical address space can exceed physical RAM.", "Secondary storage holds inactive pages.", "The OS moves pages into RAM as they are required."],
            source: "9618/31 O/N 2022 Q8(a)",
          },
          {
            marks: 1, lines: 2,
            prompt: "State how the sizes of blocks in paging and segmentation differ.",
            answer: ["Pages have a fixed size.", "Segments can have different sizes."],
            source: "9618/31 O/N 2022 Q8(b)",
          },
          {
            marks: 6,
            prompt: "Each page holds 8 locations. Page 0 is in frame 3, page 1 in frame 2 and page 2 on disk. For logical addresses 5, 11 and 17, give the page and offset, then the physical address or event.",
            answer: ["5 is page 0, offset 5, giving 3 × 8 + 5 = 29.", "11 is page 1, offset 3, giving 2 × 8 + 3 = 19.", "17 is page 2, offset 1.", "Access causes a page fault."],
          },
        ],
      },
      {
        code: "B", title: "When RAM fills up", subtitle: "Trace the page, the frame and the table.",
        questions: [
          {
            marks: 3,
            prompt: "Only A and B are resident. A arrived first, B arrived second, then A was read again. C is requested. Compare FIFO and LRU.",
            answer: ["FIFO evicts A because it was loaded first.", "LRU evicts B because A was accessed more recently.", "Reading A changes recency but leaves load order unchanged."],
          },
          {
            marks: 4,
            prompt: "A page fault occurs with no free frame. The chosen page has been modified. Outline how the OS handles the fault and resumes the process.",
            answer: ["Write the changed page back to storage.", "Mark it absent and load the needed page into its frame.", "Set the new page’s frame and presence flag.", "When scheduled, the process retries the instruction."],
          },
          {
            marks: 3,
            prompt: "Explain disk thrashing and its effect on performance.",
            answer: ["When active pages cannot all fit, processes repeatedly replace pages that they soon need again.", "Frequent page transfers involve slow disk access.", "More time goes on moving pages than executing useful instructions."],
            source: "9618/31 O/N 2024 Q8(b)",
          },
        ],
      },
      {
        code: "C", title: "Connect the OS concepts", subtitle: "Apply the rules to new examples.",
        questions: [
          {
            marks: 5,
            prompt: "Name the OS concept for each action in order. Give programs the appearance of running together, select the next ready process, respond to a device signal, manage fixed-size pages, and use disk space to extend available memory.",
            answer: ["Multi-tasking", "Scheduling", "Interrupt handling", "Paging", "Virtual memory"],
            source: "9618/32 M/J 2021 Q3(a)",
          },
          {
            marks: 3,
            prompt: "A segment starts at 1200 and has length 80. Explain how the segment table is used for offsets 75 and 80.",
            answer: ["Use the segment number to find its base and length.", "Offset 75 gives 1275.", "Offset 80 is outside the valid range 0–79."],
          },
          {
            marks: 2,
            prompt: "A process repeatedly reads pages A, B and C in order. With two frames and FIFO replacement, why can a third frame improve performance so much?",
            answer: ["With two frames each page is evicted just before it is needed again.", "Three frames hold the entire sequence, so after the initial loads the reads hit in RAM."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "Two frames start empty. For A, B, A, C, A, B, count the page faults under FIFO and LRU.",
      answer: ["FIFO gives five faults, on requests 1, 2, 4, 5 and 6.", "LRU gives four, on 1, 2, 4 and 6.", "The third request keeps A recent under LRU."],
    },
  },
  sourceSummary: "Syllabus 16.1 · Coursebook Chapter 20, pp.372–375 · Paper 3",
  sourceDetail: "Section 20.04 and Figure 20.06 supply the page table. The numeric trace illustrates address translation. FIFO and LRU are examples of replacement policies. Cited items adapt Paper 3. Other exercises are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson19Client() {
  return <PaperThreeLesson spec={spec} />;
}
