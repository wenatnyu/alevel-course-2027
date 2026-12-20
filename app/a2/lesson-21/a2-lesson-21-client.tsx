import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "21",
  chapter: "17",
  chapterTitle: "Security",
  title: "Symmetric and asymmetric cryptography",
  syllabus: "17.1",
  textbook: "TEXTBOOK CH.21 · pp.387–392",
  tagline: "Ava sends one student a result and publishes a timetable for everyone.",
  objectives: [
    "Distinguish plaintext from ciphertext and explain how keys are used.",
    "Identify the key owner and operation for a private message or a verified notice.",
    "Compare symmetric and asymmetric methods and justify each choice.",
  ],
  starter: {
    prompt: "Ava sends Ben a private result. She also posts a public notice. What must each message protect?",
    answer: "Only Ben should read the result. Anyone can read the notice, but readers need evidence that Ava issued it and the text has stayed the same.",
  },
  conceptTitle: "What changes when we encrypt a message?",
  concepts: [
    { label: "Encryption", text: "An algorithm uses a key to turn readable plaintext into ciphertext. Decryption with the correct key recovers the plaintext." },
    { label: "Symmetric", text: "Both parties hold the same secret key for encryption and decryption. They need a safe way to share it." },
    { label: "Asymmetric", text: "A matched pair has a public key that others may obtain and a private key that only the owner should hold." },
    { label: "Authenticity", text: "Ben wants evidence of who issued the notice. He needs a reliable link between Ava and her public key." },
    { label: "Integrity", text: "Even changing “Room 5” to “Room 6” must be detectable. A hash function produces a short digest of the message." },
    { label: "Digital signature", text: "Ava signs the digest with her private key. Ben verifies the signature against the received message using Ava’s public key." },
  ],
  model: {
    title: "A message that only Ben can read",
    code: "Ava → ciphertext → Ben",
    caption: "Ava encrypts Room 5 using Ben’s public key. Ben uses his own private key to recover Room 5.",
    note: "Ben makes his public key available first. Ava checks that it belongs to Ben. The message can then travel across a public network. Ben keeps his private key to himself.",
  },
  worked: {
    title: "Now Ben sends a private reply",
    prompt: "Ben replies with his candidate number. He already has his own key pair. Can he just reuse the two keys in the last diagram?",
    steps: [
      "Identify the person who must read the reply.",
      "Choose that person’s public key for Ben.",
      "Name the matching key used at the other end.",
    ],
    answer: "Ava must read the reply. Ben encrypts with Ava’s public key. Only Ava should have the matching private key, so she can decrypt it.",
  },
  comparison: {
    title: "Which problem does each method solve?",
    rows: [
      { term: "Shared key", distinction: "One secret must reach both endpoints securely.", example: "Encrypt a large results file efficiently." },
      { term: "Public-key encryption", distinction: "The recipient can publish the encryption key.", example: "Anyone can send a private submission to the office." },
      { term: "Signature", distinction: "The sender keeps the signing key private.", example: "Everyone can check the published timetable." },
      { term: "Both goals", distinction: "Choose a signature and encryption for separate reasons.", example: "Send a confidential, signed report to a parent." },
    ],
  },
  practice: {
    title: "A valid signature on a public notice",
    prompt: "Ava signs “Exam at 9”. Ben receives “Exam at 10” with the original signature. How does Ben check it? Could a reader see the time without a key?",
    cues: ["Which person made the signature?", "Which version of the message can Ben hash?", "Was the notice encrypted?"],
    answer: "Ben hashes the received notice and checks the signature using Ava’s trusted public key. The changed text fails verification. Anyone can read the notice because signing alone leaves the text visible.",
  },
  pitfalls: [
    "For confidentiality, name the recipient's public key for encryption and the recipient's private key for decryption.",
    "For verification, name the sender's private key for signing and the sender's public key for checking.",
    "Say how the reader knows whose public key it is. A trusted certificate can supply this link.",
  ],
  examMethod: [
    "Write the names of both people and underline the intended reader or the claimed author.",
    "Give an operation, a key owner and a key type for each step. Finish with the property achieved.",
  ],
  papers: [
    {
      source: "9618/32 M/J 2024 Q4", marks: "4 MARKS",
      prompt: "A customer, Fred, sends a confidential form to Sheila. Explain the steps that let Fred send it using asymmetric encryption.",
      cues: [{ label: "Before sending", text: "Who creates the pair? Which key can Fred obtain?" }, { label: "At each end", text: "Name the data and the key used in each operation." }],
      answer: ["Sheila generates a key pair and keeps her private key.", "Fred obtains Sheila’s public key, uses it to encrypt the form and sends the ciphertext.", "Sheila decrypts it with her private key."],
    },
    {
      source: "9618/32 M/J 2023 Q5(b)", marks: "3 MARKS",
      prompt: "Compare symmetric and asymmetric cryptography. Address the keys, what the parties must share and the speed of processing a large file.",
      cues: [{ label: "Compare directly", text: "Use one comparison for each point." }, { label: "Cost", text: "Which operation is usually more efficient for bulk data?" }],
      answer: ["Symmetric encryption uses one secret key for both operations.", "Asymmetric encryption uses a pair.", "The shared secret must reach both parties safely, while only the public key is distributed in the paired method.", "Symmetric encryption is usually faster for bulk data."],
    },
  ],
  exit: ["Who decrypts a private message to Ava, and with what?", "What does a verified signature tell Ben?", "Why might a shared key be awkward for two strangers?"],
  exitAnswers: ["Ava uses her private key.", "The matching signing key was used and the message has stayed intact, assuming a trusted public key.", "They first need to establish a secret without disclosing it to others."],
  retrieval: ["Can Ben infer the sender from a message encrypted with his public key?", "Why is a digest alone insufficient to prove authorship?", "Ava signs and encrypts a report for Ben. Name the two keys Ben uses."],
  retrievalAnswers: ["No. Many senders can obtain Ben’s public key.", "Anyone can compute a digest. A signature ties it to the holder of a private key.", "Ben decrypts with his private key and verifies with Ava’s public key."],
  homework: {
    instructions: "For each key, give its owner, its type and the operation. Assume that public keys have been checked.",
    sections: [
      { code: "A", title: "Keys and data", subtitle: "Use the exact terms", questions: [
        { prompt: "A school encrypts a note. Define plaintext, ciphertext and decryption.", marks: 3, answer: ["Plaintext is the original readable data.", "Ciphertext is its encrypted form.", "Decryption uses the correct key and algorithm to recover the plaintext."] },
        { prompt: "In a public-key system, what is a private key?", source: "9618/31 O/N 2022 Q6(a)", marks: 2, answer: ["The owner keeps it secret.", "It belongs to a matched pair with a public key.", "For confidentiality it decrypts data encrypted with that public key."] },
        { prompt: "Name one other type of cryptography besides asymmetric encryption. Explain how an organisation uses its key pair to receive a confidential message.", source: "9618/32 O/N 2025 Q7(a)–(b)", marks: 5, answer: ["Symmetric cryptography.", "The organisation keeps its private key secret and makes its public key available.", "The sender obtains that key and encrypts the plaintext with it.", "The organisation decrypts the received ciphertext with its private key."] },
      ] },
      { code: "B", title: "Protect a message", subtitle: "Separate the goals", questions: [
        { prompt: "Compare symmetric and asymmetric encryption in terms of key count and which keys can be shared.", source: "9618/32 O/N 2022 Q6(a)", marks: 2, answer: ["One secret key is shared securely by both parties in symmetric encryption.", "An asymmetric pair has two keys, of which only the public one is distributed."] },
        { prompt: "Explain how Ava produces a digital signature for her notice before sending it.", source: "9618/32 M/J 2022 Q7(b)(i)", marks: 3, answer: ["Ava applies the agreed hash function to the notice to obtain a message digest.", "She signs this digest using her private key."] },
        { prompt: "Ben receives a signed notice. Describe how he checks it and explain why the same signature does not keep the notice private.", marks: 5, answer: ["Obtain Ava’s authenticated public key.", "Hash the received notice.", "Use the public key to verify the signature against that digest.", "A successful check indicates the signed content is intact.", "The notice is still readable because only a signature was added."] },
      ] },
      { code: "C", title: "Apply the ideas", subtitle: "Optional practice", questions: [
        { prompt: "Give two purposes of using cryptography to protect a message.", source: "9618/31 M/J 2022 Q8(a)(i)", marks: 2, answer: ["Confidentiality limits who can read it.", "Authenticity provides evidence of the sender’s identity.", "Integrity is also valid."] },
        { prompt: "Explain why a school may use symmetric encryption for a large archive. Include a key-management problem.", marks: 3, answer: ["Symmetric encryption processes large volumes efficiently.", "The same secret key decrypts the archive.", "The school must distribute that key securely to authorised readers."] },
        { prompt: "A headteacher signs a letter, then encrypts the letter and signature together for Maya. Give the four key operations and explain why signing is useful even when the letter is private.", marks: 5, answer: ["The headteacher signs with the headteacher’s private key and encrypts for Maya with her public key.", "Maya decrypts with her private key and verifies with the headteacher’s public key.", "Anyone can encrypt for Maya, so confidentiality alone does not identify the sender."] },
      ] },
    ],
    challenge: { prompt: "Ava shares a secret key with Ben. Can Ben prove to a third party that only Ava could have encrypted a particular message? Explain.", answer: ["No. Ben also has the secret key and can encrypt a message with it.", "A personal signing key kept by Ava can provide evidence specific to Ava."] },
  },
  sourceSummary: "Syllabus 17.1 · Coursebook Chapter 21, pp. 387–392 · Paper 3",
  sourceDetail: "Figures 21.01–21.03 show the message and digest flows. The coursebook models signing as encrypting a digest. Here sign and verify describe the two operations across signature schemes. Algorithm internals on pp. 391–392 are extra reading. Numbered references identify adapted Paper 3 questions. Other tasks are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson21Client() {
  return <PaperThreeLesson spec={spec} />;
}
