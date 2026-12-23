// 🔟 10★ watch robot (Slip, Dec 23: "Start tracking information around that 10* threshold").
// SmallBall gives every club 1 to 100 club stars and rounds up, so 10★ is 91–100 (the Club Kit shows 91 as 10.0, 92 as 10.1).
// The 10★ watch workflow (.github/workflows/ten-star.yml) runs this about every 5 minutes, around the clock. It reads SmallBall's
// 10★ and 9★ lists (two page reads) and keeps a dated history of every club that has been at 85 or more, with each time a club
// crosses the 10★ line. (Slip, Dec 23: "Take frequent snap shots of at the top teams".)
// Writes docs/seasons/ten-star.json, only when something changed. It is the only record of this: don't hand-edit or reset it.
//   { v: 1, line: 91, from: 85, since, updated_at,
//     clubs: { "<team id>": { n: name, now: stars or null (not on SmallBall's lists), best: [stars, when], log: [[when, stars or null], …] } },
//     crossings: [[when, "<team id>", "up" | "down", stars before or null, stars after], …] }   oldest first
// A club's log starts the first time it is seen at 85+; after that every change is kept, below 85 too, for as long as it is on
// the lists. SmallBall sends each list's top 100 clubs, so a club can drop off the 9★ list: that is saved as null (unknown), never as
// a crossing. `when` is when the robot saw it, so a real change can be about 5 minutes older. Up to Dec 23, 2026 the readings
// were 1 to 6 hours apart (from the Season snapshots; 85–87 clubs were added that day from the same snapshots). Club names and stars only: no owner names, no skills.
//
//   node scripts/ten-star.mjs [--base https://play.smallball.com] [--out docs/seasons/ten-star.json] [--pause 600]
import fs from "fs";
import { pathToFileURL } from "url";

export const LINE = 91, FROM = 85;
export const fresh = () => ({ v: 1, line: LINE, from: FROM, since: "", updated_at: "", clubs: {}, crossings: [] });

// Adds one reading to the history. rows = [{ team_id, name, stars }]; full = rows are SmallBall's whole 9★ and 10★ lists,
// so a club that isn't there has left them. Returns true when anything changed.
export function addReading(H, rows, when, full = true) {
  let changed = false;
  const seen = new Set();
  for (const r of rows) {
    const id = String(r.team_id), s = Number(r.stars), n = String(r.name || "");
    if (!/^\d+$/.test(id) || !(s >= 1 && s <= 100) || r.stars == null || seen.has(id)) continue;
    seen.add(id);
    let c = H.clubs[id];
    if (!c) { if (s < FROM) continue; c = H.clubs[id] = { n, now: null, best: [s, when], log: [] }; }
    if (n && c.n !== n) { c.n = n; changed = true; }
    if (c.log.length && c.now === s) continue;
    const before = [...c.log].reverse().find((x) => x[1] != null);          // the last rating we know, even after a gap
    if (before && (before[1] >= LINE) !== (s >= LINE)) H.crossings.push([when, id, s >= LINE ? "up" : "down", before[1], s]);
    c.log.push([when, s]); c.now = s; changed = true;
    if (s > c.best[0]) c.best = [s, when];
  }
  if (full) for (const [id, c] of Object.entries(H.clubs)) if (!seen.has(id) && c.now != null) { c.now = null; c.log.push([when, null]); changed = true; }
  if (changed) { if (!H.since) H.since = when; H.updated_at = when; }
  return changed;
}

async function main() {
  const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
  const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, ""), OUT = arg("out", "docs/seasons/ten-star.json"), PAUSE = Number(arg("pause", 600));
  const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
  // A history file that is there but can't be read must stop the robot, not start the history over.
  const H = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : fresh();
  const list = async (st) => {
    const r = await fetch(BASE + "/season/stars?star=" + st, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools 10-star watch (github.com/slipnsliders/smallball-tools)" }, COOKIE ? { Cookie: COOKIE } : {}) });
    if (!r.ok) throw new Error("SmallBall said " + r.status + " for the " + st + "★ list");
    const d = await r.json();
    if (!d || !Array.isArray(d.rows)) throw new Error("no " + st + "★ list in SmallBall's answer");
    return d.rows;
  };
  const ten = await list(10); await new Promise((r) => setTimeout(r, PAUSE)); const nine = await list(9);
  if (!nine.length) { console.log("10★ watch: SmallBall's 9★ list is empty (between seasons?). Nothing saved."); return; }
  H.from = FROM;
  const n = H.crossings.length, changed = addReading(H, ten.concat(nine), new Date().toISOString());
  if (changed) fs.writeFileSync(OUT, JSON.stringify(H));
  const now = Object.values(H.clubs).filter((c) => c.now >= FROM).sort((a, b) => b.now - a.now);
  console.log(`10★ watch: ${changed ? "updated" : "no change"} · ${now.filter((c) => c.now >= LINE).length} club(s) at 10★ · ${H.crossings.length - n} new crossing(s) · ${FROM}+: ${now.map((c) => c.n + " " + c.now).join(", ") || "none"}`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
