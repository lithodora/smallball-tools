// 🏠 My SmallBall check: loads the Club Kit on a stand-in SmallBall page (three clubs) and checks the landing (first page
// of a visit at SmallBall's home opens #/my), the gold My badge, the page's parts (welcome, buttons, Show switch, Due Up,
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
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body style="background:#1b2230;color:#e5e7eb">
<header class="top"><a class="logo" href="#/"><img alt="SmallBall" width="120" height="30"></a><nav id="nav"><a href="#/">Home</a><a href="#/games">Games</a><a href="#/shop">Shop</a></nav>
<select id="who-team"><option value="101">Sliders</option><option value="102">Farm Kids</option><option value="103">Powder Pigs</option></select></header>
<main id="view"><h1>SmallBall home</h1></main></body></html>`;
const now = Date.now(), iso = (ms) => new Date(ms).toISOString();
const GAMES = (id) => ({ rows: [
  { game_id: id * 10 + 1, kind: "big", home_team_id: id, away_team_id: 900, home_name: "Club " + id, away_name: "Rivals", home_runs: 6, away_runs: 4, finished_at: iso(now - 5 * 3600e3) },
  { game_id: id * 10 + 2, kind: "pro", home_team_id: 901, away_team_id: id, home_name: "Others", away_name: "Club " + id, home_runs: 5, away_runs: 1, finished_at: iso(now - 20 * 3600e3) },
  { game_id: id * 10 + 3, kind: "big", home_team_id: id, away_team_id: 902, home_name: "Club " + id, away_name: "Fresh", home_runs: 9, away_runs: 0, finished_at: iso(now - 10 * 60e3) }] });
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host !== "play.smallball.com") return r.abort();
  const j = (d) => r.fulfill({ contentType: "application/json", body: JSON.stringify(d) });
  let m;
  if (u.pathname === "/games/all") return j(GAMES(+u.searchParams.get("club")));
  if ((m = u.pathname.match(/^\/games\/(\d+)$/))) return j({ id: +m[1], status: "final", live_until: iso(now + 20 * 60e3) });
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/profile$/))) return j({ name: "Club " + m[1], star10: 8 });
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
  return { kind: e.dataset.kind, txt: e.textContent, wl: (e.querySelector(".my-wl") || {}).textContent || "", q: [...e.querySelectorAll(".my-q a")].map((a) => a.textContent),
    v: [...e.querySelectorAll(".my-v .on")].map((b) => b.textContent), fin: [...e.querySelectorAll(".my-c")].find((c) => /latest finals/.test(c.textContent))?.querySelectorAll(".my-r").length,
    box: e.querySelectorAll("[data-boxg]").length, air: (e.textContent.match(/on the air/g) || []).length, hid: [...document.querySelectorAll("main > h1")].every((h) => h.style.display === "none"),
    badge: !!document.querySelector("header.top #sbx-mybadge + .logo"), cur: document.getElementById("sbx-mybadge")?.getAttribute("aria-current") };
});
let s = await page();
ok(s && s.kind === "my", "My SmallBall page is drawn", s && s.kind);
ok(s && s.hid, "SmallBall's own home under it is hidden");
ok(s && s.badge && s.cur === "page", "gold My badge sits right before SmallBall's logo, marked current", s && [s.badge, s.cur]);
ok(s && /Welcome back/.test(s.wl) && /Since your last visit/.test(s.wl), "welcome back line with since-your-last-visit", s && s.wl);
ok(s && s.q.length >= 6 && /Play a game/.test(s.q[0]) && s.q.some((x) => /Train/.test(x)), "big buttons", s && s.q);
ok(s && s.fin >= 3, "latest finals listed", s && s.fin);
ok(s && s.air >= 1, "a final whose report hasn't aired shows no score (on the air)", s && s.air);
ok(s && /Due Up/.test(s.txt) && /On now/.test(s.txt) && /Messages/.test(s.txt), "Due Up, On now and Messages cards");
// Show switch
await p.evaluate(() => document.querySelector('[data-myv="all"]').click()); await p.waitForTimeout(2500); s = await page();
ok(s && s.v.some((x) => /All clubs · 3/.test(x)), "Show: All clubs", s && s.v);
await p.evaluate(() => { const sel = document.querySelector('select[data-myv]'); sel.value = "102"; sel.dispatchEvent(new Event("change", { bubbles: true })); }); await p.waitForTimeout(2500); s = await page();
ok(s && s.fin === 3 && /Farm Kids/.test(s.txt), "Show: one club (only its finals)", s && s.fin);
if (shot) await p.screenshot({ path: shot, fullPage: true });
// Home from SmallBall's menu shows SmallBall's own home (no second landing in the same visit)
await p.evaluate(() => { location.hash = "#/"; }); await p.waitForTimeout(1500);
ok(!/#\/my$/.test(p.url()) && !(await p.evaluate(() => document.getElementById("sbx-hpage"))), "Home after landing stays SmallBall's home", p.url());
// Start page setting off: a new visit stays on SmallBall's home
await p.goto("https://play.smallball.com/#/my"); await p.waitForTimeout(2500);
await p.evaluate(() => document.querySelector('[data-my="start0"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => sessionStorage.clear()); await p.goto("https://play.smallball.com/"); await p.waitForTimeout(4000);
ok(!/#\/my$/.test(p.url()), "Start page = SmallBall's home: no landing", p.url());
ok(await p.evaluate(() => !!document.getElementById("sbx-mybadge")), "the My badge is still there");
await p.evaluate(() => document.getElementById("sbx-mybadge").click()); await p.waitForTimeout(1500);
ok(/#\/my$/.test(p.url()) && (await page())?.kind === "my", "the My badge opens My SmallBall", p.url());
ok(!errs.length, "no page errors", errs);
await ctx.close();
console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
