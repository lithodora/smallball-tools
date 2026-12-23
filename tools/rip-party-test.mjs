// 🃏 SBSN Rip Party feed: the real relay (sbsn-live/worker.js /rips) talking to the real bot (discord-bot/worker.js) with fake
// storage. Checks that only real, finished packs show, that "off" really hides people, and that a slow binder is waited for.
// Run from the repo root: node tools/rip-party-test.mjs
import fs from "fs"; import os from "os"; import path from "path"; import { pathToFileURL } from "url";
let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
let T = Date.parse("2026-12-25T01:00:00Z"); Date.now = () => T;
const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "rips-")), "relay.mjs");
fs.writeFileSync(f, fs.readFileSync("sbsn-live/worker.js", "utf8").replace("import { DurableObject } from 'cloudflare:workers';", "class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }"));
const { default: BOT } = await import("../discord-bot/worker.js"), { SbsnLive, default: RELAY } = await import(pathToFileURL(f).href);
const sha = async (t) => Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))).toString("hex");
const kv = {}, posts = []; let live = true, discord = 200;
const KV = { get: async (k) => kv[k] ?? null, put: async (k, v) => { kv[k] = v; }, list: async ({ prefix }) => ({ keys: Object.keys(kv).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
globalThis.fetch = async (u, o) => { u = String(u);
  if (u.includes("gql.twitch.tv")) return Response.json({ data: { user: { followers: { totalCount: 1 }, stream: live ? { id: "1", type: "live", viewersCount: 3, title: "x", createdAt: "2026-12-24T22:00:00Z" } : null } } });
  if (u.includes("discord.com")) { posts.push(JSON.parse(o.body)); return new Response("{}", { status: discord }); }
  const b = JSON.parse(o.body), n = String(b.email).split("@")[0]; return Response.json(b.k === "signkey-" + n ? { ok: true, email: b.email, clubs: ["1008"] } : { ok: false, error: "no" }); };
globalThis.caches = { default: { match: async () => null, put: async () => {} } };
const benv = { CLANS: KV, TOURNEY_URL: "https://tc.test/", SHARED_SECRET: "s", BOT_TOKEN: "t", LOGO_CHANNEL: "9" }, objs = {}, env = { SBSN_KEY: "sk" };
const store = () => { const M = new Map(), g = { M, get: async (k) => structuredClone(M.get(k)), put: async (k, v) => { M.set(k, structuredClone(v)); }, delete: async (k) => { for (const x of [].concat(k)) M.delete(x); },
  list: async ({ prefix = "", limit = 1e9, reverse, end } = {}) => { let K = [...M.keys()].filter((k) => k.startsWith(prefix) && (!end || k < end)).sort(); if (reverse) K.reverse(); return new Map(K.slice(0, limit).map((k) => [k, structuredClone(M.get(k))])); } }; g.transaction = (fn) => fn(g); return g; };
env.BOT = { fetch: (u, o) => BOT.fetch(new Request(u, o), benv, { waitUntil() {} }) };
env.LIVE = { idFromName: (n) => n, get: (n) => { const O = objs[n] = objs[n] || new SbsnLive({ storage: store() }, env); return { fetch: (u, o) => O.fetch(new Request(u, o)) }; } };
const call = async (b, p = "/rips", ip = "1.1.1.1") => (await RELAY.fetch(new Request("https://r.test" + p, b ? { method: "POST", headers: { "cf-connecting-ip": ip }, body: JSON.stringify(b) } : {}), env, { waitUntil() {} })).json();
const as = (n, b, p) => call(Object.assign({ e: n + "@example.com", k: "signkey-" + n }, b), p);
const feed = async () => { T += 4000; return call(null); };
const { tradeId } = await import("../docs/cards/trades.mjs"), at = new Date(T - 60000).toISOString();
const id = {}; for (const n of ["ann", "bob", "cat", "eve"]) id[n] = (await sha("cards|" + n + "@example.com")).slice(0, 12);
const mk = (from, n, last = {}) => Array.from({ length: n }, (_, i) => Object.assign({ mint: from + i, n: "Man " + (from + i), id: from + i, at, pos: "SS", club: { t: 1008, n: "Powder Pigs" }, b: { ab: 9 }, best: { g: 1 }, s: { avg: 1 } }, i === n - 1 ? last : {}));
const save = (n, cards) => { kv["cards:" + id[n]] = JSON.stringify({ cards, kept: {}, xmas: {}, reg0: 1 }); };
const A = mk(1, 12, { par: "holo" }), B = mk(101, 12, { kind: "gift", santaNo: 3, n: "Santa Small" }), C = mk(201, 3); C[2].kind = "tph";

let r = await call({ do: "pull", b: id.ann, cards: A.map(tradeId), src: "xmas", no: 2 }); ok(r.ok, "a finished pack is accepted before the binder has caught up");
ok(!(await feed()).packs.length, "but nothing shows until the bot's binder has the cards");
save("ann", A); T += 15000; r = await feed(); ok(r.packs.length === 1 && r.packs[0].n === 12 && r.packs[0].no === 2 && r.packs[0].cards[0].par === "holo" && r.packs[0].who === "A collector", "then it shows, best pull first, as A collector");
ok(!r.packs[0].cards.some((c) => c.b || c.best || c.s) && !JSON.stringify(r).includes("@"), "small cards, no emails");
await call({ do: "pull", b: id.ann, cards: A.map(tradeId) }); r = await feed(); ok(r.packs.length === 1 && r.tot.packs === 1 && r.tot.cards === 12 && r.tot.people === 1, "the same pack twice counts once");
await call({ do: "pull", b: id.bob, cards: A.map(tradeId) }); for (let i = 0; i < 9; i++) { T += 60000; await feed(); } ok((await feed()).packs.length === 1 && ![...objs.rips.ctx.storage.M.keys()].some((k) => k.startsWith("q:")), "someone else's cards never show, and the wait gives up");
r = await as("bob", { do: "set", on: false }); ok(r.ok && r.on === false, "Bob turns it off");
save("bob", B); await call({ do: "pull", b: id.bob, cards: B.map(tradeId) }); r = await feed(); ok(r.packs.length === 1 && !r.big.length && r.tot.packs === 2 && r.tot.santa === 3, "Bob's Santa is counted but never shown");
r = await as("ann", { do: "set", x: "John Smith" }); ok(r.name === "John", "the name follows the first-name rule"); r = await as("ann", { do: "set", x: "see www.spam.com" }); ok(!r.ok, "a link as a name is refused: " + r.error);
r = await feed(); ok(r.packs[0].who === "John", "the name shows on packs already up");
save("cat", C.concat(mk(301, 12, { par: "hawt", hawtNo: 1 }))); await call({ do: "pull", b: id.cat, cards: C.map(tradeId), src: "mini" }); T += 1000; await call({ do: "pull", b: id.cat, cards: mk(301, 12).map(tradeId) }); r = await feed();
ok(r.packs.length === 3 && r.packs[1].cards.length === 2 && r.packs[1].n === 3 && r.big.length === 1 && r.big[0].card.par === "hawt", "fill-in cards are left out; a HAWT DOG is a big pull");
r = await call({ do: "rx", v: "viewer1", id: r.packs[0].id, e: "🔥" }); ok(r.rx["🔥"] === 1, "a viewer's 🔥 counts"); r = await call({ do: "rx", v: "viewer1", id: (await feed()).packs[0].id, e: "🔥" }); ok(r.rx["🔥"] === 1, "once per viewer");
ok(!(await as("ann", { do: "show", c: tradeId(B[0]), line: 0 })).ok, "I can't show off a card I don't have"); ok(!(await as("ann", { do: "show", c: tradeId(A[0]), line: 99 })).ok, "only the ready-made lines");
r = await as("ann", { do: "show", c: tradeId(A[0]), line: 4 }); ok(r.ok && (await feed()).show[0].line === 4, "Ann shows off a card"); ok(!(await as("ann", { do: "show", c: tradeId(A[1]), line: 0 })).ok, "one every 5 minutes");
ok(!(await call({ do: "show", e: "ann@example.com", k: "wrong-key-1", c: tradeId(A[2]), line: 0 })).ok, "a bad sign-in is refused");
ok(!(await call({ do: "pause", mk: "not-the-mod-key-00", off: true })).ok, "only the mod key can pause");
ok(!(await call({ do: "vote", v: "viewer1", id: "x" })).ok && (await feed()).vote === null, "no vote before Christmas Day at noon");
T = Date.parse("2026-12-25T17:01:00Z"); r = await feed(); ok(r.vote && r.vote.open && r.vote.opts.length >= 2 && r.vote.opts[0].card.par === "hawt", "the vote opens with the rarest pulls");
await call({ do: "vote", v: "viewer1", id: r.vote.opts[1].id }); await call({ do: "vote", v: "viewer1", id: r.vote.opts[0].id }); r = await feed(); ok(r.vote.n === 1 && r.vote.opts[0].votes === 1, "one vote each, and you can change it");
// gift cards that aren't Santa Small carry g (dt, park, lefty): each has its own count and none of them is a Santa
{ const G = mk(401, 12, {}); [["dt", "dtNo"], ["park", "parkNo"], ["lefty", "leftyNo"]].forEach(([g, k], i) => Object.assign(G[i], { kind: "gift", g, [k]: 1, n: g })); save("eve", G); const t0 = r.tot; await call({ do: "pull", b: id.eve, cards: G.map(tradeId) }); const f = await feed();
  ok(f.tot.santa === t0.santa && f.tot.packs === t0.packs + 1 && ["dt", "park", "lefty"].every((g) => f.tot.gifts[g] === 1), "the other gift cards never count as Santas"); ok(f.big[0] && f.big[0].card.g === "dt", "the golden card leads the big pulls"); }
// 🚨 the heads-up
const tick = async (oa) => { T += 120000; if (oa) await call({ key: "sk", state: { live: true } }, "/state"); await RELAY.scheduled({}, env, { waitUntil: (p) => tick.p = p }); await tick.p; };
await tick(1); ok(!posts.length, "all well: no heads-up");
await tick(); await tick(); await tick(); ok(posts.length === 1 && /On Air stopped/.test(posts[0].embeds[0].title), "On Air silent while Twitch is live: one heads-up");
live = false; await tick(); ok(posts.length === 1, "one quiet check isn't a drop"); await tick(); await tick(); ok(posts.length === 2 && /went off/.test(posts[1].embeds[0].title), "Twitch off for two checks: one heads-up, not more");
T = Date.parse("2026-12-26T05:02:00Z"); live = true; await tick(); live = false; await tick(); await tick(); await tick(); ok(posts.length === 2, "quiet once the party is over");
// 150 people ripping 6 packs each
T = Date.parse("2026-12-25T00:05:00Z"); const t0 = performance.now(); const crowd = [];
for (let p = 0; p < 150; p++) { const b = (0x100000000000 + p).toString(16).slice(0, 12), cs = Array.from({ length: 6 }, (_, k) => mk(10000 + p * 100 + k * 12, 12, { par: "holo" })); kv["cards:" + b] = JSON.stringify({ cards: cs.flat(), kept: {}, xmas: {}, reg0: 1 }); cs.forEach((c, k) => crowd.push(() => call({ do: "pull", b, cards: c.map(tradeId), src: "xmas", no: k + 1 }, "/rips", "10.0.0." + p))); }
const was = objs.rips.ctx.storage.M.get("tot").packs; for (let i = 0; i < crowd.length; i += 50) await Promise.all(crowd.slice(i, i + 50).map((x) => x())); for (let i = 0; i < 80; i++) await feed();
r = await feed(); ok(r.tot.packs - was === 900, "a 150-person rush: all 900 packs counted (" + (r.tot.packs - was) + ")"); ok(r.packs.length === 12 && JSON.stringify(r).length < 90000, "the feed stays small: " + Math.round(JSON.stringify(r).length / 1024) + " KB, " + Math.round(performance.now() - t0) + " ms");
console.log(fails ? "\n" + fails + " failed" : "\nAll good"); process.exit(fails ? 1 : 0);
