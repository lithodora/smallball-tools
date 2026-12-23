// Runs the phone and/or iPad userscript in Chrome sized like an iPhone / iPad (the way the Userscripts app
// injects it: into the page, after it loads) on a stand-in SmallBall page, and reports page errors and how
// many kit pieces showed up.
// usage: node tools/mobile-load-test.mjs phone path/to/SmallBall-Club-Kit.user.js [ipad path/to/…iPad.user.js]
import { createRequire } from "module";
import fs from "fs";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
const { chromium, devices } = pw;

const DEV = { phone: devices["iPhone 13"], ipad: devices["iPad Pro 11"] };
const args = process.argv.slice(2);
const runs = []; for (let i = 0; i + 1 < args.length; i += 2) runs.push([args[i], args[i + 1]]);
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox"] });
let bad = 0;
for (const [ed, file] of runs) {
  const code = fs.readFileSync(file, "utf8");
  const d = DEV[ed] || DEV.phone;
  const ctx = await browser.newContext({ ...d, userAgent: d.userAgent.replace(/Chrome\/[\d.]+ /, "") });
  // No internet here: SmallBall pages are a stand-in, its API answers {} and everything else fails.
  await ctx.route("**/*", (r) => {
    const u = r.request().url();
    if (u.startsWith("https://play.smallball.com/") && r.request().resourceType() === "document") return r.fulfill({ contentType: "text/html", body: "<!doctype html><html><head><title>SmallBall</title></head><body><div id='app'><nav><a href='#/'>Home</a></nav><main>stand-in page</main></div></body></html>" });
    if (u.startsWith("https://play.smallball.com/")) return r.fulfill({ contentType: "application/json", body: "{}" });
    return r.abort();
  });
  console.log(`\n== ${ed} · ${file.split("/").pop()} · ${d.viewport.width}×${d.viewport.height}`);
  for (const path of ["/", "/#/season", "/#/team/1008", "/training"]) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.goto("https://play.smallball.com" + path);
    await page.addScriptTag({ content: code });
    await page.waitForTimeout(3500);
    const n = await page.evaluate(() => document.querySelectorAll("[id^=sbx],[class*=sbx]").length);
    console.log(`  ${path.padEnd(14)} kit pieces: ${String(n).padStart(3)}   errors: ${errs.length ? errs.join(" | ").slice(0, 300) : "none"}`);
    if (errs.length) bad++;
    await page.close();
  }
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
