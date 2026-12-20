"use client";

import { useState } from "react";
import "./as-visuals.css";

export function ShadeExample() {
  const original = [36, 36, 80, 80, 170, 170, 216, 216];
  return <figure className="shade-example">
    {[original, original.map(value => value < 128 ? 58 : 193)].map((row, i) =>
      <div key={i}>
        <strong>{i ? "Two shades" : "Original"}</strong>
        {row.map((value, j) => <span key={j} style={{backgroundColor: `rgb(${value} ${value} ${value})`, color: value < 128 ? "white" : "#171f29"}}>{value}</span>)}
      </div>)}
    <figcaption>36 and 80 both become 58. Can you tell which value the first pixel had from 58 alone?</figcaption>
  </figure>;
}

export function CoreSchedule() {
  const [serial, setSerial] = useState(false);
  return <figure className="core-schedule">
    <div className="as-demo-switch" role="group" aria-label="Task to schedule">
      <button type="button" aria-pressed={!serial} onClick={() => setSerial(false)}>Four photos</button>
      <button type="button" aria-pressed={serial} onClick={() => setSerial(true)}>Running balance</button>
    </div>
    <table>
      <caption>Four cores · one time slot per task in this example</caption>
      <thead><tr><th scope="col">Time</th>{[1,2,3,4].map(t => <th key={t} scope="col">{t}</th>)}</tr></thead>
      <tbody>{[0,1,2,3].map(core =>
        <tr key={core}>
          <th scope="row">Core {core+1}</th>
          {[0,1,2,3].map(t => {
            const busy = serial ? core === 0 : t === 0;
            return <td key={t} data-busy={busy}>{busy ? serial ? ["10 + 2","12 − 4","8 + 3","11 − 1"][t] : "Photo " + "ABCD"[core] : "–"}</td>;
          })}
        </tr>)}</tbody>
    </table>
    <figcaption aria-live="polite">{serial ?
      "Each calculation needs the previous result. Four updates still take four slots. A dash means the core is idle." :
      "The photos are independent. If each core resizes one photo, all four can finish in the first slot. A dash means the core is idle."}</figcaption>
  </figure>;
}

export function SharedLibrary() {
  const [available, setAvailable] = useState(true);
  return <figure className="dll-share">
    <div className="dll-programs">
      <span>Menu app<small>Dish photo</small></span>
      <span>Booking app<small>Room photo</small></span>
    </div>
    <svg viewBox="0 0 400 40" aria-hidden="true">
      <path d="M100 1V12H300V1M200 12V36m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.7" fill="none" />
    </svg>
    <p aria-live="polite" data-available={available}><b>Images.dll</b> · {available ? "Resize( )" : "Missing"}</p>
    <button type="button" onClick={() => setAvailable(!available)}>{available ? "Remove library" : "Restore library"}</button>
    <figcaption aria-live="polite">{available ?
      "Both programs call the same Resize routine. One installed copy can serve both apps, and the OS can share its code in memory." :
      "Neither program can use Resize. A missing or incompatible library can stop both apps from working."}</figcaption>
  </figure>;
}

export function CacheRead() {
  const [hit, setHit] = useState(false);
  return <figure className="cache-read">
    <div className="as-demo-switch" role="group" aria-label="Read address 80">
      <button type="button" aria-pressed={!hit} onClick={() => setHit(false)}>First read</button>
      <button type="button" aria-pressed={hit} onClick={() => setHit(true)}>Read again</button>
    </div>
    <div className="cache-flow">
      <span>CPU<small>Read address 80</small></span>
      <span>Cache<small>{hit ? "Hit · returns 7" : "Miss · no copy"}</small></span>
      <span data-idle={hit}>RAM<small>{hit ? "No request" : "Address 80 holds 7"}</small></span>
    </div>
    <figcaption aria-live="polite">{hit ?
      "The copy is still in the cache. It supplies 7 to the CPU without another main memory access." :
      "On a miss, the CPU must wait for slower main memory. The system brings back 7 and keeps a copy in the cache."}</figcaption>
  </figure>;
}

export function RecordingPath() {
  const [play, setPlay] = useState(false);
  return <figure className="cache-read">
    <div className="as-demo-switch" role="group" aria-label="Direction of transfer">
      <button type="button" aria-pressed={!play} onClick={() => setPlay(false)}>Record and save</button>
      <button type="button" aria-pressed={play} onClick={() => setPlay(true)}>Play back</button>
    </div>
    <div className="cache-flow" aria-live="polite">
      <span>{play ? "Flash storage" : "Microphone + ADC"}<small>{play ? "Read saved file" : "Sample the voice"}</small></span>
      <span>RAM<small>Hold samples in use</small></span>
      <span>{play ? "DAC + speaker" : "Flash storage"}<small>{play ? "Reproduce sound" : "Keep the file"}</small></span>
    </div>
  </figure>;
}
