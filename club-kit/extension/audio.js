// SmallBall Club Kit: 🔊 SmallBall Audio settings (⚙ Club Kit settings → 🔊 SmallBall Audio).
// The kit draws the section's frame and says so with "sbx-audio-settings"; this fills it. The settings live in
// localStorage "sbx-audio" (this site's storage, so the page-side game-audio.js can read them before the player
// starts) and changes go to it at once with an "sbx-audio-set" event. game-audio.js answers with "sbx-audio-status".
(() => {
  if (window.top !== window) return;
  if (typeof SBX_MOBILE !== "undefined" && SBX_MOBILE) return;
  if (document.documentElement.dataset.sbxAudioUi) return;
  document.documentElement.dataset.sbxAudioUi = "1";          // tells kit.js to draw the section

  const KEY = "sbx-audio";
  const DEF = { mode: "original", game: 100, crowd: 100, duck: true };
  const load = () => { let s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) {} return Object.assign({}, DEF, s); };
  let A = load();
  const startMode = A.mode;                                   // what game-audio.js saw when this page loaded
  const onPlayer = /^\/training/.test(location.pathname);
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (_) {}
    document.dispatchEvent(new CustomEvent("sbx-audio-set", { detail: JSON.stringify(A) }));
  };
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
    #sbx-set [data-sbx-audio] .meter { font: 12px/1.5 ui-monospace, Menlo, Consolas, monospace; opacity: .85; }`;
  (document.head || document.documentElement).appendChild(css);

  function statusText() {
    const s = st(), custom = A.mode === "custom";
    if (!onPlayer) return custom ? "Custom mix is on. It works in SmallBall's game player (open any game)." : "The game's sound is exactly as SmallBall made it.";
    if (custom && startMode !== "custom") return "Reload this game page to start the custom mix.";
    if (!custom && startMode === "custom") return "Back to the game's own levels now. The kit lets go of the game's sound completely after a reload.";
    if (!custom) return "The game's sound is exactly as SmallBall made it.";
    if (!s || !s.hooked) return s && s.why === "no-web-audio" ? "This browser has no Web Audio, so there's nothing to mix." : "Waiting for the game player…";
    if (!s.contexts) return "Ready. The mix starts when the game's sound does (your first click on the page).";
    if (!s.game) return "Couldn't recognise SmallBall's crowd noise in this version of the player, so the kit is leaving the game's sound alone (everything at 100%) until the kit is updated.";
    return `✅ Mixing the game's sound. Crowd noise found (${s.bed} layers).`;
  }
  function paint() {
    const h = H(); if (!h) return;
    const custom = A.mode === "custom";
    const slider = (k, label, note) => `<div class="s-row${custom ? "" : " off"}"><b class="rl">${label}</b><input type="range" min="0" max="100" step="1" value="${A[k]}" data-a="${k}" aria-label="${label}"><span class="pc" data-p="${k}">${A[k]}%</span>${note ? `<span class="muted">${note}</span>` : ""}</div>`;
    h.innerHTML =
      `<div class="s-row"><b class="rl">Game sound</b><span class="seg"><button type="button" data-m="original" class="${custom ? "" : "on"}">Original</button><button type="button" data-m="custom" class="${custom ? "on" : ""}">Custom mix</button></span><span class="muted">Original leaves the game's sound alone. Custom mix uses the settings below.</span></div>` +
      slider("game", "🔊 Game volume", "") +
      slider("crowd", "🌬️ Crowd noise", "The steady background whoosh. 0 turns it off; the bat, mitt, umpire, organ, cheers and chants all stay.") +
      `<div class="s-row${custom ? "" : " off"}"><b class="rl">📻 Radio</b><label><input type="checkbox" data-a="duck"${A.duck ? " checked" : ""}> Lower the game while SmallBall Radio is talking</label></div>` +
      `<div class="s-row"><button type="button" class="s-btn" data-act="reset">↺ Restore defaults</button><span class="stat" data-stat>${statusText()}</span></div>` +
      (onPlayer && startMode === "custom" ? `<details><summary class="muted">Crowd meter (for testing)</summary><div class="s-row meter" data-meter>Start the game's sound to see it.</div></details>` : "");
    h.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { A.mode = b.dataset.m; save(); paint(); }));
    h.querySelectorAll("input[type=range][data-a]").forEach((r) => (r.oninput = () => { A[r.dataset.a] = +r.value; const p = h.querySelector(`[data-p="${r.dataset.a}"]`); if (p) p.textContent = r.value + "%"; save(); }));
    const d = h.querySelector('input[type=checkbox][data-a="duck"]'); if (d) d.onchange = () => { A.duck = d.checked; save(); };
    h.querySelector('[data-act="reset"]').onclick = () => { A = Object.assign({}, DEF, { mode: A.mode }); save(); paint(); };
  }
  function paintStat() {
    const h = H(); if (!h) return;
    const el = h.querySelector("[data-stat]"); if (el) el.textContent = statusText();
    const m = h.querySelector("[data-meter]"), s = st();
    if (m && s && s.meter) m.textContent = `Crowd bed level ${s.meter.bed.toFixed(3)} · cheer hiss ${s.meter.hiss.toFixed(3)} · crowd sounds started ${s.meter.perSec}/s · game ${Math.round(s.meter.game * 100)}%${s.meter.ducked ? " (lowered for the Radio)" : ""} · sound ${s.meter.state}`;
  }
  document.addEventListener("sbx-audio-settings", paint);
  document.addEventListener("sbx-audio-status", paintStat);
  // while the section is open on a game page, ask for a fresh meter reading once a second
  setInterval(() => { if (H() && onPlayer) document.dispatchEvent(new CustomEvent("sbx-audio-ask")); }, 1000);
  window.addEventListener("storage", (e) => { if (e.key === KEY) { A = load(); paint(); } });
  if (H()) paint();
})();
