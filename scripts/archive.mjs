// 📚 SmallBall Real Stats robot (smallball.club/archive/): keeps every GOOD-MATCH league game from Season 485
// on (both clubs at the same star rating, SmallBall's own good_match flag), with each game's box score, so the
// website can show player and club stats that count only evenly matched games. Slip's ask, Dec 16 2026.
//
// What it saves, per game: score, innings, park, fastest pitch, line score, pitch counts, and for each man in
// the batting order his name, position, a lefty mark and his batting/fielding line (plus innings pitched).
// What it NEVER saves: skills, mood, fit or anything else from the roster cards (Slip's private research).
// Only card.name and card.leftHanded are read from the cards.
//
// Files (docs/archive/):
//   index.json                         seasons kept, parks, when updated
//   owners.json                        club id -> owner name as shown (first-name rule), club name
//   <season>/days/<YYYY-MM-DD>.json    every game of that Eastern day (the raw record; never rewritten once the day is old)
//   <season>/players/<pid % 128>.json  each player's game log (splits and totals are worked out on the page)
//   <season>/clubs/<club % 32>.json    each club's good-match record and game list
//   <season>/clubs.json                every club's record, one line each
//   <season>/leaders.json              top 25 of each list (season), single-game records
//   <season>/names.json                [player id, name, club id] for the search box
//
// Runs in GitHub Actions (.github/workflows/archive.yml) every 30 minutes. Read-only on SmallBall: the game list
// is public; a box score needs the logged-in SB_COOKIE (same secret as Player leaders). Goes slow, capped per run;
// the first runs of a season backfill the games already played.
//   node scripts/archive.mjs [--out docs/archive] [--max 700] [--pause 350] [--from-ndjson file]   (--from-ndjson: local test only)
import fs from "fs";
import path from "path";
import { context, line, TIERS, inTier } from "../docs/archive/stats.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const OUT = arg("out", "docs/archive");
const MAX = Number(arg("max", 700));
const PAUSE = Number(arg("pause", 350));
const FIRST = 485;   // the archive starts with Season 485 (the season after the Nov 2026 reboot's first full one)
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PSH = 128, CSH = 32;
const PARKS = { 2: "League field", 3: "Training field", 4: "Homerun stadium", 5: "World Park", 6: "Monster Park", 7: "BrickYard",
  8: "Alice's Park", 9: "Field of Dreams", 10: "Letterbox Park", 11: "Jurassic Park", 12: "Ocean Park", 13: "Centennial Field" };   // same as PARKS in kit.js

async function getJSON(p, auth) {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(BASE + p, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools Real Stats (github.com/slipnsliders/smallball-tools)" }, auth && COOKIE ? { Cookie: COOKIE } : {}) });
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error("SmallBall said " + r.status + " (log-in cookie expired?)"), { auth: true });
    if (r.ok) return r.json();
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p);
}
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return d; } };
let wrote = 0;
function writeJ(f, o) {   // only when it changed, so the robot's commits stay small
  const s = JSON.stringify(o); let old = null; try { old = fs.readFileSync(f, "utf8"); } catch (_) {}
  if (old === s) return; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); wrote++;
}
// Slip's owner-name rule (same as ownerName() in scripts/owners.mjs and the kits): a real full name shows as the first name only.
export function ownerName(s) {
  const t = String(s || "").replace(/\s+/g, " ").trim(); if (!t) return "";
  const w = t.split(" ");
  return w.length >= 2 && w.length <= 4 && w.every((x) => /^\p{L}[\p{L}'’.-]*$/u.test(x)) && !/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|team|club|mister|uncle|aunt|papa|mama|doc)\.?$/i.test(w[0]) ? w[0] : t;
}
const etDay = (iso) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/New_York" });   // YYYY-MM-DD, Eastern
const num = (v) => Number(v) || 0;

// One box score -> the archive's record. Reads only names, hands, positions, order and the stat lines.
export function recordOf(g, star) {
  const R = g.result || {}, P = R.players || {}, ro = g.rosters || {};
  const side = (sd) => {
    const x = ro[sd], ids = x.player_ids || [], cards = x.cards || [];
    const ord = Array.isArray(x.order) && x.order.length === ids.length ? x.order : ids.map((_, i) => i);
    const b = ord.map((ix) => { const id = ids[ix], c = cards[ix] || {}, L = P[id] || {};
      return [num(id), String(c.name || ""), String((x.positions || [])[ix] || ""), c.leftHanded === true ? 1 : 0,
        num(L.ab), num(L.h), num(L.b2), num(L.b3), num(L.hr), num(L.bb), num(L.k), num(L.rbi), num(L.po), num(L.a), num(L.e), num(L.dp), num(L.ip)]; });
    const ln = R.line && Array.isArray(R.line[sd]) ? R.line[sd].map(num) : null;
    const pc = R.pitches && R.pitches[sd] != null && typeof R.pitches[sd] !== "object" ? num(R.pitches[sd]) : null;
    return { t: num(x.team_id), n: String(g[sd + "_name"] || x.name || ""), r: num(g[sd + "_runs"] ?? R[sd + "_runs"]), s: star[x.team_id] || 0, ln, pc, b };
  };
  const f = R.fastest && R.fastest.mph ? [R.fastest.mph, num(R.fastest.player_id)] : null;
  return { id: g.game_id, at: g.finished_at, inn: num(R.innings) || 9, pk: g.park_id ?? null, f, a: side("away"), h: side("home") };
}

// Each player's game log row (the page works out totals and splits from these):
// [game, day (index into the file's days list), club, opp club, home 1/0, pos, spot, opp pitcher lefty 1/0, park, opp star, won 1/0,
//  ab, h, b2, b3, hr, bb, k, rbi, po, a, e, dp, ip, (pitcher only:) ha, ra, bba, ka, hra]
export const GL = ["g", "d", "t", "o", "home", "pos", "spot", "oL", "pk", "os", "w", "ab", "h", "b2", "b3", "hr", "bb", "k", "rbi", "po", "a", "e", "dp", "ip", "ha", "ra", "bba", "ka", "hra"];
function build(games, seasonDir, owners) {
  const X = { bat: {}, team: {}, fld: {} };
  const DAYS = [...new Set(games.map((g) => etDay(g.at)))].sort(), DI = Object.fromEntries(DAYS.map((d, i) => [d, i]));
  const P = {}, C = {}, single = { h: [], hr: [], rbi: [], ka: [], runs: [], fast: [] };
  const push = (arr, v, row) => { if (v > 0) arr.push([v].concat(row)); };
  for (const g of games) {
    const d = etDay(g.at);
    for (const [me, op, home] of [[g.a, g.h, 0], [g.h, g.a, 1]]) {
      const won = me.r > op.r ? 1 : 0, oP = op.b.find((x) => x[2] === "P" || x[16] > 0), oL = oP ? oP[3] : 0;
      const tot = (k) => op.b.reduce((s, x) => s + x[k], 0);
      const c = C[me.t] = C[me.t] || { t: me.t, n: me.n, s: 0, w: 0, l: 0, rs: 0, ra: 0, last: "", g: [] };
      if (g.at >= c.last) { c.last = g.at; c.n = me.n || c.n; c.s = me.s || c.s; }
      c.w += won; c.l += 1 - won; c.rs += me.r; c.ra += op.r; c.g.push([g.id, DI[d], op.t, home, me.r, op.r]);
      me.b.forEach((x, i) => {
        const p = P[x[0]] = P[x[0]] || { n: x[1], t: me.t, L: x[3], last: "", gl: [] };
        if (g.at >= p.last) { p.last = g.at; p.n = x[1] || p.n; p.t = me.t; p.L = x[3]; }
        const row = [g.id, DI[d], me.t, op.t, home, x[2], i + 1, oL, g.pk, op.s, won].concat(x.slice(4, 17));
        if (x[16] > 0) row.push(tot(5), op.r, tot(9), tot(10), tot(8));
        p.gl.push(row);
        push(single.h, x[5], [x[0], g.id, d]); push(single.hr, x[8], [x[0], g.id, d]); push(single.rbi, x[11], [x[0], g.id, d]);
        if (x[16] > 0) push(single.ka, tot(10), [x[0], g.id, d]);
      });
    }
    // 🔎 the stats search's summary: batting by park × batter hand × pitcher hand × star, scoring by park × star × home
    for (const [me, op, home] of [[g.a, g.h, 0], [g.h, g.a, 1]]) {
      const oP = op.b.find((x) => x[2] === "P" || x[16] > 0), oL = oP ? oP[3] : 0;
      for (const x of me.b) { const k = [g.pk, x[3], oL, me.s].join("|"), c = X.bat[k] = X.bat[k] || [0, 0, 0, 0, 0, 0, 0, 0, 0];
        c[0]++; for (let i = 4; i <= 11; i++) c[i - 3] += x[i]; }
      const k = [g.pk, me.s, home].join("|"), c = X.team[k] = X.team[k] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], bt = (i) => me.b.reduce((s, x) => s + x[i], 0);
      c[0]++; c[1] += me.r; c[2] += me.r > op.r ? 1 : 0; c[3] += bt(8); c[4] += op.r; c[5] += oP ? oP[16] : 0; c[6] += bt(5); c[7] += bt(9); c[8] += bt(10); c[9] += bt(4);
      for (const x of me.b) { const kf = [x[2], me.s].join("|"), f = X.fld[kf] = X.fld[kf] || [0, 0, 0, 0, 0]; f[0]++; f[1] += x[12]; f[2] += x[13]; f[3] += x[14]; f[4] += x[15]; }
    }
    single.runs.push([g.a.r + g.h.r, g.id, d]);
    if (g.f) single.fast.push([g.f[0], g.f[1], g.id, d]);
  }
  // Run values fit to SmallBall's own scoring (least squares over every side-game):
  // runs = c + w1*1B + w2*2B + w3*3B + w4*HR + w5*BB (outs are ~27 a game, so they ride in c). The page builds Real wOBA from these.
  const rows = [];
  for (const g of games) for (const me of [g.a, g.h]) { const t = (i) => me.b.reduce((s, x) => s + x[i], 0);
    const h = t(5), b2 = t(6), b3 = t(7), hr = t(8); rows.push([1, h - b2 - b3 - hr, b2, b3, hr, t(9), me.r]); }
  const lw = fitLS(rows);
  const XF = { lw: lw && { c: lw[0], b1: lw[1], b2: lw[2], b3: lw[3], hr: lw[4], bb: lw[5], n: rows.length }, v: 1, keys: { bat: "park|lefty|opp pitcher lefty|star", team: "park|star|home", fld: "pos|star" },
    cols: { bat: ["lines", "ab", "h", "b2", "b3", "hr", "bb", "k", "rbi"], team: ["games", "runs", "wins", "hr", "ra", "ip against", "h", "bb", "k", "ab"], fld: ["games", "po", "a", "e", "dp"] }, bat: X.bat, team: X.team, fld: X.fld };
  writeJ(path.join(seasonDir, "explore.json"), XF);
  // players: shards by id
  const shards = {};
  for (const [id, p] of Object.entries(P)) { const k = id % PSH; (shards[k] = shards[k] || {})[id] = { n: p.n, t: p.t, L: p.L, gl: p.gl }; }
  for (let k = 0; k < PSH; k++) writeJ(path.join(seasonDir, "players", k + ".json"), { v: 1, cols: GL, days: DAYS, p: shards[k] || {} });
  // clubs
  const cs = {}, sum = {};
  for (const [t, c] of Object.entries(C)) {
    const o = owners[t] || {};
    sum[t] = [c.n, o.o || "", c.s, c.w, c.l, c.rs, c.ra];
    (cs[t % CSH] = cs[t % CSH] || {})[t] = { n: c.n, o: o.o || "", s: c.s, w: c.w, l: c.l, rs: c.rs, ra: c.ra, g: c.g, roster: Object.entries(P).filter(([, p]) => p.t === +t).map(([id]) => +id) };
  }
  for (let k = 0; k < CSH; k++) writeJ(path.join(seasonDir, "clubs", k + ".json"), { v: 1, gcols: ["g", "d", "o", "home", "r", "ra"], days: DAYS, c: cs[k] || {} });
  writeJ(path.join(seasonDir, "clubs.json"), { v: 1, cols: ["n", "o", "s", "w", "l", "rs", "ra"], c: sum });
  writeJ(path.join(seasonDir, "names.json"), { v: 1, p: Object.entries(P).map(([id, p]) => [+id, p.n, p.t, p.L]) });
  // leaders
  const ctx = context(XF);
  const MINPA = 150, MINIP = 135;   // qualifiers for rate stats (about 30 games for a hitter, 15 starts for a pitcher)
  const r3 = (v) => Math.round(v * 1000) / 1000, r2 = (v) => Math.round(v * 100) / 100;
  const tiers = {}; let nPlayers = 0;
  for (const [tk] of TIERS) {
    const tot = [];
    for (const [id, p] of Object.entries(P)) {
      const rows = tk === "all" ? p.gl : p.gl.filter((r) => inTier(r[9], tk)); if (!rows.length) continue;
      const m = line(rows, ctx); m.id = +id; m.n = p.n; m.t = p.t; m.L = p.L; tot.push(m);
    }
    if (tk === "all") nPlayers = tot.length;
    const top = (list, f, low) => list.map((m) => [f(m), m]).filter(([v]) => v != null && isFinite(v) && (low || v > 0)).sort((a, b) => (low ? a[0] - b[0] : b[0] - a[0])).slice(0, 25).map(([v, m]) => [m.id, m.n, m.t, m.L, v, m.g]);
    const bq = tot.filter((m) => m.pa >= MINPA), pit = tot.filter((m) => m.pg > 0), pq = pit.filter((m) => m.ip >= MINIP);
    const q = "at least " + MINPA + " PA", qi = "at least " + MINIP + " IP";
    tiers[tk] = {
      hr: ["Home runs", top(tot, (m) => m.hr)], h: ["Hits", top(tot, (m) => m.h)], rbi: ["RBI", top(tot, (m) => m.rbi)],
      b2: ["Doubles", top(tot, (m) => m.b2)], b3: ["Triples", top(tot, (m) => m.b3)], bb: ["Walks", top(tot, (m) => m.bb)],
      avg: ["AVG", top(bq, (m) => r3(m.avg)), q], obp: ["OBP", top(bq, (m) => r3(m.obp)), q], slg: ["SLG", top(bq, (m) => r3(m.slg)), q], ops: ["OPS", top(bq, (m) => r3(m.ops)), q],
      opsPlus: ["OPS+", top(bq, (m) => m.opsPlus), q], woba: ["wOBA", top(bq, (m) => r3(m.woba)), q], iso: ["ISO", top(bq, (m) => r3(m.iso)), q],
      w: ["Wins", top(pit, (m) => m.pw)], ka: ["Strikeouts", top(pit, (m) => m.ka)], ip: ["Innings", top(pit, (m) => m.ip)],
      ra9: ["RA/9", top(pq, (m) => r2(m.ra9), true), qi], ra9Plus: ["RA9+", top(pq, (m) => m.ra9Plus), qi], fip: ["FIP", top(pq, (m) => r2(m.fip), true), qi],
      whip: ["WHIP", top(pq, (m) => r2(m.whip), true), qi], k9: ["K/9", top(pq, (m) => r2(m.k9)), qi],
    };
  }
  const best = (arr) => arr.sort((a, b) => b[0] - a[0]).slice(0, 10);
  writeJ(path.join(seasonDir, "leaders.json"), { v: 1, cols: ["id", "n", "t", "L", "v", "g"], tiers,
    single: { h: best(single.h), hr: best(single.hr), rbi: best(single.rbi), ka: best(single.ka), runs: best(single.runs), fast: best(single.fast) },
    players: nPlayers, clubs: Object.keys(C).length, games: games.length });
  return { players: nPlayers, clubs: Object.keys(C).length };
}

// least squares by the normal equations, Gauss-Jordan with partial pivoting
function fitLS(rows) {
  const k = rows[0] ? rows[0].length - 1 : 0; if (rows.length < 50) return null;
  const A = Array.from({ length: k }, () => new Array(k + 1).fill(0));
  for (const r of rows) for (let i = 0; i < k; i++) { for (let j = 0; j < k; j++) A[i][j] += r[i] * r[j]; A[i][k] += r[i] * r[k]; }
  for (let c = 0; c < k; c++) {
    let p = c; for (let i = c + 1; i < k; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
    [A[c], A[p]] = [A[p], A[c]]; if (Math.abs(A[c][c]) < 1e-9) return null;
    for (let i = 0; i < k; i++) if (i !== c) { const f = A[i][c] / A[c][c]; for (let j = c; j <= k; j++) A[i][j] -= f * A[c][j]; }
  }
  return A.map((r, i) => Math.round(r[k] / r[i] * 1000) / 1000);
}

async function main() {
  const local = arg("from-ndjson", null);   // local test: build from a saved file instead of SmallBall
  const meta = local ? { season: { season_id: 487, name: "Season 485", opened_at: "2026-12-05T02:23:21.847Z" } } : await getJSON("/season", true);
  const season = meta.season || {}, sn = Number(String(season.name || "").replace(/\D+/g, "")) || 0;
  if (sn < FIRST) { console.log("Season " + sn + " is before the archive's first season (" + FIRST + ")."); return; }
  const index = readJ(path.join(OUT, "index.json"), { v: 1, seasons: [] });
  let S = index.seasons.find((x) => x.n === sn);
  if (!S) { S = { n: sn, id: season.season_id, name: season.name, opened_at: season.opened_at, complete: false, games: 0 }; index.seasons.unshift(S); }
  S.closes_at = season.closes_at || S.closes_at || null;
  const SD = path.join(OUT, String(sn)), DD = path.join(SD, "days");
  // what we already have
  const byDay = {};
  if (fs.existsSync(DD)) for (const f of fs.readdirSync(DD)) if (f.endsWith(".json")) { const d = readJ(path.join(DD, f), null); if (d && Array.isArray(d.games)) byDay[f.slice(0, -5)] = d.games; }
  const have = new Set(Object.values(byDay).flat().map((g) => g.id));
  const skip = new Set(readJ(path.join(SD, "skip.json"), { ids: [] }).ids);   // listed but the box score said not a good match
  const star = {};
  let added = 0, authFail = null, listed = 0, todo = [];
  if (local) {
    for (const l of fs.readFileSync(local, "utf8").split("\n")) if (l) { const g = JSON.parse(l); if (!have.has(g.game_id)) todo.push({ g }); }
  } else {
    try { for (const lg of [0, 1]) for (const r of (await getJSON("/season/standings?league=" + lg, true)).rows || []) if (r.star10) star[r.team_id] = +r.star10; } catch (e) { if (e.auth) authFail = e; }
    const since = Date.parse(season.opened_at), topId = Math.max(0, ...have);
    let next = null, pages = 0, reachedOld = false;
    while (!authFail && pages < 400 && todo.length < MAX) {
      const d = await getJSON("/games/all" + (next ? "?before=" + next : ""), false); pages++;
      for (const r of d.rows || []) {
        if (!r.finished_at) continue;
        if (Date.parse(r.finished_at) < since || (r.season_id && r.season_id !== season.season_id)) { reachedOld = true; break; }
        if (S.complete && r.game_id < topId - 400) { reachedOld = true; break; }   // game numbers come out of order a little: keep a cushion
        if (r.kind === "exhibition" || r.good_match === false) continue;
        listed++;
        if (have.has(r.game_id) || skip.has(r.game_id)) continue;
        todo.push(r); if (todo.length >= MAX) break;
      }
      if (!d.next) reachedOld = true;
      if (reachedOld) break;
      next = d.next; await sleep(150);
    }
    if (reachedOld && todo.length < MAX) S.complete = true;
  }
  for (const r of todo) {
    try {
      const g = r.g || await getJSON("/games/" + r.game_id, true);
      if (g.status && g.status !== "final") continue;
      if (g.good_match !== true || g.kind === "exhibition" || !g.rosters || !g.rosters.away || !g.rosters.home) { skip.add(g.game_id); continue; }
      const rec = recordOf(g, star), d = etDay(rec.at);
      (byDay[d] = byDay[d] || []).push(rec); have.add(rec.id); added++;
    } catch (e) { if (e.auth) { authFail = e; break; } }
    if (!r.g) await sleep(PAUSE);
  }
  // owners: the Player leaders robot already keeps raw owner nicks in docs/players/honors.json; look up the rest
  const OW = readJ(path.join(OUT, "owners.json"), { v: 1, c: {} });
  const H = readJ("docs/players/honors.json", { own: {} }).own || {};
  const clubIds = new Set(); for (const gs of Object.values(byDay)) for (const g of gs) { clubIds.add(g.a.t); clubIds.add(g.h.t); }
  let looked = 0;
  for (const t of clubIds) {
    if (OW.c[t]) continue;
    if (H[t] != null && H[t] !== "") { OW.c[t] = { o: ownerName(H[t]) }; continue; }
    if (local || authFail || looked >= 80) continue;
    try { const pr = await getJSON("/teams/" + t + "/profile", true); OW.c[t] = { o: ownerName(pr.owner_nick || "") }; looked++; } catch (e) { if (e.auth) authFail = e; }
    await sleep(150);
  }
  // write
  for (const [d, gs] of Object.entries(byDay)) { gs.sort((a, b) => a.id - b.id); writeJ(path.join(DD, d + ".json"), { v: 1, day: d, games: gs }); }
  writeJ(path.join(SD, "skip.json"), { v: 1, ids: [...skip].sort((a, b) => a - b) });
  writeJ(path.join(OUT, "owners.json"), OW);
  const games = Object.values(byDay).flat().sort((a, b) => a.id - b.id);
  const b = build(games, SD, OW.c);
  S.games = games.length; S.players = b.players; S.clubs = b.clubs; S.days = Object.keys(byDay).sort();
  S.dayIds = S.days.map((d) => byDay[d][0] ? byDay[d][0].id : 0);   // first game id of each day, to find a game's day file
  index.parks = PARKS;
  if (added || wrote) index.updated_at = new Date().toISOString();
  writeJ(path.join(OUT, "index.json"), index);
  console.log(`Season ${sn}: ${listed} listed, ${todo.length} to read, ${added} added, ${games.length} kept, ${b.players} players, ${b.clubs} clubs, ${wrote} files changed${S.complete ? "" : " (backfill still going)"}.`);
  if (authFail) { console.log(authFail.message); process.exitCode = 1; }
}
if (import.meta.url === "file://" + process.argv[1]) main().catch((e) => { console.error(e); process.exit(1); });
