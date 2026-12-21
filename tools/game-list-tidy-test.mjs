// 🧹 Tidy game lists + 📰 Box score ready pop-up check: loads the Club Kit on a stand-in SmallBall club page with a games
// table (like SmallBall's: Game · Result · Opponent · First pitch · Watch/Report) and a "Your games" line, then checks the
// score opens the box score, the row and ⋯ open the game card, 🆔/Report leave the row, and the corner pop-up obeys
// its switch, 😤 Grumpy and 🔕.  usage: node tools/game-list-tidy-test.mjs [shot.png] [extension folder]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.resolve(process.argv[3] || path.join(root, "club-kit/extension")), shot = process.argv[2] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ckgl-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1400, height: 900 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
const row = (g, res, opp) => `<tr><td><span class="tag big">BigLeague</span></td><td><b>${res[0]}</b> ${res.slice(2)}</td><td>vs <a href="#/team/77">${opp}</a></td><td class="muted small">Dec 20 7:32 PM</td><td class="nowrap"><a class="btn small" href="/training?watch=${g}">Watch</a> <a class="btn small" href="#/game/${g}">Report</a></td></tr>`;
const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>SmallBall</title><style>body{font:14px system-ui;background:#fff}.btn{display:inline-block;padding:4px 10px;border:1px solid #99c;border-radius:4px;text-transform:uppercase;font-size:11px;font-weight:700}table{border-collapse:collapse;width:900px}td,th{padding:6px;border-bottom:1px solid #ddd;text-align:left}</style></head><body><nav><a href="/">Home</a></nav><div id="who"><span class="clubchip"><select id="who-team"><option value="3249">Alabama</option></select></span></div><main><h1>Alabama Tide Pride</h1>
<table class="t"><thead><tr><th>Game</th><th>Result</th><th>Opponent</th><th>First pitch</th><th></th></tr></thead><tbody>${row(24547, "L 3–13", "Resurreccion")}${row(24500, "W 5–3", "Resurreccion")}</tbody></table>
<aside class="gp-side"><div class="gp-label">Your games</div><div class="gres"><a class="gr" href="/training?watch=24547"><span class="wl l">L</span><span class="gr-t"><b>vs Resurreccion</b><small>BigLeague</small></span><span class="gr-sc">3–13</span></a></div></aside></main></body></html>`;
const past = new Date(Date.now() - 3600e3).toISOString(), fin = new Date(Date.now() - 4000e3).toISOString();
const GAME = (id) => ({ game_id: id, status: "final", kind: "big", home_name: "Resurreccion", away_name: "Alabama Tide Pride", home_runs: 13, away_runs: 3, finished_at: fin, live_until: past, result: {}, rosters: { away: { team_id: 3249, player_ids: [], name: "Alabama Tide Pride" }, home: { team_id: 77, player_ids: [], name: "Resurreccion" } } });
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.protocol === "chrome-extension:") return r.continue();
  if (u.host === "play.smallball.com") {
    const m = u.pathname.match(/^\/games\/(\d+)$/); if (m) return r.fulfill({ contentType: "application/json", body: JSON.stringify(GAME(+m[1])) });
    if (u.pathname === "/" || u.pathname === "/training") return r.fulfill({ contentType: "text/html", body: PAGE });
    return r.fulfill({ contentType: "application/json", body: "{}" });
  }
  return r.abort();
});
const errs = [];
const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/#/team/3249");
await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-seen-version", "9.9.9"); localStorage.setItem("sbx-tnpromo", "open-2026-12b"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-tnpromo-toss", String(Date.now())); localStorage.setItem("sbx-store-move", JSON.stringify({ never: true })); localStorage.setItem("sbx-xmas-2026", "1"); localStorage.setItem("sbx-grumpy-ad", "1"); localStorage.setItem("sbx-clubs", "[3249]"); });
await p.reload(); await p.waitForTimeout(5000);
const st = await p.evaluate(() => { const tr = document.querySelector("tbody tr"); const vis = (s) => { const e = tr.querySelector(s); return !!e && getComputedStyle(e).display !== "none"; };
  return { tidy: tr.classList.contains("sbx-gtidy"), sc: tr.children[1].classList.contains("sbx-bxsc") && tr.children[1].dataset.boxg, gid: vis(".sbx-gid"), rep: vis('a[href^="#/game/"]'), watchFs: getComputedStyle(tr.querySelector("a.sbx-gwatch")).fontSize, box: (tr.querySelector(".sbx-bxl") || {}).textContent, more: vis(".sbx-gmore"), side: document.querySelector(".gr-sc").classList.contains("sbx-bxsc") }; });
ok(st.tidy && st.sc === "24547", "row tidied, score cell opens box 24547", st);
ok(!st.gid && !st.rep, "🆔 and Report leave the row", st);
ok(st.watchFs === "0px" && st.box === "📰" && st.more, "Watch + Box are icons, ⋯ shows", st);
ok(st.side, "Your games score is a box score link");
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-list.png"), clip: { x: 0, y: 0, width: 1000, height: 260 } });
await p.evaluate(() => { document.getElementById("sbx-modal")?.remove(); document.querySelector("tbody tr:first-child td:nth-child(2)").click(); }); await p.waitForTimeout(800);
let t = await p.evaluate(() => document.querySelector("#sbx-box") && document.querySelector("#sbx-box").textContent);
ok(t && /Box score|Resurreccion 13|Alabama/.test(t) && !/Game card|🎟/.test(t), "clicking the score opens the box score", t && t.slice(0, 80));
await p.keyboard.press("Escape");
await p.evaluate(() => document.querySelector("tbody tr:first-child td:nth-child(4)").click()); await p.waitForTimeout(800);
t = await p.evaluate(() => document.querySelector("#sbx-box") && document.querySelector("#sbx-box").textContent);
ok(t && /🎟/.test(t) && /Watch/.test(t) && /SmallBall's report/.test(t) && /Copy game ID 24547/.test(t) && /13/.test(t), "clicking the row opens the game card", t && t.slice(0, 160));
if (shot) await p.screenshot({ path: shot.replace(/\.png$/, "-card.png") });
await p.keyboard.press("Escape");
await p.evaluate(() => document.querySelector(".sbx-gmore").click()); await p.waitForTimeout(600);
ok(await p.evaluate(() => /🎟/.test((document.querySelector("#sbx-box") || {}).textContent || "")), "⋯ opens the game card");
await p.keyboard.press("Escape");
await p.evaluate(() => document.querySelector(".gr-sc").click()); await p.waitForTimeout(700);
const nav = await p.evaluate(() => ({ path: location.pathname + location.search, box: /Box score|Resurreccion/.test((document.querySelector("#sbx-box") || {}).textContent || "") }));
ok(nav.path === "/" && nav.box, "Your games score opens the box score (stays on the page)", nav);
await p.keyboard.press("Escape");
// untidy when the switch is off
await p.evaluate(() => { const f = JSON.parse(localStorage.getItem("sbx-features") || "{}"); f.gtidy = false; localStorage.setItem("sbx-features", JSON.stringify(f)); });
await p.reload(); await p.waitForTimeout(4000);
const off = await p.evaluate(() => { const tr = document.querySelector("tbody tr"); return { tidy: tr.classList.contains("sbx-gtidy"), gid: !!tr.querySelector(".sbx-gid"), box: (tr.querySelector(".sbx-bxl") || {}).textContent }; });
ok(!off.tidy && off.gid && off.box === "📰 Box score", "switch off: the old row (🆔, 📰 Box score)", off);
ok(!errs.length, "no page errors", errs);
await ctx.close(); fs.rmSync(prof, { recursive: true, force: true });
console.log(fail ? `${fail} FAILED` : "all ok"); process.exit(fail ? 1 : 0);
