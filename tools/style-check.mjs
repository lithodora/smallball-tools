// 🎨 Style check (Slip, Dec 21: "Quick fixes, then one style"). Keeps the look from drifting again: the Dec 13 cleanup
// cut the kit to 17 text sizes, and eight days later it was back at 33. This fails when a change adds a NEW one-off:
//   Club Kit (club-kit/extension/*.js, not Lithodora's radio.js, and not the What's new list): text sizes, corner sizes, colors
//   Website (docs/**/*.html, *.css, *.js, *.mjs, not the pages with their own art): fonts; and every page loads assets/one-style.css
//   node tools/style-check.mjs              check (exit 1 on something new)
//   node tools/style-check.mjs --list       show everything in use, with how often
//   node tools/style-check.mjs --baseline   save today's list as the known one (after a cleanup, or when Slip OKs a new look)
// When it fails: use a size, corner or color that's already there (the shared ones are the --sbx-fs-*, --sbx-r-* and
// --sbx-c-* tokens in SBX_DS_CSS, kit.js). Only save a new baseline for a look that's meant to be new.
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), baseF = path.join(root, "tools/style-baseline.json");
const OWN_ART = ["t/", "seasons/", "brawl/", "playoff/", "cards/", "bookie/", "preview/", "lore/commish-returns/", "lore/search-for-commish/"];
const found = { sizes: {}, corners: {}, colors: {}, fonts: {} }, where = {}, noSheet = [];
const add = (kind, v, at) => { found[kind][v] = (found[kind][v] || 0) + 1; (where[kind + v] ||= []).push(at); };
const hex = (h) => { h = h.toLowerCase(); return h.length === 4 ? "#" + [...h.slice(1)].map((c) => c + c).join("") : h; };

const kit = path.join(root, "club-kit/extension");
for (const f of fs.readdirSync(kit).filter((f) => f.endsWith(".js") && f !== "radio.js")) {
  let inLog = false;
  fs.readFileSync(path.join(kit, f), "utf8").split("\n").forEach((L, i) => {
    if (/\bCHANGELOG\s*=\s*\[/.test(L)) inLog = true;
    if (inLog) { if (/^\s*\];/.test(L)) inLog = false; return; }
    const at = f + ":" + (i + 1);
    for (const m of L.matchAll(/font-size:\s*([\d.]+px)|\bfont:[^;"'`}]*?\s([\d.]+px)/g)) add("sizes", m[1] || m[2], at);
    for (const m of L.matchAll(/border-radius:\s*([^;"'`}!]+)/g)) for (const r of m[1].match(/[\d.]+px/g) || []) add("corners", r, at);
    for (const m of L.matchAll(/(?<![&\w])#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![\w-])/gi)) add("colors", hex(m[0]), at);
  });
}

const GENERIC = /^(inherit|initial|unset|serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-[\w-]+|-apple-system|BlinkMacSystemFont|emoji)$/i;
const site = path.join(root, "docs");
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name), rel = path.relative(site, p).split(path.sep).join("/");
    if (OWN_ART.some((x) => (rel + "/").startsWith(x))) continue;
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(html|css|js|mjs)$/.test(e.name)) continue;
    const s = fs.readFileSync(p, "utf8");
    if (e.name.endsWith(".html") && /<\/head>/i.test(s) && !/http-equiv="?refresh/i.test(s) && !s.includes("assets/one-style.css")) noSheet.push(rel);
    s.split("\n").forEach((L, i) => {
      // The first font of each stack: font-family:X,… · font:700 14px/1.2 X,… (CSS, or a canvas "700 20px X, …")
      for (const m of L.matchAll(/font-family:\s*([^;}{]+)|\d(?:px|rem|em|vw|%)(?:\s*\/\s*[\d.]+(?:px|em)?)?\s+((?:\\?["'])?[A-Z][\w -]*(?:\\?["'])?)(?=\s*[,;}"'!])/g)) {
        const name = (m[1] || m[2]).split(",")[0].replace(/[\\"'!]|important/g, "").trim();
        if (/^[A-Z][\w -]*$/.test(name) && !GENERIC.test(name)) add("fonts", name, rel + ":" + (i + 1));
      }
    });
  }
})(site);

const args = process.argv.slice(2), KINDS = { sizes: "Kit text sizes", corners: "Kit corner sizes", colors: "Kit colors", fonts: "Website fonts" };
if (args.includes("--baseline")) {
  const b = { noSheet: noSheet.sort() }; for (const k in KINDS) b[k] = Object.keys(found[k]).sort((x, y) => parseFloat(x) - parseFloat(y) || (x < y ? -1 : 1));
  fs.writeFileSync(baseF, JSON.stringify(b, null, 1) + "\n");
  console.log("Baseline saved: " + Object.keys(KINDS).map((k) => KINDS[k].toLowerCase() + " " + b[k].length).join(", ") + "."); process.exit(0);
}
const base = fs.existsSync(baseF) ? JSON.parse(fs.readFileSync(baseF, "utf8")) : {};
let bad = 0;
for (const k in KINDS) {
  const all = Object.keys(found[k]), known = new Set(base[k] || []), fresh = all.filter((v) => !known.has(v));
  console.log(KINDS[k] + ": " + all.length + " (baseline " + known.size + ")");
  if (args.includes("--list")) for (const v of all.sort((a, b) => found[k][b] - found[k][a])) console.log("   " + v.padEnd(22) + found[k][v] + "×  " + where[k + v].slice(0, 3).join(" "));
  for (const v of fresh) { bad++; console.log("   NEW  " + v + "  " + where[k + v].slice(0, 4).join(" ")); }
}
for (const p of noSheet.filter((p) => !(base.noSheet || []).includes(p))) { bad++; console.log("   NEW page without the shared style sheet: docs/" + p + ' (add <link rel="stylesheet" href="…/assets/one-style.css"> just before </head>)'); }
if (bad) { console.log("\n" + bad + " new one-off(s). Use one that's already there, or run with --baseline if the new look is meant to be."); process.exit(1); }
console.log("No new one-offs.");
