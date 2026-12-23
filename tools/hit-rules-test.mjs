// The rules behind a game at smallball.club/hit/ (docs/hit/rules.mjs).   node tools/hit-rules-test.mjs
import * as R from "../docs/hit/rules.mjs"; let bad = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) bad++; };
const on = (M) => M.on.map((w) => (w == null ? "-" : w)).join("");
let M = R.fresh({ lvl: 2 }); R.hit(M, 1, "a"); R.hit(M, 1, "b"); ok(on(M) === "ba-" && !M.runs[0], "two singles: men on first and second");
let r = R.hit(M, 1, "c"); ok(on(M) === "cb-" && r.runs === 1, "a single scores the man from second"); R.walk(M, "d"); ok(on(M) === "dcb", "a walk loads them"); r = R.walk(M, "e"); ok(on(M) === "edc" && r.runs === 1, "a walk with them loaded brings one in");
r = R.hit(M, 4, "f"); ok(on(M) === "---" && r.runs === 4 && M.runs[0] === 6, "a grand slam is four");
M = R.fresh({ lvl: 2 }); R.hit(M, 2, "a"); R.walk(M, "b"); ok(on(M) === "ba-", "a walk doesn't push the man on second along"); r = R.grounder(M, "c", [3, 1]); ok(M.outs === 2 && on(M) === "-b-", "a double play at third and first leaves the man on second");
M = R.fresh({ lvl: 2 }); R.hit(M, 2, "a"); r = R.grounder(M, "b", [1]); ok(on(M) === "-a-" && M.outs === 1, "a man on second with first open holds on a grounder"); r = R.grounder(M, "c", []); ok(on(M) === "ca-", "everybody safe");
M = R.fresh({ lvl: 2, outs: 2 }); M.on = ["a", "b", "c"]; r = R.grounder(M, "d", [1]); ok(r.runs === 0 && M.outs === 3, "no run on the third out"); ok(R.end(M) === "side" && M.half === 1 && on(M) === "---" && !M.outs, "three outs switch sides");
ok(!R.strike(M) && !R.strike(M) && R.strike(M), "three strikes"); ok(![0, 0, 0].some(() => R.ball(M)) && R.ball(M), "four balls");
M = R.fresh({ lvl: 2, len: 1, half: 1, runs: [2, 2] }); R.hit(M, 4, "x"); ok(R.end(M) === "over", "they can win it on the last swing");
M = R.fresh({ lvl: 2, len: 1, outs: 3, runs: [2, 3] }); ok(R.end(M) === "over", "no need for their last at bat when they lead"); M = R.fresh({ lvl: 2, len: 1, half: 1, outs: 3, runs: [2, 2] }); ok(R.end(M) === "side" && M.inn === 2, "a tie goes to extra innings");
M = R.fresh({ lvl: 1 }); for (let i = 0; i < 9; i++) R.hit(M, 4, "x"); ok(M.runs[0] === 5 && R.end(M) === "side", "Rookie: five runs and it's their turn"); M = R.fresh({ lvl: 0 }); let s = ""; let n = 0; while (!s) { R.hit(M, 1, "x"); s = R.end(M); n++; } ok(n === 5 || M.line[0][0] === 5, "T-Ball: five batters, then switch");
// a thousand games by dice: they all end, and the line score adds up
let long = 0, fine = true; for (let i = 0; i < 1000; i++) { M = R.fresh({ lvl: i % 4, len: [1, 3, 9][i % 3] }); s = ""; n = 0; while (s !== "over" && n++ < 2000) { const x = Math.random(); if (x < .3) R.hit(M, 1 + (Math.random() * 4 | 0), n); else if (x < .4) R.walk(M, n); else if (x < .7) R.out(M, n); else R.grounder(M, n, Math.random() < .3 ? [R.forced(M), 1].slice(0, M.outs < 2 ? 2 : 1) : [1]); s = R.end(M); } long = Math.max(long, n); if (s !== "over" || [0, 1].some((h) => M.line[h].reduce((a, b) => a + b, 0) !== M.runs[h])) fine = false; }
ok(fine, "a thousand made-up games all finish and add up (longest: " + long + " batters)"); console.log(bad ? bad + " failed" : "All good"); process.exit(bad ? 1 : 0);
