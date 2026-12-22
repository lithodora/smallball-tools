// 😴 Hold the Hill: no alert for a Snoozer (Drama under 5). Run: node tools/hill-snoozer-test.mjs
import fs from "node:fs"; import vm from "node:vm"; import assert from "node:assert";
const src = fs.readFileSync(new URL("../hold-the-hill/HoldTheHill.gs", import.meta.url), "utf8");
const store = {}, posts = [];
const ctx = vm.createContext({ console });
vm.runInContext(src, ctx);
Object.assign(ctx, {
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => store[k] ?? null, setProperty: (k, v) => { store[k] = v; }, deleteProperty: (k) => { delete store[k]; }, getProperties: () => store }) },
  Utilities: { formatDate: (d, z, f) => (f === "H" ? "1" : f === "yyyy-MM-dd" ? d.toISOString().slice(0, 10) : "Tue Dec 22") },
  talkOn_: () => true, farmTalk_: () => false, isFarm_: () => false, withLad_: (l, f) => f(),
  readTable_: () => ({ rows: [] }), post_: (t, w) => posts.push([t, w]),
});
const W = { Discord: "Ann", Club: "Aces", Reigns: 1, Defenses: 0 }, L = { Discord: "Bob", Club: "Bees" };
const go = (Type, score, outcome) => { posts.length = 0; ctx.talkResult_({ Type, GameID: "1" }, W, L, 9, 1, outcome, { score, tags: [], story: [], bat: "" }); return posts.map((p) => p[0]); };
for (const t of ["Title", "Revenge"]) {
  assert.equal(go(t, 4, "Ann holds").length, 0, t + " at 4: nothing");
  assert.equal(go(t, 5, "Ann holds").length, 1, t + " at 5: posts");
}
const king = go("Title", 3, "Ann takes the hill");
assert.equal(king.length, 1); assert.match(king[0], /THRONE CHANGED HANDS/); assert.doesNotMatch(king[0], /Drama|😴/);
assert.equal(go("Title", 12, "Ann takes the hill").length, 2); assert.match(posts[1][0], /Drama 12 🔥/);
assert.equal(go("Ladder", 9, "x").length, 0); assert.equal(go("Ladder", 10, "x").length, 1);
// the nightly wrap: no "Game of the day" when the best game was a Snoozer
const day = "2026-12-21", wrap = (s) => { posts.length = 0; store["TALK_DRAMA_" + day] = JSON.stringify({ s, t: "Ann 9–1 Bob" }); ctx.readTable_ = () => ({ rows: [{ Date: day + "T18:00:00Z", Winner: "Ann", Loser: "Bob", Outcome: "x", Type: "Ladder" }] }); ctx.talkWrap0_(day, [""], ""); return posts[0][0]; };
assert.doesNotMatch(wrap(4), /Game of the day/); assert.match(wrap(5), /Game of the day: DRAMA 5/);
// the Hill feed recap keeps the story but not the low score
Object.assign(ctx, { starsOf_: () => 7, sbAuthed_: () => ({ away_runs: 1, home_runs: 9, away_name: "Bees", home_name: "Aces", result: { line: { away: [0,1,0,0,0,0,0,0,0], home: [5,4,0,0,0,0,0,0] }, players: {} }, rosters: {} }) });
const r = ctx.hillDrama_("1", { Type: "Title" }, false);
assert.ok(r.score < 5); assert.match(r.text, /Title Shot Recap/); assert.doesNotMatch(r.text, /Drama/);
console.log("Hill snoozer test: all good");
