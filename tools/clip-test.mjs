// 📼 Clip check: loads the Club Kit, opens a stand-in game player (/training?watch=123&at=50000), presses 📼 Clip →
// 30 s, and sends the request through the bot's real /clips code (discord-bot/worker.js, in-memory KV). Then a second
// club clips the same play (a vote) and a third asks for 90 s (stretches it). usage: node tools/clip-test.mjs
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/npm-tools/node_modules/playwright-core");
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.join(root, "club-kit/extension");
const bot = (await import(url.pathToFileURL(path.join(root, "discord-bot/worker.js")))).default;
const store = new Map(), KV = { get: async (k) => (store.has(k) ? store.get(k) : null), put: async (k, v) => { store.set(k, v); } };
const env = { LOGOS: KV };
let fail = 0; const ok = (c, m) => { console.log((c ? "  ok   " : "  FAIL ") + m); if (!c) fail++; };

const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckclip-"));
const ctx = await chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const now = Date.now(), game = { game_id: 123, kind: "big", away_team_id: 777, home_team_id: 888, away_name: "Rockets", home_name: "Gulls",
  finished_at: new Date(now - 3600e3).toISOString(), live_until: new Date(now - 600e3).toISOString(), pregame_ms: 10000, now: new Date(now).toISOString() };
let club = 777;
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body><div id="inning">▲ 3rd · 1 out</div><div class="stage-wrap"><canvas width="800" height="500"></canvas>
  <div class="sc-grp"><button data-speed="1" aria-pressed="false">1×</button><button data-speed="2" aria-pressed="true">2×</button></div>
  <div class="sc-grp"><button data-size="s">S</button><button data-size="m" aria-pressed="true">M</button></div></div></body></html>`;
await ctx.route("**/*", async (r) => {
  const u = r.request().url();
  if (u.startsWith("https://smallball-bot.bamafan425.workers.dev/clips")) {
    const q = r.request(), res = await bot.fetch(new Request(u, { method: q.method(), headers: { "content-type": "application/json", "cf-connecting-ip": "1.2.3.4" }, body: q.method() === "POST" ? q.postData() : undefined }), env, { waitUntil() {} });
    return r.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: await res.text() });
  }
  if (/play\.smallball\.com\/games\/123/.test(u)) return r.fulfill({ contentType: "application/json", body: JSON.stringify(game) });
  if (/play\.smallball\.com\/teams\/\d+\/profile/.test(u)) return r.fulfill({ contentType: "application/json", body: JSON.stringify({ name: "Club X" }) });
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "text/html", body: PAGE });
  return r.abort();
});
const errs = [];
async function clipOnce(sec, clubId) {
  const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("https://play.smallball.com/"); await p.evaluate((c) => localStorage.setItem("sbx-own-clubs", JSON.stringify([c])), clubId);
  await p.goto("https://play.smallball.com/training?watch=123&at=50000");
  await p.waitForSelector("#sbx-clip-grp button", { timeout: 15000 });
  await p.waitForTimeout(2500);   // ~2.5 s at 2× = ~8000 game ms
  await p.$eval('#sbx-clip-grp [data-sbxclip="menu"]', (b) => b.click()); await p.waitForSelector('#sbx-ctrim [data-sbxtrim="send"]');
  const lens = await p.$$eval("#sbx-ctrim button.chip[data-sbxtrim]", (b) => b.map((x) => x.textContent));
  await p.$eval(`#sbx-ctrim [data-sbxtrim="q${sec}"]`, (b) => b.click());
  await p.$eval('#sbx-ctrim [data-sbxtrim="send"]', (b) => b.click());
  await p.waitForFunction(() => /Clipped/.test(document.querySelector("#sbx-clip-grp").textContent) || /Couldn/.test((document.getElementById("sbx-toasts") || {}).textContent || ""), null, { timeout: 10000 });
  const toast = await p.evaluate(() => (document.getElementById("sbx-toasts") || {}).textContent || "");
  await p.close(); return { lens, toast };
}
const a = await clipOnce(10, 777);
ok(a.lens.join("|") === "5 s|8 s|10 s|15 s|20 s|✍ 30 s|✍ 1 min|✍ 2 min", "length chips on the trimmer: " + a.lens.join(" "));
ok(/Clipped!/.test(a.toast), "toast: " + a.toast.slice(0, 80));
let L = JSON.parse(store.get("clips"));
ok(L.length === 1 && L[0].id === 123 && L[0].len === 10, "one clip, game 123, 10 s");
ok(L[0].end > 55000 && L[0].end < 64000, "game clock ≈ 50000 + 2× play: " + L[0].end);
ok(L[0].at === Math.max(0, L[0].end - 16000) && L[0].ex === 1, "starts exactly 10 s (16000 game ms) back: " + L[0].at);
ok(L[0].by === "Rockets" && L[0].vs === "Rockets at Gulls" && /3rd/.test(L[0].inn), "thanks the clipper's club in the game: " + L[0].by + " · " + L[0].inn);
await clipOnce(10, 999);
L = JSON.parse(store.get("clips")); ok(L.length === 1 && L[0].v.length === 2, "another club on the same play = a vote (" + L[0].v.length + ")");
const c = await clipOnce(10, 999); ok(/Already clipped/.test(c.toast), "same club again: already clipped");
await clipOnce(20, 555);
L = JSON.parse(store.get("clips")); ok(L[0].len === 10 && L[0].v.length === 3, "the first exact pick stays when another club votes: len " + L[0].len);
{ // 📼 Clip that? pop-ups: a walk-off in the bottom 9th, from the play-by-play
  const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("https://play.smallball.com/training?watch=123");
  await p.evaluate(() => { document.body.insertAdjacentHTML("beforeend", '<div id="score-a">3</div><div id="score-b">3</div><div id="outs">2</div><div id="playlog"><div class="ev"><span>B9</span>4 Jones: strikes out</div></div>'); document.getElementById("inning").textContent = "▼ 9 · 2 out"; });
  await p.waitForTimeout(4000);
  const before = await p.$("#sbx-clip-nudge");
  await p.evaluate(() => { document.getElementById("score-b").textContent = "5"; document.getElementById("playlog").insertAdjacentHTML("afterbegin", '<div class="ev"><span>B9</span>5 Smith: home run to left, 2 scored</div>'); });
  await p.waitForSelector("#sbx-clip-nudge", { timeout: 8000 }).catch(() => null);
  const txt = await p.evaluate(() => (document.getElementById("sbx-clip-nudge") || {}).textContent || "");
  ok(!before && /Clip that\?.*Walk-off home run/.test(txt), "walk-off pop-up: " + txt);
  const wing = await p.evaluate(() => !!document.querySelector(".wclip [data-sbxclip]"));
  console.log("     (wings showing a 📼 Clip: " + wing + ")");
  const tags = await p.$$eval("#sbx-clip-nudge [data-kind]", (b) => b.map((x) => x.dataset.kind + (x.classList.contains("on") ? "*" : "") + ":" + x.dataset.sbxclip));
  ok(tags.join() === "clutch*:10,funny:10,defense:10,milestone:10,wild:10", "tag buttons pop up, Clutch suggested: " + tags.join());
  await p.$eval('#sbx-clip-nudge [data-kind="clutch"]', (b) => b.click());
  await p.waitForFunction(() => /Clipped|Already/.test((document.getElementById("sbx-toasts") || {}).textContent || ""), null, { timeout: 10000 });
  ok(!(await p.$("#sbx-clip-nudge")), "tapping 🎉 Clutch sends it and closes the pop-up");
  await p.close();
}
const g = await (await bot.fetch(new Request("https://x/clips"), env, {})).json();
ok(g.clips.some((c) => c.n === 3) && !g.clips.some((c) => "v" in c), "GET /clips: votes as n, voters not shown");
ok(g.clips.some((c) => c.tag && c.kind === "clutch"), "the tapped tag is saved: " + JSON.stringify(g.clips.map((c) => c.kind)));
ok(g.clips.some((c) => c.tag && c.sc), "a pop-up clip carries what it saw and the score: " + JSON.stringify(g.clips.map((c) => [c.tag, c.sc])));
{ const post = (o, ip) => bot.fetch(new Request("https://x/clips", { method: "POST", headers: { "content-type": "application/json", "cf-connecting-ip": ip }, body: JSON.stringify(o) }), env, {}).then((r) => r.json());
  await post({ game: 555, end: 300000, len: 20, club: 1 }, "9.9.9.1"); const r2 = await post({ game: 555, end: 305000, len: 20, club: 2, tag: "Walk-off! 🎉", sc: "4-5" }, "9.9.9.2");
  ok(r2.clip && r2.clip.n === 2 && r2.clip.tag === "Walk-off! 🎉", "a tagged vote on an untagged clip counts and adds the tag: " + JSON.stringify(r2.clip)); }
const bad = await bot.fetch(new Request("https://x/clips", { method: "POST", body: JSON.stringify({ game: "x" }) }), env, {});
ok(bad.status === 400, "bad input refused");
ok(!errs.length, "no page errors " + errs.join(" | "));
await ctx.close();
console.log(fail ? fail + " failed" : "all passed"); process.exit(fail ? 1 : 0);
