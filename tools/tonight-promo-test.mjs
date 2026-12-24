// 🌙 SmallBall Tonight promo check: loads the Club Kit on a stand-in SmallBall page and checks the one-time video card
// (the wide cut on the computer), its clip reminder and links, that it stays off /training, shows once, then comes back:
// the light ball-toss line at most once a day, and never the video again (Dec 22).
// usage: node tools/tonight-promo-test.mjs [shot.png]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.join(root, "club-kit/extension"), shot = process.argv[2] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "cktnp-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1400, height: 900 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body style="background:#e5e7eb"><nav><a href="/">Home</a></nav><main><h1>SmallBall</h1></main></body></html>`;
await ctx.route("**/*", async (r) => {
  const u = r.request().url(), m = u.match(/smallball-tools\/tonight\/promo\/([\w.-]+)$/);
  if (m) { const f = path.join(root, "docs/tonight/promo", m[1]); if (fs.existsSync(f)) return r.fulfill({ contentType: /mp4$/.test(f) ? "video/mp4" : "image/jpeg", body: fs.readFileSync(f) }); }
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "text/html", body: PAGE });
  return r.abort();
});
const errs = [];
const card = (p) => p.evaluate(() => { const e = document.getElementById("sbx-tnpromo"); if (!e) return null; const v = e.querySelector("video");
  const vis = (q) => { const x = e.querySelector(q); return !!(x && x.getClientRects().length); };
  return { txt: e.textContent, src: v.currentSrc || (v.querySelector("source") || {}).src, muted: v.muted, sub: e.querySelector("[data-sub]").href, tw: e.querySelector("[data-tw]").href, r: e.getBoundingClientRect().toJSON(), t: v.currentTime, vid: vis("video"), info: vis("[data-s2]"), snd: vis("[data-snd]") }; });
let p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/training"); await p.evaluate(() => { localStorage.setItem("sbx-starvote", "simple"); localStorage.setItem("sbx-cards-tease", "1"); localStorage.setItem("sbx-dt-sale", "1"); localStorage.setItem("sbx-ease", JSON.stringify({ from: "", n: 9, last: Date.now() })); localStorage.setItem("sbx-ease", JSON.stringify({ from: "", n: 9, last: Date.now() })); localStorage.setItem("sbx-cards-party", "1"); localStorage.setItem("sbx-store-move", JSON.stringify({ never: true })); localStorage.setItem("sbx-xmas-2026", "1"); localStorage.setItem("sbx-tour-v1", "1"); });   // the first-run tour goes first; the promo waits for it
await p.reload(); await p.waitForTimeout(6500);
ok(!(await card(p)), "not on /training (the game player)");
await p.evaluate(() => localStorage.setItem("sbx-seen-version", "1.330.0"));   // an update is waiting: What's new would open
await p.goto("https://play.smallball.com/"); await p.waitForTimeout(1500);
ok(!(await card(p)), "waits a few seconds after the page opens");
await p.waitForTimeout(5000); let c = await card(p);
ok(!(await p.$("#sbx-modal")), "no What's new window: the promo goes instead");
ok(c && c.vid && c.snd && !c.info, "screen 1: just the video with 🔊 Tap for sound", c && [c.vid, c.snd, c.info]);
ok(c && /tonight-open-wide\.mp4$/.test(c.src) && c.muted, "computer: the wide video, starting muted", c && c.src);
ok(c && c.r.left >= 0 && c.r.bottom <= 900 && c.r.width > 300 && c.r.height < 420, "small, in the bottom corner, on screen", c && c.r);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-1.png") });
await p.evaluate(() => document.querySelector("#sbx-tnpromo [data-snd]").click()); c = await card(p);
ok(c && !c.muted && !c.snd, "🔊 tap turns the sound on", c && [c.muted, c.snd]);
await p.evaluate(() => document.querySelector("#sbx-tnpromo video").dispatchEvent(new Event("ended"))); c = await card(p);
ok(c && !c.vid && c.info, "when the video ends: screen 2 with the clip info", c && [c.vid, c.info]);
ok(c && /Send in your clips/.test(c.txt) && /📼 Clip/.test(c.txt) && /Make a video/.test(c.txt) && /Viewers. pick/.test(c.txt) && /kinks/.test(c.txt), "screen 2: how to clip + the plan", c && c.txt.slice(0, 80));
ok(c && c.sub === "https://smallball.club/tonight/submit/" && /twitch\.tv\/SmallBallSportsNetwork/.test(c.tw), "links: send a clip + Twitch", c && [c.sub, c.tw]);
ok(c && c.r.top >= 0 && c.r.bottom <= 900, "screen 2 fits on screen", c && c.r);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-2.png") });
await p.evaluate(() => document.querySelector("#sbx-tnpromo [data-again]").click()); c = await card(p);
ok(c && c.vid && !c.info && !c.muted, "↺ Watch again goes back to the video with sound", c && [c.vid, c.info, c.muted]);
await p.evaluate(() => document.querySelector("#sbx-tnpromo [data-skip]").click()); c = await card(p);
ok(c && !c.vid && c.info, "Skip › jumps to the clip info", c && [c.vid, c.info]);
await p.evaluate(() => document.querySelector("#sbx-tnpromo [data-x]").click()); ok(!(await card(p)), "✕ closes it");
await p.goto("https://play.smallball.com/"); await p.waitForTimeout(6500);
ok(!(await card(p)), "one time only: not again");
await p.evaluate(() => localStorage.setItem("sbx-tnpromo", "old-promo")); await p.reload(); await p.waitForTimeout(6500);
ok(!!(await card(p)), "a new promo (new id) shows once more");
await p.evaluate(() => document.querySelector("#sbx-tnpromo [data-x]").click()); await p.waitForTimeout(300);
const toss = (p) => p.evaluate(() => { const e = document.getElementById("sbx-tnpromo"); if (!e || e.querySelector("video")) return null; const a = e.querySelector("[data-art]"); return { txt: e.textContent, art: a && a.style.backgroundImage, r: e.getBoundingClientRect().toJSON() }; });
await p.evaluate(() => localStorage.setItem("sbx-tnpromo-at", String(Date.now() - 25 * 36e5))); await p.reload(); await p.waitForTimeout(6800);
let tc = await toss(p);
ok(tc && /SmallBall Tonight/.test(tc.txt) && /Open/.test(tc.txt) && /toss-(rex|dez|nico|hoss)\.png/.test(tc.art), "a day later: the ball-toss card", tc);
ok(tc && tc.r.bottom <= 900 && tc.r.left >= 0, "toss card on screen", tc && tc.r);
await p.evaluate(() => document.querySelector("#sbx-tnpromo .sbx-lite-go").click()); await p.waitForTimeout(400);
let cv = await card(p); ok(cv && cv.vid && !cv.muted, "▶ Open: the video card, with sound", cv && [cv.vid, cv.muted]);
await p.evaluate(() => document.querySelector("#sbx-tnpromo [data-x]").click());
await p.reload(); await p.waitForTimeout(6800); ok(!(await card(p)) && !(await toss(p)), "then nothing again the same day");
await p.evaluate(() => { localStorage.setItem("sbx-tnpromo-at", String(Date.now() - 4 * 864e5)); localStorage.setItem("sbx-tnpromo-toss", String(Date.now() - 25 * 36e5)); }); await p.reload(); await p.waitForTimeout(6800);
ok(!!(await toss(p)), "days later: still the light line, not the video");
await p.evaluate(() => { localStorage.setItem("sbx-tnpromo-at", String(Date.now() - 25 * 36e5)); localStorage.setItem("sbx-tnpromo-toss", String(Date.now() - 2 * 36e5)); }); await p.reload(); await p.waitForTimeout(6800);
ok(!(await toss(p)), "no toss card if one showed in the last 20 h");
await p.evaluate(() => { localStorage.removeItem("sbx-tnpromo-at"); localStorage.setItem("sbx-tnpromo-toss", "0"); }); await p.reload(); await p.waitForTimeout(6800);
ok(!(await card(p)) && !(await toss(p)), "saw it before this update: no repeat today (the clock starts now)");
await p.evaluate(() => { const f = JSON.parse(localStorage.getItem("sbx-features") || "{}"); return Object.keys(f).length; });
ok(!errs.length, "no page errors", errs);
await ctx.close(); console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
