import { useState } from "react";
import "./ch17-labs.css";

export function Chapter17Figure({ lesson }: { lesson: string }) {
  if (lesson === "21") return (
    <table className="key17-table">
      <thead><tr><th scope="col">Ava sends</th><th scope="col">In transit</th><th scope="col">Ben reads</th></tr></thead>
      <tbody>
        <tr><td>Room 5</td><td className="key17-secret">Ciphertext</td><td>Room 5</td></tr>
        <tr><td>Encrypt →</td><td>Send →</td><td>Decrypt</td></tr>
        <tr><td>Ben’s public key</td><td>No key sent with the text</td><td>Ben’s private key</td></tr>
      </tbody>
    </table>
  );
  return (
    <dl className="key17-flow">
      <div><dt>1 · School → CA</dt><dd>“We control results.example. Here is our public key.”</dd></div>
      <div><dt>2 · CA checks</dt><dd>The school proves it controls the domain.</dd></div>
      <div><dt>3 · CA → School</dt><dd>A signed certificate links the domain to the public key.</dd></div>
    </dl>
  );
}

function KeyChoice() {
  const [sending, setSending] = useState(true);
  const [sign, setSign] = useState(false);
  const [choice, setChoice] = useState<string | null>(null);
  const [from, to] = sending ? ["Ava", "Ben"] : ["Ben", "Ava"];
  const owner = sign ? from : to;
  const key = owner + (sign ? "’s private key" : "’s public key");
  const correct = choice === key;
  const explanation = sign
    ? `${from} signs with ${from}’s private key. Anyone with ${from}’s trusted public key can verify the notice. The text is still public.`
    : `${from} encrypts with ${to}’s public key. Only ${to} should hold the private key that can decrypt this message.`;
  return <>
    <h2>Whose key does {from} need?</h2>
    <div className="key17-actions" role="group" aria-label="Message purpose">
      <button type="button" aria-pressed={!sign} onClick={() => { setSign(false); setChoice(null); }}>Private message</button>
      <button type="button" aria-pressed={sign} onClick={() => { setSign(true); setChoice(null); }}>Signed notice</button>
      <button type="button" onClick={() => { setSending(!sending); setChoice(null); }}>Swap roles ⇄</button>
    </div>
    <p>{sign ? `${from} posts “Exam at 9”. ${to} needs to check the author and the text. Which key signs it?` :
      `${from} sends a result that only ${to} should read. Which key encrypts it?`}</p>
    <div className="key17-split">
      <div className="key17-choices" role="group" aria-label="Choose a key">
        {["Ava’s public key", "Ava’s private key", "Ben’s public key", "Ben’s private key"].map(option =>
          <button type="button" key={option} aria-pressed={choice === option}
            onClick={() => setChoice(option)}>{option}</button>)}
      </div>
      <div aria-live="polite">
        {!choice ? "Decide who must be able to carry out the next step." : correct ?
          <p><strong>Correct. </strong>{explanation}</p> :
          <p><strong>Try again. </strong>{choice.startsWith(owner) ?
            (sign ? "Everyone may have this public key. Which key belongs only to the author?" :
              `${to} keeps this private key secret. Which key can ${from} obtain?`) :
            (sign ? "The author must sign the notice. Use the author’s pair." :
              "The recipient must be able to decrypt. Use the recipient’s pair.")}</p>}
      </div>
    </div>
  </>;
}

const cases = [
  { label: "A", name: "results.example", expires: "2028", reason: "The name matches and the certificate is in date. Continue the handshake and check that the server holds the matching private key." },
  { label: "B", name: "sports.example", expires: "2028", reason: "This certificate covers sports.example. A trusted issuer cannot compensate for a different domain name." },
  { label: "C", name: "results.example", expires: "2026", reason: "This certificate expired in 2026. The server needs a valid certificate for this name." },
];

function CheckSite() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const entry = cases[index];
  const expected = entry.name === "results.example" && Number(entry.expires) >= 2027;
  return <>
    <h2>Should the browser continue?</h2>
    <div className="key17-actions" role="group" aria-label="Presented certificate">
      {cases.map(({ label }, i) => <button type="button" key={label} aria-pressed={index === i}
        onClick={() => { setIndex(i); setChoice(null); }}>Certificate {label}</button>)}
    </div>
    <p>It is May 2027. You visit <strong>results.example</strong>. The issuer is trusted and its signature checks out.</p>
    <div className="key17-split">
      <table className="key17-table">
        <caption>Certificate {entry.label}</caption>
        <tbody>
          <tr><th scope="row">Domain</th><td>{entry.name}</td></tr>
          <tr><th scope="row">Valid from</th><td>Jan 2026</td></tr>
          <tr><th scope="row">Valid until</th><td>Dec {entry.expires}</td></tr>
        </tbody>
      </table>
      <div>
        <div className="key17-actions" role="group" aria-label="Your decision">
          <button type="button" aria-pressed={choice === true} onClick={() => setChoice(true)}>Continue</button>
          <button type="button" aria-pressed={choice === false} onClick={() => setChoice(false)}>Stop</button>
        </div>
        <p aria-live="polite">{choice === null ? "Compare the site address and today’s date with the certificate." :
          <><strong>{choice === expected ? "Correct. " : "Check again. "}</strong>{entry.reason}</>}</p>
      </div>
    </div>
  </>;
}

export function Chapter17Lab({ lesson }: { lesson: string }) {
  return lesson === "21" ? <KeyChoice /> : <CheckSite />;
}
