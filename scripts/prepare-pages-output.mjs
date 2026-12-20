import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const outputRoot = fileURLToPath(new URL("../dist/client/", import.meta.url));

async function collectHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectHtmlFiles(entryPath));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(entryPath);
  }

  return files;
}

// vinext can leave a modulepreload for a CSS-only chunk after Vite drops
// its empty JS file. Keep the stylesheet and all emitted JS preloads.
const chunks = new Set(await readdir(join(outputRoot, "_next/static/chunks")));
const preload = /<link rel="modulepreload" href="[^"]*\/_next\/static\/chunks\/([^"/]+\.js)"[^>]*>/g;
let routes = 0;
for (const filePath of await collectHtmlFiles(outputRoot)) {
  const name = basename(filePath);
  const html = await readFile(filePath, "utf8");
  const output = html.replace(preload, (tag, chunk) => chunks.has(chunk) ? tag : "");
  if (["index.html", "404.html", "500.html"].includes(name) || name.startsWith("_")) {
    if (output !== html) await writeFile(filePath, output);
    continue;
  }
  const routePath = relative(outputRoot, filePath).replace(/\.html$/, "");
  const indexPath = join(outputRoot, routePath, "index.html");
  await mkdir(dirname(indexPath), { recursive: true });
  await writeFile(indexPath, output);
  await rm(filePath);
  routes++;
}

console.log(`Prepared ${routes} nested GitHub Pages routes.`);
