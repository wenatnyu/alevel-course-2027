import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "23",
  chapter: "18",
  chapterTitle: "Artificial Intelligence",
  title: "Graphs, Dijkstra and A* search",
  tagline: "Trace two searches by hand. You are not required to write code for graph operations or searches.",
  syllabus: "18.1",
  textbook: "TEXTBOOK CH.22 · pp.397–403",
  objectives: [
    "Represent a problem with nodes, edges and weights.",
    "Trace Dijkstra’s algorithm and A* on the same graph.",
    "Distinguish the order of visits, the final path and its cost.",
  ],
  starter: {
    prompt: "A direct bus takes 18 minutes. Two buses take 5 and 7 minutes with no wait. Which route wins?",
    answer: "With no waiting time, the connection takes 12 minutes. The route with the fewest edges can take longer.",
  },
  conceptTitle: "What does a route planner need?",
  concepts: [
    { label: "Graph", text: "Each vertex (node) represents a place or state. An edge connects two nodes when a direct move is possible." },
    { label: "Weight", text: "A number on an edge gives its cost. Here, each road works in both directions and the weight is travel time in minutes." },
    { label: "Path", text: "A path follows edges from start to goal. Add the weights along it. AI search can compare possible paths to find the lowest total." },
    { label: "Actual cost g", text: "Add edge weights from the start. Keep the cheapest route found to each node so far. Dijkstra chooses the open node with the smallest g." },
    { label: "Heuristic h", text: "Estimate the remaining cost to the goal. A straight-line distance can estimate road distance. Use the same units as g and avoid overestimates." },
    { label: "Priority f", text: "A* chooses the open node with the smallest f = g + h. A good estimate can save work. Report the final route cost using edge weights alone." },
  ],
  model: {
    title: "A shorter route can appear later",
    code: "S–A 2, S–B 3, A–C 2, A–G 8, B–G 9, C–G 2",
    caption: "Undirected roads from S to G, with travel times on the edges.",
    note: "After reaching A, we can reach G in 2 + 8 = 10 minutes. Look at C. Can another connection improve that first estimate?",
  },
  worked: {
    title: "Trace Dijkstra from S to G",
    prompt: "Start with S = 0 and all others at ∞. Take the cheapest unvisited node. Record the predecessor for each improvement.",
    steps: [
      "Visit S. Record A = 2 and B = 3. Visit A next. Record C = 4 and G = 10.",
      "Visit B. Its route to G costs 3 + 9 = 12, so keep 10.",
      "Visit C. Try G again. Which node now comes before G?",
    ],
    answer: "C improves G to 4 + 2 = 6. Take G. Trace predecessors back to S, then reverse the list. S → A → C → G takes 6 minutes.",
  },
  practice: {
    title: "Choose the next node twice",
    prompt: "Two nodes are open. P has g = 4 and h = 6. Q has g = 6 and h = 2. Which would Dijkstra visit next? Which would A* visit? Explain each choice.",
    cues: ["Compare costs so far for Dijkstra.", "Add the estimate at each candidate for A*."],
    answer: "Dijkstra takes P because 4 < 6. A* takes Q because f(Q) = 6 + 2 = 8 is less than f(P) = 4 + 6 = 10.",
  },
  pitfalls: [
    "Initialise the start to 0 and other distances to ∞. Mark each visit and retain evidence of any replacement.",
    "Compare all open nodes. A tempting edge beside the last node may lead to a more expensive route.",
    "Finding a route to the goal is only a first estimate. With these graphs, stop when the goal is selected.",
  ],
  examMethod: [
    "Check directions and units. Use non-negative weights for Dijkstra.",
    "Record the predecessor every time a cost improves.",
    "Trace the route backwards. Reverse it and add its weights to check the final answer.",
  ],
  papers: [
    {
      source: "9618/33 O/N 2025 · Q8",
      marks: "5 MARKS",
      prompt: "Use Dijkstra from S. Show the updates and report the shortest distances to T, V, W, X, Y and Z.",
      cues: [
        { label: "First visit", text: "S starts at 0. T costs 6 and Y costs 22." },
        { label: "Revision", text: "Does going through W improve the cost of X?" },
      ],
      answer: ["Start at S = 0, all others ∞.", "Take T(6), V(10), W(13).", "W improves X from 19 to 18.", "X improves Y from 22 to 21 and gives Z = 28.", "Visit Y then Z.", "In order T, V, W, X, Y, Z the distances are 6, 10, 13, 18, 21, 28."],
    },
    {
      source: "9618/32 M/J 2023 · Q10(b)",
      marks: "5 MARKS",
      prompt: "Use A* from S to T. The row below gives h. Record g, h and f for each candidate, then give the path.",
      cues: [
        { label: "From S", text: "A has g = 5 and h = 8. Compare its f with B, C and D." },
        { label: "From G", text: "Check the route through F before settling T." },
      ],
      answer: ["S 0+12=12.", "A 5+8=13, B 6+7=13, C 5+7=12, D 4+11=15.", "C gives G 7+5=12.", "G gives T 14+0=14 and F 11+1=12.", "F improves T to 12+0=12.", "S → C → G → F → T costs 12."],
    },
  ],
  comparison: {
    title: "Same destination, different work",
    rows: [
      { term: "Dijkstra", distinction: "Rank by g. Stop at G for a single destination.", example: "In the demo, B costs 3 and C costs 4. Visit B first." },
      { term: "A*", distinction: "Rank by g + h, using an estimate to this goal.", example: "B scores 3 + 6 = 9. C scores 4 + 2 = 6. Visit C first." },
      { term: "Zero estimate", distinction: "When every h = 0, priority depends only on g.", example: "With the same tie rule, A* now visits nodes in Dijkstra’s order." },
    ],
  },
  exit: [
    "What does a road’s weight represent here?",
    "A cost drops from 12 to 9 via P. What changes?",
    "In the demo, why is B absent from the final route?",
  ],
  exitAnswers: [
    "Travel time in minutes along that road.",
    "Store 9 and set the predecessor to P.",
    "Dijkstra visits B but the cheapest route goes through A and C.",
  ],
  retrieval: [
    "How could a game represent moves as a graph?",
    "Which running total changes when a cheaper path to X is found?",
    "A goal has h = 0. Does first discovering it prove the route is optimal?",
  ],
  retrievalAnswers: [
    "Use nodes for positions and edges for legal moves. A weight could measure the time each move takes.",
    "The cost g decreases. For A*, f falls by the same amount because h at X stays fixed.",
    "No. In the demo the goal’s cost fell from 10 to 6 before it was selected.",
  ],
  homework: {
    instructions: "All edges work both ways. Show changes of cost and mark the nodes you visit.",
    sections: [
      {
        code: "A",
        title: "Represent and search",
        subtitle: "Work from the labelled graph.",
        questions: [
          {
            marks: 2,
            prompt: "Describe the structure of a graph for planning journeys.",
            answer: ["Nodes represent destinations.", "Edges join places with a direct connection and may carry a travel cost."],
            source: "9618/32 M/J 2025 Q6(a)",
          },
          {
            marks: 3,
            prompt: "Explain how a graph helps an AI system solve a route problem.",
            answer: ["It stores relationships between places.", "Route planning becomes a path search.", "An algorithm such as Dijkstra can use the edge costs to find a least-cost path."],
            source: "9618/32 M/J 2021 Q5(b)",
          },
          {
            marks: 5,
            prompt: "Use Dijkstra from S. Show your working and give the distances to A, B, C, D, E and F.",
            answer: ["S = 0, others ∞.", "Visit S, A(8), F(10), B(12), D(14), E(16), C(19).", "D improves E from 17 to 16.", "E gives C = 16 + 3 = 19, equal to the route via F.", "A to F in order are 8, 12, 19, 14, 16, 10."],
            source: "9618/32 O/N 2023 Q8",
          },
        ],
      },
      {
        code: "B",
        title: "Compare the priorities",
        subtitle: "Show both totals when comparing candidates.",
        questions: [
          {
            marks: 3,
            prompt: "State the shared purpose of A* and Dijkstra and explain how their priorities differ.",
            answer: ["Both seek a least-cost route between nodes.", "Dijkstra ranks nodes by cost so far.", "A* adds a heuristic estimate of the remaining cost to guide its choice."],
            source: "9618/33 M/J 2025 Q10(a–b)",
          },
          {
            marks: 4,
            prompt: "P has g = 5, h = 6. Q has g = 7, h = 2. Find both f values. Which node does each search take?",
            answer: ["P scores 11 and Q scores 9.", "Dijkstra takes P because 5 < 7.", "A* takes Q because 9 < 11."],
          },
          {
            marks: 3,
            prompt: "R costs 12 via P. Q costs 7 and Q–R costs 2. State the new cost, predecessor and f if h(R) = 3.",
            answer: ["7 + 2 = 9 improves 12.", "Record Q as predecessor. f(R) = 9 + 3 = 12."],
          },
        ],
      },
      {
        code: "C",
        title: "From base to six towns",
        subtitle: "Use the same map for all three parts.",
        questions: [
          {
            marks: 5,
            lines: 8,
            prompt: "Starting at base S, use Dijkstra to calculate the minimum cost to towns 1–6. Show your working.",
            answer: ["Set S = 0 and the rest to ∞.", "S gives 1 = 4, 2 = 5, 3 = 2.", "Town 3 improves 1 to 3 and gives 5 = 3.", "Town 1 offers 4 at 10.", "Town 5 improves 4 to 9 and gives 6 = 8.", "Town 2 offers 6 at 13, so keep 8.", "Final costs in town order are 3, 5, 2, 9, 3, 8."],
            source: "9618/32 M/J 2021 Q5(a)",
          },
          {
            marks: 2,
            prompt: "Give the cheapest path to town 4 and check its total cost.",
            answer: ["S → 3 → 5 → 4.", "The cost is 2 + 1 + 6 = 9."],
          },
          {
            marks: 3,
            prompt: "For an A* search to town 4, h(1) = 7, h(2) = 8 and h(3) = 6. Calculate f for all three neighbours of S. Which comes first?",
            answer: ["Town 1 scores 4 + 7 = 11.", "Town 2 scores 5 + 8 = 13.", "Town 3 scores 2 + 6 = 8 and comes first."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "What happens if the road between towns 3 and 5 closes? Find a new cheapest route to town 4.",
      answer: ["S → 3 → 1 → 4 costs 2 + 1 + 7 = 10.", "Via town 2 then 5 costs 5 + 3 + 6 = 14."],
    },
  },
  sourceSummary: "Syllabus 18.1 · Coursebook Chapter 22, pp.397–403 · Paper 3",
  sourceDetail: "Coursebook Figures 22.01–22.03 and Table 22.01 motivate the classroom graph. The four exam graphs preserve the original edge weights. S denotes the starting point and T denotes End in the A* question. The syllabus requires hand traces. Candidates are not required to write code to set up, access or search a graph. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson23Client() {
  return <PaperThreeLesson spec={spec} />;
}
