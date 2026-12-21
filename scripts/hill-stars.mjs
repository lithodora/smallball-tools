// ⭐ Hill club stars robot step (Slip, Dec 21: "We need to have an auto update for teams in the system or a command for a player to
// reupdate his teams stars"). Every Season snapshot run (every 20 minutes) this reads SmallBall's own star rating for every club on
// Hold the Hill and the Farm Hill (club IDs from docs/hill/board.json) and keeps them in docs/hill/club-stars.json:
//   { v: 1, clubs: { "<club id>": { star10, stars, name, since } } }   star10 = whole stars (rounded up), stars = tenths (78 = 7.8★),
//   since = when that rating was first seen (the file only changes when a rating changes, so the robot doesn't commit every run).
// The Hill script (snapStars_) reads it ahead of the 6-hourly Season snapshot. Read-only on SmallBall. Needs SB_COOKIE.
import fs from "node:fs";

const BOARD = "docs/hill/board.json", OUT = "docs/hill/club-stars.json";
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const readJSON = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return null; } };

const b = readJSON(BOARD);
if (!b) { console.log("No Hill board yet."); process.exit(0); }
const ids = new Set();
const add = (p) => { const id = String((p && p.clubId) || "").replace(/\D/g, ""); if (id) ids.add(id); };
add(b.ace); (b.ladder || []).forEach(add);
if (b.farm) { add(b.farm.ace); (b.farm.ladder || []).forEach(add); }
const old = readJSON(OUT) || { v: 1, clubs: {} }, out = { v: 1, clubs: {} };
let read = 0, failed = 0;
for (const id of ids) {
  await sleep(500);
  try {
    const r = await fetch("https://play.smallball.com/teams/" + id + "/profile", { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools Hill stars (github.com/slipnsliders/smallball-tools)" }, COOKIE ? { Cookie: COOKIE } : {}) });
    if (r.status === 401 || r.status === 403) { console.log("SmallBall said " + r.status + " (log-in cookie expired?)"); process.exit(0); }
    if (!r.ok) throw new Error("HTTP " + r.status);
    const d = await r.json(), t = d && (d.star10 != null || d.stars != null) ? d : (d.team || d);
    const stars = Number(t.stars), star10 = Number(t.star10 != null ? t.star10 : Math.ceil(stars / 10));
    if (!isFinite(star10)) throw new Error("no stars");
    const o = old.clubs[id], same = o && o.star10 === star10 && o.stars === (isFinite(stars) ? stars : null);
    out.clubs[id] = { star10, stars: isFinite(stars) ? stars : null, name: String(t.name || (o && o.name) || ""), since: same ? o.since : new Date().toISOString() };
    read++;
  } catch (e) { failed++; if (old.clubs[id]) out.clubs[id] = old.clubs[id]; console.log("club " + id + ": " + e.message); }
}
const text = JSON.stringify(out);
if (text !== JSON.stringify(old)) fs.writeFileSync(OUT, text);
console.log(`Hill club stars: ${read} read, ${failed} failed, ${ids.size} clubs.`);
