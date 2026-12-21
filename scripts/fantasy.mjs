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
  return x[C.ip] * P.inning + (x[C.ka] || 0) * P.k + (x[C.ra] || 0) * P.run + (x[C.ha] || 0) * P.hit + (x[C.bba] || 0) * P.walk
    + (x[C.hra] || 0) * P.hrAllowed + (x[C.w] ? P.win : 0) + (x[C.w] && !x[C.ra] ? P.shutout : 0);
}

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
      const rows = (p.gl || []).filter((x) => modeOK(x[C.f], R.games, "any"));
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

// Test prices: last season's points per game (or this season's when he's new), placed by percentile within his role.
function prices(cur, prev) {
  const PR = R.price, out = {};
  for (const role of ["H", "P"]) {
    const ppg = (m) => m && m.role === role && m.games.length >= PR.minGames ? m.games.reduce((s, g) => s + g.pts, 0) / m.games.length : null;
    const base = Object.entries(cur).filter(([, m]) => m.role === role).map(([id, m]) => [id, ppg(prev[id]) ?? ppg(m)]);
    const known = base.filter(([, v]) => v != null).sort((a, b) => a[1] - b[1]);
    known.forEach(([id], i) => { const pct = known.length > 1 ? i / (known.length - 1) : 0.5; out[id] = Math.round(PR.low + (PR.high - PR.low) * pct * pct); });
    for (const [id, v] of base) if (v == null) out[id] = PR.unknown;
  }
  return out;
}

// Best roster under the cap so far (hindsight, for tuning): pick k men per role by knapsack on price, then cap men per club.
function bestRoster(pool) {
  const RO = R.roster, cap = R.price.cap;
  const best = (cands, k) => {   // dp[j][b] = best points with j men costing exactly b
    const dp = Array.from({ length: k + 1 }, () => new Array(cap + 1).fill(-Infinity)), pick = Array.from({ length: k + 1 }, () => Array.from({ length: cap + 1 }, () => null));
    dp[0][0] = 0; pick[0][0] = [];
    for (const m of cands) for (let j = k; j >= 1; j--) for (let b = cap; b >= m.$; b--) {
      const v = dp[j - 1][b - m.$] + m.pts; if (v > dp[j][b]) { dp[j][b] = v; pick[j][b] = pick[j - 1][b - m.$].concat([m]); }
    }
    return dp[k].map((v, b) => ({ v, b, men: pick[k][b] }));
  };
  const ban = new Set();
  for (let tries = 0; tries < 12; tries++) {
    const H = pool.filter((m) => m.role === "H" && !ban.has(m.id)).sort((a, b) => b.pts - a.pts).slice(0, 120);
    const P = pool.filter((m) => m.role === "P" && !ban.has(m.id)).sort((a, b) => b.pts - a.pts).slice(0, 60);
    const bh = best(H, RO.hitters), bp = best(P, RO.pitchers);
    const bhUpTo = []; let run = null; for (const x of bh) { if (!run || x.v > run.v) run = x; bhUpTo.push(run); }
    let top = null;
    for (const p of bp) if (p.men && p.v > -Infinity) { const h = bhUpTo[cap - p.b]; if (h && h.men && (!top || h.v + p.v > top.v)) top = { v: h.v + p.v, men: h.men.concat(p.men) }; }
    if (!top) return null;
    const byClub = {}; top.men.forEach((m) => (byClub[m.t] = byClub[m.t] || []).push(m));
    const over = Object.values(byClub).find((a) => a.length > RO.perClub);
    if (!over) return { pts: r2(top.v), spent: top.men.reduce((s, m) => s + m.$, 0), men: top.men.map((m) => m.id) };
    ban.add(over.sort((a, b) => a.pts - b.pts)[0].id);
  }
  return null;
}

const index = readJ(path.join(RS, "index.json"), { seasons: [] });
const seasons = (index.seasons || []).map((s) => s.n).sort((a, b) => b - a);
const season = Number(arg("season", seasons[0]));
const st = readJ(path.join(SEAS, String(season), "standings.json"), {}), sn = readJ(path.join(SEAS, String(season), "season.json"), {});
const LG = Object.fromEntries((sn.leagues || []).map((l) => [l.league_id, l.name]));
const clubs = {};   // Pro League clubs only (league 0 is the BigLeague)
for (const t of Object.values(st)) if (t && t.league > 0) for (const row of t.rows || []) clubs[row.team_id] = { n: row.name, lg: t.league, s10: row.star10, pl: row.played || 0 };
const { men, days } = seasonMen(season), prev = seasonMen(season - 1).men;
// Active clubs (Slip, Dec 20: "picking players from active teams who play all games"): a club must keep pace with its
// Pro League (played at least active.share of the most any club in its league has played, and active.minPlayed) and have
// played any game in the last active.recentDays Eastern days (Real Stats club files).
const A = R.active || { share: 0, minPlayed: 0, recentDays: 99 }, lgMax = {};
for (const c of Object.values(clubs)) lgMax[c.lg] = Math.max(lgMax[c.lg] || 0, c.pl);
const lastDay = {}, recent = new Set(days.slice(-A.recentDays));
const cdir = path.join(RS, String(season), "clubs");
if (fs.existsSync(cdir)) for (const f of fs.readdirSync(cdir)) { const d = readJ(path.join(cdir, f), null); if (d && d.c) for (const [id, c] of Object.entries(d.c)) for (const g of c.g || []) { const day = (d.days || [])[g[1]]; if (day && (!lastDay[id] || day > lastDay[id])) lastDay[id] = day; } }
for (const [id, c] of Object.entries(clubs)) { c.last = lastDay[id] || ""; c.on = c.pl >= A.minPlayed && c.pl >= A.share * (lgMax[c.lg] || 0) && recent.has(c.last); }
const inPool = Object.fromEntries(Object.entries(men).filter(([, m]) => clubs[m.t]));
const $ = prices(inPool, prev);
const today = days[days.length - 1] || "";
const pool = Object.entries(inPool).map(([id, m]) => {
  const pts = r2(m.games.reduce((s, g) => s + g.pts, 0)), G = m.games.length;
  const day = r2(m.games.filter((g) => g.d === today).reduce((s, g) => s + g.pts, 0));
  const top = m.games.reduce((b, g) => (!b || g.pts > b.pts ? g : b), null);
  return { id: +id, n: m.n, t: m.t, role: m.role, G, pts, ppg: G ? r2(pts / G) : 0, day, hi: top ? top.pts : 0, $: $[id] };
});
const singles = [];
for (const [id, m] of Object.entries(inPool)) for (const g of m.games) singles.push([+id, g.g, g.d, g.o, g.pts]);
singles.sort((a, b) => b[4] - a[4]);
const roster = bestRoster(pool.filter((m) => m.G > 0 && clubs[m.t].on));
const board = {
  v: 1, season, name: sn.season ? sn.season.name : "Season " + season, closes_at: sn.season ? sn.season.closes_at : null, updated: new Date().toISOString(), today, days,
  games: R.games, leagues: LG,
  clubs: Object.fromEntries(Object.entries(clubs).map(([id, c]) => [id, [c.n, c.lg, c.s10, c.pl, c.on ? 1 : 0, c.last]])),
  ccols: ["n", "lg", "s10", "played", "active", "last"], lgMax,
  cols: ["id", "n", "t", "role", "G", "pts", "ppg", "day", "hi", "$"],
  men: pool.sort((a, b) => b.pts - a.pts).map((m) => [m.id, m.n, m.t, m.role, m.G, m.pts, m.ppg, m.day, m.hi, m.$]),
  single: singles.slice(0, 40), best: roster,
};
// keep the old "updated" time when nothing else changed, so the robot doesn't commit every half hour for nothing
const oldB = readJ(path.join(OUT, String(season), "board.json"), null);
if (oldB && JSON.stringify({ ...oldB, updated: 0 }) === JSON.stringify({ ...board, updated: 0 })) board.updated = oldB.updated;
let n = writeJ(path.join(OUT, String(season), "board.json"), board);
n += writeJ(path.join(OUT, "index.json"), { v: 1, seasons: [season, ...seasons.filter((s) => s !== season && fs.existsSync(path.join(OUT, String(s), "board.json")))], current: season });
console.log(`Fantasy ${board.name}: ${pool.length} men on ${Object.keys(clubs).length} Pro League clubs (${Object.values(clubs).filter((c) => c.on).length} active), ${singles.length} scored games, ${n} file(s) changed.`);
