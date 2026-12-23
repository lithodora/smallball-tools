// 🃏 The Party tab beside the Community Channel's game (Club Kit), on stand-in SmallBall pages with made-up packs, with the
// clock before, during and after the party. usage: node tools/channel-party-test.mjs [extension folder] [phone .user.js | none]   (SHOTS=<folder> saves pictures)
import { createRequire } from "module"; import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const require = createRequire(import.meta.url); let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
const { chromium, devices } = pw, root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), ext = path.resolve(process.argv[2] || path.join(root, "club-kit/extension")), phone = process.argv[3] || path.join(root, "club-kit/phone/SmallBall-Club-Kit.user.js");
let fail = 0; const ok = (c, m) => { console.log((c ? "  ok   " : "  FAIL ") + m); if (!c) fail++; }, SH = process.env.SHOTS;
const exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((p) => fs.existsSync(p));
const css = "<style>body{margin:0;background:#123;font:16px serif}button{background:#fff;color:#111;border:2px solid #333;padding:10px}a{color:#00f}.stage-wrap{position:relative;width:100%;max-width:1100px;aspect-ratio:1160/730;background:#264}</style>";
const HOME = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SmallBall</title>${css}</head><body><div id="app"><header class="top"><nav id="nav"><a href="#/">Home</a></nav></header><main id="view">stand-in page</main></div></body></html>`;
const GAME = HOME.replace(/<main.*<\/main>/, '<div class="stage-col"><div class="stage-wrap"><canvas></canvas></div></div><div style="height:700px"></div>');
const MIME = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };
async function wire(p, when) {
  await p.route("**/*", (r) => { const q = r.request(), u = new URL(q.url()), J = (json) => r.fulfill({ json, headers: { "access-control-allow-origin": "*" } });
    if (u.host === "smallball.club") { let f = path.join(root, "docs", decodeURIComponent(u.pathname)); if (f.endsWith("/")) f += "index.html"; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: "" });
      let b = fs.readFileSync(f); if (u.pathname === "/cards/party/live/") b = String(b).replace('new URLSearchParams(location.search).has("demo")', "true"); return r.fulfill({ contentType: MIME[path.extname(f)] || "application/octet-stream", body: b, headers: { "access-control-allow-origin": "*" } }); }
    if (u.pathname === "/cards/party") return J({ ok: true, on: when === "during", at: 1, end: Date.parse("2027-01-02T05:00:00Z") });   // ▶ Start: pressed only in "during"
    if (u.host === "play.smallball.com") { if (q.resourceType() === "document") return r.fulfill({ contentType: "text/html", body: /training/.test(u.pathname) ? GAME : HOME }); if (/\/games\/all/.test(u.pathname)) return J({ rows: [] }); return J({}); }
    return r.abort(); });
}
const prep = (p, pick) => p.evaluate((pick) => { if (!localStorage.getItem("t")) { localStorage.setItem("t", "1"); ["sbx-tour-v1", "sbx-xmas-2026", "sbx-chan-chat-v2"].forEach((k) => localStorage.setItem(k, "1")); localStorage.setItem("sbx-seen-version", "99.0.0"); localStorage.setItem("sbx-store-move", JSON.stringify({ snooze: Date.now() + 864e8 })); localStorage.setItem("sbx-features", JSON.stringify({ wnpop: false, tnpromo: false, cfbpop: false, chnudge: false, xmas: false })); if (pick) localStorage.setItem("sbx-chan-chat", pick); } }, pick);
const look = (p) => p.evaluate(() => { const c = document.querySelector("#sbx-chpage .ch-c"), t = c.querySelector('[data-cm="pt"]'), f = c.querySelector("[data-pty]"), r = f.getBoundingClientRect(), w = document.querySelector(".stage-wrap"); return { tab: t.offsetWidth > 0, tw: c.querySelector('[data-cm="tw"]').offsetWidth > 0, on: t.classList.contains("on"), src: f.getAttribute("src"), h: r.height, w: r.width, own: !c.querySelector(".ch-own").hidden, side: document.documentElement.scrollWidth <= innerWidth + 1, clear: !w || r.top >= w.getBoundingClientRect().bottom - 1, fit: [...c.querySelectorAll(".ch-ch button")].filter((b) => b.offsetWidth).every((b) => b.scrollWidth <= b.clientWidth + 1) }; });
async function one(name, mobile, when, at, pick) {
  // the extension runs in its own world, where the page's clock can't be moved: move the party's dates instead
  let X = ext; if (!mobile) { X = fs.mkdtempSync(path.join(os.tmpdir(), "chx-")); fs.cpSync(ext, X, { recursive: true }); const k = path.join(X, "kit.js"), sh = Date.now() - Date.parse(at), src = fs.readFileSync(k, "utf8"), out = src.replace(/(CH_PTY_(?:ON|END) = )(Date\.UTC\([^)]*\))/g, `$1$2 + (${sh})`); if (out === src) throw new Error("no party dates in kit.js"); fs.writeFileSync(k, out); }
  const errs = [], opt = mobile ? { ...devices["iPhone 13"] } : { viewport: { width: 1400, height: 900 } }; let br = null, cx;
  if (mobile) { br = await chromium.launch({ executablePath: exe, headless: true, args: ["--no-sandbox", "--disable-site-isolation-trials", "--disable-features=IsolateOrigins,site-per-process"] }); cx = await br.newContext(opt); }
  else cx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "chp-")), { executablePath: exe, headless: true, ...opt, args: ["--no-sandbox", `--disable-extensions-except=${X}`, `--load-extension=${X}`, "--headless=new"] });
  const n = name + ", " + when + ": ", p = await cx.newPage(); await wire(p, when); p.on("pageerror", (e) => errs.push(e.message)); if (mobile) await p.clock.install({ time: new Date(at) });
  const u = "https://play.smallball.com" + (mobile ? "/training?watch=777&sbch=1" : "/#/sbsn"); await p.goto(u); await prep(p, pick); await p.reload(); if (mobile) await p.addScriptTag({ content: fs.readFileSync(phone, "utf8") });
  await p.waitForSelector("#sbx-chpage .ch-c", { timeout: 20000 }); await p.waitForTimeout(1500); let s = await look(p); const shot = async (x) => { if (SH) await p.screenshot({ path: `${SH}/chp-${mobile ? "phone" : "computer"}-${x}.png` }); };
  if (when === "after") ok(!s.tab && !s.on && s.own && !s.src, n + "no Party tab, chat is back even if Party was the last pick");
  else {
    ok(s.tab && !s.tw && s.fit && s.side, n + "the Party tab is there and every tab fits");
    if (when === "before") { ok(!s.on && s.own && !s.src, n + "chat still comes first and nothing extra loads"); await p.click('#sbx-chpage [data-cm="pt"]'); await p.waitForTimeout(300); s = await look(p); }
    ok(s.on && !s.own && s.h > 230 && s.clear, n + `Party is open beside the game, not on it (${Math.round(s.w)}x${Math.round(s.h)})`);
    const f = p.frameLocator("#sbx-chpage [data-pty]"); await f.locator(".pt-one h2").waitFor({ timeout: 15000 }); ok(/Sample/.test(await f.locator(".pt-one h2").textContent()), n + "the newest pack shows"); await p.waitForTimeout(1200); await shot(when);
    await p.click('#sbx-chpage [data-cm="ch"]'); await p.waitForTimeout(300); s = await look(p); ok(s.own && !s.on && !s.src, n + "Channel chat is one tap away and Party stops loading");
    await p.reload(); if (mobile) await p.addScriptTag({ content: fs.readFileSync(phone, "utf8") }); await p.waitForSelector("#sbx-chpage .ch-c", { timeout: 20000 }); await p.waitForTimeout(1000); s = await look(p); ok(!s.on && s.own, n + "my own pick stays after a reload");
  }
  ok(!errs.length, n + "no page errors " + errs.join(" | ").slice(0, 200)); await cx.close(); if (br) await br.close(); if (X !== ext) fs.rmSync(X, { recursive: true, force: true });
}
const W = [["before", "2026-12-23T20:00:00Z", ""], ["during", "2026-12-25T02:00:00Z", "gm"], ["after", "2027-01-02T06:00:00Z", "pt"]], run = (...a) => one(...a).catch((e) => ok(false, a[0] + ", " + a[2] + ": " + String(e.message).split("\n")[0]));
await Promise.all([(async () => { for (const w of W) await run("computer", false, ...w); })(), process.argv[3] === "none" ? 0 : (async () => { for (const w of W) await run("phone", true, ...w); })()]);
console.log(fail ? fail + " FAILED" : "all ok"); process.exit(fail ? 1 : 0);
