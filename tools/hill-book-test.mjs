// 🎰 The Sportsbook channel: the bot's board, ticket and receipt pictures, and the Hill script that posts, updates and stamps them.
// The Hill talks to the real worker code here; Discord, storage and the sheets are faked. Run: node tools/hill-book-test.mjs [folder for the pictures]
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import assert from "node:assert"; import crypto from "node:crypto"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), save = process.argv[2], file = (f) => { const b = fs.readFileSync(path.join(root, "discord-bot/art", f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const { default: W } = await import("../discord-bot/worker.js");
const pics = new Map(), HOOK = "https://discord.com/api/webhooks/123456789012345678/tok_en-1";
const env = { SHARED_SECRET: "s", BOT_TOKEN: "t", LOGOS: { get: async () => null, put: async () => {} }, CLIPVIDS: { head: async (k) => pics.get(k) || null, get: async () => null, put: async (k, v) => { pics.set(k, v); } },
  ART_FILES: { wasm: file("resvg.wasm"), slab: file("AlfaSlabOne-Regular.ttf"), cond: file("BarlowCondensed-ExtraBold.ttf"), bold: file("KitSans-Bold.ttf"), reg: file("KitSans-Regular.ttf"), ...Object.fromEntries(["swing", "windup", "sprint", "gun", "slide", "stance"].map((k) => [k, file(k + ".png")])) } };

// ── the bot: pictures, and posts that can be changed
let seen = []; globalThis.fetch = async (u, o) => { seen.push({ u: String(u), m: o.method, b: JSON.parse(o.body) }); return new Response(JSON.stringify({ id: "900000000000000001" })); };
const call = async (p, b) => { const r = await W.fetch(new Request("https://b.test" + p, { method: "POST", body: JSON.stringify({ secret: "s", ...b }) }), env, {}); return { status: r.status, ...(await r.json().catch(() => ({}))) }; };
for (const [k, v] of [["odds", {}], ["ticket", {}], ["receipt", {}], ["odds", { ace: "x", props: [[null]], fut: [[]], sub: 5 }], ["ticket", { kind: "zzz", pick: "🔥", odds: null, stamp: "nope" }], ["receipt", { title: "<b>&", rows: [[], ["🎯 A<B", "x".repeat(300), "+₵1"]] }]]) assert.equal((await call("/art", { [k]: v })).ok, true, k + " " + JSON.stringify(v));
assert.equal((await call("/art", { secret: "no", odds: {} })).status, 403);
await call("/hook", { url: HOOK + "?wait=true", body: {} }); assert.equal(seen.at(-1).m, "POST"); await call("/hook", { url: HOOK + "/messages/900000000000000001", method: "PATCH", body: {} }); assert.equal(seen.at(-1).m, "PATCH");
assert.equal((await call("/hook", { url: HOOK + "/messages/1/../../x", body: {} })).status, 403); assert.equal((await call("/hook", { url: "https://evil.test/api/webhooks/1/x/messages/1", body: {} })).status, 403);
await call("/send", { channel_id: "111111111111111111", body: {} }); assert.match(seen.at(-1).u, /messages$/); assert.equal(seen.at(-1).m, "POST"); await call("/send", { channel_id: "111111111111111111", message_id: "900000000000000001", body: {} }); assert.match(seen.at(-1).u, /messages\/900000000000000001$/); assert.equal(seen.at(-1).m, "PATCH");

// 🌙 Ace at midnight picks: the bot adds the look and logo each owner has saved, and a new look means a new picture
{ const kv = { "cc:101": { by: "5", look: "crimson" }, index: { 101: 7 } }, was = env.LOGOS; env.LOGOS = { get: async (k, t) => (k === "img:101" ? file("swing.png") : k in kv ? (t === "json" ? kv[k] : JSON.stringify(kv[k])) : null), put: async () => {} };
  const N = { id: "101", club: "Night Nine", owner: "N*S", did: "5" }, ask = async () => (await call("/art", { odds: { ace: [["N*S", "+175", 1, N, 2], ["Anyone else", "+1360", 0, null, 0]] } })).url, one = await ask(); assert.ok(one); assert.equal(await ask(), one); kv["cc:101"].look = "ice"; assert.notEqual(await ask(), one);
  for (const o of [{ ticket: { kind: "long", card: N } }, { ticket: { kind: "big", card: N, stamp: "lost" } }, { receipt: { card: N, rows: [] } }, { ticket: { card: "x" } }, { odds: { ace: [["a", "b", 0, {}, "x"], "y"] } }]) assert.equal((await call("/art", o)).ok, true); env.LOGOS = was; }

// ── the Hill
let props = { BOT_SECRET: "s" }, cache = {}, posts = [], old = [], logs = [], arts = [], down = "", nid = 1, clock = new Date("2026-12-22T18:00:00Z"), hour = 11, day = "2026-12-22";
const fetchApp = { fetch: (u, o) => {
  const ans = (c, x) => ({ getResponseCode: () => c, getContentText: () => JSON.stringify(x) }); if (!o || !o.payload) return ans(200, { channel_id: "111111111111111111" });
  const p = new URL(u).pathname, b = JSON.parse(o.payload); if (down === "all" || down === p) return ans(500, {});
  if (p === "/art") { const k = Object.keys(b).find((x) => x !== "secret"); arts.push([k, b[k]]); return ans(200, { ok: true, url: "https://b.test/art/" + arts.length + ".png" }); }
  const id = b.message_id || (/messages\/(\d+)$/.exec(b.url || "") || [])[1]; if (id) { if (p === "/hook") assert.equal(b.method, "PATCH"); const m = posts.find((x) => x.id === id); if (!m) return ans(404, {}); Object.assign(m, { b: b.body, edits: m.edits + 1 }); return ans(200, { id }); }
  const m = { id: String(900000000000000000n + BigInt(nid++)), b: b.body, via: p, edits: 0 }; posts.push(m); return ans(200, { id: m.id }); } };
const fmt = (d, tz, f) => (f === "H" ? String(hour) : f === "yyyy-MM-dd" ? day : f === "Z" ? "-0700" : "Tue, Dec 22");
const G = vm.createContext({ console, UrlFetchApp: fetchApp, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null, setProperty: (k, v) => { assert.ok(Buffer.byteLength(v) <= 9000, k + " fits"); props[k] = v; }, deleteProperty: (k) => { delete props[k]; } }) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] ?? null, put: (k, v) => { cache[k] = v; } }) },
  Utilities: { formatDate: fmt, DigestAlgorithm: { MD5: 1 }, Charset: { UTF_8: 1 }, computeDigest: (a, t) => crypto.createHash("md5").update(t).digest(), base64Encode: (b) => b.toString("base64"), base64EncodeWebSafe: (b) => b.toString("base64url"), newBlob: (s) => ({ getBytes: () => Buffer.from(s) }) } });
vm.runInContext(fs.readFileSync(path.join(root, "hold-the-hill/HoldTheHill.gs"), "utf8"), G);
let cfg = { BOOK_ON: "TRUE", BOOK_POST_BETS: "TRUE", BOOK_WEBHOOK_URL: HOOK, BET_MAX_FLAT: 2500, POST_DELAY_MINUTES: 0, WAGER_ON: "TRUE" }, bets = [], lines = [{ key: "a", title: true, ch: "Godric", df: "N*S", aml: -105, hml: -110 }, { key: "b", ch: "iSo", df: "Godric", aml: -170, hml: 140 }];
const book = { day, ends: "2026-12-23T07:00:00Z", ace: [{ name: "N*S", email: "n", hold: true, odds: 175 }, { name: "Godric", email: "g", odds: 325 }, { name: "Anyone else", email: "field", odds: 1360 }], props: [{ key: "newace", q: "👑 A new Ace before midnight", yes: 245, no: -305 }, { key: "ten", q: "💥 Somebody scores 10+ in a Hill game", yes: 105, no: -125 }], hr: { line: 28.5, over: -110, under: -110 } };
let pending = false, title = false; const real = { sheets: vm.runInContext("SHEETS", G) };
Object.assign(G, { cfg_: () => cfg, log_: (...a) => logs.push(a.join(" ")), now_: () => clock, readTable_: (n) => ({ rows: n === real.sheets.BETS ? bets : [] }), sheet_: () => ({ appendRow() {} }), rowValues_: () => [], postBook_: (t) => old.push(t), post_: (t) => old.push(t), seasonOpen_: () => true, seasonOver_: () => false, potCurrent_: () => lines, futures_: () => ({ rows: [{ name: "iSo", odds: 460 }] }), dayBook_: () => book, titleLive_: () => title, pendingQueue_: () => pending, players_: () => ({ rows: [{ Email: "n", Discord: "N*S", Club: "Night Nine", ClubID: 101, DiscordID: "5" }, { Email: "g", Discord: "Godric", Club: "Lions", ClubID: "102" }] }) });
const bet = (o, txt, self) => { const b = { BetID: "B-" + String(bets.length + 1).padStart(4, "0"), Bettor: "slip_n", ChallengeID: "DAY-2026-12-22", Market: "DPROP", Pick: "newace:yes", Odds: 105, Stake: 300, Status: "Open", ...o }; bets.push(b); G.appendObj_(real.sheets.BETS, b); G.betAnnounce_(b.Bettor, b.Stake, txt || "A bet", b.Odds, "extra words", !!self); return b; };
const E = (m) => m.b.embeds[0], T = () => JSON.parse(props.BOOK_TIX || "[]");

// one board a day
hour = 7; G.bookBoard_(cfg); assert.equal(posts.length, 0, "nothing before 8 AM"); hour = 8; G.bookBoard_(cfg); assert.equal(posts.length, 1);
const board = posts[0]; assert.equal(board.via, "/send"); assert.deepEqual(board.b.components[0].components.map((x) => x.custom_id || x.url), ["hbet", "hme", "https://smallball.club/hill/bets/"]);
const all = () => Object.assign({}, ...arts.slice(-3).map((a) => a[1])); // the board is three pictures, one list each
assert.deepEqual(arts.map((a) => a[1].title), ["ACE AT MIDNIGHT", "TODAY ON THE HILL", "ACE AT SEASON END"]); assert.equal(board.b.embeds.length, 3); assert.equal(board.b.embeds[2].image.url, JSON.parse(props.BOOK_BOARD).urls[2]);
let v = all(); assert.deepEqual(JSON.parse(JSON.stringify(v.ace)), [["N*S", "+175", 1, { id: "101", club: "Night Nine", owner: "N*S", did: "5" }, 0], ["Godric", "+325", 0, { id: "102", club: "Lions", owner: "Godric", did: "" }, 0], ["Anyone else", "+1360", 0, null, 0]]); assert.match(v.foot, /2 matchup lines .* 1 of them title shot\./); assert.equal(v.props.length, 3);
G.bookBoard_(cfg); assert.equal(board.edits, 0, "same odds = no change"); props["DAY_DONE_" + day] = '{"ten":1}'; pending = true; G.bookBoard_(cfg); assert.equal(board.edits, 0, "held while a result waits to air");
pending = false; title = true; G.bookBoard_(cfg); assert.equal(posts.length, 1); assert.equal(board.edits, 1); v = all(); assert.equal(v.props[1][3], "HIT"); assert.ok(v.aceNote); title = false;
const sent = []; for (const a of arts) sent.push(a);
G.newLinesPost_([], lines, cfg); G.newLinesPost_(lines.slice(1), lines, cfg); props.FUT_POSTED = '{"x":1}'; G.futuresMovesPost_([{ email: "x", name: "iSo", pct: 30, odds: 1 }]); G.oddsBoardTick_(); assert.equal(old.length, 0); assert.equal(posts.length, 1, "the hourly odds posts are gone");

{ const n = arts.length, k = bets.length, P = { ...props }, pn = posts.length, ni = nid; bet({ Market: "DACE", Pick: "g", Odds: 325, Stake: 200 }, "Godric is the Ace at midnight"); assert.equal(arts.at(-1)[1].card.id, "102"); assert.equal(T().at(-1).s.card.owner, "Godric");
  bet({ Market: "DACE", Pick: "field", Odds: 1360, Stake: 200 }, "Anyone else"); assert.ok(!arts.at(-1)[1].card); assert.deepEqual([...G.boardSpec_(cfg).ace].map((r) => r[4]), [0, 1, 1]);
  arts.length = n; bets.length = k; posts.length = pn; nid = ni; props = P; }

// bets: small ones share a post, the rest get a ticket
bet({}, "A new Ace: YES"); bet({ BetID: "FB-0002", Odds: 900, Stake: 250 }, "A free longshot"); assert.equal(posts.length, 2); const slips = posts[1]; assert.equal(slips.edits, 1); assert.match(E(slips).title, /Today's bets · 2 · ₵300 down/); assert.match(E(slips).description, /slip\\_n\*\* · A free longshot · free bet to win ₵2,250/); assert.equal(slips.via, "/hook"); assert.equal(slips.b.username || "x", "x");
const long = bet({ Odds: 1235, Stake: 200 }, "rgbartley is Ace"), big = bet({ Stake: 2500, ChallengeID: "POT:a>b", Market: "PML", Pick: "away" }, "Godric to win"), self = bet({ Odds: -115, Stake: 500, ChallengeID: "C-0009", Market: "ML", Pick: "away" }, "slip_n wins", true);
assert.deepEqual(T().map((x) => x.s.kind), ["long", "big", "self"]); assert.equal(posts.length, 5); assert.equal(E(posts[2]).description, "extra words"); assert.equal(T()[0].s.no, "Ticket 3"); assert.equal(T()[0].s.win, "₵2,470");
// decided bets: day bets right away, game bets only after the game's payout post is due
bets[0].Status = "Won"; long.Status = "Won"; big.Status = "Lost"; self.Status = "Won"; self.Profit = 434; G.bookSync_();
assert.match(E(slips).description, /✅ \*\*slip\\_n\*\* · A new Ace: YES · ₵300 · \*\*\+₵/); assert.equal(posts[2].edits, 1); assert.equal(arts.at(-1)[1].stamp, "cashed"); assert.equal(posts[3].edits + posts[4].edits, 0, "no spoilers"); assert.equal(T().length, 2);
const c = { ID: "C-0009", Challenger: "a", Defender: "b", ChallengerName: "slip_n", DefenderName: "ginu", Created: new Date(+clock + 1000), FirstReport: new Date(+clock + 600e3) };
G.potKey_ = () => "POT:a>b"; bets.forEach((b) => { b.Placed = clock; }); G.payoutPost_(c, 7, 4, false); const q = JSON.parse(props.POST_QUEUE); assert.equal(q.length, 1); assert.equal(q[0].rc.right, "FINAL 7-4"); assert.deepEqual(q[0].rc.rows, [["slip_n", "slip_n wins", "+₵434"]]); assert.equal(q[0].rc.left, "1 ticket torn up");
G.bookSync_(); assert.equal(posts[3].edits, 0, "still not aired"); clock = new Date(+clock + 700e3); G.bookSync_(); assert.deepEqual([posts[3].edits, posts[4].edits], [1, 1]); assert.equal(T().length, 0);
assert.ok(G.receiptOut_(q[0].rc)); assert.equal(posts.length, 6); assert.equal(old.length, 0);
// nobody cashed: no post
props.POST_QUEUE = "[]"; self.Status = "Lost"; G.payoutPost_(c, 1, 4, false); assert.equal(props.POST_QUEUE, "[]"); assert.equal(old.length, 0);
// betting closed: quiet unless money is riding
G.betsClosedPost_({ ...c, Type: "Title" }, { Discord: "slip_n" }, { Discord: "ginu" }, null); assert.equal(posts.length, 6); bet({ ChallengeID: "POT:a>b", Stake: 100, Placed: clock }, "x"); const cc = { ...c, Type: "Title", Created: new Date(+clock + 5000) }; bets.at(-1).Placed = clock; G.betsClosedPost_(cc, { Discord: "slip_n" }, { Discord: "ginu" }, null); assert.match(E(posts.at(-1)).description, /title fight\n1 bet, \*\*₵100\*\* riding/);

// a player wager: one ticket, stamped along the way
let n = posts.length; const w = { WagerID: "W-0031", Maker: "a", Taker: "b", MakerName: "slip_n", TakerName: "Godric", MakerClubID: "1", TakerClubID: "2", Terms: "straight", Line: "", MakerStake: 1000, TakerStake: 1000 };
assert.ok(G.wagerCard_(w, "", "offer", "<@5>")); assert.equal(posts.length, n + 1); const wp = posts.at(-1); assert.equal(wp.b.content, "<@5>"); assert.ok(G.wagerCard_(w, "on", "on")); assert.ok(G.wagerCard_(w, "paid", "done", "", "Godric WINS")); assert.equal(posts.length, n + 1); assert.equal(wp.edits, 2); assert.equal(arts.at(-1)[1].stampText, "Godric WINS"); assert.equal(props.BOOK_WAG, "{}");
assert.equal(G.wagerCard_(w, "off", "x"), false, "a wager from before this version keeps the text posts"); assert.ok(G.wagerCard_({ ...w, Terms: "giveRuns", Line: "2" }, "", "t")); assert.equal(arts.at(-1)[1].odds, "−2 runs");

// trouble: nothing gets lost
down = "/art"; n = posts.length; bet({ Odds: 1235, Stake: 200 }, "No picture"); assert.match(E(slips).description, /No picture/, "a ticket that can't be drawn becomes a line"); assert.equal(posts.length, n); assert.equal(G.receiptOut_({}), false); delete cache.BOOK_ART_DOWN;
down = "all"; bet({}, "While Discord is down"); assert.ok(JSON.parse(props.BOOK_SLIPS).dirty); down = ""; delete cache.BOOK_ART_DOWN; G.bookSync_(); assert.match(E(slips).description, /While Discord is down/); assert.ok(!JSON.parse(props.BOOK_SLIPS).dirty);
posts.splice(posts.indexOf(slips), 1); bet({}, "After a delete"); assert.match(E(posts.at(-1)).description, /After a delete/, "a deleted post comes back");
for (let i = 0; i < 120; i++) bet({ Bettor: "philipgonzales3" }, "A long bet name with plenty of words in it number " + i); assert.match(E(posts.at(-1)).description, /earlier/); for (let i = 0; i < 60; i++) bet({ Odds: 999, Stake: 200 }, "Longshot number " + i);
// the next day
day = book.day = "2026-12-23"; G.bookBoard_(cfg); const b2 = posts.at(-1); assert.notEqual(b2, board); assert.match(E(board).description, /closed/); assert.deepEqual([...board.b.components], []);
n = posts.length; bet({}, "Tomorrow's bet"); assert.equal(posts.length, n + 1); assert.match(E(posts.at(-1)).title, /· 1 ·/);
assert.ok(props.BOOK_SLIPS_P); hour = 21; props = { ...props }; G.lastCallTick_(cfg, book); assert.match(E(posts.at(-1)).description, /Last call/); assert.ok(E(posts.at(-1)).description.split("\n").length <= 2);
// switched off = the old text, and the whale and longshot lines come through
cfg = { ...cfg, BOOK_LOOK: "FALSE" }; n = posts.length; bet({ Odds: 1235, Stake: 200 }, "x"); assert.match(old.at(-1), /Longshot|Dreamer/); bet({ Stake: 2500 }, "x"); assert.match(old.at(-1), /WHALE|Big money/); bet({ Stake: 100 }, "x", true); assert.match(old.at(-1), /backs themselves|where your mound is/); assert.match(old.at(-1), /\n-# /); bet({}, "x"); assert.equal(posts.length, n);
assert.ok(!logs.some((l) => /ERROR/.test(l)), logs.join("\n"));

// the bot can draw everything the Hill asked for
for (const [k, x] of [...sent, ...arts.slice(0, 14)]) assert.equal((await call("/art", { [k]: JSON.parse(JSON.stringify(x)) })).ok, true);
if (save) for (const [k, x] of pics) fs.writeFileSync(path.join(save, path.basename(k)), x);
console.log("Hill sportsbook test: all good");
