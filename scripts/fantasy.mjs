// 🏆 SmallBall Fantasy robot (test scoring board, Slip's ask Dec 20 2026): turns the Real Stats game logs into fantasy
// points for every man on a Pro League club, counting only Good matches+ games (rules.json "games").
// Nothing new is read from SmallBall: it reads the repo's own files.
//   in:  docs/fantasy/rules.json (all the tunable numbers), docs/realstats/<season>/players/*.json, docs/seasons/<season>/standings.json
//   out: docs/fantasy/index.json, docs/fantasy/<season>/board.json
// Runs as a step of the Real Stats workflow (.github/workflows/archive.yml) after each read.
//   node scripts/fantasy.mjs [--season 486] [--rs docs/realstats] [--out docs/fantasy]
import fs from "fs";
import path from "path";
import { C, modeOK } from "../docs/realstats/stats.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const RS = arg("rs", "docs/realstats"), OUT = arg("out", "docs/fantasy"), SEAS = arg("seasons", "docs/seasons");
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return d; } };
const writeJ = (f, o) => { const s = JSON.stringify(o); let old = null; try { old = fs.readFileSync(f, "utf8"); } catch (_) {}
  if (old !== s) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); return 1; } return 0; };
const R = readJ(path.join(OUT, "rules.json"), null);
if (!R) { console.log("No docs/fantasy/rules.json"); process.exit(0); }
const r2 = (x) => Math.round(x * 100) / 100;

// One game-log row -> fantasy points. Pitchers score their pitching line only; everyone else their batting line.
export function hitPts(x, H = R.hit) {
  const h = x[C.h], b2 = x[C.b2], b3 = x[C.b3], hr = x[C.hr];
  return (h - b2 - b3 - hr) * H.single + b2 * H.double + b3 * H.triple + hr * H.hr + x[C.rbi] * H.rbi + x[C.bb] * H.bb + x[C.k] * H.k;
}
export function pitchPts(x, P = R.pitch) {
  if (!(x[C.ip] > 0)) return 0;
  return (P.game || 0) + x[C.ip] * (P.inning || 0) + (x[C.ka] || 0) * P.k + (x[C.ra] || 0) * P.run + (x[C.ha] || 0) * P.hit + (x[C.bba] || 0) * P.walk
    + (x[C.hra] || 0) * P.hrAllowed + (x[C.w] ? P.win : 0) + (x[C.w] && !x[C.ra] ? P.shutout : 0);
}

// Club -> owner (Real Stats owners.json). A game between two clubs of the same owner never scores (Slip, Dec 21:
// "poke holes": 7.7% of Season 486's counted games were an owner playing himself, and they scored more).
const OWN = (readJ(path.join(RS, "owners.json"), { c: {} }).c) || {};
const sameOwner = (a, b) => { const x = (OWN[a] || {}).o, y = (OWN[b] || {}).o; return !!x && x === y; };
// Every man in one season: role (P = mostly pitched), games and points in counted games.
function seasonMen(season) {
  const dir = path.join(RS, String(season), "players"), men = {};
  if (!fs.existsSync(dir)) return { men, days: [] };
  let days = [];
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith(".json")) continue;
    const d = readJ(path.join(dir, f), null); if (!d || !d.p) continue;
    if (d.days && d.days.length > days.length) days = d.days;
    for (const [id, p] of Object.entries(d.p)) {
      const rows = (p.gl || []).filter((x) => modeOK(x[C.f], R.games, "any") && !sameOwner(p.t, x[C.o]));
      const pitched = (p.gl || []).filter((x) => x[C.pos] === "P").length, role = pitched * 2 > (p.gl || []).length ? "P" : "H";
      // per-day cap (rules.perDay.games): only his first N counted games of each Eastern day score (lower game id = earlier)
      const cap = (R.perDay && R.perDay.games) || Infinity, seen = {};
      const games = rows.filter((x) => role === "P" ? x[C.ip] > 0 : x[C.pos] !== "P").sort((a, b) => a[C.g] - b[C.g])
        .filter((x) => (seen[x[C.d]] = (seen[x[C.d]] || 0) + 1) <= cap)
        .map((x) => ({ g: x[C.g], d: (d.days || [])[x[C.d]], o: x[C.o], pts: r2(role === "P" ? pitchPts(x) : hitPts(x)) }));
      men[id] = { n: p.n, t: p.t, role, games };
    }
  }
  return { men, days };
}

// Prices: last season's points per game (the season before if he played too little, or this season's when he's new), placed by percentile within his role.
function prices(cur, prev, prev2 = {}) {
  const PR = R.price, out = {};
  for (const role of ["H", "P"]) {
    const ppg = (m) => m && m.role === role && m.games.length >= PR.minGames ? m.games.reduce((s, g) => s + g.pts, 0) / m.games.length : null;
    const base = Object.entries(cur).filter(([, m]) => m.role === role).map(([id, m]) => [id, ppg(prev[id]) ?? ppg(prev2[id]) ?? ppg(m)]);
    const known = base.filter(([, v]) => v != null).sort((a, b) => a[1] - b[1]);
    known.forEach(([id], i) => { const pct = known.length > 1 ? i / (known.length - 1) : 0.5; out[id] = Math.round(PR.low + (PR.high - PR.low) * pct * pct); });
    for (const [id, v] of base) if (v == null) out[id] = PR.unknown;
  }
  return out;
}

// Which roster slots a man may fill: his club's level slot, plus every Flex slot (rules.roster.slots, lg [] = any level).
export const slotOK = (slot, lg) => !slot.lg.length || slot.lg.includes(lg);

// Best roster so far (hindsight, for tuning): fill rules.roster.slots in order, exactly roster.pitchers pitchers,
// inside the cap, at most roster.perClub men per club, nobody twice. DP over (money spent, pitchers so far); club and
// duplicate limits are fixed by banning the weaker clash and solving again.
export function bestRoster(pool, lgOf) {
  const RO = R.roster, cap = R.price.cap || 999, NP = RO.pitchers;
  const ban = new Set();   // "slotIndex:id"
  for (let tries = 0; tries < 40; tries++) {
    const cand = RO.slots.map((sl, si) => {
      const ok = pool.filter((m) => slotOK(sl, lgOf(m.t)) && !ban.has(si + ":" + m.id));
      return ok.filter((m) => m.role === "H").sort((a, b) => b.pts - a.pts).slice(0, 40).concat(ok.filter((m) => m.role === "P").sort((a, b) => b.pts - a.pts).slice(0, 15));
    });
    let st = new Map([["0|0", { v: 0, men: [] }]]);
    for (let si = 0; si < cand.length; si++) {
      const nx = new Map();
      for (const [key, cur] of st) { const [sp, np] = key.split("|").map(Number);
        for (const m of cand[si]) { const s2 = sp + m.$, p2 = np + (m.role === "P" ? 1 : 0); if (s2 > cap || p2 > NP) continue;
          const k2 = s2 + "|" + p2, v = cur.v + m.pts, o = nx.get(k2); if (!o || v > o.v) nx.set(k2, { v, men: cur.men.concat([[si, m]]) }); } }
      st = nx;
    }
    let top = null; for (const [key, x] of st) if (+key.split("|")[1] === NP && (!top || x.v > top.v)) top = x;
    if (!top) return null;
    const seen = {}, club = {}; let clash = null;
    for (const [si, m] of top.men) { if (seen[m.id] != null) { clash = [si, m]; break; } seen[m.id] = si; (club[m.t] = club[m.t] || []).push([si, m]); }
    if (!clash) { const over = Object.values(club).find((a) => a.length > RO.perClub); if (over) clash = over.sort((a, b) => a[1].pts - b[1].pts)[0]; }
    if (!clash) return { pts: r2(top.v), spent: top.men.reduce((s, [, m]) => s + m.$, 0), men: top.men.map(([si, m]) => [si, m.id]) };
    ban.add(clash[0] + ":" + clash[1].id);
  }
  return null;
}

// Test teams (docs/fantasy/test-teams.json): season standings by total points from rules.test.start on. No matchups:
// Pro League games are too spread out, so the PL game is season-long only (Slip, Dec 21: "No PL weekly matchup").
function testLeague(T, dayPts, allDays) {
  if (!T || !T.teams || !T.teams.length) return null;
  const days = allDays.filter((d) => d >= T.start), teams = T.teams.map((t) => ({ ...t, total: 0, byDay: {} }));
  for (const tm of teams) for (const d of days) { const v = r2(tm.men.reduce((s, [, id]) => s + ((dayPts[id] || {})[d] || 0), 0)); tm.byDay[d] = v; tm.total = r2(tm.total + v); }
  return { start: T.start, teams };
}

const index = readJ(path.join(RS, "index.json"), { seasons: [] });
// The newest season that has SmallBall's table saved (docs/seasons/<n>/standings.json). On opening night of a new
// season Real Stats may not have read a single game yet, so its list alone isn't enough (Season 487 premiere, Jan 1).
const snapSeasons = fs.existsSync(SEAS) ? fs.readdirSync(SEAS).filter((d) => /^\d+$/.test(d) && fs.existsSync(path.join(SEAS, d, "standings.json"))).map(Number) : [];
const seasons = [...new Set((index.seasons || []).map((s) => Number(s.n)).concat(snapSeasons))].sort((a, b) => b - a);
const season = Number(arg("season", seasons.find((n) => snapSeasons.includes(n)) || seasons[0]));
const st = readJ(path.join(SEAS, String(season), "standings.json"), {}), sn = readJ(path.join(SEAS, String(season), "season.json"), {});
const LG = Object.fromEntries((sn.leagues || []).map((l) => [l.league_id, l.name]));
const clubs = {};   // Pro League clubs only (league 0 is the BigLeague)
for (const t of Object.values(st)) if (t && t.league > 0) for (const row of t.rows || []) clubs[row.team_id] = { n: row.name, lg: t.league, s10: row.star10, pl: row.played || 0 };
const { men, days } = seasonMen(season), prev = seasonMen(season - 1).men;
// Opening night: nobody has played yet, so every man who played for a Pro League club last season and whose club is in
// a Pro League now is in the pool with no games (priced from last season), until he plays this season.
for (const [id, m] of Object.entries(prev)) if (!men[id] && clubs[m.t]) men[id] = { n: m.n, t: m.t, role: m.role, games: [] };
// Active clubs (Slip, Dec 20: "picking players from active teams who play all games"): a club must keep pace with its
// Pro League (played at least active.share of the most any club in its league has played, and active.minPlayed) and have
// played any game in the last active.recentDays Eastern days (Real Stats club files).
const A = R.active || { share: 0, minPlayed: 0, recentDays: 99 }, lgMax = {};
for (const c of Object.values(clubs)) lgMax[c.lg] = Math.max(lgMax[c.lg] || 0, c.pl);
const etDay = (ms) => new Date(ms).toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const lastDay = {}, recent = new Set(days.slice(-A.recentDays));
for (let i = 0; i < A.recentDays; i++) recent.add(etDay(Date.now() - i * 864e5));   // the last few Eastern days, read or not
for (const sn0 of [season - 1, season]) {
  const cdir = path.join(RS, String(sn0), "clubs");
  if (fs.existsSync(cdir)) for (const f of fs.readdirSync(cdir)) { const d = readJ(path.join(cdir, f), null); if (d && d.c) for (const [id, c] of Object.entries(d.c)) for (const g of c.g || []) { const day = (d.days || [])[g[1]]; if (day && (!lastDay[id] || day > lastDay[id])) lastDay[id] = day; } }
}
// The first active.graceDays of a season, nobody has kept pace yet: a club only needs a game in the last few days.
const opened = Date.parse((sn.season || {}).opened_at || "") || 0, grace = opened && Date.now() - opened < (A.graceDays || 0) * 864e5;
for (const [id, c] of Object.entries(clubs)) { c.last = lastDay[id] || ""; c.on = (grace || (c.pl >= A.minPlayed && c.pl >= A.share * (lgMax[c.lg] || 0))) && recent.has(c.last); }
const inPool = Object.fromEntries(Object.entries(men).filter(([, m]) => clubs[m.t]));
const $ = prices(inPool, prev, seasonMen(season - 2).men);   // two seasons back for men with too few games last season
const today = days[days.length - 1] || etDay(Date.now()), B_TODAY = today;
const pool = Object.entries(inPool).map(([id, m]) => {
  const pts = r2(m.games.reduce((s, g) => s + g.pts, 0)), G = m.games.length;
  const day = r2(m.games.filter((g) => g.d === today).reduce((s, g) => s + g.pts, 0));
  const top = m.games.reduce((b, g) => (!b || g.pts > b.pts ? g : b), null);
  return { id: +id, n: m.n, t: m.t, role: m.role, G, pts, ppg: G ? r2(pts / G) : 0, day, hi: top ? top.pts : 0, $: $[id] };
});
const singles = [];
for (const [id, m] of Object.entries(inPool)) for (const g of m.games) singles.push([+id, g.g, g.d, g.o, g.pts]);
singles.sort((a, b) => b[4] - a[4]);
const roster = bestRoster(pool.filter((m) => m.G > 0 && clubs[m.t].on), (t) => clubs[t].lg);
const dayPts = {};
for (const [id, m] of Object.entries(inPool)) for (const g of m.games) { const x = dayPts[id] = dayPts[id] || {}; x[g.d] = r2((x[g.d] || 0) + g.pts); }
const TT = readJ(path.join(OUT, "test-teams.json"), null);
const test = TT && (!TT.season || TT.season === season) ? testLeague(TT, dayPts, days) : null;
// Real rosters saved on the pick page (bot /fantasy). Each man scores from his start day (the day after he was picked).
const BOT = arg("bot", "https://smallball-bot.bamafan425.workers.dev");
let league = (readJ(path.join(OUT, String(season), "board.json"), {}) || {}).league || null;
try {
  const r = await fetch(BOT + "/fantasy?s=" + season, { headers: { "User-Agent": "SmallBall-Tools Fantasy robot" } });
  if (r.ok) { const j = await r.json();
    // men who were swapped out keep what they scored while on the team: [slot, id, from, until (not counted), points]
    const ptsIn = (id, from, until) => r2(Object.entries(dayPts[id] || {}).reduce((s, [d, v]) => s + (d >= from && (!until || d < until) ? v : 0), 0));
    league = { teams: (j.rosters || []).map((t) => { const men = t.men.map(([si, id, from]) => [si, id, from, ptsIn(id, from)]);
      const past = (t.past || []).map(([si, id, from, until]) => [si, id, from, until, ptsIn(id, from, until)]).filter((x) => x[4] !== 0);
      return { id: t.id, name: t.name, swaps: t.swaps || 0, past, total: r2(men.reduce((s, m) => s + m[3], 0) + past.reduce((s, m) => s + m[4], 0)), day: r2(t.men.reduce((s, [, id, from]) => s + (B_TODAY >= from ? ((dayPts[id] || {})[B_TODAY] || 0) : 0), 0)), men }; })
      .sort((a, b) => b.total - a.total || b.day - a.day) };
  } else console.log("Rosters: the bot said " + r.status + "; keeping the last copy.");
} catch (e) { console.log("Rosters: couldn't reach the bot (" + e.message + "); keeping the last copy."); }
const board = {
  v: 1, season, name: sn.season ? sn.season.name : "Season " + season, closes_at: sn.season ? sn.season.closes_at : null, updated: new Date().toISOString(), today, days,
  games: R.games, leagues: LG, live: season >= (R.launch || 487) ? 1 : 0, grace: grace ? 1 : 0,
  clubs: Object.fromEntries(Object.entries(clubs).map(([id, c]) => [id, [c.n, c.lg, c.s10, c.pl, c.on ? 1 : 0, c.last]])),
  ccols: ["n", "lg", "s10", "played", "active", "last"], lgMax,
  cols: ["id", "n", "t", "role", "G", "pts", "ppg", "day", "hi", "$"],
  men: pool.sort((a, b) => b.pts - a.pts).map((m) => [m.id, m.n, m.t, m.role, m.G, m.pts, m.ppg, m.day, m.hi, m.$]),
  single: singles.slice(0, 40), best: roster, test, league,
};
// keep the old "updated" time when nothing else changed, so the robot doesn't commit every half hour for nothing
const oldB = readJ(path.join(OUT, String(season), "board.json"), null);
if (oldB && JSON.stringify({ ...oldB, updated: 0 }) === JSON.stringify({ ...board, updated: 0 })) board.updated = oldB.updated;
let n = writeJ(path.join(OUT, String(season), "board.json"), board);
n += writeJ(path.join(OUT, "index.json"), { v: 1, seasons: [season, ...seasons.filter((s) => s !== season && fs.existsSync(path.join(OUT, String(s), "board.json")))], current: season });
console.log(`Fantasy ${board.name}: ${pool.length} men on ${Object.keys(clubs).length} Pro League clubs (${Object.values(clubs).filter((c) => c.on).length} active), ${singles.length} scored games, ${n} file(s) changed.`);
