// SmallBall Radio on the trainer: opens a stand-in trainer (tools/radio-trainer-fixture.html) with the Club Kit
// loaded in Chrome, turns the radio on and checks that it does the training show, not "Game Day" for the trainer's
// hidden player (the bug in 1.92/1.93: "Game Day · Cardinals at Mariners"). Then it plays a few cage events (a man
// steps in, a home run, a long ball) and a session report (TP spent, men out of TP) and checks they're called.
//   node tools/radio-trainer-test.mjs [extension dir]
import { createRequire } from "module"; const require = createRequire(import.meta.url);
import fs from "fs"; import os from "os"; import path from "path";
const PW = ["/opt/node-tools/node_modules/playwright", "/opt/node22/lib/node_modules/playwright", "/opt/npm-tools/node_modules/playwright-core", "playwright"].find((m) => { try { require.resolve(m); return true; } catch (_) { return false; } });
const { chromium } = require(PW);
const args = process.argv.slice(2);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ext = path.resolve(args[0] || root + "/club-kit/extension");
const fixture = fs.readFileSync(root + "/tools/radio-trainer-fixture.html", "utf8");
const exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((x) => fs.existsSync(x));
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "trainer-")), { executablePath: exe, headless: true, channel: exe ? undefined : "chromium",
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
await ctx.route("https://play.smallball.com/**", (r) => r.request().url().includes("/training") ? r.fulfill({ contentType: "text/html", body: fixture }) : r.fulfill({ contentType: "application/json", body: "{}" }));
const p = await ctx.newPage(), errs = [];
p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/training");
await p.evaluate(() => localStorage.setItem("tk-radio-v1", JSON.stringify({ air: "nonstop" })));
await p.reload(); await p.waitForTimeout(3500);
await p.evaluate(() => { window.__cap = []; let last = ""; setInterval(() => { const c = document.querySelector("#sbx-radio .rcap, #sbx-radio .mcap"); const t = c ? c.textContent.trim() : ""; if (t && t !== last) { last = t; window.__cap.push(t); } }, 50); });
if (!(await p.locator('[data-act="radio"]:visible').count())) { await p.evaluate(() => document.getElementById("sbx-radio-launch").click()); await p.waitForTimeout(400); }
await p.locator('[data-act="radio"]:visible').first().click();
const label = () => p.evaluate(() => (document.getElementById("sbx-radio") || document.body).innerText);
let pass = 0, fail = 0; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); c ? pass++ : fail++; };
await p.waitForTimeout(3000);
const t1 = await label();
ok(!/Game Day/.test(t1) && !/Cardinals/.test(t1), "no Game Day / Cardinals at Mariners on the trainer");
ok(/training show/i.test(t1), "the training show is on");
// the cage: the first read is the starting point, then events
await p.evaluate(() => { window.__bat("11", "Sally von Humpeding", { sw: 10, fair: 3 }); window.__box("11"); });
await p.waitForTimeout(25000);   // the opener plays out
await p.evaluate(() => { window.__bat("12", "Fred Colon", { sw: 12, fair: 5, long: 180, last: 180 }); window.__box("12"); });
await p.waitForTimeout(9000);
await p.evaluate(() => window.__bat("12", "Fred Colon", { sw: 13, fair: 6, con: 6, hr: 1, hard: 1, last: 341 }));
await p.waitForTimeout(9000);
await p.evaluate(() => window.__bat("11", "Sally von Humpeding", { sw: 14, fair: 5, last: 360 }));
await p.waitForTimeout(9000);
await p.evaluate(() => { window.__sess = { team: "77", name: "Ankh-Morpork City Watch", at: Date.now() - 3600000, spent: 273, gains: 111, left: 640, dry: ["Nobby Nobbs", "Carrot Ironfoundersson"] }; });
await p.waitForTimeout(150000);
const caps = await p.evaluate(() => window.__cap);
const all = caps.join("\n");
console.log("--- on the air ---\n" + all + "\n---");
ok(/Colon/.test(all) && /(stepping in|steps in|Next up|at the plate|take his cuts)/.test(all), "a man stepping into the cage is called");
ok(/home run|gone|out of here|see ya/i.test(all) && /341/.test(all.replace(/three hundred forty-one/i, "341")), "the home run is called with its distance");
ok(/Humpeding/.test(all) && /360/.test(all), "the longest ball of the practice is called");
ok(/273 TP|273/.test(all) && /111/.test(all), "the session report has TP spent and skill gained");
ok(/Nobbs/.test(all) && /Ironfoundersson/.test(all), "men out of TP are mentioned");
ok(!/Cardinals|Mariners/.test(all), "nothing about Cardinals at Mariners");
ok(!errs.length, "no page errors" + (errs.length ? ": " + errs.join(" | ") : ""));
await ctx.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
