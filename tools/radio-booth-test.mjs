// SmallBall Radio booth test: plays a scripted stand-in game (tools/radio-booth-fixture.html) with the Club Kit
// loaded in Chrome, records every line the booth puts on the air (the panel's captions), and reports who talked,
// for how long, how quickly Mack called each play, and any page errors.
//   node tools/radio-booth-test.mjs [extension dir] [--seed 7] [--innings 4] [--pace 4500] [--style pbp|show]
//        [--humor classic|comedy] [--air quiet|steady|nonstop] [--json out.json]
// With a radio that has the developer trace (1.97+), it also checks the conversations: no reply is heard unless the
// line before it in the same conversation was heard first, and it reports how many were finished or dropped, the
// gaps between comedy routines, and any line heard twice.
// Headless Chrome has no speech voices, so after a few tries the booth goes to captions-only, which keeps the
// same queue and timing rules (a line lasts 0.9 s + 45 ms a character). Playwright and Chrome are needed.
import { createRequire } from "module"; const require = createRequire(import.meta.url);
import fs from "fs"; import os from "os"; import path from "path";
const PW = ["/opt/node-tools/node_modules/playwright", "/opt/node22/lib/node_modules/playwright", "/opt/npm-tools/node_modules/playwright-core", "playwright"].find((m) => { try { require.resolve(m); return true; } catch (_) { return false; } });
const { chromium } = require(PW);
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : d; };
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ext = path.resolve(args[0] && !args[0].startsWith("--") ? args[0] : root + "/club-kit/extension");
const seed = +opt("seed", 7), innings = +opt("innings", 4), pace = +opt("pace", 4500), style = opt("style", "pbp"), out = opt("json", ""), humor = opt("humor", "classic"), air = opt("air", "nonstop");
// the stand-in game's rosters, as /games/{id} gives them: who hits and throws from which side (same names as the fixture)
const FIRST = ["Abe", "Ben", "Cal", "Dan", "Eli", "Finn", "Gus", "Hal", "Ike", "Jed", "Kip", "Lou", "Mo", "Ned", "Ollie", "Pete", "Quinn", "Ray"];
const LAST = ["Lowe", "Diaz", "Morrison", "Kowalski", "Brandt", "Okafor", "Yates", "Pruitt", "Navarro", "Sato", "Whitfield", "Cobb", "Rourke", "Abernathy", "Vance", "Lindqvist", "Mercer", "Tully"];
const roster = (o) => ({ cards: Array.from({ length: 9 }, (_, i) => ({ name: FIRST[o + i] + " " + LAST[o + i], leftHanded: (o + i) % 3 === 0 })) });
const GAME = { kind: "exhibition", home_name: "Hilltop Comets", away_name: "Riverside Otters", rosters: { away: roster(0), home: roster(9) } };
const fixture = fs.readFileSync(root + "/tools/radio-booth-fixture.html", "utf8");
const exe = ["/usr/bin/google-chrome", "/opt/pw-browsers/chromium"].find((x) => fs.existsSync(x));
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), "booth-")), { executablePath: exe, headless: true,
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
await ctx.route("https://play.smallball.com/**", (r) => { const u = r.request().url(); return u.includes("/training") ? r.fulfill({ contentType: "text/html", body: fixture }) : r.fulfill({ contentType: "application/json", body: /\/games\/1(\?|$)/.test(u) ? JSON.stringify(GAME) : "{}" }); });
const p = await ctx.newPage(), errs = [];
p.on("pageerror", (e) => errs.push(e.message));
await p.goto(`https://play.smallball.com/training?watch=1&seed=${seed}&pace=${pace}&innings=${innings}`);
await p.evaluate(([st, hu, ai]) => { localStorage.setItem("tk-radio-v1", JSON.stringify({ style: st, air: ai, humor: hu })); localStorage.setItem("sbx-radio-dev", "1"); }, [style, humor, air]);
await p.reload(); await p.waitForTimeout(2500);
// the booth's captions, as they go up
await p.evaluate(() => { window.__dev = []; document.addEventListener("sbx-radio-test-out", (e) => { try { window.__dev.push(JSON.parse(e.detail)); } catch (_) {} }); });
await p.evaluate(() => { window.__cap = []; let last = ""; setInterval(() => { const c = document.querySelector("#sbx-radio .rcap, #sbx-radio .mcap"); const t = c ? c.textContent.trim() : ""; if (t && t !== last) { last = t; window.__cap.push({ at: Date.now(), t }); } }, 50); });
if (!(await p.locator('[data-act="radio"]:visible').count())) { await p.evaluate(() => document.getElementById("sbx-radio-launch").click()); await p.waitForTimeout(400); }
await p.locator('[data-act="radio"]:visible').first().click();
await p.waitForTimeout(1000);
await p.evaluate(() => window.__start());
const t0 = Date.now();
while (!(await p.evaluate(() => window.__game.over)) && Date.now() - t0 < 60 * 60000) await p.waitForTimeout(5000);
await p.waitForTimeout(15000);
const { caps, log, start, dev } = await p.evaluate(() => ({ caps: window.__cap, log: window.__game.log, start: window.__game.started, dev: window.__dev }));
await ctx.close();
// who said what
const lines = caps.map((c) => { const m = /^(?:🔇\s*)?([^:]{2,24}):\s*(.*)$/.exec(c.t); return m ? { at: c.at, who: m[1].trim(), text: m[2] } : null; }).filter((x) => x && x.at >= start);
const per = {}; for (const l of lines) { const x = per[l.who] || (per[l.who] = { lines: 0, chars: 0 }); x.lines++; x.chars += l.text.length; }
const chars = Object.values(per).reduce((s, x) => s + x.chars, 0);
console.log(`Booth test · ${path.basename(path.dirname(ext))}/${path.basename(ext)} · seed ${seed}, ${innings} innings, a pitch every ${pace} ms, style ${style}`);
console.log(`${lines.length} lines on the air, ${(lines.reduce((s, l) => s + 0.9 + 0.045 * l.text.length, 0) / 60).toFixed(1)} minutes of talk in ${((log[log.length - 1].at - start) / 60000).toFixed(1)} minutes of game`);
for (const [w, x] of Object.entries(per).sort((a, b) => b[1].chars - a[1].chars)) console.log(`  ${w.padEnd(16)} ${String(x.lines).padStart(4)} lines  ${(100 * x.chars / chars).toFixed(1).padStart(5)}% of airtime`);
// how fast Mack called each play the log posted (the first Mack line after it, within 8 s)
const plays = log.filter((e) => !/end of/.test(e.text)); let called = 0, lag = [];
for (const e of plays) { const l = lines.find((x) => x.who === "Mack" && x.at >= e.at && x.at - e.at < 8000); if (l) { called++; lag.push(l.at - e.at); } }
lag.sort((a, b) => a - b);
console.log(`plays called by Mack within 8 s: ${called} of ${plays.length}; median ${lag[Math.floor(lag.length / 2)] || 0} ms after the log`);
// back-to-back repeats
const rep = lines.filter((l, i) => lines.findIndex((x) => x.text === l.text) !== i).length;
console.log(`repeated lines: ${rep}`);
console.log(`page errors: ${errs.length ? errs.join(" | ") : "none"}`);
// the conversations (developer trace)
let integ = [], convs = {}, routines = [], idRep = 0, comedyRep = 0;
if (dev && dev.length) {
  const heard = dev.filter((d) => d.kind === "heard" && d.at >= start), seen = new Map(), ids = new Map();
  for (const d of heard) {
    if (d.cs) {
      const c = convs[d.cs] || (convs[d.cs] = { kind: d.ck, n: d.cn, heard: [], skip: "" });
      if (d.ci > 0 && !c.heard.includes(d.ci - 1)) integ.push(`${d.ck}: line ${d.ci + 1} "${d.text.slice(0, 60)}" heard without line ${d.ci}`);
      c.heard.push(d.ci);
      if (d.ci === 0 && ["banter", "comedy", "guest", "netbanter", "chat"].includes(d.ck)) routines.push({ at: d.at, kind: d.ck });
    }
    if (d.lid) { const n = (ids.get(d.lid) || 0) + 1; ids.set(d.lid, n); if (n > 1) { idRep++; if (/^comedy/.test(d.lid)) comedyRep++; } }
    seen.set(d.text, (seen.get(d.text) || 0) + 1);
  }
  for (const d of dev.filter((x) => x.kind === "skip" && x.cs)) { const c = convs[d.cs] || (convs[d.cs] = { kind: d.ck, n: d.cn, heard: [], skip: "" }); c.skip = c.skip || d.why; }
  const all = Object.values(convs), done = all.filter((c) => c.heard.length === c.n), part = all.filter((c) => c.heard.length && c.heard.length < c.n), none = all.filter((c) => !c.heard.length);
  console.log(`conversations: ${all.length} queued, ${done.length} heard in full, ${part.length} cut short (${[...new Set(part.map((c) => c.skip))].join(", ") || "-"}), ${none.length} never started`);
  console.log(`conversation integrity: ${integ.length ? integ.length + " problem(s): " + integ.slice(0, 5).join(" | ") : "every reply followed the line it answers"}`);
  const gaps = routines.slice(1).map((r, i) => Math.round((r.at - routines[i].at) / 1000));
  console.log(`routines (banter, comedy, guest bits): ${routines.length}${gaps.length ? `, gaps ${Math.min(...gaps)}–${Math.max(...gaps)} s` : ""}; library lines heard twice: ${idRep}${comedyRep ? ` (comedy ${comedyRep})` : ""}`);
}
if (out) fs.writeFileSync(out, JSON.stringify({ seed, innings, pace, style, humor, per, lines, log, start, errs, dev, integ }, null, 1));
