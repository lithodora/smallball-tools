// 💤 Retired + 🙈 Hidden clubs check: loads the Club Kit on a stand-in SmallBall page (four clubs), retires one and hides
// one from the Master Team List, then checks: retired row dimmed and last with no Play/Train, hidden club folded under
// "Hidden clubs" and gone from SmallBall's club picker, the kit's Train link and SmallBall's own Play button stopped by
// the "type WAKE" box (nothing reaches the page), Wake for 10 minutes lets it through, Unhide brings a club back.
// usage: node tools/club-modes-test.mjs [shot.png]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/node22/lib/node_modules/playwright"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.resolve(process.argv[3] || path.join(root, "club-kit/extension")), shot = process.argv[2] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckcm-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1300, height: 1000 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title><style>.note{border-left:4px solid blue;background:#eee} .chip{border:1px solid #ccc} span{letter-spacing:.2em}</style></head><body style="background:#1b2230;color:#e5e7eb">
<header class="top"><nav id="nav"><a href="#/">Home</a><a href="#/games">Games</a><a id="nav-training" href="/training">Training</a></nav>
<select id="who-team"><option value="101">Sliders</option><option value="102">Farm Kids</option><option value="103">Powder Pigs</option><option value="104">Old Timers</option></select></header>
<main id="view"><h1>SmallBall</h1><div class="gp-find"><button class="btn" id="sb-play" data-play="900">Play</button></div></main>
<script>window.sbPlays = 0; document.getElementById("sb-play").addEventListener("click", () => { window.sbPlays++; });</script></body></html>`;
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host !== "play.smallball.com") return r.abort();
  const j = (d) => r.fulfill({ contentType: "application/json", body: JSON.stringify(d) });
  let m;
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/profile$/))) return j({ name: { 101: "Sliders", 102: "Farm Kids", 103: "Powder Pigs", 104: "Old Timers" }[m[1]], star10: 8, stars: 76, team_tp: 1200, team_tp_max: 1200, roster: [{ position: "P", tp: 100 }, { tp: 100 }], record: [{ league_id: 0, wins: 12, losses: 8, rank: 40 }] });
  if (/^\/(teams|games|season|chat|me|owners|explorer)\b/.test(u.pathname)) return j({});
  if (u.pathname.startsWith("/training")) return r.fulfill({ contentType: "text/html", body: "<html><body>trainer</body></html>" });
  return r.fulfill({ contentType: "text/html", body: PAGE });
});
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/#/games"); await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-wn-seen", "9.9.9"); localStorage.removeItem("sbx-club-modes"); });
await p.goto("https://play.smallball.com/#/myclubs"); await p.waitForTimeout(6000);
const st = () => p.evaluate(() => { const e = document.getElementById("sbx-hpage"); if (!e) return null;
  const rows = [...e.querySelectorAll("tr[data-acid]")];
  return { ids: rows.map((r) => r.dataset.acid), zz: rows.filter((r) => r.classList.contains("ac-zz")).map((r) => r.dataset.acid),
    play: rows.filter((r) => r.querySelector("[data-acplay]")).map((r) => r.dataset.acid), hid: [...e.querySelectorAll(".ac-hid .ac-hidc")].map((x) => x.textContent),
    chips: [...e.querySelectorAll(".ac-chips button")].map((b) => b.textContent), opt104: getComputedStyle(document.querySelector('#who-team option[value="103"]')).display }; });
let s = await st();
ok(s && s.ids.length === 4 && s.play.length === 4, "Master Team List shows 4 clubs, each with Play", s);
// ★ 💤 🙈 sit at the left of the club name, not with Play/Train (Slip, Dec 21), and ★ toggles a favorite (club tab picks)
const lay = await p.evaluate(() => { const r = document.querySelector('tr[data-acid="102"]'); return { inName: !!r.querySelector("td.c .ac-md [data-acfav]") && !!r.querySelector("td.c .ac-md [data-acmode=ret]") && !!r.querySelector("td.c .ac-md [data-acmode=hide]"), inAct: !!r.querySelector(".ac-act .ac-md"), left: r.querySelector(".ac-md").getBoundingClientRect().right <= r.querySelector("td.c a").getBoundingClientRect().left, fav: r.querySelector("[data-acfav]").classList.contains("on") }; });
ok(lay.inName && !lay.inAct && lay.left, "★ 💤 🙈 left of the club name, none beside Play/Train", lay);
ok(lay.fav, "with no picks saved, every tabbed club shows ★", lay);
await p.evaluate(() => document.querySelector('[data-acfav="102"]').click()); await p.waitForTimeout(400);
const fv = await p.evaluate(() => ({ on: document.querySelector('[data-acfav="102"]').classList.contains("on"), on1: document.querySelector('[data-acfav="101"]').classList.contains("on") }));
ok(!fv.on && fv.on1, "☆ un-favorites one club, the others stay ★", fv);
await p.evaluate(() => document.querySelector('[data-acfav="102"]').click()); await p.waitForTimeout(400);
ok(await p.evaluate(() => document.querySelector('[data-acfav="102"]').classList.contains("on")), "★ again makes it a favorite");
await p.evaluate(() => document.querySelector('[data-acmode="ret"][data-acmid="104"]').click()); await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector('[data-acmode="hide"][data-acmid="103"]').click()); await p.waitForTimeout(500);
s = await st();
ok(s && s.ids.length === 3 && !s.ids.includes("103"), "🙈 hidden club leaves the table", s && s.ids);
ok(s && s.ids[s.ids.length - 1] === "104" && s.zz.join() === "104" && !s.play.includes("104"), "💤 retired club is last, dimmed, no Play/Train", s);
ok(s && s.hid.length === 1 && /Powder Pigs/.test(s.hid[0]), "hidden club waits in the folded Hidden list", s && s.hid);
ok(s && s.chips.some((c) => /Retired\s*1/.test(c)), "a 💤 Retired filter chip", s && s.chips);
ok(s && s.opt104 === "none", "hidden club gone from SmallBall's club picker (CSS)", s && s.opt104);
ok(await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-club-modes")).toString() !== ""), "modes saved");
if (shot) await p.locator("#sbx-hpage").screenshot({ path: shot });
if (shot) { await p.evaluate(() => { for (const e of document.querySelectorAll("body *")) if (!e.closest("#sbx-hpage") && getComputedStyle(e).position === "fixed") e.style.display = "none"; }); await p.setViewportSize({ width: 390, height: 900 }); await p.waitForTimeout(500); await p.locator("#sbx-hpage").screenshot({ path: shot.replace(/\.png$/, "-phone.png") }); await p.setViewportSize({ width: 1300, height: 1000 }); await p.waitForTimeout(300); }
// the wake guard on a kit Train link for the retired club
await p.evaluate(() => { const a = document.createElement("a"); a.id = "t-train"; a.href = "/training?team=104"; a.textContent = "Train"; document.body.appendChild(a); });
await p.evaluate(() => { document.getElementById("sbx-storecard")?.remove(); document.getElementById("t-train").click(); }); await p.waitForTimeout(500);
ok(/myclubs/.test(p.url()) && await p.evaluate(() => !!document.getElementById("sbx-wake")), "Train link for a retired club is stopped and the WAKE box shows", p.url());
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-wake.png") });
ok(await p.evaluate(() => document.querySelector("#sbx-wake .sbx-wk-10").disabled), "Wake buttons stay off until WAKE is typed");
await p.click("#sbx-wake .sbx-wk-keep"); await p.waitForTimeout(200);
ok(await p.evaluate(() => !document.getElementById("sbx-wake")), "Keep it asleep closes the box");
// SmallBall's own Play while the retired club is picked
await p.evaluate(() => { const s = document.getElementById("who-team"); s.value = "104"; location.hash = "#/games"; }); await p.waitForTimeout(800);
await p.evaluate(() => document.getElementById("sb-play").click()); await p.waitForTimeout(300);
ok(await p.evaluate(() => window.sbPlays === 0 && !!document.getElementById("sbx-wake")), "SmallBall's Play for the picked retired club never reaches SmallBall", await p.evaluate(() => window.sbPlays));
await p.fill("#sbx-wake .sbx-wk-in", "wake"); await p.click("#sbx-wake .sbx-wk-10"); await p.waitForTimeout(300);
await p.evaluate(() => document.getElementById("sb-play").click());
ok(await p.evaluate(() => window.sbPlays === 1), "after Wake for 10 minutes the second press goes through", await p.evaluate(() => window.sbPlays));
ok(await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-club-modes"))["104"] === "ret"), "the club stays retired after a 10-minute wake");
// an awake club's Play is untouched
await p.evaluate(() => { document.getElementById("sbx-wake")?.remove(); const s = document.getElementById("who-team"); s.value = "101"; document.getElementById("sb-play").click(); });
ok(await p.evaluate(() => window.sbPlays === 2 && !document.getElementById("sbx-wake")), "an active club's Play is untouched");
// Unhide
await p.evaluate(() => { location.hash = "#/myclubs"; }); await p.waitForTimeout(1500);
await p.evaluate(() => { document.querySelector(".ac-hid").open = true; document.querySelector('[data-acmode="show"][data-acmid="103"]').click(); }); await p.waitForTimeout(800);
s = await st();
ok(s && s.ids.includes("103") && !s.hid.length && s.opt104 !== "none", "👁 Unhide brings the club back", s);
// ⚙ club picker: 💤 / 🙈 per club, hidden clubs folded at the bottom
await p.evaluate(() => { document.getElementById("sbx-pick")?.remove(); document.querySelector("#sbx-tabs .gear").click(); }); await p.waitForTimeout(500);
const pk = () => p.evaluate(() => { const l = document.querySelector("#sbx-pick .plist"); return l && { rows: [...l.querySelectorAll(":scope > .prow input[value]")].map((i) => i.value), hid: [...l.querySelectorAll(".phid .prow")].length, zz: [...l.querySelectorAll(".prow.zz input")].map((i) => i.value) }; });
let k = await pk();
ok(k && k.rows.length === 4 && k.zz.join() === "104" && !k.hid, "⚙ picker lists 4 clubs, 💤 shown on the retired one", k);
await p.evaluate(() => document.querySelector('#sbx-pick [data-pm="hide"][data-id="102"]').click()); await p.waitForTimeout(300);
k = await pk();
ok(k && k.rows.length === 3 && !k.rows.includes("102") && k.hid === 1, "🙈 in the ⚙ picker folds the club under Hidden clubs", k);
if (shot) await p.locator("#sbx-pick").screenshot({ path: shot.replace(/\.png$/, "-pick.png") });
await p.evaluate(() => document.querySelector('#sbx-pick [data-pm="show"][data-id="102"]').click()); await p.waitForTimeout(300);
k = await pk();
ok(k && k.rows.length === 4 && k.rows.includes("102") && !k.hid, "👁 Unhide in the ⚙ picker", k);
ok(!errs.length, "no page errors", errs);
await ctx.close(); fs.rmSync(prof, { recursive: true, force: true });
console.log(fail ? fail + " check(s) failed" : "All club mode checks passed"); process.exit(fail ? 1 : 0);
