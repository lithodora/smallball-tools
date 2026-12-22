// 🧬 Team History tests: the robot's rules (scripts/history.mjs), the bot's /history route with a fake KV, and the page
// itself in Chrome when playwright is around. Run from the repo root: node tools/history-test.mjs
import fs from "fs"; import http from "http"; import path from "path"; import { createRequire } from "module"; import { execSync } from "child_process";
import { see, build, hash, champName } from "../scripts/history.mjs";
let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
// ---------- robot ----------
const S = [484, 485, 486].map((n, i) => ({ n, opened: new Date(Date.UTC(2026, 10, 21) + i * 14 * 864e5).toISOString(), rows: [] }));
const M = { base: {}, alias: {}, log: [] };
see(M, "50", { k: 1000, nick: "Al", name: "Old", f: "2002-01-01", since: "2004-01-01" }, "2026-12-12");
see(M, "50", { k: 1000, nick: "Albert", name: "Old" }, "2026-12-13"); ok(M.log.length === 0, "a new name on the same account isn't a handoff");
see(M, "50", { k: 2000, nick: "Bo", name: "New" }, "2026-12-20"); see(M, "50", { k: 2000, nick: "Bo", name: "New" }, "2026-12-21"); ok(M.log.length === 1 && M.log[0].from === "1000" && !M.base[50].since, "a new account is, once");
see(M, "60", { k: 60, nick: "x@y.com", name: "Mail", f: "2003-01-01" }, "2026-12-12"); see(M, "61", { k: 717001, nick: "Cy", name: "Fresh", f: "2026-12-01" }, "2026-12-12");
S[0].rows.push({ team_id: 50, owner_nick: "-XsT-Al", name: "Old" });
const R = build({ ...M, base: M.base, seasons: S, champs: [{ s: 20, id: 61, name: "Long ago", tr: "Zed" }, { s: 30, id: 50, name: "First", tr: "Zed" }] });
const w = (c) => c.ch.map((x) => x.w || x.g).join(" < ");
ok(w(R[50]) === "Bo < Albert < between < Zed < start", "timeline: " + w(R[50]));
ok(!M.base[60].n.includes("@"), "an email address used as a name is never shown");
ok(w(R[61]) === "Cy" && R[61].old[0][1] === "Long ago", "a reissued number keeps the old club apart");
ok(hash("-XsT-Slip") === hash("Slip") && hash("Slip -XsT-") === hash("slip") && hash("N*S") !== hash("NoS"), "clan tags don't make a new owner");
ok(champName("Country Bumpkin") === "Country Bumpkin" && champName("Nelson Almodovar") === "Nelson", "first-name rule");
const D = JSON.parse(fs.readFileSync("docs/history/clubs.json")); ok(!/[\w.]+@\w+\.\w/.test(JSON.stringify(D.log) + JSON.stringify(Object.values(D.clubs).flatMap((c) => c.ch.map((x) => x.w)))), "no email addresses among the owner names in the live file");
// ---------- bot ----------
const { default: W } = await import("../discord-bot/worker.js"); const st = {};
const KV = { get: async (k) => st[k] ?? null, put: async (k, v) => { st[k] = v; }, delete: async (k) => { delete st[k]; }, list: async ({ prefix }) => ({ keys: Object.keys(st).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
const call = async (b, ip = "1") => (await W.fetch(new Request("https://b.test/history", b ? { method: "POST", body: JSON.stringify(b), headers: { "cf-connecting-ip": ip } } : {}), { CLANS: KV, SHARED_SECRET: "s" }, { waitUntil() {} })).json();
const base = { do: "send", club: "8645", ch: "a974", who: "Jo Smith", contact: "jo@example.com" };
ok((await call({ ...base, kind: "mem", text: "We <b>won</b>" })).ok, "a memory is sent"); ok(!(await call({ ...base, kind: "mem", text: "" })).ok && !(await call({ ...base, who: "", kind: "me" })).ok && !(await call({ ...base, kind: "zzz" })).ok, "empty or odd notes refused");
ok((await call()).notes.length === 0, "nothing shows before approval"); ok(!(await call({ do: "all", key: "x" })).ok && !(await call({ do: "ok", id: "1" })).ok, "no key, no review");
const n = (await call({ do: "all", key: "s" })).all[0]; await call({ do: "ok", key: "s", id: n.id }); const pub = await call();
ok(pub.notes.length === 1 && pub.notes[0].who === "Jo" && !JSON.stringify(pub).includes("example.com") && !pub.notes[0].text.includes("<"), "approved note shows, first name only, no contact, no HTML");
await call({ do: "no", key: "s", id: n.id }); ok((await call()).notes.length === 0 && (await call({ do: "all", key: "s" })).all.length === 1, "taking it down keeps it on file");
await call({ do: "drop", key: "s", id: n.id }); ok((await call({ do: "all", key: "s" })).all.length === 0, "deleted for good");
let l; for (let i = 0; i < 7; i++) l = await call({ ...base, kind: "me" }, "9"); ok(/one hour/.test(l.error || ""), "7th note in an hour refused");
// ---------- page ----------
let pw = null; try { const req = createRequire(import.meta.url); for (const p of ["playwright", "playwright-core", execSync("npm root -g").toString().trim() + "/playwright"]) { try { pw = req(p); break; } catch {} } } catch {}
if (!pw) console.log("(no playwright: page not checked)");
else {
  const srv = http.createServer((q, r) => { let f = path.join("docs", decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; try { const b = fs.readFileSync(f); r.setHeader("content-type", { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" }[path.extname(f)] || "application/octet-stream"); r.end(b); } catch { r.statusCode = 404; r.end(); } }).listen(0);
  const U = `http://localhost:${srv.address().port}/history/`, br = await pw.chromium.launch(), pg = await br.newPage({ viewport: { width: 1000, height: 1200 } }), errs = [], shots = process.env.SHOTS;
  pg.on("pageerror", (e) => errs.push(e.message)); for (const k of Object.keys(st)) delete st[k];
  await pg.route((u) => u.hostname !== "localhost", (r) => r.abort());
  await pg.route("**/smallball-bot.bamafan425.workers.dev/history", async (r) => { const q = r.request(); await r.fulfill({ json: await call(q.method() === "POST" ? q.postDataJSON() : null, "5"), headers: { "access-control-allow-origin": "*" } }); });
  await pg.goto(U); await pg.fill("#q", "chaos"); ok(await pg.locator("#hits a").count() > 1, "search finds clubs"); if (shots) await pg.screenshot({ path: shots + "/home.png", fullPage: true });
  await pg.goto(U + "#club-8645"); await pg.waitForSelector(".tl li"); ok(await pg.locator(".tl h3 a").count() === 5, "club 8645 shows five owners"); if (shots) await pg.screenshot({ path: shots + "/club.png", fullPage: true });
  await pg.click("[data-k=gap]"); await pg.fill("#nm", "Pat"); await pg.fill("#s1", "90"); await pg.fill("#wh", "Me"); await pg.click(".go"); await pg.waitForSelector("[role=status]"); ok(await pg.locator("[role=status]").count() === 1, "a note sends");
  await pg.goto(U + "review/"); await pg.fill("#k", "s"); await pg.click("#go"); await pg.click("article .go"); await pg.waitForSelector("text=Nothing waiting"); 
  await pg.goto(U + "#club-8645"); await pg.waitForSelector(".mem"); ok(/Pat, Season 90/.test(await pg.locator(".mem").first().textContent()), "after Approve it shows on the club");
  await pg.setViewportSize({ width: 360, height: 800 }); if (shots) await pg.screenshot({ path: shots + "/phone.png" }); ok(await pg.evaluate(() => document.documentElement.scrollWidth) <= 360, "fits a phone");
  await pg.click(".tl h3 a"); await pg.waitForSelector(".rows"); ok(/clubs? on record/.test(await pg.locator("#top").textContent()), "owner page opens");
  ok(!errs.length, "no page errors " + errs.join("; ")); await br.close(); srv.close();
}
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
