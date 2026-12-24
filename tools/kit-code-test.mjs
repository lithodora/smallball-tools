// ☁️ The online copy: turn on, code, wipe everything, get it back with the code, erase. The bot is the real worker.js on a pretend store.
// usage: node tools/kit-code-test.mjs [kit folder] [--shots=prefix]      phone / iPad edition: --phone file.user.js | --ipad file.user.js
import { createRequire } from "module"; import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), shot = (process.argv.find((a) => a.startsWith("--shots=")) || "").slice(8), args = process.argv.slice(2).filter((a) => !a.startsWith("--shots="));
const ipad = args[0] === "--ipad", phone = ipad || args[0] === "--phone"; if (phone) args.shift();
const kit = path.resolve(args[0] || path.join(root, "club-kit/extension")), src = phone ? fs.readFileSync(kit, "utf8") : "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x).slice(0, 400))); if (!c) fail++; };
const store = new Map(), kvs = new Map(), sent = [];
const CLANS = { async get(k) { return kvs.get(k) ?? null; }, async put(k, v) { kvs.set(k, v); }, async delete(k) { kvs.delete(k); } };
const meta = (k) => { const v = store.get(k); return v ? { key: k, uploaded: v.up, customMetadata: v.o.customMetadata, body: v.b, arrayBuffer: async () => v.b } : null; };
const CLIPVIDS = { async get(k) { return meta(k); }, async head(k) { return meta(k); }, async put(k, b, o) { store.set(k, { b, o, up: new Date() }); }, async delete(k) { for (const x of [].concat(k)) store.delete(x); }, async list({ prefix }) { return { objects: [...store.keys()].filter((k) => k.startsWith(prefix)).map(meta) }; } };
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kcw-")); fs.cpSync(path.join(root, "discord-bot"), dir, { recursive: true }); fs.writeFileSync(path.join(dir, "package.json"), '{"type":"module"}');
const Wk = (await import(url.pathToFileURL(path.join(dir, "worker.js")))).default, bot = (u, o) => Wk.fetch(new Request(u, { ...o, headers: { "cf-connecting-ip": "9" } }), { CLANS, CLIPVIDS }, { waitUntil() {} });
const site = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SmallBall</title><style>body{margin:0;background:#123;color:#eee;font:14px sans-serif}button{border:3px solid red}</style></head><body><header class="top"><div class="wrap"><a class="logo" href="#/">SmallBall</a><nav id="nav" class="main"><a href="#/">Home</a><a href="#/season">Season</a></nav><div id="who"><select id="who-team"><option value="3249">Sliders</option></select><a class="who-me" href="#/my">DugoutDan</a></div></div></header><main id="view"><h1>Season standings</h1></main>${phone ? '<script src="/kit-under-test.js"></script>' : ""}</body></html>`;
const route = async (r) => {
  const q = r.request(), u = new URL(q.url()); if (u.protocol === "chrome-extension:") return r.continue();
  if (u.pathname === "/kit-under-test.js") return r.fulfill({ contentType: "text/javascript; charset=utf-8", body: src });
  if (u.pathname === "/kitsave") { const b = q.postDataBuffer(); if (b) sent.push(b); const a = await bot(q.url(), { method: q.method(), body: b || undefined }); return r.fulfill({ status: a.status, headers: Object.fromEntries(a.headers), body: Buffer.from(await a.arrayBuffer()) }); }
  if (u.host !== "play.smallball.com") return r.fulfill({ contentType: "application/json", body: "{}" });
  return q.resourceType() === "document" ? r.fulfill({ contentType: "text/html", body: site }) : r.fulfill({ contentType: "application/json", body: "{}" });
};
const exe = "/usr/bin/google-chrome"; let ctx, br;
if (phone) { br = await pw.chromium.launch({ executablePath: exe, headless: true, args: ["--no-sandbox"] }); ctx = await br.newContext({ ...pw.devices[ipad ? "iPad Pro 11 landscape" : "iPhone 13"], isMobile: !ipad }); }
else ctx = await pw.chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "cksv-")), { executablePath: exe, headless: true, viewport: { width: 1400, height: 860 }, args: [`--disable-extensions-except=${kit}`, `--load-extension=${kit}`, "--no-sandbox", "--headless=new"], ignoreDefaultArgs: ["--disable-extensions"] });
await ctx.route("**/*", route);
let p, errs = [];
const HOME = "https://play.smallball.com/#/season", wait = (ms) => p.waitForTimeout(ms);
const tab = async (u = HOME) => { if (p) await p.close(); p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message)); await p.goto(u); };
const up = () => p.waitForFunction(() => document.getElementById("sbx-set-launch") || document.getElementById("sbx-menubtn"), null, { timeout: 30000 });
const ls = (k) => p.evaluate((k) => localStorage.getItem(k), k), pic = async (n) => { if (shot) await p.screenshot({ path: `${shot}-${n}.png` }); };
// put back = the settings are there and the page has reloaded
const back = async () => { for (let i = 0; i < 40; i++) { await wait(250); if (await p.evaluate(() => localStorage.getItem("sbx-trainplan") && sessionStorage.getItem("sbx-put-back") && document.readyState === "complete" && performance.getEntriesByType("navigation")[0].type === "reload").catch(() => 0)) return; } };
const put = (o) => p.evaluate((o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); }, o);
const saves = () => p.evaluate(() => new Promise((res) => { const q = indexedDB.open("sbx-kit-save", 1); q.onupgradeneeded = () => q.result.createObjectStore("s"); q.onsuccess = () => { const s = q.result.transaction("s").objectStore("s"), a = s.getAllKeys(), b = s.getAll(); b.onsuccess = () => { res(a.result.map((k, i) => [k, b.result[i]])); q.result.close(); }; }; }));
// the add-on has its own view of the page, so there the first save (20 seconds in) is waited for instead
const hide = () => !phone ? wait(20500) : p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
const open = async () => {
  await p.evaluate(() => document.querySelectorAll("#sbx-tour, .sbx-lite").forEach((n) => n.remove()));
  await p.evaluate(() => (document.getElementById("sbx-set-launch") || document.getElementById("sbx-menubtn")).click()); await wait(500);
  if (!(await p.$("[data-t=backup]"))) await p.evaluate(() => [...document.querySelectorAll("#sbx-menu button, #sbx-menu a")].find((b) => /settings/i.test(b.textContent)).click());
  await p.waitForSelector("[data-t=backup]", { state: "attached" }); await p.evaluate(() => document.querySelector("[data-t=backup]").click()); await p.waitForSelector("#sbx-modal [data-cp]:not([disabled])"); await wait(400);
};
const saved = async () => { const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#sbx-modal [data-dl]")]); return fs.readFileSync(await dl.path(), "utf8"); };
const twice = async (sel) => { const n = p.waitForNavigation({ timeout: 15000 }); await p.click(sel); await wait(200); await p.click(sel); await n; await up(); };
const base = { "sbx-tour-v1": "1", "sbx-seen-version": "9999.0", "sbx-features": '{"radio":false}', "sbx-trainplan": '{"3249":{"n":"BP to 90"}}', "sbx-dt-sale": "1", "sbx-tnpromo-at": String(Date.now()), "sbx-grumpy-ad": "1", "sbx-pops": '{"mode":"once","mute":["new","tnp","sbsn","chn","clan","logo","cfb","ssty","pgt","mykit"],"seen":{}}' };
const pops = "sbx-pops";

// the bot by itself
const U = "https://b.test/kitsave", id = "a".repeat(40), t1 = "1".repeat(64), t2 = "2".repeat(64), big = new Uint8Array(100);
ok((await bot(U + "?id=" + id)).status === 404 && (await bot(U + "?id=zz")).status === 400, "bot: nothing there, and a bad name is refused");
ok((await bot(`${U}?id=${id}&t=${t1}&do=put`, { method: "POST", body: big })).status === 200 && (await bot(U + "?id=" + id)).status === 200, "bot: keeps a copy");
ok((await bot(`${U}?id=${id}&t=${t2}&do=put`, { method: "POST", body: big })).status === 403 && (await bot(`${U}?id=${id}&t=${t2}&do=drop`, { method: "POST" })).status === 403, "bot: only the code's owner can change or erase it");
ok((await bot(`${U}?id=${"b".repeat(40)}&t=${t1}&do=put`, { method: "POST", body: new Uint8Array(1200001) })).status === 413, "bot: too big is refused");
let last = 0; for (let i = 0; i < 13; i++) last = (await bot(`${U}?id=${"c".repeat(38) + String(i).padStart(2, "0")}&t=${t1}&do=put`, { method: "POST", body: big })).status; ok(last === 429, "bot: a flood of new copies is stopped"); store.clear(); kvs.clear();

await tab(); await up(); await put(base); await put({ "sbx-tcodes": '["SECRET-TICKET"]', "sbx-al": '{"e":"me@x.test","k":"KEY"}', "sbx-clan": '{"key":"CLANKEY"}' }); if (phone) await put({ "sbx-store": '{"sbxNotes":{"3249":"hello"}}' });
await tab(); await up(); await wait(1500); ok(!sent.length, "off to start: nothing is sent"); await open(); await pic("1-off");
await p.click('[data-clx="on"]'); await p.waitForSelector("[data-clc]"); await wait(600); const code = await p.textContent("[data-clc]"); ok(/^([A-Z2-9]{4}-){3}[A-Z2-9]{4}$/.test(code) && sent.length === 1 && store.size === 1, "Turn on makes a code and sends one copy", code);
ok(await p.evaluate(() => { const b = document.querySelector("#sbx-modal .box"); return b.scrollWidth <= b.clientWidth + 1; }), "the window fits the screen"); await p.evaluate(() => document.querySelector("[data-cl]").scrollIntoView({ block: "center" })); await pic("2-on");
ok(!/sbx-|BP to 90|SECRET/.test(sent[0].toString("latin1")) && !JSON.stringify([...store.keys()]).includes(code), "what is sent can't be read");
// everything on the device gone
const wipe = () => p.evaluate(() => new Promise((r) => { localStorage.clear(); const q = indexedDB.deleteDatabase("sbx-kit-save"); q.onsuccess = q.onerror = q.onblocked = r; }));
await wipe(); if (!phone) { const w = ctx.serviceWorkers()[0] || await ctx.waitForEvent("serviceworker", { timeout: 8000 }); await w.evaluate(() => new Promise((r) => chrome.storage.local.clear(r))); }
await tab(); await up(); await wait(1500); ok(!(await ls("sbx-trainplan")), "wiped: a brand new kit"); await wait(2500); await open();
await p.fill("#sbx-modal [data-in]", "AAAA-BBBB-CCCC-DDDD"); await p.click("[data-rs]"); await wait(800); ok(/No online copy/.test(await p.textContent("#sbx-modal .msg")), "a wrong code says so");
await p.fill("#sbx-modal [data-in]", " " + code.toLowerCase().replace(/-/g, " ")); await p.click("[data-rs]"); await p.waitForFunction(() => /Press again/.test(document.querySelector("#sbx-modal .msg").textContent)); const n = p.waitForNavigation({ timeout: 15000 }); await p.click("[data-rs]"); await n; await up();
ok(await ls("sbx-trainplan") === base["sbx-trainplan"] && (await ls("sbx-features")) === base["sbx-features"], "the code brings the kit back, typed any way"); if (phone) ok(/hello/.test(await ls("sbx-store")), "…clubs and notes too");
ok(!(await ls("sbx-tcodes")) && !(await ls("sbx-al")) && !(await ls("sbx-clan")), "sign-ins and ticket codes were never in it"); ok(JSON.parse(await ls("sbx-cloud") || "{}").c === code.replace(/-/g, ""), "the device carries on with that copy");
await wait(600); await open(); await wait(4500); await p.click('[data-clx="now"]'); await wait(800); ok(sent.length === 2, "Send it now", await p.textContent("#sbx-modal .msg"));
await p.click('[data-clx="off"]'); await wait(200); await p.click('[data-clx="off"]'); await wait(1000); ok(!store.size && !(await ls("sbx-cloud")) && !!(await p.$('[data-clx="on"]')), "Turn off erases it");
ok(!errs.length, "no page errors", errs); await ctx.close(); if (br) await br.close();
console.log(fail ? `\n${fail} FAILED` : "\nall good"); process.exit(fail ? 1 : 0);
