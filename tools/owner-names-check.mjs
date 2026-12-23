// 👤 Owner names check: no file the website publishes may hold an owner's full real name (Slip's rule: a real first + last
// name shows as the first name only; handles stay as typed). Looks only at the spots that hold owner names, never at club or
// player names. Run from the repo root:
//   node tools/owner-names-check.mjs         says which files break the rule (exit code 1), by count, without printing names
//   node tools/owner-names-check.mjs --fix   cuts them
// The rule is shown() in scripts/history.mjs (the robots use the same one). A cut name leaves a fingerprint where something has
// to tell two owners with the same first name apart: owner_h (seasons), ok (Honor List), k (Lockout League), 5th column (champions).
import fs from "fs";
import path from "path";
import { shown, champName, tidyOwners, hash } from "../scripts/history.mjs";

const FIX = process.argv.includes("--fix"), D = "docs";
let bad = 0, n = 0;
const cut = (o, k, mark) => { const v = o && o[k]; if (typeof v !== "string" || !v) return; const s = shown(v); if (s && s !== v) { n++; if (mark && !o[mark]) o[mark] = hash(v); o[k] = s; } };
const each = (v, f) => { if (v && typeof v === "object") { f(v); for (const x of Object.values(v)) each(x, f); } };
const done = (f, old, now) => { if (n) { bad++; console.log(`${FIX ? "✂ cut" : "❌"} ${f}: ${n} full name${n === 1 ? "" : "s"}`); if (FIX) fs.writeFileSync(f, now()); } n = 0; };
function json(f, fn) {
  let old; try { old = fs.readFileSync(f, "utf8"); } catch { return; }
  const d = JSON.parse(old), nl = old.endsWith("\n") ? "\n" : "", ind = [0, 1, 2].find((i) => JSON.stringify(d, null, i) + nl === old) ?? 0;
  fn(d); done(f, old, () => JSON.stringify(d, null, ind) + nl);
}
const dirs = (p) => { try { return fs.readdirSync(p, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => path.join(p, x.name)); } catch { return []; } };

// Season snapshots
for (const s of dirs(D + "/seasons")) for (const f of ["season.json", "standings.json", "stars.json"]) json(path.join(s, f), (d) => { each(d, (o) => { if (typeof o.owner_nick === "string" && shown(o.owner_nick) && shown(o.owner_nick) !== o.owner_nick) n++; }); tidyOwners(d); });
// Player leaders robot, owners, Real Stats, sky
json(D + "/players/honor.json", (d) => Object.values(d.clubs || {}).forEach((c) => cut(c, "o", "ok")));
json(D + "/players/honors.json", (d) => Object.keys(d.own || {}).forEach((t) => cut(d.own, t)));
json(D + "/players/places.json", (d) => { const i = (d.cols || []).indexOf("owner"); (d.rows || []).forEach((r) => cut(r, i)); Object.values(d.c || {}).forEach((c) => cut(c, "o")); });
json(D + "/owners/owners.json", (d) => (d.owners || []).forEach((o) => cut(o, "n")));
json(D + "/realstats/owners.json", (d) => Object.values(d.c || {}).forEach((c) => cut(c, "o")));
json(D + "/sky/sky.json", (d) => (d.men || []).forEach((m) => cut(m, "own")));
// Fantasy
json(D + "/fantasy/futures.json", (d) => (d.markets || []).forEach((m) => (m.lines || []).forEach((l) => cut(l, "owner"))));
for (const f of ["daily", "daily-test", "daily-mol-test"]) json(`${D}/fantasy/${f}.json`, (d) => Object.values(d.clubs || {}).forEach((c) => cut(c, 1)));
// Lockout League, CFB Playoff, Prize Vault (Tournament Central writes these)
json(D + "/league/league.json", (d) => { (d.cities || []).forEach((c) => (c.reps || []).forEach((r) => cut(r, "name", "k"))); (d.wait || []).forEach((r) => cut(r, "name", "k")); });
json(D + "/playoff/cfb.json", (d) => each(d, (o) => cut(o, "o")));
json(D + "/playoff/fans.json", (d) => (d.schools || []).forEach((s) => (s.fans || []).forEach((x) => cut(x, "n"))));
json(D + "/vault/vault.json", (d) => { each(d, (o) => cut(o, "owner")); });
json(D + "/vault/log.json", (d) => { each(d, (o) => cut(o, "owner")); });
// Brackets ("o" = owner; a Scramble team is named "Team <owner> & <owner>"), the tournaments page, Hill boards that quote them.
// t/practice is left out: its teams are named after clubs
const br = (d) => each(d, (o) => { cut(o, "o"); cut(o, "teen"); if (o.clubs && /^Team /.test(o.n || "")) { const t = { x: o.n.slice(5) }; cut(t, "x"); o.n = "Team " + t.x; } });
for (const s of dirs(D + "/t").filter((x) => !x.endsWith("practice")).concat(D + "/brawl")) json(s + "/bracket.json", (d) => { br(d); ((d.stroke || {}).teams || []).forEach((t) => { if (typeof t.n === "string") { const p = /^Team /.test(t.n) ? "Team " : "", x = { v: t.n.slice(p.length) }; cut(x, "v"); t.n = p + x.v; } }); });
json(D + "/tournaments/index.json", (d) => each(d, (o) => cut(o, "o")));
for (const f of [D + "/hill/board.json", ...(fs.existsSync(D + "/hill/recap") ? fs.readdirSync(D + "/hill/recap").filter((x) => x.endsWith(".json")).map((x) => D + "/hill/recap/" + x) : [])]) json(f, (d) => (d.tourLines || []).forEach((l) => each(l, (o) => cut(o, "o"))));
// Clan HQ's all-time rosters
// (one owner per line, ["Name",1 if still playing]; cut in the text so the file keeps its layout)
{ const f = D + "/clans/heritage.json", old = fs.readFileSync(f, "utf8"), now = old.replace(/\[\s*("(?:[^"\\]|\\.)*")(\s*,\s*[01]\s*\])/g, (m, a, b) => { const v = JSON.parse(a), s = shown(v); if (s === v) return m; n++; return m.replace(a, JSON.stringify(s)); }); done(f, old, () => now); }
// Record Book: tab-separated text inside the .js files
const champ = (r, i, fp) => {
  const v = r[i]; if (!v) return;
  const m = v.match(/^(.*?)\s*\(([^)]*)\)\s*$/), base = champName(v);
  // "Handle (note)" keeps its note unless the note is itself a full name
  const s = /\S@\S+\.\S/.test(v) ? "Unnamed owner" : m && m[1].trim() === base && shown(m[2]) === m[2] ? v : base;
  if (s !== v) { n++; if (fp) r[4] = hash(v); r[i] = s; }
};
const rec = (f, fn) => { let old; try { old = fs.readFileSync(f, "utf8"); } catch { return; } const now = fn(old); done(f, old, () => now); };
const rows = (txt, fn) => txt.split("\n").map((l) => { if (!l.includes("\t")) return l; const r = l.split("\t"); fn(r); return r.join("\t"); }).join("\n");
rec(D + "/records/champions.js", (s) => s.replace(/(RB\.champs\s*=\s*String\.raw`)([^`]*)/, (m, a, b) => a + rows(b, (r) => champ(r, 3, 1)))
  .replace(/(\['[^']*',\s*String\.raw`)([^`]*)/g, (m, a, b) => a + rows(b, (r) => champ(r, 9))));   // and the Temporary Pro League tables
rec(D + "/records/season484.js", (s) => s.replace(/(RB\.s484\s*=\s*String\.raw`)([^`]*)/, (m, a, b) => a + rows(b, (r) => champ(r, 3))));
rec(D + "/records/boards.js", (s) => s.replace(/c:\[([^\]]*)\](\s*,\s*r:\s*String\.raw`)([^`]*)/g, (m, c, mid, b) => {
  const L = [...c.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((x) => x[1]), i = L.findIndex((x) => /^(owner|poster|trainer)$/i.test(x)); return i < 0 ? m : `c:[${c}]${mid}` + rows(b, (r) => champ(r, i)); }));
console.log(bad ? (FIX ? `Cut in ${bad} files.` : `${bad} files hold full names: run with --fix, then find the script that wrote them.`) : "✅ No full owner names in the published files.");
if (bad && !FIX) process.exitCode = 1;
