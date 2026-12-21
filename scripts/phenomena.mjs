// 🔭 SmallBall Phenomena on the Watch (Slip, Dec 21: the upsets page "becomes part of the 'SmallBall phenomenon on the watch'
// and includes the walks at centennial"). Odd patterns in SmallBall games, tracked over time, facts only (no "why").
// Writes docs/realstats/watch.json for smallball.club/realstats/watch/. Big upsets have their own file (scripts/upsets.mjs →
// upsets.json); this one adds 🚶 walks at Centennial Field: walks a game at every park, Centennial day by day, since the
// comeback / each season / last 3, 7, 14 days, and the games with the most walks. Exhibitions left out. No SmallBall calls.
// Run: node scripts/phenomena.mjs (the Player leaders robot runs it after upsets.mjs).
import fs from 'node:fs';

const P = f => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const etDay = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const short = n => String(n || '').replace(/\s*[\(\[~].*$/, '').trim() || String(n || '');
const CENT = 13;   // Centennial Field
const IDX = J('docs/realstats/index.json', {}), PARKS = IDX.parks || {};

const G = [];   // { at, day, season, pk, bb, pa, id, a, h }
for (const season of fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort()) {
  const dir = `docs/realstats/${season}/days`; if (!fs.existsSync(P(dir))) continue;
  for (const f of fs.readdirSync(P(dir)).filter(f => f.endsWith('.json')).sort()) {
    for (const g of (J(`${dir}/${f}`, {}).games || [])) {
      if (g.k === 'exhibition' || !g.a || !g.h || !g.a.b || !g.h.b) continue;
      const side = (x) => x.b.reduce((t, r) => [t[0] + (r[9] || 0), t[1] + (r[4] || 0) + (r[9] || 0)], [0, 0]);
      const A = side(g.a), H = side(g.h);
      G.push({ id: g.id, at: g.at, day: etDay(g.at), season: +season, pk: g.pk, bb: A[0] + H[0], pa: A[1] + H[1],
        a: [g.a.t, short(g.a.n), g.a.r, A[0]], h: [g.h.t, short(g.h.n), g.h.r, H[0]] });
    }
  }
}
const sum = (gs) => { const bb = gs.reduce((t, x) => t + x.bb, 0), pa = gs.reduce((t, x) => t + x.pa, 0);
  const s = gs.map(x => x.bb).sort((a, b) => a - b);
  return { games: gs.length, bb, bbpg: gs.length ? +(bb / gs.length).toFixed(1) : null, bbp: pa ? +(100 * bb / pa).toFixed(1) : null,
    med: s.length ? s[Math.floor(s.length / 2)] : null, max: s.length ? s[s.length - 1] : null }; };
const now = Date.now(), seasons = [...new Set(G.map(x => x.season))].sort((a, b) => b - a);
const cent = G.filter(x => x.pk === CENT), other = G.filter(x => x.pk !== CENT);
const pick = (gs, k) => k === 'all' ? gs : k[0] === 's' ? gs.filter(x => x.season === +k.slice(1)) : gs.filter(x => Date.parse(x.at) > now - +k.slice(1) * 864e5);
const keys = [['all', 'Since the comeback'], ['d3', 'Last 3 days'], ['d7', 'Last 7 days'], ['d14', 'Last 14 days'], ...seasons.map(s => ['s' + s, 'Season ' + s])];
const windows = keys.map(([k, label]) => ({ k, label, cent: sum(pick(cent, k)), other: sum(pick(other, k)) }));
const parks = Object.entries(G.reduce((m, x) => ((m[x.pk] = m[x.pk] || []).push(x), m), {}))
  .map(([pk, gs]) => ({ pk: +pk, name: PARKS[pk] || 'Park ' + pk, ...sum(gs) })).sort((a, b) => b.bbpg - a.bbpg);
const byDay = {}; for (const x of G) { const d = byDay[x.day] = byDay[x.day] || [0, 0, 0, 0]; if (x.pk === CENT) { d[0]++; d[1] += x.bb; } else { d[2]++; d[3] += x.bb; } }
const days = Object.keys(byDay).sort().map(d => [d, ...byDay[d]]);   // [day, cent games, cent walks, other games, other walks]
const most = cent.slice().sort((a, b) => b.bb - a.bb || a.id - b.id).slice(0, 25).map(x => [x.id, x.at, x.season, x.bb, ...x.a, ...x.h]);
const out = { v: 1, centennial: { pk: CENT, name: PARKS[CENT] || 'Centennial Field', windows, parks, days, most,
  most_cols: ['id', 'at', 'season', 'walks', 'a', 'an', 'ar', 'abb', 'h', 'hn', 'hr', 'hbb'] } };
const old = J('docs/realstats/watch.json', {});
if (JSON.stringify({ ...old, updated_at: 0 }) !== JSON.stringify({ ...out, updated_at: 0 })) fs.writeFileSync(P('docs/realstats/watch.json'), JSON.stringify({ ...out, updated_at: new Date().toISOString() }));
for (const w of windows) console.log(`🚶 ${w.label}: Centennial ${w.cent.bbpg ?? '—'} walks a game (${w.cent.games} games) vs ${w.other.bbpg ?? '—'} elsewhere (${w.other.games})`);
