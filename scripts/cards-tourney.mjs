#!/usr/bin/env node
// 🎟 Tournament mini packs (Benton, Dec 22: "Tournament card opens when you start, 1 Holo 2 regular placeholder for your
// best players that tournament. 2 opposing player cards. 3 hot dog variants every tournament."): for every tournament that
// has started (and up to 16 days after it ends), each entered club's run so far, its 3 best men of the tournament and the
// 2 best games an opposing man had against it, from the tournament's own games in Real Stats. → docs/cards/tourney/<slug>.json
// The bot (worker.js, do:'mini') fills a ripped pack's fill-in cards from these and locks them once the club's run is over.
// Facts only, from box scores. No SmallBall calls. Run: node scripts/cards-tourney.mjs
import fs from 'node:fs';
const P = (f) => new URL('../' + f, import.meta.url), J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const DAYS = 16, now = Date.now(), I = J('docs/tournaments/index.json', {}) || {};
const tours = (I.list || []).filter((t) => t.slug && +t.start <= now && !(t.finished && now - +t.finished > DAYS * 864e5));
// box row: [id, name, pos, lefty, ab, h, b2, b3, hr, bb, k, rbi, po, a, e, dp, ip]
const B = {};
for (const t of tours) { const b = J(`docs/t/${t.slug}/bracket.json`); if (b) B[t.slug] = b; }
// every Real Stats game of the last two seasons, by id and by the two clubs: a Slow Pitch match is two games (one each way)
// and the bracket keeps only one game ID, so the other is the same two clubs' game around the same time
const G = {}, PAIR = {}, pk = (x, y) => [String(x), String(y)].sort().join('-');
if (Object.keys(B).length) for (const s of fs.readdirSync(P('docs/realstats')).filter((x) => /^\d+$/.test(x)).sort((a, b) => b - a).slice(0, 2)) {
  let dir; try { dir = fs.readdirSync(P(`docs/realstats/${s}/days`)); } catch { continue; }
  for (const f of dir.filter((x) => x.endsWith('.json'))) for (const g of (J(`docs/realstats/${s}/days/${f}`, {}) || {}).games || []) { if (!g.a || !g.h) continue; G[g.id] = g; (PAIR[pk(g.a.t, g.h.t)] = PAIR[pk(g.a.t, g.h.t)] || []).push(g); }
}
const gamesOf = (m) => {
  const g0 = G[+m.g]; if (!g0) return [];
  if (!m.lg && !m.sp) return [g0];
  const t0 = Date.parse(g0.at), more = (PAIR[pk(g0.a.t, g0.h.t)] || []).filter((g) => g.id !== g0.id && g.k !== 'exhibition' && Math.abs(Date.parse(g.at) - t0) < 36 * 3600e3 && String(g.a.t) === String(g0.h.t))
    .sort((x, y) => Math.abs(Date.parse(x.at) - t0) - Math.abs(Date.parse(y.at) - t0));
  return [g0, ...more.slice(0, 1)].sort((x, y) => x.at.localeCompare(y.at));
};
const clean = (n) => String(n || '').replace(/^\s*\d+\s+/, '').replace(/[*]+$/, '').trim() || String(n || '');
const round = (l) => String(l || '').replace(/\s*·\s*Match \d+$/, '');
const hitScore = (x) => x[5] + x[6] + 2 * x[7] + 3 * x[8] + x[11] + 0.5 * x[9];
const avg = (h, ab) => ab ? (h / ab).toFixed(3).replace(/^0/, '') : '.000';
fs.mkdirSync(P('docs/cards/tourney'), { recursive: true });
let wrote = 0;
for (const t of tours) {
  const b = B[t.slug]; if (!b) continue;
  const out = Object.fromEntries((b.out || []).map((o) => [String(o.id), o]));
  const clubs = {};
  for (const e of b.entrants || []) {
    const id = String(e.id), M = {}, path = [], opp = [];
    let w = 0, l = 0;
    for (const m of (b.matches || []).filter((m) => /^\d+$/.test(String(m.g || '')) && [m.a && m.a.id, m.z && m.z.id].map(String).includes(id)).sort((x, y) => (G[+x.g] ? G[+x.g].at : '').localeCompare(G[+y.g] ? G[+y.g].at : ''))) {
      const gs = gamesOf(m); if (!gs.length) continue;
      const decided = m.w != null && m.w !== '' && !m.open, mw = decided ? String(m.w) === id : null, isA = String(m.a && m.a.id) === id;
      const myR = m.sc ? (mw ? m.sc[0] : m.sc[1]) : null, opR = m.sc ? (mw ? m.sc[1] : m.sc[0]) : null, opN = isA ? m.z && m.z.n : m.a && m.a.n;   // sc = [winner, loser]
      if (decided) { mw ? w++ : l++; path.push([mw ? 1 : 0, myR, opR, opN, round(m.l)]); }
      for (const g of gs) {
      const me = String(g.a.t) === id ? g.a : String(g.h.t) === id ? g.h : null; if (!me) continue;
      const op = me === g.a ? g.h : g.a, won = me.r > op.r;
      for (const x of me.b) {
        const p = M[x[0]] = M[x[0]] || { id: x[0], g: 0, ab: 0, h: 0, b2: 0, b3: 0, hr: 0, bb: 0, rbi: 0, ip: 0, gs: 0, pw: 0, pl: 0, ra: 0, s: 0 };
        p.g++; p.ab += x[4]; p.h += x[5]; p.b2 += x[6]; p.b3 += x[7]; p.hr += x[8]; p.bb += x[9]; p.rbi += x[11]; p.ip += x[16] || 0; p.s += hitScore(x);
        if ((x[16] || 0) >= 5) { p.gs++; won ? p.pw++ : p.pl++; p.ra += op.r * Math.min(1, x[16] / Math.max(9, me.ln ? me.ln.length : 9)); }
      }
      // the opposing man with the best game against this club
      let best = null; for (const x of op.b) { const s = hitScore(x) + ((x[16] || 0) >= 5 ? x[16] / 3 + (won ? 0 : 2) - me.r * 0.3 : 0); if (!best || s > best[0]) best = [s, x]; }
      if (best) { const x = best[1], pit = (x[16] || 0) >= 5 && x[16] / 3 + (won ? 0 : 2) - me.r * 0.3 > hitScore(x);
        opp.push({ t: op.t, id: x[0], s: +best[0].toFixed(2), vs: round(m.l), g: g.id, line: pit ? `${x[16]} innings, ${me.r} runs allowed${won ? '' : ' · the win'}` : `${x[5]}-for-${x[4]}${x[8] ? ` · ${x[8]} HR` : ''}${x[11] ? ` · ${x[11]} RBI` : ''}` }); }
      }
    }
    for (const p of Object.values(M)) if (p.gs) p.s += p.ip / 3 + 2 * p.pw - 0.3 * p.ra;
    const best = Object.values(M).filter((p) => p.s > 0).sort((x, y) => y.s - x.s).slice(0, 3).map((p) => ({ id: p.id, s: +p.s.toFixed(2),
      line: p.gs && p.ip / 3 + 2 * p.pw - 0.3 * p.ra >= p.s / 2
        ? `${p.gs} start${p.gs > 1 ? 's' : ''}, ${p.pw}–${p.pl} · ${p.ip} innings`
        : `${p.h}-for-${p.ab} (${avg(p.h, p.ab)})${p.hr ? ` · ${p.hr} HR` : ''}${p.rbi ? ` · ${p.rbi} RBI` : ''} · ${p.g} game${p.g > 1 ? 's' : ''}` }));
    const seen = new Set(), op2 = opp.sort((x, y) => y.s - x.s).filter((o) => !seen.has(o.t) && seen.add(o.t)).slice(0, 2);
    const o = out[id], champ = b.champ && String(b.champ.id) === id, done = !!(o || champ || b.done);
    const fin = champ ? 'Champions' : o ? (o.place === 2 ? 'Runner-up' : o.how ? 'Out in ' + o.how.replace(/^.*?(Losers|Winners)/, '$1').toLowerCase().replace(/^./, (c) => c.toUpperCase()) : 'Finished') : b.done ? 'Finished' : '';
    clubs[id] = { n: e.n, w, l, done: done ? 1 : 0, fin, place: champ ? 1 : o ? o.place : null, path, best, opp: op2 };
  }
  const body = { slug: t.slug, name: t.name || b.name, start: +t.start, done: b.done ? 1 : 0, n: (b.entrants || []).length, clubs };
  const f = `docs/cards/tourney/${t.slug}.json`, old = J(f);
  if (!old || JSON.stringify({ ...old, updated: 0 }) !== JSON.stringify({ ...body, updated: 0 })) { fs.writeFileSync(P(f), JSON.stringify({ ...body, updated: new Date().toISOString() })); wrote++; }
}
console.log(`🎟 Tournament mini packs: ${tours.length} tournaments, ${wrote} updated.`);
