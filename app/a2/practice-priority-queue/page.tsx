import type { Metadata } from "next";

export const dynamic = "force-static";
export const metadata: Metadata = { title: "Paper 4 Practice · Priority Print Queue" };

const sample = "NEXT\nADD A1 2\nADD B2 3\nADD C3 3\nADD A1 1\nADD BAD 4\nNEXT\nNEXT\nADD B2 1\nNEXT\nNEXT\nNEXT";
const expected = "EMPTY\nADDED\nADDED\nADDED\nDUPLICATE\nINVALID\nB2\nC3\nADDED\nA1\nB2\nEMPTY";
const solution = "from pathlib import Path\n\nclass JobQueue:\n    def __init__(self, capacity=5):\n        self.capacity = capacity\n        self.items = []\n\n    def add(self, code, priority):\n        if any(old_code == code for old_code, _ in self.items):\n            return \"DUPLICATE\"\n        if len(self.items) >= self.capacity:\n            return \"FULL\"\n        self.items.append((code, priority))\n        return \"ADDED\"\n\n    def next_job(self):\n        if not self.items:\n            return \"EMPTY\"\n        best = 0\n        for i in range(1, len(self.items)):\n            if self.items[i][1] > self.items[best][1]:\n                best = i\n        return self.items.pop(best)[0]\n\ndef handle(queue, line):\n    fields = line.split()\n    if not fields:\n        return None\n    if fields == [\"NEXT\"]:\n        return queue.next_job()\n    if len(fields) == 3 and fields[0] == \"ADD\":\n        _, code, priority = fields\n        if priority in (\"1\", \"2\", \"3\"):\n            return queue.add(code, int(priority))\n    return \"INVALID\"\n\ndef replay(source, destination):\n    queue = JobQueue()\n    responses = []\n    try:\n        with open(source, encoding=\"utf-8\") as commands:\n            for line in commands:\n                response = handle(queue, line)\n                if response is not None:\n                    responses.append(response)\n    except FileNotFoundError:\n        return \"INPUT NOT FOUND\"\n    Path(destination).write_text(\n        \"\".join(response + \"\\n\" for response in responses),\n        encoding=\"utf-8\",\n    )\n    return \"OK\"\n\nif __name__ == \"__main__\":\n    result = replay(\"Jobs.txt\", \"Results.txt\")\n    if result != \"OK\":\n        print(result)\n";

export default function PriorityQueuePractice() {
  return <main style={{ maxWidth: "46rem", margin: "0 auto", padding: "2rem 1rem 4rem", lineHeight: 1.6 }}>
    <p><a href="../">← A2 course</a></p>
    <p>CAMBRIDGE 9618 · ORIGINAL PRACTICAL PRACTICE</p>
    <h1>Priority Print Queue</h1>
    <p><strong>36 minutes · 18 practice marks · Python</strong></p>
    <p>This is a focused Paper 4 practice task, not an official assessment. Allow 6 minutes to plan, 22 to implement and 8 to test. Start from a blank Python file.</p>
    <h2>What to build</h2>
    <p>A school print server accepts jobs with priorities 1, 2 and 3, where 3 is highest. Read commands from <code>Jobs.txt</code> and write one response per non-blank command to <code>Results.txt</code>, in the same order, overwriting the output file on each successful run. All input is UTF-8. Command names and job IDs are case-sensitive; a job ID is any single non-whitespace token.</p>
    <ol>
      <li><code>ADD id priority</code>: Priority must be exactly one of the tokens <code>1</code>, <code>2</code>, <code>3</code>. If the ID is already waiting, write <code>DUPLICATE</code>. Otherwise if 5 jobs are waiting, write <code>FULL</code>. Otherwise insert the job and write <code>ADDED</code>.</li>
      <li><code>NEXT</code>: Remove the highest-priority job and write its ID. For equal priorities, remove the one added earliest. If no job is waiting, write <code>EMPTY</code>. A removed ID may be added again.</li>
      <li>Ignore blank or whitespace-only lines. Write <code>INVALID</code> for commands with invalid syntax, such as incorrect argument count or priority. Invalid commands must not change the queue. If <code>Jobs.txt</code> is missing, display <code>INPUT NOT FOUND</code> and do not create or overwrite <code>Results.txt</code>.</li>
    </ol>
    <p>Implement the queue as a class with separate methods for adding a job and removing the next job. Use a list to store jobs. Do not use a third-party library.</p>
    <h2>Worked input/output example</h2>
    <details><summary>Show sample files</summary><h3>Jobs.txt</h3><pre>{sample}</pre><h3>Results.txt</h3><pre>{expected}</pre></details>
    <h2>Evidence to save</h2>
    <ul>
      <li>Paste the sample inputs and actual output side by side in your evidence document.</li>
      <li>Fill the queue with five distinct IDs. Add an existing ID (expect DUPLICATE), then a new ID (expect FULL). Remove one job and verify that a new ID can now be added.</li>
      <li>Try <code>ADD Z 03</code> and <code>NEXT EXTRA</code> (expect INVALID for each). Try an empty line (expect no output).</li>
      <li>Temporarily rename <code>Jobs.txt</code>. Verify the message and confirm any previous <code>Results.txt</code> is unchanged.</li>
    </ul>
    <details><summary>Reveal solution and self-marking cues</summary>
      <p>Give yourself 1 mark per cue. Alternate correct implementations earn the same credit.</p>
      <ul>
        <li><b>Adding (5):</b> queue starts empty; class stores ID and integer priority; checks pending duplicate before capacity; rejects sixth job; stores accepted job in arrival order.</li>
        <li><b>Removing (4):</b> handles an empty queue; selects greatest priority; chooses earliest on a tie; removes and returns that ID.</li>
        <li><b>Parsing (4):</b> ignores whitespace-only input; dispatches only exact NEXT; checks ADD arity; checks exact priority tokens and rejects unsupported commands without mutation.</li>
        <li><b>Files (3):</b> reads all input commands in order; writes exactly one line per response and overwrites output; missing source handled without touching output.</li>
        <li><b>Evidence (2):</b> actual output matches the worked input; records at least two boundary tests and their outcomes.</li>
      </ul>
      <pre style={{ overflowX: "auto", padding: "1rem", border: "1px solid currentColor", borderRadius: "0.5rem", fontSize: "0.9rem" }}><code>{solution}</code></pre>
    </details>
  </main>;
}
