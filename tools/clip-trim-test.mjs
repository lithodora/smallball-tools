// ✂ Clip trimmer + 🎥 clip videos check: loads the Club Kit on a stand-in game, lets two plays show up in the play-by-play,
// opens 📼 Clip, drags the start handle, picks a chip, writes a note and sends it through the bot's real /clips code
// (in-memory KV). Then runs the bot's /clips/upload → admin approve → /clips/videos → Range read path with an in-memory R2.
// usage: node tools/clip-trim-test.mjs [screenshot.png]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/npm-tools/node_modules/playwright-core");
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.join(root, "club-kit/extension");
const bot = (await import(url.pathToFileURL(path.join(root, "discord-bot/worker.js")))).default;
const store = new Map(), KV = { get: async (k) => (store.has(k) ? store.get(k) : null), put: async (k, v) => { store.set(k, v); } };
const files = new Map(), R2 = {
  put: async (k, v, o) => { files.set(k, { b: new Uint8Array(v), type: o.httpMetadata.contentType }); },
  delete: async (k) => { files.delete(k); },
  get: async (k, o) => { const f = files.get(k); if (!f) return null; const rg = /bytes=(\d+)-(\d*)/.exec((o && o.range && o.range.get && o.range.get("range")) || "");
    const off = rg ? +rg[1] : 0, end = rg && rg[2] ? +rg[2] + 1 : f.b.length;
    return { size: f.b.length, range: rg ? { offset: off, length: end - off } : undefined, httpEtag: '"e"', body: f.b.slice(off, end), writeHttpMetadata: (h) => h.set("content-type", f.type) }; } };
const env = { LOGOS: KV, CLIPVIDS: R2, SHARED_SECRET: "s3cret" };
let fail = 0; const ok = (c, m) => { console.log((c ? "  ok   " : "  FAIL ") + m); if (!c) fail++; };

const prof = fs.mkdtempSync(path.join(os.tmpdir(), "cktrim-"));
const ctx = await chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1100, height: 800 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const now = Date.now(), game = { game_id: 123, away_team_id: 777, home_team_id: 888, away_name: "Rockets", home_name: "Gulls",
  finished_at: new Date(now - 3600e3).toISOString(), live_until: new Date(now - 600e3).toISOString(), pregame_ms: 10000, now: new Date(now).toISOString() };
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body style="background:#123"><div id="inning">▼ 7th · 2 out</div><div id="score-a">4</div><div id="score-b">3</div>
  <div class="stage-wrap"><canvas width="800" height="420" style="background:#1f6f3a"></canvas>
  <div class="sc-grp"><button data-speed="1" aria-pressed="false">1×</button><button data-speed="4" aria-pressed="true">4×</button></div>
  <div class="sc-grp"><button data-size="s">S</button><button data-size="m" aria-pressed="true">M</button></div></div>
  <div id="playlog"><div class="ev"><span>B7</span>3 Diaz: strikes out</div></div></body></html>`;
await ctx.route("**/*", async (r) => {
  const u = r.request().url();
  if (u.startsWith("https://smallball-bot.bamafan425.workers.dev/clips")) {
    const q = r.request(), res = await bot.fetch(new Request(u, { method: q.method(), headers: { "content-type": "application/json", "cf-connecting-ip": "1.2.3.4" }, body: q.method() === "POST" ? q.postData() : undefined }), env, { waitUntil() {} });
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
await p.evaluate(() => document.getElementById("playlog").insertAdjacentHTML("afterbegin", '<div class="ev"><span>B7</span>4 Moss: base hit to center</div>'));
await p.waitForTimeout(4000);
await p.evaluate(() => { document.getElementById("score-b").textContent = "5"; document.getElementById("playlog").insertAdjacentHTML("afterbegin", '<div class="ev"><span>B7</span>5 Doyle: home run to right, 2 scored</div>'); });
await p.waitForTimeout(2500);
await p.$eval('#sbx-clip-grp [data-sbxclip="menu"]', (b) => b.click());
await p.waitForSelector('#sbx-ctrim [data-sbxtrim="send"]', { timeout: 10000 });
const marks = await p.$$eval("#sbx-ctrim .ml", (b) => b.map((x) => x.textContent));
ok(marks.join("|") === "1B|💥 HR", "plays marked on the timeline: " + marks.join(" "));
const chips = await p.$$eval("#sbx-ctrim button.chip.on[data-sbxtrim]", (b) => b.map((x) => x.textContent));
ok(chips.join() === "just the HR", "opens on the newest big play: " + chips.join());
const len0 = await p.$eval('#sbx-ctrim [data-ct="len"]', (x) => x.textContent);
ok(len0 === "0:08 long", "opens on 8 s around the homer: " + len0);
// drag the start handle left by 15% of the track
const tr = await p.$eval('#sbx-ctrim [data-ct="trk"]', (x) => { const r = x.getBoundingClientRect(); return { l: r.left, w: r.width, y: r.top + r.height / 2 }; });
const ha = await p.$eval('#sbx-ctrim [data-ct="a"]', (x) => { const r = x.getBoundingClientRect(); return r.left + r.width / 2; });
await p.mouse.move(ha, tr.y); await p.mouse.down(); await p.mouse.move(ha - tr.w * 0.15, tr.y, { steps: 6 }); await p.mouse.up();
const len1 = await p.$eval('#sbx-ctrim [data-ct="len"]', (x) => x.textContent);
ok(len1 !== len0 && /^0:1\d long$/.test(len1), "dragging the start handle makes it longer: " + len1);
const LEN = () => p.$eval('#sbx-ctrim [data-ct="len"]', (x) => x.textContent), HD = (k) => p.$eval(`#sbx-ctrim [data-ct="${k}"]`, (x) => { const r = x.getBoundingClientRect(); return r.left + r.width / 2; });
await p.mouse.move(await HD("a"), tr.y); await p.mouse.down(); await p.mouse.move(tr.l + 2, tr.y, { steps: 6 }); await p.mouse.up();
ok(await LEN() === "0:20 long", "without a note a clip stops at 20 s: " + await LEN());
ok(!(await p.$eval('#sbx-ctrim [data-sbxtrim="q60"]', (b) => b.offsetWidth)), "the ✍ long lengths stay hidden until there's a note");
await p.$eval('#sbx-ctrim [data-sbxtrim="q8"]', (b) => b.click());
ok(await LEN() === "0:08 long", "length chip 8 s: " + await LEN());
const a0 = await HD("a"), b0 = await HD("b"); await p.mouse.move((a0 + b0) / 2, tr.y); await p.mouse.down(); await p.mouse.move((a0 + b0) / 2 - tr.w * 0.2, tr.y, { steps: 6 }); await p.mouse.up();
const a1 = await HD("a"), b1 = await HD("b");
ok(Math.abs((a0 - a1) - tr.w * 0.2) < 6 && Math.abs((b0 - b1) - tr.w * 0.2) < 6 && await LEN() === "0:08 long", `sliding the middle moves the whole clip (${Math.round(a0 - a1)}/${Math.round(b0 - b1)} px), same length`);
await p.$eval('#sbx-ctrim [data-sbxtrim="zoom"]', (b) => b.click());
ok(/Closer/.test(await p.$eval('#sbx-ctrim [data-sbxtrim="zoom"]', (b) => b.textContent)) && (await HD("b")) - (await HD("a")) < (b1 - a1) / 2, "🔍 shows all 3 min (the clip gets narrower)");
await p.$eval('#sbx-ctrim [data-sbxtrim="zoom"]', (b) => b.click());
await p.fill("#sbx-ctrim-note", "Big one");
await p.$eval('#sbx-ctrim [data-sbxtrim="q20"]', (b) => b.click()); await p.mouse.move(await HD("a"), tr.y); await p.mouse.down(); await p.mouse.move(tr.l + 2, tr.y, { steps: 4 }); await p.mouse.up();
ok(await LEN() === "0:20 long", "a 7-letter note isn't enough to go past 20 s");
await p.focus('#sbx-ctrim [data-ct="b"]'); await p.keyboard.press("ArrowLeft");
await p.fill("#sbx-ctrim-note", "Pinch hitter Doyle ties it with 2 outs. <b>Third</b> night in a row.");
ok(!!(await p.$eval('#sbx-ctrim [data-sbxtrim="q30"]', (b) => b.offsetWidth)), "a note shows the ✍ long lengths");
await p.$eval('#sbx-ctrim [data-sbxtrim="q30"]', (b) => b.click());
ok(await LEN() === "0:30 long", "with a note: ✍ 30 s works: " + await LEN());
const pre = await p.$eval('#sbx-ctrim [data-sbxkind="clutch"]', (b) => b.classList.contains("on"));
ok(pre, "a big homer the pop-up saw starts the chip on 🎉 Clutch");
await p.$eval('#sbx-ctrim [data-sbxkind="funny"]', (b) => b.click()); await p.$eval('#sbx-ctrim [data-sbxkind="clutch"]', (b) => b.click());
if (process.argv[2]) { await p.screenshot({ path: process.argv[2], clip: { x: 0, y: 380, width: 1100, height: 420 } }); }
await p.$eval('#sbx-ctrim [data-sbxtrim="pv"]', (b) => b.click());
await p.waitForTimeout(800);
ok(!!(await p.$("#sbx-ctpv iframe")) && /at=\d+/.test(await p.$eval("#sbx-ctpv iframe", (f) => f.src)), "▶ Preview opens the game at the start in a small box");
await p.$eval('#sbx-ctrim [data-sbxtrim="pv"]', (b) => b.click());
ok(!(await p.$("#sbx-ctpv")), "■ Stop closes the preview");
await p.$eval('#sbx-ctrim [data-sbxtrim="send"]', (b) => b.click());
await p.waitForFunction(() => /Clipped|Couldn/.test((document.getElementById("sbx-toasts") || {}).textContent || ""), null, { timeout: 10000 });
ok(!(await p.$("#sbx-ctrim")), "sending closes the trimmer");
const L = JSON.parse(store.get("clips") || "[]"), c = L[0] || {};
ok(L.length === 1 && c.ex === 1 && c.end - c.at === c.len * 1600 || Math.abs((c.end - c.at) / 1600 - c.len) < 1, "exact start and end saved (30 s): at " + c.at + " end " + c.end + " len " + c.len);
ok(c.kind === "clutch" && c.nt && c.nt[0].x.startsWith("Pinch hitter Doyle") && c.nt[0].by === "Rockets", "note and chip saved: " + JSON.stringify(c.nt) + " " + c.kind);
const g = await (await bot.fetch(new Request("https://x/clips"), env, {})).json();
ok(g.clips[0].notes[0].x && !("c" in g.clips[0].notes[0]), "GET /clips shows notes without who sent them (club ids)");
// 🎥 videos
const B = (pth, o) => bot.fetch(new Request("https://bot.example" + pth, o), env, {});
const mp4 = new Uint8Array(4096); mp4.set([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70], 0); for (let i = 8; i < mp4.length; i++) mp4[i] = i % 251;
const up = (q, body, type = "video/mp4", ip = "5.5.5.5") => B("/clips/upload?" + q, { method: "POST", headers: { "content-type": type, "cf-connecting-ip": ip, "content-length": String(body.length) }, body });
let r = await up("game=123&club=777&by=Rockets&note=Diving%20catch&kind=defense&secs=41", mp4); let d = await r.json();
ok(r.status === 200 && d.k, "upload accepted: " + JSON.stringify(d));
ok((await up("game=123&club=777", mp4)).status === 409, "same club, same game again: refused");
ok((await up("game=124&club=777", new Uint8Array(4096).fill(7))).status === 415, "not a video: refused");
ok((await up("game=124&club=777", mp4, "image/png")).status === 415, "wrong type: refused");
ok((await up("club=777", mp4)).status === 400, "no game: refused");
let v = await (await B("/clips/videos")).json();
ok(v.videos.length === 0 && v.waiting === 1, "waiting for approval: not public yet");
ok((await B("/clips/video/" + d.k)).status === 404, "the file isn't served before approval");
ok((await B("/clips/admin", { method: "POST", body: JSON.stringify({ key: "nope", do: "list" }) })).status === 403, "admin needs the key");
const lst = await (await B("/clips/admin", { method: "POST", body: JSON.stringify({ key: "s3cret", do: "list" }) })).json();
ok(lst.videos.length === 1 && lst.videos[0].note === "Diving catch" && lst.videos[0].st === "wait" && /key=/.test(lst.videos[0].file), "admin list shows it with a private watch link");
ok((await B("/clips/video/" + d.k + "?key=s3cret")).status === 200, "Slip can watch it before approving");
await B("/clips/admin", { method: "POST", body: JSON.stringify({ key: "s3cret", do: "ok", k: d.k }) });
v = await (await B("/clips/videos")).json();
ok(v.videos.length === 1 && v.videos[0].url.endsWith("/clips/video/" + d.k) && v.videos[0].kind === "defense" && v.videos[0].secs === 41 && !("who" in v.videos[0]), "approved: listed publicly");
const part = await B("/clips/video/" + d.k, { headers: { range: "bytes=100-199" } });
const pb = new Uint8Array(await part.arrayBuffer());
ok(part.status === 206 && pb.length === 100 && pb[0] === mp4[100] && part.headers.get("content-range") === "bytes 100-199/4096", "Range reads work (video seeking)");
const full = await B("/clips/video/" + d.k); ok(full.status === 200 && (await full.arrayBuffer()).byteLength === 4096 && full.headers.get("content-type") === "video/mp4", "whole file served with its type");
for (let i = 0; i < 5; i++) await up(`game=${200 + i}&club=999`, mp4, "video/mp4", "6.6.6." + i);
ok((await up("game=300&club=999", mp4, "video/mp4", "6.6.7.1")).status === 429, "five a day per club");
await B("/clips/admin", { method: "POST", body: JSON.stringify({ key: "s3cret", do: "del", k: d.k }) });
ok(!files.has("v/" + d.k) && (await B("/clips/video/" + d.k)).status === 404, "delete removes the file");
const noR2 = await bot.fetch(new Request("https://x/clips/videos"), { LOGOS: KV }, {}); ok(noR2.status === 503, "without the R2 bucket: a plain 'not switched on yet'");
ok(!errs.length, "no page errors " + errs.join(" | "));
await ctx.close();
console.log(fail ? fail + " failed" : "all passed"); process.exit(fail ? 1 : 0);
