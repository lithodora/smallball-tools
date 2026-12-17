// SmallBall Club Kit: 🔊 SmallBall Audio settings (⚙ Club Kit settings → 🔊 SmallBall Audio).
// The kit draws the section's frame and says so with "sbx-audio-settings"; this fills it. The settings live in
// localStorage "sbx-audio" (this site's storage, so the page-side game-audio.js can read them before the player
// starts) and changes go to it at once with an "sbx-audio-set" event. game-audio.js answers with "sbx-audio-status".
// 🎺 SmallBall SFX pack (the "sfx" setting): game-sfx.js swaps in a wooden bat, a leather mitt, a ballpark organ and
// recorded crowd sounds. A page script can't read the extension's files, so this reads sfx/*.mp3 and hands them over
// with window.postMessage when game-sfx.js asks ("sbx-sfx-ask") or as the page loads with the pack on.
(() => {
  if (window.top !== window) return;
  if (typeof SBX_MOBILE !== "undefined" && SBX_MOBILE) return;
  if (document.documentElement.dataset.sbxAudioUi) return;
  document.documentElement.dataset.sbxAudioUi = "1";          // tells kit.js to draw the section

  const KEY = "sbx-audio";
  const DEF = { mode: "original", game: 100, crowd: 15, duck: true, mute: false, sfx: false, diagOn: false, diag: {} };
  // 🔬 Crowd diagnostics, for developers: one level per kind of crowd sound, to judge them by ear. Hidden from
  // players; shown (and obeyed by game-audio.js) only with localStorage "sbx-audio-dev" = "1" on play.smallball.com.
  const DEV = (() => { try { return localStorage.getItem("sbx-audio-dev") === "1"; } catch (_) { return false; } })();
  const KINDS = [
    ["bed", "Continuous crowd bed", "the looping whoosh (on top of 🌬️ Crowd ambience)"],
    ["hiss", "Cheer hiss", "the white-noise hiss that rises with the cheering"],
    ["voices", "Crowd murmur and swells", "the background voices, including the long held \"oooh\" (on top of 🌬️ Crowd ambience)"],
    ["react", "Reaction cheers and groans", "the bursts after a play; cheers and groans are one sound in the game (on top of 🌬️ Crowd ambience)"],
    ["boos", "Boos", ""],
    ["claps", "Claps", "single claps and clap waves"],
    ["whistles", "Whistles", ""],
    ["chants", "Chants and drums", "chants, sung lines, stomps, drums and chant claps"],
    ["reverb", "Crowd reverb", "the stadium echo on all crowd sounds (dry sound stays)"],
    ["fx", "Bat, mitt, umpire, organ", "not crowd; turn down only to listen to the crowd alone"],
  ];
  const dv = (k) => { const v = A.diag && A.diag[k]; return v == null ? 100 : pct(v); };
  const pct = (x) => Math.max(0, Math.min(100, Math.round(+x || 0)));
  const load = () => { let s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) {} return Object.assign({}, DEF, s); };
  let A = load();
  const startMode = A.mode;                                   // what game-audio.js saw when this page loaded
  const onPlayer = /^\/training/.test(location.pathname);
  const startSfx = !!A.sfx;                                   // what game-sfx.js saw when this page loaded
  // the SFX pack's sound files (club-kit/extension/sfx/, see sfx/CREDITS.md)
  const SFX = ["boos", "cheers", "clap_rythm", "cold-beer-programs-here", "favorite", "groan", "groan_small", "huge_cheer",
    "mild_encouraging_cheers", "mild_encouraging_cheers_claps", "milder_encouraging_cheers", "murmur", "murmur2", "murmur3", "murmur4",
    "ooh_to_cheer", "ooh_to_groan"];
  let sfxSent = false;
  async function sendSfx() {
    if (sfxSent || !onPlayer || !startSfx || !A.sfx) return;
    sfxSent = true;
    // each file on its own, so one missing or broken file doesn't stop the rest; if none can be read (a kit folder
    // without its sfx/ files, or the kit was updated while this page was open), game-sfx.js is told, so the
    // settings say so instead of "Loading the crowd sounds…" for ever
    const missing = [];
    const files = (await Promise.all(SFX.map(async (n) => {
      try { const r = await fetch(chrome.runtime.getURL("sfx/" + n + ".mp3")); if (!r.ok) throw new Error("HTTP " + r.status); return { name: n + ".mp3", bytes: await r.arrayBuffer() }; }
      catch (e) { missing.push(n + ".mp3: " + ((e && e.message) || e)); return null; }
    }))).filter(Boolean);
    if (missing.length) console.warn("[Club Kit] SFX pack: couldn't read " + missing.length + " sound file(s)", missing);
    try { window.postMessage({ sbxSfxPack: 1, files, missing }, location.origin, files.map((f) => f.bytes)); } catch (e) { console.warn("[Club Kit] SFX pack: couldn't hand over the sound files", e); }
  }
  document.addEventListener("sbx-sfx-ask", sendSfx);
  sendSfx();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (_) {}
    document.dispatchEvent(new CustomEvent("sbx-audio-set", { detail: JSON.stringify(A) }));
  };
  // 🔇 Mute is one switch with SmallBall's own Sound button (its "smallball.sound" setting); kit.js flips both
  const sbMuted = () => { const b = onPlayer ? document.getElementById("snd-all") : null; if (b && b.hasAttribute("aria-pressed")) return b.getAttribute("aria-pressed") === "false"; try { return (JSON.parse(localStorage.getItem("smallball.sound") || "{}") || {}).all === false; } catch (_) { return false; } };
  const muted = () => !!A.mute || sbMuted();
  document.addEventListener("sbx-audio-set", (e) => {          // kit.js changed the mute: keep this copy in step
    try { const d = JSON.parse(e.detail); if (d && typeof d.mute === "boolean" && d.mute !== A.mute) A.mute = d.mute; } catch (_) {}
    const mu = document.querySelector('#sbx-set [data-sbx-audio] input[type=checkbox][data-a="mute"]'); if (mu) setTimeout(() => { mu.checked = muted(); }, 0);
  });
  const st = () => { try { return JSON.parse(document.documentElement.dataset.sbxAudio || "null"); } catch (_) { return null; } };
  const H = () => { const h = document.querySelector("#sbx-set [data-sbx-audio]"); return h && h.isConnected ? h : null; };

  const css = document.createElement("style");
  css.textContent = `
    #sbx-set [data-sbx-audio] .rl { min-width: 150px; }
    #sbx-set [data-sbx-audio] .seg { display: inline-flex; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; overflow: hidden; }
    #sbx-set [data-sbx-audio] .seg button { background: transparent; color: inherit; border: 0; padding: 6px 12px; font: inherit; font-weight: 700; cursor: pointer; }
    #sbx-set [data-sbx-audio] .seg button.on { background: #1d4ed8; color: #fff; }
    #sbx-set [data-sbx-audio] input[type=range] { flex: 1; min-width: 120px; max-width: 320px; }
    #sbx-set [data-sbx-audio] .pc { width: 44px; text-align: right; font-variant-numeric: tabular-nums; }
    #sbx-set [data-sbx-audio] .off { opacity: .45; pointer-events: none; }
    #sbx-set [data-sbx-audio] .stat { font-size: 12.5px; color: #93c5fd; }
    #sbx-set [data-sbx-audio] details[data-diag] { margin: 8px 0; padding: 6px 10px; border: 1px dashed rgba(255,255,255,.25); border-radius: 8px; }
    #sbx-set [data-sbx-audio] .solo-gap { display: inline-block; width: 52px; }
    #sbx-set [data-sbx-audio] .meter { font: 12px/1.5 ui-monospace, Menlo, Consolas, monospace; opacity: .85; }`;
  (document.head || document.documentElement).appendChild(css);

  function statusText() {
    const s = st(), custom = A.mode === "custom";
    if (!onPlayer) return custom ? "Custom mix is on. It works in SmallBall's game player (open any game)." : "The game's sound is exactly as SmallBall made it.";
    if (custom && startMode !== "custom") return "Reload this game page to start the custom mix.";
    if (!custom && startMode === "custom") return "Back to the game's own levels now. The kit lets go of the game's sound completely after a reload.";
    if (!custom) return "The game's sound is exactly as SmallBall made it.";
    if (!s || !s.hooked) return s && s.why === "no-web-audio" ? "This browser has no Web Audio, so there's nothing to mix." : "Waiting for the game player…";
    if (!s.contexts) return s.auto === "waiting-for-click" ? "Ready. Your browser wants one click or key press on the page before the game can make sound." : "Ready. The mix starts with the game's sound.";
    if (!s.game) return "Couldn't recognise SmallBall's crowd noise in this version of the player, so the kit is leaving the game's sound alone (everything at 100%) until the kit is updated.";
    return `✅ Mixing the game's sound. Crowd ambience found (${s.bed} background layers).`;
  }
  function sfxText() {
    if (!A.sfx) return "Off: the game's own sounds.";
    if (!onPlayer) return "On. It plays in SmallBall's game player (open any game).";
    if (!startSfx) return "Reload this game page to start the SFX pack.";
    let s = null; try { s = JSON.parse(document.documentElement.dataset.sbxSfx || "null"); } catch (_) {}
    if (!s) return "Waiting for the game player…";
    if (!s.engine) return "Ready. It starts with the game's sound.";
    if (!s.decoded) return s.errors && s.errors.length ? "⚠️ Couldn't load the crowd sounds, so the game's own crowd stays (bat, mitt and organ still swapped)." : "Loading the crowd sounds…";
    return `✅ SFX pack playing: wooden bat, leather mitt, ballpark organ and ${s.decoded} crowd recordings.`;
  }
  function paint() {
    const h = H(); if (!h) return;
    const custom = A.mode === "custom";
    const slider = (k, label, note) => `<div class="s-row${custom ? "" : " off"}"><b class="rl">${label}</b><input type="range" min="0" max="100" step="1" value="${A[k]}" data-a="${k}" aria-label="${label}"><span class="pc" data-p="${k}">${A[k]}%</span>${note ? `<span class="muted">${note}</span>` : ""}</div>`;
    h.innerHTML =
      `<div class="s-row"><b class="rl">🔇 Mute</b><label><input type="checkbox" data-a="mute"${muted() ? " checked" : ""}> Mute SmallBall's game sound (bat, crowd, organ). SmallBall Radio keeps talking. The same switch as SmallBall's own Sound button on the trainer, the 🔊 Sound button by S · M · L · XL and the one in the SmallCast toolbar.</label></div>` +
      `<div class="s-row"><b class="rl">🎺 SFX pack</b><label><input type="checkbox" data-a="sfx"${A.sfx ? " checked" : ""}> SmallBall SFX pack: a wooden bat, a leather mitt, a ballpark organ and a recorded crowd (murmur, cheers, groans, boos, rhythm claps, a beer vendor) in place of the game's own</label></div>` +
      `<div class="s-row"><span class="rl"></span><span class="stat" data-sfxstat>${sfxText()}</span><span class="muted">Crowd recordings from freesound.org (Creative Commons; see the kit's sfx/CREDITS.md). Works with Original or Custom mix; in Custom mix, 🌬️ Crowd ambience sets its crowd level.</span></div>` +
      `<div class="s-row"><b class="rl">Game sound</b><span class="seg"><button type="button" data-m="original" class="${custom ? "" : "on"}">Original</button><button type="button" data-m="custom" class="${custom ? "on" : ""}">Custom mix</button></span><span class="muted">Original leaves the game's sound alone. Custom mix uses the settings below.</span></div>` +
      slider("game", "🔊 Game volume", "") +
      slider("crowd", "🌬️ Crowd ambience", "The crowd's steady background, murmur, and cheers and groans. The bat, mitt, umpire, organ, chants, claps, whistles, boos and the stadium's echo stay as they are.") +
      `<div class="s-row${custom ? "" : " off"}"><b class="rl">📻 Radio</b><label><input type="checkbox" data-a="duck"${A.duck ? " checked" : ""}> Lower the game while SmallBall Radio is talking</label></div>` +
      `<div class="s-row"><button type="button" class="s-btn" data-act="reset">↺ Restore defaults</button><span class="stat" data-stat>${statusText()}</span></div>` +
      (custom && DEV ? diagHtml() : "") +
      (DEV && onPlayer && startMode === "custom" ? `<details><summary class="muted">Crowd meter (for testing)</summary><div class="s-row meter" data-meter>Start the game's sound to see it.</div></details>` : "");
    h.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { A.mode = b.dataset.m; save(); paint(); }));
    h.querySelectorAll("input[type=range][data-a]").forEach((r) => (r.oninput = () => { A[r.dataset.a] = +r.value; const p = h.querySelector(`[data-p="${r.dataset.a}"]`); if (p) p.textContent = r.value + "%"; save(); }));
    const d = h.querySelector('input[type=checkbox][data-a="duck"]'); if (d) d.onchange = () => { A.duck = d.checked; save(); };
    const mu = h.querySelector('input[type=checkbox][data-a="mute"]'); if (mu) mu.onchange = () => { A.mute = mu.checked; if (document.documentElement.dataset.sbxMuteBridge === "1") document.dispatchEvent(new CustomEvent("sbx-mute-set", { detail: mu.checked ? "1" : "0" })); else save(); };
    const sx = h.querySelector('input[type=checkbox][data-a="sfx"]'); if (sx) sx.onchange = () => { A.sfx = sx.checked; save(); paint(); };
    const dOn = h.querySelector('input[type=checkbox][data-diag-on]'); if (dOn) dOn.onchange = () => { A.diagOn = dOn.checked; save(); paint(); };
    h.querySelectorAll("input[type=range][data-d]").forEach((r) => (r.oninput = () => { setD(r.dataset.d, +r.value); const p = h.querySelector(`[data-dp="${r.dataset.d}"]`); if (p) p.textContent = r.value + "%"; save(); }));
    h.querySelectorAll("[data-solo]").forEach((b) => (b.onclick = () => {
      const k = b.dataset.solo; KINDS.forEach(([x]) => { if (x !== "reverb") setD(x, x === k ? 100 : 0); }); save(); paint();
    }));
    const dAll = h.querySelector('[data-act="diag-all"]'); if (dAll) dAll.onclick = () => { A.diag = {}; save(); paint(); };
    const det = h.querySelector("details[data-diag]"); if (det) det.ontoggle = () => { diagOpen = det.open; };
    h.querySelector('[data-act="reset"]').onclick = () => { A = Object.assign({}, DEF, { mode: A.mode, mute: A.mute, sfx: A.sfx }); save(); paint(); };
  }
  let diagOpen = false;
  const setD = (k, v) => { A.diag = Object.assign({}, A.diag, { [k]: pct(v) }); };
  function diagHtml() {
    const on = !!A.diagOn;
    const rows = KINDS.map(([k, label, note]) =>
      `<div class="s-row${on ? "" : " off"}"><b class="rl">${label}</b><input type="range" min="0" max="100" step="1" value="${dv(k)}" data-d="${k}" aria-label="${label}"><span class="pc" data-dp="${k}">${dv(k)}%</span>` +
      (k === "reverb" ? `<span class="solo-gap"></span>` : `<button type="button" class="s-btn" data-solo="${k}" title="Only this one at 100%, the others at 0">Solo</button>`) +
      `<span class="muted" data-dc="${k}">${note}</span></div>`).join("");
    return `<details data-diag${diagOpen || on ? " open" : ""}><summary><b>🔬 Crowd diagnostics (developer)</b></summary>` +
      `<div class="s-row"><label><input type="checkbox" data-diag-on${on ? " checked" : ""}> Turn on per-sound levels</label><span class="muted">For listening tests. Sounds made before you turn this on stay at 100% until they end; changes to a level reach new sounds at once.</span></div>` +
      rows +
      `<div class="s-row${on ? "" : " off"}"><button type="button" class="s-btn" data-act="diag-all">↺ All diagnostics to 100%</button><span class="muted" data-dcount></span></div></details>`;
  }
  function paintStat() {
    const h = H(); if (!h) return;
    const el = h.querySelector("[data-stat]"); if (el) el.textContent = statusText();
    const sf = h.querySelector("[data-sfxstat]"); if (sf) sf.textContent = sfxText();
    const s = st(), dc = h.querySelector("[data-dcount]");
    if (dc) {
      const d = s && s.diag;
      if (!onPlayer) dc.textContent = "Works in the game player.";
      else if (startMode !== "custom") dc.textContent = "Reload this game page with Custom mix on to use these.";
      else if (!d) dc.textContent = "Start the game's sound to see what's playing.";
      else {
        const c = d.counts || {}, names = { voices: "murmur", react: "reactions", boos: "boos", claps: "claps", whistles: "whistles", chants: "chants", fx: "bat/umpire/organ", untagged: "unrecognised" };
        dc.textContent = "Sounds heard since the page loaded: " + Object.keys(names).map((k) => `${names[k]} ${c[k] || 0}`).join(" · ") + ` · reverb links found ${d.reverbSends}`;
      }
    }
    const m = h.querySelector("[data-meter]");
    if (m && s && s.meter) m.textContent = `Crowd bed level ${s.meter.bed.toFixed(3)} · cheer hiss ${s.meter.hiss.toFixed(3)} · crowd sounds started ${s.meter.perSec}/s · game ${Math.round(s.meter.game * 100)}%${s.meter.ducked ? " (lowered for the Radio)" : ""} · sound ${s.meter.state}`;
  }
  document.addEventListener("sbx-audio-settings", paint);
  document.addEventListener("sbx-audio-status", paintStat);
  document.addEventListener("sbx-sfx-status", paintStat);
  // while the section is open on a game page, ask for a fresh meter reading once a second
  setInterval(() => { if (H() && onPlayer) document.dispatchEvent(new CustomEvent("sbx-audio-ask")); }, 1000);
  window.addEventListener("storage", (e) => { if (e.key === KEY) { A = load(); paint(); } });
  if (H()) paint();
})();
