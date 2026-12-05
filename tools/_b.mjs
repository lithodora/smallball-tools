import { chromium } from "/opt/npm-tools/node_modules/playwright-core/index.mjs";
import worker from "../discord-bot/worker.js";
const m = new Map(); const kv = { async get(k) { const v = m.get(k); return v ? v.v : null; }, async getWithMetadata(k) { const v = m.get(k); return v ? { value: v.v, metadata: v.md } : { value: null }; }, async put(k, v, o) { m.set(k, { v, md: o && o.metadata }); }, async delete(k) { m.delete(k); } };
const env = { LOGOS: kv }, ctx = { waitUntil() {} };
const route = async (r) => { const q = r.request(); const res = await worker.fetch(new Request(q.url(), { method: q.method(), headers: { "content-type": "application/json", "cf-connecting-ip": "7.7.7.7" }, body: q.method() === "POST" ? q.postData() : undefined }), env, ctx); await r.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: Buffer.from(await res.arrayBuffer()) }); };
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const errs = [];
for (const [w, h, mob] of [[1300, 900, false], [390, 844, true]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob }); p.on("pageerror", (e) => errs.push(e.message)); await p.route("https://smallball-bot.bamafan425.workers.dev/**", route);
  await p.goto("http://localhost:8765/skins/builder/?park=12&look=Seaside%20at%20sunset"); await p.waitForTimeout(1500);
  console.log(w, "overflow:", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), "acts:", await p.evaluate(() => { const a = document.querySelector(".acts").getBoundingClientRect(); return Math.round(a.width) + "/" + Math.round(document.querySelector(".acts").scrollWidth); }));
  if (!mob) { await p.click("#pub"); await p.fill("#pubby", "Builder Bob"); await p.check("#pubok"); await p.click("#pubgo"); await p.waitForTimeout(800); console.log("pub:", await p.textContent("#pubmsg")); await p.locator("#pubdlg").screenshot({ path: "/tmp/b1.png" }); }
  else await p.screenshot({ path: "/tmp/b2.png" });
}
console.log("bot list:", JSON.stringify((await (await worker.fetch(new Request("https://x/skins/index.json"), env, ctx)).json()).skins.map((s) => [s.name, s.park, s.by])));
console.log("errors:", errs.length ? errs : "none"); await b.close();
