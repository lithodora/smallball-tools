// 💾 Autosave, automatic put-back, start over, and moving a kit between a computer and a phone. Every host is answered here.
// usage: node tools/autosave-test.mjs [kit folder] [--shots=prefix]      phone / iPad edition: --phone file.user.js | --ipad file.user.js
import { createRequire } from "module"; import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), shot = (process.argv.find((a) => a.startsWith("--shots=")) || "").slice(8), args = process.argv.slice(2).filter((a) => !a.startsWith("--shots="));
const ipad = args[0] === "--ipad", phone = ipad || args[0] === "--phone"; if (phone) args.shift();
const kit = path.resolve(args[0] || path.join(root, "club-kit/extension")), src = phone ? fs.readFileSync(kit, "utf8") : "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x).slice(0, 400))); if (!c) fail++; };
const site = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SmallBall</title><style>body{margin:0;background:#123;color:#eee;font:14px sans-serif}button{border:3px solid red}</style></head><body><header class="top"><div class="wrap"><a class="logo" href="#/">SmallBall</a><nav id="nav" class="main"><a href="#/">Home</a><a href="#/season">Season</a></nav><div id="who"><select id="who-team"><option value="3249">Sliders</option></select><a class="who-me" href="#/my">DugoutDan</a></div></div></header><main id="view"><h1>Season standings</h1></main>${phone ? '<script src="/kit-under-test.js"></script>' : ""}</body></html>`;
const route = (r) => {
  const q = r.request(), u = new URL(q.url()); if (u.protocol === "chrome-extension:") return r.continue();
  if (u.pathname === "/kit-under-test.js") return r.fulfill({ contentType: "text/javascript; charset=utf-8", body: src });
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

// a brand new kit makes no save and nothing is put back
await tab(); await up(); await wait(1200); ok(!(await saves()).length && !(await ls("sbx-put-back")), "a brand new kit: no save, nothing put back");
await put(base); if (phone) await put({ "sbx-store": '{"sbxClubs":[1008,3249],"sbxNotes":{"3249":"hello"},"sbxLogos":{"3249":"data:image/png;base64,AAAA"}}' });
await tab(); await up(); await wait(1000); await hide(); await wait(900);
let S = await saves(), d = S.find(([k]) => /^d:/.test(k)); ok(d && d[1].ls["sbx-trainplan"] === base["sbx-trainplan"] && d[1].ls["sbx-seen-version"], "leaving a page saves the kit", S.map((x) => x[0]));
if (phone) ok(!/sbxLogos/.test(d[1].ls["sbx-store"]) && S.some(([k]) => k === "p:logos"), "…with the logos in one shared copy");
// page storage wiped
await p.evaluate(() => localStorage.clear()); await tab(); await back();
await wait(500); await up(); ok(await ls("sbx-trainplan") === base["sbx-trainplan"] && (await ls("sbx-features")) === base["sbx-features"], "settings wiped: they come back by themselves");
if (phone) ok(/sbxLogos/.test(await ls("sbx-store")) && /1008/.test(await ls("sbx-store")), "…clubs and logos too", await ls("sbx-store"));
await p.waitForSelector("#sbx-sv-line", { timeout: 9000 }).catch(() => {}); ok(/Your kit is back/.test(await p.textContent("#sbx-sv-line").catch(() => "")), "…with one quiet line"); await pic("1-back");
await wait(3000); ok(!(await p.$("#sbx-tour")), "…and no welcome tour");
// never on the trainer
await p.evaluate(() => localStorage.clear()); await tab("https://play.smallball.com/training?x=1"); await wait(2500); ok(!(await ls("sbx-trainplan")), "not on the trainer or a game"); await tab(); await back(); ok(!!(await ls("sbx-trainplan")), "…the next page does it");
if (!phone) {   // the add-on's own copy, when the whole site's data is cleared
  await wait(500); await up(); await p.evaluate(() => new Promise((r) => { localStorage.clear(); const q = indexedDB.deleteDatabase("sbx-kit-save"); q.onsuccess = q.onerror = q.onblocked = r; })); await tab(); await back(); ok(!!(await ls("sbx-trainplan")), "all site data cleared: the add-on's own copy brings it back");
}
await wait(800); await up(); await put({ "sbx-features": '{"radio":false,"clip":false}', "sbx-palette": '{"preset":"midnight"}' });
await tab(); await up(); await wait(800); await open(); await pic("2-window"); const code = await saved();
ok(code.startsWith("SBXKIT1:"), "Save as a file"); ok(await p.evaluate(() => { const b = document.querySelector("#sbx-modal .box"); return b.scrollWidth <= b.clientWidth + 1; }), "the window fits the screen");
await twice('[data-wipe="look"]'); ok((await ls("sbx-features")) === null && !/midnight/.test(await ls("sbx-palette") || "") && !!(await ls("sbx-trainplan")), "Reset switches and look keeps the plans", await ls("sbx-features"));
await p.waitForSelector("#sbx-sv-line", { timeout: 9000 }).catch(() => {}); ok(/reset/.test(await p.textContent("#sbx-sv-line").catch(() => "")), "…and says so"); await wait(400);
await open(); await pic("3-saves"); const rows = await p.$$eval("#sbx-modal [data-sv]", (L) => L.map((b) => b.closest(".row").textContent)); ok(rows.some((t) => /before a reset/.test(t)) && rows.some((t) => /Autosave/.test(t)), "the list has the autosave and the one kept before the reset", rows);
const i = rows.findIndex((t) => /before a reset/.test(t)); await twice(`#sbx-modal [data-sv="${i}"]`); ok(/clip/.test(await ls("sbx-features")) && /midnight/.test(await ls("sbx-palette")), "Go back to this undoes the reset");
await wait(500); await open(); await twice('[data-wipe="all"]'); await wait(1500); ok(!(await ls("sbx-trainplan")) && !!(await ls("sbx-fresh")), "Start fresh clears it");
if (phone) ok(!/sbxNotes/.test(await ls("sbx-store") || ""), "…clubs and notes too");
await tab(); await up(); await wait(2000); ok(!(await ls("sbx-trainplan")), "…and nothing comes back by itself afterwards"); await wait(2500); ok(!!(await p.$("#sbx-tour, [id^=sbx-tour], .sbx-tour, .sbx-lite")), "…the welcome shows like on a new kit");
await open(); await p.fill("#sbx-modal [data-in]", "SBXKIT1:nope"); await p.click("[data-rs]"); ok(/isn't a Club Kit/.test(await p.textContent("#sbx-modal .msg")), "a bad code changes nothing");
await p.fill("#sbx-modal [data-in]", code); await twice("#sbx-modal [data-rs]"); ok(!!(await ls("sbx-trainplan")) && /clip/.test(await ls("sbx-features")), "Restore from a code");
// a kit from the other kind of device: clubs and notes land where this one keeps them
const other = phone ? { v: 1, kit: "1", from: "Chrome extension", at: new Date().toISOString(), ls: { "sbx-tz": "x" }, ext: { sbxClubs: [77], sbxNotes: { 77: "from the computer" } } } : { v: 1, kit: "1", from: "phone edition", at: new Date().toISOString(), ls: { "sbx-tz": "x", "sbx-store": '{"sbxClubs":[77],"sbxNotes":{"77":"from the phone"}}' }, ext: null };
await wait(500); await open(); await p.fill("#sbx-modal [data-in]", "SBXKIT1:" + Buffer.from(JSON.stringify(other)).toString("base64")); await twice("#sbx-modal [data-rs]"); await wait(800);
if (phone) ok(/from the computer/.test(await ls("sbx-store")), "a computer's clubs and notes land on the phone");
else { await open(); const c2 = await saved(); const o = JSON.parse(Buffer.from(c2.slice(8), "base64").toString()); ok(o.ext && o.ext.sbxNotes && o.ext.sbxNotes[77] === "from the phone" && !o.ls["sbx-store"], "a phone's clubs and notes land on the computer", o.ext); }
S = await saves(); ok(S.filter(([k]) => /^k:/.test(k)).length <= 4, "old saves are cleared out", S.map((x) => x[0]));
ok(!errs.length, "no page errors", errs); await ctx.close(); if (br) await br.close();
console.log(fail ? `\n${fail} FAILED` : "\nall good"); process.exit(fail ? 1 : 0);
