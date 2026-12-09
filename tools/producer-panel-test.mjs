// 🎛 The companion's Mod panel / Full producer and the stream-free producer page (Dec 9). Stand-in relay feed and Twitch.
// usage: node tools/producer-panel-test.mjs [shot-prefix]   (needs Chrome + playwright-core)
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/npm-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), shot = process.argv[2] || "";
const html = fs.readFileSync(path.join(root, "docs/sbsnlive/index.html"));
const browser = await pw.chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
let fails = 0; const ok = (n, c, x) => { console.log((c ? "  ok   " : "  FAIL ") + n + (c ? "" : "  -> " + JSON.stringify(x))); if (!c) fails++; };
const feed = () => ({ v: 1, live: true, at: Date.now(), title: "SBSN", game: { away: "Ajax Sandlot", home: "Mudcats", sa: "3", sh: "2", inn: "TOP 5", tag: "🏆 SBTC", inning: 5, top: true },
  bets: { on: true, lines: [], top: [] }, air: { behind: 95, l: 540, spd: 1, stage: "", radio: { on: true, set: [{ t: "g", l: "Booth" }, { l: "Volume", c: [{ t: "vol", v: 0.6 }, { t: "chk", a: "r", k: "mute", v: 0, l: "Mute" }] }, { l: "Chatter", c: [{ t: "seg", k: "chat", v: "n", o: [["q", "Quiet"], ["n", "Normal"], ["l", "Lots"]] }] }] } },
  req: { pick: [{ id: 15310, a: "Late Bloomers", h: "Night Owls", live: true, star: true, l: 240 }, { id: 15311, a: "Done", h: "Over", live: false, l: -240 }], q: [{ id: 15301, vs: "Owls at Bears", tag: "🎟️ Requested by dugout_dan", v: 1, l: 780 }, { id: 15288, vs: "Wolves at Tigers", tag: "🏆 SBTC R2", v: 0, l: 1200 }], vrun: 0, vmix: 3, dqEnd: true, gone: ["Rays at Gone"] },
  here: { n: 3, list: [{ n: "kitty_k", c: 1 }, { n: "zeebo", c: 1 }, { n: "lurker9", c: 0 }] }, chat: [], pro: [{ id: 15320, vs: "Ironmen at Gulls", lg: "ProLeague 2", live: true, l: 360 }, { id: 15321, vs: "Old at PL", lg: "PL 1", live: false, l: -3600 }] });
async function open(q, w, mod) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: w < 500 ? 2 : 1 }), sent = [];
  await ctx.route("**/*", (r) => { const u = new URL(r.request().url());
    if (u.hostname === "comp.test") return r.fulfill({ contentType: "text/html", body: html });
    if (u.hostname.startsWith("sbsn-live")) return r.fulfill({ contentType: "application/json", body: JSON.stringify(feed()) });
    if (u.hostname === "api.twitch.tv") { if (u.pathname.endsWith("/chat/messages")) { sent.push(JSON.parse(r.request().postData()).message); return r.fulfill({ contentType: "application/json", body: '{"data":[{"is_sent":true}]}' }); } return r.fulfill({ contentType: "application/json", body: '{"data":[]}' }); }
    return r.abort(); });
  const page = await ctx.newPage(), errors = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript((mod) => { if (location.hostname !== "comp.test") return; localStorage.setItem("sbsn-cmp-tour", "1"); if (mod) { localStorage.setItem("sbsn-cmp-tok", "t"); localStorage.setItem("sbsn-cmp-me", JSON.stringify({ id: "111", login: "slip", name: "Slip" })); localStorage.setItem("sbsn-cmp-bid", "111"); } }, mod);
  await page.goto("https://comp.test/sbsnlive/" + q); await page.waitForTimeout(1800);
  return { page, sent, errors, ctx };
}
console.log("1. Companion Mod tab: 📱 Mod panel");
{ const { page, sent, errors, ctx } = await open("?tab=mod", 390, true);
  ok("mode switch, Mod panel by default", await page.evaluate(() => document.querySelector(".mmode button.on").dataset.mmode) === "panel");
  const t = await page.evaluate(() => document.getElementById("mlive").innerText);
  ok("behind live shown", /2 min behind live/.test(t), t.slice(0, 200));
  const g = await page.evaluate(() => [...document.querySelectorAll("#mlive .lvg")].map((x) => x.textContent));
  ok("groups: viewers, tourney/Hill, PL, other", JSON.stringify(g.slice(0, 4)) === JSON.stringify(["🙋 Viewer requests", "🏆 Tournament & Hill", "⭐ ProLeague", "📡 Other live games"]), g);
  ok("ended games hidden", !/Done at Over|Old at PL/.test(t), t);
  ok("dropped games named", /Rays at Gone/.test(t));
  await page.click('[data-mc="!live"]'); await page.waitForTimeout(300); ok("⏩ sends !live", sent.at(-1) === "!live", sent);
  await page.click('[data-mc="!gamenow 15320"]'); await page.waitForTimeout(300); ok("▶ Air sends !gamenow", sent.at(-1) === "!gamenow 15320", sent);
  await page.click('[data-gvu="zeebo"]'); await page.click('[data-gva="250"]'); await page.click('[data-act="gvgive"]'); await page.waitForTimeout(300);
  ok("🎁 Give sends !dl give", sent.at(-1) === "!dl give zeebo 250", sent);
  await page.click("[data-gvundo]"); await page.waitForTimeout(300); ok("undo", sent.at(-1) === "!dl give zeebo -250", sent);
  await page.click('[data-act="gvall"]'); await page.click('[data-act="gvall"]'); await page.waitForTimeout(300); ok("everyone asks first", sent.at(-1) === "!dl giveall 250", sent);
  await page.fill("#gvname", "NewViewer"); await page.click('[data-act="gvgive"]'); await page.waitForTimeout(300); ok("typed name", sent.at(-1) === "!dl give newviewer 250", sent);
  await page.evaluate(() => { document.getElementById("mrdet").open = true; });
  await page.click('[data-mc="!rset seg chat q"]'); await page.waitForTimeout(300); ok("radio setting", sent.at(-1) === "!rset seg chat q", sent);
  await page.evaluate(() => { const r = document.getElementById("mrvol"); r.value = "0.3"; r.dispatchEvent(new Event("change", { bubbles: true })); }); await page.waitForTimeout(300); ok("radio volume", sent.at(-1) === "!rset vol 0.30", sent);
  if (shot) await page.screenshot({ path: shot + "-mod-phone.png", fullPage: true });
  await page.click('[data-mmode="full"]'); await page.waitForTimeout(300);
  const subs = await page.evaluate(() => [...document.querySelectorAll(".msub button")].map((x) => x.textContent));
  ok("Full producer: 📡 Live first, every page there", subs[0] === "📡 Live" && subs.includes("🎰 Dingers") && subs.includes("⚙ Switches"), subs);
  await page.click('[data-msub="dl"]'); await page.waitForTimeout(300);
  if (shot) await page.screenshot({ path: shot + "-full-phone.png", fullPage: true });
  ok("no page errors", errors.length === 0, errors); await ctx.close(); }
console.log("2. Stream-free producer page");
{ const { page, errors, ctx } = await open("?remote=1", 1280, true);
  ok("no video", await page.evaluate(() => getComputedStyle(document.getElementById("stage")).display === "none" && !document.querySelector("#vid iframe")));
  ok("opens on the producer tab", await page.evaluate(() => [...document.querySelectorAll("#tabs button")].map((b) => b.textContent).join("|")) === "🎛 Producer|💬 Chat");
  ok("panel showing", await page.evaluate(() => !!document.getElementById("mlive")));
  if (shot) await page.screenshot({ path: shot + "-remote-desktop.png", fullPage: true });
  ok("no page errors", errors.length === 0, errors); await ctx.close(); }
{ const { page, errors, ctx } = await open("?remote=1", 390, true);
  ok("phone: panel showing", await page.evaluate(() => !!document.getElementById("mlive")));
  if (shot) await page.screenshot({ path: shot + "-remote-phone.png", fullPage: true });
  await page.click('[data-mmode="full"]'); await page.click('[data-msub="show"]'); await page.waitForTimeout(300);
  ok("keys lead with icon + words, command in small print", await page.evaluate(() => { const b = document.querySelector('[data-mc="!brb"]'); return /⏸/.test(b.querySelector("b").textContent) && b.querySelector("small").textContent === "!brb"; }));
  if (shot) await page.evaluate(() => { document.getElementById("main").style.overflow = "visible"; document.getElementById("main").style.height = "auto"; });
  if (shot) await page.screenshot({ path: shot + "-full-show-phone.png", fullPage: true });
  await page.click('[data-mmode="panel"]');
  ok("no page errors (phone)", errors.length === 0, errors); await ctx.close(); }
{ const { page, errors, ctx } = await open("?remote=1", 390, false);
  ok("not signed in: asks to sign in", /Sign in with Twitch/.test(await page.evaluate(() => document.getElementById("main").innerText)));
  ok("no page errors (signed out)", errors.length === 0, errors); await ctx.close(); }
console.log("3. Viewers: no Mod tab, stream as before");
{ const { page, errors, ctx } = await open("", 390, false);
  ok("viewer tabs unchanged", !(await page.evaluate(() => document.getElementById("tabs").innerText)).includes("Mod"));
  ok("no page errors (viewer)", errors.length === 0, errors); await ctx.close(); }
await browser.close(); console.log(fails ? fails + " FAILED" : "all passed"); process.exit(fails ? 1 : 0);
