// ⭐ Pro League HQ check: loads the Club Kit on a stand-in SmallBall page with three clubs (two in a ProLeague) and
// checks #/plhq (club chips, the game-set switch, Yours to start / Theirs to start / Live / Played, form under the switch,
// ▶ Play as) and the ⭐ Pro League part on your own club's page (data-sbxsec="pl").
// usage: node tools/plhq-test.mjs [shot.png]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.join(root, "club-kit/extension"), shot = process.argv[2] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckplq-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1300, height: 1000 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body style="background:#1b2230;color:#e5e7eb">
<header class="top"><nav id="nav"><a href="#/">Home</a><a href="#/games">Games</a><a href="#/shop">Shop</a></nav>
<select id="who-team"><option value="101">Sliders</option><option value="102">Farm Kids</option><option value="103">Powder Pigs</option></select></header>
<main id="view"><h1>SmallBall</h1></main></body></html>`;
const fx = (id, lg, ln, rows) => rows.map(([rd, away, opp, oname, st], i) => ({ fixture_id: lg * 100 + i, round: rd, league_id: lg, league_name: ln,
  away_team_id: away ? id : opp, home_team_id: away ? opp : id, away_name: away ? "Me" : oname, home_name: away ? oname : "Me",
  game_id: st === "done" || st === "live" ? 9000 + i : null, live: st === "live", home_runs: st === "done" ? 3 : null, away_runs: st === "done" ? 5 : null }));
const FX = {
  101: fx(101, 7, "Junior", [[1, true, 201, "Angry Birds", "done"], [1, false, 202, "Turtles", "done"], [2, true, 203, "Cuban Missiles", ""], [2, false, 204, "McBabys", ""], [3, true, 205, "Roughriders", "live"], [3, false, 206, "Babylon", ""]]),
  102: [],
  103: fx(103, 8, "Senior", [[1, true, 301, "Yankees 1960", ""], [1, false, 302, "Wizards", "done"]]),
};
const ST = (lg, ids) => ({ rows: ids.map((id, i) => ({ team_id: id, name: "Club " + id, wins: 5 - i, losses: i, rank: i + 1, star10: 9 - (i % 4), owner_nick: "owner" + id, runs_for: 40 - i, runs_against: 30 + i, outlook: i === 0 ? "up" : i === ids.length - 1 ? "down" : "stay" })) });
const GAMES = (id) => ({ rows: [["pro", 1, 4, 2], ["big", 0, 1, 6], ["big", 1, 7, 1], ["pro", 0, 2, 3], ["exhibition", 1, 9, 0]].map(([kind, good, a, b], i) => ({ game_id: id * 10 + i, kind, good_match: !!good, finished_at: "2026-12-1" + i, home_team_id: id, away_team_id: 999, home_runs: a, away_runs: Math.floor(b), home_name: "X", away_name: "Y" })) });
// 📊 Real Stats stand-ins (raw.githubusercontent): club 203 has 2 games in Season 486 (so it falls back to 485) and 8 in 485
const RSF = { 485: [3, 3, 1, 0, 0, 2, 8, 1], 486: [3, 3] };
const rsHit = (fl) => fl.map((f, i) => [100 + i, 0, 203, 900, 1, "1B", 3, 0, 13, 0, 8, f, i % 2, 4, 2, 1, 0, 1, 1, 1, 2, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
const rsPit = (fl) => fl.map((f, i) => [100 + i, 0, 203, 900, 1, "P", 9, 0, 13, 0, 8, f, i % 2, 3, 0, 0, 0, 0, 0, 2, 0, 1, 2, 0, 0, 9, 6, 3, 2, 8, 1]);
const RS = (n, file) => { const fl = RSF[n === "all" ? 485 : n]; let m;
  if (file === "index.json") return { seasons: [{ n: 486 }, { n: 485 }], all: { n: "all" } };
  if (file === "clubs/11.json") return { c: { 203: { n: "Cuban Missiles", g: fl.map((f, i) => [100 + i, 0, 900, 1, 5, 3, f]), roster: [5001, 5002, 5003] } } };
  if ((m = file.match(/^players\/(\d+)\.json$/))) { const k = +m[1]; return { p: k === 5001 % 128 ? { 5001: { n: "Big Bat", gl: rsHit(fl) } } : k === 5002 % 128 ? { 5002: { n: "Ace Arm", gl: rsPit(fl) } } : k === 5003 % 128 ? { 5003: { n: "Bench Guy", gl: rsHit(fl.slice(0, 1)) } } : {} }; }
  return null; };
let m0; await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host === "raw.githubusercontent.com") { const m = u.pathname.match(/\/docs\/realstats\/(?:(\d+|all)\/)?(.+)$/); const d = m && (m[2] === "index.json" ? RS(0, "index.json") : RS(m[1], m[2])); return d ? r.fulfill({ contentType: "application/json", body: JSON.stringify(d) }) : r.fulfill({ status: 404, body: "" }); }
  if (u.host !== "play.smallball.com") return r.abort();
  if ((m0 = u.pathname.match(/^\/parks\/(\d+)\/art\.jpg$/))) return r.fulfill({ path: path.join(root, "docs/realstats/img/p/" + m0[1] + ".jpg"), contentType: "image/jpeg" });
  const j = (d) => r.fulfill({ contentType: "application/json", body: JSON.stringify(d) });
  let m;
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/fixtures$/))) return j(FX[m[1]] || []);
  if (u.pathname === "/season/standings") return j(u.searchParams.get("league") === "7" ? ST(7, [205, 101, 203, 201, 202, 204, 206]) : ST(8, [301, 103, 302]));
  if (u.pathname === "/games/all") return j(GAMES(+u.searchParams.get("club")));
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/profile$/))) return j({ name: "Club " + m[1], owner_nick: "owner" + m[1], star10: 8, home_park: "Centennial Field", history: [{ league_name: "Junior", rank: 4, wins: 20, losses: 9, moved: "in" }, { rank: 120, wins: 30, losses: 12 }],
    roster: [{ slot: 0, player_id: 5002, name: "Ace Arm", position: "P", overall: 8, career: { innings_pitched: 90, earned_runs: 30 } }, { slot: 1, player_id: 5001, name: "Big Bat", position: "1B", overall: 9, career: { at_bats: 300, hits: 99, home_runs: 20, rbi: 70 } }], batting_order: [1, 0], field_pos: [0, 1] });
  if (/^\/(teams|games|season)\//.test(u.pathname)) return j({});
  return r.fulfill({ contentType: "text/html", body: PAGE });
});
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/"); await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); });
await p.goto("https://play.smallball.com/#/plhq"); await p.waitForTimeout(5000);
const page = () => p.evaluate(() => { const e = document.getElementById("sbx-hpage"); if (!e) return null;
  return { kind: e.dataset.kind, txt: e.textContent, chips: [...e.querySelectorAll("[data-pqc]")].map((b) => b.textContent + (b.classList.contains("on") ? "*" : "")),
    set: (e.querySelector("[data-pqs].on") || {}).dataset?.pqs, groups: [...e.querySelectorAll(".pq-g")].map((g) => g.className + ":" + g.querySelectorAll(".pq-r").length),
    play: [...e.querySelectorAll("[data-pqgo]")].map((a) => a.dataset.pqgo), forms: [...e.querySelectorAll(".pq-f")].map((x) => x.textContent), hidden: [...document.querySelectorAll("main > h1")].every((h) => h.style.display === "none") }; });
let s = await page();
ok(s && s.kind === "plhq", "#/plhq opens the Pro League HQ page", s && s.kind);
ok(s && s.hidden, "SmallBall's own page under it is hidden");
ok(s && s.chips.length === 3 && /All my PL clubs/.test(s.chips[0]) && !s.chips.some((c) => /Farm Kids/.test(c)), "chips: All + the two ProLeague clubs (not the club with no fixtures)", s && s.chips);
ok(s && s.set === "plbl", "the switch starts on ⭐ PL + BigLeague", s && s.set);
ok(s && /^Sliders.*\*$/.test(s.chips[1]), "first PL club picked", s && s.chips);
ok(s && s.groups.join("|") === "pq-g mine:1|pq-g theirs:2|pq-g live:1|pq-g done:2", "groups: 1 yours, 2 theirs, 1 live, 2 played", s && s.groups);
ok(s && s.play.length === 1 && s.play[0] === "101:702", "▶ Play as only on the away fixture you start", s && s.play);
ok(s && /Form 2–2 last 4/.test(s.forms[0] || ""), "PL + BigLeague form: 4 games, exhibition left out", s && s.forms);
ok(s && /1to start2coming at you1live now2played/.test(s.txt), "summary: 1 to start, 2 coming at you, 1 live, 2 played", s && s.txt.slice(0, 300));
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-hq.png"), fullPage: true });
await p.evaluate(() => document.querySelector('[data-pqs="pl"]').click()); await p.waitForTimeout(300); s = await page();
ok(s && s.set === "pl" && /Form 1–1 last 2/.test(s.forms[0] || ""), "⭐ ProLeague only: 2 games", s && s.forms);
await p.evaluate(() => document.querySelector('[data-pqs="good"]').click()); await p.waitForTimeout(300); s = await page();
ok(s && s.set === "good" && /Form 2–0 last 2/.test(s.forms[0] || "") && /only 2 games/.test(s.forms[0] || ""), "🤝 Good matches: 2 games, small sample marked", s && s.forms);
await p.evaluate(() => document.querySelector('[data-pqc="all"]').click()); await p.waitForTimeout(300); s = await page();
ok(s && s.play.length === 2 && /Powder Pigs/.test(s.txt), "All my PL clubs: both clubs' games, tagged with the club", s && s.play);
ok(/#\/plhq\/all$/.test(p.url()), "the chip goes in the address", p.url());
await p.reload(); await p.waitForTimeout(4000); s = await page();
ok(s && s.set === "good" && s.play.length === 2, "the switch and the club are remembered on reload", s && [s.set, s.play]);
// 🔎 Opponents tab
await p.evaluate(() => document.querySelector('[data-pqc="101"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector('[data-pqs="plbl"]').click()); await p.waitForTimeout(200);
await p.evaluate(() => document.querySelector('[data-pqt="opp"]').click()); await p.waitForTimeout(400);
let o = await p.evaluate(() => { const e = document.getElementById("sbx-hpage"); return { cards: e.querySelectorAll(".pq-oc").length, tab: (e.querySelector("[data-pqt].on") || {}).dataset?.pqt, open: e.querySelectorAll(".pq-rep").length, chips: [...e.querySelectorAll(".pq-fxc")].map((x) => x.textContent) }; });
ok(o.tab === "opp" && o.cards === 6 && o.open === 0, "Opponents: one closed card per opponent", o);
ok(o.chips.some((c) => /@ · ▶ you start/.test(c)) && o.chips.some((c) => /W 5–3/.test(c)), "cards show each fixture: who starts or the result", o.chips);
await p.evaluate(() => document.querySelector('[data-pqo="101|203"]').click()); await p.waitForTimeout(2500);
o = await p.evaluate(() => { const r = document.querySelector(".pq-oc.op .pq-rep"); return r && { txt: r.textContent, tape: [...r.querySelectorAll(".pq-tape tbody tr")].map((t) => t.textContent), log: r.querySelectorAll(".pq-log a").length, lineup: r.querySelectorAll(".scg-man").length, l10: /Last 10 games/.test(r.textContent) }; });
ok(o && o.tape.length === 9 && o.tape.some((t) => /Record.*2–2/.test(t)), "tale of the tape: 9 lines, record under the switch", o && o.tape);
ok(o && /usually plays/.test(o.txt) && /Junior #4/.test(o.txt) && /came up/.test(o.txt), "when they play + their seasons", o && o.txt.slice(0, 400));
ok(o && o.log === 4 && o.lineup === 2 && !o.l10, "game log (4, no exhibition), lineup from PL Scout, no doubled last-10", o && [o.log, o.lineup, o.l10]);
o = await p.evaluate(() => { const i = document.querySelector(".pq-oc.op .scg-park img.scg-pkimg"); return i && { src: i.getAttribute("src"), w: i.naturalWidth, box: i.closest(".scg-park").textContent }; });
ok(o && o.src === "/parks/13/art.jpg" && o.w > 0 && /Centennial Field/.test(o.box), "🏟️ Ballpark box shows the park's picture", o);
if (shot) { const st = await p.addStyleTag({ content: "[id^=sbx-]:not(#sbx-hpage), .sbx-wn, .sbx-pop { visibility: hidden !important }" }); const el = await p.$(".pq-oc.op .scg-facts"); if (el) await el.screenshot({ path: shot.replace(/\.png$/, "-park.png") }); await st.evaluate((e) => e.remove()); }
// 📊 Their players (Real Stats)
await p.waitForTimeout(1500);
let pl = await p.evaluate(() => { const r = document.querySelector(".pq-oc.op .pq-rep"); if (!r) return null; const sec = [...r.querySelectorAll(".pq-sec")].find((x) => /Their players/.test(x.textContent)); return sec && { txt: sec.textContent, on: (sec.querySelector("[data-pqrs].on") || {}).dataset?.pqrs, rows: [...sec.querySelectorAll(".pq-pt tbody tr")].map((t) => t.textContent), few: sec.querySelectorAll("tr.few").length }; });
ok(pl && pl.on === "prev" && /Only 2 games/.test(pl.txt), "players: falls back to last season when this one has few games", pl && [pl.on, pl.txt.slice(0, 200)]);
ok(pl && pl.rows.some((t) => /^Big Bat735\.500/.test(t)) && pl.rows.some((t) => /^Ace Arm74–363/.test(t)) && pl.few >= 1 && pl.rows.some((t) => /^Bench Guy gone/.test(t)) && !pl.rows.some((t) => /^Big Bat gone/.test(t)), "players: hitter and pitcher lines under PL + BigLeague (no exhibition)", pl && pl.rows);
await p.evaluate(() => document.querySelector('[data-pqrs="cur"]').click()); await p.waitForTimeout(1500);
pl = await p.evaluate(() => { const sec = [...document.querySelectorAll(".pq-oc.op .pq-sec")].find((x) => /Their players/.test(x.textContent)); return sec && { on: (sec.querySelector("[data-pqrs].on") || {}).dataset?.pqrs, rows: [...sec.querySelectorAll(".pq-pt tbody tr")].map((t) => t.textContent) }; });
ok(pl && pl.on === "cur" && pl.rows.some((t) => /^Big Bat210\.500/.test(t)), "players: This season picks Season 486", pl);
await p.evaluate(() => document.querySelector('[data-pqrs="prev"]').click()); await p.waitForTimeout(1200);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-opp.png"), fullPage: true });
await p.evaluate(() => document.querySelector('[data-pqs="pl"]').click()); await p.waitForTimeout(400);
o = await p.evaluate(() => { const r = document.querySelector(".pq-oc.op .pq-rep"); return r && { log: r.querySelectorAll(".pq-log a").length }; });
ok(o && o.log === 2, "ProLeague only: the game log narrows", o);
o = await p.evaluate(() => [...document.querySelectorAll(".pq-oc.op .pq-pt tbody tr")].map((t) => t.textContent));
ok(o.some((t) => /^Big Bat315/.test(t)), "players: ProLeague only narrows the lines (3 games)", o);
await p.evaluate(() => document.querySelector('[data-pqt="todo"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector('[data-pqsc="101|204"]').click()); await p.waitForTimeout(600);
o = await p.evaluate(() => ({ tab: (document.querySelector("[data-pqt].on") || {}).dataset?.pqt, open: document.querySelector(".pq-oc.op")?.id }));
ok(o.tab === "opp" && o.open === "pq-oc-101-204", "🔎 Scout on a To do row opens that opponent", o);
await p.evaluate(() => { location.hash = "#/plhq/101?o=206"; }); await p.waitForTimeout(800);
o = await p.evaluate(() => document.querySelector(".pq-oc.op")?.id);
ok(o === "pq-oc-101-206", "#/plhq/<club>?o=<opponent> opens that card", o);
await p.evaluate(() => document.querySelector('[data-pqc="all"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector('[data-pqs="good"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector('[data-pqt="todo"]').click()); await p.waitForTimeout(300);
// 📊 Table + 📈 My season
await p.evaluate(() => { location.hash = "#/plhq/101"; }); await p.waitForTimeout(1500);
await p.evaluate(() => document.querySelector('[data-pqs="plbl"]').click()); await p.waitForTimeout(200);
await p.evaluate(() => document.querySelector('[data-pqt="table"]').click()); await p.waitForTimeout(3000);
let tb = await p.evaluate(() => { const e = document.getElementById("sbx-hpage"); return { tab: (e.querySelector("[data-pqt].on") || {}).dataset?.pqt, rows: [...e.querySelectorAll(".pq-lt tbody tr")].map((r) => r.className.trim() + ":" + r.textContent), head: (e.querySelector(".pq-th") || {}).textContent, dots: e.querySelectorAll(".pq-lt .pq-dots").length }; });
ok(tb.tab === "table" && tb.rows.length === 7 && /^up:1/.test(tb.rows[0]) && /^dn:7/.test(tb.rows[6]), "📊 Table: 7 clubs, ▲ top and ▼ bottom marked", tb.rows);
ok(tb.rows.some((r) => /^me/.test(r) && /YOU/.test(r)) && /Junior League7 clubs · ▲ 1 going up · ▼ 1 dropping/.test(tb.head), "📊 Table: your row marked, header counts", [tb.head, tb.rows]);
ok(tb.rows.some((r) => /Club 203.*@ · ▶ you start/.test(r)) && tb.dots >= 5, "📊 Table: your fixtures with each club + form dots", tb);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-table.png"), fullPage: true });
await p.evaluate(() => document.querySelector('[data-pqt="mine"]').click()); await p.waitForTimeout(2500);
let my = await p.evaluate(() => { const e = document.getElementById("sbx-hpage"); return { big: [...e.querySelectorAll(".pq-big span")].map((x) => x.textContent), res: e.querySelectorAll(".pq-sec .pq-log a").length, txt: e.textContent }; });
ok(my.big.length === 4 && /^#2Junior League/.test(my.big[0]) && /^4–1ProLeague record/.test(my.big[1]) && /^2–2Under the switch/.test(my.big[2]) && /^4ProLeague games left1 you start/.test(my.big[3]), "📈 My season: rank, PL record, record under the switch, games left", my.big);
ok(my.res === 2 && /Your splits/.test(my.txt) && /Your players/.test(my.txt), "📈 My season: 2 results, splits and your players", [my.res]);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-mine.png"), fullPage: true });
await p.evaluate(() => document.querySelector('[data-pqc="all"]').click()); await p.waitForTimeout(500);
my = await p.evaluate(() => [...document.querySelectorAll(".pq-mc")].map((x) => x.dataset.pqc));
ok(my.join() === "101,103", "📈 My season, all clubs: one card per PL club", my);
await p.evaluate(() => document.querySelector('.pq-mc[data-pqc="103"]').click()); await p.waitForTimeout(500);
ok(/#\/plhq\/103$/.test(p.url()), "a club card opens that club's season", p.url());
await p.evaluate(() => document.querySelector('[data-pqt="todo"]').click()); await p.waitForTimeout(300);
// 📰 final scores open the box score (Slip, Dec 20)
await p.evaluate(() => { location.hash = "#/plhq/101"; }); await p.waitForTimeout(1200);
await p.evaluate(() => document.querySelector('[data-pqt="todo"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => { const d = document.querySelector("details.pq-g.done"); if (d) d.open = true; }); await p.waitForTimeout(300);
let bx = await p.evaluate(() => { const b = document.querySelector(".pq-g.done .pq-res.pq-bx[data-boxg]"); if (!b) return null; const h = location.hash; b.click(); return { gid: b.dataset.boxg, h }; }); await p.waitForTimeout(800);
ok(bx && /^900[01]$/.test(bx.gid) && /Box score/.test(await p.evaluate(() => document.body.innerText)) && /#\/plhq\/101/.test(p.url()), "📰 a played game's score opens its box score", bx);
await p.keyboard.press("Escape"); await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector('[data-pqt="opp"]').click()); await p.waitForTimeout(400);
bx = await p.evaluate(() => { const c = document.querySelector('.pq-oh[data-pqo="101|201"] .pq-bx[data-boxg]'); if (!c) return null; const was = !!document.querySelector(".pq-oc.op"); c.click(); return { gid: c.dataset.boxg, was }; }); await p.waitForTimeout(500);
ok(bx && bx.gid === "9000" && !(await p.evaluate(() => !!document.querySelector('#pq-oc-101-201.op'))), "📰 the score chip on an opponent card opens the box score, not the card", bx);
await p.evaluate(() => document.querySelector('[data-pqt="todo"]').click()); await p.waitForTimeout(300);
await p.keyboard.press("Escape"); await p.evaluate(() => document.querySelector('[data-pqc="all"]').click()); await p.waitForTimeout(300);
// ▶ Play as
await p.evaluate(() => { document.getElementById("who-team").value = "101"; document.querySelector('[data-pqgo="103:800"]').click(); }); await p.waitForTimeout(900);
ok(/#\/games$/.test(p.url()) && (await p.evaluate(() => document.getElementById("who-team").value)) === "103", "▶ Play as switches the club and opens the Games page", [p.url()]);
// ⚡ Game due bar on the Games page (phase 5)
await p.evaluate(() => { try { sessionStorage.removeItem("sbx-gdue-x"); } catch (_) {} location.hash = "#/games"; document.querySelector("main").innerHTML = '<div class="gp-acts"><button>BigLeague</button></div><details class="gp-fix" open><table><tr><td><button>Play</button></td></tr></table></details>'; });
await p.waitForTimeout(3500);
await p.evaluate(() => { const b = document.querySelector("#sbx-gdue [data-gdm]"); if (b) b.click(); }); await p.waitForTimeout(400);
const gd = await p.evaluate(() => { const e = document.getElementById("sbx-gdue"); return e && { txt: e.textContent, go: [...e.querySelectorAll("[data-pqgo]")].map((a) => a.dataset.pqgo) }; });
ok(gd && gd.go.slice().sort().join() === "101:702,103:800" && /Junior ProLeague/.test(gd.txt) && /1 to start, 2 coming at you/.test(gd.txt) && /Pro League HQ ›/.test(gd.txt), "⚡ Game due bar: each ProLeague club's next fixture it starts, ▶ Play as that fixture", gd);
ok(gd && /^⭐ 2 PL games you can start any time this season, in any order/.test(gd.txt) && !/due/.test(gd.txt) && (await p.evaluate(() => document.getElementById("sbx-gdue").classList.contains("sbx-gd-calm") && !document.querySelector("#sbx-gdue .gd-dot"))), "only ProLeague games: 'you can start', never 'due', and no blinking dot", gd && gd.txt);
if (shot) await (await p.$("#sbx-gdue")).screenshot({ path: shot.replace(/\.png$/, "-due.png") });
// 🔎 PL Scout under a fixture: a game opens its box score, 📺 watches it, 📜 All their games goes to the HQ's Game log
await p.evaluate(() => { document.getElementById("who-team").value = "101"; document.querySelector("main").innerHTML = '<div class="gp-acts"><div class="gp-act pro">ProLeague</div></div><details class="gp-fix" open><summary>ProLeague fixtures</summary><table class="t"><thead><tr><th>Rd</th><th>Away</th><th>Home</th><th>Score</th><th></th></tr></thead><tbody>' + [[1, "Me", "Angry Birds", 101, 201], [1, "Turtles", "Me", 202, 101], [2, "Me", "Cuban Missiles", 101, 203], [2, "McBabys", "Me", 204, 101]].map(([r, a, b, x, y]) => "<tr><td>" + r + '</td><td><a href="#/team/' + x + '">' + a + '</a></td><td><a href="#/team/' + y + '">' + b + "</a></td><td></td><td><button>Play</button></td></tr>").join("") + "</tbody></table></details>"; });
await p.waitForSelector("button.sbx-fxsc", { timeout: 15000 }).catch(() => {}); await p.evaluate(() => { const b = [...document.querySelectorAll("button.sbx-fxsc")].find((x) => /Cuban/.test(x.closest("tr").textContent)) || document.querySelector("button.sbx-fxsc"); if (b) b.click(); }); await p.waitForTimeout(3000);
let gr = await p.evaluate(() => { const r = [...document.querySelectorAll("tr.sbx-fxrep .sbx-gmr")]; return { n: r.length, box: r[0]?.querySelector("button[data-boxg]")?.textContent, watch: r[0]?.querySelector("a.sbx-gmw")?.getAttribute("href"), nested: !!document.querySelector("[data-boxg] a, tr.sbx-fxrep .sbx-bxcell"), all: document.querySelector("tr.sbx-fxrep a.scg-allg")?.getAttribute("href") }; });
ok(gr.n === 5 && /2–6|6–2|4–2/.test(gr.box) && /^\/training\?watch=\d+$/.test(gr.watch || "") && !gr.nested && /^#\/plhq\/101\?o=20\d&log=1$/.test(gr.all || ""), "PL Scout: each game is a box score button with its own 📺, plus 📜 All their games", gr);
if (shot) { await p.addStyleTag({ content: "#sbx-pops, .sbx-wn, .sbx-pop { display: none !important }" }); const e = await p.$("tr.sbx-fxrep"); if (e) await e.screenshot({ path: shot.replace(/\.png$/, "-scout.png") }); }
await p.evaluate(() => document.querySelector("tr.sbx-fxrep .sbx-gmr button").click()); await p.waitForTimeout(700);
ok(await p.evaluate(() => !!document.getElementById("sbx-box")) && /#\/games$/.test(p.url()), "PL Scout: a game opens the box score and stays on the page", p.url());
await p.keyboard.press("Escape"); await p.evaluate(() => { document.getElementById("sbx-box")?.remove(); document.querySelector("tr.sbx-fxrep a.scg-allg").click(); }); await p.waitForTimeout(2500);
gr = await p.evaluate(() => { const g = document.querySelector(".pq-oc.op [data-pqgl]"); return g && { top: Math.round(g.getBoundingClientRect().top), n: document.querySelectorAll(".pq-oc.op .pq-log .sbx-gmr").length }; });
ok(gr && gr.top >= 0 && gr.top < 900 && gr.n === 4, "📜 All their games: the HQ opens at that club's Game log", gr);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-log.png") });
// team page
await p.evaluate(() => { location.hash = "#/team/101"; document.querySelector("main").innerHTML = '<div class="teamhead">Sliders</div><h2>The squad</h2><div>men</div><h2>Settings</h2><div>s</div>'; });
await p.waitForTimeout(3500);
const t = await p.evaluate(() => { const e = document.getElementById("sbx-plteam"); return e && { sec: e.dataset.sbxsec, last: e.parentNode.lastElementChild === e, inMain: e.parentNode.tagName, txt: e.textContent, play: e.querySelectorAll("[data-pqgo]").length, done: !!e.querySelector(".pq-g.done") }; });
ok(t && t.sec === "pl" && t.inMain === "MAIN", "own club page: ⭐ Pro League part in main, data-sbxsec=pl", t);
ok(await p.evaluate(() => /Pro League/.test((document.getElementById("sbx-tsec") || {}).textContent || "")), "the team page tabs show a ⭐ Pro League tab");
ok(await p.evaluate(() => !!document.querySelector('#sbx-plteam a.pq-sc[href="#/plhq/101?o=203"]')), "team page rows link 🔎 Scout to the HQ");
ok(t && /Pro League HQ ›/.test(t.txt) && t.play === 1 && !t.done, "it lists that club's games to start, links to the HQ, no played list", t);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-team.png"), fullPage: true });
await p.evaluate(() => { location.hash = "#/team/201"; }); await p.waitForTimeout(3000);
ok(!(await p.$("#sbx-plteam")), "not on other clubs' pages");
await p.evaluate(() => { location.hash = "#/team/102"; }); await p.waitForTimeout(3000);
ok(!(await p.$("#sbx-plteam")), "not on your club that isn't in a ProLeague");
ok(!errs.length, "no page errors", errs);
await ctx.close();
console.log(fail ? fail + " FAILED" : "all good"); process.exit(fail ? 1 : 0);
