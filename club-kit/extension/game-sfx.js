// SmallBall Club Kit: 🔊 SmallBall SFX pack (⚙ Club Kit settings → 🔊 SmallBall Audio → SmallBall SFX pack).
// Runs in the game player's page, before the player starts, and only when the setting was on as the page loaded.
//
// SmallBall's player makes every sound live with Web Audio from one private sound "engine". With the SFX pack on,
// this finds that engine the moment it builds its sound (the engine stores its white-noise buffer as `white` then,
// so a one-time catch on that name sees it, and is taken away again), and swaps a few of its sounds, on that one
// object only:
//   • bat      a wooden bat (noise click, three wood modes, a low thump); a metal bat stays the game's own
//   • mitt     each catch is the game's pop or a deeper leather pop, at random
//   • organ    the game's 7 drawbars plus key click, percussion and a Leslie-style vibrato
//   • crowd    recorded crowd sounds (club-kit/extension/sfx/, from freesound.org, see sfx/CREDITS.md) in place of
//              the game's noise crowd: murmur beds that blend into each other, cheers in four sizes, a favourite
//              batter's cheer, small and big groans, boos, rhythm claps when the organ calls for them, a vendor
//              now and then, and a long fly ball's "ooh" that turns into a cheer or a groan.
// The game still decides every moment (how big a cheer is, when a fly is long, when the organ asks for claps): its
// own crowd state is read before and after each of its crowd methods (react, newBatter, anticipate, boo).
// Chants, whistles, the umpire and the pitch and swing sounds are the game's own. Everything plays through the
// game's own buses, so 🔊 Game volume, 🔇 Mute and the Radio's ducking still apply.
// The sound files are read by audio.js (the extension's own side) and handed over with window.postMessage, since a
// page script can't read extension files directly. Nothing is sent anywhere and nothing in the game is clicked.
// If anything fails, that sound falls back to the game's own.
(() => {
  if (window.top !== window || window.__sbxSfx) return; window.__sbxSfx = true;
  const KEY = "sbx-audio";
  const settings = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) { return {}; } };
  const on = () => !!settings().sfx;
  // 🌬️ Crowd ambience (Custom mix only) sets the recorded crowd's level, as it does the game's own crowd
  const crowdLevel = () => { const a = settings(); if (a.mode !== "custom") return 1; const p = Math.max(0, Math.min(100, a.crowd == null ? 15 : +a.crowd || 0)); return Math.pow(p / 100, 2); };
  let ON = on();
  if (!ON) return;                                            // off as the page loaded: nothing is installed

  const status = { v: 1, hooked: true, engine: false, files: 0, decoded: 0, errors: [] };
  const publish = () => { try { document.documentElement.dataset.sbxSfx = JSON.stringify(status); document.dispatchEvent(new CustomEvent("sbx-sfx-status")); } catch (_) {} };
  const err = (where, e) => { if (status.errors.length < 20) status.errors.push(where + ": " + ((e && e.message) || e)); publish(); };

  // ======================= sound recipes =======================
  const F = (a, b) => a + Math.random() * (b - a);
  const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const LEVEL = { bat: 1.05, glove: 0.78, organ: 0.98, loops: 1 };   // loudness-matched to the game's own (offline render, RMS)
  const track = (E, src, nodes) => {
    if (typeof E.track === "function") return E.track(src, nodes);
    src.onended = () => { try { src.disconnect(); nodes.forEach((n) => n.disconnect()); } catch (_) {} };
  };
  function nb(E, t, dur, type, freq, Q, amp, dest, pan = F(-0.08, 0.08), att = 0.001) {   // filtered noise burst
    const c = E.ctx, s = c.createBufferSource(); s.buffer = E.white;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = Q;
    const g = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + att); g.gain.exponentialRampToValueAtTime(5e-4, t + att + dur);
    s.connect(f).connect(g).connect(p).connect(dest || E.sfx); track(E, s, [f, g, p]);
    s.start(t, F(0, 3.5)); s.stop(t + att + dur + 0.02);
  }
  function ping(E, t, freq, decay, amp, dest, type = "sine", toFreq, glide) {   // one struck partial
    const c = E.ctx, o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (toFreq) o.frequency.exponentialRampToValueAtTime(toFreq, t + glide);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.0005); g.gain.exponentialRampToValueAtTime(0.001 * Math.max(amp, 1e-3), t + decay);
    o.connect(g).connect(dest || E.sfx); track(E, o, [g]); o.start(t); o.stop(t + decay + 0.02);
  }
  // Wood bat: 10 ms noise click at 3.2 kHz, three inharmonic wood modes (1150/1820/2450 Hz), a 280 → 90 Hz thump.
  function bat(E, t, contact, power) {
    const r = (0.35 + 0.65 * power) * LEVEL.bat, k = contact < 0.4 ? F(0.7, 0.8) : F(0.97, 1.03);
    nb(E, t, 0.01, "bandpass", 3200 * k, 1.2, r * (0.55 + 0.5 * contact), E.sfx, F(-0.05, 0.05), 0.001);
    [[1150, 0.06, 0.5], [1820, 0.045, 0.36], [2450, 0.035, 0.26]].forEach(([f, d, m]) => ping(E, t, f * k * F(0.98, 1.02), d * (0.6 + 0.6 * contact), r * m * (0.45 + 0.6 * contact), E.sfx, "triangle"));
    ping(E, t, 280 * k, 0.07, r * 0.55, E.sfx, "sine", 90, 0.025);
  }
  // Leather mitt pop: the same recipe, lower (575/910/1225 Hz modes, 140 → 55 Hz thump, duller 800 Hz burst).
  function glove(E, t, mph, dist) {
    const dest = dist > 80 && E.sfxFar ? E.sfxFar : E.sfx, r = (1.6 / (1 + Math.max(0, dist) / 150)) * LEVEL.glove, a = Math.min(1.3, Math.pow(mph / 90, 2));
    nb(E, t, 0.01, "bandpass", 800 * F(0.9, 1.1), 1, r * (0.35 + 0.65 * a), dest, F(-0.08, 0.08), 0.001);
    [[575, 0.04, 0.3], [910, 0.03, 0.2], [1225, 0.025, 0.12]].forEach(([f, d, m]) => ping(E, t, f * F(0.95, 1.05), d, r * m * (0.4 + 0.5 * a), dest, "triangle"));
    ping(E, t, 140 * F(0.92, 1.08), 0.08, r * (0.3 + 0.4 * a), dest, "sine", 55, 0.025);
  }
  function sharedLfo(E, hz) {
    E.__sbxLfo = E.__sbxLfo || {};
    if (!E.__sbxLfo[hz] || E.__sbxLfo[hz].context !== E.ctx) { const o = E.ctx.createOscillator(); o.frequency.value = hz; o.start(); E.__sbxLfo[hz] = o; }
    return E.__sbxLfo[hz];
  }
  // Ballpark organ: the game's 7 drawbars, plus key click, Hammond-style percussion and Leslie-style vibrato.
  function organNote(E, t, midi, dur, vel = 1, dest) {
    const c = E.ctx, g = c.createGain(), lv = 0.09 * vel * LEVEL.organ, f0 = midiHz(midi), out = dest || E.organIn;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(lv, t + 0.006); g.gain.setValueAtTime(lv, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 0.06);
    g.connect(out);
    const lfo = sharedLfo(E, 6.7);
    [[0.5, 0.25], [1, 1], [2, 0.7], [3, 0.35], [4, 0.4], [6, 0.12], [8, 0.15]].forEach(([h, m], i) => {
      const o = c.createOscillator(); o.frequency.value = f0 * h; const p = c.createGain(); p.gain.value = m;
      let dep = null; if (h >= 2) { dep = c.createGain(); dep.gain.value = 9; lfo.connect(dep).connect(o.detune); }   // ±9 cents
      o.connect(p).connect(g); o.start(t); o.stop(t + dur + 0.1);
      o.onended = () => { o.disconnect(); p.disconnect(); if (dep) dep.disconnect(); if (i === 0) g.disconnect(); };
    });
    const po = c.createOscillator(); po.frequency.value = f0 * 3; const pg = c.createGain();   // percussion: 3rd harmonic, struck and fading
    pg.gain.setValueAtTime(0, t); pg.gain.linearRampToValueAtTime(lv * 0.9, t + 0.003); pg.gain.exponentialRampToValueAtTime(lv * 0.01, t + Math.min(0.35, dur + 0.05));
    po.connect(pg).connect(out); track(E, po, [pg]); po.start(t); po.stop(t + Math.min(0.4, dur + 0.1));
    nb(E, t, 0.004, "bandpass", 2600, 0.8, lv * 1.2, out, 0, 0.0005);   // key click
  }

  // ======================= the recorded crowd =======================
  // Each file is sorted into a pool by the words in its name (see sfx/README.md):
  //   murmur… beds · vendor/beer/program… calls · cheer… with milder < mild < big < huge (homer/grand = huge)
  //   favorite… · groan… (milder/mild/small = small) · ooh… · boo… · clap_rhythm… · ooh_to_cheer / ooh_to_groan
  const TIERS = ["milder", "mild", "big", "huge"];
  function classify(name) {
    const n = name.toLowerCase().replace(/(\.[a-z0-9]+)+$/, "");
    const tier = /milder|small|light|polite|smatter/.test(n) ? 0 : /mild|medium|moderate/.test(n) ? 1 : /huge|homer|grand|wild|massive|erupt|walk.?off/.test(n) ? 3 : /big|loud|strong/.test(n) ? 2 : -1;
    if (/(ooh|gasp).*(cheer|yeah|roar)/.test(n)) return { pool: "flyCheer" };
    if (/(ooh|gasp).*(groan|aww|sigh)/.test(n)) return { pool: "flyGroan" };
    if (/murmur|ambien|walla|chatter|crowd.?bed|background/.test(n)) return { pool: "murmur" };
    if (/vendor|beer|program|peanut|hot.?dog|popcorn|soda|cotton|hawker|cracker/.test(n)) return { pool: "vendor" };
    if (/boo/.test(n)) return { pool: "boo" };
    if (/groan|aww|sigh|disappoint|ugh/.test(n)) return { pool: "groan", tier: tier >= 2 || tier === -1 ? 1 : 0 };
    if (/ooh|gasp|anticip/.test(n)) return { pool: "ooh" };
    if (/rhythm|rythm|clap.?along|rally|stomp|chant/.test(n)) return { pool: "rhythm" };
    if (/favou?rite|walk.?up|intro|star.?batter/.test(n)) return { pool: "favorite" };
    if (/cheer|roar|applau|clap|yeah|celebr|homer|grand|ovation/.test(n) || tier >= 0) return { pool: "cheer", tier: tier < 0 ? 2 : tier };
    return { pool: "" };
  }
  function levelOf(buf) { const d = buf.getChannelData(0); let s = 0, n = 0; for (let i = 0; i < d.length; i += 4) { s += d[i] * d[i]; n++; } return Math.sqrt(s / Math.max(1, n)) || 1e-4; }
  function crowdPack(E, files, dest) {   // files: [{ name, buf }]
    const c = E.ctx, out = c.createGain(); out.connect(dest);
    const P = { murmur: [], vendor: [], boo: [], ooh: [], favorite: [], rhythm: [], cheer: [[], [], [], []], groan: [[], []], flyCheer: [], flyGroan: [] }, unused = [];
    for (const f of files) {
      const k = classify(f.name); f.norm = Math.min(4, 0.12 / levelOf(f.buf));   // levelled, never boosted more than +12 dB
      if (!k.pool) { unused.push(f.name); continue; }
      if (k.tier != null) P[k.pool][k.tier].push(f); else P[k.pool].push(f);
    }
    const glide = (p, v, tau) => { const n = c.currentTime; p.cancelScheduledValues(n); p.setTargetAtTime(v, n, tau); };
    const pickFrom = (arr, avoid) => { const a = arr.length > 1 && avoid ? arr.filter((x) => x !== avoid) : arr; return a[Math.floor(Math.random() * a.length)]; };
    const nearest = (tiers, i) => { for (let d = 0; d < tiers.length; d++) for (const j of [i - d, i + d]) if (tiers[j] && tiers[j].length) return { list: tiers[j], tier: j }; return null; };
    // murmur: two staggered layers; each plays one murmur through, then crossfades (2 s) into another
    const mBus = c.createGain(); mBus.gain.value = 0; mBus.connect(out);
    const layers = [], XF = 2;
    function segment(L, when) {
      const f = pickFrom(P.murmur.length > 2 ? P.murmur.filter((x) => !layers.some((o) => o !== L && o.f === x)) : P.murmur, L.f) || P.murmur[0];
      const s = c.createBufferSource(); s.buffer = f.buf; const g = c.createGain(), n = c.createGain(); n.gain.value = f.norm;
      const p = c.createStereoPanner(); p.pan.value = F(-0.35, 0.35); s.connect(n).connect(g).connect(p).connect(mBus);
      const len = f.buf.duration, off = len > 2 * XF + 4 ? F(0, Math.min(3, len - 2 * XF - 4)) : 0, play = Math.max(XF * 2 + 0.5, len - off);
      g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.7, when + XF); g.gain.setValueAtTime(0.7, when + play - XF); g.gain.linearRampToValueAtTime(0, when + play);
      s.start(when, off); s.stop(when + play + 0.05); s.onended = () => { try { s.disconnect(); n.disconnect(); g.disconnect(); p.disconnect(); } catch (_) {} };
      L.f = f; L.s = s; L.next = when + play - XF;
    }
    if (P.murmur.length) for (let i = 0; i < 2; i++) { const L = { f: null }; layers.push(L); segment(L, c.currentTime + 0.05 + i * F(2, 6)); }
    // one-shots
    const shots = [];
    const MAXLEN = { cheer: [7, 9, 12, 20], favorite: 10, groan: [4, 8], ooh: 5, boo: 10, vendor: 40, rhythm: 10 };
    const LEVEL_OF = { cheer: [0.55, 0.75, 0.95, 1.15], favorite: 0.85, groan: [0.6, 0.85], ooh: 0.7, boo: 0.8, vendor: 0.4, rhythm: 0.6 };
    function shot(f, gain, maxLen, opt = {}) {
      const s = c.createBufferSource(); s.buffer = f.buf; if (opt.loopFor) s.loop = true;
      const g = c.createGain(), n = c.createGain(); n.gain.value = f.norm; const p = c.createStereoPanner(); p.pan.value = opt.pan != null ? opt.pan : F(-0.2, 0.2);
      let tail = s, lp = null; if (opt.far) { lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200; s.connect(lp); tail = lp; }
      tail.connect(n).connect(g).connect(p).connect(out);
      const t = c.currentTime + 0.02, len = opt.loopFor || Math.min(f.buf.duration - (opt.offset || 0), maxLen), fin = opt.fadeIn || 0.06;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + fin);
      if (len < f.buf.duration || opt.loopFor || opt.fadeOut) { const fo = Math.min(opt.fadeOut || 1.5, len / 2); g.gain.setValueAtTime(gain, t + len - fo); g.gain.linearRampToValueAtTime(0, t + len); }
      if (opt.hold) { s.loop = true; s.loopStart = opt.hold[0]; s.loopEnd = opt.hold[1]; }
      s.start(t, opt.offset || 0); s.stop(t + len + 0.05);
      const sh = { s, g, kind: opt.kind, size: opt.size || 0, until: t + len }; shots.push(sh);
      s.onended = () => { const i = shots.indexOf(sh); if (i >= 0) shots.splice(i, 1); try { s.disconnect(); n.disconnect(); g.disconnect(); p.disconnect(); if (lp) lp.disconnect(); } catch (_) {} };
      return sh;
    }
    function duckOlder(kind, size) {   // a bigger moment takes over from a smaller one still playing
      const n = c.currentTime;
      for (const sh of shots) if (sh.kind === kind && sh.size <= size) { sh.g.gain.cancelScheduledValues(n); sh.g.gain.setTargetAtTime(0, n, 0.25); try { sh.s.stop(n + 1.2); } catch (_) {} }
    }
    const last = {};
    function play(pool, tier, amount, opt = {}) {
      let list = P[pool], t = tier;
      if (pool === "cheer" || pool === "groan") { const nr = nearest(list, tier); if (!nr) return false; list = nr.list; t = nr.tier; }
      if (!list.length) return false;
      const f = pickFrom(list, last[pool]); last[pool] = f;
      api.log.push(`${pool}${pool === "cheer" || pool === "groan" ? " · " + (pool === "cheer" ? TIERS[t] : t ? "big" : "small") : ""}: ${f.name}`); if (api.log.length > 30) api.log.shift();
      const lvA = Array.isArray(LEVEL_OF[pool]) ? LEVEL_OF[pool][t] : LEVEL_OF[pool], ml = Array.isArray(MAXLEN[pool]) ? MAXLEN[pool][t] : MAXLEN[pool];
      const size = (pool === "cheer" ? t : pool === "favorite" ? 2 : pool === "groan" ? t : 0) + (opt.boost || 0);
      duckOlder(pool === "favorite" ? "cheer" : pool, size);
      shot(f, LEVEL.loops * lvA * (0.75 + 0.35 * Math.min(1, amount)), ml, { kind: pool === "favorite" ? "cheer" : pool, size, far: opt.far, pan: opt.pan, loopFor: opt.loopFor, fadeIn: pool === "vendor" ? 1.5 : opt.fadeIn, fadeOut: pool === "vendor" ? 2 : 0 });
      return true;
    }
    // long fly: where the "ooh" turns. With both clips, it's where they stop being the same recording (they share
    // the ooh); otherwise the biggest jump in loudness in the clip's middle.
    let TURN = null;
    function blocks(b, ms = 50) { const d = b.getChannelData(0), n = Math.round(b.sampleRate * ms / 1000), e = []; for (let i = 0; i + n <= d.length; i += n) { let s = 0; for (let j = i; j < i + n; j++) s += d[j] * d[j]; e.push(10 * Math.log10(s / n + 1e-12)); } return e; }
    function turnPoint() {
      if (TURN != null) return TURN;
      const a = P.flyCheer[0], b = P.flyGroan[0];
      if (a && b) {
        const ea = blocks(a.buf), eb = blocks(b.buf), n = Math.min(ea.length, eb.length); let i = 0, miss = 0;
        for (; i < n; i++) { if (Math.abs(ea[i] - eb[i]) > 1.5 && ea[i] > -60) { if (++miss >= 3) { i -= 2; break; } } else miss = 0; }
        if (i > 10 && i < n) return (TURN = i * 0.05);
      }
      const f = a || b, e = blocks(f.buf, 100); let best = Math.floor(e.length * 0.45), bd = -1e9;
      for (let i = Math.floor(e.length * 0.2); i < Math.floor(e.length * 0.85) - 3; i++) { const d = e[i + 3] - e[i]; if (d > bd) { bd = d; best = i + 1; } }
      return (TURN = best * 0.1);
    }
    let fly = null;
    function flyStart() {
      const f = P.flyCheer[0] || P.flyGroan[0]; if (!f) return play("ooh", 0, 0.8);
      const T = turnPoint(), e = blocks(f.buf, 50), top = Math.max(...e); let start = 0; while (start < e.length && e[start] < top - 40) start++;
      const off = Math.min(start * 0.05, Math.max(0, T - 2.5));
      if (fly) flyFade();
      api.log.push(`long fly · ooh: ${f.name} (turns at ${T.toFixed(1)} s)`);
      const sh = shot(f, LEVEL.loops * 0.85, 12, { kind: "fly", offset: off, hold: [Math.max(off, T - 1.2), T], fadeIn: 0.15, fadeOut: 1.5 });
      fly = { sh, T, at: c.currentTime };
      return true;
    }
    function flyFade() { if (!fly) return; const n = c.currentTime; fly.sh.g.gain.cancelScheduledValues(n); fly.sh.g.gain.setTargetAtTime(0, n, 0.06); try { fly.sh.s.stop(n + 0.4); } catch (_) {} fly = null; }
    function flyEnd(good, amount) {
      if (!fly) return false;
      const T = fly.T; flyFade();
      const list = good ? P.flyCheer : P.flyGroan;
      if (!list.length) return false;
      const f = pickFrom(list); api.log.push(`long fly · ${good ? "cheer" : "groan"}: ${f.name}`);
      shot(f, LEVEL.loops * 0.85 * (0.8 + 0.3 * Math.min(1, amount)), 14, { kind: good ? "cheer" : "groan", size: good ? 2 : 1, offset: Math.min(T, f.buf.duration - 1), fadeIn: 0.08 });
      return true;
    }
    function foul() {
      if (P.flyGroan.length && Math.random() < 0.6) {
        const f = pickFrom(P.flyGroan), T = turnPoint(); api.log.push(`foul · ooh to groan: ${f.name}`);
        shot(f, LEVEL.loops * 0.6, 6, { kind: "ooh", offset: Math.max(0, T - 1.2), fadeIn: 0.1 });
        return true;
      }
      return play("ooh", 0, 0.4);
    }
    let vendorAt = c.currentTime + F(15, 40);
    const api = {
      pools: P, unused, log: [],
      // a play: dc = how much the game raised its cheer, dg = its groan; type = the game's event name
      react(type, dc, dg) {
        if (fly && type !== "pitch" && type !== "run") {   // the long fly came down: the ooh turns into a cheer or a groan
          const done = flyEnd(dc >= dg, Math.max(dc, dg));
          if ((type === "homerun" || type === "grandslam") && dc > 0.3) return play("cheer", 3, dc, { boost: type === "grandslam" ? 0.5 : 0 });
          if (done) return;
        }
        if ((type === "homerun" || type === "grandslam") && dc > 0.3) return play("cheer", 3, dc, { boost: type === "grandslam" ? 0.5 : 0 });
        if (type === "foul") return foul();
        if (dc >= 0.12) play("cheer", dc < 0.3 ? 0 : dc < 0.45 ? 1 : dc < 0.75 ? 2 : 3, dc);
        if (dg >= 0.15) play("groan", dg < 0.45 ? 0 : 1, dg);
      },
      batter(stars, dc) {
        if (stars >= 7 && dc >= 0.3 && P.favorite.length) return play("favorite", 0, dc);
        if (dc >= 0.12) return play("cheer", dc < 0.3 ? 0 : 1, dc);
      },
      flyStart,
      boo(amount) { if (amount > 0.05) play("boo", 0, amount); },
      rhythm(secs) { return P.rhythm.length ? play("rhythm", 0, 0.7, { loopFor: secs || 9.5 }) : false; },
      // every 50 ms: st = the game's crowd state { E, cheer }, size 0..1 (0 when the game has no crowd)
      // crowd = false when the game has its crowd off (Practice on the trainer, its crowd mute): the murmur fades out too
      update(st, size, crowd = true) {
        const now = c.currentTime, ex = Math.min(1, st.E || 0), loud = shots.some((s) => s.kind === "cheer" || s.kind === "groan" || s.kind === "fly");
        if (fly && now - fly.at > 9) flyFade();
        glide(mBus.gain, crowd ? LEVEL.loops * (0.4 + 0.6 * size) * (0.45 + 0.5 * ex) * (loud ? 0.7 : 1) : 0, crowd ? 0.6 : 0.15);
        for (const L of layers) if (now > L.next - 0.5) segment(L, Math.max(now + 0.05, L.next));
        if (P.vendor.length && now > vendorAt) {
          vendorAt = now + F(25, 70);
          if (!loud && (st.cheer || 0) < 0.25 && size > 0) play("vendor", 0, 0.5, { far: true, pan: F(-0.8, 0.8) });
        }
      },
      stop() { for (const L of layers) try { L.s.stop(); } catch (_) {} for (const s of shots.slice()) try { s.s.stop(); } catch (_) {} try { out.disconnect(); } catch (_) {} },
    };
    return api;
  }

  // ======================= the sound files, from audio.js =======================
  let FILES = null;                                           // [{ name, bytes }]
  const decoded = new WeakMap();                              // engine → Promise of [{ name, buf }]
  window.addEventListener("message", (e) => {
    const d = e.data;
    if (e.source !== window || !d || d.sbxSfxPack !== 1 || FILES || !Array.isArray(d.files)) return;
    FILES = d.files.filter((f) => f && typeof f.name === "string" && f.bytes instanceof ArrayBuffer);
    if (Array.isArray(d.missing)) d.missing.slice(0, 5).forEach((m) => err("file", m));
    if (!FILES.length) err("files", "the kit couldn't read its crowd recordings (sfx/*.mp3)");
    status.files = FILES.length; publish();
    engines.forEach(start);
  });
  const ask = () => document.dispatchEvent(new CustomEvent("sbx-sfx-ask"));

  // ======================= finding and changing the game's engine =======================
  const engines = [];
  const desc = Object.getOwnPropertyDescriptor(Object.prototype, "white");
  if (!desc) Object.defineProperty(Object.prototype, "white", {
    configurable: true, enumerable: false,
    get() { return undefined; },
    set(v) {
      Object.defineProperty(this, "white", { value: v, writable: true, configurable: true, enumerable: true });
      try { if (v && typeof AudioBuffer !== "undefined" && v instanceof AudioBuffer && this.ctx && typeof this.bat === "function" && typeof this.organNote === "function") adopt(this); } catch (e) { err("adopt", e); }
    },
  });
  const unhook = () => { try { if (!desc && Object.getOwnPropertyDescriptor(Object.prototype, "white")) delete Object.prototype.white; } catch (_) {} };
  setTimeout(unhook, 10 * 60 * 1000);                         // never left in place for long if no engine turns up

  const packOf = (e) => (ON && e.__sbx && e.__sbx.pack) || null;
  function adopt(eng) {
    if (engines.includes(eng)) return;
    engines.push(eng); unhook(); status.engine = true; publish();
    const P = Object.getPrototypeOf(eng);
    const clamp = (x) => Math.max(0, Math.min(1, +x || 0));
    const wrap = (name, fn) => {                               // our sound, or the game's own if off or anything fails
      const orig = P[name]; if (typeof orig !== "function") return;
      eng[name] = function (...a) {
        if (ON) try { const r = fn.call(this, orig, a); if (r !== false) return r; } catch (e) { err(name, e); }
        return orig.apply(this, a);
      };
    };
    wrap("bat", function (orig, [t, e]) { if (!this.ok() || (this.P && this.P.bat === "metal")) return false; bat(this, this.now(), clamp(t), clamp(e)); });
    wrap("glove", function (orig, [t, e]) { if (Math.random() < 0.5 || !this.ok()) return false; glove(this, this.now(), t, e); });
    wrap("organNote", function (orig, [t, e, n, i = 1, r]) { organNote(this, t, e, n, i, r); });
    // with the recorded crowd playing, the game's synthesized murmur, claps and reaction bursts are left out
    wrap("voice", function () { if (!packOf(this)) return false; });
    wrap("clap", function () { if (!packOf(this)) return false; });
    wrap("chorus", function () { if (!packOf(this)) return false; });
    // the game's crowd moments drive the recordings: its crowd state is read before and after
    const before = (e) => ({ c: e.S.cheer, g: e.S.groan, b: e.S.boo, a: e.S.anticOn });
    for (const [name, after] of [
      ["react", (e, b, a) => packOf(e).react(a[0], e.S.cheer - b.c, e.S.groan - b.g)],
      ["newBatter", (e, b, a) => packOf(e).batter(typeof a[1] === "number" ? a[1] : e.B && e.B.stars != null ? e.B.stars : 5, e.S.cheer - b.c)],
      ["anticipate", (e, b, a) => a[0] && !b.a && packOf(e).flyStart()],
      ["boo", (e, b) => packOf(e).boo(Math.max(0.3, (e.S.boo - b.b) * 2))],
    ]) {
      const o = P[name]; if (typeof o !== "function") continue;
      eng[name] = function (...a) {
        const pk = packOf(this); let b = null; if (pk && this.S) b = before(this);
        const r = o.apply(this, a);
        if (b) try { after(this, b, a); } catch (x) { err(name, x); }
        return r;
      };
    }
    // the organ's clap-along cue: the recorded rhythm claps play instead of the synthesized ones
    if (typeof P.rhythmClaps === "function") eng.rhythmClaps = function (...a) {
      const pk = packOf(this); if (!pk || !pk.pools.rhythm.length || !this.S) return P.rhythmClaps.apply(this, a);
      if (this.ctx.currentTime < this.S.clapUntil) return;
      const secs = (60 / 126) * 20; pk.rhythm(secs); const e = this.ctx.currentTime + 0.1 + secs;
      this.S.clapUntil = e; this.S.busyUntil = Math.max(this.S.busyUntil || 0, e + 1); this.S.interest = Math.min(1, (this.S.interest || 0) + 0.04);
    };
    queueMicrotask(() => setup(eng));                          // the graph is complete once this synchronous build() returns
    // The player can close its sound and build it again (a new context, a new graph): watch its `white` for that.
    let w = eng.white;
    try { Object.defineProperty(eng, "white", { configurable: true, enumerable: true, get() { return w; }, set(v) { w = v; if (v && eng.__sbx) queueMicrotask(() => setup(eng)); } }); } catch (e) { err("rebuild watch", e); }
    try { if (localStorage.getItem("sbx-audio-debug") === "1") window.__sbxSfxEngines = engines; } catch (_) {}
  }
  // The game's continuous noise crowd (beds and cheer hiss) gets a fader of its own, closed while the recordings play.
  function setup(eng) {
    try {
      const old = eng.__sbx;
      if (old) { if (old.ctx === eng.ctx) return; clearInterval(old.timer); if (old.pack) try { old.pack.stop(); } catch (_) {} }   // a rebuild: let the old graph go
      const c = eng.ctx, X = (eng.__sbx = { ctx: c, faders: [], pack: null, crowd: c.createGain() });
      X.crowd.gain.value = crowdLevel(); X.crowd.connect(eng.near);
      const fader = (from, to) => { const g = c.createGain(); g.gain.value = 1; from.disconnect(); from.connect(g).connect(to); X.faders.push(g); };
      for (const b of eng.bedding || []) try { fader(b.g, eng.far); } catch (e) { err("bedding", e); }
      for (const b of eng.bed || []) try { fader(b.bp, b.g); } catch (e) { err("bed", e); }
      if (eng.hiss && eng.near) try { fader(eng.hiss, eng.near); } catch (e) { err("hiss", e); }
      X.timer = setInterval(() => drive(eng), 50);
      start(eng);
      if (!FILES) ask();
    } catch (e) { err("setup", e); }
  }
  function start(eng) {
    const X = eng.__sbx; if (!X || !FILES || X.pack || X.loading) return;
    X.loading = true;
    const c = eng.ctx;
    Promise.all(FILES.map((f) => c.decodeAudioData(f.bytes.slice(0)).then((buf) => ({ name: f.name, buf }), (e) => { err("decode " + f.name, e); return null; })))
      .then((list) => {
        X.loading = false; list = list.filter(Boolean); status.decoded = list.length;
        if (!list.length || eng.ctx !== c || eng.__sbx !== X) return publish();
        X.pack = crowdPack(eng, list, X.crowd); status.unused = X.pack.unused; publish();
        apply(eng);
      });
  }
  function apply(eng) {
    const X = eng.__sbx; if (!X) return;
    const t = eng.ctx.currentTime, v = packOf(eng) ? 0 : 1;
    for (const g of X.faders) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, 0.4); }
    X.crowd.gain.cancelScheduledValues(t); X.crowd.gain.setTargetAtTime(crowdLevel(), t, 0.1);
  }
  function drive(eng) {
    const pk = packOf(eng); if (!pk) return;
    const crowd = typeof eng.crowdOn === "function" ? eng.crowdOn() : true, S = eng.S || {};
    pk.update(crowd ? S : { cheer: 0, groan: 0, E: 0 }, crowd ? S.size || 0 : 0, crowd);
  }
  // turning the setting off works at once (back to the game's own sounds); turning it on needs a reload
  const reread = () => { const was = ON; ON = on(); engines.forEach((e) => { if (was !== ON) { if (!ON && e.__sbx && e.__sbx.pack) { e.__sbx.pack.stop(); e.__sbx.pack = null; } if (ON) start(e); } apply(e); }); status.on = ON; publish(); };
  document.addEventListener("sbx-audio-set", () => setTimeout(reread, 0));
  window.addEventListener("storage", (e) => { if (e.key === KEY) reread(); });
  status.on = ON; publish();
})();
