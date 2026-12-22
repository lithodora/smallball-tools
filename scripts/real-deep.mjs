// 🔎 The deeper Real Stats files (Slip, Dec 21), built by scripts/archive.mjs from the games it already keeps:
//   <season>/ranks/<games>-<league>.json  marks every man is ranked against, per star tier (page: 🏅 Where he ranks)
//   <season>/hot/<games>-<league>.json    hottest bats and arms lately, streaks going now and the longest (page: 🔥 Hot)
//   winprob.json                          home club's win chance by inning, lead and star gap (page: 📈 on every game)
import { C, TIERS, inTier, modeOK, line } from "../docs/realstats/stats.mjs";
import { RANK_PA, RANK_IP, RANK_BAT, RANK_PIT, HOT_G, HOT_PA, HOT_ST, HOT_DAYS, marks, streak, hitGame, hrGame, wpGroup, wpGap } from "../docs/realstats/deep.mjs";

// tot = every man's line() at one tier under one set of switches
export function ranksOf(tot) {
  const b = tot.filter((z) => z.pa >= RANK_PA && z.ab), p = tot.filter((z) => z.ip >= RANK_IP);
  return { bat: { n: b.length, q: Object.fromEntries(RANK_BAT.map(([k]) => [k, marks(b.map((z) => z[k]))])) }, pit: { n: p.length, q: Object.fromEntries(RANK_PIT.map(([k]) => [k, marks(p.map((z) => z[k]))])) } };
}

// P = players {id: {n, t, L, gl}}, CL = clubs {id: {n, s, g}}, days = the season's days, ctx = context() for these switches
export function hotOf(P, CL, days, ctx, match, lg) {
  const recent = days.length - HOT_DAYS, tiers = {}, r1 = (v) => Math.round(v * 10) / 10;
  for (const [tk] of TIERS) {
    const bats = [], arms = [], hs = [], hb = [], ks = [], kb = [], cs = [], cb = [];
    for (const [id, p] of Object.entries(P)) {
      const rows = p.gl.filter((r) => modeOK(r[C.f], match, lg) && inTier(r[C.s], tk)); if (!rows.length) continue;
      const on = rows[rows.length - 1][C.d] >= recent, who = [+id, p.n, p.t, p.L];
      if (on && rows.length >= HOT_G) { const z = line(rows.slice(-HOT_G), ctx); if (z.pa >= HOT_PA && z.opsPlus != null) bats.push([...who, z.opsPlus, `${z.h}-for-${z.ab}, ${z.hr} HR, ${z.rbi} RBI`]); }
      const st = rows.filter((r) => r[C.ip] > 0);
      if (st.length >= HOT_ST && st[st.length - 1][C.d] >= recent) { const z = line(st.slice(-HOT_ST), ctx); if (z.ra9Plus != null) arms.push([...who, z.ra9Plus, `${z.pw}-${z.pl}, ${r1(z.ra9).toFixed(1)} runs per 9, ${z.ka} K`]); }
      const span = (s) => (s.best ? [s.from[C.g], s.to[C.g], days[s.from[C.d]], days[s.to[C.d]]] : []);
      const h = streak(rows, hitGame), k = streak(rows, hrGame);
      if (on && h.now >= 5) hs.push([...who, h.now]); if (h.best >= 5) hb.push([...who, h.best, ...span(h)]);
      if (on && k.now >= 2) ks.push([...who, k.now]); if (k.best >= 2) kb.push([...who, k.best, ...span(k)]);
    }
    for (const [t, c] of Object.entries(CL)) {
      if (!inTier(c.s, tk)) continue; const g = c.g.filter((x) => modeOK(x[6], match, lg)); if (!g.length) continue;
      const s = streak(g, (x) => x[4] > x[5]);
      if (s.now >= 3 && g[g.length - 1][1] >= recent) cs.push([+t, c.n, s.now]);
      if (s.best >= 3) cb.push([+t, c.n, s.best, s.from[0], s.to[0], days[s.from[1]], days[s.to[1]]]);
    }
    const top = (l, i, n = 15) => l.sort((a, b) => b[i] - a[i] || a[0] - b[0]).slice(0, n);
    tiers[tk] = { bats: top(bats, 4), arms: top(arms, 4), hs: top(hs, 4), hb: top(hb, 4), ks: top(ks, 4), kb: top(kb, 4), cs: top(cs, 2), cb: top(cb, 2) };
  }
  return { v: 1, day: days[days.length - 1] || "", tiers };
}

// a club's runs by inning and how it does from ahead or behind after 6, per flags: [scored ×10, allowed ×10, games, lead W, L, tied W, L, behind W, L]
// (the 10th number is every extra inning together)
export function inningsOf(li, me, op, f) {
  if (!Array.isArray(me.ln) || !Array.isArray(op.ln)) return;
  const x = li[f] = li[f] || [new Array(10).fill(0), new Array(10).fill(0), 0, 0, 0, 0, 0, 0, 0];
  me.ln.forEach((v, i) => { x[0][Math.min(i, 9)] += v || 0; }); op.ln.forEach((v, i) => { x[1][Math.min(i, 9)] += v || 0; }); x[2]++;
  const six = (l) => l.slice(0, 6).reduce((a, b) => a + (b || 0), 0), d = six(me.ln) - six(op.ln);
  x[(d > 0 ? 3 : d === 0 ? 5 : 7) + (me.r > op.r ? 0 : 1)]++;
}

// win chance: for each spot (0 = before the game, 1 = after the top of the 1st … 18 = after 9), a logistic fit of "home won"
// on [1, home lead, star gap]. Exhibitions are left out. Plain Newton steps with a small ridge so a thin spot can't blow up.
export function winProb(games) {
  const G = { 1: [], 5: [], 8: [], c: [] };
  for (const g of games) if (g.k !== "exhibition" && g.a.r !== g.h.r && Array.isArray(g.a.ln) && Array.isArray(g.h.ln)) G[wpGroup(g)].push(g);
  const out = { v: 1, about: "home win chance = 1/(1+exp(-(m0 + m1*home lead + m2*home star gap))) after each half-inning", g: {} };
  for (const [k, gs] of Object.entries(G)) {
    if (gs.length < 200) continue;
    const S = Array.from({ length: 19 }, () => []);
    for (const g of gs) { let lead = 0; const gap = wpGap(g), y = g.h.r > g.a.r ? 1 : 0; S[0].push([0, gap, y]);
      for (let i = 0; i < Math.max(g.a.ln.length, g.h.ln.length); i++) for (const b of [0, 1]) { const v = (b ? g.h : g.a).ln[i]; if (v == null) continue; lead += b ? v : -v; S[Math.min(b ? 18 : 17, 2 * i + 1 + b)].push([lead, gap, y]); } }
    // after 9 only a tie goes on, so spot 18 is fitted on tied games alone (its lead term just keeps the sign right)
    S[18] = S[18].filter((x) => x[0] === 0);
    out.g[k] = { n: gs.length, m: S.map((r, i) => { const w = logit(r, i === 0 || i === 18); if (i === 18) w[1] = 5; return w.map((v) => Math.round(v * 1e4) / 1e4); }) };
  }
  return out;
}
function logit(rows, noLead) {
  let w = [0, 0, 0];
  for (let it = 0; it < 25; it++) {
    const g = [0, 0, 0], H = [[1e-6, 0, 0], [0, noLead ? 1e9 : 0.5, 0], [0, 0, 2]]; for (let i = 0; i < 3; i++) g[i] = -H[i][i] * w[i];
    for (const [l, s, y] of rows) { const x = [1, l, s], p = 1 / (1 + Math.exp(-(w[0] + w[1] * l + w[2] * s))), v = p * (1 - p); for (let i = 0; i < 3; i++) { g[i] += (y - p) * x[i]; for (let j = 0; j < 3; j++) H[i][j] += v * x[i] * x[j]; } }
    const d = solve3(H, g); if (!d) break; w = w.map((v, i) => v + d[i]); if (Math.max(...d.map(Math.abs)) < 1e-6) break;
  }
  return w;
}
function solve3(H, g) {
  const A = H.map((r, i) => [...r, g[i]]);
  for (let c = 0; c < 3; c++) { let p = c; for (let i = c + 1; i < 3; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i; [A[c], A[p]] = [A[p], A[c]]; if (Math.abs(A[c][c]) < 1e-12) return null;
    for (let i = 0; i < 3; i++) if (i !== c) { const f = A[i][c] / A[c][c]; for (let j = c; j < 4; j++) A[i][j] -= f * A[c][j]; } }
  return A.map((r, i) => r[3] / r[i]);
}
