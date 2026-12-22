// 🤓 The Stats Booth's numbers (Slip, Dec 22: "Stat nerd boy and Val … in the stats booth" on SmallBall Tonight).
// Reads every Real Stats game file and writes docs/realstats/booth.json, the one file the booth reads its numbers from:
//   nums   Tonight's Number: the rarest single-game feats in the Pro Leagues over the last 30 hours, and how rare each is
//          (not from 40-run blowouts)
//   turns  The Turning Point: the last 30 hours' Pro League winners who came back from the worst spots, and how often
//          clubs win from there
//   gut    Gut Check: Hoss's old sayings against every close matchup since Season 485
//   drama  how many games reach each Drama score
// Facts only, always with the sample size. Exhibitions and Centennial Field are left out everywhere; "close" = both
// clubs' stars known and within one star. No SmallBall calls. Run: node scripts/booth.mjs [--now <iso>] (the Real Stats robot runs it).
import fs from 'node:fs';
import { cardName } from '../docs/cards/card-names.mjs';

const P = f => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const i = process.argv.indexOf('--now'), now = i > 0 ? Date.parse(process.argv[i + 1]) : Date.now();
const FRESH = 30 * 3600e3, CENTENNIAL = 13;
// a man's row: [id, name, pos, spot, ab, h, b2, b3, hr, bb, k, rbi, po, a, e, dp, ip]
const H = 5, B3 = 7, HR = 8, K = 10, RBI = 11, IP = 16;

const games = [];
for (const s of fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort())
  for (const f of fs.readdirSync(P(`docs/realstats/${s}/days`)).filter(f => f.endsWith('.json')).sort())
    for (const g of J(`docs/realstats/${s}/days/${f}`, {}).games || [])
      if (g.k !== 'exhibition' && g.pk !== CENTENNIAL && g.a && g.h && g.a.r !== g.h.r && Date.parse(g.at) <= now) games.push(g);
const fresh = g => g.k === 'pro' && Date.parse(g.at) > now - FRESH;
const close = g => g.a.s10 && g.h.s10 && Math.abs(g.a.s10 - g.h.s10) <= 10;
const sum = (rows, c) => (rows || []).reduce((t, r) => t + (Number(r[c]) || 0), 0);

// 🔢 Tonight's Number
const KINDS = ['k', 'h', 'hr', 'rbi', 'b3'];
const seen = Object.fromEntries(KINDS.map(k => [k, new Map()])), tried = Object.fromEntries(KINDS.map(k => [k, 0])), today = [];
const feat = (k, v, g, side, row) => { tried[k]++; seen[k].set(v, (seen[k].get(v) || 0) + 1); if (v && fresh(g) && Math.abs(g.a.r - g.h.r) < 40) today.push({ k, v, g, side, row }); };
for (const g of games) for (const side of ['a', 'h']) {
  const me = g[side], opp = g[side === 'a' ? 'h' : 'a']; if (!me.b || !opp.b) continue;
  for (const r of me.b) { feat('h', r[H], g, side, r); feat('hr', r[HR], g, side, r); feat('rbi', r[RBI], g, side, r); feat('b3', r[B3], g, side, r); }
  const arms = me.b.filter(r => r[IP] > 0);
  if (arms.length === 1) feat('k', sum(opp.b, K), g, side, arms[0]);   // one arm all game, so the other club's strikeouts are his
}
const atLeast = (k, v) => { let n = 0; for (const [x, c] of seen[k]) if (x >= v) n += c; return n; };
const nums = [], used = new Set();
for (const x of today.map(x => ({ ...x, n: atLeast(x.k, x.v), of: tried[x.k] })).sort((a, b) => a.n / a.of - b.n / b.of || b.v - a.v)) {
  if (used.has(x.g.id) || nums.filter(y => y.k === x.k).length >= 2) continue;
  const me = x.g[x.side], opp = x.g[x.side === 'a' ? 'h' : 'a'], man = cardName(x.row[1]); if (/^(Unnamed|Unknown|No\. )/.test(man)) continue;
  used.add(x.g.id); nums.push({ k: x.k, v: x.v, man, pid: x.row[0], t: me.t, tn: me.n, opp: opp.n, r: me.r, or: opp.r, g: x.g.id, at: x.g.at, n: x.n, of: x.of });
  if (nums.length >= 6) break;
}

// 📈 The Turning Point: spots[side][half][runs down] = [clubs there, clubs that won]. half 2i+1 = the middle of inning i+1, 2i+2 = its end
const spots = { a: {}, h: {} };
const halves = (g, side, fn) => { const A = g.a.ln || [], B = g.h.ln || []; let d = 0;
  for (let n = 0; n < Math.max(A.length, B.length); n++) for (const bot of [0, 1]) { const v = (bot ? B : A)[n]; if (v == null) continue; d += bot === (side === 'h' ? 1 : 0) ? -v : v; fn(2 * n + 1 + bot, d); } };
for (const g of games) for (const side of ['a', 'h']) { const won = g[side].r > g[side === 'a' ? 'h' : 'a'].r;
  halves(g, side, (h, d) => { if (d < 1) return; const t = spots[side][h] = spots[side][h] || []; for (let k = 1; k <= d; k++) { t[k] = t[k] || [0, 0]; t[k][0]++; if (won) t[k][1]++; } }); }
const turns = [];
for (const g of games.filter(fresh)) {
  const side = g.h.r > g.a.r ? 'h' : 'a', W = g[side], L = g[side === 'a' ? 'h' : 'a']; let best = null;
  halves(g, side, (h, d) => { const t = d >= 3 && spots[side][h][d]; if (t && t[0] >= 50 && (!best || t[1] / t[0] < best.won / best.of)) best = { down: d, inn: Math.ceil(h / 2), mid: h % 2, of: t[0], won: t[1] }; });
  if (best) turns.push({ g: g.id, at: g.at, t: W.t, tn: W.n, opp: L.n, r: W.r, or: L.r, home: side === 'h' ? 1 : 0, ...best });
}
turns.sort((a, b) => a.won / a.of - b.won / b.of || b.down - a.down); turns.splice(6);

// 🥊 Gut Check. y = the saying held in this game, null = the game doesn't test it
const lead = (g, inn) => { let a = 0, h = 0; for (let n = 0; n < inn; n++) { if (g.a.ln[n] == null || g.h.ln[n] == null) return null; a += g.a.ln[n]; h += g.h.ln[n]; } return h - a; };
const homeWon = g => g.h.r > g.a.r, more = (g, c) => { const d = sum(g.h.b, c) - sum(g.a.b, c); return d ? d > 0 === homeWon(g) : null; };
const GUT = {
  first: g => { for (let n = 0; n < g.a.ln.length; n++) { if (g.a.ln[n]) return !homeWon(g); if (g.h.ln[n]) return homeWon(g); } return null; },
  hold6: g => { const d = lead(g, 6); return d != null && Math.abs(d) === 1 ? d > 0 === homeWon(g) : null; },
  triples: g => more(g, B3),
  homers: g => more(g, HR),
  home: g => (g.a.s10 === g.h.s10 ? homeWon(g) : null),
  over: g => { const d = lead(g, 5); return d != null && Math.abs(d) >= 5 ? d > 0 !== homeWon(g) : null; },
};
const gut = Object.entries(GUT).map(([k, f]) => { let of = 0, won = 0; for (const g of games) { if (!close(g) || !g.a.ln || !g.h.ln || !g.a.b || !g.h.b) continue; const y = f(g); if (y == null) continue; of++; if (y) won++; } return { k, won, of }; }).filter(x => x.of);

// 🎭 the Drama Meter
// (the scores the website and the show use, with the big-stage bonus: classics.json keeps every game of 8 or more)
const D = { of: games.length, 10: 0, 15: 0, 20: 0 }, ids = new Set(games.map(g => g.id));
for (const x of fs.readdirSync(P('docs/realstats')).filter(x => /^\d+$/.test(x)))
  for (const r of J(`docs/realstats/${x}/classics.json`, {}).g || []) if (ids.has(r[0])) for (const m of [10, 15, 20]) if (r[2] >= m) D[m]++;

const out = { v: 1, since: 'Season 485', games: games.length, last: games.reduce((m, g) => (g.at > m ? g.at : m), ''), nums, turns, gut, drama: D };
const old = J('docs/realstats/booth.json', {});
if (JSON.stringify({ ...old, updated_at: 0 }) !== JSON.stringify({ ...out, updated_at: 0 })) fs.writeFileSync(P('docs/realstats/booth.json'), JSON.stringify({ ...out, updated_at: new Date(now).toISOString() }));
console.log(`🤓 Stats Booth: ${games.length} games · ${nums.length} numbers · ${turns.length} comebacks · ${gut.length} sayings`);
