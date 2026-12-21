// 💬 The chat chip is on every page (Slip, Dec 21), game pages and the trainer's full-screen layouts too, and never on the field.
// usage: node tools/chat-chip-test.mjs [kit folder] [shot-prefix]      phone edition: node tools/chat-chip-test.mjs --phone file.user.js [shot-prefix]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/node22/lib/node_modules/playwright"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2), phone = args[0] === "--phone"; if (phone) args.shift();
const src = path.resolve(args[0] || path.join(root, "club-kit/extension")), shot = args[1] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const css = "body{margin:0;background:#123;color:#eee;font:14px sans-serif}.stage-col{display:flex;flex-direction:column;width:var(--w,100%);margin:0 auto}.stage-wrap{position:relative;width:100%;aspect-ratio:1160/730;background:#1c9a34}canvas{width:100%;height:100%;display:block}button{background:#fff;border:3px solid red}";
const game = (w) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SmallBall</title><style>${css}</style></head><body style="--w:${w}"><header class="top" style="height:56px;background:#222">SmallBall</header><div class="wrap"><div class="main"><div class="stage-col"><div class="stage-wrap"><canvas width="1160" height="730"></canvas><div id="stage-ctl"><div class="sc-grp"><button data-speed="1">1×</button></div></div></div></div></div></div><div style="height:1200px">stats</div></body></html>`;
const site = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SmallBall</title><style>${css}</style></head><body><header class="top"><nav id="nav"><a href="#/">Home</a><a href="#/community">Community</a></nav></header><main id="view"><h1>Page</h1></main></body></html>`;
let W = "100%";
const route = async (r) => {
  const u = new URL(r.request().url()); if (u.protocol === "chrome-extension:") return r.continue();
  if (u.host !== "play.smallball.com") return r.abort();
  if (u.pathname === "/chat") { const a = +u.searchParams.get("after") || 0; return r.fulfill({ contentType: "application/json", body: JSON.stringify({ messages: [1, 2, 3].filter((i) => i > a).map((i) => ({ message_id: i, account_id: i, nick: "Owner" + i, body: "hello " + i, created_at: new Date().toISOString() })) }) }); }
  if (r.request().resourceType() === "document") return r.fulfill({ contentType: "text/html", body: u.pathname === "/training" ? game(W) : site });
  return r.fulfill({ contentType: "application/json", body: "{}" });
};
const look = (p) => p.evaluate(() => {
  const b = document.querySelector("#sbx-live [data-cchat]"), f = document.querySelector(".stage-wrap"); if (!b) return { chip: false };
  const r = b.getBoundingClientRect(), F = f && f.getBoundingClientRect(), vis = r.width > 0 && getComputedStyle(b).visibility !== "hidden";
  const over = !!F && r.left < F.right && r.right > F.left && r.top < F.bottom && r.bottom > F.top;
  const others = [...document.querySelectorAll("#sbx-live > div:last-child > *")].filter((x) => x !== b && x.getClientRects().length).length;
  const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return { chip: true, vis, onScreen: vis && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, over, others, press: !!top && b.contains(top), topEdge: over && r.bottom <= F.top + F.height * .16 + 1, at: [r.left, r.top, r.width, r.height].map(Math.round), F: F && [F.left, F.top, F.right, F.bottom].map(Math.round), vp: [innerWidth, innerHeight] };
});
async function run(name, vp, w, steps) {
  W = w; let ctx, close, inject = async () => {};
  if (phone) {
    const br = await pw.chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] }), d = pw.devices["iPhone 13"];
    ctx = await br.newContext({ ...d, viewport: vp }); close = () => br.close(); const code = fs.readFileSync(src, "utf8"); inject = (p) => p.addScriptTag({ content: code });
  } else {
    ctx = await pw.chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "ckcc-")), { executablePath: "/usr/bin/google-chrome", headless: true, viewport: vp, args: [`--disable-extensions-except=${src}`, `--load-extension=${src}`, "--no-sandbox"] }); close = () => ctx.close();
  }
  await ctx.route("**/*", route); await ctx.addInitScript(() => { try { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-start", "sb"); localStorage.setItem("sbx-watch-tour-v1", "1"); } catch (_) {} });
  const p = await ctx.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message));
  const go = async (u) => { await p.goto("about:blank"); await p.goto("https://play.smallball.com" + u); await inject(p); await p.addStyleTag({ content: "#sbx-storecard,#sbx-storebar,#sbx-storenote,#sbx-tnpromo,#sbx-grumpy{display:none!important}" }); await p.waitForTimeout(5000); };
  const snap = async (k) => { if (shot) await p.screenshot({ path: `${shot}-${name.replace(/\W+/g, "-")}-${k}.png` }); };
  try { await steps(p, go, snap, name); } catch (e) { ok(false, name + ": ran", String(e).slice(0, 300)); }
  ok(!errs.length, `${name}: no page errors`, errs); await close();
}
const gameSteps = (fill) => async (p, go, snap, n) => {
  await go("/training?watch=123"); let s = await look(p); await snap("game");
  ok(s.chip && s.onScreen && s.press, `${n}: chat chip on the game page, on screen and pressable`, s);
  ok(!s.over || (fill && s.topEdge), `${n}: …off the field${s.over ? " (field fills the screen: small icon on the park's top edge)" : ""}`, s);
  for (const y of [150, 400, 900]) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(700); s = await look(p); ok(!s.vis || !s.over || s.topEdge, `${n}: scrolled ${y}px, still not on the players${s.vis ? "" : " (hidden: no free spot)"}`, s); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(700); await p.click("#sbx-live [data-cchat]"); await p.waitForTimeout(900); await snap("open");
  const c = await p.evaluate(() => { const e = document.getElementById("sbx-cchat"), F = document.querySelector(".stage-wrap").getBoundingClientRect(), r = e && e.getBoundingClientRect(); return e && { n: e.querySelectorAll(".ccm").length, over: Math.round(Math.max(0, Math.min(r.right, F.right) - Math.max(r.left, F.left)) * Math.max(0, Math.min(r.bottom, F.bottom) - Math.max(r.top, F.top))), r: [r.left, r.top, r.width, r.height].map(Math.round) }; });
  ok(c && c.n === 3, `${n}: a press opens the chat with its messages`, c); if (!fill) ok(c && c.over === 0, `${n}: …and the chat window sits clear of the field`, c);
  await p.click("#sbx-cchat .cc-x"); await p.waitForTimeout(500); ok(!(await p.$("#sbx-cchat")), `${n}: ✕ closes it`);
};
const jobs = phone ? [
  () => run("phone upright", { width: 390, height: 780 }, "100%", async (p, go, snap, n) => {
    await gameSteps(false)(p, go, snap, n);
    await go("/training"); const s = await look(p); await snap("trainer"); ok(s.chip && s.onScreen && !s.over && s.press, `${n}: chip in the trainer, off the field`, s);
    await go("/#/community"); const c = await look(p); ok(c.chip && c.onScreen, `${n}: chip on the Community page`, c);
  }),
  () => run("phone sideways", { width: 780, height: 360 }, "100%", gameSteps(true)),
] : [
  () => run("computer, room at the sides", { width: 1600, height: 900 }, "980px", gameSteps(false)),
  () => run("computer, field fills the page", { width: 1366, height: 700 }, "100%", gameSteps(true)),
  () => run("computer, other pages", { width: 1400, height: 900 }, "1000px", async (p, go, snap, n) => {
    for (const u of ["/#/season", "/#/community", "/training"]) { await go(u); const s = await look(p); ok(s.chip && s.onScreen, `${n}: chip on ${u}`, s); }
    for (const c of ["sbx-focus", "sbx-stpp-fs", "sbx-onair"]) {
      const s = await p.evaluate(async (c) => { const H = document.documentElement; H.classList.add(c); await new Promise((r) => setTimeout(r, 1)); document.body.appendChild(document.createElement("i")); return 1; }, c);
      await p.waitForTimeout(150); const v = await look(p); await p.evaluate((c) => document.documentElement.classList.remove(c), c);
      if (c === "sbx-onair") ok(!v.chip || !v.vis, `${n}: never on the On Air broadcast`, v);
      else console.log("  info " + c + " " + JSON.stringify(v));
    }
  }),
];
await Promise.all(jobs.map((j) => j()));
console.log(fail ? `${fail} FAILED` : "all ok"); process.exit(fail ? 1 : 0);
