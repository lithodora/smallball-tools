// 🃏 Club cards and matchup graphics: the drawing, the bot's /art and /card, the word filter, and the Hill's posts (with and
// without the bot). Everything outside is faked. Run: node tools/hill-cards-test.mjs [folder to save the pictures in]
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import assert from "node:assert"; import crypto from "node:crypto"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), save = process.argv[2], file = (f) => fs.readFileSync(path.join(root, "discord-bot/art", f));
const ab = (b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
const { default: W } = await import("../discord-bot/worker.js"), D = await import("../discord-bot/art/draw.mjs");

// ── the bot, with pretend storage, Discord and Hill
const kv = new Map(), pics = new Map(), sent = []; let hill = null;
const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519"), waits = [];
const env = { SHARED_SECRET: "s", BOT_TOKEN: "t", LOGO_CHANNEL: "111111111111111111", HILL_URL: "https://hill.test/", DISCORD_PUBLIC_KEY: publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("hex"),
  LOGOS: { get: async (k, t) => { const v = kv.get(k); return v == null ? null : t === "arrayBuffer" ? v : String(v); }, put: async (k, v) => { kv.set(k, v); }, delete: async (k) => { kv.delete(k); } },
  CLIPVIDS: { head: async (k) => pics.get(k) || null, get: async (k) => (pics.has(k) ? { arrayBuffer: async () => ab(Buffer.from(pics.get(k))) } : null), put: async (k, v) => { pics.set(k, v); } },
  ART_FILES: { wasm: ab(file("resvg.wasm")), slab: ab(file("AlfaSlabOne-Regular.ttf")), cond: ab(file("BarlowCondensed-ExtraBold.ttf")), bold: ab(file("KitSans-Bold.ttf")), reg: ab(file("KitSans-Regular.ttf")), swing: ab(file("swing.png")), windup: ab(file("windup.png")), sprint: ab(file("sprint.png")), gun: ab(file("gun.png")), slide: ab(file("slide.png")), stance: ab(file("stance.png")) } };
const ctx = { waitUntil: (p) => waits.push(p) }, settle = async () => { while (waits.length) await waits.shift(); };
globalThis.fetch = async (u, o) => { if (!o || !o.body) return new Response("{}"); const b = JSON.parse(o.body); if (/tourney\.test|^undefined$/.test(String(u))) return new Response("{}"); if (String(u).startsWith("https://hill.test")) return new Response(JSON.stringify(hill(b))); sent.push({ u: String(u), m: o.method, b }); return new Response("{}"); };
const art = async (b) => { const r = await W.fetch(new Request("https://b.test/art", { method: "POST", body: JSON.stringify(b) }), env, ctx); return { status: r.status, ...(await r.json()) }; };
const logo = file("swing.png"); kv.set("index", JSON.stringify({ 8897: 5 })); kv.set("img:8897", ab(logo));
const clubs = [{ id: "8897", club: "Terrapin Station", owner: "slipnsliders", did: "100000000000000001", farm: false, pose: "swing", when: "charge" }, { id: "1404", club: "Lewis <Flyers> & 🔥 Sons", owner: "🔥", did: "", farm: true, pose: "windup", when: "defend" }];
const match = { ch: "Ann", df: "Bob", rch: "#4", rdf: "#3", sch: 9, sdf: 8.5, need: 2, why: "Bob wears Brass Knuckles: +1 run", farm: 0, line: ["−110", "−110"], props: [{ n: "4 Philip", k: "Homers", o: "+285" }] };
assert.equal((await art({ secret: "no", clubs })).status, 403);
const a1 = await art({ secret: "s", clubs, match }); assert.equal(a1.ok, true, a1.error); assert.equal(pics.size, 3); assert.equal(a1.clubs[0].say, "");
const a2 = await art({ secret: "s", clubs, match }); assert.deepEqual([a2.match, a2.clubs], [a1.match, a1.clubs]); assert.equal(pics.size, 3, "same card is drawn once");
const got = await W.fetch(new Request(a1.match), env, ctx); assert.equal(got.status, 200); const png = Buffer.from(await got.arrayBuffer()); assert.equal(png.readUInt32BE(0), 0x89504e47); assert.equal(png.readUInt32BE(16), 900);
assert.equal((await W.fetch(new Request("https://b.test/art/" + "0".repeat(24) + ".png"), env, ctx)).status, 404);
assert.equal((await (await W.fetch(new Request("https://b.test/art/test"), env, ctx)).json()).ok, true);
if (save) for (const [k, v] of pics) fs.writeFileSync(path.join(save, path.basename(k)), v);

// ── /card, pressed the way Discord does it
const A = "100000000000000001", MOD = "100000000000000009";
const press = async (o, uid, perms) => { const body = JSON.stringify(Object.assign({ application_id: "9", token: "tok", channel_id: "1", guild_id: "1", member: { permissions: perms || "0", user: { id: uid, username: "u" + uid.slice(-1) } } }, o)), ts = "1", sig = crypto.sign(null, Buffer.from(ts + body), privateKey).toString("hex");
  sent.length = 0; const r = await W.fetch(new Request("https://b.test/", { method: "POST", body, headers: { "X-Signature-Ed25519": sig, "X-Signature-Timestamp": ts } }), env, ctx); const j = await r.json(); await settle(); return { j, last: (sent.filter((x) => x.m === "PATCH").pop() || {}).b, mod: sent.find((x) => /channels\/111111111111111111/.test(x.u)) }; };
const me = { cards: [{ id: "8897", club: "Terrapin Station", owner: "slipnsliders", farm: false }, { id: "1398", club: "Pigs", owner: "slipnsliders", farm: true }], own: [], bank: 2000, price: { line: 500, sticker: 400, look: 1500 }, shop: true };
hill = (b) => { assert.equal(b.secret, "s"); if (b.action === "cardbuy") { me.own.push(b.key); me.bank -= 400; return { ok: true, content: "✅ Yours", data: me }; } return { ok: true, content: "✅", data: me }; };
const btn = (id, values) => ({ type: 3, data: { custom_id: id, values } }), ids = (c) => (c.components || []).flatMap((r) => r.components.map((x) => x.custom_id));
let r = await press({ type: 2, data: { name: "card" } }, A); assert.equal(r.j.type, 5); assert.match(r.last.embeds[0].description, /Battle cry/); assert.doesNotMatch(r.last.embeds[0].description, /When I win/); assert.ok(ids(r.last).includes("cc_club")); assert.ok(!ids(r.last).some((x) => /cc_stk/.test(x)));
const menu = (c, id) => c.components.flatMap((x) => x.components).find((x) => x.custom_id === id).options.map((x) => x.value);
assert.deepEqual(menu(r.last, "cc_pick:8897"), Object.keys(D.LOOKS).filter((k) => !D.LOOKS[k].buy));
r = await press(btn("cc_pick:8897", ["gold"]), A); assert.notEqual(JSON.parse(kv.get("cc:8897")).look, "gold", "a look you haven't bought doesn't stick");
r = await press(btn("cc_pick:8897", ["ice"]), A); assert.equal(JSON.parse(kv.get("cc:8897")).look, "ice");
r = await press(btn("cc_pick:8897", ["ice"]), "100000000000000002"); assert.match(r.j.data.content, /Type `\/card`/, "someone else can't press it");
r = await press(btn("cc_shop:8897"), A); assert.match(r.last.content, /₵2,000/);
r = await press(btn("cc_want:8897", ["stk:crown"]), A); assert.match(r.last.content, /Crown sticker\*\* for \*\*₵400/); assert.ok(ids(r.last).includes("cc_buy:8897:stk:crown"));
r = await press(btn("cc_buy:8897:stk:crown"), A); assert.ok(me.own.includes("stk:crown")); assert.deepEqual(menu(r.last, "cc_stk:8897"), ["-", "crown"]);
r = await press(btn("cc_stk:8897", ["crown"]), A); assert.equal(JSON.parse(kv.get("cc:8897")).stk, "crown");
const say = (v) => press({ type: 5, data: { custom_id: "cc_say:8897", components: Object.keys(v).map((k) => ({ components: [{ custom_id: k, value: v[k] }] })) } }, A);
const cry = async () => (await art({ secret: "s", clubs })).clubs[0].say;
r = await press(btn("cc_words:8897"), A); assert.equal(r.j.type, 9); assert.equal(r.j.data.components.length, 1);
r = await say({ cry: "Turtles bite back!" }); assert.ok(r.mod, "goes to the mods"); assert.equal(await cry(), "", "not shown before approval");
const [ok, no, block] = r.mod.b.components[0].components.map((x) => x.custom_id);
assert.match((await press(btn(ok), A)).j.data.content, /Only mods/); assert.equal(await cry(), "");
await press(btn(ok), MOD, "8"); assert.equal(await cry(), "Turtles bite back!"); assert.match((await press(btn(no), MOD, "8")).j.data.embeds[0].footer.text, /Out of date/);
me.own.push("line:charge"); await press({ type: 2, data: { name: "card" } }, A);
r = await say({ cry: "Turtles bite back!", charge: "Coming for you" }); await press(btn(r.mod.b.components[0].components[0].custom_id), MOD, "8"); assert.equal(await cry(), "Coming for you");
r = await say({ cry: "Turtles bite back!", charge: "" }); assert.ok(!r.mod); assert.equal(await cry(), "Turtles bite back!", "taking a line out needs no check");
await press(btn(block), MOD, "8"); assert.equal(await cry(), ""); await press(btn("cc_unblock:" + A), MOD, "8"); assert.equal(await cry(), "Turtles bite back!");
assert.equal((await art({ secret: "s", clubs: [{ ...clubs[0], did: MOD }, clubs[1]] })).clubs[0].say, "", "a new owner doesn't inherit words");
// 🚧 the automatic check: these never reach a mod
const dec = (s) => Buffer.from(s, "base64").toString();
const bad = ["visit smallball.gg now", "https://x.co/a", "@everyone wake up", "call 555 123 4567", "ha".repeat(40), "yessssssss", "Привет team", "!!!", "I will kill you", dec("c2hpdCBoYXBwZW5z"), dec("cyBoIGkgdA=="), dec("JGgxdCB0ZWFt"), dec("RlVVQ0sgeW91"), dec("ZiB1IGMgayBpdA==")];
const good = ["Turtles bite harder", "Class act from Scunthorpe", "Assassins never sleep", "GRASS STAINS & GLORY", "Hit 'em where they ain't", "Damn the torpedoes", "Three up, three down.", "¡Vámonos!", "Dickens would weep", "Rats, cats, bats: 9-0", "Title or bust", "Shuck corn, hit bombs"];
for (const t of bad) { kv.delete("cc:rl:" + A); r = await say({ cry: t }); assert.ok(!r.mod && /Nothing was sent/.test(r.last.content), "should be stopped: " + t); }
assert.equal(await cry(), "Turtles bite back!", "a stopped line changes nothing");
for (const t of good) { kv.delete("cc:rl:" + A); r = await say({ cry: t }); assert.ok(r.mod, "should pass: " + t + " → " + (r.last && r.last.content)); }

// ── the Hill's posts
const props = { BOT_SECRET: "s" }, cache = {}, calls = []; let bot = null; const logs = [];
const G = vm.createContext({ console, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) }, CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; } }) },
  LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() { } }) }, SpreadsheetApp: { flush() { } }, UrlFetchApp: { fetch: (u, o) => { calls.push(JSON.parse(o.payload)); const x = bot(); return { getResponseCode: () => x[0], getContentText: () => x[1] }; } } });
vm.runInContext(fs.readFileSync(path.join(root, "hold-the-hill/HoldTheHill.gs"), "utf8"), G);
const P = [{ ClubID: "485656", Club: "84 Tigers", Discord: "Dragas75", DiscordID: A, Rank: 11, Status: "Active", Email: "a@x.com" }, { ClubID: "66348", Club: "PrimeTimePlayaz XsT", Discord: "ginu", DiscordID: MOD, Rank: 10, Status: "Active", Email: "b@x.com" }];
let cfg = { CLUB_CARDS: "TRUE", BOOK_ON: "TRUE", ITEMS_ON: "TRUE", CARD_PRICES: "line:500,sticker:400,look:1500" }; const led = [];
Object.assign(G, { players_: () => ({ rows: P }), cfg_: () => cfg, log_: (...a) => logs.push(a.join(" ")), bookOn_: () => true, ownerRows_: () => ({ rows: P }), bankrolls_: () => 0, bankOf_: () => 1000 + led.reduce((s, x) => s + x, 0), ledger_: (C, p, n) => led.push(n),
  readTable_: () => ({ rows: [{ ChallengeID: "C-1", AwayML: -110, HomeML: 120, Closes: new Date(Date.now() + 3e5) }] }), propsFor_: () => [{ label: "⚾ 4 Philip (84 Tigers) homers", odds: 285 }, { label: "🔥 Bergman (84 Tigers) strikes out 7+", odds: -105 }] });
const BR = "\n📊 [Live HtH Leaderboard](<https://smallball.club/hill/>)\n" + vm.runInContext("POST_BREAK_", G), line = (p) => G.line_(p, true);
const charge = "🥊 **New charge** · #11 charges #10\n> ⚔️ " + line(P[0]) + " · #11\n> 🛡️ " + line(P[1]) + " · #10\nBenches clear. (9★ vs 9★)\n🎰 **The line:** x" + BR;
const good200 = () => [200, JSON.stringify({ ok: true, pics: [{ url: "https://b/m.png" }], clubs: [{ url: "https://b/1.png", color: 1, say: "Go cats" }, { url: "https://b/2.png", color: 2, say: "" }] })];
const embeds = (t) => { const c = G.cardOf_(t); return G.artEmbeds_(c, t); };
G.chargeArt_({ ID: "C-1" }, P[0], P[1], { type: "Ladder", gap: 1, need: 2, fullNeed: 1, needBefore: 1, starGap: 0, ms: 9, os: 9, viaBell: false, IT: { used: [[P[1], "knuckles", false]], post: ["🥊 <@1> is wearing **Brass Knuckles**: +1 run.", "🧽 x swings"] }, deadline: new Date() });
bot = good200; let e = embeds(charge); assert.equal(e.length, 1, "a charge is one picture"); assert.equal(e[0].image.url, "https://b/m.png"); assert.match(e[0].description, /Start the game/); assert.match(e[0].description, /`66348`/); assert.match(e[0].description, /<t:\d+:t>/); assert.match(e[0].description, /<t:\d+:R>/); assert.match(e[0].description, /🧽 x swings/); assert.match(e[0].description, /Live HtH Leaderboard/); assert.doesNotMatch(e[0].description, /Brass Knuckles|⚔️|The line/);
const sm = calls.at(-1).pics[0]; assert.equal(sm.head, "Dragas75 must win by 2+"); assert.equal(sm.note, "ginu wears Brass Knuckles: +1 run"); assert.deepEqual(JSON.parse(JSON.stringify(sm.props)), [{ n: "4 Philip", k: "Homers", o: "+285" }, { n: "Bergman", k: "7+ strikeouts", o: "−105" }]); assert.deepEqual([...sm.clubs].map((c) => [c.rank, c.st, c.odds, c.when].join()), ["#11,9,−110,charge", "#10,9,+120,defend"]);
assert.match(G.cardOf_(charge).content, new RegExp(MOD), "still pings");
const real = await art({ secret: "s", ...calls.at(-1) }); assert.equal(real.ok, true, "the bot can draw what the Hill sends");
const result = "⛰️ **Hill result** · final **19–16** · game `25562`\n> ✅ " + line(P[0]) + "\n> ❌ " + line(P[1]) + "\n**84 Tigers** climbs" + BR;
e = embeds(result); assert.equal(e.length, 3); assert.equal(e[1].title, "✅ 19 runs"); assert.equal(e[2].title, "❌ 16 runs"); assert.match(e[0].description, /climbs/); assert.doesNotMatch(e[0].description, /✅/); assert.equal(calls.at(-1).match, null);
e = embeds("🌱 **FARM HILL** · " + result); assert.equal(calls.at(-1).clubs[0].farm, true);
const rev = "🔥 **THE ACE'S REVENGE!** " + G.who_(P[0]) + " wants the hill back from " + G.who_(P[1]) + ". Dragas75 must win by **more than 4** run(s)." + BR; e = embeds(rev); assert.equal(e.length, 1); assert.equal(calls.at(-1).pics[0].note, "Must win by more than 4"); assert.equal(e[0].image.url, "https://b/m.png"); assert.match(e[0].description || e[0].title, /wants the hill back/);
let n = calls.length; assert.equal(embeds("📣 **News**\nhello" + BR).length, 1); assert.equal(calls.length, n, "other posts don't ask the bot");
cfg.CLUB_CARDS = "FALSE"; assert.equal(embeds(result).length, 1); cfg.CLUB_CARDS = "TRUE";
for (const b of [() => [500, "no"], () => { throw new Error("down"); }, () => [200, "<html>"], () => [200, '{"ok":true,"clubs":[]}']]) { delete cache.ART_DOWN; delete cache.NEWS_ART_DOWN; bot = b; for (const t of [charge, result]) assert.deepEqual(JSON.parse(JSON.stringify(embeds(t))), [JSON.parse(JSON.stringify(G.cardOf_(t).embed))], "bot trouble = the plain post, nothing missing"); assert.ok(cache.ART_DOWN); }
// 📺 every way to watch, and Twitch is only called live when it really is
for (const [x, re] of [[() => [200, '{"live":true,"tw":true}'], /LIVE on Twitch\]/], [() => [200, '{"live":true,"tw":false}'], /SBSN on Twitch\]\([^)]*\) \(off air\)\n📣 \[I could use a live SBSN broadcast right now\]\(<https:\/\/smallball\.club\/sbsn\/want\/\?from=hill>\)$/], [() => [200, "oops"], /SBSN on Twitch\]\([^)]*\)$/], [() => { throw new Error("down"); }, /SBSN on Twitch\]\([^)]*\)$/]]) {
  delete cache.SBSN_TW; G.UrlFetchApp.fetch = () => { const y = x(); return { getResponseCode: () => y[0], getContentText: () => y[1] }; }; const t = G.watchWays_(25562); assert.match(t, re); assert.match(t, /watch=25562/); assert.match(t, /#\/sbsn/); }
delete cache.SBSN_TW; G.UrlFetchApp.fetch = () => ({ getResponseCode: () => 200, getContentText: () => '{"tw":false}' }); assert.match(G.withLad_("farm", () => G.watchWays_(1)), /from=farm/);
// 🔔 Bell callouts: short, everyone pinged once above the card, nobody listed twice
{ const said = []; const keep = G.post_; G.post_ = (t) => said.push(t); Object.assign(G, { challenges_: () => ({ rows: [] }), restUntil_: () => null, openFor_: () => null });
  const C = { TALK_WEBHOOK_URL: "x", BELL_MARGIN: 3, FORM_LINK: "https://f.test/x" }, many = [...P, { Discord: "iSo", DiscordID: "", Rank: 12, Status: "Active" }];
  G.bellCallouts_(C, { rows: many }, { Discord: "N*S", DiscordID: "" }, new Date()); G.post_ = keep;
  const c = G.cardOf_(said[0] + BR); assert.equal(c.content.split(" ").length, 2); assert.equal(c.embed.title, "📣 BELL CALLOUTS"); assert.doesNotMatch(c.embed.description, /<@|📢/); assert.match(c.embed.description, /Also up: \*\*iSo\*\*/); assert.ok(c.embed.description.split("\n").length <= 6); assert.match(c.embed.image.url, /bell\.png/); if (save) console.log(c.embed.description); }
// buying
const buy = (k) => G.cardBuy_("a@x.com", A, { key: k, name: "Crown" });
assert.match(buy("stk:crown").content, /Yours for good/); assert.deepEqual(led, [-400]); assert.match(buy("stk:crown").content, /already own/); assert.match(buy("look:gold").content, /costs ₵1,500 and you have ₵600/); assert.deepEqual(led, [-400]); assert.throws(() => buy("look:navy"));
assert.deepEqual([...G.hillCardMe_("a@x.com", A).own], ["stk:crown"]); assert.throws(() => G.hillCardMe_("a@x.com", "5"));
const stock = vm.runInContext("CARD_STOCK_", G); assert.deepEqual([...stock.stk].sort(), Object.keys(D.STICKERS).sort()); assert.deepEqual([...stock.look].sort(), Object.keys(D.LOOKS).filter((k) => D.LOOKS[k].buy).sort());
assert.ok(!logs.some((l) => /ERROR/.test(l)), logs.join("\n"));
console.log("Hill cards test: all good");
