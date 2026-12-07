// ⭐ Star peaks robot: each club's best-ever star rating, for the Club Kit's 9★ / 10★ peak badges.
// SmallBall only shows a club's stars today, so this keeps the highest rating seen anywhere in the repo's own
// copies of SmallBall data: every season snapshot (docs/seasons/<n>/standings.json and stars.json) and the
// Player leaders robot's club files (docs/players/teams/*.json, which carry past seasons too).
// Writes docs/seasons/peaks.json, which never goes down: a peak, once seen, stays (like honors.json; don't
// hand-edit it). Reads only files in the repo, no SmallBall calls. Run by the Season snapshot workflow.
//
//   node scripts/star-peaks.mjs [--seasons docs/seasons] [--teams docs/players/teams]
//
// peaks.json: { v: 1, updated_at, clubs: { "<team id>": [best stars 1-10, "Season 485" first seen at it, "YYYY-MM-DD"] } }
import fs from "fs";
import path from "path";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const SEASONS = arg("seasons", "docs/seasons"), TEAMS = arg("teams", "docs/players/teams");
const OUT = path.join(SEASONS, "peaks.json");
const readJSON = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return null; } };
const day = (t) => String(t || new Date().toISOString()).slice(0, 10);

const old = readJSON(OUT) || { v: 1, clubs: {} };
const clubs = Object.assign({}, old.clubs || {});
let changed = 0;
const see = (id, star, sn, when) => {
  id = String(id); star = Number(star);
  if (!/^\d+$/.test(id) || !(star >= 1 && star <= 10)) return;
  const c = clubs[id];
  if (c && c[0] >= star) return;
  clubs[id] = [star, sn || "", day(when)]; changed++;
};

// Season snapshots, oldest first, so "first seen" is the earliest season at that peak.
const dirs = fs.existsSync(SEASONS) ? fs.readdirSync(SEASONS, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : [];
const snaps = dirs.map((n) => ({ n, i: readJSON(path.join(SEASONS, n, "index.json")) || {} })).sort((a, b) => String(a.i.closes_at || a.n).localeCompare(String(b.i.closes_at || b.n)));
for (const { n, i } of snaps) {
  const sn = i.season || "Season " + n, when = i.saved_at;
  for (const f of ["standings.json", "stars.json"]) {
    const d = readJSON(path.join(SEASONS, n, f)); if (!d) continue;
    for (const t of Object.values(d)) for (const r of (t && t.rows) || []) see(r.team_id, r.star10, sn, when);
  }
}
// The Player leaders robot's club files: past seasons, then now.
if (fs.existsSync(TEAMS)) for (const f of fs.readdirSync(TEAMS).filter((x) => x.endsWith(".json"))) {
  const d = readJSON(path.join(TEAMS, f)); if (!d || !d.clubs) continue;
  for (const [id, c] of Object.entries(d.clubs)) {
    for (const p of c.past || []) see(id, p.star, p.sn, d.updated_at);
    see(id, c.star, d.season, d.updated_at);
  }
}
if (!changed && fs.existsSync(OUT)) { console.log("Star peaks: no change (" + Object.keys(clubs).length + " clubs)."); process.exit(0); }
const sorted = Object.fromEntries(Object.entries(clubs).sort((a, b) => Number(a[0]) - Number(b[0])));
fs.writeFileSync(OUT, JSON.stringify({ v: 1, updated_at: new Date().toISOString(), clubs: sorted }));
const n9 = Object.values(clubs).filter((c) => c[0] >= 9).length, n10 = Object.values(clubs).filter((c) => c[0] >= 10).length;
console.log(`Star peaks: ${changed} new or higher · ${Object.keys(clubs).length} clubs · ${n9} have reached 9★, ${n10} 10★.`);
