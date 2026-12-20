"use client";

import { useState, type ReactNode } from "react";
import {
  HomeworkSheet,
  LessonShell,
  Mark,
  type HomeworkSection,
  type SlideData,
} from "../_components/lesson-shell";
import { IllustratedSlide, Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import "../_components/reading.css";
import { PhotoSlide } from "../_components/device-photos";
import "./visuals.css";

const cablePage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/textbook/rendered/lesson-09/page-02.webp`;

const devices = {
  laptop: <><rect x="6" y="6" width="44" height="33" rx="3" /><path d="M6 39H2l3 6h46l3-6h-4M23 39h10" /></>,
  pc: <><rect x="5" y="5" width="46" height="32" rx="3" /><path d="M28 37v9m-11 0h22" /></>,
  accessPoint: <><rect x="6" y="34" width="44" height="12" rx="3" /><path d="M12 40h1m5 0h1m8-14h2M19 19q9-8 18 0M12 12q16-14 32 0" /></>,
  switch: <><rect x="2" y="14" width="52" height="24" rx="3" /><path d="M8 21h1m5 0h1m5 0h1M8 30h5v-4H8zm11 0h5v-4h-5zm11 0h5v-4h-5zm11 0h5v-4h-5z" /></>,
  server: <><rect x="5" y="5" width="46" height="18" rx="3" /><rect x="5" y="29" width="46" height="18" rx="3" /><path d="M11 14h1m6 0h1m13 0h12M11 38h1m6 0h1m13 0h12" /></>,
  router: <><circle cx="28" cy="26" r="22" /><path d="M12 26h32m-5-5 5 5-5 5m-22 0-5-5 5-5M28 10v32m-5-5 5 5 5-5m0-22-5-5-5 5" /></>,
  networks: <><circle cx="28" cy="26" r="22" /><ellipse cx="28" cy="26" rx="10" ry="22" /><path d="M9 16h38M6 26h44M9 36h38" /></>,
};

function Device({ icon, children }: { icon: keyof typeof devices; children: ReactNode }) {
  return (
    <span className="reading-device">
      <svg aria-hidden="true" viewBox="0 0 56 52">{devices[icon]}</svg>
      <strong>{children}</strong>
    </span>
  );
}

function LanRoute() {
  const [wireless, setWireless] = useState(true);
  return (
    <>
      <div className="l9-choices" role="group" aria-label="Laptop connection">
        <button type="button" aria-pressed={wireless} onClick={() => setWireless(true)}>Wi-Fi</button>
        <button type="button" aria-pressed={!wireless} onClick={() => setWireless(false)}>Ethernet</button>
      </div>
      <figure className="l9-network-path" aria-label={wireless
        ? "The laptop uses Wi-Fi to reach a wireless access point. Cables link the access point, switch and file server."
        : "The laptop connects by cable to the switch, which connects to the file server."}>
        <Device icon="laptop">Laptop</Device>
        {wireless && <>
          <span className="l9-wire l9-radio"><small>Wi-Fi</small></span>
          <Device icon="accessPoint">WAP</Device>
        </>}
        <span className="l9-wire"><small>Cable</small></span>
        <Device icon="switch">Switch</Device>
        <span className="l9-wire"><small>Cable</small></span>
        <Device icon="server">Server</Device>
      </figure>
      <p aria-live="polite">{wireless
        ? <>The laptop’s <strong>wireless network interface card (WNIC)</strong> sends a radio signal to a <strong>wireless access point (WAP)</strong> on the wired LAN.</>
        : <>The laptop’s <strong>network interface card (NIC)</strong> sends the request along an Ethernet cable directly to the switch.</>}</p>
    </>
  );
}

function EthernetLinks() {
  return (
    <div className="l9-ethernet-links">
      <section>
        <h3>Shared cable</h3>
        <figure className="l9-network-path" aria-label="Two computers send at the same time on a shared cable. Their signals collide.">
          <Device icon="pc">PC A</Device>
          <span className="l9-wire l9-forward" />
          <span className="l9-collision">Collision</span>
          <span className="l9-wire l9-backward" />
          <Device icon="pc">PC B</Device>
        </figure>
        <p>If two devices send at once, their signals overlap. This <strong>collision</strong> corrupts the frames.</p>
      </section>
      <section>
        <h3>Switched Ethernet</h3>
        <figure className="l9-network-path" aria-label="Each computer has its own link to the switch. Both directions can carry data at once.">
          <Device icon="pc">PC A</Device>
          <span className="l9-wire l9-duplex" />
          <Device icon="switch">Switch</Device>
          <span className="l9-wire l9-duplex" />
          <Device icon="pc">PC B</Device>
        </figure>
        <p>Each device has its own <strong className="reading-second">full-duplex link</strong>. Both ends can send at once without collisions.</p>
      </section>
    </div>
  );
}

function BufferDemo() {
  const [rate, setRate] = useState(4);
  const [seconds, setSeconds] = useState(0);
  // Six seconds takes the slowest and fastest cases exactly to empty and full.
  const playback = 6;
  const level = 12 + (rate - playback) * seconds;
  return (
    <>
      <div className="l9-choices" role="group" aria-label="Broadband delivery rate">
        <span>Delivery rate</span>
        {[4, 6, 8].map((speed) => (
          <button key={speed} type="button" aria-pressed={rate === speed} onClick={() => setRate(speed)}>
            {speed} Mbit/s
          </button>
        ))}
      </div>
      <figure className="l9-flow" aria-label="Incoming data fills the buffer while the video player takes data out.">
        <div><strong>Network</strong><span>{rate} Mbit/s</span></div>
        <span className="l9-wire l9-forward" />
        <div className="l9-storage">
          <strong>Buffer</strong>
          <div className="l9-meter" role="meter" aria-label="Data in buffer" aria-valuetext={`${level} of 24 Mbit`} aria-valuemin={0} aria-valuemax={24} aria-valuenow={level}>
            <div style={{ width: `${level / 24 * 100}%` }} />
          </div>
          <span>{level} / 24 Mbit</span>
        </div>
        <span className="l9-wire l9-forward" />
        <div><strong>Player</strong><span>{playback} Mbit/s</span></div>
      </figure>
      <div className="l9-choices">
        <span>Time {seconds} s</span>
        <button type="button" disabled={seconds === 6} onClick={() => setSeconds(seconds + 1)}>Next second</button>
        <button type="button" onClick={() => setSeconds(0)}>Reset time</button>
      </div>
      <p aria-live="polite" aria-atomic="true">
        <strong>After {seconds} s, the buffer holds {level} Mbit.</strong>{" "}
        {level === 0 ? "Playback stalls. A lower video bit rate or faster broadband can prevent this."
          : level === 24 ? "The buffer is full. The player can now slow the download."
          : rate < playback ? "The player uses 2 Mbit more than it receives each second. When will it stall?"
          : rate > playback ? "The extra 2 Mbit each second builds up a reserve for short delays."
          : "Data arrives as fast as the player uses it. The level stays constant."}
      </p>
    </>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A",
    title: "Ethernet and collisions",
    subtitle: "Separate collision avoidance from collision recovery",
    marks: 10,
    questions: [
      {
        id: "l9-1",
        marks: 3,
        lines: 3,
        prompt: <><b>Describe what is meant by Ethernet and explain why modern switched Ethernet normally has no collisions.</b></>,
        answer: (
          <MarkPoints>
            <li>Ethernet is a family of <strong>standards</strong>. <em>[1]</em></li>
            <li>It defines data transmission over a <strong>wired LAN</strong>. <em>[1]</em></li>
            <li>Modern Ethernet gives each device a dedicated full-duplex link to a switch, avoiding competition for one shared medium. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l9-2",
        marks: 3,
        lines: 4,
        prompt: <><Mark>EXAM-STYLE ORIGINAL</Mark><p><b>Describe how Ethernet deals with collisions using CSMA/CD.</b></p><p className="question-source">Original practice · Syllabus 2.1</p></>,
        answer: (
          <MarkPoints note="Any three">
            <li>Listen to/sense the medium</li>
            <li>Transmit only when idle</li>
            <li>Detect a collision and abort/send a jamming signal</li>
            <li>Wait a random back-off time</li>
            <li>Retry</li>
            <li>Increase the wait after repeated collisions.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l9-3",
        marks: 4,
        lines: 5,
        prompt: <><Mark>ADAPTED FROM PAST PAPER</Mark><p><b>(a) Describe how CSMA/CD manages a detected collision. [2]</b></p><p><b>(b) Identify two drawbacks of CSMA/CD. [2]</b></p><p className="question-source">Adapted from 9618/13 M/J 2024 Q5(c)(i)-(ii).</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> Abort transmission/send a jamming signal, wait for a random back-off time, then retry; increase the wait after repeated collisions. <em>[2]</em></li>
            <li><b>(b)</b> Valid drawbacks include unpredictable or very long waits, no node priority, poor scalability as nodes increase, or high power consumption. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B",
    title: "Internet infrastructure and the WWW",
    subtitle: "Name the network layer and the service that uses it",
    marks: 10,
    questions: [
      {
        id: "l9-4",
        marks: 3,
        lines: 4,
        prompt: <><b>Distinguish the internet from the World Wide Web.</b></>,
        answer: (
          <MarkPoints>
            <li>The <strong>internet</strong> is the global infrastructure/network of interconnected networks that carries data.</li>
            <li>The <strong>WWW</strong> is a distributed collection of linked web pages/resources accessed over the internet, normally with a browser.</li>
            <li>The web is one internet service; the terms are not synonyms.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l9-5",
        marks: 2,
        lines: 3,
        prompt: <><Mark>EXAM-STYLE ORIGINAL</Mark><p><b>State one role for each item:</b></p><p>(a) modem [1] &nbsp; (b) dedicated line [1]</p><p className="question-source">Original practice · Syllabus 2.1</p></>,
        answer: (
          <MarkPoints>
            <li><b>Modem:</b> converts digital data to/from analogue signals for transmission over a telephone line. <em>[1]</em></li>
            <li><b>Dedicated line:</b> provides a direct/private connection, allowing faster transmission. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l9-5b",
        marks: 1,
        lines: 2,
        prompt: <><b>State the role of a cell phone network in internet access.</b></>,
        answer: <p>It gives a mobile device wireless access through a cell tower and provider network, which connects onward to the internet. <em>[1]</em></p>,
      },
      {
        id: "l9-6",
        marks: 4,
        lines: 5,
        prompt: <><Mark>ADAPTED FROM PAST PAPER</Mark><p><b>Describe the roles of (a) routers [2] and (b) the PSTN [2] in internet transmission.</b></p><p className="question-source">Adapted from 9618/12 M/J 2024 Q3(c)(i)-(ii).</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a) Router.</b> It checks the destination IP address of a packet, uses the routing table to choose the next hop and forwards the packet. <em>[2]</em></li>
            <li><b>(b) PSTN.</b> It provides communication lines and switching centres. Signals may be converted to suit the line and may travel in both directions. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "C",
    title: "Bit streaming",
    subtitle: "Track source, buffer, bit rate and playback",
    marks: 10,
    questions: [
      {
        id: "l9-7",
        marks: 3,
        lines: 4,
        prompt: <><Mark>ADAPTED FROM PAST PAPER</Mark><p><b>(a) State what is meant by bit streaming. [1]</b></p><p><b>(b) Give two differences between real-time and on-demand streaming. [2]</b></p><p className="question-source">Adapted from 9618/11 M/J 2024 Q2(e)(i)-(ii).</p></>,
        answer: (
          <MarkPoints>
            <li><b>(a)</b> A continuous, ordered flow of bits over a communication path. <em>[1]</em></li>
            <li><b>(b)</b> Real-time content is delivered as it is produced, whereas on-demand content is pre-recorded and requested at a chosen time. On-demand can normally be paused/replayed; a basic live stream normally follows the source continuously. <em>[2]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l9-8",
        marks: 4,
        lines: 4,
        prompt: <><b>Explain how a buffer supports smooth video streaming.</b></>,
        answer: (
          <MarkPoints>
            <li>Incoming media bits are stored temporarily in a <strong>buffer</strong> before playback.</li>
            <li>The player consumes data from it at the required playback bit rate.</li>
            <li>Stored data absorbs short variations or delays in delivery</li>
            <li>If the buffer empties, playback pauses/stutters while it refills.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l9-9",
        marks: 3,
        lines: 4,
        prompt: <><b>A stream needs 6 Mbit/s, but a connection sustains only 4 Mbit/s.</b><p>Explain the likely effect and give one remedy.</p></>,
        answer: (
          <MarkPoints>
            <li>The player removes data faster than the network replaces it. <em>[1]</em></li>
            <li>The buffer eventually <strong>underflows</strong> and playback stalls. <em>[1]</em></li>
            <li>Use a lower or adaptive bit rate, or increase the sustained throughput of the connection. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson09Client() {
  const { revealed, toggleReveal } = useReveals();

  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Trace one example from a physical link to a service on the internet.",
      prompt: "Ask how a phone receives a live match. Which part of the journey is wireless? What could make playback stop?",
      source: "Official Cambridge 9618 syllabus 2027–2029, section 2.1, p.16. Coursebook Chapter 2, pp.32–41.",
      reference: "Textbook pp. 32–41",
      content: (
        <article className="reading-slide reading-cover l9-cover">
          <h1>Networks and streaming</h1>
          <p>How does a live match reach your phone, and why might the picture freeze?</p>
          <SyllabusExtract lesson="09" width={1015} height={680} />
        </article>
      ),
    },
    {
      time: "5 min · cumulative 07", core: true,
      focus: "Connect the signal in each medium to a benefit and a limitation. Attenuation means the signal weakens with distance.",
      prompt: "Compare a fixed link between buildings with a link for a moving tablet. Ask why a high satellite orbit adds delay.",
      source: "Coursebook 2.03, pp.32–35, including Table 2.01 and Figures 2.05, 2.06b and 2.08.",
      reference: "Textbook pp. 32–35",
      content: (
        <IllustratedSlide
          title="Choosing a transmission medium"
          className="l9-media"
          showLabel="Cable examples"
          backLabel="Back to table"
          illustration={
            <>
              <div className="l9-cables">
                <figure>
                  <svg viewBox="31 182 526 294" role="img" aria-label="Four colour-coded pairs of copper wires twisted inside one sheath.">
                    <image href={cablePage} width="1061" height="1446" />
                  </svg>
                  <figcaption><strong>Twisted-pair copper</strong>Four pairs of wires carry electrical signals. Twisting the wires helps reduce interference.</figcaption>
                </figure>
                <figure>
                  <svg viewBox="388 777 526 294" role="img" aria-label="Cutaway of a fibre-optic cable with several bundles of thin fibres.">
                    <clipPath id="l9-fibre"><rect x="391" y="818" width="520" height="214" /></clipPath>
                    <image href={cablePage} width="1061" height="1446" clipPath="url(#l9-fibre)" />
                  </svg>
                  <figcaption><strong>Fibre-optic cable</strong>Thin fibres carry light pulses. Electrical interference from nearby machinery does not affect the light.</figcaption>
                </figure>
              </div>
              <p className="reading-note">Coursebook p. 33 · Fig. 2.05 (photograph) and Fig. 2.06b (cutaway)</p>
            </>
          }
        >
          <p><strong>Wired</strong> links use cables. <strong className="reading-second">Wireless</strong> links send waves through space.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Medium</th><th scope="col">How it works</th><th scope="col">What affects the choice?</th></tr></thead>
            <tbody>
              <tr><th scope="row">Copper cable</th><td>Electrical signals travel along wires.</td><td>Low cost, but prone to interference and signal loss.</td></tr>
              <tr><th scope="row">Fibre-optic cable</th><td>Light pulses travel through thin fibres.</td><td>High bandwidth and low signal loss over long distances.</td></tr>
              <tr><th scope="row">Radio (Wi-Fi)</th><td>A device exchanges radio waves with an access point.</td><td>Users can move around, but walls can weaken the signal.</td></tr>
              <tr><th scope="row">Microwave</th><td>Antennas direct a beam between two sites.</td><td>A clear line of sight lets sites connect without laying cable.</td></tr>
              <tr><th scope="row">Satellite</th><td>A satellite relays signals between ground stations.</td><td>Reaches remote areas. A longer signal path adds delay.</td></tr>
            </tbody>
          </table>
        </IllustratedSlide>
      ),
    },
    {
      time: "5 min · cumulative 12", core: true,
      focus: "Distinguish an interface inside the laptop from the access point and switch on the LAN.",
      prompt: "Trace a file request over Wi-Fi. Switch to Ethernet and ask which device disappears. Would a repeater need to read an address?",
      source: "Coursebook 2.04, pp.35–36. The LAN diagram shows a separate wireless access point and switch.",
      reference: "Textbook pp. 35–36",
      content: (
        <article className="reading-slide l9-lan">
          <h2>How a laptop reaches a file server</h2>
          <LanRoute />
          <p>The <strong>switch</strong> uses the destination MAC address to forward the frame to the <strong className="reading-second">server</strong>. The server sends back the file.</p>
          <dl className="reading-list">
            <div><dt>Bridge</dt><dd>Uses addresses to filter traffic between two LAN segments.</dd></div>
            <div><dt>Repeater</dt><dd>Regenerates a weak signal so it can travel further.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "3 min · cumulative 15", core: true,
      focus: "Compare a legacy half-duplex bus with dedicated full-duplex links in a modern switched LAN.",
      prompt: "Ask both PCs to send at the same time. Which diagram has two signals competing for the same medium?",
      source: "Coursebook 2.05, pp.36–37. Full-duplex links provide context for the syllabus treatment of collisions.",
      reference: "Textbook pp. 36–37",
      content: (
        <PhotoSlide key="ethernet" device="ethernet" title="Ethernet and collisions" back="Compare links">
          <p><strong>Ethernet</strong> is a family of wired LAN standards (IEEE 802.3). It defines how devices send data in units called <strong>frames</strong>.</p>
          <EthernetLinks />
          <p className="reading-note">Shared, half-duplex Ethernet uses CSMA/CD to manage collisions.</p>
        </PhotoSlide>
      ),
    },
    {
      time: "4 min · cumulative 19", core: true,
      focus: "Separate listening before transmission from the actions a sender takes after it detects a collision.",
      prompt: "Two distant devices can both sense an idle cable before either signal reaches the other. Why might an identical fixed wait cause another collision?",
      source: "Coursebook 2.05, p.37. See also 9618/13 M/J 2024 Q5(c)(i).",
      reference: "Textbook p. 37",
      content: (
        <article className="reading-slide">
          <h2>How CSMA/CD handles a collision</h2>
          <p><strong>Carrier Sense Multiple Access with Collision Detection</strong> lets several devices share a medium.</p>
          <ol>
            <li><strong>Listen.</strong> If the cable is busy, wait and check again.</li>
            <li><strong>Transmit.</strong> When the cable is idle, send the frame and listen for a collision.</li>
            <li><strong className="reading-second">Signal the collision.</strong> Stop sending the frame and send a jamming signal to alert the other devices.</li>
            <li><strong className="reading-second">Back off.</strong> Wait a random time, then listen again before retrying. Repeated collisions increase the range of possible waits.</li>
          </ol>
          <p className="reading-note">Random waits reduce the chance that both devices retry at the same instant.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Explain how a site or mobile device reaches an internet service provider. A modem adapts signals to a particular link.",
      prompt: "Ask which device converts signals, which system switches a telephone connection, and which service reserves capacity for a school.",
      source: "Coursebook 2.06, pp.37–38. The analogue example describes a traditional dial-up connection.",
      reference: "Textbook pp. 37–38",
      content: (
        <article className="reading-slide">
          <h2>Connecting to the internet</h2>
          <p>An <strong>internet service provider (ISP)</strong> connects you to other networks.</p>
          <dl className="reading-list">
            <div><dt>Modem</dt><dd>On a dial-up link, it converts digital data into analogue signals for a telephone line and converts received signals back into data.</dd></div>
            <div><dt>PSTN</dt><dd>The Public Switched Telephone Network carries signals through telephone lines and switching centres.</dd></div>
            <div><dt>Dedicated line</dt><dd>A school leases a permanent link with reserved capacity.</dd></div>
            <div><dt>Cell phone network</dt><dd>A phone uses radio to reach a cell tower. The mobile provider carries the data onwards.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Distinguish the global network infrastructure from the services that use it. Routers choose the next hop for packets.",
      prompt: "Trace a web request from the browser to its server. Ask whether a mail app could still send email if this web server failed.",
      source: "Coursebook 2.06–2.07, pp.37–39. Router functions are also assessed in 9618/12 M/J 2024 Q3(c)(i).",
      reference: "Textbook pp. 37–39",
      content: (
        <article className="reading-slide">
          <h2>The internet and the World Wide Web</h2>
          <p>The <strong>internet</strong> is a worldwide network of interconnected networks. The <strong className="reading-second">World Wide Web (WWW)</strong> is a collection of linked pages and resources that browsers access over the internet.</p>
          <figure className="l9-network-path" aria-label="A browser sends a page request through the local router and the provider’s network to a web server.">
            <Device icon="laptop">Browser</Device>
            <span className="l9-wire l9-forward"><small>Request</small></span>
            <Device icon="router">Router</Device>
            <span className="l9-wire l9-forward" />
            <Device icon="networks">ISP</Device>
            <span className="l9-wire l9-forward" />
            <Device icon="server">Web server</Device>
          </figure>
          <p>Each <strong>router</strong> reads a packet’s destination IP address and consults its routing table to choose where to forward the packet next.</p>
          <p className="reading-note">Email and voice calls can use the internet without using the web.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Define bit streaming and compare a live source with a stored recording.",
      prompt: "The same match is available live and as a recording. Ask students to compare when the footage is produced and who controls playback. Discuss how many simultaneous viewers can put pressure on a live service.",
      source: "Coursebook 2.07, p.40. The live example assumes no recording or rewind feature.",
      reference: "Textbook p. 40",
      content: (
        <article className="reading-slide">
          <h2>Watching a match live or later</h2>
          <p><strong>Bit streaming</strong> sends a continuous, ordered flow of bits over a communication path. Playback can begin before the whole video arrives.</p>
          <table className="reading-comparison">
            <thead><tr><th scope="col">Feature</th><th scope="col">Real-time streaming</th><th scope="col">On-demand streaming</th></tr></thead>
            <tbody>
              <tr><th scope="row">Source</th><td>The camera sends the action as it happens.</td><td>A server holds a recording of the match.</td></tr>
              <tr><th scope="row">Start time</th><td>You join the match at the current point in play.</td><td>You choose when to start the recording.</td></tr>
              <tr><th scope="row">Control</th><td>A basic live feed follows the action continuously.</td><td>You can pause, skip ahead or replay a goal.</td></tr>
            </tbody>
          </table>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Connect broadband throughput to playback bit rate. A buffer absorbs short delays but cannot sustain a permanent shortfall.",
      prompt: "Start with 12 Mbit stored. Predict the first stall at 4 Mbit/s and step through six seconds. Change the rate to compare all three cases at that same time. Reset time to repeat.",
      source: "Coursebook 2.07, pp.40–41, Figure 2.09. Original constant-rate model. Buffering also links to syllabus 3.1.",
      reference: "Textbook pp. 40–41",
      content: (
        <article className="reading-slide l9-demo">
          <h2>Why does the picture freeze?</h2>
          <p>The video’s <strong>bit rate</strong> is 6 Mbit/s. The player takes 6 Mbit each second from a <strong className="reading-second">buffer</strong>, a temporary store that starts with 12 Mbit. Compare delivery rates at the same point in time.</p>
          <BufferDemo />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Use one definition and two paired comparisons to answer a three-mark Paper 1 question.",
      prompt: "Give students two minutes to write an answer, then reveal the marking points. Homework sections A and B are the 20-mark core. Section C adds 10 optional marks.",
      source: "9618/11 M/J 2024 Q2(e)(i)–(ii), question paper p.5 and mark scheme p.4.",
      reference: "9618/11 M/J 2024 · Q2(e)",
      content: (
        <article className="reading-slide l9-practice">
          <h2>A video doorbell</h2>
          <p>The video doorbell allows both real-time and on-demand bit streaming.</p>
          <p className="reading-question">(i) <b>State</b> what is meant by bit streaming. <strong>[1]</strong></p>
          <p className="reading-question">(ii) <b>Give two differences</b> between real-time and on-demand bit streaming. <strong>[2]</strong></p>
          <Reveal id="streaming" visible={revealed.has("streaming")} onToggle={toggleReveal}>
            <ol>
              <li>Bit streaming is a continuous, ordered flow of bits over a communication path.</li>
              <li>A <strong>real-time</strong> feed comes directly from the camera. An <strong className="reading-second">on-demand</strong> feed uses a recording.</li>
              <li>A basic live feed plays continuously. The user can pause or replay a recording.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Justify a transmission medium in context. Accept alternatives if students explain the physical properties and trade-offs.",
      prompt: "Have each pair choose a link for one scenario. Ask them to defend it against a plausible alternative.",
      source: "Original scenarios based on Coursebook 2.03, pp.32–35, and syllabus 2.1.",
      reference: "Original practice · pp. 32–35",
      content: (
        <article className="reading-slide l9-practice">
          <h2>Which links would you choose?</h2>
          <p>Choose a transmission medium for each situation. Explain how one property helps the user.</p>
          <ol>
            <li>A school needs a fast link between buildings near electrical machinery.</li>
            <li>A coach carries a tablet around a gym while reviewing match footage.</li>
            <li>A remote field station has no landline or mobile coverage.</li>
          </ol>
          <Reveal id="media" label="sample answers" visible={revealed.has("media")} onToggle={toggleReveal}>
            <ol>
              <li><strong>Fibre-optic cable</strong> carries light, so electrical interference from the machinery does not affect the signal.</li>
              <li><strong>Wi-Fi</strong> lets the coach move within range of an access point.</li>
              <li><strong>Satellite</strong> can reach the station without a local cable or cell tower.</li>
            </ol>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Recognise that the question starts after detection. Listening to an idle medium alone earns no recovery mark.",
      prompt: "Ask for two actions taken by the sender and two distinct drawbacks. A limited network distance and poor scalability are also acceptable drawbacks.",
      source: "9618/13 M/J 2024 Q5(c)(i)–(ii), question paper p.11 and mark scheme pp.6–7.",
      reference: "9618/13 M/J 2024 · Q5(c)",
      content: (
        <article className="reading-slide l9-practice">
          <h2>A collision on an Ethernet LAN</h2>
          <p className="reading-question">(i) A collision is detected. <b>Describe</b> how the collision is managed using Carrier Sense Multiple Access/Collision Detection (CSMA/CD). <strong>[2]</strong></p>
          <p className="reading-question">(ii) <b>Identify two drawbacks</b> of using CSMA/CD. <strong>[2]</strong></p>
          <Reveal id="collision" visible={revealed.has("collision")} onToggle={toggleReveal}>
            <div className="reading-example">
              <p><strong>(i) Recovery.</strong> The sender aborts transmission and sends a jamming signal. It waits a random time before retrying. Any two actions earn the marks.</p>
              <p><strong className="reading-second">(ii) Drawbacks.</strong> Repeated collisions can cause long, unpredictable waits. The protocol cannot give priority to a particular device.</p>
            </div>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Distinguish the decision made by a router from the way a telephone network carries signals.",
      prompt: "Ask students to underline the address used by a router and explain why different communication lines may need different signal forms.",
      source: "9618/12 M/J 2024 Q3(c)(i)–(ii), question paper and mark scheme p.6.",
      reference: "9618/12 M/J 2024 · Q3(c)",
      content: (
        <article className="reading-slide l9-practice">
          <h2>Routers and telephone networks</h2>
          <p>Data transmitted on the internet passes through multiple different systems.</p>
          <p className="reading-question">(i) <b>Describe</b> the role of routers in the transmission of data through the internet. <strong>[2]</strong></p>
          <p className="reading-question">(ii) <b>Describe</b> the role of the PSTN (Public Switched Telephone Network) in the transmission of data through the internet. <strong>[2]</strong></p>
          <Reveal id="pstn" visible={revealed.has("pstn")} onToggle={toggleReveal}>
            <div className="reading-example">
              <p><strong>(i) Routers</strong> examine each packet’s destination IP address and use a routing table to forward it towards its destination.</p>
              <p><strong className="reading-second">(ii) The PSTN</strong> carries data through switching centres over different types of line. Some lines require conversion to analogue signals.</p>
            </div>
          </Reveal>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="09"
      title="Ethernet, Internet Infrastructure, the WWW & Bit Streaming"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 2.1 · p.16"
      sourceLabel="TEXTBOOK CH.2 · pp.36-41 + PAPER 1"
      instructions="Write processes in order and use precise action verbs. For comparisons, make paired points. Past-paper prompts are concise adaptations with their original references and marks."
      sections={homeworkSections}
      challenge={{
        id: "l9-challenge",
        prompt: <p><Mark>CHALLENGE</Mark> Trace a live video packet from a school computer to a remote viewer. Use Ethernet, router, ISP infrastructure, buffer and player in a technically correct sequence.</p>,
        answer: (
          <MarkPoints>
            <li>The source sends data over its local <strong>Ethernet</strong> link to a switch/router.</li>
            <li>The router examines destination information and forwards packets through ISP/internet routers.</li>
            <li>At the viewer, ordered media bits enter a <strong>buffer</strong></li>
            <li>The player removes, decodes and plays them at the required bit rate.</li>
            <li>Short delivery variations are absorbed while buffered data remains.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="09"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-09/"
      textbookLabel="Textbook · pp.32–41"
      chapterNoteHref="../notes/chapters/#as-2"
      chapterNoteLabel="Chapter 2 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-2"
      additionalSourceLinks={[{ href: "https://znotes.org/caie/as-level/computer-science-9618/theory/communication/", label: "ZNotes Communication" }]}
      sourceSummary="Official 2027–2029 syllabus 2.1 p.16 · Coursebook Chapter 2 printed pp.32–41 · Chapter 2 ZNotes · May/June 2024 Paper 1 questions and published mark schemes."
      sourceDetail="The slides use 9618/11 M/J 2024 Q2(e), 9618/13 M/J 2024 Q5(c) and 9618/12 M/J 2024 Q3(c). The homework includes adaptations of these questions. The buffer example uses original figures and also connects to syllabus 3.1."
    />
  );
}
