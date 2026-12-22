// 📣 "I could use some SBSN right now" tests: the relay's /want with fake storage, the bot's heads-up, the health report's
// section, and the page in Chrome when playwright is around. Run from the repo root: node tools/sbsn-want-test.mjs
import fs from "fs"; import http from "http"; import os from "os"; import path from "path"; import vm from "vm"; import { createRequire } from "module"; import { execSync } from "child_process"; import { pathToFileURL } from "url";
let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
// ---------- relay ----------
let T = Date.parse("2026-12-22T19:10:00Z"), tw = false; const RD = Date; Date.now = () => T;
const realFetch = globalThis.fetch, posts = []; let discord = 200;
globalThis.fetch = async (u, o) => {
  u = String(u);
  if (u.includes("gql.twitch.tv")) return tw === null ? new Response("no", { status: 500 }) : Response.json({ data: { user: { followers: { totalCount: 40 }, stream: tw ? { id: "1", type: "live", viewersCount: 3, title: "x", createdAt: "2026-12-22T00:00:00Z" } : null } } });
  if (u.includes("discord.com")) { posts.push([u, JSON.parse(o.body)]); return new Response("{}", { status: discord }); }
  return realFetch(u, o);
};
const { default: BOT } = await import("../discord-bot/worker.js");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "want-")), f = path.join(dir, "relay.mjs");
fs.writeFileSync(f, fs.readFileSync("sbsn-live/worker.js", "utf8").replace("import { DurableObject } from 'cloudflare:workers';", "class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }"));
const { SbsnLive, default: RELAY } = await import(pathToFileURL(f).href);
const st = new Map(), storage = { get: async (k) => (Array.isArray(k) ? new Map(k.filter((x) => st.has(x)).map((x) => [x, structuredClone(st.get(x))])) : structuredClone(st.get(k))), put: async (k, v) => { st.set(k, structuredClone(v)); }, delete: async (k) => { for (const x of [].concat(k)) st.delete(x); }, list: async ({ prefix, start, end, reverse }) => { const L = [...st].filter(([k]) => k.startsWith(prefix) && (!start || k >= start) && (!end || k < end)).sort((a, b) => (a[0] < b[0] ? -1 : 1)); return new Map(reverse ? L.reverse() : L); } };
const botEnv = { BOT_TOKEN: "t", LOGO_CHANNEL: "123" };
const obj = new SbsnLive({ storage }, { SBSN_KEY: "sk", BOT: { fetch: (u, o) => BOT.fetch(new Request(u, o), botEnv, { waitUntil() {} }) } });
const env = { LIVE: { idFromName: (n) => n, get: (n) => ({ fetch: (u, o) => { if (n !== "want") throw new Error("wrong object " + n); return obj.fetch(new Request(u, o)); } }) } };
globalThis.caches = { default: { match: async () => null, put: async () => {} } };
const ask = async (v, from, ip = v) => (await RELAY.fetch(new Request("https://r.test/want", { method: "POST", headers: { "cf-connecting-ip": ip }, body: JSON.stringify({ v, from }) }), env, { waitUntil() {} })).json();
const see = async () => (await RELAY.fetch(new Request("https://r.test/want"), env, { waitUntil() {} })).json();
let r = await see(); ok(r.ok && r.live === false && r.now === 0 && r.asks === 0 && r.daily.length === 15 && r.daily[14][0] === "2026-12-22", "empty: Twitch off, nobody asking");
r = await ask("person1", "hill"); ok(r.counted && r.now === 1 && r.today === 1 && r.from.hill === 1 && r.heat[2][14] === 1, "first ask counts, on Tuesday 2 PM Eastern");
r = await ask("person1", "hill"); ok(r.ok && !r.counted && r.asks === 1, "a second press inside 2 hours doesn't count again");
r = await ask("person2", "<b>"); ok(r.from.site === 1 && posts.length === 0, "an unknown source is 'site'; 2 people don't bother Slip");
discord = 500; await ask("person3", "farm"); ok(posts.length === 1 && !st.has("told"), "a heads-up that failed isn't marked as sent"); discord = 200;
r = await ask("person4", "tourney"); ok(posts.length === 2 && /4 people want a live SBSN broadcast/.test(posts[1][1].embeds[0].title) && posts[1][0].includes("/channels/123/") && !JSON.stringify(posts[1]).includes("person"), "the next ask tells Slip, numbers only");
await ask("person5", "hill"); ok(posts.length === 2, "one heads-up per 6 hours");
ok(!(await see()).asks.toString().includes("person") && !JSON.stringify(await see()).includes("person1"), "ids never leave the relay");
ok(!(await ask("NOPE!", "hill")).ok, "a bad id is refused");
let n = 0; for (let i = 0; i < 6; i++) if ((await ask("crowd" + i, "hill", "9.9.9.9")).counted) n++; ok(n === 4, "one address counts for 4 people at most");
tw = true; T += 61000; r = await ask("person6", "hill"); ok(r.live === true && r.counted === false && !JSON.stringify([...st]).includes("person6"), "while Twitch is live nothing counts");
tw = null; T += 61000; r = await ask("person7", "hill"); ok(r.live === null && r.counted, "if Twitch can't be checked, the ask still counts");
tw = false; T += 3 * 3600e3; r = await see(); ok(r.now === 0 && r.today === 10, "after 2 hours 'right now' empties, today stays");
T = Date.parse("2026-12-23T04:30:00Z"); await ask("person1", "hill"); r = await see(); ok(r.heat[2][23] === 1 && r.today === 10 && r.asks === 11, "11:30 PM Eastern is still the same day");
T = Date.parse("2026-12-24T18:00:00Z"); r = await see(); ok(r.daily[12][1] === 10 && r.daily[13][1] === 0 && r.daily[11][1] === null && r.today === 0, "daily line: null before the first ask, 0 on a quiet day");
ok((await BOT.fetch(new Request("https://smallball-bot.bamafan425.workers.dev/sbsn/want", { method: "POST", body: '{"now":9}' }), botEnv, {})).status === 403, "the internet can't make the bot post");
const post = async (b, ip = "5.5.5.5") => (await RELAY.fetch(new Request("https://r.test/want", { method: "POST", headers: { "cf-connecting-ip": ip }, body: JSON.stringify(b) }), env, { waitUntil() {} })).json();
ok(!(await post({ do: "note", v: "person1", p: ["zzz"], x: " " })).ok, "an empty answer is refused");
await post({ do: "note", v: "person1", p: ["hill"], x: "first" }); T += 1000; await post({ do: "note", v: "person1", p: ["hill", "chat"], x: "More <b>Hill</b> games", n: "Al" }); await post({ do: "note", v: "person2", p: ["hill"] });
ok(!(await post({ do: "notes", key: "no" })).ok && !(await post({ do: "notes" })).ok && !JSON.stringify(await see()).includes("Hill"), "answers aren't public");
const NT = await post({ do: "notes", key: "sk" }); ok(NT.total === 2 && NT.picks.hill === 2 && NT.picks.chat === 1 && !/person|</.test(JSON.stringify(NT)), "the key reads them: a second answer replaces the first, no ids, no HTML");
r = await post({ do: "no", v: "person8", from: "npro" }, "7.7.7.7"); ok(r.counted && !(await post({ do: "no", v: "person8", from: "npro" }, "7.7.7.7")).counted && !(await post({ do: "no", v: "person9", from: "hill" })).ok, "a No to a nudge counts once, and only from a nudge");
{ const was = (await see()).asks; r = await ask("person9", "npro", "7.7.7.8"); ok(r.counted && r.from.npro === 1 && r.no.npro === 1 && r.asks === was + 1, "a Yes is an ask; a No isn't"); }
// ---------- health report ----------
{ const g = fs.readFileSync("tournament-script/SmallBallTournament.gs", "utf8"), stub = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : k === "getProperty" ? () => null : k === "getRemainingDailyQuota" ? () => 100 : k === "length" ? 0 : k === "getLastRow" ? () => 0 : k === Symbol.iterator ? [][Symbol.iterator] : stub()), apply: () => stub() });
  const mk = (body, code = 200) => { const c = vm.createContext({ console, Date: RD, UrlFetchApp: { fetch: (u, q) => (q && q.payload ? { getResponseCode: () => code, getContentText: () => JSON.stringify(NT) } : /\/want$/.test(u) ? { getResponseCode: () => code, getContentText: () => JSON.stringify(body) } : { getResponseCode: () => 404, getContentText: () => "" }), fetchAll: (a) => a.map(() => ({ getResponseCode: () => 404 })) }, PropertiesService: stub(), SpreadsheetApp: stub(), Session: stub(), Utilities: { formatDate: (d) => String(d.toISOString()).slice(0, 10), sleep() {} }, CacheService: stub(), LockService: stub(), ScriptApp: stub(), MailApp: stub(), GmailApp: stub(), HtmlService: stub(), ContentService: stub(), Logger: stub() });
    vm.runInContext(g + "\nalTab_=()=>({rows:[]});odGet_=()=>null;deskHist_=()=>[];mailCount_=()=>null;", c); return vm.runInContext("deskReport_('test')", c); };
  const d = mk(await see()); ok(/Asking for a live broadcast/.test(d.html) && /Asking for a live SBSN broadcast/.test(d.html) && /\(2 answers\): Hill games 2, chat 1/.test(d.html) && /Al · /.test(d.html) && /Busiest times \(ET\): Tue 12 PM to 3 PM \(10\), Tue 9 PM to 12 AM \(1\)/.test(d.html), "health report: row, tiles and busiest times");
  if (process.env.SHOTS) fs.writeFileSync(process.env.SHOTS + "/report.html", '<body style="background:#0e1b33;width:600px;font:15px sans-serif;color:#f4ebd9">' + d.html);
  ok(/ProLeague game starts: 1 yes, 1 no \(8 weeks\)/.test(d.html), "health report: nudge answers");
  ok(/couldn't read the counter/.test(mk({}, 500).html), "health report still goes out when the counter is down"); }
// ---------- page ----------
let pw = null; { const req = createRequire(import.meta.url); for (const p of ["playwright", "playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = req(p); break; } catch {} } }
if (!pw) console.log("(no playwright: page not checked)");
else {
  const srv = http.createServer((q, s) => { let p = path.join("docs", decodeURIComponent(q.url.split("?")[0])); if (p.endsWith("/")) p += "index.html"; try { const b = fs.readFileSync(p); s.setHeader("content-type", { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" }[path.extname(p)] || "application/octet-stream"); s.end(b); } catch { s.statusCode = 404; s.end(); } }).listen(0);
  const br = await pw.chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined }), errs = [], shots = process.env.SHOTS;
  const heat = Array.from({ length: 7 }, (_, w) => Array.from({ length: 24 }, (_, h) => (h > 18 && w > 3 ? w + h - 20 : h === 12 && w === 2 ? 2 : 0)));
  const base = { ok: true, live: false, now: 2, today: 3, asks: 41, people: 12, days: 56, heat, from: {}, last: 1, t: 1 };
  for (const [name, w] of [["phone", 390], ["computer", 1100]]) {
    const cx = await br.newContext({ viewport: { width: w, height: 900 } }), pg = await cx.newPage(); let G = base, sent = null, fail = false;
    pg.on("pageerror", (e) => errs.push(String(e)));
    await pg.route("**/*", (x) => { const u = x.request().url(); if (u.startsWith("http://localhost")) return x.continue(); if (!u.endsWith("/want")) return x.abort(); if (x.request().method() === "POST") { if (fail) return x.abort(); sent = JSON.parse(x.request().postData()); G = { ...base, now: 3 }; return x.fulfill({ json: { ...G, counted: true } }); } return x.fulfill({ json: G }); });
    const U = `http://localhost:${srv.address().port}/sbsn/want/?from=farm`; await pg.goto(U); await pg.waitForSelector("td");
    ok(await pg.textContent("#n") === "2 people want a broadcast right now." && !sent && !(await pg.isVisible("#fb")), name + ": opening the page counts nobody");
    ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + ": nothing runs off the side"); if (shots) await pg.screenshot({ path: `${shots}/want-${name}.png`, fullPage: true });
    fail = true; await pg.click("#go"); await pg.waitForFunction(() => document.querySelector("#err").textContent); ok(await pg.isEnabled("#go"), name + ": a failed press says so and can be tried again"); fail = false;
    await pg.click("#go"); await pg.waitForFunction(() => /You and/.test(document.querySelector("#n").textContent)); ok(sent.from === "farm" && /^[a-z0-9]{16}$/.test(sent.v) && await pg.textContent("#n") === "You and 2 people want a broadcast right now." && await pg.isDisabled("#go"), name + ": the press is sent and shown"); if (shots) await pg.screenshot({ path: `${shots}/want-${name}-asked.png`, fullPage: true });
    await pg.click("#snd"); ok(/Pick something/.test(await pg.textContent("#fe")), name + ": an empty answer isn't sent"); await pg.click("[data-p=hill]"); await pg.fill("#x", "More Hill"); if (shots) await pg.screenshot({ path: `${shots}/want-${name}-note.png`, fullPage: true }); await pg.click("#snd"); await pg.waitForSelector("#fd:visible"); ok(sent.do === "note" && sent.p.join() === "hill" && sent.x === "More Hill" && await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + ": the answer is sent");
    await pg.reload(); await pg.waitForSelector("td"); ok(await pg.isDisabled("#go"), name + ": it remembers you asked");
    G = { ...base, live: true }; await pg.reload(); await pg.waitForSelector("#tw:visible"); ok(!(await pg.isVisible("#go")), name + ": live shows Watch instead"); if (shots) await pg.screenshot({ path: `${shots}/want-${name}-live.png`, fullPage: true });
    await cx.close();
  }
  if (shots) { const p = await br.newPage({ viewport: { width: 620, height: 900 } }); await p.goto("file://" + shots + "/report.html"); await p.screenshot({ path: shots + "/report.png", fullPage: true }); }
  ok(!errs.length, "no page errors " + errs.join(" | ")); await br.close(); srv.close();
}
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
