// 🎞 Classic Games: picks the best Hold the Hill and upper Pro League (PL1–3) games from the Real Stats game
// files and writes docs/cards/classics.json, which the Collector Cards robot (scripts/cards-sets.mjs) turns into
// the Classic Games set. Facts only, all from the line score: extra innings, walk-offs, comebacks, lead changes,
// one-run finals, late go-ahead runs. No SmallBall calls.
// Hill games: docs/cards/hill-games.json keeps every Hill/Farm match ever seen (backfilled from the board's
// history on Dec 21, 2026); each run adds the newest from docs/hill/board.json. Run: node scripts/classic-games.mjs
import fs from 'node:fs';
import { drama, stageBonus, gameFlags, CLASSIC } from '../docs/realstats/stats.mjs';

const P = f => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };

// 1. Hill games: merge the board's latest matches into the kept list.
const hill = J('docs/cards/hill-games.json', {});
const board = J('docs/hill/board.json', {});
const addHill = (list, farm) => (list || []).forEach(m => {
  const g = String(m.game || ''); if (!g || hill[g]) return;
  hill[g] = { date: m.date, type: m.type, w: m.w, l: m.l, wr: m.wr, lr: m.lr, outcome: m.outcome, ...(farm ? { farm: 1 } : {}) };
});
addHill(board.matches, 0); addHill(board.farm && board.farm.matches, 1);
const hillOut = JSON.stringify(Object.fromEntries(Object.entries(hill).sort((a, b) => a[0] - b[0])));
if (hillOut !== JSON.stringify(J('docs/cards/hill-games.json', {}))) fs.writeFileSync(P('docs/cards/hill-games.json'), hillOut);

// 2. Score every Hill or PL1–3 game in each Real Stats season.
const short = n => String(n || '').replace(/\s*[\(\[~].*$/, '').trim() || String(n || '');

// ⚾ SBMLB (the MLB Lockout League; Slip, Dec 21: "highlight any great SmallBall games from the SBmlb each day as well and
// any really good SBmlb daily games or series"). docs/league/history.json (Tournament Central) keeps every series with each
// day's score and every game [id, at, club, club, runs, runs, side, flags 1 counted 2 half win]. A counted league game gets
// +1 Drama (it's a league game) and its stage names the two cities.
const LGH = J('docs/league/history.json', {});
// The box-score look (Slip, Dec 21: "differentiation between teams … more like a box score sports page"): each side's club,
// the MLB team (city) it reps, its line score and runs.
const mlbBox = (g, M) => {
  const side = (x) => { const id = String(x.t); const c = (M.s.rost && M.s.rost.h && M.s.rost.h[id] != null) ? M.s.home : (M.s.rost && M.s.rost.a && M.s.rost.a[id] != null) ? M.s.away : '';
    return { c, n: short(x.n), t: x.t, r: x.r, s: x.s || 0, ln: (x.ln || []).slice(0, 20) }; };
  const A = side(g.a), H = side(g.h), W = H.r > A.r ? H : A, L = W === H ? A : H, sc = `${W.r}–${L.r}`, d = drama(g) || { tags: [], inn: 9 };
  const wc = W.c || W.n, lc = L.c || L.n, t = d.tags.join(' ');
  const hl = /Walk-off/.test(t) ? `${wc} walks off on ${lc}, ${sc}` : /Came back/.test(t) ? `${wc} rallies past ${lc}, ${sc}`
    : d.inn > 9 ? `${wc} outlasts ${lc} in ${d.inn}, ${sc}` : W.r - L.r === 1 ? `${wc} edges ${lc}, ${sc}` : `${wc} tops ${lc}, ${sc}`;
  return { a: A, h: H, series: M.s.id, day: M.day, away: M.s.away, home: M.s.home, hl };
};
const MLB = {};   // game id → { s: series, day: 1-based game day }
(LGH.series || []).forEach(sr => (sr.games || []).forEach(x => {
  if (!x || !(x[7] & 1)) return;
  MLB[String(x[0])] = { s: sr, day: Math.max(1, Math.min((sr.days || []).length || 9, Math.floor((x[1] - sr.start) / 864e5) + 1)) };
}));

const out = { v: 1, updated_at: '', games: [] };
const RW = [];   // every game with some drama, for the Morning Round-Up's 🎞 Rewatch box
for (const season of fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort()) {
  const st = J(`docs/seasons/${season}/season.json`, {});
  const lg = {}; Object.entries(st.pro || {}).forEach(([l, rows]) => rows.forEach(r => { lg[r.team_id] = +l; }));
  const dir = `docs/realstats/${season}/days`; if (!fs.existsSync(P(dir))) continue;
  const rs = [];   // every game's drama score this season, for Real Stats (<season>/classics.json)
  for (const f of fs.readdirSync(P(dir)).filter(f => f.endsWith('.json')).sort()) {
    for (const g of (J(`${dir}/${f}`, {}).games || [])) {
      if (g.k === 'exhibition' || !g.a || !g.h || !g.a.ln || !g.h.ln) continue;
      const H = hill[String(g.id)];
      const M = H ? null : MLB[String(g.id)];
      const L = g.k === 'pro' ? Math.min(lg[g.a.t] || 99, lg[g.h.t] || 99) : 99;
      const d = drama(g); if (!d) continue;
      const bonus = stageBonus(H, H ? 0 : L) + (M ? 1 : 0);
      let ctx = '';
      if (H) {
        const farm = H.farm ? 'Farm ' : 'Hill ';
        ctx = H.type === 'Title' ? farm + 'title shot' : H.type === 'Revenge' ? farm + 'revenge match' : farm + 'ladder charge';
        if (H.type === 'Title' && /take/i.test(H.outcome || '')) ctx += ', new king';
      } else if (M) ctx = `SBMLB ${M.s.away} @ ${M.s.home}, game ${M.day}`;
      else if (L <= 9) ctx = `PL${L}`;
      // Real Stats: every game with some drama (8+), with its flags so the page's switches work.
      if (d.pts + bonus >= 8) RW.push({ id: g.id, at: g.at, sc: d.pts + bonus, tags: d.tags, ctx, inn: d.inn, season: +season, mlb: M ? 1 : 0, ...(M ? { box: mlbBox(g, M) } : {}), a: { t: g.a.t, n: short(g.a.n), r: g.a.r }, h: { t: g.h.t, n: short(g.h.n), r: g.h.r } });
      if (d.pts + bonus >= 8) rs.push([g.id, g.at, d.pts + bonus, d.tags.join('|'), ctx, gameFlags(g), g.a.t, g.a.r, g.a.s || 0, g.h.t, g.h.r, g.h.s || 0, d.inn, H ? (H.farm ? 2 : 1) : M ? 3 : 0]);
      if (!H && L > 3) continue;
      if (d.pts < 5) continue;   // a card: the game itself has to be a thriller
      const W = d.win === 'h' ? g.h : g.a, Lo = d.win === 'h' ? g.a : g.h;
      out.games.push({
        id: g.id, season: +season, at: g.at, ctx, score: d.pts + bonus, tags: d.tags, inn: d.inn,
        w: { t: W.t, n: short(W.n), r: W.r, s: W.s }, l: { t: Lo.t, n: short(Lo.n), r: Lo.r, s: Lo.s },
        hill: H ? (H.farm ? 'farm' : 'hill') : '', pl: H ? 0 : L
      });
    }
  }
  rs.sort((x, y) => y[2] - x[2] || x[0] - y[0]);
  const file = `docs/realstats/${season}/classics.json`, body = JSON.stringify(rs.slice(0, 1500));
  const prev = J(file, {});
  if (JSON.stringify(prev.g) !== body) fs.writeFileSync(P(file), JSON.stringify({ v: 1, season: +season, min: CLASSIC, cols: ['id', 'at', 'drama', 'tags', 'stage', 'f', 'a', 'ar', 'as', 'h', 'hr', 'hs', 'inn', 'hill'], updated_at: new Date().toISOString(), g: rs.slice(0, 1500) }));
  console.log(`Season ${season}: ${rs.length} games with 8+ drama, ${rs.filter(r => r[2] >= CLASSIC).length} classics`);
}
out.games.sort((a, b) => b.score - a.score || (a.at < b.at ? 1 : -1));
const old = J('docs/cards/classics.json', {});
if (JSON.stringify(old.games) !== JSON.stringify(out.games)) { out.updated_at = new Date().toISOString(); fs.writeFileSync(P('docs/cards/classics.json'), JSON.stringify(out)); }
console.log(`🎞 Classic Games: ${out.games.length} (Hill ${out.games.filter(g => g.hill).length}, PL ${out.games.filter(g => g.pl).length}); Hill games kept: ${Object.keys(hill).length}`);

// 3. ☀ Morning Round-Up 🎞 Rewatch (Slip, Dec 21: "Morning round up should include any high drama games and season classics
// so folks can rewatch"): yesterday's (Eastern) top 3 by Drama (10+), plus 2 of the newest season's Classics that rotate
// each day. docs/realstats/rewatch.json; Tournament Central reads it. Facts only; clubs as name · #id.
const etDay = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const yd = etDay(new Date(Date.now() - 864e5).toISOString());
const newest = Math.max(0, ...RW.map(g => g.season));
const item = (g) => {
  const w = g.h.r > g.a.r ? g.h : g.a, l = w === g.h ? g.a : g.h;
  return { id: g.id, drama: g.sc, classic: g.sc >= CLASSIC, h: `${w.n} · #${w.t} ${w.r}, ${l.n} · #${l.t} ${l.r}`,
    d: [g.ctx, ...g.tags].filter(Boolean).join(' · '), day: etDay(g.at),
    watch: 'https://play.smallball.com/games/' + g.id, box: 'https://smallball.club/realstats/#/g/' + g.id, ...(g.box ? { bs: g.box, tags: g.tags, inn: g.inn } : {}) };
};
const yest = RW.filter(g => etDay(g.at) === yd && g.sc >= 10).sort((a, b) => b.sc - a.sc).slice(0, 3);
const pool = RW.filter(g => g.season === newest && g.sc >= CLASSIC && etDay(g.at) < yd).sort((a, b) => b.sc - a.sc || a.id - b.id).slice(0, 40);
const di = Math.floor(Date.parse(yd + 'T12:00:00Z') / 864e5), seasonPick = [];
for (let i = 0; i < Math.min(2, pool.length); i++) seasonPick.push(pool[(di * 2 + i) % pool.length]);
// ⚾ SBMLB: yesterday's best league games (Drama 8+, top 3), the closest MLB game days yesterday (a game day = one day of a
// series; the city that wins more of that day's games takes it) and series that finished yesterday and went down to the
// wire. Facts only.
const mlbG = RW.filter(g => g.mlb && etDay(g.at) === yd && !yest.includes(g)).sort((a, b) => b.sc - a.sc).slice(0, 3).map(item);
const dayOf = (sr, i) => etDay(new Date(sr.start + i * 864e5 + 36e5).toISOString());
const res = (sr, d) => `${sr.away} ${d.a}, ${sr.home} ${d.h}`;
const mlbDays = [], mlbSeries = [];
(LGH.series || []).forEach(sr => {
  (sr.days || []).forEach((d, i) => {
    if (!d.done || dayOf(sr, i) !== yd || (d.n || 0) < 3) return;
    const gap = Math.abs(d.a - d.h), why = [];
    if (gap === 0) why.push(`tied on wins, decided on runs (${sr.away} ${d.ar}, ${sr.home} ${d.hr})`);
    else if (gap <= 1) why.push(`decided by ${gap === 1 ? 'one win' : 'half a win'}`);
    else return;
    const W = d.w === 'h' ? sr.home : sr.away;
    mlbDays.push({ series: sr.id, day: i + 1, n: d.n, gap, away: sr.away, home: sr.home, aw: d.a, hw: d.h, ar: d.ar, hr: d.hr, w: d.w, why: why.join(' · '), h: `${W} takes game ${i + 1}: ${res(sr, d)}`, d: `${sr.away} @ ${sr.home} · ${d.n} games · ${why.join(' · ')}`, u: 'https://smallball.club/league/' });
  });
  if (sr.status !== 'final' || etDay(new Date(sr.end - 6e4).toISOString()) !== yd) return;
  const ds = (sr.days || []).filter(d => d.done && (d.w === 'a' || d.w === 'h')), why = [];
  const gap = Math.abs(sr.aw - sr.hw);
  let lead = 0, maxDown = { a: 0, h: 0 };
  ds.forEach(d => { lead += d.w === 'a' ? 1 : -1; maxDown.a = Math.max(maxDown.a, -lead); maxDown.h = Math.max(maxDown.h, lead); });
  const wS = sr.aw > sr.hw ? 'a' : sr.hw > sr.aw ? 'h' : '';
  if (!wS) why.push('a split series');
  else if (gap === 1) why.push('won by one game');
  if (wS && maxDown[wS] >= 2) why.push(`came back from ${maxDown[wS]} games down`);
  const close = ds.filter(d => Math.abs(d.a - d.h) <= 1).length;
  if (close >= 2) why.push(`${close} game days decided by a win or less`);
  if (!why.length) return;
  const head = wS ? `${wS === 'h' ? sr.home : sr.away} wins the series ${Math.max(sr.aw, sr.hw)}–${Math.min(sr.aw, sr.hw)} over ${wS === 'h' ? sr.away : sr.home}` : `${sr.away} and ${sr.home} split ${sr.aw}–${sr.hw}`;
  mlbSeries.push({ series: sr.id, k: why.length + (wS ? 0 : 1), away: sr.away, home: sr.home, aw: sr.aw, hw: sr.hw, w: wS, dots: ds.map(d => d.w), why: why.join(' · '), h: head, d: `${sr.away} @ ${sr.home} · ` + why.join(' · '), u: 'https://smallball.club/league/' });
});
mlbDays.sort((a, b) => a.gap - b.gap || b.n - a.n);
mlbSeries.sort((a, b) => b.k - a.k);
const rw = { v: 1, day: yd, season: newest, classics: pool.length, min: CLASSIC, yesterday: yest.map(item), past: seasonPick.map(item),
  mlb: { games: mlbG, days: mlbDays.slice(0, 2), series: mlbSeries.slice(0, 2) }, u: 'https://smallball.club/realstats/#/classics' };
const rwOld = J('docs/realstats/rewatch.json', {});
if (JSON.stringify({ ...rwOld, updated_at: 0 }) !== JSON.stringify({ ...rw, updated_at: 0 })) fs.writeFileSync(P('docs/realstats/rewatch.json'), JSON.stringify({ ...rw, updated_at: new Date().toISOString() }));
console.log(`🎞 Rewatch ${yd}: ${yest.length} from yesterday, ${seasonPick.length} season classics (pool ${pool.length}); SBMLB ${mlbG.length} games, ${mlbDays.length} close days, ${mlbSeries.length} series`);
