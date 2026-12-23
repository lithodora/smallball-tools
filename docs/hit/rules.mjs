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

// ── a season: you (team 0) and seven other clubs, 10 days. The other games are played by dice, a better club winning more often ──
export const DAYS = 10;
export const pairs = (d) => { const r = [0, 1, 2, 3, 4, 5, 6].map((i) => 1 + (i + d) % 7); return [[0, r[0]], [r[1], r[6]], [r[2], r[5]], [r[3], r[4]]]; };
export const season = (teams, o) => ({ v: 1, day: 0, ...o, teams: teams.map((t) => ({ w: 0, l: 0, d: 0, rs: 0, ra: 0, good: 5, ...t })), men: {}, log: [] });
const note = (t, a, b) => { t.rs += a; t.ra += b; t[a > b ? "w" : a < b ? "l" : "d"]++; };
const dice = (len, good, rnd) => { let n = 0; for (let i = 0; i < len * 4; i++) if (rnd() < .1 + .02 * good) n++; return n; };
export function dayDone(S, you, them, box, rnd = Math.random) {   // your score goes in and everybody else plays
  for (const [a, b] of pairs(S.day)) { let x = you, y = them; if (a) { x = dice(S.len, S.teams[a].good, rnd); y = dice(S.len, S.teams[b].good, rnd); if (x === y) rnd() < .5 ? x++ : y++; } else S.log.push([b, x, y]); note(S.teams[a], x, y); note(S.teams[b], y, x); }
  for (const id in box) { const m = S.men[id] || (S.men[id] = [0, 0, 0, 0, 0]); box[id].forEach((v, i) => { m[i] += v; }); }
  S.day++; return S.day >= DAYS;
}
export const pct = (t) => (t.w + t.d / 2) / Math.max(1, t.w + t.l + t.d);
export const table = (S) => S.teams.map((t, i) => ({ ...t, i })).sort((a, b) => pct(b) - pct(a) || (b.rs - b.ra) - (a.rs - a.ra) || a.i - b.i);
export const place1 = (S) => table(S).findIndex((t) => !t.i) + 1;

// ── what a swing turns into, in a game ──
// q = how far off the timing was (0 = perfect, 1 = barely touched it), power 0 to 9, rip = a hard swipe. Tuned to real SmallBall box scores
// (Seasons 485 and 486: 3.6 of 100 balls in play are homers, and 52 of 100 others fall in for hits). Even a perfect swing is only a homer some of the time.
export function batted(q, power, lvl, rip, rnd = Math.random) {
  if (!lvl) { const x = rnd(); return x < .08 ? "hr" : x < .45 ? "ground" : x < .6 ? "fly" : "line"; }
  if (q > .55 && rnd() < .55 * (q - .55) / .45) return "foul";
  if (rnd() < Math.max(0, 1 - q / .5) * [0, .1, .085, .075][lvl] * (.35 + 1.3 * power / 9) * (rip ? 1.25 : 1)) return "hr";
  const x = rnd(), pop = .06 + .3 * q, ground = .27 + .18 * q, fly = .22; return x < pop ? "pop" : x < pop + ground ? "ground" : x < pop + ground + fly ? "fly" : "line";
}
