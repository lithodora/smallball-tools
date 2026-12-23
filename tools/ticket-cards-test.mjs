// 🎟 Ticket cards end to end (real pages, real bot, fake storage): Slip gives a tournament prize card on cards/fixes/, the winner opens
// and redeems it on the Rip page, it lands on Slip's send list, ✓ Sent clears it. Also the rules (once only, take back, wrong key,
// donated Christmas tickets kept out of the prize list). Needs Playwright + Chrome. Run: node tools/ticket-cards-test.mjs [screenshot folder]
import fs from "fs"; import os from "os"; import path from "path"; import { createRequire } from "module";
const OUT = process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), "tickets-")), rq = createRequire(import.meta.url);
let pw; for (const m of ["playwright", "/opt/node-tools/node_modules/playwright-core"]) try { pw = pw || rq(m); } catch { /* next */ }
let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
const { default: BOT } = await import("../discord-bot/worker.js");
const kv = {}, KV = { get: async (k) => kv[k] ?? null, put: async (k, v) => { kv[k] = v; }, list: async ({ prefix }) => ({ keys: Object.keys(kv).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
const cnt = {}, take = (p) => Array.isArray(p.takes) ? { ok: true, starts: p.takes.map((x) => take(x).start) } : ((cnt[p.key] ||= p.floor || 0), p.max && cnt[p.key] + (p.n || 1) > p.max ? { ok: true, start: 0 } : (cnt[p.key] += p.n || 1, { ok: true, start: cnt[p.key] - (p.n || 1) + 1 }));
// one finished tournament and a small vault, with one ticket that came in during the Christmas donation window
const NOW = Date.now(), DON_AT = Date.parse("2026-12-24T12:00:00Z"), SLUG = "test-cup", FAKE = {
  "tournaments/index.json": { list: [{ slug: SLUG, name: "Test Cup", finished: NOW, start: NOW - 9e6, clubs: 4 }] },
  ["t/" + SLUG + "/bracket.json"]: { name: "Test Cup", done: true, entrants: [], champ: { id: 1046, n: "Maple Heights Mustangs", o: "Mike" }, runner: { id: 1395, n: "Bangtan Analysis Unit", o: "Crez" }, out: [{ id: 1046, n: "Maple Heights Mustangs", place: 1 }, { id: 1414, n: "Powhatan Warriors", place: 3 }] },
  "vault/vault.json": { tickets: [{ id: "71", label: "Stadium: World Park", tier: 1, owner: "Fire Ant", at: 1 }, { id: "72", label: "Name Changer", tier: 2, owner: "Slip", at: 1 }, { id: "73", label: "Quick Train: Pitching", tier: 3, owner: "Slip", at: 1 }, { id: "99", label: "DONATED", tier: 1, owner: "Kind Soul", at: DON_AT }] } };
const file = (p) => FAKE[p] ? JSON.stringify(FAKE[p]) : fs.existsSync("docs/" + p) && fs.statSync("docs/" + p).isFile() ? fs.readFileSync("docs/" + p) : null;
globalThis.fetch = async (u, o) => { u = String(u); const m = u.match(/(?:docs|smallball-tools|smallball\.club)\/((?:cards|hill|tournaments|t|realstats)\/[^?]+)/);
  if (m) { const f = file(m[1]); return f ? new Response(f) : new Response("", { status: 404 }); } if (!o || !o.body) return new Response("", { status: 404 });
  const b = JSON.parse(o.body); if (b.via === "cardtake") return Response.json(take(b));
  const C = { win: ["1046", "1008"], thief: ["1046"], run: ["1395"] }[b.k]; return Response.json(C ? { ok: true, email: b.k + "@example.com", clubs: C } : { ok: false, error: "no" }); };
globalThis.caches = { default: { match: async () => null, put: async () => {} } };
const benv = { CLANS: KV, TOURNEY_URL: "https://tc.test/", SHARED_SECRET: "s" }, wait = { waitUntil() {} };
const api = async (p, o) => (await BOT.fetch(new Request("https://bot.test" + p, { method: "POST", body: JSON.stringify(o), headers: { "cf-connecting-ip": "1.1.1.1" } }), benv, wait)).json();
const adm = (o) => api("/cards/fix", { key: "s", ...o }), who = (k, o) => api("/cards", { email: k + "@example.com", k, ...o });

const T = { html: "text/html", mjs: "text/javascript", js: "text/javascript", css: "text/css", json: "application/json", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml" }, cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };
const b = await pw.chromium.launch(fs.existsSync("/opt/pw-browsers/chromium") ? {} : { executablePath: "/usr/bin/google-chrome" }), ctx = await b.newContext({ viewport: { width: 1000, height: 1000 } });
await ctx.addInitScript(() => { sessionStorage.setItem("sbclan-admin", "s"); if (!localStorage.getItem("sbx-alerts-me")) localStorage.setItem("sbx-alerts-me", JSON.stringify({ e: "win@example.com", k: "win" })); });
await ctx.route("**/*", async (r) => { const q = r.request(), u = new URL(q.url());
  if (u.host === "smallball.club") { let p = decodeURIComponent(u.pathname).slice(1); if (!p || p.endsWith("/")) p += "index.html"; const f = file(p); return f ? r.fulfill({ body: f, contentType: T[p.split(".").pop()] || "text/plain", headers: cors }) : r.fulfill({ status: 404, body: "" }); }
  if (!/^smallball-bot/.test(u.host)) return r.fulfill({ status: 404, body: "", headers: cors }); if (q.method() === "OPTIONS") return r.fulfill({ status: 204, headers: cors });
  const a = await BOT.fetch(new Request(u.href, q.method() === "POST" ? { method: "POST", body: q.postData(), headers: { "cf-connecting-ip": "1.1.1.1" } } : {}), benv, wait); return r.fulfill({ status: a.status, body: Buffer.from(await a.arrayBuffer()), headers: { ...Object.fromEntries(a.headers), ...cors } }); });
const errs = [], open = async (u) => { const p = await ctx.newPage(); p.setDefaultTimeout(9000); p.on("pageerror", (e) => errs.push(e.message)); p.on("dialog", (d) => d.accept()); await p.goto(u); return p; };
const says = (p, re) => p.waitForFunction((s) => new RegExp(s).test(document.body.innerText), re.source).then(() => true, () => false);

ok((await api("/cards/fix", { key: "bad", do: "tkgive", club: "1", what: "x" })).error === "Wrong admin key.", "only Slip's key can give a card");
ok(!(await who("win", { do: "me" })).cards.some((c) => c.g === "tk"), "nobody has a ticket card yet");
const a = await open("https://smallball.club/cards/fixes/"); await a.waitForSelector("[data-tkg]");
ok(await says(a, /Champion's prize: Maple Heights Mustangs/) && await says(a, /Runner-up prize: Bangtan/) && await says(a, /Semifinalist prize: Powhatan/), "champion, runner-up and semifinalist are listed");
ok(!(await a.content()).includes("DONATED"), "a donated Christmas ticket isn't offered as a prize");
ok(await a.locator(".tksel").first().evaluate((s) => s.selectedOptions[0].text) === "Stadium: World Park (from Fire Ant)", "the champion's row starts on a Tier 1 ticket");
await a.screenshot({ path: OUT + "/give.png", fullPage: true });
await a.locator("[data-tkg]").first().click(); ok(await says(a, /Stadium: World Park card given/) && await says(a, /waiting for them to sign in/), "one tap gives the card");
ok((await adm({ do: "tkgive", src: "tour", slug: SLUG, club: "1046", why: "Champion's prize", what: "Name Changer", tid: "72" })).error === "That prize already has a card.", "the same prize can't be given twice");
ok(/already on another/.test((await adm({ do: "tkgive", club: "5", what: "Stadium", tid: "71" })).error), "the same ticket can't be on two cards");
ok(!(await who("run", { do: "me" })).cards.some((c) => c.g === "tk"), "another club's owner doesn't get it");

const p = await open("https://smallball.club/cards/open/"); await p.waitForSelector("[data-tko]"); ok(true, "the winner sees a card waiting"); await p.locator("[data-tko]").scrollIntoViewIfNeeded(); await p.screenshot({ path: OUT + "/waiting.png" });
await p.click("[data-tko]"); await p.click("#pk"); await p.waitForSelector(".fl.up .tk-nm", { timeout: 9000 }); await p.waitForTimeout(1500); await p.screenshot({ path: OUT + "/opened.png" });
ok(await p.locator(".fl.up").innerText().then((t) => /World Park/i.test(t) && /Test Cup/.test(t) && /Donated by Fire Ant/.test(t)), "the card shows the ticket, the tournament and the donor");
await p.locator("[data-tkr]").first().scrollIntoViewIfNeeded(); await p.screenshot({ path: OUT + "/redeem.png" });
const th = await who("thief", { do: "me" }); ok(!th.cards.some((c) => c.g === "tk"), "once it's in a binder nobody else can get it"); ok(!(await who("thief", { do: "tkredeem", tk: "t-test-cup-1046-championsprize", to: "1046" })).ok, "or redeem it");
await p.selectOption("[data-tkt]", "1008"); await p.locator('[data-tkr][data-how=""]').click(); ok(await says(p, /is on its way to/), "the winner redeems it");
ok(!(await who("win", { do: "tkredeem", tk: "t-test-cup-1046-championsprize", to: "1046" })).ok, "only once");
await a.reload(); await a.waitForSelector('[data-tka="tksent"]'); ok(await says(a, /To send \(1\)/) && await says(a, /Not the club that won it/), "it's on the send list, with a warning because it goes to a different owner's club"); await a.screenshot({ path: OUT + "/send.png", fullPage: true });
await a.click('[data-tka="tksent"]'); ok(await says(a, /To send \(0\)/) && await says(a, /Sent \(1\)/), "✓ Sent clears it");
let g = await adm({ do: "tkgive", src: "tour", slug: SLUG, club: "1395", clubName: "Bangtan", why: "Runner-up prize", what: "Name Changer", tid: "72" }); const id = g.list[0].id;
ok((await adm({ do: "tkdrop", id })).ok && !(await who("run", { do: "me" })).cards.some((c) => c.g === "tk"), "a card can be taken back before they sign in");
g = await adm({ do: "tkgive", src: "tour", slug: SLUG, club: "1395", clubName: "Bangtan", why: "Runner-up prize", what: "Name Changer", tid: "72" }); ok(g.ok && g.list.some((x) => x.id === id + "-2"), "and given again");
const rn = await who("run", { do: "me" }); ok(rn.cards.filter((c) => c.g === "tk").length === 1 && (await who("run", { do: "me" })).cards.filter((c) => c.g === "tk").length === 1, "it lands once, not on every sign-in");
const rr = await who("run", { do: "tkredeem", tk: id + "-2", regift: "pick", who: "Somebody <b>" }); ok(rr.ok && rr.tk[id + "-2"].red.who === "Somebody b", "it can be regifted by name");
ok((await adm({ do: "tkdrop", id: id + "-2" })).error, "a redeemed card can't be taken back"); ok(!JSON.stringify(await adm({ do: "tkall" })).includes("@"), "no emails on Slip's list");
kv["cards:reg:486:1:aaa"] = JSON.stringify({ at: Date.parse("2026-12-24T01:00:00Z"), who: "aaa", name: "Ann", src: "xmas:1008", cards: [] }); kv["cards:reg:486:2:bbb"] = JSON.stringify({ at: 5, who: "bbb", name: "Old", src: "league:1008", cards: [] });
const pl = await adm({ do: "tkpool" }); ok(pl.list.length === 1 && pl.list[0].club === "1008" && pl.list[0].name === "Ann", "the draw pool lists who ripped a pack, by one of their own clubs");
const k0 = KV.get; KV.get = async (k) => { if (k === "cards:tki") throw new Error("KV down"); return k0(k); }; ok((await who("win", { do: "me" })).ok, "trouble with ticket cards never blocks a sign-in"); KV.get = k0;
await p.setViewportSize({ width: 390, height: 800 }); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "the Rip page fits a phone");
ok(!errs.length, "no page errors " + errs.join(" | ")); await b.close(); console.log(fails ? "\n" + fails + " failed" : "\nAll good · pictures in " + OUT); process.exit(fails ? 1 : 0);
