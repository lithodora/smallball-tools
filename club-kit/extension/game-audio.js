// SmallBall Club Kit: 🔊 SmallBall Audio, the game player's own sound (runs in the page, before the player starts).
// SmallBall's player makes every sound live with the browser's Web Audio: no sound files. Its crowd sits on a
// continuous "bed" of looping filtered noise (the whoosh players hear). With Custom mix on, this puts the whole game
// on its own volume, puts the crowd's ambience (that bed, the murmur, and the reaction cheers and groans) on a level
// of its own while every other sound stays as it is (bat, mitt, pitch and swing, umpire, organ, chants, claps,
// whistles, boos, stadium echo), starts the game's sound with the page, and lowers the game while SmallBall Radio talks.
// It only changes volumes inside this browser tab. Nothing is sent anywhere and nothing in the game is clicked.
// 🔇 Mute (the "mute" setting) silences the game's own sound at once, in either mode; the Radio keeps talking.
// With Original sound, the only thing installed is one volume knob at 100% in front of the speakers, so Mute
// can work without a reload; the game's sound is otherwise untouched. In both modes the game's sound starts with
// the page when the browser allows it (see autoStarter), so the anthem before Pro League games isn't missed.
//
// How it finds things without relying on the player's minified names:
//   • The player looks up window.AudioContext when its sound starts, so a subclass installed here is what it builds on.
//   • Everything a context sends to its speakers goes through a "game" gain we add in front of them.
//   • The crowd bed is recognised by its shape: looping noise sources created while the context is being built,
//     each wired straight into a filter, whose noise is "coloured" (pink or brown, not white). The cheer hiss is
//     white noise and is left alone. Each bed source gets a gain of its own in front of its filter.
//   • If fewer than 3 such sources turn up, the context is not treated as the game's: everything stays at 100%.
//   • The crowd's murmur and its reaction cheers and groans are recognised by the player's own sound-method names
//     (voice, chorus) on the call stack when each sound is made. If a player update renames them, those sounds stay
//     at 100% and the bed is still controlled.
// Audio made by the Club Kit itself (the Radio, its organ, Enhanced voices) runs in the extension's own script world
// or frame, which has its own copy of these browser classes, so none of it passes through here.
(() => {
  if (window.top !== window) return;                        // not inside Multiview's tiles or other frames
  if (window.__sbxGameAudio) return; window.__sbxGameAudio = true;
  const KEY = "sbx-audio";
  const DEF = { mode: "original", game: 100, crowd: 15, duck: true, mute: false, diagOn: false, diag: {} };
  // 🌬️ Crowd ambience (the "crowd" setting) is the crowd bed plus the crowd's murmur and its reaction cheers and groans.
  const AMBIENCE = { voices: 1, react: 1 };
  // 🔬 Crowd diagnostics (developers only; the settings show them with localStorage "sbx-audio-dev" = "1"):
  // each kind of crowd sound on its own level, to judge them by ear.
  const KINDS = ["bed", "hiss", "voices", "react", "boos", "claps", "whistles", "chants", "reverb", "fx"];
  const read = () => { let s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) {} return Object.assign({}, DEF, s); };
  let S = read();
  const status = { v: 1, mode: S.mode, hooked: false, contexts: 0, game: false, bed: 0, why: "", mute: !!S.mute };
  const publish = () => {
    try { document.documentElement.dataset.sbxAudio = JSON.stringify(status); } catch (_) {}
    try { document.dispatchEvent(new CustomEvent("sbx-audio-status")); } catch (_) {}
  };
  // ---- The game's sound starts with the page, not with the first click (Original sound and Custom mix) ----
  // SmallBall's player starts its sound only on the first click or key press anywhere on the page: it registers
  // one function on window for both "pointerdown" and "keydown". On a page you only watch, that first click was
  // often the Radio's button, so the game seemed to wait for the Radio, and anything at the start of the game
  // (the national anthem before Pro League games) was missed: the player only plays the anthem if its sound has
  // already started when the pregame begins. When the browser already allows this page to play sound (you've
  // clicked on SmallBall in this tab, or the browser's autoplay setting allows it), the kit calls that same function
  // once, so the game is heard by itself. Otherwise nothing changes: the first click or key press starts it, as
  // SmallBall made it. Firefox blocks sound on a fresh page until you click, unless play.smallball.com is allowed
  // to autoplay (padlock → Permissions → Autoplay → Allow Audio and Video). The listener-watch ends once found.
  function autoStarter(started, AC, refresh) {
    const wAdd = window.addEventListener, firstSeen = new Map();
    let starter = null, autoDone = false;
    const unwatch = () => { try { if (Object.prototype.hasOwnProperty.call(window, "addEventListener")) delete window.addEventListener; } catch (_) {} };
    function soundAllowed() {
      try { if (navigator.getAutoplayPolicy) return navigator.getAutoplayPolicy("audiocontext") === "allowed"; } catch (_) {}   // Firefox
      try { if (navigator.userActivation && navigator.userActivation.hasBeenActive) return true; } catch (_) {}
      try { const c = new AC(); const ok = c.state === "running"; c.close().catch(() => {}); return ok; } catch (_) { return false; }   // Chrome
    }
    function autoStart() {
      if (autoDone || !starter || started()) return;         // already started (a click got there first)
      if (document.visibilityState !== "visible") { document.addEventListener("visibilitychange", autoStart, { once: true }); return; }
      if (!soundAllowed()) { status.auto = "waiting-for-click"; refresh(); return; }
      autoDone = true; status.auto = "started";
      try { starter.call(window); } catch (_) { status.auto = "failed"; }
      refresh();
    }
    try {
      Object.defineProperty(window, "addEventListener", { configurable: true, writable: true, enumerable: false, value: function (type, fn, opt) {
        try {
          if (!starter && (this === window || this == null) && typeof fn === "function" && (type === "pointerdown" || type === "keydown") && (opt === true || (opt && opt.capture))) {
            const t = firstSeen.get(fn);
            if (t && t !== type) { starter = fn; unwatch(); setTimeout(autoStart, 0); } else firstSeen.set(fn, type);
          }
        } catch (_) {}
        return wAdd.apply(this, arguments);
      } });
      setTimeout(unwatch, 120000);                            // never found: stop watching
    } catch (_) {}
  }
  // Original sound: the game exactly as SmallBall made it, with one volume knob (at 100%) in front of the speakers
  // so 🔇 Mute works straight away, and the sound starts with the page when the browser allows it (above).
  if (S.mode !== "custom") {
    status.why = "original";
    const AC0 = window.AudioContext, AN0 = window.AudioNode;
    if (typeof AC0 !== "function" || typeof AN0 !== "function") { publish(); return; }
    const P0 = AN0.prototype, c0 = P0.connect, d0 = P0.disconnect, BUS = new WeakMap(), ctxs = new Set();
    const lvl = () => (S.mute ? 0 : 1);
    const set0 = (b, ctx) => { if (ctx.state !== "running") { try { b.gain.cancelScheduledValues(0); b.gain.value = lvl(); } catch (_) {} return; } try { const t = ctx.currentTime; b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(lvl(), t + 0.12); } catch (_) { try { b.gain.value = lvl(); } catch (__) {} } };
    const bus0 = (ctx) => { let b = BUS.get(ctx); if (!b) { b = ctx.createGain(); b.gain.value = lvl(); c0.call(b, ctx.destination); BUS.set(ctx, b); ctxs.add(ctx); status.contexts = ctxs.size; publish(); } return b; };
    P0.connect = function (dest, ...r) {
      try { const ctx = this.context; if (dest && ctx && dest === ctx.destination && !(ctx instanceof OfflineAudioContext)) { c0.call(this, bus0(ctx), ...r); return dest; } } catch (_) {}
      return c0.call(this, dest, ...r);
    };
    P0.disconnect = function (...a) {
      try { const ctx = this.context; if (a.length && ctx && a[0] === ctx.destination && BUS.has(ctx)) a[0] = BUS.get(ctx); } catch (_) {}
      return d0.apply(this, a);
    };
    const upd = () => { S = read(); status.mute = !!S.mute; for (const ctx of ctxs) { const b = BUS.get(ctx); if (b) set0(b, ctx); } publish(); };
    document.addEventListener("sbx-audio-set", (e) => { try { const d = typeof e.detail === "string" ? JSON.parse(e.detail) : null; if (d) { S = Object.assign({}, DEF, d); status.mute = !!S.mute; for (const ctx of ctxs) { const b = BUS.get(ctx); if (b) set0(b, ctx); } publish(); return; } } catch (_) {} upd(); });
    window.addEventListener("storage", (e) => { if (e.key === KEY) upd(); });
    autoStarter(() => ctxs.size > 0, AC0, publish);
    status.hooked = "mute-only"; publish(); return;
  }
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
  const DEV = (() => { try { return localStorage.getItem("sbx-audio-dev") === "1"; } catch (_) { return false; } })();
  const diagLvl = (k) => { const v = S.diag && S.diag[k]; return DEV && S.mode === "custom" && S.diagOn && v != null ? gainOf(v) : 1; };
  const kindLvl = (k) => (S.mode === "custom" && AMBIENCE[k] ? gainOf(S.crowd) : 1) * diagLvl(k);
  // Which kind of crowd sound is being made, from the names of the player's own sound methods on the call
  // stack (they are class method names, which the site's minifier keeps). A later player build could rename
  // them; those sounds are then simply left untagged, at 100%, and the crowd bed is still controlled. First match wins.
  const ROLES = [
    ["fx", /^(ump|umpVoice|nb|bat|glove|whoosh|swish|foulTip|wall|dirt|step|organ|organNote|anthem|anthemNotes|mode)$/],   // bat, mitt, umpire, organ: not crowd (100% unless you turn them down to listen)
    ["chants", /^(chant|runBar|sing|makeChoir|heyStomp|drumRally|rhythmClaps|ouendan|kick)$/],
    ["boos", /^boo$/], ["react", /^chorus$/], ["whistles", /^whistle$/], ["claps", /^(clap|syncClap)$/], ["voices", /^voice$/],
  ];
  function kindNow() {
    let st = ""; try { st = new Error().stack || ""; } catch (_) { return ""; }
    const names = []; const re = /(?:at (?:new )?(?:[\w$]+\.)*|^)([\w$]+)(?: \(|@)/gm; let m;
    while ((m = re.exec(st))) names.push(m[1]);
    for (const [k, rx] of ROLES) if (names.some((n) => rx.test(n))) return k;
    return "";
  }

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
  let ducked = false, duckSafety = 0, duckRelease = 0, duckTo = DUCK_TO;
  function setDuck(on, ms, to) {
    clearTimeout(duckRelease); clearTimeout(duckSafety);
    if (on) {
      duckSafety = setTimeout(() => setDuck(false), Math.min(60000, Math.max(2000, +ms || 20000)) + 1500);   // never stuck down
      const lvl = +to >= DUCK_TO && +to <= 1 ? +to : DUCK_TO;   // a big call asks for less (the crowd's roar stays under it)
      if (!ducked || lvl !== duckTo) { ducked = true; duckTo = lvl; applyAll(0.15); }
    } else if (ducked) {
      duckRelease = setTimeout(() => { ducked = false; applyAll(0.6); }, 350);   // a short gap between lines doesn't bounce the game
    }
  }
  function apply(st, tau) {
    if (!st.bus) return;
    const custom = S.mode === "custom";
    const game = S.mute ? 0 : !custom || !st.game ? 1 : gainOf(S.game) * (ducked && S.duck ? duckTo : 1);
    if (st.ctx.state !== "running") { try { st.bus.gain.cancelScheduledValues(0); st.bus.gain.value = game; } catch (_) {} } else glide(st.ctx, st.bus.gain, game, tau == null ? 0.2 : tau);
    const crowd = !custom || !st.game ? 1 : gainOf(S.crowd) * diagLvl("bed");
    for (const g of st.beds) glide(st.ctx, g.gain, crowd, 0.25);
    const on = custom && st.game;
    for (const g of st.hissG) glide(st.ctx, g.gain, on ? diagLvl("hiss") : 1, 0.1);
    if (st.revG) glide(st.ctx, st.revG.gain, on ? diagLvl("reverb") : 1, 0.1);
    for (const k of Object.keys(st.live)) { const v = on ? kindLvl(k) : 1; for (const g of st.live[k]) { try { g.gain.value = v; } catch (_) {} } }
  }
  function applyAll(tau) { for (const st of live) apply(st, tau); }
  function refresh() {
    const g = [...live].filter((st) => st.game);
    status.mode = S.mode; status.contexts = live.size; status.game = g.length > 0; status.mute = !!S.mute;
    status.bed = g.length ? g[g.length - 1].beds.length : 0;
    status.hiss = g.length ? g[g.length - 1].hiss : 0;
    status.why = live.size && !g.length ? "crowd-not-found" : "";
    status.diag = g.length ? { on: !!S.diagOn, counts: g[g.length - 1].counts, reverbSends: g[g.length - 1].revSends || 0 } : null;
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
    if (st.game) try { crowdReverb(st); } catch (_) {}
    st.edges = [];
    if (st.game) { status.rebuilds = (status.rebuilds || 0) + (status.seenGame ? 1 : 0); status.seenGame = true; }
    apply(st, 0.01); refresh();
  }
  const KIND = new WeakMap();     // a crowd sound's source node → its kind (diagnostics)
  const KG = new WeakMap();       // that source → the gain we put after it
  function tag(st, node) { const k = kindNow(); if (k) KIND.set(node, k); else st.counts.untagged = (st.counts.untagged || 0) + 1; }
  function kindGain(st, node, k) {
    let g = KG.get(node);
    if (!g) {
      g = st.ctx.createGain(); g.gain.value = kindLvl(k); conn.call(node, g); KG.set(node, g);
      const L = st.live[k] || (st.live[k] = []); L.push(g); if (L.length > 300) L.splice(0, L.length - 300);
      st.counts[k] = (st.counts[k] || 0) + 1;
    }
    return g;
  }
  // After the player's graph is built: give the crowd's reverb sends a level of their own. The crowd buses are
  // the ones the bed (far) and the cheer hiss (near) feed; their sends are the links from them into the gain
  // that feeds the reverb (the ConvolverNode). Organ and effects sends are left alone.
  function crowdReverb(st) {
    const E = st.edges, out = (n) => E.filter((e) => e[0] === n).map((e) => e[1]);
    const conv = E.find((e) => e[1] instanceof ConvolverNode); if (!conv) return;
    const revIn = conv[0], buses = new Set();
    for (const f of st.levels) {     // each bed band's / the hiss's own level → (panner) → its crowd bus
      const own = E.find((e) => e[0] instanceof GainNode && e[0].gain === f.level); if (!own) continue;
      let n = out(own[0])[0]; if (n instanceof StereoPannerNode) n = out(n)[0];
      if (n instanceof GainNode && n !== revIn) buses.add(n);
    }
    // walk forward from each crowd bus (gate, filters, send gains) to the links into revIn
    const sends = new Set();
    for (const b of buses) { const seen = new Set([b]), q = [[b, 0]]; while (q.length) { const [n, d] = q.shift(); for (const x of out(n)) { if (x === revIn) sends.add(n); else if (d < 3 && !seen.has(x) && !(x instanceof DynamicsCompressorNode) && !(x instanceof ConvolverNode) && !(x instanceof AudioDestinationNode)) { seen.add(x); q.push([x, d + 1]); } } } }
    if (!sends.size) return;
    st.revG = st.ctx.createGain(); st.revG.gain.value = 1; conn.call(st.revG, revIn);
    for (const n of sends) { try { disc.call(n, revIn); conn.call(n, st.revG); } catch (_) {} }
    st.revSends = sends.size;
  }
  class SbxAudioContext extends AC {
    constructor(...a) {
      super(...a);
      const st = { ctx: this, bus: null, out: [], edges: [], hissG: [], revG: null, live: {}, counts: {}, building: true, born: new Set(), beds: [], hiss: 0, levels: [], game: false, made: 0, t0: performance.now() };
      ST.set(this, st); live.add(st);
      Promise.resolve().then(() => classify(st));          // the player builds its whole graph in one go, right after this
      refresh();
    }
    createBufferSource(...a) {
      const s = super.createBufferSource(...a), st = ST.get(this);
      if (st) { st.made++; if (st.building) st.born.add(s); else if (st.game) tag(st, s); }
      return s;
    }
    createOscillator(...a) {
      const o = super.createOscillator(...a), st = ST.get(this);
      if (st && !st.building && st.game) tag(st, o);
      return o;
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
    if (st.building && !(dest instanceof AudioParam)) st.edges.push([this, dest]);
    const kd = KIND.get(this);
    if (kd && !(dest instanceof AudioParam)) {
      if (this instanceof OscillatorNode && this.frequency.value < 20) KIND.delete(this);   // a vibrato wobble, not a voice
      else if (AMBIENCE[kd] || (DEV && S.diagOn)) { conn.call(kindGain(st, this, kd), dest, ...rest); return dest; }
    }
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
      const g = st.ctx.createGain(); g.gain.value = 1; conn.call(this, g); conn.call(g, dest, ...rest);
      INS.set(this, { g, dest }); st.hissG.push(g);
      return dest;
    }
    return conn.call(this, dest, ...rest);
  };
  P.disconnect = function (...a) {
    const kg = KG.get(this);
    if (kg) { if (!a.length) { try { disc.call(kg); } catch (_) {} return disc.call(this); } if (!(a[0] instanceof AudioParam)) return disc.apply(kg, a); }
    const st = this.context && ST.get(this.context);
    if (st && a.length) {
      if (a[0] === st.ctx.destination && st.bus) a[0] = st.bus;
      else { const i = INS.get(this); if (i && a[0] === i.dest) { a[0] = i.g; } }
    }
    return disc.apply(this, a);
  };
  autoStarter(() => live.size > 0, AC, refresh);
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
    setDuck(!!d.on, d.ms, d.to);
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
