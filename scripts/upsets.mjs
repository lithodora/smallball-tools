// 😱 Big upsets (Slip, Dec 21: "Real Stats needs to start tracking games with over 1.5* difference where underdog wins").
// Reads every Real Stats game file and writes docs/realstats/upsets.json: every big-gap game's count and every upset,
// with totals since the comeback (Season 485 on), season by season, and the last 3, 7 and 14 days.
// A big-gap game: both clubs' star ratings known in tenths (s10) and more than 1.5★ apart. An upset: the lower-star
// club won. Exhibitions are left out (the same two clubs can play each other over and over). Facts only, no SmallBall
// calls. Run: node scripts/upsets.mjs (the Player leaders robot runs it after classic-games.mjs).
import fs from 'node:fs';
import { upsetOf, UPSET_GAP, UPSET_BANDS } from '../docs/realstats/stats.mjs';

const P = f => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const short = n => String(n || '').replace(/\s*[\(\[~].*$/, '').trim() || String(n || '');

const all = [];   // { at, season, kind, gap, up, day (Eastern) }
const etDay = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const list = [];  // every upset
let noStars = 0;
for (const season of fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort()) {
  const dir = `docs/realstats/${season}/days`; if (!fs.existsSync(P(dir))) continue;
  for (const f of fs.readdirSync(P(dir)).filter(f => f.endsWith('.json')).sort()) {
    for (const g of (J(`${dir}/${f}`, {}).games || [])) {
      if (g.k === 'exhibition' || !g.a || !g.h) continue;
      if (!g.a.s10 || !g.h.s10) { noStars++; continue; }
      const u = upsetOf(g); if (!u) continue;
      all.push({ at: g.at, season: +season, kind: g.k, gap: u.gap, up: u.up, day: etDay(g.at) });
      if (!u.up) continue;
      const W = u.dog === 'h' ? g.h : g.a, L = u.dog === 'h' ? g.a : g.h;
      list.push([g.id, g.at, +season, u.gap, g.k === 'pro' ? 1 : 0, W.t, short(W.n), W.r, W.s10, L.t, short(L.n), L.r, L.s10]);
    }
  }
}
const sum = (gs) => {
  const up = gs.filter(x => x.up).length, bands = UPSET_BANDS.map(([lo, hi, label]) => {
    const b = gs.filter(x => x.gap >= lo && x.gap <= hi), u = b.filter(x => x.up).length;
    return { label, games: b.length, upsets: u, pct: b.length ? +(100 * u / b.length).toFixed(1) : null };
  });
  const pro = gs.filter(x => x.kind === 'pro'), big = gs.filter(x => x.kind !== 'pro');
  const part = (a) => ({ games: a.length, upsets: a.filter(x => x.up).length, pct: a.length ? +(100 * a.filter(x => x.up).length / a.length).toFixed(1) : null });
  return { games: gs.length, upsets: up, pct: gs.length ? +(100 * up / gs.length).toFixed(1) : null, bands, pro: part(pro), other: part(big) };
};
const now = Date.now(), seasons = [...new Set(all.map(x => x.season))].sort((a, b) => b - a);
const windows = [
  { k: 'all', label: 'Since the comeback', note: 'Season ' + Math.min(...seasons) + ' on', ...sum(all) },
  ...[3, 7, 14].map(d => ({ k: 'd' + d, label: `Last ${d} days`, ...sum(all.filter(x => Date.parse(x.at) > now - d * 864e5)) })),
  ...seasons.map(s => ({ k: 's' + s, label: 'Season ' + s, ...sum(all.filter(x => x.season === s)) })),
];
list.sort((a, b) => (a[1] < b[1] ? 1 : -1));
// 📈 Day by day (Eastern): big-gap games and upsets, for the trend line and the infographic.
const byDay = {}; for (const x of all) { const d = byDay[x.day] = byDay[x.day] || [0, 0]; d[0]++; if (x.up) d[1]++; }
const days = Object.keys(byDay).sort().map(d => [d, ...byDay[d]]);
// ☀ Morning Round-Up (Slip, Dec 21: "upsets of the day are great to track in morning round up and track those trends with any
// interesting stats"): yesterday's (Eastern) upsets, biggest gap first, and a few trend facts. Facts only, no "because".
const yd = etDay(new Date(now - 864e5).toISOString());
const st = (v) => (v / 10).toFixed(1) + '★', pc = (v) => (v == null ? '—' : v + '%'), n0 = (v) => Number(v || 0).toLocaleString('en-US');
const item = (r) => ({ id: r[0], gap: r[3], pro: r[4], h: `${r[6]} · #${r[5]} (${st(r[8])}) beat ${r[10]} · #${r[9]} (${st(r[12])}), ${r[7]}–${r[11]}`,
  d: `${st(r[3])} apart${r[4] ? ' · Pro League' : ''}`, watch: 'https://play.smallball.com/games/' + r[0], box: 'https://smallball.club/realstats/#/g/' + r[0] });
const yList = list.filter(r => etDay(r[1]) === yd).sort((a, b) => b[3] - a[3] || a[0] - b[0]);
const yb = byDay[yd] || [0, 0];
const W = (k) => windows.find(w => w.k === k) || {};
const facts = [];
const a = W('all'), w7 = W('d7'), w3 = W('d3'), w14 = W('d14');
if (w7.games && a.games) facts.push(`Last 7 days: underdogs won ${n0(w7.upsets)} of ${n0(w7.games)} games more than 1.5★ apart (${pc(w7.pct)}). Since the comeback: ${pc(a.pct)} (${n0(a.upsets)} of ${n0(a.games)}).`);
if (w3.games && w14.games) facts.push(`Last 3 days ${pc(w3.pct)} · last 14 days ${pc(w14.pct)}.`);
if (a.bands) facts.push('Since the comeback, by star gap: ' + a.bands.map(b => `${b.label} ${pc(b.pct)} (${n0(b.upsets)} of ${n0(b.games)})`).join(' · ') + '.');
if (a.pro && a.pro.games) facts.push(`Pro League ${pc(a.pro.pct)} (${n0(a.pro.upsets)} of ${n0(a.pro.games)}) · other games ${pc(a.other.pct)} (${n0(a.other.upsets)} of ${n0(a.other.games)}).`);
const top = list.filter(r => r[2] === Math.max(...list.map(x => x[2]))).sort((x, y) => y[3] - x[3] || x[0] - y[0])[0];
if (top) facts.push(`Biggest upset of Season ${top[2]}: ${top[6]} · #${top[5]} (${st(top[8])}) over ${top[10]} · #${top[9]} (${st(top[12])}), ${st(top[3])} apart.`);
// clubs with the most upset wins since the comeback (2+)
const wins = {}; list.forEach(r => { const k = r[5]; wins[k] = wins[k] || { t: r[5], n: r[6], c: 0 }; wins[k].c++; });
const giant = Object.values(wins).filter(x => x.c >= 2).sort((x, y) => y.c - x.c || x.t - y.t).slice(0, 3);
if (giant.length) facts.push('Most upset wins since the comeback: ' + giant.map(x => `${x.n} · #${x.t} (${x.c})`).join(' · ') + '.');
const roundup = { day: yd, games: yb[0], upsets: yb[1], list: yList.slice(0, 3).map(item), facts, u: 'https://smallball.club/realstats/watch/#upsets' };
const out = { v: 1, gap: UPSET_GAP, no_stars: noStars, windows, days, roundup,
  cols: ['id', 'at', 'season', 'gap', 'pro', 'w', 'wn', 'wr', 'ws10', 'l', 'ln', 'lr', 'ls10'], g: list };
const old = J('docs/realstats/upsets.json', {});
if (JSON.stringify({ ...old, updated_at: 0 }) !== JSON.stringify({ ...out, updated_at: 0 })) fs.writeFileSync(P('docs/realstats/upsets.json'), JSON.stringify({ ...out, updated_at: new Date().toISOString() }));
for (const w of windows) console.log(`😱 ${w.label}: ${w.upsets} upsets in ${w.games} big-gap games (${w.pct ?? '—'}%)`);
console.log(`(${noStars} games left out: a club's star rating in tenths wasn't known)`);
