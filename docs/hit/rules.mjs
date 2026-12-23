// The rules of a game on smallball.club/hit/: counts, outs, runners, innings and who wins. No drawing and no page here, so tools/hit-rules-test.mjs can check it by itself.
// A match is plain data (it is saved in the browser as it is). half 0 = you bat, 1 = they bat. on = who is on 1st, 2nd and 3rd (null = nobody).
export const CAP = [5, 5, 10, 99];   // the most runs in one half inning at each level, so nobody gets buried
export const fresh = (o) => ({ v: 1, len: 3, lvl: 1, inn: 1, half: 0, outs: 0, balls: 0, strikes: 0, on: [null, null, null], runs: [0, 0], line: [[], []], hits: [0, 0], at: [0, 0], pa: 0, play: "", wait: "", ...o });
const stay = (M) => M.on.map((w, i) => w == null ? null : { who: w, from: i + 1, to: i + 1 }).filter(Boolean);
function place(M, moves) {   // everybody to where he's going; 4 = home
  M.on = [null, null, null]; let n = 0; for (const m of moves) if (!m.out) { if (m.to > 3) n++; else M.on[m.to - 1] = m.who; }
  if (M.outs < 3) { n = Math.min(n, CAP[M.lvl] - (M.line[M.half][M.inn - 1] || 0)); M.runs[M.half] += n; M.line[M.half][M.inn - 1] = (M.line[M.half][M.inn - 1] || 0) + n; } else n = 0;
  return { moves, runs: n };
}
// a hit good for n bases. A man on second scores on a single.
export function hit(M, n, who) { M.hits[M.half]++; return place(M, [{ who, from: 0, to: n }, ...stay(M).map((m) => ({ ...m, to: n === 1 && m.from === 2 ? 4 : Math.min(4, m.from + n) }))]); }
export const forced = (M) => { let n = 1; while (n < 4 && M.on[n - 1] != null) n++; return n; };   // the farthest base somebody has to run to
export function walk(M, who) { const f = forced(M); return place(M, [{ who, from: 0, to: 1 }, ...stay(M).map((m) => (m.from < f ? { ...m, to: m.from + 1 } : m))]); }
export function out(M, who, first) { M.outs++; return place(M, [...(first ? [{ who, from: 0, to: 1, out: true }] : []), ...stay(M)]); }
export function grounder(M, who, gone) {   // gone = the bases where a runner was thrown out
  const f = forced(M), all = [{ who, from: 0, to: 1 }, ...stay(M).map((m) => (m.from < f ? { ...m, to: m.from + 1 } : m))]; for (const m of all) if (m.to > m.from && gone.includes(m.to)) { m.out = true; M.outs++; }
  if (!all.some((m) => m.out)) M.hits[M.half]++; return place(M, all);
}
export function strike(M) { M.strikes++; return M.strikes > 2; }
export function ball(M) { M.balls++; return M.balls > 3; }
// the batter is done. Says what comes next: "" = the next batter, "side" = switch sides, "over" = that's the game
export function end(M) {
  M.balls = M.strikes = 0; M.play = ""; M.at[M.half]++; M.pa++;
  const last = M.inn >= M.len, [a, b] = M.runs; if (M.half && last && b > a) return "over";   // they win it in their last at bat
  if (M.outs < 3 && (M.line[M.half][M.inn - 1] || 0) < CAP[M.lvl] && !(M.lvl === 0 && M.pa > 4)) return "";   // T-Ball: five kids bat, then switch
  M.line[M.half][M.inn - 1] = M.line[M.half][M.inn - 1] || 0; M.outs = M.pa = 0; M.on = [null, null, null];
  if (!M.half) { if (last && b > a) return "over"; M.half = 1; return "side"; }
  if (last && (a !== b || M.lvl === 0 || M.inn > M.len + 1)) return "over";   // two extra innings at most
  M.inn++; M.half = 0; return "side";
}
