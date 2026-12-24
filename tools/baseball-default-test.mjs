// ⚾ Baseball only is on to start (Dec 23), with one light nudge. Runs the kit on SmallBall's own demo game page
// (/training?demo, fetched once with curl, no account, no real game). usage: node tools/baseball-default-test.mjs [extension folder] [--pics=folder] [--private]
// Checks: on by default with the score on top, a pressed switch always wins, a picked SmallCast layout is kept, the nudge
// shows once, off the field, never for someone who used the switch or in Grumpy Mode; phone script too.
import { createRequire } from "module"; import { execFileSync } from "child_process";
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const require = createRequire(import.meta.url), root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
const args = process.argv.slice(2), priv = args.includes("--private"), pics = (args.find((a) => a.startsWith("--pics=")) || "").slice(7);
const ext = path.resolve(args.find((a) => !a.startsWith("--")) || path.join(root, "club-kit/extension"));
const C = path.join(os.tmpdir(), "sbx-easy-test"); fs.mkdirSync(C, { recursive: true });
const get = (u) => { const f = path.join(C, encodeURIComponent(u.slice(8)).slice(0, 180)); if (!fs.existsSync(f)) execFileSync("curl", ["-sf", "-m", "40", "-o", f, u]); return f; };
const html = fs.readFileSync(get("https://play.smallball.com/training?demo"), "utf8");
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (x === undefined || c ? "" : "  " + JSON.stringify(x))); if (!c) fail++; };
const BASE = { "sbx-grumpy-ad": "1", "sbx-tour-v1": "1", "sbx-watch-tour-v1": "1", "sbx-xmas-2026": "1", "sbx-seen-version": "9.9.9", "sbx-store-move": JSON.stringify({ snooze: Date.now() + 864e5 }) };
const state = () => { const v = (q) => { const e = document.querySelector(q); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden"; }, n = document.querySelector('[data-sbx-pk="bonly"]'), f = document.querySelector(".stage-wrap"), b = document.querySelector("#sbx-bonly-grp button");
  const r = n && n.getBoundingClientRect(), F = f && f.getBoundingClientRect();
  return { cls: document.documentElement.classList.contains("sbx-bonly"), board: v('.sb[aria-label="Scoreboard"]'), top: v("#sbx-bstop"), cast: v("#sbx-cast"), btn: b && b.getAttribute("aria-pressed"), said: localStorage.getItem("sbx-bonly"), nudge: n ? n.textContent : "", nid: n && n.className, spot: r && [r.left, r.top, r.right, r.bottom].map(Math.round), field: F && [F.left, F.top, F.right, F.bottom].map(Math.round) }; };
async function run(name, set, fn, o = {}) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckbo-"));
  const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: o.phone ? { width: 390, height: 844 } : { width: 1500, height: 950 }, ...(o.phone ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}), args: ["--headless=new", "--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", ...(o.phone ? [] : [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`])] });
  const errs = [];
  try {
    await ctx.route("**/*", (r) => { const u = r.request().url(); if (/^(data|blob|chrome-extension):/.test(u)) return r.continue(); const U = new URL(u);
      if (U.host !== "play.smallball.com") return r.fulfill({ status: 404, contentType: "application/json", body: "{}" });
      if (U.pathname === "/training") return r.fulfill({ contentType: "text/html", body: html });
      if (/\.(js|json|webp|png|jpg|woff2?|css|svg|mp3|ogg)$/.test(U.pathname)) { try { return r.fulfill({ path: get(U.origin + U.pathname) }); } catch (_) {} }
      return r.fulfill({ status: 404, contentType: "application/json", body: "{}" }); });
    const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
    await p.addInitScript((s) => { if (sessionStorage.getItem("__set")) return; sessionStorage.setItem("__set", "1"); localStorage.clear(); for (const k in s) localStorage.setItem(k, s[k]); }, { ...BASE, ...set });
    const go = async () => { await p.goto("https://play.smallball.com/training?demo&watch=" + (o.gid || 0), { waitUntil: "load" }); if (o.phone) await p.addScriptTag({ content: fs.readFileSync(path.join(root, "club-kit/phone/SmallBall-Club-Kit.user.js"), "utf8") }); await p.waitForSelector("#sbx-bonly-grp button", { timeout: 20000 }); };
    await go(); await p.waitForTimeout(2500);
    await fn({ p, go, st: () => p.evaluate(state), shot: async (n) => { if (pics) await p.screenshot({ path: path.join(pics, n + ".png") }); }, nudge: async (ms = 14000) => { try { await p.waitForSelector('[data-sbx-pk="bonly"]', { timeout: ms }); await p.waitForTimeout(900); return true; } catch (_) { return false; } } });
    ok(!errs.length, name + ": no page errors", errs);
  } catch (e) { ok(false, name + ": " + String(e.stack).slice(0, 400)); }
  await ctx.close();
}
const off = (s) => !s.spot || !s.field || s.spot[2] <= s.field[0] + 1 || s.spot[0] >= s.field[2] - 1 || s.spot[1] >= s.field[3] - 1 || s.spot[3] <= s.field[1] + (s.field[3] - s.field[1]) * .22;
const fresh = (tag, o) => run(tag, {}, async ({ p, go, st, shot, nudge }) => {
  let s = await st(); ok(s.cls && !s.board && s.top && s.btn === "true" && s.said === null, tag + ": on without a press, SmallBall's board hidden, box score on top", s);
  const lit = () => p.evaluate(() => { const b = document.querySelector("#sbx-bonly-grp button"), r = b.getBoundingClientRect(); return [b.classList.contains("sbx-bo-lit"), r.top, r.bottom, innerHeight]; }), P = tag.replace(/\W+/g, "-");
  if (o.phone) {   // no room off the field for a card: a line in the bar under the game
    await p.waitForSelector("#sbx-bo-line", { timeout: 14000 }); const g = await p.evaluate(() => [document.querySelector("#sbx-bo-line").getBoundingClientRect().top - document.querySelector(".stage-wrap").getBoundingClientRect().bottom, document.documentElement.scrollWidth - innerWidth]);
    ok(g[0] >= 0 && g[1] <= 0 && (await lit())[0], tag + ": the line sits under the field, switch lit", g); await shot(P + "-nudge"); await p.click("#sbx-bo-line button"); ok(!(await p.$("#sbx-bo-line")) && !(await lit())[0], tag + ": Got it closes it");
  } else {
    ok(await nudge(), tag + ": the nudge comes"); s = await st(); ok(/Baseball only is on/.test(s.nudge) && off(s), tag + ": says it's on, and keeps off the field", s); await shot(P + "-nudge");
    await p.evaluate(() => document.querySelector('[data-sbx-pk="bonly"] .sbx-lite-go').click()); await p.waitForTimeout(700); const l = await lit(); ok(l[0] && l[1] >= 0 && l[2] <= l[3], tag + ": Show me lights up the button, in view", l); await shot(P + "-show");
  }
  await go(); await p.waitForTimeout(2000); ok(!(await nudge(9000)) && !(await p.$("#sbx-bo-line")), tag + ": only once");
  await p.evaluate(() => document.querySelector("#sbx-bonly-grp button").click()); await p.waitForTimeout(1300); s = await st(); ok(!s.cls && s.board && !s.top && s.said === "0", tag + ": one press brings the scoreboard back", s);
  await go(); await p.waitForTimeout(2500); s = await st(); ok(!s.cls && s.board && s.btn === "false", tag + ": and it stays off next game", s); await shot(tag.replace(/\W+/g, "-") + "-off");
}, o);
const jobs = [
  () => fresh("computer", {}),
  () => run("said off", { "sbx-bonly": "0" }, async ({ st, nudge }) => { const s = await st(); ok(!s.cls && s.board, "said off: stays off", s); ok(!(await nudge(9000)), "said off: no nudge"); }),
  () => run("said on", { "sbx-bonly": "1", "sbx-watch-layouts": JSON.stringify({ _last: { mode: "cast" } }) }, async ({ p, st, nudge }) => { let s = await st(); ok(s.cls && !s.board, "said on: stays on", s); ok(!(await nudge(9000)), "said on: no nudge");
    await p.click("#sbx-wbar .wb-vw"); await p.click('#sbx-wview [data-wv="below"]'); await p.waitForTimeout(1300); s = await st(); ok(!s.cls && s.board && s.cast, "picking SmallCast Below brings SmallCast and the board back", s);
    await p.click('#sbx-wview [data-wv="wide"]'); await p.waitForTimeout(1300); s = await st(); ok(s.cls && !s.board && s.top, "back to Game Center: Baseball only again", s); }),
  () => run("own layout", { "sbx-watch-layouts": JSON.stringify({ _last: { mode: "cast" } }) }, async ({ p, st, shot, nudge }) => { let s = await st(); ok(!s.cls && s.board, "own SmallCast layout: kept", s); ok(await nudge(), "own layout: nudge comes"); s = await st(); ok(/Try Baseball only/.test(s.nudge) && off(s), "own layout: it offers to try", s); await shot("own-layout");
    await p.evaluate(() => document.querySelector('[data-sbx-pk="bonly"] .sbx-lite-go').click()); await p.waitForTimeout(1300); s = await st(); ok(s.cls && s.top && s.said === "1", "own layout: Turn it on works", s); }),
  () => run("grumpy", { "sbx-features": JSON.stringify({ grumpy: true }) }, async ({ st, nudge }) => { ok((await st()).cls, "grumpy: on"); ok(!(await nudge(9000)), "grumpy: no nudge"); }),
  () => run("no top score", { "sbx-bstop": "0" }, async ({ st }) => { const s = await st(); ok(!s.cls && s.board, "top box score off: SmallBall's board stays", s); }),
  () => run("tour", { "sbx-watch-tour-v1": "" }, async ({ p, nudge }) => { await p.waitForSelector("#sbx-line", { timeout: 9000 }); ok(/New around the game/.test(await p.textContent("#sbx-line")), "tour: one line offers it"); await p.click("#sbx-line .sbx-lite-go"); await p.waitForSelector("#sbx-wtour", { timeout: 3000 }); await p.click("#sbx-wtour [data-n]"); ok(/Baseball only/.test(await p.textContent("#sbx-wtour")), "tour: step 2 is about Baseball only"); ok(!(await nudge(5000)), "tour: nudge waits"); await p.click("#sbx-wtour [data-x]"); ok(await nudge(), "tour: then the nudge comes"); }),
];
if (priv) jobs.push(() => run("on air", {}, async ({ p, st }) => { await p.evaluate(() => document.documentElement.classList.add("sbx-onair")); await p.waitForTimeout(1500); ok(!(await st()).cls, "on air: the kit's default stays out, the desk decides"); }));
else jobs.push(() => fresh("phone", { phone: 1 }));
for (let i = 0; i < jobs.length; i += 3) await Promise.all(jobs.slice(i, i + 3).map((j) => j()));
console.log(fail ? fail + " FAILED" : "all ok"); process.exit(fail ? 1 : 0);
