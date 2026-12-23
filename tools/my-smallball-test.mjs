// 🏠 My SmallBall check: loads the Club Kit on a stand-in SmallBall page (three clubs) and checks the landing (first page
// of a visit at SmallBall's home opens #/my), the My SmallBall link first in SmallBall's menu, the page's parts (welcome, buttons, Show switch, Due Up,
// latest finals with no score before the report airs, On now / Messages), the Show switch, and the Start page setting.
// usage: node tools/my-smallball-test.mjs [shot.png]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/node22/lib/node_modules/playwright"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.join(root, "club-kit/extension"), shot = process.argv[2] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckmy-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1300, height: 1000 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title><style>/* SmallBall-like page styles that must not leak into kit menus */ /* SmallBall's own rules (2026-12) */ .note{border-left:4px solid blue;background:#eee;padding:12px 16px} .chip{border:1px solid #ccc;border-radius:999px;background:#fff} .nm,.hd,.tp,.ic,.st,.sx,.b{display:block;border:2px solid #c7c2ff;border-radius:999px;padding:8px 14px;background:#fff;color:#ddd;min-height:30px} span{letter-spacing:.2em} hr{height:20px;background:red}</style></head><body style="background:#1b2230;color:#e5e7eb">
<header class="top"><a class="logo" href="#/"><img alt="SmallBall" width="120" height="30"></a><nav id="nav"><a href="#/">Home</a><a href="#/team">Team</a><a href="#/games">Games</a><a href="#/season">Season</a><a id="nav-training" href="/training">Training</a><a href="#/community">Community</a><a href="#/shop">Shop</a></nav>
<select id="who-team"><option value="101">Sliders</option><option value="102">Farm Kids</option><option value="103">Powder Pigs</option></select></header>
<main id="view"><h1>SmallBall home</h1></main></body></html>`;
const now = Date.now(), iso = (ms) => new Date(ms).toISOString();
const GAMES = (id) => ({ rows: [
  { game_id: id * 10 + 1, kind: "big", home_team_id: id, away_team_id: 900, home_name: "Club " + id, away_name: "Rivals", home_runs: 6, away_runs: 4, finished_at: iso(now - 5 * 3600e3) },
  { game_id: id * 10 + 2, kind: "pro", home_team_id: 901, away_team_id: id, home_name: "Others", away_name: "Club " + id, home_runs: 5, away_runs: 1, finished_at: iso(now - 20 * 3600e3) },
  { game_id: id * 10 + 3, kind: "big", home_team_id: id, away_team_id: 902, home_name: "Club " + id, away_name: "Fresh", home_runs: 9, away_runs: 0, finished_at: iso(now - 10 * 60e3) }] });
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host === "smallball.club" && u.pathname === "/owners/owners.json") return r.fulfill({ contentType: "application/json", body: JSON.stringify({ owners: [{ n: "Hogziller", teams: [{ id: 555, n: "Hog Callers" }] }, { n: "Slip", teams: [{ id: 101, n: "Sliders" }] }] }) });
  if (u.host !== "play.smallball.com") return r.abort();
  const j = (d) => r.fulfill({ contentType: "application/json", body: JSON.stringify(d) });
  let m;
  if (u.pathname === "/games/all") return j(GAMES(+u.searchParams.get("club")));
  if ((m = u.pathname.match(/^\/games\/(\d+)$/))) return j({ id: +m[1], status: "final", live_until: iso(now + 20 * 60e3) });
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/profile$/))) return j({ name: "Club " + m[1], star10: 8, stars: 76, team_tp: m[1] === "102" ? 700 : 1200, team_tp_max: 1200, roster: [{ position: "P", tp: m[1] === "102" ? 50 : 100 }, { tp: 100 }], record: [{ league_id: 0, wins: 12, losses: 8, rank: 40 }] });
  if (/^\/(teams|games|season|chat|me)\b/.test(u.pathname)) return j({});
  return r.fulfill({ contentType: "text/html", body: PAGE });
});
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
// a first visit: no last-visit time yet; the next visit has one
await p.goto("https://play.smallball.com/#/games"); await p.evaluate((t) => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-my-last", String(t)); sessionStorage.clear(); }, now - 8 * 3600e3);
await p.goto("https://play.smallball.com/"); await p.waitForTimeout(5000);
ok(/#\/my$/.test(p.url()), "the first page of a visit at SmallBall's home lands on #/my", p.url());
const page = () => p.evaluate(() => { const e = document.getElementById("sbx-hpage"); if (!e) return null;
  return { kind: e.dataset.kind, txt: e.textContent, tabs: [...e.querySelectorAll(".my-tb button")].map((b) => b.textContent), tab: (e.querySelector(".my-tb .on") || {}).textContent || "",
    v: [...e.querySelectorAll("[data-myv].on")].map((b) => b.textContent), rows: e.querySelectorAll("tr[data-acid]").length, play: e.querySelectorAll("tr[data-acid] td:nth-child(2) [data-acplay]").length,
    note: [...e.querySelectorAll(".my-tn")].map((n) => n.textContent), th: [...e.querySelectorAll("th")].map((t) => t.textContent), go: e.querySelectorAll("[data-due]").length,
    hid: [...document.querySelectorAll("main > h1")].every((h) => h.style.display === "none"),
    badge: document.querySelector("#nav a")?.dataset.sbxNav === "my", cur: document.querySelector('#nav a[data-sbx-nav="my"]')?.getAttribute("aria-current"), logo: !document.getElementById("sbx-mybadge") };
});
await p.waitForTimeout(2500);
let s = await page();
ok(s && s.kind === "my", "My SmallBall page is drawn", s && s.kind);
ok(s && s.hid, "SmallBall's own home under it is hidden");
ok(s && s.badge && s.cur === "page" && s.logo, "My SmallBall is the first link in SmallBall's menu, marked current (no badge on the logo)", s && [s.badge, s.cur, s.logo]);
ok(s && s.tabs.length === 3 && /My clubs/.test(s.tabs[0]) && /Due up/.test(s.tabs[1]) && /Messages/.test(s.tabs[2]) && /My clubs/.test(s.tab), "tabs My clubs / Due up / Messages, My clubs open", s && s.tabs);
ok(s && s.rows === 3 && s.play === 3, "one row per club, Play right after the club name", s && [s.rows, s.play]);
ok(s && !s.th.some((t) => /Train|Due/.test(t)) && s.note.length === 3 && s.note.every((n) => /ready|Full/.test(n)), "no Train/Due columns; train note under each TP bar", s && [s.th, s.note]);
ok(s && s.v.some((x) => /Favorites/.test(x)), "★ Favorites is the default", s && s.v);
await p.evaluate(() => document.querySelector('[data-myv="all"]').click()); await p.waitForTimeout(500); s = await page();
ok(s && s.v.some((x) => /All clubs\s*3/.test(x)), "All clubs", s && s.v);
if (shot) { await p.addStyleTag({ content: "body > *:not(header):not(main){visibility:hidden!important}" }); await p.locator("#sbx-my").screenshot({ path: shot }); }
await p.evaluate(() => document.querySelector('[data-myt="due"]').click()); await p.waitForTimeout(500); s = await page();
ok(s && /Due up/.test(s.tab) && s.rows === 0 && /Nothing to start right now|Details/.test(s.txt), "Due up tab", s && [s.tab, s.txt.slice(0, 200)]);
if (shot) await p.locator("#sbx-my").screenshot({ path: shot.replace(/\.png$/, "-due.png") });
await p.evaluate(() => document.querySelector('#nav a[data-sbx-nav="my"]').click()); await p.waitForTimeout(500); s = await page();
ok(s && /My clubs/.test(s.tab), "the My SmallBall menu link always opens the team list (My clubs tab)", s && s.tab);
// Home from SmallBall's menu shows SmallBall's own home (no second landing in the same visit)
await p.evaluate(() => { location.hash = "#/"; }); await p.waitForTimeout(1500);
ok(!/#\/my$/.test(p.url()) && !(await p.evaluate(() => document.getElementById("sbx-hpage"))), "Home after landing stays SmallBall's home", p.url());
await p.goto("https://play.smallball.com/"); await p.waitForTimeout(3000);
ok(/#\/my$/.test(p.url()), "opening play.smallball.com again (same visit) lands on My SmallBall again", p.url());
// Start page setting off: a new visit stays on SmallBall's home
await p.goto("https://play.smallball.com/#/my"); await p.waitForTimeout(2500);
await p.evaluate(() => document.querySelector('[data-my="start0"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => sessionStorage.clear()); await p.goto("https://play.smallball.com/"); await p.waitForTimeout(4000);
ok(!/#\/my$/.test(p.url()), "Start page = SmallBall's home: no landing", p.url());
ok(await p.evaluate(() => !!document.querySelector('#nav a[data-sbx-nav="my"]')), "the My SmallBall link is still there");
await p.evaluate(() => document.querySelector('#nav a[data-sbx-nav="my"]').click()); await p.waitForTimeout(1500);
ok(/#\/my$/.test(p.url()) && (await page())?.kind === "my", "the My SmallBall link opens the page", p.url());
// 🧢 Teams: SmallBall's Team link reads Teams; pointing at it drops your clubs + Master Team List
await p.goto("https://play.smallball.com/#/games"); await p.waitForTimeout(2500);
ok(await p.evaluate(() => [...document.querySelectorAll("#nav a")].some((a) => a.textContent === "Teams")), "Team link reads Teams");
await p.addStyleTag({ content: "#sbx-lnudge{display:none!important}" }); await p.hover('#nav a[data-sbx-teams]'); await p.waitForTimeout(1500);
const tm = await p.evaluate(() => { const m = document.getElementById("sbx-tmenu"); return m && { n: m.querySelectorAll("[data-tm]").length, mtl: !!m.querySelector('a[href="#/myclubs"]'), txt: m.textContent }; });
ok(tm && tm.n === 3 && tm.mtl, "hovering Teams shows the clubs and the Master Team List", tm);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-teams.png"), clip: { x: 0, y: 0, width: 700, height: 330 } });
await p.mouse.move(900, 700); await p.waitForTimeout(800);
ok(await p.evaluate(() => !document.getElementById("sbx-tmenu")), "the Teams menu closes when the mouse leaves");
// 🧭 every link's drop-down: Games tabs, Season tabs, Training (Train › flyout), Community, My SmallBall; Shop has none
const drop = async (k) => { await p.mouse.move(900, 700); await p.waitForTimeout(500); await p.hover('#nav a[data-sbx-drop="' + k + '"]'); await p.waitForTimeout(900);
  return p.evaluate(() => { const m = document.getElementById("sbx-tmenu"); return m && { k: m.dataset.k, nd: [...m.querySelectorAll("[data-nd]")].map((a) => a.dataset.nd), txt: m.textContent }; }); };
let d = await drop("teams"); ok(d && /Team Explorer/.test(d.txt) && await p.evaluate(() => !!document.querySelector("#sbx-tmenu [data-ndq]")), "Teams menu has a search box and the Team Explorer", d && d.txt);
await p.click("#sbx-tmenu [data-ndq]"); await p.keyboard.type("hog"); await p.waitForTimeout(800); await p.mouse.move(1200, 900); await p.waitForTimeout(700);
d = await p.evaluate(() => { const m = document.getElementById("sbx-tmenu"); return m && [...m.querySelectorAll(".tq-sxr [data-nd]")].map((a) => a.dataset.nd + " " + a.textContent); });
ok(d && d.length === 1 && /team:555/.test(d[0]) && /Hog Callers/.test(d[0]), "typing an owner or club name finds the club (menu stays open while typing)", d);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-search.png"), clip: { x: 0, y: 0, width: 700, height: 420 } });
await p.keyboard.press("Enter"); await p.waitForTimeout(1200); ok(/#\/team\/555$/.test(p.url()), "Enter on one match opens that club", p.url());
ok(await p.evaluate(() => { const x = document.getElementById("sbx-explorer"); return !x || getComputedStyle(x).display === "none"; }), "the separate Explorer link is gone from the top menu on a computer");
d = await drop("games"); ok(d && d.nd.includes("gsec:pro") && d.nd.includes("gsec:tour") && d.nd.includes("gsec:big"), "Games menu has BigLeague, ProLeague, Tournaments", d);
d = await drop("season"); ok(d && d.nd.includes("ssec:lc") && d.nd.includes("ssec:pro") && /Star Lists/.test(d.txt), "Season menu has Season Overview, ProLeague rankings, Star Lists", d);
d = await drop("training"); ok(d && d.nd.includes("plan") && d.nd.includes("log") && d.nd.filter((x) => /^train:/.test(x)).length === 3 && d.nd.includes("lineup"), "Training menu has ClipBoard, Training Log, Train › clubs, Lineup Builder", d);
await p.hover('#sbx-tmenu .tq-sub > a'); await p.waitForTimeout(400);
ok(await p.evaluate(() => getComputedStyle(document.querySelector("#sbx-tmenu .tq-fly")).display === "block"), "Train › opens the clubs flyout");
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-training.png"), clip: { x: 0, y: 0, width: 900, height: 360 } });
d = await drop("community"); ok(d && d.nd.includes("chat") && d.nd.includes("pm") && /Forums/.test(d.txt), "Community menu has Chat, Messages, Forums", d);
d = await drop("my"); ok(d && d.nd.join() === "my:clubs,my:due,pm", "My SmallBall menu has My clubs, Due up, Messages", d);
ok(await p.evaluate(() => !document.querySelector('#nav a[href="#/shop"][data-sbx-drop]')), "Shop stays a plain link");
ok(await p.evaluate(() => { const x = document.getElementById("sbx-forums"); return !x || getComputedStyle(x).display === "none"; }), "the separate Forums link is gone from the top menu on a computer");
d = await drop("training"); ok(d && await p.evaluate(() => [...document.querySelectorAll("#sbx-tmenu span")].every((x) => getComputedStyle(x).borderTopWidth === "0px" && getComputedStyle(x).backgroundColor !== "rgb(255, 255, 255)")), "SmallBall's own page styles don't leak into the menu");
await drop("season"); await p.click('#sbx-tmenu [data-nd="ssec:pro"]'); await p.waitForTimeout(1200);
ok(/#\/season$/.test(p.url()), "a Season menu line opens the Season page", p.url());
await drop("games"); await p.click('#sbx-tmenu [data-nd="gsec:tour"]'); await p.waitForTimeout(1200);
ok(/#\/games$/.test(p.url()), "a Games menu line opens the Games page", p.url());
// 🛡 style guard: SmallBall's own .nm/.note/.chip look must not reach the kit's own boxes
ok(await p.evaluate(() => { const d = document.createElement("div"); d.id = "sbx-guardtest"; d.innerHTML = '<span class="nm">a</span><div class="note">b</div><button class="chip">c</button>'; document.body.appendChild(d);
  const bad = [...d.children].filter((e) => { const cs = getComputedStyle(e); return cs.borderTopWidth !== "0px" && cs.borderTopStyle !== "none" && /nm|note/.test(e.className) || cs.backgroundColor === "rgb(255, 255, 255)"; }); d.remove(); return !!document.getElementById("sbx-sbguard") && !bad.length; }), "SmallBall's own styles for shared names don't reach the kit's boxes (style guard)");
ok(!errs.length, "no page errors", errs);
await ctx.close();
console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
