// Loads an unpacked extension in Chrome (like "Load unpacked"), opens a stand-in SmallBall page so the content
// scripts run, and prints every manifest/runtime error and warning Chrome reports for it.
// usage: node chrome-load-test.mjs /path/to/extension
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
const { chromium } = pw;
import fs from "fs"; import os from "os"; import path from "path";

const ext = path.resolve(process.argv[2]);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckprof-"));
const ctx = await chromium.launchPersistentContext(prof, {
  executablePath: "/usr/bin/google-chrome", headless: true,
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"],
});
const pageErrors = [];
// No internet here: answer every request for play.smallball.com with a small stand-in page.
await ctx.route("**/*", (r) => {
  const u = r.request().url();
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "text/html", body: "<!doctype html><html><head><title>SmallBall</title></head><body><div id='app'>stand-in page</div></body></html>" });
  return r.abort();
});
let sw = ctx.serviceWorkers()[0];
if (!sw) sw = await ctx.waitForEvent("serviceworker", { timeout: 15000 }).catch(() => null);
console.log("background service worker:", sw ? "running (" + sw.url().split("/").pop() + ")" : "NOT running");

for (const url of ["https://play.smallball.com/", "https://play.smallball.com/training", "https://play.smallball.com/watch"]) {
  const p = await ctx.newPage();
  p.on("pageerror", (e) => pageErrors.push(`${url}: ${e.message}`));
  await p.goto(url); await p.waitForTimeout(4000);
  const marks = await p.evaluate(() => [...document.querySelectorAll("[id^=sbx],[id^=tk-],[class*=sbx]")].length);
  console.log(`${url} -> kit elements on page: ${marks}`);
  await p.close();
}

const mgr = await ctx.newPage();
await mgr.goto("chrome://extensions");
await mgr.waitForTimeout(1500);
const info = await mgr.evaluate(() => new Promise((res) => chrome.developerPrivate.getExtensionsInfo({ includeDisabled: true, includeTerminated: true }, res)));
for (const e of info) {
  console.log(`\nExtension: ${e.name} ${e.version} · state=${e.state}`);
  const all = [...(e.manifestErrors || []).map((x) => "manifest: " + x.message), ...(e.runtimeErrors || []).map((x) => `runtime (${x.source}): ${x.message}`), ...(e.installWarnings || []).map((x) => "warning: " + x)];
  console.log(all.length ? all.map((x) => "  - " + x).join("\n") : "  no errors or warnings");
}
console.log(pageErrors.length ? "\nPage errors:\n" + pageErrors.join("\n") : "\nNo page errors.");
await ctx.close();
