// One mute for the game (Club Kit 1.237.0): SmallBall's own Sound button (#snd-all, saved in "smallball.sound") and the
// kit's 🔊 Sound button are one switch, and the game's sound starts with the page when the browser allows it.
// The stand-in page copies how SmallBall's player handles its Sound button. Usage:
//   node tools/game-mute-test.mjs [club-kit/extension] [noauto]     (noauto = browser blocks sound until a click)
import { createRequire } from "module"; const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright", "playwright-core", "/opt/npm-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
const { chromium } = pw; import fs from "fs"; import os from "os"; import path from "path"; import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url));
const ext = path.resolve(process.argv[2] || path.join(here, "../club-kit/extension")), autoplay = process.argv[3] !== "noauto";
const page = fs.readFileSync(path.join(here, "game-mute-fixture.html"), "utf8");
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "mt-"));
const ctx = await chromium.launchPersistentContext(prof, { headless: true, channel: "chromium",
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"].concat(autoplay ? ["--autoplay-policy=no-user-gesture-required"] : []) });
await ctx.route("**/*", (r) => { const u = r.request().url();
  if (u.startsWith("https://play.smallball.com/training") || u.startsWith("https://play.smallball.com/x")) return r.fulfill({ contentType: "text/html", body: page });
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "application/json", body: "{}" }); return r.abort(); });
let pass = 0, fail = 0; const ok = (c, m, x) => { c ? pass++ : fail++; console.log((c ? "PASS " : "FAIL ") + m + (x !== undefined ? " " + JSON.stringify(x) : "")); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(String(e)));
await p.goto("https://play.smallball.com/x"); await p.evaluate(() => { localStorage.clear(); localStorage.setItem("smallball.sound", JSON.stringify({ all: false, crowd: true })); });
await p.goto("https://play.smallball.com/training?watch=123"); await sleep(2500);
const st = () => p.evaluate(() => ({ kitBtn: document.querySelector("#sbx-mute-grp [data-sbxmute]")?.textContent, sb: document.getElementById("snd-all").getAttribute("aria-pressed"), engMuted: __eng.allMuted, running: __eng.running, sbStore: JSON.parse(localStorage.getItem("smallball.sound") || "{}").all, kitStore: JSON.parse(localStorage.getItem("sbx-audio") || "{}").mute }));
let s = await st(); console.log("start", s);
if (autoplay) ok(s.running, "Original mode: game sound started with the page (no click)", s); else ok(!s.running, "autoplay blocked: waits for a click", s);
ok(s.kitBtn === "🔇 Muted", "trainer Mute shows on kit button", s);
await p.evaluate(() => document.querySelector("#sbx-mute-grp [data-sbxmute]").click()); await sleep(300);
s = await st(); ok(s.kitBtn === "🔊 Sound" && s.sb === "true" && !s.engMuted && s.sbStore === true && s.kitStore === false && s.running, "kit button unmutes the game itself", s);
await p.evaluate(() => document.querySelector("#sbx-mute-grp [data-sbxmute]").click()); await sleep(300);
s = await st(); ok(s.kitBtn === "🔇 Muted" && s.sb === "false" && s.engMuted && s.sbStore === false && s.kitStore === true, "kit button mutes both", s);
await p.click("#snd-all", { force: true }); await sleep(1300);
s = await st(); ok(s.kitBtn === "🔊 Sound" && s.sb === "true" && !s.engMuted && s.kitStore === false, "SmallBall's button unmutes and the kit follows", s);
await p.click("#snd-all", { force: true }); await sleep(1300);
s = await st(); ok(s.kitBtn === "🔇 Muted" && s.engMuted && s.kitStore === true, "SmallBall's button mutes and the kit follows", s);
// old state: kit muted, game unmuted
await p.evaluate(() => { localStorage.setItem("sbx-audio", JSON.stringify({ mute: true })); localStorage.setItem("smallball.sound", JSON.stringify({ all: true })); });
await p.reload(); await sleep(2500);
s = await st(); ok(s.kitBtn === "🔇 Muted", "kit-only mute still shows muted", s);
await p.evaluate(() => document.querySelector("#sbx-mute-grp [data-sbxmute]").click()); await sleep(300);
s = await st(); ok(s.kitBtn === "🔊 Sound" && s.kitStore === false && s.sb === "true" && !s.engMuted, "kit unmute clears kit-only mute without touching the game", s);
// off the player: the settings route writes SmallBall's setting
const q = await ctx.newPage(); await q.goto("https://play.smallball.com/"); await sleep(1500);
await q.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-mute-set", { detail: "1" }))); await sleep(300);
const r = await q.evaluate(() => ({ sb: JSON.parse(localStorage.getItem("smallball.sound") || "{}").all, kit: JSON.parse(localStorage.getItem("sbx-audio") || "{}").mute, bridge: document.documentElement.dataset.sbxMuteBridge }));
ok(r.sb === false && r.kit === true && r.bridge === "1", "settings mute off the player writes SmallBall's setting", r);
ok(errs.length === 0, "no page errors", errs);
console.log(`${pass} passed, ${fail} failed`); await ctx.close(); process.exit(fail ? 1 : 0);
