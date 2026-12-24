// 🌱 Easy first week check: a brand-new kit shows one small welcome and nothing else on day 1, then at most one nudge a day;
// someone back after a week away gets one a day too; everybody else is as before. Phone and computer, each in its own
// browser profile on a stand-in SmallBall page (nothing real is touched).
// usage: node tools/easy-first-week-test.mjs [shot folder] [case name]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), shots = process.argv[2] || "", only = process.argv[3];
const ext = path.resolve(process.env.KIT_EXT || path.join(root, "club-kit/extension")), PHONE = fs.readFileSync(path.join(root, "club-kit/phone/SmallBall-Club-Kit.user.js"), "utf8");
const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SmallBall</title></head><body style="background:#e5e7eb"><header class="top"><div class="wrap"><nav id="nav"><a href="#/">Home</a></nav><span id="who"><select id="who-team"><option value="101">[ZZZ] Aces</option></select></span></div></header>${body}</body></html>`;
const HOME = page('<main><h1>SmallBall</h1><div class="gp"><div class="gp-acts"><button>Play</button></div></div></main>');
const POPS = ["sbx-modal", "sbx-tour", "sbx-sbsn-pop", "sbx-cfb-pop", "sbx-tnpromo", "sbx-clancard", "sbx-lnudge", "sbx-chnudge", "sbx-wantpop", "sbx-grumpy", "sbx-dtwalk", "sbx-line", "sbx-dtgive", "sbx-storebar", "sbx-storecard"];
let fail = 0;
async function run(name, o, fn) {
  if (only && !name.includes(only)) return;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckef-")), errs = [], out = [];
  const ok = (c, m, x) => { out.push((c ? "  ok   " : "  FAIL ") + name + ": " + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
  const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: o.phone ? { width: 390, height: 800 } : { width: 1400, height: 900 }, isMobile: !!o.phone, hasTouch: !!o.phone, args: o.phone ? ["--no-sandbox"] : [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
  await ctx.route("**/*", (r) => {
    const q = r.request(), u = q.url(), J = (j) => r.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(j) });
    if (u.startsWith("chrome-extension://")) return r.continue();
    if (/workers\.dev\/channel/.test(u)) return J({ pick: { id: 5, away: "Mudcats", home: "Aces", live: 1, until: Date.now() + 24e5 } });
    if (/\/room\?peek/.test(u)) return J({ n: 3 });
    if (/workers\.dev\/live$/.test(u)) return J({ live: false });
    if (/teams\/101\/profile/.test(u)) return J({ owner_id: 7, owner_nick: "Tester", mine: true, name: "[ZZZ] Aces" });
    if (/owners\/7/.test(u)) return J({ nick: "Tester", clubs: [{ team_id: 101, name: "[ZZZ] Aces" }] });
    if (u.startsWith("https://play.smallball.com")) return q.resourceType() === "document" ? r.fulfill({ contentType: "text/html", body: HOME }) : J({});
    return r.abort();
  });
  try {
    const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
    const go = async (h = "/") => { await p.goto("about:blank"); await p.goto("https://play.smallball.com" + h); if (o.phone) await p.addScriptTag({ content: PHONE }); };
    // everything that pops up by itself in the next ms; each is closed after a moment, the way a player would
    const watch = async (ms, keep) => { const got = [], at = {}; for (const e = Date.now() + ms; Date.now() < e; await p.waitForTimeout(250)) {
      for (const [id, t] of await p.evaluate((L) => L.map((i) => { const x = document.getElementById(i); return x && x.getClientRects().length ? [i, x.textContent.replace(/\s+/g, " ").slice(0, 60)] : null; }).filter(Boolean), POPS)) {
        const k = id + t; if (!at[k]) { at[k] = Date.now(); got.push(id + " " + t); if (keep) return got; }
        else if (Date.now() - at[k] > 2500) await p.evaluate((i) => { const x = document.getElementById(i), b = x && x.querySelector("[data-skip],.x,[data-x],.sbx-gr-x,[data-sb=x],[aria-label=Close]"); if (b) b.click(); }, id);
      } } return got; };
    const shot = async (n) => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.waitForTimeout(600); await p.screenshot({ path: path.join(shots, name.replace(/\W+/g, "-") + "-" + n + ".png") }); } };
    const ls = (k) => p.evaluate((k) => localStorage.getItem(k), k), ease = async () => JSON.parse((await ls("sbx-ease")) || "null");
    const nextDay = (d = 1) => p.evaluate((d) => { const E = JSON.parse(localStorage.getItem("sbx-ease")); E.day = "x"; E.last = Date.now() - d * 864e5; localStorage.setItem("sbx-ease", JSON.stringify(E)); }, d);
    if (o.ls) { await p.goto("https://play.smallball.com/"); await p.waitForTimeout(300); await p.evaluate((L) => { localStorage.clear(); sessionStorage.clear(); for (const k in L) localStorage.setItem(k, L[k]); }, o.ls); }
    if (!o.manual) await go(); await fn({ p, go, watch, shot, ls, ease, nextDay, ok });
    ok(!errs.length, "no page errors", errs);
  } catch (e) { ok(false, String(e.stack).slice(0, 400)); }
  await ctx.close(); fs.rmSync(prof, { recursive: true, force: true }); console.log(out.join("\n"));
}
const cases = [];
for (const phone of [true, false]) { const w = phone ? "phone " : "computer ";
  cases.push(() => run(w + "day 1", { phone }, async ({ p, go, watch, shot, ease, ok }) => {
    const g = await watch(8000, true); await shot("welcome"); await p.waitForTimeout(700); ok(g.length === 1 && /Welcome to the Club Kit/.test(g[0]), "one small welcome", g);
    const r = await p.evaluate(() => { const b = document.getElementById("sbx-line").getBoundingClientRect(); return [b.left, b.right, b.height, innerWidth]; }); ok(r[0] >= 0 && r[1] <= r[3] && r[2] < 130, "it is small and on screen", r);
    const rest = (await watch(55000)).filter((x) => !/Welcome/.test(x)); ok(!rest.length, "nothing else for the next 55 seconds", rest);
    await go(); const again = await watch(12000); ok(!again.length, "nothing on a reload", again); const E = await ease(); ok(E.from === "new" && E.n === 1 && !E.k, "day 1 of a new kit", E);
  }));
  cases.push(() => run(w + "three steps", { phone }, async ({ p, watch, shot, ok }) => {
    await watch(8000, true); await p.click("#sbx-line .sbx-lite-go"); const T = [];
    for (let i = 0; i < 3; i++) { await p.waitForTimeout(1500); T.push(await p.evaluate(() => { const e = document.getElementById("sbx-tour"), b = e.getBoundingClientRect(); return [e.querySelector("b").textContent, e.textContent.match(/\d \/ \d+/)[0], b.left >= 0 && b.right <= innerWidth && b.bottom <= innerHeight, !!document.querySelector("[style*='3px solid']")]; })); await shot("step-" + (i + 1)); const n = await p.$("#sbx-tour [data-next]"); if (n) await n.click(); }
    ok(T.length === 3 && T[2][1] === "3 / 3" && T.every((t) => t[2]), "three steps, all on screen", T); ok(T[0][3] && T[2][3], "steps 1 and 3 outline what they point at", T);
    await p.click("#sbx-tour [data-new]"); await p.waitForTimeout(500); ok(/1 \/ 1[0-9]/.test(await p.evaluate(() => document.getElementById("sbx-tour").textContent)), "🎓 Full tour opens the long one");
  }));
  cases.push(() => run(w + "bring it back", { phone }, async ({ p, watch, ok }) => { await watch(8000, true); await p.click("#sbx-line .sbx-pmute"); await p.waitForTimeout(400); ok(await p.evaluate(() => /Restore/.test((document.getElementById("sbx-modal") || {}).textContent || "") && !document.getElementById("sbx-line")), "opens Back up / restore"); }));
  cases.push(() => run(w + "days 2 to 5", { phone }, async ({ go, watch, ease, nextDay, ok }) => {
    await watch(6000); for (const d of [2, 3, 4, 5]) { await nextDay(); await go(); const g = await watch(d === 2 ? 34000 : 16000), E = await ease(); ok(g.filter((x) => !/storebar/.test(x)).length <= 1 && E.n === d, "day " + d + ": at most one nudge", [g, E]); if (d === 2) ok(!g.length || g.every((x) => /Set up the kit|storebar|Want alerts/.test(x)), "day 2: a useful one", g); }
  }));
  cases.push(() => run(w + "back after 10 days", { phone, ls: { "sbx-tour-v1": "1", "sbx-seen-version": "9.9.9", "sbx-ease": JSON.stringify({ from: "", n: 40, day: "x", k: "", last: Date.now() - 10 * 864e5 }) } }, async ({ watch, ease, ok }) => { const g = (await watch(34000)).filter((x) => !/storebar/.test(x)), E = await ease(); ok(g.length <= 1 && E.from === "back" && E.n === 1, "one nudge, no welcome", [g, E]); }));
  cases.push(() => run(w + "wiped", { phone, ls: { "sbx-tour-v1": "1", "sbx-seen-version": "9.9.9", "sbx-ease": JSON.stringify({ from: "", n: 40, day: new Date().toDateString(), k: "", last: Date.now() }) } }, async ({ p, go, watch, ease, ok }) => {   // 💾 the kit's own save brings a wiped kit back: no welcome on top
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { get: () => true, configurable: true }); }); await p.waitForTimeout(25000); await p.evaluate(() => { dispatchEvent(new Event("pagehide")); document.dispatchEvent(new Event("visibilitychange")); }); await p.waitForTimeout(3000);
    await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await go(); if (phone) { await p.waitForTimeout(2500); await go(); }
    const g = await watch(12000), E = await ease(); ok(!g.some((x) => /Welcome/.test(x)) && E.from === "" && E.n === 40, "it picks up where it left off, no welcome", [g, E]);
  }));
  cases.push(() => run(w + "a regular", { phone, ls: { "sbx-tour-v1": "1", "sbx-seen-version": "9.9.9" } }, async ({ watch, ease, ok }) => { const g = await watch(30000), E = await ease(); ok(E.from === "" && !g.some((x) => /Welcome/.test(x)), "no welcome, not held back", [g, E]); ok(g.length >= 1, "nudges still come", g); }));
}
for (let i = 0; i < cases.length; i += 4) await Promise.all(cases.slice(i, i + 4).map((f) => f()));
console.log(fail ? "\n" + fail + " FAILED" : "\nAll good"); process.exit(fail ? 1 : 0);
