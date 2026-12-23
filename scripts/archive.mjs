// 📚 SmallBall Real Stats robot (smallball.club/realstats/): keeps EVERY finished SmallBall game from Season 485 on
// (BigLeague, Pro League and exhibitions), with each game's box score, flagged so the website can count only
// good matches (SmallBall's own good_match flag: same star rating), clubs within 1 star (by tenths, star rating
// when the robot read the game), or Pro League games. Slip's asks, Dec 16 2026.
//
// What it saves, per game: score, innings, park, fastest pitch, line score, pitch counts, and for each man in
// the batting order his name, position, a lefty mark and his batting/fielding line (plus innings pitched).
// What it NEVER saves: skills, mood, fit or anything else from the roster cards (Slip's private research).
// Only card.name and card.leftHanded are read from the cards.
//
// Files (docs/realstats/):
//   index.json                         seasons kept, parks, when updated
//   owners.json                        club id -> owner name as shown (first-name rule), club name
//   <season>/days/<YYYY-MM-DD>.json    every game of that Eastern day (the raw record; never rewritten once the day is old)
//   <season>/players/<pid % 128>.json  each player's game log (splits and totals are worked out on the page)
//   <season>/clubs/<club % 32>.json    each club's good-match record and game list
//   <season>/clubs.json                every club's record, one line each
//   <season>/leaders/<match>-<league>.json  top 25 of each list per star tier, single-game records, per mode
//   <season>/names.json                [player id, name, club id] for the search box
//   <season>/ranks/ · <season>/hot/ · winprob.json   the deeper files (rankings, streaks, win chance): scripts/real-deep.mjs
//
// Runs in GitHub Actions (.github/workflows/archive.yml) every 30 minutes. Read-only on SmallBall: the game list
// is public; a box score needs the logged-in SB_COOKIE (same secret as Player leaders). Goes slow, capped per run;
// the first runs of a season backfill the games already played.
//   node scripts/archive.mjs [--out docs/realstats] [--max 700] [--pause 350] [--from-ndjson file]   (--from-ndjson: local test only)
import { betLines, readGames } from "./bet-lines.mjs";
import { ranksOf, hotOf, inningsOf, winProb } from "./real-deep.mjs";
import fs from "fs";
import path from "path";
import { context, line, TIERS, inTier, GL, C, MATCH, LEAGUE, modeOK } from "../docs/realstats/stats.mjs";
import { shown } from "./history.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const OUT = arg("out", "docs/realstats");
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
// Slip's owner-name rule (scripts/history.mjs): a real full name shows as the first name only, also with a note in brackets.
export const ownerName = shown;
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
    const st = star[x.team_id] || {};
    return { t: num(x.team_id), n: String(g[sd + "_name"] || x.name || ""), r: num(g[sd + "_runs"] ?? R[sd + "_runs"]), s: st.s || 0, s10: st.s10 || 0, ln, pc, b };
  };
  const f = R.fastest && R.fastest.mph ? [R.fastest.mph, num(R.fastest.player_id)] : null;
  return { id: g.game_id, at: g.finished_at, k: String(g.kind || ""), gm: g.good_match === true, inn: num(R.innings) || 9, pk: g.park_id ?? null, f, a: side("away"), h: side("home") };
}

// Which games count: flags f on every game (see MATCH in docs/realstats/stats.mjs).
// 1 = good match (SmallBall's flag), 2 = Pro League, 4 = clubs within 1 star (by tenths), 8 = exhibition.
export function flagsOf(g) {
  let f = 0; if (g.gm) f |= 1 | 4; if (g.k === "pro") f |= 2; if (g.k === "exhibition") f |= 8;
  if (g.a.s10 && g.h.s10 && Math.abs(g.a.s10 - g.h.s10) <= 10) f |= 4;
  return f;
}
// Each player's game log row (the page works out totals and splits from these): columns = GL in stats.mjs
// [game, day (index into the file's days list), club, opp club, home, pos, spot, opp pitcher lefty, park, opp star, own star, flags, won,
//  ab, h, b2, b3, hr, bb, k, rbi, po, a, e, dp, ip, (pitcher only:) ha, ra, bba, ka, hra]
function build(games, seasonDir, owners) {
  const X = { bat: {}, team: {}, fld: {} };
  const DAYS = [...new Set(games.map((g) => etDay(g.at)))].sort(), DI = Object.fromEntries(DAYS.map((d, i) => [d, i]));
  const P = {}, CL = {}, singles = [];
  for (const g of games) {
    const d = etDay(g.at), f = flagsOf(g);
    for (const [me, op, home] of [[g.a, g.h, 0], [g.h, g.a, 1]]) {
      const won = me.r > op.r ? 1 : 0, oP = op.b.find((x) => x[2] === "P" || x[16] > 0), oL = oP ? oP[3] : 0;
      const tot = (k) => op.b.reduce((s, x) => s + x[k], 0), bt = (i) => me.b.reduce((s, x) => s + x[i], 0);
      const c = CL[me.t] = CL[me.t] || { t: me.t, n: me.n, s: 0, s10: 0, last: "", g: [] };
      if (g.at >= c.last) { c.last = g.at; c.n = me.n || c.n; c.s = me.s || c.s; c.s10 = me.s10 || c.s10; }
      c.g.push([g.id, DI[d], op.t, home, me.r, op.r, f, g.pk, op.s]);
      inningsOf(c.li = c.li || {}, me, op, f);
      me.b.forEach((x, i) => {
        const p = P[x[0]] = P[x[0]] || { n: x[1], t: me.t, L: x[3], last: "", gl: [] };
        if (g.at >= p.last) { p.last = g.at; p.n = x[1] || p.n; p.t = me.t; p.L = x[3]; }
        const row = [g.id, DI[d], me.t, op.t, home, x[2], i + 1, oL, g.pk, op.s, me.s, f, won].concat(x.slice(4, 17));
        if (x[16] > 0) row.push(tot(5), op.r, tot(9), tot(10), tot(8));
        p.gl.push(row);
        singles.push(["h", x[5], x[0], g.id, d, f], ["hr", x[8], x[0], g.id, d, f], ["rbi", x[11], x[0], g.id, d, f]);
        if (x[16] > 0) singles.push(["ka", tot(10), x[0], g.id, d, f]);
      });
      // 🔎 the stats search's summary: batting by park × batter hand × pitcher hand × own star × flags, scoring by park × star × home × flags
      for (const x of me.b) { const k = [g.pk, x[3], oL, me.s, f].join("|"), c2 = X.bat[k] = X.bat[k] || [0, 0, 0, 0, 0, 0, 0, 0, 0];
        c2[0]++; for (let i = 4; i <= 11; i++) c2[i - 3] += x[i]; }
      const k = [g.pk, me.s, home, f].join("|"), c3 = X.team[k] = X.team[k] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      c3[0]++; c3[1] += me.r; c3[2] += won; c3[3] += bt(8); c3[4] += op.r; c3[5] += oP ? oP[16] : 0; c3[6] += bt(5); c3[7] += bt(9); c3[8] += bt(10); c3[9] += bt(4);
      for (const x of me.b) { const kf = [x[2], me.s, f].join("|"), fl = X.fld[kf] = X.fld[kf] || [0, 0, 0, 0, 0]; fl[0]++; fl[1] += x[12]; fl[2] += x[13]; fl[3] += x[14]; fl[4] += x[15]; }
    }
    singles.push(["runs", g.a.r + g.h.r, 0, g.id, d, f]);
    if (g.f) singles.push(["fast", g.f[0], g.f[1], g.id, d, f]);
  }
  // Run values fit to SmallBall's own scoring (least squares over every side-game of good matches):
  // runs = c + w1*1B + w2*2B + w3*3B + w4*HR + w5*BB (outs are ~27 a game, so they ride in c). The page builds Real wOBA from these.
  const rows = [];
  for (const g of games) if (g.gm) for (const me of [g.a, g.h]) { const t = (i) => me.b.reduce((s, x) => s + x[i], 0);
    const h = t(5), b2 = t(6), b3 = t(7), hr = t(8); rows.push([1, h - b2 - b3 - hr, b2, b3, hr, t(9), me.r]); }
  const lw = fitLS(rows);
  const XF = { v: 2, lw: lw && { c: lw[0], b1: lw[1], b2: lw[2], b3: lw[3], hr: lw[4], bb: lw[5], n: rows.length }, keys: { bat: "park|lefty|opp pitcher lefty|star|flags", team: "park|star|home|flags", fld: "pos|star|flags" },
    cols: { bat: ["lines", "ab", "h", "b2", "b3", "hr", "bb", "k", "rbi"], team: ["games", "runs", "wins", "hr", "ra", "ip against", "h", "bb", "k", "ab"], fld: ["games", "po", "a", "e", "dp"] }, bat: X.bat, team: X.team, fld: X.fld };
  writeJ(path.join(seasonDir, "explore.json"), XF);
  // players: shards by id
  const shards = {};
  for (const [id, p] of Object.entries(P)) { const k = id % PSH; (shards[k] = shards[k] || {})[id] = { n: p.n, t: p.t, L: p.L, gl: p.gl }; }
  for (let k = 0; k < PSH; k++) writeJ(path.join(seasonDir, "players", k + ".json"), { v: 2, cols: GL, days: DAYS, p: shards[k] || {} });
  // clubs: record per mode ("good-any", "near-pl", …) = [w, l, rs, ra]
  const modes = []; for (const [m] of MATCH) for (const [lg] of LEAGUE) modes.push([m, lg]);
  const cs = {}, sum = {};
  for (const [t, c] of Object.entries(CL)) {
    const o = owners[t] || {}, rec = {};
    for (const [m, lg] of modes) { const gs = c.g.filter((x) => modeOK(x[6], m, lg)); if (gs.length) rec[m + "-" + lg] = [gs.filter((x) => x[4] > x[5]).length, gs.filter((x) => x[4] <= x[5]).length, gs.reduce((a, x) => a + x[4], 0), gs.reduce((a, x) => a + x[5], 0)]; }
    sum[t] = [c.n, o.o || "", c.s, c.s10, rec];
    (cs[t % CSH] = cs[t % CSH] || {})[t] = { n: c.n, o: o.o || "", s: c.s, s10: c.s10, g: c.g, li: c.li || {}, roster: Object.entries(P).filter(([, p]) => p.t === +t).map(([id]) => +id) };
  }
  for (let k = 0; k < CSH; k++) writeJ(path.join(seasonDir, "clubs", k + ".json"), { v: 2, gcols: ["g", "d", "o", "home", "r", "ra", "f", "pk", "os"], days: DAYS, c: cs[k] || {} });
  writeJ(path.join(seasonDir, "clubs.json"), { v: 2, cols: ["n", "o", "s", "s10", "rec {mode: [w, l, rs, ra]}"], c: sum });
  writeJ(path.join(seasonDir, "names.json"), { v: 1, p: Object.entries(P).map(([id, p]) => [+id, p.n, p.t, p.L]) });
  // leaders: one file per mode, each with the four star tiers
  const MINPA = 150, MINIP = 135;   // qualifiers for rate stats (about 30 games for a hitter, 15 starts for a pitcher)
  const r3 = (v) => Math.round(v * 1000) / 1000, r2 = (v) => Math.round(v * 100) / 100;
  let nPlayers = 0;
  for (const [m, lg] of modes) {
    const ctx = context(XF, m, lg), tiers = {}, ranks = {}, ok = (r) => modeOK(r[C.f], m, lg);
    for (const [tk] of TIERS) {
      const tot = [];
      for (const [id, p] of Object.entries(P)) {
        const rows = p.gl.filter((r) => ok(r) && inTier(r[C.s], tk)); if (!rows.length) continue;
        const z = line(rows, ctx); z.id = +id; z.n = p.n; z.t = p.t; z.L = p.L; tot.push(z);
      }
      if (tk === "all" && m === "all" && lg === "any") nPlayers = tot.length;
      const top = (list, f, low) => list.map((z) => [f(z), z]).filter(([v]) => v != null && isFinite(v) && (low || v > 0)).sort((a, b) => (low ? a[0] - b[0] : b[0] - a[0])).slice(0, 25).map(([v, z]) => [z.id, z.n, z.t, z.L, v, z.g]);
      ranks[tk] = ranksOf(tot);
      const bq = tot.filter((z) => z.pa >= MINPA), pit = tot.filter((z) => z.pg > 0), pq = pit.filter((z) => z.ip >= MINIP);
      const q = "at least " + MINPA + " PA", qi = "at least " + MINIP + " IP";
      tiers[tk] = {
        hr: ["Home runs", top(tot, (z) => z.hr)], h: ["Hits", top(tot, (z) => z.h)], rbi: ["RBI", top(tot, (z) => z.rbi)],
        b2: ["Doubles", top(tot, (z) => z.b2)], b3: ["Triples", top(tot, (z) => z.b3)], bb: ["Walks", top(tot, (z) => z.bb)],
        avg: ["AVG", top(bq, (z) => r3(z.avg)), q], obp: ["OBP", top(bq, (z) => r3(z.obp)), q], slg: ["SLG", top(bq, (z) => r3(z.slg)), q], ops: ["OPS", top(bq, (z) => r3(z.ops)), q],
        opsPlus: ["OPS+", top(bq, (z) => z.opsPlus), q], woba: ["wOBA", top(bq, (z) => r3(z.woba)), q], iso: ["ISO", top(bq, (z) => r3(z.iso)), q],
        // 📏 per 10 games (Slip, Dec 16): the counting boards scaled to 10 games, so a man with fewer games can still top
        // them; same qualifier as the rate stats so a hot 3-game stretch can't lead.
        hr10: ["Home runs per 10 games", top(bq, (z) => r2(10 * z.hr / z.g)), q], h10: ["Hits per 10 games", top(bq, (z) => r2(10 * z.h / z.g)), q], rbi10: ["RBI per 10 games", top(bq, (z) => r2(10 * z.rbi / z.g)), q],
        b2_10: ["Doubles per 10 games", top(bq, (z) => r2(10 * z.b2 / z.g)), q], b3_10: ["Triples per 10 games", top(bq, (z) => r2(10 * z.b3 / z.g)), q], bb10: ["Walks per 10 games", top(bq, (z) => r2(10 * z.bb / z.g)), q],
        wadd: ["Wins added", top(tot, (z) => r2(z.wadd)), "hitting and pitching"], raa: ["Runs added", top(tot, (z) => Math.round(z.raa * 10) / 10)], rsv: ["Runs saved", top(pit, (z) => Math.round(z.rsv * 10) / 10)],
        w: ["Wins", top(pit, (z) => z.pw)], ka: ["Strikeouts", top(pit, (z) => z.ka)], ip: ["Innings", top(pit, (z) => z.ip)],
        ra9: ["RA/9", top(pq, (z) => r2(z.ra9), true), qi], ra9Plus: ["RA9+", top(pq, (z) => z.ra9Plus), qi], fip: ["FIP", top(pq, (z) => r2(z.fip), true), qi],
        whip: ["WHIP", top(pq, (z) => r2(z.whip), true), qi], k9: ["K/9", top(pq, (z) => r2(z.k9)), qi],
      };
    }
    writeJ(path.join(seasonDir, "ranks", m + "-" + lg + ".json"), { v: 1, tiers: ranks });
    writeJ(path.join(seasonDir, "hot", m + "-" + lg + ".json"), hotOf(P, CL, DAYS, ctx, m, lg));
    const sg = {}; for (const k of ["h", "hr", "rbi", "ka", "runs", "fast"]) sg[k] = singles.filter((x) => x[0] === k && x[1] > 0 && modeOK(x[5], m, lg)).sort((a, b) => b[1] - a[1]).slice(0, 10).map((x) => x.slice(1, 5));
    writeJ(path.join(seasonDir, "leaders", m + "-" + lg + ".json"), { v: 2, cols: ["id", "n", "t", "L", "v", "g"], tiers, single: sg, games: games.filter((g) => modeOK(flagsOf(g), m, lg)).length });
  }
  return { players: nPlayers, clubs: Object.keys(CL).length };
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

// ☀ Real Stats tidbits for the Morning Round-Up (Slip, Dec 16: "start folding some of these findings into the morning round up").
// Facts only, no "because": what happened yesterday (Eastern) in good matches, plus one season fact that rotates by day.
// Clubs show as owner · #id (Slip's owner-name rule). Written to docs/realstats/tidbits.json; Tournament Central reads it.
export function tidbits(games, owners, parks, day) {
  const G = games.filter((g) => g.gm), who = (t) => ((owners[t] && owners[t].o) || "Club") + " · #" + t;
  const yd = day || etDay(new Date(Date.now() - 864e5).toISOString()), Y = G.filter((g) => etDay(g.at) === yd), out = { v: 1, day: yd, yesterday: [], season: null, games: Y.length };
  const pk = (id) => parks[id] || "Park " + id, url = (id) => "https://smallball.club/realstats/#/g/" + id;
  if (Y.length) {
    const w = Y.reduce((a, g) => (g.a.r + g.h.r > a.a.r + a.h.r ? g : a));
    out.yesterday.push({ k: "🔥 Wildest game", h: `${who(w.a.t)} ${w.a.r}, ${who(w.h.t)} ${w.h.r}`, d: `${w.a.r + w.h.r} runs at ${pk(w.pk)}${w.inn > 9 ? " in " + w.inn + " innings" : ""}.`, u: url(w.id) });
    let best = null; for (const g of Y) for (const s of [g.a, g.h]) for (const b of s.b) { const sc = b[5] + 3 * b[8] + b[11]; if (b[4] && (!best || sc > best.sc)) best = { sc, b, t: s.t, g }; }
    if (best) { const b = best.b; out.yesterday.push({ k: "⚾ Best day at the plate", h: `${b[1] || "#" + b[0]} (${who(best.t)})`, d: `${b[5]}-for-${b[4]}${b[8] ? ", " + b[8] + " HR" : ""}${b[11] ? ", " + b[11] + " RBI" : ""}.`, u: url(best.g.id) }); }
    const ex = Y.filter((g) => g.inn > 9).sort((a, b) => b.inn - a.inn)[0];
    if (ex) out.yesterday.push({ k: "⏱ Longest game", h: `${ex.inn} innings`, d: `${who(ex.a.t)} ${ex.a.r}, ${who(ex.h.t)} ${ex.h.r}.`, u: url(ex.id) });
    const one = Y.filter((g) => Math.abs(g.a.r - g.h.r) === 1).length;
    // 🏅 yesterday's leaders per game (Slip, Dec 16: "The round up stats should be presented by SB Real Stats where only good on
    // good games are counted and totals normalized"): good matches only, per game, at least LMIN games yesterday, so playing the
    // most games doesn't win it. Rows [player, club name · #club (Slip: "Put team name and ID"), per game, games, total]. Pitchers: the man who pitched gets the
    // other side's strikeouts and runs (one pitcher a side).
    const LMIN = 3, PL = {};
    for (const g of Y) for (const [me, op] of [[g.a, g.h], [g.h, g.a]]) for (const b of me.b) {
      const z = PL[b[0]] = PL[b[0]] || { n: b[1], t: me.t, tn: me.n, g: 0, h: 0, hr: 0, rbi: 0, pg: 0, ka: 0, ra: 0 };
      if (me.n) z.tn = me.n; z.g++; z.h += b[5]; z.hr += b[8]; z.rbi += b[11]; if (b[1]) z.n = b[1];
      if (b[16] > 0) { z.pg++; z.ka += op.b.reduce((s, x) => s + x[10], 0); z.ra += op.r; }
    }
    const L = Object.values(PL), r2 = (v) => Math.round(v * 100) / 100;
    const lb = (ok, gk, vk, dir) => L.filter((z) => z[gk] >= LMIN && ok(z)).map((z) => [z.n || "Player", (z.tn || "Club") + " · #" + z.t, r2(z[vk] / z[gk]), z[gk], z[vk]]).sort((a, b) => dir * (b[2] - a[2]) || b[3] - a[3]).slice(0, 3);
    out.leaders = { min: LMIN, games: Y.length, hr: lb((z) => z.hr > 0, "g", "hr", 1), h: lb((z) => z.h > 0, "g", "h", 1), rbi: lb((z) => z.rbi > 0, "g", "rbi", 1), ka: lb((z) => z.ka > 0, "pg", "ka", 1), ra: lb(() => true, "pg", "ra", -1) };
    out.yesterday.push({ k: "📏 By the numbers", h: `${Y.length} good matches`, d: `${one} decided by one run, ${(Y.reduce((t, g) => t + g.a.r + g.h.r, 0) / Y.length).toFixed(1)} runs a game.`, u: "https://smallball.club/realstats/" });
  }
  if (G.length >= 200) {
    const n = G.length, F = [], sum = (f) => G.reduce((t, g) => t + f(g), 0), bats = (f) => G.reduce((t, g) => t + [g.a, g.h].reduce((u, s) => u + s.b.reduce((v, b) => v + f(b), 0), 0), 0);
    const tr = bats((b) => b[7]), hr = bats((b) => b[8]);
    F.push({ k: "🏃 Nerd stat", h: "Triples are everywhere", d: `${tr.toLocaleString("en-US")} triples and ${hr.toLocaleString("en-US")} home runs in good matches this season so far. In MLB it's about 1 triple for every 6 homers.` });
    F.push({ k: "🏟 Nerd stat", h: `Home clubs win ${Math.round(100 * sum((g) => (g.h.r > g.a.r ? 1 : 0)) / n)}%`, d: `Across ${n.toLocaleString("en-US")} good matches this season so far, the home club hasn't had an edge.` });
    const one = sum((g) => (Math.abs(g.a.r - g.h.r) === 1 ? 1 : 0)), blow = sum((g) => (Math.abs(g.a.r - g.h.r) >= 10 ? 1 : 0));
    F.push({ k: "😬 Nerd stat", h: "One run or a beatdown", d: `${Math.round(100 * one / n)}% of good matches are decided by one run, and ${Math.round(100 * blow / n)}% by 10 or more.` });
    const byP = {}; for (const g of G) { const x = byP[g.pk] = byP[g.pk] || [0, 0]; x[0]++; x[1] += g.a.r + g.h.r; }
    const P = Object.entries(byP).filter(([, x]) => x[0] >= 30).map(([p, x]) => [p, x[1] / x[0], x[0]]).sort((a, b) => b[1] - a[1]);
    if (P.length >= 2) F.push({ k: "🏟 Nerd stat", h: `${pk(P[0][0])} plays biggest`, d: `${P[0][1].toFixed(1)} runs a game there this season so far, vs ${P[P.length - 1][1].toFixed(1)} at ${pk(P[P.length - 1][0])}, the stingiest park.`, u: "https://smallball.club/realstats/#/parks" });
    const e = {}; for (const g of G) for (const s of [g.a, g.h]) for (const b of s.b) { const x = e[b[2]] = e[b[2]] || [0, 0]; x[0] += b[14]; x[1]++; }
    const E = Object.entries(e).filter(([, x]) => x[1] > 100).map(([p, x]) => [p, x[0] / x[1]]).sort((a, b) => b[1] - a[1]);
    if (E.length > 2) F.push({ k: "🧤 Nerd stat", h: `${E[0][0]} is where the errors happen`, d: `${E[0][0]} averages ${E[0][1].toFixed(2)} errors a game, ${E[1][0]} ${E[1][1].toFixed(2)}. ${E[E.length - 1][0]}: ${E[E.length - 1][1].toFixed(2)}.` });
    const so = sum((g) => (g.a.r === 0 ? 1 : 0) + (g.h.r === 0 ? 1 : 0));
    F.push({ k: "🧱 Nerd stat", h: `${(100 * so / (2 * n)).toFixed(1)}% shutouts`, d: `Clubs got blanked ${so.toLocaleString("en-US")} times in ${n.toLocaleString("en-US")} good matches this season so far.` });
    const di = Math.floor(Date.parse(yd + "T12:00:00Z") / 864e5);
    out.season = Object.assign({ u: "https://smallball.club/realstats/" }, F[di % F.length]);
    out.season.n = n;
  }
  return out;
}

// ⭐ Games saved without a club's star rating (its list was full, see main) take the rating from that club's nearest
// rated game within 4 days: 98 of 100 such pairs are within half a star. se = 1 marks a rating filled in this way.
// now = ratings read this run ({ club: { s10 } }), which count as a rated game right now.
export function fillStars(games, now = {}) {
  const log = {}, T = (g) => Date.parse(g.at); let n = 0;
  for (const g of games) for (const s of [g.a, g.h]) if (s.s10 && !s.se) (log[s.t] = log[s.t] || []).push([T(g), s.s10]);
  for (const [t, x] of Object.entries(now)) if (x && x.s10) (log[t] = log[t] || []).push([Date.now(), x.s10]);
  for (const g of games) for (const s of [g.a, g.h]) if (!s.s10 && log[s.t]) {
    const b = log[s.t].reduce((x, y) => (Math.abs(y[0] - T(g)) < Math.abs(x[0] - T(g)) ? y : x));
    if (Math.abs(b[0] - T(g)) > 4 * 864e5) continue;
    s.s10 = b[1]; if (!s.s) s.s = Math.ceil(b[1] / 10); s.se = 1; n++;
  }
  return n;
}

// 🏁 A season's last games finish after the robot's last look at it, so once the next season is open go back for them
// (Dec 23: Season 485 was missing its last 42 games, 15 of them Pro League). Runs once a season: x.closed marks it done.
// Reads back from the new season's first game to 400 games before the last one saved. Star ratings have moved on by
// then, so each club keeps the rating from its latest saved game that season.
async function finishSeason(x, newer, owners) {
  const SD = path.join(OUT, String(x.n)), DD = path.join(SD, "days"), byDay = {}, star = {};
  if (!newer || !newer.dayIds || !newer.dayIds[0] || !fs.existsSync(DD)) return 0;
  for (const f of fs.readdirSync(DD)) if (f.endsWith(".json")) byDay[f.slice(0, -5)] = (readJ(path.join(DD, f), {}).games) || [];
  const old = Object.values(byDay).flat().sort((a, b) => a.id - b.id), have = new Set(old.map((g) => g.id)); if (!old.length) return 0;
  for (const g of old) { if (g.gm === undefined) g.gm = true; if (!g.k) g.k = "big"; for (const s of [g.a, g.h]) if (s.s) star[s.t] = { s: s.s, s10: s.s10 }; }
  const sk = readJ(path.join(SD, "skip.json"), { ids: [] }), skip = new Set(sk.ids || []), from = Date.parse(x.opened_at), to = Date.parse(newer.opened_at), floor = old[old.length - 1].id - 400;
  const todo = []; let next = newer.dayIds[0] + 200, done = false, n = 0;   // game numbers come out of order a little: start a bit above
  try {
    for (let pages = 0; pages < 60 && !done; pages++) {
      const d = await getJSON("/games/all?before=" + next, false);
      for (const r of d.rows || []) {
        if (r.game_id < floor) { done = true; break; }
        const at = Date.parse(r.finished_at || ""); if (!at || have.has(r.game_id) || skip.has(r.game_id)) continue;
        if (r.season_id ? r.season_id === x.id : at >= from && at < to) todo.push(r.game_id);   // exhibitions carry no season
      }
      if (!d.next) done = true; next = d.next; await sleep(150);
    }
    let left = 0;
    for (const id of todo) {
      let g = null; try { g = await getJSON("/games/" + id, true); } catch (e) { if (e.auth) throw e; } await sleep(PAUSE);
      if (!g || (g.status && g.status !== "final")) { left++; continue; }
      if (!g.rosters || !g.rosters.away || !g.rosters.home) { skip.add(id); continue; }
      const rec = recordOf(g, star), d = etDay(rec.at); (byDay[d] = byDay[d] || []).push(rec); n++;
    }
    if (done && !left) x.closed = true;
  } catch (e) { console.log(`Season ${x.n}'s last games: ${e.message} (tries again next run)`); }
  const games = Object.values(byDay).flat().sort((a, b) => a.id - b.id), filled = fillStars(games);
  if (n || filled) {
    for (const [d, gs] of Object.entries(byDay)) { gs.sort((a, b) => a.id - b.id); writeJ(path.join(DD, d + ".json"), { v: 1, day: d, games: gs }); }
    const b = build(games, SD, owners);
    Object.assign(x, { games: games.length, players: b.players, clubs: b.clubs, days: Object.keys(byDay).sort() });
    x.dayIds = x.days.map((d) => byDay[d][0].id);
  }
  writeJ(path.join(SD, "skip.json"), { v: 1, scope: 2, ids: [...skip].sort((a, b) => a - b) });
  x.skipped = skip.size; x.listed = Math.max(x.listed || 0, x.games + skip.size);
  console.log(`Season ${x.n}: ${todo.length} late games found, ${n} added, ${filled} star ratings filled in${x.closed ? ", season finished" : ""}.`);
  return n;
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
  for (const gs of Object.values(byDay)) for (const g of gs) { if (g.gm === undefined) g.gm = true; if (!g.k) g.k = "big"; }   // the first runs kept good matches only
  const have = new Set(Object.values(byDay).flat().map((g) => g.id));
  if (S.scope !== 2) { S.scope = 2; S.complete = false; }   // scope 2 (Dec 16, Slip): every game, so walk the whole season again
  const sk = readJ(path.join(SD, "skip.json"), { ids: [] }), skip = new Set(sk.scope === 2 ? sk.ids : []);   // listed but no usable box score
  const star = {};
  let added = 0, authFail = null, listed = 0, pages = 0, todo = [];
  if (local) {
    for (const l of fs.readFileSync(local, "utf8").split("\n")) if (l) { const g = JSON.parse(l); if (!have.has(g.game_id)) todo.push({ g }); }
  } else {
    // every club's star rating now: whole stars (star10) and tenths (stars, e.g. 85 = 8.5★)
    for (let st = 1; st <= 10 && !authFail; st++) { try { for (const r of (await getJSON("/season/stars?star=" + st, true)).rows || []) star[r.team_id] = { s: +r.star10 || st, s10: +r.stars || 0 }; } catch (e) { if (e.auth) authFail = e; } await sleep(150); }
    const since = Date.parse(season.opened_at), topId = Math.max(0, ...have);
    // 📊 While the backfill runs, keep paging past the read limit (counting only, no box scores) to the season's
    // first game, so the page's "games read" bar knows the season's total (Slip, Dec 16).
    let next = null, reachedOld = false, atStart = false;
    while (!authFail && pages < 700 && (todo.length < MAX || !S.complete)) {
      const d = await getJSON("/games/all" + (next ? "?before=" + next : ""), false); pages++;
      for (const r of d.rows || []) {
        if (!r.finished_at) continue;
        if (Date.parse(r.finished_at) < since || (r.season_id && r.season_id !== season.season_id)) { reachedOld = atStart = true; break; }
        if (S.complete && r.game_id < topId - 400) { reachedOld = true; break; }   // game numbers come out of order a little: keep a cushion
        listed++;
        if (have.has(r.game_id) || skip.has(r.game_id)) continue;
        if (todo.length < MAX) todo.push(r);
      }
      if (!d.next) reachedOld = atStart = true;
      if (reachedOld) break;
      next = d.next; await sleep(150);
    }
    if (reachedOld && todo.length < MAX) S.complete = true;
    if (atStart) S.listed = listed;   // every finished game SmallBall lists for the season so far
  }
  // ⭐ SmallBall's star lists stop at 100 clubs a star level (Dec 23), so a club past that has no rating there: ask for its own page
  if (!local && !authFail) {
    const ask = new Set(); for (const r of todo) for (const t of [r.away_team_id, r.home_team_id]) if (t && !(star[t] && star[t].s10)) ask.add(t);
    for (const g of Object.values(byDay).flat()) if (Date.now() - Date.parse(g.at) < 4 * 864e5) for (const s of [g.a, g.h]) if (!s.s10 && !(star[s.t] && star[s.t].s10)) ask.add(s.t);
    for (const t of [...ask].slice(0, 150)) {
      try { const p = await getJSON("/teams/" + t + "/profile", true), s10 = +(p && p.stars) || 0; if (s10) star[t] = { s: +p.star10 || Math.ceil(s10 / 10), s10 }; } catch (e) { if (e.auth) { authFail = e; break; } }
      await sleep(150);
    }
  }
  for (const r of todo) {
    try {
      const g = r.g || await getJSON("/games/" + r.game_id, true);
      if (g.status && g.status !== "final") continue;
      if (!g.rosters || !g.rosters.away || !g.rosters.home) { skip.add(g.game_id); continue; }
      const rec = recordOf(g, star), d = etDay(rec.at);
      (byDay[d] = byDay[d] || []).push(rec); have.add(rec.id); added++;
    } catch (e) { if (e.auth) { authFail = e; break; } }
    if (!r.g) await sleep(PAUSE);
  }
  // owners: the Player leaders robot already keeps raw owner nicks in docs/players/honors.json; look up the rest
  const OW = readJ(path.join(OUT, "owners.json"), { v: 1, c: {} });
  for (const x of Object.values(OW.c)) if (x && x.o) x.o = ownerName(x.o);   // names saved before a rule change get it too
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
  writeJ(path.join(SD, "skip.json"), { v: 1, scope: 2, ids: [...skip].sort((a, b) => a - b) });
  writeJ(path.join(OUT, "owners.json"), OW);
  const games = Object.values(byDay).flat().sort((a, b) => a.id - b.id);
  fillStars(games, star);
  for (const [d, gs] of Object.entries(byDay)) writeJ(path.join(DD, d + ".json"), { v: 1, day: d, games: gs });
  const b = build(games, SD, OW.c);
  S.games = games.length; S.skipped = skip.size;   // skipped = listed but no usable box score (still "read")
  if (S.complete) S.listed = Math.max(S.listed || 0, games.length + skip.size);
  S.players = b.players; S.clubs = b.clubs; S.days = Object.keys(byDay).sort();
  S.dayIds = S.days.map((d) => byDay[d][0] ? byDay[d][0].id : 0);   // first game id of each day, to find a game's day file
  if (!local && !authFail) for (const x of index.seasons) if (x.n < sn && !x.closed) added += await finishSeason(x, index.seasons.find((y) => y.n === x.n + 1), OW.c);
  // 🏛 All time (Slip, Dec 16): every season's games in one set, same files as a season, in docs/realstats/all/.
  // With one season the page just uses that season's folder (no copy), so all/ starts once a second season exists.
  const seasonDirs = index.seasons.map((x) => path.join(OUT, String(x.n))).filter((d) => fs.existsSync(path.join(d, "days")));
  if (seasonDirs.length > 1) {
    const all = [];
    for (const d of seasonDirs) for (const f of fs.readdirSync(path.join(d, "days"))) if (f.endsWith(".json")) { const x = readJ(path.join(d, "days", f), null); if (x && Array.isArray(x.games)) all.push(...x.games); }
    for (const g of all) { if (g.gm === undefined) g.gm = true; if (!g.k) g.k = "big"; }
    all.sort((a, b) => a.id - b.id);
    const ab = build(all, path.join(OUT, "all"), OW.c);
    index.all = { n: "all", name: "All time", games: all.length, players: ab.players, clubs: ab.clubs, seasons: index.seasons.map((x) => x.n) };
  } else delete index.all;
  // 🔎 a finished season without the deeper files (ranks, hot, innings) gets built once more from its saved games
  for (const x of index.seasons) { const d = path.join(OUT, String(x.n)); if (x.n === sn || !fs.existsSync(path.join(d, "days")) || fs.existsSync(path.join(d, "ranks"))) continue;
    const gs = fs.readdirSync(path.join(d, "days")).flatMap((f) => (readJ(path.join(d, "days", f), {}).games) || []); for (const g of gs) { if (g.gm === undefined) g.gm = true; if (!g.k) g.k = "big"; }
    build(gs.sort((a, b) => a.id - b.id), d, OW.c); }
  index.parks = PARKS;
  writeJ(path.join(OUT, "tidbits.json"), tidbits(games, OW.c, PARKS));   // ☀ for the Morning Round-Up
  { const R = readGames(OUT), L = betLines(R.games, PARKS), old = readJ(path.join(OUT, "lines.json"), null); if (old && old.games === L.games) L.at = old.at; writeJ(path.join(OUT, "lines.json"), L); }   // 🎰 SBSN Dinger lines by park (scripts/bet-lines.mjs)
  writeJ(path.join(OUT, "winprob.json"), winProb(readGames(OUT).games));   // 📈 win chance by inning, for the game pages
  if (added || wrote) index.updated_at = new Date().toISOString();
  writeJ(path.join(OUT, "index.json"), index);
  console.log(`Season ${sn}: ${listed} listed (${pages} pages${S.listed ? ", season total " + S.listed : ""}), ${todo.length} to read, ${added} added, ${games.length} kept, ${b.players} players, ${b.clubs} clubs, ${wrote} files changed${S.complete ? "" : " (backfill still going)"}.`);
  if (authFail) { console.log(authFail.message); process.exitCode = 1; }
}
if (import.meta.url === "file://" + process.argv[1]) main().catch((e) => { console.error(e); process.exit(1); });
