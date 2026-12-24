// Every public page of smallball.club says it's an unofficial fan site (Slip, Dec 23, 2026).
//   node tools/disclaimer-check.mjs    lists any page that doesn't (exit 1)
// A page is covered by the site bar (assets/sitebar.js loads assets/disclaimer.js), by its own disclaimer.js tag,
// or by the wording in its own footer marked data-unofficial.
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), site = path.join(root, "docs");
const SKIP = {   // not pages a visitor lands on
  "cards/party/index.html": "picture drawn over the SBSN stream",
  "cards/party/live/index.html": "frame inside the SBSN Companion",
  "club-kit/page-vote/index.html": "admin", "realstats/misses/index.html": "admin", "history/review/index.html": "admin",
  "hill/feedback/results/index.html": "admin", "cards/fixes/index.html": "admin",
};
const miss = []; let n = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name), rel = path.relative(site, p).split(path.sep).join("/");
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith(".html") || SKIP[rel] || /(^|\/)admin\//.test(rel)) continue;
    const s = fs.readFileSync(p, "utf8");
    if (/http-equiv="?refresh/i.test(s)) continue;   // only sends you on to another page
    n++; if (!/assets\/(sitebar|disclaimer)\.js|data-unofficial/.test(s)) miss.push(rel);
  }
})(site);
if (!fs.readFileSync(path.join(site, "assets/sitebar.js"), "utf8").includes("assets/disclaimer.js")) miss.push("assets/sitebar.js no longer loads disclaimer.js");
for (const f of ["assets/sitebar.js", "assets/disclaimer.js", "assets/front.css", "clans/clans.css", "index.html", "sbsnlive/index.html"])   // the bold strip at the top
  if (!fs.readFileSync(path.join(site, f), "utf8").includes("unoff-top")) miss.push(f + " lost the UNOFFICIAL strip at the top");
if (miss.length) { console.log("No unofficial fan site line on:\n  " + miss.join("\n  ")); process.exit(1); }
console.log(`All ${n} public pages say it's an unofficial fan site.`);
