// 📰 Hill news as pictures: results, the Prop of the Hour, the daily twist, the nightly wrap, the awards and the mound opening, and the
// plain words whenever a picture can't be drawn. The Hill talks to the real bot code; the rest is faked. Run: node tools/hill-news-test.mjs [folder for the pictures]
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import assert from "node:assert"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), save = process.argv[2], file = (f) => { const b = fs.readFileSync(path.join(root, "discord-bot/art", f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const { default: W } = await import("../discord-bot/worker.js"), pics = new Map();
const env = { SHARED_SECRET: "s", LOGOS: { get: async () => null, put: async () => {} }, CLIPVIDS: { head: async (k) => pics.get(k) || null, get: async () => null, put: async (k, v) => { pics.set(k, v); } },
  ART_FILES: { wasm: file("resvg.wasm"), slab: file("AlfaSlabOne-Regular.ttf"), cond: file("BarlowCondensed-ExtraBold.ttf"), bold: file("KitSans-Bold.ttf"), reg: file("KitSans-Regular.ttf"), ...Object.fromEntries(["swing", "windup", "sprint", "gun", "slide", "stance"].map((k) => [k, file(k + ".png")])) } };
const draw = async (b) => (await W.fetch(new Request("https://b.test/art", { method: "POST", body: JSON.stringify({ secret: "s", ...b }) }), env, {})).json();

let cache = {}, sent = [], asks = [], down = false, hour = "1", clock = new Date("2026-12-23T07:30:00Z"), props = { BOT_SECRET: "s", BOT_WORKER_URL: "https://b.test" };
const P = () => ({ getProperty: (k) => props[k] ?? null, setProperty: (k, v) => { props[k] = v; }, deleteProperty: (k) => { delete props[k]; }, getProperties: () => props });
const G = vm.createContext({ console, PropertiesService: { getScriptProperties: P }, CacheService: { getScriptCache: () => ({ get: (k) => cache[k] ?? null, put: (k, v) => { cache[k] = v; } }) },
  Utilities: { formatDate: (d, z, f) => (f === "H" ? hour : f === "yyyy-MM-dd" ? d.toISOString().slice(0, 10) : f === "MM-dd" ? "12-22" : f.startsWith("yyyy") ? d.toISOString() : "Tue Dec 22") },
  UrlFetchApp: { fetch: (u, o) => { const b = JSON.parse(o.payload), ans = (c, x) => ({ getResponseCode: () => c, getContentText: () => JSON.stringify(x) });
    if (/\/art$/.test(u)) { if (down) return ans(500, {}); asks.push(b); return ans(200, { ok: true, url: "https://b.test/art/n" + asks.length + ".png", pics: (b.pics || []).map((p) => ({ url: `https://b.test/art/${p.z || "game"}.png` })) }); }
    sent.push(b.body || b); return ans(200, {}); } } });
vm.runInContext(fs.readFileSync(path.join(root, "hold-the-hill/HoldTheHill.gs"), "utf8"), G);
const cfg = { SEASON: 5, SEASON_NAME: "Holiday Ladder", CHALLENGE_REACH: 5, LADDER_POST_SIZE: 15, DISCORD_WEBHOOK_URL: "https://discord.com/api/webhooks/123456789012345678/t", TALK_WEBHOOK_URL: "https://discord.com/api/webhooks/123456789012345679/t", BOARD_LINK: "https://smallball.club/hill/", PRIZES: "Bragging rights" };
const men = [0, 1, 2, 3].map((r) => ({ Email: "p" + r, Discord: "Owner " + r, Club: "Club " + r, ClubID: String(100 + r), DiscordID: "10000000000000000" + r, Rank: r, Wins: 1, Losses: 1, Status: "Active" }));
let matches = []; const S = vm.runInContext("SHEETS", G), logs = [];
Object.assign(G, { cfg_: () => cfg, now_: () => clock, log_: (...a) => logs.push(a.join(" ")), players_: () => ({ rows: men }), readTable_: (n) => ({ rows: n === S.MATCHES ? matches : [] }), snapshotBoard_: () => {}, heavy_: () => false, botChannelOf_: () => "111111111111111111", moundNext_: () => "#4 is next.", sameOwner_: () => false });
const last = () => asks.at(-1).news, E = () => sent.at(-1).embeds, plain = (f) => { down = true; cache = {}; sent = []; f(); down = false; cache = {}; return JSON.stringify(sent); };

// ⚾ results: one matchup card, from the outcome saved with the game (Slip, Dec 22: "a matchup card that gives all the info in one big graphic")
const pic1 = () => asks.at(-1).pics[0], X = (o) => ({ W: men[1], L: men[2], ws: 9, ls: 4, gid: "25709", pay: { p1: 450, p2: 100 }, ...o });
for (const [type, out, kind, head, note] of [["Ladder", "Owner 1 takes #4", "takes", "Owner 1 takes #4", ""], ["Ladder", "Owner 1 holds #3 · Owner 2 drops 2", "holds", "Owner 1 holds #3", "Owner 2 drops 2"], ["Ladder", "Won by 1, needed 3+: no change", "short", "No change", "Won by 1, needed 3+"], ["Ladder", "Won, already above: no change", "short", "No change", "Won, already above"],
  ["Title", "Takes the hill", "ace", "Owner 1 takes the hill", ""], ["Title", "Defense #5 (+160)", "ace", "Owner 1 holds the hill", "Defense #5 (+160 pts)"], ["Title", "Won by 1, needed 2+: the Ace holds · Defense #6 (+320)", "short", "The Ace holds", "Won by 1, needed 2+ · Defense #6 (+320 pts)"], ["Title", "Bell: won by 1, needed 3+: #1 contender · Defense #2 (+20)", "short", "#1 contender", "Won by 1, needed 3+ · Defense #2 (+20 pts)"],
  ["Revenge", "Ace's Revenge: reclaims the hill", "ace", "Owner 1 takes the hill back", "A new reign begins"], ["Revenge", "Revenge denied · Defense #3 (+40)", "ace", "Owner 1 holds the hill", "Revenge denied · Defense #3 (+40 pts)"], ["Revenge", "Revenge fell short (won by 2, needed more than 4) · Defense #3 (+40)", "short", "Revenge fell short", "Won by 2, needed more than 4 · Defense #3 (+40 pts)"]]) {
  assert.match(G.resultPic_(type, out, X()), /^\n⟦P:\d+!:https:/); const n = pic1(); assert.deepEqual([n.kind, n.head, n.note], [kind, head, note], out); assert.equal(!!n.gold, /takes the hill/.test(head), "only a new Ace and a revenge get the gold edge: " + out); assert.equal((await draw({ pics: [n] })).ok, true); }
assert.deepEqual(JSON.parse(JSON.stringify(pic1().clubs.map((c) => [c.rank, c.score, c.pay, c.when]))), [["#1", "9", "+₵450", "win"], ["#2", "4", "+₵100", "lose"]]); G.resultPic_("Ladder", "Owner 1 takes #4", X({ drama: 16 })); assert.deepEqual([pic1().gold, pic1().chip], [1, "HILL CLASSIC"]);
G.withLad_("farm", () => G.resultPic_("Title", "Takes the hill", X({ W: men[0] }))); assert.deepEqual([pic1().title, pic1().farm, pic1().clubs[0].rank], ["NEW FARM DOG", 1, "DOG"]); assert.equal((await draw({ pics: [pic1()] })).ok, true);
// the whole way: a game is found, then settled, for every kind of ending. One picture, no club cards, nothing said twice.
{ const keep = { ...G }, row = (o) => ({ ID: "C-1", Type: "Ladder", GameID: "25709", Challenger: "p2", Defender: "p1", Notes: "", ...o }); let reign = null, dr = null;
  Object.assign(G, { itemsOn_: () => true, playBucks_: () => ({ played: 100, win: 250, charge: 100 }), ledger_: () => {}, bookSettle_: () => "", potSettle_: () => "", payoutPost_: () => {}, talkResult_: () => {}, talkLateAdd_: () => {}, aarCheck_: () => {}, upsetBonus_: () => "", savePlayers_: () => {}, writeRow_: () => {}, appendObj_: () => {}, setCfg_: () => {}, airsAt_: () => 0, standingsText_: () => "🪜 **The ladder**\n⟦Z:shot:https://b.test/art/shot.png⟧", currentReign_: () => reign, startReign_: () => "", hillDrama_: () => dr });
  const run = (o, a, b, src) => { sent = []; men.forEach((m, i) => { m.Rank = i; }); const t = { rows: [] }; G.finalize_(t, row(o), a, b, src || "auto"); return JSON.stringify(sent); };
  let t = run({}, 5, 0); assert.equal(sent.length, 1); assert.equal(E().length, 2); assert.match(E()[0].title, /^⛰️ Hill result$/); assert.equal(pic1().head, "Owner 2 takes #1"); assert.deepEqual(JSON.parse(JSON.stringify(pic1().clubs.map((c) => [c.owner, c.rank, c.score, c.pay]))), [["Owner 2", "#1", "5", "+₵450"], ["Owner 1", "#2", "0", "+₵100"]]); assert.doesNotMatch(t, /⟦|✅|for playing/); assert.match(E()[0].description, /^\[▶ Rewatch\].*25709.*Box score/); assert.equal(sent[0].content, "<@100000000000000002> <@100000000000000001>");
  G.payPlay0_ = ((f) => (...a) => { const s = f(...a); vm.runInContext("TAX_LOG_.push({ pct: 75, who: 'Owner 2', tax: 5, club: 'Club 2' })", G); return s; })(G.payPlay0_); t = run({}, 5, 0); assert.match(t, /for playing.*75%/); assert.equal(pic1().clubs[0].pay, ""); G.payPlay0_ = keep.payPlay0_;
  reign = { Reign: 3, Defenses: 1, ReignPts: 40 }; t = run({ Type: "Title", Defender: "p0" }, 13, 6); assert.deepEqual([pic1().title, pic1().gold, pic1().note], ["NEW ACE", 1, "Owner 0's reign ends at 1 defense, 40 pts"]); assert.match(E()[0].title, /NEW ACE/); assert.equal(E().length, 2); assert.match(E()[0].image.url, /art\/game/); assert.doesNotMatch(E()[0].image.url, /drama2/);
  dr = { score: 12, tags: [], text: "\n🔥 **High drama** · Drama **12**\n[▶ Rewatch](<x>) · [📊 Box score](<y>)" }; reign = { Reign: 3, Defenses: 1, ReignPts: 40 }; t = run({ Type: "Title", Defender: "p0" }, 3, 6); assert.equal(pic1().chip, "HIGH DRAMA"); assert.equal(pic1().head, "Owner 0 holds the hill"); assert.equal(t.match(/Rewatch/g).length, 1); dr = null;
  t = run({}, 0, 0, "forfeit"); assert.deepEqual(JSON.parse(JSON.stringify(pic1().clubs.map((c) => c.score))), ["W", "L"]);
  t = run({}, 4, 4); assert.equal(pic1().title, "TIE GAME"); assert.equal(pic1().head, "Owner 1 holds #1"); assert.equal(E().length, 2); assert.equal((await draw({ pics: [pic1()] })).ok, true);
  down = true; cache = {}; t = run({}, 5, 0); assert.match(t, /climbs to/); assert.match(t, /for playing/); assert.match(t, /5–0/); down = false; cache = {}; Object.assign(G, keep); men.forEach((m, i) => { m.Rank = i; });
  sent = []; G.starsOf_ = () => 9; G.post_("📡 **Game found**\n> ⚾ " + G.line_(men[2]) + "\n> ⚾ " + G.line_(men[1]) + "\n📺 watch" + G.foundPic_(row({ Notes: "Must win by 2+" }), men[2], men[1])); assert.equal(E().length, 1); assert.match(E()[0].description, /^📺 watch/); assert.equal(pic1().note, "Must win by 2+"); assert.equal((await draw({ pics: [pic1()] })).ok, true); }
sent = []; G.post_("👑 **NEW ACE!** x" + "\n⟦P:5:https://b.test/art/z.png⟧"); assert.equal(E().length, 2, "a post with its own picture keeps it"); assert.match(E()[0].image.url, /ace\.png/);

// 🌙 the nightly wrap
matches = [{ Date: "2026-12-23T01:00:00Z", Winner: "Al", Loser: "Bo", WinnerRuns: 11, LoserRuns: 3, Outcome: "Al holds #3 · Bo drops 5", Type: "Ladder" }, { Date: "2026-12-23T02:00:00Z", Winner: "Al", Loser: "Cy", WinnerRuns: 4, LoserRuns: 3, Outcome: "Takes the hill", Type: "Title" }, { Date: "2026-12-23T03:00:00Z", Winner: "Al", Loser: "Cy", WinnerRuns: 4, LoserRuns: 3, Outcome: "Defense #1 (+10)", Type: "Title" }];
const day = "2026-12-23"; props["TALK_DRAMA_" + day] = '{"s":12,"t":"Al 4–3 Cy"}'; sent = []; G.talkWrap0_(day, [""], "");
assert.deepEqual(JSON.parse(JSON.stringify(last().rows)), [["GAME OF THE DAY", "Al 4–3 Cy", "DRAMA 12"], ["HILL GAMES", "", "3"], ["THE MOUND", "Al", "1 NEW"], ["BIGGEST FALL", "Bo, lost 11–3 to Al", "DOWN 5"], ["BUSIEST", "Al. Somebody get them a nap.", "3 GAMES"]]);
assert.equal(sent.length, 1); assert.equal(E().length, 1); assert.doesNotMatch(E()[0].description || "", /Biggest fall/); assert.equal((await draw({ news: last() })).ok, true); assert.match(plain(() => G.talkWrap0_(day, [""], "")), /Biggest fall/);

// 🎁 the twist, 🏆 the awards, ⏰ the mound
const tw = { day: "12-22", icon: "🛷", name: "Sledding Hill", what: "Reach two extra spots up, any win takes the spot (no margin needed), and a lost charge drops you just 1 spot." }; G.holidayTwist_ = () => tw; sent = []; G.holidayTick_(cfg); assert.equal(sent.length, 2); for (const m of sent) { assert.ok(m.embeds[0].image); assert.doesNotMatch(JSON.stringify(m), /two extra spots/); }
assert.equal((await draw({ news: last() })).ok, true); props.HOLI_TWIST_DAY = props.HOLI_TALK_DAY = ""; assert.match(plain(() => G.holidayTick_(cfg)), /two extra spots/);
G.awards_ = () => ({ ace: { name: "N*S", club: "Ajax", value: "On the mound" }, giant: { name: "Al", club: "C", value: "5★>7★ (+25)" }, sharp: { name: "Bo", club: "D", value: "+₵12,400 betting" } }); sent = []; const n0 = asks.length; G.post_(G.awardsText_(false)); assert.equal(asks.length, n0 + 2); assert.equal(E().length, 2); assert.match(E()[0].description || E()[0].title, /award race|Prizes/);
for (const a of asks.slice(n0)) { assert.ok(a.news.rows.length <= 7); assert.equal((await draw({ news: a.news })).ok, true); } assert.match(JSON.stringify(asks.slice(n0)), /5 over 7 \(\+25\)/); assert.match(plain(() => G.post_(G.awardsText_(true))), /Haymaker/);
sent = []; G.moundOpenTo_ = () => 2; const z = G.ladderZones_(cfg, men[0], men.slice(1), null, "shot"); assert.equal(asks.at(-1).pics.length, 1); assert.deepEqual([...asks.at(-1).pics[0].clubs].map((c) => c.rank), [1, 2]);
G.post_("⏰ **The mound is open to #1–#2**\nAny win takes the hill.\n📢 <@100000000000000001> <@100000000000000002>\n" + z); assert.equal(sent.at(-1).content, "<@100000000000000001> <@100000000000000002>"); assert.doesNotMatch(E()[0].description || "", /<@/); assert.equal(E().length, 2);

// 🎯 the Prop of the Hour keeps its buttons
Object.assign(G, { pothCur_: () => null, refreshFormChoices: () => {}, betLink_: () => "https://f.test/bet", titleLive_: () => false, dayDecided_: () => ({}), dayMidnight_: () => new Date("2026-12-24T07:00:00Z") }); hour = "10"; sent = []; G.pothTick_(cfg, { day, props: [{ key: "ten", q: "💥 Somebody scores 10+ in a Hill game", yes: 270, no: -340 }], ace: [] });
assert.equal(last().kind, "poth"); assert.match(last().plate[0], /was \+270/); assert.match(JSON.stringify(sent), /Bet it now/); assert.equal(sent.at(-1).username, 'Hill Sportsbook'); assert.match(E()[0].title, /Prop of the Hour/); assert.ok(E()[0].image); assert.ok(G.cardButtons_(E()[0].title)); assert.equal((await draw({ news: last() })).ok, true);

// ⏳ the countdown, 🌟 a Farm call-up, 🗡️ the Ajax Assassins Rule (v4.59)
hour = "10"; const cur = { Reign: 9, Defenses: 7 }; let gang = null; const n1 = asks.length;
Object.assign(G, { ace_: () => men[0], ladder_: () => men.slice(1), seasonOpen_: () => true, seasonOver_: () => false, seasonEnd_: () => new Date(clock.getTime() + 11.5 * 3600e3), currentReign_: () => cur, challenges_: () => ({ rows: [] }), savePlayers_: () => {}, writeRow_: () => {}, setCfg_: () => {}, ledger_: () => {}, refreshFormChoices: () => {},
  newChallenge_: (ct, type) => ({ ID: "g" + ct.rows.length, Type: type, Status: "Accepted" }), aarBetSettle_: () => "", aarLineTxt_: () => "", aarRound_: () => {}, aarRefundAll_: () => {}, standingsText_: () => "" });
const show = async (f, kind, has, not) => { sent = []; f(); const n = last(); assert.equal(n.kind, kind); assert.equal(sent.length, 1); assert.ok(E()[0].image || E()[1].image); const t = JSON.stringify(sent[0]); for (const h of has) assert.match(t, h); for (const h of not) assert.doesNotMatch(t, h); assert.equal((await draw({ news: n })).ok, true); assert.ok(t.length < 1500, "short"); return n; };
Object.assign(cfg, { COUNTDOWN_HOURS: "24, 12, 1", NEXT_SEASON_NAME: "Season 6", FINAL_BELLS: 2 });
const wipe = () => { for (const k of Object.keys(props)) if (/^(COUNTDOWN|AAR)/.test(k)) delete props[k]; };
const c = await show(() => G.countdownTick_(cfg), "count", [/12 HOURS LEFT/, /Season 6/, /no warning/], [/Next up the climb/]); assert.equal(c.big, "12 hours left"); assert.deepEqual([...c.rows[0]], ["On the mound", "Owner 0", "7 defenses"]);
wipe(); assert.match(plain(() => G.countdownTick_(cfg)), /Next up the climb/);
await show(() => G.post_(G.promoBig_(men[1], 6.5, 12)), "promo", [/Golden Knuckles/, /#12/], [/whole climb/]); assert.match(plain(() => G.post_(G.promoBig_(men[1], 6.5, 12))), /whole climb/);
cur.Defenses = G.aarCfg_(cfg).start; wipe(); props.AAR_PING_V356 = "x"; const rule = await show(() => G.aarCheck_(), "gang", [/`\/gang`/, /#1 contender/], [/buys in/]); assert.equal(rule.rows.length, 4);
wipe(); assert.match(plain(() => G.aarCheck_()), /buys in/);
gang = { phase: "ready", ace: "p0", members: ["p1", "p2"], need: 2, defs: cur.Defenses, level: 0, reign: 9, pot: { p1: 500, p2: 500 } }; props.AAR = JSON.stringify(gang);
await show(() => G.aarStart_(), "gang", [/Start it/, /team\/100/], [/Pot \*\*/]);
const played = (ra, rb) => { const S = JSON.parse(props.AAR); S.order.forEach((id) => Object.assign(S.games[id], { result: "done", ra, rb })); props.AAR = JSON.stringify(S); }; const set = props.AAR;
played(3, 9); const iron = await show(() => G.aarGauntletDone_(), "iron", [/IRON ACE/, /next gang \(3 clubs\)/], []); assert.match(iron.big, /gang 6$/);
props.AAR = set; played(9, 3); const fall = await show(() => G.aarGauntletDone_(), "gang", [/GOT THE ACE/], [/Seeds:/]); assert.match(fall.big, /^Gang 18, Ace /);

// 🎉 Opening Day
Object.assign(G, { farmReady_: () => false, trimClubs_: () => {}, expireSlots_: () => {}, trackClimb_: () => {}, endReign_: () => {}, startReign_: () => {}, carryWallets_: () => {}, ensureItemsForm_: () => {}, SpreadsheetApp: { getActive: () => ({ getSheetByName: () => null }) } }); cfg.STATE_SEASON_CLOSED = "yes";
const day1 = await show(() => G.autoNextSeason_(), "open", [/Season 6 is OPEN/], [/sign-up order/]); assert.equal(day1.right, "Season 6"); assert.match(plain(() => G.autoNextSeason_()), /sign-up order/);

// odd values draw, a failure rests, and CLUB_CARDS=false turns the pictures off
for (const v of [{}, { kind: "zzz", rows: "x", plate: 4 }, { kind: "wrap", rows: [null, [], ["<b>&", "x".repeat(300), "🔥"]] }, { big: "word ".repeat(60), note: "word ".repeat(90) }]) assert.equal((await draw({ news: v })).ok, true);
for (const [k, v] of pics) assert.ok(Buffer.from(v).readUInt32BE(16) >= Buffer.from(v).readUInt32BE(20) * 1.3, k + " is wide enough for Discord");
down = true; cache = {}; assert.equal(G.newsPic_("wrap", {}), ""); assert.ok(cache.NEWS_ART_DOWN); down = false; assert.equal(G.newsPic_("wrap", {}), ""); cache = {}; cfg.CLUB_CARDS = "FALSE"; assert.equal(G.newsPic_("wrap", {}), "");
assert.deepEqual(logs.filter((l) => /ERROR/.test(l)), []);
if (save) for (const [f, v] of pics) fs.writeFileSync(path.join(save, path.basename(f)), v);
console.log("Hill news test: all good");
