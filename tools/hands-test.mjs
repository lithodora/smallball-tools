// 🤚 Lefty check: scripts/hands.mjs' list, the hand on every card pack man, and the Club Kit's missing L on SmallBall's pages
// (stand-in page: 9 rows, some lefties SmallBall marks, some it forgets). usage: node tools/hands-test.mjs [--ext=folder] [--shots=folder]
import fs from "fs"; import os from "os"; import path from "path"; import { createRequire } from "module"; import { lastHands } from "../scripts/hands.mjs";
const require = createRequire(import.meta.url), arg = (k) => (process.argv.find((a) => a.startsWith("--" + k + "=")) || "").split("=").slice(1).join("=");
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const root = path.resolve(import.meta.dirname, ".."), ext = path.resolve(arg("ext") || path.join(root, "club-kit/extension")), shots = arg("shots");
const M = lastHands(root), l = JSON.parse(fs.readFileSync(root + "/docs/realstats/hands.json", "utf8")).l; ok(l.length > 1000 && l.every((x) => M.has(x)), "hands.json: " + l.length + " lefties of " + M.size + " men");
ok(M.get(4098527) === 1, "Ansem (club 1064) is a lefty");
const byId = (id) => { let e = (id ^ Math.imul(1, 2654435761)) >>> 0; e = Math.imul(e ^ (e >>> 16), 73244475) >>> 0; e = Math.imul(e ^ (e >>> 16), 73244475) >>> 0; return ((e ^ (e >>> 16)) >>> 0) % 8 === 0; };
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
// real men: 4 SmallBall forgets, 1 it marks, 1 made a righty with a ticket (by ID a lefty, but the box score says right), 1 stale (set by hand, the list is behind), 2 righties
const L = new Set(l), hid = l.filter(byId).slice(0, 4), marked = l.filter((x) => !byId(x))[0], stale = l.filter((x) => !byId(x))[1], back = [...M.keys()].find((x) => byId(x) && !L.has(x)), rt = [...M.keys()].filter((x) => !byId(x) && !L.has(x)).slice(0, 2);
const ids = [...hid, marked, back, stale, ...rt], want = ids.map((x) => (hid.includes(x) || x === marked ? 1 : 0)), POS = ["P", "C", "1B", "2B", "SS", "3B", "LF", "CF", "RF"];
const prof = (t) => ({ team_id: t, name: "Club " + t, mine: t === 101, league_id: 0, star10: 7, stars: 66, hat: 1, uni: 2, met: 40, roster: ids.map((id, i) => ({ slot: i, player_id: id, name: "Man " + i, lefty: id === marked, skin: 1, pose: "stance", position: POS[i], bats: i + 1, overall: 66, season: {}, career: { games: 10, at_bats: 40, hits: 10 } })) });
const page = `<!doctype html><title>SmallBall</title><style>.tag{border:1px solid #889;border-radius:4px;padding:0 4px;font-size:11px}</style><body style="background:#1b2230;color:#e5e7eb"><header class="top"><nav id="nav"><a href="#/">Home</a></nav></header><main id="view"></main><div id="pop"></div><script>
async function go(){const m=location.hash.match(/team\\/(\\d+)/);if(!m)return;const t=await(await fetch("/teams/"+m[1]+"/profile")).json();document.getElementById("view").innerHTML='<div class="teamhead"><h1>'+t.name+'</h1></div><h2>The squad</h2><table class="t squad"><tbody>'+t.roster.map(m=>'<tr class="man" data-pid="'+m.player_id+'"><td class="pos">'+m.position+'</td><td><b>'+m.name+'</b>'+(m.lefty?' <span class="tag">L</span>':'')+'</td></tr>').join("")+'</tbody></table>';
document.querySelectorAll("tr.man").forEach((r,i)=>r.onclick=()=>{const m=t.roster[i];document.getElementById("pop").innerHTML='<div class="box"><div class="pp-head"><div><h3>'+m.name+(m.lefty?' <span class="tag">L</span>':'')+'</h3></div></div></div>'})}
addEventListener("hashchange",go);go()</script>`;
const ctx = await pw.chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "hands-")), { executablePath: [process.env.CHROME, "/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((x) => x && fs.existsSync(x)), headless: false, viewport: { width: 1200, height: 900 }, args: ["--headless=new", "--no-sandbox", `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
await ctx.route("**/*", (r) => { const u = new URL(r.request().url()), j = (d) => r.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(d) }); let m;
  if (u.protocol === "chrome-extension:") return r.continue(); if (u.pathname.endsWith("/docs/realstats/hands.json")) return j({ v: 1, l });
  if (u.host !== "play.smallball.com") return r.abort(); if (u.pathname === "/account/me") return j({ account: { id: 5, nick: "Tester", email: "" }, teams: [{ team_id: 101, name: "Club 101", star10: 7 }] });
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/profile$/))) return j(prof(+m[1])); if (u.pathname === "/games/all") return j({ rows: [], more: false });
  if (u.pathname === "/") return r.fulfill({ contentType: "text/html", body: page }); return r.fulfill({ status: 404, contentType: "application/json", body: "{}" }); });
const p = await ctx.newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message)); await p.goto("https://play.smallball.com/"); await p.evaluate(() => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-popmode", "grumpy"); });
for (const [t, who] of [[101, "your own club"], [201, "another club"]]) {
  await p.goto("https://play.smallball.com/#/team/" + t); await p.reload(); await p.waitForSelector("tr.man"); await p.waitForTimeout(5000);
  const got = await p.evaluate(() => [...document.querySelectorAll("tr.man")].map((r) => [...r.querySelectorAll(".tag")].filter((x) => x.textContent === "L").length)); ok(JSON.stringify(got) === JSON.stringify(want), who + ": one L on each lefty, none on righties, a ticket is never argued with", got);
  if (shots) await p.screenshot({ path: path.join(shots, "squad-" + t + ".png") });
  await p.evaluate(() => { const r = document.querySelector("tr.man"); r.cells[0].click(); r.onclick(); }); await p.waitForTimeout(1800); if (process.env.DBG) console.log(await p.evaluate(() => document.getElementById("pop").innerHTML + "|" + document.querySelector("tr.man").outerHTML)); ok(await p.evaluate(() => document.querySelectorAll(".pp-head h3 .tag").length) === 1, who + ": the man's own pop-up shows it too");
}
ok(!errs.length, "no page errors", errs); await ctx.close(); process.exit(fail ? 1 : 0);
