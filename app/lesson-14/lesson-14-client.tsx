"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import { DeviceChoices, DevicePath } from "../_components/device-illustrations";
import "../_components/reading.css";
import "../_components/device-illustrations.css";
import "./visuals.css";

function RiverStation() {
  const [automatic, setAutomatic] = useState(0);
  return (
    <>
      <DeviceChoices label="Response to high water" options={["Send a warning", "Lower the water level"]} value={automatic} onSelect={setAutomatic} />
      <DevicePath stages={[
        ["Sensor", "Water pressure"],
        ["Processor", "Above the limit"],
        automatic ? ["Gate motor", "Opens the outlet"] : ["Display", "Warns staff"],
      ]} />
      <p aria-live="polite">{automatic
        ? <><strong className="reading-second">Control.</strong> The motor opens the gate automatically. As water drains, the pressure falls and the next reading changes.</>
        : <><strong>Monitoring.</strong> The station records the reading and displays an alert. A person decides whether to open the gate.</>}</p>
    </>
  );
}

function Greenhouse() {
  const [temperature, setTemperature] = useState(21);
  const [target, setTarget] = useState(24);
  const heat = temperature < target;
  return (
    <>
      <DeviceChoices label="Target temperature" options={["Target 20 °C", "Target 24 °C", "Target 26 °C"]}
        value={[20, 24, 26].indexOf(target)} onSelect={i => setTarget([20, 24, 26][i])} />
      <figure className="greenhouse-loop" aria-label="The controller drives the relay, which switches the heater. Air temperature feeds back through the sensor to the controller." aria-live="polite" aria-atomic="true">
        <div><b>Controller</b><span>{temperature} {heat ? "<" : "≥"} {target} °C</span></div>
        <div><b>Relay</b><span>Heater {heat ? "on" : "off"}</span></div>
        <div><b>Air</b><span>{temperature} °C</span></div>
        <div className="greenhouse-sensor"><b>Temperature sensor</b><span>Feedback · {temperature} °C</span></div>
      </figure>
      <div className="device-actions">
        <button type="button" onClick={() => setTemperature(temperature + (heat ? 1 : 0))} disabled={!heat}>Run one heating cycle</button>
        <button type="button" disabled={temperature <= 1} onClick={() => setTemperature(temperature - 1)}>Let in cold air</button>
        <button type="button" onClick={() => { setTemperature(21); setTarget(24); }}>Reset</button>
      </div>
      <p aria-live="polite">{heat
        ? <>Below the target, the controller switches the heater <strong>on</strong>. Each heating cycle raises the air temperature by 1 °C in this model.</>
        : <>At or above the target, the controller switches the heater <strong className="reading-second">off</strong>. Let in cold air to see when heating restarts.</>}</p>
    </>
  );
}

function RobotTurn() {
  const [step, setStep] = useState(0);
  const blocked = step < 2;
  return (
    <>
      <DeviceChoices label="Robot position" options={["1 Approach", "2 Turn slightly", "3 Face the gap"]} value={step} onSelect={setStep} />
      <DevicePath stages={[
        ["Infrared", blocked ? "Obstacle ahead" : "Path clear"],
        ["Processor", blocked ? "Change direction" : "Move forward"],
        ["Wheel motors", blocked ? "Turn the robot" : "Drive straight"],
      ]} />
      <p aria-live="polite">{[
        "A chair reflects the infrared beam. The processor signals the wheel motors to turn the robot.",
        "The next reading still shows an obstacle. The controller orders another turn.",
        "The beam now points through the gap. The new reading lets the robot move forward.",
      ][step]}</p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "Core vocabulary", subtitle: "Separate observation from automatic action", marks: 10,
    questions: [
      {
        id: "l14-1", marks: 4, lines: 4,
        prompt: <><b>Distinguish a monitoring system from a control system.</b><p>Include the role of output in each.</p></>,
        answer: (
          <MarkPoints>
            <li><strong>Monitoring.</strong> The system senses, records or displays a condition for a person or another system. Its output does not automatically change the process. <em>[2]</em></li>
            <li><strong>Control.</strong> The system processes sensor data and automatically signals actuators to change the process. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l14-2", marks: 6, lines: 5,
        prompt: <><b>Define sensor, actuator and feedback.</b><p>Give a use for each of three different sensor types from the syllabus.</p></>,
        answer: (
          <><MarkPoints note="Definitions · 3 marks">
            <li>A <strong>sensor</strong> detects a physical property and produces a signal.</li>
            <li>An <strong>actuator</strong> turns a control signal into physical action.</li>
            <li><strong>Feedback</strong> is the measured state returned to the controller after an action.</li>
          </MarkPoints>
          <MarkPoints note="Any three sensor uses · 3 marks">
            <li>A temperature sensor measures greenhouse air temperature.</li>
            <li>A pressure sensor detects a load on a plate.</li>
            <li>An infrared detector senses a broken beam.</li>
            <li>A sound sensor measures noise level.</li>
          </MarkPoints></>
        ),
      },
    ],
  },
  {
    code: "B", title: "Trace the loop", subtitle: "Name the input, decision, output and next input", marks: 10,
    questions: [
      {
        id: "l14-3", marks: 6, lines: 5,
        prompt: <><b>A greenhouse must remain at 24 °C.</b><p>Describe one complete feedback cycle when the temperature falls to 21 °C.</p></>,
        answer: (
          <MarkPoints note="Six linked stages">
            <li>A temperature sensor measures 21 °C and sends the reading to the processor.</li>
            <li>The processor compares 21 °C with the target of 24 °C.</li>
            <li>It signals a relay to switch the heater on.</li>
            <li>The air temperature rises.</li>
            <li>The sensor measures the new temperature and sends it back.</li>
            <li>The controller reduces or stops heating once the target is reached.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l14-4", marks: 4, lines: 4,
        prompt: <><b>A river station records water pressure and sends an alert to staff.</b><p>Explain why this is monitoring, then state one change that would make it control.</p></>,
        answer: (
          <MarkPoints>
            <li><b>Monitoring.</b> The station detects pressure and alerts a person. It does not automatically change river conditions. <em>[2]</em></li>
            <li><b>Change to control.</b> The processor could operate an actuator to open a sluice gate and use fresh readings as feedback. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C", title: "Paper 1 and original practice", subtitle: "Apply the robot example to a new control system", marks: 10,
    questions: [
      {
        id: "l14-5", marks: 4, lines: 4,
        prompt: <><b>A restaurant robot navigates to a table.</b><p>(a) Identify two sensors and give one matching navigation use for each. [2]</p><p>(b) Describe how feedback is used in a control system. [2]</p><p className="question-source">Adapted from 9618/13 M/J 2024 Q7(a),(c).</p></>,
        answer: (
          <><MarkPoints note="(a) Any two sensor–use pairs · 2 marks">
            <li>A pressure sensor detects collisions.</li>
            <li>An infrared sensor detects an obstacle ahead.</li>
            <li>A sound sensor detects a spoken command.</li>
          </MarkPoints>
          <MarkPoints note="(b) Feedback · 2 marks">
            <li>The result of a previous action affects the next sensor input.</li>
            <li>The controller compares that reading with its target and adjusts the motors automatically.</li>
          </MarkPoints></>
        ),
      },
      {
        id: "l14-6", marks: 6, lines: 5,
        prompt: <><b>Design a control loop for an automatic water tank.</b><p>Name a sensor and actuator, then describe four linked processing/feedback steps.</p></>,
        answer: (
          <><MarkPoints>
            <li><b>Sensor.</b> A pressure sensor at the bottom indicates water level. <em>[1]</em></li>
            <li><b>Actuator.</b> An inlet pump adds water to the tank. <em>[1]</em></li>
          </MarkPoints>
          <MarkPoints note="Four linked stages · 4 marks">
            <li>Compare the pressure reading with the target.</li>
            <li>Switch on the pump if the reading is too low.</li>
            <li>The water rises, increasing pressure. The sensor sends a new reading.</li>
            <li>Stop the pump when the reading reaches the target.</li>
          </MarkPoints></>
        ),
      },
    ],
  },
];

export default function Lesson14Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Start with the difference between observing a process and changing it.",
      prompt: "Ask what a warning sign can change without a person acting on it.",
      source: "Syllabus 3.1 p.17. Coursebook 7.01–7.02 pp.113–114. Lesson 24 covers bit manipulation.",
      reference: "Textbook pp. 112–114",
      content: (
        <article className="reading-slide reading-cover">
          <h1>Monitoring and control</h1>
          <p>How does a greenhouse know when to stop heating?</p>
          <SyllabusExtract lesson="14" width={1467} height={255} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Hold the measurement and threshold constant while changing the output.",
      prompt: "Ask what each system does if nobody is at the station. Distinguish an automatic alert from automatic regulation.",
      source: "Coursebook 7.01–7.02 p.113. Original river station example.",
      reference: "Textbook p. 113",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Who opens the gate?</h2>
          <p>A sensor fixed to the riverbed detects higher pressure as the water rises. The station reacts when the reading passes a limit.</p>
          <RiverStation />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Choose a sensor by the property it measures.",
      prompt: "Ask what actually reaches an infrared detector when a vehicle breaks a beam.",
      source: "Syllabus 3.1 p.17 specifies these four sensor types. Coursebook 7.01 p.113.",
      reference: "Textbook p. 113",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What does the sensor detect?</h2>
          <p>A <strong>sensor</strong> detects a physical property and sends a signal representing its value to a computer.</p>
          <dl className="reading-list">
            <div><dt>Temperature</dt><dd>Measures the air temperature in a greenhouse.</dd></div>
            <div><dt>Pressure</dt><dd>Detects pressure on a plate under a vehicle’s wheels.</dd></div>
            <div><dt>Infrared</dt><dd>Detects infrared radiation. An obstacle can block a beam or reflect it towards a receiver.</dd></div>
            <div><dt>Sound</dt><dd>A microphone detects pressure waves so a system can measure noise levels.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Separate physical measurement from a programmed decision.",
      prompt: "Ask what a controller receives from a digital sensor. Use an ADC only if the signal is analogue.",
      source: "Coursebook pp. 113–114.",
      reference: "Textbook pp. 113–114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does the controller use a reading?</h2>
          <p>A greenhouse has a target temperature of <strong>24 °C</strong>. The sensor sends a reading at regular intervals.</p>
          <DevicePath stages={[["Sensor", "Measures 21 °C"], ["Controller", "Compares 21 with 24"], ["Decision", "Switch heating on"]]} />
          <p>The controller runs the comparison. If the sensor supplies an analogue voltage, an <strong>analogue-to-digital converter (ADC)</strong> converts it to a digital value first.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 18", core: true,
      focus: "Describe an actuator using the signal received and the physical effect.",
      prompt: "Ask students to name the moving or switching part rather than the whole system.",
      source: "Coursebook pp. 113–114.",
      reference: "Textbook pp. 113–114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What carries out the decision?</h2>
          <p>An <strong>actuator</strong> converts a control signal into a physical action.</p>
          <dl className="reading-list">
            <div><dt>Relay</dt><dd>Closes a switch so current flows to the greenhouse heater.</dd></div>
            <div><dt>Motor</dt><dd>Turns a fan to move air or drives the wheels of a robot.</dd></div>
            <div><dt>Valve actuator</dt><dd>Opens an inlet valve so water flows into a tank.</dd></div>
          </dl>
          <p className="reading-note">The controller chooses the action. The actuator carries it out.</p>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 23", core: true,
      focus: "Follow the measured temperature back to the controller. The target is an independent input.",
      prompt: "Start at 21 °C. Run three cycles and predict the relay state at 24 °C. Then introduce cold air. This idealised model ignores thermal lag.",
      source: "Original interactive model based on Coursebook Figure 7.02 p.114. The relay is the actuator. Air temperature is the controlled output.",
      reference: "Textbook p. 114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>When does the heater switch off?</h2>
          <Greenhouse />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Explain that the effect of an output supplies information for the next decision.",
      prompt: "Ask what goes wrong if the controller assumes the heater worked and never measures again.",
      source: "Coursebook p. 114.",
      reference: "Textbook p. 114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Why is feedback important?</h2>
          <p><strong>Feedback</strong> is information about the actual output of a process returned to the controller. The controller uses it to adjust the next action.</p>
          <ol>
            <li>The heater warms the air. The sensor measures the new temperature.</li>
            <li>The controller compares the measurement with the target again.</li>
            <li>If the room is still cold, heating continues. When the target is reached, the controller turns the heater off.</li>
          </ol>
          <p className="reading-note">Without new readings, a timer alone cannot tell whether an open window has slowed the warming.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Transfer the loop to a system that controls direction.",
      prompt: "Ask why the robot needs a fresh reading after the first turn. The example uses a short-range reflective infrared sensor.",
      source: "Original example in the context of 9618/13 M/J 2024 Q7(a),(c).",
      reference: "Textbook application · p. 114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>How does a robot avoid a chair?</h2>
          <p>A restaurant robot uses an infrared sensor to check the path ahead. Predict what the wheel motors will do at each step.</p>
          <RobotTurn />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 35", core: true,
      focus: "Choose a classification from the effect on the measured process.",
      prompt: "Have pairs add an actuator to the monitoring example. A sounder can provide an alarm without regulating noise.",
      source: "Coursebook application · pp. 113–114.",
      reference: "Textbook application · pp. 113–114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Which system is in control?</h2>
          <p className="reading-question"><b>A.</b> A concert hall logs sound levels. It warns the technician if the limit is exceeded.</p>
          <p className="reading-question"><b>B.</b> A pump fills a tank. A controller stops the pump when a pressure sensor indicates that the tank is full.</p>
          <Reveal id="cases" visible={revealed.has("cases")} onToggle={toggleReveal} label="explanations">
            <p><strong>A monitors.</strong> A technician decides whether to reduce the volume.</p>
            <p><strong className="reading-second">B controls.</strong> The pump changes the water level. New pressure readings determine when the controller stops it.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 40", core: true,
      focus: "Match two sensors to the correct quantities and justify the classification.",
      prompt: "The system name alone earns no mark in part (b). Require two reasons from the scenario.",
      source: "Adapted from 9618/12 O/N 2024 Q9(a)-(b). Award one mark per correct sensor and purpose, then two for the explanation.",
      reference: "Adapted from 9618/12 O/N 2024 · Q9(a)–(b)",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Does a bridge warning sign control traffic?</h2>
          <p>A bridge sign lights up if a vehicle exceeds the height or weight limit. The driver decides whether to stop.</p>
          <p className="reading-question"><b>(a)</b> Name two suitable sensors and give a use for each. <strong>[2]</strong></p>
          <p className="reading-question"><b>(b)</b> Is this monitoring or control? Explain your answer. <strong>[2]</strong></p>
          <Reveal id="bridge" visible={revealed.has("bridge")} onToggle={toggleReveal}>
            <MarkPoints>
              <li><b>(a)</b> An infrared beam checks vehicle height. A pressure sensor on a weighing plate checks the load. <em>[2]</em></li>
              <li><b>(b)</b> This is <strong>monitoring</strong>. The sign only warns the driver. No actuator automatically changes the process or affects the next sensor input. <em>[2]</em></li>
            </MarkPoints>
          </Reveal>
          <p className="reading-note">Homework 14 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Keep signal conversion separate from physical action.",
      prompt: "Ask whether a switching relay requires a continuously variable analogue input.",
      source: "Coursebook detail · p. 114.",
      reference: "Textbook detail · p. 114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Where might conversion be needed?</h2>
          <p className="reading-note">Optional detail · Coursebook Figure 7.01</p>
          <dl className="reading-list">
            <div><dt>Input</dt><dd>An <strong>ADC</strong> converts an analogue voltage from a temperature sensor into digital data. Some sensors already contain one.</dd></div>
            <div><dt>Output</dt><dd>A <strong>digital-to-analogue converter (DAC)</strong> can supply a varying voltage to an actuator interface that requires it.</dd></div>
          </dl>
          <p>A digital on/off signal can operate a suitable relay driver directly. The relay switches the heater circuit.</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Distinguish a controller’s input from the true physical condition.",
      prompt: "Ask for a prediction before revealing. The example assumes no independent safety cut-out.",
      source: "Coursebook application · p. 114.",
      reference: "Textbook application · p. 114",
      content: (
        <article className="reading-slide reading-compact">
          <h2>What if the sensor fails?</h2>
          <p className="reading-question">The air reaches 25 °C. A faulty sensor keeps reporting 21 °C to a controller set to 24 °C. What will the controller do?</p>
          <Reveal id="fault" visible={revealed.has("fault")} onToggle={toggleReveal} label="prediction">
            <p>The controller compares <strong>21 °C</strong> with 24 °C and keeps the heater on. It receives incorrect feedback, so it cannot detect the overheating.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Explore the optional use of two thresholds to avoid rapid switching.",
      prompt: "Ask what happens at 24 °C after approaching from opposite directions. The previous state matters.",
      source: "Extension · Two switching thresholds.",
      beyondSyllabus: true,
      reference: "Two switching thresholds",
      content: (
        <article className="reading-slide reading-compact">
          <h2>Can a heater switch less often?</h2>
          <p className="reading-note">Optional extension beyond syllabus 3.1</p>
          <p>Turn the heater on at or below <strong>23 °C</strong> and off at or above <strong className="reading-second">25 °C</strong>. Between those limits, keep the previous setting.</p>
          <p className="reading-question">Trace the heater state for 22 → 24 → 25 → 24 °C.</p>
          <Reveal id="switching" visible={revealed.has("switching")} onToggle={toggleReveal} label="trace">
            <p>On → on → off → off. Small changes around 24 °C no longer switch the heater each time.</p>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="14"
      title="Monitoring, Control, Sensors, Actuators & Feedback"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 3.1 · p.17"
      sourceLabel="TEXTBOOK CH.7 · pp.112-114 + PAPER 1"
      instructions="Use linked cause-and-effect language. Every scenario answer should name the physical property, the processing decision and the output action. Past-paper wording is concisely adapted and fully cited."
      sections={homeworkSections}
      challenge={{
        id: "l14-challenge",
        prompt: <p>A control system can oscillate around its target. Explain how repeated feedback could reduce this problem.</p>,
        answer: (
          <MarkPoints>
            <li>Measure the result after each adjustment.</li>
            <li>Compare the new reading with the target and reduce the actuator response as the gap narrows.</li>
            <li>This can limit overshoot.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="14"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-14/"
      textbookLabel="Textbook pp.112–114"
      chapterNoteHref="../notes/chapters/#as-3"
      chapterNoteLabel="Chapter 3 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-3"
      additionalSourceLinks={[{ href: "../notes/hardware/", label: "Hardware study notes" }]}
      sourceSummary="Official 2027–2029 syllabus 3.1 p.17 · Coursebook Chapter 7 pp.112–114 · Chapter 3 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Past paper practice adapted from 9618/12 O/N 2024 Q9(a)-(b) and 9618/13 M/J 2024 Q7(a),(c). The feedback diagram follows Coursebook Figure 7.02. The two switching thresholds are an extension. Bit manipulation is covered in Lesson 24 under syllabus 4.3."
    />
  );
}
