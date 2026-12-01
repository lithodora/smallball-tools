// Tests 🔊 SmallBall Audio (club-kit/extension/game-audio.js + audio.js) in real Chrome with the Club Kit loaded.
// SmallBall's player is replaced by tools/game-audio-fixture.html, a stand-in whose sound graph follows the real one.
// usage: node tools/game-audio-test.mjs [path/to/club-kit/extension]    (needs Chrome and playwright-core)
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("/opt/npm-tools/node_modules/playwright-core"); } catch (_) { pw = require("playwright"); }
const { chromium } = pw;
import fs from "fs"; import os from "os"; import path from "path"; import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ext = path.resolve(process.argv[2] || path.join(here, "../club-kit/extension"));
const fixture = fs.readFileSync(path.join(here, "game-audio-fixture.html"), "utf8");
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "ga-"));
const ctx = await chromium.launchPersistentContext(prof, {
  executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined, headless: true,
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox", "--autoplay-policy=no-user-gesture-required"],
});
await ctx.route("**/*", (r) => {
  const u = r.request().url();
  if (u.startsWith("https://play.smallball.com/training")) return r.fulfill({ contentType: "text/html", body: fixture });
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "application/json", body: "{}" });
  return r.abort();
});
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log(`${c ? "PASS" : "FAIL"}  ${msg}${extra !== undefined ? "  " + JSON.stringify(extra) : ""}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];

async function open(settings, variant, dev) {
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("https://play.smallball.com/");
  await p.evaluate(([s, dev]) => { localStorage.clear(); if (s) localStorage.setItem("sbx-audio", JSON.stringify(s)); localStorage.setItem("sbx-audio-debug", "1"); if (dev) localStorage.setItem("sbx-audio-dev", "1"); }, [settings, dev]);
  await p.goto("https://play.smallball.com/training?watch=1" + (variant ? "&variant=" + variant : ""));
  await p.waitForTimeout(800);
  await p.mouse.click(5, 5);                           // the first click starts the player's sound
  await p.waitForTimeout(700);
  return p;
}
const status = (p) => p.evaluate(() => JSON.parse(document.documentElement.dataset.sbxAudio || "null"));
// RMS in dB of an analyser over ~ms, sampled every 40 ms: median and 10th percentile
const level = (p, tap, ms = 1500) => p.evaluate(async ([tap, ms]) => {
  const a = tap === "bus" ? (() => { const st = [...window.__sbxAudioDebug.live].pop(); if (!window.__busTap) { window.__busTap = st.ctx.createAnalyser(); window.__busTap.fftSize = 2048; window.__sbxAudioDebug.connect.call(st.bus, window.__busTap); } return window.__busTap; })() : window.__fx[tap];
  const b = new Float32Array(2048), out = [], t0 = performance.now();
  while (performance.now() - t0 < ms) { await new Promise((r) => setTimeout(r, 40)); a.getFloatTimeDomainData(b); let s = 0; for (const x of b) s += x * x; out.push(Math.sqrt(s / b.length)); }
  out.sort((x, y) => x - y); const db = (x) => +(20 * Math.log10(x + 1e-9)).toFixed(1);
  return { med: db(out[Math.floor(out.length / 2)]), p10: db(out[Math.floor(out.length / 10)]), max: db(out[out.length - 1]) };
}, [tap, ms]);
const set = (p, s) => p.evaluate((s) => document.dispatchEvent(new CustomEvent("sbx-audio-set", { detail: JSON.stringify(s) })), s);
const busGain = (p) => p.evaluate(() => +[...window.__sbxAudioDebug.live].pop().bus.gain.value.toFixed(3));

// 1. Original (the default): nothing is installed
{
  const p = await open(null);
  const r = await p.evaluate(() => ({ ac: /\[native code\]/.test(Function.prototype.toString.call(window.AudioContext)), conn: /\[native code\]/.test(Function.prototype.toString.call(AudioNode.prototype.connect)), st: JSON.parse(document.documentElement.dataset.sbxAudio || "null"), running: window.__fx.ctx && window.__fx.ctx.state }));
  ok(r.ac && r.conn, "Original: AudioContext and connect are the browser's own", r);
  ok(r.st && r.st.why === "original" && !r.st.hooked, "Original: status says original, no hook");
  ok(r.running === "running", "Original: the player's sound runs", r.running);
  await p.close();
}

// 2. Custom mix: the crowd bed is found, crowd noise 0 removes it, other sounds stay
{
  const p = await open({ mode: "custom", game: 100, crowd: 100, duck: true });
  const s = await status(p);
  ok(s.hooked && s.game && s.bed === 7 && s.hiss === 1 && s.contexts === 1, "Custom: 7 bed layers found, the white cheer hiss left out, one context", s);
  await p.evaluate(() => { window.__fx.quiet = true; });   // no voices or bat: the far bus carries only the bed
  await p.waitForTimeout(600);
  const farOn = await level(p, "tapFar"), sfxOn = await level(p, "tapSfx");
  await set(p, { mode: "custom", game: 100, crowd: 0, duck: true }); await p.waitForTimeout(150);
  const mid = await p.evaluate(() => +[...window.__sbxAudioDebug.live].pop().beds[0].gain.value.toFixed(3));
  ok(mid > 0.2 && mid < 0.95, "Crowd noise changes glide (no click)", mid);
  await p.waitForTimeout(1900);
  const farOff = await level(p, "tapFar");
  ok(farOn.med > -60 && farOff.med < farOn.med - 40, "Crowd noise 0: the crowd bed goes silent", { farOn, farOff });
  await p.evaluate(() => { window.__fx.quiet = false; }); await p.waitForTimeout(400);
  const farVoices = await level(p, "tapFar", 2500), sfx = await level(p, "tapSfx", 2500);
  ok(farVoices.max < -100, "Crowd ambience 0: the murmur and reaction cheers are silent too", farVoices);
  ok(sfx.max > -40, "Crowd ambience 0: effects (bat) still play", { sfxOn, sfx });
  const near = await p.evaluate(async () => { const f = window.__fx, a = f.tapNear, b = new Float32Array(2048); let m = 0; for (let i = 0; i < 10; i++) { f.whistle(); f.clap(); f.chant(); await new Promise((r) => setTimeout(r, 40)); a.getFloatTimeDomainData(b); for (const x of b) m = Math.max(m, Math.abs(x)); } return m; });
  ok(near > 0.01, "Crowd ambience 0: whistles, claps and chants stay", near);
  const g = await p.evaluate(() => [...window.__sbxAudioDebug.live].pop().beds.map((b) => +b.gain.value.toFixed(3)));
  ok(g.every((x) => x === 0), "Crowd noise 0: every bed gain at 0", g);
  await set(p, { mode: "custom", game: 50, crowd: 100, duck: true }); await p.waitForTimeout(1500);
  ok(Math.abs((await busGain(p)) - 0.25) < 0.01, "Game volume 50% → gain 0.25", await busGain(p));
  const busLvl = await level(p, "bus");
  ok(busLvl.max > -80, "Game sound reaches the speakers through the game bus", busLvl);

  // 3. Ducking
  await set(p, { mode: "custom", game: 100, crowd: 100, duck: true }); await p.waitForTimeout(1500);
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: true, ms: 4000 }) })));
  await p.waitForTimeout(60);
  const d0 = await busGain(p);
  ok(d0 > 0.4 && d0 < 0.98, "Ducking glides down (no jump)", d0);
  await p.waitForTimeout(740);
  const d1 = await busGain(p);
  ok(Math.abs(d1 - 0.35) < 0.03, "Ducking: a line starts → game at 35%", d1);
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: false }) })));
  await p.waitForTimeout(250);
  const d2 = await busGain(p);
  await p.waitForTimeout(3000);
  const d3 = await busGain(p);
  ok(d2 < 0.4 && d3 > 0.97, "Ducking: held 350 ms between lines, then back to 100% smoothly", { d2, d3 });
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: true, ms: 1000 }) })));
  await p.waitForTimeout(700); const d4 = await busGain(p);
  await p.waitForTimeout(6000); const d5 = await busGain(p);
  ok(d4 < 0.4 && d5 > 0.95, "Ducking: no 'end' message → restored after the line's length + 1.5 s", { d4, d5 });
  await set(p, { mode: "custom", game: 100, crowd: 100, duck: false });
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: true, ms: 4000 }) })));
  await p.waitForTimeout(800);
  ok((await busGain(p)) > 0.97, "Ducking off: the Radio doesn't lower the game", await busGain(p));
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: false }) })));
  await p.evaluate(() => { const m = window.__fx.master; m.gain.value = 0; });   // the player's own Sound off
  await set(p, { mode: "custom", game: 100, crowd: 100, duck: true });
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: true, ms: 3000 }) })));
  await p.waitForTimeout(500);
  const muted = await level(p, "bus", 800);
  ok(muted.max < -100, "The player's own mute still silences everything", muted);
  await p.evaluate(() => { document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: false }) })); window.__fx.master.gain.value = 0.8; });

  // 4. Many games and rebuilds: nothing piles up
  await set(p, { mode: "custom", game: 80, crowd: 0, duck: true });
  for (let i = 0; i < 20; i++) await p.evaluate(() => window.__fx.newGame());
  for (let i = 0; i < 5; i++) { await p.evaluate(() => window.__fx.rebuild()); await p.waitForTimeout(150); }
  await p.waitForTimeout(2200);
  const r = await p.evaluate(() => { const L = [...window.__sbxAudioDebug.live]; const st = L.pop(); return { live: L.length + 1, beds: st.beds.length, out: st.out.length, levels: st.levels.length, bed: st.beds.map((b) => +b.gain.value.toFixed(3)), bus: +st.bus.gain.value.toFixed(3), state: st.ctx.state, status: JSON.parse(document.documentElement.dataset.sbxAudio) }; });
  ok(r.live === 1 && r.beds === 7 && r.out === 1 && r.levels === 8, "20 games + 5 rebuilds: one context, 7 bed gains, 1 output, no extra hooks", r);
  ok(r.bed.every((x) => x === 0) && Math.abs(r.bus - 0.64) < 0.01 && r.state === "running", "After a rebuild the mix is re-applied to the new context", { bed: r.bed, bus: r.bus, state: r.state });
  ok(r.status.rebuilds === 5, "Rebuilds counted", r.status.rebuilds);

  // 5. Back to Original live: everything at 100%
  await set(p, { mode: "original", game: 80, crowd: 0, duck: true }); await p.waitForTimeout(1500);
  const o = await p.evaluate(() => { const st = [...window.__sbxAudioDebug.live].pop(); return { bus: +st.bus.gain.value.toFixed(3), bed: st.beds.map((b) => +b.gain.value.toFixed(3)) }; });
  ok(o.bus > 0.99 && o.bed.every((x) => x > 0.99), "Switching to Original restores every gain to 100% at once", o);

  // 6. Performance: cost of the connect hook
  const perf = await p.evaluate(() => { const c = window.__fx.ctx, N = 20000, n0 = performance.now(); for (let i = 0; i < N; i++) { const a = c.createGain(), b = c.createGain(); a.connect(b); a.disconnect(); } const hooked = performance.now() - n0;
    const conn = window.__sbxAudioDebug.connect, n1 = performance.now(); for (let i = 0; i < N; i++) { const a = c.createGain(), b = c.createGain(); conn.call(a, b); AudioNode.prototype.disconnect.call(a); } return { hookedMs: +hooked.toFixed(1), nativeMs: +(performance.now() - n1).toFixed(1), N }; });
  ok(perf.hookedMs < perf.nativeMs * 3 + 50, "Hooked connect is cheap (20,000 create+connect+disconnect)", perf);

  // 7. The Club Kit's own audio (content-script world) is untouched
  const cdp = await ctx.newCDPSession(p);
  const tree = await cdp.send("Page.getFrameTree");
  const w = await cdp.send("Page.createIsolatedWorld", { frameId: tree.frameTree.frame.id, worldName: "kit-like" });
  const iso = await cdp.send("Runtime.evaluate", { contextId: w.executionContextId, returnByValue: true, expression: "({ac: /\\[native code\\]/.test(Function.prototype.toString.call(window.AudioContext)), conn: /\\[native code\\]/.test(Function.prototype.toString.call(AudioNode.prototype.connect)), name: new AudioContext().constructor === window.AudioContext})" });
  ok(iso.result.value.ac && iso.result.value.conn, "An extension script world still sees the browser's own AudioContext and connect", iso.result.value);
  await p.close();
}

// 8. Fail safe: a player with no recognisable crowd bed is left alone
{
  const p = await open({ mode: "custom", game: 30, crowd: 0, duck: true }, "nobed");
  const s = await status(p);
  const g = await p.evaluate(() => { const st = [...window.__sbxAudioDebug.live].pop(); return { bus: +st.bus.gain.value.toFixed(3), beds: st.beds.length }; });
  ok(s.game === false && s.why === "crowd-not-found" && g.beds === 0 && g.bus === 1, "No crowd bed found → status says so and the game stays at 100%", { s, g });
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify({ on: true, ms: 3000 }) })));
  await p.waitForTimeout(600);
  ok((await busGain(p)) === 1, "…and no ducking either", await busGain(p));
  await p.close();
}

// 9. The settings section (audio.js in the extension's world) drives the page
{
  const p = await open({ mode: "custom", game: 100, crowd: 100, duck: true });
  await p.evaluate(() => { const d = document.createElement("div"); d.id = "sbx-set"; d.innerHTML = '<div data-sbx-audio></div>'; document.body.appendChild(d); document.dispatchEvent(new CustomEvent("sbx-audio-settings")); });
  await p.waitForTimeout(300);
  const ui = await p.evaluate(() => ({ html: !!document.querySelector("[data-sbx-audio] [data-m=custom].on"), flag: document.documentElement.dataset.sbxAudioUi }));
  ok(ui.html && ui.flag === "1", "Settings: the section paints, Custom mix selected", ui);
  await p.evaluate(() => { const r = document.querySelector('[data-sbx-audio] input[data-a="crowd"]'); r.value = "0"; r.dispatchEvent(new Event("input")); });
  await p.waitForTimeout(2200);
  const b = await p.evaluate(() => ({ saved: JSON.parse(localStorage.getItem("sbx-audio")).crowd, bed: [...window.__sbxAudioDebug.live].pop().beds.map((x) => +x.gain.value.toFixed(3)), stat: document.querySelector("[data-sbx-audio] [data-stat]").textContent }));
  ok(b.saved === 0 && b.bed.every((x) => x === 0), "Settings: the Crowd noise slider reaches the player across script worlds", b);
  await p.evaluate(() => document.querySelector('[data-sbx-audio] [data-act="reset"]').click()); await p.waitForTimeout(2500);
  const rs = await p.evaluate(() => ({ s: JSON.parse(localStorage.getItem("sbx-audio")), bed: [...window.__sbxAudioDebug.live].pop().beds.map((x) => +x.gain.value.toFixed(3)) }));
  ok(rs.s.crowd === 15 && rs.s.game === 100 && rs.s.duck === true && rs.s.mode === "custom" && rs.bed.every((x) => Math.abs(x - 0.0225) < 0.002), "Settings: Restore defaults (Crowd ambience 15%)", rs);
  await p.close();
}

// 10. Temporary crowd diagnostics: each kind of crowd sound on its own level
{
  const D = (diag, on = true) => ({ mode: "custom", game: 100, crowd: 100, duck: true, diagOn: on, diag });
  const p = await open(D({}), "", true);
  const st0 = await status(p);
  ok(st0.diag && st0.diag.reverbSends === 2, "Diagnostics: both crowd buses' reverb sends found (near and far)", st0.diag);
  await p.evaluate(() => { window.__fx.quiet = true; }); await p.waitForTimeout(100);
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-ask")));
  const c0 = (await status(p)).diag.counts;
  await p.evaluate(() => { const f = window.__fx; f.voice(); f.chorus(); f.boo(); f.clap(); f.whistle(); f.chant(); f.ump(); f.bat(); f.mystery(); });
  await p.evaluate(() => document.dispatchEvent(new CustomEvent("sbx-audio-ask")));
  const c1 = (await status(p)).diag.counts, c = {}; for (const k of Object.keys(c1)) c[k] = c1[k] - (c0[k] || 0);
  ok(c.voices === 1 && c.react === 2 && c.boos === 1 && c.claps === 1 && c.whistles === 1 && c.chants === 2 && c.fx === 2 && c.untagged === 1,
    "Diagnostics: sounds sorted by the player method that made them (chorus → reactions, chant claps → chants, LFO skipped, unknown left alone)", c);
  await set(p, D({ bed: 0, hiss: 0, voices: 0, react: 50, reverb: 0, fx: 0 })); await p.waitForTimeout(2200);
  const g = await p.evaluate(() => { const st = [...window.__sbxAudioDebug.live].pop(); const r = (x) => +x.toFixed(3);
    return { bed: st.beds.map((b) => r(b.gain.value)), hiss: st.hissG.map((h) => r(h.gain.value)), rev: r(st.revG.gain.value), voices: st.live.voices.map((x) => r(x.gain.value)), react: st.live.react.map((x) => r(x.gain.value)), boos: st.live.boos.map((x) => r(x.gain.value)), fx: st.live.fx.map((x) => r(x.gain.value)) }; });
  ok(g.bed.every((x) => x === 0) && g.hiss.every((x) => x === 0) && g.rev === 0 && g.voices.every((x) => x === 0) && g.react.every((x) => x === 0.25) && g.boos.every((x) => x === 1) && g.fx.every((x) => x === 0),
    "Diagnostics: bed, hiss, reverb, murmur, reactions and effects follow their own levels; boos stay at 100%", g);
  // with murmur at 0, new murmur adds nothing to the far bus (bed already at 0)
  const far0 = await p.evaluate(async () => { const f = window.__fx, a = f.tapFar, b = new Float32Array(2048); let m = 0; for (let i = 0; i < 12; i++) { f.voice(); await new Promise((r) => setTimeout(r, 40)); a.getFloatTimeDomainData(b); for (const x of b) m = Math.max(m, Math.abs(x)); } return m; });
  const farBoo = await p.evaluate(async () => { const f = window.__fx, a = f.tapFar, b = new Float32Array(2048); let m = 0; for (let i = 0; i < 12; i++) { f.boo(); await new Promise((r) => setTimeout(r, 40)); a.getFloatTimeDomainData(b); for (const x of b) m = Math.max(m, Math.abs(x)); } return m; });
  ok(far0 < 1e-4 && farBoo > 0.01, "Diagnostics: murmur at 0 is silent on the crowd bus, boos at 100% still sound", { far0, farBoo });
  const rev = await level(p, "tapRev", 800);
  ok(rev.max < -100, "Diagnostics: crowd reverb 0 → nothing reaches the reverb", rev);
  await set(p, D({ bed: 0, hiss: 0, voices: 0, react: 50, reverb: 0, fx: 0 }, false)); await p.waitForTimeout(1500);
  const off = await p.evaluate(() => { const st = [...window.__sbxAudioDebug.live].pop(); return [...st.beds, ...st.hissG, st.revG, ...Object.values(st.live).flat()].every((x) => x.gain.value > 0.99); });
  ok(off, "Diagnostics off: every part back at 100%");
  const before = (await status(p)).diag.counts.fx || 0;
  await p.evaluate(() => window.__fx.bat());
  ok(((await status(p)).diag.counts.fx || 0) === before, "Diagnostics off: effects aren't wrapped at all");
  await p.evaluate(() => { const f = window.__fx; f.rebuild(); }); await p.waitForTimeout(300);
  ok((await status(p)).diag.reverbSends === 2, "Diagnostics: reverb sends found again after a rebuild");
  // the settings panel: Solo
  await set(p, D({})); await p.evaluate(() => localStorage.setItem("sbx-audio", JSON.stringify({ mode: "custom", game: 100, crowd: 100, duck: true, diagOn: true, diag: {} })));
  await p.evaluate(() => { const d = document.createElement("div"); d.id = "sbx-set"; d.innerHTML = '<div data-sbx-audio></div>'; document.body.appendChild(d); document.dispatchEvent(new CustomEvent("sbx-audio-settings")); });
  await p.waitForTimeout(300);
  await p.evaluate(() => document.querySelector('[data-sbx-audio] [data-solo="hiss"]').click()); await p.waitForTimeout(2200);
  const solo = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("sbx-audio")); const st = [...window.__sbxAudioDebug.live].pop(); return { diag: s.diag, crowd: s.crowd, hiss: +st.hissG[0].gain.value.toFixed(3), bed: +st.beds[0].gain.value.toFixed(3), rev: +st.revG.gain.value.toFixed(3), rows: document.querySelectorAll("[data-sbx-audio] input[data-d]").length, count: document.querySelector("[data-sbx-audio] [data-dcount]").textContent }; });
  ok(solo.rows === 10 && solo.diag.hiss === 100 && solo.diag.bed === 0 && solo.diag.voices === 0 && solo.diag.reverb == null && solo.crowd === 100 && solo.hiss === 1 && solo.bed === 0 && solo.rev === 1,
    "Settings: Solo keeps one part at 100%, the others at 0, leaves the reverb and the real Crowd noise setting alone", solo);
  ok(/reverb links found 2/.test(solo.count), "Settings: the panel shows what's been heard", solo.count);
  await p.evaluate(() => document.querySelector('[data-sbx-audio] [data-act="diag-all"]').click()); await p.waitForTimeout(1500);
  const all = await p.evaluate(() => { const st = [...window.__sbxAudioDebug.live].pop(); return { d: JSON.parse(localStorage.getItem("sbx-audio")).diag, bed: +st.beds[0].gain.value.toFixed(3) }; });
  ok(Object.keys(all.d).length === 0 && all.bed > 0.99, "Settings: All diagnostics to 100%", all);
  await p.close();
}

// 11. Production settings: two sliders; the diagnostics only for developers
{
  const p = await open({ mode: "custom", game: 100, crowd: 100, duck: true, diagOn: true, diag: { bed: 100, hiss: 0, voices: 0 } });
  await p.evaluate(() => { const d = document.createElement("div"); d.id = "sbx-set"; d.innerHTML = '<div data-sbx-audio></div>'; document.body.appendChild(d); document.dispatchEvent(new CustomEvent("sbx-audio-settings")); });
  await p.waitForTimeout(400);
  const ui = await p.evaluate(() => ({ sliders: [...document.querySelectorAll("#sbx-set [data-sbx-audio] input[type=range]")].map((r) => r.dataset.a || r.dataset.d), diag: !!document.querySelector("[data-sbx-audio] details[data-diag]"), meter: !!document.querySelector("[data-sbx-audio] [data-meter]"), label: document.querySelector('[data-sbx-audio] input[data-a="crowd"]').getAttribute("aria-label") }));
  ok(ui.sliders.join() === "game,crowd" && !ui.diag && !ui.meter && /Crowd ambience/.test(ui.label), "Settings: only Game volume and Crowd ambience; no diagnostics without the developer switch", ui);
  await p.evaluate(() => { window.__fx.chorus(); window.__fx.voice(); }); await p.waitForTimeout(100);
  const g = await p.evaluate(() => { const st = [...window.__sbxAudioDebug.live].pop(); return { hiss: st.hissG.map((x) => x.gain.value), voices: (st.live.voices || []).map((x) => x.gain.value) }; });
  ok(g.hiss.every((x) => x > 0.99) && g.voices.every((x) => x > 0.99), "Leftover diagnostic levels are ignored without the developer switch", g);
  await p.close();
}

// 12. The game's sound starts by itself and doesn't depend on the Radio (all four combinations)
{
  const lvl = (p) => level(p, "bus", 1200);
  const radio = async (p) => { const b = p.locator('[data-act="radio"]:visible').first(); if (!(await b.count())) { await p.click("#sbx-radio-launch"); await p.waitForTimeout(300); } await b.click(); await p.waitForTimeout(1500); };
  const state = (p) => p.evaluate(() => ({ ctx: window.__fx.ctx ? window.__fx.ctx.state : "none", master: +window.__fx.master.gain.value.toFixed(2), auto: JSON.parse(document.documentElement.dataset.sbxAudio).auto, onAir: document.getElementById("sbx-radio-launch").classList.contains("on") }));
  for (const sound of [true, false]) for (const withRadio of [false, true]) {
    const p = await ctx.newPage(); p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("https://play.smallball.com/");
    await p.evaluate((sound) => { localStorage.clear(); localStorage.setItem("sbx-audio", JSON.stringify({ mode: "custom" })); localStorage.setItem("sbx-audio-debug", "1"); localStorage.setItem("smallball.sound", JSON.stringify({ all: sound })); }, sound);
    await p.goto("https://play.smallball.com/training?watch=1"); await p.waitForTimeout(1200);   // no click on the page
    const name = `Game sound ${sound ? "on" : "muted"}, Radio ${withRadio ? "on" : "off"}`;
    const a = await state(p), la = await lvl(p);
    ok(a.ctx === "running" && a.auto === "started" && a.master === (sound ? 0.8 : 0) && (sound ? la.max > -80 : la.max < -100), `${name}: the game's sound starts with the page, no click`, { a, la });
    if (withRadio) {
      await radio(p); const b = await state(p), lb = await lvl(p);
      ok(b.onAir && b.ctx === "running" && b.master === a.master && (sound ? lb.max > -80 : lb.max < -100), `${name}: turning the Radio on leaves the game as it was`, { b, lb });
      await radio(p); const c = await state(p), lc = await lvl(p);
      ok(!c.onAir && c.ctx === "running" && c.master === a.master && (sound ? lc.max > -80 : lc.max < -100), `${name}: turning the Radio off leaves the game as it was`, { c, lc });
    }
    await p.close();
  }
  // When the browser doesn't allow sound yet, nothing is forced: the first click starts it, as SmallBall made it
  const p = await ctx.newPage();
  await p.addInitScript(() => { Object.defineProperty(Navigator.prototype, "getAutoplayPolicy", { configurable: true, value: () => "disallowed" }); });
  await p.goto("https://play.smallball.com/");
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem("sbx-audio", JSON.stringify({ mode: "custom" })); });
  await p.goto("https://play.smallball.com/training?watch=1"); await p.waitForTimeout(1200);
  const w = await p.evaluate(() => ({ ctx: window.__fx.ctx ? window.__fx.ctx.state : "none", auto: JSON.parse(document.documentElement.dataset.sbxAudio).auto, own: Object.prototype.hasOwnProperty.call(window, "addEventListener") }));
  await p.mouse.click(400, 300); await p.waitForTimeout(500);
  const w2 = await p.evaluate(() => window.__fx.ctx ? window.__fx.ctx.state : "none");
  ok(w.ctx === "none" && w.auto === "waiting-for-click" && !w.own && w2 === "running", "Sound not allowed yet: waits for the first click (the kit's listener watch is gone)", { w, w2 });
  // Original: the kit adds nothing, not even the auto-start
  const o = await ctx.newPage();
  await o.goto("https://play.smallball.com/"); await o.evaluate(() => localStorage.clear());
  await o.goto("https://play.smallball.com/training?watch=1"); await o.waitForTimeout(1200);
  const os_ = await o.evaluate(() => ({ ctx: window.__fx.ctx ? "made" : "none", own: Object.prototype.hasOwnProperty.call(window, "addEventListener") }));
  ok(os_.ctx === "none" && !os_.own, "Original: nothing added (the game starts its sound on the first click, as SmallBall made it)", os_);
  await p.close(); await o.close();
}

ok(!errors.length, "No page errors", errors);
console.log(`\n${pass} passed, ${fail} failed`);
await ctx.close();
process.exit(fail ? 1 : 0);
