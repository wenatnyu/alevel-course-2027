"use client";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function Example({ file, children }: { file: string; children: string }) {
  return <p className="practice-download"><a href={base + "/notes/a2-practical/" + file} download={file}>{file} ↓</a>{children}</p>;
}

function Lesson({ number, title }: { number: string; title: string }) {
  return <h2><a href={base + "/a2/lesson-" + number + "/"}>L{number}</a>{title}</h2>;
}

function Algorithms() {
  return <>
    <section>
      <Lesson number="25" title="Choose an algorithm" />
      <p>Find 15 in [3, 6, 9, 12, 15, 18, 21]. Linear search reads five values. Binary search checks 12, 18 and 15. After each miss, move past the midpoint. Stop when low exceeds high.</p>
      <table>
        <thead><tr><th>Method</th><th>What can you skip?</th><th>Worst time</th></tr></thead>
        <tbody>
          <tr><th>Linear search</th><td>Stop at the first match. Works on unsorted data.</td><td>O(n)</td></tr>
          <tr><th>Binary search</th><td>Discard half of a sorted array at each comparison.</td><td>O(log n)</td></tr>
          <tr><th>Bubble sort</th><td>Leave the sorted tail alone. Stop after a pass with no swaps.</td><td>O(n²)</td></tr>
          <tr><th>Insertion sort</th><td>Shift only the larger values in the sorted prefix.</td><td>O(n²)</td></tr>
        </tbody>
      </table>
      <p>All four iterative versions here use O(1) extra space. With sorted input, both sorts run in O(n) time. Doubling n roughly doubles a full scan but adds about one more halving step to binary search.</p>
      <Example file="search_sort.py">Try 16. Both searches should return −1. Sort [7, 3, 5, 2] and check for [2, 3, 5, 7].</Example>
    </section>
    <section>
      <Lesson number="26" title="Follow the links" />
      <p><strong>Stack and queue.</strong> Insert A then B. A stack pops B first. A queue removes A first. In a circular queue, advance the front or rear using (index + 1) MOD capacity. Track the count to distinguish full from empty.</p>
      <p><strong>Build a queue with two stacks.</strong> Move the items to a spare stack, push the new arrival and move the others back. The oldest item is on top again.</p>
      <p><strong>Linked list.</strong> Insert 6 into 3 → 9. Take a free slot. Save the link to 9 in the new node before changing the link from 3. To delete 6, bypass it and return its slot to the free list. Deleting the first node changes the head.</p>
      <p><strong>Binary search tree.</strong> From 8, go left to 4 and right to 6. During a search, a null link means failure. During insertion, it gives you a place for a new leaf.</p>
      <p><strong>Dictionary or graph?</strong> Map a student ID to one score with a dictionary. Use a graph for cities joined by many roads. Vertices represent cities and edge weights can record distances. Explain the choice. Graph implementation is outside the required work.</p>
      <Example file="structures.py">Test a full queue, reuse a deleted slot and update an existing dictionary key.</Example>
    </section>
    <section>
      <Lesson number="27" title="Trace calls and returns" />
      <p><strong>Winding.</strong> Sum(3) waits for Sum(2), then Sum(1), then Sum(0). Each call has its own stack frame with parameters, local state and a return address. The compiler generates code to save and restore that state.</p>
      <p><strong>Unwinding.</strong> The base case returns 0. The earlier calls now return 1, 3 and 6. Trace them in reverse call order. A chain of n calls needs O(n) stack space.</p>
      <Example file="recursion.py">Follow the printed trace, then compare the recursive and iterative binary searches.</Example>
    </section>
  </>;
}

function Programming() {
  return <>
    <section>
      <Lesson number="28" title="One booking, four approaches" />
      <p><strong>Procedural.</strong> A function returns one fare. A procedure loops over passengers, adds the fares and displays the total. A selection applies a discount only to students.</p>
      <p><strong>Object-oriented.</strong> A Ticket encapsulates its price. Access it through a getter or a setter. StudentTicket inherits Ticket and overrides cost(). A Booking contains tickets. Calling the same method on different instances gives 18 and 9 for a full and half fare.</p>
      <Example file="tickets.py">Both approaches give a total of 27. Change the student’s base price to 20. The total becomes 28.</Example>
      <h3>Paper 3 only · Low-level programming</h3>
      <p>Assume IX = 3, BR = 100 and M[20] = 42. Use the instruction set in the question. Relative addressing here uses the coursebook’s base register.</p>
      <table>
        <thead><tr><th>Mode</th><th>Example</th><th>Value loaded into ACC</th></tr></thead>
        <tbody>
          <tr><th>Immediate</th><td>LDM #20</td><td>20</td></tr>
          <tr><th>Direct</th><td>LDD 20</td><td>M[20] = 42</td></tr>
          <tr><th>Indirect</th><td>LDI 20</td><td>M[42] = 71</td></tr>
          <tr><th>Indexed</th><td>LDX 20</td><td>M[20 + IX] = M[23] = 84</td></tr>
          <tr><th>Relative</th><td>Offset 20</td><td>M[BR + 20] = M[120] = 36</td></tr>
        </tbody>
      </table>
      <p>With a fare of 18 at address 80 and a discount of 6 at 81, run <code>LDD 80</code>, <code>SUB 81</code>, <code>STO 82</code> and <code>END</code>. Address 82 now holds 12.</p>
      <h3>Paper 3 only · Declarative programming</h3>
      <pre>{"student(ana).\nbooked(ana, train).\ndiscount(P) IF student(P) AND booked(P, train)."}</pre>
      <p>The goal <code>discount(Who)</code> succeeds with Who = ana. Both conditions must hold for the same person. Follow the question’s notation for facts and rules.</p>
    </section>
    <section>
      <Lesson number="29" title="Choose a file operation" />
      <p><strong>Serial.</strong> Append arrivals in time order. <strong>Sequential.</strong> Keep rows in key order. End a search once you pass the required key. <strong>Random.</strong> Seek directly to a fixed-length record using its address.</p>
      <p>READ takes existing input. WRITE replaces the contents. APPEND preserves them and adds new data at the end. Close the file when finished. Python’s <code>with</code> does this even if an exception occurs.</p>
      <p><strong>Replace slot 2.</strong> In pseudocode, SEEK to record 2, GETRECORD, change the mark, SEEK back and PUTRECORD. For a Python binary stream with 32-byte records, zero-based slot 2 starts at byte 64. The demo creates its own file. Paper 4 source files do not include binary files.</p>
      <p><strong>Test different failures.</strong> A missing file raises FileNotFoundError. Converting “absent” to an integer raises ValueError. The number 105 converts successfully but fails the 0–100 range check. Catch a bad line inside the loop so the next line still runs.</p>
      <Example file="files.py">Run the file tests in a temporary folder. Check that the old mark 70 changes to 81.</Example>
    </section>
    <section>
      <h2><a href={base + "/a2/lab-01/"}>P01</a>Save test evidence</h2>
      <p>Run from the folder containing your data. Compare the result with your prediction, then paste each required listing or full output screenshot into the matching evidence section. Save after every part.</p>
      <Example file="Scores.txt">Five integers. Look for a total of 70 and a mean of 14.0.</Example>
      <Example file="Data.txt">45 colours for 9618/41 O/N 2024 Q1 practice.</Example>
      <Example file="Easy.txt">One main word and four answers for 9618/42 M/J 2024 Q1 practice.</Example>
    </section>
  </>;
}

export function PracticalNotes({ chapter }: { chapter: number }) {
  return <div className="practical-notes">
    <div className="practice-intro">
      <p>Course notes · Download a Python 3 example and run it locally. Predict the output first.</p>
      <button type="button" onClick={() => window.print()}>Print notes</button>
    </div>
    {chapter === 19 ? <Algorithms /> : <Programming />}
    <p className="practice-credit">Cambridge 9618 · 2027–2029 syllabus pp. {chapter === 19 ? "37, 40 · Coursebook Chapters 23–24" : "38, 40 · Coursebook Chapters 25–29"}</p>
  </div>;
}
