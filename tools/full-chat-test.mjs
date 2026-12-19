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
<span id="who"><a class="who-me" href="#/">Slip</a></span><select id="who-team"><option value="101">Sliders</option></select></header>
<main id="view"><h1>Community</h1><section class="chat"><div class="chat-board">SmallBall's own chat roll</div></section></main></body></html>`;
const now = Date.now(), iso = (ms) => new Date(ms).toISOString();
const MSGS = [
  { message_id: 1, account_id: 1, nick: "Hogziller", body: "Anyone up for a rematch?", created_at: iso(now - 600e3) },
  { message_id: 2, account_id: 2, nick: "Commish", body: "Dropping one! [[drop:7]]", created_at: iso(now - 500e3) },
  { message_id: 3, account_id: 3, nick: "Lithodora", body: "gg all", created_at: iso(now - 400e3) },
  { message_id: 4, account_id: 2, nick: "Commish", body: "Another [[drop:8]]", created_at: iso(now - 300e3) },
  { message_id: 5, account_id: 1, nick: "Hogziller", body: "@Slip want a rematch?", created_at: iso(now - 200e3) }];
let posted = []; const RXS = {}; let rxPosts = 0;
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host === "sbsn-live.bamafan425.workers.dev" && u.pathname === "/sbrx") {   // 👍 the relay's reactions, in memory
    const jj = (d) => r.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(d) });
    if (r.request().method() === "POST") { const b = JSON.parse(r.request().postData() || "{}"); const X = RXS[b.id] = RXS[b.id] || {}; const L = X[b.e] = X[b.e] || []; const i = L.indexOf(b.v); if (i >= 0) L.splice(i, 1); else L.push(b.v); rxPosts++;
      return jj({ ok: true, id: b.id, r: [Object.fromEntries(Object.entries(X).filter(([, l]) => l.length).map(([e, l]) => [e, l.length])), Object.keys(X).filter((e) => X[e].includes(b.v))] }); }
    if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type" } });
    return jj({ ok: true, r: { 3: [{ "😂": 2 }, []] } });
  }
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
ok(s && s.links.some((l) => /Ticket Drops.*#\/chat\/drops/.test(l)) && s.links.some((l) => /Messages.*#\/chat\/pm/.test(l)) && s.links.some((l) => /Mentions.*#\/chat\/ment/.test(l)) && s.links.some((l) => /Twitch Chat.*#\/chat\/tw/.test(l)) && s.links.some((l) => /Full screen.*#\/chat$/.test(l)), "…with Community Chat, Ticket Drops, Messages, Twitch Chat, Full screen", s && s.links);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-community.png"), clip: { x: 0, y: 0, width: 1300, height: 260 } });
await p.click('#sbx-pmtab a[href="#/chat/drops"]'); await p.waitForTimeout(2500);
const fc = () => p.evaluate(() => { const e = document.getElementById("sbx-fchat"); if (!e) return null; const r = e.getBoundingClientRect();
  return { top: Math.round(r.top), h: Math.round(r.height), inMain: !!e.closest("main"), pos: getComputedStyle(e).position, sbHidden: [...document.querySelectorAll("main > :not(#sbx-fchat)")].every((x) => x.style.display === "none"), side: !!e.querySelector(".sbx-fc-side"), ment: e.querySelectorAll(".sbx-fc-ment .sbx-fc-tagme").length, tabs: [...e.querySelectorAll(".sbx-fc-tab")].map((t) => t.textContent.trim()), on: (e.querySelector(".sbx-fc-on") || {}).textContent || "",
    msgs: [...e.querySelectorAll(".sbx-fc-mb")].map((m) => m.textContent), form: !!e.querySelector(".sbx-fc-f"), tw: (e.querySelector("iframe.sbx-fc-tw") || {}).src || "", close: (e.querySelector(".sbx-fc-x") || {}).getAttribute?.("href") }; });
s = await fc();
ok(s && /Ticket Drops/.test(s.on) && s.msgs.length === 2 && s.msgs.every((m) => /Ticket drop/.test(m)) && !s.form, "🎟 Ticket Drops shows only the drops (2 of 5 messages), no Send box", s);
ok(s && s.tabs.length >= 6 && /Community Chat/.test(s.tabs[0]) && /Ticket Drops/.test(s.tabs[1]) && /Mentions/.test(s.tabs[2]) && /Messages/.test(s.tabs[3]) && /Twitch Chat/.test(s.tabs[4]) && /Community Channel/.test(s.tabs[5]) && !!s.close, "tabs across the top: Community Chat · Ticket Drops · Mentions · Messages · Twitch Chat · Community Channel, plus ✕ Close", s && s.tabs);
ok(s && s.inMain && s.pos === "static" && s.sbHidden && s.h > 600 && s.top + s.h <= 900, "it sits inside SmallBall's page as a framed page (not over the whole window), SmallBall's own content hidden", s && [s.inMain, s.pos, s.sbHidden, s.top, s.h]);
ok(s && s.close === "#/community", "✕ Close goes back to where you were", s && s.close);
ok(await p.evaluate(() => /\b1\b/.test(document.querySelector('[data-fcn="drops"]').textContent)), "Ticket Drops tab counts the 1 drop still up for grabs");
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-drops.png") });
await p.click('#sbx-fchat .sbx-fc-tab[href="#/chat"]'); await p.waitForTimeout(2000); s = await fc();
ok(s && /Community Chat/.test(s.on) && s.msgs.length === 5 && s.form && s.side, "🌐 Community Chat shows the whole chat, a Send box and the side panel", s);
ok(s && s.ment === 1, "a message that tags you (@Slip) is lit up", s && s.ment);
await p.click("#sbx-fchat .sbx-fc-in"); await p.keyboard.type("hi @Hog"); await p.waitForTimeout(300);
const at = await p.evaluate(() => [...document.querySelectorAll("#sbx-fchat .sbx-fc-atl button")].map((b) => b.textContent));
ok(at.length === 1 && /Hogziller/.test(at[0]), "typing @Hog suggests Hogziller", at);
await p.keyboard.press("Enter"); await p.waitForTimeout(200);
ok(await p.evaluate(() => document.querySelector("#sbx-fchat .sbx-fc-in").value) === "hi @Hogziller ", "Enter picks the name (and doesn't send)", await p.evaluate(() => document.querySelector("#sbx-fchat .sbx-fc-in").value));
await p.fill("#sbx-fchat .sbx-fc-in", "");
await p.waitForTimeout(500);
ok(await p.evaluate(() => /😂\s*2/.test((document.querySelector('#sbx-fchat .sbx-fc-msg[data-mid="3"] .sbx-fc-rxs') || {}).textContent || "")), "reactions from the relay show under the message (😂 2 on gg all)");
await p.hover('#sbx-fchat .sbx-fc-msg[data-mid="1"]'); await p.click('#sbx-fchat .sbx-fc-msg[data-mid="1"] [data-fcrxo]'); await p.waitForTimeout(200);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-react.png") });
await p.click('#sbx-fchat .sbx-fc-msg[data-mid="1"] .sbx-fc-pick [data-fcrx="1|🔥"]'); await p.waitForTimeout(600);
ok(rxPosts === 1 && await p.evaluate(() => { const b = document.querySelector('#sbx-fchat .sbx-fc-msg[data-mid="1"] .sbx-fc-rx.sbx-fc-on'); return !!b && /🔥\s*1/.test(b.textContent); }), "☺+ → 🔥 adds your reaction (sent to the relay, shown as yours)", rxPosts);
await p.click('#sbx-fchat .sbx-fc-msg[data-mid="1"] .sbx-fc-rx.sbx-fc-on'); await p.waitForTimeout(600);
ok(rxPosts === 2 && await p.evaluate(() => !document.querySelector('#sbx-fchat .sbx-fc-msg[data-mid="1"] .sbx-fc-rx.sbx-fc-on')), "clicking your reaction again takes it back", rxPosts);
ok(await p.evaluate(() => document.querySelector('[data-fcn="ment"]').textContent === ""), "🔔 Mentions count clears once you've seen the chat");
await p.click('#sbx-fchat .sbx-fc-tab[href="#/chat/ment"]'); await p.waitForTimeout(1500); s = await fc();
ok(s && /Mentions/.test(s.on) && s.msgs.length === 1 && /@Slip want a rematch/.test(s.msgs[0]), "🔔 Mentions lists only the messages that tag you", s && s.msgs);
await p.click('#sbx-fchat .sbx-fc-tab[href="#/chat"]'); await p.waitForTimeout(1500);
await p.fill("#sbx-fchat .sbx-fc-in", "Hello from full screen"); await p.click("#sbx-fchat .sbx-fc-f button[type=submit]"); await p.waitForTimeout(2000); s = await fc();
ok(posted.includes("Hello from full screen") && s.msgs.some((m) => /Hello from full screen/.test(m)), "Send posts to SmallBall's chat and shows it", posted);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-chat.png") });
await p.click('#sbx-fchat .sbx-fc-tab[href="#/chat/pm"]'); await p.waitForTimeout(2000);
s = await p.evaluate(() => { const c = document.getElementById("sbx-cchat"), t = document.querySelector("#sbx-fchat .sbx-fc-body"); if (!c) return null; const r = c.getBoundingClientRect(), br = t.getBoundingClientRect();
  return { pm: c.classList.contains("pm-on"), top: Math.round(r.top), bodyTop: Math.round(br.top), bodyW: Math.round(br.width), w: Math.round(r.width), h: Math.round(r.bottom), head: getComputedStyle(c.querySelector(".cc-h")).display }; });
ok(s && s.pm && Math.abs(s.top - s.bodyTop) <= 1 && Math.abs(s.w - s.bodyW) <= 1 && s.head === "none", "✉️ Messages fills the frame under the tabs", s);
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
