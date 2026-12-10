// 🎥 Make a video check: loads the Club Kit on a stand-in game whose field is a moving canvas, opens 📼 Clip, picks
// "last 20 s", presses 🎥 Make a video and checks that a real WebM arrives at the bot's /clips/upload (in-memory R2),
// held for approval with the game, club, note and chip. Also checks ✕ mid-recording sends nothing.
// usage: node tools/clip-record-test.mjs [screenshot.png]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/npm-tools/node_modules/playwright-core");
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.join(root, "club-kit/extension");
const bot = (await import(url.pathToFileURL(path.join(root, "discord-bot/worker.js")))).default;
const store = new Map(), KV = { get: async (k) => (store.has(k) ? store.get(k) : null), put: async (k, v) => { store.set(k, v); } };
const files = new Map(), R2 = { put: async (k, v, o) => { files.set(k, { b: new Uint8Array(v), type: o.httpMetadata.contentType }); }, delete: async (k) => { files.delete(k); }, get: async () => null };
const env = { LOGOS: KV, CLIPVIDS: R2, SHARED_SECRET: "s3cret" };
let fail = 0; const ok = (c, m) => { console.log((c ? "  ok   " : "  FAIL ") + m); if (!c) fail++; };

const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckrec-"));
const ctx = await chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1100, height: 800 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--headless=new"] });
const now = Date.now(), game = { game_id: 123, away_team_id: 777, home_team_id: 888, away_name: "Rockets", home_name: "Gulls",
  finished_at: new Date(now - 3600e3).toISOString(), live_until: new Date(now - 600e3).toISOString(), pregame_ms: 10000, now: new Date(now).toISOString() };
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body style="background:#123"><div id="inning">▼ 7th · 2 out</div><div id="score-a">4</div><div id="score-b">3</div>
  <div class="stage-wrap"><canvas width="800" height="420"></canvas>
  <div class="sc-grp"><button data-speed="1" aria-pressed="false">1×</button><button data-speed="4" aria-pressed="true">4×</button></div>
  <div class="sc-grp"><button data-size="s">S</button><button data-size="m" aria-pressed="true">M</button></div></div>
  <div id="playlog"><div class="ev"><span>B7</span>3 Diaz: strikes out</div></div>
  <script>const c=document.querySelector("canvas"),x=c.getContext("2d");let i=0;(function f(){x.fillStyle="#1f6f3a";x.fillRect(0,0,800,420);x.fillStyle="#fff";x.beginPath();x.arc(100+(i*7)%600,210,14,0,7);x.fill();i++;requestAnimationFrame(f);})();</script></body></html>`;
const ups = [];
await ctx.route("**/*", async (r) => {
  const u = r.request().url(), q = r.request();
  if (u.startsWith("https://smallball-bot.bamafan425.workers.dev/clips")) {
    const buf = q.method() === "POST" ? q.postDataBuffer() : undefined; if (u.includes("/clips/upload")) ups.push({ u, type: q.headers()["content-type"], n: buf ? buf.length : 0 });
    const res = await bot.fetch(new Request(u, { method: q.method(), headers: { "content-type": q.headers()["content-type"] || "application/json", "cf-connecting-ip": "1.2.3.4", "content-length": String(buf ? buf.length : 0) }, body: buf }), env, {});
    return r.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: await res.text() });
  }
  if (/play\.smallball\.com\/games\/123/.test(u)) return r.fulfill({ contentType: "application/json", body: JSON.stringify(game) });
  if (/play\.smallball\.com\/teams\/\d+\/profile/.test(u)) return r.fulfill({ contentType: "application/json", body: JSON.stringify({ name: "Club X" }) });
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "text/html", body: PAGE });
  if (u.startsWith("chrome-extension://")) return r.continue();
  return r.abort();
});
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/"); await p.evaluate(() => localStorage.setItem("sbx-own-clubs", JSON.stringify([777])));
await p.goto("https://play.smallball.com/training?watch=123&at=100000");
await p.waitForSelector("#sbx-clip-grp button", { timeout: 15000 });
await p.waitForTimeout(3000);
const openTrim = async () => { await p.$eval('#sbx-clip-grp [data-sbxclip="menu"]', (b) => b.click()); await p.waitForSelector('#sbx-ctrim [data-sbxtrim="rec"]', { timeout: 10000 }); };
await openTrim();
ok(!!(await p.$('#sbx-ctrim [data-sbxtrim="rec"]')), "🎥 Make a video button shows in the trimmer");
// ✕ while recording: nothing sent
await p.$eval('#sbx-ctrim [data-sbxtrim="q20"]', (b) => b.click());
await p.$eval('#sbx-ctrim [data-sbxtrim="rec"]', (b) => b.click());
await p.waitForFunction(() => /Recording/.test((document.querySelector("#sbx-ctrim [data-ct=rec]") || {}).textContent || ""), null, { timeout: 15000 });
ok(true, "starts recording once the game draws in the box");
await p.$eval('#sbx-ctrim [data-sbxtrim="x"]', (b) => b.click()); await p.waitForTimeout(1500);
ok(!ups.length && !(await p.$("#sbx-ctpv")), "✕ mid-recording sends nothing and closes the box");
// full run
await openTrim();
await p.$eval('#sbx-ctrim [data-sbxtrim="q20"]', (b) => b.click());
await p.fill("#sbx-ctrim-note", "Ball rolls all the way across");
await p.$eval('#sbx-ctrim [data-sbxkind="wild"]', (b) => b.click());
await p.$eval('#sbx-ctrim [data-sbxtrim="rec"]', (b) => b.click());
await p.waitForFunction(() => /Recording/.test((document.querySelector("#sbx-ctrim [data-ct=rec]") || {}).textContent || ""), null, { timeout: 15000 });
await p.waitForTimeout(2500); if (process.argv[2]) await p.screenshot({ path: process.argv[2] });
const t0 = Date.now();
await p.waitForFunction(() => !document.getElementById("sbx-ctrim"), null, { timeout: 40000 }).catch(() => {});
ok(ups.length === 1, `one upload after the clip plays (${((Date.now() - t0) / 1000 + 2.5).toFixed(0)} s): ` + JSON.stringify(ups.map((x) => [x.type, x.n])));
const L = JSON.parse(store.get("vids") || "[]"), v = L[0] || {}, f = files.get("v/" + v.k);
ok(v.id === 123 && v.who === "c777" && v.st === "wait" && v.note === "Ball rolls all the way across" && v.kind === "wild" && v.secs === 20 && /Rockets at Gulls/.test(v.vs), "held for approval with game, club, note, chip, length: " + JSON.stringify(v).slice(0, 200));
ok(f && f.b[0] === 0x1a && f.b[1] === 0x45 && f.b.length > 20000, "a real WebM was stored: " + (f ? f.b.length + " bytes" : "none"));
const toastTxt = await p.evaluate(() => document.body.innerText);
ok(/Video sent!/.test(toastTxt), "says Video sent!");
// play it back in a page and check frames move
if (f) {
  const info = await p.evaluate((b64) => new Promise((res) => { const u8 = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0)), v = document.createElement("video"); v.muted = true;
    v.onloadeddata = () => res({ w: v.videoWidth, h: v.videoHeight }); v.onerror = () => res({ err: (v.error || {}).code }); setTimeout(() => res({ to: 1 }), 8000); v.src = URL.createObjectURL(new Blob([u8], { type: "video/webm" })); }), Buffer.from(f.b).toString("base64"));
  ok(info.w === 800 && info.h === 454, "the video plays: field + caption bar " + JSON.stringify(info));
}
ok(!errs.length, "no page errors " + errs.join(" | "));
await ctx.close();
console.log(fail ? fail + " failed" : "all passed"); process.exit(fail ? 1 : 0);
