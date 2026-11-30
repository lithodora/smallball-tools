// 🏆 Fun modes leaderboard robot (runs in GitHub Actions, see .github/workflows/fun-scorer.yml).
// Opens SmallBall signed in (secret SB_COOKIE: the same login the Hill uses for star ratings), loads the Club
// Kit's range.js for the scoring rules and tools/fun-scorer-core.js for the replays, scores every new finished
// game at League field, World Park and Jurassic Park, and writes docs/fun/games.json.
// usage: SB_COOKIE='name=value; ...' node tools/fun-scorer.mjs [--from 9300] [--max 600]
import fs from "fs"; import path from "path"; import { createRequire } from "module";
const require = createRequire(import.meta.url);
let chromium;
for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core"]) { try { ({ chromium } = require(p)); break; } catch (_) {} }
if (!chromium) { console.error("playwright-core is not installed"); process.exit(1); }

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(root, "docs/fun/games.json");
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const cookie = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
if (!cookie) { console.log("::notice::SB_COOKIE is not set, so the Fun modes robot has nothing to sign in with. Skipping."); process.exit(0); }

const state = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : { games: [] };
const from = Number(arg("--from", state.next || 9300)), max = Number(arg("--max", 900));

const chrome = ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium"].find((p) => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox", "--mute-audio"] });
const ctx = await browser.newContext({ viewport: { width: 1000, height: 760 } });
await ctx.addCookies(cookie.split(/;\s*/).filter((c) => c.includes("=")).map((c) => {
  const i = c.indexOf("="); return { name: c.slice(0, i).trim(), value: c.slice(i + 1).trim(), domain: "play.smallball.com", path: "/", secure: true };
}));
const page = await ctx.newPage();
page.on("pageerror", () => {});
page.on("console", (m) => { if (/^\d+: /.test(m.text())) console.log(m.text()); });
await page.goto("https://play.smallball.com/training", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.addScriptTag({ content: fs.readFileSync(path.join(root, "club-kit/extension/range.js"), "utf8") });
await page.addScriptTag({ content: fs.readFileSync(path.join(root, "tools/fun-scorer-core.js"), "utf8") });

const probe = await page.evaluate(async (id) => (await fetch("/games/" + id)).status, Math.max(1, from - 1));
if (probe === 401 || probe === 403) {
  console.log("::warning::SmallBall says the SB_COOKIE login has expired (HTTP " + probe + "). Copy a fresh one into the repo secret.");
  await browser.close(); process.exit(0);
}

const t0 = Date.now();
const res = await page.evaluate(({ from, max }) => window.sbxFunScorer.run(from, { max, gap: 40, par: 8, log: (m) => console.log(m) }), { from, max });
await browser.close();

const byId = new Map((state.games || []).map((g) => [g.id, g]));
let added = 0, errors = 0;
for (const r of res.results) {
  if (r.error || r.skip || !r.sides) { errors++; console.log("not counted:", r.id, r.error || r.skip); continue; }
  if (!byId.has(r.id)) added++;
  byId.set(r.id, r);
}
const games = [...byId.values()].sort((a, b) => a.id - b.id);
if (!added && res.next === state.next && !res.results.length) { console.log(`Nothing new from ${from}.`); process.exit(0); }
const out = { updated: new Date().toISOString(), next: res.next, games };
fs.writeFileSync(OUT, JSON.stringify(out).replace(/\},\{"id"/g, '},\n{"id"') + "\n");
console.log(`Scored ${res.results.length} games (${added} new, ${errors} not counted) from ${from} in ${Math.round((Date.now() - t0) / 1000)}s. Next start: ${res.next}. Total ${games.length}.`);
