"use client";

import { useState } from "react";
import { Choices } from "./software-tools";
import "./ch14-labs.css";

const layers = ["Application", "Transport", "Internet", "Link"];

// The upper and lower routes have a common origin and destination.
// Only link A–B is removed in the failure case.
function Routes({ route = "none", failed = false }: {
  route?: "upper" | "lower" | "both" | "none";
  failed?: boolean;
}) {
  const top = !failed && (route === "upper" || route === "both");
  const bottom = route === "lower" || route === "both";
  const caption = (failed ? "Link A to B is down. " : "Two paths run from A to D. ") +
    (top && bottom ? "Traffic uses B and C." : top ? "Traffic passes through B." :
      bottom ? "Traffic passes through C." : failed ? "The reserved path via B has failed. No new circuit has been set up." :
        "The upper path uses B and the lower path uses C.");
  return (
    <svg className="net14-routes" viewBox="0 0 408 206" role="img" aria-label={caption}>
      <path d="M46 103L204 34" data-on={top} data-cut={failed} />
      <path d="M204 34L362 103" data-on={top} />
      <path d="M46 103L204 172L362 103" data-on={bottom} />
      {failed && <path className="net14-break" d="M113 57L136 80M136 57L113 80" />}
      {[[46, 103], [204, 34], [204, 172], [362, 103]].map(([x, y], index) =>
        <g key={index}>
          <circle cx={x} cy={y} r="25" />
          <text x={x} y={y + 7}>{"ABCD"[index]}</text>
        </g>
      )}
    </svg>
  );
}

function Guide({ headers, rows }: { headers: [string, string]; rows: string[][] }) {
  return (
    <table className="net14-table">
      <thead><tr>{headers.map(title => <th scope="col" key={title}>{title}</th>)}</tr></thead>
      <tbody>{rows.map(([name, action]) => <tr key={name}><th scope="row">{name}</th><td>{action}</td></tr>)}</tbody>
    </table>
  );
}

export function Chapter14Figure({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "07": return <Guide headers={["Layer", "Sending a web request"]} rows={[
      ["Application", "HTTP defines the request."],
      ["Transport", "TCP adds ports and sequence data."],
      ["Internet", "IP adds both host addresses."],
      ["Link", "A frame crosses one link."],
    ]} />;
    case "08": return <Guide headers={["Protocol", "Mail transfer"]} rows={[
      ["SMTP", "Mia’s mail app → her server"],
      ["SMTP relay", "Mia’s server → Dan’s server"],
      ["IMAP", "Dan’s server ↔ his devices"],
      ["or POP3", "Dan’s server → his local inbox"],
    ]} />;
    case "09": return <Guide headers={["Stage", "Traditional telephone call"]} rows={[
      ["Set up", "Find the receiver and reserve a path."],
      ["Talk", "Voice follows this path in order."],
      ["Pause", "The channel stays reserved."],
      ["Hang up", "Release the channel for reuse."],
    ]} />;
    case "10": return <Routes />;
    default: return null;
  }
}

function TraceControls({ step, count, move }: { step: number; count: number; move: (step: number) => void }) {
  return (
    <div className="sw-steps" role="group" aria-label="Trace controls">
      <button type="button" disabled={step === 0} onClick={() => move(0)}>Reset</button>
      <button type="button" disabled={step === 0} onClick={() => move(step - 1)}>Back</button>
      <span>{step + 1} / {count}</span>
      <button type="button" disabled={step === count - 1} onClick={() => move(step + 1)}>Next step</button>
    </div>
  );
}

const trace = [
  "The browser makes an HTTP request for the timetable. It passes the request to Transport.",
  "TCP adds a header. Ports identify the applications and a sequence number locates the data in the stream.",
  "IP adds the source and destination addresses. The IP packet can now travel across networks.",
  "Link wraps the IP packet in a frame for the local network. Here both hosts use the same Ethernet link.",
  "The server’s network interface receives the frame. Link checks the frame and passes the IP packet up.",
  "Internet checks the destination IP and passes the enclosed TCP segment up to Transport.",
  "TCP checks the data, restores byte order and uses the destination port to deliver it to the web server.",
  "The web server reads the HTTP request. It can now send the timetable back in an HTTP response.",
];

function StackTrace() {
  const [step, move] = useState(0);
  const level = Math.min(step, 7 - step);
  return <>
    <h2>Follow a request for the timetable</h2>
    <div className="net14-split">
      <table className="net14-table net14-stack">
        <thead><tr><th scope="col">Sender ↓</th><th scope="col">Receiver ↑</th></tr></thead>
        <tbody>{layers.map((layer, index) => <tr key={layer}>
          <td aria-current={step === index ? "step" : undefined}>{layer}</td>
          <td aria-current={step === 7 - index ? "step" : undefined}>{layer}</td>
        </tr>)}</tbody>
      </table>
      <div aria-live="polite">
        <h3>{step < 4 ? "Sender" : "Receiver"} · {layers[level]}</h3>
        <p>{trace[step]}</p>
        <div className="net14-unit" aria-label="Data unit at this layer">
          {level >= 3 && <span>Link</span>}{level >= 2 && <span>IP</span>}
          {level >= 1 && <span>TCP</span>}<strong>HTTP</strong>{level >= 3 && <span>Check</span>}
        </div>
      </div>
    </div>
    <TraceControls step={step} count={trace.length} move={move} />
  </>;
}

const shares = [
  { files: ["ABC", "", ""], note: "Mia holds the whole file and shares it. She is a seed. Each letter stands for one piece." },
  { files: ["ABC", "A", "B"], note: "Mia sends A to Dan and B to Jia. Can Dan already help Jia?" },
  { files: ["ABC", "AB", "AB"], note: "Dan uploads A to Jia and downloads B from her. Both can supply pieces before they hold a complete copy." },
  { files: ["ABC", "ABC", "AB"], note: "Mia sends C to Dan. He has all three pieces and becomes a seed while he continues sharing." },
  { files: ["ABC", "ABC", "ABC"], note: "Dan sends C to Jia. All three peers now share complete copies. Mia only had to send each piece once." },
];

function PeerTrace() {
  const [step, move] = useState(0);
  const { files, note } = shares[step];
  return <>
    <h2>Can a partial download help another peer?</h2>
    <div className="net14-split">
      <table className="net14-table net14-share">
        <thead><tr><th scope="col">Peer</th>{["A", "B", "C"].map(p => <th key={p} scope="col">{p}</th>)}</tr></thead>
        <tbody>{["Mia", "Dan", "Jia"].map((name, i) =>
          <tr key={name}><th scope="row">{name}</th>
            {["A", "B", "C"].map(piece => (
              <td key={piece} data-got={files[i].includes(piece)}>{files[i].includes(piece) ? "Yes" : "—"}</td>
            ))}
          </tr>
        )}</tbody>
      </table>
      <div aria-live="polite">
        <h3>{["Initial seed", "First downloads", "Exchange", "Second seed", "Complete file"][step]}</h3>
        <p>{note}</p>
      </div>
    </div>
    <TraceControls step={step} count={shares.length} move={move} />
  </>;
}

function Switching() {
  const [method, select] = useState(0);
  const [event, change] = useState(0);
  const circuit = method === 0;
  const route = circuit ? (event === 2 ? "none" : "upper") : event === 2 ? "lower" : "both";
  const outcomes = [
    [
      "The call reserves capacity along A → B → D. All voice data follows that path.",
      "Both callers pause. The channel via B stays reserved, so another call cannot use its capacity.",
      "The circuit breaks. The call needs a new circuit before it can continue via C.",
    ],
    [
      "Packets 1 and 3 go via B. Packet 2 goes via C. This can happen, although all three could also use one path.",
      "Our sender pauses. Other senders’ packets can use either path because the links are shared.",
      "After the routing update, new packets use A → C → D. A packet lost during the failure may need retransmission.",
    ],
  ];
  return <>
    <h2>Who can use the path through B?</h2>
    <Choices label="Switching method" options={["Circuit switching", "Packet switching"]} selected={method} onChange={select} />
    <div className="net14-split">
      <Routes route={route} failed={event === 2} />
      <div>
        <Choices label="Network event" options={["Send", "Pause", "A–B fails"]} selected={event} onChange={change} />
        <p aria-live="polite">{outcomes[method][event]}</p>
      </div>
    </div>
  </>;
}

function NextHop() {
  const [status, setStatus] = useState(0);
  const costs = [[2, 4], [6, 4], [null, 4], [null, null]][status];
  const choice = costs[0] === null && costs[1] === null ? -1 :
    (costs[0] ?? Infinity) < (costs[1] ?? Infinity) ? 0 : 1;
  const hop = choice === 0 ? "B" : "C";
  return <>
    <h2>Where does A forward a packet for D?</h2>
    <Choices label="Routing table at A" options={["Original", "Higher cost via B", "B unavailable", "No route"]} selected={status} onChange={setStatus} />
    <div className="net14-split">
      <table className="net14-table">
        <thead><tr><th scope="col">Target</th><th scope="col">Next hop</th><th scope="col">Cost</th></tr></thead>
        <tbody>{costs.map((cost, i) => <tr key={i} data-best={choice === i}>
          <td>D</td><td>{["B", "C"][i]}</td><td>{cost ?? "Down"}</td>
        </tr>)}</tbody>
      </table>
      <div aria-live="polite">
        <h3>{choice < 0 ? "No usable route" : "A → " + hop}</h3>
        <p>{choice < 0
          ? "A has no route to D and no default route. It drops the packet. The sender may need to resend it."
          : "A chooses the lowest available cost to D. It sends this packet to " + hop + ". The final IP destination is still D."}</p>
      </div>
    </div>
    <p className="reading-note">Classroom model · The costs describe whole routes to D. Each new case shows an updated table.</p>
  </>;
}

export function Chapter14Lab({ lesson }: { lesson: string }) {
  switch (lesson) {
    case "07": return <StackTrace />;
    case "08": return <PeerTrace />;
    case "09": return <Switching />;
    case "10": return <NextHop />;
    default: return null;
  }
}
