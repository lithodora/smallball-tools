// 🔔 TP alerts check: the Club Kit on a stand-in trainer page; the test plays the trainer helper's TP numbers.
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
import fs from "fs"; import os from "os"; import path from "path";
const ext = process.argv[2], shot = process.argv[3] || "", vw = +(process.argv[4] || 1300), vh = +(process.argv[5] || 900);
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "cktpa-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: vw, height: vh }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall Training</title></head><body style="margin:0;background:#1b2230;color:#e5e7eb">
<header class="top" style="height:50px"><select id="who-team"><option value="101">Sliders</option></select></header>
<div id="pr-bar" style="height:40px">bar</div><script>window.__tp={};window.smallballPractice={active:true,field:{men:[{pid:1,name:"Joe Smith"},{pid:2,name:"Al Jones"},{pid:3,name:"Bo Brown"}]},link:{cards:{has:()=>true},fitLeft:(id)=>window.__tp[id],fitMax:()=>100,queue(){}},step(){}};</script><div class="stage-wrap"><div id="stage" style="margin:0 auto;width:${Math.min(820, vw - 20)}px;height:${Math.round(Math.min(820, vw - 20) * 0.68)}px;background:#2f6b2f"></div></div></body></html>`;
await ctx.route("**/*", async (r) => { const u = new URL(r.request().url()); if (u.host !== "play.smallball.com") return r.abort();
  if (/^\/(teams|games|season|training\/)/.test(u.pathname)) return r.fulfill({ contentType: "application/json", body: "{}" });
  return r.fulfill({ contentType: "text/html", body: PAGE }); });
const bot = [];   // 🔋 TP filling: a stand-in for SB Alerts (the bot's /league/web)
await ctx.route("https://smallball-bot.bamafan425.workers.dev/**", async (r) => { const H = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type", "access-control-allow-methods": "POST, OPTIONS" };
  if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: H });
  const b = JSON.parse(r.request().postData() || "{}"); bot.push(b);
  const v = { ok: true, email: b.email, clubs: ["101", "102"], on: true, prefs: { 102: { t: 0 } }, push: "mdcft", noMail: "", tpAt: b.do === "tp" ? Number(b.t) : 60 };
  return r.fulfill({ contentType: "application/json", headers: H, body: JSON.stringify(b.city === "alerts:" ? v : { ok: false }) }); });
const errs = []; const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/"); await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-onetab", "0"); });
await p.goto("https://play.smallball.com/training?team=101"); await p.waitForTimeout(3000);
const setTp = (o) => p.evaluate((o) => { window.__tp = o; }, o);
const box = () => p.evaluate(() => [...document.querySelectorAll("#sbx-tpa .sbx-tpa-i b")].map((b) => b.textContent));
await setTp({ 1: 30, 2: 12, 3: 2 }); await p.waitForTimeout(1200);
ok((await box()).length === 0, "no alert on the first reading", await box());
await setTp({ 1: 24, 2: 9, 3: 0 }); await p.waitForTimeout(1200);
let b = await box(); ok(b.some((t) => /Smith is at 25% TP/.test(t)) && b.some((t) => /Jones is at 10% TP/.test(t)) && b.some((t) => /Brown is out of TP/.test(t)), "25% / 10% / empty fire", b);
await setTp({ 1: 23, 2: 8, 3: 0 }); await p.waitForTimeout(1200);
ok((await box()).length <= 3, "no repeats", await box());
const ov = await p.evaluate(() => { const a = document.getElementById("sbx-tpa").getBoundingClientRect(), f = document.getElementById("stage").getBoundingClientRect(); return !(a.right <= f.left || a.left >= f.right || a.bottom <= f.top || a.top >= f.bottom); });
ok(!ov, "heads-up box is off the field");
await p.evaluate(() => document.querySelectorAll("#sbx-tpa .sbx-tpa-i").forEach((e) => e.remove()));
await setTp({ 1: 0, 2: 0, 3: 0 }); await p.waitForTimeout(1200);
b = await box(); ok(b.some((t) => /Everyone is out of TP/.test(t)), "club empty fires", b);
ok(await p.evaluate(() => !!document.querySelector("#sbx-tpa [data-tpa=fin]")), "club empty has Finish");
await setTp({ 1: 40, 2: 40, 3: 40 }); await p.waitForTimeout(800); await setTp({ 1: 24, 2: 40, 3: 40 }); await p.waitForTimeout(1200);
b = await box(); ok(b.filter((t) => /Smith is at 25%/.test(t)).length >= 1, "refilled man alerts again", b);
await p.evaluate(() => localStorage.setItem("sbx-tpal", JSON.stringify({ lv: [50, 0, 0], who: "man" })));
await p.evaluate(() => document.querySelectorAll("#sbx-tpa .sbx-tpa-i").forEach((e) => e.remove()));
await setTp({ 1: 24, 2: 60, 3: 40 }); await p.waitForTimeout(1200); await setTp({ 1: 24, 2: 45, 3: 40 }); await p.waitForTimeout(1200);
b = await box(); ok(b.some((t) => /Jones is at 50% TP/.test(t)) && !b.some((t) => /25%|10%/.test(t)), "custom level 50% works", b);
if (shot) { await p.evaluate(() => localStorage.removeItem("sbx-tpal")); await setTp({ 1: 30, 2: 12, 3: 2 }); await p.waitForTimeout(700); await setTp({ 1: 24, 2: 9, 3: 0 }); await p.waitForTimeout(1200); await p.screenshot({ path: shot }); }
// 🧝 Deluxe Trainer: the same alerts from DT's men (data-sbx-dt-men)
await p.evaluate(() => { document.querySelectorAll("#sbx-tpa .sbx-tpa-i").forEach((e) => e.remove()); localStorage.removeItem("sbx-tpal");
  const dt = document.createElement("div"); dt.id = "dt"; dt.style.cssText = "position:fixed;left:0;right:0;top:120px;height:300px"; dt.innerHTML = "<canvas width=600 height=300 style='display:block;margin:0 auto'></canvas>"; document.body.appendChild(dt);
  window.__dtp = { 7: 60, 8: 30 }; window.__sbDt = { teamId: 101, men: [{ pid: 7, name: "Cy Young" }, { pid: 8, name: "Ty Cobb" }], active: 0, srv: { card: () => ({}), fitLeft: (id) => window.__dtp[id], fitMax: () => 100 } };
  document.documentElement.classList.add("dt-open"); });
await p.waitForTimeout(1500);
await p.evaluate(() => { window.__dtp = { 7: 22, 8: 0 }; }); await p.waitForTimeout(1500);
b = await box(); ok(b.some((t) => /Young is at 25% TP/.test(t)) && b.some((t) => /Cobb is out of TP/.test(t)), "Deluxe Trainer alerts fire", b);
// settings section
await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-open-settings", { detail: "tpa" }))); await p.waitForTimeout(800);
const sec = await p.evaluate(() => { const s = document.getElementById("ss-tpa"); return s ? s.querySelectorAll("select,input").length : 0; });
ok(sec >= 10, "⚙ TP alerts section has its controls", sec);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-settings.png") });
ok(await p.evaluate(() => /Sign in to SB Alerts/.test((document.getElementById("sbx-tpf") || {}).textContent || "")), "🔋 TP filling asks to sign in to SB Alerts when not signed in");
await p.evaluate(() => { localStorage.setItem("sbx-al", JSON.stringify({ e: "test@example.com", k: "kkk" })); document.dispatchEvent(new CustomEvent("sbx-open-settings", { detail: "tpa" })); }); await p.waitForTimeout(1500);
const tf = await p.evaluate(() => { const r = document.getElementById("sbx-tpf"), s = r && r.querySelector("[data-tpf]"); return { v: s ? s.value : "", t: r ? r.textContent : "" }; });
ok(tf.v === "60" && /#101/.test(tf.t) && !/#102/.test(tf.t) && /phone/.test(tf.t) && /email/.test(tf.t), "🔋 TP filling shows SB Alerts' level, clubs and how", tf);
ok(bot.some((b) => b.do === "me" && b.email === "test@example.com" && b.k === "kkk"), "🔋 TP filling read SB Alerts with the sign-in");
await p.selectOption("#sbx-tpf [data-tpf]", "75"); await p.waitForTimeout(1200);
const sv = bot.filter((b) => b.do === "tp");
ok(sv.length === 1 && sv[0].t === "75" && !("prefs" in sv[0]) && !("emailOn" in sv[0]), "🔋 TP filling saves only the level (do:'tp')", sv);
ok(await p.evaluate(() => (document.querySelector("#sbx-tpf [data-tpf]") || {}).value) === "75", "🔋 TP filling shows the saved level");
if (shot) { await p.evaluate(() => document.getElementById("sbx-tpf").scrollIntoView({ block: "center" })); await p.waitForTimeout(400); await p.screenshot({ path: shot.replace(/\.png$/, "-filling.png") }); }
ok(!errs.length, "no page errors", errs);
await ctx.close(); console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
