"use client";

import { useState } from "react";
import { Choices } from "./software-tools";
import "./software.css";
import "./ch18-labs.css";

type Network = {
  nodes: Record<string, [number, number]>;
  edges: [string, string, number][];
  h?: Record<string, number>;
};

// Coordinates only position the labels. The weights are travel times.
const routes: Network = {
  nodes: { S: [40, 119], A: [179, 58], B: [179, 211], C: [342, 58], G: [468, 170] },
  edges: [["S", "A", 2], ["S", "B", 3], ["A", "C", 2], ["A", "G", 8], ["B", "G", 9], ["C", "G", 2]],
  h: { S: 5, A: 3, B: 6, C: 2, G: 0 },
};

const papers: Record<string, Network> = {
  "9618/32 M/J 2021 Q5(a)": {
    nodes: { S: [192, 33], "1": [44, 69], "2": [340, 70], "3": [179, 129], "4": [60, 215], "5": [287, 213], "6": [465, 143] },
    edges: [["S", "1", 4], ["S", "2", 5], ["S", "3", 2], ["1", "3", 1], ["1", "4", 7], ["3", "5", 1], ["4", "5", 6], ["2", "5", 3], ["2", "6", 8], ["5", "6", 5]],
  },
  "9618/33 O/N 2025 Q8": {
    nodes: { S: [42, 204], T: [42, 42], V: [208, 35], W: [178, 127], X: [404, 43], Y: [283, 204], Z: [467, 204] },
    edges: [["S", "T", 6], ["T", "V", 4], ["V", "W", 3], ["W", "X", 5], ["V", "X", 9], ["S", "Y", 22], ["Y", "X", 3], ["Y", "Z", 8], ["X", "Z", 10]],
  },
  "9618/32 O/N 2023 Q8": {
    nodes: { S: [32, 208], A: [32, 35], B: [219, 35], C: [461, 35], D: [137, 117], E: [282, 132], F: [473, 208] },
    edges: [["S", "A", 8], ["S", "F", 10], ["A", "B", 4], ["B", "C", 8], ["B", "D", 2], ["D", "E", 2], ["E", "C", 3], ["C", "F", 9], ["E", "F", 7]],
  },
  "9618/32 M/J 2023 Q10(b)": {
    nodes: { S: [222, 28], A: [93, 45], B: [208, 108], C: [336, 95], D: [471, 35], E: [30, 130], F: [97, 246], G: [394, 173], T: [203, 186] },
    edges: [["S", "A", 5], ["S", "B", 6], ["S", "C", 5], ["S", "D", 4], ["A", "E", 6], ["A", "T", 8], ["E", "F", 7], ["B", "T", 7], ["C", "G", 2], ["D", "G", 6], ["G", "T", 7], ["G", "F", 4], ["F", "T", 1]],
    h: { S: 12, A: 8, B: 7, C: 7, D: 11, E: 8, F: 1, G: 5, T: 0 },
  },
};

function Graph({ graph, heuristic = false, visited = [], path = [] }: {
  graph: Network;
  heuristic?: boolean;
  visited?: string[];
  path?: string[];
}) {
  const exam = heuristic && graph !== routes;
  const description = graph.edges.map(([a,b,cost]) => a + "–" + b + " " + cost).join(", ");
  const estimates = heuristic && graph.h ? ". Heuristics " + Object.entries(graph.h).map(([id,h]) => id + " " + h).join(", ") : "";
  return <svg className="ai18-graph" viewBox={exam ? "0 0 510 310" : "0 0 510 245"} role="img" aria-label={"Undirected graph. " + description + estimates}>
    {graph.edges.map(([a, b, weight]) => {
      const [x, y] = graph.nodes[a];
      const [u, v] = graph.nodes[b];
      const active = path.includes(a) && path.includes(b) && Math.abs(path.indexOf(a) - path.indexOf(b)) === 1;
      return <g key={a+b}>
        <line x1={x} y1={y} x2={u} y2={v} className={active ? "ai18-route" : ""} />
        <text x={(x+u)/2} y={(y+v)/2 + 7} className="ai18-weight">{weight}</text>
      </g>;
    })}
    {Object.entries(graph.nodes).map(([name, [x, y]]) => (
      <g key={name} data-current={visited.at(-1) === name} data-visited={visited.includes(name)}>
        <circle cx={x} cy={y} r="21" />
        <text x={x} y={y+8}>{name}</text>
      </g>
    ))}
    {exam && graph.h && <text className="ai18-estimate" x={255} y={302}>
      {Object.entries(graph.h).map(([name,h]) => name + "=" + h).join("  ")}
    </text>}
  </svg>;
}

export function Chapter18Graph({ source }: { source?: string }) {
  const graph = source && papers[source.replace(" · ", " ")];
  return graph ? <div className="ai18-exam"><Graph graph={graph} heuristic={!!graph.h} /></div> : null;
}

// For this example each h is consistent, so a settled node never needs to reopen.
function trace(useEstimate: boolean) {
  const ids = Object.keys(routes.nodes);
  const g: Record<string, number> = Object.fromEntries(ids.map(id => [id, id === "S" ? 0 : Infinity]));
  const via: Record<string, string> = {};
  const visited: string[] = [];
  const score = (id: string) => g[id] + (useEstimate ? routes.h![id] : 0);
  const snapshot = (note: string, path: string[] = []) => ({ note, path, g: { ...g }, via: { ...via }, visited: [...visited] });
  const states = [snapshot(useEstimate ? "g is the cost so far. h estimates the cost to G. f = g + h." : "g is the cost so far. Set S to 0 and the others to ∞.")];
  while (visited.length < ids.length) {
    const next = ids.filter(id => !visited.includes(id)).sort((a, b) => score(a) - score(b))[0];
    visited.push(next);
    if (next === "G") {
      const path = [next];
      while (via[path[0]]) path.unshift(via[path[0]]);
      states.push(snapshot("Take G. " + path.join(" → ") + " costs " + g.G + " minutes.", path));
      break;
    }
    const updates: string[] = [];
    for (const [a, b, cost] of routes.edges) {
      if (a !== next && b !== next) continue;
      const id = a === next ? b : a;
      const candidate = g[next] + cost;
      if (candidate < g[id]) {
        updates.push(id + " = " + g[next] + " + " + cost + " = " + candidate);
        g[id] = candidate;
        via[id] = next;
      }
    }
    const reason = useEstimate ? "f = " + score(next) : "g = " + g[next];
    states.push(snapshot("Take " + next + " (" + reason + "). " + (updates.length ? updates.join(". ") + "." : "No shorter route.")));
  }
  return states;
}

const traces = [trace(false), trace(true)];

function Search() {
  const [mode, setMode] = useState(0);
  const [step, setStep] = useState(0);
  const frames = traces[mode];
  const { note, g, via, visited, path } = frames[step];
  return <>
    <h2>Which node comes next?</h2>
    <Choices label="Search method" options={["Dijkstra · lowest g", "A* · lowest g + h"]} selected={mode}
      onChange={i => { setMode(i); setStep(0); }} />
    <div className="ai18-pair">
      <Graph graph={routes} heuristic={!!mode} visited={visited} path={path} />
      <table className="ai18-trace" aria-label="Best known costs and predecessors">
        <thead><tr><th>Node</th><th>g</th>{!!mode && <><th>h</th><th>f</th></>}<th>Via</th></tr></thead>
        <tbody>{Object.keys(g).map(id => <tr key={id} data-current={id === visited.at(-1)}>
          <th scope="row">{id}{visited.includes(id) ? " ✓" : ""}</th>
          <td>{g[id] === Infinity ? "∞" : g[id]}</td>
          {!!mode && <><td>{routes.h![id]}</td><td>{g[id] === Infinity ? "∞" : g[id] + routes.h![id]}</td></>}
          <td>{via[id] ?? "–"}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className="ai18-row">
      <p aria-live="polite">{note}</p>
      <div className="sw-steps">
        <button type="button" onClick={() => setStep(0)} disabled={!step}>Reset</button>
        <button type="button" onClick={() => setStep(step - 1)} disabled={!step}>Back</button>
        <button type="button" onClick={() => setStep(step + 1)} disabled={step === frames.length - 1}>Next node →</button>
      </div>
    </div>
  </>;
}

function Neurons() {
  const layers = [[75, 150, 225], [90, 210], [150]];
  return <svg className="ai18-graph" viewBox="0 0 510 267" role="img"
    aria-label="Three delivery features feed two hidden neurons. Each hidden neuron connects to one predicted delivery time.">
    {["Inputs", "Hidden", "Output"].map((name, i) => <text key={name} x={64 + i*191} y={29}>{name}</text>)}
    {layers.slice(1).map((layer, i) => layer.map(y => layers[i].map(prev =>
      <line key={prev} x1={64 + i*191} y1={prev} x2={255 + i*191} y2={y} />
    )))}
    {layers.map((layer, i) => layer.map(y => <circle key={y} cx={64 + i*191} cy={y} r="23" />))}
    {["d", "t", "r"].map((name, i) => <text key={name} x="64" y={layers[0][i]+8}>{name}</text>)}
    <text x="446" y="158">ŷ</text>
    <text x="255" y="98">H₁</text><text x="255" y="218">H₂</text>
  </svg>;
}

const times = [9, 9, 16, 15, 21];

function Regression() {
  const [choice, setChoice] = useState(0);
  const slope = choice + 2;
  const [predict, setPredict] = useState(false);
  const error = times.reduce((s, y, i) => s + (5 + slope * (i+1) - y) ** 2, 0);
  const x = (km: number) => 44 + 63*km;
  const y = (minutes: number) => 295 - 8*minutes;
  return <>
    <h2>Which line fits the delivery times?</h2>
    <Choices label="Minutes per kilometre" options={["5 + 2d", "5 + 3d", "5 + 4d"]} selected={choice}
      onChange={n => { setChoice(n); setPredict(false); }} />
    <div className="ai18-pair">
      <svg className="ai18-graph" viewBox="0 0 453 340" role="img"
        aria-label={"Times in minutes at 1 to 5 km are 9, 9, 16, 15, 21. Fitted time is 5 plus " + slope + " times distance."}>
        <path d="M44 43 V295 H432" />
        <text x="82" y="25">Minutes</text><text x="63" y="316">km</text>
        {[0,10,20,30].map(t => <text key={t} x="20" y={y(t)+7}>{t}</text>)}
        {[1,2,3,4,5,6].map(d => <text key={d} x={x(d)} y="316">{d}</text>)}
        <line className="ai18-route" x1={x(0)} y1={y(5)} x2={x(6)} y2={y(5+6*slope)} />
        {times.map((t,i) => <g key={i}>
          <line className="ai18-residual" x1={x(i+1)} y1={y(t)} x2={x(i+1)} y2={y(5+(i+1)*slope)} />
          <circle className="ai18-sample" cx={x(i+1)} cy={y(t)} r="5.5" />
        </g>)}
        {predict && <circle cx={x(6)} cy={y(5+6*slope)} r="7" />}
      </svg>
      <div aria-live="polite">
        <p>Each dot is a past trip. Regression fits a function to paired data to predict a number.</p>
        <p>Optional calculation · Square the vertical gaps and add them. Which line gives the smallest total?</p>
        <p><strong>Sum of squared errors = {error}</strong></p>
        <button type="button" className="ai18-predict" aria-pressed={predict} onClick={() => setPredict(!predict)}>
          {predict ? "5 + " + slope + " × 6 = " + (5+6*slope) + " min" : "Predict for 6 km"}
        </button>
      </div>
    </div>
  </>;
}

export function Chapter18Figure({ lesson }: { lesson: string }) {
  return lesson === "23" ? <Graph graph={routes} /> : <Neurons />;
}

export function Chapter18Lab({ lesson }: { lesson: string }) {
  return lesson === "23" ? <Search /> : <Regression />;
}
