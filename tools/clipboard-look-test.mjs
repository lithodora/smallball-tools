// 📋 Assistant Trainer ClipBoard, final look pass (Dec 20 2026), in Chrome on stand-in pages (no SmallBall account):
//   no 🎨 button or Appearance sheet (looks live in ⚙ Club Kit settings, with Site colors, the ST guide format and the
//   Training log location), the Help handbook (contents in two columns, one chapter at a time, Previous · Contents ·
//   Next naming the real chapters, one Back link, nothing about your work changes), the six looks really differ (frame,
//   type, arrows, ± controls, ledger heads), font fallbacks (generic families only, and a wide Linux face), no sideways
//   overflow on a computer, a phone, or at 200% zoom, long club / player / role names, all twelve men reachable above
//   the footer, earlier-day changes still shown. Same man, plan and balls in all six screenshots.
//   node tools/clipboard-look-test.mjs [extension dir] [screenshot dir]
import { createRequire } from "module"; const require = createRequire(import.meta.url);
import fs from "fs"; import os from "os"; import path from "path";
const PW = ["/opt/node-tools/node_modules/playwright", "/opt/node22/lib/node_modules/playwright", "/opt/npm-tools/node_modules/playwright-core", "playwright"].find((m) => { try { require.resolve(m); return true; } catch (_) { return false; } });
const { chromium } = require(PW);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ext = path.resolve(process.argv[2] || root + "/club-kit/extension");
const shots = process.argv[3] || fs.mkdtempSync(path.join(os.tmpdir(), "cblook-"));
fs.mkdirSync(shots, { recursive: true });
const exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((x) => fs.existsSync(x));
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "cbl-")), { executablePath: exe, headless: true, channel: exe ? undefined : "chromium", viewport: { width: 1360, height: 900 }, deviceScaleFactor: 1,
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const LONG = "Lord Havelock Vetinari the Extraordinarily Long-Named Patrician";
const NAMES = ["1 Sam Vimes", "Fred Colon", "Nobby Nobbs (P)", "Carrot Ironfoundersson", "Angua von Uberwald", "Cheery Littlebottom", "Reg Shoe", "Detritus", "Dorfl", "Buggy Swires", "Visit-the-Infidel-with-Explanatory-Pamphlets", LONG];
const POS = ["P", "C", "SS", "1B", "2B", "3B", "LF", "CF", "RF", "", "", ""];
const MEN = NAMES.map((name, i) => ({ player_id: 11 + i, name, position: POS[i], slot: i < 9 ? i : 9, pitch_skill: i ? 20 + i * 3 : 80, catch_skill: 40, pass_power: 55, run_speed: 50, swing_skill: 30 + i, swing_power: 35, contact_odds: 33, tp: 90, mood: 70, overall: 3 }));
const TEAMNAME = "The Ankh-Morpork City Watch and Night Watch Combined Weekend League Squad";
const prof = (id, name, roster) => ({ id, name, mine: true, roster, field_pos: [0, 1, 2], team_tp_max: 400, server_time: new Date().toISOString(), last_trained_at: new Date(Date.now() - 864e5).toISOString() });
const clubPage = `<!doctype html><html><head><title>SmallBall</title><style>.nm{display:inline-block;padding:2px 8px;border-radius:999px;background:#222;color:#fff}.card{border:2px solid red}.chip{background:#000;color:#fff}button{font-family:"Comic Sans MS";letter-spacing:3px}</style></head><body><header><select id="who-team"><option value="77">${TEAMNAME}</option><option value="78">Unseen University</option></select></header>
<main><h1>${TEAMNAME}</h1><div class="th-btns"><a class="btn" href="/training?team=77">Training</a></div><table class="squad"><tbody></tbody></table></main></body></html>`;
await ctx.route("https://play.smallball.com/**", (r) => {
  const u = new URL(r.request().url());
  if (u.pathname === "/teams/77/profile") return r.fulfill({ contentType: "application/json", body: JSON.stringify(prof(77, TEAMNAME, MEN)) });
  if (u.pathname === "/teams/78/profile") return r.fulfill({ contentType: "application/json", body: JSON.stringify(prof(78, "Unseen University", MEN.slice(0, 2))) });
  if (u.pathname === "/" || u.pathname === "/index.html") return r.fulfill({ contentType: "text/html", body: clubPage });
  return r.fulfill({ contentType: "application/json", body: "{}" });
});
const S$ = (sel) => "#sbx-cb " + sel;
let pass = 0, fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); c ? pass++ : fail++; };
const p = await ctx.newPage(), errs = [];
p.on("pageerror", (e) => errs.push(e.message));
const today = new Date().toLocaleDateString("en-CA"), dow = new Date().getDay(), yday = new Date(Date.now() - 864e5).toLocaleDateString("en-CA");
// the same example everywhere: a saved plan "Keep me" on today's schedule, Sam Vimes with 8 balls (2 to deal)
const SAM = { power: 2, skill: 1, contY: 1, pen: 2, lane: 0, gun: 0, track: 2 };
const seed = (look) => p.evaluate(({ today, dow, SAM, look, yday, LONG }) => {
  localStorage.setItem("sbx-own-clubs", "[77,78]"); localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-seen-version", "9.9.9");
  localStorage.setItem("sbx-clipboard", JSON.stringify({ 77: { v: 2, plans: [{ id: "keep", name: "Keep me", def: { power: 3, skill: 3, contY: 3, pen: 0, lane: 0, gun: 0, track: 1 }, men: { 11: SAM }, at: 1 }], week: { [dow]: "keep" }, pick: null, drafts: {}, session: null, mig: 1, migSeen: 1 } }));
  localStorage.setItem("sbx-cb-roles", JSON.stringify({ v: 1, 77: [{ id: "rlong", name: "Infield and bullpen relief specialists for the weekend games", men: ["12", "13", "22"] }] }));
  localStorage.setItem("sbx-cb-look", look);
}, { today, dow, SAM, look, yday, LONG });
await p.goto("https://play.smallball.com/#/team/77");
await seed("smallball"); await p.reload();
await p.addStyleTag({ content: 'body > [id^="sbx-"]:not(#sbx-cb):not(#sbx-set):not(.sbx-modal){display:none!important}' });
await p.locator("main .th-btns [data-atplan]").waitFor({ timeout: 15000 });
const open = async () => { await p.evaluate(() => document.querySelector("main .th-btns [data-atplan]").click()); await p.waitForSelector(S$(".atc-top"), { timeout: 8000 }); await p.waitForSelector(S$(".atc-ball, .atc-nav"), { timeout: 8000 }); await p.waitForTimeout(250); };
const close = async () => { if (await p.locator(S$('[data-cb="close"]')).count()) await p.click(S$('[data-cb="close"]')); };
const reopen = async () => { await close(); await open(); };
const go = async (pid) => { await p.click(S$('[data-cb="menu"]')); await p.click(S$('.atc-menu [data-cbman="' + pid + '"]')); await p.waitForTimeout(120); };
const sheet = async (k) => { await p.click(S$('[data-cbsheet="' + k + '"]')); await p.waitForTimeout(150); };
const R = (fn, arg) => p.evaluate(({ src, arg }) => new Function("r", "arg", src)(document.getElementById("sbx-cb").shadowRoot, arg), { src: "return (" + fn.toString() + ")(r, arg)", arg });
const overflow = () => R((r) => { const pp = r.querySelector(".atc-paper"); const bad = [...r.querySelectorAll(".atc-ball")].filter((row) => { const b = row.getBoundingClientRect(); return [...row.children].some((c) => { const x = c.getBoundingClientRect(); return x.right > b.right + 1 || x.left < b.left - 1; }); }).length; return { sx: pp.scrollWidth - pp.clientWidth, bad }; });
const clipped = () => R((r) => { const h = r.querySelector("[data-cbpanel=help]"), c = r.querySelector(".atc-paper").getBoundingClientRect(), x = h && h.getBoundingClientRect(); return !x ? "missing" : x.right <= c.right + 1 && x.left >= c.left - 1 && x.top >= c.top - 1 && x.width >= 28 && x.height >= 24 ? "" : JSON.stringify(x); });
const LOOKS = ["smallball", "clean", "light", "dark", "score", "kit"];

// ── Appearance lives in Club Kit settings ──
await open();
ok(!(await p.locator(S$('[data-cbpanel="look"]')).count()) && !/🎨/.test(await p.locator(S$(".atc-top")).innerText()), "no 🎨 button and no Appearance sheet in the ClipBoard");
await close();
await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-open-settings", { detail: "clipboard" }))); await p.waitForTimeout(600);
const sel = await p.evaluate(() => [...document.querySelectorAll("#ss-clipboard [data-cbset]")].map((x) => x.dataset.cbset).join(","));
ok(sel === "look,tint,fmt,logloc", "⚙ settings → 📋 ClipBoard has the look, Use my Site colors, the ST guide format and the Training log location (" + sel + ")");
ok(await p.evaluate(() => document.querySelectorAll('#ss-clipboard [data-cbset="look"] option').length === 6), "…with all six looks");
await p.selectOption('#ss-clipboard [data-cbset="look"]', "score"); await p.selectOption('#ss-clipboard [data-cbset="logloc"]', "team"); await p.selectOption('#ss-clipboard [data-cbset="fmt"]', "pct");
ok(await p.evaluate(() => localStorage.getItem("sbx-cb-look") === "score" && localStorage.getItem("sbx-cb-logloc") === "team" && localStorage.getItem("sbx-cb-stfmt") === "pct"), "settings save to the same keys as before (sbx-cb-look, sbx-cb-logloc, sbx-cb-stfmt)");
await p.selectOption('#ss-clipboard [data-cbset="logloc"]', "both"); await p.selectOption('#ss-clipboard [data-cbset="fmt"]', "compact");
await p.evaluate(() => document.querySelector("#sbx-set [data-close]").click()); await p.waitForTimeout(300);
await open();
ok(await p.evaluate(() => document.getElementById("sbx-cb").getAttribute("data-look")) === "score", "the ClipBoard opens in the look picked in settings");
await close();

// ── The six looks: same man, same plan, same balls ──
const sig = {};
for (const k of LOOKS) {
  await p.evaluate((k) => localStorage.setItem("sbx-cb-look", k), k); await open();
  if (k === "smallball") ok((await p.locator(S$(".atc-name")).innerText()).startsWith("1 Sam Vimes") && /Keep me/.test(await p.locator(S$("[data-cbplan] option:checked")).innerText()) && /2 to deal/.test(await p.locator(S$(".atc-left")).innerText()), "the example: Sam Vimes, Keep me, 2 balls to deal");
  const o = await overflow(), c = await clipped();
  ok(o.sx <= 1 && !o.bad && !c, k + ": nothing spills sideways, every station row holds its controls, the ? button is whole" + (c ? " " + c : "") + (o.sx > 1 ? " (paper " + o.sx + "px too wide)" : ""));
  sig[k] = await R((r) => { const g = (s) => getComputedStyle(r.querySelector(s)); const n = g(".atc-name"), a = g(".atc-arr"), m = g(".atc-pm.atc-plus"), cl = getComputedStyle(r.querySelector(".atc-clip"), "::before");
    return [n.fontFamily.split(",")[0], n.fontStyle, a.borderRadius, a.width, m.borderRadius, m.backgroundColor, g(".atc-clamp").display, g(".atc-bhead").display, g(".atc-bhead").backgroundColor, cl.content, g(".atc-tabs button[aria-selected=true]").backgroundColor, g(".atc-ball").borderTopWidth + g(".atc-ball").borderRadius, g(".atc-paper").backgroundColor].join("|"); });
  const fams = await R((r) => [".atc-name", ".atc-stn", "p", ".atc-go", ".atc-ball em.atc-num"].map((s) => getComputedStyle(r.querySelector(s)).fontFamily));
  ok(fams.every((f) => /(sans-serif|serif|monospace|system-ui)\s*$/.test(f)), k + ": every font stack ends in a generic family");
  await p.locator(S$(".atc-clip")).screenshot({ path: path.join(shots, "cb-look-" + k + ".png") });
  await close();
}
const vals = Object.values(sig);
const SHAPE = [0, 1, 2, 3, 4, 6, 7, 9, 11], dif = (a, b) => SHAPE.filter((q) => sig[a].split("|")[q] !== sig[b].split("|")[q]).length, weak = [];
LOOKS.forEach((a, i) => LOOKS.forEach((b, j) => { if (i < j && !(a === "light" && b === "dark") && dif(a, b) < 2) weak.push(a + "/" + b + "=" + dif(a, b)); }));
ok(new Set(vals).size === 6 && !weak.length, "the six looks differ in shape, not only colour (every pair but the Modern twins differs in 2+ of: heading face and style, arrow shape and size, ± shape, the clip, column heads, frame title, row frame)" + (weak.length ? " — too close: " + weak.join(", ") : ""));
ok(sig.light.split("|").slice(0, 5).join() === sig.dark.split("|").slice(0, 5).join(), "Modern Light and Modern Dark are counterparts (same shapes and type)");
ok(sig.kit !== sig.dark && sig.kit.split("|")[9] !== sig.dark.split("|")[9] && sig.kit.split("|")[10] !== sig.dark.split("|")[10], "Club Kit Classic is not Modern Dark (its own banner and gold pill tabs)");
await open(); const css = await R((r) => r.querySelector("style").textContent); await close();
ok(!/@font-face|@import|url\(\s*['"]?https?:/i.test(css), "no web fonts and nothing downloaded");

// ── Font fallback: generic families only, then a wide Linux face ──
for (const [nm, f] of [["generic families only", ["sans-serif", "sans-serif", "serif", "monospace"]], ["a wide fallback face (DejaVu Sans)", ["'DejaVu Sans'", "'DejaVu Sans'", "'DejaVu Sans'", "'DejaVu Sans Mono'"]]]) {
  let bad = [];
  for (const k of LOOKS) {
    await p.evaluate((k) => localStorage.setItem("sbx-cb-look", k), k); await open();
    await p.evaluate((f) => { const h = document.getElementById("sbx-cb"); h.style.setProperty("--fdisp", f[0]); h.style.setProperty("--fbody", f[1]); h.style.setProperty("--fhand", f[1]); h.style.setProperty("--fmono", f[3]); }, f);
    for (const [w, h] of [[1360, 900], [390, 760]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(80); const o = await overflow(); if (o.sx > 1 || o.bad) bad.push(k + "@" + w); }
    await p.setViewportSize({ width: 1360, height: 900 }); await close();
  }
  ok(!bad.length, "font fallback, " + nm + ": no overflow in any look, computer or phone" + (bad.length ? " (" + bad.join(", ") + ")" : ""));
}

// ── Phone, 200% zoom, long names, all twelve men, earlier-day changes ──
await p.evaluate(() => { const c = JSON.parse(localStorage.getItem("sbx-clipboard")); c[77].stale = { keep: { id: "keep", name: "Keep me", def: { power: 10, skill: 0, contY: 0, pen: 0, lane: 0, gun: 0, track: 0 }, men: {}, day: "2026-12-01" } }; localStorage.setItem("sbx-clipboard", JSON.stringify(c)); });
for (const k of LOOKS) {
  await p.evaluate((k) => localStorage.setItem("sbx-cb-look", k), k);
  const bad = [];
  for (const [w, h, nm] of [[390, 760, "phone"], [680, 450, "200% zoom"], [1360, 900, "computer"]]) {
    await p.setViewportSize({ width: w, height: h }); await open(); await go(String(11 + NAMES.indexOf(LONG)));
    const o = await overflow(); if (o.sx > 1 || o.bad) bad.push(nm + " sideways");
    const t = await R((r) => { const f = r.querySelector(".atc-foot").getBoundingClientRect(), pp = r.querySelector(".atc-paper").getBoundingClientRect(), pm = [...r.querySelectorAll(".atc-pm")].map((b) => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height)); return { foot: f.height / pp.height, pm: Math.min(...pm), stale: !!r.querySelector(".atc-top .atc-note") && /Bring them back/.test(r.querySelector(".atc-top").innerText) }; });
    if (t.foot > 0.45) bad.push(nm + " footer covers " + Math.round(t.foot * 100) + "%");
    if (t.pm < 24) bad.push(nm + " ± only " + t.pm + "px");
    if (!t.stale) bad.push(nm + " no earlier-day note");
    // the whole team: the twelfth man can be scrolled into view above the footer
    const last = await R((r) => { const rows = r.querySelectorAll(".atc-ov tr[data-cbman]"), L = rows[rows.length - 1]; const pp = r.querySelector(".atc-paper"); pp.scrollTop = pp.scrollHeight; return rows.length; });
    await p.waitForTimeout(60);
    const vis = await R((r) => { const rows = r.querySelectorAll(".atc-ov tr[data-cbman]"), L = rows[rows.length - 1].getBoundingClientRect(), f = r.querySelector(".atc-foot").getBoundingClientRect(); return L.bottom <= f.top + 1 && L.height > 0; });
    if (last !== 12 || !vis) bad.push(nm + " twelfth man hidden (" + last + " rows) " + JSON.stringify(await R((r) => { const rows = r.querySelectorAll(".atc-ov tr[data-cbman]"), L = rows[rows.length - 1].getBoundingClientRect(), f = r.querySelector(".atc-foot").getBoundingClientRect(), pp = r.querySelector(".atc-paper"); return [L.top, L.bottom, f.top, f.bottom, pp.scrollTop, pp.scrollHeight, pp.clientHeight]; })));
    for (const s of ["week", "rec", "res"]) { if (await p.locator(S$('[data-cbsheet="' + s + '"]')).count()) { await sheet(s); const o2 = await overflow(); if (o2.sx > 1) bad.push(nm + " " + s + " sideways " + o2.sx); } }
    await sheet("plan");
    if (k === "smallball" && w === 390) await p.screenshot({ path: path.join(shots, "cb-phone.png") });
    await close();
  }
  ok(!bad.length, k + ": phone, 200% zoom and computer: no sideways overflow on any sheet with a long club, player and role name; ± at least 24px; footer under 45% of the page; all twelve men reachable above it; earlier-day changes shown" + (bad.length ? " — " + bad.join("; ") : ""));
}
await p.setViewportSize({ width: 1360, height: 900 });
await p.evaluate(() => { const c = JSON.parse(localStorage.getItem("sbx-clipboard")); delete c[77].stale; localStorage.setItem("sbx-clipboard", JSON.stringify(c)); localStorage.setItem("sbx-cb-look", "smallball"); });

// ── The handbook ──
await open();
await p.click(S$('[data-cbi="lane"]')); await p.waitForTimeout(100);   // an unsaved change, kept through Help
await p.selectOption(S$("[data-cbscope]"), "r:rlong"); await p.waitForTimeout(100);
const snap = async () => JSON.stringify([await p.evaluate(() => localStorage.getItem("sbx-clipboard")), await p.locator(S$(".atc-name")).innerText(), await p.locator(S$("[data-cbplan]")).inputValue(), await p.locator(S$("[data-cbscope]")).inputValue(), await p.locator(S$(".atc-balls")).allInnerTexts()]);
const before = await snap();
ok(/Unsaved changes/.test(await p.locator(S$(".atc-top")).innerText()), "(an unsaved change and a role picked in Apply to before opening Help)");
await p.click(S$('[data-cbpanel="help"]')); await p.waitForTimeout(150);
const toc = await R((r) => ({ n: r.querySelectorAll(".atc-hb-item").length, svg: r.querySelectorAll(".atc-hb-item svg.atc-bi").length, cols: r.querySelectorAll(".atc-hb-col").length, x: [...r.querySelectorAll(".atc-hb-col")].map((c) => Math.round(c.getBoundingClientRect().left)), back: [...r.querySelectorAll(".atc-back [data-cbpanel]")].map((b) => b.textContent), backs: r.querySelectorAll('[data-cbpanel=""]').length, h: Math.min(...[...r.querySelectorAll(".atc-hb-item")].map((b) => b.getBoundingClientRect().height)), online: !!r.querySelector('a[href*="clipboard.html"]') }));
ok(toc.n === 27 && toc.svg === 27, "contents: 15 topics and 12 walkthroughs, each with the kit's baseball as its bullet (an SVG, not an emoji)");
ok(toc.cols === 2 && toc.x[0] !== toc.x[1], "contents: Topics and How do I… side by side on a computer");
ok(toc.back.length === 1 && toc.back[0] === "← Back to Training Plan" && toc.backs === 1 && toc.h >= 40 && toc.online, "one ← Back to Training Plan under the header, whole-row targets (" + toc.h + "px), the online guide linked");
await p.locator(S$(".atc-paper")).evaluate((e) => (e.scrollTop = 9999));
await p.locator(S$('[data-cbhelp="roles"] span')).click({ position: { x: 2, y: 2 } }); await p.waitForTimeout(150);
const ch = await R((r) => ({ toc: r.querySelectorAll(".atc-hb-item").length, t: r.querySelector(".atc-hb-ch h2").textContent, top: r.querySelector(".atc-paper").scrollTop, prev: (r.querySelector(".atc-hb-prev") || {}).innerText, next: (r.querySelector(".atc-hb-next") || {}).innerText, mid: (r.querySelector(".atc-hb-toc-b") || {}).innerText, w: r.querySelector(".atc-hb-ch").getBoundingClientRect().width / r.querySelector(".atc-paper").clientWidth, backs: r.querySelectorAll('[data-cbpanel=""]').length }));
ok(ch.toc === 0 && ch.t === "Roles" && ch.top === 0, "a chapter replaces the contents and opens at its beginning (scrolled to the top)");
ok(/Baseball allocations/.test(ch.prev) && /Pitcher designation/.test(ch.next) && /Table of contents/.test(ch.mid), "Previous · Contents · Next name the real chapters (← Baseball allocations · Table of contents · Pitcher designation →)");
ok(ch.w > 0.85 && ch.backs === 1, "the chapter uses the full width; the Back link isn't repeated at the bottom");
await p.screenshot({ path: path.join(shots, "cb-help-chapter.png") });
await p.click(S$(".atc-hb-next")); await p.waitForTimeout(120);
ok((await p.locator(S$(".atc-hb-ch h2")).textContent()) === "Pitcher designation", "Next goes to the next chapter");
await p.click(S$(".atc-hb-prev")); await p.click(S$(".atc-hb-prev")); await p.waitForTimeout(120);
await p.click(S$(".atc-hb-prev")); await p.waitForTimeout(120);
ok((await p.locator(S$(".atc-hb-ch h2")).textContent()) === "Getting started" && !(await p.locator(S$("button.atc-hb-prev")).count()), "the first chapter has no Previous");
await p.click(S$(".atc-hb-toc-b")); await p.waitForTimeout(120);
ok((await p.locator(S$(".atc-hb-item")).count()) === 27, "Contents goes back to the table of contents");
await p.click(S$('[data-cbhelp="w-look"]')); await p.waitForTimeout(120);
ok(!(await p.locator(S$("button.atc-hb-next")).count()) && /Club Kit settings/.test(await p.locator(S$(".atc-hb-ch")).innerText()), "the last chapter has no Next (and tells you looks are in Club Kit settings)");
await p.click(S$(".atc-hb-toc-b")); await p.waitForTimeout(100);
await p.screenshot({ path: path.join(shots, "cb-help-contents.png") });
await p.setViewportSize({ width: 390, height: 760 }); await p.waitForTimeout(100);
const mob = await R((r) => ({ x: [...r.querySelectorAll(".atc-hb-col")].map((c) => Math.round(c.getBoundingClientRect().left)), sx: r.querySelector(".atc-paper").scrollWidth - r.querySelector(".atc-paper").clientWidth }));
ok(mob.x[0] === mob.x[1] && mob.sx <= 1, "on a phone the two lists stack");
await p.click(S$('[data-cbhelp="pitcher"]')); await p.waitForTimeout(120);
const pg = await R((r) => [".atc-hb-prev", ".atc-hb-next", ".atc-hb-toc-b"].map((s) => { const e = r.querySelector(s); return e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().right <= r.querySelector(".atc-paper").getBoundingClientRect().right + 1; }));
ok(pg.every(Boolean), "on a phone the chapter buttons reflow; chapter names aren't cut off");
await p.screenshot({ path: path.join(shots, "cb-help-phone.png") });
await p.setViewportSize({ width: 1360, height: 900 });
await p.click(S$('.atc-back [data-cbpanel=""]')); await p.waitForTimeout(150);
ok((await snap()) === before && (await p.locator(S$(".atc-ball")).count()) === 7, "back on Training Plan: same club, man, plan, unsaved change, balls and Apply to as before Help");
await close();

ok(!errs.length, "no page errors" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
console.log(`\n${pass} passed, ${fail} failed` + (process.argv[3] ? "" : "  (screenshots: " + shots + ")"));
await ctx.close(); process.exit(fail ? 1 : 0);
