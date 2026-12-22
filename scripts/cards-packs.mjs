// 🃏 SmallBall.club Collector Cards: each club's pack for a season (Slip, Dec 21: "a pack each season with your players
// name"; "better cards" → pack opening first). From the Real Stats game logs already in the repo (no SmallBall calls):
// every man who played for the club this season (exhibitions left out), his card numbers (per 10 games + the season line),
// pose, most-played park and whether it's his rookie season. The club's top man is the pack's holo.
// Writes docs/cards/packs/<season>/<club>.json and docs/cards/packs/<season>/index.json (every club, for the picker).
// Only writes files that changed. Run: node scripts/cards-packs.mjs [season]
import fs from 'node:fs';
import { C, line } from '../docs/realstats/stats.mjs';
import { cardName } from './card-names.mjs';

const P = f => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const seasons = fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort();
const season = process.argv[2] || seasons[seasons.length - 1];
const prev = seasons[seasons.indexOf(season) - 1];
const POS_SPR = { P: 'windup', C: 'catcher', SS: 'gun', '2B': 'gun', LF: 'flyball', CF: 'flyball', RF: 'flyball' };
const clubs = (J(`docs/realstats/${season}/clubs.json`, {}).c) || {};
const r1 = (v) => Math.round(v * 10) / 10, r3 = (v) => v == null ? null : Math.round(v * 1000) / 1000;

const by = {};
for (let f = 0; f < 128; f++) {
  const cur = J(`docs/realstats/${season}/players/${f}.json`, {}).p || {};
  const old = prev ? (J(`docs/realstats/${prev}/players/${f}.json`, {}).p || {}) : null;
  for (const [id, v] of Object.entries(cur)) {
    const rows = (v.gl || []).filter(r => !(r[C.f] & 8) && String(r[C.t]) === String(v.t));
    if (rows.length < 3) continue;
    const m = line(rows), g = m.g, pos = Object.entries(m.gs).sort((a, b) => b[1] - a[1])[0][0];
    const pit = m.ip > 0 && (pos === 'P' || m.pa < m.pg * 3 + 10);
    const pk = {}; rows.forEach(r => { pk[r[C.pk]] = (pk[r[C.pk]] || 0) + 1; });
    const man = {
      id: +id, n: cardName(v.n || '#' + id), raw: v.n || '', pos, pit: pit ? 1 : 0, L: v.L ? 1 : 0, g,
      pose: pit ? 'windup' : POS_SPR[pos] || 'stance',
      park: +Object.entries(pk).sort((a, b) => b[1] - a[1])[0][0],
      rc: old && !old[id] ? 1 : 0,
      s: pit ? { k10: r1(10 * m.ka / g), w: m.pw, l: m.pl, ra9: m.ra9 != null ? Math.round(m.ra9 * 100) / 100 : null, ip: Math.round(m.ip), k: m.ka }
             : { hr10: r1(10 * m.hr / g), h10: r1(10 * m.h / g), rbi10: r1(10 * m.rbi / g), avg: r3(m.avg), ops: r3(m.ops), hr: m.hr }
    };
    // the card back: his season line + his best game (hitters: hits, homers, RBI; pitchers: strikeouts, fewest runs)
    man.b = pit ? { ip: Math.round(m.ip), h: m.ha, bb: m.bba, k: m.ka, hr: m.hra, whip: m.whip != null ? Math.round(m.whip * 100) / 100 : null }
                : { ab: m.ab, h: m.h, b2: m.b2, b3: m.b3, hr: m.hr, rbi: m.rbi, bb: m.bb, k: m.k, obp: r3(m.obp), slg: r3(m.slg) };
    const score = r => pit ? (r[C.ip] > 0 ? r[C.ka] * 2 + r[C.ip] - r[C.ra] * 3 : -99) : r[C.h] * 2 + r[C.hr] * 3 + r[C.rbi] + r[C.bb] * 0.5;
    const bg = rows.reduce((a, r) => score(r) > score(a) ? r : a, rows[0]);
    const on = c => (clubs[c] || [])[0] || 'Club ' + c;
    man.best = { g: bg[C.g], vs: on(bg[C.o]), home: bg[C.home] ? 1 : 0,
      t: pit ? `${Math.round(bg[C.ip])} IP, ${bg[C.ka]} K, ${bg[C.ra]} R`
             : `${bg[C.h]}-for-${bg[C.ab]}` + (bg[C.hr] ? `, ${bg[C.hr]} HR` : '') + (bg[C.rbi] ? `, ${bg[C.rbi]} RBI` : '') + (bg[C.bb] ? `, ${bg[C.bb]} BB` : '') };
    // pack order + holo: the man who did the most for the club (pitchers by K and runs kept down, hitters by OPS × games)
    man.v = pit ? g * (m.ka / Math.max(1, m.ip)) * 9 / Math.max(1, m.ra9 || 9) : g * (m.ops || 0);
    (by[v.t] = by[v.t] || []).push(man);
  }
}
const dir = `docs/cards/packs/${season}`; fs.mkdirSync(P(dir), { recursive: true });
let wrote = 0;
const index = [];
for (const [t, men] of Object.entries(by)) {
  men.sort((a, b) => b.v - a.v);
  men.forEach((m, i) => { m.holo = i === 0 ? 1 : 0; delete m.v; });
  const c = clubs[t] || [];
  const out = { v: 1, season: +season, club: { t: +t, n: c[0] || 'Club ' + t, st: c[2] || 0 }, men };
  index.push([+t, c[0] || 'Club ' + t, c[2] || 0, men.length]);
  const file = `${dir}/${t}.json`, body = JSON.stringify(out);
  let old = ''; try { old = fs.readFileSync(P(file), 'utf8'); } catch { }
  if (old !== body) { fs.writeFileSync(P(file), body); wrote++; }
}
index.sort((a, b) => a[1].localeCompare(b[1]));
const ib = JSON.stringify({ v: 1, season: +season, cols: ['t', 'n', 'st', 'men'], c: index });
let io = ''; try { io = fs.readFileSync(P(dir + '/index.json'), 'utf8'); } catch { }
if (io !== ib) fs.writeFileSync(P(dir + '/index.json'), ib);
console.log(`🃏 Packs Season ${season}: ${index.length} clubs, ${Object.values(by).reduce((a, m) => a + m.length, 0)} men, ${wrote} files changed`);
