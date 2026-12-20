"use client";

import { useState } from "react";
import { HomeworkSheet, LessonShell, type HomeworkSection, type SlideData } from "../_components/lesson-shell";
import { Reveal, SyllabusExtract, useReveals } from "../_components/reading-tools";
import { MarkPoints } from "../_components/mark-points";
import "../_components/reading.css";
import "./visuals.css";

function InterfaceExample() {
  const [school, setSchool] = useState(true);
  return (
    <>
      <div className="ip-choices" role="group" aria-label="Select the laptop’s network">
        <button type="button" aria-pressed={school} onClick={() => setSchool(true)}>School Wi-Fi</button>
        <button type="button" aria-pressed={!school} onClick={() => setSchool(false)}>Home Wi-Fi</button>
      </div>
      <figure className="reading-exchange ip-interface" aria-live="polite">
        <div className="reading-device">
          <svg aria-hidden="true" viewBox="0 0 60 46"><rect x="7" y="3" width="46" height="33" rx="3" /><path d="M7 36H3l3 6h48l3-6h-4m-28 0h10" /></svg>
          <strong>Laptop</strong><span>Wi-Fi interface</span>
        </div>
        <div className="ip-lease">
          <span>Assigned IPv4 address</span>
          <code>{school ? "192.168.12.44" : "192.168.1.27"}</code>
        </div>
        <div className="reading-device reading-second">
          <svg aria-hidden="true" viewBox="0 0 60 46"><path d="M10 12q20-18 40 0M16 19q14-13 28 0M22 26q8-7 16 0" /><circle cx="30" cy="34" r="2" /></svg>
          <strong>{school ? "School" : "Home"}</strong><span>Local network</span>
        </div>
      </figure>
    </>
  );
}

function IPv6Example() {
  const [short, setShort] = useState(false);
  return (
    <div className="ip-version">
      <code aria-live="polite">
        {short ? <>2001:db8<strong>::</strong>24</> : <>2001:0db8:<strong>0000:0000:<wbr />0000:0000:0000</strong>:0024</>}
      </code>
      <button type="button" onClick={() => setShort(!short)}>{short ? "Expand all eight groups" : "Shorten the address"}</button>
    </div>
  );
}

function SubnetRoute() {
  const [staff, setStaff] = useState(false);
  return (
    <>
      <div className="ip-choices" role="group" aria-label="Choose the destination">
        <span>Send to</span>
        <button type="button" aria-pressed={!staff} onClick={() => setStaff(false)}>Lab printer</button>
        <button type="button" aria-pressed={staff} onClick={() => setStaff(true)}>Staff server</button>
      </div>
      <figure className="ip-route" aria-live="polite" aria-atomic="true">
        <div><b>Lab laptop</b><code><strong>192.168.12.</strong>44</code></div>
        <div className="ip-route-link"><span>{staff ? "Via router" : "Local link"}</span><i aria-hidden="true" /></div>
        <div><b>{staff ? "Staff server" : "Lab printer"}</b><code><strong>{staff ? "192.168.20." : "192.168.12."}</strong>{staff ? "10" : "8"}</code></div>
      </figure>
      <p aria-live="polite">{staff
        ? <>The network IDs differ. The laptop sends the packet to a <strong>router</strong>, which can forward it to the staff subnet if access is allowed.</>
        : <>Both devices share the same network ID. The laptop can send the job through the local switch without using a <strong>router</strong>.</>}</p>
    </>
  );
}

const messages = [
  ["Browser", "DNS resolver", "Which IP address matches learn.example.org?", "The browser uses the host name from the URL. The path stays in the browser."],
  ["DNS resolver", "Browser", "192.0.2.24", "DNS returns an IP address for the host. This address is an example for the lesson."],
  ["Browser", "Web server", "GET /course/unit1", "The browser connects to the server at that IP address. It requests the path from the URL."],
  ["Web server", "Browser", "Page data", "The server returns the resource. The browser renders the page."],
] as const;

function DnsTrace() {
  const [step, setStep] = useState(0);
  const [from, to, data, explanation] = messages[step];
  const reply = step % 2 === 1;
  return (
    <>
      <div className="ip-choices" role="group" aria-label="Stages of loading a page">
        {["1 · Ask DNS", "2 · Get IP", "3 · Request page", "4 · Receive page"].map((name, i) =>
          <button key={name} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>{name}</button>)}
      </div>
      <figure className="ip-route ip-dns" aria-label={`${from} sends to ${to}`} aria-live="polite">
        <b>Browser</b>
        <div className="ip-route-link" data-reply={reply}><span>{data}</span><i aria-hidden="true" /></div>
        <b>{reply ? from : to}</b>
      </figure>
      <p aria-live="polite">{explanation}</p>
    </>
  );
}

function IpTable({ solved = false }: { solved?: boolean }) {
  return (
    <table className="ip-fill">
      <thead><tr><th scope="col">Type of IP address</th><th scope="col">Description</th></tr></thead>
      <tbody>
        <tr><td>{solved ? <strong>Public</strong> : "(a) ______"}</td><td>Allows direct addressing over the internet.</td></tr>
        <tr><td>Static</td><td>{solved ? <strong>Stays fixed when the device rejoins the network.</strong> : "(b) ____________________"}</td></tr>
        <tr><td>{solved ? <strong>Private</strong> : "(c) ______"}</td><td>Used for internal communication on a LAN.</td></tr>
        <tr><td>Dynamic</td><td>{solved ? <strong>May change when the device rejoins the network.</strong> : "(d) ____________________"}</td></tr>
      </tbody>
    </table>
  );
}

const homeworkSections: HomeworkSection[] = [
  {
    code: "A", title: "IP formats and internet access",
    subtitle: "Use the number of groups, the size of each group and the notation.", marks: 10,
    questions: [
      {
        id: "l10-1", marks: 5, lines: 4,
        prompt: <><b>Complete the five facts about IP addresses.</b>
          <p>IPv4 has ____ groups of ____ bits, separated by full stops.</p>
          <p>Full IPv6 has ____ groups of ____ bits. Consecutive all-zero groups can be replaced by ____.</p>
          <p className="question-source">Adapted from 9618/11 M/J 2023 · Q4(d)(i)</p></>,
        answer: (
          <MarkPoints note="1 mark per blank">
            <li>IPv4 has <strong>4</strong> groups of <strong>8</strong> bits.</li>
            <li>IPv6 has <strong>8</strong> groups of <strong>16</strong> bits.</li>
            <li>Use <code>::</code> for the zero run.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l10-2", marks: 3, lines: 5,
        prompt: <><p>The LAN will connect to the internet through a router. The router has a public IPv6 address.</p>
          <p><b>(i)</b> State why the router has a public IP address. [1]</p>
          <p><b>(ii)</b> Identify two differences between IPv4 and IPv6 addresses other than the separators. [2]</p>
          <p className="question-source">Adapted from 9618/11 M/J 2024 · Q8(b)(i)–(ii)</p></>,
        answer: (
          <><MarkPoints note="(i) Public address · 1 mark">
            <li>Other devices on the internet can address the router.</li>
          </MarkPoints>
          <MarkPoints note="(ii) Any two paired comparisons · 1 mark each">
            <li>IPv4 has 32 bits and IPv6 has 128 bits.</li>
            <li>IPv4 usually uses denary and IPv6 usually uses hexadecimal.</li>
            <li>In full form, IPv4 has four groups and IPv6 has eight.</li>
          </MarkPoints></>
        ),
      },
      {
        id: "l10-3", marks: 2, lines: 3,
        prompt: <><p>The server has the IP address <code>192.168.3.2</code></p><b>Explain why this is not an IPv6 address.</b>
          <p className="question-source">9618/12 O/N 2023 · Q7(a)</p></>,
        answer: (
          <MarkPoints>
            <li>It uses full stops in place of colons. <em>[1]</em></li>
            <li>It consists of four 8-bit groups, giving 32 bits instead of 128. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
  {
    code: "B", title: "Subnets and address types",
    subtitle: "Explain what each part identifies and why it matters.", marks: 10,
    questions: [
      {
        id: "l10-4", marks: 3, lines: 4,
        prompt: <><p>One site has split the network into several subnetworks. An IP address in a subnetwork is divided into two parts.</p>
          <b>Identify and describe the two parts of an IP address in a subnetwork.</b>
          <p className="question-source">9618/13 M/J 2023 · Q2(e)</p></>,
        answer: (
          <MarkPoints>
            <li>Name the <strong>network ID</strong> and <strong>host ID</strong>. <em>[1]</em></li>
            <li>Interfaces in the same subnet share a network ID. <em>[1]</em></li>
            <li>The host ID identifies a particular interface within that subnet. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l10-5", marks: 4, lines: 6,
        prompt: <><p>The network makes use of subnetting.</p><b>Describe two benefits of subnetting a network.</b>
          <p className="question-source">9618/11 M/J 2023 · Q4(d)(ii)</p></>,
        answer: (
          <MarkPoints note="Give two benefits. Each earns 1 mark for the benefit and 1 for its explanation.">
            <li>Local traffic can stay inside one subnet, reducing congestion elsewhere.</li>
            <li>Administrators can restrict traffic between subnets, so student devices cannot access staff records.</li>
            <li>Also accept easier maintenance if a change affects just one subnet.</li>
          </MarkPoints>
        ),
      },
      {
        id: "l10-6", marks: 2, lines: 3,
        prompt: <><p>A router has a public IP address and a private IP address.</p><b>State the purpose of a public IP address and a private IP address.</b>
          <p className="question-source">9618/13 O/N 2024 · Q9(d)(i)</p></>,
        answer: (
          <MarkPoints>
            <li>The public address identifies the router to other devices on the internet. <em>[1]</em></li>
            <li>The private address identifies the router to devices on the LAN. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l10-7", marks: 1, lines: 2,
        prompt: <><b>State what is meant by a static private IP address.</b>
          <p className="question-source">9618/13 M/J 2024 · Q5(d)</p></>,
        answer: <p>The address stays fixed for this device and is used only within the private network. <em>[1 for both ideas]</em></p>,
      },
    ],
  },
  {
    code: "C", title: "Address types, URL and DNS",
    subtitle: "One past-paper table and two original applications.", marks: 10,
    questions: [
      {
        id: "l10-8", marks: 4, lines: 4,
        prompt: <><b>Complete the missing names and descriptions.</b><IpTable />
          <p className="question-source">Adapted from 9618/12 O/N 2023 · Q7(d)</p></>,
        answer: (
          <MarkPoints>
            <li>(a) Public. <em>[1]</em></li>
            <li>(b) Fixed when the device rejoins the network. <em>[1]</em></li>
            <li>(c) Private. <em>[1]</em></li>
            <li>(d) May change when the device rejoins the network. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l10-9", marks: 2, lines: 3,
        prompt: <><b>Identify the host name and path in this URL.</b><p><code>https://learn.example.org/course/unit1</code></p><p className="question-source">Original practice · Syllabus 2.1</p></>,
        answer: (
          <MarkPoints>
            <li>Host name → <code>learn.example.org</code> <em>[1]</em></li>
            <li>Path → <code>/course/unit1</code> <em>[1]</em></li>
          </MarkPoints>
        ),
      },
      {
        id: "l10-10", marks: 4, lines: 5,
        prompt: <><b>Explain how a browser uses a URL and DNS to access a resource on a web server.</b><p className="question-source">Original practice · Syllabus 2.1</p></>,
        answer: (
          <MarkPoints>
            <li>The browser extracts the host name. <em>[1]</em></li>
            <li>It requests the host’s IP address from DNS. <em>[1]</em></li>
            <li>It uses the address to connect to the server. <em>[1]</em></li>
            <li>It requests the resource at the specified path. <em>[1]</em></li>
          </MarkPoints>
        ),
      },
    ],
  },
];

export default function Lesson10Client() {
  const { revealed, toggleReveal } = useReveals();
  const slides: SlideData[] = [
    {
      time: "2 min · cumulative 02", core: true,
      focus: "Ask students what a person types and what a router reads.",
      prompt: "Write learn.example.org on the board. Who needs an IP address before the web page can open?",
      source: "Cambridge 9618 syllabus 2027–2029, section 2.1, p.17. Coursebook 2.08–2.09, pp.41–47.",
      reference: "Textbook pp. 41–47",
      content: (
        <article className="reading-slide reading-cover">
          <h1>IP addresses, URLs and DNS</h1>
          <p>How does your laptop find the right server when you enter a web address?</p>
          <SyllabusExtract lesson="10" width={1040} height={500} />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 06", core: true,
      focus: "Associate the address with a network interface on a particular network.",
      prompt: "Switch between the two networks. What changed? A laptop may also have different addresses on Wi-Fi and Ethernet at the same time.",
      source: "Coursebook 2.08, p.42. The two addresses are examples.",
      reference: "Textbook p. 42",
      content: (
        <article className="reading-slide">
          <h2>One laptop, two networks</h2>
          <p>An administrator or network service assigns an <strong>Internet Protocol (IP) address</strong> to a device’s network interface. The same laptop may get a different address when it moves.</p>
          <InterfaceExample />
          <p>A packet carries a <strong className="reading-second">destination IP address</strong>. Routers use it to decide where to send the packet next.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 10", core: true,
      focus: "Reconnect the four octets with the place values in Lesson 01.",
      prompt: "Cover the bottom row. Ask students to recover 192 as 128 + 64 and 44 as 32 + 8 + 4.",
      source: "Coursebook p.42, dotted decimal notation. The address is the school laptop from the previous slide.",
      reference: "Textbook pp. 41–42",
      content: (
        <article className="reading-slide">
          <h2>How to read an IPv4 address</h2>
          <p>IPv4 uses <strong>32 bits</strong>. Each of its four 8-bit groups represents a denary number between <strong>0 and 255</strong>.</p>
          <figure className="ip-bytes" aria-label="Binary groups and their denary values for 192.168.12.44">
            {[192, 168, 12, 44].map(value => (
              <div key={value}><code>{value.toString(2).padStart(8, "0")}</code><b>{value}</b></div>
            ))}
          </figure>
          <p>In dotted decimal, this is <strong className="reading-second">192.168.12.44</strong>. Could <code>10.4.300.8</code> also be valid?</p>
          <Reveal id="ipv4" label="explanation" visible={revealed.has("ipv4")} onToggle={toggleReveal}>
            <p>In <code>10.4.300.8</code>, the value <strong>300</strong> needs more than eight bits. The address is invalid.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 14", core: true,
      focus: "Compare the bit widths, number bases and separators. A shorter spelling represents the same 128 bits.",
      prompt: "Ask which five groups the double colon replaces. Then ask why the double colon is used at most once.",
      source: "Coursebook 2.08, p.46. Format practice based on 9618/11 M/J 2023 Q4(d)(i).",
      reference: "Textbook p. 46",
      content: (
        <article className="reading-slide">
          <h2>How to shorten an IPv6 address</h2>
          <p>IPv6 uses <strong>128 bits</strong>. In full form, eight groups of 16 bits are written in hexadecimal and separated by colons.</p>
          <IPv6Example />
          <dl className="reading-list">
            <div><dt>Leading zeros</dt><dd>Within a group, <code>0db8</code> becomes <code>db8</code> and <code>0024</code> becomes <code>24</code>.</dd></div>
            <div><dt>Zero groups</dt><dd>Use <strong className="reading-second">::</strong> once to replace a run of all-zero groups. Here it stands for five groups.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 19", core: true,
      focus: "Teach subnet membership using a declared boundary, then change only the destination.",
      prompt: "Select the staff server. Which part changes? The split depends on the network configuration. It is not always after three groups.",
      source: "Coursebook pp.42–45. Network and host ID are assessed in 9618/13 M/J 2023 Q2(e).",
      reference: "Textbook pp. 42–45",
      content: (
        <article className="reading-slide">
          <h2>Does the packet need a router?</h2>
          <p><strong>Subnetting</strong> divides a network into smaller networks. Here, the first three groups give the <strong>network ID</strong>. The last gives the <strong className="reading-second">host ID</strong> within that subnet.</p>
          <SubnetRoute />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 23", core: true,
      focus: "Build each two-mark answer from a benefit and a reason.",
      prompt: "Allow two minutes for writing. Ask which packets remain in the lab and which rules protect staff records.",
      source: "Past paper practice from 9618/11 M/J 2023 Q4(d)(ii), question paper p.11 and mark scheme p.8.",
      reference: "9618/11 M/J 2023 · Q4(d)(ii)",
      content: (
        <article className="reading-slide">
          <h2>Why split the school network?</h2>
          <p className="reading-question"><b>Describe two benefits</b> of subnetting a network. <strong>[4]</strong></p>
          <p className="reading-note">For each benefit, explain how it helps the users of this network.</p>
          <Reveal id="benefits" visible={revealed.has("benefits")} onToggle={toggleReveal}>
            <ol>
              <li><strong>Less congestion.</strong> Local traffic such as print jobs stays in the lab subnet, reducing traffic elsewhere.</li>
              <li><strong>Better access control.</strong> The school can restrict communication between subnets so students cannot reach staff records.</li>
            </ol>
            <p className="reading-note">Also valid: a technician can take one subnet offline for maintenance while others keep working.</p>
          </Reveal>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 27", core: true,
      focus: "Separate the scope of an address from its method of assignment. Explain the security implication without claiming that privacy guarantees protection.",
      prompt: "Ask for an example of a static private address. Discuss why a public address does not automatically grant access to a service.",
      source: "Coursebook pp.45–46. See 9618/13 M/J 2024 Q5(d) and 9618/13 O/N 2024 Q9(d)(i).",
      reference: "Textbook pp. 45–46",
      content: (
        <article className="reading-slide ip-types">
          <h2>Two questions about an IP address</h2>
          <table className="reading-comparison" aria-label="Two independent ways of classifying an IP address">
            <tbody>
              <tr><th scope="row">Where is it used?</th><td><strong>Public</strong> addresses can be routed over the internet.</td><td><strong>Private</strong> addresses are for internal use. Internet routers do not route them directly.</td></tr>
              <tr><th scope="row">Can it change?</th><td><strong>Static</strong> addresses stay fixed when a device reconnects.</td><td><strong>Dynamic</strong> addresses may change when a device reconnects.</td></tr>
            </tbody>
          </table>
          <p>A school printer can have a <strong>static private</strong> address so local users can always find it.</p>
          <p className="reading-note">A public address can expose services to outside traffic. Access controls still matter on both networks.</p>
        </article>
      ),
    },
    {
      time: "4 min · cumulative 31", core: true,
      focus: "Read the scheme, host name and path from one complete URL.",
      prompt: "Change unit1 to unit2 on the board. Ask what part changes and whether the browser needs a different host.",
      source: "Syllabus 2.1, p.17. Coursebook 2.09, pp.46–47. Use the syllabus expansion Uniform Resource Locator.",
      reference: "Textbook pp. 46–47",
      content: (
        <article className="reading-slide">
          <h2>What does a URL tell the browser?</h2>
          <p>A <strong>Uniform Resource Locator (URL)</strong> identifies a resource and how to access it.</p>
          <div className="ip-url"><code><span>https://</span><strong>learn.example.org</strong><em>/course/unit1</em></code></div>
          <dl className="reading-list ip-parts">
            <div><dt>Scheme</dt><dd><code>https</code> tells the browser which protocol to use.</dd></div>
            <div><dt>Host name</dt><dd><code>learn.example.org</code> names the server the browser needs to contact.</dd></div>
            <div><dt>Path</dt><dd><code>/course/unit1</code> identifies the resource to request on that server.</dd></div>
          </dl>
        </article>
      ),
    },
    {
      time: "5 min · cumulative 36", core: true,
      focus: "Trace a lookup and a separate web request. The URL path goes to the web server.",
      prompt: "Before each new step, ask who sends the next message and what it contains. This example assumes no cached answer.",
      source: "Syllabus 2.1 role of the Domain Name Service, p.17. Coursebook 2.09 p.47. Addresses and messages are illustrative.",
      reference: "Textbook p. 47",
      content: (
        <article className="reading-slide">
          <h2>How does the browser find the server?</h2>
          <p>The <strong>Domain Name Service (DNS)</strong> looks up an IP address for a host name. The <strong className="reading-second">web server</strong> supplies the page.</p>
          <DnsTrace />
        </article>
      ),
    },
    {
      time: "4 min · cumulative 40", core: true,
      focus: "Check how the address is used and assigned, then review the DNS lookup.",
      prompt: "Ask for four answers before revealing them. Finish by asking which part of a URL goes to DNS and which part names the page.",
      source: "Table adapted from 9618/12 O/N 2023 Q7(d), paper p.12 and mark scheme p.9. Original follow-up prompt.",
      reference: "Adapted from 9618/12 O/N 2023 · Q7(d)",
      content: (
        <article className="reading-slide ip-exit">
          <h2>Can you complete the table?</h2>
          <p className="reading-question">Supply two address types and two descriptions. <strong>[4]</strong></p>
          <IpTable solved={revealed.has("types")} />
          <button type="button" className="ip-action" aria-pressed={revealed.has("types")} onClick={() => toggleReveal("types")}>
            {revealed.has("types") ? "Hide answers" : "Reveal answers"}
          </button>
          <p className="reading-note">Homework 10 · 20 core marks · 10 optional marks</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Reconstruct the format from the bit lengths.",
      prompt: "Ask students to fill all five gaps from memory, then check the products for 32 and 128.",
      source: "Adapted from 9618/11 M/J 2023 Q4(d)(i).",
      reference: "Adapted from 9618/11 M/J 2023 · Q4(d)(i)",
      content: (
        <article className="reading-slide">
          <h2>Can you reconstruct both formats?</h2>
          <p className="reading-question">Fill in the five gaps. <strong>[5]</strong></p>
          <dl className="reading-list">
            <div><dt>IPv4</dt><dd>There are ____ groups of ____ bits, separated by full stops.</dd></div>
            <div><dt>IPv6</dt><dd>In full form there are ____ groups of ____ bits. A run of all-zero groups can be replaced by ____.</dd></div>
          </dl>
          <Reveal id="formats" visible={revealed.has("formats")} onToggle={toggleReveal}>
            <MarkPoints>
              <li><strong>IPv4</strong> uses 4 × 8 = 32 bits.</li>
              <li><strong>IPv6</strong> uses 8 × 16 = 128 bits.</li>
              <li>A double colon (<code>::</code>) can stand for a run of zero groups.</li>
            </MarkPoints>
          </Reveal>
        </article>
      ),
    },
    {
      time: "5 min", core: false,
      focus: "Read a prefix length as a number of bits. No arbitrary subnet calculations are required here.",
      prompt: "Point out the three highlighted octets. Ask whether changing the last octet can change the subnet in this example.",
      source: "Textbook extension to the network and host split on pp.43–45. The /24 notation is additional context.",
      reference: "Textbook extension · pp. 43–45",
      content: (
        <article className="reading-slide">
          <h2>What does /24 mean?</h2>
          <p className="reading-note">Textbook extension · Section 2.1 covers subnetting. It does not specify prefix notation.</p>
          <p>In <code>192.168.12.44/24</code>, the first <strong>24 bits</strong> identify the network. That leaves <strong className="reading-second">8 bits</strong> for the host.</p>
          <figure className="ip-bytes ip-prefix" aria-label="Three octets for the network and one for the host">
            {[192, 168, 12, 44].map(value => (
              <div key={value}><code>{value.toString(2).padStart(8, "0")}</code><b>{value}</b></div>
            ))}
            <span>Network · 24 bits</span><span>Host · 8 bits</span>
          </figure>
          <p>Changing <strong className="reading-second">44</strong> to <strong className="reading-second">8</strong> gives the printer’s address. Both are on network <code>192.168.12.0/24</code>.</p>
        </article>
      ),
    },
    {
      time: "4 min", core: false,
      focus: "Extend the role of DNS with an example of a resolver following referrals.",
      prompt: "Ask which of these steps the resolver can skip if it already has a valid cached address.",
      source: "Background for the DNS example on p.47. Server hierarchy and caching are enrichment.",
      reference: "Extension · DNS lookup",
      content: (
        <article className="reading-slide">
          <h2>Where does a DNS resolver look?</h2>
          <p className="reading-note">Optional detail beyond section 2.1 · DNS hierarchy and caching</p>
          <p>Suppose the resolver has no cached records for <strong>learn.example.org</strong>. It can follow a chain of referrals.</p>
          <ol>
            <li>A <strong>root server</strong> directs it to a name server for <code>.org</code>.</li>
            <li>The <strong>.org server</strong> directs it to the name servers for <code>example.org</code>.</li>
            <li>An <strong>authoritative server</strong> for the domain gives it the address for <code>learn.example.org</code> in our example.</li>
          </ol>
          <p>The resolver <strong className="reading-second">caches</strong> the answer. Until that entry expires, it can answer the same query without repeating the lookup.</p>
        </article>
      ),
    },
  ];

  const homework = (
    <HomeworkSheet
      lessonNumber="10"
      title="IP addresses, subnetting, URLs and DNS"
      marks={30}
      minutes={45}
      syllabusLabel="SYLLABUS 2.1 · p.17"
      sourceLabel="PAPER 1 · 2023–2024 + ORIGINAL PRACTICE"
      instructions="For comparisons, give paired points. For each benefit, explain its effect. Sections A and B use Paper 1 questions and adaptations. Section C includes two original applications."
      sections={homeworkSections}
      challenge={{
        id: "l10-challenge",
        prompt: <p><strong>Textbook extension</strong> · What does /24 mean in <code>192.168.12.44/24</code>? Explain whether <code>192.168.20.10/24</code> belongs to the same subnet.</p>,
        answer: (
          <MarkPoints>
            <li>The first 24 bits identify the network.</li>
            <li>The last 8 identify the host.</li>
            <li>The network addresses are <code>192.168.12.0</code> and <code>192.168.20.0</code>, so the devices are on different subnets.</li>
          </MarkPoints>
        ),
      }}
    />
  );

  return (
    <LessonShell
      lessonNumber="10"
      minimal
      defaultCoreOnly
      textbookHref="../textbook/lesson-10/"
      textbookLabel="Textbook pp.41–47"
      chapterNoteHref="../notes/chapters/#as-2"
      chapterNoteLabel="Chapter 2 ZNotes"
      slides={slides}
      homework={homework}
      courseMapHref="../#as-2"
      additionalSourceLinks={[{ href: "https://znotes.org/caie/as-level/computer-science-9618/theory/communication/", label: "ZNotes Communication" }]}
      sourceSummary="Official 2027–2029 syllabus 2.1 p.17 · Coursebook Chapter 2 pp.41–47 · Chapter 2 ZNotes · Paper 1 questions and mark schemes."
      sourceDetail="Past paper practice includes 9618/11 M/J 2023 Q4(d), 9618/13 M/J 2023 Q2(e), 9618/12 O/N 2023 Q7(a) and (d), 9618/11 M/J 2024 Q8(b), 9618/13 M/J 2024 Q5(d) and 9618/13 O/N 2024 Q9(d)(i). The URL and DNS exercises are original. Prefix notation and the resolver hierarchy are optional."
    />
  );
}
