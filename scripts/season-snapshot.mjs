// 📸 Season snapshot robot: keeps a full copy of the season's standings from SmallBall, so a season's final
// tables are still there after it closes (SmallBall's own pages only show the season being played).
// Writes docs/seasons/<season number>/:
//   season.json     SmallBall's season page data (BigLeague top 10, the league list, each ProLeague's top)
//   standings.json  every league's full table (BigLeague is league 0)
//   stars.json      every Star League's table
//   leaders.json    a copy of the Player leaders board (docs/players/leaders.json) for the same season
//   index.json      when it was saved, what it holds and anything that couldn't be read
// When the season changes, the new season gets its own folder and the old one is left as it last was.
//
// Runs in GitHub Actions (.github/workflows/season-snapshot.yml) every 20 minutes, but only saves when there
// is no snapshot yet, the last one is over 6 hours old, or the season closes within 3 hours (so the last copy
// is at most about 20 minutes before the close). Read-only on SmallBall; needs the repo secret SB_COOKIE (a
// logged-in SmallBall cookie, the same one the Player leaders robot uses). Goes slow: one page at a time.
//
//   node scripts/season-snapshot.mjs [--base https://play.smallball.com] [--out docs/seasons] [--pause 600] [--force]
import fs from "fs";
import path from "path";
import { tidyOwners } from "./history.mjs";   // Slip's owner-name rule: a real full name is saved as the first name only

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const OUT = arg("out", "docs/seasons");
const PAUSE = Number(arg("pause", 600));
const FORCE = process.argv.includes("--force");
const LEADERS = arg("leaders", "docs/players/leaders.json");
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(p) {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(BASE + p, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools season snapshot (github.com/slipnsliders/smallball-tools)" }, COOKIE ? { Cookie: COOKIE } : {}) });
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error("SmallBall said " + r.status + " (log-in cookie expired?)"), { auth: true });
    if (r.status === 404) throw new Error("not found: " + p);
    if (r.ok) return r.json();
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p);
}
const readJSON = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return null; } };
const empty = (v) => v == null || (Array.isArray(v) && !v.length) || (typeof v === "object" && !Object.keys(v).length);

const S = await getJSON("/season");
const z = S && S.season;
if (!z || !(z.name || z.season_id)) { console.log("No season on SmallBall's season page right now (between seasons?). Nothing saved."); process.exit(0); }
const num = (String(z.name || "").match(/\d+/) || [])[0] || "id-" + z.season_id;
const dir = path.join(OUT, String(num));
const idx = readJSON(path.join(dir, "index.json"));
const now = Date.now(), closes = Date.parse(z.closes_at || "") || 0;
const age = idx && idx.saved_at ? now - Date.parse(idx.saved_at) : Infinity;
const nearClose = closes && Math.abs(closes - now) < 3 * 3600000;
if (!FORCE && !nearClose && age < 6 * 3600000) { console.log(`Season ${num}: last snapshot ${Math.round(age / 60000)} min ago, close is not near. Skipping.`); process.exit(0); }

const errors = [];
const standings = {}, stars = {};
const ids = [0].concat((S.leagues || []).map((l) => l.league_id)).filter((v, i, a) => v != null && a.indexOf(v) === i);
for (const id of ids) {
  await sleep(PAUSE);
  try { const d = await getJSON("/season/standings?league=" + id); if (empty(d)) errors.push("standings " + id + ": empty"); else standings[id] = d; }
  catch (e) { if (e.auth) throw e; errors.push("standings " + id + ": " + e.message); }
}
for (let s = 0; s <= 10; s++) {
  await sleep(PAUSE);
  try { const d = await getJSON("/season/stars?star=" + s); if (!empty(d)) stars[s] = d; }
  catch (e) { if (e.auth) throw e; errors.push("stars " + s + ": " + e.message); }
}
// The season page carries the server's clock, which changes every read: leave it out so "no change" means no change.
const season = JSON.parse(JSON.stringify(S)); if (season.season) delete season.season.server_time;
const files = tidyOwners({ "season.json": season, "standings.json": standings, "stars.json": stars });
const L = readJSON(LEADERS);
if (L && (String(L.season || "").includes(String(num)) || (z.season_id != null && L.season_id === z.season_id))) files["leaders.json"] = L;

fs.mkdirSync(dir, { recursive: true });
let changed = 0;
for (const [name, data] of Object.entries(files)) {
  if (name !== "season.json" && empty(data)) continue;            // never replace a good copy with an empty one
  const f = path.join(dir, name), text = JSON.stringify(data);
  let old = ""; try { old = fs.readFileSync(f, "utf8"); } catch (_) {}
  if (old !== text) { fs.writeFileSync(f, text); changed++; }
}
if (changed || !idx) {
  fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify({
    v: 1, season: z.name || "", season_id: z.season_id ?? null, opened_at: z.opened_at || "", closes_at: z.closes_at || "", saved_at: new Date(now).toISOString(),
    closed: !!closes && now >= closes, leagues: Object.keys(standings).map(Number), stars: Object.keys(stars).map(Number), has_leaders: !!files["leaders.json"],
    files: Object.keys(files).filter((n) => n === "season.json" || !empty(files[n])), errors,
  }, null, 1));
}
// The list of seasons kept, newest first (for a recap page to read).
const all = fs.readdirSync(OUT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => { const i = readJSON(path.join(OUT, d.name, "index.json")); return i ? { n: d.name, season: i.season, closes_at: i.closes_at, saved_at: i.saved_at } : null; }).filter(Boolean)
  .sort((a, b) => String(b.closes_at).localeCompare(String(a.closes_at)));
const listF = path.join(OUT, "index.json"), listT = JSON.stringify({ v: 1, seasons: all }, null, 1);
let oldL = ""; try { oldL = fs.readFileSync(listF, "utf8"); } catch (_) {}
if (oldL !== listT) fs.writeFileSync(listF, listT);
console.log(`Season ${num}: ${changed} file(s) changed · ${Object.keys(standings).length} league tables · ${Object.keys(stars).length} star tables${errors.length ? " · couldn't read: " + errors.join("; ") : ""}`);
