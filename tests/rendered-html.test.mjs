import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/", host = "lesson.example.test") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  const route = pathname.startsWith("/") ? pathname : `/${pathname}`;

  return worker.fetch(
    new Request(new URL(route, `https://${host}`), {
      headers: { accept: "text/html", host, "x-forwarded-host": host, "x-forwarded-proto": "https" },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("the AS and A2 directories expose the correct materials for every lesson", async () => {
  for (const [route, level, first, last, total, textbooks] of [
    ["/", "as", 1, 12, 63, 63],
    ["/a2", "a2", 13, 20, 29, 29],
  ]) {
    const html = (await (await render(route)).text()).split("</main>")[0];
    const title = (level === "a2" ? "A2 · " : "") + "A Level Computer Science · 9618";
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.ok(html.includes(`property="og:title" content="${title}"`));
    assert.ok(html.includes(`name="twitter:title" content="${title}"`));
    assert.match(html, /<h1>[^]*?A Level Computer Science[^]*?Cambridge 9618<\/span><\/h1>/);
    assert.equal((html.match(/class="directory-chapter"/g) ?? []).length, last - first + 1);
    assert.equal((html.match(/class="directory-lesson"/g) ?? []).length, total + Number(level === "a2"));
    assert.doesNotMatch(html, /course-progress|32-WEEK COURSE MAP|view=roadmap|aria-expanded="true"/i);
    for (let chapter = first; chapter <= last; chapter++) {
      const id = `${level}-${chapter}`;
      assert.ok(html.includes(`id="${id}"`), id);
      assert.ok(html.includes(`aria-controls="${id}-materials"`), id);
      assert.ok(html.includes(`href="/notes/chapters/#${id}"`), id);
    }
    const stage = level === "a2" ? "a2/" : "";
    for (let index = 1; index <= total; index++) {
      const slug = stage + "lesson-" + String(index).padStart(2, "0") + "/";
      assert.ok(html.includes(`href="/${slug}"`), slug);
      assert.ok(html.includes(`href="/${slug}?view=homework"`), slug);
      assert.equal(html.includes(`href="/textbook/${slug}"`), index <= textbooks, slug);
    }
    if (level === "as") {
      for (const topic of ["representation", "communication", "hardware", "processor", "software", "security", "ethics", "databases", "algorithms", "structures", "programming", "development"]) {
        assert.ok(html.includes(`href="/notes/${topic}/words/"`));
      }
      assert.ok(html.includes('href="/notes/hardware/"'));
    } else {
      assert.ok(html.includes('href="/a2/lab-01/?view=homework"'));
      assert.ok(!html.includes("lesson-P01"));
      assert.equal((html.match(/href="https:\/\/znotes.org\//g) ?? []).length, 2);
    }
  }
});

test("server-renders the standalone Lesson 01 with its homework switch", async () => {
  const response = await render("/lesson-01");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>AS Computer Science · Lesson 01<\/title>/i);
  assert.match(html, /Binary, denary/i);
  assert.match(html, /Syllabus 1\.1/i);
  assert.match(html, /cambridgeinternational\.org\/Images\/721397-2027-2029-syllabus\.pdf/);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
});

test("serves the printable Communication note and maps Lessons 07–10 to Chapter 2", async () => {
  const noteResponse = await render("/notes/communication");
  assert.equal(noteResponse.status, 200);
  const noteHtml = await noteResponse.text();
  assert.match(noteHtml, /AS 9618 Chapter Note/);
  assert.match(noteHtml, /CSMA\/CD on a shared Ethernet medium/);
  assert.match(noteHtml, /DNS resolves a host name to an IP address/);
  assert.match(noteHtml, /znotes\.org\/caie\/as-level\/computer-science-9618\/theory\/communication/);

  for (const lessonNumber of ["07", "08", "09", "10"]) {
    const lessonHtml = await (await render(`/lesson-${lessonNumber}`)).text();
    assert.match(lessonHtml, /\.\.\/notes\/chapters\/#as-2/);
    assert.match(lessonHtml, /Chapter 2 · Communication/);
  }
});

test("maps lesson navigation to chapter notes and serves the chapter PDF library", async () => {
  const [asLesson, a2Lesson, library] = await Promise.all([
    render("/lesson-10"),
    render("/a2/lesson-07"),
    render("/notes/chapters"),
  ]);
  const [asHtml, a2Html, libraryHtml] = await Promise.all([asLesson.text(), a2Lesson.text(), library.text()]);

  assert.match(asHtml, /notes\/chapters\/#as-2/);
  assert.match(asHtml, /Chapter 2 · Communication/);
  assert.match(a2Html, /notes\/chapters\/#a2-14/);
  assert.doesNotMatch(asHtml, /class="lesson-switcher"/);
  assert.doesNotMatch(asHtml, /class="chapter-chip"/);
  assert.match(libraryHtml, /chapter-library-layout/);
  assert.match(libraryHtml, /Chapter 1 vocabulary · L01–06/);
  assert.match(libraryHtml, /Computational Thinking and Problem-solving/);
  assert.match(libraryHtml, /\/notes\/rendered\/as-theory\/chapter-01\/page-01\.webp/);
  assert.match(libraryHtml, /\/notes\/rendered\/as-theory\/chapter-01\/page-04\.webp/);
  assert.doesNotMatch(libraryHtml, /<object\b/i);
  const chapterData = await readFile(new URL("../app/_data/chapter-resources.ts", import.meta.url), "utf8");
  assert.match(chapterData, /znotes\.org\/caie\/a2-level\/computer-science-9618\/practical\/further-programming/);

  const expectedPdfs = [
    ...Array.from({ length: 8 }, (_, index) => `../public/notes/as-theory/chapter-${String(index + 1).padStart(2, "0")}.pdf`),
    ...Array.from({ length: 4 }, (_, index) => `../public/notes/as-practical/chapter-${String(index + 9).padStart(2, "0")}.pdf`),
    ...Array.from({ length: 6 }, (_, index) => `../public/notes/a2-theory/chapter-${index + 13}.pdf`),
  ];
  for (const relativePath of expectedPdfs) {
    const pdf = await stat(new URL(relativePath, import.meta.url));
    assert.ok(pdf.size > 100_000, `${relativePath} should contain a substantive chapter note`);
  }

  const renderedCollections = [
    ["as-theory", [4, 6, 5, 6, 4, 3, 4, 4]],
    ["as-practical", [2, 4, 3, 4]],
    ["a2-theory", [3, 3, 5, 3, 3, 3]],
  ];
  let chapterNumber = 1;
  for (const [collection, pageCounts] of renderedCollections) {
    for (const pageCount of pageCounts) {
      const folder = new URL(`../public/notes/rendered/${collection}/chapter-${String(chapterNumber).padStart(2, "0")}/`, import.meta.url);
      const pages = (await readdir(folder)).filter((name) => name.endsWith(".webp"));
      assert.equal(pages.length, pageCount, `Chapter ${chapterNumber} should have every rendered page`);
      for (const page of pages) {
        const image = await stat(new URL(page, folder));
        assert.ok(image.size > 5_000, `${page} should be a substantive rendered note page`);
      }
      chapterNumber += 1;
    }
  }
});

test("serves the Lesson 10 and 11 coursebook extracts from lessons and chapter notes", async () => {
  const [lesson10, lesson11, reader10, reader11, library] = await Promise.all([
    render("/lesson-10"), render("/lesson-11"), render("/textbook/lesson-10"),
    render("/textbook/lesson-11"), render("/notes/chapters"),
  ]);
  const [lesson10Html, lesson11Html, reader10Html, reader11Html, libraryHtml] = await Promise.all([
    lesson10.text(), lesson11.text(), reader10.text(), reader11.text(), library.text(),
  ]);

  assert.match(lesson10Html, /Textbook pp\.41–47/);
  assert.match(lesson11Html, /Textbook pp\.50–58/);
  assert.match(reader10Html, /IP Addressing, URLs &amp; DNS/);
  assert.match(reader10Html, /textbook\/rendered\/lesson-10\/page-07\.webp/);
  assert.match(reader11Html, /Hardware Roles, Embedded Systems &amp; Storage/);
  assert.match(reader11Html, /textbook\/rendered\/lesson-11\/page-09\.webp/);
  assert.match(libraryHtml, /chapter-library-layout/);
  assert.match(libraryHtml, /Chapter 1 vocabulary · L01–06/);
  const chapterData = await readFile(new URL("../app/_data/chapter-resources.ts", import.meta.url), "utf8");
  assert.match(chapterData, /Lesson 10 textbook · pp\.41–47/);

  for (const [lesson, pageCount] of [["10", 7], ["11", 9]]) {
    const pdf = await stat(new URL(`../public/textbook/lesson-${lesson}.pdf`, import.meta.url));
    assert.ok(pdf.size > 100_000, `Lesson ${lesson} coursebook PDF should be substantive`);
    const folder = new URL(`../public/textbook/rendered/lesson-${lesson}/`, import.meta.url);
    const pages = (await readdir(folder)).filter((name) => name.endsWith(".webp"));
    assert.equal(pages.length, pageCount);
  }
});

test("serves the Chapter 5 coursebook extracts and syllabus crops", async () => {
  const expectedPageCounts = { "25": 4, "26": 4, "27": 3, "28": 4 };
  for (const [lesson, pageCount] of Object.entries(expectedPageCounts)) {
    const [lessonResponse, readerResponse] = await Promise.all([
      render(`/lesson-${lesson}`),
      render(`/textbook/lesson-${lesson}`),
    ]);
    const [lessonHtml, readerHtml] = await Promise.all([lessonResponse.text(), readerResponse.text()]);
    assert.equal(lessonResponse.status, 200);
    assert.equal(readerResponse.status, 200);
    assert.match(lessonHtml, new RegExp(`syllabus-lesson-${lesson}\\.png`));
    assert.match(lessonHtml, new RegExp(`textbook/lesson-${lesson}`));
    assert.match(lessonHtml, /notes\/chapters\/#as-5/);
    assert.match(readerHtml, new RegExp(`textbook/rendered/lesson-${lesson}/page-${String(pageCount).padStart(2, "0")}\\.webp`));

    const pdf = await stat(new URL(`../public/textbook/lesson-${lesson}.pdf`, import.meta.url));
    assert.ok(pdf.size > 100_000, `Lesson ${lesson} coursebook PDF should be substantive`);
    const syllabusCrop = await stat(new URL(`../public/syllabus/syllabus-lesson-${lesson}.png`, import.meta.url));
    assert.ok(syllabusCrop.size > 10_000, `Lesson ${lesson} syllabus crop should be substantive`);
  }
});

test("serves the Chapter 6–8 coursebook extracts, syllabus crops and chapter notes", async () => {
  const expectedPageCounts = [4, 4, 3, 5, 5, 4, 4, 5, 5, 5, 3, 6];
  for (const [index, pageCount] of expectedPageCounts.entries()) {
    const lesson = String(index + 29).padStart(2, "0");
    const chapter = index < 4 ? 6 : index < 7 ? 7 : 8;
    const [lessonResponse, readerResponse] = await Promise.all([
      render(`/lesson-${lesson}`),
      render(`/textbook/lesson-${lesson}`),
    ]);
    const [lessonHtml, readerHtml] = await Promise.all([lessonResponse.text(), readerResponse.text()]);
    assert.equal(lessonResponse.status, 200);
    assert.equal(readerResponse.status, 200);
    assert.match(lessonHtml, new RegExp(`syllabus-lesson-${lesson}\\.png`));
    assert.match(lessonHtml, new RegExp(`textbook/lesson-${lesson}`));
    assert.match(lessonHtml, new RegExp(`notes/chapters/#as-${chapter}`));
    assert.match(readerHtml, new RegExp(`textbook/rendered/lesson-${lesson}/page-${String(pageCount).padStart(2, "0")}\\.webp`));

    const pdf = await stat(new URL(`../public/textbook/lesson-${lesson}.pdf`, import.meta.url));
    assert.ok(pdf.size > 100_000, `Lesson ${lesson} coursebook PDF should be substantive`);
    const syllabusCrop = await stat(new URL(`../public/syllabus/syllabus-lesson-${lesson}.png`, import.meta.url));
    assert.ok(syllabusCrop.size > 10_000, `Lesson ${lesson} syllabus crop should be substantive`);
  }
});

test("serves the Chapter 9–12 coursebook extracts, syllabus crops and chapter notes", async () => {
  const expectedPageCounts = [2, 6, 15, 10, 2, 4, 4, 8, 2, 3, 10, 11, 6, 6, 8, 10, 3, 3, 4, 5, 8, 3, 6];
  for (const [index, pageCount] of expectedPageCounts.entries()) {
    const lesson = String(index + 41).padStart(2, "0");
    const chapter = index < 4 ? 9 : index < 11 ? 10 : index < 16 ? 11 : 12;
    const [lessonResponse, readerResponse] = await Promise.all([
      render(`/lesson-${lesson}`),
      render(`/textbook/lesson-${lesson}`),
    ]);
    const [lessonHtml, readerHtml] = await Promise.all([lessonResponse.text(), readerResponse.text()]);
    assert.equal(lessonResponse.status, 200);
    assert.equal(readerResponse.status, 200);
    assert.match(lessonHtml, new RegExp(`syllabus-lesson-${lesson}\\.png`));
    assert.match(lessonHtml, new RegExp(`textbook/lesson-${lesson}`));
    assert.match(lessonHtml, new RegExp(`notes/chapters/#as-${chapter}`));
    assert.match(readerHtml, new RegExp(`textbook/rendered/lesson-${lesson}/page-${String(pageCount).padStart(2, "0")}\\.webp`));

    const pdf = await stat(new URL(`../public/textbook/lesson-${lesson}.pdf`, import.meta.url));
    assert.ok(pdf.size > 100_000, `Lesson ${lesson} coursebook PDF should be substantive`);
    const syllabusCrop = await stat(new URL(`../public/syllabus/syllabus-lesson-${lesson}.png`, import.meta.url));
    assert.ok(syllabusCrop.size > 10_000, `Lesson ${lesson} syllabus crop should be substantive`);
  }
});

test("serves the complete A2 Chapters 13–20 teaching and reading sets", async () => {
  const pageCounts = [5, 4, 2, 4, 3, 4, 5, 3, 2, 11, 4, 3, 2, 4, 6, 23, 8, 3, 4, 8, 6, 7, 7, 6, 8, 15, 9, 57, 13];
  for (const [index, pageCount] of pageCounts.entries()) {
    const lesson = String(index + 1).padStart(2, "0");
    const chapter = index < 6 ? 13 : index < 10 ? 14 : index < 16 ? 15 : index < 20 ? 16 : index < 22 ? 17 : index < 24 ? 18 : index < 27 ? 19 : 20;
    const [lessonResponse, readerResponse] = await Promise.all([
      render(`/a2/lesson-${lesson}`),
      render(`/textbook/a2/lesson-${lesson}`),
    ]);
    const [lessonHtml, readerHtml] = await Promise.all([lessonResponse.text(), readerResponse.text()]);
    assert.equal(lessonResponse.status, 200);
    assert.equal(readerResponse.status, 200);
    assert.match(lessonHtml, new RegExp(`syllabus-a2-lesson-${lesson}\\.png`));
    assert.match(lessonHtml, new RegExp(`textbook/a2/lesson-${lesson}`));
    assert.match(lessonHtml, new RegExp(`notes/chapters/#a2-${chapter}`));
    assert.match(lessonHtml, /90-minute guided deck/);
    assert.match(lessonHtml, /30-minute exam clinic/);
    assert.match(readerHtml, /class="textbook-reader" data-compact="true"/);
    const focus = { "10": 333, "16": 360, "17": 371, "20": 382, "22": 393, "25": 429, "26": 418, "27": 439, "28": 498, "29": 456 }[lesson];
    if (focus) {
      assert.ok(readerHtml.includes(`href="#page-${focus}"`));
      assert.ok(readerHtml.includes(`id="page-${focus}"`));
    }
    const png = await readFile(new URL("../public/syllabus/syllabus-a2-lesson-" + lesson + (lesson === "28" ? "-methods" : "") + ".png", import.meta.url));
    const images = [...lessonHtml.matchAll(/<img [^>]+syllabus-a2-lesson-\d+(?:-methods)?\.png[^>]*>/g)];
    assert.equal(images.length, 1, lesson);
    assert.ok(images[0][0].includes('width="' + png.readUInt32BE(16) + '"'));
    assert.ok(images[0][0].includes('height="' + png.readUInt32BE(20) + '"'));
    assert.match(lessonHtml, /60-minute core/);
    assert.match(lessonHtml, /class="reading-header"/);
    assert.match(lessonHtml, /Show extension/);
    assert.match(lessonHtml, /Teacher notes/);
    assert.match(lessonHtml, /aria-label="Next slide"/);
    assert.ok(lessonHtml.includes('href="/a2/#a2-' + chapter + '"'));
    assert.doesNotMatch(lessonHtml, /class="(?:slide-chrome|route-toolbar|syllabus-brief|extension-ribbon)"/);
    assert.match(readerHtml, new RegExp(`textbook/rendered/a2/lesson-${lesson}/page-${String(pageCount).padStart(2, "0")}\\.webp`));

    const pdf = await stat(new URL(`../public/textbook/a2/lesson-${lesson}.pdf`, import.meta.url));
    assert.ok(pdf.size > 100_000, `A2 Lesson ${lesson} coursebook PDF should be substantive`);
    const syllabusCrop = await stat(new URL(`../public/syllabus/syllabus-a2-lesson-${lesson}.png`, import.meta.url));
    assert.ok(syllabusCrop.size > 10_000, `A2 Lesson ${lesson} syllabus crop should be substantive`);
  }
});

test("uses the configured static social image", async () => {
  const html = await (await render("/lesson-01", "as-cs.example.test")).text();
  const configuredSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://wenatnyu.github.io/alevel-course-2027/").replace(/\/+$/, "");
  const escapedImageUrl = `${configuredSiteUrl}/og.png`.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.match(html, new RegExp(escapedImageUrl));

  const image = await stat(new URL("../public/og.png", import.meta.url));
  assert.ok(image.size > 100_000, "social preview image should be a substantive generated asset");
});

test("keeps the first lesson connected to the shared controls and print stylesheet", async () => {
  const shell = await readFile(new URL("../app/_components/lesson-shell.tsx", import.meta.url), "utf8");
  const [page, css, layout, nextConfig, packageJson, pagesWorkflow, noJekyll] = await Promise.all([
    readFile(new URL("../app/lesson-01/lesson-01-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../.github/workflows/deploy-pages.yml", import.meta.url), "utf8"),
    readFile(new URL("../public/.nojekyll", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /const weeklyPlan/);
  assert.match(page, /Homework 01/);
  assert.doesNotMatch(page, /32 teaching weeks/);
  assert.match(page, /LessonShell/);
  assert.match(shell, /requestFullscreen/);
  assert.match(page, /Coursebook Task 1\.01/);
  assert.match(page, /10010101 00110011/);
  assert.match(page, /HomeworkSheet/);
  assert.match(shell, /Show all answers/);
  assert.match(shell, /function InlineAnswer/);
  assert.doesNotMatch(page, /answer-key/);
  assert.match(css, /@media print/);
  assert.match(css, /\.inline-answer\.visible/);
  assert.match(css, /\.homework-page\.all-answers-visible \.writing-lines/);
  assert.match(css, /print-color-adjust: economy/);
  const print = css.slice(css.indexOf("@media print"));
  for (const selector of [".student-fields", ".homework-stats", ".homework-source-badges"]) {
    assert.match(print, new RegExp(selector.replace(".", "\\.") + "[^{]*\\{[^}]*display: none"), selector);
  }
  assert.match(print, /\.question-list \{[^}]*list-style: decimal/);
  assert.match(print, /\.writing-lines > span \{[^}]*border-bottom:/);
  assert.match(print, /li:has\(\.inline-answer\.visible\) \.writing-lines \{ display: none/);
  assert.match(css, /\.homework-hero \{[\s\S]{0,500}min-height: 0;/);
  assert.match(css, /\.homework-page,\s*\.homework-page \* \{ color: #000 !important; \}/);
  assert.match(css, /\.question-copy b \{ font-size: 16px/);
  assert.match(layout, /export const metadata/);
  assert.match(layout, /export const dynamic = "force-static"/);
  assert.doesNotMatch(layout, /next\/headers|headers\(\)/);
  assert.match(nextConfig, /output: "export"/);
  assert.match(nextConfig, /process\.env\.PAGES_BASE_PATH/);
  assert.match(nextConfig, /process\.env\.NEXT_PUBLIC_SITE_URL/);
  assert.match(nextConfig, /assetPrefix: pagesAssetPrefix/);
  assert.match(packageJson, /"build:pages"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(pagesWorkflow, /actions\/configure-pages@v5/);
  assert.match(pagesWorkflow, /path: \.\/dist\/client/);
  assert.equal(noJekyll, "");

  checkReadingTimings(page);
});

function checkReadingTimings(routeSource) {
  const core = [...routeSource.matchAll(/\btime:\s*"([0-9]+) min · cumulative (\d+)",\s*core:\s*true/g)];
  assert.equal(core.length, 10);
  let elapsed = 0;
  for (const [, minutes, cumulative] of core) {
    elapsed += Number(minutes);
    assert.equal(elapsed, Number(cumulative));
  }
  assert.equal(elapsed, 40);
  assert.equal((routeSource.match(/\bcore:\s*false/g) ?? []).length, 3);
}

const lessonRoutes = [
  {
    pathname: "/lesson-02",
    slug: "lesson-02",
    number: "02",
    keyContent: /binary magnitudes?|binary (?:and decimal )?prefixes?|data (?:capacity|units?)|kibibytes?|\bKiB\b/i,
    syllabusPatterns: [/SYLLABUS 1\.1/i],
  },
  {
    pathname: "/lesson-03",
    slug: "lesson-03",
    number: "03",
    keyContent: /signed binary|two(?:'|’|&apos;|&#x27;)?s complement|binary arithmetic|overflow|binary coded decimal|\bBCD\b/i,
    syllabusPatterns: [/SYLLABUS 1\.1/i],
  },
  {
    pathname: "/lesson-04",
    slug: "lesson-04",
    number: "04",
    keyContent: /character data|ASCII|Unicode|bitmap|colour depth|pixel/i,
    syllabusPatterns: [/SYLLABUS 1\.1[-–]1\.2/i],
  },
  {
    pathname: "/lesson-05",
    slug: "lesson-05",
    number: "05",
    keyContent: /vector graphics?|drawing (?:list|object)|sampling (?:rate|resolution)|sound|file[- ]size/i,
    syllabusPatterns: [/SYLLABUS 1\.2/i],
  },
  {
    pathname: "/lesson-06",
    slug: "lesson-06",
    number: "06",
    keyContent: /compression|lossy|lossless|run-length encoding|\bRLE\b/i,
    syllabusPatterns: [/SYLLABUS 1\.3/i],
    pastPaperPattern: /9618\/13[^<]{0,80}M\/J 2024[^<]{0,80}Q2\(b\)|MAY\/JUNE 2024[^<]{0,80}Q2\(b\)/i,
  },
  {
    pathname: "/lesson-07",
    slug: "lesson-07",
    number: "07",
    keyContent: /LAN|WAN|client-server|peer-to-peer|topolog|router|switch/i,
    syllabusPatterns: [/SYLLABUS 2\.1/i],
    pastPaperPattern: /9618\/13[^<]{0,80}M\/J 2023[^<]{0,80}Q2|9618\/11[^<]{0,80}O\/N 2023[^<]{0,80}Q2/i,
  },
  {
    pathname: "/lesson-08",
    slug: "lesson-08",
    number: "08",
    keyContent: /cloud|wired|wireless|fibre|satellite/i,
    syllabusPatterns: [/SYLLABUS 2\.1/i],
  },
  {
    pathname: "/lesson-09",
    slug: "lesson-09",
    number: "09",
    keyContent: /Ethernet|CSMA.CD|streaming|internet infrastructure|WWW/i,
    syllabusPatterns: [/SYLLABUS 2\.1/i],
  },
  {
    pathname: "/lesson-10",
    slug: "lesson-10",
    number: "10",
    keyContent: /IPv4|IPv6|subnet|URL|DNS/i,
    syllabusPatterns: [/SYLLABUS 2\.1/i],
  },
  {
    pathname: "/lesson-11",
    slug: "lesson-11",
    number: "11",
    keyContent: /embedded|buffer|input|output|secondary/i,
    syllabusPatterns: [/SYLLABUS 3\.1/i],
  },
  {
    pathname: "/lesson-12",
    slug: "lesson-12",
    number: "12",
    keyContent: /RAM|ROM|SRAM|DRAM|EPROM|EEPROM/i,
    syllabusPatterns: [/SYLLABUS 3\.1/i],
  },
  {
    pathname: "/lesson-13",
    slug: "lesson-13",
    number: "13",
    keyContent: /laser|3D print|hard disk|solid.state|touchscreen|VR/i,
    syllabusPatterns: [/SYLLABUS 3\.1/i],
  },
  {
    pathname: "/lesson-14",
    slug: "lesson-14",
    number: "14",
    keyContent: /monitoring|control|sensor|actuator|feedback/i,
    syllabusPatterns: [/SYLLABUS 3\.1/i],
    pastPaperPattern: /9618\/12[^<]{0,100}O\/N 2024[^<]{0,100}Q9/i,
  },
  {
    pathname: "/lesson-15",
    slug: "lesson-15",
    number: "15",
    keyContent: /logic gate|NAND|NOR|XOR|truth table/i,
    syllabusPatterns: [/SYLLABUS 3\.2/i],
    pastPaperPattern: /9618\/12[^<]{0,100}M\/J 2024[^<]{0,100}Q1/i,
  },
  {
    pathname: "/lesson-16",
    slug: "lesson-16",
    number: "16",
    keyContent: /problem statement|expression|logic circuit|truth table/i,
    syllabusPatterns: [/SYLLABUS 3\.2/i],
    pastPaperPattern: /9618\/11[^<]{0,100}O\/N 2025[^<]{0,100}Q3/i,
  },
  {
    pathname: "/lesson-17",
    slug: "lesson-17",
    number: "17",
    keyContent: /Von Neumann|stored program|Program Counter|Memory Data Register|\bMDR\b/i,
    syllabusPatterns: [/SYLLABUS 4\.1/i],
  },
  {
    pathname: "/lesson-18",
    slug: "lesson-18",
    number: "18",
    keyContent: /address bus|data bus|control bus|clock speed|cache|HDMI/i,
    syllabusPatterns: [/SYLLABUS 4\.1/i],
  },
  {
    pathname: "/lesson-19",
    slug: "lesson-19",
    number: "19",
    keyContent: /fetch.execute|register transfer|interrupt|Interrupt Service Routine|\bISR\b/i,
    syllabusPatterns: [/SYLLABUS 4\.1/i],
  },
  {
    pathname: "/lesson-20",
    slug: "lesson-20",
    number: "20",
    keyContent: /assembly language|machine code|opcode|operand|instruction group/i,
    syllabusPatterns: [/SYLLABUS 4\.2/i],
  },
  {
    pathname: "/lesson-21",
    slug: "lesson-21",
    number: "21",
    keyContent: /addressing mode|immediate|direct|indirect|indexed|relative/i,
    syllabusPatterns: [/SYLLABUS 4\.2/i],
  },
  {
    pathname: "/lesson-22",
    slug: "lesson-22",
    number: "22",
    keyContent: /two.pass assembler|symbol table|forward reference|object code/i,
    syllabusPatterns: [/SYLLABUS 4\.2/i],
  },
  {
    pathname: "/lesson-23",
    slug: "lesson-23",
    number: "23",
    keyContent: /trace|accumulator|\bACC\b|\bCMP\b|\bJPE\b|\bJPN\b/i,
    syllabusPatterns: [/SYLLABUS 4\.2/i],
  },
  {
    pathname: "/lesson-24",
    slug: "lesson-24",
    number: "24",
    keyContent: /logical shift|arithmetic shift|cyclic shift|bit mask|bitwise/i,
    syllabusPatterns: [/SYLLABUS 4\.3/i],
  },
  {
    pathname: "/lesson-25",
    slug: "lesson-25",
    number: "25",
    keyContent: /operating system|memory management|file management|process management/i,
    syllabusPatterns: [/SYLLABUS 5\.1/i],
  },
  {
    pathname: "/lesson-26",
    slug: "lesson-26",
    number: "26",
    keyContent: /utility|disk formatter|defragment|program librar|\bDLL\b/i,
    syllabusPatterns: [/SYLLABUS 5\.1/i],
  },
  {
    pathname: "/lesson-27",
    slug: "lesson-27",
    number: "27",
    keyContent: /assembler|compiler|interpreter|bytecode|\bJVM\b/i,
    syllabusPatterns: [/SYLLABUS 5\.2/i],
  },
  {
    pathname: "/lesson-28",
    slug: "lesson-28",
    number: "28",
    keyContent: /Integrated Development Environment|\bIDE\b|context.sensitive|syntax check|breakpoint|single stepping|prettyprint/i,
    syllabusPatterns: [/SYLLABUS 5\.2/i],
  },
  {
    pathname: "/lesson-29",
    slug: "lesson-29",
    number: "29",
    keyContent: /security|privacy|integrity|virus|spyware|phishing|pharming/i,
    syllabusPatterns: [/SYLLABUS 6\.1/i],
    pastPaperPattern: /9618\/11[^<]{0,100}O\/N 2021[^<]{0,100}Q2/i,
  },
  {
    pathname: "/lesson-30",
    slug: "lesson-30",
    number: "30",
    keyContent: /authentication|authorisation|digital signature|firewall|encryption|access rights/i,
    syllabusPatterns: [/SYLLABUS 6\.1/i],
    pastPaperPattern: /9618\/13[^<]{0,100}M\/J 2023[^<]{0,100}Q6/i,
  },
  {
    pathname: "/lesson-31",
    slug: "lesson-31",
    number: "31",
    keyContent: /validation|verification|range check|existence check|check digit/i,
    syllabusPatterns: [/SYLLABUS 6\.2/i],
    pastPaperPattern: /9618\/13[^<]{0,100}O\/N 2025[^<]{0,100}Q7\(e\)/i,
  },
  {
    pathname: "/lesson-32",
    slug: "lesson-32",
    number: "32",
    keyContent: /even parity|odd parity|block parity|checksum|retransmission/i,
    syllabusPatterns: [/SYLLABUS 6\.2/i],
    pastPaperPattern: /9618\/12[^<]{0,100}O\/N 2025[^<]{0,100}Q6\(c\)/i,
  },
  {
    pathname: "/lesson-33",
    slug: "lesson-33",
    number: "33",
    keyContent: /professional ethics|\bBCS\b|\bIEEE\b|stakeholder|public trust/i,
    syllabusPatterns: [/SYLLABUS 7\.1/i],
    pastPaperPattern: /9618\/12[^<]{0,100}O\/N 2024[^<]{0,100}Q5\(a\)/i,
  },
  {
    pathname: "/lesson-34",
    slug: "lesson-34",
    number: "34",
    keyContent: /copyright|software licence|Free Software Foundation|Open Source Initiative|shareware|commercial/i,
    syllabusPatterns: [/SYLLABUS 7\.1/i],
    pastPaperPattern: /9618\/12[^<]{0,100}O\/N 2025[^<]{0,100}Q2/i,
  },
  {
    pathname: "/lesson-35",
    slug: "lesson-35",
    number: "35",
    keyContent: /artificial intelligence|computer vision|natural language processing|social impact|economic impact|environmental impact/i,
    syllabusPatterns: [/SYLLABUS 7\.1/i],
    pastPaperPattern: /9618\/12[^<]{0,100}M\/J 2025[^<]{0,100}Q3/i,
  },
  {
    pathname: "/lesson-36",
    slug: "lesson-36",
    number: "36",
    keyContent: /file-based|relational database|candidate key|foreign key/i,
    syllabusPatterns: [/SYLLABUS 8\.1/i],
    pastPaperPattern: /9618\/13[^<]{0,120}M\/J 2023[^<]{0,120}Q4/i,
  },
  {
    pathname: "/lesson-37",
    slug: "lesson-37",
    number: "37",
    keyContent: /entity.relationship|E-R|normalisation|1NF|2NF|referential integrity/i,
    syllabusPatterns: [/SYLLABUS 8\.1/i],
    pastPaperPattern: /9618\/11[^<]{0,120}O\/N 2025[^<]{0,120}Q2/i,
  },
  {
    pathname: "/lesson-38",
    slug: "lesson-38",
    number: "38",
    keyContent: /third normal form|3NF|DBMS|data dictionary|logical schema|query processor/i,
    syllabusPatterns: [/SYLLABUS 8\.1[–-]8\.2/i],
    pastPaperPattern: /9618\/13[^<]{0,120}M\/J 2023[^<]{0,120}Q4\(c\)|9618\/12[^<]{0,120}M\/J 2023[^<]{0,120}Q2/i,
  },
  {
    pathname: "/lesson-39",
    slug: "lesson-39",
    number: "39",
    keyContent: /SQL|DDL|CREATE TABLE|ALTER TABLE|FOREIGN KEY|VARCHAR/i,
    syllabusPatterns: [/SYLLABUS 8\.3/i],
    pastPaperPattern: /9618\/13[^<]{0,120}O\/N 2025[^<]{0,120}Q5\(b\)/i,
  },
  {
    pathname: "/lesson-40",
    slug: "lesson-40",
    number: "40",
    keyContent: /SQL|DML|GROUP BY|INNER JOIN|INSERT INTO|UPDATE|DELETE FROM/i,
    syllabusPatterns: [/SYLLABUS 8\.3/i],
    pastPaperPattern: /9618\/13[^<]{0,120}O\/N 2025[^<]{0,120}Q5\(c\)/i,
  },
  {
    pathname: "/lesson-41",
    slug: "lesson-41",
    number: "41",
    keyContent: /abstraction|decomposition|abstract model|sub-problem/i,
    syllabusPatterns: [/SYLLABUS 9\.1/i],
    pastPaperPattern: /9618\/21[^<]{0,120}O\/N 2022[^<]{0,120}Q2/i,
  },
  {
    pathname: "/lesson-42",
    slug: "lesson-42",
    number: "42",
    keyContent: /algorithm|identifier table|input.*process.*output|structured English/i,
    syllabusPatterns: [/SYLLABUS 9\.2/i],
    pastPaperPattern: /9618\/21[^<]{0,120}M\/J 2025[^<]{0,120}Q1/i,
  },
  {
    pathname: "/lesson-43",
    slug: "lesson-43",
    number: "43",
    keyContent: /sequence|selection|iteration|flowchart|pseudocode|AND|OR|NOT/i,
    syllabusPatterns: [/SYLLABUS 9\.2/i],
    pastPaperPattern: /9618\/21[^<]{0,120}M\/J 2025[^<]{0,120}Q3/i,
  },
  {
    pathname: "/lesson-44",
    slug: "lesson-44",
    number: "44",
    keyContent: /stepwise refinement|programmable detail|refine/i,
    syllabusPatterns: [/SYLLABUS 9\.2/i],
    pastPaperPattern: /9618\/23[^<]{0,120}O\/N 2025[^<]{0,120}Q2/i,
  },
  { pathname: "/lesson-45", slug: "lesson-45", number: "45", keyContent: /data types|BookRecord|dot notation/i, syllabusPatterns: [/SYLLABUS 10\.1/i], pastPaperPattern: /9618\/23[^<]{0,120}O\/N 2023[^<]{0,120}Q1/i },
  { pathname: "/lesson-46", slug: "lesson-46", number: "46", keyContent: /1D Arrays|linear search|lower bound/i, syllabusPatterns: [/SYLLABUS 10\.2/i], pastPaperPattern: /9618\/23[^<]{0,120}O\/N 2023[^<]{0,120}Q2/i },
  { pathname: "/lesson-47", slug: "lesson-47", number: "47", keyContent: /bubble sort|NoSwaps|adjacent/i, syllabusPatterns: [/SYLLABUS 10\.2/i], pastPaperPattern: /9618\/21[^<]{0,120}O\/N 2021[^<]{0,120}Q2/i },
  { pathname: "/lesson-48", slug: "lesson-48", number: "48", keyContent: /2D Arrays|nested loops|arrays of records/i, syllabusPatterns: [/SYLLABUS 10\.2/i], pastPaperPattern: /9618\/22[^<]{0,120}O\/N 2024[^<]{0,120}Q2/i },
  { pathname: "/lesson-49", slug: "lesson-49", number: "49", keyContent: /text files|OPENFILE|EOF/i, syllabusPatterns: [/SYLLABUS 10\.3/i], pastPaperPattern: /9618\/21[^<]{0,120}O\/N 2024[^<]{0,120}Q3/i },
  { pathname: "/lesson-50", slug: "lesson-50", number: "50", keyContent: /Stacks|Queues|LIFO|FIFO/i, syllabusPatterns: [/SYLLABUS 10\.4/i], pastPaperPattern: /9618\/22[^<]{0,120}O\/N 2024[^<]{0,120}Q3/i },
  { pathname: "/lesson-51", slug: "lesson-51", number: "51", keyContent: /Linked Lists|HeadPointer|free list/i, syllabusPatterns: [/SYLLABUS 10\.4/i], pastPaperPattern: /9618\/23[^<]{0,120}O\/N 2024[^<]{0,120}Q3/i },
  { pathname: "/lesson-52", slug: "lesson-52", number: "52", keyContent: /Programming Essentials|library routines|assignment/i, syllabusPatterns: [/SYLLABUS 11\.1/i], pastPaperPattern: /9618\/23[^<]{0,120}O\/N 2025[^<]{0,120}Q1/i },
  { pathname: "/lesson-53", slug: "lesson-53", number: "53", keyContent: /Nested IF|CASE OF|selection/i, syllabusPatterns: [/SYLLABUS 11\.2/i], pastPaperPattern: /9618\/23[^<]{0,120}O\/N 2024[^<]{0,120}Q4/i },
  { pathname: "/lesson-54", slug: "lesson-54", number: "54", keyContent: /Iteration|WHILE|REPEAT.*UNTIL|efficient/i, syllabusPatterns: [/SYLLABUS 11\.2[–-]11\.3/i], pastPaperPattern: /9618\/23[^<]{0,120}M\/J 2024[^<]{0,120}Q5/i },
  { pathname: "/lesson-55", slug: "lesson-55", number: "55", keyContent: /Modules|local variable|FUNCTION|PROCEDURE/i, syllabusPatterns: [/SYLLABUS 11\.3/i], pastPaperPattern: /9618\/23[^<]{0,120}M\/J 2025[^<]{0,120}Q1/i },
  { pathname: "/lesson-56", slug: "lesson-56", number: "56", keyContent: /BYVAL|BYREF|Parameters/i, syllabusPatterns: [/SYLLABUS 11\.3/i], pastPaperPattern: /9618\/23[^<]{0,120}M\/J 2025[^<]{0,120}Q7/i },
  { pathname: "/lesson-57", slug: "lesson-57", number: "57", keyContent: /Program Development Life Cycle|analysis|maintenance/i, syllabusPatterns: [/SYLLABUS 12\.1/i], pastPaperPattern: /9618\/21[^<]{0,120}O\/N 2024[^<]{0,120}Q5/i },
  { pathname: "/lesson-58", slug: "lesson-58", number: "58", keyContent: /Waterfall|Iterative|RAD Models/i, syllabusPatterns: [/SYLLABUS 12\.1/i], pastPaperPattern: /9618\/21[^<]{0,120}M\/J 2023[^<]{0,120}Q5/i },
  { pathname: "/lesson-59", slug: "lesson-59", number: "59", keyContent: /Structure Charts|module hierarchy|interface/i, syllabusPatterns: [/SYLLABUS 12\.2/i], pastPaperPattern: /9618\/23[^<]{0,120}O\/N 2025[^<]{0,120}Q7/i },
  { pathname: "/lesson-60", slug: "lesson-60", number: "60", keyContent: /state-transition|Structure Charts to Code|transition/i, syllabusPatterns: [/SYLLABUS 12\.2/i], pastPaperPattern: /9618\/22[^<]{0,120}O\/N 2025[^<]{0,120}Q7/i },
  { pathname: "/lesson-61", slug: "lesson-61", number: "61", keyContent: /syntax error|logic error|white-box|stub/i, syllabusPatterns: [/SYLLABUS 12\.3/i], pastPaperPattern: /9618\/22[^<]{0,120}M\/J 2025[^<]{0,120}Q2/i },
  { pathname: "/lesson-62", slug: "lesson-62", number: "62", keyContent: /Test Strategy|boundary|beta|acceptance/i, syllabusPatterns: [/SYLLABUS 12\.3/i], pastPaperPattern: /9618\/21[^<]{0,120}O\/N 2024[^<]{0,120}Q5/i },
  { pathname: "/lesson-63", slug: "lesson-63", number: "63", keyContent: /corrective|adaptive|perfective|AS Finish/i, syllabusPatterns: [/SYLLABUS 12\.3/i], pastPaperPattern: /9618\/22[^<]{0,120}M\/J 2025[^<]{0,120}Q1/i },
];

async function readTsxTree(directoryUrl) {
  const entries = await readdir(directoryUrl, { withFileTypes: true });
  const sources = await Promise.all(entries.map(async (entry) => {
    const entryUrl = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directoryUrl);
    if (entry.isDirectory()) return readTsxTree(entryUrl);
    if (!entry.isFile() || !entry.name.endsWith(".tsx")) return "";
    return readFile(entryUrl, "utf8");
  }));
  return sources.join("\n");
}

for (const lesson of lessonRoutes) {
  test(`server-renders Lesson ${lesson.number} with route-specific course content`, async () => {
    const response = await render(lesson.pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

    const html = await response.text();
    assert.match(html, new RegExp(`<title>[^<]*Lesson ${lesson.number}[^<]*<\\/title>`, "i"));
    assert.match(html, lesson.keyContent);
    for (const syllabusPattern of lesson.syllabusPatterns) assert.match(html, syllabusPattern);
    if (lesson.pastPaperPattern) assert.match(html, lesson.pastPaperPattern);
    assert.match(html, /class="textbook-mark"[^>]*>[^<]*(?:COURSEBOOK|TEXTBOOK)/i);
    assert.match(html, new RegExp(`LESSON ${lesson.number} SOURCES`, "i"));
    assert.match(html, new RegExp(`<meta property="og:title" content="[^"]*Lesson ${lesson.number}[^"]*"`, "i"));
    assert.match(html, new RegExp(`<meta property="og:url" content="[^"]*/${lesson.slug}/"`, "i"));
    assert.match(html, new RegExp(`<meta name="twitter:title" content="[^"]*Lesson ${lesson.number}[^"]*"`, "i"));
    assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
  });

  test(`Lesson ${lesson.number} includes inline-answer homework and a maintained timing plan`, async () => {
    const [routeSource, sharedShell, paperTwoLesson] = await Promise.all([
      readTsxTree(new URL(`../app/${lesson.slug}/`, import.meta.url)),
      readFile(new URL("../app/_components/lesson-shell.tsx", import.meta.url), "utf8"),
      readFile(new URL("../app/_components/paper-two-lesson.tsx", import.meta.url), "utf8"),
    ]);
    const lessonSource = Number(lesson.number) >= 41 ? `${routeSource}\n${paperTwoLesson}` : routeSource;

    assert.match(lessonSource, /HomeworkSheet/);
    assert.match(routeSource, /\banswer\s*:/);
    if (Number(lesson.number) >= 6) {
      assert.match(lessonSource, /PAST PAPER PRACTICE|ADAPTED FROM PAST PAPER|AUTHENTIC PAST PAPER|EXAM-STYLE ORIGINAL/i);
      assert.match(routeSource, /9618\/\d{2}/i);
    }
    assert.match(lessonSource, /Show all answers|HomeworkSheet/);
    assert.match(sharedShell, /function InlineAnswer/);
    assert.match(sharedShell, /className="inline-answer-toggle"/);
    assert.match(sharedShell, /all-answers-visible/);
    assert.match(sharedShell, /target\?\.closest\("button, a, input, textarea, select/);
    assert.match(sharedShell, /className=\{visible \? "inline-answer visible" : "inline-answer"\}/);
    assert.doesNotMatch(routeSource, /answer-key/i);
    assert.doesNotMatch(sharedShell, /answer-key/i);

    const number = Number(lesson.number);
    checkReadingTimings(number <= 40 ? routeSource : paperTwoLesson);
    if (number >= 29) {
      const marks = number >= 41
        ? [...routeSource.matchAll(/\bmarks:\s*(\d+)\b/g)]
        : [...routeSource.matchAll(/\bid:\s*["']l\d+-\d+["'],\s*marks:\s*(\d+)/g)];
      assert.equal(marks.reduce((sum, match) => sum + Number(match[1]), 0), 30, lesson.slug);
      if (number >= 41) {
        assert.match(routeSource, /satisfies PaperTwoLessonSpec/);
        const homework = routeSource.slice(routeSource.indexOf("homework:"));
        assert.match(homework, /source: "9618\/2[123] /, lesson.slug);
        const sections = homework.split(/\bcode:\s*"[ABC]"/).slice(1);
        assert.equal(sections.length, 3);
        for (const section of sections) {
          assert.equal([...section.matchAll(/\bmarks:\s*(\d+)/g)].reduce((sum, m) => sum + Number(m[1]), 0), 10, lesson.slug);
        }
      }
    }
    if (Number(lesson.number) >= 17) {
      assert.match(lessonSource, /marks=\{30\}/);
      assert.match(lessonSource, /minutes=\{45\}/);
    }
  });
}

test("the shared navigation exposes the complete 63-lesson sequence", async () => {
  const [html, shell] = await Promise.all([
    (await render("/lesson-63")).text(),
    readFile(new URL("../app/_data/as-lessons.ts", import.meta.url), "utf8"),
  ]);
  assert.match(shell, /const COURSE_LESSONS|export const COURSE_LESSONS/);
  assert.match(shell, /\["63", "Maintenance and complete AS review"\]/);
  assert.match(html, /<option value="\.\.\/lesson-01\/">01/i);
  assert.match(html, /<option value="\.\.\/lesson-63\/" selected="">63/i);
  assert.match(html, /Maintenance and complete AS review/i);
  assert.match(shell, /\["29", "Security, privacy, integrity and threats"\]/);
});

test("AS Chapters 3–12 have lesson-filtered vocabulary linked back to their chapters", async () => {
  for (const [topic, chapter, start, end] of [
    ["hardware", 3, 11, 16], ["processor", 4, 17, 24], ["software", 5, 25, 28],
    ["security", 6, 29, 32], ["ethics", 7, 33, 35], ["databases", 8, 36, 40],
    ["algorithms", 9, 41, 44], ["structures", 10, 45, 51], ["programming", 11, 52, 56], ["development", 12, 57, 63],
  ]) {
    const html = await (await render(`/notes/${topic}/words`)).text();
    assert.ok(html.includes(`href="/#as-${chapter}"`));
    assert.ok(html.includes(`href="/notes/chapters/#as-${chapter}"`));
    const options = html.replaceAll("<!-- -->", "").match(/<select aria-label="Vocabulary group">([\s\S]+?)<\/select>/)?.[1];
    assert.ok(options);
    for (let n = start; n <= end; n++) assert.ok(options.includes(`>L${n} · `), `Missing vocabulary for L${n}`);
    assert.match(html, /aria-label="Search vocabulary"/);
    assert.match(html, /aria-label="Next word"/);
  }
});

for (let n = 1; n <= 63; n++) {
  const number = String(n).padStart(2, "0");
  const chapter = [6, 10, 16, 24, 28, 32, 35, 40, 44, 51, 56, 63].findIndex((last) => n <= last) + 1;
  test(`Lesson ${number} uses one syllabus opener and the compact slide reader`, async () => {
    const html = await (await render(`/lesson-${number}`)).text();
    assert.match(html, /class="reading-header"/);
    assert.ok(html.includes(`href="../textbook/lesson-${number}/"`));
    assert.ok(html.includes(`href="../notes/chapters/#as-${chapter}"`));
    assert.match(html, /aria-label="Choose lesson"/);
    assert.match(html, />Homework<\/button>/);
    assert.match(html, new RegExp(`href="[^"]*/syllabus/syllabus-lesson-${number}\\.png"`));
    assert.equal((html.match(new RegExp(`<img [^>]*syllabus-lesson-${number}\\.png`, "g")) ?? []).length, 1);
    if (n >= 11) {
      const png = await readFile(new URL(`../public/syllabus/syllabus-lesson-${number}.png`, import.meta.url));
      const img = html.match(new RegExp(`<img [^>]*syllabus-lesson-${number}\\.png[^>]*>`))[0];
      // PNG IHDR stores the pixel width and height as two big-endian integers.
      assert.ok(img.includes(`width="${png.readUInt32BE(16)}"`));
      assert.ok(img.includes(`height="${png.readUInt32BE(20)}"`));
      if (n === 38) assert.ok(img.includes("pages 25–26"));
      if (n === 39) assert.ok(img.includes("pages 26–27"));
      if (n === 43) assert.ok(img.includes("pages 27–28"));
      if (n === 54) assert.ok(img.includes("pages 29–30"));
      if (n === 23 || n === 24) {
        assert.ok(html.includes(`href="/syllabus/syllabus-page-${n - 2}.png"`));
      }
    }
    assert.match(html, /aria-label="Next slide"/);
    assert.match(html, /Show extension/);
    assert.match(html, /Sources and references/);
    assert.doesNotMatch(html, /class="(?:slide-chrome|route-toolbar|syllabus-brief|extension-ribbon)"/);
  });
}

test("Lesson 08 covers topologies and cloud with viewport-safe slide navigation", async () => {
  const [lesson, shell, css] = await Promise.all([
    readFile(new URL("../app/lesson-08/lesson-08-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/_components/lesson-shell.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(lesson, /BUS/);
  assert.match(lesson, /STAR/);
  assert.match(lesson, /MESH/);
  assert.match(lesson, /HYBRID/);
  assert.match(lesson, /9618\/12 O\/N 2025 · Q5\(c\)/);
  assert.match(lesson, /PUBLIC CLOUD/);
  assert.match(lesson, /PRIVATE CLOUD/);
  assert.match(shell, /scrollIntoView/);
  assert.match(css, /100dvh - 166px/);
  const tabletMedia = css.slice(css.indexOf("@media (max-width: 900px)"), css.indexOf("@media (max-width: 640px)"));
  assert.match(tabletMedia, /\.deck-shell\s*\{[\s\S]*?overflow-x:\s*auto/);
  assert.match(tabletMedia, /\.slide-frame\s*\{\s*min-width:\s*1060px/);
});

const a2RouteCases = [
  { pathname: "/a2", title: /A2 · A Level Computer Science · 9618/i, content: [/Chapter 13/, /Chapter 20/, /Paper 3/i, /Paper 4/i, /\/a2\/lesson-01\//, /\/a2\/lesson-29\//, /\/a2\/lab-01\//] },
  { pathname: "/a2/lesson-01", title: /A2 Computer Science · Lesson 01/i, content: [/SYLLABUS 13\.1/i, /A2 LESSON 01 SOURCES/i, /User-defined data types/i] },
  { pathname: "/a2/lesson-02", title: /A2 Computer Science · Lesson 02/i, content: [/SYLLABUS 13\.2/i, /A2 LESSON 02 SOURCES/i, /File organisation and access/i] },
  { pathname: "/a2/lesson-03", title: /A2 Computer Science · Lesson 03/i, content: [/SYLLABUS 13\.2/i, /A2 LESSON 03 SOURCES/i, /Hashing for file access/i] },
  { pathname: "/a2/lesson-04", title: /A2 Computer Science · Lesson 04/i, content: [/SYLLABUS 13\.3/i, /A2 LESSON 04 SOURCES/i, /floating-point/i] },
  { pathname: "/a2/lesson-05", title: /A2 Computer Science · Lesson 05/i, content: [/SYLLABUS 13\.3/i, /A2 LESSON 05 SOURCES/i, /normalise|normalisation/i] },
  { pathname: "/a2/lesson-06", title: /A2 Computer Science · Lesson 06/i, content: [/SYLLABUS 13\.3/i, /A2 LESSON 06 SOURCES/i, /Precision|underflow|overflow/i] },
  { pathname: "/a2/lesson-07", title: /A2 Computer Science · Lesson 07/i, content: [/SYLLABUS 14\.1/i, /A2 LESSON 07 SOURCES/i, /Application|Transport|Internet|Link/i] },
  { pathname: "/a2/lesson-08", title: /A2 Computer Science · Lesson 08/i, content: [/SYLLABUS 14\.1/i, /A2 LESSON 08 SOURCES/i, /HTTP|SMTP|BitTorrent/i] },
  { pathname: "/a2/lesson-09", title: /A2 Computer Science · Lesson 09/i, content: [/SYLLABUS 14\.2/i, /A2 LESSON 09 SOURCES/i, /Circuit|packet switching/i] },
  { pathname: "/a2/lesson-10", title: /A2 Computer Science · Lesson 10/i, content: [/SYLLABUS 14\.2/i, /A2 LESSON 10 SOURCES/i, /routing table|next hop/i] },
  { pathname: "/a2/lesson-11", title: /A2 Computer Science · Lesson 11/i, content: [/SYLLABUS 15\.1/i, /A2 LESSON 11 SOURCES/i, /RISC|CISC|pipelining/i] },
  { pathname: "/a2/lesson-12", title: /A2 Computer Science · Lesson 12/i, content: [/SYLLABUS 15\.1/i, /A2 LESSON 12 SOURCES/i, /SISD|SIMD|MIMD/i] },
  { pathname: "/a2/lesson-13", title: /A2 Computer Science · Lesson 13/i, content: [/SYLLABUS 15\.1/i, /A2 LESSON 13 SOURCES/i, /Virtual machines|guest operating system/i] },
  { pathname: "/a2/lesson-14", title: /A2 Computer Science · Lesson 14/i, content: [/SYLLABUS 15\.2/i, /A2 LESSON 14 SOURCES/i, /De Morgan|Boolean algebra/i] },
  { pathname: "/a2/lesson-15", title: /A2 Computer Science · Lesson 15/i, content: [/SYLLABUS 15\.2/i, /A2 LESSON 15 SOURCES/i, /half adder|flip-flop/i] },
  { pathname: "/a2/lesson-16", title: /A2 Computer Science · Lesson 16/i, content: [/SYLLABUS 15\.2/i, /A2 LESSON 16 SOURCES/i, /Karnaugh|Gray code/i] },
  { pathname: "/a2/lesson-17", title: /A2 Computer Science · Lesson 17/i, content: [/SYLLABUS 16\.1/i, /A2 LESSON 17 SOURCES/i, /operating system|process states/i] },
  { pathname: "/a2/lesson-18", title: /A2 Computer Science · Lesson 18/i, content: [/SYLLABUS 16\.1/i, /A2 LESSON 18 SOURCES/i, /round robin|shortest remaining/i] },
  { pathname: "/a2/lesson-19", title: /A2 Computer Science · Lesson 19/i, content: [/SYLLABUS 16\.1/i, /A2 LESSON 19 SOURCES/i, /virtual memory|segmentation|thrashing/i] },
  { pathname: "/a2/lesson-20", title: /A2 Computer Science · Lesson 20/i, content: [/SYLLABUS 16\.2/i, /A2 LESSON 20 SOURCES/i, /lexical analysis|Backus|RPN/i] },
  { pathname: "/a2/lesson-21", title: /A2 Computer Science · Lesson 21/i, content: [/SYLLABUS 17\.1/i, /A2 LESSON 21 SOURCES/i, /symmetric|asymmetric|public key/i] },
  { pathname: "/a2/lesson-22", title: /A2 Computer Science · Lesson 22/i, content: [/SYLLABUS 17\.1/i, /A2 LESSON 22 SOURCES/i, /quantum|SSL \/ TLS|digital certificate/i] },
  { pathname: "/a2/lesson-23", title: /A2 Computer Science · Lesson 23/i, content: [/SYLLABUS 18\.1/i, /A2 LESSON 23 SOURCES/i, /Dijkstra|A\*|heuristic/i] },
  { pathname: "/a2/lesson-24", title: /A2 Computer Science · Lesson 24/i, content: [/SYLLABUS 18\.1/i, /A2 LESSON 24 SOURCES/i, /neural network|back propagation|regression/i] },
  { pathname: "/a2/lesson-25", title: /A2 Computer Science · Lesson 25/i, content: [/SYLLABUS 19\.1/i, /A2 LESSON 25 SOURCES/i, /binary search|insertion sort|Big O/i] },
  { pathname: "/a2/lesson-26", title: /A2 Computer Science · Lesson 26/i, content: [/SYLLABUS 19\.1/i, /A2 LESSON 26 SOURCES/i, /Abstract Data Types|linked list|binary tree/i] },
  { pathname: "/a2/lesson-27", title: /A2 Computer Science · Lesson 27/i, content: [/SYLLABUS 19\.2/i, /A2 LESSON 27 SOURCES/i, /recursion|winding|unwinding/i] },
  { pathname: "/a2/lesson-28", title: /A2 Computer Science · Lesson 28/i, content: [/SYLLABUS 20\.1/i, /A2 LESSON 28 SOURCES/i, /low-level|imperative|declarative/i] },
  { pathname: "/a2/lesson-29", title: /A2 Computer Science · Lesson 29/i, content: [/SYLLABUS 20\.2/i, /A2 LESSON 29 SOURCES/i, /random|GETRECORD|exception/i] },
  { pathname: "/a2/lab-01", title: /Python Lab P01/i, content: [/PAPER 4/i, /A2 LAB P01 SOURCES/i, /evidence/i] },
  { pathname: "/exam-papers", title: /Question Papers and Mark Schemes/i, content: [/Question paper/i, /Mark scheme/i, /2024/, /2025/, /2026/, /AS LEVEL/i, /A2 STAGE/i] },
];

for (const routeCase of a2RouteCases) {
  test(`server-renders ${routeCase.pathname} as a complete course route`, async () => {
    const response = await render(routeCase.pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, routeCase.title);
    for (const pattern of routeCase.content) assert.match(html, pattern);
    assert.match(html, new RegExp(`<meta property="og:url" content="[^"]*${routeCase.pathname}/"`, "i"));
    assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
  });
}

test("A2 hub explains the official syllabus and Paper 4 exam environment", async () => {
  const response = await render("/a2");
  const html = await response.text();
  assert.match(html, /OFFICIAL 2027–2029 SYLLABUS/);
  assert.match(html, /centre-owned computers/);
  assert.match(html, /Python, Java, or Visual Basic \.NET/);
  assert.match(html, /aria-controls="guide-content"/);
  assert.match(html, /id="exam-guide"/);
  assert.match(html, /id="paper-4-environment"/);
});

test("A2 resources remain isolated from the 63-lesson AS catalogue", async () => {
  const resources = [
    ["/a2/lesson-01", "../lesson-01/", "01"],
    ["/a2/lesson-02", "../lesson-02/", "02"],
    ["/a2/lesson-03", "../lesson-03/", "03"],
    ["/a2/lesson-04", "../lesson-04/", "04"],
    ["/a2/lesson-05", "../lesson-05/", "05"],
    ["/a2/lesson-06", "../lesson-06/", "06"],
    ["/a2/lesson-07", "../lesson-07/", "07"],
    ["/a2/lesson-08", "../lesson-08/", "08"],
    ["/a2/lesson-09", "../lesson-09/", "09"],
    ["/a2/lesson-10", "../lesson-10/", "10"],
    ["/a2/lesson-11", "../lesson-11/", "11"],
    ["/a2/lesson-12", "../lesson-12/", "12"],
    ["/a2/lesson-13", "../lesson-13/", "13"],
    ["/a2/lesson-14", "../lesson-14/", "14"],
    ["/a2/lesson-15", "../lesson-15/", "15"],
    ["/a2/lesson-16", "../lesson-16/", "16"],
    ["/a2/lesson-17", "../lesson-17/", "17"],
    ["/a2/lesson-18", "../lesson-18/", "18"],
    ["/a2/lesson-19", "../lesson-19/", "19"],
    ["/a2/lesson-20", "../lesson-20/", "20"],
    ["/a2/lesson-21", "../lesson-21/", "21"],
    ["/a2/lesson-22", "../lesson-22/", "22"],
    ["/a2/lesson-23", "../lesson-23/", "23"],
    ["/a2/lesson-24", "../lesson-24/", "24"],
    ["/a2/lesson-25", "../lesson-25/", "25"],
    ["/a2/lesson-26", "../lesson-26/", "26"],
    ["/a2/lesson-27", "../lesson-27/", "27"],
    ["/a2/lesson-28", "../lesson-28/", "28"],
    ["/a2/lesson-29", "../lesson-29/", "29"],
    ["/a2/lab-01", "../lab-01/", "P01"],
  ];
  const htmlPages = await Promise.all(resources.map(async ([pathname]) => (await render(pathname)).text()));

  for (let index = 0; index < resources.length; index += 1) {
    const [, activeHref, activeLabel] = resources[index];
    const html = htmlPages[index];
    const escapedHref = activeHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(html, new RegExp(`<option value="${escapedHref}" selected="">${activeLabel}`, "i"));
    assert.equal((html.match(/<option /g) ?? []).length, resources.length, `${resources[index][0]} should list all ${resources.length} published A2 resources`);
    assert.match(html, /<option value="\.\.\/lab-01\/"[^>]*>P01/i);
    assert.doesNotMatch(html, /lesson-P01|Maintenance and complete AS review/i);
  }
});

test("A2 Chapters 13–20 have a 60-minute core and a complete two-hour teaching route", async () => {
  const shared = await readFile(new URL("../app/_components/paper-three-lesson.tsx", import.meta.url), "utf8");
  const timings = [...shared.matchAll(/\btime:\s*"(\d+) min · cumulative (\d+)",\s*core:\s*(true|false)/g)];
  assert.equal(timings.length, 13);
  let time = 0;
  timings.forEach(([, duration, cumulative, core], i) => {
    time += Number(duration);
    assert.equal(time, Number(cumulative));
    assert.equal(core, i < 10 ? "true" : "false");
    if (i === 9) assert.equal(time, 60);
    if (i === 11) assert.equal(time, 90);
  });
  assert.equal(time, 120);
  assert.match(shared, /<HomeworkSheet[\s\S]*?splitCoreHomework/);
  assert.match(shared, /<PaperTask/);
  assert.match(shared, /Adapted from/);
  for (let n = 1; n <= 29; n++) {
    const number = String(n).padStart(2, "0");
    const chapter = n <= 6 ? 13 : n <= 10 ? 14 : n <= 16 ? 15 : n <= 20 ? 16 : n <= 22 ? 17 : n <= 24 ? 18 : n <= 27 ? 19 : 20;
    const src = await readFile(new URL("../app/a2/lesson-" + number + "/a2-lesson-" + number + "-client.tsx", import.meta.url), "utf8");
    assert.match(src, /satisfies PaperThreeLessonSpec/);
    assert.ok(src.includes('lessonNumber: "' + number + '"'));
    assert.ok(src.includes('chapter: "' + chapter + '"'));
    assert.equal((src.split("concepts:")[1].split("model:")[0].match(/\blabel:/g) ?? []).length, 6);
    const [teaching, homework] = src.split(/\bhomework:\s*\{/);
    const papers = [...teaching.matchAll(/source:\s*"9618\/([34])[123] /g)].map(m => m[1]);
    assert.deepEqual(papers, n <= 24 ? ["3", "3"] : ["3", "4"], number);
    if (n > 24) assert.match(homework, /source:\s*"9618\/4[123] /, number);
    assert.match(homework, /source:\s*"9618\/3[123] /, number);
    assert.match(homework, /challenge:/, number);
    const sections = homework.split(/\bcode:\s*"[ABC]"/).slice(1);
    assert.equal(sections.length, 3);
    for (const section of sections) {
      const marks = [...section.split("challenge:")[0].matchAll(/\bmarks:\s*(\d+)/g)];
      assert.equal(marks.reduce((sum, m) => sum + Number(m[1]), 0), 10, number);
      assert.equal(marks.length, (section.split("challenge:")[0].match(/\banswer:/g) ?? []).length, number);
    }
  }
});

test("A2 vocabulary stays within the correct chapter and covers every lesson", async () => {
  const directory = await (await render("/a2")).text();
  for (const [topic, chapter, first, last] of [["advanced-data", 13, 1, 6], ["internet", 14, 7, 10], ["architecture", 15, 11, 16], ["operating-systems", 16, 17, 20], ["security-a2", 17, 21, 22], ["intelligence", 18, 23, 24], ["advanced-algorithms", 19, 25, 27], ["further-programming", 20, 28, 29]]) {
    const path = "/notes/" + topic + "/words";
    assert.ok(directory.includes('href="' + path + '/"'));
    const html = (await (await render(path)).text()).replaceAll("<!-- -->", "");
    assert.ok(html.includes('href="/a2/#a2-' + chapter + '"'));
    assert.ok(html.includes('href="/notes/chapters/#a2-' + chapter + '"'));
    const options = html.match(/<select aria-label="Vocabulary group">([\s\S]+?)<\/select>/)?.[1];
    assert.ok(options);
    for (let n = first; n <= last; n++) assert.ok(options.includes(">L" + String(n).padStart(2, "0") + " · "));
    assert.match(html, /aria-label="Search vocabulary"/);
    assert.match(html, /aria-label="Next word"/);
  }
});

test("Paper 4 lab follows the shared deck and includes runnable classroom data", async () => {
  const src = await readFile(new URL("../app/a2/lab-01/a2-lab-01-client.tsx", import.meta.url), "utf8");
  assert.match(src, /satisfies PaperThreeLessonSpec/);
  const html = await (await render("/a2/lab-01")).text();
  assert.match(html, /syllabus-a2-lesson-29\.png/);
  assert.match(html, /class="reading-header"/);
  assert.match(html, /textbook\/a2\/lesson-29/);
  assert.match(html, /60-minute core/);
  assert.match(src, /9618\/41 O\/N 2024/);
  assert.match(src, /9618\/42 M\/J 2024/);
  const wordFile = await readFile(new URL("../public/notes/a2-practical/Easy.txt", import.meta.url), "utf8");
  assert.equal(wordFile.trim().split(/\r?\n/).length, 5);
  const sections = src.split("homework:")[1].split(/code: "[ABC]"/).slice(1);
  assert.equal(sections.length, 3);
  for (const section of sections) {
    const marks = [...section.matchAll(/\bmarks:\s*(\d+)/g)].map(m => Number(m[1]));
    assert.equal(marks.length, 3);
    assert.equal(marks.reduce((a,b) => a + b), 10);
  }
  for (const [file, count] of [["Scores.txt", 5], ["Data.txt", 45]]) {
    const path = "/notes/a2-practical/" + file;
    assert.ok(html.includes('href="' + path + '"'));
    const data = await readFile(new URL("../public" + path, import.meta.url), "utf8");
    const lines = data.trim().split(/\r?\n/);
    assert.equal(lines.length, count);
    if (count === 5) assert.equal(lines.reduce((a,b) => a + Number(b), 0), 70);
  }
});

test("A2 Chapters 14 and 15 preserve current-syllabus model boundaries", async () => {
  const [networkLesson, logicLesson, diagrams] = await Promise.all([
    readFile(new URL("../app/a2/lesson-07/a2-lesson-07-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-15/a2-lesson-15-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/_components/ch15-labs.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(networkLesson, /Application[\s\S]*Transport[\s\S]*Internet[\s\S]*Link/);
  assert.match(networkLesson, /Network maps to Internet[\s\S]*Data Link \+ Physical map to Link/);
  assert.match(logicLesson, /Draw an SR flip-flop using two NOR gates/);
  assert.match(logicLesson, /three-input (truth table|AND)/);
  assert.match(logicLesson, /rising-edge JK/);
  assert.match(diagrams, /Two NOR gates\. R and Q prime feed the gate producing Q/);
  assert.match(diagrams, /<NorPair \/>/);
});

test("A2 Chapters 16 and 17 cover every named current-syllabus boundary", async () => {
  const [processes, scheduling, memory, translation, encryption, trust, diagrams] = await Promise.all([
    readFile(new URL("../app/a2/lesson-17/a2-lesson-17-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-18/a2-lesson-18-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-19/a2-lesson-19-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-20/a2-lesson-20-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-21/a2-lesson-21-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-22/a2-lesson-22-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/_components/ch16-labs.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(processes, /CPU time[\s\S]*main memory[\s\S]*secondary storage[\s\S]*input\/output/i);
  assert.match(processes, /RUNNING[\s\S]*READY[\s\S]*BLOCKED/i);
  assert.match(processes, /user interface hides hardware complexity|UI AS ABSTRACTION/i);
  assert.match(scheduling, /FIRST COME FIRST SERVED[\s\S]*SHORTEST JOB FIRST[\s\S]*ROUND ROBIN[\s\S]*SHORTEST REMAINING TIME/i);
  assert.match(scheduling, /kernel[\s\S]*interrupt handler|KERNEL AS INTERRUPT HANDLER/i);
  assert.match(memory, /PAGING VS SEGMENTATION/i);
  assert.match(memory, /page replacement|REPLACE PAGES/i);
  assert.match(memory, /disk thrashing/i);
  assert.match(translation, /lexical analysis[\s\S]*syntax analysis[\s\S]*code generation[\s\S]*optimisation/i);
  assert.match(translation, /syntax diagrams[\s\S]*BACKUS[–-]NAUR FORM[\s\S]*RPN/i);
  assert.match(encryption, /recipient's public key[\s\S]*recipient's private key/i);
  assert.match(encryption, /sender's private key[\s\S]*sender's public key/i);
  for (const concept of [/quantum cryptography/i, /SSL\/TLS/, /digital certificate/i, /handshake protocol/i, /record protocol/i,
    /key pair/i, /control of (?:a|the|its) domain/i, /signs the certificate/i, /public key/i]) assert.match(trust, concept);
  assert.match(diagrams, /Dispatch sends a ready process to running/i);
  assert.match(diagrams, /PageTable[\s\S]*frame/i);
  assert.match(diagrams, /os16-gantt/);
  assert.match(diagrams, /os16-stack/);
});

test("A2 Chapters 18 and 19 cover every named current-syllabus boundary", async () => {
  const [graphs, learning, algorithms, adts, recursion, diagrams] = await Promise.all([
    readFile(new URL("../app/a2/lesson-23/a2-lesson-23-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-24/a2-lesson-24-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-25/a2-lesson-25-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-26/a2-lesson-26-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-27/a2-lesson-27-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/_components/ch19-labs.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(graphs, /Dijkstra[\s\S]*A\*[\s\S]*heuristic/i);
  assert.match(graphs, /not required to (?:program|write)[\s\S]*graph|NO GRAPH CODE/i);
  assert.match(learning, /supervised[\s\S]*unsupervised[\s\S]*reinforcement/i);
  assert.match(learning, /Deep Learning/i);
  assert.match(learning, /back propagation[\s\S]*regression|regression[\s\S]*back propagation/i);
  assert.match(algorithms, /linear search[\s\S]*binary search[\s\S]*bubble[\s\S]*insertion/i);
  assert.match(algorithms, /O\(log n\)/i);
  assert.match(algorithms, /O\(n²\)|O\(n\^2\)/i);
  assert.match(algorithms, /Auxiliary space|space complexity/i);
  assert.match(adts, /stack[\s\S]*queue[\s\S]*linked list[\s\S]*dictionary[\s\S]*binary tree[\s\S]*graph/i);
  assert.match(adts, /FIND \/ INSERT \/ DELETE|find[\s\S]*insert[\s\S]*delete/i);
  assert.match(adts, /queue from stacks/i);
  assert.match(adts, /no graph code/i);
  assert.match(recursion, /base case[\s\S]*winding[\s\S]*unwinding/i);
  assert.match(recursion, /ACTIVATION RECORD|return address/i);
  const ai = await readFile(new URL("../app/_components/ch18-labs.tsx", import.meta.url), "utf8");
  assert.match(ai, /function Graph\(/);
  assert.match(ai, /function trace\(useEstimate/);
  assert.match(ai, /function Neurons\(/);
  assert.match(ai, /function Regression\(/);
  for (const key of ai.matchAll(/"(9618\/3[123] [MO]\/[JN] \d{4} Q[^"]+)": \{/g)) {
    assert.ok(graphs.replaceAll(" · Q", " Q").includes(key[1]), key[1] + " should have a question");
  }
  for (const part of [/function Sort\(/, /function Tree\(/, /function stackTrace\(/, /function Stack\(/]) assert.match(diagrams, part);
});

test("A2 Chapter 20 covers every named current-syllabus boundary", async () => {
  const [paradigms, files, diagrams] = await Promise.all([
    readFile(new URL("../app/a2/lesson-28/a2-lesson-28-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/a2/lesson-29/a2-lesson-29-client.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/_components/ch20-labs.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(paradigms, /low-level[\s\S]*imperative[\s\S]*object-oriented[\s\S]*declarative/i);
  assert.match(`${paradigms}\n${diagrams}`, /immediate[\s\S]*direct[\s\S]*indirect[\s\S]*indexed[\s\S]*relative/i);
  assert.match(paradigms, /variables[\s\S]*constructs[\s\S]*procedures[\s\S]*functions/i);
  for (const term of [/objects?/i, /propert(?:y|ies)|attributes?/i, /methods?/i, /classes?/i, /inheritance/i, /polymorphism/i, /containment \(aggregation\)|aggregation/i, /encapsulation/i, /getters?/i, /setters?/i, /instances?/i]) assert.match(paradigms, term);
  assert.match(paradigms, /facts[\s\S]*rules[\s\S]*goal/i);
  assert.match(files, /READ[\s\S]*WRITE[\s\S]*APPEND/i);
  assert.match(files, /serial[\s\S]*sequential[\s\S]*random/i);
  assert.match(files, /SEEK[\s\S]*GETRECORD[\s\S]*PUTRECORD/i);
  assert.match(files, /exception[\s\S]*TRY[\s\S]*EXCEPT/i);
  for (const visual of [/function Tickets\(/, /function Records\(/, /function Addressing\(/, /function scoreTrace\(/]) assert.match(diagrams, visual);
  assert.match(paradigms, /excludes low-level and declarative programming from Paper 4/i);
});

test("the recent-paper index uses authorised access and labels unreleased material", async () => {
  const [dataSource, rootSource] = await Promise.all([
    readFile(new URL("../app/_data/exam-papers.ts", import.meta.url), "utf8"),
    (await render("/")).text(),
  ]);
  const years = [...dataSource.matchAll(/\byear:\s*(20\d{2})/g)].map((match) => Number(match[1]));
  assert.deepEqual(years, [2024, 2025, 2026]);
  assert.match(dataSource, /cambridgeinternational\.org/);
  assert.match(dataSource, /schoolsupporthub\.cambridgeinternational\.org/);
  assert.match(dataSource, /status: "pending"/);
  assert.match(dataSource, /Not yet available/);
  assert.doesNotMatch(dataSource, /href:\s*["']#["']/);
  assert.match(rootSource, /href="\/a2\/"/);
  assert.match(rootSource, /href="\/exam-papers\/"/);
});
