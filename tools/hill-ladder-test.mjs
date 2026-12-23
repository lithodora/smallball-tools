// 🪜 The ladder in Discord posts: a picture per zone from the real bot code, and the Hill script that picks the zones and posts them
// (plain text whenever the pictures can't be drawn). Discord, storage and the sheets are faked. Run: node tools/hill-ladder-test.mjs [folder for the pictures]
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import assert from "node:assert"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), save = process.argv[2], file = (f) => { const b = fs.readFileSync(path.join(root, "discord-bot/art", f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const { default: W } = await import("../discord-bot/worker.js"), pics = new Map(), kv = { index: { 101: 7 } };
const env = { SHARED_SECRET: "s", LOGOS: { get: async (k, t) => (k === "img:101" ? file("swing.png") : k in kv ? (t === "json" ? kv[k] : JSON.stringify(kv[k])) : null), put: async () => {} }, CLIPVIDS: { head: async (k) => pics.get(k) || null, get: async () => null, put: async (k, v) => { pics.set(k, v); } },
  ART_FILES: { wasm: file("resvg.wasm"), slab: file("AlfaSlabOne-Regular.ttf"), cond: file("BarlowCondensed-ExtraBold.ttf"), bold: file("KitSans-Bold.ttf"), reg: file("KitSans-Regular.ttf"), ...Object.fromEntries(["swing", "windup", "sprint", "gun", "slide", "stance"].map((k) => [k, file(k + ".png")])) } };
const draw = async (b) => (await W.fetch(new Request("https://b.test/art", { method: "POST", body: JSON.stringify({ secret: "s", ...b }) }), env, {})).json();

let cache = {}, sent = [], asks = [], down = false, clock = new Date("2026-12-22T18:00:00Z"), to = 1, props = { BOT_SECRET: "s", BOT_WORKER_URL: "https://b.test" };
const G = vm.createContext({ console, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null, setProperty: (k, v) => { props[k] = v; } }) }, CacheService: { getScriptCache: () => ({ get: (k) => cache[k] ?? null, put: (k, v) => { cache[k] = v; } }) },
  UrlFetchApp: { fetch: (u, o) => { const b = JSON.parse(o.payload), ans = (c, x) => ({ getResponseCode: () => c, getContentText: () => JSON.stringify(x) });
    if (/\/art$/.test(u)) { if (down) return ans(500, {}); asks.push(b.pics); return ans(200, { ok: true, pics: b.pics.map((p, i) => ({ url: `https://b.test/art/${p.z}${i}.png` })) }); }
    sent.push(b.body || b); return ans(200, {}); } } });
vm.runInContext(fs.readFileSync(path.join(root, "hold-the-hill/HoldTheHill.gs"), "utf8"), G);
const man = (r, o) => ({ Email: "p" + r, Discord: "Owner " + r, Club: "Club " + r, ClubID: String(100 + r), DiscordID: "", Rank: r, Wins: r, Losses: 1, Status: "Active", ...o });
let P = Array.from({ length: 14 }, (_, r) => man(r)), hook = "https://discord.com/api/webhooks/123456789012345678/t";
const cfg = { SEASON: 5, CHALLENGE_REACH: 5, LADDER_POST_SIZE: 15, BASE_REWARD: 10, DOUBLE_UNTIL: 5, DISCORD_WEBHOOK_URL: hook, FARM_WEBHOOK_URL: "111111111111111111", BOARD_LINK: "https://smallball.club/hill/" };
Object.assign(G, { cfg_: () => cfg, now_: () => clock, log_: () => {}, players_: () => ({ rows: P }), readTable_: () => ({ rows: [{ Reign: 53, Defenses: 4, End: "" }] }), moundOpenTo_: () => to, moundNextAt_: () => new Date(+clock + 36e5), heavy_: (p) => p.Rank === 4, snapshotBoard_: () => {}, cardButtons_: () => null });
const zones = () => asks.at(-1).flatMap((p) => [p, p.under].filter(Boolean)).map((p) => [p.z, p.clubs.map((c) => c.rank).join()]), news = "✅ **Result** · Owner 3 over Owner 2, 9–4";

// the zones follow the rules
G.post_(news + "\n\n" + G.standingsText_()); assert.deepEqual(zones(), [["ace", "0"], ["shot", "1"], ["near", "2,3,4,5,6"], ["climb", "7,8,9,10,11,12,13"]]);
assert.equal(sent.length, 1); let E = sent[0].embeds; assert.equal(E.length, 4, "the Ace and the title shots share a picture"); assert.deepEqual(E.slice(1).map((x) => x.image.url), asks.at(-1).map((p, i) => `https://b.test/art/${p.z}${i}.png`));
assert.match(E[0].description, /13 contenders\n🚪 #2 gets a title shot at <t:\d+:t> if/); assert.doesNotMatch(JSON.stringify(sent), /⟦|Contenders\*\*/); assert.deepEqual([...asks.at(-1)[0].tags], ["REIGN 53", "4 DEFENSES", "NEXT +160"]); assert.match(asks.at(-1)[1].clubs[2].tag, /Heavy/);
to = 5; G.standingsText_(); assert.deepEqual(zones().map((z) => z[1]), ["0", "1,2,3,4,5", "6,7,8,9,10", "11,12,13"]); to = 999; G.standingsText_(); assert.deepEqual(zones().map((z) => z[1]), ["0", "1,2,3,4,5,6,7", "8,9,10,11,12,13"]); to = 1;
const real = asks.at(-3); // the pictures themselves, from the bot
const a = await draw({ pics: real }); assert.equal(a.ok, true, a.error); assert.equal(new Set(a.pics.map((x) => x.url)).size, 3); const n = pics.size; await draw({ pics: real }); assert.equal(pics.size, n, "the same ladder is drawn once");
for (const v of pics.values()) assert.ok(Buffer.from(v).readUInt32BE(16) >= Buffer.from(v).readUInt32BE(20) * 1.3, "wide enough to stay readable in Discord");
assert.equal((await draw({ pics: [{ k: "zone" }, { k: "zone", z: "zzz", clubs: "x", tags: 5 }, { k: "zone", z: "ace", clubs: [] }, { k: "zone", farm: 1, z: "near", title: "<&>", clubs: [{ id: "1", owner: "🔥" }] }] })).ok, true);

// the Farm: its own words, sent by the bot to its own channel
sent = []; G.withLad_("farm", () => G.post_(news + "\n\n" + G.standingsText_())); assert.deepEqual([...asks.at(-1)].flatMap((p) => [p, p.under].filter(Boolean)).map((p) => p.title), ["TOP DOG", "AT THE BARN DOOR", "ON THE FENCE", "OUT IN THE PASTURE"]); assert.equal(sent.length, 1); assert.equal(sent[0].embeds.length, 4); assert.equal(sent[0].embeds[1].color, 0xC9A040); assert.doesNotMatch(JSON.stringify(sent), /⟦/);
const farm = await draw({ pics: asks.at(-1) }); assert.equal(farm.ok, true, farm.error);

// a long post keeps its pictures, a blocked one still has them when it is sent again, and nobody on the mound is fine
sent = []; G.post_("📰 News\n" + ("word ".repeat(30) + "\n").repeat(18) + G.standingsText_()); assert.ok(sent.length > 1); assert.equal(sent.at(-1).embeds.length, 4); assert.equal(sent[0].embeds.length, 1);
let kept = ""; const was = G.sendChunk_, q = G.queueRetry_; G.sendChunk_ = () => 0; G.queueRetry_ = (c) => { kept = c; }; G.post_(news + "\n\n" + G.standingsText_()); G.sendChunk_ = was; G.queueRetry_ = q; sent = []; G.sendChunk_(hook, "Hold the Hill", kept); assert.equal(sent[0].embeds.length, 4);
P = P.slice(1); assert.match(G.standingsText_(), /vacant/); assert.equal(asks.at(-1)[0].z, "shot"); P.unshift(man(0));

// no pictures = the text ladder, whole
down = true; sent = []; G.post_(G.standingsText_()); assert.match(JSON.stringify(sent), /Contenders/); assert.match(JSON.stringify(sent), /Owner 13/); assert.ok(cache.LADDER_ART_DOWN); down = false; const k = asks.length; G.standingsText_(); assert.equal(asks.length, k, "rests after a failure");
if (save) for (const [f, v] of pics) fs.writeFileSync(path.join(save, path.basename(f)), v);
console.log("Hill ladder test: all good");
