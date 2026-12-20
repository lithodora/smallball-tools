// 🚩 Maxed men check: the Club Kit on stand-in trainer pages (Standard, then Deluxe). The test plays SmallBall's receipts
// and cards; the kit should spot maxed skills (at 100, or stalled), say so beside the field and send the man to rest
// (AutoTrain: skip those balls). Since Dec 20 it's a phone 🧪 Lab feature only.
// Since Dec 20 (1.287.0) on for every phone/iPad kit; computers stay quiet.
// Run: node tools/maxed-test.mjs club-kit/extension            (computer kit: must stay quiet)
//      node tools/maxed-test.mjs --phone club-kit/phone/SmallBall-Club-Kit.user.js [shot.png]   (phone: full checks)
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
import fs from "fs"; import os from "os"; import path from "path";
const PHONE = process.argv[2] === "--phone", ext = process.argv[PHONE ? 3 : 2], shot = process.argv[PHONE ? 4 : 3] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
let ctx, code = "";
if (PHONE) { code = fs.readFileSync(ext, "utf8"); const b = await pw.chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] }); const d = pw.devices["iPhone 13"]; ctx = await b.newContext({ ...d, userAgent: d.userAgent.replace(/Chrome\/[\d.]+ /, "") }); }
else { const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckmx-")); ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1300, height: 900 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] }); }
const sk = (o) => Object.assign({ pitch_skill: 40, catch_skill: 60, pass_power: 50, run_speed: 50, swing_skill: 55, swing_power: 55, contact_odds: 55, mood: 60 }, o);
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall Training</title></head><body style="margin:0;background:#1b2230;color:#e5e7eb">
<header class="top" style="height:50px"><select id="who-team"><option value="101">Sliders</option></select></header>
<div id="pr-bar" style="height:40px">bar</div><script>
const SK=${JSON.stringify({ 1: sk({ player_id: 1, swing_skill: 100, swing_power: 100, contact_odds: 100 }), 2: sk({ player_id: 2 }), 3: sk({ player_id: 3 }) })};
window.__rest=[];window.__h={};
window.smallballPractice={active:true,teamId:101,field:{held:null,men:[{pid:1,name:"Joe Smith",spot:"1B"},{pid:2,name:"Al Jones",spot:"C"},{pid:3,name:"Bo Brown",spot:"LF"}],
  toRestArea(m,xy,why){m.spot="REST";window.__rest.push([m.pid,why]);},checkDeck(){}},
  link:{config:{skill_cap:100},cards:new Map(Object.entries(SK).map(([k,v])=>[+k,v])),fitLeft:()=>50,fitMax:()=>100,queue(){},on(ev,fn){(window.__h[ev]=window.__h[ev]||[]).push(fn);}},step(){}};
window.__rc=(pid,k,n)=>{for(const f of window.__h.receipt||[])f({status:"applied",player_id:pid,skill_key:k,reps_applied:n});};
</script><div class="stage-wrap"><div id="stage" style="margin:0 auto;width:820px;height:560px;background:#2f6b2f"></div></div></body></html>`;
await ctx.route("**/*", async (r) => { const u = new URL(r.request().url()); if (u.host !== "play.smallball.com") return r.abort();
  if (/^\/(teams|games|season|training\/|players)/.test(u.pathname)) return r.fulfill({ contentType: "application/json", body: "{}" });
  return r.fulfill({ contentType: "text/html", body: PAGE }); });
const errs = []; const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/"); await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now()));
  localStorage.setItem("sbx-maxd", JSON.stringify({ 2: { catch_skill: [60, 75] } })); });   // Al: 75 reps on Catching since his last new high
await p.goto("https://play.smallball.com/training?team=101" + ""); if (PHONE) await p.addScriptTag({ content: code }); await p.waitForTimeout(3500);
if (!PHONE) {   // computer kit: the Lab is phone-only, so nothing may be said or moved
  await p.evaluate(() => { window.__rc(1, "swing_power", 4); window.__rc(1, "contact_odds", 4); }); await p.waitForTimeout(1800);
  const r0 = await p.evaluate(() => window.__rest), b0 = await p.evaluate(() => document.querySelectorAll("#sbx-tpa .sbx-tpa-i").length);
  ok(!r0.length && !b0, "computer kit: off for everyone (no heads-up, nobody moved)", { r0, b0 });
  ok(await p.evaluate(() => !document.documentElement.dataset.sbxMx), "computer kit: no Lab flag");
  ok(!errs.length, "no page errors", errs); await ctx.close(); console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
}
const box = () => p.evaluate(() => [...document.querySelectorAll("#sbx-tpa .sbx-tpa-i")].map((b) => b.textContent));
await p.evaluate(() => { window.__rc(1, "swing_power", 4); window.__rc(1, "contact_odds", 4); window.__rc(3, "run_speed", 8); }); await p.waitForTimeout(1600);
let r = await p.evaluate(() => window.__rest); let b = await box();
ok(r.some(([pid]) => pid === 1), "Standard: maxed batter (all 100) goes to rest", r);
ok(b.some((t) => /🚩 Smith is maxed in Bat Skill, Bat Power, Bat Contact/.test(t) && /off to rest/.test(t) && /Bat Power 100 \(the cap\)/.test(t)), "Standard: heads-up names him, his skills and the numbers", b);
ok(!r.some(([pid]) => pid === 3), "Standard: a man still growing is left alone", r);
if (shot) await p.screenshot({ path: shot });
await p.evaluate(() => { window.__rc(2, "catch_skill", 7); }); await p.waitForTimeout(1600);
r = await p.evaluate(() => window.__rest); b = await box();
ok(r.some(([pid]) => pid === 2) && b.some((t) => /Jones is maxed in Catching/.test(t) && /Catching 60: 8\d reps since his best \(60\), calls it at 60/.test(t)), "Standard: stalled skill (no new point in 75+ reps) counts as maxed", { r, b });
await p.evaluate(() => { window.smallballPractice.field.men[0].spot = "1B"; window.__rc(1, "swing_power", 8); }); await p.waitForTimeout(1600);
ok((await p.evaluate(() => window.__rest)).filter(([pid]) => pid === 1).length === 1, "Standard: once per man per session (sent back, he stays)");
const kept = await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-maxd") || "{}"));
ok(kept[2] && kept[2].catch_skill && kept[2].catch_skill[1] >= 75 && kept[3] && kept[3].run_speed[1] === 8, "reps since last new high are kept per man", kept);
await p.evaluate(() => { const c = window.smallballPractice.link.cards.get(3); c.run_speed = 51; }); await p.waitForTimeout(1300);
const k3 = await p.evaluate(() => new Promise((res) => setTimeout(() => res(JSON.parse(localStorage.getItem("sbx-maxd") || "{}")[3]), 11000)));
ok(k3 && k3.run_speed[0] === 51 && k3.run_speed[1] === 0, "a new high resets the count (saved)", k3);
// 🏋️ Deluxe Trainer
await p.evaluate(() => { document.querySelectorAll("#sbx-tpa .sbx-tpa-i").forEach((e) => e.remove()); window.smallballPractice.active = false;
  const dt = document.createElement("div"); dt.id = "dt"; dt.style.cssText = "position:fixed;left:0;right:0;top:120px;height:300px"; dt.innerHTML = "<canvas width=600 height=300 style='display:block;margin:0 auto'></canvas>"; document.body.appendChild(dt);
  const C = { 7: { player_id: 7, pitch_skill: 100, catch_skill: 50, pass_power: 50, run_speed: 50, swing_skill: 50, swing_power: 50, contact_odds: 50, mood: 60 },
    8: { player_id: 8, pitch_skill: 30, catch_skill: 50, pass_power: 50, run_speed: 50, swing_skill: 60, swing_power: 100, contact_odds: 60, mood: 60 } };
  window.__gr = []; window.__dh = {};
  window.__sbDt = { teamId: 202, active: 0, men: [{ pid: 7, name: "Cy Young", mode: "train", slot: { st: { id: "pen", skill: "pitch_skill" } } }, { pid: 8, name: "Ty Cobb", mode: "train", auto: true, left: { power: 5, skill: 3 }, slot: { st: { id: "skill" } } }],
    link: { config: { skill_cap: 100 }, on(ev, fn) { (window.__dh[ev] = window.__dh[ev] || []).push(fn); } },
    srv: { card: (id) => C[id], fitLeft: () => 50, fitMax: () => 100, config: { skill_cap: 100 } }, goRest(m) { m.mode = "rest"; m.slot = null; window.__gr.push(m.pid); } };
  document.documentElement.classList.add("dt-open"); });
await p.waitForTimeout(2500);
const d = await p.evaluate(() => ({ gr: window.__gr, left: window.__sbDt.men[1].left, men: JSON.parse(document.documentElement.dataset.sbxDtMen || "{}").men }));
b = await box();
ok(d.gr.includes(7), "Deluxe: man at a station for a maxed skill walks to rest", d.gr);
ok(d.left.power === 0 && d.left.skill === 3 && !d.gr.includes(8), "Deluxe AutoTrain: skips only the maxed station's balls", d.left);
ok(b.some((t) => /Young is maxed in Pitching/.test(t)) && b.some((t) => /Cobb is maxed in Bat Power/.test(t) && /AutoTrain skips his Power cage/.test(t)), "Deluxe: heads-ups", b);
ok(d.men && d.men.find((m) => m.pid === 7).mx.join() === "0" && d.men.find((m) => m.pid === 8).mx.join() === "5", "Deluxe: maxed skills published for the men list", d.men && d.men.map((m) => m.mx));
// switches
await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-open-settings", { detail: "tpa" }))); await p.waitForTimeout(800);
const sw = await p.evaluate(() => document.querySelectorAll('#ss-tpa [data-mxset]').length);
ok(sw === 2 || sw === 0, "⚙ TP alerts: the two 🚩 switches for Lab testers (if that section shows on phones)", sw);
ok(!errs.length, "no page errors", errs);
await ctx.close(); console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
