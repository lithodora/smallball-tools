// 🔁 Collector Cards trading: the real relay (sbsn-live/worker.js /trade) talking to the real bot (discord-bot/worker.js) with
// fake storage. Checks that a card can never be copied or lost, even when everyone taps at once.
// Run from the repo root: node tools/card-trading-test.mjs   (exports world() for screenshots)
import fs from "fs"; import os from "os"; import path from "path"; import { pathToFileURL } from "url";
const { default: BOT } = await import("../discord-bot/worker.js");
const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "trade-")), "relay.mjs");
fs.writeFileSync(f, fs.readFileSync("sbsn-live/worker.js", "utf8").replace("import { DurableObject } from 'cloudflare:workers';", "class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }"));
const { SbsnLive, default: RELAY } = await import(pathToFileURL(f).href);
const sha = async (t) => Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))).toString("hex");
export async function world(people) {   // people: { key: { clubs, cards } }; key signs in as <key>@example.com
  const W = { kv: {}, st: new Map(), botDown: false, id: {} }, tick = () => new Promise((r) => setTimeout(r, Math.random() * 2));
  const KV = { get: async (k) => { await tick(); return W.kv[k] ?? null; }, put: async (k, v) => { await tick(); W.kv[k] = v; }, list: async ({ prefix }) => ({ keys: Object.keys(W.kv).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
  const benv = { CLANS: KV, TOURNEY_URL: "https://tc.test/", SHARED_SECRET: "s" }, real = globalThis.fetch;
  globalThis.fetch = async (u, o) => { if (String(u) !== "https://tc.test/") return real(u, o); const b = JSON.parse(o.body), p = people[String(b.email).split("@")[0]]; return Response.json(p && b.k === "signkey-" + String(b.email).split("@")[0] ? { ok: true, email: b.email, clubs: p.clubs || [] } : { ok: false, error: "Sign in again." }); };
  globalThis.caches = { default: { match: async () => null, put: async () => {} } };
  // storage like a Durable Object's: a transaction runs alone, and is undone if it throws
  let lock = Promise.resolve(); const M = W.st;
  const raw = { get: async (k) => { await tick(); return structuredClone(M.get(k)); }, put: async (k, v) => { await tick(); M.set(k, structuredClone(v)); }, delete: async (k) => { await tick(); return M.delete(k); },
    list: async ({ prefix = "", limit = 1e9, reverse } = {}) => { await tick(); let K = [...M.keys()].filter((k) => k.startsWith(prefix)).sort(); if (reverse) K.reverse(); return new Map(K.slice(0, limit).map((k) => [k, structuredClone(M.get(k))])); } };
  const storage = Object.fromEntries(Object.entries(raw).map(([n, fn]) => [n, async (...a) => { await lock; return fn(...a); }]));
  storage.transaction = (fn) => { const run = lock.then(async () => { const was = new Map(M); try { return await fn(raw); } catch (e) { M.clear(); was.forEach((v, k) => M.set(k, v)); throw e; } }); lock = run.catch(() => {}); return run; };
  const obj = new SbsnLive({ storage }, { BOT: { fetch: (u, o) => { if (W.botDown) throw new Error("down"); return BOT.fetch(new Request(u, o), benv, { waitUntil() {} }); } } });
  const env = { LIVE: { idFromName: (n) => n, get: (n) => ({ fetch: (u, o) => { if (n !== "trade") throw new Error("wrong object " + n); return obj.fetch(new Request(u, o)); } }) } };
  for (const [k, p] of Object.entries(people)) { W.id[k] = (await sha("cards|" + k + "@example.com")).slice(0, 12); W.kv["cards:" + W.id[k]] = JSON.stringify({ cards: p.cards, kept: {}, xmas: {}, reg0: 1 }); }
  W.obj = obj; W.relay = (req) => RELAY.fetch(req, env, { waitUntil() {} }); W.bot = (req) => BOT.fetch(req, benv, { waitUntil() {} });
  W.as = async (k, b) => (await W.relay(new Request("https://r.test/trade", { method: "POST", headers: { "cf-connecting-ip": k }, body: JSON.stringify(Object.assign({ e: k + "@example.com", k: "signkey-" + k }, b)) }))).json();
  W.board = async (q = "") => (await W.relay(new Request("https://r.test/trade" + q))).json();
  W.binder = async (k) => { const mv = await W.board("?b=" + W.id[k]), out = new Set(mv.out), { tradeId } = await import("../docs/cards/trades.mjs"); return JSON.parse(W.kv["cards:" + W.id[k]]).cards.filter((c) => !out.has(tradeId(c))).concat(mv.in).map((c) => c.mint).sort((a, b) => a - b); };
  return W;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
  const at = "2026-12-25T01:00:00.000Z", mk = (from, n, x) => Array.from({ length: n }, (_, i) => Object.assign({ mint: from + i, n: "Man " + (from + i), id: from + i, par: "", at, season: 486, club: { t: 1008, n: "Powder Pigs" } }, x));
  const { tradeId } = await import("../docs/cards/trades.mjs"), T = (m) => tradeId({ mint: m, at });
  const P = { ann: { clubs: ["1008"], cards: mk(1, 5).concat({ kind: "gift", mint: 90, id: "SQ-1", n: "Santa Small", at, club: { t: 1 } }, { n: "Old", id: 7, at }) }, bob: { cards: mk(11, 5) }, cat: { cards: mk(21, 5) } };
  let W = await world(P), r;
  const all = async (W, who) => (await Promise.all(who.map((k) => W.binder(k)))).flat().sort((a, b) => a - b).join();
  r = await W.as("ann", { do: "me", k: "nope-nope" }); ok(!r.ok && r.out, "a bad sign-in is refused");
  r = await W.as("ann", { do: "me" }); ok(r.ok && r.cards.length === 6 && r.clubs[0] === "1008" && !JSON.stringify(r).includes("@"), "my binder opens, no email in it");
  r = await W.as("ann", { do: "up", c: T(1) }); ok(r.needName, "a name comes first");
  r = await W.as("ann", { do: "name", x: "John Smith" }); ok(r.name === "John", "a real full name shows as the first name");
  await W.as("bob", { do: "name", x: "Bobcat" }); await W.as("cat", { do: "name", x: "Cat 5" });
  r = await W.as("cat", { do: "name", x: "JOHN" }); ok(!r.ok, "a name someone else has is refused: " + r.error);
  r = await W.as("bob", { do: "name", x: "see www.spam.com" }); ok(!r.ok, "a name with a link is refused: " + r.error);
  r = await W.as("ann", { do: "up", c: T(1), x: "Any Powder Pig" }); ok(r.ok && r.up[0] === T(1), "card 1 is up for trade");
  r = await W.as("ann", { do: "up", c: T(11) }); ok(!r.ok, "I can't put up someone else's card");
  r = await W.as("ann", { do: "up", c: tradeId({ mint: 90, at }) }); ok(!r.ok && /Gift cards/.test(r.error), "a gift card can't go up");
  r = await W.board(); ok(r.list.length === 1 && r.names[W.id.ann] === "John" && !JSON.stringify(r).includes("@"), "the board shows it, no emails");
  r = await W.as("bob", { do: "offer", to: W.id.ann, give: [T(11)], get: [T(3)] }); ok(r.ok && (await W.as("bob", { do: "cancel", id: r.id })).ok, "a card that isn't up can be asked for too");
  r = await W.as("ann", { do: "hide", on: true }); ok(r.hide && !(await W.as("bob", { do: "offer", to: W.id.ann, give: [T(11)], get: [T(2)] })).ok, "unless its owner only trades cards they put up"); r = await W.as("ann", { do: "hide", on: false }); ok(r.hide === false, "and that can be turned off");
  ok(!(await W.as("bob", { do: "offer", to: W.id.ann, give: [T(11)], get: [T(21)] })).ok, "nobody can be asked for a card they don't have");
  ok(!(await W.as("bob", { do: "offer", to: W.id.ann, give: [T(11)], get: [tradeId({ mint: 90, at })] })).ok, "a gift card can't be asked for");
  r = await W.as("bob", { do: "offer", to: W.id.ann, give: [T(21)], get: [T(1)] }); ok(!r.ok, "I can't offer a card I don't have");
  r = await W.as("bob", { do: "offer", to: W.id.ann, give: [], get: [T(1)] }); ok(!r.ok, "each side needs a card");
  const o1 = await W.as("bob", { do: "offer", to: W.id.ann, give: [T(11), T(12)], get: [T(1)], x: "Deal?" }), o2 = await W.as("cat", { do: "offer", to: W.id.ann, give: [T(21)], get: [T(1)] }); ok(o1.ok && o2.ok, "two offers for card 1");
  ok(!(await W.as("bob", { do: "offer", to: W.id.ann, give: [T(12), T(11)], get: [T(1)] })).ok, "the same offer twice is refused");
  ok(!(await W.as("bob", { do: "accept", id: o1.id })).ok && !(await W.as("cat", { do: "accept", id: o1.id })).ok, "only the person asked can accept");
  W.botDown = true; r = await W.as("ann", { do: "accept", id: o1.id }); ok(!r.ok && (await W.binder("ann")).includes(1), "if the binders can't be read nothing moves: " + r.error); W.botDown = false;
  // both offers accepted at the same moment, several times over
  const rr = await Promise.all([o1, o2, o1, o2, o1].map((o) => W.as("ann", { do: "accept", id: o.id }))); ok(rr.filter((x) => x.ok).length === 1, "5 accepts at once: exactly one goes through");
  ok((await all(W, ["ann", "bob", "cat"])) === [1, 2, 3, 4, 5, 11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 90, undefined].sort((a, b) => a - b).join(), "every card still exists exactly once");
  r = await W.board(); ok(r.list.length === 0 && r.done.length === 1, "the card is off the board, the trade is in the history");
  const me = await W.as("ann", { do: "me" }), won = me.offers.find((x) => x.st === "done"), lost = me.offers.find((x) => x.st !== "done"); ok(won && lost && lost.st === "void", "the other offer closed by itself");
  await new Promise((z) => setTimeout(z, 100)); const reg = Object.entries(W.kv).filter(([k]) => /^cards:reg:486:t:/.test(k)).map(([k, v]) => JSON.parse(v));
  ok(reg.length === won.give.length + 1 && reg.every((x) => /^trade:/.test(x.src) && x.from !== x.to && x.cards.length === 1 && x.name) && !JSON.stringify(reg).includes("@") && ![...W.st.keys()].some((k) => k.startsWith("log:")), "the permanent card record has one new line per card");
  // home again: a card traded away and back
  { const w = await world({ ann: { cards: mk(1, 1) }, bob: { cards: mk(11, 1) } }); for (const k of ["ann", "bob"]) await w.as(k, { do: "name", x: k + "y" });
    await w.as("ann", { do: "up", c: T(1) }); let o = await w.as("bob", { do: "offer", to: w.id.ann, give: [T(11)], get: [T(1)] }); w.botDown = false; ok((await w.as("ann", { do: "accept", id: o.id })).ok && (await w.binder("ann")).join() === "11" && (await w.binder("bob")).join() === "1", "swapped");
    ok(!(await w.as("ann", { do: "up", c: T(1) })).ok, "a card I traded away isn't mine any more");
    await w.as("bob", { do: "up", c: T(1) }); o = await w.as("ann", { do: "offer", to: w.id.bob, give: [T(11)], get: [T(1)] }); ok((await w.as("bob", { do: "accept", id: o.id })).ok && (await w.binder("ann")).join() === "1" && (await w.binder("bob")).join() === "11" && ![...w.st.keys()].some((k) => /^(in|out):/.test(k)), "and swapped back home, nothing left over"); }
  // full binder
  { const w = await world({ ann: { cards: mk(1, 3) }, bob: { cards: mk(11, 3).concat(mk(14, 1, { par: "one" })) } }); for (const k of ["ann", "bob"]) await w.as(k, { do: "name", x: k + "y" });
    const tb = w.obj.tBase.bind(w.obj); w.obj.tBase = async (id) => Object.assign(await tb(id), { cap: 3, capAt: 0 });
    await w.as("ann", { do: "up", c: T(1) }); let o = await w.as("bob", { do: "offer", to: w.id.ann, give: [T(11), T(12)], get: [T(1)] }); r = await w.as("ann", { do: "accept", id: o.id }); ok(!r.ok && /room/.test(r.error), "a full binder can't take 2 for 1: " + r.error);
    o = await w.as("bob", { do: "offer", to: w.id.ann, give: [T(11), T(14)], get: [T(1)] }); ok((await w.as("ann", { do: "accept", id: o.id })).ok, "an even swap plus a 1 of 1 (no slot) is fine"); }
  // the bot misses the record once: it is sent again
  { const w = await world({ ann: { cards: mk(1, 1) }, bob: { cards: mk(11, 1) } }); for (const k of ["ann", "bob"]) await w.as(k, { do: "name", x: k + "y" }); await w.as("ann", { do: "up", c: T(1) }); const o = await w.as("bob", { do: "offer", to: w.id.ann, give: [T(11)], get: [T(1)] });
    const fl = w.obj.tFlush; w.obj.tFlush = async () => {}; await w.as("ann", { do: "accept", id: o.id }); w.obj.tFlush = fl; ok([...w.st.keys()].some((k) => k.startsWith("log:")), "a missed record line waits"); await w.as("bob", { do: "me" }); ok(![...w.st.keys()].some((k) => k.startsWith("log:")) && Object.keys(w.kv).filter((k) => k.includes(":t:")).length === 2, "and is saved on the next visit"); }
  // talk
  r = await W.as("bob", { do: "post", x: "Looking for Powder Pigs" }); const pid = r.id; ok(r.ok, "posted"); ok(!(await W.as("bob", { do: "post", x: "buy at spam.com" })).ok, "links are refused");
  await W.as("cat", { do: "reply", id: pid, x: "I have two" }); r = await W.board(); ok(r.posts[0].re[0].x === "I have two", "replied");
  ok(!(await W.as("cat", { do: "del", id: pid })).ok, "can't delete someone else's post"); await W.as("bob", { do: "del", id: pid }); ok((await W.board()).posts.length === 0, "deleted my own");
  ok((await W.bot(new Request("https://smallball-bot.bamafan425.workers.dev/cards/trade", { method: "POST", body: '{"do":"log","rows":[]}' }))).status === 403, "the internet can't write to the card record");
  // ⏸ the pause switch on cards/fixes/ (admin key), and taking down posts
  { const w = await world({ ann: { cards: mk(1, 2) }, bob: { cards: mk(11, 2) } }), sw = (b) => w.relay(new Request("https://r.test/trade", { method: "POST", body: JSON.stringify(b) })).then((x) => x.json()); for (const k of ["ann", "bob"]) await w.as(k, { do: "name", x: k + "y" });
    await w.as("ann", { do: "up", c: T(1) }); await w.as("ann", { do: "up", c: T(2) }); const o = await w.as("bob", { do: "offer", to: w.id.ann, give: [T(11)], get: [T(1)] }), o2 = await w.as("bob", { do: "offer", to: w.id.ann, give: [T(12)], get: [T(2)] }); await w.as("ann", { do: "accept", id: o2.id });
    ok(!(await sw({ do: "switch", off: true, key: "wrong" })).ok && !(await sw({ do: "switch", off: true })).ok && !(await w.board()).off, "only the admin key can pause trading");
    r = await sw({ do: "switch", off: true, key: "s" }); ok(r.off && (await w.board()).off, "trading is paused");
    r = await w.as("ann", { do: "accept", id: o.id }); ok(!r.ok && /paused/.test(r.error) && !(await w.as("bob", { do: "post", x: "hello" })).ok && !(await w.as("bob", { do: "up", c: T(11) })).ok, "paused: no swaps, posts or new cards");
    ok((await w.as("ann", { do: "me" })).ok && (await w.binder("ann")).join() === "1,12", "paused: binders still open, with the trades already made");
    r = await sw({ do: "switch", key: "s" }); ok(r.ok && r.off, "asking doesn't change it"); await sw({ do: "switch", off: false, key: "s" }); ok((await w.as("ann", { do: "accept", id: o.id })).ok, "opened again, the waiting offer works");
    const p = await w.as("bob", { do: "post", x: "hello" }); await sw({ do: "mdel", id: p.id, key: "wrong" }); ok((await w.board()).posts.length === 1, "a wrong key can't take a post down"); await sw({ do: "mdel", id: p.id, key: "s" }); ok(!(await w.board()).posts.length, "the admin key can"); }
  // 📦 binder room before capAt and with the extras box; 📌 held cards; ♻️ turn-ins (the bot side is faked here)
  { const w = await world({ ann: { cards: mk(1, 13).concat(mk(20, 1, { par: "holo" })) }, bob: { cards: mk(31, 2).concat(mk(33, 1, { box: 1 })) } }); for (const k of ["ann", "bob"]) await w.as(k, { do: "name", x: k + "y" });
    const tb = w.obj.tBase.bind(w.obj), bot = w.obj.tBot.bind(w.obj), X = { cap: 1, capAt: Date.now() + 1e6 }, got = [], mv = []; let down = false; w.obj.tBase = async (id) => Object.assign(await tb(id), X);
    w.obj.tBot = async (p, b) => b && b.do === "turnin" ? (down ? null : (got.push(b), { ok: true, pack: [{ n: "New" }] })) : b && b.do === "moves" ? (mv.push(b), { ok: true }) : bot(p, b);
    const held = async (k) => (await w.board("?b=" + w.id[k] + "&held=1")).held.sort().join();
    await w.as("ann", { do: "up", c: T(1) }); let o = await w.as("bob", { do: "offer", to: w.id.ann, give: [T(31), T(33)], get: [T(1)] });
    ok(await held("ann") === T(1) && await held("bob") === [T(31), T(33)].sort().join() && !("held" in await w.board("?b=" + w.id.ann)), "held: cards up for trade or in an open offer, only when asked");
    ok((await w.as("ann", { do: "accept", id: o.id })).ok, "no limit before capAt"); ok(!(await w.board("?b=" + w.id.ann)).in.some((c) => c.box), "a boxed card leaves its box when traded"); ok(await held("bob") === "", "nothing held after the swap");
    ok(mv.length === 2 && mv.some((m) => m.b === w.id.ann && m.out[0] === T(1) && m.in.length === 2), "the bot is told what changed in both binders");
    const ten = [2, 3, 4, 5, 6, 7, 8, 9, 10, 31].map(T); r = await w.as("ann", { do: "retire", cards: ten }); ok(!r.ok && /open yet/.test(r.error), "turn-ins wait for the bot"); X.turnin = true;
    ok(!(await w.as("ann", { do: "retire", cards: ten.slice(1) })).ok && !(await w.as("ann", { do: "retire", cards: ten.slice(1).concat(T(20)) })).ok && !(await w.as("ann", { do: "retire", cards: ten.slice(1).concat(T(32)) })).ok, "exactly 10, regular cards only, all mine");
    await w.as("ann", { do: "up", c: T(2) }); r = await w.as("ann", { do: "retire", cards: ten }); ok(!r.ok && /up for trade/.test(r.error), "a card up for trade can't be turned in"); await w.as("ann", { do: "down", c: T(2) });
    const R = await Promise.all([1, 2, 3].map(() => w.as("ann", { do: "retire", cards: ten }))); ok(R.filter((x) => x.ok).length === 1 && R.find((x) => x.ok).pack.length === 1 && got.length === 1 && got[0].cards.length === 10, "3 turn-ins at once: one goes through, one pack");
    ok((await w.binder("ann")).join() === "11,12,13,20,33" && !(await w.as("ann", { do: "up", c: T(31) })).ok && !(await w.as("ann", { do: "offer", to: w.id.bob, give: [T(2)], get: [T(1)] })).ok, "turned-in cards are gone for good, own and traded-in ones");
    down = true; const w2 = await world({ cat: { cards: mk(1, 10) } }); await w2.as("cat", { do: "name", x: "Caty" }); const b2 = w2.obj.tBase.bind(w2.obj), c2 = w2.obj.tBot.bind(w2.obj); let up2 = false, n2 = 0; w2.obj.tBase = async (id) => Object.assign(await b2(id), { turnin: true }); w2.obj.tBot = async (p, b) => b && b.do === "turnin" ? (up2 ? (n2++, { ok: true, pack: [] }) : null) : c2(p, b);
    r = await w2.as("cat", { do: "retire", cards: mk(1, 10).map((c) => T(c.mint)) }); ok(r.ok && r.pack === null && [...w2.st.keys()].some((k) => k.startsWith("rq:")), "the bot misses a turn-in: it waits"); up2 = true; await w2.as("cat", { do: "me" }); ok(n2 === 1 && ![...w2.st.keys()].some((k) => k.startsWith("rq:")), "and is sent again"); }
  // 🎟 tournament mini pack cards wait until the club's run is over (tf.lock)
  { const tf = (lock) => ({ slug: "x", k: "best", i: 0, ...(lock ? { lock: 1 } : {}) }), w = await world({ ann: { cards: [...mk(1, 1, { kind: "tph", tf: tf() }), ...mk(2, 1, { tf: tf() }), ...mk(3, 1, { kind: "tour", tf: tf() }), ...mk(4, 1, { tf: tf(1) }), ...mk(5, 1, { kind: "tour", tf: tf(1) }), ...mk(6, 9)] }, bob: { cards: mk(31, 2) } }); for (const k of ["ann", "bob"]) await w.as(k, { do: "name", x: k + "y" });
    const up = async (n) => (await w.as("ann", { do: "up", c: T(n) })).ok; ok(!(await up(1)) && !(await up(2)) && !(await up(3)), "a tournament card still filling in can't go up for trade"); ok(await up(4) && await up(5), "once it's locked it can");
    await w.as("bob", { do: "up", c: T(31) }); r = await w.as("ann", { do: "offer", to: w.id.bob, give: [T(2)], get: [T(31)] }); ok(!r.ok && /filling in/.test(r.error), "or be offered: " + r.error);
    const tb = w.obj.tBase.bind(w.obj); w.obj.tBase = async (id) => Object.assign(await tb(id), { turnin: true }); r = await w.as("ann", { do: "retire", cards: [2, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(T) }); ok(!r.ok && /filling in/.test(r.error), "or be turned in"); }
  // 🧩 who has my men, and the owner message with an offer
  { const TT = Math.max(Date.now(), Date.parse(at) + 36e5), now = new Date(TT - 6e4).toISOString(), w = await world({ ann: { clubs: ["1008"], cards: mk(1, 2) }, bob: { cards: mk(11, 2).concat(mk(13, 1, { tf: { slug: "x" } }), mk(14, 1, { club: { t: 7 } }), mk(15, 1, { at: now }), mk(16, 1, { kind: "gift" })) }, cat: { cards: mk(21, 1) } });
    for (const k of ["ann", "bob"]) await w.as(k, { do: "name", x: k + "y" }); const who = async () => (await w.board("?club=1008")).list.map((x) => x.id.split("-")[0] + (x.who === w.id.ann ? "a" : x.who === w.id.bob ? "b" : "c")).sort().join(), real = Date.now;
    w.kv["cards:reg:486:1:x"] = "{}"; Date.now = () => TT;
    try { r = await w.board("?club=1008"); ok(!JSON.stringify(r).includes("@") && r.names[w.id.cat] === "Collector" && (await who()) === "11b,12b,1a,21c,2a", "who has which man: no gifts, other clubs, unfinished or just-opened cards");
      await w.as("bob", { do: "hide", on: true }); await w.as("bob", { do: "up", c: T(11) }); ok((await who()) === "11b,1a,21c,2a", "a collector can show only the cards up for trade");
      let sent = []; w.obj.ripStub = () => ({ fetch: async (u, i) => { sent.push(JSON.parse(i.body)); return Response.json({ ok: true }); } }); const B = JSON.parse(w.kv["cards:" + w.id.bob]); B.xmas = { 555: 1, 777: -1 }; w.kv["cards:" + w.id.bob] = JSON.stringify(B);
      let o = await w.as("ann", { do: "offer", to: w.id.bob, give: [T(1)], get: [T(11)], x: "Please", tell: true, from: "1008" }); ok(o.ok && o.told && sent.length === 1 && sent[0].to === "555" && sent[0].from === "1008" && /Man 11/.test(sent[0].x) && /Please/.test(sent[0].x), "an offer can go out as an owner message to their own club");
      await w.as("bob", { do: "accept", id: o.id }); ok((await who()) === "11a,21c,2a", "after the swap the man shows with his new owner, without looking again");
      o = await w.as("ann", { do: "offer", to: w.id.cat, give: [T(11)], get: [T(21)], tell: true, from: "1008" }); ok(o.ok && !o.told && sent.length === 1, "no club to write to: the offer still goes out");
      w.obj.tIx = null; w.botDown = true; r = await w.board("?club=1008"); ok(!r.ok, "if the binders can't be read it says so"); w.botDown = false;
    } finally { Date.now = real; } }
  // 🧝 the elves swap 3 men of every own Christmas pack with 3 other owners
  { const now = new Date().toISOString(), men = (from, club, n = 5) => mk(from, n, { at: now, ed: "xmas", club: { t: club, n: "Club " + club } }).map((c, i) => Object.assign(c, i < 3 ? { elf: 1 } : {})), N = (m) => tradeId({ mint: m, at: now });
    const K = Array.from({ length: 9 }, (_, i) => "e" + i), Z = {}; K.forEach((k, i) => { Z[k] = { clubs: [String(500 + (i === 8 ? 0 : i))], cards: men(100 + i * 10, 500 + (i === 8 ? 0 : i)) }; });
    const w = await world(Z), before = await all(w, K), bot = (b) => w.bot(new Request("https://smallball-bot/cards/trade", { method: "POST", body: JSON.stringify(b) })).then((x) => x.json());
    ok(!(await bot({ do: "elfsig", b: w.id.e0, cards: Z.e0.cards.slice(0, 3), sig: "nope" })).ok, "made-up elf cards are refused");
    r = await w.as("e0", { do: "elves", cards: [{ mint: 1, at: now, elf: 1, club: { t: 1 } }], sig: "x" }); ok(r.ok && !r.elves.s.length && !JSON.stringify([...w.st]).includes('"mint":1,'), "the first owner waits, and only real cards count");
    await w.as("e0", { do: "name", x: "Zero" }); r = await w.as("e0", { do: "up", c: N(100) }); ok(!r.ok && /elves/.test(r.error), "a wrapped card can't be traded");
    await Promise.all(K.concat(K).map((k) => w.as(k, { do: "elves" })));
    const E = K.map((k) => w.st.get("elf:" + w.id[k])), left = [...w.st].filter(([k]) => k.startsWith("ew:")).reduce((a, [, x]) => a + x.left.length, 0);
    ok(E.every((x) => new Set(x.s.map((y) => y.b)).size === x.s.length && x.s.length <= 3) && E.reduce((a, x) => a + x.s.length, 0) + left === 27 && left <= 9, `9 owners at once, asked twice: every swap is with a different owner (${left} cards still wrapped)`);
    ok(K.every((k, i) => E[i].s.every((x) => { const j = K.findIndex((q) => w.id[q] === x.b); return Z[k].clubs[0] !== Z[K[j]].clubs[0] && E[j].s.some((y) => y.b === w.id[k] && y.lost === x.got && y.got === x.lost); })), "both ways: you hold theirs, they hold yours, never the same club");
    ok((await all(w, K)) === before, "no card lost or copied"); for (let i = 0; i < 100 && [...w.st.keys()].some((k) => k.startsWith("log:")); i++) { await w.as("e0", { do: "me" }); }
    ok(Object.entries(w.kv).filter(([k, v]) => /^cards:reg:486:t:/.test(k) && /"src":"elf-/.test(v)).length === 27 - left, "every swapped card is in the card record");
    const a = K.find((k, i) => E[i].s.length), x = E[K.indexOf(a)].s[0], b = K.find((k) => w.id[k] === x.b); for (const k of new Set([a, b])) if (k !== "e0") await w.as(k, { do: "name", x: "Own " + k });
    await w.as(b, { do: "hide", on: true }); let o = await w.as(a, { do: "offer", to: x.b, give: [x.got], get: [x.lost] }); ok(o.ok, "an elf swap can always be asked back"); r = await w.as(b, { do: "accept", id: o.id }); ok(r.ok, "swapped back");
    r = await w.as(a, { do: "me" }); ok(r.elves.s.find((y) => y.lost === x.lost).st === "home" && r.cards.find((c) => c.cid === x.lost) && !r.cards.find((c) => c.cid === x.lost).limbo && (await w.as(a, { do: "up", c: x.lost })).ok, "my man is home, and not wrapped again");
    const real = Date.now; Date.now = () => real() + 25 * 3600e3; try { const u = await world({ q: { cards: men(1, 7) }, z: { cards: mk(50, 2) } }); Date.now = real; await u.as("q", { do: "elves" }); Date.now = () => real() + 25 * 3600e3; r = await u.as("q", { do: "me" }); ok(r.ok && !r.cards.some((c) => c.limbo) && r.cards.length === 5, "nobody came within a day: he's home"); } finally { Date.now = real; }
    const sw = await world({ q: { cards: men(1, 7) } }); await sw.relay(new Request("https://r.test/trade", { method: "POST", body: '{"do":"switch","off":true,"key":"s"}' })); await sw.as("q", { do: "elves" }); ok(![...sw.st.keys()].some((k) => /^e(lf|w):/.test(k)), "paused trading pauses the elves too"); }
  // 🌪 a storm: 12 people, one card each side, everyone offering and accepting at once
  { const K = Array.from({ length: 12 }, (_, i) => "p" + i), Z = {}; K.forEach((k, i) => { Z[k] = { cards: mk(100 + i * 10, 6) }; }); const w = await world(Z), before = await all(w, K);
    for (const k of K) { await w.as(k, { do: "name", x: "Player " + k.slice(1) }); } let done = 0, tried = 0;
    for (let round = 0; round < 6; round++) {
      const mine = {}; for (const k of K) { const m = await w.as(k, { do: "me" }); mine[k] = m.cards.map((c) => c.cid); for (const c of mine[k].slice(0, 3)) await w.as(k, { do: "up", c }); }
      const B = await w.board(); await Promise.all(K.flatMap((k) => [0, 1, 2].map(() => { const L = B.list.filter((l) => l.who !== w.id[k]), l = L[Math.floor(Math.random() * L.length)]; return w.as(k, { do: "offer", to: l.who, get: [l.id], give: [mine[k][Math.floor(Math.random() * 6)]] }); })));
      w.obj.lim.clear(); const all2 = [...w.st.entries()].filter(([k, v]) => k.startsWith("o:") && v.st === "open").map(([, v]) => v); tried += all2.length;
      done += (await Promise.all(all2.map((o) => w.as(K.find((k) => w.id[k] === o.b), { do: "accept", id: o.id })))).filter((x) => x.ok).length; w.obj.lim.clear();
    }
    ok(done > 20 && (await all(w, K)) === before, `storm: ${tried} accepts at once, ${done} trades, all ${before.split(",").length} cards still there exactly once`);
    for (let i = 0; i < 100 && [...w.st.keys()].some((k) => k.startsWith("log:")); i++) await new Promise((z) => setTimeout(z, 50));
    const last = {}; Object.entries(w.kv).filter(([k]) => k.includes(":t:")).map(([, v]) => JSON.parse(v)).sort((a, b) => a.at - b.at).forEach((x) => { last[x.cards[0].mint] = x.to; }); let good = true; for (const k of K) for (const m of await w.binder(k)) if (last[m] && last[m] !== w.id[k]) good = false; ok(good, "the card record names the right owner for every traded card"); }
  console.log(fails ? `\n${fails} FAILED` : "\nAll good"); process.exit(fails ? 1 : 0);
}
