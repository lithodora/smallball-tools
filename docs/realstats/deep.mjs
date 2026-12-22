// 🔎 The deeper Real Stats (Slip, Dec 21: "deeper real stats"): streaks, form, rankings and win chance.
// Shared by the page (app.mjs) and the robot (scripts/archive.mjs), like stats.mjs. Box-score numbers only, never skills.
import { C } from "./stats.mjs";

// Rankings and the Hot page: how much a man must have played to be ranked, and what "lately" means.
export const RANK_PA = 60, RANK_IP = 54, HOT_G = 10, HOT_PA = 40, HOT_ST = 5, HOT_DAYS = 3;

// rankings: [key, label, 1 = higher is better / -1 = lower is better]
export const RANK_BAT = [["opsPlus", "OPS+", 1], ["avg", "AVG", 1], ["obp", "OBP", 1], ["slg", "SLG", 1], ["iso", "ISO", 1], ["hrp", "HR per PA", 1], ["bbp", "BB%", 1], ["kp", "K%", -1]];
export const RANK_PIT = [["ra9Plus", "RA9+", 1], ["ra9", "RA/9", -1], ["fip", "FIP", -1], ["whip", "WHIP", -1], ["k9", "K/9", 1], ["bb9", "BB/9", -1]];

// 21 marks (lowest, 5%, 10% … highest) of a list of numbers: enough to place anyone, and tiny to download
export function marks(vals) {
  const a = vals.filter((v) => v != null && isFinite(v)).sort((x, y) => x - y); if (!a.length) return null;
  return Array.from({ length: 21 }, (_, i) => { const p = (i / 20) * (a.length - 1), k = Math.floor(p); return Math.round((a[k] + (a[Math.min(k + 1, a.length - 1)] - a[k]) * (p - k)) * 1e4) / 1e4; });
}
// how many percent of the ranked men he beats (1–99)
export function rankOf(q, v, dir) {
  if (!q || v == null || !isFinite(v)) return null;
  let below = 0, upto = 0;   // ties count half
  const at = (strict) => { if (strict ? v <= q[0] : v < q[0]) return 0; if (strict ? v > q[20] : v >= q[20]) return 100;
    let i = 0; while (i < 20 && (strict ? q[i + 1] < v : q[i + 1] <= v)) i++; const w = q[i + 1] - q[i]; return 5 * (i + (w > 0 ? Math.min(1, (v - q[i]) / w) : 0)); };
  below = at(true); upto = at(false);
  const p = (below + upto) / 2; return Math.max(1, Math.min(99, Math.round(dir < 0 ? 100 - p : p)));
}

// a streak through a man's games, oldest first. yes(row) = true keeps it going, false ends it, null = the game doesn't count
// (a hitting streak skips games with no at-bat). Returns { now, best, from, to } (from/to = first and last row of the best).
export function streak(rows, yes) {
  let run = [], best = [];
  for (const r of rows) { const y = yes(r); if (y == null) continue; if (y) { run.push(r); if (run.length > best.length) best = run.slice(); } else run = []; }
  return { now: run.length, best: best.length, from: best[0], to: best[best.length - 1] };
}
export const hitGame = (r) => (r[C.ab] ? r[C.h] > 0 : null);
export const hrGame = (r) => (r[C.ab] ? r[C.hr] > 0 : null);

// 📈 Win chance: the home club's chance of winning after each half-inning, from how often home clubs really won from that
// spot (scripts/real-deep.mjs fits it on every Real Stats game: lead, inning and star gap, one set per star tier, and one
// for Centennial Field, where scores run far higher). W = winprob.json. Returns [{ half, inn, bot, lead, p }], first = before the game.
export const wpGroup = (g) => { if (g.pk === 13) return "c"; const s = ((g.a.s || 0) + (g.h.s || 0)) / 2; return s >= 7.5 ? "8" : s >= 4.5 ? "5" : "1"; };
export const wpGap = (g) => (g.a.s10 && g.h.s10 ? (g.h.s10 - g.a.s10) / 10 : 0);
export function winChance(g, W) {
  const A = g.a.ln, H = g.h.ln, M = W && W.g && W.g[wpGroup(g)]; if (!A || !H || !M || !A.length) return null;
  const gap = wpGap(g), p = (k, lead) => { const m = M.m[k]; return 1 / (1 + Math.exp(-(m[0] + m[1] * lead + m[2] * gap))); };
  const out = [{ half: 0, inn: 0, bot: 0, lead: 0, p: p(0, 0) }]; let lead = 0; const n = Math.max(A.length, H.length);
  for (let i = 0; i < n; i++) for (const bot of [0, 1]) {
    const v = (bot ? H : A)[i]; if (v == null) continue;
    lead += bot ? v : -v;
    const k = Math.min(bot ? 18 : 17, 2 * i + 1 + bot);   // extra innings read like the 9th
    out.push({ half: 2 * i + 1 + bot, inn: i + 1, bot, lead, r: v, p: p(k, lead) });
  }
  out[out.length - 1].p = g.h.r > g.a.r ? 1 : g.h.r < g.a.r ? 0 : 0.5;
  return out;
}
// the half-inning that moved the win chance most toward the club that won
export function turningPoint(w, homeWon) {
  let best = null; for (let i = 1; i < w.length; i++) { const d = (w[i].p - w[i - 1].p) * (homeWon ? 1 : -1); if (!best || d > best.d) best = { d, i }; }
  return best && best.d >= 0.08 ? best : null;
}
