/* Adds the cursor-trail script tag to every built HTML page.
 *
 * The Quartz action copies quartz/static/ into the build, but it has no
 * hook for adding a script tag. The workflow uploads the artifact itself
 * so this can run between the build and actions/upload-pages-artifact.
 *
 * The src is relative to each page so the /blog base path is never written
 * into the HTML. Running twice is safe. */

import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.argv[2];
if (!root) {
  console.error("usage: node .github/scripts/inject-cursor-trail.mjs <built-site>");
  process.exit(1);
}

const asset = path.join(root, "static", "cursor-trail.js");
try {
  await stat(asset);
} catch {
  console.error(`Missing build asset: ${asset}`);
  process.exit(1);
}

let pages = 0;
let found = 0;

async function inject(file) {
  found += 1;
  let html = await readFile(file, "utf8");
  if (html.includes("static/cursor-trail.js")) return;

  if (!html.includes("</body>")) {
    throw new Error(`No </body> in ${file}`);
  }

  const relative = path.relative(path.dirname(file), asset).split(path.sep).join("/");
  const src = relative.startsWith(".") ? relative : `./${relative}`;
  html = html.replace("</body>", `<script src="${src}" defer></script>\n</body>`);
  await writeFile(file, html);
  pages += 1;
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "static") continue;
      await walk(file);
    } else if (entry.name.endsWith(".html")) {
      await inject(file);
    }
  }
}

await walk(root);

if (found === 0) {
  console.error("No HTML pages found in the build output.");
  process.exit(1);
}

if (pages === 0) {
  console.log(`Cursor trail already present in ${found} page(s).`);
} else {
  console.log(`Injected the cursor trail into ${pages} of ${found} page(s).`);
}