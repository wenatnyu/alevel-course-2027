import { PaperThreeLesson, type PaperThreeLessonSpec } from "../../_components/paper-three-lesson";

const spec = {
  lessonNumber: "22",
  chapter: "17",
  chapterTitle: "Security",
  title: "Quantum cryptography, TLS and certificates",
  syllabus: "17.1",
  textbook: "TEXTBOOK CH.21 · pp.389–395",
  tagline: "Follow a school results page from a certificate request to a protected login.",
  objectives: [
    "Explain how a certificate links an identity to a public key and supports signature verification.",
    "Explain how SSL/TLS protects client–server communication and choose appropriate uses.",
    "Weigh a benefit of quantum key distribution against practical limitations.",
  ],
  starter: {
    prompt: "Your browser receives a public key. How can it tell whether that key belongs to the school?",
    answer: "Check a trusted certificate linking the school’s domain to the key. The server also proves that it holds the matching private key during the handshake.",
  },
  conceptTitle: "What does a browser check before login?",
  concepts: [
    { label: "Digital certificate", text: "A signed electronic document links an identity, such as a website name, to a public key. It has a validity period." },
    { label: "Certificate authority", text: "A CA checks the applicant’s claim, such as control of a domain. It signs the certificate using the CA’s private key." },
    { label: "SSL and TLS", text: "Transport Layer Security replaced Secure Sockets Layer. TLS authenticates the server and protects confidentiality and integrity in transit." },
    { label: "Quantum cryptography", text: "In quantum key distribution (QKD), two parties use quantum states, such as the polarisation of photons, to establish shared secret bits." },
    { label: "Disturbance", text: "Measurement can disturb those states. The parties compare a sample over an authenticated channel. Too many differences mean they discard this attempt." },
    { label: "Practical limits", text: "Specialised equipment is costly. Signal loss limits distance. Ordinary noise can also raise the error rate, so errors alone cannot identify the cause." },
  ],
  model: {
    title: "How the school gets its certificate",
    caption: "A school requests a certificate and proves control of its domain. The certificate authority signs a document linking that domain to the school’s public key.",
    code: "School → CA → School",
    note: "The school first generates a key pair and keeps the private key. Readers can use the public key in the certificate to verify a school signature. The CA signs the certificate, while the school signs its own messages.",
  },
  worked: {
    title: "From a site address to a protected login",
    prompt: "A browser opens a new HTTPS connection to results.example. When can the student safely send a password over this connection?",
    steps: [
      "The handshake protocol lets the browser and server agree on settings and establish shared key material.",
      "The server presents its certificate and proves possession of the matching private key.",
      "The browser checks the trusted issuer chain, site name, dates and handshake signature.",
    ],
    answer: "After the checks and handshake succeed, both sides use derived symmetric session keys. The record protocol encrypts and checks the integrity of the login data in transit.",
  },
  practice: {
    title: "Would quantum key distribution help?",
    prompt: "A lab has a dedicated optical link to a nearby office. It wants to detect interference while establishing keys. Explain one benefit of QKD, one cost and what to do if the sample error rate is too high.",
    cues: ["What happens when a photon is measured?", "Which extra equipment is needed?", "Should the parties use a doubtful key?"],
    answer: "Measurement can disturb photon states, producing detectable differences in a sample. The link needs costly transmitters and detectors. Reject the affected key material and investigate the link. Noise can also cause errors.",
  },
  comparison: {
    title: "Which part protects what?",
    rows: [
      { term: "Certificate", distinction: "Binds a public key to an identity.", example: "The key belongs to results.example." },
      { term: "Signature", distinction: "Binds the signed content to a signing key.", example: "The browser verifies the server’s handshake signature." },
      { term: "TLS", distinction: "Protects application data as it travels.", example: "A student submits a password and receives a grade." },
      { term: "QKD", distinction: "Establishes key material using a quantum channel.", example: "Two labs share secret bits for later encryption." },
    ],
  },
  pitfalls: [
    "Keep the two signers separate. The CA signs a certificate. The server signs handshake data with its own private key.",
    "Explain the checks, then explain how the session keys protect application data.",
    "For QKD, describe the physical effect and the decision it supports. Avoid promises of perfect security.",
  ],
  examMethod: [
    "For a four-mark explanation, connect the client request, server certificate, validation and session keys.",
    "For an application, name a situation and the data that need protection.",
  ],
  papers: [
    {
      source: "9618/33 M/J 2025 Q7", marks: "4 MARKS",
      prompt: "A client is starting a new connection with a server. Explain how SSL/TLS is used to establish a secure session.",
      cues: [{ label: "Identity", text: "What does the server present and what does the client check?" }, { label: "Protection", text: "What do the two endpoints use after the handshake?" }],
      answer: ["The client starts a handshake.", "The server sends its certificate.", "The client validates the certificate, obtains the server’s public key and verifies the server’s proof.", "Both sides agree on algorithms and derive symmetric session keys for protected communication."],
    },
    {
      source: "9618/31 M/J 2023 Q9(b)", marks: "4 MARKS",
      prompt: "A research group is considering quantum cryptography for key distribution. Identify two benefits and two drawbacks.",
      cues: [{ label: "Two benefits", text: "Consider the basis of the protection and the effect of measurement." }, { label: "Two drawbacks", text: "Consider the equipment and the link distance." }],
      answer: ["Quantum properties provide a physical basis for establishing secret key material.", "Disturbance can reveal possible eavesdropping.", "Special equipment is expensive, and signal loss restricts the practical range."],
    },
  ],
  exit: ["Whose private key signs a website certificate?", "What protects a password during a TLS session?", "What do two QKD parties do if too many sample bits disagree?"],
  exitAnswers: ["The issuing CA’s private key.", "The record protocol protects it with symmetric session keys.", "Reject that attempt and discard the candidate key material."],
  retrieval: ["What if a valid certificate names a different site?", "Why can a public certificate accompany a signed report?", "Do all TLS websites require a quantum channel?"],
  retrievalAnswers: ["Stop. The name must match the requested site.", "It supplies the signer’s public key for verification. The signing key remains private.", "No. A normal TLS connection can establish keys without QKD hardware."],
  homework: {
    instructions: "Assume a new certificate-based TLS connection. Name the party responsible for each step.",
    sections: [
      { code: "A", title: "Certificates and signatures", subtitle: "Identify the signer", questions: [
        { prompt: "State two items normally found in a website’s digital certificate.", source: "9618/31 O/N 2025 Q5(a)", marks: 2, answer: ["The domain name and the website’s public key.", "Validity dates, the issuer and the issuer’s signature are also suitable."] },
        { prompt: "Explain how a company obtains a certificate for its website.", source: "9618/33 O/N 2025 Q9", marks: 4, answer: ["The company creates a key pair, keeps its private key and requests a certificate from a CA.", "It supplies its public key and evidence of control of its domain.", "The CA checks the claim and issues a signed certificate containing the public key."] },
        { prompt: "A school sends a signed report with its certificate. Explain how a parent can verify the signature and detect an altered report.", source: "9618/32 M/J 2022 Q7(b)(ii)", marks: 4, answer: ["Validate the certificate and obtain the school’s public key.", "Compute a digest of the received report with the agreed hash function.", "Verify the signature against that digest with the school’s public key.", "An altered report will fail this check."] },
      ] },
      { code: "B", title: "Secure communication", subtitle: "Link each mechanism to its purpose", questions: [
        { prompt: "Name the two main TLS protocols and state the job of each.", source: "9618/32 M/J 2025 Q10", marks: 4, answer: ["The handshake protocol authenticates the server and establishes keys and settings.", "The record protocol uses those keys to encrypt and authenticate the application data."] },
        { prompt: "Give two different situations where SSL/TLS is appropriate.", source: "9618/31 M/J 2025 Q9(b)", marks: 2, answer: ["Submitting a password to a login service.", "Retrieving a confidential medical report from a portal."] },
        { prompt: "For the exchange of a secret key, state two possible benefits and two practical drawbacks of quantum cryptography.", source: "9618/31 M/J 2022 Q8(b)(i)–(ii)", marks: 4, answer: ["Quantum states allow the parties to establish fresh secret bits.", "Measurement can disturb the states and reveal possible interception.", "Dedicated optical equipment is costly, and signal loss limits the usable distance."] },
      ] },
      { code: "C", title: "Chapter review", subtitle: "Optional practice", questions: [
        { prompt: "Explain why a trusted digital certificate is useful when checking a digital signature.", source: "9618/31 O/N 2025 Q5(b)", marks: 3, answer: ["The certificate supplies a public key linked to the claimed signer by a trusted authority.", "The recipient uses it to check the signature made with the corresponding private key.", "A successful check provides evidence of origin and integrity."] },
        { prompt: "Describe two functions of SSL/TLS.", source: "9618/31 M/J 2025 Q9(a)", marks: 2, answer: ["TLS can authenticate the server and encrypt transmitted data for confidentiality.", "Integrity protection is also valid."] },
        { prompt: "A results service has a certificate for sport.example, but the browser requested results.example. Explain what the browser should do and why a successful TLS handshake alone cannot guarantee that a grade is correct.", marks: 5, answer: ["Compare the requested name with the names on the certificate.", "They differ.", "Stop before sending credentials because the intended server has not been authenticated.", "Even a valid secure channel protects a grade in transit.", "An earlier data entry error can still reach the student unchanged."] },
      ] },
    ],
    challenge: { prompt: "A QKD link reports too many differing bits. Does this prove that someone observed the channel? Explain the safe response.", answer: ["No. Disturbance can also result from noise or equipment faults.", "Discard this candidate key material and check the link before trying again."] },
  },
  sourceSummary: "Syllabus 17.1 · Coursebook Chapter 21, pp. 389–395 · Paper 3",
  sourceDetail: "Figures 21.02–21.04 cover signatures and certificates. Sections 21.05–21.06 introduce SSL/TLS and quantum cryptography. SSL is the historical name used alongside TLS in exam questions. The lesson models a new certificate-based TLS connection. The example does not assume a particular key exchange. Numbered tasks adapt Paper 3. Other tasks are classroom examples.",
} satisfies PaperThreeLessonSpec;

export default function A2Lesson22Client() {
  return <PaperThreeLesson spec={spec} />;
}
