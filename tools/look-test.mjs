// 🎨 My Look (smallball.club/look/): the site and Discord draw the same looks, and the bot's /looks keeps them safely: whose club is
// whose, bought looks, clan tags on and off, and /card sharing the same store. Everything outside is faked.
//   node tools/look-test.mjs           run it
//   node tools/look-test.mjs --write   write docs/assets/stickers/ again from discord-bot/art/draw.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import assert from "node:assert"; import crypto from "node:crypto"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const { default: W } = await import("../discord-bot/worker.js"), D = await import("../discord-bot/art/draw.mjs");
if (process.argv.includes("--write")) for (const k in D.STICKERS) fs.writeFileSync(path.join(root, "docs/assets/stickers", k + ".svg"), D.stickerSvg(k) + "\n");

// ── the website's looks are the Discord cards' looks
const el = () => ({ appendChild() {}, setAttribute() {} }), win = {};
vm.runInNewContext(read("docs/assets/looks.js"), { window: win, document: { createElement: el, head: el(), documentElement: el(), body: null, addEventListener() {} }, localStorage: { getItem: () => null }, encodeURIComponent });
const L = win.SBLooks, flat = (t) => [t.name, t.a, t.b, t.pn, t.lit, t.edge, t.tex, t.shine || 0, t.rainbow || 0, t.buy || 0], site = (t) => Array.from({ length: 10 }, (_, i) => t[i] || 0);
assert.deepEqual(Object.keys(L.THEMES), Object.keys(D.LOOKS));
for (const k in D.LOOKS) assert.deepEqual(site(L.THEMES[k]), flat(D.LOOKS[k]), k);
for (const k of ["own:0a5c36-f2b705-pin", "own:ffffff-000000-net", "own:123456-123457-ring", "own:000000-000000-scan"]) assert.deepEqual(site(L.own(k)).slice(1, 7), flat(D.ownLook(k)).slice(1, 7), k);
for (const k of [...Object.keys(D.LOOKS), "own:0a5c36-f2b705-pin", "own:7a1fa2-00e5ff-net", "own:000000-ffffff-net", "own:000000-000000-scan", "own:00000a-000000-pin", "own:c8102e-15264a-ring"]) assert.equal(L.nameC(L.theme(k)), D.nameC(D.themeOf(k)), k + ": names");
for (const k of ["own:zzz", "own:0a5c36-f2b705-lights", "own:0A5C36-f2b705-pin", "constructor", "<b>"]) { assert.ok(!L.theme(k), k); assert.ok(!D.themeOf(k), k); }
for (const k in D.STICKERS) assert.equal(read("docs/assets/stickers/" + k + ".svg"), D.stickerSvg(k) + "\n", "run with --write");
const page = read("docs/look/index.html"), obj = (s, re) => vm.runInNewContext("(" + re.exec(s)[1] + ")");
assert.deepEqual({ ...obj(page, /var STK = (\{.*?\});/) }, D.STICKERS); assert.deepEqual(Object.keys(obj(page, /var TEX = (\{.*?\});/)), D.OWN_TEX);
const mlb = obj(page, /var MLB = (\{.*?\});/), teams = obj(read("docs/league/index.html"), /var TEAMS = (\{.*?\});/);
assert.deepEqual(Object.keys(mlb), Object.keys(teams)); for (const c in mlb) assert.deepEqual([...mlb[c]], [teams[c][0], ...teams[c].slice(2, 5)], c);
assert.ok(!L.plate("o", "<img onerror=1>", "navy", ["x", "<b>", "red;}", "#fff000"]).match(/<img|<b>|red;/), "names and tags can't add code");

// ── the bot
const kv = new Map(), sha = (s) => crypto.createHash("sha256").update(s).digest("hex"), key = (e) => crypto.createHash("sha256").update(e + "|s|alerts").digest("base64url").slice(0, 22);
const env = { SHARED_SECRET: "s", HILL_URL: "https://hill.test/", TOURNEY_URL: "https://tourney.test/", LOGOS: {
  get: async (k) => (kv.has(k) ? kv.get(k) : null), put: async (k, v) => { kv.set(k, String(v)); }, delete: async (k) => { kv.delete(k); },
  list: async ({ prefix, cursor }) => { const all = [...kv.keys()].filter((k) => k.startsWith(prefix)).sort(), i = Number(cursor) || 0; return { keys: all.slice(i, i + 3).map((name) => ({ name })), list_complete: i + 3 >= all.length, cursor: String(i + 3) }; } } };
env.CLANS = env.LOGOS; const ANN = "100000000000000001";
const people = { "ann@x.com": { clubs: ["10", "20"], hill: { did: ANN, cards: [{ id: "10", club: "Aces", owner: "Ann", farm: false }], own: [], bank: 2000, shop: true } }, "bob@x.com": { clubs: ["20", "10", "30"] }, "cat@x.com": { clubs: ["30", "40"] } };
let down = false;
globalThis.fetch = async (u, o) => {
  const b = JSON.parse((o && o.body) || "{}"), J = (x) => new Response(JSON.stringify(x)); if (down) return J({ ok: false }); assert.equal(b.secret, "s");
  if (/tourney/.test(u)) return b.do === "me" ? J({ ok: true, clubs: people[b.email].clubs }) : J({ ok: true, data: { cards: [{ id: "50", club: "Tourney Nine" }] } });
  const h = people[b.email].hill, taken = b.tc.filter((id) => Object.entries(people).some(([e, p]) => e !== b.email && p.hill && p.hill.cards.some((c) => c.id === id)));
  if (b.action === "cardbuy") { h.own.push(b.key); h.bank -= 1500; }
  return J({ ok: true, content: "✅", data: Object.assign({ did: "", cards: [], own: [], bank: 0, price: { line: 500, sticker: 400, look: 1500 }, shop: false }, h, { taken }) });
};
const waits = [], ctx = { waitUntil: (p) => waits.push(p) };
const post = async (email, b, k) => { const r = await W.fetch(new Request("https://b.test/looks", { method: "POST", body: JSON.stringify({ email, k: k || key(email), ...b }) }), env, ctx); return { status: r.status, ...(await r.json()) }; };
const map = () => JSON.parse(kv.get("cc:map")).clubs, own = "own:0a5c36-f2b705-pin";

assert.equal((await post("ann@x.com", { do: "me" }, "wrong")).status, 403);
let r = await post("ann@x.com", { do: "me" }); assert.equal(r.ok, true, r.error); assert.deepEqual(r.clubs.map((c) => c.id).sort(), ["10", "20", "50"]); assert.equal(r.name, "Ann"); assert.ok(!JSON.stringify(r).includes(ANN), "the Discord ID never reaches the page");
// Bob signs in first and takes the club no one on the Hill has
r = await post("bob@x.com", { do: "me" }); assert.deepEqual(r.clubs.map((c) => c.id), ["20", "30"]); assert.deepEqual(r.busy, ["10"], "a Hill player's club isn't his");
r = await post("bob@x.com", { do: "save", look: own }); assert.equal(r.ok, true, r.error); assert.deepEqual([map()["20"].o, map()["10"]], [own, undefined]); assert.deepEqual(r.map.clubs["30"], { o: own, t: own });
r = await post("cat@x.com", { do: "me" }); assert.deepEqual([r.clubs.map((c) => c.id), r.busy], [["40"], ["30"]], "already someone's card");
// looks you must buy
r = await post("ann@x.com", { do: "save", look: "gold" }); assert.equal(r.ok, false); assert.ok(!map()["10"]);
r = await post("ann@x.com", { do: "save", look: "navy", teams: { 10: "gold" } }); assert.equal(r.ok, false, "not on one team either");
r = await post("ann@x.com", { do: "save", look: "navy", stk: "crown" }); assert.equal(r.ok, false);
r = await post("ann@x.com", { do: "buy", key: "line:win" }); assert.equal(r.ok, false);
r = await post("ann@x.com", { do: "buy", key: "look:gold" }); assert.equal(r.ok, true, r.error); assert.equal(r.bank, 500);
r = await post("ann@x.com", { do: "save", look: "gold", teams: { 10: "ice", 30: "ice" } }); assert.equal(r.ok, true, r.error); assert.deepEqual(map()["10"], { o: "gold", t: "ice" }); assert.equal(map()["50"].t, "gold"); assert.equal(map()["30"].t, own, "teams that aren't hers are left alone");
for (const bad of ["own:zzz", "constructor", "__proto__", "own:0a5c36-f2b705-lights"]) assert.equal((await post("ann@x.com", { do: "save", look: bad })).ok, false, bad);
// clan tags: free, only with a real roster spot, and gone when you leave
r = await post("ann@x.com", { do: "save", look: "navy", rep: 1 }); assert.equal(r.ok, false); assert.match(r.error, /roster/);
const token = "kit-token", clan = { slug: "xst", tag: "XsT", name: "Xtreme", status: "open", c1: "#111111", c2: "#22cc44", members: [{ name: "Ann", mt: sha(token) }] };
await W.fetch(new Request("https://b.test/clans"), env, ctx).catch(() => {}); const idx = JSON.parse(kv.get("clans:index") || "{}"); idx.xst = { slug: "xst", tag: "XsT", status: "open", c1: "#111111", c2: "#22cc44" };
kv.set("clans:index", JSON.stringify(idx)); kv.set("clan:xst", JSON.stringify(clan));
assert.equal((await post("ann@x.com", { do: "save", look: "navy", rep: 1, clan: { s: "xst", t: "nope" } })).ok, false);
r = await post("ann@x.com", { do: "save", look: "navy", rep: 1, clan: { s: "xst", t: token } }); assert.equal(r.ok, true, r.error); assert.deepEqual(map()["10"].c, ["xst", "XsT", "#111111", "#22cc44"]); assert.equal(r.rep, 1);
r = await post("ann@x.com", { do: "save", look: "navy", rep: 0, clan: { s: "xst", t: token } }); assert.ok(!map()["10"].c, "opt out");
await post("ann@x.com", { do: "save", look: "navy", rep: 1, clan: { s: "xst", t: token } }); clan.members = []; kv.set("clan:xst", JSON.stringify(clan));
await post("cat@x.com", { do: "save", look: "ice" }); assert.ok(!map()["10"].c, "left the clan"); assert.equal(map()["10"].t, "navy");
// the public list, and scripts that don't answer
const pub = await (await W.fetch(new Request("https://b.test/looks"), env, ctx)).json(); assert.ok(pub.clubs["10"]); assert.ok(!/@|1000000000/.test(JSON.stringify(pub)), "no emails or Discord IDs");
for (const k in pub.themes) assert.deepEqual(pub.themes[k].slice(0, 6), flat(D.themeOf(k)).slice(1, 7));
down = true; kv.delete("cc:web:" + [...kv.keys()].find((k) => k.startsWith("cc:web:")).slice(7)); assert.equal((await post("ann@x.com", { do: "me" })).ok, false, "says so, changes nothing"); assert.equal(map()["10"].t, "navy");

// ── the Hill's side: only your own clubs, by email, and which of the asked ones belong to someone else
const gs = read("hold-the-hill/HoldTheHill.gs"), fn = /\nfunction hillWebCard_[\s\S]*?\n}\n/.exec(gs)[0], bought = [];
const G = { norm_: (x) => String(x == null ? "" : x).trim(), lc_: (x) => String(x).toLowerCase(), acct_: (x) => x, cfg_: () => ({}), cardPrices_: () => ({ look: 1500 }), cardOwned_: () => ["look:gold"], bankrolls_: () => 0, bankOf_: () => 700, itemsOn_: () => true, fail_: (m) => { throw new Error(m); }, cardBuy_: (em, did, p) => { bought.push([em, did, p.key]); return { content: "ok" }; },
  ownerRows_: () => ({ rows: [{ ClubID: 10, Email: "Ann@x.com", DiscordID: ANN, Status: "Active", Club: "Aces", Discord: "Ann", _lad: "hill" }, { ClubID: 11, Email: "ann@x.com", Status: "Left", Club: "Old" }, { ClubID: 77, Email: "zed@x.com", DiscordID: "1", Status: "Active", Club: "Zeds", Discord: "Zed", _lad: "farm" }] }) };
vm.createContext(G); vm.runInContext(fn, G); const gsMe = (em, p) => JSON.parse(JSON.stringify(G.hillWebCard_(em, p).data));
assert.deepEqual(gsMe("ann@x.com", { action: "cardme", tc: ["77", "5"] }), { did: ANN, cards: [{ id: "10", club: "Aces", owner: "Ann", farm: false }], taken: ["77"], own: ["look:gold"], bank: 700, price: { look: 1500 }, shop: true });
assert.deepEqual(gsMe("new@x.com", { action: "cardme", tc: "junk" }).cards, []); assert.throws(() => G.hillWebCard_("new@x.com", { action: "cardbuy", key: "look:gold" }), /need a club/); G.hillWebCard_("ann@x.com", { action: "cardbuy", key: "look:holo" }); assert.deepEqual(bought, [["ann@x.com", ANN, "look:holo"]]);
assert.ok(gs.indexOf("return hillWebCard_(em, p)") > 0);
await Promise.all(waits); console.log("my look: all good");
