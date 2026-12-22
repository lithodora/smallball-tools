// 📈 Season Futures robot (Slip, Dec 21 2026: picked "Season Futures"; "fantasy section should have the betting too").
// Season-long Club Bucks lines on SmallBall's Pro Leagues: who wins a league, who goes up or down, club win totals.
// Odds come from simulating the rest of the season many times (each club's record so far, its stars, and how often it
// plays), with a little juice on top. Lines close LOCK_HOURS before the season ends and settle from the final table.
// The Hold the Hill script reads the file below and takes the bets (market SFUT); the page is smallball.club/fantasy/futures/.
//   in:  SmallBall /season + /season/standings (needs SB_COOKIE; falls back to docs/seasons/<n>/), docs/fantasy/rules.json (futures)
//   out: docs/fantasy/futures.json (this season's lines + results), docs/fantasy/futures/<season>.json (kept once settled)
// Runs as a step of the Real Stats workflow (.github/workflows/archive.yml). Read-only on SmallBall.
//   node scripts/season-futures.mjs [--out docs/fantasy] [--seasons docs/seasons] [--offline]
import fs from "fs";
import path from "path";
import { shown } from "./history.mjs";   // Slip's owner-name rule

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = arg("out", "docs/fantasy"), SNAP = arg("seasons", "docs/seasons"), OFFLINE = process.argv.includes("--offline");
const BASE = "https://play.smallball.com";
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return d; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const R = readJ(path.join(OUT, "rules.json"), {});
const F = Object.assign({ sims: 4000, vig: 0.08, lockHours: 24, minP: 0.02, maxP: 0.95, bubble: [0.12, 0.88],
  winner: [1, 2, 3, 4, 9], up: [2, 3, 4], down: [1, 2, 3], totals: [1, 2], games: { "1": 18, other: 20 }, maxTotals: 10, maxYesNo: 8 }, R.futures || {});

// ── SmallBall's table (live if we can, else the newest snapshot) ──
async function getJSON(p) {
  const r = await fetch(BASE + p, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools season futures (github.com/slipnsliders/smallball-tools)" }, COOKIE ? { Cookie: COOKIE } : {}) });
  if (!r.ok) throw new Error(p + " → " + r.status);
  return r.json();
}
async function live() {
  if (OFFLINE || !COOKIE) return null;
  try {
    const S = await getJSON("/season"), z = S && S.season; if (!z) return null;
    const want = [...new Set([].concat(F.winner, F.up, F.down, F.totals))], st = {};
    for (const id of want) { await sleep(500); st[id] = await getJSON("/season/standings?league=" + id); }
    return { season: z, leagues: S.leagues || [], standings: st, from: "live" };
  } catch (e) { console.log("Live read failed (" + e.message + "); using the snapshot."); return null; }
}
function snapshot(num) {
  const ix = readJ(path.join(SNAP, "index.json"), null);
  const n = num || (ix && (ix.latest || ix.current)) || fs.readdirSync(SNAP).filter((d) => /^\d+$/.test(d)).sort((a, b) => b - a)[0];
  const dir = path.join(SNAP, String(n)), s = readJ(path.join(dir, "season.json"), null), st = readJ(path.join(dir, "standings.json"), null), i2 = readJ(path.join(dir, "index.json"), {});
  if (!s || !st) return null;
  return { season: s.season, leagues: s.leagues || [], standings: st, from: "snapshot " + n, saved: i2.saved_at };
}
const sNum = (z) => Number((String(z.name || "").match(/\d+/) || [])[0]) || 0;

// ── Simulation ──
// Rank = most wins, then fewest losses (SmallBall's order); ties broken at random. Each unplayed fixture is played with
// the club's own pace so far; each game is won by log5 of the club's rating vs. the league's average club.
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function simLeague(rows, lg, frac, rand) {
  const cap = Number(F.games[String(lg.league_id)] || F.games.other) || 20;
  const act = rows.filter((x) => x.played > 0), avgStar = act.length ? act.reduce((a, x) => a + (x.star10 || 0), 0) / act.length : 5;
  const cl = rows.map((x) => {
    const base = Math.min(0.8, Math.max(0.2, 0.5 + 0.06 * ((x.star10 || avgStar) - avgStar)));
    const rate = (x.wins + 4 * base) / (x.played + 4);
    const left = Math.max(0, cap - x.played), pace = Math.min(1, (x.played + 1) / (cap * Math.max(frac, 0.05) + 2));
    return { x, rate, left, pace };
  });
  const avgR = cl.filter((c) => c.x.played > 0).reduce((a, c, _, arr) => a + c.rate / arr.length, 0) || 0.5;
  const pw = (a) => (a * (1 - avgR)) / (a * (1 - avgR) + avgR * (1 - a));
  const N = F.sims, out = cl.map(() => ({ top: 0, up: 0, down: 0, wins: [] }));
  const rise = Number(lg.rise) || 0, fall = Number(lg.fall) || 0, n = rows.length;
  for (let s = 0; s < N; s++) {
    const fin = cl.map((c, i) => {
      let w = c.x.wins, l = c.x.losses;
      for (let g = 0; g < c.left; g++) { if (rand() < c.pace) { if (rand() < pw(c.rate)) w++; else l++; } }
      return { i, w, l, t: rand() };
    }).sort((a, b) => b.w - a.w || a.l - b.l || a.t - b.t);
    fin.forEach((f, k) => { const o = out[f.i]; if (k === 0) o.top++; if (k < rise) o.up++; if (k >= n - fall) o.down++; o.wins.push(f.w); });
  }
  return cl.map((c, i) => ({ x: c.x, top: out[i].top / N, up: out[i].up / N, down: out[i].down / N, wins: out[i].wins.sort((a, b) => a - b) }));
}
const american = (p) => { p = Math.min(F.maxP, Math.max(0.01, p * (1 + F.vig))); const o = p >= 0.5 ? -100 * p / (1 - p) : 100 * (1 - p) / p; return Math.round(o / 5) * 5 || (p >= 0.5 ? -105 : 105); };
const r3 = (x) => Math.round(x * 1000) / 1000;
const LNAME = { 1: "First", 2: "Second", 3: "Third", 4: "Fourth", 5: "Fifth", 6: "Sixth", 7: "Seventh", 8: "Eighth", 9: "Junior" };

function buildLines(T, num) {
  const opened = Date.parse(T.season.opened_at), closes = Date.parse(T.season.closes_at), now = Date.now();
  const frac = Math.min(1, Math.max(0, (now - opened) / (closes - opened)));
  const markets = [], rand = rng(num * 7919);   // same seed every run: odds only move when the table (or the clock) does
  const lgOf = (id) => (T.leagues || []).find((l) => l.league_id === id) || { league_id: id, name: LNAME[id] };
  const sims = {};
  for (const id of [...new Set([].concat(F.winner, F.up, F.down, F.totals))]) {
    const d = T.standings[id], rows = d && (d.rows || d); if (!rows || !rows.length) continue;
    if (!rows.some((x) => x.played > 0)) continue;
    sims[id] = { lg: lgOf(id), res: simLeague(rows, lgOf(id), frac, rand) };
  }
  const nm = (id) => (LNAME[id] || (sims[id] && sims[id].lg.name) || ("League " + id)) + " League";
  const club = (x) => ({ team: x.team_id, club: x.name, owner: shown(x.owner_nick || ""), stars: x.star10, w: x.wins, l: x.losses });
  for (const id of F.winner) {
    const S = sims[id]; if (!S) continue;
    const top = S.res.filter((c) => c.top >= F.minP).sort((a, b) => b.top - a.top).slice(0, 10);
    if (!top.length) continue;
    const lines = top.map((c) => Object.assign(club(c.x), { id: `${num}-W-${id}-${c.x.team_id}`, q: `${c.x.name} win the ${nm(id)}`, p: r3(c.top), odds: american(c.top) }));
    markets.push({ id: `${num}-W-${id}`, kind: "W", lg: id, t: `🏆 Who wins the ${nm(id)}?`, lines });
  }
  const yn = (kind, id, word, key) => {
    const S = sims[id]; if (!S) return;
    const k = Number(kind === "U" ? S.lg.rise : S.lg.fall) || 0; if (!k) return;
    const lines = [];
    S.res.filter((c) => c[key] > F.bubble[0] && c[key] < F.bubble[1]).sort((a, b) => Math.abs(a[key] - 0.5) - Math.abs(b[key] - 0.5))
      .slice(0, F.maxYesNo).sort((a, b) => b[key] - a[key]).forEach((c) => {
      lines.push(Object.assign(club(c.x), { id: `${num}-${kind}-${id}-${c.x.team_id}-y`, q: `${c.x.name} ${word}: YES`, p: r3(c[key]), odds: american(c[key]) }));
      lines.push(Object.assign(club(c.x), { id: `${num}-${kind}-${id}-${c.x.team_id}-n`, q: `${c.x.name} ${word}: NO`, p: r3(1 - c[key]), odds: american(1 - c[key]) }));
    });
    if (lines.length) markets.push({ id: `${num}-${kind}-${id}`, kind, lg: id, t: kind === "U" ? `⬆ Moving up from the ${nm(id)} (top ${k})` : `⬇ Dropping out of the ${nm(id)} (bottom ${k})`, lines });
  };
  for (const id of F.up) yn("U", id, "move up from the " + nm(id), "up");
  for (const id of F.down) yn("D", id, "drop out of the " + nm(id), "down");
  for (const id of F.totals) {
    const S = sims[id]; if (!S) continue;
    const lines = [];
    S.res.filter((c) => c.x.played > 0).sort((a, b) => b.x.wins - a.x.wins).slice(0, F.maxTotals).forEach((c) => {
      // the half-win line closest to a coin flip
      let line = c.x.wins + 0.5, over = 1;
      for (let L = c.x.wins + 0.5; L < c.wins[c.wins.length - 1]; L++) {
        const o = c.wins.filter((w) => w > L).length / c.wins.length;
        if (Math.abs(o - 0.5) < Math.abs(over - 0.5)) { line = L; over = o; }
      }
      if (over < F.bubble[0] || over > F.bubble[1] || line <= c.x.wins) return;
      lines.push(Object.assign(club(c.x), { id: `${num}-T-${id}-${c.x.team_id}-o${line}`, q: `${c.x.name} over ${line} wins`, p: r3(over), odds: american(over), line }));
      lines.push(Object.assign(club(c.x), { id: `${num}-T-${id}-${c.x.team_id}-u${line}`, q: `${c.x.name} under ${line} wins`, p: r3(1 - over), odds: american(1 - over), line }));
    });
    if (lines.length) markets.push({ id: `${num}-T-${id}`, kind: "T", lg: id, t: `📊 ${nm(id)} win totals (Pro League games this season)`, lines });
  }
  return markets;
}

// ── Settling from the final table ──
function settle(ids, st) {
  const res = {};
  const rowsOf = (lg) => { const d = st[lg]; return d ? (d.rows || d) : null; };
  for (const id of ids) {
    const m = /^(\d+)-([WUDT])-(\d+)-(\w+?)(?:-(y|n|[ou][\d.]+))?$/.exec(id); if (!m) continue;
    const [, , kind, lg, who, side] = m, rows = rowsOf(lg); if (!rows || !rows.length) continue;
    const ord = rows.slice().sort((a, b) => (a.rank || 0) - (b.rank || 0));
    if (kind === "W") {
      const win = ord[0]; if (!win) continue;
      res[id] = String(win.team_id) === who ? "won" : "lost";
      continue;
    }
    const x = rows.find((r) => String(r.team_id) === who);
    if (!x) { res[id] = "void"; continue; }
    if (kind === "U" || kind === "D") { const hit = x.outlook === (kind === "U" ? "up" : "down"); res[id] = (side === "y") === hit ? "won" : "lost"; }
    if (kind === "T") { const line = Number(side.slice(1)); res[id] = (side[0] === "o") === (x.wins > line) ? "won" : "lost"; }
  }
  return res;
}

// ── Main ──
const file = path.join(OUT, "futures.json");
const prev = readJ(file, null);
const T = (await live()) || snapshot();
if (!T) { console.log("No season table to read."); process.exit(0); }
const num = sNum(T.season), closes = Date.parse(T.season.closes_at), lockAt = closes - F.lockHours * 3600000, now = Date.now();
let out = prev && prev.season === num ? prev : { v: 1, season: num, offered: [], results: {} };
if (prev && prev.season !== num) {
  // A new season: settle the old one from its last snapshot and keep a copy.
  const old = snapshot(prev.season);
  if (old) {
    prev.results = Object.assign({}, prev.results || {}, settle(prev.offered || [], old.standings));
    prev.settled = new Date().toISOString(); prev.open = false; prev.settledFrom = old.from + (old.saved ? " (saved " + old.saved + ")" : "");
    fs.mkdirSync(path.join(OUT, "futures"), { recursive: true });
    fs.writeFileSync(path.join(OUT, "futures", prev.season + ".json"), JSON.stringify(prev));
    out.past = { season: prev.season, results: prev.results };
    console.log(`Season ${prev.season} futures settled: ${Object.keys(prev.results).length} lines.`);
  }
}
Object.assign(out, { season: num, seasonId: T.season.season_id, opened: T.season.opened_at, closes: T.season.closes_at, lockAt: new Date(lockAt).toISOString(), from: T.from });
if (now < lockAt) {
  out.markets = buildLines(T, num);
  const seen = new Set(out.offered || []);
  out.markets.forEach((mk) => mk.lines.forEach((l) => seen.add(l.id)));
  out.offered = [...seen];
  out.open = true;
  out.updated = new Date().toISOString();
} else out.open = false;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(file, JSON.stringify(out));
console.log(`Season ${num} futures: ${(out.markets || []).length} markets, ${(out.markets || []).reduce((a, m) => a + m.lines.length, 0)} lines, ${out.open ? "open" : "locked"} (from ${T.from}).`);
