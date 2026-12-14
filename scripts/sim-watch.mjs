// 📈 Sim Watch (Dec 13, 2026, SBSN show rebuild phase 5). Slip's calls: weekly, only when something moved past a
// threshold, Slip reads it before it airs, and the tone only reports what the numbers show (never "broken", "unfair" or
// "rigged", never blames the developers).
//
// Two parts:
//  1. simDays(W, prev): the Player leaders robot (player-leaders.mjs) calls it after each run. From the season's club
//     game lines (W.L) it adds up every BigLeague and ProLeague game by day (Mountain time) into docs/players/sim.json:
//     games, runs, hits, at bats, doubles, triples, homers, walks, strikeouts, errors, extra-inning games, one-run games,
//     shutouts, blowouts (7+). Earlier days (past seasons) are kept from the old file, newest 150 days.
//  2. watch(sim, now): last full week (Monday to Sunday, Mountain) against the four weeks before it. A number makes the
//     segment only when it moved at least 8% AND the change is far bigger than chance (z ≥ 3). Writes
//     docs/players/simwatch.json: the edition (flags, every number, a plain draft script) + the last 12 editions.
//     The Producer Desk shows it on 🗞️ Stories; nothing airs until Slip presses ✅ I read it.
//
//   node scripts/sim-watch.mjs [--sim docs/players/sim.json] [--out docs/players/simwatch.json]
import fs from "fs";
import { fileURLToPath } from "url";

const MT = 7 * 3600e3;   // Mountain Standard Time (the season runs in winter; one hour off in summer is fine for daily buckets)
const dayOf = (sec) => new Date(sec * 1000 - MT).toISOString().slice(0, 10);
const KEYS = ["g", "r", "h", "ab", "b2", "b3", "hr", "bb", "k", "e", "xi", "one", "so", "blow"];

// W.L[club] = [[game id, finished (s), good, res, r, ra, ab, h, b2, b3, hr, bb, k, e, ip, ha, bba, ka, hra], …]
export function simDays(W, prev) {
  const games = {};
  for (const lines of Object.values((W && W.L) || {})) for (const L of lines) {
    const g = games[L[0]] = games[L[0]] || { at: L[1], s: [] }; if (g.s.length < 2) g.s.push(L);
  }
  const D = {};
  for (const g of Object.values(games)) {
    if (g.s.length < 2 || !g.at) continue;   // only games with both clubs' lines
    const [a, b] = g.s, d = dayOf(g.at), o = D[d] = D[d] || Object.fromEntries(KEYS.map((k) => [k, 0]));
    o.g++; o.r += a[4] + b[4];
    for (const [k, i] of [["ab", 6], ["h", 7], ["b2", 8], ["b3", 9], ["hr", 10], ["bb", 11], ["k", 12], ["e", 13]]) o[k] += (a[i] || 0) + (b[i] || 0);
    const m = Math.abs(a[4] - b[4]);
    if (Math.max(a[14] || 0, b[14] || 0) >= 9.9) o.xi++;
    if (m === 1) o.one++;
    if (Math.min(a[4], b[4]) === 0) o.so++;
    if (m >= 7) o.blow++;
  }
  const days = Object.assign({}, (prev && prev.days) || {}, D);
  const keep = Object.keys(days).sort().slice(-150);
  return { v: 1, updated_at: new Date().toISOString(), tz: "America/Denver (days run midnight to midnight, Mountain)", note: "BigLeague and ProLeague games only (the Player leaders robot)", days: Object.fromEntries(keep.map((d) => [d, days[d]])) };
}

// the numbers we watch: per game (Poisson), a share of games (binomial), or batting average (binomial on at bats)
const WATCH = [
  { k: "rpg", subj: "Runs", name: "Runs per game", unit: "runs a game", kind: "pg", num: "r", say: (n) => `${n} a game` },
  { k: "hrpg", subj: "Home runs", name: "Home runs per game", unit: "homers a game", kind: "pg", num: "hr", say: (n) => `${n} a game` },
  { k: "kpg", subj: "Strikeouts", name: "Strikeouts per game", unit: "strikeouts a game", kind: "pg", num: "k", say: (n) => `${n} a game` },
  { k: "bbpg", subj: "Walks", name: "Walks per game", unit: "walks a game", kind: "pg", num: "bb", say: (n) => `${n} a game` },
  { k: "epg", subj: "Errors", name: "Errors per game", unit: "errors a game", kind: "pg", num: "e", say: (n) => `${n} a game` },
  { k: "avg", subj: "The league batting average", name: "League batting average", unit: "", kind: "avg", say: (n) => `a ${String(n).replace(/^0/, "")} batting average` },
  { k: "xi", subj: "Extra-inning games", name: "Extra-inning games", unit: "% of games", kind: "pct", num: "xi", say: (n) => `${n} percent of games going to extra innings` },
  { k: "one", subj: "One-run games", name: "One-run games", unit: "% of games", kind: "pct", num: "one", say: (n) => `${n} percent of games decided by one run` },
  { k: "so", subj: "Shutouts", name: "Shutouts", unit: "% of games", kind: "pct", num: "so", say: (n) => `${n} percent of games ending in a shutout` },
  { k: "blow", subj: "Blowouts", name: "Blowouts (7+ runs)", unit: "% of games", kind: "pct", num: "blow", say: (n) => `${n} percent of games won by seven or more` },
];
const sum = (days, from, to) => { const o = Object.fromEntries(KEYS.map((k) => [k, 0])); let n = 0;
  for (const [d, x] of Object.entries(days)) if (d >= from && d <= to) { n++; for (const k of KEYS) o[k] += +x[k] || 0; } o.days = n; return o; };
const addDays = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const r2 = (x) => Math.round(x * 100) / 100, r3 = (x) => Math.round(x * 1000) / 1000, r1 = (x) => Math.round(x * 10) / 10;
const longDay = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });

export function watch(sim, now, opt) {
  const o = Object.assign({ minPct: 8, minZ: 3, minWeek: 300, minBase: 600 }, opt || {});
  const today = dayOf(Math.floor((now || Date.now()) / 1000)), dow = new Date(today + "T12:00:00Z").getUTCDay();   // 0 Sunday
  const to = addDays(today, -(dow === 0 ? 7 : dow)), from = addDays(to, -6), bTo = addDays(from, -1), bFrom = addDays(from, -28);
  const days = (sim && sim.days) || {}, A = sum(days, from, to), B = sum(days, bFrom, bTo);
  const ed = { wk: from, from, to, base: [bFrom, bTo], games: A.g, base_games: B.g, base_days: B.days, made_at: new Date(now || Date.now()).toISOString(), all: [], flags: [] };
  for (const w of WATCH) {
    let now1, was, z;
    if (w.kind === "pg") { if (!A.g || !B.g) continue; now1 = A[w.num] / A.g; was = B[w.num] / B.g; z = was > 0 ? (now1 - was) / Math.sqrt(was / A.g) : 0; }
    else if (w.kind === "avg") { if (!A.ab || !B.ab) continue; now1 = A.h / A.ab; was = B.h / B.ab; z = (now1 - was) / Math.sqrt(was * (1 - was) / A.ab); }
    else { if (!A.g || !B.g) continue; now1 = A[w.num] / A.g; was = B[w.num] / B.g; z = was > 0 && was < 1 ? (now1 - was) / Math.sqrt(was * (1 - was) / A.g) : 0; }
    const pct = was ? (now1 - was) / was * 100 : 0;
    const show = (x) => w.kind === "avg" ? r3(x).toFixed(3) : w.kind === "pct" ? r1(x * 100) : r2(x);
    const row = { k: w.k, name: w.name, unit: w.unit, now: show(now1), was: show(was), pct: Math.round(pct), z: r1(z), up: now1 > was };
    ed.all.push(row);
    if (A.g >= o.minWeek && B.g >= o.minBase && Math.abs(pct) >= o.minPct && Math.abs(z) >= o.minZ) {
      const was1 = w.kind === "avg" ? String(row.was).replace(/^0/, "") : row.was + (w.kind === "pct" ? " percent" : "");
      row.line = `${w.subj} ${w.kind === "avg" ? "is" : "are"} ${row.up ? "up" : "down"}: ${w.say(row.now)} this week, from ${was1} over the four weeks before. That's about ${Math.abs(row.pct)} percent ${w.kind === "avg" ? (row.up ? "higher" : "lower") : row.up ? "more" : "fewer"}.`;
      ed.flags.push(row);
    }
  }
  ed.flags.sort((a, b) => Math.abs(b.z) - Math.abs(a.z)); ed.flags = ed.flags.slice(0, 3);
  ed.status = A.g < o.minWeek || B.g < o.minBase ? "thin" : ed.flags.length ? "news" : "quiet";
  ed.lines = ed.status !== "news" ? [] : [
    `Time for Sim Watch, our weekly look at how the games are playing. This is the week of ${longDay(from)}, ${A.g.toLocaleString("en-US")} league games.`,
    ...ed.flags.map((f) => f.line),
    `That's just what the numbers show. We'll keep an eye on it next week.`,
  ];
  ed.rule = `Shows when a number moved ${o.minPct}%+ and far more than chance (z ≥ ${o.minZ}), with ${o.minWeek}+ games this week and ${o.minBase}+ in the four weeks before.`;
  return ed;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
  const SIM = arg("sim", "docs/players/sim.json"), OUT = arg("out", "docs/players/simwatch.json");
  let sim = null; try { sim = JSON.parse(fs.readFileSync(SIM, "utf8")); } catch (_) {}
  if (!sim) { console.log("Sim Watch: no sim.json yet"); process.exit(0); }
  let prev = null; try { prev = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (_) {}
  const ed = watch(sim, Date.now()), hist = ((prev && prev.history) || []).filter((x) => x.wk !== ed.wk);
  const cur = prev && prev.edition && prev.edition.wk === ed.wk ? prev.edition : null;
  const same = cur && JSON.stringify(Object.assign({}, cur, { made_at: 0 })) === JSON.stringify(Object.assign({}, ed, { made_at: 0 }));
  if (same) { console.log(`Sim Watch ${ed.wk}: ${ed.status}, no change`); process.exit(0); }
  if (prev && prev.edition && prev.edition.wk !== ed.wk) hist.push(prev.edition);
  fs.writeFileSync(OUT, JSON.stringify({ v: 1, updated_at: new Date().toISOString(), edition: ed, history: hist.sort((a, b) => (a.wk < b.wk ? 1 : -1)).slice(0, 12) }));
  console.log(`Sim Watch ${ed.wk}: ${ed.status}, ${ed.flags.length} flag(s), ${ed.games} games vs ${ed.base_games}`);
}
