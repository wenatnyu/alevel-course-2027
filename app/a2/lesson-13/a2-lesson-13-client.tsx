import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "13",
  chapter: "15",
  chapterTitle: "Hardware and Virtual Machines",
  title: "Virtual machines",
  tagline: "Trace a program’s request from a guest operating system to the physical computer.",
  syllabus: "15.1",
  textbook: "TEXTBOOK CH.18 · pp.346–347",
  objectives: [
    "Explain how a system virtual machine works.",
    "Distinguish the guest and host operating systems in a hosted VM.",
    "Evaluate benefits and limitations for a particular use.",
  ],
  starter: {
    prompt: "An old library program needs an operating system the school no longer uses. Could it run on a new laptop?",
    answer: "Yes, if the laptop supports a VM that runs a compatible guest OS and provides the devices the program needs.",
  },
  conceptTitle: "What does the program see?",
  concepts: [
    {
      label: "Virtual machine (VM)",
      text: "Software provides a computer-like environment with virtual hardware such as a processor, memory and disk.",
    },
    { label: "Host OS", text: "In a hosted VM setup, the host operating system manages the physical hardware and runs the VM software." },
    { label: "Guest OS", text: "The operating system inside a VM. It manages the virtual devices and runs applications built for that OS." },
    { label: "Virtualisation software", text: "The software that presents virtual hardware and maps guest requests to resources on the host." },
    {
      label: "Isolation",
      text: "Each guest has its own environment. A fault inside one guest can often be contained while the host keeps running.",
    },
    { label: "Resource sharing", text: "Guests compete for real processor time, memory and storage. Several busy VMs may respond more slowly." },
  ],
  model: {
    title: "Two guest systems share one laptop",
    code: "Two applications run on separate guest operating systems above virtual hardware. Both share the VM software, host operating system and physical hardware.",
    note: "This diagram shows a hosted setup. The library app sees a disk managed by the guest. The host may store that virtual disk in a file on the laptop’s SSD.",
    caption: "Two applications run on separate guest operating systems above virtual hardware. Both share the VM software, host operating system and physical hardware.",
  },
  worked: {
    title: "Follow a file save",
    prompt: "The library program saves a new loan. Where is the record stored?",
    steps: [
      "The app asks the guest OS to save the file.",
      "The guest writes to its virtual disk.",
      "The VM software maps the request to storage managed by the host.",
    ],
    answer: "The host writes the data to physical storage. The guest controls its virtual disk without taking control of the entire laptop SSD.",
  },
  comparison: {
    title: "Choose a VM for a reason",
    rows: [
      {
        term: "Legacy software",
        distinction: "Run an older guest OS that supports a required program.",
        example: "Check whether the VM also supports the old scanner.",
      },
      {
        term: "Testing",
        distinction: "Try an update inside an isolated guest and restore its previous state if needed.",
        example: "A rollback also discards unsaved work in that guest.",
      },
      {
        term: "Consolidation",
        distinction: "Run several guest systems on one physical computer and reduce hardware purchases.",
        example: "A host fault can interrupt all the guests at once.",
      },
    ],
  },
  practice: {
    title: "Can the school rely on this test?",
    prompt: "An old library program runs inside a VM. Staff want to check loan rules and measure exact response times on the original computer. Is the VM suitable for both?",
    cues: [
      "Which outcome depends on program logic?",
      "What else is using the physical processor?",
    ],
    answer: "It can check whether loans are calculated correctly in the compatible guest. Exact timing may differ because the guest shares host resources and uses an extra layer of software. Measure timing on the original hardware.",
  },
  pitfalls: [
    "Name the layer that manages the physical device and the one that sees a virtual device.",
    "Explain how each benefit helps this user.",
    "Isolation can contain many guest faults. Host failures and shared resources can still affect all guests.",
  ],
  examMethod: [
    "Identify the user’s requirement.",
    "Describe how virtualisation meets it.",
    "Give one practical limitation and its consequence.",
  ],
  papers: [
    {
      source: "9618/32 M/J 2024 · Q9(b)",
      marks: "3 MARKS",
      prompt: "Explain the roles of the host and guest operating systems in a computer running a hosted VM.",
      cues: [
        { label: "Host", text: "Which OS controls the physical devices?" },
        { label: "Guest", text: "Which OS runs the old application?" },
      ],
      answer: ["The host OS manages physical resources and runs the VM software.", "The guest OS runs inside the VM and controls the virtual devices that its applications use."],
    },
    {
      source: "9618/31 M/J 2022 · Q6",
      marks: "6 MARKS",
      prompt: "A development team uses a VM to emulate a new computer system. Describe two benefits and one limitation for the team.",
      cues: [
        { label: "Benefits", text: "What can the team try without buying a machine?" },
        { label: "Limitation", text: "What can the VM fail to reproduce?" },
      ],
      answer: ["The team can test configurations without buying each machine.", "An isolated guest can be restarted after a crash while the team continues using the host.", "A new device may lack a virtual equivalent, so a test on the real hardware is still needed."],
    },
  ],
  exit: [
    "Which OS manages the physical SSD in the diagram?",
    "What does a guest OS control?",
    "Why might several VMs slow down together?",
  ],
  exitAnswers: [
    "The host OS.",
    "The VM’s virtual devices and the programs running inside that guest.",
    "They compete for finite processor time, memory or storage bandwidth.",
  ],
  retrieval: [
    "Can one host run two operating systems at once?",
    "Does a guest crash imply a host crash?",
    "Why check peripherals before migrating?",
  ],
  retrievalAnswers: [
    "Yes. In this model the host can run several VMs with different guest systems.",
    "Usually no. Isolation can keep the failure within that VM.",
    "The VM may not provide a virtual device or direct access that an old driver requires.",
  ],
  homework: {
    instructions: "Use examples from hosted virtual machines. Explain the effect of each advantage or drawback.",
    sections: [
      {
        code: "A",
        title: "Host and guest",
        subtitle: "Use the hosted VM model.",
        questions: [
          {
            marks: 2,
            prompt: "Describe a system virtual machine.",
            answer: ["Software on the host emulates computer hardware.", "A guest operating system runs in that environment."],
            source: "9618/32 O/N 2022 Q5, definition",
          },
          {
            marks: 3,
            prompt: "Explain the roles of the host and guest operating systems when running a VM.",
            answer: ["The host controls physical devices and runs the VM software.", "The guest runs inside the VM, controlling virtual devices and supporting applications."],
            source: "9618/32 M/J 2024 Q9(b)",
          },
          {
            marks: 5,
            prompt: "A guest saves a photo. Trace the request from the photo editor to the physical SSD. Explain why the guest can see a disk of a different size.",
            answer: ["The editor requests a save from the guest OS.", "The guest writes to a virtual disk.", "The VM maps that write to a host file.", "The host writes to the SSD.", "The virtual disk size is configured independently of the total SSD size."],
          },
        ],
      },
      {
        code: "B",
        title: "Decide when to use a VM",
        subtitle: "Link each point to an effect.",
        questions: [
          {
            marks: 4,
            prompt: "Outline two benefits and two limitations of using virtual machines.",
            answer: ["Two guest systems can share one computer, reducing purchases.", "An old OS can support a legacy app.", "Extra processing can slow the guest.", "Some specialist devices cannot be reproduced."],
            source: "9618/32 M/J 2024 Q9(a)",
          },
          {
            marks: 3,
            prompt: "A school tests an update in a VM. Explain how isolation and a saved copy help if the update fails.",
            answer: ["The failure is usually contained in the guest.", "The host can remain usable.", "Restoring the saved guest state rolls the test system back."],
          },
          {
            marks: 3,
            prompt: "Three busy VMs share one laptop. Explain a performance risk and suggest one practical change.",
            answer: ["The VMs compete for limited CPU time or RAM, so tasks may slow down.", "Stop an idle VM or provide additional suitable resources."],
          },
        ],
      },
      {
        code: "C",
        title: "A development decision",
        subtitle: "Judge the setup against the original goal.",
        questions: [
          {
            marks: 6,
            prompt: "A VM emulates a planned computer system. Describe two benefits and one limitation of this approach.",
            answer: ["Test different virtual hardware configurations without buying several machines.", "Run the required OS without replacing the host OS.", "A new physical device may lack an equivalent virtual device, so that part of the system still needs real hardware."],
            source: "9618/31 M/J 2022 Q6",
          },
          {
            marks: 4,
            prompt: "A team needs to check a program’s output and measure its exact speed on a new device. Explain whether a hosted VM is adequate for each task.",
            answer: ["Functional output can be checked if the guest accurately supports the program.", "Speed can be distorted by virtualisation overhead and shared resources.", "Confirm it on the new device."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "A school moves three services into separate VMs on one server. Does isolation remove all common risks?",
      answer: "No. A guest software failure may be isolated, but a power loss or physical storage failure on the host can stop all three services.",
    },
  },
  sourceSummary: "Syllabus 15.1 · Coursebook Chapter 18, pp.346–347 · Paper 3",
  sourceDetail: "Chapter 18, Figure 18.05, illustrates a hosted VM. The examples adapt 9618/32 M/J 2024 Q9 and 9618/31 M/J 2022 Q6. Other hypervisor arrangements are outside this diagram. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson13Client() {
  return <PaperThreeLesson spec={spec} />;
}
