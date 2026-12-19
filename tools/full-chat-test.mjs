// 💬 Full-screen chat check: loads the Club Kit on a stand-in SmallBall page and checks the Community page's tabs (in the
// page under its heading, not floating), the full-screen chat (#/chat) and its tabs (Community Chat, Ticket Drops,
// Messages, Twitch Chat, Community Channel), Send, Close, and the Community menu (Chat/Messages go full screen,
// Community Watch-a-Long, SBSN on Twitch).
// usage: node tools/full-chat-test.mjs [shot.png]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/node22/lib/node_modules/playwright"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = process.env.KIT_DIR || path.join(root, "club-kit/extension"), shot = process.argv[2] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckfc-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1300, height: 900 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title></head><body style="background:#1b2230;color:#e5e7eb;margin:0"><style>.nm,.tab,.chip{display:block;border:2px solid #c7c2ff;border-radius:999px;background:#fff} a{color:#7cf} button{background:#fff;border:3px solid red} header.top{position:sticky;top:0;background:#111;padding:8px;z-index:5}</style>
<header class="top"><a class="logo" href="#/"><img alt="SmallBall" width="120" height="30"></a><nav id="nav"><a href="#/">Home</a><a href="#/team">Team</a><a href="#/games">Games</a><a href="#/season">Season</a><a id="nav-training" href="/training">Training</a><a href="#/community">Community</a><a href="#/shop">Shop</a></nav>
<select id="who-team"><option value="101">Sliders</option></select></header>
<main id="view"><h1>Community</h1><section class="chat"><div class="chat-board">SmallBall's own chat roll</div></section></main></body></html>`;
const now = Date.now(), iso = (ms) => new Date(ms).toISOString();
const MSGS = [
  { message_id: 1, account_id: 1, nick: "Hogziller", body: "Anyone up for a rematch?", created_at: iso(now - 600e3) },
  { message_id: 2, account_id: 2, nick: "Commish", body: "Dropping one! [[drop:7]]", created_at: iso(now - 500e3) },
  { message_id: 3, account_id: 3, nick: "Lithodora", body: "gg all", created_at: iso(now - 400e3) },
  { message_id: 4, account_id: 2, nick: "Commish", body: "Another [[drop:8]]", created_at: iso(now - 300e3) }];
let posted = [];
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host !== "play.smallball.com") return r.abort();
  const j = (d) => r.fulfill({ contentType: "application/json", body: JSON.stringify(d) });
  if (u.pathname === "/chat") {
    if (r.request().method() === "POST") { const b = JSON.parse(r.request().postData() || "{}"); posted.push(b.text); MSGS.push({ message_id: MSGS.length + 1, account_id: 9, nick: "Slip", body: b.text, created_at: iso(Date.now()) }); return j({ ok: true }); }
    const after = +u.searchParams.get("after") || 0;
    return j({ messages: MSGS.filter((m) => m.message_id > after), refs: { drops: { 7: { kind: "qt", arg: "power_skill" }, 8: { kind: "stadium", park_name: "Wrigley", claimed_name: "Hogziller" } } } });
  }
  if (u.pathname === "/season") return j({ season: { name: "Season 486", closes_at: iso(now + 5 * 864e5) } });
  if (/^\/(teams|games|season|me)\b/.test(u.pathname)) return j({});
  return r.fulfill({ contentType: "text/html", body: PAGE });
});
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/#/community"); await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-start", "sb"); });
const hidePops = () => p.addStyleTag({ content: "#sbx-storecard,#sbx-storebar,#sbx-storenote,#sbx-tnpromo{display:none!important}" });   // pop-ups that aren't part of this check
await p.goto("https://play.smallball.com/#/community"); await hidePops(); await p.waitForTimeout(4500);
let s = await p.evaluate(() => { const b = document.getElementById("sbx-pmtab"); return b && { pos: getComputedStyle(b).position, afterH1: b.previousElementSibling && b.previousElementSibling.tagName, inMain: !!b.closest("main"), links: [...b.querySelectorAll("a")].map((a) => a.textContent.trim() + " " + a.getAttribute("href")) }; });
ok(s && s.pos === "static" && s.inMain && s.afterH1 === "H1", "Community page: the tabs sit in the page right under its heading (not floating)", s);
ok(s && s.links.some((l) => /Ticket Drops.*#\/chat\/drops/.test(l)) && s.links.some((l) => /Messages.*#\/chat\/pm/.test(l)) && s.links.some((l) => /Twitch Chat.*#\/chat\/tw/.test(l)) && s.links.some((l) => /Full screen.*#\/chat$/.test(l)), "…with Community Chat, Ticket Drops, Messages, Twitch Chat, Full screen", s && s.links);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-community.png"), clip: { x: 0, y: 0, width: 1300, height: 260 } });
await p.click('#sbx-pmtab a[href="#/chat/drops"]'); await p.waitForTimeout(2500);
const fc = () => p.evaluate(() => { const e = document.getElementById("sbx-fchat"); if (!e) return null; const r = e.getBoundingClientRect();
  return { top: Math.round(r.top), h: Math.round(r.height), tabs: [...e.querySelectorAll(".sbx-fc-tab")].map((t) => t.textContent.trim()), on: (e.querySelector(".sbx-fc-on") || {}).textContent || "",
    msgs: [...e.querySelectorAll(".sbx-fc-m")].map((m) => m.textContent), form: !!e.querySelector(".sbx-fc-f"), tw: (e.querySelector("iframe.sbx-fc-tw") || {}).src || "", close: (e.querySelector(".sbx-fc-x") || {}).getAttribute?.("href") }; });
s = await fc();
ok(s && /Ticket Drops/.test(s.on) && s.msgs.length === 2 && s.msgs.every((m) => /Ticket drop/.test(m)) && !s.form, "🎟 Ticket Drops shows only the drops (2 of 4 messages), no Send box", s);
ok(s && s.tabs.length >= 5 && /Community Chat/.test(s.tabs[0]) && /Ticket Drops/.test(s.tabs[1]) && /Messages/.test(s.tabs[2]) && /Twitch Chat/.test(s.tabs[3]) && /Community Channel/.test(s.tabs[4]) && /Close/.test(s.tabs[5]), "tabs across the top: Community Chat · Ticket Drops · Messages · Twitch Chat · Community Channel · Close", s && s.tabs);
ok(s && s.top > 30 && s.top + s.h === 900, "it fills the window under SmallBall's header", s && [s.top, s.h]);
ok(s && s.close === "#/community", "✕ Close goes back to where you were", s && s.close);
ok(await p.evaluate(() => /\b1\b/.test(document.querySelector('[data-fcn="drops"]').textContent)), "Ticket Drops tab counts the 1 drop still up for grabs");
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-drops.png") });
await p.click('#sbx-fchat .sbx-fc-tab[href="#/chat"]'); await p.waitForTimeout(2000); s = await fc();
ok(s && /Community Chat/.test(s.on) && s.msgs.length === 4 && s.form, "🌐 Community Chat shows the whole chat with a Send box", s);
await p.fill("#sbx-fchat .sbx-fc-in", "Hello from full screen"); await p.click("#sbx-fchat .sbx-fc-b"); await p.waitForTimeout(2000); s = await fc();
ok(posted.includes("Hello from full screen") && s.msgs.some((m) => /Hello from full screen/.test(m)), "Send posts to SmallBall's chat and shows it", posted);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-chat.png") });
await p.click('#sbx-fchat .sbx-fc-tab[href="#/chat/pm"]'); await p.waitForTimeout(2000);
s = await p.evaluate(() => { const c = document.getElementById("sbx-cchat"), t = document.querySelector("#sbx-fchat .sbx-fc-tabs"); if (!c) return null; const r = c.getBoundingClientRect();
  return { pm: c.classList.contains("pm-on"), top: Math.round(r.top), tabsBottom: Math.round(t.getBoundingClientRect().bottom), w: Math.round(r.width), h: Math.round(r.bottom), head: getComputedStyle(c.querySelector(".cc-h")).display }; });
ok(s && s.pm && Math.abs(s.top - s.tabsBottom) <= 1 && s.w === 1300 && s.h === 900 && s.head === "none", "✉️ Messages fills the page under the tabs", s);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-messages.png") });
await p.click('#sbx-fchat .sbx-fc-tab[href="#/chat/tw"]'); await p.waitForTimeout(1500); s = await fc();
ok(s && /Twitch Chat/.test(s.on) && /twitch\.tv\/embed\/smallballsportsnetwork\/chat/.test(s.tw) && await p.evaluate(() => !document.getElementById("sbx-cchat")), "🟣 Twitch Chat shows SBSN's Twitch chat (and Messages closed)", s && s.tw);
ok(await p.evaluate(() => document.querySelector('#sbx-fchat .sbx-fc-tab[href="#/sbsn"]') !== null), "📺 Community Channel tab goes to the channel page");
await p.click("#sbx-fchat .sbx-fc-x"); await p.waitForTimeout(1200);
ok(/#\/community$/.test(p.url()) && await p.evaluate(() => !document.getElementById("sbx-fchat") && !document.documentElement.classList.contains("sbx-fc-on")), "✕ Close goes back and the full-screen chat is gone", p.url());
// 🧭 Community menu
const drop = async (k) => { await p.mouse.move(900, 700); await p.waitForTimeout(500); await p.hover('#nav a[data-sbx-drop="' + k + '"]'); await p.waitForTimeout(900);
  return p.evaluate(() => { const m = document.getElementById("sbx-tmenu"); return m && { nd: [...m.querySelectorAll("[data-nd]")].map((a) => a.dataset.nd), links: [...m.querySelectorAll("a")].map((a) => a.textContent.trim() + " " + a.getAttribute("href")) }; }); };
let d = await drop("community");
ok(d && d.nd.includes("chat") && d.nd.includes("pm") && d.links.some((l) => /Community Watch-a-Long.*#\/sbsn/.test(l)) && d.links.some((l) => /SBSN on Twitch.*twitch\.tv\/smallballsportsnetwork/.test(l)) && d.links.some((l) => /Home Plate News.*#\/(news\/\d+|hpn)/.test(l)) && d.links.some((l) => /HPN archive.*#\/hpn$/.test(l)) && d.links.some((l) => /Forums/.test(l)), "Community menu: Chat, Messages, Community Watch-a-Long, Home Plate News, HPN archive, SBSN on Twitch, Forums", d && d.links);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-menu.png"), clip: { x: 0, y: 0, width: 900, height: 360 } });
await p.click('#sbx-tmenu [data-nd="pm"]'); await p.waitForTimeout(1500);
ok(/#\/chat\/pm$/.test(p.url()) && await p.evaluate(() => !!document.getElementById("sbx-fchat")), "menu ✉️ Messages opens the full-screen chat on Messages", p.url());
await p.goto("https://play.smallball.com/#/games"); await hidePops(); await p.waitForTimeout(2500);
d = await drop("community"); await p.click('#sbx-tmenu [data-nd="chat"]'); await p.waitForTimeout(1500);
ok(/#\/chat$/.test(p.url()) && await p.evaluate(() => !!document.querySelector("#sbx-fchat .sbx-fc-f")), "menu 💬 Chat opens the full-screen chat", p.url());
ok(!errs.length, "no page errors", errs);
await ctx.close();
console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
