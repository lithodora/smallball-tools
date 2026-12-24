// 📋 Assistant Trainer ClipBoard, Phase 2 (Dec 19 2026), in Chrome on stand-in pages (no SmallBall account needed):
//   roles (built-in Pitchers = the kit's pitcher tags; your own roles), Apply to (him / everyone / a role, with counts
//   before men lose their balls), configurable presets (change, Restore, your own, delete with schedule references),
//   labels and date-scoped working plans (yesterday's unsaved work never stands in for today), per-club AutoTrain, the
//   six looks (screenshots + text contrast), Help (never changes the man, the plan or your edits), the Standard
//   Trainer guide on the Trainer Board (four formats, follows ClipBoard edits), Backup (roles, presets, looks and the
//   training log included; a newer log on the device is never replaced by an older one) and two clubs side by side.
//   node tools/clipboard-phase2-test.mjs [extension dir] [screenshot dir]
import { createRequire } from "module"; const require = createRequire(import.meta.url);
import fs from "fs"; import os from "os"; import path from "path";
const PW = ["/opt/node-tools/node_modules/playwright", "/opt/node22/lib/node_modules/playwright", "/opt/npm-tools/node_modules/playwright-core", "playwright"].find((m) => { try { require.resolve(m); return true; } catch (_) { return false; } });
const { chromium } = require(PW);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ext = path.resolve(process.argv[2] || root + "/club-kit/extension");
const shots = process.argv[3] || os.tmpdir();
const exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((x) => fs.existsSync(x));
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "cb2-")), { executablePath: exe, headless: true, channel: exe ? undefined : "chromium", viewport: { width: 1360, height: 900 }, deviceScaleFactor: 1,
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const MEN = [
  { player_id: 11, name: "1 Sam Vimes", position: "P", slot: 0, pitch_skill: 80, catch_skill: 40, pass_power: 55, run_speed: 50, swing_skill: 30, swing_power: 35, contact_odds: 33, tp: 90, mood: 70, overall: 3 },
  { player_id: 12, name: "Fred Colon", position: "C", slot: 1, pitch_skill: 20, catch_skill: 70, pass_power: 60, run_speed: 30, swing_skill: 50, swing_power: 55, contact_odds: 45, tp: 80, mood: 60, overall: 3 },
  { player_id: 13, name: "Nobby Nobbs (P)", position: "SS", slot: 2, pitch_skill: 25, catch_skill: 30, pass_power: 65, run_speed: 75, swing_skill: 40, swing_power: 20, contact_odds: 60, tp: 100, mood: 50, overall: 2 },
  { player_id: 14, name: "Carrot Ironfoundersson", position: "", slot: 9, pitch_skill: 30, catch_skill: 35, pass_power: 70, run_speed: 60, swing_skill: 66, swing_power: 90, contact_odds: 50, tp: 100, mood: 80, overall: 4 },
];
const MEN2 = [{ player_id: 21, name: "Ridcully", position: "P", slot: 0, pitch_skill: 60, catch_skill: 40, pass_power: 50, run_speed: 30, swing_skill: 30, swing_power: 30, contact_odds: 30, tp: 100, mood: 70, overall: 3 }];
const prof = (id, name, roster) => ({ id, name, mine: true, roster, field_pos: [0, 1, 2], team_tp_max: 400, server_time: new Date().toISOString(), last_trained_at: new Date(Date.now() - 864e5).toISOString() });
const clubPage = `<!doctype html><html><head><title>SmallBall</title></head><body><header><select id="who-team"><option value="77">Ankh-Morpork City Watch -AM-</option></select></header>
<main><h1>Ankh-Morpork City Watch</h1><div class="th-btns"><a class="btn" href="/training?team=77">Training</a></div><table class="squad"><tbody></tbody></table></main></body></html>`;
const trainerPage = `<!doctype html><html><head><title>Training</title></head><body><select id="who-team"><option value="77">Ankh-Morpork City Watch -AM-</option></select>
<div class="main"><div class="stage-wrap"><canvas id="stage" width="760" height="420"></canvas></div></div></body></html>`;
await ctx.route("https://play.smallball.com/**", (r) => {
  const u = new URL(r.request().url());
  if (u.pathname === "/teams/77/profile") return r.fulfill({ contentType: "application/json", body: JSON.stringify(prof(77, "Ankh-Morpork City Watch", MEN)) });
  if (u.pathname === "/teams/78/profile") return r.fulfill({ contentType: "application/json", body: JSON.stringify(prof(78, "Unseen University", MEN2)) });
  if (u.pathname === "/training") return r.fulfill({ contentType: "text/html", body: trainerPage });
  if (u.pathname === "/" || u.pathname === "/index.html") return r.fulfill({ contentType: "text/html", body: clubPage });
  return r.fulfill({ contentType: "application/json", body: "{}" });
});
const S$ = (sel) => "#sbx-cb " + sel;
let pass = 0, fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); c ? pass++ : fail++; };
const p = await ctx.newPage(), errs = [];
p.on("pageerror", (e) => errs.push(e.message));
const today = new Date().toLocaleDateString("en-CA"), dow = new Date().getDay(), yday = new Date(Date.now() - 864e5).toLocaleDateString("en-CA");
await p.goto("https://play.smallball.com/#/team/77");
await p.evaluate(() => { localStorage.setItem("sbx-own-clubs", "[77,78]"); localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-seen-version", "9.9.9"); localStorage.setItem("sbx-trainplan", JSON.stringify({ 77: { 13: { note: "Quick feet" } } })); });
await p.reload();
const hidePop = (pg) => pg.addStyleTag({ content: 'body > [id^="sbx-"]:not(#sbx-cb):not(#sbx-cbdt):not(#sbx-set):not(.sbx-modal):not([id^="sbx-tb"]){display:none!important}' });
await p.locator("main .th-btns [data-atplan]").waitFor({ timeout: 15000 }); await hidePop(p);
const open = async (pg = p) => { await pg.evaluate(() => { let a = document.getElementById("t-open"); if (!a) { a = document.createElement("a"); a.dataset.atplan = "77"; a.id = "t-open"; document.body.appendChild(a); } document.querySelector("main .th-btns [data-atplan]") ? document.querySelector("main .th-btns [data-atplan]").click() : a.click(); }); await pg.waitForSelector(S$(".atc-top"), { timeout: 8000 }); await pg.waitForTimeout(900); };
const close = async (pg = p) => { if (await pg.locator(S$('[data-cb="close"]')).count()) await pg.click(S$('[data-cb="close"]')); };
const reopen = async () => { await close(); await open(); };
const cb = (t = "77") => p.evaluate((t) => JSON.parse(localStorage.getItem("sbx-clipboard") || "{}")[t], t);
const txt = () => p.evaluate(() => { const h = document.getElementById("sbx-cb"); return h && h.shadowRoot ? h.shadowRoot.querySelector(".atc-shade").innerText : ""; });
const who = () => p.locator(S$(".atc-name")).first().innerText();
const go = async (pid) => { await p.click(S$('[data-cb="menu"]')); await p.click(S$('.atc-menu [data-cbman="' + pid + '"]')); await p.waitForTimeout(120); };
const sheet = async (k) => { await p.click(S$('[data-cbsheet="' + k + '"]')); await p.waitForTimeout(120); };
const pre = async (k) => { await p.selectOption(S$("[data-cbpreset]"), k); await p.waitForTimeout(150); };
const scope = async (v) => { await p.selectOption(S$("[data-cbscope]"), v); await p.waitForTimeout(120); };
const panel = async (k) => { await p.click(S$('[data-cbpanel="' + k + '"]')); await p.waitForTimeout(150); };
const dr = async (id = "_") => (await cb()).drafts[id];
const LS = (k) => p.evaluate((k) => JSON.parse(localStorage.getItem(k) || "null"), k);

await open();
ok(/Blank sheet/.test(await txt()) && (await p.locator(S$("[data-cbplan] option[value=_]")).innerText()) === "Blank sheet", "a fresh day: the label says Blank sheet");

// ── Pitchers: the built-in role is the kit's pitcher tag ──
await sheet("rec"); await go("13");
ok(/✓ Pitchers/.test(await txt()), "Pitchers: a (P) name counts (Nobby Nobbs (P))");
await go("11");
ok(/\+ Pitchers/.test(await txt()), "…a man with position P but no tag isn't a pitcher by himself (same rule as the P chip)");
await p.click(S$('[data-cbrole="pitcher"]')); await p.waitForTimeout(120);
ok((await LS("sbx-ptag"))["77"]["11"] === 1 && /✓ Pitchers/.test(await txt()), "tagging him from Player Record writes the kit's pitcher tag (sbx-ptag = 1)");
await go("13"); await p.click(S$('[data-cbrole="pitcher"]')); await p.waitForTimeout(120);
ok((await LS("sbx-ptag"))["77"]["13"] === 0 && /\+ Pitchers/.test(await txt()), "untagging a (P) man stores 0, which beats his name (manual exclusion kept)");
await p.click(S$('[data-cbrole="pitcher"]')); await p.waitForTimeout(120);
ok((await LS("sbx-ptag"))["77"]["13"] === 1, "…and tagging him again stores 1");

// ── Your own roles ──
await panel("roles");
ok(/⚾ Pitchers/.test(await txt()) && /2 players/.test(await txt()), "Roles panel: Pitchers is listed, built in, with its 2 men");
await p.fill(S$("[data-cbrnew]"), "Bullpen"); await p.click(S$('[data-cb="rnew"]')); await p.waitForTimeout(150);
let roles = (await LS("sbx-cb-roles"))["77"]; const rid = roles[0].id;
ok(roles.length === 1 && roles[0].name === "Bullpen" && /^r/.test(rid) && !roles[0].men.length, "a new role is stored per club with a stable id (sbx-cb-roles)");
for (const pid of ["12", "14"]) { await p.selectOption(S$('[data-cbradd="' + rid + '"]'), pid); await p.waitForTimeout(120); }
await p.fill(S$('[data-cbrname="' + rid + '"]'), "Pen"); await p.locator(S$('[data-cbrname="' + rid + '"]')).press("Tab"); await p.waitForTimeout(150);
roles = (await LS("sbx-cb-roles"))["77"];
ok(roles[0].id === rid && roles[0].name === "Pen" && roles[0].men.join() === "12,14", "renaming keeps the id and the men");
await p.fill(S$("[data-cbrnew]"), "Everybody"); await p.click(S$('[data-cb="rnew"]')); await p.waitForTimeout(150);
const rAll = (await LS("sbx-cb-roles"))["77"][1].id;
for (const pid of ["11", "12", "13", "14"]) { await p.selectOption(S$('[data-cbradd="' + rAll + '"]'), pid); await p.waitForTimeout(100); }
ok((await LS("sbx-cb-roles"))["77"][1].men.length === 4, "a man can be in several roles, and a role can hold the whole roster");
await panel("");
ok(/Player Record/i.test(await txt()) && /roles/i.test(await txt()) && (await who()).includes("Nobby"), "← Back returns to the same sheet and the same man (" + (await who()) + ")");

// ── Apply to: him / everyone / a role ──
await sheet("plan"); await go("11"); await pre("hit"); await p.click(S$('[data-cb="giveall"]')); await p.waitForTimeout(150);
let D = await dr(); ok(D.def && D.def.power === 3 && !Object.keys(D.men).length, "Give everyone (scope him) still makes the team's balls");
const lab = [await txt(), await p.locator(S$("[data-cbplan] option[value=_]")).innerText()];
ok(/Unsaved plan/.test(lab[0]) && lab[1].trim().startsWith("Unsaved plan"), "[" + lab[1] + "] " + "an unnamed sheet with balls is labelled Unsaved plan");
await scope("r:" + rid);
ok(/Give Pen these balls/.test(await txt()) && /Clear Pen/.test(await txt()), "with Apply to Pen, the buttons say Pen");
await pre("speed");
ok(/Pen \(2 players\): Speed day/.test(await txt()) && /2 men's balls get replaced/.test(await txt()), "a role preset asks first, with the counts");
await p.click(S$('[data-cb="askno"]')); await p.waitForTimeout(120);
D = await dr(); ok(!D.men["12"], "Cancel changes nobody");
await pre("speed"); await p.click(S$('[data-cb="askyes"]')); await p.waitForTimeout(150);
D = await dr(); ok(D.men["12"].track === 6 && D.men["14"].track === 6 && !D.men["11"] && !D.men["13"] && D.def.power === 3, "Apply: Pen's men get Speed day as their own; the team's balls and the others stay");
await scope("r:" + rAll); await pre("def"); await p.click(S$('[data-cb="askyes"]')); await p.waitForTimeout(150);
D = await dr(); ok(D.def.power === 3 && ["11", "12", "13", "14"].every((x) => D.men[x] && D.men[x].gun === 4), "a role holding everyone does NOT reset the team default (each man gets his own)");
await scope("r:pitcher"); await go("11"); await p.click(S$('[data-cbi="pen"]')); await p.waitForTimeout(100);
await p.click(S$('[data-cb="giveall"]')); await p.waitForTimeout(120); if (await p.locator(S$('[data-cb="askyes"]')).count()) await p.click(S$('[data-cb="askyes"]')); await p.waitForTimeout(150);
D = await dr(); ok(D.men["13"].pen === D.men["11"].pen && D.men["13"].pen > 0 && D.men["12"].gun === 4, "Give Pitchers these balls copies his balls to the pitchers only");
await scope("r:" + rid); await p.click(S$('[data-cb="zero"]')); await p.waitForTimeout(120); if (await p.locator(S$('[data-cb="askyes"]')).count()) await p.click(S$('[data-cb="askyes"]')); await p.waitForTimeout(150);
D = await dr(); ok(Object.values(D.men["12"]).every((v) => v === 0) && Object.values(D.men["14"]).every((v) => v === 0) && /0 on 0 baseballs|2 on 0 baseballs/.test(await txt()), "Clear Pen: 0 baseballs for Pen's men (shown apart from Not set)");
await go("12"); await p.click(S$('[data-cbi="power"]')); await p.waitForTimeout(120);
D = await dr(); ok(D.men["12"].power === 1 && D.men["14"].power === 0, "− and + still change only the man on screen (last operation wins)");
ok(/Roles/.test(await txt()) && (await p.locator(S$(".atc-ov .atc-rc")).count()) >= 6, "Whole team shows each man's roles");
await scope("me");

// ── Configurable presets ──
await pre("@edit");
ok(/Training presets/i.test(await txt()) && /Every club on this device/i.test(await txt()), "⚙ Edit presets… opens the presets panel");
await p.click(S$('[data-cbped="hit"]')); await p.click(S$('[data-cbpe="inc|power"]')); await p.waitForTimeout(150);
let PC = await LS("sbx-cb-presets"); ok(PC.edit.hit.power === 4 && /\(changed\)/.test(await txt()), "changing Hitting day stores an edit (device-wide) and marks it changed");
ok(!/data-cbped="weak"/.test(await p.evaluate(() => document.getElementById("sbx-cb").shadowRoot.innerHTML)) && /can't be changed/.test(await txt()), "Fix weak spots can't be changed");
await p.click(S$('[data-cbprest="hit"]')); await p.waitForTimeout(150);
PC = await LS("sbx-cb-presets"); ok(!PC.edit.hit, "Restore puts the built-in back");

await p.click(S$('[data-cbpanel=""]')); await go("14"); await p.click(S$('[data-cbi="track"]')); await p.click(S$('[data-cbi="track"]')); await p.click(S$('[data-cbi="power"]')); await pre("@edit");
await p.fill(S$("[data-cbpnew]"), "Power + Run"); await p.click(S$('[data-cb="pnew"]')); await p.waitForTimeout(150);
PC = await LS("sbx-cb-presets"); const uk = PC.custom[0] && PC.custom[0].k;
ok(PC.custom.length === 1 && /^u/.test(uk) && PC.custom[0].S.track === 2 && PC.custom[0].S.power === 1, "a new preset is made from the man's balls");
await p.click(S$('[data-cbpanel=""]')); await p.waitForTimeout(100);
ok(await p.locator(S$('[data-cbpreset] option[value="' + uk + '"]')).count() === 1, "…and is in the Preset list");
// a saved plan never changes when a preset does
await sheet("week"); await p.selectOption(S$('[data-cbday="' + dow + '"]'), "preset:" + uk); await p.selectOption(S$('[data-cbday="' + ((dow + 1) % 7) + '"]'), "preset:" + uk); await p.waitForTimeout(120);
await sheet("plan"); await p.click(S$('[data-cb="saveas"]')); await p.fill(S$("[data-cbsaveas]"), "Keep me"); await p.click(S$('[data-cb="saveasok"]')); await p.waitForTimeout(150);
let C = await cb(); const km = C.plans.find((x) => x.name === "Keep me"), kmJ = JSON.stringify(km);
await pre("@edit"); await p.click(S$('[data-cbped="def"]')); await p.click(S$('[data-cbpe="inc|track"]')); await p.waitForTimeout(120);
C = await cb(); ok(JSON.stringify(C.plans.find((x) => x.name === "Keep me")) === kmJ, "a saved team plan keeps its balls when a preset changes");
await p.click(S$('[data-cbpdel="' + uk + '"]')); await p.waitForTimeout(120);
ok(/It's on the Weekly Schedule: Ankh-Morpork City Watch/.test(await txt()), "deleting your preset names the schedule days that use it");
await p.click(S$('[data-cbpdelyes="' + uk + '"]')); await p.waitForTimeout(150);
C = await cb(); PC = await LS("sbx-cb-presets");
ok(!PC.custom.length && !Object.values(C.week).includes("preset:" + uk), "…and after Yes, the preset is gone and those days have no plan");
await p.click(S$('[data-cbpanel=""]')); await p.waitForTimeout(100);

// ── Date-scoped working plans ──
await p.evaluate((y) => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); const C = a[77]; C.pick = null; C.week = {}; C.drafts = { _: { id: "_", name: "Blank sheet", def: { pen: 0, gun: 0, lane: 0, track: 10, skill: 0, power: 0, contY: 0 }, men: {}, day: y } }; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); }, yday);
await reopen();
C = await cb(); ok(/Blank sheet/.test(await txt()) && !C.drafts._ && C.stale && C.stale._ && /You have an unsaved plan from/.test(await txt()), "yesterday's unsaved sheet doesn't come back by itself today; it's kept and offered");
await p.click(S$('[data-cb="stalerest"]')); await p.waitForTimeout(150);
C = await cb(); ok(C.drafts._ && C.drafts._.day === today && !(C.stale || {})._ && /Unsaved plan/.test(await txt()), "Bring them back makes it today's unsaved plan");
const sp = (await cb()).plans.find((x) => x.name === "Keep me");
await p.evaluate(([y, id, d]) => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); const C = a[77]; C.week[d] = id; C.pick = null; C.drafts = {}; C.drafts[id] = Object.assign(JSON.parse(JSON.stringify(C.plans.find((x) => x.id === id))), { def: { pen: 10, gun: 0, lane: 0, track: 0, skill: 0, power: 0, contY: 0 }, men: {}, day: y }); localStorage.setItem("sbx-clipboard", JSON.stringify(a)); }, [yday, sp.id, dow]);
await reopen(); await go("11");
C = await cb(); ok((await p.locator(S$("[data-cbplan]")).inputValue()) === sp.id && !/Unsaved changes/.test(await txt()) && /Today uses the saved plan/.test(await txt()) && C.stale[sp.id], "a saved plan's unsaved changes from yesterday: today uses the saved plan; the changes are offered, not lost");
await p.click(S$('[data-cb="staledrop"]')); await p.waitForTimeout(120); C = await cb(); ok(!(C.stale || {})[sp.id], "Drop them removes them");

// ── Per-club AutoTrain ──
await p.evaluate(() => localStorage.setItem("sbx-cb-autotrain", "1")); await reopen();
ok((await p.locator(S$(".atc-auto")).getAttribute("aria-pressed")) === "true", "a club never set follows the old device-wide AutoTrain switch");
await p.click(S$('[data-cb="auto"]')); await p.waitForTimeout(120);
C = await cb(); ok(C.auto === false && (await p.evaluate(() => localStorage.getItem("sbx-cb-autotrain"))) === "1", "AutoTrain is saved per club (the old switch is left alone)");
ok(/reads? them back/.test(await txt()) || /Opens this club's trainer/.test(await txt()), "the field line says what it does (set and read back; not training)");

// ── Help ──
const before = JSON.stringify(await cb()), man = await who(), plan0 = await p.locator(S$("[data-cbplan]")).inputValue();
await panel("help");
const H = await p.evaluate(() => [...document.getElementById("sbx-cb").shadowRoot.querySelectorAll("[data-cbhelp]")].map((b) => b.textContent));
ok(H.length === 27 && H.includes("Roles") && H.includes("Pitcher designation") && H.includes("Backup and your data"), "Help: 15 topics and 12 walkthroughs (" + H.length + ")");
await p.click(S$('[data-cbhelp="roles"]')); await p.waitForTimeout(120);
ok(/Apply to/.test(await txt()) && /never change your lineup/.test(await txt()), "a topic opens in place");
await p.click(S$('.atc-hb-next')); await p.waitForTimeout(100);
await p.click(S$('.atc-back [data-cbpanel=""]')); await p.waitForTimeout(120);
ok(JSON.stringify(await cb()) === before && (await who()) === man && (await p.locator(S$("[data-cbplan]")).inputValue()) === plan0 && !!(await p.locator(S$(".atc-ball")).count()), "opening and closing Help changes nothing: same man, same plan, same data");

// ── Six looks ──
const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const f = (u) => { u /= 255; return u <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4); }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
await go("11");
for (const k of ["smallball", "clean", "light", "dark", "score", "kit"]) {
  await p.evaluate((k) => localStorage.setItem("sbx-cb-look", k), k); await reopen(); await go("11");
  const c = await p.evaluate(() => { const r = document.getElementById("sbx-cb").shadowRoot, pp = getComputedStyle(r.querySelector(".atc-paper")), g = (s) => getComputedStyle(r.querySelector(s));
    return { look: document.getElementById("sbx-cb").getAttribute("data-look"), paper: pp.backgroundColor, ink: g(".atc-stn").color, sub: g(".atc-stn small").color, link: g(".atc-lnk").color, head: g("h2").color, blue: g(".atc-btn.atc-blue").backgroundColor, onblue: g(".atc-btn.atc-blue").color }; });
  const r1 = ratio(c.ink, c.paper), r2 = ratio(c.sub, c.paper), r3 = ratio(c.link, c.paper), r4 = ratio(c.onblue, c.blue);
  ok(c.look === k && r1 >= 7 && r2 >= 4.5 && r3 >= 4.5 && r4 >= 4.5, "look " + k + ": text " + r1.toFixed(1) + ":1, small text " + r2.toFixed(1) + ", links " + r3.toFixed(1) + ", button text " + r4.toFixed(1));
  await p.screenshot({ path: path.join(shots, "cb-look-" + k + ".png") });
}
ok(!(await p.locator(S$('[data-cbpanel="look"]')).count()) && !(await p.locator(S$("[data-cblook]")).count()), "the ClipBoard has no 🎨 button or Appearance sheet (looks are in Club Kit settings)");
await p.evaluate(() => localStorage.setItem("sbx-palette", JSON.stringify({ preset: "harbor" }))); await reopen();
ok(await p.evaluate(() => document.getElementById("sbx-cb").style.getPropertyValue("--site-d") === "#66c6c6"), "Site colors: Harbor's accent is picked up on a dark look");
await p.evaluate(() => { localStorage.setItem("sbx-cb-look", "light"); }); await reopen();
ok(await p.evaluate(() => getComputedStyle(document.getElementById("sbx-cb").shadowRoot.querySelector(".atc-lnk")).color) === "rgb(36, 87, 214)", "…but not on Modern Light, where that light accent wouldn't read (contrast kept)");
await p.evaluate(() => { localStorage.setItem("sbx-cb-look", "smallball"); localStorage.removeItem("sbx-palette"); }); await reopen();
ok(await p.evaluate(() => { const r = document.getElementById("sbx-cb").shadowRoot; return getComputedStyle(r.querySelector(".atc-name")).color === "rgb(210, 35, 42)"; }), "back on the SmallBall look, nothing of the other looks leaks in (his name is SmallBall red)");
await panel("roles"); ok(await p.evaluate(() => getComputedStyle(document.getElementById("sbx-cb").shadowRoot.querySelector(".atc-title")).color === "rgb(210, 35, 42)"), "…panel titles too"); await panel("");
// roles UI screenshot
await sheet("rec"); await go("12"); await p.screenshot({ path: path.join(shots, "cb-roles-record.png") });
await sheet("plan"); await scope("r:" + rid); await pre("hit"); await p.waitForTimeout(100); await p.screenshot({ path: path.join(shots, "cb-roles-apply.png") });
if (await p.locator(S$('[data-cb="askno"]')).count()) await p.click(S$('[data-cb="askno"]'));
await scope("me"); await panel("roles"); await p.screenshot({ path: path.join(shots, "cb-roles-panel.png") }); await panel("");

// ── Two clubs: roles per club, presets for all ──
const club = async (t) => { await p.evaluate((t) => { const a = document.createElement("a"); a.dataset.atplan = t; document.body.appendChild(a); a.click(); a.remove(); }, t); await p.waitForTimeout(1500); };
await club("78");
ok(/Ridcully/.test(await txt()), "the club picker switches to the other club");
await sheet("rec"); ok(!/Pen|Everybody/.test(await txt()) && /Pitchers/.test(await txt()), "the other club has its own roles (only the built-in Pitchers)");
await sheet("plan"); ok(await p.locator(S$('[data-cbpreset] option[value="def"]')).count() === 1, "…and the same preset library");
await club("77");
await close();

// ── Backup: roles, presets, looks, the training log ──
await p.evaluate(() => localStorage.setItem("sbx-tplog-v1", JSON.stringify({ 77: { sessions: [{ at: 5000, spent: { 11: 9 } }] } })));
await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-open-settings", { detail: "kit" }))); await p.waitForTimeout(600);
ok(await p.locator("#ss-clipboard").count() === 1 && /Trainer’s Assistant ClipBoard/.test(await p.locator("#ss-clipboard").innerText()), "⚙ settings has a 📋 ClipBoard section (look, Site colors accent, ST guide format)");
await p.evaluate(() => document.querySelector('#sbx-set [data-t="backup"]').click()); await p.waitForTimeout(400);
await p.waitForSelector("#sbx-modal [data-cp]:not([disabled])", { state: "attached" });
const [dl] = await Promise.all([p.waitForEvent("download"), p.evaluate(() => document.querySelector("#sbx-modal [data-dl]").click())]), code = fs.readFileSync(await dl.path(), "utf8");
const bk = JSON.parse(Buffer.from(code.slice(8), "base64").toString("utf8"));
ok(["sbx-clipboard", "sbx-cb-roles", "sbx-cb-presets", "sbx-cb-look", "sbx-ptag", "sbx-trainplan", "sbx-tplog-v1"].every((k) => k in bk.ls), "Backup carries plans, roles, presets, the look, pitcher tags, notes and the training log");
await p.evaluate(() => localStorage.setItem("sbx-tplog-v1", JSON.stringify({ 77: { sessions: [{ at: 5000 }, { at: 9000, spent: { 11: 4 } }] } })));
await p.evaluate((c) => { document.querySelector("[data-in]").value = c; document.querySelector("[data-rs]").click(); }, code); await p.waitForTimeout(200); await p.evaluate(() => document.querySelector("[data-rs]").click()); await p.waitForTimeout(400);
const tl = await LS("sbx-tplog-v1");
ok(tl && tl["77"].sessions.length === 2 && tl["77"].sessions[1].at === 9000, "Restore keeps the device's newer training log (never swaps it for an older one)");
await p.waitForTimeout(800);

// ── Standard Trainer guide on the Trainer Board ──
{
  const q = await ctx.newPage(); q.on("pageerror", (e) => errs.push(e.message));
  await q.goto("https://play.smallball.com/#/team/77");
  await q.evaluate((d) => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); a[77].week = {}; a[77].week[d] = "preset:hit"; a[77].pick = null; a[77].drafts = {}; a[77].session = null; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); localStorage.removeItem("sbx-cb-stfmt"); }, dow);
  await q.goto("https://play.smallball.com/training?team=77"); await q.waitForTimeout(3500);
  await q.evaluate(() => { document.documentElement.dataset.sbxFocus = "13"; }); await q.waitForTimeout(3000);
  const g = () => q.evaluate(() => { const e = document.querySelector("#sbx-tb .sbx-cbg"); return e ? e.textContent : ""; });
  let G = await g();
  ok(/⚾ Power 3, Skill 3, Contact 3, Running 1/.test(G) && /Hitting day/.test(G) && /not taken to the field/.test(G), "Trainer Board: the man's card shows today's balls, compact (" + G + ")");
  for (const [f, re] of [["balls", /Power ⚾⚾⚾/], ["pct", /Bat Power 30%, Bat Skill 30%, Bat Contact 30%, Running 10%/], ["tp", /Bat Power ≈ 30 TP.*\(of 100 TP (at the start|now)\)/], ["compact", /⚾ Power 3/]]) {
    await q.click("#sbx-tb .sbx-cbg [data-tb=cbfmt]"); await q.waitForTimeout(1500); G = await g();
    ok(re.test(G) && (await q.evaluate(() => localStorage.getItem("sbx-cb-stfmt"))) === f, "tapping the guide switches to " + f + " (" + G + ")");
  }
  await q.locator("#sbx-tb").screenshot({ path: path.join(shots, "cb-st-guide.png") });
  // edits on the ClipBoard show up right away
  // written from the club page tab, like a ClipBoard open in another tab (the trainer hears it through storage events)
  await p.evaluate(() => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); a[77].drafts["preset:hit"] = { id: "preset:hit", name: "Hitting day", def: { pen: 0, gun: 0, lane: 0, track: 10, skill: 0, power: 0, contY: 0 }, men: {}, day: new Date().toLocaleDateString("en-CA") }; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); });
  await q.waitForTimeout(3500); G = await g();
  ok(/Running 10/.test(G) && /unsaved changes/.test(G), "an unsaved change on the ClipBoard reaches the guide (" + G + ")");
  await p.evaluate(() => { const a = JSON.parse(localStorage.getItem("sbx-clipboard")); a[77].pick = { id: "_", day: new Date().toLocaleDateString("en-CA"), at: Date.now() }; a[77].drafts = {}; localStorage.setItem("sbx-clipboard", JSON.stringify(a)); });
  await q.waitForTimeout(3500); G = await g();
  ok(/No training plan today/.test(G), "a blank sheet: the guide says No training plan today (" + G + ")");
  ok(!(await q.evaluate(() => /🔒/.test(document.body.innerText))), "Lab skill locks stay out of sight on a computer (they're phone-only and Lab-only)");
  await q.close();
}
ok(!errs.length, "no page errors" + (errs.length ? ": " + [...new Set(errs)].join(" | ") : ""));
await ctx.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
