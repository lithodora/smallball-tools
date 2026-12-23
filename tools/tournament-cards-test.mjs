// 🃏 Tournament scoreboards and team cards: pretend tournaments through the real tournament script, with a pretend Discord that keeps
// and edits messages; every picture it asks for is then drawn by the real bot. Also /card and buying for owners who aren't on the Hill.
// Nothing touches the network.  Run: node tools/tournament-cards-test.mjs [folder to save the pictures in]
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import assert from "node:assert"; import crypto from "node:crypto"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), save = process.argv[2], read = (f) => fs.readFileSync(path.join(root, f)), MIN = 60000, DAY = 864e5;
const TC = read("tournament-script/SmallBallTournament.gs").toString(), HOOK = "https://discord.com/api/webhooks/1/abc", DID = (n) => String(100000000000000000n + BigInt(n));
const J = (x) => JSON.parse(JSON.stringify(x));

// A tournament on a pretend clock. mode.bot / mode.edit can be switched off to see the text come back.
function world(cfg, mode = {}) {
  const w = { now: Date.UTC(2026, 11, 22, 15), msgs: [], pics: [], logs: [], text: [], mode, games: [], T: null, props: { BOT_SECRET: "s" }, cache: {}, tabs: {} };
  class FD extends Date { constructor(...a) { a.length ? super(...a) : super(w.now); } static now() { return w.now; } }
  const resp = (c, b) => ({ getResponseCode: () => c, getContentText: () => (typeof b === "string" ? b : JSON.stringify(b)) });
  const store = { getProperty: (k) => (k in w.props ? w.props[k] : null), setProperty: (k, v) => { w.props[k] = String(v); }, deleteProperty: (k) => { delete w.props[k]; } };
  const G = vm.createContext({ console, Date: FD, Utilities: { sleep() { }, formatDate: (d) => new Date(d).toISOString() }, PropertiesService: { getScriptProperties: () => store }, LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock() { }, releaseLock() { } }) },
    CacheService: { getScriptCache: () => ({ get: (k) => w.cache[k] || null, put: (k, v) => { w.cache[k] = v; }, remove() { } }) }, ScriptApp: {}, SpreadsheetApp: {}, FormApp: {}, Session: {}, Logger: console,
    ContentService: { MimeType: {}, createTextOutput: (t) => ({ setMimeType: () => JSON.parse(t) }) },
    UrlFetchApp: { fetch: (u, o) => {
      const b = o && o.payload ? JSON.parse(o.payload) : null;
      if (/\/art$/.test(u)) { assert.equal(b.secret, "s"); if (mode.bot === false) return resp(500, "down"); w.pics.push(...b.pics); return resp(200, { ok: true, pics: b.pics.map((p, i) => ({ url: "https://b.test/" + (w.pics.length - b.pics.length + i) + ".png", color: 1, clubs: (p.k === "golf" ? p.teams.flatMap((t) => t.clubs) : p.clubs || []).map((c) => ({ color: 1, say: "Go " + c.id, own: c.id === "2" && c.when === "lose" })) })) }); }
      if (/\/hook$/.test(u)) { w.relayed = (w.relayed || 0) + 1; u = b.url; o = { method: b.method.toLowerCase(), relay: 1 }; Object.assign(o, { b: b.body }); }
      const body = o.b || b, m = /webhooks\/1\/abc\/messages\/(\d+)/.exec(u);
      if (!String(u).startsWith(HOOK)) return resp(404, "{}");
      if (mode.block && !o.relay) return resp(429, "error code: 1015");
      if (m) { assert.equal(o.method, "patch"); if (mode.edit === false) return resp(404, "{}"); const x = w.msgs.find((y) => y.id === m[1]); x.edits.push(body); x.now = body; return resp(200, { id: x.id }); }
      const id = String(9000 + w.msgs.length); w.msgs.push({ id, first: body, now: body, edits: [], at: w.now }); return resp(200, { id });
    } } });
  vm.runInContext(TC + "\n;Object.assign(globalThis, { crownReady_, cardDid_ });", G); w.G = G;
  const C = Object.assign({ TOURNEY_NAME: "Test Cup", PACE: "slowpitch", FORMAT: "double", SEEDING: "signup", START: "S", ALLOWED_KINDS: "big", POST_DELAY_MINUTES: "25", TIE_RULE: "replay", NO_SHOW: "higher seed", DISCORD_WEBHOOK_URL: HOOK, BOARD_LINK: "https://smallball.club/t/x/", SIGNUP_CLOSE: "S", MAX_PER_OWNER: 2, SLUG: "test-cup" }, cfg);
  const start = w.now + 5 * MIN; w.C = C; w.et = [];
  Object.assign(G, { cfg_: () => C, when_: () => start, log_: (a, b, c) => w.logs.push(b + " " + (c || "")), stateGet_: () => w.T, stateSet_: (T) => { w.T = T; }, snapshot_: () => { }, wake_: () => { }, tAlerts_: () => { }, clubGames_: (id) => w.games.filter((g) => g.away_team_id === Number(id) || g.home_team_id === Number(id)),
    sbOwner_: () => "", sbtcNames_: () => ({}), remember_: () => { }, clubProfile_: () => null,
    readTable_: (n, cols) => { const t = (w.tabs[n] = w.tabs[n] || []); return { sh: { getRange: () => ({ setNumberFormat() { } }) }, head: cols || [], rows: n === "Entrants" ? w.et : t }; }, writeRow_: () => { }, appendRow_: (t, r) => { t.rows.push(Object.assign({}, r)); } });
  w.join = (n, more) => { for (let i = 1; i <= n; i++) w.et.push(Object.assign({ Email: "o" + i + "@x.com", Discord: "Owner" + i, DiscordID: i === 3 ? "" : DID(i), Owner: "Owner" + i, Club: "Club <" + i + "> & Co", ClubID: i, Stars: 5 + (i % 5), Status: "In", Joined: new Date(w.now - (n - i) * MIN) }, more && more(i))); };
  w.start = start; w.go = (t) => { w.now = Math.max(w.now, t); }; w.titles = () => w.msgs.map((m) => (m.first.embeds[0].title || "").trim());
  // one pass of the clock, the same steps in the same order as tickOne_
  w.tick = () => { const T = w.T; G.detect_(T, C); G.postDue_(T, C); G.deadlines_(T, C); G.waves_(T, C); if (!T.done && G.crownReady_(T)) G.crown_(T, C); };
  let gid = 500; w.game = (away, home, ra, rb) => { const g = { game_id: ++gid, away_team_id: away, home_team_id: home, away_runs: null, home_runs: null, kind: "big", finished_at: new Date(w.now).toISOString(), ra, rb }; w.games.push(g); return g; };
  w.air = () => { w.now += 30 * MIN; w.games.forEach((g) => { if (g.away_runs == null) { g.away_runs = g.ra; g.home_runs = g.rb; } }); };
  w.draw = () => { w.T = G.createTournament_(w.et.slice(), C); const E = G.entrantMap_(); if (!G.fieldSend_(w.T, C, E)) G.post_(G.drawnText_(w.T, C, E)); };
  w.sides = (m) => [G.sideClub_(w.T, m.a), G.sideClub_(w.T, m.b)];
  w.openNow = () => w.T.matches.filter((m) => m.openAt && !m.winner && !m.void);
  return w;
}
const clean = (w) => assert.ok(!w.logs.some((l) => /ERROR/.test(l)), w.logs.filter((l) => /ERROR/.test(l)).join("\n")), all = [];

// ── 🐢 Slow Pitch, start to finish
{ const w = world({}); w.join(5); w.draw(); assert.equal(w.pics[0].k, "field"); assert.equal(w.pics[0].clubs.length, 5); assert.equal(w.msgs[0].first.content.split(" ").length, 4, "everyone with a Discord account is tagged once"); assert.match(w.msgs[0].first.embeds[0].description, /24 hours/);
  w.go(w.start); w.tick(); const n0 = w.openNow().length; assert.ok(n0 >= 1); assert.equal(w.msgs.length, 1 + n0, "one post per open match");
  const m0 = w.openNow()[0], [a, b] = w.sides(m0), post = w.msgs.find((x) => x.id === m0.msg); assert.equal(post.now.embeds[0].title, "Your match is open");
  assert.match(post.now.embeds[0].description, new RegExp("sbx_as=" + a + "#/team/" + b)); assert.match(post.now.embeds[0].description, new RegExp("vs `" + b + "`")); assert.match(post.now.embeds[0].description, /<t:\d+:R>/); assert.doesNotMatch(post.now.embeds[0].description, /\]\(</);
  const posts = w.msgs.length; w.game(a, b, 4, 9); w.now += MIN; w.tick(); assert.equal(w.msgs.length, posts, "a game found is an edit, not a post"); let bp = w.pics.at(-1); assert.equal(bp.chip, "GAME 1 LIVE"); assert.ok(bp.clubs.every((c) => c.cells.every((x) => x === "")), "no spoilers while it airs");
  assert.match(post.now.embeds[0].title, /it's your game/); assert.match(post.now.embeds[0].description, /Watch Owner/); assert.doesNotMatch(post.now.embeds[0].description, new RegExp("sbx_as=" + a + "#"), "no start link for a game already played");
  w.air(); w.tick(); assert.equal(w.msgs.length, posts); bp = w.pics.at(-1); assert.equal(bp.chip, "GAME 1 IN"); assert.deepEqual(J(bp.clubs.map((c) => c.cells)), [[4, "", 4], [9, "", 9]]); assert.match(bp.foot, new RegExp("Owner" + b + " leads by 5"));
  // 4 hours left: only the owner who still owes a game
  w.go(m0.deadline - 3 * 60 * MIN); w.tick(); const strip = w.msgs.find((x) => /Time's up/.test(x.first.embeds[0].description)); assert.ok(strip); assert.ok(strip.first.content.includes(DID(b)) || b === 3); assert.ok(!strip.first.content.includes(DID(a)));
  w.game(b, a, 2, 2); w.now += MIN; w.tick(); w.air(); w.tick(); assert.equal(m0.winner, b);
  const res = w.msgs.find((x) => /wins the match, 11–6/.test(x.first.embeds[0].title)); assert.ok(res, w.titles().join(" | ")); assert.match(res.first.embeds[0].description, new RegExp("“Go " + b + "”")); assert.match(res.first.embeds[0].description, /➡️/); assert.match(res.first.embeds[0].description, /drops to the losers bracket/); assert.match(res.first.embeds[0].description, /Game 1.*Game 2/); assert.match(post.now.embeds[0].title, /^Final: /);
  // play the rest: a level match, a skipped game, the crown
  let k = 0, skipped = null;
  for (let i = 0; i < 60 && !w.T.done; i++) { w.now += 2 * MIN; w.tick(); w.openNow().forEach((m) => { const [x, y] = w.sides(m); if (!skipped) { skipped = m; w.game(x, y, 3, 1); return; } if (m === skipped) { if (m.legs.A && m.legs.A.posted) w.go(m.deadline + MIN); return; } if (m.legs.A) return; k++; w.game(x, y, k === 1 ? 5 : 6, k === 1 ? 5 : 2); w.now += MIN; w.game(y, x, k === 1 ? 7 : 1, k === 1 ? 7 : 4); }); w.now += MIN; w.tick(); w.air(); }
  assert.ok(w.T.done, "it finishes"); clean(w); const real = w.T.matches.filter((m) => m.winner && !m.bye && !m.void && m.loser > 0), strips = w.msgs.filter((x) => /Time's up/.test(x.first.embeds[0].description)).length;
  assert.equal(w.msgs.length, 2 + real.length * 2 + strips, "two posts a match, plus the field, the champion and the 4-hour calls"); assert.ok(real.every((m) => /^Final: /.test(w.msgs.find((x) => x.id === m.msg).now.embeds[0].title)), "every scoreboard ends on FINAL");
  assert.ok(w.pics.some((p) => /didn't start a game in time/.test(p.foot || ""))); assert.ok(w.pics.some((p) => /road runs/.test(p.foot || "")));
  const ch = w.pics.at(-1); assert.equal(ch.k, "champ"); assert.equal(ch.clubs[0].now.slug, "test-cup"); assert.equal(ch.clubs[0].now.c, 1); assert.match(w.msgs.at(-1).first.embeds[0].title, /wins it all/); assert.match(w.msgs.at(-1).first.embeds[0].description, /Runner-up/); assert.ok(w.pics.some((p) => p.br === "F") && w.pics.some((p) => p.br === "L"));
  assert.ok(w.msgs.every((m) => (m.first.content || "").length < 2000 && m.first.embeds[0].description.length < 4000)); all.push(...w.pics);
  if (save) fs.writeFileSync(path.join(save, "posts.json"), JSON.stringify(w.msgs.map((m) => ({ first: m.first, now: m.now })), null, 1)); }

// ── a big field: one column, split into pictures in one post, nobody left out
for (const [n, sizes] of [[8, [8]], [13, [7, 6]], [17, [6, 6, 5]], [48, [8, 8, 8, 8, 8, 8]]]) { const w = world({}); w.join(n); w.draw(); assert.deepEqual(w.pics.map((p) => p.clubs.length), sizes); assert.equal(w.msgs.length, 1); assert.equal(w.msgs[0].first.embeds.length, sizes.length); assert.equal(new Set(w.pics.flatMap((p) => p.clubs.map((c) => c.id))).size, n); clean(w); if (n === 13) all.push(...w.pics); }

// ── ⚡ Quick Draw: one score column, and a tie is played again
{ const w = world({ PACE: "quickdraw", FORMAT: "single" }); w.join(4); w.draw(); w.go(w.start); w.tick(); const m = w.openNow()[0], [a, b] = w.sides(m), msg = w.msgs.find((x) => x.id === m.msg); assert.equal(w.msgs.length, 3); assert.equal(msg.now.embeds[0].title, "Your match is ready");
  w.game(b, a, 3, 3); w.now += MIN; w.tick(); assert.equal(w.pics.at(-1).chip, "LIVE"); assert.equal(msg.now.embeds[0].title, "Game on"); w.air(); w.tick(); assert.match(w.pics.at(-1).foot, /3–3 tie/); assert.equal(w.msgs.length, 4); assert.match(JSON.stringify(w.msgs.at(-1).first), /play it again/);
  w.now += MIN; w.game(a, b, 8, 2); w.now += MIN; w.tick(); w.air(); w.tick(); assert.equal(m.winner, a); assert.deepEqual(J(w.pics.filter((p) => p.k === "board" && p.chip === "FINAL")[0].clubs.map((c) => c.cells)), [[8], [2]]); clean(w); all.push(...w.pics); }

// ── the bot is down, or pictures are switched off: the text posts as before, and a match that opened as text stays text
for (const [cfg, mode] of [[{}, { bot: false }], [{ TEAM_CARDS: "false" }, {}]]) { const w = world(cfg, mode); w.join(4); w.draw(); w.go(w.start); w.tick(); assert.match(JSON.stringify(w.msgs[0].first), /bracket is set/); assert.match(JSON.stringify(w.msgs[1].first), /24 HOURS/); assert.equal(w.msgs.length, 2);
  const m = w.openNow()[0], [a, b] = w.sides(m); w.game(a, b, 4, 9); w.now += MIN; w.tick(); assert.match(JSON.stringify(w.msgs.at(-1).first), /started its game/); w.air(); w.tick(); assert.match(JSON.stringify(w.msgs.at(-1).first), /game 1/); w.game(b, a, 2, 2); w.now += MIN; w.tick(); w.air(); w.tick(); assert.match(JSON.stringify(w.msgs.at(-1).first), /11–6/); assert.equal(m.winner, b); clean(w); assert.equal(w.pics.length, 0); }
// ── a scoreboard someone deleted: the news still gets out
{ const w = world({}, { edit: false }); w.join(4); w.draw(); w.go(w.start); w.tick(); const m = w.openNow()[0], [a, b] = w.sides(m), n = w.msgs.length; w.game(a, b, 4, 9); w.now += MIN; w.tick(); assert.equal(w.msgs.length, n + 1); assert.match(JSON.stringify(w.msgs.at(-1).first), /started its game/); clean(w); }
// ── Discord turning Google away: posts and edits go through the bot
{ const w = world({}, { block: true }); w.join(4); w.draw(); w.go(w.start); w.tick(); assert.equal(w.msgs.length, 3); assert.ok(w.relayed >= 3); const m = w.openNow()[0], [a, b] = w.sides(m); w.game(a, b, 4, 9); w.now += MIN; w.tick(); assert.equal(w.msgs.find((x) => x.id === m.msg).edits.length, 1); clean(w); }
// ── one owner with both clubs: the clubs' names tell them apart
{ const w = world({}); w.join(2, () => ({ Discord: "Same", Owner: "Same", DiscordID: DID(1) })); w.C.FORMAT = "single"; w.draw(); w.go(w.start); w.tick(); assert.deepEqual(J(w.pics.at(-1).cols), ["#1\nstarts", "#2\nstarts", "Total\nruns"]); assert.match(w.msgs.at(-1).first.embeds[0].description, /Club <1\\> & Co: start your game/); assert.equal(w.msgs.at(-1).first.content, "<@" + DID(1) + ">"); clean(w); all.push(...w.pics); }

// ── ⛳ the Scramble: teams, the match scoreboards (below) and both champions
{ const w = world({ FORMAT: "scramble", PACE: "quickdraw", SCRAMBLE_PARTNERS: "matched" }); w.G.clubStarsNow_ = (r) => Number(r.Stars); w.join(9); w.T = w.G.drawScramble_(w.C, w.et); w.G.scrDrawPost_(w.T, w.C); const p = w.pics.at(-1); assert.equal(p.k, "teams"); assert.equal(p.teams.length, 4); assert.ok(p.teams.every((t) => t.clubs.length === 2)); assert.match(w.msgs[0].first.embeds[0].description, /How a match works/); assert.match(w.msgs[0].first.embeds[0].description, /alternate/);
  const c = w.T.seeds[0].club; w.T.matches.forEach((m) => { m.winner = m.winner || c; m.loser = m.loser || w.T.seeds[1].club; }); w.G.strokePlay_ = () => null; w.G.scrCrown_(w.T, w.C); assert.equal(w.pics.at(-1).clubs.length, 2); assert.match(w.msgs.at(-1).first.embeds[0].title, /win it all/); clean(w); all.push(...w.pics); }

// ── ⛳ Scramble matches, start to finish: one scoreboard a match, one result post, and no scores before a nine has aired
const golf = (cfg, mode, noBox) => { const w = world(Object.assign({ FORMAT: "scramble", PACE: "", WAVE_MINUTES: "90", SCRAMBLE_PARTNERS: "matched" }, cfg), mode), rnd = ((x) => () => (x = (x * 16807) % 2147483647) / 2147483647)(11); w.G.clubStarsNow_ = (r) => Number(r.Stars); w.join(8);
  w.G.gameRecord_ = (gid) => { if (noBox) return { err: "no login connected" }; const g = w.games.find((x) => String(x.game_id) === String(gid)); return { g: { away_team_id: g.away_team_id, result: { line: g.line } } }; };
  w.play = (g) => { const other = g.tee === g.a ? g.b : g.a, inn = () => Array.from({ length: 9 }, () => (rnd() < 0.6 ? 0 : Math.floor(rnd() * 5))), line = { away: inn(), home: inn() }, sum = (x) => x.reduce((p, q) => p + q, 0), x = w.game(g.tee, other, sum(line.away), sum(line.home)); x.line = line; x.away_runs = x.ra; x.home_runs = x.rb; return x; };
  w.T = w.G.drawScramble_(w.C, w.et); w.G.scrDrawPost_(w.T, w.C); w.go(w.start); w.tick(); return w; };
{ const w = golf({}), m = w.openNow()[0], post = w.msgs.find((x) => x.id === m.msg), d = () => post.now.embeds[0].description; assert.equal(w.msgs.length, 1 + w.openNow().length, "one post a match"); assert.equal(post.first.content.split(" ").length, m.games.some((g) => g.a === 3 || g.b === 3) ? 3 : 4, "all four owners are tagged");
  assert.equal((d().match(/start your game/g) || []).length, 4); assert.match(d(), /Front 9[\s\S]*Back 9/); assert.match(d(), /<t:\d+:R>/); assert.doesNotMatch(d(), /\]\(</); const n = w.msgs.length;
  w.play(m.games[0]); w.play(m.games[1]); w.now += MIN; w.tick(); assert.equal(w.msgs.length, n, "games found are an edit"); assert.equal(post.edits.length, 1, "one edit for both"); let g = w.pics.at(-1); assert.equal(g.chip, "2 OF 4 PLAYED"); assert.equal(g.tone, "LIVE"); assert.ok(g.teams.every((t) => t.cells.every((c) => c === "")), "no spoilers while they air"); assert.match(d(), /Watch Owner/); assert.doesNotMatch(d(), /✅/);
  w.now += 30 * MIN; w.tick(); assert.equal(w.msgs.length, n, "a nine is an edit"); g = w.pics.at(-1); assert.equal(g.tone, "IN"); assert.match(g.foot, /front nine/); assert.equal(typeof g.teams[0].cells[0], "number"); assert.equal(g.teams[0].cells[1], ""); assert.equal((d().match(/✅/g) || []).length, 2); assert.equal((d().match(/start your game/g) || []).length, 2);
  w.play(m.games[2]); w.play(m.games[3]); w.now += MIN; w.tick(); g = w.pics.at(-1); assert.equal(g.chip, "4 OF 4 PLAYED"); assert.equal(g.teams[0].cells[1], "", "back nine still hidden"); w.now += 30 * MIN; w.tick(); assert.ok(m.winner > 0); g = w.pics.filter((p) => p.k === "golf" && p.chip === "FINAL")[0]; assert.deepEqual(J(g.teams.map((t) => t.cells[2])), [m.mp.win.filter((x) => x > 0).length, m.mp.win.filter((x) => x < 0).length]); assert.equal(g.win, m.winner === w.sides(m)[0] ? 0 : 1);
  assert.match(post.now.embeds[0].title, /^Final: /); const res = w.msgs.find((x) => /win the match|move on/.test(x.first.embeds[0].title)); assert.ok(res, w.titles().join(" | ")); assert.match(res.first.embeds[0].description, /➡️/); assert.match(res.first.embeds[0].description, /Game 1.*Game 4/); assert.match(res.first.embeds[0].description, /“Go/);
  for (let i = 0; i < 40 && !w.T.done; i++) { w.openNow().forEach((x) => x.games.forEach((q) => { if (!q.gid) w.play(q); })); w.now += MIN; w.tick(); w.now += 30 * MIN; w.tick(); }
  assert.ok(w.T.done, "it finishes"); clean(w); const real = w.T.matches.filter((x) => x.winner && !x.bye && !x.void); assert.ok(real.every((x) => /^Final: /.test(w.msgs.find((y) => y.id === x.msg).now.embeds[0].title))); assert.ok(w.pics.some((p) => p.k === "news" && p.v.rows.length === 6), "stroke play"); assert.equal(w.msgs.length, 3 + real.length * 2, w.titles().join(" | ")); assert.ok(w.pics.some((p) => p.k === "golf" && p.br === "F")); assert.ok(w.msgs.every((x) => x.first.embeds)); all.push(...w.pics);
  if (save) fs.writeFileSync(path.join(save, "scramble-posts.json"), JSON.stringify(w.msgs.map((x) => ({ first: x.first, now: x.now })), null, 1)); }
// no box scores: scored as a Nassau, and the result says why. Nobody plays: the higher seed. The organizer settles one.
{ const w = golf({}, {}, true), [m, m2] = w.openNow(); m.games.forEach(w.play); w.now += MIN; w.tick(); w.now += 30 * MIN; w.tick(); assert.ok(m.nassau && m.winner); let g = w.pics.filter((p) => p.chip === "FINAL").at(-1); assert.match(g.cols[0], /best runs/); assert.match(g.foot, /Nassau/); assert.match(w.msgs.at(-1).first.embeds[0].description + w.msgs.at(-2).first.embeds[0].description, /scored as a Nassau/);
  w.go(m2.deadline + MIN); w.tick(); assert.equal(m2.how, "no-show"); g = w.pics.filter((p) => p.chip === "FINAL").at(-1); assert.match(g.foot, /Nobody teed off/); const m3 = w.openNow()[0]; if (m3) { w.G.finish_(w.T, m3, w.sides(m3)[0], null, "organizer"); assert.equal(w.G.resultSend_(w.T, w.C, w.G.entrantMap_(), m3), true); assert.match(w.pics.at(-1).foot, /organizer/); } clean(w); all.push(...w.pics); }
// the bot is down: every Scramble post comes out as the text it always was
{ const w = golf({}, { bot: false }), m = w.openNow()[0], tx = (n) => JSON.stringify(w.msgs.at(n).first); assert.ok(w.msgs.some((x) => /First tee time/.test(JSON.stringify(x.first)))); m.games.slice(0, 2).forEach(w.play); let n = w.msgs.length; w.now += MIN; w.tick(); assert.equal(w.msgs.length, n + 2); assert.match(tx(-1), /Front nine/); w.now += 30 * MIN; w.tick(); assert.match(tx(-1), /Front nine is in/); m.games.slice(2).forEach(w.play); w.now += MIN; w.tick(); w.now += 30 * MIN; w.tick(); assert.ok(w.msgs.some((x) => /beats Team/.test(JSON.stringify(x.first)))); assert.equal(w.pics.length, 0); clean(w); }

// ── 🆕 a sign-up shows the card, and the first Discord account to sign a team up keeps it
const S = world({ PACE: "slowpitch" }); { const w = S; w.start = w.now + DAY; w.G.when_ = () => w.start; const sub = { email: "a@x.com", discord: "Ann", discordId: DID(1), owner: "Ann", club: "Aces", clubId: "77", stars: "8" };
  const rec = { Email: "a@x.com", Discord: "Ann", DiscordID: DID(1), Owner: "Ann Smith", Club: "Aces", ClubID: "77", Stars: "8" }; w.G.cardClaim_(rec); assert.equal(w.G.signupSend_(w.C, rec, "**1** club in"), true); assert.match(w.msgs[0].first.embeds[0].title, /New sign-up: Ann$/, "first name only"); assert.match(w.msgs[0].first.embeds[0].description, /`\/card`/); all.push(...w.pics);
  w.G.cardClaim_({ ...rec, DiscordID: DID(2) }); assert.equal(w.G.cardDid_("77", DID(2)), DID(1)); assert.equal(w.G.tcCards_(DID(2)).cards.length, 0); assert.deepEqual(J(w.G.tcCards_(DID(1)).cards), [{ id: "77", club: "Aces", owner: "Ann" }]);
  w.G.cardClaim_({ ClubID: "77", DiscordID: DID(2) }, true); assert.equal(w.G.cardDid_("77"), DID(2)); w.G.cardClaim_({ ClubID: "77", DiscordID: DID(1) }, true);
  const no = w.G.doPost({ postData: { contents: JSON.stringify({ secret: "no", action: "cardclubs", user: { id: DID(1) } }) } }); assert.equal(no.ok, false); clean(w); }

// ── the real bot draws every picture asked for above, with records and medals from the bracket pages
const { default: W } = await import("../discord-bot/worker.js"), D = await import("../discord-bot/art/draw.mjs"), ab = (f) => { const b = read("discord-bot/art/" + f); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const kv = new Map(), pics = new Map(), sent = [], waits = [], { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519"); let hill = null, tcOn = true, asked = 0;
const env = { SHARED_SECRET: "s", BOT_TOKEN: "t", LOGO_CHANNEL: "111111111111111111", HILL_URL: "https://hill.test/", TOURNEY_URL: "https://tc.test/", DISCORD_PUBLIC_KEY: publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("hex"),
  LOGOS: { get: async (k, t) => { const v = kv.get(k); return v == null ? null : t === "arrayBuffer" ? v : String(v); }, put: async (k, v) => { kv.set(k, v); }, delete: async (k) => { kv.delete(k); } }, CLIPVIDS: { head: async (k) => pics.get(k) || null, get: async () => null, put: async (k, v) => { pics.set(k, v); } },
  ART_FILES: { wasm: ab("resvg.wasm"), slab: ab("AlfaSlabOne-Regular.ttf"), cond: ab("BarlowCondensed-ExtraBold.ttf"), swing: ab("swing.png"), windup: ab("windup.png"), sprint: ab("sprint.png") } }, ctx = { waitUntil: (p) => waits.push(p) };
const cl = (id) => ({ id, n: "C" + id }), M = (a, z, win, x) => Object.assign({ a, z, w: win.id }, x), team = { id: 1000000001, clubs: [cl(77), cl(5)] }, team2 = { id: 1000000002, clubs: [cl(6), cl(7)] };
const files = { "tournaments/index.json": { list: [{ slug: "old", status: "done", finished: 5 }, { slug: "scr", status: "done", finished: 6 }, { slug: "live", status: "live", finished: 0 }] },
  "t/old/bracket.json": { done: true, champ: cl(77), runner: cl(2), seeds: [cl(77), cl(2), cl(3)], matches: [M(cl(77), null, cl(77), { bye: true }), M(cl(2), cl(3), cl(2)), M(cl(77), cl(2), cl(77))] },
  "t/scr/bracket.json": { done: true, champ: team, runner: team2, seeds: [team, team2], matches: [M(team, team2, team)] }, "t/live/bracket.json": { seeds: [cl(77), cl(3)], matches: [M(cl(77), cl(3), cl(3)), M(cl(77), cl(3), { id: 0 })] } };
globalThis.fetch = async (u, o) => { u = String(u); const raw = /smallball-tools\/main\/docs\/([^?]*)/.exec(u); if (raw) { asked++; return files[raw[1]] ? new Response(JSON.stringify(files[raw[1]])) : new Response("no", { status: 404 }); }
  const b = o && o.body ? JSON.parse(o.body) : null; if (u.startsWith("https://tc.test")) return new Response(JSON.stringify(tcOn ? S.G.doPost({ postData: { contents: o.body } }) : { ok: true, content: "Unknown" })); if (u.startsWith("https://hill.test")) return new Response(JSON.stringify(hill(b))); sent.push({ u, m: o.method, b }); return new Response('{"id":"5"}'); };
const art = async (b) => (await W.fetch(new Request("https://b.test/art", { method: "POST", body: JSON.stringify(b) }), env, ctx)).json();
kv.set("index", '{"1":5}'); kv.set("img:1", ab("swing.png"));
const uniq = [...new Map(all.map((p) => [JSON.stringify(p), p])).values()]; for (const p of uniq) { const n = pics.size, r = await art({ secret: "s", pics: [p] }); assert.equal(r.ok, true, p.k + ": " + r.error); assert.equal(r.pics[0].clubs.length, p.k === "golf" ? 4 : p.k === "teams" || p.k === "strip" || p.k === "news" ? 0 : p.clubs.length); if (save && pics.size > n) fs.writeFileSync(path.join(save, String(n).padStart(3, "0") + "-" + p.k + ".png"), [...pics.values()].at(-1)); }
assert.ok(asked <= 5, "the brackets are read once"); assert.equal((await art({ secret: "s", pics: [{ k: "nope" }] })).ok, false);
const rec = JSON.parse(kv.get("cc:trec")); assert.deepEqual(rec.by, { old: { 2: [1, 1, 0, 1], 3: [0, 1, 0, 0], 77: [1, 0, 1, 0] }, scr: { 5: [1, 0, 1, 0], 6: [0, 1, 0, 1], 7: [0, 1, 0, 1], 77: [1, 0, 1, 0] }, live: { 3: [1, 0, 0, 0], 77: [0, 1, 0, 0] } }, "byes don't count, a Scramble counts for both clubs");
assert.equal(D.medalsOf({ w: 2, l: 1, c: 2, r: 0, t: 3 }).length, 3); assert.equal(D.medalsOf(null).length, 0);
// the relay only edits Discord webhooks
for (const [url, ok] of [[HOOK + "/messages/123", 200], [HOOK + "?wait=true", 200], ["https://evil.test/api/webhooks/1/abc/messages/1", 403], [HOOK + "/messages/1/../x", 403]]) assert.equal((await W.fetch(new Request("https://b.test/hook", { method: "POST", body: JSON.stringify({ secret: "s", url, method: "PATCH", body: {} }) }), env, ctx)).status, ok, url);

// ── 🎨 /card for an owner who isn't on the Hill: held winnings buy an upgrade, and only an upgrade
const HG = { props: {}, rows: [["d", 486, "Ann", "77", 300, "🏆", "[TP:a]", "", ""], ["d", 486, "Ann", "77", 250, "🎰", "[DG:z]", "", ""], ["d", 486, "Ann", "77", 400, "🏆", "[TP:b]", "Ann", "x"], ["d", 486, "Ann", "77", 250, "🏆", "[TP:c]", "", ""], ["d", 486, "Bob", "88", 9000, "🏆", "[TP:d]", "", ""]] };
const H = vm.createContext({ console, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => HG.props[k] || null, setProperty: (k, v) => { HG.props[k] = v; }, deleteProperty() { } }) }, CacheService: { getScriptCache: () => ({ get: () => null, put() { } }) }, LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() { } }) }, SpreadsheetApp: { flush() { } }, Utilities: {} });
vm.runInContext(read("hold-the-hill/HoldTheHill.gs").toString(), H); const COLS = ["Date", "Season", "Owner", "ClubID", "Amount", "Reason", "Key", "ClaimedBy", "ClaimedAt"], P = [{ ClubID: "9", Club: "Nines", Discord: "Hal", DiscordID: DID(9), Status: "Active", Email: "h@x.com" }], led = [];
Object.assign(H, { cfg_: () => ({ SEASON: 486, ITEMS_ON: "TRUE", BOOK_ON: "TRUE" }), log_: () => { }, ownerRows_: () => ({ rows: P }), players_: () => ({ rows: P }), farmReady_: () => false, withLad_: (x, f) => f(), bankrolls_: () => 0, bankOf_: () => 1000, ownerMe_: () => P[0], ledger_: (C, p, n) => led.push(n), post_: () => { },
  unclaimed_: () => ({ rows: HG.rows.map((r, i) => Object.assign({ _row: i + 2 }, Object.fromEntries(COLS.map((c, j) => [c, r[j]])))), sh: { appendRow: (r) => HG.rows.push(r), getRange: (r) => ({ setValues: (v) => { HG.rows[r - 2][7] = v[0][0]; } }) } }) });
hill = (b) => { try { return J(Object.assign({ ok: true }, H.hillBotRun_(b))); } catch (e) { return { ok: true, content: "❌ " + e.message }; } };
const press = async (o, uid) => { const body = JSON.stringify(Object.assign({ application_id: "9", token: "tok", channel_id: "1", guild_id: "1", member: { permissions: "0", user: { id: uid, username: "u" } } }, o)), sig = crypto.sign(null, Buffer.from("1" + body), privateKey).toString("hex");
  sent.length = 0; await W.fetch(new Request("https://b.test/", { method: "POST", body, headers: { "X-Signature-Ed25519": sig, "X-Signature-Timestamp": "1" } }), env, ctx); while (waits.length) await waits.shift(); return sent.filter((x) => /@original/.test(x.u)).at(-1).b; }, card = { type: 2, data: { name: "card" } }, btn = (custom_id, values) => ({ type: 3, data: { custom_id, values } });
let r = await press(card, DID(1)); assert.match(r.embeds[0].footer.text, /Medals are won/); r = await press(btn("cc_shop:77"), DID(1)); assert.match(r.content, /₵550/, "tournament winnings only, unclaimed only, own team only");
r = await press(btn("cc_buy:77:stk:crown"), DID(1)); assert.match(r.content, /Yours for good/); assert.equal(HG.rows.at(-1)[4], -400); assert.equal(HG.rows.at(-1)[3], "77"); assert.equal(HG.props["CARD_OWN_d" + DID(1)], "stk:crown"); r = await press(btn("cc_buy:77:line:win"), DID(1)); assert.match(r.content, /costs ₵500 and you have ₵150 in tournament winnings/);
r = await press(btn("cc_stk:77", ["crown"]), DID(1)); assert.equal(JSON.parse(kv.get("cc:77")).stk, "crown");
r = await press(card, DID(3)); assert.match(r.content, /don't have a card yet/); r = await press(card, DID(9)); assert.match(r.embeds[0].image.url, /art\//);
S.G.cardClaim_({ ClubID: "9", DiscordID: DID(1), Club: "Nines" }); r = await press(card, DID(1)); assert.ok(!JSON.stringify(r.components).includes("cc_club"), "a Hill player's club stays theirs");
// joining the Hill pays out what's left, and the upgrade comes along
P.push({ ClubID: "77", Club: "Aces", Discord: "Ann", DiscordID: DID(1), Status: "Active", Email: "a@x.com" }); H.claimUnclaimed_(); assert.equal(led.reduce((a, b) => a + b, 0), 300 + 250 + 250 - 400); assert.deepEqual([...H.hillCardMe_("a@x.com", DID(1)).own], ["stk:crown"]);
// Tournament Central still on its old version: the Hill's /card works as before
tcOn = false; r = await press(card, DID(9)); assert.match(r.embeds[0].image.url, /art\//);
console.log("Tournament cards test: all good (" + uniq.length + " pictures)");
