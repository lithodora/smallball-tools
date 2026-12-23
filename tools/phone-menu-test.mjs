// 📱 Phone ☰ MENU check: runs the phone userscript on a stand-in SmallBall page (iPhone size, three clubs) and checks the
// menu matches the computer menus: rows My SmallBall · Teams · Games · Season · Training · Community · Shop (SmallBall's order),
// no extra kit rows, each row opening its drop-down list (club search under Teams, Train a favorite under Training…),
// SmallBall.club as six buttons with their highlights, and no SmallBall page styles leaking into the lists.
// usage: node tools/phone-menu-test.mjs [path/to/SmallBall-Club-Kit.user.js] [shot-prefix]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/node22/lib/node_modules/playwright"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const file = process.argv[2] || path.join(root, "club-kit/phone/SmallBall-Club-Kit.user.js"), shot = process.argv[3] || "";
const code = fs.readFileSync(file, "utf8");
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SmallBall</title><style>/* SmallBall-like page styles that must not leak into kit menus */ .note{border-left:4px solid blue;background:#eee;padding:12px 16px} .chip{border:1px solid #ccc;border-radius:999px;background:#fff} .nm,.hd,.tp,.ic,.st,.sx,.b{display:block;border:2px solid #c7c2ff;border-radius:999px;padding:8px 14px;background:#fff;color:#ddd;min-height:30px} span{letter-spacing:.2em} hr{height:20px;background:red} button{background:#fff;color:#000;border:3px solid red}</style></head><body style="background:#1b2230;color:#e5e7eb;margin:0">
<header class="top"><div class="wrap"><a class="logo" href="#/"><img alt="SmallBall" width="120" height="30"></a><nav id="nav" class="main"><a href="#/">Home</a><a href="#/team">Team</a><a href="#/games">Games</a><a href="#/season">Season</a><a id="nav-training" href="/training">Training</a><a href="#/community">Community</a><a href="#/shop">Shop</a></nav>
<div id="who"><select id="who-team"><option value="101">Sliders</option><option value="102">Farm Kids</option><option value="103">Powder Pigs</option></select><a class="who-out" href="#/account">Account</a><button class="who-out">Log out</button></div></div></header>
<main id="view" class="wrap"><h1>SmallBall home</h1></main></body></html>`;
const browser = await pw.chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
const d = pw.devices["iPhone 13"];
const ctx = await browser.newContext({ ...d, userAgent: d.userAgent.replace(/Chrome\/[\d.]+ /, "") });
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host === "smallball.club" && u.pathname === "/owners/owners.json") return r.fulfill({ contentType: "application/json", body: JSON.stringify({ owners: [{ n: "Hogziller", teams: [{ id: 555, n: "Hog Callers" }] }, { n: "Slip", teams: [{ id: 101, n: "Sliders" }] }] }) });
  if (u.host !== "play.smallball.com") return r.abort();
  let m; const j = (x) => r.fulfill({ contentType: "application/json", body: JSON.stringify(x) });
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/profile$/))) return j({ name: { 101: "Sliders", 102: "Farm Kids", 103: "Powder Pigs" }[m[1]] || "Club " + m[1], star10: 8, stars: 76, team_tp: m[1] === "102" ? 700 : 1200, team_tp_max: 1200, roster: [{ position: "P", tp: m[1] === "102" ? 50 : 100 }, { tp: 100 }], record: [] });
  if (r.request().resourceType() === "document") return r.fulfill({ contentType: "text/html", body: PAGE });
  return j({});
});
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/#/games");
await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-mystart", "home"); });
await p.addScriptTag({ content: code }); await p.waitForTimeout(3500);
await p.evaluate(() => document.querySelectorAll("#sbx-lnudge, #sbx-wn, #sbx-tnp").forEach((e) => e.remove()));
ok(!!(await p.$("#sbx-menubtn")), "☰ MENU button is there");
await p.evaluate(() => document.getElementById("sbx-menubtn").click()); await p.waitForTimeout(300);
const st = () => p.evaluate(() => { const m = document.getElementById("sbx-menu"); if (!m) return null; const open = m.querySelector(".pm-r.pm-open");
  return { rows: [...m.querySelectorAll(".pm-r .pm-t")].map((x) => x.textContent), open: open && open.dataset.pk, lines: open ? [...open.querySelectorAll(".pm-bd a .tq-nm, .pm-bd a.tq-mtl, .pm-bd .tq-hd")].map((x) => (x.matches("a.tq-mtl") && x.querySelector(".tq-nm") ? "" : x.matches("a.tq-mtl") ? x.firstChild.textContent.replace(/^\S+\s*/, "") : x.textContent)).filter(Boolean) : [],
    site: [...m.querySelectorAll(".pm-cb a")].map((x) => x.textContent.trim()), cl: m.querySelector(".pm-cl").hidden ? [] : [...m.querySelectorAll(".pm-cl .tq-nm")].map((x) => x.textContent),
    ft: [...m.querySelectorAll(".pm-ft button")].map((x) => x.textContent.trim()), q: !!(open && open.querySelector("[data-ndq]")) }; });
let s = await st();
ok(s && s.rows.join(",") === "My SmallBall,Teams,Games,Season,Training,Community,Shop", "rows in SmallBall's order with the computer's names, no Home or extra kit rows", s && s.rows);
ok(s && s.open === "games", "the section you're in (Games) starts open", s && s.open);
ok(s && /BigLeague|Leagues/.test(s.lines.join(",")) && s.lines[0] === "Open Games", "Games lists its tabs under an Open Games line", s && s.lines);
ok(s && s.site.length === 6 && /Play/.test(s.site[0]) && /Club Kit/.test(s.site[4]) && /Support/.test(s.site[5]), "SmallBall.club = six buttons ending Club Kit, Support", s && s.site);
ok(s && /My Club Kit/.test(s.ft[0]) && /Feedback/.test(s.ft[1]) && /Kit settings/.test(s.ft[2]) && s.ft.includes("Account") && s.ft.includes("Log out"), "footer: My Club Kit, Feedback, Kit settings … Account, Log out", s && s.ft);
await p.evaluate(() => document.querySelector('#sbx-menu [data-pk="teams"] .pm-h').click()); await p.waitForTimeout(1500); s = await st();
ok(s && s.open === "teams" && s.q && s.lines.includes("Sliders") && s.lines.includes("Master Team List") && s.lines.includes("Team Explorer"), "Teams opens (one at a time): search, your clubs, Master Team List, Team Explorer", s && [s.open, s.q, s.lines]);
const look = await p.evaluate(() => { const n = document.querySelector("#sbx-menu .pm-open .tq-nm"), cs = getComputedStyle(n); return [cs.paddingTop, cs.borderTopWidth, cs.letterSpacing]; });
ok(look[0] === "0px" && look[1] === "0px" && look[2] === "normal", "SmallBall's page styles don't leak into the list", look);
if (shot) { await p.screenshot({ path: shot + "-teams.png" });  }
await p.fill("#sbx-menu [data-ndq]", "hog"); await p.waitForTimeout(600);
const hits = await p.evaluate(() => [...document.querySelectorAll("#sbx-menu .tq-sxr .tq-nm")].map((x) => x.textContent));
ok(hits.includes("Hog Callers"), "club search finds Hog Callers", hits);
await p.press("#sbx-menu [data-ndq]", "Enter"); await p.waitForTimeout(400);
ok(/#\/team\/555$/.test(p.url()) && !(await p.$("#sbx-menu")), "Enter opens the club and closes the menu", p.url());
await p.evaluate(() => document.getElementById("sbx-menubtn").click()); await p.waitForTimeout(200);
await p.evaluate(() => document.querySelector('#sbx-menu [data-pk="training"] .pm-h').click()); await p.waitForTimeout(1200); s = await st();
ok(s && s.open === "training" && s.lines.includes("ClipBoard") && s.lines.includes("Training Log") && s.lines.some((x) => /Train a/.test(x)) && s.lines.includes("Farm Kids") && s.lines.includes("Lineup Builder"), "Training: ClipBoard, Training Log, Train a favorite (flat), Lineup Builder", s && s.lines);
await p.evaluate(() => document.querySelector('#sbx-menu [data-pk="training"] .pm-h').click()); await p.waitForTimeout(200); s = await st();
ok(s && !s.open, "a second tap closes it", s && s.open);
await p.evaluate(() => document.querySelector("#sbx-menu [data-pc='0']").click()); await p.waitForTimeout(200); s = await st();
ok(s && s.cl.length >= 3 && /All of/.test(s.cl[s.cl.length - 1]), "Play shows its highlights and All of Play", s && s.cl);
await p.evaluate(() => document.querySelector('#sbx-menu [data-pk="community"] .pm-h').click()); await p.waitForTimeout(200); s = await st();
ok(s && s.lines.includes("Chat") && s.lines.includes("Messages") && s.lines.includes("Forums"), "Community: Chat, Messages, Forums", s && s.lines);
if (shot) { await p.evaluate(() => { document.querySelector('#sbx-menu [data-pk="training"] .pm-h').click(); document.querySelector("#sbx-menu [data-pc='0']").click(); }); await p.waitForTimeout(1200); await p.screenshot({ path: shot + "-training.png" });
  await p.evaluate(() => { const m = document.querySelector("#sbx-menu .mp"); m.scrollTop = m.scrollHeight; }); await p.waitForTimeout(200); await p.screenshot({ path: shot + "-bottom.png" }); }
// today's dark look (2005 look off)
if (shot) { await p.evaluate(() => { localStorage.setItem("sbx-features", JSON.stringify({ vintage: false })); }); await p.reload(); await p.addScriptTag({ content: code }); await p.waitForTimeout(3500);
  await p.evaluate(() => { document.querySelectorAll("#sbx-lnudge, #sbx-wn, #sbx-tnp").forEach((e) => e.remove()); document.getElementById("sbx-menubtn").click(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Later")?.click(); document.querySelector('#sbx-menu [data-pk="games"] .pm-h').click(); }); await p.waitForTimeout(800); await p.screenshot({ path: shot + "-dark.png" }); }
ok(!errs.length, "no page errors", errs);
await browser.close();
console.log(fail ? `\n${fail} check(s) failed` : "\nall good");
process.exit(fail ? 1 : 0);
