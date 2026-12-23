// 🃏 The whole Rip Party chain in one go: a person rips a pack on smallball.club/cards/open/ (real page, real bot, real relay, fake
// storage, clock set to Christmas Eve), SBSN's feed shows it, the name, the off switch and "Show it off" work, and the party board
// draws it. Needs Playwright + Chrome. Run from the repo root: node tools/rip-page-test.mjs [screenshot folder]
import fs from "fs"; import os from "os"; import path from "path"; import { createRequire } from "module"; import { pathToFileURL } from "url";
const D0 = Date, off = D0.parse("2026-12-25T00:05:00Z") - D0.now();
globalThis.Date = class extends D0 { constructor(...a) { a.length ? super(...a) : super(D0.now() + off); } static now() { return D0.now() + off; } };
let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
const OUT = process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), "rippage-")), rq = createRequire(import.meta.url);
let pw; for (const m of ["playwright", "/opt/node-tools/node_modules/playwright-core"]) try { pw = pw || rq(m); } catch { /* next */ }
const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "rips-")), "relay.mjs");
fs.writeFileSync(f, fs.readFileSync("sbsn-live/worker.js", "utf8").replace("import { DurableObject } from 'cloudflare:workers';", "class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }"));
const { default: BOT } = await import("../discord-bot/worker.js"), { SbsnLive, default: RELAY } = await import(pathToFileURL(f).href);
const kv = { "cards:party": JSON.stringify({ at: Date.now() - 300000 }) }, KV = { get: async (k) => kv[k] ?? null, put: async (k, v) => { kv[k] = v; }, list: async ({ prefix }) => ({ keys: Object.keys(kv).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
const cnt = {}, take = (p) => Array.isArray(p.takes) ? { ok: true, starts: p.takes.map((x) => take(x).start) } : ((cnt[p.key] ||= p.floor || 0), p.max && cnt[p.key] + (p.n || 1) > p.max ? { ok: true, start: 0 } : (cnt[p.key] += p.n || 1, { ok: true, start: cnt[p.key] - (p.n || 1) + 1 }));
globalThis.fetch = async (u, o) => { u = String(u); const m = u.match(/(?:docs|smallball-tools|smallball\.club)\/((?:cards|hill|tournaments|t|realstats)\/[^?]+)/);
  if (m) return fs.existsSync("docs/" + m[1]) ? new Response(fs.readFileSync("docs/" + m[1])) : new Response("", { status: 404 });
  if (u.includes("gql.twitch.tv")) return Response.json({ data: { user: null } }); if (!o || !o.body) return new Response("", { status: 404 });
  const b = JSON.parse(o.body); if (b.via === "cardtake") return Response.json(take(b)); return Response.json(b.k === "goodkey123" ? { ok: true, email: b.email, clubs: ["1008"] } : { ok: false, error: "no" }); };
globalThis.caches = { default: { match: async () => null, put: async () => {} } };
const benv = { CLANS: KV, TOURNEY_URL: "https://tc.test/", SHARED_SECRET: "s" }, objs = {}, env = { SBSN_KEY: "sk" }, wait = { waitUntil() {} };
const store = () => { const M = new Map(), g = { M, get: async (k) => structuredClone(M.get(k)), put: async (k, v) => { M.set(k, structuredClone(v)); }, delete: async (k) => { for (const x of [].concat(k)) M.delete(x); },
  list: async ({ prefix = "", limit = 1e9, reverse, end } = {}) => { let K = [...M.keys()].filter((k) => k.startsWith(prefix) && (!end || k < end)).sort(); if (reverse) K.reverse(); return new Map(K.slice(0, limit).map((k) => [k, structuredClone(M.get(k))])); } }; g.transaction = (fn) => fn(g); return g; };
env.BOT = { fetch: (u, o) => BOT.fetch(new Request(u, o), benv, wait) };
env.LIVE = { idFromName: (n) => n, get: (n) => { const O = objs[n] = objs[n] || new SbsnLive({ storage: store() }, env); return { fetch: (u, o) => O.fetch(new Request(u, o)) }; } };
const T = { html: "text/html", mjs: "text/javascript", js: "text/javascript", css: "text/css", json: "application/json", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml" }, cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };
const b = await pw.chromium.launch(fs.existsSync("/opt/pw-browsers/chromium") ? {} : { executablePath: "/usr/bin/google-chrome" }), ctx = await b.newContext({ viewport: { width: 1000, height: 1000 } });
await ctx.addInitScript(`{const D=Date,off=${off};globalThis.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+off)}static now(){return D.now()+off}}}`);
await ctx.addInitScript(() => { if (!localStorage.getItem("sbx-alerts-me")) localStorage.setItem("sbx-alerts-me", JSON.stringify({ e: "ann@example.com", k: "goodkey123" })); });
await ctx.route("**/*", async (r) => { const q = r.request(), u = new URL(q.url()); try {
  if (u.host === "smallball.club") { let p = "docs" + decodeURIComponent(u.pathname); if (p.endsWith("/")) p += "index.html"; return fs.existsSync(p) ? r.fulfill({ body: fs.readFileSync(p), contentType: T[p.split(".").pop()] || "text/plain", headers: cors }) : r.fulfill({ status: 404, body: "" }); }
  const W = /^sbsn-live/.test(u.host) ? [RELAY, env] : /workers\.dev$/.test(u.host) ? [BOT, benv] : null; if (!W) return r.fulfill({ status: 404, body: "", headers: cors });
  if (q.method() === "OPTIONS") return r.fulfill({ status: 204, headers: cors });
  const a = await W[0].fetch(new Request(u.href, q.method() === "POST" ? { method: "POST", body: q.postData(), headers: { "cf-connecting-ip": "1.1.1.1" } } : {}), W[1], wait); return r.fulfill({ status: a.status, body: Buffer.from(await a.arrayBuffer()), headers: { ...Object.fromEntries(a.headers), ...cors } });
} catch (e) { console.log("route", u.href, e.message); return r.fulfill({ status: 500, body: "{}", headers: cors }); } });
const feed = async () => (await RELAY.fetch(new Request("https://r.test/rips"), env, wait)).json(), until = async (fn, ms = 40000) => { for (let i = 0; i < ms / 500; i++) { const x = await fn(); if (x) return x; await new Promise((r) => setTimeout(r, 500)); } return null; };
const p = await ctx.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.setDefaultTimeout(9000);
await p.goto("https://smallball.club/cards/open/"); await p.waitForSelector("#sbOp"); ok(true, "the Rip page offers SBSN in the Christmas box");
await p.click("#sbOp"); await p.waitForSelector("#sbNm"); ok(await p.isChecked("#sbOn"), "pulls show unless you switch them off"); await p.fill("#sbNm", "Ann Example"); await p.click("#sbSv"); await p.waitForFunction(() => /Saved/.test(document.body.innerText)); ok(await p.inputValue("#sbNm") === "Ann", "a full name saves as the first name");
await p.locator("#sbNm").scrollIntoViewIfNeeded(); await p.screenshot({ path: OUT + "/rip-box.png" });
const rip = async () => { await p.click("#pk"); await p.waitForSelector("#deck"); for (let i = 0; i < 60 && await p.locator("#btns").isHidden(); i++) { await p.evaluate(() => { const d = document.querySelector("#deck"); if (d && !d.dataset.busy) d.click(); }); await p.waitForTimeout(300); } };
await p.click("button[data-x]"); await p.waitForTimeout(800); ok(!(await feed()).packs.length, "nothing on the broadcast while the pack is still closed"); await p.screenshot({ path: OUT + "/rip-pack.png" });
await rip(); ok(await p.locator("#btns").isVisible(), "the pack is ripped to the last card"); await p.screenshot({ path: OUT + "/rip-done.png" });
let r = await until(async () => { const x = await feed(); return x.packs.length ? x : null; }); ok(r && r.packs[0].who === "Ann" && r.packs[0].src === "xmas" && r.packs[0].no === 1 && r.packs[0].n >= 12, "SBSN's feed shows Ann's pack 1: " + (r ? r.packs[0].cards[0].n : "nothing"));
await p.click(".bk-cv"); await p.locator(".bk-page .slot:not(.bk-gh), #mineB .slot, #mineBox .slot").first().click(); await p.waitForSelector("[data-sho]"); await p.click("[data-sho]"); await p.waitForSelector("[data-ln]"); await p.screenshot({ path: OUT + "/rip-show.png" }); await p.click('[data-ln="3"]'); await p.waitForFunction(() => /on its way/.test(document.body.innerText)).catch(() => {});
r = await until(async () => { const x = await feed(); return x.show.length ? x : null; }, 8000); ok(r && r.show[0].line === 3 && r.show[0].who === "Ann", "Show it off puts the card and the line on SBSN");
await p.keyboard.press("Escape"); await p.mouse.click(5, 5);
const o = await ctx.newPage(); o.on("pageerror", (e) => errs.push("board: " + e.message)); await o.setViewportSize({ width: 1280, height: 720 }); await o.goto("https://smallball.club/cards/party/"); ok(await o.waitForFunction(() => /ANN/i.test(document.body.innerText) && /opened a/i.test(document.body.innerText) || /MAKE ME AN OFFER/i.test(document.body.innerText), null, { timeout: 15000 }).then(() => 1, () => 0), "the party board shows it"); await o.waitForTimeout(1500); await o.screenshot({ path: OUT + "/board.png" });
await p.bringToFront(); await p.click("#sbOn"); await p.waitForFunction(() => /off the broadcast/.test(document.body.innerText)); r = await until(async () => { const x = await feed(); return x.packs.length ? null : x; }, 9000); ok(r && !r.show.length && r.tot.packs === 1, "switched off: gone from the feed at once, still in the totals");
ok(!errs.length, "no page errors " + errs.join(" | ")); await b.close(); console.log(fails ? "\n" + fails + " failed" : "\nAll good · pictures in " + OUT); process.exit(fails ? 1 : 0);
