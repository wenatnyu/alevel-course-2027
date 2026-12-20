import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "24",
  chapter: "18",
  chapterTitle: "Artificial Intelligence",
  title: "Machine learning, neural networks and back propagation",
  tagline: "Machine learning improves performance on a task by learning patterns from data or experience.",
  syllabus: "18.1",
  textbook: "TEXTBOOK CH.22 · pp.403–408",
  objectives: [
    "Choose supervised, unsupervised or reinforcement learning from the feedback available.",
    "Use regression to predict a numerical value and explain how an artificial neural network processes inputs.",
    "Explain how back propagation guides learning and when deep learning is useful.",
  ],
  starter: {
    prompt: "How could past trips help a courier predict the next delivery time?",
    answer: "Machine learning uses examples or feedback to improve at a task. The model can learn how trip times vary with distance even when exact rules are hard to write.",
  },
  conceptTitle: "Machine learning improves with experience",
  concepts: [
    { label: "Supervised", text: "Learn from labelled examples. Each trip includes a target such as actual minutes. Use the learned relationship to predict an unseen result." },
    { label: "Unsupervised", text: "Find structure in unlabelled data. Group trips with similar distances and traffic levels without supplying the correct groups." },
    { label: "Reinforcement", text: "An agent tries actions in an environment. Rewards and penalties help it learn a policy that increases long-term reward, such as choosing better routes." },
    { label: "Output error", text: "Run a labelled example forward. Compare the network’s prediction with its target. A loss function measures how far the prediction misses." },
    { label: "Back propagation", text: "Work backwards through the layers to find how each weight affects the loss. Use that information to adjust weights and repeat training." },
    { label: "Deep learning", text: "This branch of machine learning uses many hidden layers to learn complex features. A camera system might learn edges, then shapes, then whole vehicles." },
  ],
  model: {
    title: "How does a neural network predict a time?",
    code: "Distance d, traffic t and rain r → two hidden neurons → estimated minutes",
    caption: "A feed-forward neural network takes three inputs, combines them in one hidden layer and produces one numerical output.",
    note: "Distance d, traffic t and rain r enter the input layer. Each connection carries a weight. Hidden neurons combine signals. The output ŷ is the predicted time.",
  },
  worked: {
    title: "Why could two 4 km trips take different times?",
    prompt: "Trip A takes 12 minutes in light traffic. Trip B takes 21 minutes in heavy traffic. A network that sees only distance gives both trips the same prediction. How could it learn the difference?",
    steps: [
      "Give the input layer a second feature, traffic level.",
      "Hidden neurons combine the inputs using different weights.",
      "Compare each output with the recorded time. Which connections could change during training?",
    ],
    answer: "The network can adjust weights on the paths from traffic level to the output. It can then predict a longer time in heavy traffic even when the distance stays the same.",
  },
  practice: {
    title: "One company, three learning tasks",
    prompt: "A courier wants to predict minutes from completed trips, discover groups of similar neighbourhoods, and train a robot to deliver parcels using rewards. Which learning approach fits each task and why?",
    cues: ["Which records contain a known target?", "Which task involves choosing an action and receiving feedback?"],
    answer: "Use supervised regression for times because each trip has a numerical target. Use unsupervised clustering for neighbourhoods without group labels. Use reinforcement learning for the robot because its actions earn rewards or penalties.",
  },
  pitfalls: [
    "State what feedback the learner receives. An input feature such as distance is different from the target time.",
    "Distinguish the forward prediction, the backward calculation of error gradients and the weight update.",
    "Explain what the method offers. For example, several hidden layers can combine simple features into complex ones.",
  ],
  examMethod: [
    "Name the input and the desired result.",
    "Link the type of data or feedback to the learning process.",
    "Explain how training changes the model and how to check it on new cases.",
  ],
  papers: [
    {
      source: "9618/32 O/N 2025 · Q9(b)",
      marks: "4 MARKS",
      prompt: "A network predicts 18 minutes for a trip that took 23. Describe how back propagation of errors helps the network learn.",
      cues: [
        { label: "Output", text: "Compare the prediction with the target. Which way did it miss?" },
        { label: "Hidden layers", text: "Explain how the result guides a change to the connections." },
      ],
      answer: ["The prediction is 5 minutes low.", "Calculate the loss and work back through the layers to find its gradient for each weight.", "Adjust weights to reduce the loss.", "Repeat on training examples and check whether predictions improve."],
    },
    {
      source: "9618/31 O/N 2025 · Q7(b)",
      marks: "5 MARKS",
      prompt: "Describe deep learning. Use a traffic camera to illustrate why a deep model can recognise a vehicle.",
      cues: [
        { label: "Structure", text: "Place the hidden layers between the input and output." },
        { label: "Learning", text: "What might early and later layers learn from images?" },
      ],
      answer: ["Deep learning is a branch of machine learning.", "It uses neural networks with many interconnected hidden layers.", "Image pixels enter the input layer.", "Hidden layers learn features from edges to vehicle shapes.", "The output predicts a class.", "During training, back propagation guides changes to weights."],
    },
  ],
  comparison: {
    title: "What should the model produce?",
    rows: [
      { term: "Regression", distinction: "Fit a function to paired data and predict a number.", example: "Estimate a trip time of 23 minutes." },
      { term: "Classification", distinction: "Predict one of the target categories seen during training.", example: "Predict whether a delivery will be late or on time." },
      { term: "Clustering", distinction: "Discover groups by similarity without target labels.", example: "Find trips with similar timing and distance patterns." },
      { term: "Reinforcement", distinction: "Learn which action to take in each situation to maximise long-term reward.", example: "Choose a turn at each junction to earn a delivery reward." },
    ],
  },
  exit: [
    "Which learning category uses unlabelled trips to find groups?",
    "Why use regression to estimate delivery time?",
    "What does back propagation tell us?",
  ],
  exitAnswers: [
    "Unsupervised learning. The groups emerge from similarities in the data.",
    "Time is numerical. A fitted relationship can estimate it for a new trip.",
    "How sensitive the loss is to each parameter. This guides weight updates.",
  ],
  retrieval: [
    "How can an artificial neural network be represented as a graph?",
    "Could a deep network use supervised learning?",
    "A robot earns +10 for a delivery and −1 per move. Why might a shorter route help?",
  ],
  retrievalAnswers: [
    "Nodes represent neurons and directed edges represent weighted connections.",
    "Yes. Depth describes the layers. Supervision describes the use of labelled targets.",
    "For the same successful delivery, fewer moves mean fewer penalties and a larger total reward.",
  ],
  homework: {
    instructions: "Link each learning method to its input, feedback and intended output.",
    sections: [
      {
        code: "A",
        title: "Choose a learning method",
        subtitle: "Name the evidence available to the system.",
        questions: [
          {
            marks: 4,
            prompt: "Explain how supervised and unsupervised learning differ. Use data about past trips in your answer.",
            answer: ["Supervised learning uses labelled examples with known outputs, such as recorded trip times.", "The model learns to predict the output for new inputs.", "Unsupervised learning uses unlabelled records.", "It discovers similarities or clusters without known group assignments."],
            source: "9618/32 M/J 2025 Q6(b)",
          },
          {
            marks: 3,
            prompt: "Explain reinforcement learning using a delivery robot as the agent.",
            answer: ["The agent tries actions in its environment.", "For example, it earns a reward for reaching an address and a penalty for a wrong turn.", "It uses feedback over repeated trials to improve its policy and maximise future reward."],
            source: "9618/32 M/J 2024 Q11",
          },
          {
            marks: 3,
            prompt: "A regression model predicts minutes as 5 + 3d for distance d in km. Explain why regression fits this task, calculate the estimate at 4 km and compare it with an actual time of 20 minutes.",
            answer: ["The target is numerical.", "The estimate is 5 + 3 × 4 = 17 minutes.", "It is 3 minutes below the actual time."],
          },
        ],
      },
      {
        code: "B",
        title: "Explain a neural network",
        subtitle: "Trace the information through the layers.",
        questions: [
          {
            marks: 4,
            prompt: "Explain how artificial neural networks support deep learning when recognising traffic signs.",
            answer: ["An ANN has interconnected neurons arranged in layers.", "Several hidden layers extract increasingly complex features, such as edges then shapes.", "Training adjusts the connection weights.", "The output layer uses the learned features to predict a sign class."],
            source: "9618/31 M/J 2025 Q10(b)",
          },
          {
            marks: 3,
            prompt: "Explain how a graph can represent a neural network. Include the meaning of a node, an edge and its weight.",
            answer: ["A node represents a neuron.", "A directed edge connects two neurons and shows the direction of information flow.", "Its weight determines how strongly that input affects the next neuron."],
            source: "9618/31 M/J 2021 Q5(b)",
          },
          {
            marks: 3,
            prompt: "A network predicts 22 minutes for a 16-minute trip. Explain how the error can guide training.",
            answer: ["It overestimates by 6 minutes.", "Work backwards to calculate how the loss depends on each weight.", "Use the gradients to adjust weights to reduce the loss."],
          },
        ],
      },
      {
        code: "C",
        title: "Check understanding",
        subtitle: "Use a different context.",
        questions: [
          {
            marks: 3,
            prompt: "A shop records baskets of products without labelling customer types. Explain how unsupervised learning could use these records.",
            answer: ["Use the unlabelled baskets as input.", "Compare common product combinations or other similarities.", "A clustering algorithm discovers groups of similar baskets without predefined customer types."],
            source: "9618/33 M/J 2025 Q10(c)",
          },
          {
            marks: 4,
            prompt: "Match each description to supervised, unsupervised, reinforcement or deep learning. Use each once. A learns from input–target pairs. B learns by reward. C finds unlabelled groups. D uses many hidden layers.",
            answer: ["A supervised.", "B reinforcement.", "C unsupervised.", "D deep learning.", "A deep model can also be trained with labels or rewards."],
            source: "9618/31 M/J 2023 Q2(a)",
          },
          {
            marks: 3,
            prompt: "A shop predicts sales from advertising spend. Describe how historical data can be used for regression and how the model could be checked.",
            answer: ["Collect paired spending and sales data.", "Fit a function that keeps predicted sales close to observed sales.", "Test it by comparing predictions against actual sales from a separate set of weeks."],
          },
        ],
      },
    ],
    challenge: {
      prompt: "Beyond the syllabus · A neuron has inputs 2 and 3 with weights 4 and −2. Add a bias of −3. If the sum is negative, output 0. Otherwise output the sum. Find the sum and output.",
      answer: ["The weighted inputs are 8 and −6.", "Adding the bias gives 8 − 6 − 3 = −1.", "The output is 0."],
    },
  },
  sourceSummary: "Syllabus 18.1 · Coursebook Chapter 22, pp.403–408 · Paper 3",
  sourceDetail: "Sections 22.03–22.04 cover the learning categories, regression and neural networks. Figures 22.04 and 22.06 inform the demonstrations. The delivery data illustrate regression. The squared-error calculation and optional neuron arithmetic go beyond the named syllabus outcomes. Unattributed exercises are original classroom tasks.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson24Client() {
  return <PaperThreeLesson spec={spec} />;
}
