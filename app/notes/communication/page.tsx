import type { Metadata } from "next";
import { ReaderHeading, ReaderNavigation } from "../../_components/resource-reader";
import { directoryHref } from "../../_data/chapter-resources";
import PrintButton from "./print-button";
import "./communication-note.css";

const title = "Communication · AS 9618 Chapter Note";
const description = "An original, printable revision note for Cambridge 9618 AS Communication, linked to Lessons 07–10.";

export const dynamic = "force-static";
export const metadata: Metadata = { title, description };

function StarDiagram() {
  return (
    <svg className="network-svg" viewBox="0 0 440 240" role="img" aria-labelledby="star-title star-desc">
      <title id="star-title">Switch-based star topology</title><desc id="star-desc">Four devices connect independently to a central switch.</desc>
      <g className="links"><line x1="220" y1="120" x2="80" y2="55"/><line x1="220" y1="120" x2="360" y2="55"/><line x1="220" y1="120" x2="80" y2="190"/><line x1="220" y1="120" x2="360" y2="190"/></g>
      <rect className="hub" x="166" y="88" width="108" height="64" rx="18"/><text x="220" y="125">SWITCH</text>
      <g className="nodes"><circle cx="80" cy="55" r="30"/><circle cx="360" cy="55" r="30"/><circle cx="80" cy="190" r="30"/><circle cx="360" cy="190" r="30"/></g>
      <g className="node-labels"><text x="80" y="60">A</text><text x="360" y="60">B</text><text x="80" y="195">C</text><text x="360" y="195">D</text></g>
    </svg>
  );
}

function DnsDiagram() {
  return (
    <svg className="dns-svg" viewBox="0 0 810 220" role="img" aria-labelledby="dns-title dns-desc">
      <title id="dns-title">DNS lookup and web request</title><desc id="dns-desc">A browser asks a DNS resolver for an IP address, then requests the resource from the web server.</desc>
      <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z"/></marker></defs>
      <g className="dns-boxes"><rect x="20" y="70" width="150" height="72" rx="16"/><rect x="330" y="20" width="150" height="72" rx="16"/><rect x="640" y="70" width="150" height="72" rx="16"/></g>
      <g className="dns-labels"><text x="95" y="100">BROWSER</text><text x="95" y="124">school device</text><text x="405" y="50">DNS RESOLVER</text><text x="405" y="74">name → address</text><text x="715" y="100">WEB SERVER</text><text x="715" y="124">requested resource</text></g>
      <g className="dns-arrows"><path d="M170 84 Q245 42 330 55"/><path d="M330 78 Q270 105 170 114"/><path d="M170 130 Q405 218 640 130"/></g>
      <g className="dns-notes"><text x="250" y="35">1 · request IP address</text><text x="305" y="135">2 · return IP address</text><text x="405" y="200">3 · send request to that address</text></g>
    </svg>
  );
}

const lessonLinks = [
  ["07", "Network models"],
  ["08", "Topologies and cloud"],
  ["09", "Media, Ethernet and streaming"],
  ["10", "IP addresses, URLs and DNS"],
] as const;

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function CommunicationNotePage() {
  return (
    <main className="chapter-library communication-note">
      <ReaderNavigation stage="AS" chapter={2} picker={<span>AS Chapter 2 · Communication</span>}>
        <a href={base + "/notes/chapters/#as-2"}>ZNotes</a>
        <a href={base + "/notes/communication/words/"}>Vocabulary</a>
        <span aria-current="page">Visual summary</span>
        <PrintButton />
      </ReaderNavigation>
      <ReaderHeading title="Communication" description="AS · Chapter 2 · Lessons 07–10">
        <a href="https://www.cambridgeinternational.org/Images/721397-2027-2029-syllabus.pdf" target="_blank" rel="noreferrer">2027–2029 syllabus · 2.1 ↗</a>
      </ReaderHeading>
      <article className="resource-width">
        <nav className="note-index" aria-label="On this page">
          {lessonLinks.map(([number, label]) => <a href={`#lesson-${number}`} key={number}><b>{number}</b>{label}</a>)}
        </nav>
        <details className="note-objectives">
          <summary>What should I be able to do?</summary>
          <ul>
            <li>Explain why devices are networked and compare network models.</li>
            <li>Trace packets through different topologies and compare cloud services.</li>
            <li>Choose a transmission medium and explain how devices send and receive data.</li>
            <li>Explain IP addressing, subnetting, URL structure and DNS.</li>
          </ul>
        </details>

        <section id="lesson-07" className="note-section">
          <div className="note-section-heading"><span>Lesson 07</span><h2>Network models</h2><a href={directoryHref("AS") + "lesson-07/"}>Open lesson →</a></div>
          <div className="content-stack">
              <div className="compare-grid"><article><span>LAN</span><p>A LAN covers a small area. One organisation usually owns and manages its infrastructure.</p></article><article><span>WAN</span><p>A WAN connects LANs across a large area, often using leased or public links.</p></article></div>
              <div className="model-grid"><article><h3>Client–server</h3><p>A client requests a service. A dedicated server provides, stores or controls it.</p><ul><li>central accounts, permissions and backups</li><li>easier consistent administration</li><li>server cost and dependence are drawbacks</li></ul></article><article><h3>Peer-to-peer</h3><p>Each peer may request and provide resources directly.</p><ul><li>cheap and simple for a small network</li><li>no dedicated server required</li><li>harder to secure and back up centrally</li></ul></article></div>
            </div>
          <aside className="exam-tip"><b>Exam language</b><p>Compare the area covered and who manages the infrastructure. For a school network, explain how a central file server can enforce access permissions across all clients.</p></aside>
        </section>

        <section id="lesson-08" className="note-section">
          <div className="note-section-heading"><span>Lesson 08</span><h2>Topologies and cloud computing</h2><a href={directoryHref("AS") + "lesson-08/"}>Open lesson →</a></div>
          <div className="two-column">
            <dl className="network-models">
              <div><dt>Bus</dt><dd>Hosts share a backbone. A break in that backbone can stop communication across the segment.</dd></div>
              <div><dt>Star</dt><dd>Each device connects to a central switch. For a known destination MAC address, the switch forwards the frame to the matching port.</dd></div>
              <div><dt>Mesh</dt><dd>Multiple paths may connect the same hosts. If a link fails, an alternative route may still be available.</dd></div>
              <div><dt>Hybrid</dt><dd>Different topologies are combined, for example a star network linked to a bus segment.</dd></div>
            </dl>
            <figure className="diagram-card"><StarDiagram/><figcaption><b>Switch-based star:</b> each device has its own link. If a link fails, one device is isolated. If the switch fails, all four lose access.</figcaption></figure>
          </div>
          <div className="cloud-flow"><article><span>LOCAL DEVICE</span><b>requests a service</b></article><i>→</i><article><span>INTERNET</span><b>carries data</b></article><i>→</i><article><span>CLOUD PROVIDER</span><b>storage · processing · platform</b></article></div>
          <div className="three-column"><article><h3>Public cloud</h3><p>Provider-owned resources are shared between customers. It scales easily and reduces local maintenance, but gives the organisation less direct control.</p></article><article><h3>Private cloud</h3><p>Resources are dedicated to one organisation. It offers greater control and customisation, but costs more to build and manage.</p></article><article><h3>Always link the trade-off</h3><p>Availability depends on connectivity. Remote storage can support collaboration and backup, but privacy, security, legal location and provider dependence must be considered.</p></article></div>
        </section>

        <section id="lesson-09" className="note-section">
          <div className="note-section-heading"><span>Lesson 09</span><h2>Transmission media, Ethernet and streaming</h2><a href={directoryHref("AS") + "lesson-09/"}>Open lesson →</a></div>
          <div className="hardware-strip"><article><b>NIC / WNIC</b><span>network interface that identifies and connects a device</span></article><article><b>Switch</b><span>forwards frames to the appropriate LAN port</span></article><article><b>WAP</b><span>lets wireless devices join a LAN</span></article><article><b>Router</b><span>forwards packets between networks</span></article><article><b>Bridge</b><span>connects LAN segments using the same protocol</span></article><article><b>Repeater</b><span>regenerates an attenuated signal</span></article></div>
          <div className="media-table" role="table" aria-label="Transmission media comparison"><div role="row"><b role="columnheader">Medium</b><b role="columnheader">Useful feature</b><b role="columnheader">Limitation</b><b role="columnheader">Typical fit</b></div><div role="row"><span role="cell">Copper</span><span role="cell">cheap, flexible, easy to install</span><span role="cell">attenuation and electromagnetic interference</span><span role="cell">short LAN links</span></div><div role="row"><span role="cell">Fibre optic</span><span role="cell">high bandwidth, long distance, resistant to interference</span><span role="cell">equipment and installation cost</span><span role="cell">backbone / long-distance link</span></div><div role="row"><span role="cell">Radio / Wi-Fi</span><span role="cell">mobility with no cable to each device</span><span role="cell">interference, security and range</span><span role="cell">wireless LAN / mobile link</span></div><div role="row"><span role="cell">Microwave</span><span role="cell">high-capacity directional link</span><span role="cell">requires line of sight and is affected by weather</span><span role="cell">point-to-point towers</span></div><div role="row"><span role="cell">Satellite</span><span role="cell">very wide coverage and remote access</span><span role="cell">latency, weather and cost</span><span role="cell">isolated or moving locations</span></div></div>
          <div className="process-card"><h3>CSMA/CD on a shared Ethernet medium</h3><ol><li><b>Carrier sense:</b> listen before transmitting.</li><li><b>Multiple access:</b> several devices share the medium.</li><li><b>Collision detection:</b> stop transmission and send a jam signal if a collision occurs.</li><li><b>Backoff:</b> wait a random time, then retry.</li></ol><p>Modern full-duplex switched Ethernet separates collision domains, so a full-duplex link does not use CSMA/CD.</p></div>
          <div className="stream-grid"><article><span>REAL-TIME</span><h3>Live data now</h3><p>Capture → encode → transmit → buffer → decode/play. The user cannot request data that has not yet been produced.</p></article><article><span>ON-DEMAND</span><h3>Stored data when requested</h3><p>Server sends an existing encoded file. The player may pause, seek or resume where the service allows.</p></article><article><span>BUFFER</span><h3>Absorbs timing variation</h3><p>Stores arriving data temporarily so playback can continue through short changes in delivery rate. It cannot fix a connection that stays below the required bit rate.</p></article></div>
          <div className="internet-map"><article><b>Internet</b><p>global network of interconnected networks using TCP/IP</p></article><i>contains / carries</i><article><b>World Wide Web</b><p>linked web resources accessed using browsers and web protocols</p></article></div>
          <aside className="exam-tip"><b>Infrastructure roles</b><p>An ISP supplies access. Routers forward packets between networks. A modem converts signals where the access technology requires it. Dedicated lines provide a permanent private/leased path. Cellular networks divide an area into cells served by base stations.</p></aside>
        </section>

        <section id="lesson-10" className="note-section">
          <div className="note-section-heading"><span>Lesson 10</span><h2>IP addressing, subnetting, URL and DNS</h2><a href={directoryHref("AS") + "lesson-10/"}>Open lesson →</a></div>
          <div className="ip-grid"><article><span>IPv4</span><code>192.168.10.24</code><p>32 bits, normally written as four decimal octets.</p></article><article><span>IPv6</span><code>2001:db8::17</code><p>128 bits, written as hexadecimal groups. Consecutive all-zero groups may be compressed once with <code>::</code>.</p></article><article><span>Public / private</span><p>A public address is routable on the internet. A private address is used inside a LAN. NAT can translate traffic at the gateway.</p></article><article><span>Static / dynamic</span><p>A static assignment remains fixed. A dynamic address is leased automatically, normally by DHCP, and may change.</p></article></div>
          <div className="subnet-card"><div><span>192.168.10 · first 24 bits</span><b>Network prefix</b></div><div><span>24 · last 8 bits</span><b>Host part</b></div><p>In <code>192.168.10.24/24</code>, the first 24 bits identify the network and the last 8 identify the device interface. Subnetting borrows host bits to create smaller logical networks.</p></div>
          <figure className="diagram-card dns-card"><DnsDiagram/><figcaption>DNS resolves a host name to an IP address. It does not deliver the web page itself.</figcaption></figure>
          <div className="url-card"><code>https://media.school.example/live/video.mp4</code><div><span><b>https</b> protocol</span><span><b>media.school.example</b> host/domain</span><span><b>/live/video.mp4</b> path/resource</span></div></div>
        </section>

        <section className="checklist-section">
          <div><span>Self-check</span><h2>Can you explain each choice?</h2></div>
          <ul><li>choose a network model or medium for a stated situation</li><li>trace a frame, packet or stream through named devices</li><li>compare two technologies using linked advantages and drawbacks</li><li>separate Internet, WWW, URL, DNS and IP address</li><li>use precise terms: bandwidth, bit rate, latency, buffer, attenuation</li></ul>
        </section>

        <footer className="note-sources">
          <div><b>Sources</b><p>This visual summary follows Cambridge 9618 syllabus section 2.1 and Lessons 07–10. The diagrams and explanations are original. ZNotes is a secondary revision reference.</p></div>
          <a href="https://znotes.org/caie/as-level/computer-science-9618/theory/communication/" target="_blank" rel="noreferrer">ZNotes · Communication ↗</a>
        </footer>
      </article>
    </main>
  );
}
