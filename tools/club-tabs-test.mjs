// 🧢 Club tabs check: loads the Club Kit on a stand-in SmallBall page and checks the row of club buttons at the top of the page:
// the whole name shows (SmallBall allows 32 characters), the star chip never touches the club number, and nothing sticks out of its button, with long names, marks and a countdown,
// with 6 clubs and with 12, at a few window widths, in the three star styles.
// usage: node tools/club-tabs-test.mjs [folder of the kit] [shot-prefix]
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/node22/lib/node_modules/playwright"]) { try { pw = require(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
import fs from "fs"; import os from "os"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const ext = path.resolve(process.argv[2] || path.join(root, "club-kit/extension")), shot = process.argv[3] || "";
let fail = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c || x === undefined ? "" : "  -> " + JSON.stringify(x))); if (!c) fail++; };
const NAMES = ["Kingdom Keys -iCy-", "Band of Bands -iCy-", "Bangtan Analysis Unit -iCy-", "The Satanist -iCy-", "THE WAY OF ALL FLESH -iCy-", "Sight to Sound -iCy-", "Farm Kids", "Powder Pigs", "MMMMM WWWWW MMMMM WWWWW MMMMM WW", "Wolverhampton Wanderers Reserves", "Aces", "Mudville Nine", "SUPERCALIFRAGILISTICEXPIALIDOCIO"];
const STARS = [81, 78, 70, 62, 49, 26, 100, 5, 55, 33, 91, 44], ID0 = 1101;
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "cktabs-"));
const ctx = await pw.chromium.launchPersistentContext(prof, { executablePath: "/usr/bin/google-chrome", headless: true, viewport: { width: 1300, height: 900 }, args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox"] });
let N = 6, AT = 0;   // AT: which name the list starts from
const PIC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const PAGE = () => `<!doctype html><html data-theme="dark"><head><meta charset="utf-8"><title>SmallBall</title><style>body{margin:0;background:#101437;color:#dfe3ff;font:16px system-ui,sans-serif}header.top{padding:10px 24px}.id{color:#99a}header.top::after{content:'';display:block;height:3px;width:min(870px,80%);margin:0 auto;background:#23c}</style></head><body>
<header class="top"><div class="wrap"><nav id="nav"><a href="#/">Home</a> <a href="#/team">Team</a> <a href="#/games">Games</a></nav><div id="who"><span class="clubchip"><select id="who-team">${NAMES.slice(AT, AT + N).map((n, i) => `<option value="${ID0 + AT + i}">${n}</option>`).join("")}</select></span></div></div></header><main id="view"><h1>Games</h1></main></body></html>`;
await ctx.route("**/*", async (r) => {
  const u = new URL(r.request().url()); let m;
  if (u.host !== "play.smallball.com") return r.abort();
  const j = (d) => r.fulfill({ contentType: "application/json", body: JSON.stringify(d) });
  if ((m = u.pathname.match(/^\/teams\/(\d+)\/profile$/))) { const s = STARS[m[1] - ID0] || 50; return j({ name: NAMES[m[1] - ID0], star10: Math.ceil(s / 10), stars: s, team_tp: 1200, team_tp_max: 1200, roster: [{ position: "P", tp: 100 }], record: [] }); }
  if (u.pathname === "/games/all") return j({ rows: [] });
  if (/^\/(teams|games|season|chat|me)\b/.test(u.pathname)) return j({});
  return r.fulfill({ contentType: "text/html", body: PAGE() });
});
const errs = [], p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
await p.goto("https://play.smallball.com/#/games");
const open = async (n, style) => {
  N = n;
  const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent("serviceworker", { timeout: 10000 });
  await sw.evaluate(([ids, pic]) => new Promise((r) => chrome.storage.local.set({ sbxClubs: ids, sbxClubSets: [ids], sbxLogos: Object.fromEntries(ids.map((i) => [i, pic])) }, r)), [NAMES.slice(AT, AT + n).map((_, i) => ID0 + AT + i), PIC]);
  await p.evaluate((st) => { localStorage.setItem("sbx-tour-v1", "1"); localStorage.setItem("sbx-tnpromo-at", String(Date.now())); localStorage.setItem("sbx-starstyle", st); localStorage.setItem("sbx-starvote", "1"); localStorage.setItem("sbx-starstyle-seen", String(Date.now())); }, style);
  await p.reload(); await p.waitForFunction((k) => document.querySelectorAll("#sbx-tabs button[data-club] .sbx-sb").length >= k, n, { timeout: 20000 }).catch(() => {});
};
// every club button: parts in order, no overlap, all inside the button
const look = (busy) => p.evaluate((busy) => {
  const bad = [], all = [...document.querySelectorAll("#sbx-tabs button[data-club]")];
  for (const b of all) {
    const st = b.querySelector(".sbx-tabst") || b;
    st.querySelectorAll(".t-x").forEach((x) => x.remove());
    if (busy) for (const [c, t] of [["rd", "⚡"], ["wn", "⚠"], ["sbx-cd", "⏳24:13"]]) if (!st.querySelector(".mk." + c)) st.insertAdjacentHTML("beforeend", `<span class="mk ${c} t-x">${t}</span>`);
    const R = b.getBoundingClientRect(), nm = b.querySelector(".sbx-tabtx"), ks = [...b.querySelectorAll("img, .sbx-tabtx, .id, .sbx-sb, .mk")].map((e) => [e.className, e.getBoundingClientRect()]).filter((x) => x[1].width > 0);
    if (nm && (nm.scrollWidth > nm.clientWidth + 1 || getComputedStyle(nm).textOverflow === "ellipsis" || nm.getBoundingClientRect().height > 64)) bad.push([b.dataset.club, "name cut or stacked too high", nm.getBoundingClientRect().height]);
    const id = b.querySelector(".id"); if (!id || id.textContent !== b.dataset.club || !id.getBoundingClientRect().width) bad.push([b.dataset.club, "club number missing"]);
    ks.forEach(([c, r], i) => {
      if (r.right > R.right - 3 || r.left < R.left + 3 || r.bottom > R.bottom || r.top < R.top - 1) bad.push([b.dataset.club, c, "sticks out"]);
      for (const [c2, q] of ks.slice(0, i)) if (r.left < q.right + (/sbx-sb /.test(c + " ") ? 4 : -1) && r.right > q.left && r.top < q.bottom - 2 && r.bottom > q.top + 2) bad.push([b.dataset.club, c, "touches " + c2]);
    });
  }
  return { n: all.length, chips: document.querySelectorAll("#sbx-tabs .sbx-sb").length, bad };
}, busy);
for (const [n, style, at = 0] of [[6, "dcc"], [6, "dec"], [6, "simple"], [6, "dcc", 7], [8, "dcc", 5], [13, "dcc"]]) {
  AT = at;
  await open(n, style);
  await p.addStyleTag({ content: "body > *:not(header){display:none!important}" });
  for (const w of [1500, 1300, 1100, 900, 740]) {
    await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(150);
    for (const busy of [false, true]) {
      const s = await look(busy);
      ok(s.n >= n && s.chips === s.n && !s.bad.length, `${n} clubs${at ? " (longest names)" : ""}, ${style}, ${w} wide${busy ? ", with marks + countdown" : ""}: chips clear of the number and inside the button`, s);
      if (shot && style === "dcc" && (w === 1300 || w === 900 || w === 740)) await p.locator("#sbx-tabs").screenshot({ path: `${shot}-${n}${at ? "L" : ""}-${w}${busy ? "-busy" : ""}.png` });
    }
  }
}
const gap = await p.evaluate(() => { const s = document.getElementById("sbx-spill") || document.getElementById("sbx-daynite"), h = document.querySelector("header.top"); return s ? h.getBoundingClientRect().bottom - 3 - s.getBoundingClientRect().bottom : null; });
ok(gap !== null && gap >= 6, "SmallBall's blue header line stays off the season pill", gap);
if (shot) await p.screenshot({ path: shot + "-page.png" });
ok(!errs.length, "no page errors", errs);
await ctx.close();
console.log(fail ? fail + " FAILED" : "all passed"); process.exit(fail ? 1 : 0);
