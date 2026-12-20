// Copies the ClipBoard guide (club-kit/extension/clipboard-help.js, what the ClipBoard's ? button shows) into the
// website page docs/club-kit/clipboard.html, between the "clipboard-help" markers. One source, two places.
//   node scripts/build-clipboard-help.mjs           rebuild the page
//   node scripts/build-clipboard-help.mjs --check   exit 1 if the page is out of date
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const HELP = createRequire(import.meta.url)(join(ROOT, "club-kit/extension/clipboard-help.js"));
const PAGE = join(ROOT, "docs/club-kit/clipboard.html");
const A = "<!-- clipboard-help:start (made by scripts/build-clipboard-help.mjs from club-kit/extension/clipboard-help.js; don't hand-edit) -->";
const B = "<!-- clipboard-help:end -->";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const item = (x, pre) => `<details class="hg" id="${pre}${x.id}"><summary>${esc(x.title)}</summary>\n${x.html}\n</details>`;
const out = [
  A,
  `<h2 id="guide">The whole guide</h2>`,
  `<p>This is the same handbook as the <b>?</b> button inside the ClipBoard.</p>`,
  `<h3>How do I…</h3>`,
  ...HELP.walks.map((x) => item(x, "how-")),
  `<h3>Topics</h3>`,
  ...HELP.topics.map((x) => item(x, "topic-")),
  B,
].join("\n");

const page = readFileSync(PAGE, "utf8");
const i = page.indexOf("<!-- clipboard-help:start"), j = page.indexOf(B);
if (i < 0 || j < 0) { console.error("clipboard.html: the clipboard-help markers are missing"); process.exit(2); }
const next = page.slice(0, i) + out + page.slice(j + B.length);
if (process.argv.includes("--check")) {
  if (next !== page) { console.error("docs/club-kit/clipboard.html is out of date: run node scripts/build-clipboard-help.mjs"); process.exit(1); }
  console.log("clipboard.html guide is up to date (" + HELP.walks.length + " walkthroughs, " + HELP.topics.length + " topics)");
} else {
  writeFileSync(PAGE, next);
  console.log("clipboard.html guide rebuilt (" + HELP.walks.length + " walkthroughs, " + HELP.topics.length + " topics)");
}
