// SmallBall Club Kit: 🔊 SmallBall Audio, the game player's own sound (runs in the page, before the player starts).
// SmallBall's player makes every sound live with the browser's Web Audio: no sound files. Its crowd sits on a
// continuous "bed" of looping filtered noise (the whoosh players hear). With Custom mix on, this puts the whole game
// on its own volume, lets you turn that bed down or off while every other sound stays (bat, mitt, pitch and swing,
// umpire, crowd voices and cheers, organ, stadium echo), and lowers the game while SmallBall Radio is talking.
// It only changes volumes inside this browser tab. Nothing is sent anywhere and nothing in the game is clicked.
//
// How it finds things without relying on the player's minified names:
//   • The player looks up window.AudioContext when its sound starts, so a subclass installed here is what it builds on.
//   • Everything a context sends to its speakers goes through a "game" gain we add in front of them.
//   • The crowd bed is recognised by its shape: looping noise sources created while the context is being built,
//     each wired straight into a filter, whose noise is "coloured" (pink or brown, not white). The cheer hiss is
//     white noise and is left alone. Each bed source gets a gain of its own in front of its filter.
//   • If fewer than 3 such sources turn up, the context is not treated as the game's: everything stays at 100%.
// Audio made by the Club Kit itself (the Radio, its organ, Enhanced voices) runs in the extension's own script world
// or frame, which has its own copy of these browser classes, so none of it passes through here.
(() => {
  if (window.top !== window) return;                        // not inside Multiview's tiles or other frames
  if (window.__sbxGameAudio) return; window.__sbxGameAudio = true;
  const KEY = "sbx-audio";
  const DEF = { mode: "original", game: 100, crowd: 100, duck: true };
  const read = () => { let s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) {} return Object.assign({}, DEF, s); };
  let S = read();
  const status = { v: 1, mode: S.mode, hooked: false, contexts: 0, game: false, bed: 0, why: "" };
  const publish = () => {
    try { document.documentElement.dataset.sbxAudio = JSON.stringify(status); } catch (_) {}
    try { document.dispatchEvent(new CustomEvent("sbx-audio-status")); } catch (_) {}
  };
  // Original sound: install nothing at all, so the game is exactly as SmallBall made it.
  if (S.mode !== "custom") { status.why = "original"; publish(); return; }
  const AC = window.AudioContext;
  if (typeof AC !== "function" || typeof AudioNode !== "function") { status.why = "no-web-audio"; publish(); return; }

  const DUCK_TO = 0.35;           // the game at 35% (about −9 dB) while the booth talks: lower, never muted
  const MIN_BED = 3;              // fewer bed sources than this: not the game's crowd, leave it alone
  const P = AudioNode.prototype, conn = P.connect, disc = P.disconnect;
  const ST = new WeakMap();       // context → its state
  const live = new Set();         // contexts open now
  const INS = new WeakMap();      // bed source → { g: our gain, dest: the filter it really feeds }
  const FILT = new WeakMap();     // a bed or hiss filter → { st, kind }
  const COLOR = new WeakMap();    // buffer → is its noise coloured (pink/brown) rather than white?
  const pct = (x) => Math.max(0, Math.min(100, +x || 0));
  const gainOf = (p) => Math.pow(pct(p) / 100, 2);          // slider → gain, so the low end has room

  // Lag-1 autocorrelation of the first channel: white noise ≈ 0, pink ≈ 0.6–0.9, brown ≈ 1.
  function coloured(buf) {
    if (!buf) return false;
    if (COLOR.has(buf)) return COLOR.get(buf);
    let ok = false;
    try {
      const d = buf.getChannelData(0), n = Math.min(d.length - 1, 16384);
      let a = 0, b = 0; for (let i = 0; i < n; i++) { a += d[i] * d[i + 1]; b += d[i] * d[i]; }
      ok = n > 256 && b > 0 && a / b > 0.3;
    } catch (_) {}
    COLOR.set(buf, ok); return ok;
  }
  function glide(ctx, p, v, tau) {
    try {
      const t = ctx.currentTime;
      p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.setTargetAtTime(v, t, tau);
      if (v === 0) p.setValueAtTime(0, t + tau * 7);         // a glide only nears 0; land on true silence
    }
    catch (_) { try { p.value = v; } catch (__) {} }
  }

  // ---- Ducking: SmallBall Radio says when a line actually starts and ends ----
  let ducked = false, duckSafety = 0, duckRelease = 0;
  function setDuck(on, ms) {
    clearTimeout(duckRelease); clearTimeout(duckSafety);
    if (on) {
      duckSafety = setTimeout(() => setDuck(false), Math.min(60000, Math.max(2000, +ms || 20000)) + 1500);   // never stuck down
      if (!ducked) { ducked = true; applyAll(0.15); }
    } else if (ducked) {
      duckRelease = setTimeout(() => { ducked = false; applyAll(0.6); }, 350);   // a short gap between lines doesn't bounce the game
    }
  }
  function apply(st, tau) {
    if (!st.bus) return;
    const custom = S.mode === "custom";
    const game = !custom || !st.game ? 1 : gainOf(S.game) * (ducked && S.duck ? DUCK_TO : 1);
    glide(st.ctx, st.bus.gain, game, tau == null ? 0.2 : tau);
    const crowd = !custom || !st.game ? 1 : gainOf(S.crowd);
    for (const g of st.beds) glide(st.ctx, g.gain, crowd, 0.25);
  }
  function applyAll(tau) { for (const st of live) apply(st, tau); }
  function refresh() {
    const g = [...live].filter((st) => st.game);
    status.mode = S.mode; status.contexts = live.size; status.game = g.length > 0;
    status.bed = g.length ? g[g.length - 1].beds.length : 0;
    status.hiss = g.length ? g[g.length - 1].hiss : 0;
    status.why = live.size && !g.length ? "crowd-not-found" : "";
    publish();
  }

  // ---- The context ----
  function busOf(st) {
    if (!st.bus) {
      st.bus = st.ctx.createGain();
      conn.call(st.bus, st.ctx.destination);
      apply(st, 0.01);
    }
    return st.bus;
  }
  function classify(st) {
    st.building = false; st.born.clear();
    st.game = st.beds.length >= MIN_BED;
    st.built = true;
    if (st.game) { status.rebuilds = (status.rebuilds || 0) + (status.seenGame ? 1 : 0); status.seenGame = true; }
    apply(st, 0.01); refresh();
  }
  class SbxAudioContext extends AC {
    constructor(...a) {
      super(...a);
      const st = { ctx: this, bus: null, out: [], building: true, born: new Set(), beds: [], hiss: 0, levels: [], game: false, made: 0, t0: performance.now() };
      ST.set(this, st); live.add(st);
      Promise.resolve().then(() => classify(st));          // the player builds its whole graph in one go, right after this
      refresh();
    }
    createBufferSource(...a) {
      const s = super.createBufferSource(...a), st = ST.get(this);
      if (st) { st.made++; if (st.building) st.born.add(s); }
      return s;
    }
    close(...a) {
      const st = ST.get(this);
      if (st) { live.delete(st); ST.delete(this); refresh(); }
      return super.close(...a);
    }
  }
  try { Object.defineProperty(SbxAudioContext, "name", { value: "AudioContext" }); } catch (_) {}
  Object.defineProperty(window, "AudioContext", { value: SbxAudioContext, writable: true, configurable: true, enumerable: false });

  P.connect = function (dest, ...rest) {
    const st = this.context && ST.get(this.context);
    if (!st || !dest) return conn.call(this, dest, ...rest);
    if (dest === st.ctx.destination) { conn.call(this, busOf(st), ...rest); if (!st.out.includes(this)) st.out.push(this); return dest; }
    // a bed (or hiss) filter wiring into its own level control: keep that gain so the meter can read it
    const f = FILT.get(this);
    if (f && dest instanceof GainNode && !f.level) { f.level = dest.gain; st.levels.push(f); }
    if (st.building && st.born.has(this) && this instanceof AudioBufferSourceNode && this.loop && dest instanceof BiquadFilterNode && !INS.has(this)) {
      st.born.delete(this);
      if (coloured(this.buffer)) {
        const g = st.ctx.createGain(); g.gain.value = 1;
        conn.call(this, g); conn.call(g, dest, ...rest);
        INS.set(this, { g, dest }); st.beds.push(g); FILT.set(dest, { st, kind: "bed" });
        return dest;
      }
      st.hiss++; FILT.set(dest, { st, kind: "hiss" });
    }
    return conn.call(this, dest, ...rest);
  };
  P.disconnect = function (...a) {
    const st = this.context && ST.get(this.context);
    if (st && a.length) {
      if (a[0] === st.ctx.destination && st.bus) a[0] = st.bus;
      else { const i = INS.get(this); if (i && a[0] === i.dest) { a[0] = i.g; } }
    }
    return disc.apply(this, a);
  };
  status.hooked = true; refresh();
  // For testing by ear and in the browser console: localStorage["sbx-audio-debug"] = "1" exposes the contexts.
  try { if (localStorage.getItem("sbx-audio-debug") === "1") window.__sbxAudioDebug = { live, settings: () => S, connect: conn }; } catch (_) {}

  // ---- Settings from the Club Kit (isolated world) and the Radio ----
  document.addEventListener("sbx-audio-set", (e) => {
    try { const d = typeof e.detail === "string" ? JSON.parse(e.detail) : null; S = d ? Object.assign({}, DEF, d) : read(); } catch (_) { S = read(); }
    if (!S.duck && ducked) { ducked = false; clearTimeout(duckSafety); clearTimeout(duckRelease); }
    applyAll(0.2); refresh();
  });
  window.addEventListener("storage", (e) => { if (e.key === KEY) { S = read(); applyAll(0.2); refresh(); } });
  document.addEventListener("sbx-audio-duck", (e) => {
    let d = {}; try { d = typeof e.detail === "string" ? JSON.parse(e.detail) : {}; } catch (_) {}
    setDuck(!!d.on, d.ms);
  });
  // A snapshot for the settings page and testing: the crowd bed's own level (the player's crowd excitement shows
  // up there), the cheer hiss, and how many crowd sounds the player starts each second.
  let lastMade = 0, lastAt = 0;
  document.addEventListener("sbx-audio-ask", () => {
    const g = [...live].filter((st) => st.game).pop();
    if (g) {
      const lv = (k) => g.levels.filter((f) => f.kind === k).reduce((s, f) => s + (f.level ? f.level.value : 0), 0);
      const now = performance.now(), rate = lastAt ? ((g.made - lastMade) * 1000) / Math.max(1, now - lastAt) : 0;
      lastMade = g.made; lastAt = now;
      status.meter = { bed: +lv("bed").toFixed(3), hiss: +lv("hiss").toFixed(3), perSec: Math.round(rate), state: g.ctx.state, ducked, game: g.bus ? +g.bus.gain.value.toFixed(3) : 1 };
    } else delete status.meter;
    refresh();
  });
})();
