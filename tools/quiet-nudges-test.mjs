// 🤫 Quiet nudges check: people who already use a feature don't get nudged about it, and SmallBall Tonight's reminder is one
// light line. 📍 And every nudge comes in at the same spot: the bottom-left corner, off the field during a game. Every case runs in its own browser profile on a stand-in SmallBall page (nothing real is touched).
// usage: node tools/quiet-nudges-test.mjs [shot folder] [extension folder] [case name]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.resolve(process.argv[3] || path.join(root, "club-kit/extension")), shots = process.argv[2] || "", only = process.argv[4];
const PHONE = fs.readFileSync(path.join(root, "club-kit/phone/SmallBall-Club-Kit.user.js"), "utf8"), noLogo = !fs.readFileSync(path.join(ext, "kit.js"), "utf8").includes("function logoNudge");
let fail = 0; const now = Date.now(), H = 36e5;
const HOME = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SmallBall</title><style>button{background:#c00;color:#fff;padding:20px;border-radius:0}b{color:green;font-size:22px}a{color:red}</style></head><body style="background:#e5e7eb"><header class="top"><nav id="nav"><a href="#/">Home</a></nav><select id="who-team"><option value="101">[ZZZ] Aces</option></select></header><main><h1>SmallBall</h1><div class="gp"><div class="gp-acts"><button>Play</button></div></div></main></body></html>`;
const GAME = (w) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SmallBall</title><style>body{margin:0;background:#123;color:#eee}.stage-col{width:${w};margin:0 auto}.stage-wrap{position:relative;aspect-ratio:1160/730;background:#1c9a34}canvas{width:100%;height:100%;display:block}</style></head><body><header class="top" style="height:56px"><select id="who-team"><option value="101">[ZZZ] Aces</option></select></header><div class="wrap"><div class="main"><div class="stage-col"><div class="stage-wrap"><canvas width="1160" height="730"></canvas><div id="stage-ctl"></div></div></div></div></div><div style="height:1200px">stats</div></body></html>`;
async function run(name, o, fn) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckqn-")), errs = [];
  const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: o.vp || (o.phone ? { width: 390, height: 800 } : { width: 1400, height: 900 }), isMobile: !!o.phone, hasTouch: !!o.phone, args: o.phone ? ["--no-sandbox"] : [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
  const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + name + ": " + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
  await ctx.route("**/*", async (r) => {
    const q = r.request(), u = q.url(), J = (j) => r.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(j) });
    if (u.startsWith("chrome-extension://")) return r.continue();
    const m = u.match(/tonight\/promo\/([\w.-]+)$/); if (m) { const f = path.join(root, "docs/tonight/promo", m[1]); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort(); }
    if (/img\/santa-small\.svg$/.test(u)) return r.fulfill({ path: path.join(root, "docs/cards/img/santa-small.svg"), contentType: "image/svg+xml" });
    if (/vault\/log\.json/.test(u)) return J({ log: [{ id: "1", label: "Deluxe Trainer", owner: "RGB", at: Date.UTC(2026, 11, 24) }] });
    if (/\/room\?peek/.test(u)) return J({ n: 3, driver: o.driver ? { name: "Oaf" } : null });
    if (/workers\.dev\/channel/.test(u)) return J({ pick: { id: 5, away: "Mudcats", home: "Aces", live: 1, until: Date.now() + 40 * 60000 } });
    if (/workers\.dev\/live$/.test(u)) return J(o.live ? { live: true, id: o.live(), title: "Test show" } : { live: false });
    if (/clans\/index\.json/.test(u)) return J({ zzz: { slug: "zzz", tag: "ZZZ", status: "open" } });
    if (/hill\/board\.json/.test(u) && o.board) return J(o.board);
    if (/play\.smallball\.com\/teams\/101\/profile/.test(u)) return J({ owner_id: 7, owner_nick: "Tester" });
    if (/play\.smallball\.com\/owners\/7/.test(u)) return J({ nick: "Tester", clubs: [{ team_id: 101, name: "[ZZZ] Aces" }] });
    if (u.startsWith("https://play.smallball.com")) return q.resourceType() === "document" ? r.fulfill({ contentType: "text/html", body: /watch=/.test(u) ? GAME(o.w || "980px") : HOME }) : J({});
    return r.abort();
  });
  try {
    const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
    const go = async (h = "/") => { await p.goto("about:blank"); await p.goto("https://play.smallball.com" + h); if (o.phone) await p.addScriptTag({ content: PHONE }); };
    await p.goto("https://play.smallball.com/"); await p.waitForTimeout(300);
    await p.evaluate(([ls, mute]) => { localStorage.clear(); const L = { "sbx-tour-v1": "1", "sbx-xmas-2026": "1", "sbx-grumpy-ad": "1", "sbx-cards-tease": "1", "sbx-cards-party": "1", "sbx-dt-sale": "1", "sbx-seen-version": "9.9.9", "sbx-store-move": JSON.stringify({ never: true }), "sbx-pops": JSON.stringify({ mute }), ...ls }; for (const k in L) localStorage.setItem(k, L[k]); },
      [o.ls || {}, ["new", "tnp", "sbsn", "chn", "want", "chban", "ssty", "pgt", "cfb", "clan", "logo", "sky", "xmas", "cards", "dtsale", "bb"].filter((k) => !o.nomute && k !== o.kind)]);
    const get = (id) => p.evaluate((id) => { const e = document.getElementById(id); if (!e) return null; return { lite: e.classList.contains("sbx-lite"), vid: !!e.querySelector("video"), txt: e.textContent, r: e.getBoundingClientRect().toJSON() }; }, id);
    const wait = async (id, ms) => { for (const e = Date.now() + ms; Date.now() < e; ) { const g = await get(id); if (g) { await p.waitForTimeout(800); return get(id); } await p.waitForTimeout(150); } return null; };
    const shot = async (n) => { if (shots) await p.screenshot({ path: path.join(shots, n + ".png") }); };
    await go(o.at); await fn({ p, go, get, wait, shot, ok, phone: o.phone });
    ok(!errs.length, "no page errors", errs);
  } catch (e) { ok(false, String(e.stack).slice(0, 400)); }
  await ctx.close(); fs.rmSync(prof, { recursive: true, force: true });
}
const seen = { "sbx-tnpromo": "open-2026-12b", "sbx-tnpromo-at": String(now - 9 * 24 * H) }, used = (k, d = 1) => ({ "sbx-used": JSON.stringify({ [k]: now - d * 24 * H }) });
const light = async ({ p, go, get, wait, shot, ok }, nm) => {
  const c = await wait("sbx-tnpromo", 12000); await shot(nm);
  ok(c && c.lite && !c.vid && /SmallBall Tonight/.test(c.txt), "one light line, no video", c);
  ok(c && c.r.height < 90 && c.r.width <= 332 && c.r.left >= 0 && c.r.bottom <= p.viewportSize().height, "small and on screen", c && c.r);
  await p.mouse.move(700, 100); await p.waitForTimeout(8800); ok(!(await get("sbx-tnpromo")), "slides away by itself");
  await go(); ok(!(await wait("sbx-tnpromo", 7000)), "not again the same day");
};
const no = (id, ms, what) => async ({ wait, ok }) => ok(!(await wait(id, ms)), what), yes = (id, ms, what, f) => async ({ wait, ok, shot }) => { const c = await wait(id, ms); await shot(what.replace(/\W+/g, "-")); ok(c && (!f || f(c)), what, c); };
// 📍 the spot: left 14 / just above the Club Kit button (phone: left 10, above the bottom bar)
const atSpot = (r, phone, vp) => r && Math.abs(r.left - (phone ? 10 : 14)) <= 4 && Math.abs(vp.height - r.bottom - (phone ? 118 : 64)) <= 8;
const spot = (id, ms, what) => async ({ p, wait, ok, shot, phone }) => { const c = await wait(id, ms); await p.waitForTimeout(400); const r = c && (await p.evaluate((id) => document.getElementById(id)?.getBoundingClientRect().toJSON(), id)); await shot("spot-" + what.replace(/\W+/g, "-") + (phone ? "-phone" : "")); ok(atSpot(r, phone, { height: await p.evaluate(() => innerHeight) }), what + ": in the one spot", r); };
// a big window that used to open by itself: first a line in the spot, its button opens the window
const line = (what, txt, win) => async (t) => { const { p, get, ok } = t; await spot("sbx-line", 20000, what)(t); const c = await get("sbx-line"); ok(c && c.lite && txt.test(c.txt) && !(await p.$(win)), what + ": one line, no window yet", c); ok(await p.$("#sbx-line .sbx-pmute"), what + ": has the 🔕 link"); await p.click("#sbx-line .sbx-lite-go"); await p.waitForTimeout(600); ok((await p.$(win)) && !(await get("sbx-line")), what + ": its button opens the window"); };
// stand-in cards with the kit's own ids, on a game page
const put = (p, id, w, h) => p.evaluate(([id, w, h]) => { const d = document.createElement("div"); d.id = id; d.style.cssText = `width:${w}px;height:${h}px;background:#facc15;position:fixed;z-index:2147483400`; document.body.appendChild(d); }, [id, w, h]);
const field = (p, id) => p.evaluate((id) => { const e = document.getElementById(id), r = e.getBoundingClientRect(), F = document.querySelector(".stage-wrap").getBoundingClientRect(), pw = Math.min(F.width, F.height * 4 / 3), L = F.left + (F.width - pw) / 2, on = r.left < L + pw - 4 && r.right > L + 4 && r.top < F.bottom && r.bottom > F.top; return { vis: getComputedStyle(e).visibility !== "hidden", on, stands: r.top >= F.top && r.bottom <= F.top + F.height * .2 + 6, r: [r.left, r.top, r.width, r.height].map(Math.round), F: [L, F.top, pw, F.height].map(Math.round) }; }, id);
const game = async ({ p, shot, ok }, nm) => {
  await p.waitForTimeout(5000);
  for (const [id, w, h] of [["sbx-clip-nudge", 330, 110], ["sbx-sbsn-pop", 310, 130], ["sbx-chnudge", 330, 190]]) {
    await put(p, id, w, h); await p.waitForTimeout(250); await shot(nm + "-" + id);
    for (const y of [0, 200, 500]) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(250); const f = await field(p, id); ok(!f.vis || !f.on || f.stands, `${id} never on the players (scrolled ${y})${f.vis ? "" : " · waits"}`, f); }
    await p.evaluate((id) => { document.getElementById(id).remove(); scrollTo(0, 0); }, id);
  }
};
let show = "s1"; const LOGO = { "sbx-shared-logos": JSON.stringify({ at: now, logos: { 101: 5 } }) }, two = `<option value="102">Bees</option>`;
const board = (items) => ({ updated: new Date().toISOString(), ladder: [{ rank: 1, name: "Tester", club: "Aces", clubId: "101", stars: 8 }], ace: null, wallet: [{ name: "Tester", bank: 5000, items: [] }], items: { holders: items ? [{ name: "Tester", items: [{ k: "knuckles", n: 1 }] }] : [] }, charges: [], matches: [], results: [] });
const cases = [
  ["tonight-seen", { kind: "tnp", ls: seen }, (t) => light(t, "tonight-light")],
  ["tonight-phone", { kind: "tnp", ls: seen, phone: 1 }, (t) => light(t, "tonight-light-phone")],
  ["tonight-new", { kind: "tnp" }, yes("sbx-tnpromo", 12000, "a new player gets the video once", (c) => c.vid)],
  ["tonight-clipper", { kind: "tnp", ls: used("tnp") }, yes("sbx-tnpromo", 12000, "someone who sends clips never gets the video", (c) => c.lite && !c.vid)],
  ["tonight-open", { kind: "tnp", ls: seen }, async ({ p, wait, get, ok }) => { await wait("sbx-tnpromo", 12000); await p.click("#sbx-tnpromo .sbx-lite-go"); await p.waitForTimeout(400); const c = await get("sbx-tnpromo"); ok(c && c.vid, "▶ Open plays the open", c); }],
  ["channel-new-driver", { kind: "chn", driver: 1 }, yes("sbx-chnudge", 25000, "new to the channel: the full card", (c) => !c.lite && /Hop on/.test(c.txt))],
  ["channel-used-driver", { kind: "chn", driver: 1, ls: used("chn") }, async ({ p, wait, shot, ok }) => { const c = await wait("sbx-chnudge", 25000); await shot("channel-light"); ok(c && c.lite && /Oaf is driving the bus/.test(c.txt) && /Mudcats/.test(c.txt), "regular: one light line", c); await p.click("#sbx-chnudge .sbx-lite-go"); ok(/#\/sbsn/.test(p.url()), "Hop on opens the channel", p.url()); }],
  ["channel-new", { kind: "chn" }, yes("sbx-chnudge", 25000, "new to the channel: the invite", (c) => /Take the wheel/.test(c.txt))],
  ["channel-used", { kind: "chn", ls: used("chn") }, no("sbx-chnudge", 22000, "regular: no invite")],
  ["spot-news", { kind: "new", ls: { "sbx-seen-version": "1.0.0", ...seen, "sbx-tnpromo-toss": String(now), "sbx-alw-v1": '{"done":"yes"}' } }, line("What's new", /What's new/, "#sbx-modal .box")],
  ["spot-news-phone", { kind: "new", phone: 1, ls: { "sbx-seen-version": "1.0.0", ...seen, "sbx-tnpromo-toss": String(now), "sbx-alw-v1": '{"done":"yes"}' } }, line("What's new", /What's new/, "#sbx-modal .box")],
  ["spot-xmas", { kind: "xmas", ls: { ...seen, "sbx-xmas-2026": "" } }, line("Christmas note", /Christmas/, "#sbx-modal .box")],
  ["spot-cards", { kind: "cards", ls: { "sbx-cards-tease": "", "sbx-cards-party": "" } }, line("cards party", /party/, "#sbx-modal .box")],
  ...(now < Date.UTC(2026, 11, 24, 23, 10) ? ["", "-phone"].map((x) => ["sale" + x, { kind: "dtsale", phone: x ? 1 : 0, ls: { "sbx-dt-sale": "" } }, async (t) => {
    const { p, ok } = t, c = await t.wait("sbx-dtgive", 20000); await p.waitForTimeout(1500); await t.shot("sale" + x); const V = p.viewportSize();
    ok(c && /\$10/.test(c.txt) && /1552/.test(c.txt) && c.r.width >= V.width - 20 && c.r.height >= V.height - 2, "Season of Giving fills the screen", c);
    ok(await p.$("#sbx-dtgive .sbx-pmute"), "has the 🔕 link"); await p.keyboard.press("Escape"); await p.waitForTimeout(300); ok(!(await t.get("sbx-dtgive")), "Esc closes it"); await t.go(); ok(!(await t.wait("sbx-dtgive", 12000)), "once only"); }]) : []),
  ...(now < Date.UTC(2026, 11, 24, 23, 10) ? [["sale-game", { kind: "dtsale", at: "/training?watch=5", ls: { "sbx-dt-sale": "" } }, no("sbx-dtgive", 15000, "never over a game")], ["sale-grumpy", { kind: "dtsale", ls: { "sbx-dt-sale": "", "sbx-pops": '{"mute":["dtsale"]}' } }, no("sbx-dtgive", 15000, "muted: stays away")]] : []),
  ["spot-sky", { kind: "sky", ls: { "sbx-sky-ask": JSON.stringify([{ pid: 9, n: "Al Ace", pos: "SS", st: 6, cn: "Aces", tix: "rookie", hat: 1, uni: 1, skin: 1 }]) } }, line("sky", /Al Ace/, "#sbx-modal .box")],
  ...(now < Date.UTC(2026, 11, 24) ? [["spot-stars", { kind: "ssty" }, line("star vote", /Star Style/, "#sbx-modal .box")]] : []),
  ["spot-tonight", { kind: "tnp" }, spot("sbx-tnpromo", 12000, "Tonight video")], ["spot-tonight-phone", { kind: "tnp", phone: 1 }, spot("sbx-tnpromo", 12000, "Tonight video")],
  ["spot-channel", { kind: "chn", driver: 1 }, spot("sbx-chnudge", 25000, "Community Channel")],
  ["spot-live", { kind: "sbsn", live: () => "s9" }, spot("sbx-sbsn-pop", 9000, "SBSN is live")], ["spot-clan", { kind: "clan" }, spot("sbx-clancard", 9000, "clan card")],
  ["spot-grumpy", { kind: "grumpy", ls: { "sbx-grumpy-ad": "", ...seen, "sbx-tnpromo-toss": String(now), "sbx-clan": JSON.stringify({ slug: "xst", tag: "XsT", at: now }), ...LOGO, "sbx-star-voted": "simple" }, nomute: 1 }, spot("sbx-grumpy", 45000, "Grumpy ad")],
  ["spot-stack", { kind: "x" }, async ({ p, shot, ok }) => { await p.waitForTimeout(4000); const box = (id) => p.evaluate((id) => document.getElementById(id).getBoundingClientRect().toJSON(), id); for (const id of ["sbx-boxtoast", "sbx-chnudge", "sbx-toasts"]) await put(p, id, 330, 90); await p.waitForTimeout(300); const [a, b, c] = [await box("sbx-boxtoast"), await box("sbx-chnudge"), await box("sbx-toasts")]; await shot("spot-stack"); ok(atSpot(a, 0, p.viewportSize()) && b.bottom <= a.top - 8 && c.bottom <= b.top - 8 && a.left === b.left && b.left === c.left, "two or more at once stack, never on top of each other", [a, b, c]); await p.evaluate(() => document.getElementById("sbx-boxtoast").remove()); await p.waitForTimeout(300); ok(atSpot(await box("sbx-chnudge"), 0, p.viewportSize()), "the next one drops into the spot"); }],
  ["game-room", { kind: "x", at: "/training?watch=5", vp: { width: 1600, height: 900 }, w: "980px" }, (t) => game(t, "game-room")],
  ["game-full", { kind: "x", at: "/training?watch=5", vp: { width: 1366, height: 700 }, w: "100%" }, (t) => game(t, "game-full")],
  ["game-ipad", { kind: "x", at: "/training?watch=5", vp: { width: 1024, height: 768 }, w: "100%" }, (t) => game(t, "game-ipad")],
  ["game-phone", { kind: "x", at: "/training?watch=5", phone: 1, w: "100%" }, (t) => game(t, "game-phone")],
  ["game-phone-side", { kind: "x", at: "/training?watch=5", phone: 1, vp: { width: 780, height: 360 }, w: "100%" }, (t) => game(t, "game-phone-side")],
  ["channel-old-use", { kind: "chn", ls: { "sbx-ch-snd": "1" } }, no("sbx-chnudge", 22000, "used it before this version: no invite")],
  ["channel-lapsed", { kind: "chn", ls: used("chn", 60) }, yes("sbx-chnudge", 25000, "not used for 60 days: the invite is back")],
  ["channel-count", { kind: "x", at: "/#/sbsn" }, async ({ p, ok }) => { const U = () => p.evaluate(() => JSON.parse(localStorage.getItem("sbx-used") || "{}").chn || 0); await p.waitForTimeout(12000); const a = await U(); await p.waitForTimeout(26000); ok(!a && (await U()) > 0, "half a minute on the channel counts as using it", [a, await U()]); }],
  ["banner-new", { kind: "chban", at: "/#/games" }, yes("sbx-chban", 9000, "Games page banner for new people")],
  ["banner-used", { kind: "chban", at: "/#/games", ls: used("chn") }, no("sbx-chban", 9000, "no banner for regulars")],
  ["live", { kind: "sbsn", live: () => show }, async ({ p, go, wait, ok }) => {
    const clr = () => p.evaluate(() => localStorage.removeItem("sbx-sbsn-nudge-at"));
    ok(await wait("sbx-sbsn-pop", 9000), "slides out when a show starts"); await clr(); await go(); ok(await wait("sbx-sbsn-pop", 9000), "not opened yet: may remind again");
    await p.evaluate(() => { const a = document.querySelector("#sbx-sbsn-pop .sp-go"); a.addEventListener("click", (e) => e.preventDefault()); a.click(); }); await clr(); await go(); ok(!(await wait("sbx-sbsn-pop", 8000)), "opened: quiet for the rest of that show");
    show = "s2"; await go(); ok(await wait("sbx-sbsn-pop", 9000), "the next show may remind again"); }],
  ["clan-none", { kind: "clan" }, yes("sbx-clancard", 9000, "not in a clan: the clan card")],
  ["clan-in", { kind: "clan", ls: { "sbx-clan": JSON.stringify({ slug: "xst", tag: "XsT", at: now }) } }, no("sbx-clancard", 9000, "already in a clan: no card")],
  ["hill-empty", { kind: "bb", at: "/#/hill", board: board(0) }, async ({ p, ok }) => { await p.waitForTimeout(9000); ok(await p.$(".sbx-hinudge"), "full wallet, never bought: the nudge"); }],
  ["hill-used", { kind: "bb", at: "/#/hill", board: board(0), ls: used("bb") }, async ({ p, ok }) => { await p.waitForTimeout(9000); ok((await p.$("#sbx-hpage")) && !(await p.$(".sbx-hinudge")), "buys items already: no nudge"); }],
  ["hill-bag", { kind: "bb", at: "/#/hill", board: board(1) }, async ({ p, ok }) => { await p.waitForTimeout(9000); ok(!(await p.$(".sbx-hinudge")) && (await p.evaluate(() => /bb/.test(localStorage.getItem("sbx-used") || ""))), "an item in the bag counts as using them"); }],
  ...(noLogo ? [] : [["logo-none", { kind: "logo" }, line("logo card", /logo/, "#sbx-lnudge .ln-card")],
    ["logo-has", { kind: "logo", ls: LOGO, html2: 1 }, async ({ p, wait, ok }) => { await p.evaluate((h) => document.getElementById("who-team").insertAdjacentHTML("beforeend", h), two); ok(!(await wait("sbx-lnudge", 14000)), "shared one already: not asked about the other clubs"); }]]),
].filter((c) => !only || c[0].startsWith(only));
await Promise.all(Array.from({ length: 5 }, async () => { for (let c; (c = cases.shift()); ) await run(...c); }));
console.log(fail ? fail + " FAILED" : "all ok"); process.exit(fail ? 1 : 0);
