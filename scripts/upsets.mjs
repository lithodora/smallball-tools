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

const all = [];   // { at, season, kind, gap, up }
const list = [];  // every upset
let noStars = 0;
for (const season of fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort()) {
  const dir = `docs/realstats/${season}/days`; if (!fs.existsSync(P(dir))) continue;
  for (const f of fs.readdirSync(P(dir)).filter(f => f.endsWith('.json')).sort()) {
    for (const g of (J(`${dir}/${f}`, {}).games || [])) {
      if (g.k === 'exhibition' || !g.a || !g.h) continue;
      if (!g.a.s10 || !g.h.s10) { noStars++; continue; }
      const u = upsetOf(g); if (!u) continue;
      all.push({ at: g.at, season: +season, kind: g.k, gap: u.gap, up: u.up });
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
const out = { v: 1, gap: UPSET_GAP, no_stars: noStars, windows,
  cols: ['id', 'at', 'season', 'gap', 'pro', 'w', 'wn', 'wr', 'ws10', 'l', 'ln', 'lr', 'ls10'], g: list };
const old = J('docs/realstats/upsets.json', {});
if (JSON.stringify({ ...old, updated_at: 0 }) !== JSON.stringify({ ...out, updated_at: 0 })) fs.writeFileSync(P('docs/realstats/upsets.json'), JSON.stringify({ ...out, updated_at: new Date().toISOString() }));
for (const w of windows) console.log(`😱 ${w.label}: ${w.upsets} upsets in ${w.games} big-gap games (${w.pct ?? '—'}%)`);
console.log(`(${noStars} games left out: a club's star rating in tenths wasn't known)`);
