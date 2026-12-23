// 🎚 Real Stats: when the switches hide every game, the page says so and offers switches that have games.
// Run from the repo root (needs Chrome + playwright-core or playwright): node tools/realstats-switches-test.mjs [screenshot folder]
import fs from "fs"; import http from "http"; import path from "path"; import { createRequire } from "module"; import { execSync } from "child_process";
const req = createRequire(import.meta.url); let pw = null;
for (const m of ["playwright-core", "playwright", execSync("npm root -g").toString().trim() + "/playwright"]) { try { pw = req(m); break; } catch (_) {} }
if (!pw) { console.log("No playwright here."); process.exit(1); }
const shots = process.argv[2]; let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
const TY = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg" };
const srv = http.createServer((q, r) => { let f = path.join("docs", decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TY[path.extname(f)] || "text/plain" }); r.end(e ? "" : d); }); });
await new Promise((r) => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/realstats/`;
const idx = JSON.parse(fs.readFileSync("docs/realstats/index.json")), n = idx.seasons[0].n, clubs = JSON.parse(fs.readFileSync(`docs/realstats/${n}/clubs.json`)).c;
const plClub = Object.entries(clubs).find(([, c]) => c[4]["all-pl"] && c[4]["near-pl"])[0], noPl = Object.entries(clubs).find(([, c]) => !c[4]["all-pl"] && c[4]["good-any"])[0];
const names = JSON.parse(fs.readFileSync(`docs/realstats/${n}/names.json`)).p, man = names.find((r) => r[2] === +plClub)[0];
const b = await pw.chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined });
async function open(hash, sw, size) {
  const c = await b.newContext({ viewport: size || { width: 1280, height: 900 } }); await c.route((u) => u.hostname !== "localhost", (r) => r.abort());
  await c.addInitScript((s) => { if (!sessionStorage.t) { sessionStorage.t = 1; for (const k in s) localStorage.setItem(k, s[k]); } }, Object.assign({ "rs-season": String(n), "rs-match": "good", "rs-league": "pl", "rs-tier": "all" }, sw));
  const p = await c.newPage(); p.errs = []; p.on("pageerror", (e) => p.errs.push(e.message)); await p.goto(U + hash); await p.waitForFunction(() => !document.querySelector("#view .loading"), null, { timeout: 20000 }); await p.waitForTimeout(700); return p;
}
const hint = (p) => p.locator(".swhint").count(), text = (p) => p.locator("#view").innerText();
for (const [w, h] of [["home", "#/"], ["leaders", "#/leaders"], ["hot", "#/hot"], ["parks", "#/parks"], ["park", "#/park/5"], ["clubs", "#/clubs"], ["classics", "#/classics"], ["records", "#/records"], ["advanced", "#/adv"], ["search", "#/q/runs"], ["club", "#/c/" + plClub], ["player", "#/p/" + man]]) {
  const p = await open(h); ok(await hint(p) === 1 && /never marks Pro League/.test(await text(p)) && !/Something went wrong|NaN|undefined/.test(await text(p)) && !p.errs.length, `${w}: Good matches + Pro League gets the suggestion ${p.errs}`);
  if (w === "home") { if (shots) await p.screenshot({ path: shots + "/hint-computer.png" });
    await p.locator(".swhint button").first().click(); await p.waitForTimeout(1200);
    ok(await hint(p) === 0 && await p.locator("#view table tbody tr").count() > 0 && await p.locator('#modes [data-m="near"][aria-pressed="true"]').count() === 1 && await p.locator('#leagues [data-l="pl"][aria-pressed="true"]').count() === 1, "one tap fills the page and keeps Pro League on");
    if (shots) await p.screenshot({ path: shots + "/after-tap.png" });
    await p.reload(); await p.waitForTimeout(1200); ok(await hint(p) === 0, "the pick is remembered"); }
  await p.context().close();
}
for (const [w, h, sw] of [["defaults", "#/", { "rs-league": "any" }], ["Pro League + All games", "#/leaders", { "rs-match": "all" }], ["All time + Pro League + Good matches+", "#/", { "rs-season": "all", "rs-match": "near" }], ["What stats mean", "#/glossary", {}], ["Upsets", "#/upsets", {}], ["Compare with nobody picked", "#/vs", {}]]) {
  const p = await open(h, sw); ok(await hint(p) === 0 && !p.errs.length, w + ": no suggestion when there's nothing wrong " + p.errs); await p.context().close(); }
{ const p = await open("#/c/" + noPl, { "rs-match": "all" }); const t = await p.locator(".swhint").innerText().catch(() => ""); ok(/All leagues/.test(t) && !/Good matches\+/.test(t), "a club with no Pro League games is offered All leagues: " + t.replace(/\s+/g, " ").slice(-120)); await p.context().close(); }
{ const p = await open("#/", {}, { width: 390, height: 844 }); const w = await p.evaluate(() => document.documentElement.scrollWidth); await p.locator(".swhint").scrollIntoViewIfNeeded(); ok(await hint(p) === 1 && w <= 391, "phone: fits, width " + w); if (shots) await p.screenshot({ path: shots + "/hint-phone.png" }); await p.context().close(); }
await b.close(); srv.close(); console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
