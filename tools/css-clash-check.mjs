// 🎨 Club Kit style clash check (Slip, Dec 18: "register and plan for any clashes"). SmallBall styles its own class
// names everywhere on the page, so a kit element that uses one of those names picks up SmallBall's look (its ".nm"
// turned the nav drop-down lines into empty text boxes). This compares every class name the kit's files write
// (class="…", className, classList) with SmallBall's own list (tools/smallball-classes.json, saved weekly by the
// "SmallBall styles" robot) and fails on any clash that isn't in tools/css-clash-baseline.json.
//   node tools/css-clash-check.mjs            check (exit 1 on a new clash)
//   node tools/css-clash-check.mjs --list     show every clash, known ones too
// A clash in new code: rename the class with a prefix that's yours (sbx-…, or your block's own like tq-…). Only add a
// name to the baseline when the kit means to use SmallBall's own style (e.g. "btn" on a button that sits in SmallBall's row).
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const listF = path.join(root, "tools/smallball-classes.json"), baseF = path.join(root, "tools/css-clash-baseline.json");
if (!fs.existsSync(listF)) { console.log("No tools/smallball-classes.json yet: run the SmallBall styles robot (Actions → SmallBall styles → Run workflow)."); process.exit(0); }
const SB = JSON.parse(fs.readFileSync(listF, "utf8")), sb = new Set(SB.classes);
const base = fs.existsSync(baseF) ? JSON.parse(fs.readFileSync(baseF, "utf8")) : {};
const dir = path.join(root, "club-kit/extension");
const files = fs.readdirSync(dir).filter((f) => /\.js$/.test(f) && f !== "radio.js");   // radio.js is Lithodora's
const uses = {};
const add = (tok, f, line) => { if (!/^-?[_a-zA-Z][\w-]*$/.test(tok) || !sb.has(tok)) return; (uses[tok] ||= []).push(f + ":" + line); };
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split("\n");
  lines.forEach((L, i) => {
    for (const m of L.matchAll(/class=\\?["']([^"'\\]*)/g)) m[1].split(/\s+/).forEach((t) => add(t, f, i + 1));
    for (const m of L.matchAll(/className\s*[+]?=\s*["'`]([^"'`$]*)/g)) m[1].split(/\s+/).forEach((t) => add(t, f, i + 1));
    for (const m of L.matchAll(/classList\.(?:add|toggle|remove)\(([^)]*)\)/g)) for (const q of m[1].matchAll(/["']([^"']+)["']/g)) q[1].split(/\s+/).forEach((t) => add(t, f, i + 1));
  });
}
const all = Object.keys(uses).sort(), fresh = all.filter((k) => !(k in base));
if (process.argv.includes("--list")) for (const k of all) console.log((k in base ? "  known " : "  NEW   ") + k.padEnd(18) + uses[k].length + "×  " + uses[k].slice(0, 4).join(" ") + (k in base && base[k] ? "  · " + base[k] : "") + (process.argv.includes("--rules") && SB.rules && SB.rules[k] ? "\n         SmallBall: " + SB.rules[k].slice(0, 3).join("\n                    ") : ""));
if (process.argv.includes("--baseline")) { const b = {}; for (const k of all) b[k] = base[k] || ""; fs.writeFileSync(baseF, JSON.stringify(b, null, 1) + "\n"); console.log("Baseline saved: " + all.length + " names."); process.exit(0); }
console.log("SmallBall list: " + SB.classes.length + " classes (" + SB.updated.slice(0, 10) + "). Kit names that clash: " + all.length + " (" + (all.length - fresh.length) + " known).");
if (SB.tags && SB.tags.length) console.log("SmallBall also styles bare tags (" + SB.tags.slice(0, 12).join(", ") + (SB.tags.length > 12 ? " …" : "") + "): kit menus and panels start with a reset (see #sbx-tmenu).");
if (fresh.length) { console.log("\nNEW clashes (rename with your own prefix, e.g. sbx-…):"); for (const k of fresh) console.log("  ." + k + "  " + uses[k].slice(0, 6).join(" ")); process.exit(1); }
console.log("No new clashes.");
