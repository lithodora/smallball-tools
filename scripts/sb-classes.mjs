// 🎨 SmallBall style names: reads play.smallball.com's own page styles (its HTML, stylesheets and the CSS inside its
// scripts) and saves every class name and bare tag rule it styles to tools/smallball-classes.json. The Club Kit's
// clash check (tools/css-clash-check.mjs) compares the kit's own class names against this list, so a kit menu or
// panel never borrows a name SmallBall already styles (Dec 18: SmallBall's ".nm" turned the nav drop-down lines
// into empty boxes). Read-only. Run by the "SmallBall styles" robot (.github/workflows/sb-classes.yml).
import fs from "fs";
const BASE = "https://play.smallball.com/";
const H = { "user-agent": "Mozilla/5.0 (smallball-tools style list)", ...(process.env.SB_COOKIE ? { cookie: process.env.SB_COOKIE } : {}) };
const get = async (u) => { const r = await fetch(u, { headers: H }); if (!r.ok) throw new Error(r.status + " " + u); return r.text(); };
const html = await get(BASE);
const abs = (u) => new URL(u, BASE).href;
const css = [], js = [];
for (const m of html.matchAll(/<link[^>]+href="([^"]+\.css[^"]*)"/g)) css.push(abs(m[1]));
for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) js.push(abs(m[1]));
let text = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
const seen = new Set();
async function addJs(u, depth) {
  if (seen.has(u) || depth > 2 || !/play\.smallball\.com/.test(u)) return; seen.add(u);
  let s = ""; try { s = await get(u); } catch (e) { console.log("skip", e.message); return; }
  // CSS written inside the scripts (template strings and quoted strings that hold style rules)
  for (const m of s.matchAll(/`([^`]*\{[^`]*\}[^`]*)`/g)) if (/[;:]\s*[^{}]*\}/.test(m[1])) text += "\n" + m[1];
  for (const m of s.matchAll(/"((?:[^"\\]|\\.){0,20000}\{(?:[^"\\]|\\.)*\})"/g)) if (/:[^{}]*;?\s*\}/.test(m[1])) text += "\n" + m[1];
  // imported chunks and stylesheets
  for (const m of s.matchAll(/["'`](\.?\.?\/?[\w./-]+\.(?:js|mjs|css))["'`]/g)) { const v = abs(new URL(m[1], u).pathname); if (/\.css$/.test(v)) css.push(v); else await addJs(v, depth + 1); }
}
for (const u of js) await addJs(u, 0);
for (const u of [...new Set(css)]) { try { text += "\n" + (await get(u)); } catch (e) { console.log("skip", e.message); } }
// every rule that names a class, kept short, so the clash check can show what SmallBall does to it
const rules = {};
for (const m of text.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]{1,300})\{([^{}]{0,600})\}/g)) {
  const sel = m[1].trim(), decl = m[2].trim().replace(/\s+/g, " "); if (!decl || /^@/.test(sel)) continue;
  for (const one of sel.split(",")) { const t = one.trim(); for (const c of t.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) { const k = c[1]; (rules[k] ||= []); if (rules[k].length < 6) rules[k].push(t + " { " + decl.slice(0, 220) + " }"); } }
}
// selectors only (drop declarations), then pull out .class names and bare tag rules
const sels = text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\{[^{}]*\}/g, "\n").split(/\n|,/).map((x) => x.trim()).filter((x) => x && x.length < 300 && !/^@|^\d|%$/.test(x));
const classes = new Set(), tags = new Set();
for (const sel of sels) {
  for (const m of sel.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) classes.add(m[1]);
  const first = sel.split(/[\s>+~]/)[0];
  if (/^(a|span|div|button|input|select|textarea|table|tr|td|th|ul|ol|li|hr|img|label|h[1-6]|p|small|b|i|svg|details|summary)(:[\w-]+)*$/.test(first) && sel.split(/[\s>+~]+/).length === 1) tags.add(sel);
}
const out = { from: BASE, updated: new Date().toISOString(), files: { css: [...new Set(css)].length, js: seen.size }, classes: [...classes].sort(), tags: [...tags].sort(), rules };
if (out.classes.length < 20) { console.log("Too few class names found (" + out.classes.length + "): not saving."); process.exit(0); }
const f = "tools/smallball-classes.json", old = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
if (old && JSON.stringify(old.classes) === JSON.stringify(out.classes) && JSON.stringify(old.tags) === JSON.stringify(out.tags) && JSON.stringify(old.rules) === JSON.stringify(out.rules)) { console.log("No change (" + out.classes.length + " classes)."); process.exit(0); }
fs.writeFileSync(f, JSON.stringify(out, null, 1) + "\n");
console.log("Saved " + out.classes.length + " classes, " + out.tags.length + " bare tag rules from " + out.files.css + " stylesheets and " + out.files.js + " scripts.");
