// ⚾ MLB Daily Dugout robot (Slip, Dec 21 2026: "MLB might be better" for the daily game, since every Lockout League
// club plays up to 3 games a day). Pick a few men from clubs repping MLB teams today, one of them captain (double points).
// Only that day's counted Lockout League games score (the game ids in docs/league/history.json).
// Nothing new is read from SmallBall: it reads the repo's own files plus the saved picks (bot GET /fantasy?daily=1).
//   in:  docs/fantasy/rules.json (daily), docs/league/league.json + history.json, docs/realstats/<season>/players/*.json
//   out: docs/fantasy/daily.json (pool for today + the next days, points per man per day, entries, leaders)
// Runs as a step of the Real Stats workflow (.github/workflows/archive.yml) after scripts/fantasy.mjs.
//   node scripts/fantasy-daily.mjs [--rs docs/realstats] [--league docs/league] [--out docs/fantasy] [--bot URL]
import fs from "fs";
import path from "path";
import { C } from "../docs/realstats/stats.mjs";
import { shown } from "./history.mjs";   // Slip's owner-name rule

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const RS = arg("rs", "docs/realstats"), LGD = arg("league", "docs/league"), OUT = arg("out", "docs/fantasy");
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return d; } };
const r2 = (x) => Math.round(x * 100) / 100;
const R = readJ(path.join(OUT, "rules.json"), null), D = R && R.daily;
if (!D) { console.log("No daily rules in docs/fantasy/rules.json"); process.exit(0); }
const L = readJ(path.join(LGD, "league.json"), null), Hst = readJ(path.join(LGD, "history.json"), { series: [] });
if (!L) { console.log("No docs/league/league.json"); process.exit(0); }
const etDay = (ms) => new Date(ms).toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const now = Date.now(), today = etDay(now);

// Hitters: batting line. Pitchers: pitching line. Same scoring as the season game (rules.json hit/pitch).
const hitPts = (x, H = R.hit) => { const h = x[C.h], b2 = x[C.b2], b3 = x[C.b3], hr = x[C.hr];
  return (h - b2 - b3 - hr) * H.single + b2 * H.double + b3 * H.triple + hr * H.hr + x[C.rbi] * H.rbi + x[C.bb] * H.bb + x[C.k] * H.k; };
const pitchPts = (x, P = R.pitch) => !(x[C.ip] > 0) ? 0 : (P.game || 0) + x[C.ip] * (P.inning || 0) + (x[C.ka] || 0) * P.k + (x[C.ra] || 0) * P.run + (x[C.ha] || 0) * P.hit
  + (x[C.bba] || 0) * P.walk + (x[C.hra] || 0) * P.hrAllowed + (x[C.w] ? P.win : 0) + (x[C.w] && !x[C.ra] ? P.shutout : 0);

// Counted Lockout League games: id -> Eastern day.
const lgGame = {};
for (const s of Hst.series || []) for (const g of s.games || []) lgGame[Number(g[0])] = etDay(g[1]);

// MLB team per city, and each rep club's name/owner/stars.
const team = {}, clubs = {};
for (const c of L.cities || []) { team[c.city] = c.team || c.city; for (const r of c.reps || []) clubs[r.id] = [r.club, shown(r.name || ""), r.stars]; }

// Series that are open or still to come: which clubs play for which MLB team on each Eastern day.
const series = [], dayClubs = {};   // day -> { clubId: [city, ...] }
for (const s of L.series || []) {
  if (s.status === "final" || s.end <= now) continue;
  const days = [];
  for (let t = s.start + 6 * 36e5; t < s.end; t += 864e5) days.push(etDay(t));
  series.push({ id: s.id, home: s.home, away: s.away, days, h: s.rost.h || [], a: s.rost.a || [] });
  for (const d of days) { const x = dayClubs[d] = dayClubs[d] || {};
    for (const c of s.rost.h || []) (x[c] = x[c] || []).includes(s.home) || x[c].push(s.home);
    for (const c of s.rost.a || []) (x[c] = x[c] || []).includes(s.away) || x[c].push(s.away); }
}
const pickDays = Object.keys(dayClubs).filter((d) => d > today).sort().slice(0, 3);

// Every man: role, Lockout points per day, and his recent form in all games (first 3 a day, last 7 days).
const idx = readJ(path.join(RS, "index.json"), { seasons: [] });
const seasons = (idx.seasons || []).map((s) => s.n).sort((a, b) => b - a).slice(0, 2);
const men = {}, pts = {}, parks = {};   // parks: club -> { park id: home games } (for the card's ballpark picture)
const formFrom = etDay(now - 7 * 864e5);
for (const season of seasons.slice().reverse()) {
  const dir = path.join(RS, String(season), "players"); if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith(".json")) continue;
    const d = readJ(path.join(dir, f), null); if (!d || !d.p) continue;
    for (const [id, p] of Object.entries(d.p)) {
      const gl = p.gl || [], pitched = gl.filter((x) => x[C.pos] === "P").length, role = pitched * 2 > gl.length ? "P" : "H";
      const m = men[id] = Object.assign(men[id] || { G: 0, pts: 0, fG: 0, fPts: 0 }, { n: p.n, t: String(p.t), role });
      const lastRow = gl.reduce((b, x) => (!b || x[C.g] > b[C.g] ? x : b), null); if (lastRow) m.pos = lastRow[C.pos] || m.pos || "";
      for (const x of gl) if (x[C.home] && x[C.pk]) { const q = parks[p.t] = parks[p.t] || {}; q[x[C.pk]] = (q[x[C.pk]] || 0) + 1; }
      const seen = {};
      for (const x of gl.slice().sort((a, b) => a[C.g] - b[C.g])) {
        if (role === "P" ? !(x[C.ip] > 0) : x[C.pos] === "P") continue;
        const v = role === "P" ? pitchPts(x) : hitPts(x), day = (d.days || [])[x[C.d]];
        if (lgGame[x[C.g]]) { const q = pts[id] = pts[id] || {}; const ld = lgGame[x[C.g]]; q[ld] = r2((q[ld] || 0) + v); m.G++; m.pts = r2(m.pts + v); }
        if (day >= formFrom && (seen[day] = (seen[day] || 0) + 1) <= 3) { m.fG++; m.fPts = r2(m.fPts + v); }
      }
    }
  }
}
// Pool = men whose club plays a Lockout game today or on a pick day; plus anyone who has scored in the Lockout League.
const poolClubs = new Set([today, ...pickDays].flatMap((d) => Object.keys(dayClubs[d] || {})));
const pool = Object.entries(men).filter(([id, m]) => poolClubs.has(m.t) || pts[id]).map(([id, m]) =>
  [+id, m.n, m.t, m.role, m.G, m.pts, m.G ? r2(m.pts / m.G) : 0, m.fG ? r2(m.fPts / m.fG) : 0, m.pos || ""]);
pool.sort((a, b) => b[7] - a[7]);
const inPool = new Set(pool.map((m) => String(m[0])));
const keep = etDay(now - (D.keepDays || 14) * 864e5);
const ptsOut = {};
for (const [id, q] of Object.entries(pts)) if (inPool.has(id)) { const o = {}; for (const [d, v] of Object.entries(q)) if (d >= keep) o[d] = v; if (Object.keys(o).length) ptsOut[id] = o; }

// Saved picks (bot /fantasy?daily=1): score each entry, captain counts D.captain times.
const BOT = arg("bot", "https://smallball-bot.bamafan425.workers.dev");
let molSaved = (readJ(path.join(OUT, "daily.json"), {}) || {}).molSaved || {};
const oldOut = readJ(path.join(OUT, "daily.json"), null);
let saved = oldOut && oldOut.saved || null;
try {
  const r = await fetch(BOT + "/fantasy?daily=1", { headers: { "User-Agent": "SmallBall-Tools Fantasy robot" } });
  if (r.ok) { const j = await r.json(); saved = j.days || {}; molSaved = j.mol || molSaved; } else console.log("Daily picks: the bot said " + r.status + "; keeping the last copy.");
} catch (e) { console.log("Daily picks: couldn't reach the bot (" + e.message + "); keeping the last copy."); }
// 🧪 Pretend managers (Slip, Dec 21: "build out some test matchups and teams for some testing over next week"): eight
// styles draft a legal lineup for each day before it starts, saved in docs/fantasy/daily-test.json so a day's picks never
// change once drafted. They score and meet in series matchups like everyone else; their ids start with "t".
const TEST_STYLES = [
  ["t1", "🧪 Chalk Talk", "chalk", "best Lockout points per game"], ["t2", "🧪 Heat Check", "form", "hottest last 7 days"],
  ["t3", "🧪 Ace in the Hole", "ace", "best arm as captain"], ["t4", "🧪 Hometown Heroes", "home", "one MLB team's clubs first"],
  ["t5", "🧪 Club Stack", "stack", "two from the best club"], ["t6", "🧪 Deep Cuts", "deep", "men with few Lockout games"],
  ["t7", "🧪 Dice Roller", "dice", "a little luck in every pick"], ["t8", "🧪 Bench Mob", "grind", "most Lockout games played"],
];
const testFile = path.join(OUT, "daily-test.json"), testSaved = readJ(testFile, {});
let seed = 1; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
function testDraft(style, d) {
  const plays = dayClubs[d] || {}, all = pool.filter((m) => plays[m[2]]).map((m) => ({ id: m[0], t: m[2], role: m[3], lG: m[4], lPpg: m[6], form: m[7] }));
  const score = { chalk: (m) => m.lPpg, form: (m) => m.form, ace: (m) => m.lPpg, home: (m) => m.lPpg, stack: (m) => m.lPpg,
    deep: (m) => (m.lG <= 4 ? 100 : 0) + m.form, dice: () => rnd(), grind: (m) => m.lG * 10 + m.lPpg }[style];
  let list = all.slice().sort((x, y) => score(y) - score(x));
  if (style === "home") { const cities = [...new Set(Object.values(plays).flat())], city = cities[Math.floor(rnd() * cities.length)];
    list = list.filter((m) => (plays[m.t] || []).includes(city)).concat(list.filter((m) => !(plays[m.t] || []).includes(city))); }
  if (style === "stack") { const best = list.find((m) => m.role !== "P"); if (best) list = list.filter((m) => m.t === best.t).concat(list.filter((m) => m.t !== best.t)); }
  const pick = [], per = {}, need = { P: D.pitchers, H: D.picks - D.pitchers };
  for (const m of list) { const r = m.role === "P" ? "P" : "H"; if (need[r] <= 0 || (per[m.t] || 0) >= D.perClub) continue; need[r]--; per[m.t] = (per[m.t] || 0) + 1; pick.push(m); if (pick.length === D.picks) break; }
  if (pick.length < D.picks) return null;
  const cap = style === "ace" ? pick.find((m) => m.role === "P") : style === "dice" ? pick[Math.floor(rnd() * pick.length)] : pick.filter((m) => m.role !== "P").sort((x, y) => score(y) - score(x))[0] || pick[0];
  return { men: pick.map((m) => m.id), cap: cap.id };
}
let testNew = 0;
for (const d of [today, ...pickDays]) {
  if (testSaved[d] || !dayClubs[d] || (d === today && Object.keys(testSaved).length)) continue;   // today only on the very first run
  seed = Number(d.replace(/-/g, "")) % 2147483647 || 1;
  testSaved[d] = TEST_STYLES.map(([id, name, style]) => { const x = testDraft(style, d); return x && { id, name, ...x, at: now }; }).filter(Boolean); testNew++;
}
for (const d of Object.keys(testSaved)) if (d < keep) delete testSaved[d];
if (testNew) fs.writeFileSync(testFile, JSON.stringify(testSaved));
saved = Object.assign({}, saved || {});
for (const [d, list] of Object.entries(testSaved)) saved[d] = [...(saved[d] || []).filter((e) => !String(e.id).startsWith("t")), ...list];

const entries = {}, leaders = {};
for (const [d, list] of Object.entries(saved || {})) {
  if (d < keep && d !== today) continue;
  const rows = (list || []).map((e) => { const by = e.men.map((id) => r2(((pts[id] || {})[d] || 0) * (id === e.cap ? D.captain : 1)));
    return { id: e.id, name: e.name, men: e.men, cap: e.cap, by, total: r2(by.reduce((s, v) => s + v, 0)) }; }).sort((a, b) => b.total - a.total);
  entries[d] = rows;
  if (d < today) rows.forEach((e, i) => { const x = leaders[e.id] = leaders[e.id] || { id: e.id, name: e.name, days: 0, total: 0, wins: 0, best: 0 };
    x.name = e.name; x.days++; x.total = r2(x.total + e.total); x.best = Math.max(x.best, e.total); if (i === 0 && e.total > 0) x.wins++; });
}
// Head-to-head per Lockout series (Slip, Dec 21: "MLB fantasy matchups could go with series draw each week. Monday and
// Thursdays"): every manager with picks in a series window (Mon–Wed or Thu–Sun) meets one other manager; the higher total
// of his daily scores in that window wins. Pairs come from a fixed shuffle (id + window), so they stay put unless someone
// new joins mid-series; an odd one out gets a bye.
const hash = (x) => { let h = 2166136261; for (const ch of x) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
const windows = {};
for (const s of [...(Hst.series || []), ...(L.series || [])]) windows[s.start] = s.end;
const matchups = [], rec = {};
for (const [st, en] of Object.entries(windows).map(([a, b]) => [+a, b]).sort((a, b) => b[0] - a[0])) {
  const from = etDay(st + 6 * 36e5), to = etDay(en - 6 * 36e5); if (to < keep) continue;
  const tot = {}, nm = {};
  for (const [d, rows] of Object.entries(entries)) if (d >= from && d <= to) for (const e of rows) { tot[e.id] = r2((tot[e.id] || 0) + e.total); nm[e.id] = e.name; }
  const ids = Object.keys(tot).sort((a, b) => hash(a + "|" + st) - hash(b + "|" + st)), done = en <= now, games = [];
  for (let i = 0; i < ids.length; i += 2) { const x = ids[i], y = ids[i + 1] || null;
    games.push({ a: x, an: nm[x], as: tot[x], b: y, bn: y ? nm[y] : null, bs: y ? tot[y] : null });
    if (done && y) for (const [me, op] of [[x, y], [y, x]]) { const r = rec[me] = rec[me] || { w: 0, l: 0, t: 0 }; tot[me] > tot[op] ? r.w++ : tot[me] < tot[op] ? r.l++ : r.t++; } }
  matchups.push({ from, to, done, live: !done && st <= now, games });
}
for (const x of Object.values(leaders)) Object.assign(x, rec[x.id] || { w: 0, l: 0, t: 0 });
for (const [id, c] of Object.entries(clubs)) { const q = parks[id] || {}; c[3] = Number(Object.keys(q).sort((x, y) => q[y] - q[x])[0]) || 0; }
// ⬆⬇ More or Less (Slip, Dec 21 "build build build"; the plan's daily pick'em): each pick day gets D.mol.lines men with a
// points line (the middle of his Lockout days, plus .5 so there are no ties). Call MORE or LESS on each. Lines are saved
// in docs/fantasy/daily-props.json once made and never move. A man with no Lockout game that day doesn't count.
const M = D.mol || { lines: 6, minDays: 3 }, propFile = path.join(OUT, "daily-props.json"), props = readJ(propFile, {});
let propNew = 0;
for (const d of [today, ...pickDays]) {
  if (props[d] || !dayClubs[d] || (d === today && Object.keys(props).length)) continue;
  seed = (Number(d.replace(/-/g, "")) * 7) % 2147483647 || 1;
  const cand = pool.filter((m) => dayClubs[d][m[2]] && Object.keys(pts[m[0]] || {}).length >= M.minDays)
    .map((m) => { const v = Object.values(pts[m[0]]).sort((x, y) => x - y), mid = v[Math.floor(v.length / 2)]; return { id: m[0], t: m[2], role: m[3], line: Math.floor(mid) + 0.5, r: rnd() }; })
    .sort((x, y) => x.r - y.r);
  const out = [], clubs = new Set(), cities = new Set();
  const take = (m) => { out.push([m.id, m.line]); clubs.add(m.t); (dayClubs[d][m.t] || []).forEach((c) => cities.add(c)); };
  const arm = cand.find((m) => m.role === "P"); if (arm) take(arm);
  for (const pass of [1, 2]) for (const m of cand) { if (out.length >= M.lines) break; if (out.some((x) => x[0] === m.id) || clubs.has(m.t)) continue;
    if (pass === 1 && (dayClubs[d][m.t] || []).some((c) => cities.has(c))) continue; take(m); }
  if (out.length) { props[d] = out; propNew++; }
}
for (const d of Object.keys(props)) if (d < keep) delete props[d];
if (propNew) fs.writeFileSync(propFile, JSON.stringify(props));
// 🧪 the pretend managers call More or Less too, once per day (saved in docs/fantasy/daily-mol-test.json, never changed)
const molTestFile = path.join(OUT, "daily-mol-test.json"), molTest = readJ(molTestFile, {}); let molTestNew = 0;
const statOf = Object.fromEntries(pool.map((m) => [m[0], { lPpg: m[6], form: m[7], lG: m[4] }]));
for (const [d, lines] of Object.entries(props)) {
  if (molTest[d]) continue; seed = (Number(d.replace(/-/g, "")) * 13) % 2147483647 || 1;
  molTest[d] = TEST_STYLES.map(([id, name, style]) => ({ id, name, at: now, picks: Object.fromEntries(lines.map(([mid, line]) => { const st = statOf[mid] || {};
    const c = style === "dice" ? (rnd() < 0.5 ? "m" : "l") : style === "form" || style === "grind" ? (st.form > line * 1.5 ? "m" : "l") : style === "deep" ? (st.lPpg > line ? "l" : "m") : style === "ace" ? "m" : (st.lPpg > line ? "m" : "l");
    return [mid, c]; })) })); molTestNew++;
}
for (const d of Object.keys(molTest)) if (d < keep) delete molTest[d];
if (molTestNew) fs.writeFileSync(molTestFile, JSON.stringify(molTest));
molSaved = Object.assign({}, molSaved);
for (const [d, list] of Object.entries(molTest)) molSaved[d] = [...(molSaved[d] || []).filter((e) => !String(e.id).startsWith("t")), ...list];
// results: per day, each line's outcome ("m" more, "l" less, "" no game yet / void) and each player's score
const molRes = {}, molBoard = {};
for (const [d, lines] of Object.entries(props)) {
  const res = Object.fromEntries(lines.map(([id, line]) => { const v = (pts[id] || {})[d]; return [id, v == null ? "" : v > line ? "m" : d < today ? "l" : ""]; }));   // today: MORE is final once he passes the line; LESS waits for the day to end
  molRes[d] = res;
  for (const e of (molSaved[d] || [])) { const hit = Object.entries(e.picks || {}).filter(([id, c]) => res[id] && res[id] === c).length, done = Object.entries(e.picks || {}).filter(([id]) => res[id]).length;
    e.hit = hit; e.done = done;
    if (d < today) { const x = molBoard[e.id] = molBoard[e.id] || { id: e.id, name: e.name, days: 0, hit: 0, calls: 0, perfect: 0 }; x.name = e.name; x.days++; x.hit += hit; x.calls += done; if (done && hit === done && done >= lines.length - 1) x.perfect++; } }
}
const out = {
  v: 1, updated: new Date().toISOString(), today, pickDays, rules: D, team, clubs, series,
  days: Object.fromEntries([today, ...pickDays].map((d) => [d, dayClubs[d] || {}])),
  cols: ["id", "n", "t", "role", "lG", "lPts", "lPpg", "form", "pos"], men: pool, pts: ptsOut, saved, entries,
  props, molRes, molSaved, molLeaders: Object.values(molBoard).sort((x, y) => y.hit - x.hit || x.calls - y.calls),
  tests: TEST_STYLES.map(([id, name, style, why]) => ({ id, name, style, why })), matchups, leaders: Object.values(leaders).sort((a, b) => b.total - a.total),
};
if (oldOut && JSON.stringify({ ...oldOut, updated: 0 }) === JSON.stringify({ ...out, updated: 0 })) out.updated = oldOut.updated;
const s = JSON.stringify(out); let old = null; try { old = fs.readFileSync(path.join(OUT, "daily.json"), "utf8"); } catch (_) {}
if (s !== old) { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, "daily.json"), s); }
console.log(`Daily Dugout: ${pool.length} men on ${poolClubs.size} Lockout clubs, pick days ${pickDays.join(", ") || "none yet"}, ${Object.keys(lgGame).length} league games, ${s !== old ? "changed" : "no change"}.`);
