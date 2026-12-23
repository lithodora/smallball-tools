// 🏁 Real Stats robot: a season's last games (finished after its last look) are picked up once the next season opens.
// Runs scripts/archive.mjs on a small copy against a stand-in SmallBall. Run from the repo root: node tools/realstats-season-end-test.mjs
import fs from "fs"; import http from "http"; import os from "os"; import path from "path"; import { spawn } from "child_process";
let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), "rs-")), rd = (f) => JSON.parse(fs.readFileSync(path.join(OUT, f))), wr = (f, o) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), JSON.stringify(o)); };
const POS = ["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF"], OLD = 900, NEW = 901, T0 = Date.parse("2026-12-19T02:23:52Z"), at = (id) => new Date(T0 + (id - 1010) * 60000).toISOString();
const kind = (id) => (id === 1008 ? "exhibition" : id % 2 ? "pro" : "big"), sid = (id) => (id === 1008 ? null : id < 1010 ? OLD : NEW);
const game = (id) => { const pl = {}, side = (t) => { const ids = POS.map((_, i) => t * 100 + i); ids.forEach((p, i) => { pl[p] = { ab: 4, h: 1, k: 1, ip: i ? 0 : 9 }; }); return { team_id: t, name: "Club " + t, player_ids: ids, positions: POS, cards: ids.map((p) => ({ name: "Man " + p })) }; };
  const r = { away: side(1), home: side(2) }; return { game_id: id, status: "final", kind: kind(id), good_match: kind(id) === "big", finished_at: at(id), park_id: 2, away_runs: 3, home_runs: 2, away_name: "Club 1", home_name: "Club 2", rosters: r, result: { innings: 9, players: pl } }; };
let boxes = [], broken = 1007;
const srv = http.createServer((q, r) => { const u = new URL(q.url, "http://x"), J = (o, c = 200) => { r.writeHead(c, { "content-type": "application/json" }); r.end(JSON.stringify(o)); };
  if (u.pathname === "/season") return J({ season: { season_id: NEW, name: "Season 486", opened_at: at(1010) } });
  if (u.pathname === "/season/stars") return J({ rows: u.searchParams.get("star") === "9" ? [{ team_id: 1, star10: 9, stars: 90 }] : [] });
  if (u.pathname === "/games/all") { const b = +(u.searchParams.get("before") || 1e9), l = []; for (let i = Math.min(b - 1, 1015); i >= 990 && l.length < 5; i--) l.push({ game_id: i, finished_at: at(i), kind: kind(i), season_id: sid(i), away_team_id: 1, home_team_id: 2 }); return J({ rows: l, next: l.length && l[l.length - 1].game_id > 990 ? l[l.length - 1].game_id : null }); }
  if (u.pathname.startsWith("/games/")) { const id = +u.pathname.slice(7); boxes.push(id); return id === broken ? J({}, 500) : J(game(id)); }
  J({ owner_nick: "Al", stars: 72, star10: 8 }); });
await new Promise((r) => srv.listen(0, r));
const saved = (id) => ({ id, at: at(id), k: kind(id), gm: kind(id) === "big", inn: 9, pk: 2, f: null, a: { t: 1, n: "Club 1", r: 3, s: 5, s10: 50, ln: null, pc: null, b: POS.map((p, i) => [100 + i, "Man", p, 0, 4, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, i ? 0 : 9]) }, h: { t: 2, n: "Club 2", r: 2, s: 5, s10: 50, ln: null, pc: null, b: POS.map((p, i) => [200 + i, "Man", p, 0, 4, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, i ? 0 : 9]) } });
const day = (id) => new Date(at(id)).toLocaleDateString("en-CA", { timeZone: "America/New_York" }), ids = Array.from({ length: 14 }, (_, i) => 990 + i);   // 990–1003 saved, 1004–1009 missed
wr("485/days/" + day(1000) + ".json", { v: 1, day: day(1000), games: ids.map(saved) }); wr("485/skip.json", { v: 1, scope: 2, ids: [] }); wr("485/ranks/x.json", {});
wr("index.json", { v: 1, seasons: [{ n: 485, id: OLD, name: "Season 485", opened_at: at(980), complete: true, scope: 2, games: 14, listed: 14, skipped: 0, days: [day(1000)], dayIds: [990] }] });
const run = () => new Promise((r) => { const p = spawn("node", ["scripts/archive.mjs", "--base", `http://localhost:${srv.address().port}`, "--out", OUT, "--pause", "1"], { env: { ...process.env, SB_COOKIE: "x" }, stdio: ["ignore", "pipe", "pipe"] }); let o = ""; p.stdout.on("data", (d) => { o += d; }); p.stderr.on("data", (d) => { o += d; }); p.on("close", (c) => r({ c, o })); });
const S = () => rd("index.json").seasons.find((x) => x.n === 485), G = () => fs.readdirSync(path.join(OUT, "485/days")).flatMap((f) => rd("485/days/" + f).games);
let r = await run(); ok(r.c === 0, "the robot runs " + (r.c ? r.o : "")); ok(G().length === 19 && !S().closed, "one box score won't open: the rest are added and the season stays open for another try (" + G().length + ")");
broken = 0; r = await run(); let g = G();
ok(g.length === 20 && S().closed && S().games === 20 && S().listed === 20, "next run finishes it: 6 late games, exhibition included");
ok(g.filter((x) => x.k === "pro").length === 10 && g.find((x) => x.id === 1009).a.s === 5, "Pro League ones too, with that season's star rating, not today's");
ok(rd("485/leaders/all-pl.json").games === 10 && rd("index.json").all.games === 26 && rd("486/leaders/all-any.json").games === 6, "leaders, All time and the new season add up");
ok(new Set(g.map((x) => x.id)).size === 20 && g.every((x) => x.id < 1010), "no doubles, none from the new season");
ok(rd("486/days/" + day(1012) + ".json").games.every((x) => x.a.s10 === 90 && x.h.s10 === 72 && x.h.s === 8), "a club that isn't on a star list gets its rating from its own page");
{ const { fillStars } = await import("../scripts/archive.mjs"), H = 36e5, gm = (h, s10, x) => ({ at: new Date(T0 + h * H).toISOString(), a: { t: 7, s: s10 ? 8 : 0, s10, ...x }, h: { t: 8, s: 0, s10: 0 } });
  const l = [gm(0, 78), gm(5, 0), gm(20, 82), gm(300, 0)]; ok(fillStars(l) === 1 && l[1].a.s10 === 78 && l[1].a.s === 8 && l[1].a.se === 1 && !l[3].a.s10 && !l[1].h.s10, "missing ratings come from the club's nearest rated game, never from more than 4 days away"); }
boxes = []; r = await run(); ok(!boxes.length, "after that it leaves the old season alone"); 
srv.close(); fs.rmSync(OUT, { recursive: true }); console.log(fails ? fails + " failed\n" + r.o : "All good"); process.exit(fails ? 1 : 0);
