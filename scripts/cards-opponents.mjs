// 🤝 Who each club plays most, for the Christmas packs (Benton, Dec 22: "1 own pack, 4 others. Include common opponents that you
// play a lot"): a person rips 1 pack of their own club and 4 of other clubs, mostly the clubs they play the most, so they have
// to trade to get more of their own men. From the Real Stats club game logs already in the repo (no SmallBall calls).
// Writes docs/cards/opponents.json: o = { club: [[opponent, games], …] } (top 12, exhibitions left out, only clubs that have
// a pack this season) and act = clubs with a pack that played in the last 7 days (the fill-in pool).
// Run: node scripts/cards-opponents.mjs [season]
import fs from 'node:fs';
const P = (f) => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const seasons = fs.readdirSync(P('docs/realstats')).filter((s) => /^\d+$/.test(s)).sort();
const season = process.argv[2] || seasons[seasons.length - 1], prev = seasons[seasons.indexOf(season) - 1];
const idx = J(`docs/cards/packs/${season}/index.json`, { c: [] }), has = new Set(idx.c.filter((c) => c[3] >= 9).map((c) => String(c[0])));
const cnt = {}, last = {};
for (const se of [prev, season].filter(Boolean)) for (let f = 0; f < 32; f++) {
  const D = J(`docs/realstats/${se}/clubs/${f}.json`); if (!D || !D.c) continue;
  const gi = Object.fromEntries((D.gcols || []).map((k, i) => [k, i])), days = D.days || [];
  for (const [t, v] of Object.entries(D.c)) for (const r of v.g || []) {
    if (r[gi.f] & 8) continue;
    const o = String(r[gi.o]); if (o === t) continue;
    const m = (cnt[t] = cnt[t] || {}); m[o] = (m[o] || 0) + (se === season ? 2 : 1);   // this season counts double
    if (se === season) { const d = days[r[gi.d]]; if (d && (!last[t] || d > last[t])) last[t] = d; }
  }
}
const o = {};
for (const [t, m] of Object.entries(cnt)) { const L = Object.entries(m).filter(([x]) => has.has(x)).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([x, n]) => [+x, n]); if (L.length) o[t] = L; }
const day = (s) => Date.parse(s + 'T12:00:00Z'), newest = Math.max(0, ...Object.values(last).map(day));
const act = Object.keys(last).filter((t) => has.has(t) && newest - day(last[t]) <= 7 * 864e5).map(Number).sort((a, b) => a - b);
const body = JSON.stringify({ v: 1, season: +season, o, act });
let old = ''; try { old = fs.readFileSync(P('docs/cards/opponents.json'), 'utf8'); } catch { }
if (old !== body) fs.writeFileSync(P('docs/cards/opponents.json'), body);
console.log(`🤝 Opponents: ${Object.keys(o).length} clubs, ${act.length} active in the last 7 days`);
