// 🌙 SmallBall Tonight promo check: loads the Club Kit on a stand-in SmallBall page and checks the one-time video card
// (the wide cut on the computer), its clip reminder and links, that it stays off /training, and that it shows once.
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
  return { txt: e.textContent, src: v.currentSrc || (v.querySelector("source") || {}).src, muted: v.muted, sub: e.querySelector("[data-sub]").href, tw: e.querySelector("[data-tw]").href, r: e.getBoundingClientRect().toJSON(), t: v.currentTime }; });
let p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/training"); await p.evaluate(() => localStorage.setItem("sbx-tour-v1", "1"));   // the first-run tour goes first; the promo waits for it
await p.reload(); await p.waitForTimeout(6500);
ok(!(await card(p)), "not on /training (the game player)");
await p.goto("https://play.smallball.com/"); await p.waitForTimeout(1500);
ok(!(await card(p)), "waits a few seconds after the page opens");
await p.waitForTimeout(5000); ok(!(await card(p)) === !!(await p.$("#sbx-modal")), "waits while another kit window (What's new, a holiday note) is open");
await p.evaluate(() => { const m = document.getElementById("sbx-modal"); if (m) m.remove(); }); await p.waitForTimeout(1500); let c = await card(p);
ok(c && /SmallBall Tonight/.test(c.txt) && /Send in your clips/.test(c.txt) && /📼 Clip/.test(c.txt) && /Make a video/.test(c.txt) && /Viewers. pick/.test(c.txt) && /kinks/.test(c.txt), "the card: SmallBall Tonight + send in your clips", c);
ok(c && /tonight-open-wide\.mp4$/.test(c.src) && c.muted, "computer: the wide video, starting muted", c && c.src);
ok(c && c.sub === "https://smallball.club/tonight/submit/" && /twitch\.tv\/SmallBallSportsNetwork/.test(c.tw), "links: send a clip + Twitch", c && [c.sub, c.tw]);
ok(c && c.r.left >= 0 && c.r.bottom <= 900 && c.r.width > 300, "in the bottom corner, on screen", c && c.r);
await p.waitForTimeout(1500); const c2 = await card(p); console.log("       (video time " + (c2 && c2.t.toFixed(2)) + " s; headless Chrome may not decode H.264)");
if (shot) await p.screenshot({ path: shot });
await p.evaluate(() => document.querySelector("#sbx-tnpromo [data-x]").click()); ok(!(await card(p)), "✕ closes it");
await p.goto("https://play.smallball.com/"); await p.waitForTimeout(6500);
ok(!(await card(p)), "one time only: not again");
await p.evaluate(() => localStorage.setItem("sbx-tnpromo", "old-promo")); await p.reload(); await p.waitForTimeout(6500);
ok(!!(await card(p)), "a new promo (new id) shows once more");
await p.evaluate(() => { const f = JSON.parse(localStorage.getItem("sbx-features") || "{}"); return Object.keys(f).length; });
ok(!errs.length, "no page errors", errs);
await ctx.close(); console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
