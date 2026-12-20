// 🏋️ SB Pocket Trainer check: docs/pocket/ on a phone-sized page with a stand-in SB Alerts API (sign in, club list, TP level).
// usage: node tools/pocket-test.mjs [shot-prefix]
import { createRequire } from "module"; const require = createRequire(import.meta.url);
let pw; for (const q of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(q); break; } catch (_) {} } import fs from "fs";
const R = new URL("../docs/pocket/", import.meta.url).pathname;
const b = await pw.chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const d = pw.devices["iPhone 13"]; const ctx = await b.newContext({ ...d });
const calls = [];
await ctx.route("**/*", async (r) => { const u = new URL(r.request().url());
  if (u.host === "smallball-bot.bamafan425.workers.dev") { const H = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type" }; if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: H });
    const q = JSON.parse(r.request().postData()); calls.push(q.do + (q.t ? ":" + q.t : ""));
    const body = q.do === "login" ? { ok: true } : q.do === "verify" ? (q.code === "123456" ? { ok: true, email: q.email, k: "kk" } : { ok: false, error: "That code isn't right." })
      : q.do === "pocket" ? { ok: true, email: q.email, tpAt: 60, push: "mdcft", at: Date.now(), clubs: [{ id: "465942", name: "Slip's Sliders", tp: 1100, max: 1200, pct: 92 }, { id: "405950", name: "Ben's Bombers", tp: 640, max: 1200, pct: 53 }, { id: "1552", name: "Prize Vault", tp: 180, max: 1200, pct: 15 }, { id: "777", name: "", tp: null, max: null, pct: null }] }
      : q.do === "tp" ? { ok: true, tpAt: Number(q.t), push: "mdcft" } : { ok: false };
    return r.fulfill({ contentType: "application/json", headers: H, body: JSON.stringify(body) }); }
  if (u.host === "smallball.club" && u.pathname.startsWith("/pocket/")) { const f = u.pathname.slice(8) || "index.html"; const ct = f.endsWith(".png") ? "image/png" : f.endsWith(".js") ? "text/javascript" : f.endsWith(".webmanifest") ? "application/manifest+json" : "text/html"; return fs.existsSync(R + f) ? r.fulfill({ contentType: ct, body: fs.readFileSync(R + f) }) : r.fulfill({ status: 404 }); }
  return r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://smallball.club/pocket/"); await p.waitForTimeout(800);
await p.screenshot({ path: process.argv[2] ? process.argv[2] + "-signin.png" : "/tmp/pocket-signin.png" });
await p.fill("#email", "slip@example.com"); await p.click("#b-login"); await p.waitForTimeout(500);
await p.fill("#code", "123456"); await p.waitForTimeout(1500);
await p.screenshot({ path: process.argv[2] ? process.argv[2] + "-home.png" : "/tmp/pocket-home.png", fullPage: true });
await p.selectOption("#tp-at", "75"); await p.waitForTimeout(600);
console.log(calls.join(" "), "| tp text:", await p.textContent("#tp-how"));
console.log("train href:", await p.getAttribute(".train", "href"), "| errors", errs);
await b.close();
