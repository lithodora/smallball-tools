// ⭐ Player leaders robot: reads every finished BigLeague and ProLeague game of the season from SmallBall,
// adds up each player's batting and pitching line and his Player of the game awards, and writes the top
// of each list to docs/players/leaders.json for the Club Kit's League center (and the website).
//
// Runs in GitHub Actions (.github/workflows/player-leaders.yml) every 30 minutes. Read-only on SmallBall:
// the game list is public; a game's box score needs a logged-in SmallBall cookie (repo secret SB_COOKIE,
// the same one Tournament Central uses). Goes slow: one game at a time with a pause, a capped number per run.
// The running totals live in a work file (cached between runs by Actions, never committed); if that cache
// is ever lost, the robot simply rebuilds the season from the game list.
//
//   node scripts/player-leaders.mjs [--base https://play.smallball.com] [--work .players-work.json]
//        [--out docs/players/leaders.json] [--max 700] [--pause 350]
import fs from "fs";
import path from "path";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const WORK = arg("work", ".players-work.json");
const OUT = arg("out", "docs/players/leaders.json");
const MAX = Number(arg("max", 700));        // box scores per run
const PAUSE = Number(arg("pause", 350));     // ms between box scores
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");   // "name=value; …" (a leading "cookie:" is fine)
const TOP = 25;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(p, auth) {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(BASE + p, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools player leaders (github.com/slipnsliders/smallball-tools)" }, auth && COOKIE ? { Cookie: COOKIE } : {}) });
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error("SmallBall said " + r.status + " (log-in cookie expired?)"), { auth: true });
    if (r.ok) return r.json();
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p);
}

// SmallBall's own Player of the game (its game page's FINAL board): most hits; ties go to the winning club,
// then to the higher spot in the batting order.
function potgOf(g) {
  const R = g.result, P = R && R.players, ro = g.rosters; if (!P || !ro || !ro.away || !ro.home) return null;
  const win = +(g.away_runs ?? R.away_runs ?? 0) > +(g.home_runs ?? R.home_runs ?? 0) ? 0 : 1;
  let best = null;
  for (const sd of [win, 1 - win]) {
    const x = ro[sd ? "home" : "away"], ids = x.player_ids || [], ord = Array.isArray(x.order) && x.order.length === ids.length ? x.order : ids.map((_, i) => i);
    for (let k = 0; k < Math.min(9, ord.length); k++) { const pid = ids[ord[k]], h = +((P[pid] || {}).h) || 0; if (!best || h > best.h) best = { pid: String(pid), h }; }
  }
  return best;
}

const blank = (season) => ({ v: 1, season_id: season.season_id, season: season.name, opened_at: season.opened_at, top: 0, bottom: 0, back_done: false, games: 0, done: {}, P: {}, T: {} });

function addGame(W, g) {
  const R = g.result || {}, P = R.players || {}, ro = g.rosters || {};
  const runs = { away: +(g.away_runs ?? R.away_runs ?? 0), home: +(g.home_runs ?? R.home_runs ?? 0) };
  const pg = potgOf(g);
  const side = {};
  for (const sd of ["away", "home"]) {
    const x = ro[sd] || {}, ids = x.player_ids || [], tot = { h: 0, bb: 0, k: 0, hr: 0 };
    ids.forEach((id) => { const L = P[id] || {}; tot.h += +L.h || 0; tot.bb += +L.bb || 0; tot.k += +L.k || 0; tot.hr += +L.hr || 0; });
    side[sd] = { x, ids, tot };
    W.T[x.team_id] = { n: String(g[sd + "_name"] || x.name || "").replace(/\s*-XsT-\s*$/, ""), hat: g[sd + "_hat"] ?? (x.kit || {}).hat ?? 0, uni: g[sd + "_uni"] ?? (x.kit || {}).uni ?? 0 };
  }
  for (const sd of ["away", "home"]) {
    const opp = sd === "away" ? "home" : "away", { x, ids } = side[sd], won = runs[sd] > runs[opp];
    ids.forEach((id, i) => {
      const L = P[id] || {}, c = (x.cards || [])[i] || {}, pos = (x.positions || [])[i] || "";
      const M = W.P[id] = W.P[id] || { n: "", t: 0, s: 0, g: 0, ab: 0, h: 0, b2: 0, b3: 0, hr: 0, rbi: 0, bb: 0, k: 0, po: 0, a: 0, e: 0, pog: 0, pg: 0, ip: 0, ph: 0, pr: 0, pbb: 0, pk: 0, phr: 0, w: 0 };
      M.n = c.name || M.n; M.t = x.team_id; M.s = +c.skin || 0; M.g++;
      for (const k of ["ab", "h", "b2", "b3", "hr", "rbi", "bb", "k", "po", "a", "e"]) M[k] += +L[k] || 0;
      if (pos === "P" && (+L.ip || 0) > 0) { const o = side[opp].tot; M.pg++; M.ip += +L.ip || 0; M.ph += o.h; M.pr += runs[opp]; M.pbb += o.bb; M.pk += o.k; M.phr += o.hr; if (won) M.w++; }
      if (pg && pg.pid === String(id)) M.pog++;
    });
  }
  W.games++;
}

function leaders(W) {
  const all = Object.entries(W.P).map(([pid, M]) => Object.assign({ pid }, M));
  const avgAb = Math.max(1, all.reduce((s, m) => s + m.ab, 0) / Math.max(1, all.filter((m) => m.ab).length));
  const minAb = Math.max(20, Math.round(avgAb * 0.6)), minIp = 27;
  const row = (m, v, extra) => Object.assign({ pid: m.pid, n: m.n, t: m.t, s: m.s, v }, extra || {});
  const top = (list, val, fmt, extra) => list.map((m) => ({ m, v: val(m) })).filter((x) => x.v > 0 || fmt === "low").sort((a, b) => (fmt === "low" ? a.v - b.v : b.v - a.v) || b.m.g - a.m.g).slice(0, TOP).map(({ m, v }) => row(m, v, extra ? extra(m) : null));
  const r3 = (x) => Math.round(x * 1000) / 1000, r2 = (x) => Math.round(x * 100) / 100;
  const bat = all.filter((m) => m.ab > 0), qual = bat.filter((m) => m.ab >= minAb), pit = all.filter((m) => m.ip > 0), pq = pit.filter((m) => m.ip >= minIp);
  const lists = {
    pog: { t: "⭐ Player of the game", u: "", d: top(all, (m) => m.pog, null, (m) => ({ g: m.g })) },
    h: { t: "Hits", d: top(bat, (m) => m.h, null, (m) => ({ ab: m.ab })) },
    hr: { t: "Home runs", d: top(bat, (m) => m.hr) },
    rbi: { t: "RBI", d: top(bat, (m) => m.rbi) },
    avg: { t: "Batting average", min: "at least " + minAb + " at bats", d: top(qual, (m) => r3(m.h / m.ab), null, (m) => ({ x: m.h + "-for-" + m.ab })) },
    ops: { t: "OPS", min: "at least " + minAb + " at bats", d: top(qual, (m) => { const pa = m.ab + m.bb, obp = pa ? (m.h + m.bb) / pa : 0, slg = (m.h - m.b2 - m.b3 - m.hr + 2 * m.b2 + 3 * m.b3 + 4 * m.hr) / m.ab; return r3(obp + slg); }) },
    b2: { t: "Doubles", d: top(bat, (m) => m.b2) },
    b3: { t: "Triples", d: top(bat, (m) => m.b3) },
    bb: { t: "Walks", d: top(bat, (m) => m.bb) },
    pk: { t: "Pitcher strikeouts", d: top(pit, (m) => m.pk, null, (m) => ({ x: m.ip + " IP" })) },
    w: { t: "Pitching wins", d: top(pit, (m) => m.w, null, (m) => ({ x: m.pg + " starts" })) },
    ip: { t: "Innings pitched", d: top(pit, (m) => m.ip) },
    ra9: { t: "Runs allowed per 9", min: "at least " + minIp + " innings", low: true, d: top(pq, (m) => r2(m.pr * 9 / m.ip), "low", (m) => ({ x: m.ip + " IP" })) },
    e: { t: "Fewest errors (most chances)", low: true, d: top(all.filter((m) => m.po + m.a >= 100), (m) => r3(m.e / (m.po + m.a + m.e)), "low", (m) => ({ x: m.e + " E in " + (m.po + m.a + m.e) + " chances" })) },
  };
  const teams = {}; for (const L of Object.values(lists)) for (const r of L.d) { const T = W.T[r.t]; if (T) teams[r.t] = T; }
  return { v: 1, season_id: W.season_id, season: W.season, opened_at: W.opened_at, updated_at: new Date().toISOString(), games: W.games, complete: W.back_done, players: all.length, teams, lists };
}

async function main() {
  const meta = await getJSON("/season", true), season = meta.season;
  let W = null; try { W = JSON.parse(fs.readFileSync(WORK, "utf8")); } catch (_) {}
  if (!W || W.season_id !== season.season_id) {
    if (W && W.games && fs.existsSync(path.dirname(OUT))) { try { fs.writeFileSync(path.join(path.dirname(OUT), "season-" + W.season_id + ".json"), JSON.stringify(leaders(W))); } catch (_) {} }
    W = blank(season);
  }
  const since = Date.parse(season.opened_at);
  // Walk the game list from the newest down: new games above `top`, and (until the season is done) the
  // backfill below `bottom`. Box scores are fetched for games we haven't added, up to MAX per run.
  const todo = []; let next = null, pages = 0, reachedOld = false;
  while (pages < 400 && todo.length < MAX) {
    const d = await getJSON("/games/all" + (next ? "?before=" + next : ""), false); pages++;
    for (const r of d.rows || []) {
      if (!r.finished_at) continue;
      if (Date.parse(r.finished_at) < since || (r.season_id && r.season_id !== season.season_id)) { reachedOld = true; break; }
      if (r.kind === "exhibition" || W.done[r.game_id]) continue;
      if (W.back_done && r.game_id < W.top - 400) { reachedOld = true; break; }   // game numbers come out of order a little: keep a cushion
      todo.push(r);
      if (todo.length >= MAX) break;
    }
    if (!d.next) reachedOld = true;   // the end of the list counts as the start of the season
    if (reachedOld) break;
    next = d.next; await sleep(150);
  }
  let added = 0, authFail = null;
  for (const r of todo) {
    try { const g = await getJSON("/games/" + r.game_id, true); if (g.status === "final") { addGame(W, g); W.done[r.game_id] = 1; W.top = Math.max(W.top, r.game_id); W.bottom = W.bottom ? Math.min(W.bottom, r.game_id) : r.game_id; added++; } }
    catch (e) { if (e.auth) { authFail = e; break; } }
    await sleep(PAUSE);
  }
  if (reachedOld && todo.length < MAX) W.back_done = true;
  fs.writeFileSync(WORK, JSON.stringify(W));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const out = leaders(W);
  if (authFail) out.note = "Paused: SmallBall needs a fresh log-in cookie (repo secret SB_COOKIE).";
  let prev = null; try { prev = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (_) {}
  const same = prev && JSON.stringify(Object.assign({}, prev, { updated_at: 0 })) === JSON.stringify(Object.assign({}, out, { updated_at: 0 }));
  if (!same) fs.writeFileSync(OUT, JSON.stringify(out));
  console.log(`season ${season.name}: +${added} games (${W.games} in all, ${Object.keys(W.P).length} players)${W.back_done ? "" : ", still filling in the season"}${authFail ? " · " + authFail.message : ""}${same ? " · no change" : ""}`);
  if (authFail && !added) process.exitCode = 1;
}
main().catch((e) => { console.error(e.message || e); process.exitCode = 1; });
