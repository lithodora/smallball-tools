// ⭐ Player leaders robot: reads every finished BigLeague and ProLeague game of the season from SmallBall,
// adds up each player's batting and pitching line and his Player of the game awards, and writes the top
// of each list to docs/players/leaders.json for the Club Kit's League center (and the website).
// It also keeps the all-time list of 🚫 no-hitters and 🏆 perfect games in docs/players/honors.json (every
// league box score, plus every exhibition shutout), with each club's owner; that file is never reset.
// 📈 And each club's own team stats, game by game (batting, pitching, fielding), for the Club Kit's Stat
// trends card: docs/players/teams/<club id % 32>.json holds, per club, the last 10 games, the 10 before,
// the season, the season in 10-game steps, past seasons (carried over when the season changes) and the
// club's rank among clubs at its star rating.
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
import { shown } from "./history.mjs";   // Slip's owner-name rule: a real full name is published as the first name only
import { simDays } from "./sim-watch.mjs";   // 📈 Sim Watch: league totals by day (docs/players/sim.json)

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const WORK = arg("work", ".players-work.json");
const OUT = arg("out", "docs/players/leaders.json");
const MAX = Number(arg("max", 700));        // box scores per run
const PAUSE = Number(arg("pause", 350));     // ms between box scores
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");   // "name=value; …" (a leading "cookie:" is fine)
const TOP = 25;
const HON = arg("honors", path.join(path.dirname(OUT), "honors.json"));
const PLACES = arg("places", path.join(path.dirname(OUT), "places.json"));   // 🌍🏟 Country and Stadium leagues (Club Kit Season page)
const PMAX = Number(arg("pmax", 150));       // club profiles looked up per run for places.json
const TDIR = arg("teams", path.join(path.dirname(OUT), "teams"));    // 📈 club stat trends, 32 files
const SHARDS = 32;
// one club's line for one game: [game id, finished (s), good match 0/1, result 1/0/-1, runs, runs allowed,
//  ab, h, 2b, 3b, hr, bb, k, errors, innings pitched, hits allowed, walks allowed, strikeouts by pitchers, hr allowed]
const TL = ["id", "at", "gm", "res", "r", "ra", "ab", "h", "b2", "b3", "hr", "bb", "k", "e", "ip", "ha", "bba", "ka", "hra"];   // 🚫 no-hitters and perfect games, all time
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

// 📅 Daily leaders (Slip, Dec 15: "Daily hitters and pitcher leader board?" … "Could be good for the morning round up"):
// each BigLeague/ProLeague game also goes into its day (Eastern time, Slip's call), so docs/players/daily.json has
// today so far and yesterday in full: hits, homers, RBI, pitcher strikeouts, scoreless innings and the fastest pitch
// (SmallBall's own box score keeps each game's fastest pitch). Read by the Club Kit and the Morning Round-Up.
const etDay = (iso) => { try { return new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/New_York" }); } catch (_) { return ""; } };
const dayOK = (iso) => { const d = etDay(iso), n = Date.now(); return !!d && (d === etDay(new Date(n).toISOString()) || d === etDay(new Date(n - 864e5).toISOString())); };   // today or yesterday, Eastern
function addDay(W, g) {
  const day = etDay(g.finished_at); if (!day) return;
  W.D = W.D || {};
  const D = W.D[day] = W.D[day] || { games: 0, P: {}, fast: [] };
  D.g1 = D.g1 || { h: [], hr: [], pk: [] };   // best single games of the day (busy clubs play dozens a day, so day totals favour volume)
  const g1 = (k, m, v, x) => { if (v <= 0) return; const L = D.g1[k]; L.push(Object.assign({ pid: m.pid, n: m.n, t: m.t, s: m.s, v, g: g.game_id }, x || {})); L.sort((a, b) => b.v - a.v); L.length = Math.min(L.length, 25); };
  const R = g.result || {}, P = R.players || {}, ro = g.rosters || {};
  if (!ro.away || !ro.home) return;
  const runs = { away: +(g.away_runs ?? R.away_runs ?? 0), home: +(g.home_runs ?? R.home_runs ?? 0) }, tot = {};
  for (const sd of ["away", "home"]) { const t = tot[sd] = { k: 0, h: 0 }; for (const id of ro[sd].player_ids || []) { const L = P[id] || {}; t.k += +L.k || 0; t.h += +L.h || 0; } }
  for (const sd of ["away", "home"]) {
    const op = sd === "away" ? "home" : "away", x = ro[sd];
    (x.player_ids || []).forEach((id, i) => {
      const L = P[id] || {}, c = (x.cards || [])[i] || {}, pos = (x.positions || [])[i] || "";
      const M = D.P[id] = D.P[id] || { n: "", t: 0, s: 0, g: 0, ab: 0, h: 0, hr: 0, rbi: 0, ip: 0, pk: 0, pr: 0, w: 0 };
      M.n = c.name || M.n; M.t = x.team_id; M.s = +c.skin || 0; M.g++;
      for (const k of ["ab", "h", "hr", "rbi"]) M[k] += +L[k] || 0;
      if (pos === "P" && (+L.ip || 0) > 0) { M.ip += +L.ip || 0; M.pk += tot[op].k; M.pr += runs[op]; if (runs[sd] > runs[op]) M.w++; }
      const me = { pid: String(id), n: M.n, t: M.t, s: M.s };
      g1("h", me, +L.h || 0, { x: (+L.h || 0) + "-for-" + (+L.ab || 0) }); g1("hr", me, +L.hr || 0);
      if (pos === "P" && (+L.ip || 0) > 0) g1("pk", me, tot[op].k, { x: (+L.ip || 0) + " IP" });
    });
  }
  const f = R.fastest; if (f && +f.mph > 0) { const id = String(f.player_id || ""), sd = +f.team_id === +ro.home.team_id ? "home" : "away", i = (ro[sd].player_ids || []).map(String).indexOf(id), c = (ro[sd].cards || [])[i] || {};
    D.fast.push({ pid: id, n: c.name || "", t: +f.team_id || 0, s: +c.skin || 0, v: Math.round(+f.mph), g: g.game_id }); D.fast.sort((a, b) => b.v - a.v); D.fast.length = Math.min(D.fast.length, 25); }
  D.games++;
}
function dayPrune(W) {   // drop days older than yesterday (Eastern), and their done marks
  for (const k of Object.keys(W.D || {})) if (!dayOK(k + "T17:00:00Z")) delete W.D[k];
  for (const [id, d] of Object.entries(W.dd || {})) if (!(W.D || {})[d]) delete W.dd[id];
}
function daily(W) {
  const days = Object.keys(W.D || {}).sort().reverse().slice(0, 2), teams = {};
  const out = days.map((day) => {
    const D = W.D[day], all = Object.entries(D.P).map(([pid, M]) => Object.assign({ pid }, M));
    const top = (list, val, extra) => list.map((m) => ({ m, v: val(m) })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v || a.m.ab - b.m.ab).slice(0, 10).map(({ m, v }) => Object.assign({ pid: m.pid, n: m.n, t: m.t, s: m.s, v }, extra ? extra(m) : {}));
    const bat = all.filter((m) => m.ab > 0), pit = all.filter((m) => m.ip > 0);
    const lists = {
      h: { t: "Hits", d: top(bat, (m) => m.h, (m) => ({ x: m.h + "-for-" + m.ab })) },
      hr: { t: "Home runs", d: top(bat, (m) => m.hr) },
      rbi: { t: "RBI", d: top(bat, (m) => m.rbi) },
      pk: { t: "Pitcher strikeouts", d: top(pit, (m) => m.pk, (m) => ({ x: m.ip + " IP" })) },
      w: { t: "Pitching wins", d: top(pit, (m) => m.w) },
      zero: { t: "Shutout innings", d: top(pit.filter((m) => m.pr === 0), (m) => m.ip) },
      hr1: { t: "Homers in one game", d: (D.g1 || {}).hr ? D.g1.hr.slice(0, 10) : [] },
      h1: { t: "Hits in one game", d: (D.g1 || {}).h ? D.g1.h.slice(0, 10) : [] },
      pk1: { t: "Strikeouts in one game (P)", d: (D.g1 || {}).pk ? D.g1.pk.slice(0, 10) : [] },
      fast: { t: "Fastest pitch", u: "mph", d: (D.fast || []).filter((x, i, a) => a.findIndex((y) => y.pid === x.pid) === i).slice(0, 10) },
    };
    for (const L of Object.values(lists)) for (const r of L.d) { const T = W.T[r.t]; if (T) teams[r.t] = T; }
    return { day, games: D.games, lists };
  });
  return { v: 1, tz: "America/New_York", updated_at: new Date().toISOString(), days: out, teams };
}

function addLines(W, g) {
  const R = g.result || {}, P = R.players || {}, ro = g.rosters || {};
  if (!ro.away || !ro.home) return;
  const runs = { away: +(g.away_runs ?? R.away_runs ?? 0), home: +(g.home_runs ?? R.home_runs ?? 0) };
  const bat = {}, ip = {};
  for (const sd of ["away", "home"]) {
    const t = bat[sd] = { ab: 0, h: 0, b2: 0, b3: 0, hr: 0, bb: 0, k: 0 }; ip[sd] = 0;
    for (const id of ro[sd].player_ids || []) { const L = P[id] || {}; for (const k in t) t[k] += +L[k] || 0; ip[sd] += +L.ip || 0; }
  }
  const at = Math.round(Date.parse(g.finished_at) / 1000) || 0;
  W.L = W.L || {};
  for (const sd of ["away", "home"]) {
    const op = sd === "away" ? "home" : "away", b = bat[sd], o = bat[op], id = ro[sd].team_id;
    const res = runs[sd] > runs[op] ? 1 : runs[sd] < runs[op] ? -1 : 0;
    (W.L[id] = W.L[id] || []).push([g.game_id, at, g.good_match === true ? 1 : 0, res, runs[sd], runs[op], b.ab, b.h, b.b2, b.b3, b.hr, b.bb, b.k,
      +((R.errors || {})[sd]) || 0, Math.round(ip[sd] * 10) / 10 || +R.innings || 9, o.h, o.bb, o.k, o.hr]);
  }
}
// add up lines into one total ({g, w, l, r, ra, ab, …})
function teamTot(lines) {
  const t = { g: 0, w: 0, l: 0 }; for (const k of TL.slice(4)) t[k] = 0;
  for (const L of lines) { t.g++; if (L[3] > 0) t.w++; else if (L[3] < 0) t.l++; for (let i = 4; i < TL.length; i++) t[TL[i]] += L[i]; }
  t.ip = Math.round(t.ip * 10) / 10; return t;
}
const RATE = {
  avg: (t) => t.ab ? t.h / t.ab : null,
  ops: (t) => { const pa = t.ab + t.bb; return t.ab ? (pa ? (t.h + t.bb) / pa : 0) + (t.h + t.b2 + 2 * t.b3 + 3 * t.hr) / t.ab : null; },
  rpg: (t) => t.g ? t.r / t.g : null, hrpg: (t) => t.g ? t.hr / t.g : null,
  ra9: (t) => t.ip ? t.ra * 9 / t.ip : null, k9: (t) => t.ip ? t.ka * 9 / t.ip : null, bb9: (t) => t.ip ? t.bba * 9 / t.ip : null,
  epg: (t) => t.g ? t.e / t.g : null,
};
const LOW = { ra9: 1, bb9: 1, epg: 1 };
// 📈 write the 32 club files: this season from the work file, past seasons carried over from the old files
function writeTeams(W, star) {
  fs.mkdirSync(TDIR, { recursive: true });
  const cur = {}, byStar = {};
  for (const [id, lines] of Object.entries(W.L || {})) {
    lines.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const n = lines.length, season = teamTot(lines), ser = [];
    for (let i = 0; i < n; i += 10) ser.push(teamTot(lines.slice(i, i + 10)));
    const T = W.T[id] || {};
    cur[id] = { n: T.n || "", hat: T.hat ?? 0, uni: T.uni ?? 0, star: star[id] || 0, l10: teamTot(lines.slice(-10)), p10: n > 10 ? teamTot(lines.slice(-20, -10)) : null, season, ser, form: lines.slice(-10).map((L) => L[3] > 0 ? "W" : L[3] < 0 ? "L" : "T").join("") };
    if (star[id] && season.g >= 10) (byStar[star[id]] = byStar[star[id]] || []).push(id);
  }
  // rank each stat among clubs at the same star rating (10 games or more)
  for (const ids of Object.values(byStar)) for (const k of Object.keys(RATE)) {
    const v = ids.map((id) => [id, RATE[k](cur[id].season)]).filter((x) => x[1] != null).sort((a, b) => LOW[k] ? a[1] - b[1] : b[1] - a[1]);
    v.forEach(([id], i) => { (cur[id].rk = cur[id].rk || {})[k] = [i + 1, v.length]; });
  }
  let files = 0;
  for (let sh = 0; sh < SHARDS; sh++) {
    const f = path.join(TDIR, sh + ".json");
    let old = null; try { old = JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) {}
    const clubs = {}, newSeason = old && old.season_id !== W.season_id;
    for (const [id, c] of Object.entries((old && old.clubs) || {})) {
      let past = c.past || [];
      if (newSeason && c.season && c.season.g) past = [{ s: old.season_id, sn: old.season, star: c.star || 0, t: c.season }].concat(past).slice(0, 12);
      if (past.length || (!newSeason && cur[id])) clubs[id] = { n: c.n, hat: c.hat, uni: c.uni, past };
    }
    for (const [id, c] of Object.entries(cur)) if (+id % SHARDS === sh) clubs[id] = Object.assign({ past: (clubs[id] || {}).past || [] }, c);
    for (const id of Object.keys(clubs)) if (+id % SHARDS !== sh) delete clubs[id];
    const out = { v: 1, season_id: W.season_id, season: W.season, complete: !!(W.back_done && W.tl_back), updated_at: new Date().toISOString(), clubs };
    const same = old && JSON.stringify(Object.assign({}, old, { updated_at: 0 })) === JSON.stringify(Object.assign({}, out, { updated_at: 0 }));
    if (!same) { fs.writeFileSync(f, JSON.stringify(out)); files++; }
  }
  return files;
}

// 🚫 A no-hitter: the other club got no hits. Perfect: no walks and no errors behind him either. Every kind of
// game counts (exhibitions too, marked as such). The pitcher is the club's man at P in the box score.
function nhOf(g) {
  const R = g.result || {}, P = R.players || {}, ro = g.rosters || {}, out = [];
  if (!ro.away || !ro.home) return out;
  for (const sd of ["away", "home"]) {
    const op = sd === "away" ? "home" : "away", M = ro[sd], O = ro[op];
    let h = 0, bb = 0, k = 0;
    for (const id of O.player_ids || []) { const L = P[id] || {}; h += +L.h || 0; bb += +L.bb || 0; k += +L.k || 0; }
    if (h) continue;
    const pi = (M.positions || []).indexOf("P"), c = (M.cards || [])[pi] || {}, e = +((R.errors || {})[sd]) || 0;
    out.push({ id: g.game_id, at: g.finished_at, kind: g.kind, good: g.good_match === true, lg: +g.league_id || 0,
      t: M.team_id, tn: String(g[sd + "_name"] || M.name || ""), o: O.team_id, on: String(g[op + "_name"] || O.name || ""),
      r: +(g[sd + "_runs"] ?? R[sd + "_runs"] ?? 0), ra: +(g[op + "_runs"] ?? R[op + "_runs"] ?? 0), bb, e, k, inn: +R.innings || 9,
      pid: pi >= 0 ? String((M.player_ids || [])[pi]) : "", pn: c.name || "", ps: +c.skin || 0, hat: (M.kit || {}).hat ?? 0, uni: (M.kit || {}).uni ?? 0,
      perfect: bb === 0 && e === 0 });
  }
  return out;
}
function honorsSum(H) {
  const T = {}, P = {};
  for (const x of H.nh) {
    const t = T[x.t] = T[x.t] || { n: x.tn, nh: 0, pg: 0 }; t.n = t.n || x.tn; t.nh++; if (x.perfect) t.pg++;
    if (x.pid) { const p = P[x.pid] = P[x.pid] || { n: x.pn, t: x.t, s: x.ps, nh: 0, pg: 0 }; p.nh++; if (x.perfect) p.pg++; }
  }
  return { teams: T, pitchers: P };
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
  if (W.dv !== 2) { W.D = {}; W.dd = {}; W.dv = 2; }   // 📅 v2 adds best single games: read today and yesterday again
  const since = Date.parse(season.opened_at);
  // Walk the game list from the newest down: new games above `top`, and (until the season is done) the
  // backfill below `bottom`. Box scores are fetched for games we haven't added, up to MAX per run.
  const todo = []; let next = null, pages = 0, reachedOld = false;
  while (pages < 400 && todo.length < MAX) {
    const d = await getJSON("/games/all" + (next ? "?before=" + next : ""), false); pages++;
    for (const r of d.rows || []) {
      if (!r.finished_at) continue;
      if (Date.parse(r.finished_at) < since || (r.season_id && r.season_id !== season.season_id)) { reachedOld = true; break; }
      const recent = dayOK(r.finished_at);   // 📅 today and yesterday (Eastern) for the daily leaders
      if (W.back_done && W.tl_back && r.game_id < W.top - 400 && !recent) { reachedOld = true; break; }   // game numbers come out of order a little: keep a cushion
      // exhibitions don't count toward the leaders, but a shutout one gets a look for a no-hitter
      if (r.kind === "exhibition") { W.xdone = W.xdone || {}; if (!W.xdone[r.game_id] && Math.min(+r.away_runs || 0, +r.home_runs || 0) === 0) todo.push(r); continue; }
      W.tld = W.tld || {};
      W.dd = W.dd || {};
      if (W.done[r.game_id] && W.tld[r.game_id] && (W.dd[r.game_id] || !recent)) continue;
      todo.push(r);
      if (todo.length >= MAX) break;
    }
    if (!d.next) reachedOld = true;   // the end of the list counts as the start of the season
    if (reachedOld) break;
    next = d.next; await sleep(150);
  }
  let H = null; try { H = JSON.parse(fs.readFileSync(HON, "utf8")); } catch (_) {}
  if (!H || !Array.isArray(H.nh)) H = { v: 1, nh: [], own: {} };
  H.own = H.own || {}; for (const t in H.own) H.own[t] = shown(H.own[t]);
  const had = new Set(H.nh.map((x) => x.id + ":" + x.t)); let newNh = 0, ownNew = 0;
  let added = 0, authFail = null;
  for (const r of todo) {
    try {
      const g = await getJSON("/games/" + r.game_id, true);
      if (g.status === "final") {
        for (const x of nhOf(g)) if (!had.has(x.id + ":" + x.t)) { had.add(x.id + ":" + x.t); H.nh.push(x); newNh++; }
        if (r.kind === "exhibition") { W.xdone[r.game_id] = 1; }
        else {
          if (!W.dd[r.game_id] && dayOK(r.finished_at)) { addDay(W, g); W.dd[r.game_id] = etDay(r.finished_at); }
          if (!W.done[r.game_id]) { addGame(W, g); W.done[r.game_id] = 1; W.top = Math.max(W.top, r.game_id); W.bottom = W.bottom ? Math.min(W.bottom, r.game_id) : r.game_id; added++; }
          if (!W.tld[r.game_id]) { addLines(W, g); W.tld[r.game_id] = 1; }
        }
      }
    }
    catch (e) { if (e.auth) { authFail = e; break; } }
    await sleep(PAUSE);
  }
  if (reachedOld && todo.length < MAX) { W.back_done = true; W.tl_back = true; }
  // each club's star rating (BigLeague table and the star lists), for the same-star ranks
  const star = {}, srow = {};
  if (!authFail) {
    try { for (const r of (await getJSON("/season/standings?league=0", true)).rows || []) { if (r.star10) star[r.team_id] = +r.star10; srow[r.team_id] = r; } } catch (e) { if (e.auth) authFail = e; }
    for (let st = 1; st <= 10 && !authFail; st++) { try { for (const r of (await getJSON("/season/stars?star=" + st, true)).rows || []) { star[r.team_id] = +r.star10 || st; srow[r.team_id] = Object.assign({}, srow[r.team_id], r); } } catch (e) { if (e.auth) authFail = e; } await sleep(150); }
  }
  const teamFiles = writeTeams(W, star);
  // 🌍🏟 Country and Stadium leagues: every club playing this season with its country, home park, star rating and record.
  // Country comes free in the star lists; the home park only from the club's profile, so a few clubs are looked up per
  // run (new ones first, then the oldest look-up past a day) and the file fills in over a few hours.
  let placesNew = 0;
  try {
    let PL = null; try { PL = JSON.parse(fs.readFileSync(PLACES, "utf8")); } catch (_) {}
    for (const c of Object.values((PL && PL.c) || {})) if (c.o) c.o = shown(c.o);   // names saved before a rule got stricter
    const C = (PL && PL.c) || {}, AT = W.pat = W.pat || {}, now = Date.now(), seen = new Set([...Object.keys(W.L || {}), ...Object.keys(star)]);
    for (const [id, r] of Object.entries(srow)) { const c = C[id] = C[id] || {}; if (r.name) c.n = r.name; if (r.owner_nick) c.o = shown(r.owner_nick); if (r.country_a2) c.c2 = r.country_a2; if (r.country_name) c.cn = r.country_name; }
    const due = [...seen].filter((id) => !(now - (AT[id] || 0) < 86400000)).sort((a, b) => (C[a] ? 1 : 0) - (C[b] ? 1 : 0) || (AT[a] || 0) - (AT[b] || 0)).slice(0, PMAX);
    for (const id of due) {
      if (authFail) break;
      try { const pr = await getJSON("/teams/" + id + "/profile", true), c = C[id] = C[id] || {};
        c.n = pr.name || c.n || ""; c.o = shown(pr.owner_nick || c.o || ""); if (pr.country_a2 || pr.country_code) c.c2 = pr.country_a2 || pr.country_code; if (pr.country_name) c.cn = pr.country_name;
        c.pk = +pr.home_park_id || 0; if (pr.home_park_name) c.pkn = pr.home_park_name; if (pr.star10) c.ps = +pr.star10; AT[id] = now; placesNew++; }
      catch (e) { if (e.auth) authFail = e; else AT[id] = now; }
      await sleep(PAUSE);
    }
    // rows: [club id, name, star (1–10), country code, country name, home park id, owner, wins, losses]; clubs not seen this season stay in `c` only
    const rows = [];
    for (const id of seen) {
      const c = C[id]; if (!c) continue;
      let w = 0, l = 0; for (const L of (W.L || {})[id] || []) { if (L[3] > 0) w++; else if (L[3] < 0) l++; }
      if (!w && !l && srow[id]) { w = +srow[id].wins || 0; l = +srow[id].losses || 0; }
      rows.push([+id, c.n || (W.T[id] || {}).n || "", star[id] || c.ps || 0, c.c2 || "", c.cn || "", c.pk || 0, c.o || "", w, l]);
    }
    rows.sort((a, b) => b[2] - a[2] || a[0] - b[0]);
    const out = { v: 1, season_id: W.season_id, season: season.name, cols: ["id", "name", "star", "c2", "country", "park", "owner", "w", "l"], rows, c: C };
    if (PL) delete PL.updated_at;
    if (JSON.stringify(PL) !== JSON.stringify(out)) fs.writeFileSync(PLACES, JSON.stringify(Object.assign({ updated_at: new Date().toISOString() }, out)));
  } catch (e) { console.log("places.json: " + (e.message || e)); }
  // 📈 Sim Watch: the whole league's totals by day, for scripts/sim-watch.mjs (past days carried over from the old file)
  try { const SIMF = path.join(path.dirname(OUT), "sim.json"); let ps = null; try { ps = JSON.parse(fs.readFileSync(SIMF, "utf8")); } catch (_) {}
    const ns = simDays(W, ps); if (!ps || JSON.stringify(ps.days) !== JSON.stringify(ns.days)) fs.writeFileSync(SIMF, JSON.stringify(ns)); } catch (e) { console.log("sim.json: " + (e.message || e)); }
  // owners of any club in the no-hitter list we haven't looked up yet (a few at most per run)
  for (const x of H.nh) for (const t of [x.t, x.o]) if (t && H.own[t] == null && !authFail) {
    try { const pr = await getJSON("/teams/" + t + "/profile", true); H.own[t] = shown(pr.owner_nick || ""); ownNew++; } catch (e) { if (e.auth) authFail = e; else H.own[t] = ""; }
    await sleep(PAUSE);
  }
  if (newNh || ownNew || !fs.existsSync(HON)) {
    H.nh.sort((a, b) => Date.parse(b.at) - Date.parse(a.at) || b.id - a.id);
    const sum = honorsSum(H);
    fs.mkdirSync(path.dirname(HON), { recursive: true });
    fs.writeFileSync(HON, JSON.stringify(Object.assign({ v: 1, updated_at: new Date().toISOString(), since: H.since || "2026-11-20", nh: H.nh, own: H.own }, sum)));
  }
  fs.writeFileSync(WORK, JSON.stringify(W));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const out = leaders(W);
  if (authFail) out.note = "Paused: SmallBall needs a fresh log-in cookie (repo secret SB_COOKIE).";
  let prev = null; try { prev = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (_) {}
  const same = prev && JSON.stringify(Object.assign({}, prev, { updated_at: 0 })) === JSON.stringify(Object.assign({}, out, { updated_at: 0 }));
  if (!same) fs.writeFileSync(OUT, JSON.stringify(out));
  // 📅 daily leaders (today so far + yesterday, Eastern time)
  try { dayPrune(W); fs.writeFileSync(WORK, JSON.stringify(W)); } catch (_) {}
  try { const DF = path.join(path.dirname(OUT), "daily.json"), dd = daily(W); let pd = null; try { pd = JSON.parse(fs.readFileSync(DF, "utf8")); } catch (_) {}
    if (!pd || JSON.stringify(pd.days) !== JSON.stringify(dd.days)) fs.writeFileSync(DF, JSON.stringify(dd)); } catch (e) { console.log("daily.json: " + (e.message || e)); }
  console.log(`season ${season.name}: +${added} games, +${newNh} no-hitters, ${teamFiles} club files, ${placesNew} club places, ${Object.keys(W.tld || {}).length} games with team lines (${W.games} in all, ${Object.keys(W.P).length} players)${W.back_done ? "" : ", still filling in the season"}${authFail ? " · " + authFail.message : ""}${same ? " · no change" : ""}`);
  if (authFail && !added) process.exitCode = 1;
}
main().catch((e) => { console.error(e.message || e); process.exitCode = 1; });
