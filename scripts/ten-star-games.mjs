// 🔝 At the Top games (Slip, Dec 23: a tracker page for each top club, "iso wants to get nitty gritty"): every game of each club on the
// 10★ watch (docs/seasons/ten-star.json) with the stars the club had when the game finished, for smallball.club/realstats/#/top/<club>.
// Reads only files in the repo (the watch + Real Stats' own days files), no SmallBall calls. Run by the Real Stats workflow.
// Writes docs/realstats/top/<club>.json, rebuilt each time:
//   { v: 1, id, g: [[game, finished at, opponent, opponent's club name, home 1/0, runs, runs against, club stars then or null, flags], …] }   oldest first
// Flags are flagsOf() in scripts/archive.mjs. Stars come from the watch's log, not from the game file: the robot can read a game days
// later, so the rating in that file may be newer than the game. Never skills.
//
//   node scripts/ten-star-games.mjs [--watch docs/seasons/ten-star.json] [--stats docs/realstats]
import fs from "fs";
import path from "path";
import { gameFlags } from "../docs/realstats/stats.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const ST = arg("stats", "docs/realstats"), T = JSON.parse(fs.readFileSync(arg("watch", "docs/seasons/ten-star.json"), "utf8"));
const logs = Object.fromEntries(Object.entries(T.clubs).map(([id, c]) => [id, c.log.map(([t, s]) => [Date.parse(t), s])]));
const starsAt = (id, t) => { let s = null; for (const [a, v] of logs[id]) { if (a > t) break; s = v; } return s; };
const G = Object.fromEntries(Object.keys(T.clubs).map((id) => [id, new Map()]));
for (const n of fs.readdirSync(ST).filter((x) => /^\d+$/.test(x))) {
  const dir = path.join(ST, n, "days"); if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) for (const g of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).games || [])
    for (const [me, op, home] of [[g.a, g.h, 0], [g.h, g.a, 1]]) if (G[me.t]) G[me.t].set(g.id, [g.id, g.at, op.t, op.n, home, me.r, op.r, starsAt(me.t, Date.parse(g.at)), gameFlags(g)]);
}
const out = path.join(ST, "top"); fs.mkdirSync(out, { recursive: true });
let changed = 0, games = 0;
for (const [id, m] of Object.entries(G)) {
  const g = [...m.values()].sort((a, b) => Date.parse(a[1]) - Date.parse(b[1]) || a[0] - b[0]), f = path.join(out, id + ".json"), text = JSON.stringify({ v: 1, id: +id, g });
  games += g.length; if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== text) { fs.writeFileSync(f, text); changed++; }
}
console.log(`At the Top games: ${games} games for ${Object.keys(G).length} clubs · ${changed} file(s) changed`);
