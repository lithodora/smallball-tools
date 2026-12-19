// 📋 Assistant Trainer ClipBoard rules (club-kit/extension/clipboard-core.js), run in Node with no browser:
//   node tools/clipboard-test.mjs
import { createRequire } from "module"; const require = createRequire(import.meta.url);
const C = require("../club-kit/extension/clipboard-core.js");
let pass = 0, fail = 0;
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); c ? pass++ : fail++; };
const S = (o) => Object.assign(C.zero(), o);
const eq = (a, b) => C.same(a, b);

// ── Baseballs ──
ok(eq(C.inc(S({ pen: 3 }), "lane"), S({ pen: 3, lane: 1 })), "+1 takes from the bag when a baseball is left");
ok(eq(C.inc(S({ pen: 6, lane: 2, gun: 1, track: 1 }), "skill"), S({ pen: 5, lane: 2, gun: 1, track: 1, skill: 1 })), "+1 with a full bag takes from the largest other skill");
ok(C.tot(C.inc(S({ track: 10 }), "pen")) === 10, "the total never goes past 10");
ok(eq(C.inc(S({ pen: 10 }), "pen"), S({ pen: 10 })), "a skill already at 10 stays at 10");
ok(eq(C.inc(S({ pen: 3, gun: 3, power: 3, track: 1 }), "track"), S({ pen: 3, gun: 3, power: 2, track: 2 })), "tie: takes from the rightmost tied skill (BP over P and C)");
ok(eq(C.inc(S({ pen: 4, contY: 4, track: 2 }), "pen"), S({ pen: 5, contY: 3, track: 2 })), "never takes from the skill being raised");
ok(eq(C.inc(S({ pen: 5, lane: 5 }), "lane"), S({ pen: 4, lane: 6 })), "with one other skill, takes from it");
ok(eq(C.dec(S({ pen: 6, lane: 2 }), "pen"), S({ pen: 5, lane: 2 })) && C.tot(C.dec(S({ pen: 10 }), "pen")) === 9, "−1 puts the baseball back in the bag (nothing else moves)");
ok(eq(C.dec(S({}), "pen"), S({})), "−1 at zero stays at zero");
ok(eq(C.norm({ pen: 6, lane: 2 }), S({ pen: 6, lane: 2 })) && C.tot(C.norm({ pen: 6 })) === 6, "partial spreads are kept as they are (no scaling to 10)");
ok(C.tot(C.norm({ pen: 8, power: 8 })) === 10, "a spread over 10 is cut to 10");

// ── Shares and ST guidance (relative weights) ──
ok(JSON.stringify(C.targets(S({ pen: 3, lane: 1 }), 80)) === JSON.stringify([60, 0, 20, 0, 0, 0, 0]), "3 Pitch + 1 Throw on 80 TP = 60 / 20");
ok(JSON.stringify(C.targets(S({ track: 1 }), 12)) === JSON.stringify([0, 0, 0, 12, 0, 0, 0]), "one Run baseball = all his TP on Running");
ok(JSON.stringify(C.targets(S({ pen: 6, lane: 2, gun: 1, track: 1 }), 100)) === JSON.stringify([60, 10, 20, 10, 0, 0, 0]), "6/2/1/1 = 60/20/10/10");
ok(C.targets(S({}), 50).every((x) => x === 0), "0 baseballs gives no guidance");

// ── Plans: team default + own spreads ──
const roster = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
let plan = { id: "p", name: "Test", def: null, men: {} };
ok(C.status(plan, roster).unset.length === 12, "a new plan: everyone Not set");
plan = C.edit(plan, roster, roster, { kind: "preset", k: "all_track" });
ok(eq(plan.def, S({ track: 10 })) && !Object.keys(plan.men).length, "Everyone + preset sets the team default");
plan = C.edit(plan, ["1"], roster, { kind: "preset", k: "pitch" });
plan = C.edit(plan, ["2"], roster, { kind: "preset", k: "hit" });
plan = C.edit(plan, ["3"], roster, { kind: "inc", id: "power" });
ok(eq(C.effective(plan, "1"), S({ pen: 6, lane: 2, gun: 1, track: 1 })) && eq(C.effective(plan, "2"), S({ power: 3, skill: 3, contY: 3, track: 1 })), "Scenario A: players 1 and 2 have their own spreads");
ok(eq(C.effective(plan, "3"), S({ track: 9, power: 1 })), "Scenario A: player 3's custom spread starts from what he had");
ok(roster.slice(3).every((p) => eq(C.effective(plan, p), S({ track: 10 }))), "Scenario A: the other nine keep Running");
const before = JSON.stringify(plan);
const grp = C.edit(plan, ["4", "5", "6"], roster, { kind: "preset", k: "def" });
ok(["4", "5", "6"].every((p) => eq(C.effective(grp, p), S({ gun: 4, lane: 4, track: 2 }))) && ["1", "2", "3", "7", "12"].every((p) => JSON.stringify(C.effective(grp, p)) === JSON.stringify(C.effective(plan, p))), "Scenario B: a preset changes only the picked men");
ok(JSON.stringify(plan) === before, "editing returns a new plan (the old one is untouched)");
// mixed pick
const m = C.mix(plan, ["1", "2", "4"]);
ok(m.mixed && m.kinds === 3 && m.lo.pen === 0 && m.hi.pen === 6, "mixed pick: says mixed, with low and high");
const mx = C.edit(plan, ["1", "2", "4"], roster, { kind: "inc", id: "lane" });
ok(eq(C.effective(mx, "1"), S({ pen: 5, lane: 3, gun: 1, track: 1 })) && eq(C.effective(mx, "2"), S({ power: 3, skill: 3, contY: 2, track: 1, lane: 1 })) && eq(C.effective(mx, "4"), S({ track: 9, lane: 1 })), "mixed pick: +1 changes each man's own spread (no flattening)");
ok(eq(C.effective(mx, "5"), S({ track: 10 })), "mixed pick: men not picked are unchanged");
// Everyone with a default: +/− moves the default and every own spread
const ev = C.edit(plan, roster, roster, { kind: "dec", id: "track" });
ok(eq(ev.def, S({ track: 9 })) && eq(C.effective(ev, "1"), S({ pen: 6, lane: 2, gun: 1 })) && eq(C.effective(ev, "12"), S({ track: 9 })), "Everyone −1 changes the default and each own spread");
// new man joins: follows the default
ok(eq(C.effective(plan, "13"), S({ track: 10 })), "a man who joins later follows the team default");
const noDef = { id: "q", name: "Q", def: null, men: { 1: S({ pen: 10 }) } };
ok(C.effective(noDef, "13") === null && C.status(noDef, ["1", "13"]).unset[0] === "13", "with no default he is Not set");
// back to default
ok(!C.hasOwn(C.edit(plan, ["1"], roster, { kind: "default" }), "1"), "Use team default drops his own spread");
// zero baseballs is not Not set
const z = C.edit(plan, ["7"], roster, { kind: "zero" });
ok(C.status(z, roster).zero[0] === "7" && !C.status(z, roster).unset.length && "7" in C.resolve(z, roster), "0 baseballs is its own state, sent to the trainer as 0, not Not set");
// Fix weak spots: per man, never a default
const skills = { 1: [90, 20, 30, 40, 50, 60, 70], 2: [10, 20, 30, 40, 50, 60, 70] };
const wk = C.edit({ id: "w", name: "W", def: S({ track: 10 }), men: {} }, ["1", "2"], ["1", "2"], { kind: "preset", k: "weak", skills });
ok(eq(C.effective(wk, "1"), S({ gun: 4, lane: 3, track: 3 })) && eq(C.effective(wk, "2"), S({ gun: 4, lane: 3, track: 3 })), "Fix weak spots resolves per man (Pitch only for pitchers)");
ok(eq(wk.def, S({ track: 10 })), "Fix weak spots never becomes the team default");
// resolve leaves Not set men out
ok(!("13" in C.resolve(noDef, ["1", "13"])), "Not set men are never sent to the trainer");

// ── Today's plan ──
const club = { plans: [{ id: "hit" }, { id: "pitch" }], week: { 5: "hit" }, pick: null };
ok(C.today(club, "2026-12-11", 5).plan.id === "hit" && C.today(club, "2026-12-11", 5).src === "week", "Friday's schedule gives Hitting");
club.pick = { id: "pitch", day: "2026-12-11" };
ok(C.today(club, "2026-12-11", 5).plan.id === "pitch" && C.today(club, "2026-12-11", 5).src === "pick", "Scenario D: a plan chosen today beats the schedule");
ok(C.today(club, "2026-12-12", 6) === null && C.today(Object.assign({}, club, { week: { 6: "hit" } }), "2026-12-12", 6).plan.id === "hit", "the next day goes back to its schedule");
ok(C.today({ plans: [], week: { 5: "gone" }, pick: null }, "x", 5) === null, "a day pointing at a deleted plan gives no plan");

// ── Read-back ──
const req = { 1: S({ track: 10 }), 2: S({ pen: 6, lane: 2, gun: 1, track: 1 }) };
const v1 = C.verify(req, [{ pid: 1, sched: { track: 10 } }, { pid: 2, sched: { pen: 6, lane: 2, gun: 1, track: 1 } }, { pid: 3, sched: {} }]);
ok(v1.match && v1.ok.length === 2 && v1.extra[0] === "3", "verify: matching men pass; men outside the request are listed");
const v2 = C.verify(req, [{ pid: 1, sched: { skill: 3, power: 3, contY: 4 } }, { pid: 2, sched: { pen: 6, lane: 2, gun: 1, track: 1 } }]);
ok(!v2.match && v2.bad[0].pid === "1" && eq(v2.bad[0].got, S({ skill: 3, power: 3, contY: 4 })), "verify: Carrot asked for Running 10 but still holds batting = failed");
ok(!C.verify(req, [{ pid: 2, sched: req[2] }]).match, "verify: a man missing from the trainer is a failure");

// ── Migration ──
const days = { plans: [
  { id: "a", type: "hit", name: "Hitting day", balls: { power: 3, skill: 3, contY: 3, track: 1 }, men: "all", days: [1] },
  { id: "b", type: "pitch", name: "Pitchers", balls: { pen: 6, lane: 2, gun: 1, track: 1 }, men: ["1", "2"], days: [2] },
  { id: "c", type: "weak", name: "Fix weak spots", balls: {}, men: "all", days: [] }], week: { 1: "a", 2: "b", 3: "gone" }, used: "x" };
const saves = [{ name: "Hitting day", at: 1700000000000, balls: { 1: { track: 10 }, 2: { pen: 10 } } }];
const R = [{ pid: 1, s: skills[1] }, { pid: 2, s: skills[2] }, { pid: 3, s: [50, 50, 50, 50, 50, 50, 50] }];
const mg = C.migrate(days, saves, R);
ok(mg.plans.length === 4, "migration: three day plans and one DT table become four plans");
ok(eq(mg.plans[0].def, S({ power: 3, skill: 3, contY: 3, track: 1 })) && C.status(mg.plans[0], ["1", "2", "3"]).complete, "an everyone plan keeps its spread as the team default");
ok(C.status(mg.plans[1], ["1", "2", "3"]).unset.join() === "3" && eq(C.effective(mg.plans[1], "1"), S({ pen: 6, lane: 2, gun: 1, track: 1 })), "a partial plan keeps its men; the rest are Not set");
ok(!mg.plans[2].def && Object.keys(mg.plans[2].men).length === 3, "Fix weak spots comes over as each man's own spread");
ok(mg.week[1] === "a" && mg.week[2] === "b" && !(3 in mg.week), "the week keeps its plans (a missing plan is dropped)");
ok(mg.plans[3].name === "Hitting day (DT)" && C.status(mg.plans[3], ["1", "2", "3"]).unset.join() === "3", "a DT table keeps its men; name clash gets (DT)");
ok(mg.notes.length === 2, "migration lists the plans with Not set men");
ok(JSON.stringify(days.week) === JSON.stringify({ 1: "a", 2: "b", 3: "gone" }), "migration doesn't change the old data");

// Give everyone these balls, and a man's own balls that match the team's
{
  const all = ["1", "2", "3"], pl = { id: "x", name: "x", def: null, men: { 2: S({ pen: 10 }) } };
  const g = C.giveAll(pl, all, S({ power: 3, skill: 3, contY: 3, track: 1 }), false);
  ok(g.def.power === 3 && !Object.keys(g.men).length, "Give everyone these balls: his balls become the team's and every man's own is dropped");
  const w = C.giveAll(pl, all, null, true, { 1: [80, 40, 55, 50, 30, 35, 33], 2: [20, 70, 60, 30, 50, 55, 45], 3: [25, 30, 65, 75, 40, 20, 60] });
  ok(!w.def && Object.keys(w.men).length === 3 && w.men["3"].power === 4 && w.men["1"].pen === 0, "after Fix weak spots it's worked out for each man, with no team default");
  const e = C.edit({ id: "x", name: "x", def: S({ power: 3, skill: 3, contY: 3, track: 1 }), men: { 1: S({ power: 3, skill: 3, contY: 3, track: 0 }) } }, ["1"], all, { kind: "inc", id: "track" });
  ok(!e.men["1"], "a man dealt back to exactly the team's balls follows the team again");
  const z = C.edit({ id: "x", name: "x", def: S({ power: 10 }), men: {} }, ["2"], all, { kind: "zero" });
  ok(z.men["2"] && C.tot(z.men["2"]) === 0 && C.status(z, all).zero[0] === "2", "Clear on one man is 0 baseballs (not Not set)");
  ok(C.edit(pl, all, all, { kind: "giveall", S: S({ gun: 10 }) }).def.gun === 10, "edit() takes giveall too");
}

// Training Presets on the schedule: worked out when used, never stored as balls
{
  const sk = { 1: [80, 40, 55, 50, 30, 35, 33], 2: [20, 70, 60, 30, 50, 55, 45] };
  ok(C.isPreset("preset:hit") && C.isPreset("preset:weak") && !C.isPreset("preset:nope") && !C.isPreset("abc"), "preset ids are recognised");
  const h = C.presetPlan("hit", ["1", "2"], sk); ok(h.def.power === 3 && h.def.track === 1 && !Object.keys(h.men).length && h.name === "Hitting day", "a fixed preset is a team default for everyone");
  const w = C.presetPlan("weak", ["1", "2"], sk); ok(!w.def && w.men["2"].track === 4 && w.men["1"].power === 3, "Fix weak spots is worked out per man from the skills given");
  const w2 = C.presetPlan("weak", ["1", "2"], { 1: sk[1], 2: [20, 70, 60, 90, 50, 55, 45] }); ok(w2.men["2"].track === 0, "…so new skills give new weak spots (nothing frozen)");
  const club = { plans: [{ id: "a", name: "A" }], week: { 2: "preset:weak", 3: "a" }, pick: null };
  ok(C.today(club, "d", 2).plan.preset === "weak" && C.today(club, "d", 2).src === "week", "today() returns a scheduled preset");
  ok(C.today(Object.assign({}, club, { pick: { id: "preset:speed", day: "d" } }), "d", 3).plan.name === "Speed day", "a preset picked for today beats the schedule");
}

// ── Phase 2: roles and groups ──
{
  const all = ["1", "2", "3", "4"], base = { id: "x", name: "x", def: S({ power: 3, skill: 3, contY: 3, track: 1 }), men: { 2: S({ pen: 10 }) } };
  const g = C.applyTo(base, ["1", "2"], { kind: "spread", S: S({ pen: 6, lane: 2, gun: 1, track: 1 }) });
  ok(C.same(g.def, base.def) && g.men["1"].pen === 6 && g.men["2"].pen === 6 && !g.men["3"], "a role gets the balls as each man's own; the team default and the others are untouched");
  const ev = C.applyTo(base, all, { kind: "preset", k: "speed" });
  ok(C.same(ev.def, base.def) && all.every((p) => ev.men[p].track === 6), "a role holding the whole roster does NOT turn into Give everyone (no new team default)");
  const z = C.applyTo(base, ["3"], { kind: "zero" }); ok(C.tot(z.men["3"]) === 0 && C.status(z, all).zero[0] === "3", "Clear for a role is 0 baseballs, not Not set");
  const w = C.applyTo({ id: "y", def: null, men: {} }, ["1", "2"], { kind: "preset", k: "weak", skills: { 1: [90, 20, 30, 40, 50, 60, 70], 2: [10, 20, 30, 40, 50, 60, 70] } });
  ok(w.men["1"].gun === 4 && !w.def, "Fix weak spots for a role is worked out man by man");
  const back = C.applyTo(base, ["3"], { kind: "spread", S: base.def }); ok(!back.men["3"], "a role man given exactly the team's balls simply follows the team");
  const last = C.edit(g, ["1"], all, { kind: "inc", id: "power" }); ok(last.men["1"].power === 1 && last.men["2"].pen === 6, "after a role apply, editing one man changes only him (last operation wins, no role layer)");
  const im = C.impact(base, ["1", "2", "3"], { kind: "spread", S: S({ pen: 10 }) });
  ok(im.n === 3 && im.change === 2 && im.same === 1 && im.over === 2 && im.own === 0, "impact counts who changes, who already has them, whose balls get replaced " + JSON.stringify(im));
  const im2 = C.impact({ id: "z", def: null, men: { 1: S({ pen: 2 }) } }, ["1", "2"], { kind: "spread", S: S({ track: 10 }) });
  ok(im2.unset === 1 && im2.over === 1 && im2.own === 1, "impact: Not set men are counted apart from men losing their own balls");
  const imA = C.impact(base, all, { kind: "giveall", S: S({ gun: 10 }) }); ok(imA.own === 1 && imA.over === 4, "impact for Give everyone counts the man with his own balls");
  ok(C.isPitcher(1, "Bob") && C.isPitcher(undefined, "Bob (P)") && C.isPitcher(undefined, "**Bob") && !C.isPitcher(0, "Bob (P)") && !C.isPitcher(undefined, "Bob"), "Pitchers: a tag, or (P) / ** in the name, unless untagged by hand (tag 0 wins)");
  const R = C.normRoles([{ id: "a", name: "  Bullpen ", men: [1, "1", 2] }, { id: "a", name: "dup" }, { id: "pitcher", name: "x" }, { name: "no id" }, { id: "b", name: "", men: "x", extra: 5 }]);
  ok(R.length === 2 && R[0].name === "Bullpen" && R[0].men.join() === "1,2" && R[1].name === "Role" && R[1].men.length === 0 && R[1].extra === 5, "stored roles are cleaned (stable ids, unique men, no duplicate or built-in ids, unknown fields kept)");
}
// ── Phase 2: configurable presets ──
{
  C.usePresets({ edit: { hit: { power: 5, skill: 5 }, weak: { pen: 10 }, speed: { track: 0 } }, custom: [{ k: "uabc", name: "Power + Run", S: { power: 6, track: 4 } }, { k: "hit", name: "steal a built-in id", S: { pen: 1 } }, { k: "u2", name: "empty", S: {} }, { k: "bad id!", name: "x", S: { pen: 1 } }] });
  ok(C.presetOf("hit").S.power === 5 && C.presetOf("hit").edited && C.presetOf("hit").name === "Hitting day", "a built-in preset can be changed (same id and name)");
  ok(C.presetOf("weak").each && !C.presetOf("weak").S, "Fix weak spots can't be turned into fixed balls");
  ok(C.presetOf("speed").S.track === 6, "an edit with no balls is ignored (the built-in stays)");
  ok(C.presetOf("uabc").custom && C.presetOf("uabc").S.track === 4 && C.isPreset("preset:uabc"), "custom presets work everywhere a preset does");
  ok(C.presets().length === 14 && !C.presetOf("u2") && C.presetOf("hit").S.pen === 0, "custom presets can't take a built-in id, be empty, or use odd ids");
  ok(C.builtinOf("hit").S.power === 3, "the built-in is still there to Restore");
  const saved = { id: "s", name: "Saved", def: C.norm({ power: 3, skill: 3, contY: 3, track: 1 }), men: {} };
  ok(C.presetPlan("hit", ["1"], {}).def.power === 5 && saved.def.power === 3, "a day naming a preset uses it as it is now; a saved plan keeps its own balls");
  const ed = C.edit({ id: "q", def: null, men: {} }, ["1"], ["1", "2"], { kind: "preset", k: "uabc" }); ok(ed.men["1"].power === 6, "edit() uses custom presets");
  C.usePresets({}); ok(C.presetOf("hit").S.power === 3 && !C.presetOf("uabc") && !C.isPreset("preset:uabc"), "with no config the presets are exactly the built-ins (a deleted custom preset is gone)");
  ok(C.today({ plans: [], week: { 2: "preset:uabc" }, pick: null }, "d", 2) === null, "a schedule day naming a deleted preset has no plan");
}
// ── Phase 2: labels and Standard Trainer formats ──
{
  ok(C.label({ id: "_", plan: { def: null, men: {} } }) === "Blank sheet" && C.label({ id: "_", plan: { def: null, men: { 1: S({}) } } }) === "Unsaved plan", "labels: Blank sheet vs Unsaved plan (0 baseballs counts as dealt)");
  ok(C.label({ id: "preset:hit", name: "Hitting day", plan: {} }) === "Hitting day" && C.label({ id: "p1", name: "Arms", dirty: true, plan: {} }) === "Arms (unsaved changes)", "labels: preset / saved name, with an unsaved mark");
  const sp = S({ power: 7, skill: 3 });
  ok(C.fmt(sp, "compact") === "Power 7, Skill 3", "compact: Power 7, Skill 3");
  ok(C.fmt(sp, "pct") === "Bat Power 70%, Bat Skill 30%", "percentages: Bat Power 70%, Bat Skill 30%");
  ok(C.fmt(sp, "tp", 50) === "Bat Power ≈ 35 TP, Bat Skill ≈ 15 TP", "estimated TP: Bat Power ≈ 35 TP");
  ok(C.fmt(S({ pen: 1, lane: 1 }), "pct") === "Pitching 50%, Throwing 50%", "shares use the balls he has (2 balls = 50 / 50, never out of 10)");
  ok(C.fmt(null, "pct") === "Not set" && C.fmt(S({}), "tp", 80) === "0 baseballs", "Not set and 0 baseballs say so (never 'rest')");
}

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
