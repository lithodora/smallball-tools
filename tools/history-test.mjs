// 🧬 Team History tests: the robot's rules (scripts/history.mjs), the bot's /history route with a fake KV, and the page
// itself in Chrome when playwright is around. Run from the repo root: node tools/history-test.mjs
import fs from "fs"; import http from "http"; import path from "path"; import { createRequire } from "module"; import { execSync } from "child_process";
import { see, build, hash, champName, finder, clubHash, safeName, shown } from "../scripts/history.mjs";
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
ok(champName("Country Bumpkin") === "Country Bumpkin" && champName("Ann Lee") === "Ann" && champName("ann lee") === "ann", "first-name rule");
const D = JSON.parse(fs.readFileSync("docs/history/clubs.json")); { const L = Object.values(D.clubs).flatMap((c) => [...c.ch.map((x) => x.w), ...(c.old || []).map((o) => o[2])]).concat(D.log.flatMap((l) => [l[2], l[4]])).filter(Boolean), B = JSON.parse(fs.readFileSync("docs/history/base.json")), H = JSON.parse(fs.readFileSync("docs/history/handoffs.json")); const bad = [...L.filter((x) => safeName(x) !== x && champName(x) !== x), ...Object.values(B.clubs).map((b) => b.n).filter((x) => shown(x) !== x), ...H.log.flatMap((x) => [x.fn, x.tn]).filter((x) => shown(x) !== x)]; ok(!bad.length, "no full names in the live files " + [...new Set(bad)].join("; ")); }
ok(!/[\w.]+@\w+\.\w/.test(JSON.stringify(D.log) + JSON.stringify(Object.values(D.clubs).flatMap((c) => c.ch.map((x) => x.w)))), "no email addresses among the owner names in the live file");
const SN = new Map([["9", { k: "9", nick: "Ben", name: "Slip'n'Sliders", h: hash("Ben Carter") }], ["12", { k: "9", nick: "Ben", name: "no name", h: hash("Ben Carter") }], ["13", { k: "13", nick: "Al", name: "Slipn Sliders" }], ["14", { k: "13", nick: "Al", name: "X" }], ["15", { k: "9", nick: "Ben", name: "Y" }], ["16", { k: "15", nick: "Z", name: "Z" }]]);
const FI = finder(SN, { 13: [hash("Older Al")] }), at = (m, h) => FI[parseInt(h.slice(0, 2), 16)][m][h];
ok(at("o", hash("ben carter"))[1] === 9 && at("o", hash("Older Al"))[1] === 13 && !at("c", clubHash("no name")) && !JSON.stringify(FI).includes("Ben"), "name search: full names and past names match, no names stored");
{ const m = finder(new Map([["1", { k: "1", nick: "Mo", name: "A", asleep: 1 }], ["2", { k: "2", nick: "Mo", name: "B", asleep: 0 }]]), {}), h = hash("Mo"); ok(m[parseInt(h.slice(0, 2), 16)].o[h].join() === "2,2,1", "a common name lists accounts playing now first"); }
ok(FI[15].x[15] === 9 && !FI[9].x[9], "a club number that is also someone else's account is pointed at the right owner");
const NM = { "Ann Lee": "Ann", "Ann Lee (XY)": "Ann", "Ace (Ann Lee)": "Ace", 'Ann "Ace" Lee': "Ann", "Ann O\"Lee": "Ann", "Ann (the ace) Lee": "Ann", "Ann (the ace Lee": "Ann", "Ann Lee 2": "Ann", "Ann Lee1995": "Ann", "Coach Ann Lee": "Coach Ann", "Lee, Ann": "Ann", "Ann Lee, Jr.": "Ann", "Ann Lee and Bo Ray": "Ann & Bo", "Ann Lee -XsT-": "Ann", "-XsT- Ann Lee": "Ann", "Ann Bea Cy Dee Eff Lee": "Ann",
  "Slip -XsT-": "Slip -XsT-", "The Country Bumpkin": "The Country Bumpkin", "GiffyLube (SuperBallz)": "GiffyLube (SuperBallz)", "Sonic 99": "Sonic 99", "84 tigers": "84 tigers", "N*S": "N*S", "Big Pimpin": "Big Pimpin", "[247] - Shadow": "[247] - Shadow", "dr_love": "dr_love", "Team Roc": "Team Roc" };
for (const [a, b] of Object.entries(NM)) if (safeName(a) !== b || shown(safeName(a)) !== b) ok(false, `name rule: ${a} -> ${safeName(a)}, not ${b}`); ok(true, Object.keys(NM).length + " name rules checked");
// ---------- bot ----------
const OWN = { 3249: { account_id: 3249, nick: "Slip", clubs: [{ team_id: 3249, name: "Alabama Tide Pride", founded_on: "2001-06-07T00", retired: false }, { team_id: 8897, name: "Terrapin Station", founded_on: "2001-06-09T00", retired: false }] }, 405950: { account_id: 405950, nick: "Ben Carter", clubs: [{ team_id: 405950, name: "The Slip'n'Sliders", founded_on: "2003-08-04T00", retired: true }, { team_id: 405949, name: "no name", founded_on: "2003-08-04T00", retired: true }] } }; OWN[8897] = OWN[3249]; OWN[405949] = OWN[405950];
const realFetch = globalThis.fetch; globalThis.fetch = async (u, o) => { const m = String(u).match(/play\.smallball\.com\/owners\/(\d+)/); return m ? new Response(JSON.stringify(OWN[m[1]] || { error: "no such owner" }), { status: OWN[m[1]] ? 200 : 404 }) : realFetch(u, o); };
const { default: W } = await import("../discord-bot/worker.js"); const st = {};
const KV = { get: async (k) => st[k] ?? null, put: async (k, v) => { st[k] = v; }, delete: async (k) => { delete st[k]; }, list: async ({ prefix }) => ({ keys: Object.keys(st).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
const call = async (b, ip = "1") => (await W.fetch(new Request("https://b.test/history", b ? { method: "POST", body: JSON.stringify(b), headers: { "cf-connecting-ip": ip } } : {}), { CLANS: KV, SHARED_SECRET: "s" }, { waitUntil() {} })).json();
OWN[1008] = { account_id: 1008, nick: "", clubs: [] }; OWN[3249].clubs.push({ team_id: 1008, name: "Teton Powder Pigs", founded_on: "2026-12-01T00", retired: false });
const lookup = async (id) => (await W.fetch(new Request("https://b.test/history?id=" + id, { headers: { "cf-connecting-ip": "7" } }), { CLANS: KV, SHARED_SECRET: "s" }, { waitUntil() {} })).json();
{ const a = await lookup(405949), b = await lookup(5); ok(a.n === "Ben" && a.clubs.length === 2 && b.none === 1, "any club can be looked up, first name only");
  const r = await call({ do: "mine", who: "Slip", aka: "slippay", contact: "me@x.com", clubs: [{ club: 3249, now: true }, { club: "8897", now: true, text: "Bought from a friend" }, { club: "405950", y1: "2006", y2: "2003", as: "Sliders", name: "Ben Carter" }, { club: 77, maybe: true, y1: 1900 }] }, "8");
  ok(r.ok && Object.keys(r.ids).sort().join() === "405950,77,8897", "check my teams: only clubs with something to say are sent");
  ok(!(await call({ do: "mine", who: "Slip", clubs: [{ club: 1, now: true }] }, "8")).ok && !(await call({ do: "mine", who: "", clubs: [{ club: 1 }] }, "8")).ok, "an empty list or no name is refused");
  ok(!(await call({ do: "okall", ids: Object.values(r.ids) }, "8")).ok, "approving them all needs the key"); await call({ do: "okall", key: "s", ids: Object.values(r.ids) });
  const P = await call(), q = P.notes.find((x) => x.club === "405950"); ok(P.notes.length === 3 && q.y1 === 2003 && q.y2 === 2006 && q.name === "Ben" && P.notes.find((x) => x.club === "77").y1 === 0 && !/me@x|slippay/.test(JSON.stringify(P)), "approve all: years in order, contact and other names stay private");
  for (const k of Object.keys(st)) delete st[k]; }
for (const [a, b] of Object.entries(NM)) { OWN[1] = { account_id: 1, nick: a, clubs: [] }; const g = await lookup(1); if (g.n !== b.slice(0, 40)) ok(false, `the bot shows ${a} as ${g.n}`); } delete OWN[1]; ok(true, "the bot follows the same name rules"); for (const k of Object.keys(st)) delete st[k];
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
  await pg.route(/workers\.dev\/history/, async (r) => { const q = r.request(), id = new URL(q.url()).searchParams.get("id"); await r.fulfill({ json: id ? await lookup(id) : await call(q.method() === "POST" ? q.postDataJSON() : null, "5"), headers: { "access-control-allow-origin": "*" } }); });
  await pg.goto(U); await pg.fill("#q", "chaos"); ok(await pg.locator("#hits a").count() > 1, "search finds clubs"); if (shots) await pg.screenshot({ path: shots + "/home.png", fullPage: true });
  await pg.goto(U + "#club-8645"); await pg.waitForSelector(".tl li"); ok(await pg.locator(".tl h3 a").count() === 5, "club 8645 shows five owners"); if (shots) await pg.screenshot({ path: shots + "/club.png", fullPage: true });
  await pg.click("[data-k=gap]"); await pg.fill("#nm", "Pat"); await pg.fill("#s1", "90"); await pg.fill("#wh", "Me"); await pg.click(".go"); await pg.waitForSelector("[role=status]"); ok(await pg.locator("[role=status]").count() === 1, "a note sends");
  await pg.goto(U + "review/"); await pg.fill("#k", "s"); await pg.click("#go"); await pg.click("article .go"); await pg.waitForSelector("text=Nothing waiting"); 
  await pg.goto(U + "#club-8645"); await pg.waitForSelector(".mem"); ok(/Pat, Season 90/.test(await pg.locator(".mem").first().textContent()), "after Approve it shows on the club");
  await pg.setViewportSize({ width: 360, height: 800 }); if (shots) await pg.screenshot({ path: shots + "/phone.png" }); ok(await pg.evaluate(() => document.documentElement.scrollWidth) <= 360, "fits a phone");
  await pg.click(".tl h3 a"); await pg.waitForSelector(".rows"); ok(/clubs? on record/.test(await pg.locator("#top").textContent()), "owner page opens");
  // Check my teams: names -> matches -> numbers -> story -> sent
  const real = [["Slip", 3249], ["Ben Carter", 405950]]; await pg.route("**/find/*.json", (r) => { const x = r.request().url().match(/find\/(\w+)\.json/)[1], o = {}; for (const [n, k] of real) if (hash(n).startsWith(x)) o[hash(n)] = [1, k]; return r.fulfill({ json: { o, c: {}, x: x === "f0" ? { 1008: 3249 } : {} } }); });
  await pg.setViewportSize({ width: 1000, height: 1200 }); await pg.goto(U + "#mine"); await pg.fill("#mw", "Slip"); await pg.fill("#mo", "Nobody99, ben carter"); if (shots) await pg.screenshot({ path: shots + "/w1.png", fullPage: true }); await pg.click("#w1 .go");
  await pg.waitForSelector("[data-pick]"); ok(await pg.locator("[data-pick='3249']").count() === 1 && await pg.locator("[data-pick='405950']").count() === 1, "suggests clubs from the current name and an old full name"); await pg.locator("[data-tickall]").first().click(); await pg.check("[data-pick='405950']"); if (shots) await pg.screenshot({ path: shots + "/w2.png", fullPage: true });
  await pg.click("#w2 .go"); await pg.fill("#mi", "8645"); await pg.click("#add [value=maybe]"); await pg.waitForSelector(".chips li:nth-child(5)"); if (shots) await pg.screenshot({ path: shots + "/w3.png", fullPage: true }); await pg.click("#w3 .go");
  await pg.waitForSelector(".card[data-id='405950']"); ok(await pg.locator("input[value=now]:checked").count() === 3 && await pg.locator("input[value=had]:checked").count() === 1 && await pg.locator("input[value=maybe]:checked").count() === 1, "now, used to and not sure are set for you");
  await pg.fill(".card[data-id='405950'] [data-f=y1]", "2003"); await pg.fill(".card[data-id='405950'] [data-f=tx]", "My first club"); ok(/Send 2 clubs/.test(await pg.locator("#sendm").textContent()), "counts what will be sent"); if (shots) await pg.screenshot({ path: shots + "/w4.png", fullPage: true });
  await pg.setViewportSize({ width: 360, height: 800 }); ok(await pg.evaluate(() => document.documentElement.scrollWidth) <= 360, "the wizard fits a phone"); if (shots) await pg.screenshot({ path: shots + "/w4p.png" });
  await pg.click("#sendm"); await pg.waitForSelector("text=Thanks! Sent 2 clubs"); await pg.reload(); await pg.waitForSelector("text=It will show on the club"); ok(true, "sent, and remembered after a reload");
  await pg.goto(U + "review/"); await pg.fill("#k", "s"); await pg.click("#go"); await pg.click("text=Approve all 2 from Slip"); await pg.waitForSelector("text=Nothing waiting");
  await pg.goto(U + "#club-405950"); await pg.waitForSelector("text=Told by owners"); ok(/Slip had it in 2003/.test(await pg.locator(".mem").first().textContent()), "shows on a club that isn't in our list"); if (shots) { await pg.setViewportSize({ width: 1000, height: 900 }); await pg.screenshot({ path: shots + "/anyclub.png" }); }
  await pg.route("**/history/clubs.json", async (r) => { const d = JSON.parse(fs.readFileSync("docs/history/clubs.json")); delete d.clubs[1008]; await r.fulfill({ json: d }); });
  await pg.goto(U + "#club-1008"); await pg.reload(); await pg.waitForSelector("text=Slip has it now"); ok(/Teton Powder Pigs/.test(await pg.locator("#top").textContent()), "a club number that is also an empty old account still finds the club");
  ok(!errs.length, "no page errors " + errs.join("; ")); await br.close(); srv.close();
}
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
