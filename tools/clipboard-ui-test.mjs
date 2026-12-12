// 📋 Assistant Trainer ClipBoard in Chrome, on stand-in pages (no SmallBall account needed):
//   club page: the ClipBoard opens from the header button, brings the old planners over, edits go to a draft (Save,
//   Save as, Discard), team default + each man's own, the +/− bag rules, presets, the weekly schedule and week presets,
//   the Player Record (prev / next, long-term targets) and the Training log location setting.
//   Deluxe Trainer (a stand-in window.__sbDt that the real trainer-bridge.js talks to): Take it to the field puts the
//   plan on DT's ClipBoard, reads it back, presses AutoTrain only when every man matches; a man DT won't take shows the
//   failure box and AutoTrain stays off; a stale or other-club hand-off loads nothing; with no hand-off nothing changes.
//   Standard Trainer: the hand-off becomes the session's guide.
//   node tools/clipboard-ui-test.mjs [extension dir]
import { createRequire } from "module"; const require = createRequire(import.meta.url);
import fs from "fs"; import os from "os"; import path from "path";
const PW = ["/opt/node-tools/node_modules/playwright", "/opt/node22/lib/node_modules/playwright", "/opt/npm-tools/node_modules/playwright-core", "playwright"].find((m) => { try { require.resolve(m); return true; } catch (_) { return false; } });
const { chromium } = require(PW);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ext = path.resolve(process.argv[2] || root + "/club-kit/extension");
const exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((x) => fs.existsSync(x));
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "cb-")), { executablePath: exe, headless: true, channel: exe ? undefined : "chromium", viewport: { width: 1360, height: 900 },
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });

const MEN = [
  { player_id: 11, name: "Sam Vimes", position: "P", slot: 0, pitch_skill: 80, catch_skill: 40, pass_power: 55, run_speed: 50, swing_skill: 30, swing_power: 35, contact_odds: 33, tp: 90, mood: 70, overall: 3 },
  { player_id: 12, name: "Fred Colon", position: "C", slot: 1, pitch_skill: 20, catch_skill: 70, pass_power: 60, run_speed: 30, swing_skill: 50, swing_power: 55, contact_odds: 45, tp: 80, mood: 60, overall: 3 },
  { player_id: 13, name: "Nobby Nobbs", position: "SS", slot: 2, pitch_skill: 25, catch_skill: 30, pass_power: 65, run_speed: 75, swing_skill: 40, swing_power: 20, contact_odds: 60, tp: 100, mood: 50, overall: 2 },
  { player_id: 14, name: "Carrot Ironfoundersson", position: "", slot: 9, pitch_skill: 30, catch_skill: 35, pass_power: 70, run_speed: 60, swing_skill: 66, swing_power: 90, contact_odds: 50, tp: 100, mood: 80, overall: 4 },
];
const profile = { id: 77, name: "Ankh-Morpork City Watch", mine: true, roster: MEN, field_pos: [0, 1, 2], team_tp_max: 400, server_time: new Date().toISOString(), last_trained_at: new Date(Date.now() - 864e5).toISOString() };
const clubPage = `<!doctype html><html><head><title>SmallBall</title></head><body><header><select id="who-team"><option value="77">Ankh-Morpork City Watch -AM-</option></select></header>
<main><h1>Ankh-Morpork City Watch</h1><div class="th-btns"><a class="btn" href="/training?team=77">Training</a></div><table class="squad"><tbody></tbody></table></main></body></html>`;
// A stand-in trainer page. ?dt=1 opens a stand-in Deluxe Trainer after a moment; ?stuck=13 makes man 13 ignore new baseballs.
const trainerPage = `<!doctype html><html><head><title>Training</title></head><body><select id="who-team"><option value="77">Ankh-Morpork City Watch -AM-</option></select>
<div class="main"><div class="stage-wrap"><canvas id="stage" width="600" height="400"></canvas></div></div>
<script>
  const q = new URLSearchParams(location.search), dtTeam = Number(q.get("dtteam") || q.get("team") || 77), stuck = q.get("stuck");
  const card = ${JSON.stringify(Object.fromEntries(MEN.map((m) => [m.player_id, m])))};
  if (q.get("dt")) setTimeout(() => {
    const men = ${JSON.stringify(MEN.map((m) => ({ pid: m.player_id, name: m.name })))}.map((m) => Object.assign({}, m, { sched: { power: 2, skill: 2, contY: 2, pen: 1, lane: 1, gun: 1, track: 1 } }));
    if (stuck) { const m = men.find((x) => String(x.pid) === stuck); const keep = m.sched; Object.defineProperty(m, "sched", { get: () => keep, set: () => {} }); }
    window.__sbDt = { teamId: dtTeam, men, active: 0, auto: false, root: document, autoCalls: 0,
      srv: { fitMax: () => 100, fitLeft: (pid) => card[pid] ? card[pid].tp : 0, card: (pid) => card[pid] || null, config: {} },
      startAuto() { this.auto = true; this.autoCalls++; }, stopAuto() { this.auto = false; }, syncAuto() {} };
    document.documentElement.classList.add("dt-open");
  }, 800);
</script></body></html>`;
await ctx.route("https://play.smallball.com/**", (r) => {
  const u = new URL(r.request().url());
  if (u.pathname === "/teams/77/profile") return r.fulfill({ contentType: "application/json", body: JSON.stringify(profile) });
  if (u.pathname === "/training") return r.fulfill({ contentType: "text/html", body: trainerPage });
  if (u.pathname === "/" || u.pathname === "/index.html") return r.fulfill({ contentType: "text/html", body: clubPage });
  return r.fulfill({ contentType: "application/json", body: "{}" });
});
const preset = async (pg, k) => { await pg.selectOption("#sbx-cb [data-cbpreset]", k); await pg.waitForTimeout(80); await pg.click('#sbx-cb [data-cb="apply"]'); };
let pass = 0, fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); c ? pass++ : fail++; };
const p = await ctx.newPage(), errs = [];
p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/#/team/77");
await p.evaluate(() => {
  localStorage.setItem("sbx-own-clubs", "[77]"); localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-seen-version", "9.9.9");
  localStorage.setItem("sbx-dt-days", JSON.stringify({ 77: { plans: [
    { id: "p1", type: "hit", name: "Hit Monday", balls: { power: 3, skill: 3, contY: 3, track: 1 }, men: "all" },
    { id: "p2", type: "pitch", name: "Arms", balls: { pen: 6, lane: 2, gun: 1, track: 1 }, men: ["11"] }], week: { 1: "p1" } } }));
  localStorage.setItem("sbx-dt-plans", JSON.stringify({ 77: [{ name: "Old DT table", at: 1, balls: { 12: { gun: 10 } } }] }));
  localStorage.setItem("sbx-trainplan", JSON.stringify({ 77: { 11: { focus: ["P"], budget: { P: 200 }, note: "keep pitching", since: "2026-12-01" } } }));
});
await p.reload();
const btn = p.locator("main .th-btns [data-atplan]");
await btn.waitFor({ timeout: 15000 });
// other kit cards (welcome tour, store card, holiday note) would sit over the ClipBoard in a fresh profile
const hidePop = (pg) => pg.addStyleTag({ content: 'body > [id^="sbx-"]:not(#sbx-cb):not(#sbx-cbdt){display:none!important}' });
await hidePop(p);
ok((await btn.textContent()).includes("ClipBoard"), "the club page header has the 📋 ClipBoard button");
await btn.click();
await p.waitForSelector("#sbx-cb .cb-paper h3", { timeout: 8000 }); await p.waitForTimeout(1200);
const cb = () => p.evaluate(() => JSON.parse(localStorage.getItem("sbx-clipboard") || "{}")["77"]);
const txt = () => p.evaluate(() => document.getElementById("sbx-cb").innerText);
let C = await cb();
ok(C && C.plans.length === 3 && C.plans.some((x) => x.name === "Hit Monday" && x.def && x.def.power === 3) && C.plans.some((x) => x.name === "Old DT table"), "the old day plans and the DT table save came over (everyone → team default)");
ok(C.week[1] === "p1", "the old week came over");
ok(/Not set/.test(await txt()) && /Brought over 3 plans/.test(await txt()), "the import note names the Not set men");
const oldKept = await p.evaluate(() => !!localStorage.getItem("sbx-dt-days") && !!localStorage.getItem("sbx-dt-plans"));
ok(oldKept, "the old planner keys are left in place");
ok((await p.locator("#sbx-cb [role=tab]").count()) === 4, "four sheets");
// Arms: Vimes has his own, the rest are Not set
await p.selectOption("#sbx-cb [data-cbplan]", "p2"); await p.waitForTimeout(200);
ok((await p.locator('#sbx-cb tr[data-cbrow] td.unset').count()) === 3, "Arms: three men Not set");
// Selecting changes nothing
await p.click('#sbx-cb [data-cb="all"]'); await p.waitForTimeout(150);
C = await cb(); ok(!C.drafts.p2, "picking everyone changes nothing");
await preset(p, 'hit'); await p.waitForTimeout(150);
C = await cb(); ok(C.drafts.p2 && C.drafts.p2.def && C.drafts.p2.def.power === 3 && !C.drafts.p2.men["11"] && !C.plans.find((x) => x.id === "p2").def, "everyone + preset sets the team default in a draft (saved plan untouched)");
ok(/Unsaved changes/.test(await txt()), "the sheet says the changes are unsaved");
// One man: + Pitching with a full bag takes from the largest other, rightmost on a tie (Contact)
await p.click('#sbx-cb tr[data-cbrow="12"] td.pl'); await p.waitForTimeout(150);
await p.click('#sbx-cb [data-cbi="pen"]'); await p.waitForTimeout(150);
C = await cb(); const f12 = C.drafts.p2.men["12"];
ok(f12 && f12.pen === 1 && f12.contY === 2 && f12.power === 3 && f12.skill === 3, "+1 with a full bag takes one from Contact (largest, rightmost)");
await p.click('#sbx-cb [data-cbd="track"]'); await p.waitForTimeout(150);
C = await cb(); ok(C.drafts.p2.men["12"].track === 0 && /1 in the bag/.test(await txt()), "−1 goes back in the bag and the bag shows it");
// mixed pick
await p.click('#sbx-cb [data-cbtick="13"]'); await p.waitForTimeout(150);
ok(/Mixed/.test(await txt()), "two different set-ups show as Mixed");
await p.click('#sbx-cb [data-cbi="gun"]'); await p.waitForTimeout(150);
C = await cb(); ok(C.drafts.p2.men["12"].gun === 1 && C.drafts.p2.men["13"].gun === 1 && C.drafts.p2.men["13"].power === 3 - 0 && C.drafts.p2.def.gun === 0, "+ on a mixed pick changes each man's own, not the default");
await p.click('#sbx-cb [data-cb="save"]'); await p.waitForTimeout(150);
C = await cb(); ok(!C.drafts.p2 && C.plans.find((x) => x.id === "p2").def.power === 3 && C.plans.find((x) => x.id === "p2").men["12"].pen === 1, "Save writes the plan");
// Save as
await p.click('#sbx-cb [data-cb="none"]'); await p.click('#sbx-cb tr[data-cbrow="14"] td.pl'); await preset(p, 'all_power'); await p.waitForTimeout(100);
await p.click('#sbx-cb [data-cb="saveas"]'); await p.fill("#sbx-cb [data-cbsaveas]", "Carrot power"); await p.click('#sbx-cb [data-cb="saveasok"]'); await p.waitForTimeout(150);
C = await cb(); const cp = C.plans.find((x) => x.name === "Carrot power");
ok(cp && cp.men["14"].power === 10 && !C.drafts.p2 && !(C.plans.find((x) => x.id === "p2").men["14"]), "Save as makes a new plan and leaves the original as saved");
// Fix weak spots resolves man by man
await p.click('#sbx-cb [data-cb="all"]'); await preset(p, 'weak'); await p.waitForTimeout(150);
C = await cb(); const dw = C.drafts[cp.id];
ok(dw && Object.keys(dw.men).length === 4 && dw.men["11"].pen === 0 && dw.men["13"].power === 4, "Fix weak spots is worked out for each man (never a team default)");
await p.click('#sbx-cb [data-cb="discard"]'); await p.waitForTimeout(150);
C = await cb(); ok(!C.drafts[cp.id], "Discard drops the draft");
// Use for today
await p.click('#sbx-cb [data-cb="pick"]'); await p.waitForTimeout(150);
ok(/you chose it for today/.test(await txt()), "Use for today wins over the schedule");
// Weekly schedule + week preset
await p.click('#sbx-cb [data-cbsheet="week"]'); await p.waitForTimeout(150);
await p.click('#sbx-cb [data-cbweek="game"]'); await p.waitForTimeout(150);
C = await cb(); const hit = C.plans.find((x) => x.from === "preset:hit"), wk = C.plans.find((x) => x.from === "preset:weak");
ok(Object.keys(C.week).length === 7 && hit && hit.def && hit.def.power === 3 && wk && !wk.def && Object.keys(wk.men).length === 4, "Game week fills the week with saved plans (team default; weak spots per man)");
// Player Record
await p.click('#sbx-cb [data-cbsheet="rec"]'); await p.waitForTimeout(150);
await p.selectOption("#sbx-cb [data-cbpid]", "11"); await p.waitForTimeout(100);
const n0 = await p.locator("#sbx-cb [data-cbpid]").inputValue();
await p.click('#sbx-cb [data-cbstep="1"]'); await p.waitForTimeout(100);
const n1 = await p.locator("#sbx-cb [data-cbpid]").inputValue();
ok(n0 !== n1, "Player Record: ▶ goes to the next man");
await p.click('#sbx-cb [data-cbstep="-1"]'); await p.waitForTimeout(100);
ok(/keep pitching/.test(await p.locator("#sbx-cb [data-cbnote]").inputValue()) && /200/.test(await txt()), "his notes and long-term TP goal are there");
await p.check('#sbx-cb [data-cbfocus="R"]'); await p.waitForTimeout(100);
const tp = await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-trainplan"))["77"]["11"]);
ok(tp.focus.includes("R") && tp.focus.includes("P") && tp.budget.P === 200, "long-term targets save into sbx-trainplan as before");
// Results and the log location
await p.click('#sbx-cb [data-cbsheet="res"]'); await p.waitForTimeout(150);
ok(/Training Results/i.test(await txt()), "Training Results opens");
await p.selectOption("#sbx-cb [data-cblogloc]", "team"); await p.waitForTimeout(200);
ok((await p.locator('#sbx-cb [data-cbsheet="res"]').count()) === 0, "Club page only: Training Results leaves the ClipBoard");
await p.click('#sbx-cb [data-cbsheet="rec"]'); await p.waitForTimeout(150);
ok((await p.locator("#sbx-cb [data-cblogloc]").count()) === 1, "Player Record keeps the log location setting, so it can be switched back");
await p.selectOption("#sbx-cb [data-cblogloc]", "both"); await p.waitForTimeout(150);
ok((await p.locator("#sbx-cb [role=tab][data-cbsheet=res]").count()) === 1, "switching back brings Training Results back");
// plans never wrote the long-term focus
const tp2 = await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-trainplan"))["77"]);
ok(Object.keys(tp2).every((k) => k === "11"), "plans never touch anyone's long-term targets");
// ⚾ Take it to the field with AutoTrain ON, on the plan "Arms" with unsaved edits (they go too)
await p.click('#sbx-cb [data-cbsheet="plan"]'); await p.selectOption("#sbx-cb [data-cbplan]", "p2"); await p.waitForTimeout(100);
await p.click('#sbx-cb [data-cb="none"]'); await p.click('#sbx-cb tr[data-cbrow="13"] td.pl'); await preset(p, 'speed'); await p.waitForTimeout(100);
await p.click('#sbx-cb [data-cb="auto"]'); await p.waitForTimeout(100);
ok((await p.locator("#sbx-cb .cb-auto").getAttribute("aria-pressed")) === "true", "⚾ AUTOTRAIN toggles ON");
ok(/includes your unsaved changes/.test(await txt()), "the field bar says unsaved changes go too");
const want = (await cb()).drafts.p2;
await p.click('#sbx-cb [data-cb="field"]'); await p.waitForTimeout(2500);
ok(/\/training\?team=77$/.test(p.url()), "Take it to the field opens this club's trainer");
ok(!!(await p.evaluate(() => sessionStorage.getItem("sbx-cb-xfer"))), "the hand-off is in this tab");
// the same tab, now with the DT stand-in
await p.goto("https://play.smallball.com/training?team=77&dt=1"); await hidePop(p); await p.waitForTimeout(6000);
const dt = await p.evaluate(() => ({ men: window.__sbDt.men.map((m) => [String(m.pid), m.sched]), auto: window.__sbDt.auto, calls: window.__sbDt.autoCalls, x: sessionStorage.getItem("sbx-cb-xfer") }));
const S = Object.fromEntries(dt.men);
ok(S["13"].track === 6 && S["13"].gun === 2 && S["12"].pen === 1 && S["11"].power === 3, "DT's ClipBoard holds the configuration that was on screen (unsaved edits too)");
ok(dt.auto && dt.calls === 1, "every man matched, so DT's own AutoTrain was pressed once");
ok(!dt.x, "the hand-off is used up");
C = await cb(); ok(C.session && C.session.mode === "dt" && C.session.check.ok === 4 && C.session.dirty === true, "the session records what went to DT and the read-back");
await p.waitForTimeout(2500);
const dt2 = await p.evaluate(() => window.__sbDt.autoCalls);
ok(dt2 === 1, "nothing is applied again in the same trainer session");
// opening the ClipBoard in DT changes nobody's baseballs
await p.evaluate(() => { window.__sbDt.men[0].sched = { pen: 9, gun: 0, lane: 0, track: 0, skill: 0, power: 0, contY: 0 }; });
await p.evaluate(() => { const a = document.createElement("a"); a.dataset.atplan = "77"; a.id = "t-open"; document.body.appendChild(a); }); await p.evaluate(() => document.getElementById("t-open").click()); await p.waitForTimeout(1500);
ok((await p.evaluate(() => window.__sbDt.men[0].sched.pen)) === 9, "opening the ClipBoard inside DT doesn't touch DT's baseballs");
const t9 = await txt(); if (!/Changed in DT since/.test(t9)) console.log(t9.slice(0, 3000), await p.evaluate(() => [document.documentElement.dataset.sbxDt, location.href, document.documentElement.className]));
ok(/Changed in DT since/.test(t9), "the ClipBoard sees the change made in DT");
await p.click('#sbx-cb [data-cb="pullchg"]'); await p.waitForTimeout(150);
C = await cb(); ok(C.drafts.p2 && C.drafts.p2.men["11"].pen === 9 && !C.plans.find((x) => x.id === "p2").men["11"], "Copy these changes goes into the plan as unsaved edits only");
// a man DT won't take: failure box, AutoTrain stays off
const p2 = await ctx.newPage(); p2.on("pageerror", (e) => errs.push(e.message));
await p2.goto("https://play.smallball.com/training?team=77");
await p2.evaluate((req) => sessionStorage.setItem("sbx-cb-xfer", JSON.stringify({ id: "x1", team: "77", at: Date.now(), planId: "p2", name: "Arms", dirty: false, req, auto: true })), want.men ? { 11: { pen: 6, lane: 2, gun: 1, track: 1 }, 13: { track: 6, gun: 2, lane: 2 } } : {});
await p2.goto("https://play.smallball.com/training?team=77&dt=1&stuck=13"); await p2.waitForTimeout(6000);
const f = await p2.evaluate(() => ({ box: (document.getElementById("sbx-cbdt") || {}).innerText || "", auto: window.__sbDt.auto }));
ok(/didn't fully load/.test(f.box) && /Nobby Nobbs/.test(f.box) && !f.auto, "a man DT won't take: the box names him and AutoTrain isn't pressed");
ok(/Try again/.test(f.box), "the failure box offers Try again");
// stale hand-off and other club: nothing loaded
for (const [q, x, re, label] of [["", { at: Date.now() - 11 * 60e3, team: "77" }, /more than 10 minutes/, "a hand-off over 10 minutes old loads nothing and says so"], ["&dtteam=88", { at: Date.now(), team: "77" }, /was for/, "a hand-off for another club loads nothing and says so"]]) {
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errs.push(e.message));
  await pg.goto("https://play.smallball.com/training?team=77");
  await pg.evaluate((x) => sessionStorage.setItem("sbx-cb-xfer", JSON.stringify(Object.assign({ id: "x2", planId: "p2", name: "Arms", req: { 11: { pen: 10 } }, auto: true }, x))), x);
  await pg.goto("https://play.smallball.com/training?team=77&dt=1" + q); await pg.waitForTimeout(5000);
  const r = await pg.evaluate(() => ({ box: (document.getElementById("sbx-cbdt") || {}).innerText || "", s: window.__sbDt.men[0].sched, auto: window.__sbDt.auto }));
  ok(re.test(r.box) && r.s.pen === 1 && !r.auto, label);
  await pg.close();
}
// no hand-off: the trainer is left as it is
const p3 = await ctx.newPage(); p3.on("pageerror", (e) => errs.push(e.message));
await p3.goto("https://play.smallball.com/training?team=77&dt=1"); await p3.waitForTimeout(4500);
ok((await p3.evaluate(() => window.__sbDt.men.every((m) => m.sched.power === 2 && m.sched.pen === 1) && !window.__sbDt.auto)), "with no hand-off, opening DT changes nothing");
// Standard Trainer: the hand-off becomes the session guide
await p3.evaluate(() => sessionStorage.setItem("sbx-cb-xfer", JSON.stringify({ id: "x9", team: "77", at: Date.now(), planId: "p2", name: "Arms", dirty: false, req: { 13: { track: 6, gun: 2, lane: 2 } }, auto: false })));
await p3.goto("https://play.smallball.com/training?team=77"); await p3.waitForTimeout(3000);
C = await cb(); ok(C.session && C.session.mode === "st" && C.session.req["13"].track === 6, "Standard Trainer: the plan becomes this session's guide");
ok(!!(await p3.evaluate(() => sessionStorage.getItem("sbx-cb-xfer"))), "…and the hand-off stays for the Deluxe Trainer");
// phone-sized ClipBoard
await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(300);
const wide = await p.evaluate(() => { const el = document.querySelector("#sbx-cb .cb-board"); return el ? el.scrollWidth <= window.innerWidth + 2 : false; });
ok(wide, "the ClipBoard fits a phone-width window");
await p.screenshot({ path: path.join(os.tmpdir(), "cb-phone.png") });
await p.setViewportSize({ width: 1360, height: 900 }); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(os.tmpdir(), "cb-desktop.png") });
ok(!errs.length, "no page errors" + (errs.length ? ": " + [...new Set(errs)].join(" | ") : ""));
await ctx.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
