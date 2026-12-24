// 😤 Grumpy Mode / 1️⃣ Once each / 🔕 Never this one check: loads the Club Kit on a stand-in SmallBall page and checks the
// one-time "pop-up about pop-ups", Grumpy keeping the Tonight promo away, the ⚙ menu's 📣 Pop-ups row, Once each, and the
// 🔕 link on a pop-up.  usage: node tools/grumpy-test.mjs [shot.png] [extension folder]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.resolve(process.argv[3] || path.join(root, "club-kit/extension")), shot = process.argv[2] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckgr-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1400, height: 900 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title><style>button{background:#c00;color:#fff;padding:20px}a{color:red}</style></head><body style="background:#e5e7eb"><nav><a href="/">Home</a></nav><div id="who"><span class="clubchip"><select id="who-team"><option value="123">My Club</option></select></span></div><main><h1>SmallBall</h1></main></body></html>`;
await ctx.route("**/*", async (r) => {
  const u = r.request().url();
  if (u.startsWith("chrome-extension://")) return r.continue();
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "text/html", body: PAGE });
  return r.abort();
});
const errs = [];
const card = (p) => p.evaluate(() => { const e = document.getElementById("sbx-grumpy"); return e ? { txt: e.textContent, r: e.getBoundingClientRect().toJSON() } : null; });
const LS = (p) => p.evaluate(() => ({ f: JSON.parse(localStorage.getItem("sbx-features") || "{}"), p: JSON.parse(localStorage.getItem("sbx-pops") || "{}") }));
const tnp = (p) => p.$("#sbx-tnpromo");
let p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/");
// toured, What's new seen, Tonight promo seen today, store invite + Christmas note done: only our card is due
await p.evaluate(() => { localStorage.setItem("sbx-starvote", "simple"); localStorage.setItem("sbx-cards-tease", "1"); localStorage.setItem("sbx-dt-sale", "1"); localStorage.setItem("sbx-ease", JSON.stringify({ from: "", n: 9, last: Date.now() })); localStorage.setItem("sbx-cards-party", "1"); localStorage.setItem("sbx-store-move", JSON.stringify({ never: true })); localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-seen-version", "9.9.9"); localStorage.setItem("sbx-tnpromo", "open-2026-12b"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-tnpromo-toss", String(Date.now())); localStorage.setItem("sbx-store-move", JSON.stringify({ never: true })); localStorage.setItem("sbx-xmas-2026", "1"); });
await p.goto("https://play.smallball.com/training"); await p.waitForTimeout(15000);
ok(!(await card(p)), "not on /training");
await p.goto("https://play.smallball.com/"); await p.waitForTimeout(6000);
ok(!(await card(p)), "waits after the page opens");
await p.waitForTimeout(8000); let c = await card(p);
ok(c && /Grumpy Mode/.test(c.txt) && /pop-up about pop-ups/.test(c.txt) && /Go Grumpy/.test(c.txt) && /Once each/.test(c.txt), "the pop-up about pop-ups shows", c && c.txt.slice(0, 60));
ok(c && c.r.left >= 0 && c.r.bottom <= 900 && c.r.width <= 355, "small, bottom-left, on screen", c && c.r);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-1.png") });
await p.evaluate(() => document.querySelector("#sbx-grumpy .sbx-gr-on").click()); await p.waitForTimeout(200); c = await card(p);
ok(c && /Hmph/.test(c.txt) && /Grinch/.test(c.txt), "Go Grumpy: Hmph + the Grinch line", c && c.txt);
ok((await LS(p)).f.grumpy === true, "saved as on");
await p.waitForTimeout(6500); ok(!(await card(p)), "the card goes away by itself");
// grumpy: a new Tonight promo id would normally show the video card
await p.evaluate(() => { localStorage.setItem("sbx-tnpromo", "old-promo"); localStorage.removeItem("sbx-grumpy-ad"); });
await p.reload(); await p.waitForTimeout(9000);
ok(!(await tnp(p)), "Grumpy: no Tonight promo");
ok(!(await card(p)), "Grumpy: no ad about itself either");
// ⚙ menu row
const gear = await p.evaluate(() => !!document.querySelector("#sbx-tabs .gear"));
ok(gear, "the ⚙ gear is on the page");
if (gear) {
  await p.evaluate(() => document.querySelector("#sbx-tabs .gear").click()); await p.waitForTimeout(300);
  const row = await p.evaluate(() => [...document.querySelectorAll("#sbx-pick [data-popm]")].map((b) => b.dataset.popm + ":" + (b.style.background.includes("250, 204, 21") || /facc15/.test(b.getAttribute("style")) ? "on" : "")));
  ok(row.join(",") === "all:,once:,none:on,pick:", "⚙ menu: 📣 Pop-ups All · Once each · Grumpy (lit) · Pick which", row);
  if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-menu.png"), clip: await p.evaluate(() => document.getElementById("sbx-pick").getBoundingClientRect().toJSON()) });
  await p.evaluate(() => document.querySelector('#sbx-pick [data-popm="once"]').click()); await p.waitForTimeout(200);
  const s = await LS(p); ok(s.f.grumpy === undefined && s.p.mode === "once", "Once each: Grumpy off, mode once", s);
}
// Once each: the promo shows this visit (never seen), then not next visit
await p.reload(); await p.waitForTimeout(9000);
ok(!!(await tnp(p)), "Once each: the Tonight promo shows the first time");
const mute = await p.evaluate(() => { const b = document.querySelector("#sbx-tnpromo .sbx-pmute"); return b && b.textContent; });
ok(/Don't show me this one again/.test(mute || ""), "🔕 link on the promo", mute);
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-promo.png") });
await p.evaluate(() => { localStorage.setItem("sbx-tnpromo", "old-promo-2"); localStorage.setItem("sbx-tnpromo-at", "0"); });
await p.reload(); await p.waitForTimeout(9000);
ok(!(await tnp(p)), "Once each: not again on the next visit", await LS(p));
// All + 🔕 mute
await p.evaluate(() => { const o = JSON.parse(localStorage.getItem("sbx-pops")); o.mode = "all"; localStorage.setItem("sbx-pops", JSON.stringify(o)); localStorage.setItem("sbx-tnpromo", "old-promo-3"); });
await p.reload(); await p.waitForTimeout(9000);
ok(!!(await tnp(p)), "All: the promo is back");
await p.evaluate(() => document.querySelector("#sbx-tnpromo .sbx-pmute").click()); await p.waitForTimeout(300);
ok(!(await tnp(p)), "🔕 closes it");
let s = await LS(p); ok((s.p.mute || []).includes("tnp"), "🔕 adds it to the no-see list", s.p);
await p.evaluate(() => localStorage.setItem("sbx-tnpromo", "old-promo-4")); await p.reload(); await p.waitForTimeout(9000);
ok(!(await tnp(p)), "muted: not again");
// Pick which window
if (gear) {
  await p.evaluate(() => document.querySelector("#sbx-tabs .gear").click()); await p.waitForTimeout(300);
  await p.evaluate(() => document.querySelector('#sbx-pick [data-popm="pick"]').click()); await p.waitForTimeout(300);
  const pk = await p.evaluate(() => { const m = document.getElementById("sbx-modal"); return m && { n: m.querySelectorAll("[data-pk]").length, tnp: m.querySelector('[data-pk="tnp"]').checked, sbsn: m.querySelector('[data-pk="sbsn"]').checked, mode: (m.querySelector('[name="sbx-popm"]:checked') || {}).value }; });
  ok(pk && pk.n >= 12 && pk.tnp === false && pk.sbsn === true && pk.mode === "all", "Pick which: every kind listed, the muted one unticked", pk);
  if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-pick.png") });
  await p.evaluate(() => { const b = document.querySelector('#sbx-modal [data-pk="tnp"]'); b.click(); }); await p.waitForTimeout(200);
  s = await LS(p); ok(!(s.p.mute || []).includes("tnp"), "ticking it again takes it off the list", s.p);
}
ok(!errs.length, "no page errors", errs);
await ctx.close(); fs.rmSync(prof, { recursive: true, force: true });
console.log(fail ? `${fail} FAILED` : "all ok"); process.exit(fail ? 1 : 0);
