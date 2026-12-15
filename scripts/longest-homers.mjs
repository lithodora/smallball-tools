// 🏆 Longest homers robot (Slip, Dec 15: "Longest homer can just be for games watched in twitch or community channel" …
// "if people are watching in a kit, could it auto detect and report? So it's not every game but a lot").
// A step in the Player leaders workflow, every 30 minutes. Club Kits that watch a game (the game page, the SBSN
// Community Channel, On Air) read each homer's flight from SmallBall's own engine and send it to the bot
// (GET /homers/raw). This robot checks each one against SmallBall's box score before it goes on the board:
//   • the game is finished, and the batter by that name, on that side, really hit a home run in it.
// Checked homers go into docs/players/homers.json (all-time board, kept forever: the top 300 plus every homer of the
// last 8 days). The distance is the kit's reading of the game's own flight (projected past the wall), which the box
// score can't check; several kits seeing the same homer always agree, since they read the same engine.
// Read-only on SmallBall.
//
//   node scripts/longest-homers.mjs [--base https://play.smallball.com] [--out docs/players/homers.json] [--max 120]
import fs from "fs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const BOT = arg("bot", "https://smallball-bot.bamafan425.workers.dev");
const OUT = arg("out", "docs/players/homers.json");
const MAX = Number(arg("max", 120));   // box scores per run
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const UA = "SmallBall-Tools longest homers robot (github.com/slipnsliders/smallball-tools)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sb(p) {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(BASE + p, { headers: { Accept: "application/json", "User-Agent": UA, Cookie: COOKIE } });
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error("SmallBall said " + r.status + " (log-in cookie expired?)"), { auth: true });
    if (r.status === 404) return null;
    if (r.ok) return r.json();
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p);
}
const clean = (s) => String(s || "").replace(/^[!*\s]+/, "").replace(/\s+/g, " ").trim().toLowerCase();
const key = (x) => x.g + "|" + clean(x.n) + "|" + Math.round(x.ck / 1000);

async function main() {
  let B = null; try { B = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (_) {}
  B = B && B.v === 1 ? B : { v: 1, list: [], chk: {}, since: 0 };
  const now = Date.now();
  const raw = await (await fetch(BOT + "/homers/raw?since=" + Math.max(0, (B.since || 0) - 3 * 86400e3), { headers: { Accept: "application/json", "User-Agent": UA } })).json();
  const todo = (raw.list || []).filter((x) => !(key(x) in B.chk) && now - x.t > 60e3).sort((a, b) => a.t - b.t);
  const games = new Map(); let looked = 0, added = 0, wait = 0, no = 0;
  for (const x of todo) {
    if (!games.has(x.g)) {
      if (looked >= MAX) break;
      looked++;
      let g = null; try { g = await sb("/games/" + x.g); } catch (e) { if (e.auth) { console.log(e.message); break; } }
      games.set(x.g, g); await sleep(300);
    }
    const g = games.get(x.g);
    const done = g && g.finished_at && g.result && g.result.players;
    if (!done) { if (now - x.t > 2 * 86400e3) { B.chk[key(x)] = x.t; no++; } else wait++; continue; }   // not over yet: try again next run
    const sd = x.side === 1 ? "home" : "away", ro = (g.rosters || {})[sd] || {}, ids = ro.player_ids || [], cards = ro.cards || [];
    const i = cards.findIndex((c, j) => clean(c && c.name) === clean(x.n) && (+((g.result.players[ids[j]] || {}).hr) || 0) > 0);
    B.chk[key(x)] = x.t;
    if (i < 0) { no++; continue; }
    const tn = String(g[sd + "_name"] || ro.name || "").replace(/\s*-XsT-\s*$/, "");
    B.list.push({ g: x.g, n: String(cards[i].name || x.n).replace(/^[!*]+/, ""), pid: String(ids[i]), t: ro.team_id, tn, s: +cards[i].skin || 0,
      vs: String(g[(sd === "home" ? "away" : "home") + "_name"] || "").replace(/\s*-XsT-\s*$/, ""), ft: x.ft, mph: x.mph, la: x.la, peak: x.peak, h: x.h,
      at: Date.parse(g.finished_at) || x.t, kind: g.kind || "", c: x.c || 1 });
    added++;
  }
  // one entry per homer (the same homer can come in twice if the kits' clocks differ a little)
  const seen = new Set(); B.list = B.list.sort((a, b) => b.ft - a.ft || a.at - b.at).filter((x) => { const k = x.g + "|" + x.pid + "|" + x.h + "|" + x.ft; if (seen.has(k)) return false; seen.add(k); return true; });
  B.list = B.list.filter((x, i) => i < 300 || now - x.at < 8 * 86400e3);
  for (const [k, t] of Object.entries(B.chk)) if (now - t > 12 * 86400e3) delete B.chk[k];
  if (!added && !no && B.updated_at) { console.log(`longest homers: nothing new (${wait} games not over yet)`); return; }
  B.since = raw.now || now; B.n = (B.n || 0) + added; B.updated_at = new Date().toISOString();
  fs.writeFileSync(OUT, JSON.stringify(B));
  console.log(`longest homers: ${todo.length} to check, ${looked} box scores, +${added} on the board, ${no} turned away, ${wait} games not over yet, ${B.list.length} kept`);
}
main().catch((e) => { console.log("longest homers: " + (e.message || e)); process.exitCode = 1; });
