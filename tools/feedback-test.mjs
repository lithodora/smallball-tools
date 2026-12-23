// 📝 Feedback, end to end: the bot's /feedback route, the form on its own page, the Club Kit's panel and button, the log page.
// Every host is answered here (the pages from docs/, the bot by the real worker.js with a stand-in store), nothing real is touched.
// usage: node tools/feedback-test.mjs [kit folder] [shot-prefix]      phone edition: node tools/feedback-test.mjs --phone file.user.js [shot-prefix]      iPad edition: --ipad file.user.js [shot-prefix]
import { createRequire } from "module"; import fs from "fs"; import os from "os"; import path from "path"; import url from "url"; import assert from "assert/strict";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), args = process.argv.slice(2).filter((a) => !a.startsWith("--part=")), ipad = args[0] === "--ipad", phone = ipad || args[0] === "--phone"; if (phone) args.shift();
const kit = path.resolve(args[0] || path.join(root, "club-kit/extension")), shot = args[1] || "";
const part = (process.argv.find((a) => a.startsWith("--part=")) || "").slice(7), want = (x) => !part || part === x;   // --part=bot|kit|hints|super|games|site
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };

// ── a stand-in store that behaves like Cloudflare KV ──
const store = new Map(), KV = {
  async get(k, t) { const v = store.get(k); return v ? (t === "arrayBuffer" ? v.v.buffer.slice(v.v.byteOffset, v.v.byteOffset + v.v.byteLength) : v.v) : null; },
  async put(k, v, o) { if (o && o.metadata) assert.ok(Buffer.byteLength(JSON.stringify(o.metadata)) <= 1024, "metadata over KV's 1 KB"); store.set(k, { v, m: o && o.metadata }); },
  async delete(k) { store.delete(k); },
  async list({ prefix = "" }) { return { keys: [...store.keys()].filter((k) => k.startsWith(prefix)).sort().map((name) => ({ name, metadata: store.get(name).m })), list_complete: true }; },
};
const W = (await import(url.pathToFileURL((() => { const d = fs.mkdtempSync(path.join(os.tmpdir(), "fbw-")); fs.cpSync(path.join(root, "discord-bot"), d, { recursive: true }); fs.writeFileSync(path.join(d, "package.json"), '{"type":"module"}'); return path.join(d, "worker.js"); })()))).default;
const env = { CLANS: KV, LOGOS: KV, SHARED_SECRET: "s" }, bot = (b, ip = "1") => W.fetch(new Request("https://b.test/feedback", b ? { method: "POST", body: JSON.stringify(b), headers: { "cf-connecting-ip": ip } } : {}), env, { waitUntil() {} }), J = async (...a) => (await bot(...a)).json();
const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

if (!phone && want("bot")) {
  const good = { do: "send", ty: "bug", area: "trainer", t: "The skill board jumped when I pressed it", name: "Test Owner", from: { page: "https://smallball.club/alerts/?e=a@b.co&k=SECRET&team=5", ver: "1.0", evil: "x" }, pics: [{ k: "full", b64: PNG }] };
  ok(/owner name/.test((await J({ ...good, name: "" })).error), "bot: no name, no report");
  ok(/kind/.test((await J({ ...good, ty: "x" })).error), "bot: needs a kind");
  ok(/PNG or JPG/.test((await J({ ...good, pics: [{ b64: "data:image/png;base64," + Buffer.from("<script>alert(1)</script>-----").toString("base64") }] })).error), "bot: a file that isn't a picture is refused");
  const s = await J(good); ok(s.ok && s.tok.length === 32, "bot: a good report gets a ticket and a private token", s);
  const g = (await J({ key: "s", do: "get", id: s.id })).r; ok(!/SECRET|a@b/.test(JSON.stringify(g)) && /team=5/.test(g.from.page) && !g.from.evil && !g.tok, "bot: sign-in keys and emails are cut from the page link; the token isn't handed out", g.from);
  ok((await bot({ do: "pic", id: s.id, n: 0 })).status === 404 && (await bot({ do: "pic", id: s.id, n: 0, tok: "nope" })).status === 404, "bot: pictures need the key or the sender's token");
  const p = await bot({ do: "pic", id: s.id, n: 0, tok: s.tok }); ok(p.status === 200 && p.headers.get("content-type") === "image/png", "bot: …and open with it");
  ok((await bot({ do: "all" }, "9")).status === 403 && (await bot({ do: "set", id: s.id, st: "done", tok: s.tok }, "9")).status === 403, "bot: the log and changes need the admin key");
  await J({ key: "s", do: "set", id: s.id, st: "look", reply: "Thanks! Which man was it?" });
  let m = (await J({ do: "mine", list: [{ id: s.id, tok: s.tok }, { id: s.id, tok: "bad" }] })).list; ok(m.length === 1 && m[0].st === "look" && m[0].talk[0].w === "slip" && m[0].up > m[0].at && !("note" in m[0]), "bot: the sender sees the status and the answer, not the private note", m);
  await J({ do: "say", id: s.id, tok: s.tok, t: "Number 7" }); const all = await J({ key: "s", do: "all" }); ok(all.rows.length === 1 && all.rows[0].n === "Test Owner" && all.rows[0].w === 1, "bot: the log has the name and marks who's waiting", all.rows);
  for (let i = 0; i < 9; i++) await bot(good, "7"); await bot(good, "7"); ok((await bot(good, "7")).status === 429, "bot: 10 an hour per address");
  await J({ do: "send", ty: "idea", t: "<b>é漢字🎉</b>".repeat(300), name: "漢".repeat(60), area: "x".repeat(50), from: { ed: "漢".repeat(80) } }, "3"); ok(true, "bot: long and wide letters still fit the log's summary");
  await J({ key: "s", do: "drop", id: s.id }); ok(!(await KV.get("fb:r:" + s.id)) && ![...store.keys()].some((k) => k.includes(s.id)), "bot: delete takes the pictures too"); store.clear();
}

// ── the browser ──
const mime = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", png: "image/png" };
const css = "body{margin:0;background:#123;color:#eee;font:14px sans-serif}.stage-wrap{position:relative;width:var(--w,980px);margin:0 auto;aspect-ratio:1160/730;background:#1c9a34}canvas{width:100%;height:100%;display:block}button{background:#fff;border:3px solid red}";
let GW = "980px";
const site = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SmallBall</title><style>${css}</style></head><body><header class="top"><div class="wrap"><a class="logo" href="#/">SmallBall</a><nav id="nav" class="main"><a href="#/">Home</a><a href="#/team">Team</a><a href="#/season">Season</a><a href="#/community">Community</a></nav><div id="who"><select id="who-team"><option value="3249">Sliders</option></select><a class="who-me" href="#/my">DugoutDan</a></div></div></header><main id="view"><h1>Season standings</h1><p>private@example.com</p></main></body></html>`;
const game = () => `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title><style>${css}</style></head><body style="--w:${GW}"><header class="top" style="height:56px">SmallBall</header><div class="wrap"><div class="main"><div class="stage-col"><div class="stage-wrap"><canvas width="1160" height="730"></canvas><div id="stage-ctl"><div class="sc-grp"><button data-speed="1">1×</button></div></div></div></div></div></div><div style="height:900px">stats</div></body></html>`;
const route = async (r) => {
  const q = r.request(), u = new URL(q.url()); if (u.protocol === "chrome-extension:") return r.continue();
  if (u.host === "smallball-bot.bamafan425.workers.dev") { if (u.pathname !== "/feedback") return r.fulfill({ contentType: "application/json", body: "{}" }); const a = await W.fetch(new Request(q.url(), q.method() === "GET" ? {} : { method: q.method(), body: q.postData() || undefined, headers: { "cf-connecting-ip": "5" } }), env, { waitUntil() {} }); return r.fulfill({ status: a.status, headers: Object.fromEntries(a.headers), body: a.status === 204 ? "" : Buffer.from(await a.arrayBuffer()) }); }
  if (u.host === "smallball.club") { let f = path.join(root, "docs", u.pathname); if (u.pathname.endsWith("/")) f += "index.html"; return fs.existsSync(f) ? r.fulfill({ contentType: mime[f.split(".").pop()] || "text/plain", body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); }
  if (u.host !== "play.smallball.com") return r.abort();
  if (q.resourceType() === "document") return r.fulfill({ contentType: "text/html", body: u.pathname === "/training" ? game() : site });
  return r.fulfill({ contentType: "application/json", body: "{}" });
};
const init = (PART) => { try { for (const [k, v] of [["sbx-tour-v1", "1"], ["sbx-tnpromo-at", String(Date.now())], ["sbx-start", "sb"], ["sbx-watch-tour-v1", "1"], ["sbx-owned", "[3249]"], ["sbx-pops", JSON.stringify({ mode: "all", mute: ["xmas", "cards", "sbsn", "new", "want", "cfb", "ssty", "pgt", "tnp", "chn", "clan", "logo"], seen: {} })], ...(PART === "super" ? [["sbx-features", JSON.stringify({ supsug: true })]] : [])]) if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch (_) {} };
const quiet = "#sbx-storecard,#sbx-storebar,#sbx-storenote,#sbx-tnpromo,#sbx-grumpy{display:none!important}";
const snapTo = async (p, n) => { if (shot) await p.screenshot({ path: `${shot}-${n}.png` }); };
const drag = async (p, fr) => { const b = await (await fr.waitForSelector("#ed canvas")).boundingBox(); await p.mouse.move(b.x + b.width * .2, b.y + b.height * .2); await p.mouse.down(); await p.mouse.move(b.x + b.width * .4, b.y + b.height * .3, { steps: 4 }); await p.mouse.move(b.x + b.width * .6, b.y + b.height * .5, { steps: 4 }); await p.mouse.up(); };
const errsOf = (p) => { const e = []; p.on("pageerror", (x) => e.push(x.message)); return e; };

if (phone) {
  const br = await pw.chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--disable-site-isolation-trials", "--disable-features=IsolateOrigins,site-per-process"] }), ctx = await br.newContext({ ...pw.devices[ipad ? "iPad Pro 11 landscape" : "iPhone 13"], isMobile: !ipad }); await ctx.route("**/*", route); await ctx.addInitScript(init, part);
  const p = await ctx.newPage(), errs = errsOf(p); await p.goto("https://play.smallball.com/#/season"); await p.addScriptTag({ content: fs.readFileSync(kit, "utf8") }); await p.addStyleTag({ content: quiet }); await p.waitForTimeout(5000);
  if (ipad) { const g = await p.evaluate(() => ["sbx-set-launch", "sbx-fb-launch"].map((i) => { const e = document.getElementById(i), b = e && e.getBoundingClientRect(); return b && [b.left, b.right, b.top, b.bottom].map(Math.round); })); await snapTo(p, "ipad-0"); ok(g[0] && g[1] && g[1][0] >= g[0][1] && Math.abs(g[1][3] - g[0][3]) < 12, "iPad: 📝 button sits right beside 🧰 Club Kit", g); await p.click("#sbx-fb-launch", { timeout: 5000 }); }
  else { ok(!(await p.$("#sbx-fb-launch")), "phone: no extra floating button"); await p.evaluate(() => document.getElementById("sbx-menubtn").click()); await p.waitForTimeout(400); await p.click("#sbx-menu [data-mfb]", { timeout: 5000 }); }
  const f = await (await p.waitForSelector("#sbx-fbp iframe")).contentFrame(); await f.waitForSelector("#pick button"); await p.waitForTimeout(900); await snapTo(p, "phone-1");
  await f.click('[data-ty="idea"]'); await p.waitForTimeout(500); await snapTo(p, "phone-2"); ok((await f.$eval("#name", (e) => e.value)) === "DugoutDan", "phone: name filled in"); ok(!(await f.$("[data-snap]")), "phone: no snap button, just add a picture");
  ok(await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "phone: nothing runs off the side"); await f.click("#x"); await p.waitForTimeout(600); ok(!(await p.$("#sbx-fbp")), "phone: ✕ closes it"); ok(!errs.length, "phone: no page errors", errs); await br.close();
} else if (part !== "bot") {
  const ctx = await pw.chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "ckfb-")), { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1400, height: 860 }, args: [`--disable-extensions-except=${kit}`, `--load-extension=${kit}`, "--no-sandbox", "--auto-accept-this-tab-capture"] }); await ctx.route("**/*", route); await ctx.addInitScript(init, part);
  const p = await ctx.newPage(), errs = errsOf(p); let f, row;
  if (want("kit")) {
  await p.goto("https://play.smallball.com/#/season"); await p.addStyleTag({ content: quiet }); await p.waitForTimeout(5000); await snapTo(p, "kit-button");
  const at = await p.evaluate(() => { const a = document.getElementById("sbx-set-launch").getBoundingClientRect(), b = document.getElementById("sbx-fb-launch").getBoundingClientRect(); return { gap: b.left - a.right, dy: Math.abs((a.top + a.bottom) / 2 - (b.top + b.bottom) / 2), w: b.width }; }); ok(at.gap >= 4 && at.gap <= 14 && at.dy < 3 && at.w > 60, "kit: 📝 button sits right beside 🧰 Club Kit", at);
  await p.click("#sbx-fb-launch"); f = await (await p.waitForSelector("#sbx-fbp iframe")).contentFrame(); await f.waitForSelector("#pick button"); await p.waitForTimeout(900); await snapTo(p, "kit-panel");
  await f.click('[data-ty="bug"]'); await p.waitForTimeout(500); await snapTo(p, "kit-form"); ok((await f.$eval("#name", (e) => e.value)) === "DugoutDan", "kit: owner name filled in by itself"); ok((await f.$eval("#area .on", (e) => e.dataset.v)) === "league", "kit: the place is guessed from the page");
  await f.fill("#t", "short"); await f.click("#send"); ok(/little more/.test(await f.textContent("#err")), "form: asks for a bit more");
  await f.click("[data-snap]"); const got = await f.waitForSelector("#ed canvas", { timeout: 9000 }).then(() => true, () => false); ok(got, "kit: 📸 takes the page behind the panel", await f.textContent("#err"));
  ok(!(await p.$("#sbx-fbp.sbx-fbp-snap")), "kit: the panel comes back after the snap");
  if (!got) await f.setInputFiles("#file", { name: "a.png", mimeType: "image/png", buffer: await p.screenshot() });
  await drag(p, f); await f.click('#em [data-v="hide"]'); await drag(p, f); await snapTo(p, "kit-mark"); await f.click('[data-a="ok"]'); ok((await f.$$("#pix img")).length === 2, "form: the full screen, then the spot");
  await f.click("#magic summary"); await f.fill("#p1", "the standings table"); await f.click('#p2 [data-v="Bigger"]'); await f.fill("#p4", "read it from the couch"); const pr = await f.$eval("#pp", (e) => e.value); ok(/Change the standings table/.test(pr) && /bigger/.test(pr) && /from the couch/.test(pr), "form: the prompt writes itself", pr); await snapTo(p, "kit-prompt");
  await f.fill("#pp", "My own words"); await f.click('#p2 [data-v="Calmer"]'); ok((await f.$eval("#pp", (e) => e.value)) === "My own words", "form: …and never writes over what you typed");
  await f.fill("#t", "The standings jump when I scroll down"); await f.click("#send"); await f.waitForSelector("#done .tk"); await p.waitForTimeout(1200); await snapTo(p, "kit-done");
  row = (await J({ key: "s", do: "all" })).rows[0]; const full = (await J({ key: "s", do: "get", id: row.id })).r; ok(full.name === "DugoutDan" && full.pics.length === 2 && full.pics[0].k === "full" && /Chrome \d/.test(full.from.br) && full.from.dev === "Computer" && full.from.ver && /#\/season/.test(full.from.page), "log: name, both pictures, browser, device, kit version and page all there", full);
  await f.click('[data-d="ss"]'); await p.waitForTimeout(300); ok(await p.evaluate(() => JSON.parse(localStorage.getItem("sbx-features") || "{}").supsug === true), "🦸 one press turns Super Suggester on");
  await f.click("#x"); await p.waitForTimeout(500); ok(!(await p.$("#sbx-fbp")), "kit: ✕ closes the panel");
  // Slip answers: a gold dot, and the button opens the answer
  await J({ key: "s", do: "set", id: row.id, st: "plan", reply: "Good catch, on it." }); await p.evaluate(() => { const S = JSON.parse(localStorage.getItem("sbx-fb")); S.at = 0; localStorage.setItem("sbx-fb", JSON.stringify(S)); }); await p.goto("about:blank"); await p.goto("https://play.smallball.com/#/season"); await p.addStyleTag({ content: quiet }); await p.waitForSelector(".sbx-fb-dot", { timeout: 40000 }).then(() => ok(true, "kit: gold dot when Slip answers"), () => ok(false, "kit: gold dot when Slip answers"));
  await p.click("#sbx-fb-launch"); f = await (await p.waitForSelector("#sbx-fbp iframe")).contentFrame(); await f.waitForSelector(".say"); ok(/on it/.test(await f.textContent("#mine")), "form: 📬 Mine shows the answer"); await p.waitForTimeout(400); await snapTo(p, "kit-mine"); ok(!(await p.$(".sbx-fb-dot")), "kit: the dot goes away once read"); await p.keyboard.press("Escape"); await p.waitForTimeout(400); ok(!(await p.$("#sbx-fbp")), "kit: Esc closes the panel");
  }
  if (want("hints")) {   // 🔎 live "Check this first", the flip, and the settings snapshot
  const openIt = async () => { await p.click("#sbx-fb-launch"); f = await (await p.waitForSelector("#sbx-fbp iframe")).contentFrame(); await f.waitForSelector("#pick button"); await p.waitForTimeout(700); };
  await p.goto("https://play.smallball.com/#/season"); await p.evaluate(() => { localStorage.setItem("sbx-features", JSON.stringify({ stattrends: false, radio: false })); localStorage.setItem("sbx-sq-num", "r"); localStorage.setItem("sbx-notes-x", "my private note"); }); await p.goto("about:blank"); await p.goto("https://play.smallball.com/#/season"); await p.addStyleTag({ content: quiet }); await p.waitForTimeout(5000);
  await openIt(); await snapTo(p, "hint-pick"); await f.click('[data-ty="bug"]'); await f.type("#t", "The standings jump around"); await p.waitForTimeout(600); ok(await f.$eval("#hint", (e) => e.hidden), "hints: quiet when nothing matches");
  await f.fill("#t", "The stat trends are gone from my club page"); await f.waitForSelector(".hint", { timeout: 4000 }).catch(() => {}); const h = await f.textContent("#hint"); ok(/Check this first/.test(h) && /Stat trends/.test(h) && /switch is off/.test(h), "hints: says the switch is off, while typing", h); await p.waitForTimeout(400); await snapTo(p, "hint-live");
  await Promise.all([p.waitForNavigation({ timeout: 9000 }).catch(() => {}), f.click("[data-fix]")]); await p.addStyleTag({ content: quiet }); await p.waitForSelector("#sbx-fb-line", { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(700);
  ok(await p.evaluate(() => { const F = JSON.parse(localStorage.getItem("sbx-features")); return !("stattrends" in F) && F.radio === false; }), "hints: Turn it on flips that switch and no other"); ok(/Switched on: .*Stat trends/.test(await p.textContent("#sbx-fb-line").catch(() => "")), "hints: …and asks if that fixed it"); await snapTo(p, "hint-back");
  await p.click("#sbx-fb-line .sbx-lite-go"); f = await (await p.waitForSelector("#sbx-fbp iframe")).contentFrame(); await f.waitForSelector("#f:not([hidden])"); await p.waitForTimeout(600); ok(/stat trends are gone/.test(await f.$eval("#t", (e) => e.value)) && await f.$eval("#hint", (e) => e.hidden), "hints: Still broken brings back what they typed, without the same tip");
  await f.click(".auto summary"); const auto = await f.textContent("#autol"); ok(/Kit settings/.test(auto) && /Radio/.test(auto) && /sq-num r/.test(auto) && !/private note/.test(auto), "hints: the sender sees the settings that go along, never a note", auto); await f.$eval(".auto", (e) => e.scrollIntoView({ block: "center" })); await p.waitForTimeout(300); await snapTo(p, "hint-settings");
  await f.click("#send"); await f.waitForSelector("#done .tk"); let hr = (await J({ key: "s", do: "all" })).rows[0]; hr = (await J({ key: "s", do: "get", id: hr.id })).r; ok(hr.hints.length === 1 && hr.hints[0].did === "tried" && /Radio/.test(hr.from.sw) && !/Stat trends/.test(hr.from.sw), "log: the settings, and that they tried the tip", [hr.hints, hr.from.sw]);
  await f.click('[data-d="again"]'); await f.click('[data-ty="close"]'); await f.click('#quick [data-v^="👍"]'); ok(/Good direction, but/.test(await f.$eval("#t", (e) => e.placeholder)), "form: 🎯 So close starts the sentence for you"); await p.waitForTimeout(400); await snapTo(p, "close"); await f.fill("#t", "I miss the radio, where did it go"); await f.waitForSelector(".hint"); await f.click("#send"); await f.waitForSelector("#done .tk");
  hr = (await J({ key: "s", do: "all" })).rows.find((x) => x.ty === "close"); hr = (await J({ key: "s", do: "get", id: hr.id })).r; ok(/Good direction, but/.test(hr.often) && hr.hints[0].did === "shown", "log: So close, with what they picked", hr);
  const a = await ctx.newPage(); await a.goto("https://smallball.club/feedback/admin/"); await a.fill("#k", "s"); await a.click("#go"); await a.click('#ty [data-v="close"]'); await a.click(".it"); await a.waitForSelector("[data-ans]"); await a.click("[data-ans]"); ok(/Radio.*switch is off/.test(await a.$eval("#rep", (e) => e.value)), "log: one press writes the answer for Slip"); await a.waitForTimeout(300); await snapTo(a, "hint-log"); await a.close();
  }
  if (want("super")) {
  await p.goto("about:blank"); await p.goto("https://play.smallball.com/#/season"); await p.evaluate(() => { const F = JSON.parse(localStorage.getItem("sbx-features") || "{}"); F.supsug = true; localStorage.setItem("sbx-features", JSON.stringify(F)); }); await p.reload(); await p.addStyleTag({ content: quiet });
  await p.waitForSelector("#sbx-line", { timeout: 60000 }).catch(() => {}); const ss = await p.$eval("#sbx-line", (e) => e.textContent).catch(() => ""); ok(/Super Suggester/.test(ss), "🦸 a question pops up for a Super Suggester", ss); await p.waitForTimeout(700); await snapTo(p, "kit-super");
  if (ss) { await p.click("#sbx-line .sbx-lite-go"); f = await (await p.waitForSelector("#sbx-fbp iframe")).contentFrame(); await f.waitForSelector("#f:not([hidden])"); ok((await f.textContent("#tq")).length > 15, "🦸 …and Answer opens the form on that question"); }
  }
  if (want("games")) {
  // games: never on the field
  for (const w of ["980px", "100%"]) { GW = w; await p.goto("about:blank"); await p.goto("https://play.smallball.com/training?watch=123"); await p.waitForTimeout(4500); for (const y of [0, 200, 500]) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(300); const o = await p.evaluate(() => { const b = document.getElementById("sbx-fb-launch"), F = document.querySelector(".stage-wrap").getBoundingClientRect(); if (!b || !b.getClientRects().length) return { hid: 1 }; const r = b.getBoundingClientRect(); return { over: r.left < F.right && r.right > F.left && r.top < F.bottom && r.bottom > F.top }; }); ok(!o.over, `game (${w}, scrolled ${y}): 📝 is off the field${o.hid ? " (tucked away)" : ""}`, o); } }
  }
  ok(!errs.length, "kit: no page errors", errs);
  if (want("site")) {
  // the website: its own page, the edge tab, and Slip's log
  if (!row) { const x = await J({ do: "send", ty: "bug", area: "league", t: "The standings jump when I scroll", name: "DugoutDan", from: { dev: "Computer" }, pics: [{ k: "full", b64: PNG }] }); row = { id: x.id }; }
  const s = await ctx.newPage(), e2 = errsOf(s); await s.goto("https://smallball.club/hottakes/"); await s.waitForSelector("#sbc-fb-tab"); await snapTo(s, "site-tab"); await s.click("#sbc-fb-tab"); const sf = await (await s.waitForSelector("#sbc-fb iframe")).contentFrame(); await sf.click('[data-ty="old"]'); ok((await sf.$eval("#area .on", (e) => e.dataset.v)) === "sbsn", "site: the edge tab opens the panel and knows the page"); await sf.click("#x");
  await s.goto("https://smallball.club/feedback/"); await s.waitForTimeout(600); await snapTo(s, "site-page"); ok(!(await s.$("#sbc-fb-tab")), "site: no tab on the form's own page"); await s.click('[data-ty="idea"]'); await s.fill("#t", "Make the menu bigger please"); await s.click("#send"); ok(/owner name/.test(await s.textContent("#err")), "site: name is required"); await s.fill("#name", "Someone Else"); await s.click("#send"); await s.waitForSelector("#done .tk");
  await s.goto("https://smallball.club/feedback/admin/"); await s.fill("#k", "s"); await s.click("#go"); await s.waitForSelector(".it"); await s.click('.it[data-id="' + row.id + '"]'); await s.waitForSelector("#one img[src^=blob]"); await s.waitForTimeout(400); await snapTo(s, "log"); ok(/DugoutDan/.test(await s.textContent("#one")), "log: opens with the name and pictures");
  await s.click('#sets [data-v="done"]'); await s.waitForTimeout(400); ok((await J({ key: "s", do: "get", id: row.id })).r.st === "done", "log: status buttons save"); await s.click('#ty [data-v="all"]'); ok((await s.$$(".it")).length === 2, "log: the whole log lists every report"); await s.click("#tpb"); await s.fill("#tx", "trainer: How do the tap zones feel?"); await s.click("#ts"); await s.waitForTimeout(300); ok((await J()).topics[0].area === "trainer", "log: Super Suggester questions save"); ok(!e2.length, "site: no page errors", e2);
  }
  await ctx.close();
}
console.log(fail ? `${fail} FAILED` : "all ok"); process.exit(fail ? 1 : 0);
