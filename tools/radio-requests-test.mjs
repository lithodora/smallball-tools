// SmallBall Radio test for the 1.361 requests (issues #563, #396, #340, #973), on stand-in pages:
//   node tools/radio-requests-test.mjs [extension dir] [--shots dir]
// • the Enhanced voices' hardware check: an engine that never answers, or never opens, ends in a reason and a working
//   Check again (in a copy of the kit with the time limits cut to seconds); a graphics card that hangs falls back
// • the folded radio bar's size  • 📌 keep the radio in this tab, with several tabs  • fans' hot takes
import { createRequire } from "module"; const require = createRequire(import.meta.url);
import fs from "fs"; import os from "os"; import path from "path";
const PW = ["/opt/node-tools/node_modules/playwright", "/opt/node22/lib/node_modules/playwright", "/opt/npm-tools/node_modules/playwright-core", "playwright"].find((m) => { try { require.resolve(m); return true; } catch (_) { return false; } });
const { chromium } = require(PW);
const args = process.argv.slice(2), root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const oi = args.indexOf("--only"), only = oi >= 0 ? args[oi + 1] : "";   // --only pin|bar|check|takes|game
const si = args.indexOf("--shots"), shots = si >= 0 ? args[si + 1] : "", ext0 = path.resolve(args[0] && !args[0].startsWith("--") ? args[0] : root + "/club-kit/extension");
const exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((x) => fs.existsSync(x));
const fixture = fs.readFileSync(root + "/tools/radio-booth-fixture.html", "utf8");
const PAGE = "<!doctype html><html><head><title>SmallBall</title></head><body><h1>Stand-in page</h1><div id='sbx-set'><div data-sbx-radio></div></div></body></html>";
const fails = []; const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) fails.push(m); };
const TAKES = { takes: [{ id: "H1", t: "The bunt is the best play in SmallBall™ 🔥 <b>#facts</b> https://x.test/a", topic: "game", heat: 2, who: "Kaman" }, { id: "H2", t: "Every park needs a moat", topic: "parks", heat: 3, who: "a fan", reply: "I'd pay to see the grounds crew's faces." }] };
async function open(edit) {   // the kit in a fresh browser; edit(dir) changes a copy of it first
  let ext = ext0;
  if (edit) { ext = fs.mkdtempSync(path.join(os.tmpdir(), "rkit-")); fs.cpSync(ext0, ext, { recursive: true }); edit(ext); }
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "rreq-")), { executablePath: exe, headless: true, viewport: { width: 1200, height: 760 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
  ctx.errs = []; ctx.takeHits = 0;
  ctx.on("page", (p) => p.on("pageerror", (e) => ctx.errs.push(e.message)));
  await ctx.route("https://play.smallball.com/**", (r) => { const u = new URL(r.request().url()); if (u.pathname === "/training") return r.fulfill({ contentType: "text/html", body: fixture }); if (r.request().resourceType() !== "document") return r.fulfill({ contentType: "application/json", body: "{}" }); return r.fulfill({ contentType: "text/html", body: PAGE }); });
  await ctx.route("https://smallball-bot.bamafan425.workers.dev/**", (r) => { if (r.request().url().endsWith("/hottakes")) { ctx.takeHits++; return r.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(TAKES) }); } return r.abort(); });
  return ctx;
}
const sub = (f, a, b) => { const s = fs.readFileSync(f, "utf8"); if (!s.includes(a)) throw new Error("test is out of date: " + a); fs.writeFileSync(f, s.replace(a, b)); };
const go = async (ctx, url = "/") => { const p = await ctx.newPage(); await p.goto("https://play.smallball.com" + url); await p.waitForSelector("#sbx-radio", { state: "attached" }); await p.waitForTimeout(900); return p; };
const settings = (p) => p.evaluate(() => { if (!document.querySelector("#sbx-set [data-sbx-radio]")) { const d = document.createElement("div"); d.id = "sbx-set"; d.innerHTML = "<div data-sbx-radio></div>"; document.body.appendChild(d); } document.dispatchEvent(new CustomEvent("sbx-radio-settings")); return document.querySelector("#sbx-set [data-sbx-radio]").textContent; });
const act = (p, a, where = "#sbx-radio") => p.evaluate(([x, w]) => document.querySelector(`${w} [data-act="${x}"]`).click(), [a, where]);
const isOn = (p) => p.evaluate(() => document.documentElement.dataset.sbxRadioOn === "1");
const cap = (p) => p.evaluate(() => document.querySelector("#sbx-radio .rcap").textContent);
const until = async (f, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await new Promise((r) => setTimeout(r, 200)); } return false; };
const quick = (d) => { sub(d + "/radio.js", "K_CHECK_S = 45", "K_CHECK_S = 3"); sub(d + "/radio.js", "}, 30000);   // (it loaded", "}, 3000);   // (it loaded"); };

async function check() {
  for (const [name, edit, why] of [
    ["an engine that never answers the check", (d) => { quick(d); sub(d + "/kokoro/engine.js", 'if (m.t === "probe")', 'if (m.t === "probe" && !globalThis.__never) return; else if (m.t === "probe")'); }, /didn't answer within 3 seconds/],
    ["an engine that never opens", (d) => { quick(d); fs.writeFileSync(d + "/kokoro/engine.js", "// never says hello"); }, /engine didn't open/]]) {
    const ctx = await open(edit), p = await go(ctx); let t = await settings(p);
    ok(/Checking whether/.test(t), `${name}: starts out checking`);
    ok(await until(async () => why.test(await settings(p))), `${name}: the settings give the reason`);
    t = await settings(p); ok(/Check again/.test(t) && !/Checking whether|checking…/.test(t), `${name}: no more "Checking…", and there's a Check again`);
    ok(await until(() => p.evaluate(() => !document.querySelector('iframe[title="SmallBall Radio voice engine"]')), 2000), `${name}: the engine is closed`);
    await act(p, "kcheck", "#sbx-set"); await p.waitForTimeout(300);
    ok(/Checking whether/.test(await settings(p)) && await p.evaluate(() => !!document.querySelector('iframe[title="SmallBall Radio voice engine"]')), `${name}: Check again opens a new engine`);
    ok(await until(async () => why.test(await settings(p))), `${name}: and ends in the reason again`);
    ok(!ctx.errs.length, `${name}: no page errors ${ctx.errs.join(" | ")}`);
    await ctx.close();
  }
  // a graphics card that never answers: on to the processor (or a plain "can't run here"), not a dead end
  const ctx = await open((d) => { sub(d + "/kokoro/worker.js", "GPU_WAIT_S = 20", "GPU_WAIT_S = 2"); sub(d + "/kokoro/worker.js", "async function gpuProbe() {", "async function gpuProbe() { await new Promise(() => {});"); }), p = await go(ctx); await settings(p);
  ok(await until(async () => !/Checking whether/.test(await settings(p))), "a graphics card that hangs: the check finishes");
  const g = await p.evaluate(() => JSON.parse(localStorage.getItem("tk-radio-v1")).kgpu); ok(/didn't answer within 2 seconds/.test(g.why), `a graphics card that hangs: ${g.ok ? "uses the " + g.device : "says so"} (${g.why})`);
  await ctx.close();
  const c2 = await open(), q = await go(c2); await settings(q);
  ok(await until(async () => !!(await q.evaluate(() => JSON.parse(localStorage.getItem("tk-radio-v1") || "{}").kgpu))), "the kit as shipped: the check finishes");
  ok(!/Asst\. Trainer/.test(await settings(q)) && /Trainer's Assistant/.test(await settings(q)), "the help says Trainer's Assistant");
  await c2.close();
}
async function bar() {
  const ctx = await open(), p = await go(ctx); await p.evaluate(() => document.getElementById("sbx-radio-launch").click()); await act(p, "min");
  const w0 = await p.evaluate(() => { const r = document.getElementById("sbx-radio").getBoundingClientRect(), b = document.querySelector("#sbx-radio .pw").getBoundingClientRect(); return [r.width, r.height, b.width]; });
  ok(w0[0] <= 290 && w0[1] <= 32 && w0[2] === 22, `folded bar, off: ${w0.map(Math.round).join(" × ")} px button (was 420 wide, 28 px buttons)`);
  if (shots) await p.screenshot({ path: shots + "/bar-off.png", clip: { x: 0, y: 560, width: 460, height: 200 } });
  await act(p, "radio"); ok(await until(() => isOn(p)), "the folded bar turns the radio on"); await until(async () => (await cap(p)).length > 20);
  const w1 = await p.evaluate(() => { const o = document.getElementById("sbx-radio"), r = o.getBoundingClientRect(); return [r.width, r.height, o.scrollWidth <= o.clientWidth + 1]; });
  ok(w1[0] === 290 && w1[1] <= 32 && w1[2], `folded bar, on the air: ${Math.round(w1[0])} × ${Math.round(w1[1])}, nothing cut off`);
  if (shots) await p.screenshot({ path: shots + "/bar-on.png", clip: { x: 0, y: 560, width: 460, height: 200 } });
  await act(p, "max"); await act(p, "pin"); await p.waitForTimeout(200); if (shots) await p.locator("#sbx-radio").screenshot({ path: shots + "/panel-pinned.png" });
  const hd = await p.evaluate(() => { const h = document.querySelector("#sbx-radio .hd"); return h.scrollWidth <= h.clientWidth + 1 && h.getBoundingClientRect().height < 34; }); ok(hd, "the panel's title row fits with the 📌");
  ok(!ctx.errs.length, "no page errors " + ctx.errs.join(" | ")); await ctx.close();
}
async function pin() {
  const ctx = await open(), a = await go(ctx), rec = () => a.evaluate(() => localStorage.getItem("sbx-radio-pin"));
  ok(await a.evaluate(() => getComputedStyle(document.querySelector('#sbx-radio [data-act="pin"]')).display === "none"), "no 📌 while the radio is off");
  await act(a, "radio"); let b = await go(ctx); await act(b, "radio"); await b.waitForTimeout(400);
  ok(await isOn(b) && !(await isOn(a)), "not pinned: the radio moves to the tab that turns it on");
  await act(a, "radio"); await a.waitForTimeout(400); await act(a, "pin"); await b.waitForTimeout(400);
  ok(await isOn(a) && !(await isOn(b)) && !!(await rec()), "pinned in the first tab");
  await b.close(); b = await go(ctx); await b.mouse.click(600, 300); await b.waitForTimeout(700);
  ok(!(await isOn(b)) && await isOn(a), "a new tab doesn't bring the radio back at its first click");
  await act(b, "radio"); await b.waitForTimeout(400);
  ok(!(await isOn(b)) && await isOn(a) && /pinned to another tab/.test(await cap(b)), "turning it on by hand in another tab: told it's pinned, and it stays put");
  ok(/pinned to another tab/.test(await settings(b)), "the other tab's settings say so too");
  await a.evaluate(() => localStorage.removeItem("x")); await b.evaluate(() => localStorage.setItem("sbx-radio-tab", JSON.stringify({ id: "older-kit", at: Date.now() }))); await a.waitForTimeout(400);
  ok(await isOn(a), "the pinned tab ignores another tab's \"moved\" message");
  await a.goto("https://play.smallball.com/watch"); await a.waitForTimeout(1200);
  ok(await a.evaluate(() => document.querySelector('#sbx-radio [data-act="pin"]').getAttribute("aria-pressed") === "true"), "the pin follows the tab to its next page");
  await a.mouse.click(600, 300); ok(await until(() => isOn(a), 4000), "and the radio comes back there at the first click");
  // a duplicate of the tab (sessionStorage copied) isn't pinned
  const ss = await a.evaluate(() => sessionStorage.getItem("sbx-radio-pintab")), d = await ctx.newPage(); await d.addInitScript((v) => sessionStorage.setItem("sbx-radio-pintab", v), ss); await d.goto("https://play.smallball.com/"); await d.waitForTimeout(1200); await d.mouse.click(600, 300); await d.waitForTimeout(600);
  ok(!(await isOn(d)) && await isOn(a), "a duplicated tab doesn't take the pin"); await d.close();
  await act(b, "pintake"); await a.waitForTimeout(600);
  ok(await isOn(b) && !(await isOn(a)) && !(await a.evaluate(() => localStorage.getItem("sbx-radio-pin"))), "Play it here instead moves the radio and drops the pin");
  await act(b, "pin"); await b.waitForTimeout(200); await act(b, "radio"); await b.waitForTimeout(300); ok(!(await rec()), "turning the radio off drops the pin");
  await act(b, "radio"); await b.waitForTimeout(300); await act(b, "pin"); await b.waitForTimeout(200); await b.close({ runBeforeUnload: true }); await a.waitForTimeout(500);
  const v = JSON.parse((await rec()) || "null"); ok(!v || !!v.gone, "closing the pinned tab marks the pin gone");
  await a.evaluate(() => { const x = JSON.parse(localStorage.getItem("sbx-radio-pin") || "null"); if (x) { x.gone -= 21000; localStorage.setItem("sbx-radio-pin", JSON.stringify(x)); } }); await act(a, "radio"); await a.waitForTimeout(300); ok(await isOn(a), "20 seconds later another tab can have the radio");
  await a.evaluate(() => localStorage.setItem("sbx-radio-pin", JSON.stringify({ tab: "z", page: "z", at: Date.now() - 95000 }))); await act(a, "radio"); await a.waitForTimeout(200); await act(a, "radio"); await a.waitForTimeout(300); ok(await isOn(a), "a crashed tab's pin runs out");
  ok(!ctx.errs.length, "no page errors " + ctx.errs.join(" | ")); await ctx.close();
}
const listen = (p) => p.evaluate(() => { window.__dev = []; document.addEventListener("sbx-radio-test-out", (e) => window.__dev.push(JSON.parse(e.detail))); });
const heard = (p) => p.evaluate(() => window.__dev.filter((d) => d.kind === "heard" && d.ck === "take"));
const fast = (d) => { sub(d + "/radio.js", "now - NET.started > 60000 && now - NET.lastStory > C.gap * 2", "now - NET.started > 3000"); sub(d + "/radio.js", "now - TAKE.tried < 90000", "now - TAKE.tried < 3000"); };
async function takes() {
  const ctx = await open(fast); let p = await go(ctx); await p.evaluate(() => { localStorage.setItem("sbx-radio-dev", "1"); localStorage.setItem("tk-radio-v1", JSON.stringify({ air: "nonstop" })); }); await p.reload(); await p.waitForTimeout(1200);
  await p.waitForTimeout(5500); const h0 = ctx.takeHits; await listen(p); await act(p, "radio"); 
  ok(h0 === 0, "nothing is fetched while the radio is off");
  ok(await until(async () => (await heard(p)).length >= 3, 60000), "around the league: a take is read and answered");
  const a = await heard(p); console.log(a.map((x) => `      ${x.who === "p" ? "Mack" : "Dewey"}: ${x.text}`).join("\n"));
  ok(a[0].who === "p" && a[1].who === "p" && a[2].who === "c", "Mack opens and reads it, Dewey reacts");
  ok(a[1].text === "The bunt is the best play in SmallBall facts.", "no ™, emoji, tags or links read out");
  await p.waitForTimeout(12000); ok((await heard(p)).length === 3, "no second take straight after"); ok(ctx.takeHits === 1, "one fetch, not one per tick (" + ctx.takeHits + ")");
  // 21 minutes later: the other one, with Slip's reply; then none left for a day
  const later = () => p.evaluate(() => { const h = JSON.parse(localStorage.getItem("sbx-radio-hist-v1") || "{}"); for (const k in h) h[k][0] -= 21 * 60000; localStorage.setItem("sbx-radio-hist-v1", JSON.stringify(h)); });
  const again = async () => { await act(p, "radio"); await p.waitForTimeout(4500); await p.goto("about:blank"); p = p; await p.goto("https://play.smallball.com/robots"); await later(); await p.reload(); await p.waitForTimeout(1200); await listen(p); await act(p, "radio"); };
  await again(); ok(await until(async () => (await heard(p)).length >= 3, 60000), "21 minutes later: the next take");
  const b = await heard(p); console.log(b.map((x) => `      ${x.who === "p" ? "Mack" : "Dewey"}: ${x.text}`).join("\n")); ok(b[1] && b[1].text !== a[1].text && a.concat(b).some((x) => /grounds crew's faces/.test(x.text)), "not the same one, and Slip's own reply is used when there is one");
  await again(); await p.waitForTimeout(15000); ok((await heard(p)).length === 0, "both heard today: neither is read again");
  ok(!ctx.errs.length, "no page errors " + ctx.errs.join(" | ")); await ctx.close();
}
async function game() {
  // during a game: only at a break, and back to the ballpark after
  const c = await open(fast), q = await go(c, "/training?watch=1&seed=7&pace=2500&innings=2"); await q.evaluate(() => { localStorage.setItem("sbx-radio-dev", "1"); localStorage.setItem("tk-radio-v1", JSON.stringify({ air: "nonstop", quips: "some" })); }); await q.reload(); await q.waitForTimeout(1200); await listen(q); await act(q, "radio"); await q.waitForTimeout(500); await q.evaluate(() => window.__start());
  const got = await until(async () => (await heard(q)).length >= 4, 150000), t = await heard(q); console.log(t.map((x) => `      ${x.who === "p" ? "Mack" : "Dewey"}: ${x.text}`).join("\n"));
  ok(got && t[3].who === "p", "in a game: read at a half-inning break, then back to the ballpark"); ok(!c.errs.length, "no page errors " + c.errs.join(" | ")); await c.close();
}
await Promise.all([["hardware check", check], ["folded bar", bar], ["📌 pin", pin], ["🔥 hot takes", takes], ["🔥 in a game", game]].filter(([n]) => !only || n.includes(only)).map(([n, f]) => f().catch((e) => { fails.push(n + ": " + e.message); console.log("  ✗ " + n + ": " + e.stack); })));
console.log(fails.length ? `\n${fails.length} FAILED:\n  ` + fails.join("\n  ") : "\nall checks passed"); process.exit(fails.length ? 1 : 0);
