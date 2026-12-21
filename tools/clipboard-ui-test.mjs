// 📋 Assistant Trainer ClipBoard in Chrome, on stand-in pages (no SmallBall account needed):
//   club page: the native-style ClipBoard (one man's sheet at a time) opens from the header button, brings the old
//   planners over, and runs Lithodora's acceptance scenarios A–N: Give everyone these balls, a man's own balls, the
//   ‹ › arrows and the roster menu, the +/− bag rules, presets (Fix weak spots per man), the whole-team overview,
//   unsaved changes taken to the field, the weekly schedule, sheet navigation, existing data, and CSS isolation
//   (SmallBall's own .nm pill and native-DT-like rules on the page can't reach the ClipBoard).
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
  { player_id: 11, name: "1 Sam Vimes", position: "P", career: { games: 9, at_bats: 38, hits: 12, home_runs: 1, runs_batted_in: 9, walks: 2, strikeouts: 12, errors: 0 }, slot: 0, pitch_skill: 80, catch_skill: 40, pass_power: 55, run_speed: 50, swing_skill: 30, swing_power: 35, contact_odds: 33, tp: 90, mood: 70, overall: 3 },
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
    if (q.get("dom")) {   // ?dom=1: DT's own window (#dt over the page) with its native ClipBoard sheet (#dt-dlg, Done)
      const d = document.createElement("div"); d.id = "dt"; d.style.cssText = "position:fixed;inset:0;z-index:1000;background:#070b05";
      d.innerHTML = '<div class="dt-top"><button id="dt-clip">ClipBoard</button></div><div class="dt-dlg" id="dt-dlg"><div class="dt-paper"><div class="dt-row"><button id="dt-cdone">Done</button></div></div></div>';
      document.body.appendChild(d); d.querySelector("#dt-cdone").onclick = () => d.querySelector("#dt-dlg").classList.remove("open");
      window.__sbDt.openClip = function () { this.clipOpens = (this.clipOpens || 0) + 1; d.querySelector("#dt-dlg").classList.add("open"); };
    }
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
const SBXtot = (x) => Object.values(x || {}).reduce((a, b) => a + (+b || 0), 0);
const S$ = (sel) => "#sbx-cb " + sel;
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
// SmallBall's own global rules that broke the first ClipBoard (a dark .nm pill), plus heavy-handed page rules and
// native-DT-like rules: none of them may reach inside the ClipBoard.
await p.addStyleTag({ content: '.nm{background:#111!important;border-radius:99px!important;padding:14px!important;color:#333!important} span,b,small{background:#000!important;color:#111!important;font:900 30px serif!important} button{background:purple!important;border-radius:0!important} .dt-ball span{background:#222} h2,h3{color:lime!important} div{display:block}' });
ok((await btn.textContent()).includes("ClipBoard"), "the club page header has the 📋 ClipBoard button");
await btn.click();
await p.waitForSelector(S$(".atc-nav .atc-name"), { timeout: 8000 }); await p.waitForTimeout(1200);
const cb = () => p.evaluate(() => JSON.parse(localStorage.getItem("sbx-clipboard") || "{}")["77"]);
const txt = (pg = p) => pg.evaluate(() => { const h = document.getElementById("sbx-cb"); return h && h.shadowRoot ? h.shadowRoot.querySelector(".atc-shade").innerText : ""; });
const who = () => p.locator(S$(".atc-name")).first().innerText();
const balls = (sid) => p.evaluate((sid) => document.getElementById("sbx-cb").shadowRoot.querySelectorAll('[data-cbi="' + sid + '"]')[0].previousElementSibling.querySelectorAll("svg").length, sid);
const pre = async (k) => { await p.selectOption(S$("[data-cbpreset]"), k); await p.waitForTimeout(150); };
const draft = async (id = "_") => (await cb()).drafts[id];
let C = await cb();
// Phase 2: the scouting report and career line live on Player Record now (the Training Plan keeps the balls)
await p.click(S$('[data-cbsheet="rec"]')); await p.waitForTimeout(150);
{ const nums = await p.evaluate(() => [...document.getElementById("sbx-cb").shadowRoot.querySelectorAll(".atc-sk em.atc-num")].map((e) => [e.textContent, getComputedStyle(e).getPropertyValue("--c").trim(), getComputedStyle(e).backgroundColor]));
  ok(nums.length === 7 && nums[0][0] === "80" && nums[0][1] === "#ec4899" && nums[1][0] === "40" && nums[1][1] === "#16a34a" && nums.every((n) => n[2] !== "rgba(0, 0, 0, 0)"), "the scouting report shows each skill's number in a star-coloured chip (" + nums.map((n) => n[0]).join(" ") + ")"); }
await p.click(S$('[data-cbsheet="plan"]')); await p.waitForTimeout(150);
ok(C && C.plans.length === 3 && C.plans.some((x) => x.name === "Hit Monday" && x.def && x.def.power === 3) && C.plans.some((x) => x.name === "Old DT table"), "the old day plans and the DT table save came over (everyone → team default)");
ok(C.week[1] === "p1", "the old week came over");
ok(/Not set/.test(await txt()) && /Brought over 3 plans/.test(await txt()), "the import note names the Not set men");
ok(await p.evaluate(() => !!localStorage.getItem("sbx-dt-days") && !!localStorage.getItem("sbx-dt-plans")), "the old planner keys are left in place");
ok((await p.locator(S$("[role=tab]")).count()) === 4, "four sheets, as small tabs");
// N: isolation
const look = await p.evaluate(() => { const r = document.getElementById("sbx-cb").shadowRoot, st = r.querySelector(".atc-stn"), cs = getComputedStyle(st), h = getComputedStyle(r.querySelector("h2")), pm = getComputedStyle(r.querySelector(".atc-plus")), sm = getComputedStyle(st.querySelector("small"));
  return { bg: cs.backgroundColor, rad: cs.borderRadius, pad: cs.paddingLeft, col: cs.color, it: cs.fontStyle, fs: cs.fontSize, h2: h.color, plus: pm.backgroundColor, prad: pm.borderRadius, smc: sm.color, smbg: sm.backgroundColor, host: !!document.querySelector("#sbx-cb .atc-stn") }; });
ok(look.bg === "rgba(0, 0, 0, 0)" && look.rad === "0px" && look.pad === "0px" && look.col === "rgb(27, 36, 20)" && look.it === "italic" && look.fs === "18px", "station names: no inherited pill, ink colour, italic 18px (page .nm / span rules can't reach them) " + JSON.stringify(look));
ok(look.h2 === "rgb(29, 79, 191)" && look.plus === "rgb(29, 79, 191)" && look.prad === "50%" && look.smc === "rgb(100, 115, 89)" && look.smbg === "rgba(0, 0, 0, 0)", "headings blue, + buttons round blue, skill subtitles muted (a touch darker since Phase 2, 4.5:1 on the paper): the page's rules don't leak in");
ok(!look.host, "the ClipBoard's own elements aren't reachable by page selectors (Shadow DOM)");
// Opens on today's working configuration: today has nothing scheduled (only Monday is) → a blank sheet
const dow = new Date().getDay();
if (dow !== 1) ok((await p.locator(S$("[data-cbplan]")).inputValue()) === "_" && /Not set/.test(await txt()), "nothing scheduled today: a blank sheet, every man Not set");
else await p.selectOption(S$("[data-cbplan]"), "_");
// the sheet: native heading, scouting report, stats, schedule, bag, stations, notes
ok((await who()).includes("1 Sam Vimes") && /P · bats righty · TP 90% · 1 of 4/i.test(await txt()), "his heading: full name (leading number kept), position, bats, TP, 1 of 4");
await p.click(S$('[data-cbsheet="rec"]')); await p.waitForTimeout(150);
ok(/Scouting report/i.test(await txt()) && (await p.locator(S$(".atc-sk > div")).count()) === 8, "Player Record: scouting report, seven skills and mood");
ok(/Career/.test(await txt()) && /\.316/.test(await txt()), "Player Record: career line at the plate");
await p.click(S$('[data-cbsheet="plan"]')); await p.waitForTimeout(150);
ok(!/Scouting report/i.test(await txt()) && !/Career/.test(await txt()), "the Training Plan no longer carries the scouting report or career line");
ok((await p.locator(S$(".atc-ball")).count()) === 7 && /Power cage[\s\S]*Skill cage[\s\S]*Contact cage[\s\S]*Bullpen[\s\S]*Throwing lane[\s\S]*Catching gun[\s\S]*Track/.test(await txt()), "the seven stations in DT's order");
ok(/keep pitching/.test(await p.locator(S$("[data-cbnote]")).inputValue()), "M: his notes are on his sheet");
// A: Hitting on the first man, then Give everyone these balls
await pre("hit");
ok((await balls("power")) === 3 && (await balls("track")) === 1 && /All dealt/.test(await txt()), "F: a preset sets the man on screen right away (no Apply)");
await p.click(S$('[data-cb="giveall"]')); await p.waitForTimeout(150);
let D = await draft();
ok(D && D.def && D.def.power === 3 && !Object.keys(D.men).length, "A: Give everyone these balls makes them the team's");
// B: the pitcher gets Pitching; the others keep Hitting
await pre("pitch");
D = await draft(); ok(D.men["11"].pen === 6 && !D.men["12"] && !D.men["13"] && D.def.power === 3, "B: the pitcher has his own Pitching balls, the rest keep Hitting");
// C + D: arrows, other exceptions, back again
await p.click(S$('.atc-arr[data-cbstep="1"]')); await p.waitForTimeout(150);
ok((await who()).includes("Fred Colon") && (await balls("power")) === 3, "D: › goes to the next man, who shows the team's balls");
// E: + with a full bag takes one from the largest other (rightmost of a tie in P C T R BS BP BC = Contact)
await p.click(S$('[data-cbi="pen"]')); await p.waitForTimeout(150);
D = await draft(); ok(D.men["12"].pen === 1 && D.men["12"].contY === 2 && D.men["12"].power === 3, "E: + with a full bag takes one from Contact (largest, rightmost)");
await p.click(S$('[data-cbd="track"]')); await p.waitForTimeout(150);
ok(/1 to deal/.test(await txt()) && (await p.locator(S$(".atc-bagb svg")).count()) === 1, "E: − goes back in the bag, and the bag shows the ball");
await p.keyboard.press("ArrowRight"); await p.waitForTimeout(150);
ok((await who()).includes("Nobby"), "D: → key steps to the next man");
await pre("speed");
await p.click(S$('.atc-arr[data-cbstep="-1"]')); await p.click(S$('.atc-arr[data-cbstep="-1"]')); await p.waitForTimeout(150);
ok((await who()).includes("Vimes") && (await balls("pen")) === 6, "C: back on the pitcher, his own Pitching is still there");
await p.click(S$('[data-cb="menu"]')); await p.waitForTimeout(100);
ok((await p.locator(S$(".atc-menu [data-cbman]")).count()) === 4, "D: his name opens the roster");
await p.click(S$('.atc-menu [data-cbman="14"]')); await p.waitForTimeout(150);
ok((await who()).includes("Carrot"), "D: any man is one click away from the roster");
D = await draft(); ok(D.men["12"].pen === 1 && D.men["13"].track === 6 && D.men["11"].pen === 6 && !D.men["14"], "C/D: moving around changed nobody's balls");
// E: Clear = 0 baseballs (not Not set)
await p.click(S$('[data-cb="zero"]')); await p.waitForTimeout(150);
D = await draft(); ok(D.men["14"] && SBXtot(D.men["14"]) === 0 && /10 to deal/.test(await txt()), "E: Clear puts every ball back: 0 baseballs, which is not Not set");
// a man dealt back to exactly the team's balls simply follows the team again
await pre("hit"); D = await draft(); ok(!D.men["14"], "dealing a man the team's exact balls drops his own");
// F: presets and Fix weak spots
ok((await p.locator(S$("[data-cbpreset] option")).count()) === 15, "F: every preset is there (13 + the label + ⚙ Edit presets…)");
await pre("weak");
ok(/Give everyone their weak spots/.test(await txt()), "F: after Fix weak spots the button says it's worked out per man");
await p.click(S$('[data-cb="giveall"]')); await p.waitForTimeout(150);
ok(/men's balls get replaced/.test(await txt()), "Give everyone asks first when men who have balls would lose them, with the counts");
await p.click(S$('[data-cb="askyes"]')); await p.waitForTimeout(150);
D = await draft(); ok(!D.def && Object.keys(D.men).length === 4 && D.men["11"].pen === 0 && D.men["13"].power === 4, "F: Fix weak spots given to everyone is worked out for each man from his own skills");
await p.click(S$('[data-cb="start"]')); await p.waitForTimeout(150);
ok(/Start over with a blank sheet\?/.test(await txt()) && !!(await draft()), "Start over with unsaved changes asks once first");
await p.click(S$('[data-cb="startyes"]')); await p.waitForTimeout(150);
ok(!(await draft()) && /Not set/.test(await txt()), "Start over clears the whole team's working balls (blank sheet)");
// G: whole-team overview
await p.click(S$('[data-cb="menu"]')); await p.click(S$('.atc-menu [data-cbman="11"]')); await p.waitForTimeout(100);
await pre("hit"); await p.click(S$('[data-cb="giveall"]')); await pre("pitch"); await p.waitForTimeout(100);
ok(await p.evaluate(() => document.getElementById("sbx-cb").shadowRoot.querySelector(".atc-over").open), "G: Whole team is open to start");
const ov = await p.evaluate(() => [...document.getElementById("sbx-cb").shadowRoot.querySelectorAll(".atc-ov tr[data-cbman]")].map((r) => r.innerText.replace(/\s+/g, " ")));
ok(ov.length === 4 && /Carrot.* 3 3 3 · · · 1/.test(ov[3]), "G: the overview shows each man's balls as BP BS BC P T C R " + JSON.stringify(ov));
ok((await p.locator(S$(".atc-ov td.atc-dif")).count()) > 0, "G: a man whose balls differ from the team's is marked");
await p.click(S$('.atc-ov tr[data-cbman="13"]')); await p.waitForTimeout(150);
ok((await who()).includes("Nobby"), "G: clicking a man in the overview opens his sheet");
// H: save as a plan, change it without saving, take it to the field
await p.click(S$('[data-cb="saveas"]')); await p.fill(S$("[data-cbsaveas]"), "Hitting"); await p.click(S$('[data-cb="saveasok"]')); await p.waitForTimeout(150);
C = await cb(); const hp = C.plans.find((x) => x.name === "Hitting");
ok(hp && hp.def.power === 3 && hp.men["11"].pen === 6 && !C.drafts._ && (await p.locator(S$("[data-cbplan]")).inputValue()) === hp.id, "H: Save as new plan makes “Hitting” and the ClipBoard is on it");
// I: Hitting goes on today's day of the week; picking another plan doesn't change the week
await p.click(S$('[data-cbsheet="week"]')); await p.waitForTimeout(150);
await p.selectOption(S$('[data-cbday="' + dow + '"]'), hp.id); await p.waitForTimeout(150);
C = await cb(); ok(String(C.week[dow]) === hp.id, "I: the weekday holds the saved plan");
await p.selectOption(S$("[data-cbplan]"), "p2"); await p.waitForTimeout(150);
C = await cb(); ok(String(C.week[dow]) === hp.id && C.pick && C.pick.id === "p2", "I: picking another plan is today's choice; the week is unchanged");
await p.selectOption(S$("[data-cbplan]"), hp.id); await p.waitForTimeout(150);
C = await cb(); ok(!C.pick, "I: picking the schedule's own plan just follows the schedule again");
await p.click(S$('[data-cbsheet="plan"]')); await p.waitForTimeout(150);
// J: sheets keep the man and the unsaved changes
await p.click(S$('[data-cbi="track"]')); await p.waitForTimeout(150);   // Nobby: his own change, not saved
await p.click(S$('[data-cbsheet="rec"]')); await p.waitForTimeout(150);
ok((await who()).includes("Nobby") && /Today's balls/i.test(await txt()), "J: Player Record opens on the same man");
await p.click(S$('[data-cbsheet="res"]')); await p.waitForTimeout(150);
ok((await who()).includes("Nobby") && /Training results/i.test(await txt()), "J: Training Results too");
await p.click(S$('[data-cbsheet="plan"]')); await p.waitForTimeout(150);
C = await cb(); ok(C.drafts[hp.id] && C.drafts[hp.id].men["13"] && (await who()).includes("Nobby"), "J: back on the Training Plan, the man and the unsaved change are still there");
// Player Record: long-term objectives, the log location
await p.click(S$('[data-cbsheet="rec"]')); await p.click(S$('[data-cb="menu"]')); await p.click(S$('.atc-menu [data-cbman="11"]')); await p.waitForTimeout(150);
ok(/200/.test(await txt()), "M: his long-term TP goal is there");
await p.check(S$('[data-cbfocus="R"]')); await p.waitForTimeout(100);
const tp = await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-trainplan"))["77"]["11"]);
ok(tp.focus.includes("R") && tp.focus.includes("P") && tp.budget.P === 200 && tp.note === "keep pitching", "long-term targets save into sbx-trainplan as before");
await p.selectOption(S$("[data-cblogloc]"), "team"); await p.waitForTimeout(200);
ok((await p.locator(S$('[role=tab][data-cbsheet="res"]')).count()) === 0, "Club page only: Training Results leaves the ClipBoard");
ok((await p.locator(S$("[data-cblogloc]")).count()) === 1, "Player Record keeps the log location setting, so it can be switched back");
await p.selectOption(S$("[data-cblogloc]"), "both"); await p.waitForTimeout(150);
ok((await p.locator(S$("[role=tab][data-cbsheet=res]")).count()) === 1, "switching back brings Training Results back");
const tp2 = await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-trainplan"))["77"]);
ok(Object.keys(tp2).every((k) => k === "11"), "plans never touch anyone's long-term targets");
// week presets
// Weekly presets put the Training Presets themselves on the days: no saved plans are made
const nPlans = (await cb()).plans.length;
await p.click(S$('[data-cbsheet="week"]'));
ok(/Weekly presets…/.test(await p.locator(S$("[data-cbweekp] option")).first().innerText()), "the week shortcut reads “Weekly presets…”");
await p.selectOption(S$("[data-cbweekp]"), "game"); await p.waitForTimeout(150);
C = await cb();
ok(C.week[1] === "preset:hit" && C.week[5] === "preset:weak" && C.week[0] === "preset:bal" && C.plans.length === nPlans, "Game week: each day gets its Training Preset, and no saved plans are made");
await p.selectOption(S$("[data-cbweekp]"), "fixwk"); await p.waitForTimeout(150);
C = await cb(); ok(Object.values(C.week).every((v) => v === "preset:weak") && C.plans.length === nPlans, "Fix-it week: Fix weak spots itself on every day, nothing frozen");
// a standard preset goes straight on a day (no saved plan needed)
await p.selectOption(S$('[data-cbday="' + dow + '"]'), "preset:hit"); await p.waitForTimeout(100);
C = await cb(); ok(C.week[dow] === "preset:hit" && C.plans.length === nPlans, "Hitting day goes straight on today, without a saved plan");
await p.click(S$('[data-cb="close"]')); await p.evaluate(() => document.querySelector("main .th-btns [data-atplan]").click()); await p.waitForTimeout(600);
await p.click(S$('[data-cbsheet="plan"]')); await p.waitForTimeout(150);
ok((await p.locator(S$("[data-cbplan]")).inputValue()) === "preset:hit" && (await balls("power")) === 3, "the ClipBoard opens on the scheduled Hitting day: the whole team on Hitting");
// Save team plan from a preset: a new plan; the preset and the week stay as they are
await p.click(S$('[data-cb="menu"]')); await p.click(S$('.atc-menu [data-cbman="11"]')); await pre("pitch");
ok(/Changed from the preset/.test(await txt()) && /Save team plan/.test(await txt()) && !/Save changes/.test(await txt()), "a changed preset offers Save team plan (not Save changes)");
await p.click(S$('[data-cb="saveas"]')); await p.fill(S$("[data-cbsaveas]"), "Hit but pitcher"); await p.click(S$('[data-cb="saveasok"]')); await p.waitForTimeout(150);
C = await cb(); const hb = C.plans.find((x) => x.name === "Hit but pitcher");
ok(hb && hb.def.power === 3 && hb.men["11"].pen === 6 && !hb.preset && C.week[dow] === "preset:hit" && !C.drafts["preset:hit"], "Save team plan makes a reusable plan and doesn't touch the week");
await p.selectOption(S$("[data-cbplan]"), "preset:hit"); await p.waitForTimeout(100);
ok((await balls("pen")) === 0 && (await balls("power")) === 3, "the Hitting day preset itself is unchanged");
// Save changes: updates the plan the days use, and says which days
await p.click(S$('[data-cbsheet="week"]')); await p.selectOption(S$('[data-cbday="2"]'), hb.id); await p.selectOption(S$('[data-cbday="4"]'), hb.id); await p.waitForTimeout(100);
await p.click(S$('[data-cbsheet="plan"]')); await p.selectOption(S$("[data-cbplan]"), hb.id); await p.waitForTimeout(100);
ok(/Saved team plan/.test(await txt()) && !/Save as new plan/.test(await txt()), "an unchanged saved plan shows no save buttons");
await p.click(S$('[data-cbi="lane"]')); await p.waitForTimeout(100);
ok(/Save changes/.test(await txt()) && /Save as new plan/.test(await txt()) && /also updates Tuesday and Thursday/.test(await txt()), "a changed saved plan: Save changes, Save as new plan, and which days it affects");
await p.click(S$('[data-cb="discard"]')); await p.waitForTimeout(100);
C = await cb(); ok(!C.drafts[hb.id] && (await balls("lane")) === 2, "Undo changes goes back to the plan as loaded");
await p.click(S$('[data-cbi="lane"]')); await p.click(S$('[data-cb="save"]')); await p.waitForTimeout(100);
C = await cb(); ok(C.plans.find((x) => x.id === hb.id).men["11"].lane === 3 && C.week[2] === hb.id && /Tuesday, Thursday use it/.test(await txt()), "Save changes updates the plan; the days keep using it");
// Save as new plan: the original and the week stay
await p.click(S$('[data-cbi="gun"]')); await p.click(S$('[data-cb="saveas"]')); await p.fill(S$("[data-cbsaveas]"), "Copy plan"); await p.click(S$('[data-cb="saveasok"]')); await p.waitForTimeout(150);
C = await cb(); ok(C.plans.find((x) => x.id === hb.id).men["11"].gun === 1 && C.plans.find((x) => x.name === "Copy plan").men["11"].gun === 2 && C.week[2] === hb.id && !C.drafts[hb.id], "Save as new plan leaves the original plan and the week as they were");
// Start over on a saved plan without changes: blank sheet, nothing else touched
await p.click(S$('[data-cb="start"]')); await p.waitForTimeout(100);
C = await cb(); ok((await p.locator(S$("[data-cbplan]")).inputValue()) === "_" && C.plans.find((x) => x.name === "Copy plan") && C.week[2] === hb.id && /Not set/.test(await txt()) && /keep pitching/.test(JSON.stringify(await p.evaluate(() => localStorage.getItem("sbx-trainplan")))), "Start over: a blank sheet; saved plans, the week and notes untouched");
// Scheduled Fix weak spots is worked out when the ClipBoard opens; your changes that day are kept
await p.click(S$('[data-cbsheet="week"]')); await p.selectOption(S$('[data-cbday="' + dow + '"]'), "preset:weak"); await p.waitForTimeout(100);
await p.evaluate(() => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); a[77].pick = null; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); });
await p.click(S$('[data-cb="close"]')); await p.evaluate(() => document.querySelector("main .th-btns [data-atplan]").click()); await p.waitForTimeout(600);
await p.click(S$('[data-cbsheet="plan"]')); await p.click(S$('[data-cb="menu"]')); await p.click(S$('.atc-menu [data-cbman="13"]')); await p.waitForTimeout(100);
ok((await p.locator(S$("[data-cbplan]")).inputValue()) === "preset:weak" && (await balls("power")) === 4 && (await balls("gun")) === 3 && (await balls("skill")) === 3 && /Give everyone their weak spots/.test(await txt()), "scheduled Fix weak spots: each man's weak spots from his skills now (Nobby: Power 4, Catching 3, Bat Skill 3)");
await p.click(S$('.atc-arr[data-cbstep="-1"]')); await p.waitForTimeout(100);
ok((await balls("track")) === 4 && (await balls("contY")) === 3 && (await balls("skill")) === 3, "…worked out for each man on his own (Fred: Running 4, Contact 3, Bat Skill 3)");
await p.click(S$('[data-cbi="track"]')); await p.waitForTimeout(100);
await p.click(S$('[data-cb="close"]')); await p.evaluate(() => document.querySelector("main .th-btns [data-atplan]").click()); await p.waitForTimeout(600);
await p.click(S$('[data-cbsheet="plan"]')); await p.click(S$('[data-cb="menu"]')); await p.click(S$('.atc-menu [data-cbman="12"]')); await p.waitForTimeout(100);
const fredT = await balls("track");
ok(fredT >= 1 && /Changed from the preset/.test(await txt()), "your change to the worked-out balls is kept when the ClipBoard opens again that day");
await p.evaluate(() => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); a[77].drafts["preset:weak"].day = "2000-01-01"; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); });
await p.click(S$('[data-cb="close"]')); await p.evaluate(() => document.querySelector("main .th-btns [data-atplan]").click()); await p.waitForTimeout(600);
C = await cb(); ok(!C.drafts["preset:weak"] && !/Changed from the preset/.test(await txt()), "on a later day it's worked out afresh (an earlier day's changes to a preset aren't reused)");
await p.click(S$('[data-cbsheet="week"]'));
await p.selectOption(S$('[data-cbday="' + dow + '"]'), hp.id); await p.waitForTimeout(100);
// H/K: take Hitting (with Nobby's unsaved change) to the field, AutoTrain ON
await p.click(S$('[data-cbsheet="plan"]')); await p.waitForTimeout(150);
await p.click(S$('[data-cb="auto"]')); await p.waitForTimeout(100);
ok((await p.locator(S$(".atc-auto")).getAttribute("aria-pressed")) === "true", "AUTOTRAIN toggles ON");
ok(/with unsaved changes/.test(await txt()), "the field line says the unsaved changes go too");
const want = (await cb()).drafts[hp.id];
await p.click(S$('[data-cb="field"]')); await p.waitForTimeout(2500);
ok(/\/training\?team=77$/.test(p.url()), "Take it to the field opens this club's trainer");
ok(!!(await p.evaluate(() => sessionStorage.getItem("sbx-cb-xfer"))), "the hand-off is in this tab");
C = await cb(); ok(!C.plans.find((x) => x.id === hp.id).men["13"], "H: the saved plan is unchanged");
await p.goto("https://play.smallball.com/training?team=77&dt=1"); await hidePop(p); await p.waitForTimeout(6000);
const dt = await p.evaluate(() => ({ men: window.__sbDt.men.map((m) => [String(m.pid), m.sched]), auto: window.__sbDt.auto, calls: window.__sbDt.autoCalls, x: sessionStorage.getItem("sbx-cb-xfer") }));
const S = Object.fromEntries(dt.men);
ok(S["13"].track === want.men["13"].track && S["11"].pen === 6 && S["12"].power === 3, "K: DT's ClipBoard holds what was on screen (unsaved change included)");
ok(dt.auto && dt.calls === 1, "K: every man matched, so DT's own AutoTrain was pressed once");
ok(!dt.x, "the hand-off is used up");
C = await cb(); ok(C.session && C.session.mode === "dt" && C.session.check.ok === 4 && C.session.dirty === true, "the session records what went to DT and the read-back");
await p.waitForTimeout(2500);
ok((await p.evaluate(() => window.__sbDt.autoCalls)) === 1, "nothing is applied again in the same trainer session");
await p.evaluate(() => { window.__sbDt.men[0].sched = { pen: 9, gun: 0, lane: 0, track: 0, skill: 0, power: 0, contY: 0 }; });
await p.evaluate(() => { const a = document.createElement("a"); a.dataset.atplan = "77"; a.id = "t-open"; document.body.appendChild(a); }); await p.evaluate(() => document.getElementById("t-open").click()); await p.waitForTimeout(1500);
ok((await p.evaluate(() => window.__sbDt.men[0].sched.pen)) === 9, "opening the ClipBoard inside DT doesn't touch DT's baseballs");
ok((await p.locator(S$("[data-cbplan]")).inputValue()) === hp.id, "in DT the ClipBoard opens on the plan taken to the field");
ok(/Changed in DT since/.test(await txt()), "the ClipBoard sees the change made in DT");
await p.click(S$('[data-cb="pullchg"]')); await p.waitForTimeout(150);
C = await cb(); ok(C.drafts[hp.id] && C.drafts[hp.id].men["11"].pen === 9 && C.plans.find((x) => x.id === hp.id).men["11"].pen === 6, "Copy these changes goes onto the ClipBoard as unsaved changes only");
// a choice made after the plan went to the field (Start over here) is what the ClipBoard reopens on
await p.click(S$('[data-cb="start"]')); await p.waitForTimeout(100); if (await p.locator(S$('[data-cb="startyes"]')).count()) { await p.click(S$('[data-cb="startyes"]')); await p.waitForTimeout(100); }
await p.click(S$('[data-cb="close"]')); await p.evaluate(() => document.getElementById("t-open").click()); await p.waitForTimeout(800);
ok((await p.locator(S$("[data-cbplan]")).inputValue()) === "_", "reopened in the trainer after Start over: still the blank sheet, not the session's plan");
await p.selectOption(S$("[data-cbplan]"), hp.id); await p.waitForTimeout(100);
await p.click(S$('[data-cb="close"]')); await p.evaluate(() => document.getElementById("t-open").click()); await p.waitForTimeout(800);
ok((await p.locator(S$("[data-cbplan]")).inputValue()) === hp.id, "…and picking the plan again (it's today's scheduled plan) is kept too");
// N: in the DT, next to native-DT-like rules
await p.addStyleTag({ content: "#dt .dt-ball span,.dt-ball span{font:700 9px monospace!important;background:#000!important} .dt-nav2 b{color:green!important}" });
const look2 = await p.evaluate(() => { const r = document.getElementById("sbx-cb").shadowRoot, cs = getComputedStyle(r.querySelector(".atc-stn")); return cs.backgroundColor + "|" + cs.fontSize + "|" + getComputedStyle(r.querySelector(".atc-name")).color; });
ok(look2 === "rgba(0, 0, 0, 0)|18px|rgb(210, 35, 42)", "N: with DT open and DT-like styles on the page, the ClipBoard looks the same " + look2);
await p.click(S$('[data-cb="close"]'));
// a man DT won't take: failure box, AutoTrain stays off
const p2 = await ctx.newPage(); p2.on("pageerror", (e) => errs.push(e.message));
await p2.goto("https://play.smallball.com/training?team=77");
await p2.evaluate((req) => sessionStorage.setItem("sbx-cb-xfer", JSON.stringify({ id: "x1", team: "77", at: Date.now(), planId: "p2", name: "Arms", dirty: false, req, auto: true })), want.men ? { 11: { pen: 6, lane: 2, gun: 1, track: 1 }, 13: { track: 6, gun: 2, lane: 2 } } : {});
await p2.goto("https://play.smallball.com/training?team=77&dt=1&stuck=13"); await p2.waitForTimeout(6000);
const f = await p2.evaluate(() => ({ box: (document.getElementById("sbx-cbdt") || {}).innerText || "", auto: window.__sbDt.auto }));
ok(/not every man's balls read back the same/.test(f.box) && /Nobby Nobbs/.test(f.box) && !f.auto, "a man DT won't take: the box names him and AutoTrain isn't pressed");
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
// 📝 Training notes beside the Standard Trainer: the ClipBoard's notes, with today's ClipBoard balls under each name
{ await p3.evaluate(() => { const a = JSON.parse(localStorage.getItem("sbx-trainplan") || "{}"); a[77] = Object.assign(a[77] || {}, { 13: Object.assign((a[77] || {})[13] || {}, { note: "Works on his jump" }), _club: { note: "Club note from the ClipBoard" } }); localStorage.setItem("sbx-trainplan", JSON.stringify(a)); });
  await p3.waitForTimeout(4500);
  const N = await p3.evaluate(() => { const el = document.getElementById("sbx-atnotes"); if (!el) return null; const m = el.querySelector('[data-pn="13"]'); return { head: el.querySelector(".nt-plan").textContent, club: el.querySelector("[data-club-note]").value, note: m && m.value, line: m && m.closest(".nt-m").textContent, open: !!el.querySelector("[data-cbopen]") }; });
  ok(N && N.note === "Works on his jump" && N.club === "Club note from the ClipBoard", "Training notes beside the trainer show the ClipBoard's notes (his and the club's)");
  // Phase 2: the notes follow the ClipBoard's working plan (one resolver); the hand-off here carried balls that differ from it
  ok(N && /changed since you took it to the field/.test(N.head) && /⚾/.test(N.line), "…with today's ClipBoard plan on top (and a word that it changed since it went to the field) and his balls under his name (" + (N && N.head + " / " + N.line) + ")");
  await p3.addStyleTag({ content: "#sbx-tb,#sbx-dock,.sbx-tbs{display:none!important}" });   // the stand-in page's canvas sits at the far left, under the notes
  // a trainer shortcut on the page that eats keys must not stop typing in the notes
  await p3.evaluate(() => document.addEventListener("keydown", (e) => { if (e.key.length === 1) e.preventDefault(); }));
  const ta = p3.locator('#sbx-atnotes [data-pn="13"]'); await ta.click(); await ta.press("End"); await p3.keyboard.type(" and reads"); await p3.locator("#sbx-atnotes [data-club-note]").click(); await p3.waitForTimeout(200);
  const saved = await p3.evaluate(() => JSON.parse(localStorage.getItem("sbx-trainplan"))[77][13].note);
  await p3.locator("#sbx-atnotes").screenshot({ path: path.join(os.tmpdir(), "cb-st-notes.png") });
  ok(saved === "Works on his jump and reads", "typing a note beside the trainer saves it to the ClipBoard's notes (" + saved + ")");
  // Start over today (blank sheet) beats the weekly schedule, like the ClipBoard
  await p3.evaluate((d) => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); const C = a[77]; C.week[d] = C.plans[0] && C.plans[0].id; C.pick = { id: "_", day: new Date().toLocaleDateString("en-CA"), at: Date.now() }; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); document.activeElement && document.activeElement.blur(); }, dow);
  await p3.waitForTimeout(4500);
  const blank = await p3.evaluate(() => { const el = document.getElementById("sbx-atnotes"); return el.querySelector(".nt-plan").textContent + " | " + el.querySelector('[data-pn="13"]').closest(".nt-m").textContent; });
  ok(/No training plan today/.test(blank) && !/Not set|⚾/.test(blank), "after Start over the notes say No training plan today, not the scheduled plan (" + blank + ")");
  await p3.locator('#sbx-atnotes [data-cbman="13"]').click(); await p3.waitForTimeout(700);
  const rec = await p3.evaluate(() => { const sr = document.getElementById("sbx-cb") && document.getElementById("sbx-cb").shadowRoot; const t = sr && sr.querySelector("[data-cbnote]"); return t ? t.value : null; });
  ok(rec === "Works on his jump and reads", "tapping his name opens his Player Record on the ClipBoard, same note");
  await p3.evaluate(() => document.getElementById("sbx-cb")?.remove()); }
// in the trainer the club is read again every few seconds: a preset follows the new skills (nothing cached from before)
await p3.evaluate((d) => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); a[77].week[d] = "preset:weak"; a[77].pick = null; a[77].session = null; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); }, dow);
await hidePop(p3); await p3.evaluate(() => { const a = document.createElement("a"); a.dataset.atplan = "77"; a.id = "t-open"; document.body.appendChild(a); a.click(); }); await p3.waitForTimeout(1000);
await p3.click(S$('[data-cb="menu"]')); await p3.click(S$('.atc-menu [data-cbman="13"]')); await p3.waitForTimeout(100);
const pow3 = () => p3.evaluate(() => document.getElementById("sbx-cb").shadowRoot.querySelectorAll('[data-cbi="power"]')[0].previousElementSibling.querySelectorAll("svg").length);
const nobPow = await pow3(); MEN[2].swing_power = 99; await p3.waitForTimeout(7000);
await p3.click(S$('.atc-arr[data-cbstep="-1"]')); await p3.waitForTimeout(100); await p3.click(S$('.atc-arr[data-cbstep="1"]')); await p3.waitForTimeout(150);
const nobPow2 = await pow3(), C3 = await p3.evaluate(() => JSON.parse(localStorage.getItem("sbx-clipboard"))["77"]);
ok((await p3.locator(S$("[data-cbplan]")).inputValue()) === "preset:weak" && nobPow === 4 && nobPow2 === 0 && !C3.drafts["preset:weak"], "after the club is read again, Fix weak spots follows the new skills (Nobby's Power " + nobPow + " → " + nobPow2 + ")");
MEN[2].swing_power = 20; await p3.click(S$('[data-cb="close"]'));
// Inside the Deluxe Trainer: the kit's ClipBoard opens over DT's window (the kit lifts #dt very high), and each ClipBoard
// has a small button to the other one. DT's own ClipBoard stays DT's.
{ const p4 = await ctx.newPage(); p4.on("pageerror", (e) => errs.push(e.message));
  await p4.goto("https://play.smallball.com/training?team=77&dt=1&dom=1"); await hidePop(p4); await p4.waitForTimeout(4500);
  const sw = p4.locator("#dt-dlg #sbx-cbswap");
  ok(await sw.count() === 1 && (await sw.textContent()).includes("Trainer’s Assistant ClipBoard"), "DT's own ClipBoard sheet gets a 📋 Trainer’s Assistant ClipBoard button beside its Done");
  await p4.evaluate(() => window.__sbDt.openClip()); await sw.click(); await p4.waitForTimeout(800);
  const top = await p4.evaluate(() => { const h = document.getElementById("sbx-cb"); const e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return { open: !!h, onTop: e === h, dlg: document.getElementById("dt-dlg").classList.contains("open") }; });
  ok(top.open && top.onTop && !top.dlg, "…it closes DT's sheet (Done) and the kit's ClipBoard opens on top of the Deluxe Trainer");
  const back = p4.locator(S$('[data-cb="native"]'));
  ok(await back.count() === 1, "the kit's ClipBoard shows Switch to SmallBall's ClipBoard while DT is open");
  await back.click(); await p4.waitForTimeout(600);
  const nat = await p4.evaluate(() => ({ gone: !document.getElementById("sbx-cb"), opens: window.__sbDt.clipOpens, dlg: document.getElementById("dt-dlg").classList.contains("open") }));
  ok(nat.gone && nat.opens === 2 && nat.dlg, "…which closes the kit's ClipBoard and opens DT's own one");
  const kb = p4.locator("[data-dtpw], #sbx-dtft [data-dtft='pw']").first();
  if (await kb.count()) { await kb.click({ force: true }); await p4.waitForTimeout(800); ok(await p4.evaluate(() => { const h = document.getElementById("sbx-cb"); return !!h && document.elementFromPoint(innerWidth / 2, innerHeight / 2) === h; }), "the kit's 📋 ClipBoard button in the Deluxe Trainer opens the kit's ClipBoard on top"); }
  else { await p4.evaluate(() => { const a = document.createElement("a"); a.dataset.atplan = "77"; document.body.appendChild(a); a.click(); }); await p4.waitForTimeout(800);
    ok(await p4.evaluate(() => { const h = document.getElementById("sbx-cb"); return !!h && document.elementFromPoint(innerWidth / 2, innerHeight / 2) === h; }), "a kit 📋 ClipBoard button in the Deluxe Trainer opens the kit's ClipBoard on top of DT"); }
  await p4.close(); }
// phone-sized ClipBoard
await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(300);
await p.evaluate(() => document.getElementById("t-open").click()); await p.waitForTimeout(800);
const wide = await p.evaluate(() => { const el = document.getElementById("sbx-cb").shadowRoot.querySelector(".atc-paper"); return el ? el.scrollWidth <= el.clientWidth + 2 && el.getBoundingClientRect().right <= window.innerWidth : false; });
ok(wide, "the ClipBoard fits a phone-width window");
await p.screenshot({ path: path.join(os.tmpdir(), "cb-phone.png") });
await p.setViewportSize({ width: 1360, height: 900 }); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(os.tmpdir(), "cb-desktop.png") });
ok(!errs.length, "no page errors" + (errs.length ? ": " + [...new Set(errs)].join(" | ") : ""));
await ctx.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
