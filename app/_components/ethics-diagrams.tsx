"use client";

import { useState } from "react";

function Options({ label, choices, selected, choose }: {
  label: string;
  choices: string[];
  selected: number;
  choose: (next: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="ethics-options">
      {choices.map((name, i) => (
        <button type="button" key={name} onClick={() => choose(i)} aria-pressed={i === selected}>{name}</button>
      ))}
    </div>
  );
}

const tests = ["Record names", "Match faces", "Check errors", "Retest fixes"];

export function TestSchedule() {
  const [shortened, setShortened] = useState(1);
  return (
    <>
      <Options label="Time for testing" choices={["Four weeks", "One week"]} selected={shortened} choose={setShortened} />
      <figure className="ethics-weeks" aria-live="polite">
        {tests.map((task, i) => {
          const skipped = shortened === 1 && i > 0;
          return (
            <div key={task} data-skipped={skipped}>
              <span>Week {i + 1} · {skipped ? "Cut" : "Planned"}</span>
              <strong>{task}</strong>
            </div>
          );
        })}
        <figcaption>{shortened
          ? "Three tests are cut. The team has no evidence that the system matches each pupil to the correct name."
          : "The team plans to test the matching process, investigate mistakes and check the fixes."}</figcaption>
      </figure>
    </>
  );
}

const stakeholders = [
  ["Pupil", "The system marks a pupil absent by mistake.", "Let the pupil ask for a correction before any penalty."],
  ["Teacher", "The teacher relies on a register that may be wrong.", "Give the teacher a manual register and explain the limitation."],
  ["Developer", "The developer is asked to sign off unfinished tests.", "Record which checks are missing and ask for a review."],
];

export function StakeholderView() {
  const [who, setWho] = useState(0);
  return (
    <>
      <Options label="Stakeholder" choices={stakeholders.map(row => row[0])} selected={who} choose={setWho} />
      <dl className="reading-list ethics-list" aria-live="polite">
        <div><dt>Possible harm</dt><dd>{stakeholders[who][1]}</dd></div>
        <div><dt>Practical action</dt><dd>{stakeholders[who][2]}</dd></div>
      </dl>
    </>
  );
}

const plans = [1, 10, 20];

export function LabLicences() {
  const [plan, setPlan] = useState(0);
  const covered = plans[plan];
  return (
    <>
      <Options label="Installation limit in the licence" choices={["1 device", "10 devices", "20 devices"]} selected={plan} choose={setPlan} />
      <figure className="ethics-pair" aria-live="polite">
        <div className="ethics-computers" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <svg viewBox="0 0 48 39" key={i} data-permitted={i < covered}>
              <rect x="3" y="3" width="42" height="26" rx="2" />
              <path d="M24 29v7M16 36h16" />
              <path d={i < covered ? "M17 16l5 5 9-10" : "M18 16h12"} />
            </svg>
          ))}
        </div>
        <figcaption>
          <p><strong className="reading-second">{covered} covered</strong> · {20 - covered} outside the licence</p>
          <p>{covered === 20 ? "This licence covers all 20 installations. It gives no permission to change the code." : "The school needs permission for another " + (20 - covered) + " devices before installing the program on all 20."}</p>
        </figcaption>
      </figure>
    </>
  );
}

const requirements = [
  ["Try first", "The club wants a two-week trial before it pays.", "Shareware", "Check the trial duration and which features are enabled."],
  ["Change the code", "The club wants to add a translation and give other schools copies.", "Open source or free software", "Check that the licence allows modification and redistribution. Follow its conditions when sharing the new version."],
  ["Get support", "The club wants a ready-made product with guaranteed updates.", "A commercial package with a support agreement", "Check which updates the supplier promises and for how long. A fee alone does not guarantee support."],
];

export function LicenceChoice() {
  const [need, setNeed] = useState(0);
  const [, scenario, licence, reason] = requirements[need];
  const [revealed, reveal] = useState(false);
  return (
    <>
      <Options label="Club requirement" choices={requirements.map(row => row[0])} selected={need} choose={i => { setNeed(i); reveal(false); }} />
      <p>{scenario}</p>
      <div className="reading-reveal">
        <button type="button" aria-expanded={revealed} onClick={() => reveal(!revealed)}>{revealed ? "Hide" : "Reveal"} a suitable choice</button>
        {revealed && <div><p><strong>{licence}.</strong> {reason}</p></div>}
      </div>
    </>
  );
}

const labelStages = [
  ["Photo", "Image input", "The camera captures an image of a label. At this point the letters are patterns of pixels."],
  ["Read", "Optical character recognition (OCR)", "The system locates printed characters in the image and converts pixel patterns into letters."],
  ["Translate", "Natural language processing (NLP)", "The system groups letters into words, interprets the phrase and translates it into the chosen language."],
  ["Speak", "Text-to-speech", "The system generates an audio waveform for the translated words. A speaker plays the sound."],
];

export function ReadLabel() {
  const [stage, select] = useState(0);
  return (
    <>
      <Options label="Processing stage" choices={labelStages.map(([name], i) => (i + 1) + " " + name)} selected={stage} choose={select} />
      <figure className="ethics-pair ethics-label" aria-live="polite">
        <div className="ethics-display" aria-hidden="true">
          {stage < 2 ? (
            <svg viewBox="0 0 300 150" className="ethics-tin" aria-hidden="true">
              <g transform={stage === 0 ? "rotate(-5 150 75)" : undefined}>
                <path fill="#ecf5f2" d="M40 22V128A110 13 0 0 0 260 128V22Z" />
                <ellipse cx="150" cy="22" rx="110" ry="13" fill="#fff" />
                <path d="M40 46Q150 63 260 46M40 103Q150 120 260 103" />
                <text x="117" y="86" textLength="92" lengthAdjust="spacingAndGlyphs">GREEN</text>
                <text x="207" y="86" textLength="49" lengthAdjust="spacingAndGlyphs">TEA</text>
                {stage === 1 && <g fill="none" strokeDasharray="4 3">
                  <rect x="64" y="61" width="106" height="34" /><rect x="177" y="61" width="61" height="34" />
                </g>}
              </g>
            </svg>
          ) : (
            <div className="ethics-translation">
              <span>Green tea</span>
              <strong lang="es">Té verde</strong>
              {stage === 3 && <svg viewBox="0 0 212 46">
                {[6, 8, 20, 28, 40, 26, 12, 16, 8, 4, 12, 24, 32, 40, 30, 12, 16, 26, 14, 10, 6].map((h, i) =>
                  <path key={i} d={"M" + (6 + i * 10) + " " + (23 - h / 2) + "v" + h} />)}
              </svg>}
            </div>
          )}
        </div>
        <figcaption>
          <p><strong>{labelStages[stage][1]}</strong></p>
          <p>{labelStages[stage][2]}</p>
          <p className="reading-note">{stage < 2 ? "Original label · GREEN TEA" : "Spanish · Té verde"}</p>
        </figcaption>
      </figure>
    </>
  );
}

const savings = [30, 8];

export function EnergyUse() {
  const [run, setRun] = useState(0);
  const saved = savings[run];
  const used = 12;
  return (
    <>
      <Options label="Heating demand" choices={["Cold week", "Mild week"]} selected={run} choose={setRun} />
      <figure className="ethics-energy" aria-live="polite">
        <div><span>Heating saved</span><i style={{ width: saved / 30 * 100 + "%" }} /><b>{saved} kWh</b></div>
        <div><span>AI system used</span><i style={{ width: used / 30 * 100 + "%" }} /><b>{used} kWh</b></div>
        <figcaption>Compared with the original controller, the school uses <strong>{Math.abs(saved - used)} kWh {saved > used ? "less" : "more"}</strong> electricity this week.</figcaption>
      </figure>
    </>
  );
}
