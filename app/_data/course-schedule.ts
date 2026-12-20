export type SyllabusBrief = {
  section: string;
  title: string;
  page: number | string;
  outcome: string;
  focus: string;
  asset?: string;
};

type BriefRow = readonly [section: string, title: string, page: number | string, outcome: string, focus: string, asset?: string];

const asLessons: BriefRow[] = [
  ["1.1", "Number systems", 14, "Use binary, denary and hexadecimal; convert integer values between them and explain uses of hexadecimal.", "64%", "syllabus-lesson-01.png"],
  ["1.1", "Binary magnitudes and prefixes", 14, "Distinguish binary and decimal prefixes, from kibi/kilo through tebi/tera.", "48%", "syllabus-lesson-02.png"],
  ["1.1", "Signed binary, BCD and arithmetic", 14, "Use one's and two's complement, perform binary arithmetic and explain overflow.", "67%", "syllabus-lesson-03.png"],
  ["1.1-1.2", "Character data and bitmap graphics", 15, "Represent character data and explain how bitmap images are encoded.", "17%", "syllabus-lesson-04.png"],
  ["1.2", "Vector graphics and sound", 15, "Explain vector encoding and sampled sound, including quality and file-size effects.", "56%", "syllabus-lesson-05.png"],
  ["1.3", "Compression", 15, "Compare lossy and lossless compression and apply run-length encoding.", "88%", "syllabus-lesson-06.png"],
  ["2.1", "Network foundations and models", 16, "Explain networking benefits; compare LAN/WAN, client-server and peer-to-peer; distinguish thin and thick clients.", "28%", "syllabus-lesson-07.png"],
  ["2.1", "Topologies, packet paths and cloud computing", 16, "Recognise bus, star, mesh and hybrid topologies; trace packet paths; justify a topology; evaluate public and private clouds.", "51%", "syllabus-lesson-08.png"],
  ["2.1", "Network media, hardware and internet services", 16, "Compare wired/wireless media; explain LAN and internet hardware, routers, Ethernet, streaming and WWW versus internet.", "79%", "syllabus-lesson-09.png"],
  ["2.1", "IP addressing, URLs and DNS", 17, "Explain IPv4/IPv6, subnetting, address types, URLs and DNS.", "14%", "syllabus-lesson-10.png"],
  ["3.1", "Hardware roles, embedded systems and buffers", 17, "Explain component roles, embedded systems, device operations and buffers.", "48%", "syllabus-lesson-11.png"],
  ["3.1", "Primary memory and ROM families", 17, "Compare RAM/ROM, SRAM/DRAM and PROM/EPROM/EEPROM.", "72%", "syllabus-lesson-12.png"],
  ["3.1", "Storage and peripheral operations", 17, "Describe the principal operation of storage, input and output devices.", "55%", "syllabus-lesson-13.png"],
  ["3.1", "Monitoring and control", 17, "Distinguish monitoring from control and explain sensors, actuators and feedback.", "91%", "syllabus-lesson-14.png"],
  ["3.2", "Logic gates and truth tables", 18, "Recognise gate symbols, define their functions and construct truth tables.", "35%", "syllabus-lesson-15.png"],
  ["3.2", "Logic circuits and expressions", 18, "Construct circuits, expressions and truth tables from each representation.", "74%", "syllabus-lesson-16.png"],
  ["4.1", "Von Neumann architecture and registers", 19, "Explain the stored-program model, registers, ALU, CU, clock and IAS.", "31%", "syllabus-lesson-17.png"],
  ["4.1", "Buses, performance and ports", 19, "Explain system buses, performance factors and peripheral ports.", "62%", "syllabus-lesson-18.png"],
  ["4.1", "Fetch-execute cycle and interrupts", 19, "Use register-transfer notation and explain interrupt detection and handling.", "87%", "syllabus-lesson-19.png"],
  ["4.2", "Assembly language and instruction groups", 20, "Relate assembly to machine code and classify instruction groups.", "50%", "syllabus-lesson-20.png"],
  ["4.2", "Addressing modes", 20, "Use immediate, direct, indirect, indexed and relative addressing.", "86%", "syllabus-lesson-21.png"],
  ["4.2", "Two-pass assembler", 20, "Apply the stages of a two-pass assembler to a simple program.", "29%", "syllabus-lesson-22.png"],
  ["4.2", "Tracing assembly programs", 20, "Trace programs using the syllabus instruction set and operand notation.", "50%", "syllabus-lesson-23.png"],
  ["4.3", "Bit manipulation", 22, "Perform binary shifts and use masks to test and set bits.", "35%", "syllabus-lesson-24.png"],
  ["5.1", "Operating systems and management", 23, "Explain why an OS is required and its key management tasks.", "25%", "syllabus-lesson-25.png"],
  ["5.1", "Utilities and program libraries", 23, "Explain utility software, program libraries and DLL benefits.", "48%", "syllabus-lesson-26.png"],
  ["5.2", "Language translators", 23, "Compare assembler, compiler and interpreter, including hybrid translation.", "71%", "syllabus-lesson-27.png"],
  ["5.2", "Integrated development environments", 23, "Describe IDE features for coding, error detection, presentation and debugging.", "91%", "syllabus-lesson-28.png"],
  ["6.1", "Security, privacy, integrity and threats", 24, "Distinguish security, privacy and integrity and explain internet threats.", "31%", "syllabus-lesson-29.png"],
  ["6.1", "Security measures and access control", 24, "Select layered measures that protect systems and data.", "51%", "syllabus-lesson-30.png"],
  ["6.2", "Validation, verification and check digits", 24, "Apply validation and verification methods during data entry.", "76%", "syllabus-lesson-31.png"],
  ["6.2", "Parity and checksums", 24, "Explain parity and checksums used during data transfer.", "91%", "syllabus-lesson-32.png"],
  ["7.1", "Professional ethics", 25, "Explain professional ethics and the role of bodies such as BCS and IEEE.", "23%", "syllabus-lesson-33.png"],
  ["7.1", "Copyright and software licensing", 25, "Explain copyright, licences and consequences of software use.", "45%", "syllabus-lesson-34.png"],
  ["7.1", "AI applications and impacts", 25, "Evaluate ethical and societal impacts of computing and AI applications.", "61%", "syllabus-lesson-35.png"],
  ["8.1", "Relational databases and keys", 25, "Explain file-based limitations, relational tables, keys and relationships.", "82%", "syllabus-lesson-36.png"],
  ["8.1", "E-R diagrams and normalisation", 25, "Model relationships and normalise data to first and second normal form.", "94%", "syllabus-lesson-37.png"],
  ["8.1-8.2", "Third normal form and DBMS", "25–26", "Normalise to 3NF and explain DBMS features and tools.", "32%", "syllabus-lesson-38.png"],
  ["8.3", "SQL DDL and core DML", "26–27", "Define databases, tables and keys, then filter and sort rows using SQL.", "72%", "syllabus-lesson-39.png"],
  ["8.3", "SQL aggregation, joins and maintenance", 27, "Use aggregate functions, two-table joins and data-maintenance statements.", "13%", "syllabus-lesson-40.png"],
  ["9.1", "Abstraction and decomposition", 27, "Apply abstraction and decomposition to formulate a problem.", "43%", "syllabus-lesson-41.png"],
  ["9.2", "Algorithm design, identifiers and IPO", 27, "Identify inputs, processes and outputs and design precise algorithms.", "64%", "syllabus-lesson-42.png"],
  ["9.2", "Logic, control and representations", "27–28", "Use structured English, flowcharts, pseudocode and logic statements.", "82%", "syllabus-lesson-43.png"],
  ["9.2", "Stepwise refinement", 28, "Refine an algorithm to a level of detail from which it can be programmed.", "10%", "syllabus-lesson-44.png"],
  ["10.1", "Data types and records", 28, "Select data types and define, read and write record structures.", "38%", "syllabus-lesson-45.png"],
  ["10.2", "One-dimensional arrays and linear search", 28, "Declare and process arrays and implement a linear search.", "65%", "syllabus-lesson-46.png"],
  ["10.2", "Bubble sort", 28, "Process array data using a bubble sort.", "76%", "syllabus-lesson-47.png"],
  ["10.2", "Two-dimensional arrays and record arrays", 28, "Select, declare and process suitable 1D and 2D array structures.", "67%", "syllabus-lesson-48.png"],
  ["10.3", "Text files", 28, "Explain why files are needed and write pseudocode for text files.", "91%", "syllabus-lesson-49.png"],
  ["10.4", "Stacks and queues", 29, "Describe, justify and manipulate stack and queue ADTs.", "19%", "syllabus-lesson-50.png"],
  ["10.4", "Linked lists", 29, "Describe, justify and manipulate linked lists and their array implementation.", "27%", "syllabus-lesson-51.png"],
  ["11.1", "Programming essentials", 29, "Write declarations, assignments, expressions, input/output and library calls.", "57%", "syllabus-lesson-52.png"],
  ["11.2", "Selection", 29, "Write IF, nested IF and CASE structures.", "78%", "syllabus-lesson-53.png"],
  ["11.2–11.3", "Iteration", "29–30", "Choose count-, pre- and post-condition loops and write efficient pseudocode.", "89%", "syllabus-lesson-54.png"],
  ["11.3", "Modules, procedures and functions", 30, "Define and use procedures and functions with clear interfaces.", "25%", "syllabus-lesson-55.png"],
  ["11.3", "Parameters, BYVAL and BYREF", 30, "Use parameters, arguments, return values and reference/value passing.", "37%", "syllabus-lesson-56.png"],
  ["12.1", "Program development life cycle", 30, "Explain development stages and select a suitable life-cycle model.", "59%", "syllabus-lesson-57.png"],
  ["12.1", "Waterfall, iterative and RAD", 30, "Compare principles, benefits and drawbacks of development life cycles.", "68%", "syllabus-lesson-58.png"],
  ["12.2", "Structure charts and interfaces", 30, "Construct structure charts and express parameters between modules.", "83%", "syllabus-lesson-59.png"],
  ["12.2", "Structure charts, code and state diagrams", 30, "Derive pseudocode from structure charts and use state-transition diagrams.", "94%", "syllabus-lesson-60.png"],
  ["12.3", "Errors and developer testing", 31, "Locate syntax, logic and run-time errors and choose testing methods.", "36%", "syllabus-lesson-61.png"],
  ["12.3", "Test strategy, data and release testing", 31, "Design test plans using normal, abnormal and boundary data.", "65%", "syllabus-lesson-62.png"],
  ["12.3", "Maintenance", 31, "Classify maintenance and amend an existing program to add functionality.", "88%", "syllabus-lesson-63.png"],
];

const a2Lessons: BriefRow[] = [
  ["13.1", "User-defined data types", 32, "Define and use enumerated, pointer, set, record and class/object types.", "46%", "syllabus-a2-lesson-01.png"],
  ["13.2", "File organisation and access", 32, "Compare serial, sequential and random files and their access methods.", "76%", "syllabus-a2-lesson-02.png"],
  ["13.2", "Hashing algorithms", 32, "Describe and use hashing to read and write keyed records.", "91%", "syllabus-a2-lesson-03.png"],
  ["13.3", "Floating-point format", 33, "Describe two's-complement mantissa and exponent formats and decode values.", "18%", "syllabus-a2-lesson-04.png"],
  ["13.3", "Conversion and normalisation", 33, "Convert floating-point values and normalise their binary representation.", "28%", "syllabus-a2-lesson-05.png"],
  ["13.3", "Approximation, rounding and range", 33, "Explain approximation, rounding errors, underflow and overflow.", "38%", "syllabus-a2-lesson-06.png"],
  ["14.1", "Protocols and TCP/IP", 33, "Explain protocol stacks and the four layers of TCP/IP.", "51%", "syllabus-a2-lesson-07.png"],
  ["14.1", "Application protocols", 33, "Explain HTTP, FTP, POP3, IMAP, SMTP and BitTorrent.", "65%", "syllabus-a2-lesson-08.png"],
  ["14.2", "Circuit and packet switching", 33, "Compare circuit and packet switching, their benefits and uses.", "80%", "syllabus-a2-lesson-09.png"],
  ["14.2", "Routers and packet journeys", 33, "Explain router decisions and how packets carry messages across networks.", "91%", "syllabus-a2-lesson-10.png"],
  ["15.1", "RISC, CISC and pipelining", 34, "Compare RISC/CISC and explain pipelining, registers and interrupts.", "21%", "syllabus-a2-lesson-11.png"],
  ["15.1", "Parallel architectures", 34, "Compare SISD, SIMD, MISD, MIMD and massively parallel systems.", "35%", "syllabus-a2-lesson-12.png"],
  ["15.1", "Virtual machines", 34, "Explain virtual-machine roles, benefits and limitations.", "47%", "syllabus-a2-lesson-13.png"],
  ["15.2", "Boolean algebra", 34, "Apply Boolean algebra and De Morgan's laws to simplify expressions.", "75%", "syllabus-a2-lesson-14.png"],
  ["15.2", "Adders and flip-flops", 34, "Construct truth tables for adders and explain SR/JK flip-flops.", "60%", "syllabus-a2-lesson-15.png"],
  ["15.2", "Karnaugh maps", 34, "Simplify logic expressions and solve problems using Karnaugh maps.", "91%", "syllabus-a2-lesson-16.png"],
  ["16.1", "OS resources and processes", 35, "Explain resource use, abstraction, multitasking and process states.", "25%", "syllabus-a2-lesson-17.png"],
  ["16.1", "Scheduling and interrupts", 35, "Compare scheduling routines and explain kernel interrupt handling.", "43%", "syllabus-a2-lesson-18.png"],
  ["16.1", "Memory management", 35, "Explain paging, virtual memory, segmentation, replacement and thrashing.", "57%", "syllabus-a2-lesson-19.png"],
  ["16.2", "Translation, grammar and RPN", 35, "Explain interpreters, compilation stages, grammar notation and RPN.", "79%", "syllabus-a2-lesson-20.png"],
  ["17.1", "Cryptographic key use", 36, "Explain symmetric/asymmetric encryption and private or verified messages.", "25%", "syllabus-a2-lesson-21.png"],
  ["17.1", "Quantum cryptography, TLS and certificates", 36, "Explain quantum cryptography, TLS and digital certificates/signatures.", "48%", "syllabus-a2-lesson-22.png"],
  ["18.1", "Graphs and path finding", 36, "Use graph concepts with Dijkstra's and A* search.", "71%", "syllabus-a2-lesson-23.png"],
  ["18.1", "Machine learning and neural networks", 36, "Explain neural networks, learning categories, back propagation and regression.", "87%", "syllabus-a2-lesson-24.png"],
  ["19.1", "Search, sort and complexity", 37, "Implement and compare searching/sorting algorithms using Big O.", "29%", "syllabus-a2-lesson-25.png"],
  ["19.1", "Abstract Data Types", 37, "Implement ADT operations and explain when a graph is useful. Graph code is not required.", "59%", "syllabus-a2-lesson-26.png"],
  ["19.2", "Recursion", 37, "Write and trace recursion and explain stacks and unwinding.", "88%", "syllabus-a2-lesson-27.png"],
  ["20.1", "Programming paradigms", 38, "Compare low-level, procedural, object-oriented and declarative paradigms.", "43%", "syllabus-a2-lesson-28.png"],
  ["20.2", "Files and exception handling", 38, "Write robust file-processing code using exception handling.", "88%", "syllabus-a2-lesson-29.png"],
];

export function getSyllabusBrief(stage: "AS" | "A2", lessonNumber: string): SyllabusBrief | null {
  if (stage === "A2" && lessonNumber === "P01") return {
    section: "20.2", title: "Paper 4 lab", page: 38, focus: "88%",
    outcome: "Read a file, handle exceptions and record test evidence.", asset: "syllabus-a2-lesson-29.png",
  };
  const value = Number.parseInt(lessonNumber, 10);
  if (!Number.isFinite(value)) return null;
  const match = (stage === "A2" ? a2Lessons : asLessons)[value - 1];
  if (!match) return null;
  return { section: match[0], title: match[1], page: match[2], outcome: match[3], focus: match[4], asset: match[5] };
}

export const AS_MILESTONES = [
  ["2026-09-20", 9, "Completed baseline"],
  ["2026-09-21", 10, "Chapter 2 complete"],
  ["2026-09-30", 16, "Chapter 3 complete"],
  ["2026-10-19", 24, "Chapter 4 complete"],
  ["2026-10-23", 28, "Chapter 5 complete"],
  ["2026-10-30", 32, "Chapter 6 complete"],
  ["2026-11-10", 40, "Chapters 7-8 complete"],
  ["2026-11-20", 44, "Chapter 9 complete"],
  ["2026-12-04", 51, "Chapter 10 complete"],
  ["2026-12-11", 56, "Chapter 11 complete"],
  ["2026-12-22", 63, "AS syllabus complete"],
] as const;

export const AS_SPRING_PLAN = [
  ["22-26 Feb", "Diagnostic + repair", "Paper 1 and Paper 2 baseline; build a personal error log"],
  ["1-12 Mar", "Paper 1 revision", "Sections 1-4: data, networks, hardware, processor and assembly"],
  ["15-26 Mar", "Paper 1 revision", "Sections 5-8: software, security, ethics, databases; timed P1"],
  ["29 Mar-9 Apr", "Paper 2 revision", "Sections 9-10: algorithms, data types, arrays, files and ADTs"],
  ["12-23 Apr", "Paper 2 revision", "Sections 11-12: programming, design, testing and maintenance; timed P2"],
  ["26 Apr-7 May", "Mock + final repair", "Two complete papers, command words, timing and high-frequency errors"],
  ["From May", "Exam window", "Use the Chinese Mainland timetable issued to the centre; dates pending"],
] as const;

export const A2_CALENDAR_PLAN = [
  ["01", "21-27 Sep", "L01-02", "Types, records/classes and file organisation", "P4 baseline: files + evidence"],
  ["02", "28 Sep-4 Oct", "L03", "Hashing and direct access (holiday-adjusted)", "Short file task"],
  ["03", "5-11 Oct", "L04-05", "Floating point: decode, convert and normalise", "Numeric tests"],
  ["04", "12-18 Oct", "L06-07", "Floating-point errors; TCP/IP stack", "Search implementation"],
  ["05", "19-25 Oct", "L08-09", "Application protocols; switching", "Stack + queue"],
  ["06", "26 Oct-1 Nov", "L10-11", "Routers; RISC/CISC and pipelining", "Linked list"],
  ["07", "2-8 Nov", "L12-13", "Parallel processing and virtual machines", "Tree operations"],
  ["08", "9-15 Nov", "L14", "Boolean algebra (event-adjusted)", "Recursion baseline"],
  ["09", "16-22 Nov", "Review", "Mid-term retrieval and repair", "Timed mini practical"],
  ["10", "23-29 Nov", "L15-16", "Adders, flip-flops and Karnaugh maps", "Recursive algorithms"],
  ["11", "30 Nov-6 Dec", "L17-18", "Processes, states and scheduling", "OOP classes + encapsulation"],
  ["12", "7-13 Dec", "L19-20", "Memory management and translation", "OOP inheritance"],
  ["13", "14-20 Dec", "L21-22", "Cryptography, TLS and certificates", "Multi-class program"],
  ["14", "21-27 Dec", "L23", "Graphs and path finding (holiday-adjusted)", "File records"],
  ["15", "28 Dec-3 Jan", "Pause", "New Year consolidation", "Optional repair only"],
  ["16", "4-10 Jan", "L24-25", "AI; searching, sorting and Big O", "Random files"],
  ["17", "11-17 Jan", "L26-27", "ADTs and recursion", "Exception handling"],
  ["18", "18-24 Jan", "L28-29", "Paradigms; files and exceptions", "Full mixed task"],
  ["19", "25-31 Jan", "Winter break", "Retrieval set 1", "Optional repair only"],
  ["20", "1-7 Feb", "Winter break", "Retrieval set 2", "Optional file task"],
  ["21", "8-14 Feb", "Winter break", "Paper 3 topic audit", "Code-reading drill"],
  ["22", "15-21 Feb", "Winter break", "Return-to-school diagnostic", "Environment and evidence check"],
  ["23", "22-28 Feb", "Mock cycle 1", "Timed Paper 3 + item analysis", "Targeted practical sections"],
  ["24", "1-7 Mar", "Repair 1", "Sections 13-14 weak points", "Files, exceptions and validation"],
  ["25", "8-14 Mar", "Repair 2", "Sections 15-16 weak points", "OOP and linked structures"],
  ["26", "15-21 Mar", "Repair 3", "Sections 17-18 weak points", "Recursion, searching and sorting"],
  ["27", "22-28 Mar", "Mock cycle 2", "Full timed Paper 3", "Full 150-minute Paper 4 mock"],
  ["28", "29 Mar-4 Apr", "Evidence repair", "Command words and calculations", "Screenshots, tests and complete evidence"],
  ["29", "5-11 Apr", "Mixed practice", "High-frequency Paper 3 questions", "Integrated scenario task"],
  ["30", "12-18 Apr", "Mock cycle 3", "Final full Paper 3", "Final full Paper 4 mock"],
  ["31", "19-25 Apr", "Final repair", "Personal error-log reteach", "Speed and robustness clinic"],
  ["32", "26 Apr-2 May", "Exam readiness", "Recall grid and exam routines", "Final environment/evidence checklist"],
] as const;
