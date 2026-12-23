// ⚾ Hit! (smallball.club/hit/): plays the game on phone, sideways phone, iPad and computer sizes. Needs Chrome + playwright-core or playwright.
//   node tools/hit-test.mjs [screenshot folder]
import fs from "fs"; import http from "http"; import path from "path"; import { createRequire } from "module"; import { execSync } from "child_process";
const req = createRequire(import.meta.url); let pw = null;
for (const m of ["playwright-core", "playwright", execSync("npm root -g").toString().trim() + "/playwright", "/opt/node-tools/node_modules/playwright"]) { try { pw = req(m); break; } catch (_) {} }
if (!pw) { console.log("No playwright here."); process.exit(1); }
const shots = process.argv[2]; let fails = 0; const ok = (c, w) => { console.log((c ? "✅ " : "❌ ") + w); if (!c) fails++; };
const TY = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg" };
const srv = http.createServer((q, r) => { let f = path.join("docs", decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TY[path.extname(f)] || "application/octet-stream" }); r.end(e ? "" : d); }); });
await new Promise((r) => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/hit/`;
const b = await pw.chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined, args: ["--no-sandbox"] });
const open = async (w, h, d, q = "", o = {}) => { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: d, ...o }); const out = []; await c.route((u) => u.hostname !== "localhost", (r) => { out.push(r.request().url()); r.abort(); }); const p = await c.newPage(); p.errs = []; p.out = out; p.on("pageerror", (e) => p.errs.push(e.message)); await p.goto(U + q); await p.waitForSelector("#start:not([hidden])", { timeout: 15000 }); await p.waitForTimeout(700); return p; };
const snap = (p, n) => shots && p.screenshot({ path: `${shots}/${n}.png` });
const over = (p, a, z) => p.evaluate(([a, z]) => { const r = (s) => document.querySelector(s).getBoundingClientRect(), A = r(a), Z = r(z); return A.left < Z.right && Z.left < A.right && A.top < Z.bottom && Z.top < A.bottom; }, [a, z]);
const waitFor = (p, s) => p.waitForFunction((s) => document.querySelector("#say b").textContent.match(new RegExp(s)), s, { timeout: 9000, polling: 30 });

await Promise.all([["phone", 390, 760, 2], ["phone-small", 320, 568, 2], ["sideways", 760, 360, 2], ["ipad", 820, 1180, 2], ["computer", 1366, 768, 1]].map(async ([n, w, h, d]) => {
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

{ // a whole round, a team, and what gets remembered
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
{ // timing: good, early and never, at every pitched level
  await Promise.all([[1, 1700], [2, 1200], [3, 850]].map(async ([l, T]) => {
    const p = await open(390, 760, 1, "", { reducedMotion: l === 2 ? "reduce" : "no-preference" }); await p.click(`#lv button:nth-child(${l + 1})`);
    await p.click("#play"); await p.waitForTimeout(1150); await p.keyboard.press("Space"); await waitFor(p, "Whoosh"); ok(/later/.test(await p.innerText("#say span")), `level ${l + 1}: way too early misses and says so`);
    await p.waitForFunction(() => !document.querySelector("#say b").textContent, null, { polling: 30 }); await waitFor(p, "Get the next"); ok(await p.locator("#dots .miss").count() === 2, `level ${l + 1}: letting it go by counts as a miss`); if (l === 1) await snap(p, "miss");
    ok(!p.errs.length, `level ${l + 1}: no errors ${p.errs}`); await p.context().close();
  }));
}
{ const p = await open(1366, 768, 1, "?club=999999999"); ok(await p.innerText("#who") === "Abe", "a bad club in the link still plays"); await p.click("#play"); await p.click("#stop"); ok(await p.isVisible("#start"), "Stop goes back to the start"); await p.click("#big"); await p.waitForTimeout(300); ok(await p.evaluate(() => document.querySelector("#game").getBoundingClientRect().top === 0), "Full screen fills the screen"); await p.context().close(); }
{ // TP: swings use it up, tired men nap, and only a grown-up can change it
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
{ // every park: a homer clears the wall, and it draws
  const L = JSON.parse(fs.readFileSync("docs/hit/parks.json")).parks, p = await open(390, 760, 1);
  await p.click("#ppick"); await p.waitForTimeout(500); await snap(p, "parks"); ok(await p.locator("#pgrid button").count() === L.length + 1, L.length + " parks and Surprise me"); await p.click("#pgrid button:nth-child(3)"); await p.reload(); await p.waitForSelector("#start:not([hidden])"); await p.click("#ppick"); ok(await p.locator("#pgrid button:nth-child(3)[aria-pressed=true]").count() === 1, "the park is remembered"); await p.context().close();
  for (let i = 0; i < L.length; i += 5) await Promise.all(L.slice(i, i + 5).map(async (k) => {
    const p = await open(390, 760, 1, "?park=" + k.f, {}); await p.evaluate(() => { let n = 0; Math.random = () => [.1, .5, .5][n++ % 3]; });
    await p.click("#lv button"); await p.click("#play"); await p.waitForTimeout(1300); await snap(p, "park-" + k.f); await p.click("#swing"); await p.waitForFunction((w) => document.querySelector("#say b").textContent === w, k.hr, { timeout: 6000, polling: 30 }).catch(() => {});
    await p.waitForTimeout(150); await snap(p, "park-" + k.f + "-hr"); const ft = +(await p.innerText("#say span")).replace(/\D/g, ""); ok(ft >= 400 && ft < 560 && !p.errs.length, `${k.name}: ${ft} feet, ${k.hr} ${p.errs}`); await p.context().close();
  }));
}
await b.close(); srv.close(); console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
