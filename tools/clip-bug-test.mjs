// 🐞 Sim bug clip check (Club Kit 1.289.0): on a stand-in game, the 🐞 Bug button opens the trimmer in bug mode, asks for a
// note first, 📋 Copy report copies the note + a replay link, 🎥 Record the bug saves a real WebM as a download, and nothing
// is ever sent to the bot (no /clips POST, no upload). Also: the 🐞 Sim bug? chip switches a highlight clip to bug mode.
// usage: node tools/clip-bug-test.mjs [screenshot.png]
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

const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckbug-"));
const ctx = await chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1100, height: 800 }, acceptDownloads: true, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--headless=new"] });
const now = Date.now(), game = { game_id: 123, away_team_id: 777, home_team_id: 888, away_name: "Rockets", home_name: "Gulls",
  finished_at: new Date(now - 3600e3).toISOString(), live_until: new Date(now - 600e3).toISOString(), pregame_ms: 10000, now: new Date(now).toISOString() };
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body style="background:#123"><div id="inning">▼ 7th · 2 out</div><div id="score-a">4</div><div id="score-b">3</div>
  <div class="stage-wrap"><canvas width="800" height="420"></canvas>
</div><div id="stage-ctl">
  <div class="sc-grp"><button data-speed="1" aria-pressed="false">1×</button><button data-speed="4" aria-pressed="true">4×</button></div>
  <div class="sc-grp"><button data-size="s">S</button><button data-size="m" aria-pressed="true">M</button></div></div>
  <div id="playlog"><div class="ev"><span>B7</span>3 Diaz: strikes out</div></div>
  <script>const c=document.querySelector("canvas"),x=c.getContext("2d");let i=0;(function f(){x.fillStyle="#1f6f3a";x.fillRect(0,0,800,420);x.fillStyle="#fff";x.beginPath();x.arc(100+(i*7)%600,210,14,0,7);x.fill();i++;requestAnimationFrame(f);})();</script></body></html>`;
const ups = [], posts = [];
await ctx.route("**/*", async (r) => {
  const u = r.request().url(), q = r.request();
  if (u.startsWith("https://smallball-bot.bamafan425.workers.dev/clips")) {
    const buf = q.method() === "POST" ? q.postDataBuffer() : undefined; if (q.method() === "POST") posts.push(u); if (u.includes("/clips/upload")) ups.push({ u, type: q.headers()["content-type"], n: buf ? buf.length : 0 });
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
await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "https://play.smallball.com" });
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/"); await p.evaluate(() => localStorage.setItem("sbx-own-clubs", JSON.stringify([777])));
await p.goto("https://play.smallball.com/training?watch=123&at=100000");
await p.waitForSelector('#sbx-clip-grp [data-sbxclip="bug"]', { timeout: 15000 });
ok(true, "🐞 Bug button sits beside 📼 Clip");
await p.waitForTimeout(3000);
// highlight → bug switch
await p.$eval('#sbx-clip-grp [data-sbxclip="menu"]', (b) => b.click()); await p.waitForSelector('#sbx-ctrim [data-sbxtrim="bug"]', { timeout: 10000 });
await p.$eval('#sbx-ctrim [data-sbxtrim="bug"]', (b) => b.click());
ok(await p.$eval("#sbx-ctrim", (d) => d.classList.contains("bug") && /sim bug/i.test(d.textContent) && !d.querySelector('[data-sbxtrim="send"]')), "🐞 Sim bug? chip switches the card to bug mode (no Send to Tonight)");
await p.$eval('#sbx-ctrim [data-sbxtrim="x"]', (b) => b.click()); await p.waitForTimeout(300);
// open straight in bug mode
await p.$eval('#sbx-clip-grp [data-sbxclip="bug"]', (b) => b.click()); await p.waitForSelector('#sbx-ctrim.bug [data-sbxtrim="bcopy"]', { timeout: 10000 });
ok(await p.$eval("#sbx-ctrim", (d) => /0:15/.test(d.querySelector('[data-ct="len"]').textContent)), "bug mode opens on 15 s");
await p.$eval('#sbx-ctrim [data-sbxtrim="bcopy"]', (b) => b.click()); await p.waitForTimeout(300);
ok(/First say what looked wrong/.test(await p.$eval('#sbx-ctrim [data-ct="hint"]', (h) => h.textContent)), "Copy report without a note asks for one");
await p.fill("#sbx-ctrim-note", "Ball went through the shortstop");
await p.$eval('#sbx-ctrim [data-sbxtrim="bcopy"]', (b) => b.click()); await p.waitForTimeout(500);
const clip = await p.evaluate(() => navigator.clipboard.readText());
ok(/sim bug/.test(clip) && /Ball went through the shortstop/.test(clip) && /training\?watch=123&at=\d+/.test(clip) && /Rockets at Gulls/.test(clip), "report copied: " + JSON.stringify(clip));
const dl = p.waitForEvent("download", { timeout: 40000 });
await p.$eval('#sbx-ctrim [data-sbxtrim="rec"]', (b) => b.click());
await p.waitForFunction(() => /Recording/.test((document.querySelector("#sbx-ctrim [data-ct=rec]") || {}).textContent || ""), null, { timeout: 15000 });
await p.waitForTimeout(2000); if (process.argv[2]) await p.screenshot({ path: process.argv[2] });
const d = await dl.catch(() => null); let sz = 0, head4 = [];
if (d) { const fp = await d.path(); const b = fs.readFileSync(fp); sz = b.length; head4 = [...b.subarray(0, 2)]; }
ok(d && /^smallball-bug-123-\d+s\.webm$/.test(d.suggestedFilename()) && head4[0] === 0x1a && head4[1] === 0x45 && sz > 10000, "video downloaded: " + (d ? d.suggestedFilename() + " " + sz + " bytes" : "none"));
await p.waitForTimeout(500);
ok(await p.$eval("#sbx-ctrim", (c) => /Video saved/.test(c.textContent) && !!c.querySelector('[data-sbxtrim="bsave"]') && !!c.querySelector("a.dc")), "card says Video saved, with ⬇ Video and 💬 Discord");
if (process.argv[3]) await p.screenshot({ path: process.argv[3] });
ok(!posts.length && !ups.length, "nothing sent to the bot: " + JSON.stringify(posts));
ok(!errs.length, "no page errors " + errs.join(" | "));
await ctx.close();
console.log(fail ? fail + " failed" : "all passed"); process.exit(fail ? 1 : 0);
