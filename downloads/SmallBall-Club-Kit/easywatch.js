// SmallBall Club Kit: 😌 Easy watching (Slip, Dec 23: "easy watching mode that skips dead moments"). A button beside the
// speed buttons under the game. On: the waiting (between pitches, after a play, sides changing) runs at 8×, and every
// pitch, swing, play and pickoff throw stays at normal speed. About half the time for the same game.
// Runs in the page (MAIN world) on /training?watch=<id> only. Off until it's pressed; the press is remembered in this
// browser (localStorage sbx-easy "1"). ⚙ switch "easyw" shows or hides the button (localStorage sbx-easyw; "0" = hidden).
//
// How: SmallBall plays each game in its own engine (window.smallball) in 16 ms steps, and engine.phase says what is going
// on right now. During a waiting phase this plays 7 more of the game's own steps for each one SmallBall plays (the same
// trick as watchspeed.js's live speeds). Nothing is left out, so the game comes out exactly the same.
// No spoilers: only what is happening NOW is read. Never look at what the engine already knows about the next pitch
// (willPickoff, pitch, play before contact): the speed itself would give it away.
// Live games: never past the live moment (3 s short of it, like watchspeed.js). At the live moment there is nothing to
// skip; behind it (⏮ From the start) Easy catches up. Picking any speed button turns Easy off, and Easy sets 1×.
// 🏷️ Play chips (Slip, Dec 23: "little chip alerts for what happens… transparent. They should be like the skill gains,
// right above the sprite itself"): once a play is over, a see-through label floats up over the man's head (Strikeout,
// Double, Picked off…). Only with Easy on for now; ⚙ switch "ezchips" (localStorage sbx-ezchips). After a game the kit asks 👍 👎 once.
// Never on 📺 On Air, in a frame (Community Channel, corner box, clip recorder) or in the recap studio.
(() => {
  if (window.top !== window || window.__sbxEasy) return; window.__sbxEasy = 1;
  const Q = new URLSearchParams(location.search), GID = (/^\d+$/.exec(Q.get("watch") || "") || [])[0];
  if (!GID || ["embed", "stream", "sbxrecap", "sbxrecapf", "sbxrecapq", "sbxrecapv"].some((k) => Q.has(k))) return;
  const STEP = 16, FAST = 8, BEAT = 600;   // BEAT: game ms a result stays at normal speed, so a strike or an out registers
  const ls = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const onAir = () => { try { if (sessionStorage.getItem("sbx-onair-tab") === "1") return true; } catch (_) {} return !!(document.documentElement && document.documentElement.classList.contains("sbx-onair")); };
  const shown = () => ls("sbx-easyw") !== "0" && !onAir();
  let ON = ls("sbx-easy") === "1", okNow = shown(), self = false;

  // The live point, like watchspeed.js: (SmallBall's now − finished_at − pregame) × 1.6 game ms per real ms.
  // LIVE: undefined = not read yet (nothing is skipped until it is), null = not a live game.
  let LIVE, reading = false, readAt = 0;
  const readLive = async () => {
    if (reading) return; reading = true; readAt = Date.now();
    try {
      const r = await fetch("/games/" + GID, { credentials: "same-origin", cache: "no-store" });
      if (r.ok) {
        const g = await r.json(), now = Date.parse(g.now || "") || Date.now(), fin = Date.parse(g.finished_at || "");
        if (!g.live_until || !(Date.parse(g.live_until) > now)) LIVE = null;
        else if (fin) LIVE = { clk: (now - fin - (Number.isFinite(Number(g.pregame_ms)) ? Number(g.pregame_ms) : 60000)) * 1.6, t: Date.now() };
      }
    } catch (_) {}
    reading = false;
  };
  const cap = () => (LIVE === undefined ? -1 : LIVE === null ? Infinity : LIVE.clk + (Date.now() - LIVE.t) * 1.6 - 3000);

  const waiting = (e) => {
    if (e.gameOver) return false;
    if (e.phase === "set") return !e.pickoff;
    if (e.phase === "result") return e.phaseTime >= BEAT;
    return e.phase === "change" || e.phase === "ready";
  };
  let last = -1, carry = 0, told = false;
  const frame = () => {
    requestAnimationFrame(frame);
    try {
      const e = window.smallball;
      if (!ON || !okNow || !e || e.mode !== "watch" || typeof e.step !== "function") { last = -1; carry = 0; P = null; return; }
      const clk = Number(e.clock) || 0, d = last < 0 ? 0 : clk - last;   // how far SmallBall itself moved (0 = paused, below 0 or a big jump = a seek)
      if (d > 0 && d < 1000 && waiting(e)) {
        const c = cap();
        if (clk < c) {
          carry = Math.min(carry + d * (FAST - 1), 4000);
          while (carry >= STEP && waiting(e) && (Number(e.clock) || 0) < c) { e.step(STEP); carry -= STEP; }
          if (LIVE && (Number(e.clock) || 0) >= c && !told) { told = true; say("🔴 You're at the live moment. Nothing to skip here."); }
          else if (LIVE && (Number(e.clock) || 0) < c - 20000) told = false;
        }
      }
      if (!waiting(e)) carry = 0;
      last = Number(e.clock) || 0;
      chips(e, d >= 0 && d < 1000 && clk >= 0);
    } catch (_) {}
  };

  // 🏷️ Play chips. SmallBall writes each result into engine.feedback the moment the play is over (a new object every time);
  // the man is found from where things stood just before (P). Balls, strikes and fouls get none: SmallBall shows those.
  let P = null, nChips = 0, asked = false;
  const outMan = (p) => { for (const [m, r] of p.run) if (r && r.out) return m; return null; };
  const chipFor = (e, f, p) => {   // [label, man or {x, y}, good for the batting side]
    const t = String(f.text || ""), fld = p.play && p.play.fielder >= 0 ? p.def[p.play.fielder] : null;
    if (/^Strikeout/.test(t) || t === "Walk") return [t, p.hit, t === "Walk"];
    if (t === "HOME RUN") return [/^4-run/.test(f.detail || "") ? "Grand slam!" : "Home run!", p.hit, true];
    if (t === "Walk-off!") return [t, p.hit, true];
    if (t === "Base hit") return ["Single", p.hit, true];
    if (t === "Double" || t === "Triple") return [t, p.hit, true];
    if (t === "Picked off") return [t, p.pick ? { x: p.pick.toX, y: p.pick.toY } : null, false];
    if (t === "Double play") return [t, fld || outMan(p), false];
    if (t === "Out") return [t, outMan(p) || fld, false];
    if (f.kind === "bad" && p.play && p.play.caught && t) return [t, fld, false];   // SmallBall's own words for a catch
    return null;
  };
  const chips = (e, steady) => {
    const f = e.feedback, old = P;
    P = { f, hit: e.hitter, def: e.phase === "change" && old ? old.def : e.defence(), play: e.play, run: e.phase === "play" ? [...e.running] : old ? old.run : [], pick: e.pickoff ? e.pickoff.hop : old ? old.pick : null, n: e.pitchCount };
    if (e.phase === "windup") { P.run = []; P.pick = null; }
    if (old && steady && f && f !== old.f && ls("sbx-ezchips") !== "0") {
      const c = chipFor(e, f, { hit: old.hit, def: old.def, play: old.play || e.play, run: old.run, pick: old.pick });
      if (c && c[1]) chip(...c);
    }
    if (e.gameOver && nChips >= 5 && !asked) { asked = true; setTimeout(() => document.dispatchEvent(new CustomEvent("sbx-ez-ask")), 4000); }
  };
  const chip = (txt, at, good) => {
    const V = window.smallballView, ov = document.getElementById("overlay"); if (!V || !ov || !ov.width || !ov.offsetWidth) return;
    const q = V.project(at.x + (at.showDx || 0), at.y + (at.showDy || 0), 0), sz = (document.querySelector('[data-size][aria-pressed="true"]') || {}).dataset;
    const k = { small: 0.75, medium: 1, large: 1.4, sbxxl: 1.8 }[sz && sz.size] || 1, sx = ov.offsetWidth / ov.width, sy = ov.offsetHeight / ov.height;
    let box = document.getElementById("sbx-ez-chips");
    if (!box) { box = document.createElement("div"); box.id = "sbx-ez-chips"; }
    if (box.parentNode !== ov.parentNode) ov.after(box);
    Object.assign(box.style, { left: ov.offsetLeft + "px", top: ov.offsetTop + "px", width: ov.offsetWidth + "px", height: ov.offsetHeight + "px" });
    const small = ov.offsetWidth < 620; box.classList.toggle("sbx-ez-small", small); box.style.setProperty("--ez-up", small ? "10px" : "28px");   // phones: smaller, so it stays off the men behind him
    const n = document.createElement("span"); n.textContent = txt; if (good) n.className = "sbx-ez-good";
    box.append(n);
    const w = n.offsetWidth / 2 + 4, x = Math.max(w, Math.min(ov.offsetWidth - w, q.x * sx)), y = Math.max(44, (q.y - 46 * k) * sy);
    n.style.left = x + "px"; n.style.top = y + "px"; nChips++;
    setTimeout(() => n.remove(), 2100);
  };
  requestAnimationFrame(frame);

  const say = (txt) => {   // under the bar, never over the field
    const g = document.getElementById("sbx-ez-grp"); if (!g) return;
    let n = g.querySelector(".sbx-ez-say"); if (!n) { n = document.createElement("span"); n.className = "sbx-ez-say"; g.append(n); }
    n.textContent = txt; clearTimeout(n._t); n._t = setTimeout(() => n.remove(), 6000);
  };
  const set = (v) => {
    if (ON === v) return; ON = v; last = -1; carry = 0; told = false;
    try { localStorage.setItem("sbx-easy", v ? "1" : "0"); } catch (_) {}
    if (v) {
      const one = document.querySelector('#sc-speed [data-speed="1"]') || document.querySelector('[data-speed="1"]');
      if (one) { self = true; try { one.click(); } finally { self = false; } }
      readLive().then(() => { const e = window.smallball; if (ON && LIVE && e && (Number(e.clock) || 0) >= cap()) { told = true; say("🔴 You're at the live moment. Nothing to skip here. ⏮ From the start plays the easy way and catches up."); } });
    }
    paint();
  };
  document.addEventListener("click", (e) => {   // a speed button (SmallBall's, the kit's, 🌙 Grown-Up Time's) takes over
    if (!self && ON && e.target && e.target.closest && e.target.closest("[data-speed],[data-sbwsh]")) set(false);
  }, true);

  function paint() {
    okNow = shown();
    const ctl = document.getElementById("stage-ctl"); let g = document.getElementById("sbx-ez-grp");
    if (!ctl || !okNow) { if (g) g.remove(); return; }
    if (!g) {
      if (!document.getElementById("sbx-ez-css")) {
        const st = document.createElement("style"); st.id = "sbx-ez-css";
        st.textContent = "#sbx-ez-grp{position:relative;overflow:visible}#sbx-ez-grp button{white-space:nowrap;border-radius:999px}" +
          "#sbx-ez-grp .sbx-ez-say{position:absolute;left:0;top:calc(100% + 6px);z-index:3;color:#fff;font:600 12px/1.3 var(--f-body,sans-serif);padding:5px 9px;width:max-content;max-width:min(330px,80vw);background:#c8102e;border-radius:12px;pointer-events:none}" +
          "#sbx-ez-chips{position:absolute;z-index:2;overflow:hidden;pointer-events:none}#sbx-ez-chips span{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;color:#fff;font:700 14px/1 var(--f-body,sans-serif);padding:4px 8px;border-radius:999px;background:rgba(14,27,51,.5);text-shadow:0 1px 2px rgba(0,0,0,.8);animation:sbx-ez-up 2.1s ease-out forwards}" +
          "#sbx-ez-chips span.sbx-ez-good{color:#ffd166}#sbx-ez-chips.sbx-ez-small span{font-size:12px;padding:2px 6px}@keyframes sbx-ez-up{0%{opacity:0;transform:translate(-50%,-80%)}10%{opacity:.85;transform:translate(-50%,-100%)}60%{opacity:.85}100%{opacity:0;transform:translate(-50%,calc(-100% - var(--ez-up,28px)))}}";
        (document.head || document.documentElement).appendChild(st);
      }
      g = document.createElement("div"); g.className = "sc-grp"; g.id = "sbx-ez-grp";
      const b = document.createElement("button"); b.type = "button"; b.textContent = "😌 Easy";
      b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); set(!ON); });
      g.append(b);
    }
    const sp = document.getElementById("sc-speed");   // just before the speeds, and it never comes and goes: 8× keeps its place
    if (sp && sp.parentNode === ctl) { if (g.nextElementSibling !== sp) ctl.insertBefore(g, sp); } else if (g.parentNode !== ctl) ctl.prepend(g);
    const b = g.firstChild, v = String(ON);
    if (b.getAttribute("aria-pressed") !== v) { b.setAttribute("aria-pressed", v); b.title = ON ? "😌 Easy watching is on: the waiting flies by, every pitch and play at normal speed. Press to turn it off." : "😌 Easy watching: speeds through the waiting between pitches and innings. Every pitch and play stays at normal speed, about half the time, no spoilers."; }
  }
  // The kit asks for the game's own clock when you clip a play (its stopwatch can't know what Easy skipped).
  document.addEventListener("sbx-ez-get", () => { const e = window.smallball; if (e && e.mode === "watch") document.documentElement.dataset.sbxClk = String(Math.round(Number(e.clock) || 0)); else delete document.documentElement.dataset.sbxClk; });
  const tick = () => { try { paint(); if (ON && okNow && (LIVE === undefined ? Date.now() - readAt > 5000 : LIVE && Date.now() - readAt > 30000)) readLive(); } catch (_) {} };
  if (document.readyState !== "loading") tick(); else document.addEventListener("DOMContentLoaded", tick);
  setInterval(tick, 1000);
})();
