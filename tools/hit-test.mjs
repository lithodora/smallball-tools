// ⚾ Hit! (smallball.club/hit/): plays the game on phone, sideways phone, iPad and computer sizes. Needs Chrome + playwright-core or playwright.
//   node tools/hit-test.mjs [screenshot folder] [part]     parts, to run side by side: sizes round timing tp catch pitch throw swipe me new parks sound eugene
import fs from "fs"; import http from "http"; import path from "path"; import { createRequire } from "module"; import { execSync } from "child_process";
const req = createRequire(import.meta.url); let pw = null;
for (const m of ["playwright-core", "playwright", execSync("npm root -g").toString().trim() + "/playwright", "/opt/node-tools/node_modules/playwright"]) { try { pw = req(m); break; } catch (_) {} }
if (!pw) { console.log("No playwright here."); process.exit(1); }
const shots = process.argv[2], only = process.argv[3], part = (n) => !only || only === n; let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
const TY = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg" };
const srv = http.createServer((q, r) => { let f = path.join("docs", decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TY[path.extname(f)] || "application/octet-stream" }); r.end(e ? "" : d); }); });
await new Promise((r) => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/hit/`;
const b = await pw.chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined, args: ["--no-sandbox"] });
const open = async (w, h, d, q = "", o = {}) => { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: d, ...o }); const out = []; await c.route((u) => u.hostname !== "localhost", (r) => { out.push(r.request().url()); r.abort(); }); const p = await c.newPage(); p.errs = []; p.out = out; p.on("pageerror", (e) => p.errs.push(e.message)); await p.goto(U + q); await p.waitForSelector("#start:not([hidden])", { timeout: 15000 }); await p.waitForTimeout(700); return p; };
const snap = (p, n) => shots && p.screenshot({ path: `${shots}/${n}.png` });
const over = (p, a, z) => p.evaluate(([a, z]) => { const r = (s) => document.querySelector(s).getBoundingClientRect(), A = r(a), Z = r(z); return A.left < Z.right && Z.left < A.right && A.top < Z.bottom && Z.top < A.bottom; }, [a, z]);
const waitFor = (p, s) => p.waitForFunction((s) => document.querySelector("#say b").textContent.match(new RegExp(s)), s, { timeout: 9000, polling: 30 });

if (part("sizes")) await Promise.all([["phone", 390, 760, 2], ["phone-small", 320, 568, 2], ["sideways", 760, 360, 2], ["ipad", 820, 1180, 2], ["computer", 1366, 768, 1]].map(async ([n, w, h, d]) => {
  const p = await open(w, h, d); await snap(p, n + "-start");
  const inside = await p.evaluate(() => { const g = document.querySelector("#game").getBoundingClientRect(), r = document.querySelector("#play").getBoundingClientRect(); return r.top >= g.top && r.bottom <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth && r.height >= 44; });
  ok(inside, n + ": Play is on the screen, nothing hangs off the side");
  ok(!(await over(p, ".ctl", ".tools")), n + ": the buttons on top aren't covered");
  await p.click("#lv button:nth-child(1)"); await p.click("#play"); await p.waitForTimeout(900); await snap(p, n + "-tee");
  ok(!(await over(p, "#score", ".tools")), n + ": score and buttons don't overlap"); ok(await p.evaluate(() => { const r = document.querySelector("#score").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), n + ": the score fits");
  ok(!(await over(p, "#cv", "#swing")) || w > h, n + ": the swing button doesn't cover the park");
  await p.click("#swing"); await waitFor(p, "BOOM|Nice"); await p.waitForTimeout(700); await snap(p, n + "-fly"); await waitFor(p, "[A-Z]"); 
  ok(await p.locator("#dots .hr, #dots .hit").count() === 1 || await p.waitForSelector("#dots .hr, #dots .hit", { timeout: 4000 }).then(() => true, () => false), n + ": two taps and the ball is hit"); ok(await p.evaluate(() => getComputedStyle(document.querySelector("#swing")).backgroundColor) === "rgb(21, 128, 61)", n + ": the swing button stays green"); ok(!p.errs.length, n + ": no errors " + p.errs);
  await p.context().close();
}));

if (part("round")) { // a whole round, a team, and what gets remembered
  const p = await open(390, 760, 1);
  await p.click("#lv button:nth-child(1)"); await p.click("#play");
  for (let i = 0; i < 10; i++) { await p.waitForFunction((n) => document.querySelectorAll("#dots .hr,#dots .hit,#dots .miss").length === n && !document.querySelector("#say b").textContent, i, { timeout: 9000, polling: 30 }); await p.keyboard.press("Space"); }
  await p.waitForSelector("#start:not([hidden])", { timeout: 9000 }); ok(/homer/.test(await p.innerText("#title")) && /best/i.test(await p.innerText("#whobest")), "ten swings with the space bar end the round: " + await p.innerText("#title")); await snap(p, "over");
  await p.click("#pick"); await snap(p, "guys-house"); await p.fill("#q", "zzzzzz"); await p.click("#find button"); await p.waitForFunction(() => /No team/.test(document.querySelector("#hits").textContent)); ok(true, "a club that isn't there says so");
  const C = 1008, men = JSON.parse(fs.readFileSync("docs/realstats/all/names.json")).p.filter((r) => r[2] === C);
  await p.fill("#q", String(C)); await p.click("#find button"); await p.waitForFunction((n) => document.querySelectorAll("#grid button").length === n && !document.querySelector("#hits").textContent, men.length); await snap(p, "guys-team");
  await p.click("#grid button:nth-child(3)"); await p.click("#look button:nth-child(4)"); const who = (await p.locator("#grid [aria-pressed=true]").innerText()).split("\n")[0].trim(); await p.click("#done"); await p.waitForFunction((w) => document.querySelector("#who").textContent === w, who, { timeout: 3000 }).catch(() => {}); ok(await p.innerText("#who") === who, "my own team loads and my guy is up: " + who);
  await p.reload(); await p.waitForSelector("#start:not([hidden])"); ok(await p.innerText("#who") === who, "he's still up after a reload"); await snap(p, "team-start");
  ok(p.out.every((u) => /fonts\.g|\/looks|bot\.bamafan425/.test(u)), "asks no other site for anything (fonts and the menu bar aside) " + [...new Set(p.out.map((u) => new URL(u).host))]);
  await p.click("#grown"); for (const k of "1234") await p.click(`#gkeys [data-k="${k}"]`); await p.click("#forget"); ok(await p.evaluate(() => !Object.keys(localStorage).some((k) => k.startsWith("hit-"))), "Start over clears this device");
  ok(!p.errs.length, "no errors " + p.errs); await p.context().close();
}
if (part("timing")) { // timing: good, early and never, at every pitched level
  await Promise.all([[1, 1700], [2, 1200], [3, 850]].map(async ([l, T]) => {
    const p = await open(390, 760, 1, "", { reducedMotion: l === 2 ? "reduce" : "no-preference" }); await p.click(`#lv button:nth-child(${l + 1})`);
    await p.click("#play"); await p.waitForTimeout(1150); await p.keyboard.press("Space"); await waitFor(p, "Whoosh"); ok(/later/.test(await p.innerText("#say span")), `level ${l + 1}: way too early misses and says so`);
    await p.waitForFunction(() => !document.querySelector("#say b").textContent, null, { polling: 30 }); await waitFor(p, "Get the next"); ok(await p.locator("#dots .miss").count() === 2, `level ${l + 1}: letting it go by counts as a miss`); if (l === 1) await snap(p, "miss");
    ok(!p.errs.length, `level ${l + 1}: no errors ${p.errs}`); await p.context().close();
  }));
}
if (part("timing")) { const p = await open(1366, 768, 1, "?club=999999999"); ok(await p.innerText("#who") === "Abe", "a bad club in the link still plays"); await p.click("#play"); await p.click("#stop"); ok(await p.isVisible("#start"), "Stop goes back to the start"); await p.click("#big"); await p.waitForTimeout(300); ok(await p.evaluate(() => document.querySelector("#game").getBoundingClientRect().top === 0), "Full screen fills the screen"); await p.context().close(); }
if (part("tp")) { // TP: swings use it up, tired men nap, and only a grown-up can change it
  const p = await open(390, 760, 1), pinIn = async (n) => { await p.click("#grown"); for (const k of n) await p.click(`#gkeys [data-k="${k}"]`); };
  await p.click("#lv button"); await p.click("#play"); await p.waitForTimeout(500); await p.click("#swing"); await p.waitForSelector("#dots .hr,#dots .hit", { timeout: 6000 }); await p.click("#stop");
  const v = () => p.evaluate(() => JSON.parse(localStorage.getItem("hit-tp")).v); ok((await v())[0] === 95, "one swing on Regular uses 5 TP");
  await pinIn("2468"); ok(await p.isVisible("#gset"), "the first PIN typed becomes the PIN"); await snap(p, "grown"); await p.click("#gspeed button:nth-child(3)"); await p.click("#gdone");
  await pinIn("1111"); ok(!(await p.isVisible("#gset")) && /not it/.test(await p.innerText("#gask")), "a wrong PIN stays out"); await snap(p, "pin"); await p.click("#gdone");
  await p.evaluate(() => localStorage.setItem("hit-tp", JSON.stringify({ at: Date.now(), v: [10, 100, 0, 0, 0, 0] }))); await p.reload(); await p.waitForSelector("#start:not([hidden])");
  await p.click("#play"); await p.waitForTimeout(500); await p.click("#swing"); await p.waitForSelector("#start:not([hidden])", { timeout: 9000 }); ok(/of TP/.test(await p.innerText("#whobest")) && /Next guy/.test(await p.innerText("#play")), "out of TP ends the round and he naps"); await snap(p, "nap");
  await p.click("#play"); ok(await p.innerText("#who") === "Bo", "Next guy up brings the next man with TP");
  await p.evaluate(() => localStorage.setItem("hit-tp", JSON.stringify({ at: Date.now(), v: [0, 0, 0, 0, 0, 0] }))); await p.reload(); await p.waitForSelector("#start:not([hidden])"); ok(await p.isDisabled("#play") && /morning/.test(await p.innerText("#whobest")), "a tired team is done until morning"); await snap(p, "tired");
  await p.click("#pick"); await p.fill("#q", "1064"); await p.click("#find button"); await p.waitForFunction(() => document.querySelectorAll("#grid button").length === 12); ok(await p.locator("#grid small", { hasText: "Napping" }).count() === 6, "switching teams doesn't refill those spots"); await p.click("#done");
  await pinIn("2468"); await p.click("#gfull"); await p.click("#gdone"); ok(!(await p.isDisabled("#play")), "Fill everybody up works");
  await p.evaluate(() => localStorage.setItem("hit-tp", JSON.stringify({ at: Date.now() - 864e5, v: [0, 0, 0, 0, 0, 0] }))); await p.reload(); await p.waitForSelector("#start:not([hidden])"); ok(!(await p.isDisabled("#play")), "the next morning they're all full"); ok(!p.errs.length, "TP: no errors " + p.errs); await p.context().close();
}
// Catch: find the gold ring on the picture, like a player does. Gives page spots: the middle and how wide it is.
const ring = (p) => p.evaluate(() => { const v = document.querySelector("#cv"), r = v.getBoundingClientRect(), d = v.getContext("2d").getImageData(0, 0, v.width, v.height).data; let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] === 255 && d[i + 1] === 198 && d[i + 2] === 41) { const x = i / 4 % v.width, y = i / 4 / v.width | 0; n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const k = r.width / v.width; return n > 40 ? { x: r.left + (x0 + x1) / 2 * k, y: r.top + (y0 + y1) / 2 * k, w: (x1 - x0) * k } : null; });
const ringUp = async (p) => { for (let i = 0; i < 80; i++) { const r = await ring(p); if (r) return r; await p.waitForTimeout(50); } return null; };
const doneN = (p, n) => p.waitForFunction((n) => document.querySelectorAll("#dots .hr,#dots .hit,#dots .miss").length >= n, n, { timeout: 12000, polling: 30 });
if (part("catch")) await Promise.all([0, 1, 2].map(async (l) => {
  const p = await open(390, 760, 1, "?game=catch"); await p.click(`#lv button:nth-child(${l + 1})`); await p.click("#play"); if (l === 1) await snap(p, "catch-wait");
  for (let i = 1; i <= 3; i++) { await ringUp(p); const until = Date.now() + 5000; while (Date.now() < until && await p.locator("#dots .hr,#dots .hit,#dots .miss").count() < i) { const r = await ring(p); if (r) { await p.mouse.move(r.x, r.y); await p.mouse.down(); await p.mouse.up(); } await p.waitForTimeout(120); } await snap(p, `catch-${l}-${i}`); await p.waitForTimeout(1300); }
  ok(await p.locator("#dots .hr,#dots .hit").count() >= 3, `catch level ${l + 1}: touching the ring makes the catch`);
  if (l !== 1) { ok(!p.errs.length, `catch level ${l + 1}: no errors ${p.errs}`); return p.context().close(); }
  await doneN(p, 4); ok(await p.locator("#dots .miss").count() === 1, "standing still drops one in"); await p.click("#stop"); ok(await p.isVisible("#start") && !p.errs.length, "Stop works in Catch " + p.errs); await p.context().close();
}));
if (part("catch")) { // a dive: stop just short of the ring, then tap when it says so
  const p = await open(390, 760, 1, "?game=catch"); await p.click("#lv button:nth-child(2)"); await p.click("#play"); let dove = false;
  for (let i = 1; i <= 6 && !dove; i++) { await p.waitForTimeout(700); let r = await ringUp(p), t = Date.now(); while (r && Date.now() - t < 5000 && await p.locator("#dots .hr,#dots .hit,#dots .miss").count() < i) { r = await ring(p); if (await p.innerText("#say b") === "DIVE!") { await p.mouse.down(); await p.mouse.up(); await snap(p, "catch-dive"); await p.waitForTimeout(400); } else if (r) { await p.mouse.move(r.x + r.w * .8, r.y); await p.mouse.down(); await p.mouse.up(); } if (/DIVING/.test(await p.innerText("#say b"))) { dove = true; await snap(p, "catch-dove"); break; } await p.waitForTimeout(40); } }
  ok(dove && !p.errs.length, "just short of it, a tap dives for it " + p.errs); await p.context().close();
}
// Pitch: the mitt is the gold ring's middle. Draws from the mound to it, bent by b pixels
const pitch = async (p, b, off = 0) => { const r = await ringUp(p), v = await p.locator("#cv").boundingBox(), x0 = v.x + v.width / 2, y0 = v.y + v.height * .3; await p.mouse.move(x0, y0); await p.mouse.down(); for (let i = 1; i <= 10; i++) { const u = i / 10; await p.mouse.move(x0 + (r.x + off - x0) * u + b * Math.sin(u * Math.PI), y0 + (r.y - y0) * u); await p.waitForTimeout(16); } await p.mouse.up(); };
const ready = (p, n) => p.waitForFunction((n) => document.querySelectorAll("#dots .hr,#dots .hit,#dots .miss").length === n && !/Strike|out|Ball!|hit it|slow/.test(document.querySelector("#say b").textContent), n, { timeout: 9000, polling: 30 });
if (part("pitch")) await Promise.all([0, 1, 2, 3].map(async (l) => {
  const p = await open(l === 3 ? 1366 : 390, 760, 1, "?game=pitch"), good = () => p.locator("#dots .hr,#dots .hit").count(); await p.click(`#lv button:nth-child(${l + 1})`); await p.click("#play"); await p.waitForTimeout(700); await snap(p, "pitch-" + l);
  if (l === 0) { await p.mouse.move(60, 300); await p.mouse.down(); await p.mouse.move(30, 380, { steps: 3 }); await p.mouse.up(); await ready(p, 1); ok(await good() === 1, "pitch level 1: any flick down is a strike"); await p.mouse.click(200, 300); await p.waitForTimeout(300); ok(/Draw it down/.test(await p.innerText("#say")), "a tap says how"); }
  if (l === 1) { for (let i = 0; i < 3; i++) { await pitch(p, 0); if (i === 2) { await waitFor(p, "out"); await snap(p, "pitch-out"); } await ready(p, i + 1); } ok(await good() === 3, "pitch level 2: three on the mitt strikes him out"); await pitch(p, 0, 90); await waitFor(p, "Ball!"); ok(true, "well wide is a ball"); }
  if (l === 2) { await pitch(p, 60); await waitFor(p, "Strike one"); ok(/curve/i.test(await p.innerText("#say span")), "pitch level 3: a bent line is a curve"); await snap(p, "pitch-curve"); await ready(p, 1); const r = await ring(p), v = await p.locator("#cv").boundingBox(); await pitch(p, 0, v.width / 2 - r.x); await waitFor(p, "hit it"); await p.waitForTimeout(400); await snap(p, "pitch-bat"); ok(true, "a straight one down the middle gets hit"); }
  if (l === 3) { for (let i = 0; i < 4; i++) { const c = /Curve/.test(await p.innerText("#say b")); await pitch(p, c ? 70 : 0); await ready(p, i + 1); } ok(await good() === 4, "pitch level 4: throwing what's called works"); const c = /Curve/.test(await p.innerText("#say b")); await pitch(p, c ? 0 : 70); await p.waitForFunction(() => /wanted/.test(document.querySelector("#say span").textContent), null, { timeout: 4000, polling: 30 }); ok(true, "the wrong pitch doesn't"); await waitFor(p, "Too slow"); ok(true, "the clock runs out"); await ready(p, 6); await p.keyboard.press("Space"); await p.waitForFunction(() => document.querySelectorAll("#dots .hr,#dots .hit,#dots .miss").length === 7, null, { timeout: 4000 }); ok(true, "the space bar throws too"); }
  ok(!p.errs.length, `pitch level ${l + 1}: no errors ${p.errs}`); await p.context().close();
}));
if (part("eugene")) {   // eight balls that all come down in one corner: Eugene is well clear of every one, and pops up in the old holes
  const p = await open(390, 760, 2, "?game=hit"); await p.evaluate(() => { const r = Math.random; Math.random = () => .61 + r() * .39; delete document.querySelector("#game").dataset.eug; }); await p.click("#lv button:nth-child(1)"); await p.click("#play"); const far = [];
  for (let i = 1; i <= 8; i++) { await p.waitForTimeout(250); await p.keyboard.press("Space"); await doneN(p, i); far.push(+await p.evaluate(() => document.querySelector("#game").dataset.eug)); if (i === 5) { await p.waitForTimeout(300); await snap(p, "eugene-by"); await p.waitForTimeout(1100); } else await p.waitForTimeout(1400); if (i === 6) { await p.waitForTimeout(300); await p.keyboard.press("Space"); await p.waitForTimeout(650); await snap(p, "eugene-up"); await doneN(p, 7); far.push(+await p.evaluate(() => document.querySelector("#game").dataset.eug)); await p.waitForTimeout(1400); i = 7; } }
  ok(far.length === 8 && Math.min(...far) >= 35, "no ball ever lands near Eugene: " + far); ok(!p.errs.length, "Eugene: no errors " + p.errs); await p.context().close();
}
if (part("sound")) {   // the crowd clips load on the first tap, cheer a homer, and stay quiet with sound off
  const p = await open(390, 760, 1, "?game=hit"); await p.click("#lv button:nth-child(1)"); await p.click("#play"); await p.keyboard.press("Space"); await p.waitForTimeout(900); const n = await p.evaluate(() => performance.getEntriesByType("resource").filter((r) => /sfx\/\w+\.mp3$/.test(r.name) && r.responseStatus === 200).length);
  ok(n === 6, "six crowd clips load after the first tap: " + n); let k; for (let i = 0; i < 6 && !k; i++) { await p.waitForTimeout(2600); k = await p.evaluate(() => document.querySelector("#game").dataset.crowd); if (!k) await p.keyboard.press("Space"); } ok(/homer|claps/.test(k), "the crowd answers a hit: " + k);
  await p.click("#snd"); await p.evaluate(() => { delete document.querySelector("#game").dataset.crowd; }); await p.waitForTimeout(1500); await p.keyboard.press("Space"); await p.waitForTimeout(2600); ok(!await p.evaluate(() => document.querySelector("#game").dataset.crowd) && !p.errs.length, "sound off means no crowd " + p.errs); await p.context().close();
}
if (part("throw")) await Promise.all([0, 1, 2, 3].map(async (l) => {   // Throw: tap the gold glow (the last level turns the helper on to find it)
  const p = await open(l === 2 ? 1366 : 390, 760, 1, "?game=throw"), good = () => p.locator("#dots .hr,#dots .hit").count(), all = () => p.locator("#dots .hr,#dots .hit,#dots .miss").count(), glow = async () => { const v = await p.locator("#cv").boundingBox(), r = await ring(p); return r && r.w > 14 && r.y > v.y + 100 ? r : null; };
  if (l === 3) { await p.click("#gear"); await p.click("#sring button:nth-child(2)"); await p.click("#sdone"); }
  await p.click(`#lv button:nth-child(${l + 1})`); await p.click("#play"); await p.waitForTimeout(700); await snap(p, "throw-" + l);
  for (let i = 1; i <= 4; i++) { const until = Date.now() + 7000; while (await all() < i && Date.now() < until) { const r = await glow(); if (r && await all() < i) { await p.mouse.click(r.x, r.y); await p.waitForTimeout(l > 1 ? 120 : 200); } else await p.waitForTimeout(40); } if (i === 1) { await p.waitForTimeout(150); await snap(p, "throw-out-" + l); } }
  ok(await good() === 4, `throw level ${l + 1}: tapping the glowing base gets him`); if (l > 1) ok(await p.locator("#dots .hr").count() >= 3, `throw level ${l + 1}: double plays can be turned: ${await p.locator("#dots .hr").count()} of 4`);
  if (l === 1) { await p.waitForFunction(() => document.querySelectorAll("#dots .miss").length === 1, null, { timeout: 12000 }); ok(true, "no throw and he's safe"); }
  if (l === 0) { await p.waitForTimeout(1500); await p.keyboard.press("ArrowUp"); await p.waitForFunction(() => document.querySelectorAll("#dots .hr,#dots .hit").length === 5, null, { timeout: 6000 }); ok(true, "throw level 1: any base gets him, arrow keys too"); }
  ok(!p.errs.length, `throw level ${l + 1}: no errors ${p.errs}`); await p.context().close();
}));
if (part("swipe")) { // with a real finger: swiping on the park or the button swings, a tap does too, and dragging him around never scrolls the page away
  const p = await open(390, 760, 1, "", { hasTouch: true, isMobile: true }), t = await p.context().newCDPSession(p), touch = (type, x, y) => t.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] }), swipe = async (x, y, dx, dy) => { await touch("touchStart", x, y); for (let i = 1; i <= 6; i++) { await touch("touchMove", x + dx * i / 6, y + dy * i / 6); await p.waitForTimeout(12); } await touch("touchEnd"); };
  await p.click("#lv button:nth-child(2)"); await p.click("#play"); ok(await p.innerText("#swing") === "SWIPE!", "swipe is the normal way to bat"); const cvb = await p.locator("#cv").boundingBox(), sw = await p.locator("#swing").boundingBox();
  const at = async (n) => { await p.waitForFunction((n) => document.querySelectorAll("#dots .hr,#dots .hit,#dots .miss").length === n && !document.querySelector("#say b").textContent, n, { timeout: 9000, polling: 20 }); await p.waitForTimeout(1050 + 1700 - 200); };
  await at(0); await swipe(195, cvb.y + 330, 10, -140); await p.waitForTimeout(60); await snap(p, "swipe"); await doneN(p, 1); await at(1); await swipe(sw.x + 60, sw.y + 40, 150, -30); await doneN(p, 2); await at(2); await touch("touchStart", 195, 400); await p.waitForTimeout(40); await touch("touchEnd"); await doneN(p, 3);
  ok(await p.locator("#dots .hr,#dots .hit").count() === 3, "swipes on the park and the button, and a quick tap, all hit it"); await p.click("#stop"); await p.click("#modes button:nth-child(2)"); await p.click("#play"); const r = await ringUp(p); await touch("touchStart", 195, 620); let k = 0, seen = 0;
  const man = () => p.evaluate(() => { const v = document.querySelector("#cv"), r = v.getBoundingClientRect(), d = v.getContext("2d").getImageData(0, 0, v.width, v.height).data; let x = 0, y = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 40 && d[i + 1] > 50 && d[i + 1] < 110 && d[i + 2] > 170) { const q = i / 4; if ((q / v.width | 0) < v.height * .3) continue; x += q % v.width; y += q / v.width | 0; n++; } const k = r.width / v.width; return n ? { x: r.left + x / n * k, y: r.top + y / n * k + 25 } : null; });
  for (; k < 90 && await p.locator("#dots .hr,#dots .hit,#dots .miss").count() < 1; k++) { const q = await ring(p), m = await man(); if (k < 10) await touch("touchMove", 195 + 60 * Math.sin(k / 1.6), 620 - 30 * Math.cos(k / 2)); else if (q && m) { const dx = q.x - m.x, dy = q.y - m.y, n = Math.hypot(dx, dy) || 1, f = Math.min(50, n * 1.2) / n; await touch("touchMove", 195 + dx * f, 620 + dy * f); } else await touch("touchMove", 195, 620); if (k === 9 || k === 22) await snap(p, "carve" + (k > 9 ? 2 : "")); await p.waitForTimeout(25); }
  ok(await p.locator("#dots .hr,#dots .hit").count() === 1, "steering with the thumb makes the catch");
  await touch("touchEnd"); ok(k > 20 && !p.errs.length, "one long drag keeps steering him " + p.errs); await p.context().close();
}
if (part("me")) { // a kid's own player
  const p = await open(390, 760, 1); await p.click("#pick"); await p.click("#mebtn"); await p.fill("#mename", "  Rocket   Kid "); await p.click("#mehat [aria-label=Pink]"); await p.click("#meuni [aria-label=Teal]"); await p.click("#mebat button:nth-child(1)"); await p.click("#look button:nth-child(4)"); await snap(p, "me"); await p.click("#done"); { await p.waitForFunction(() => document.querySelector("#who").textContent !== "Abe", null, { timeout: 2000 }).catch(() => {}); const w = await p.innerText("#who"); ok(w === "Rocket Kid", "my own player is up: " + w); }
  await p.reload(); await p.waitForSelector("#start:not([hidden])"); ok(await p.innerText("#who") === "Rocket Kid", "still up after a reload"); await p.click("#lv button"); await p.click("#play"); await p.waitForTimeout(500); await snap(p, "me-bat"); await p.click("#swing"); await doneN(p, 1); ok(await p.evaluate(() => JSON.parse(localStorage.getItem("hit-tp")).v[60]) === 95, "my own TP goes down"); await p.click("#stop");
  await p.click("#pick"); await p.fill("#q", "1064"); await p.click("#find button"); await p.waitForFunction(() => document.querySelectorAll("#grid button").length === 12); ok(await p.isVisible("#mebtn") && /Rocket Kid/.test(await p.innerText("#mebtn")), "I'm still there on another team"); await p.click("#mebtn"); await p.fill("#mename", ""); await p.click("#done"); await p.waitForTimeout(150); ok(await p.innerText("#who") === "Me", "no name is fine too");
  ok(p.out.every((u) => !/Rocket/i.test(decodeURIComponent(u))), "the name goes nowhere"); await p.click("#grown"); for (const k of "1234") await p.click(`#gkeys [data-k="${k}"]`); await p.click("#forget"); await p.click("#pick"); ok(/That's me/.test(await p.innerText("#mebtn")) && !(await p.isVisible("#mebox")), "Start over forgets me"); ok(!p.errs.length, "no errors " + p.errs); await p.context().close();
}
if (part("new")) { // the check-in, settings, swipe and the grown-ups' new switches
  const p = await open(390, 760, 1), round = async () => { for (let i = 0; i < 10; i++) { await p.waitForFunction((n) => document.querySelectorAll("#dots .hr,#dots .hit,#dots .miss").length === n && !document.querySelector("#say b").textContent, i, { timeout: 9000, polling: 30 }); await p.keyboard.press("Space"); } await p.waitForSelector("#start:not([hidden])", { timeout: 9000 }); };
  await p.click("#lv button:nth-child(3)"); await p.click("#play"); await round(); ok(await p.isVisible("#ask"), "a round of a new level asks how it was"); await snap(p, "ask");
  await p.click("#askb [data-v='-1']"); ok(!(await p.isVisible("#ask")) && /slower/.test(await p.innerText("#lvt")), "Too hard makes it slower"); ok(await p.evaluate(() => JSON.parse(localStorage.getItem("hit-tune")).hit2) === -1, "for that game and level only");
  await p.click("#gear"); ok(/11% slower/.test(await p.innerText("#sspeedt")), "Settings shows the speed: " + await p.innerText("#sspeedt")); await p.click("#sswing button:nth-child(2)"); await snap(p, "settings"); await p.click("#sdone");
  await p.click("#lv button:nth-child(1)"); await p.click("#play"); await p.waitForTimeout(500); const r = await p.locator("#swing").boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2;
  await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 60, y - 40, { steps: 3 }); await p.mouse.up(); await doneN(p, 1); ok(true, "a swipe swings"); await p.click("#stop");
  const pinIn = async () => { await p.click("#grown"); for (const k of "1357") await p.click(`#gkeys [data-k="${k}"]`); };
  await pinIn(); ok(/1 round/.test(await p.innerText("#gtoday")) && /All-Star: too hard/.test(await p.innerText("#gsaid")), "grown-ups see today's play and the answers"); await p.locator("#gsaid").scrollIntoViewIfNeeded(); await snap(p, "grown-new");
  await p.click("#ggames button:nth-child(2)"); await p.click("#ggames button:nth-child(3)"); await p.click("#ggames button:nth-child(4)"); ok(await p.isDisabled("#ggames button:nth-child(1)"), "one game always stays on"); await p.click("#glvls button:nth-child(4)"); await p.click("#gteam button:nth-child(2)"); await p.click("#gdone"); await p.waitForTimeout(200);
  ok(!(await p.isVisible("#modes")) && await p.locator("#lv button:visible").count() === 3, "games and levels a grown-up turned off are gone"); await p.click("#pick"); ok(!(await p.isVisible("#find")), "no switching teams either"); await p.click("#done"); ok(!p.errs.length, "no errors " + p.errs); await p.context().close();
}
if (part("parks")) { // every park: a homer clears the wall, and it draws
  const L = JSON.parse(fs.readFileSync("docs/hit/parks.json")).parks, p = await open(390, 760, 1);
  await p.click("#ppick"); await p.waitForTimeout(500); await snap(p, "parks"); ok(await p.locator("#pgrid button").count() === L.length + 1, L.length + " parks and Surprise me"); await p.click("#pgrid button:nth-child(3)"); await p.reload(); await p.waitForSelector("#start:not([hidden])"); await p.click("#ppick"); ok(await p.locator("#pgrid button:nth-child(3)[aria-pressed=true]").count() === 1, "the park is remembered"); await p.context().close();
  for (let i = 0; i < L.length; i += 5) await Promise.all(L.slice(i, i + 5).map(async (k) => {
    const p = await open(390, 760, 1, "?park=" + k.f, {}); await p.evaluate(() => { let n = 0; Math.random = () => [.1, .5, .5][n++ % 3]; });
    await p.click("#lv button"); await p.click("#play"); await p.waitForTimeout(1300); await snap(p, "park-" + k.f); await p.click("#swing"); await p.waitForFunction((w) => document.querySelector("#say b").textContent === w, k.hr, { timeout: 6000, polling: 30 }).catch(() => {});
    await p.waitForTimeout(150); await snap(p, "park-" + k.f + "-hr"); const ft = +(await p.innerText("#say span")).replace(/\D/g, ""); ok(ft >= 400 && ft < 560 && !p.errs.length, `${k.name}: ${ft} feet, ${k.hr} ${p.errs}`); await p.context().close();
  }));
}
await b.close(); srv.close(); console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
