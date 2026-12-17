// Tests 🎺 SmallBall SFX pack (club-kit/extension/game-sfx.js + audio.js) in real Chrome with the Club Kit loaded.
// SmallBall's player is replaced by a stand-in engine with the same method names and crowd state as the real one
// (build() stores `white`, bat/glove/organNote/voice/clap/chorus, react/newBatter/anticipate/boo/rhythmClaps, S).
// usage: node tools/game-sfx-test.mjs [path/to/club-kit/extension]    (needs Chrome and playwright-core or playwright)
import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("/opt/npm-tools/node_modules/playwright-core"); } catch (_) { try { pw = require("playwright"); } catch (__) { pw = require("/opt/node-tools/node_modules/playwright"); } }
const { chromium } = pw;
import fs from "fs"; import os from "os"; import path from "path"; import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ext = path.resolve(process.argv[2] || path.join(here, "../club-kit/extension"));
const fixture = `<!doctype html><html><head><title>SmallBall</title></head><body><div id="app">stand-in player</div><script>
(() => {
  class Engine {
    constructor() { this.S = { clapUntil: 0, busyUntil: 0, interest: 0, cheer: 0, groan: 0, boo: 0, E: 0.3, size: 0.7, anticOn: false }; this.P = { bat: "wood" }; this.calls = []; }
    buf(sec, fill) { const b = this.ctx.createBuffer(2, this.ctx.sampleRate * sec, this.ctx.sampleRate); for (let c = 0; c < 2; c++) fill(b.getChannelData(c)); return b; }
    build() {
      const t = this.ctx = new AudioContext();
      this.white = this.buf(4, (L) => { for (let i = 0; i < L.length; i++) L[i] = Math.random() * 2 - 1; });
      this.pink = this.buf(4, (L) => { let x = 0; for (let i = 0; i < L.length; i++) { x = 0.9 * x + 0.1 * (Math.random() * 2 - 1); L[i] = x * 3; } });
      this.master = t.createGain(); this.master.connect(t.destination);
      this.near = t.createGain(); this.near.connect(this.master); this.far = t.createGain(); this.far.connect(this.master);
      this.sfx = t.createGain(); this.sfx.connect(this.master); this.sfxFar = t.createGain(); this.sfxFar.connect(this.master);
      this.organIn = t.createGain(); this.organIn.connect(this.master);
      this.tapNear = t.createAnalyser(); this.near.connect(this.tapNear); this.tapSfx = t.createAnalyser(); this.sfx.connect(this.tapSfx); this.tapFar = t.createAnalyser(); this.far.connect(this.tapFar);
      const loop = () => { const s = t.createBufferSource(); s.buffer = this.pink; s.loop = true; const f = t.createBiquadFilter(); const g = t.createGain(); g.gain.value = 0.3; s.connect(f).connect(g); s.start(); return { f, g }; };
      this.bedding = [0, 1, 2].map(() => { const { g } = loop(); g.connect(this.far); return { g, w: 1 }; });
      this.bed = [0, 1, 2, 3].map(() => { const { f, g } = loop(); g.connect(this.far); return { g, bp: f }; });
      const w = t.createBufferSource(); w.buffer = this.white; w.loop = true; this.hiss = t.createGain(); this.hiss.gain.value = 0.2; w.connect(this.hiss).connect(this.near); w.start();
    }
    track(s, nodes) { s.onended = () => { s.disconnect(); nodes.forEach((n) => n.disconnect()); }; }
    spread() { return 0; } ok() { return true; } room() { return true; } okCrowd() { return true; } crowdOn() { return true; } now() { return this.ctx.currentTime + 0.01; }
    bat() { this.calls.push("game-bat"); } glove() { this.calls.push("game-glove"); } organNote() { this.calls.push("game-organ"); }
    voice() { this.calls.push("game-voice"); } clap() { this.calls.push("game-clap"); } chorus() { this.calls.push("game-chorus"); }
    react(type) { const v = { single: [0.37, 0], homerun: [0.91, 0], strikeout: [0.14, 0.41], foul: [0, 0], out: [0, 0.25] }[type] || [0, 0]; this.S.cheer += v[0]; this.S.groan += v[1]; this.chorus(); }
    newBatter(name, stars) { this.S.cheer += stars >= 7 ? 0.48 : 0.15; this.chorus(); }
    anticipate(on) { if (on && !this.S.anticOn) this.chorus(); this.S.anticOn = on; }
    boo(t = 1) { this.S.boo += 0.35 * t; this.voice(); }
    rhythmClaps() { this.calls.push("game-rhythm"); }
    rebuild() { try { this.ctx.close(); } catch (_) {} this.ctx = null; this.build(); this.ctx.resume(); }
  }
  const eng = new Engine(); window.__fx = eng;
  window.addEventListener("pointerdown", () => { if (!eng.ctx) eng.build(); eng.ctx.resume(); }, { capture: true });
})();
</script></body></html>`;
let blockSfx = false;   // test 5: the kit folder has no sound files
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "sfx-"));
const ctx = await chromium.launchPersistentContext(prof, {
  executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined, headless: true,
  args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, "--no-sandbox", "--autoplay-policy=no-user-gesture-required"],
});
await ctx.route("**/*", (r) => {
  const u = r.request().url();
  if (u.startsWith("https://play.smallball.com/training")) return r.fulfill({ contentType: "text/html", body: fixture });
  if (u.startsWith("https://play.smallball.com")) return r.fulfill({ contentType: "text/html", body: "<!doctype html><title>SmallBall</title><body>home</body>" });
  if (u.startsWith("chrome-extension:")) return blockSfx && /\/sfx\/.*\.mp3/.test(u) ? r.abort() : r.continue();   // the kit reading its own sound files
  return r.abort();
});
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log(`${c ? "PASS" : "FAIL"}  ${msg}${extra !== undefined ? "  " + JSON.stringify(extra) : ""}`); };
const errors = [];
async function open(settings) {
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("https://play.smallball.com/");
  await p.evaluate((s) => { localStorage.clear(); if (s) localStorage.setItem("sbx-audio", JSON.stringify(s)); localStorage.setItem("sbx-audio-debug", "1"); }, settings);
  await p.goto("https://play.smallball.com/training?watch=1");
  await p.waitForTimeout(1500);
  await p.mouse.click(5, 5);
  await p.waitForTimeout(2500);
  return p;
}
const sfx = (p) => p.evaluate(() => JSON.parse(document.documentElement.dataset.sbxSfx || "null"));
const peak = (p, tap, ms = 600) => p.evaluate(async ([tap, ms]) => { const a = window.__fx[tap], b = new Float32Array(2048); let m = 0; const t0 = performance.now(); while (performance.now() - t0 < ms) { await new Promise((r) => setTimeout(r, 30)); a.getFloatTimeDomainData(b); for (const x of b) m = Math.max(m, Math.abs(x)); } return +m.toFixed(4); }, [tap, ms]);

// 1. Off (the default): nothing installed, the game's own sounds
{
  const p = await open(null);
  const r = await p.evaluate(() => { const f = window.__fx; f.bat(0.8, 0.8); f.organNote(0, 60, 0.3); f.voice(); return { st: document.documentElement.dataset.sbxSfx || null, calls: f.calls.join(","), hook: !!Object.getOwnPropertyDescriptor(Object.prototype, "white") }; });
  ok(r.st === null && !r.hook, "Off: game-sfx.js installs nothing", r);
  ok(r.calls === "game-bat,game-organ,game-voice", "Off: the game's own bat, organ and crowd", r.calls);
  await p.close();
}
// 2. On: the engine is found, the sound files arrive and decode, sounds are swapped
{
  const p = await open({ sfx: true });
  let s = await sfx(p);
  for (let i = 0; i < 20 && !(s && s.decoded); i++) { await p.waitForTimeout(250); s = await sfx(p); }
  ok(s && s.engine && s.files === 17 && s.decoded === 17 && !s.errors.length, "On: engine found, 17 sound files handed over and decoded", s);
  ok(s && (!s.unused || !s.unused.length), "On: every file sorted into a crowd pool", s && s.unused);
  const hook = await p.evaluate(() => !!Object.getOwnPropertyDescriptor(Object.prototype, "white"));
  ok(!hook, "On: the one-time engine catch is taken away again");
  const pools = await p.evaluate(() => { const P = window.__sbxSfxEngines[0].__sbx.pack.pools; const n = (a) => a.length; return { murmur: n(P.murmur), vendor: n(P.vendor), boo: n(P.boo), favorite: n(P.favorite), rhythm: n(P.rhythm), cheer: P.cheer.map(n), groan: P.groan.map(n), flyCheer: n(P.flyCheer), flyGroan: n(P.flyGroan) }; });
  ok(JSON.stringify(pools) === JSON.stringify({ murmur: 4, vendor: 1, boo: 1, favorite: 1, rhythm: 1, cheer: [1, 2, 1, 1], groan: [1, 1], flyCheer: 1, flyGroan: 1 }), "On: pools as named (4 murmurs, cheers milder/mild/big/huge, small and big groan, ooh-to-cheer and ooh-to-groan…)", pools);
  const sw = await p.evaluate(() => { const f = window.__fx; f.calls = []; f.bat(0.8, 0.8); f.organNote(0, 60, 0.3); for (let i = 0; i < 20; i++) f.glove(88, 10); f.voice(); f.clap(); f.chorus(); f.P.bat = "metal"; f.bat(0.8, 0.8); f.P.bat = "wood"; return f.calls; });
  ok(!sw.includes("game-organ") && sw.filter((x) => x === "game-bat").length === 1, "On: wood bat and organ swapped; a metal bat stays the game's", sw);
  const gl = sw.filter((x) => x === "game-glove").length;
  ok(gl > 2 && gl < 18, "On: mitt is a mix of the game's pop and the leather pop", gl);
  ok(!sw.includes("game-voice") && !sw.includes("game-clap") && !sw.includes("game-chorus"), "On: the game's synthesized murmur, claps and bursts are left out", sw);
  await p.evaluate(() => { const f = window.__fx; setTimeout(() => f.bat(0.9, 0.9), 100); });
  const batPk = await peak(p, "tapSfx", 400);
  ok(batPk > 0.01, "On: the wooden bat plays on the effects bus", batPk);
  await p.waitForTimeout(1200);
  const fad = await p.evaluate(() => window.__sbxSfxEngines[0].__sbx.faders.map((g) => +g.gain.value.toFixed(3)));
  ok(fad.length === 8 && fad.every((v) => v < 0.05), "On: the game's noise beds and cheer hiss are faded out", fad);
  const murmur = await peak(p, "tapNear", 800);
  ok(murmur > 0.005, "On: the recorded murmur plays", murmur);
  // the game's crowd off (Practice on the trainer: the player's crowdOn() is false): the recorded murmur goes quiet too
  await p.evaluate(() => { window.__fx.crowdOn = () => false; });
  await p.waitForTimeout(1500);
  const quiet = await peak(p, "tapNear", 600);
  ok(quiet < 0.002, "Crowd off (Practice): the recorded murmur fades out", quiet);
  await p.evaluate(() => { delete window.__fx.crowdOn; });
  await p.waitForTimeout(2500);
  ok((await peak(p, "tapNear", 800)) > 0.005, "Crowd back on: the murmur returns");
  const log = await p.evaluate(async () => {
    const f = window.__fx, pk = window.__sbxSfxEngines[0].__sbx.pack; pk.log.length = 0;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    f.newBatter("Star", 9, "home"); await wait(50); f.react("single"); await wait(50); f.react("strikeout"); await wait(50);
    f.react("homerun"); await wait(50); f.anticipate(true); await wait(300); f.anticipate(false); f.react("out"); await wait(50);
    f.anticipate(true); await wait(300); f.react("homerun"); await wait(50); f.boo(1); f.calls = []; f.rhythmClaps(); f.rhythmClaps();
    return { log: pk.log.slice(), calls: f.calls.slice() };
  });
  const L = log.log.join(" | ");
  ok(/favorite: favorite\.mp3/.test(L), "Star batter: the favourite cheer", L);
  ok(/cheer · (mild|big)/.test(L) && /groan · /.test(L), "Single cheers, strikeout groans", L);
  ok(/cheer · huge: huge_cheer\.mp3/.test(L), "Homer: the huge cheer", L);
  ok(/long fly · ooh: ooh_to_/.test(L) && /long fly · groan: ooh_to_groan/.test(L) && /long fly · cheer: ooh_to_cheer/.test(L), "Long fly: the ooh turns into a groan (out) or a cheer (homer)", L);
  ok(/boo: boos\.mp3/.test(L), "Boos", L);
  ok(/rhythm: clap_rythm\.mp3/.test(L) && !log.calls.includes("game-rhythm"), "Rhythm claps from the recording, once while playing", log);
  // the player closes its sound and builds it again: the pack follows onto the new graph
  const rb = await p.evaluate(async () => {
    const f = window.__fx, X0 = window.__sbxSfxEngines[0].__sbx; f.rebuild();
    for (let i = 0; i < 40 && !(f.__sbx !== X0 && f.__sbx.pack); i++) await new Promise((r) => setTimeout(r, 100));
    f.calls = []; f.voice(); f.organNote(0, 60, 0.3);
    return { fresh: f.__sbx !== X0, ctxOk: f.__sbx.ctx === f.ctx, pack: !!f.__sbx.pack, calls: f.calls.join(","), fad: f.__sbx.faders.length };
  });
  ok(rb.fresh && rb.ctxOk && rb.pack && rb.fad === 8 && rb.calls === "", "Rebuild: the pack and faders move to the new graph", rb);
  await p.waitForTimeout(800);
  ok((await peak(p, "tapNear", 800)) > 0.005, "Rebuild: the murmur plays on the new graph");
  // turning it off works at once
  await p.evaluate(() => { const a = JSON.parse(localStorage.getItem("sbx-audio")); a.sfx = false; localStorage.setItem("sbx-audio", JSON.stringify(a)); document.dispatchEvent(new CustomEvent("sbx-audio-set", { detail: JSON.stringify(a) })); });
  await p.waitForTimeout(1500);
  const off = await p.evaluate(() => { const f = window.__fx; f.calls = []; f.bat(0.5, 0.5); f.organNote(0, 60, 0.3); f.voice(); return { calls: f.calls.join(","), pack: !!window.__sbxSfxEngines[0].__sbx.pack, fad: window.__sbxSfxEngines[0].__sbx.faders.map((g) => +g.gain.value.toFixed(2)) }; });
  ok(off.calls === "game-bat,game-organ,game-voice" && !off.pack && off.fad.every((v) => v > 0.9), "Turned off: back to the game's own sounds at once", off);
  await p.close();
}
// 3. On together with Custom mix (game-audio.js wraps the same graph)
{
  const p = await open({ sfx: true, mode: "custom", game: 100, crowd: 50 });
  let s = await sfx(p); for (let i = 0; i < 20 && !(s && s.decoded); i++) { await p.waitForTimeout(250); s = await sfx(p); }
  ok(s && s.decoded === 17 && !s.errors.length, "With Custom mix: pack loads, no errors", s);
  const ga = await p.evaluate(() => JSON.parse(document.documentElement.dataset.sbxAudio || "null"));
  ok(ga && ga.hooked, "With Custom mix: game-audio.js still hooked", ga);
  ok((await peak(p, "tapNear", 800)) > 0.005, "With Custom mix: the murmur plays");
  const lv = async (crowd) => { await p.evaluate((c) => { const a = JSON.parse(localStorage.getItem("sbx-audio")); a.crowd = c; localStorage.setItem("sbx-audio", JSON.stringify(a)); document.dispatchEvent(new CustomEvent("sbx-audio-set", { detail: JSON.stringify(a) })); }, crowd); await p.waitForTimeout(700); return p.evaluate(() => +window.__fx.__sbx.crowd.gain.value.toFixed(3)); };
  const g0 = await lv(0), g100 = await lv(100);
  ok(g0 < 0.01 && g100 > 0.95, "With Custom mix: 🌬️ Crowd ambience sets the recorded crowd's level", { g0, g100 });
  await p.close();
}
// 4. The setting in ⚙ → 🔊 SmallBall Audio
{
  const p = await open(null);
  const r = await p.evaluate(async () => {
    const box = document.createElement("div"); box.id = "sbx-set"; box.innerHTML = "<div data-sbx-audio></div>"; document.body.appendChild(box);
    document.dispatchEvent(new CustomEvent("sbx-audio-settings")); await new Promise((r) => setTimeout(r, 100));
    const cb = box.querySelector('input[data-a="sfx"]'); if (!cb) return { cb: false };
    cb.click(); await new Promise((r) => setTimeout(r, 100));
    return { cb: true, saved: JSON.parse(localStorage.getItem("sbx-audio")).sfx, text: box.querySelector("[data-sfxstat]").textContent };
  });
  ok(r.cb && r.saved === true && /Reload/.test(r.text), "Setting: the SFX pack box saves and asks for a reload", r);
  await p.close();
}
// 5. The sound files can't be read (a kit folder without sfx/): the settings say so instead of loading for ever
{
  blockSfx = true;
  const p = await open({ sfx: true });
  await p.waitForTimeout(1000);
  const r = await p.evaluate(async () => {
    const box = document.createElement("div"); box.id = "sbx-set"; box.innerHTML = "<div data-sbx-audio></div>"; document.body.appendChild(box);
    document.dispatchEvent(new CustomEvent("sbx-audio-settings")); await new Promise((r) => setTimeout(r, 100));
    const s = JSON.parse(document.documentElement.dataset.sbxSfx || "null");
    return { files: s && s.files, errors: s && s.errors.length, text: box.querySelector("[data-sfxstat]").textContent, calls: (() => { const f = window.__fx; f.calls = []; f.voice(); return f.calls.join(","); })() };
  });
  ok(r.files === 0 && r.errors > 0 && /Couldn't load the crowd sounds/.test(r.text) && r.calls === "game-voice", "No sound files: an error is shown and the game's own crowd stays", r);
  blockSfx = false;
  await p.close();
}
ok(!errors.length, "No page errors", errors);
console.log(`\n${pass} passed, ${fail} failed`);
await ctx.close();
process.exit(fail ? 1 : 0);
