// ⤢ Fit on the game page (Club Kit 1.289.3, lined up 1.291.x): with Fit on, the game AND the watch bar of buttons under it fit the window.
// usage: node tools/fit-bar-test.mjs [club-kit/extension]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require("playwright-core")); } catch (_) { ({ chromium } = require("/opt/npm-tools/node_modules/playwright-core")); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.resolve(process.argv[2] || path.join(root, "club-kit/extension"));
let fail = 0; const ok = (c, m) => { console.log((c ? "  ok   " : "  FAIL ") + m); if (!c) fail++; };
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title><style>body{margin:0;background:#123}.stage-col{display:flex;flex-direction:column;align-items:stretch;width:100%}.stage-wrap{position:relative;width:100%;aspect-ratio:1160/730}canvas{width:100%;height:100%;display:block}</style></head>
<body><header style="height:60px;background:#222"></header><div class="stage-col"><div class="stage-wrap"><canvas width="1160" height="730"></canvas>
<div id="stage-ctl"><div class="sc-grp"><button data-speed="1">1×</button><button data-speed="4">4×</button></div><div class="sc-grp"><button data-size="s">S</button><button data-size="m">M</button></div></div></div></div><div style="height:900px"></div></body></html>`;
for (const [W, H] of [[1400, 700], [1000, 650], [1600, 900]]) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckfit-"));
  const ctx = await chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: W, height: H }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--headless=new"] });
  await ctx.route("**/*", (r) => { const u = r.request().url(); if (u.startsWith("https://play.smallball.com/training")) return r.fulfill({ contentType: "text/html", body: PAGE }); if (u.startsWith("https://play.smallball.com")) return r.fulfill({ status: 404, body: "" }); if (u.startsWith("chrome-extension://")) return r.continue(); return r.abort(); });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("https://play.smallball.com/training?watch=123"); await p.evaluate(() => localStorage.setItem("sbx-fit", "0"));
  await p.reload(); await p.waitForSelector("#sbx-wbar #sbx-fit", { timeout: 15000 });
  await p.$eval("#sbx-fit", (b) => b.click()); await p.waitForTimeout(4000);
  const m = await p.evaluate(() => { const s = document.querySelector(".stage-wrap").getBoundingClientRect(), b = document.getElementById("sbx-wbar").getBoundingClientRect(); return { st: Math.round(s.top), sw: Math.round(s.width), sb: Math.round(s.bottom), bb: Math.round(b.bottom), bh: Math.round(b.height), ih: innerHeight }; });
  console.log(`  ${W}×${H}:`, JSON.stringify(m));
  ok(m.bb <= m.ih && m.st >= 0, `${W}×${H}: game and the button bar both on screen after ⤢ Fit`);
  const al = await p.evaluate(() => { const s = document.querySelector(".stage-wrap").getBoundingClientRect(), b = document.getElementById("sbx-wbar").getBoundingClientRect(); return { dl: Math.round(Math.abs(s.left - b.left)), dr: Math.round(Math.abs(s.right - b.right)) }; });
  ok(al.dl <= 2 && al.dr <= 2, `${W}×${H}: button bar lines up under the game (${JSON.stringify(al)})`);
  const lb = await p.evaluate(() => [...document.querySelectorAll("#sbx-wbar .wb-view")].map((x) => x.textContent));
  ok(lb.filter((t) => /View:/.test(t)).length === 1 && lb.filter((t) => /Watch while/.test(t)).length === 1, `${W}×${H}: one 📺 View and one 📌 Watch while I browse (${lb.join(" | ")})`);
  const w1 = m.sw; await p.waitForTimeout(3000); const w2 = await p.evaluate(() => Math.round(document.querySelector(".stage-wrap").getBoundingClientRect().width));
  ok(w1 === w2, `${W}×${H}: size holds still (${w1} → ${w2})`);
  ok(!errs.length, `${W}×${H}: no page errors ${errs.join(" | ")}`);
  await ctx.close();
}
console.log(fail ? `${fail} FAILED` : "all ok"); process.exit(fail ? 1 : 0);
