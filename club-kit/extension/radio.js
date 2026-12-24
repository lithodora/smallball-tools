// SmallBall Club Kit: 📻 SmallBall Radio in the site's own game player.
// Mack Ramsey and Dewey Seeds (plus a guest) call the game you're watching out loud, in step with the picture.
// They only talk about what the player has already shown, so nothing is spoiled. Speech is the browser's own;
// nothing is sent anywhere. Read-only: it never plays, trains or saves anything.
// The booth itself is the same engine as the SmallBall Multiview's radio (copied in at build time).
(() => {
  if (window.top !== window) return;                         // not inside Multiview's tiles
  if (document.getElementById("sbx-radio-launch")) return;
  let FEAT = {}; try { FEAT = JSON.parse(localStorage.getItem("sbx-features") || "{}"); } catch (_) {}
  if (FEAT.radio === false) return;
  if (typeof SBX_MOBILE !== "undefined" && SBX_MOBILE) return;

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  async function getJSON(url) { const r = await fetch(url, { credentials: "include" }); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }
  const KIND = { big: "BigLeague", pro: "ProLeague", exhibition: "Exhibition" };
  const nm = (s) => String(s || "").trim();
  // A player's name as the booth says it. Some owners name players "5 Jeremy Daniels (L)": the number in front and
  // anything in brackets at the end are left out, so the booth never says "L is doing this".
  const pName = (s) => { const t = nm(s).replace(/\*+/g, "").replace(/(\s*[(\[{][^()\[\]{}]*[)\]}])+\s*$/, "").replace(/^#?\d+\s+(?=\D)/, "").replace(/\s+/g, " ").trim(); return t || nm(s); };
  const label = (m) => m ? `${esc(nm(m.away))} at ${esc(nm(m.home))}` : "Game";
  // Multiview's state, cut down to one game: the one in the player on this page.
  const S = { meta: {}, layout: "single", air: [], main: 0 };
  let live = true;
  const tvCard = () => {}, tvCap = () => {}, tvSpoilClubs = () => new Set(), paintBooth = () => {};

  // The window: a small floating panel you can drag anywhere, independent of the page's layout (SmallCast included).
  // It folds down to a one-line radio bar, remembers where it was (every page, every session) and stays on screen when
  // the window is resized. Every setting lives in ⚙️ Club Kit settings → 📻 SmallBall Radio; the ⚙ here opens it.
  // The panel stays in the page while it's hidden, so the booth keeps talking.
  const css = document.createElement("style");
  css.textContent = `
    #sbx-radio-launch { position: fixed; left: 16px; bottom: 16px; z-index: 2147482999; display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; border: 0; background: linear-gradient(135deg,#1e293b,#475569); color: #fff; font: 800 14px/1 system-ui, sans-serif; cursor: pointer; box-shadow: 0 6px 20px rgba(0,0,0,.35); }
    #sbx-radio-launch.on { background: linear-gradient(135deg,#991b1b,#ef4444); }
    #sbx-radio-launch.on::after { content: "ON AIR"; font-size: 10px; background: #fff; color: #b91c1c; border-radius: 999px; padding: 2px 6px; }
    #sbx-radio { position: fixed; left: 16px; top: 16px; z-index: 2147483001; width: 340px; max-width: calc(100vw - 16px); max-height: calc(100vh - 16px); overflow: auto; background: #0b1220; color: #e5e7eb; border: 1px solid #334155; border-radius: 14px; padding: 10px 12px 12px; font: 13px/1.45 system-ui, -apple-system, Segoe UI, sans-serif; box-shadow: 0 16px 44px rgba(0,0,0,.55); color-scheme: dark; box-sizing: border-box; }
    #sbx-radio:not(.open) { display: none; }
    #sbx-radio.drag { opacity: .92; user-select: none; }
    #sbx-radio .hd { display: flex; align-items: center; gap: 6px; margin: -2px 0 8px; cursor: grab; touch-action: none; }
    #sbx-radio.drag .hd, #sbx-radio.drag .mb { cursor: grabbing; }
    #sbx-radio .hd b { font-size: 14.5px; white-space: nowrap; }
    #sbx-radio .onair { display: none; font: 800 9.5px/1 system-ui, sans-serif; letter-spacing: .08em; background: #dc2626; color: #fff; border-radius: 999px; padding: 3px 6px; }
    #sbx-radio.on .onair { display: inline-block; }
    #sbx-radio .hsp { flex: 1; }
    #sbx-radio .ib { flex: none; background: none; border: 0; color: #94a3b8; font: 700 14px/1 system-ui, sans-serif; padding: 4px 5px; border-radius: 7px; cursor: pointer; }
    #sbx-radio .ib:hover, #sbx-radio .ib:focus-visible { color: #fff; background: #1e293b; }
    #sbx-radio .ib[data-act="pin"] { display: none; opacity: .55; filter: grayscale(1); }
    #sbx-radio.canpin .ib[data-act="pin"] { display: inline-block; }
    #sbx-radio .ib[data-act="pin"][aria-pressed="true"] { opacity: 1; filter: none; background: #7f1d1d; }
    #sbx-radio .big { width: 100%; padding: 9px; border-radius: 10px; border: 1px solid #334155; background: #1e293b; color: #fff; font: 800 14px system-ui, sans-serif; cursor: pointer; }
    #sbx-radio .big.on { background: #b91c1c; border-color: #ef4444; }
    #sbx-radio .big:disabled { cursor: default; opacity: 1; background: #172033; }
    #sbx-radio .spin { display: inline-block; animation: sbx-radio-spin 1.6s linear infinite; }
    @keyframes sbx-radio-spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { #sbx-radio .spin { animation-duration: 4s; } }
    #sbx-radio .rvol { display: flex; align-items: center; gap: 6px; margin: 9px 0 0; padding: 7px 9px; border-radius: 10px; background: #111a2e; }
    #sbx-radio .rvol input { flex: 1; min-width: 0; accent-color: #ef4444; }
    #sbx-radio .rvol .vb { flex: none; width: 32px; height: 30px; border-radius: 8px; border: 1px solid #334155; background: #1e293b; color: #fff; font: 800 16px/1 system-ui, sans-serif; cursor: pointer; }
    #sbx-radio .rvol .vb:hover { background: #334155; } #sbx-radio .rvol .vm { font-size: 15px; }
    #sbx-radio .rvol .vp { flex: none; width: 42px; text-align: right; font-size: 13px; }
    #sbx-radio-voltip { position: fixed; z-index: 2147483002; padding: 6px 12px; border-radius: 999px; background: #0b1220; color: #fff; font: 800 14px/1 system-ui, sans-serif; box-shadow: 0 6px 20px rgba(0,0,0,.45); opacity: 0; transform: translateY(6px); transition: opacity .15s, transform .15s; pointer-events: none; }
    #sbx-radio-voltip.on { opacity: 1; transform: none; }
    #sbx-radio .rstat { margin: 7px 0 0; font-size: 12px; color: #93c5fd; }
    #sbx-radio .rcap { min-height: 2.9em; margin: 6px 0 8px; padding: 7px 9px; border-radius: 8px; background: #111a2e; font-size: 13px; } #sbx-radio .rcap b { color: #fca5a5; }
    #sbx-radio .rrow { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; }
    #sbx-radio input[type=range] { flex: 1; min-width: 60px; }
    #sbx-radio .vtx { width: 36px; text-align: right; font-size: 11.5px; opacity: .7; }
    #sbx-radio .mini { background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; padding: 4px 9px; font-weight: 700; font-size: 12px; cursor: pointer; }
    #sbx-radio .kbar { height: 6px; margin-top: 6px; border-radius: 999px; background: #1e293b; overflow: hidden; } #sbx-radio .kbar i { display: block; height: 100%; background: #22c55e; }
    #sbx-radio .mb { display: none; align-items: center; gap: 3px; cursor: grab; touch-action: none; }
    #sbx-radio.min { width: auto; max-width: min(290px, calc(100vw - 16px)); padding: 3px 7px 3px 4px; border-radius: 999px; overflow: hidden; }
    #sbx-radio.min .hd, #sbx-radio.min .full { display: none; }
    #sbx-radio.min .mb { display: flex; }
    #sbx-radio.min:is(.on, .wide) { width: 290px; }   /* one steady size while there are captions to show */
    #sbx-radio .mb .ib { padding: 3px; font-size: 12px; }
    #sbx-radio .mb .pw { width: 22px; height: 22px; padding: 0; margin-right: 2px; border-radius: 999px; background: #1e293b; color: #fff; font-size: 11px; }
    #sbx-radio.on .mb .pw { background: #b91c1c; }
    #sbx-radio .mcap { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12px; }
    #sbx-radio .mcap b { color: #fca5a5; } #sbx-radio .mcap .rrow, #sbx-radio .mcap .kbar { display: none; }
    #sbx-radio .mcap .mini { padding: 1px 6px; font-size: 11px; }
    /* ⚙️ Club Kit settings → 📻 SmallBall Radio: the kit's own look (navy cards, gold accents), plus a few booth controls */
    #sbx-set .rset .s-row > b.rl { min-width: 150px; }
    #sbx-set .rset .seg { display: inline-flex; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; overflow: hidden; }
    #sbx-set .rset .seg button { background: transparent; color: inherit; border: 0; padding: 6px 12px; font: inherit; font-weight: 700; font-size: 13px; cursor: pointer; }
    #sbx-set .rset .seg button.on { background: #facc15; color: #1b1300; }
    #sbx-set .rset .seg button:disabled { opacity: .45; cursor: not-allowed; }
    #sbx-set .rset .s-row select { max-width: 260px; color-scheme: dark; }
    #sbx-set .rset select option, #sbx-set .rset select optgroup { background-color: #13254a; color: #f4ebd9; }
    #sbx-set .rset .s-btn:disabled { opacity: .5; cursor: default; }
    #sbx-set .rset .s-btn.go { background: #facc15; color: #1b1300; }
    #sbx-set .rset .s-btn.on { background: #b91c1c; color: #fff; }
    #sbx-set .rset .rsub { margin: 16px 0 6px; font: 800 14px/1.2 system-ui, sans-serif; opacity: .9; }
    #sbx-set .rset .vg { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 0 10px; }
    #sbx-set .rset .vg .s-row { margin-bottom: 6px; padding: 8px 11px; }
    #sbx-set .rset .vg .s-row > span.rl { min-width: 110px; font-weight: 700; }
    #sbx-set .rset .cats { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 6px 12px; width: 100%; }
    #sbx-set .rset .kstat { width: 100%; margin: 0; }
    #sbx-set .rset .kbar { height: 6px; margin-top: 6px; border-radius: 999px; background: #1e293b; overflow: hidden; } #sbx-set .rset .kbar i { display: block; height: 100%; background: #22c55e; }
    #sbx-set .rset .warn { background: #3b2a05; }
    #sbx-set .rset details summary { cursor: pointer; font-weight: 700; margin: 4px 0; }
    #sbx-set .rset ol { margin: 4px 0 0; padding-left: 20px; } #sbx-set .rset li { margin: 0 0 4px; }
    #sbx-set .rset .rdiag:empty, #sbx-set .rset .kuse:empty { display: none; }`;
  document.documentElement.appendChild(css);
  const ov = document.createElement("div"); ov.id = "sbx-radio"; ov.setAttribute("role", "region"); ov.setAttribute("aria-label", "SmallBall Radio");
  ov.innerHTML = `<div class="hd" data-drag title="Drag to move. Double-click to put it back in the corner."><b>📻 SmallBall Radio</b><span class="onair">ON AIR</span><span class="hsp"></span>
      <button type="button" class="ib" data-act="pin" aria-pressed="false" aria-label="Keep the radio playing in this tab">📌</button><button type="button" class="ib" data-act="gear" title="Radio settings" aria-label="Radio settings">⚙</button><button type="button" class="ib" data-act="min" title="Fold down to a radio bar" aria-label="Minimize">▁</button><button type="button" class="ib" data-act="close" title="Hide the panel (the radio keeps playing)" aria-label="Hide the panel">✕</button></div>
    <div class="full">
      <button type="button" class="big" data-act="radio">📻 Turn the radio on</button>
      <div class="rstat"></div>
      <div class="rcap" aria-live="polite"></div>
      <div class="rvol" data-k="vol"></div>
    </div>
    <div class="mb" data-drag title="Drag to move">
      <button type="button" class="ib pw" data-act="radio" aria-label="Radio on or off">⏻</button><span class="mcap"></span>
      <button type="button" class="ib" data-act="mute" aria-label="Mute">🔊</button><button type="button" class="ib" data-act="gear" title="Radio settings" aria-label="Radio settings">⚙</button><button type="button" class="ib" data-act="max" title="Open the full panel" aria-label="Expand">▢</button>
    </div>`;
  const isOpen = () => ov.isConnected;
  const launch = document.createElement("button"); launch.id = "sbx-radio-launch"; launch.type = "button"; launch.textContent = "📻 Radio";
  launch.title = "SmallBall Radio: Mack and Dewey on the air: the game you're watching, your training, scores and league news.";
  // 🔊 Volume, made easy: a big row right under the on/off button (🔇 mute, − and +, a slider and the %), the mouse
  // wheel over the 📻 Radio button, and a "sbx-radio-vol" event so the Club Kit's game cast can offer the same row.
  // A new level takes effect from the announcers' next line. 0 is a true mute (otherwise the floor is 5%).
  const volPct = () => Math.round((R.vol || 0) * 100), volIcon = () => (R.vol <= 0 ? "🔇" : R.vol < 0.4 ? "🔈" : R.vol < 0.75 ? "🔉" : "🔊");
  function paintVol() {
    const box = ov.querySelector('[data-k="vol"]');
    if (box) {
      if (!box.firstChild) box.innerHTML = `<button type="button" class="vb vm" data-vol="mute"></button><button type="button" class="vb" data-vol="-" aria-label="Quieter">−</button><input type="range" min="0" max="100" step="5" data-vol="set" aria-label="Announcer volume"><button type="button" class="vb" data-vol="+" aria-label="Louder">+</button><b class="vp"></b>`;
      box.querySelector(".vm").textContent = volIcon(); box.querySelector(".vm").title = R.vol <= 0 ? "Unmute" : "Mute";
      const sl = box.querySelector("input"); if (document.activeElement !== sl) sl.value = volPct(); box.querySelector(".vp").textContent = volPct() + "%";
    }
    ov.querySelectorAll('[data-act="mute"]').forEach((b) => { b.textContent = volIcon(); b.title = R.vol <= 0 ? "Unmute" : "Mute"; });
    // the same level in ⚙ Club Kit settings → 📻 SmallBall Radio, and on the line playing right now
    const sv = document.querySelector('#sbx-set [data-sbx-radio] [data-r="vol"]'); if (sv && document.activeElement !== sv) sv.value = R.vol;
    const sm = document.querySelector('#sbx-set [data-sbx-radio] [data-r="mute"]'); if (sm) sm.checked = R.vol <= 0;
    try { volNow(); } catch (_) {}
    launch.title = `SmallBall Radio · volume ${volPct()}% (scroll here to change it)`;
    try { document.documentElement.dataset.sbxRadioVol = String(volPct()); document.documentElement.dataset.sbxRadioOn = R.on ? "1" : ""; } catch (_) {}
    document.dispatchEvent(new CustomEvent("sbx-radio-state", { detail: { vol: volPct(), on: !!R.on } }));
  }
  function setVol(v, tip) {
    const nv = Math.round(Math.max(0, Math.min(1, v)) * 100) / 100;
    if (nv > 0) R.volBack = nv; R.vol = nv; rsave(); paintVol();
    // a little "🔊 75%" bubble over the 📻 Radio button (not while the open panel shows the level itself)
    if (tip && !(ov.classList.contains("open") && !ov.classList.contains("min"))) tipShow(`${volIcon()} ${volPct()}%`, 1100);
  }
  function tipShow(text, ms) {
    let t = document.getElementById("sbx-radio-voltip"); if (!t) { t = document.createElement("div"); t.id = "sbx-radio-voltip"; document.body.appendChild(t); }
    const b = launch.getBoundingClientRect(), shown = b.width > 0;   // (the Community Channel page hides the button)
    t.style.left = (shown ? Math.round(b.left) : 16) + "px"; t.style.bottom = (shown ? Math.round(window.innerHeight - b.top + 8) : 16) + "px";
    t.textContent = text; t.classList.add("on"); clearTimeout(tipShow.t); tipShow.t = setTimeout(() => t.classList.remove("on"), ms);
  }
  const volMute = () => setVol(R.vol > 0 ? 0 : (R.volBack || 0.8), true);
  launch.addEventListener("wheel", (e) => { e.preventDefault(); setVol((R.vol || 0) + (e.deltaY < 0 ? 0.05 : -0.05), true); }, { passive: false });
  document.addEventListener("sbx-radio-vol", (e) => { const d = e.detail; if (d === "mute") volMute(); else if (d === "+" || d === "-") setVol((R.vol || 0) + (d === "+" ? 0.1 : -0.1)); else if (typeof d === "number") setVol(d / 100); });
  document.addEventListener("sbx-radio-ask", paintVol);
  // The panel's place and state, kept for every page and session: { x, y, open, min, on, beat }
  const UIKEY = "sbx-radio-ui";
  let UI = {}; try { UI = JSON.parse(localStorage.getItem(UIKEY) || "{}") || {}; } catch (_) { UI = {}; }
  const uiSave = () => { try { localStorage.setItem(UIKEY, JSON.stringify(UI)); } catch (_) {} };
  // 📌 Keep the radio playing in this tab: while a tab holds the pin, the radio doesn't move to another one. The pin is one
  // record every tab can read, { tab, page, at, gone }: tab lasts as long as the browser tab does (sessionStorage), page is
  // this page load. It's refreshed every 10 s and marked "gone" when the page goes away, so it follows the tab from page
  // to page, and lets go by itself soon after the tab closes (20 s) or crashes (90 s: background tabs' timers run slowly).
  const TABID = Math.random().toString(36).slice(2);
  const PINK = "sbx-radio-pin", PINTABK = "sbx-radio-pintab";
  const pinRead = () => { try { const v = JSON.parse(localStorage.getItem(PINK) || "null"); return v && v.page ? v : null; } catch (_) { return null; } };
  const pinLive = (v) => !!v && (v.gone ? Date.now() - v.gone < 20000 : Date.now() - (v.at || 0) < 90000);
  let PIN = false, PINTAB = ""; try { PINTAB = sessionStorage.getItem(PINTABK) || ""; } catch (_) {}
  const pinMine = () => { const v = pinRead(); return !!v && v.page === TABID; };
  const pinElse = () => { const v = pinRead(); return !PIN && !!v && v.page !== TABID && pinLive(v); };   // another tab holds it
  function pinWrite(gone) { try { localStorage.setItem(PINK, JSON.stringify(Object.assign({ tab: PINTAB, page: TABID, at: Date.now() }, gone ? { gone: Date.now() } : {}))); } catch (_) {} }
  function pinDrop() { if (pinMine()) try { localStorage.removeItem(PINK); } catch (_) {} PIN = false; }
  // The same tab on its next page takes its pin along. A copy of the tab (Duplicate copies sessionStorage too) doesn't:
  // there the first page is still open, so its pin isn't "gone".
  { const v = pinRead(); if (v && PINTAB && v.tab === PINTAB && v.gone && UI.on && Date.now() - v.gone < 30 * 60000) { PIN = true; pinWrite(); } else PINTAB = ""; }
  function setPin(on) {
    if (on) {
      if (PIN || pinElse() || !(R.on || resumeWait || prep === "radio")) return paintRadio();
      if (!PINTAB) PINTAB = TABID; try { sessionStorage.setItem(PINTABK, PINTAB); } catch (_) {}
      PIN = true; pinWrite();
    } else pinDrop();
    paintRadio();
  }
  const PIN_CAP = `📌 The radio is pinned to another tab. <button type="button" class="mini" data-act="pintake">Play it here instead</button>`;
  const setCap = (html) => { for (const el of ov.querySelectorAll(".rcap, .mcap")) el.innerHTML = html; };
  function paintStage() {
    launch.classList.toggle("on", !!R.on); ov.classList.toggle("on", !!R.on); paintVol();
    ov.classList.toggle("canpin", !!(R.on || resumeWait || PIN)); ov.classList.toggle("wide", !!(prep || resumeWait));
    { const b = ov.querySelector('[data-act="pin"]'); b.setAttribute("aria-pressed", PIN ? "true" : "false"); b.title = PIN ? "The radio stays in this tab. Click to let it move again" : "Keep the radio playing in this tab, whatever you do in your other tabs"; }
    ov.querySelectorAll('[data-act="radio"]').forEach((b) => {   // while the Enhanced voices get ready, the button is a status, not a control
      b.classList.toggle("on", !!R.on); b.disabled = prep === "radio";
      if (b.classList.contains("pw")) { b.innerHTML = prep === "radio" ? `<span class="spin" aria-hidden="true">⏳</span>` : "⏻"; b.title = prep === "radio" ? "Tuning in the station…" : R.on ? "On the air: click to turn off" : "Turn the radio on"; return; }
      if (prep === "radio") { if (!b.querySelector(".spin")) b.innerHTML = `<span class="spin" aria-hidden="true">⏳</span> Tuning in the station…`; }
      else b.textContent = R.on ? "📻 On the air · click to turn off" : resumeWait ? "📻 Back on the air at your next click" : "📻 Turn the radio on";
    });
    if (!prep && !R.on) { const cap = ov.querySelector(".rcap"); if (cap && cap.querySelector('[data-act="prepskip"]')) setCap(resumeWait ? "The radio was on: it comes back at your next click anywhere on the page (browsers need a click before a page can talk)." : ""); }
    const st = ov.querySelector(".rstat"); if (st) st.textContent = progLabel();
    const mc = ov.querySelector(".mcap"); if (mc && !R.on && !prep && (!mc.textContent || /^SmallBall Radio · off$|^Back on the air/.test(mc.textContent))) mc.textContent = resumeWait ? "Back on the air at your next click" : "SmallBall Radio · off";
  }

  // ---------- Broadcast booth: the play-by-play each tile's player writes, gathered as it's shown ----------
  // SmallBall's player keeps a #playlog (newest first, each line tagged T1/B1…) and a #highlights list with
  // how rare a play is. The booth only records what the tiles have already shown: no spoilers.
  const LOG = {};            // game id → [{h, t, hl, at}] in the order they happened
  const TAGC = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];
  const halfName = (h) => { const m = /^([TB])(\d+)/.exec(h || ""); if (!m) return h || ""; const n = +m[2], sfx = n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"; return `${m[1] === "T" ? "Top" : "Bottom"} ${n}${sfx}`; };
  function attachLog(f, id) {
    let tries = 0;
    const go = () => {
      let d; try { d = f.contentDocument; } catch (_) { return; }
      const pl = d && d.getElementById("playlog"), hl = d && d.getElementById("highlights");
      if (!pl) { if (++tries < 60) setTimeout(go, 500); return; }
      watchBoard(f, id);                // the live scoreboard: pitch-by-pitch calls for the radio
      const L = LOG[id] || (LOG[id] = []);
      let prev = L.map((e) => e.k), primed = false;   // the log as last seen, oldest first ("T3|Strikeout" repeats, so order matters)
      const read = () => {
        const rare = {}; if (hl) for (const x of hl.querySelectorAll(".hl")) { const hh = (x.querySelector(".half") || {}).textContent || "", ii = (x.querySelector("i") || {}).textContent || ""; const t = x.textContent.replace(hh, "").replace(ii, "").trim(); rare[hh + "|" + t] = ii.trim() || "highlight"; }
        // #playlog is newest first. Line it up with what we had: the longest run at the end of the old list
        // that matches the start of the new one is already kept; everything after it is new.
        const cur = Array.from(pl.querySelectorAll(".ev")).reverse().map((ev) => { const h = ((ev.querySelector("span") || {}).textContent || "").trim(); return { h, t: ev.textContent.slice(h.length).trim() }; }).filter((x) => x.t);
        const keys = cur.map((x) => x.h + "|" + x.t);
        let j = Math.min(prev.length, keys.length);
        for (; j > 0; j--) { let ok = true; for (let q = 0; q < j; q++) if (prev[prev.length - j + q] !== keys[q]) { ok = false; break; } if (ok) break; }
        if (j === 0 && prev.length && keys.length >= prev.length && keys.slice(0, prev.length).join("\n") === prev.join("\n")) j = prev.length;
        const fresh = cur.slice(j);
        const added = [];
        for (const x of fresh) { const star = x.t.startsWith("*"); const t = star ? x.t.replace(/^\*\s*/, "") : x.t; const e = { k: x.h + "|" + x.t, h: x.h, t, hl: star ? "first time" : rare[x.h + "|" + t] || "", at: Date.now() }; L.push(e); added.push(e); }
        prev = keys;
        if (primed && added.length) radioFeed(id, added);   // the radio talks about new plays only, never the backlog
        else if (!primed && added.length) bookBacklog(id, added);   // ...but the scorebook reads it
        primed = true;
        if (fresh.length) paintBooth();
      };
      read();
      new MutationObserver(read).observe(pl, { childList: true, subtree: true });
      if (hl) new MutationObserver(read).observe(hl, { childList: true, subtree: true });
    };
    go();
  }


  // ---------- 📻 Radio: a booth calls one tile's game out loud, in step with the picture ----------
  // Mack Ramsey (play-by-play, a shameless homer for the home team) and Dewey Seeds (color), plus a rotating
  // guest. Two feeds, both already on screen, so nothing is ever spoiled:
  //   • the player's own scoreboard (count, outs, pitch counter, batter, pitch speed, score): live, every pitch
  //   • the player's play log: what each play was, posted once the ball is dead
  // Every line has a shelf life. A stale line is skipped, and a big play cuts a joke off, so the booth stays
  // with the pitch instead of drifting behind it. Speech is the browser's own; nothing is sent anywhere.
  const RKEY = "tk-radio-v1";
  // Voices: "standard" (the browser's own speech) or "enhanced" (Kokoro, below). Standard voices: pbp, color (both
  // shared with the Broadcast Kit, which reads the same settings) and gv, one per guest. Enhanced voices: ev, a Kokoro
  // voice per character, "" for none (that character uses his Standard voice).
  const RDEF = { synthia: true, synthiaVoice: "", on: false, style: "pbp", quips: "some", updates: "half", air: "nonstop", sit: "some", lean: "fair", pbp: "", color: "", guestVoice: "", vol: 1, organ: true, game: 0, pitches: "all", guests: { quiz: true, qb: true, obvious: true }, engine: "standard", ksetup: null, kgpu: null,
    // 1.60 (the network): what's on (auto = follow what you're doing, game = Game Day play-by-play only, league = Around
    // the League everywhere), the programming categories, and Keep station ready. How often they talk is "air".
    mode: "auto", cats: {}, keep: false,
    bcast: true,     // 1.76: Broadcast sound (levelling, EQ and compression on the Enhanced voices)
    humor: "classic" };   // 1.103: Booth humor (classic, or comedy: the deadpan routines). Commentary storage: R.cstore
  const CATS = [["game", "Game commentary"], ["training", "Training commentary"], ["live", "Live scores"], ["finals", "Final scores"], ["tourney", "Tournament news"], ["hill", "Hill updates"], ["standings", "League standings"], ["club", "Your clubs' news"], ["events", "Upcoming events"], ["takes", "Fans' hot takes"], ["talk", "Announcer conversation"]];
  let R; try { R = Object.assign({}, RDEF, JSON.parse(localStorage.getItem(RKEY) || "{}")); } catch (_) { R = Object.assign({}, RDEF); }
  R.guests = Object.assign({}, RDEF.guests, R.guests || {});
  R.cats = Object.assign(Object.fromEntries(CATS.map(([k]) => [k, true])), R.cats && typeof R.cats === "object" ? R.cats : {});
  if (!["auto", "game", "league"].includes(R.mode)) R.mode = "auto";
  if (!["classic", "comedy"].includes(R.humor)) R.humor = "classic";
  // Commentary storage: Expanded for a new setup; Extensive for a browser set up before 1.103, which already holds about that much
  if (!["standard", "expanded", "extensive", "complete"].includes(R.cstore)) R.cstore = R.ksetup && R.ksetup.done ? "extensive" : "expanded";
  if (R.mute) { if (R.vol > 0) R.volBack = R.vol; R.vol = 0; } delete R.mute;   // (a 1.60 test build kept mute separately; mute is volume 0, as in 1.59.4)
  const VOL = () => (!(+R.vol > 0) ? 0 : Math.max(0.05, Math.min(1, +R.vol)));   // 0 is a true mute; otherwise the floor is 5%
  // 🔊 SmallBall Audio (game-audio.js) lowers the game while a line is actually playing, if it's on and set to.
  // "on" carries how long the line should last, so the game comes back up even if an "off" never arrives.
  let ducking = false;
  // A big call (a homer, a triple, runs scoring) ducks the game less, so the crowd's roar stays under Mack.
  function duck(on, ms, big) {
    if (on && !(VOL() > 0)) on = false;                    // the radio is muted: nothing to make room for
    if (!on && !ducking) return;
    ducking = on;
    try { document.dispatchEvent(new CustomEvent("sbx-audio-duck", { detail: JSON.stringify(Object.assign({ on, ms: Math.round(ms || 0) }, on && big ? { to: 0.6 } : {})) })); } catch (_) {}
  }
  // The Enhanced cast: one Kokoro voice per character by default. (Kokoro has no pitch control; the voices differ instead.)
  const KV = { p: "am_adam", c: "am_fenrir", quiz: "am_puck", qb: "am_liam", obvious: "am_eric", s: "af_sky" };
  const KSP = { p: 1.1, c: 0.95, quiz: 1.05, qb: 1.0, obvious: 0.92, s: 0.88 };
  // Settings saved by the first Kokoro version: Voices was "browser" or "kokoro", and the Mack/Dewey/Guest pickers could hold a Kokoro
  // voice ("kokoro:am_michael") or, in Kokoro mode, a browser voice to mix the two. Carry each choice over.
  if (!R.ev || typeof R.ev !== "object") {
    const ev = Object.assign({}, KV), was = R.engine === "kokoro";
    const from = (val, chs) => { if (typeof val !== "string" || !val) return; if (val.startsWith("kokoro:")) chs.forEach((c) => { ev[c] = val.slice(7); }); else if (was) chs.forEach((c) => { ev[c] = ""; }); };
    from(R.pbp, ["p"]); from(R.color, ["c"]); from(R.guestVoice, ["quiz", "qb", "obvious"]);
    R.ev = ev;
  }
  R.ev = Object.assign({}, KV, R.ev);
  for (const k of ["pbp", "color", "guestVoice"]) if (typeof R[k] === "string" && R[k].startsWith("kokoro:")) R[k] = "";
  if (!R.gv || typeof R.gv !== "object") R.gv = { quiz: R.guestVoice || "", qb: R.guestVoice || "", obvious: R.guestVoice || "" };
  R.gv = Object.assign({ quiz: "", qb: "", obvious: "" }, R.gv);
  R.engine = R.engine === "kokoro" || R.engine === "enhanced" ? "enhanced" : "standard";
  delete R.kdev;
  if (R.pitches === "auto") R.pitches = "some";            // 0.8: the booth is a show now; the old Auto becomes Some
  const SHOW = () => R.style !== "pbp";
  R.on = false;                                   // speech needs a click to start, so it always starts off
  const rsave = () => { try { localStorage.setItem(RKEY, JSON.stringify(Object.assign({}, R, { on: false }))); } catch (_) {} };
  const TTS = typeof speechSynthesis !== "undefined";
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const lastPick = {};
  function pickFresh(cat, a) {
    if (!a || a.length < 2) return a ? a[0] : undefined;
    const seen = lastPick[cat] || (lastPick[cat] = []), keep = Math.min(a.length - 1, Math.max(1, Math.floor(a.length * 0.7)));
    let c = a.filter((s) => !seen.includes(s)); if (!c.length) c = a;
    // library lines: the less recently heard half (in this browser, across games and pages) comes first
    try { const h = c.map((s) => [s, typeof s === "string" ? heardAt(idOf(s)) : 0]); if (h.some((x) => x[1])) c = h.sort((x, y) => x[1] - y[1]).slice(0, Math.max(1, Math.ceil(h.length / 2))).map((x) => x[0]); } catch (_) {}
    const s = pick(c); seen.push(s); while (seen.length > keep) seen.shift(); return s;
  }
  const fill = (s, o) => { const r = String(s).replace(/\{(\w+)\}/g, (_, k) => (o[k] != null ? o[k] : "")); try { if (r !== s) { const e = LIB.byText.get(s); if (e) { RENDER.set(normT(r), e.id); if (RENDER.size > 400) RENDER.delete(RENDER.keys().next().value); } } } catch (_) {} return r; };
  const say1 = (n) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || String(n);
  const capF = (s) => s.replace(/^./, (c) => c.toUpperCase());
  const ord = (n) => ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"][n] || n + "th";
  const spk = (s) => nm(s).replace(/\s*-[^-\s][^-]*-\s*$/, "").replace(/[*_#~`|<>\[\]{}]/g, "").replace(/\s+/g, " ").trim() || "the visitors";
  const POS = { P: "the pitcher", C: "the catcher", "1B": "first", "2B": "second", "3B": "third", SS: "short", LF: "left", CF: "center", RF: "right" };
  const POSN = { P: "the pitcher", C: "the catcher", "1B": "the first baseman", "2B": "the second baseman", "3B": "the third baseman", SS: "the shortstop", LF: "the left fielder", CF: "the center fielder", RF: "the right fielder" };
  const POSP = { P: "pitching", C: "the catcher", "1B": "playing first", "2B": "playing second", "3B": "playing third", SS: "at shortstop", LF: "out in left", CF: "in center", RF: "out in right", DH: "the designated hitter" };

  // What a play-log line says, in a shape the booth can talk about.
  function parsePlay(raw) {
    const first = /^\*\s*FIRST:/i.test(raw);
    const t = raw.replace(/^\*\s*(FIRST:)?\s*/i, "").trim(); let m;
    const nmClean = pName;
    if ((m = /^—\s*end of (top|bottom) (\d+)\s*—$/i.exec(t))) return { k: "end", half: m[1].toLowerCase(), inn: +m[2] };
    if ((m = /put up (\d+) in the (top|bottom) of the (\d+)/i.exec(t))) return { k: "bigfirst", runs: +m[1], first };
    if (/double play/i.test(t)) return { k: "dp", t, first };
    // (checked in SmallBall's game player: "Name homers (2 runs)", "E — Name throws it away", "Name picked off 2")
    if ((m = /^(?:(\d+)\s+)?(.+?)\s+homers\b(?:\s*\((\d+)\s+runs?\))?/i.exec(t))) return { k: "hr", name: nmClean(m[2]), what: "homers", scored: +(m[3] || 1), num: +(m[1] || 0), first };
    if ((m = /^E\s+—\s+(?:(.+?)\s+(throws it away|pulled off the bag)|(.+))$/i.exec(t))) return { k: "miscue", f: m[1] ? nmClean(m[1]) : "", how: (m[2] || m[3] || "").toLowerCase(), t, first };
    if ((m = /^(?:(\d+)\s+)?(.+?)\s+picked off\s*(\d)?/i.exec(t)) && !/:/.test(t)) return { k: "pickoff", name: nmClean(m[2]), base: ["", "first", "second", "third"][+(m[3] || 0)] || "", first };
    if (/\b(does|do) not count\b/i.test(t)) return { k: "nocount", t };
    if (first && (m = /^(\d+)\s+(.+?)\s+—\s+(.+)$/.exec(t))) return { k: "milestone", name: nmClean(m[2]), what: m[3], t };
    if ((m = /^(.+?):\s*(forced at|out at|thrown out at|caught stealing|steals|picked off)\s*(\w+)?/i.exec(t)) && !/^\d+\s/.test(t)) return { k: "runner", name: nmClean(m[1]), what: m[2].toLowerCase(), base: (m[3] || "").toLowerCase(), first };
    if ((m = /^(?:(\d+)\s+)?([^:—]+?):\s*(.+?)(?:,\s*(\d+)\s+scored)?$/i.exec(t))) {
      const what = m[3].toLowerCase(), sc = +(m[4] || 0), name = nmClean(m[2]);
      const k = /grand slam|home run|homer/.test(what) ? "hr" : /triple/.test(what) ? "3b" : /double/.test(what) ? "2b" : /base hit|single|bunt hit|infield hit/.test(what) ? "1b" : "other";
      return { k, name, what, scored: sc, num: +(m[1] || 0), first };
    }
    if ((m = /^(?:(\d+)\s+)?(.+?)\s+(strikes out|walks|called out|is hit by(?: a)? pitch|hit by pitch)(?:,\s*(\d+)\s+scored)?/i.exec(t))) {
      const w = m[3].toLowerCase();
      return { k: /strikes/.test(w) ? "k" : /called/.test(w) ? "kc" : /walk/.test(w) ? "bb" : "hbp", name: nmClean(m[2]), scored: +(m[4] || 0), first };
    }
    if ((m = /^(1B|2B|3B|SS|LF|CF|RF|P|C)\s+—\s+(.+)$/.exec(t))) {
      const how = m[2].toLowerCase();
      return { k: "out", pos: m[1], how: /fly/.test(how) ? "fly" : /line/.test(how) ? "line" : /ground/.test(how) ? "ground" : /pop/.test(how) ? "pop" : how, raw: m[2].replace(/,\s*\d+\s+scored.*$/i, ""), scored: +((/,\s*(\d+)\s+scored/i.exec(m[2]) || [])[1] || 0), first };
    }
    if (/^foul/i.test(t)) return { k: "foul" };
    if (/off the bag|error|bobble|drops|boot/i.test(t)) return { k: "miscue", t, first };
    if ((m = /^(.+?):\s*(forced at|out at|thrown out at|caught stealing|steals|picked off)\s*(\w+)?/i.exec(t))) return { k: "runner", name: nmClean(m[1]), what: m[2].toLowerCase(), base: (m[3] || "").toLowerCase(), first };
    return { k: first ? "milestone" : "raw", t, first };
  }

  // ---- What the booth says: the dialogue library (radio/lib.js and radio/dialogue/*.js) ----
  // Every word the booth says from a script lives in the library, one file per kind of talk; this engine only decides
  // when to say what. Each line and conversation has a stable id, and the booth remembers when each was last heard (in
  // this browser, across games and pages), so the least recently heard comes up first and comedy routines don't repeat.
  const SBXR = globalThis.SBXR || {};
  const LIB = SBXR.LIB || { pools: {}, convs: {}, data: {}, byText: new Map(), problems: [] }, LD = LIB.data;
  if (!SBXR.LIB) console.warn("SmallBall Radio: the dialogue library didn't load");
  const pool = (cat) => LIB.pools[cat] || [];
  const texts = (cat) => pool(cat).map((e) => e.t);
  const GUESTS = LD.guests || {};
  const LORE = LD.lore || [], STORIES = LD.stories || [], TRIVIA = LD.trivia || [];
  const SYN = Object.assign({ intro: [], hello: [], report: [], out: [], react: [], cameo: [] }, LD.synthia || {});
  const NETL = LD.net || {}, REACT = LD.react || {}, PARKS = LD.park || {}, PARKD = LD.parkDims || {}, NOTES = LD.notes || {};
  const TEST_LINES = LD.test || [];
  // Who says a line when the library doesn't name him: Mack calls the game, Dewey does the rest.
  const DEFWHO = (cat) => (/^(pbp|needle|resp\.|analysis\.p|trivia\.open|net\.|stretch\.open|cage\.)/.test(cat) ? "p" : "c");
  const whoOf = (e) => e.who || DEFWHO(e.cat || "");
  // ---- 🗂️ Memory: when each line was last heard (sbx-radio-hist-v1: { id: [when, times] }) ----
  const HISTK = "sbx-radio-hist-v1", HIST_MAX = 3000, HIST_DAYS = 30;
  let HIST = {}; try { HIST = JSON.parse(localStorage.getItem(HISTK) || "{}") || {}; } catch (_) { HIST = {}; }
  let histT = 0;
  function histSave() {
    histT = 0;
    let disk = {}; try { disk = JSON.parse(localStorage.getItem(HISTK) || "{}") || {}; } catch (_) {}
    for (const [k, v] of Object.entries(disk)) if (!HIST[k] || HIST[k][0] < v[0]) HIST[k] = v;   // another tab's memory too
    const cut = Date.now() - HIST_DAYS * 864e5; let ent = Object.entries(HIST).filter(([, v]) => v && v[0] > cut);
    if (ent.length > HIST_MAX) ent = ent.sort((a, b) => b[1][0] - a[1][0]).slice(0, HIST_MAX);
    HIST = Object.fromEntries(ent);
    try { localStorage.setItem(HISTK, JSON.stringify(HIST)); } catch (_) {}
  }
  function heardNow(id) { if (!id) return; const h = HIST[id]; HIST[id] = [Date.now(), (h ? h[1] : 0) + 1]; if (!histT) histT = setTimeout(histSave, 4000); }
  window.addEventListener("pagehide", () => { if (histT) { clearTimeout(histT); histSave(); } });
  const heardAt = (id) => (HIST[id] ? HIST[id][0] : 0);
  const PICKED = new Map();   // chosen but not heard yet (queued): not chosen again for a minute
  const lastUse = (id) => Math.max(heardAt(id), PICKED.get(id) || 0);
  // The rendered words of a library line, back to its id (for lines that come through pickFresh and fill)
  const RENDER = new Map();
  const normT = (t) => String(t || "").replace(/\s+/g, " ").trim().toLowerCase();
  const idOf = (text) => { const e = LIB.byText.get(text); return e ? e.id : RENDER.get(normT(text)) || ""; };
  // Pick from candidates: the least recently heard third or so, weighted (lines that fit the moment count double).
  function choose(c, wt) {
    if (!c.length) return null;
    const now = Date.now(); for (const [k, t] of PICKED) if (now - t > 60000) PICKED.delete(k);
    const s = c.slice().sort((a, b) => lastUse(a.id) - lastUse(b.id) || Math.random() - 0.5);
    const top = s.slice(0, Math.max(1, Math.ceil(s.length * 0.4)));
    let r = Math.random() * top.reduce((x, e) => x + (wt ? wt(e) : 1), 0);
    for (const e of top) if ((r -= wt ? wt(e) : 1) <= 0) { PICKED.set(e.id, now); return e; }
    PICKED.set(top[0].id, now); return top[0];
  }

  // ---- 🎭 Booth humor (Classic or Comedy) and the moment on screen (NEEDS) ----
  // A line marked humor: "comedy" only plays with Booth humor: Comedy; "classic" only with Classic.
  const humorOk = (e) => !e.humor || e.humor === (R.humor === "comedy" ? "comedy" : "classic");
  // needs: what must be true on screen right now. Each is read from the game the player has shown, never guessed.
  const NEEDS = {
    // the hit itself (#outcome-detail: "Squared it up · 312 ft")
    squared: (x) => x.how === "squared", pulled: (x) => x.how === "pulled", oppo: (x) => x.how === "oppo", early: (x) => x.how === "early", late: (x) => x.how === "late",
    ft: (x) => x.ft > 0, dirt: (x) => !!x.dirt, called: (x) => !!x.called, flyOut: (x) => !!x.flyOut,
    // the batter
    stars: (x) => x.stars > 0, batterHand: (x) => !!x.bhand, batterLefty: (x) => x.bhand === "left", batterRighty: (x) => x.bhand === "right",
    batterLine: (x) => x.pa > 0, hotHitter: (x) => x.hitsToday >= 2, coldHitter: (x) => x.ksToday >= 2 && !x.hitsToday,
    // the pitcher and the matchup (the game's rosters say who throws and hits from which side)
    pitcherHand: (x) => !!x.phand, pitcherLefty: (x) => x.phand === "left", pitcherRighty: (x) => x.phand === "right",
    sameHand: (x) => !!x.bhand && x.bhand === x.phand, oppHand: (x) => !!x.bhand && !!x.phand && x.bhand !== x.phand,
    sameHandL: (x) => x.bhand === "left" && x.phand === "left", sameHandR: (x) => x.bhand === "right" && x.phand === "right",
    pitchCountHigh: (x) => x.pc >= 90, speedSpread: (x) => x.fast - x.slow >= 15 && x.slow > 0, noBullpen: (x) => x.game,
    // the count
    fullCount: (x) => x.b === 3 && x.s === 2, twoStrikes: (x) => x.s === 2, threeOh: (x) => x.b === 3 && x.s === 0, ohTwo: (x) => x.b === 0 && x.s === 2, firstStrike: (x) => x.b === 0 && x.s === 1,
    // runners (#diamond) and outs
    basesKnown: (x) => !!x.bases, runnerOn: (x) => !!x.bases && x.bases.some(Boolean), twoOn: (x) => !!x.bases && x.bases.filter(Boolean).length >= 2,
    runnerOnFirst: (x) => !!x.bases && !!x.bases[0], basesLoaded: (x) => !!x.bases && x.bases.every(Boolean), corners: (x) => !!x.bases && x.bases[0] && !x.bases[1] && x.bases[2],
    risp: (x) => !!x.bases && (x.bases[1] || x.bases[2]), dpSituation: (x) => !!x.bases && !!x.bases[0] && x.outs < 2, sacFly: (x) => !!x.bases && !!x.bases[2] && x.outs < 2,
    twoOuts: (x) => x.outs === 2, noOuts: (x) => x.outs === 0, twoOutsEmpty: (x) => x.outs === 2 && !!x.bases && !x.bases.some(Boolean),
    // the score and the inning
    tie: (x) => x.inGame && x.score && x.score[0] === x.score[1] && x.inn >= 1, scoreless: (x) => x.inGame && x.score && !x.score[0] && !x.score[1] && x.inn >= 4,
    blowout: (x) => x.inGame && x.score && Math.abs(x.score[0] - x.score[1]) >= 7, extras: (x) => x.inn >= 10, lateInning: (x) => x.inn >= 7,
    lateClose: (x) => x.inn >= 7 && x.score && Math.abs(x.score[0] - x.score[1]) <= 1, battingLead: (x) => x.score && x.score[x.top ? 0 : 1] > x.score[x.top ? 1 : 0],
    justLeadChange: (x) => Date.now() - (x.leadChangeAt || 0) < 30000, kStreak3: (x) => x.kRun >= 3, tieScorer: (x) => !!x.player,
    // the ballpark (its fences and base paths, from the game player)
    parkKnown: (x) => !!x.parkD, parkShortLeft: (x) => !!x.parkD && x.parkD.fl <= 260, parkShortRight: (x) => !!x.parkD && x.parkD.fr <= 260,
    parkDeepCenter: (x) => !!x.parkD && x.parkD.cf >= 395, parkSmall: (x) => !!x.parkD && x.parkD.cf <= 300, parkLongBases: (x) => !!x.parkD && x.parkD.base > 90,
  };
  const needList = (n) => (Array.isArray(n) ? n : String(n).split("+")).map((s) => s.trim()).filter(Boolean);
  const needsOk = (e, x) => !e.needs || needList(e.needs).every((k) => NEEDS[k] && x && NEEDS[k](x));
  // "ballpark" talk belongs to a game; anything else marked with a topic rests 15 minutes once it's been heard.
  const topicOk = (e, x) => !e.topic || e.topic === "talk" || (e.topic === "ballpark" ? !!(x && x.inGame) : Date.now() - heardAt("topic:" + e.topic) > 15 * 60000);
  // A line from a pool that fits right now, or null (silence is allowed). opt.rest: an optional line isn't repeated
  // within that long (comedy: never within the same game).
  function pickE(cat, x, opt = {}) {
    const now = Date.now(), cands = (Array.isArray(cat) ? cat.flatMap(pool) : pool(cat)).filter((e) => humorOk(e) && needsOk(e, x) && topicOk(e, x) && (!opt.who || whoOf(e) === opt.who) && (!opt.filter || opt.filter(e)));
    const rest = opt.rest != null ? opt.rest : 0;
    const ok = rest ? cands.filter((e) => now - heardAt(e.id) > (e.humor === "comedy" ? Math.max(rest, 6 * 36e5) : rest)) : cands;
    return choose(ok, (e) => (e.needs ? 2 : 1) * (e.w || 1));
  }
  // The words of a pool line, filled in: { t, id, e } or null
  function lineOf(cat, vars, x, opt) {
    const e = pickE(cat, x, opt); if (!e) return null;
    const t = fill(e.t, vars || {}); RENDER.set(normT(t), e.id); if (RENDER.size > 400) RENDER.delete(RENDER.keys().next().value);
    return { t, id: e.id, e, who: whoOf(e) };
  }
  // A conversation that fits right now, filled in: { id, lines: [[who, text]], c } or null
  function convOf(cat, vars, x, opt = {}) {
    const now = Date.now();
    const cands = (Array.isArray(cat) ? cat.flatMap((k) => LIB.convs[k] || []) : LIB.convs[cat] || []).filter((c) => humorOk(c) && needsOk(c, x) && topicOk(c, x) && (!opt.trig || c.trig === opt.trig) && (!opt.filter || opt.filter(c))
      && now - heardAt(c.id) > (c.humor === "comedy" || /^comedy/.test(c.cat) ? 6 * 36e5 : opt.rest != null ? opt.rest : 45 * 60000));
    const c = choose(cands, (cv) => (cv.needs ? 2 : 1) * (cv.w || 1)); if (!c) return null;
    return { id: c.id, c, topic: c.topic, lines: c.lines.map((l) => [l.w, fill(pickFresh(c.id + ":" + l.alts[0], l.alts), vars || {}), l.o || {}]) };
  }
  // The analysis notes (analysis.js): one template per voice, filled in.
  function noteT(key, vars, k) {
    const n = NOTES[key] || {}, o = { key: k || key };
    for (const [w, t] of Object.entries(n)) if (t) o[w] = fill(t, vars);
    return o;
  }

  // Per-game memory, built only from what's on screen.
  const GS = {};
  const gstate = (id) => GS[id] || (GS[id] = { hits: {}, kRun: 0, half: "", halfRuns: 0, on: 0, said: {}, last: Date.now(), guest: null, guestIn: false });
  const shortName = (g, full) => { full = pName(full); const parts = full.split(/\s+/); const short = parts.length > 1 ? parts[parts.length - 1] : full; if (g.said[full]) return short; g.said[full] = 1; return full; };

  // ---- 📋 The scorebook: what this game has shown so far (1.76) ----
  // Kept from the play log and the scoreboard only, so the booth never claims more than the screen has shown. The
  // log names the batter on hits, walks and strikeouts, but on a fielded out it names the fielder, so outs count
  // by side, never by batter (no "oh for three"). If the radio joined late, the backlog fills the book in; "full"
  // says whether it goes back to the first pitch, and whole-game totals are only quoted when it does. In SmallBall
  // the starting pitcher pitches the whole game (no bullpen), so pitching lines go to him by name when the opening
  // banner gave it.
  const HITW = { "1b": "single", "2b": "double", "3b": "triple", hr: "home run" };
  function book(g) {
    const side = () => ({ h: 0, bb: 0, k: 0 }), pit = () => ({ k: 0, w: 0, h: 0, row: 0 });
    return g.bk || (g.bk = { full: false, seen: false, pa: {}, side: { away: side(), home: side() }, pit: { away: pit(), home: pit() }, half: null, lead: "", ever: false, changes: 0, down: { away: 0, home: 0 }, topics: {} });
  }
  function track(g, e, p) {
    const bk = book(g), m = /^([TB])(\d+)/.exec(e.h || ""); if (!m) return null;
    if (!bk.seen) { bk.seen = true; bk.full = m[1] === "T" && m[2] === "1"; }
    const bat = m[1] === "T" ? "away" : "home", fld = bat === "away" ? "home" : "away";
    if (p.k === "end") { bk.lastHalf = bk.half; bk.half = null; return null; }
    if (!bk.half || bk.half.key !== e.h) bk.half = { key: e.h, inn: +m[2], bat, h: 0, bb: 0, k: 0, reach: 0, hitRow: 0, full: bk.full || !!bk.halfSeen };
    bk.halfSeen = true;
    const H = bk.half, P = bk.pit[fld], B = bk.side[bat];
    const rec = (code) => { if (p.name) (bk.pa[p.name] || (bk.pa[p.name] = [])).push(code); };
    if (HITW[p.k]) { rec(p.k); B.h++; P.h++; H.h++; H.reach++; H.hitRow++; P.row = 0; }
    else if (p.k === "k" || p.k === "kc") { rec("k"); B.k++; P.k++; H.k++; P.row++; H.reach = 0; H.hitRow = 0; }
    else if (p.k === "bb" || p.k === "hbp") { rec(p.k); if (p.k === "bb") { B.bb++; P.w++; H.bb++; } H.reach++; H.hitRow = 0; P.row = 0; }
    else if (p.k === "out" || p.k === "dp") { P.row++; H.reach = 0; H.hitRow = 0; }
    else if (p.k === "miscue" || (p.k === "runner" && /forced/.test(p.what || ""))) { P.row = 0; H.reach++; H.hitRow = 0; }   // the batter's aboard either way
    return { bat, fld, H, P, B };
  }
  // The scoreboard's score: who leads, lead changes, and the deepest hole each side has been in.
  function trackScore(g, score, quiet) {
    const bk = book(g), [a, h] = score, now = a > h ? "away" : h > a ? "home" : "";
    bk.down.away = Math.max(bk.down.away, h - a); bk.down.home = Math.max(bk.down.home, a - h);
    let ev = null;
    if (!quiet) {
      if (now && bk.lead && now !== bk.lead) { bk.changes++; ev = { k: "change", side: now }; }
      else if (now && !bk.lead) ev = { k: bk.ever ? "ahead" : "first", side: now };
      else if (!now && bk.lead) ev = { k: "tie", side: bk.lead === "away" ? "home" : "away" };
    }
    if (now || a + h > 0) bk.ever = true; bk.lead = now;
    return ev;
  }
  // A topic is said once, then rests (the same strikeout total isn't read twice).
  const fresh = (g, key, ms) => { const t = book(g).topics; if (t[key] && Date.now() - t[key] < (ms || 864e5)) return false; return true; };
  const mark = (g, key) => { book(g).topics[key] = Date.now(); };
  const listW = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a[0] || "");
  const aN = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
  const times = (n) => (n === 1 ? "once" : n === 2 ? "twice" : say1(n) + " times");

  // ---- 🎙️ Sharing the booth (1.76): who talks, how much, and when ----
  // Every line that actually plays is logged with its speaker and length, so the booth knows its own airtime.
  // Mack calls the game; the analysis (numbers from the scorebook, the batter's day, the pitcher's line, lead
  // changes, inning recaps) goes to whoever fits: Dewey always, the guest once he's in. The pick is weighted, not a
  // rota: a voice that's been quiet a while and holds a small share of the last two minutes is likelier.
  const AIRLOG = [], AIRED = new Map();   // AIRED: line → when it last played (the booth doesn't repeat itself)
  const airedLately = (t, ms) => { const w = ms || 1200000; if (AIRED.has(t) && Date.now() - AIRED.get(t) < w) return true; const id = idOf(t); return !!id && Date.now() - heardAt(id) < w; };
  const voiceKey = (it) => (it.who === "g" ? it.g || "quiz" : it.who);
  function onAir(it, ms) {
    if (it.who === "pause") return;
    if (CHB.role === "booth" && !it.test && !it.chShared && cur && cur.id === CHB.game) try { document.dispatchEvent(new CustomEvent("sbx-ch-line", { detail: { who: who2name(it.who, it.g), text: it.text, k: it.who + (it.g ? ":" + it.g : "") } })); } catch (_) {}   // 📻 channel booth
    const now = Date.now(); AIRLOG.push({ w: voiceKey(it), at: now, ms: Math.max(300, ms || 0) }); AIRED.set(it.text, now);
    if (AIRED.size > 400) AIRED.delete(AIRED.keys().next().value);
    while (AIRLOG.length && now - AIRLOG[0].at > 300000) AIRLOG.shift();
  }
  function airShare(w, win) {
    const now = Date.now(); let me = 0, all = 0;
    for (const x of AIRLOG) if (now - x.at < (win || 120000)) { all += x.ms; if (x.w === w) me += x.ms; }
    return all ? me / all : 0;
  }
  const lastOnAir = (w) => { for (let i = AIRLOG.length - 1; i >= 0; i--) if (AIRLOG[i].w === w) return AIRLOG[i].at; return 0; };
  const inARow = (w) => { let n = 0; for (let i = AIRLOG.length - 1; i >= 0 && AIRLOG[i].w === w; i--) n++; return n; };
  // The analysts on now, with how well a note suits each (Dewey is the analyst; a guest takes his share in his own way).
  // Lore and stories: a line that talks to Mack is Dewey's, one that talks to Dewey is Mack's; the rest mostly Dewey.
  const loreWho = (t) => (/\bMack\b/.test(t) ? "c" : /\bDewey\b/.test(t) ? "p" : Math.random() < 0.25 ? "p" : "c");
  function sayLore(pri, o) { const t = pickFresh("lore", LORE); return t ? say(loreWho(t), t, pri, o) : null; }
  // Mack's had most of the last two minutes: the optional extras lean away from him (see the batter and the quips).
  const mackHeavy = () => airShare("p") > 0.68;
  function analysts(g) {
    const a = [["c", 1]];
    if (g.guestIn && g.guest && R.guests[g.guest]) a.push([g.guest, 0.8]);
    return a;
  }
  function pickAnalyst(g, note) {
    const now = Date.now();
    const cand = analysts(g).filter(([w]) => note[w]).map(([w, fit]) => {
      const since = now - (lastOnAir(w) || now - 60000);
      let wt = fit * (0.35 + Math.min(1, since / 25000)) * Math.pow(1.1 - Math.min(1, airShare(w)), 2);
      if (inARow(w) >= 2) wt *= 0.3;
      return [w, wt];
    });
    if (!cand.length) return "";
    let r = Math.random() * cand.reduce((s, [, x]) => s + x, 0);
    for (const [w, x] of cand) if ((r -= x) <= 0) return w;
    return cand[cand.length - 1][0];
  }
  // Say an analysis note as one exchange: maybe Mack's handoff first, the note, maybe a word from Mack after. The
  // handoff and the thanks only play around a note that's actually heard (see talk()). Returns who spoke, or "".
  function analyze(id, g, note, o = {}) {
    if (!note || (note.key && !fresh(g, note.key, note.rest))) return "";
    const w = pickAnalyst(g, note); if (!w) return "";
    if (note.key) mark(g, note.key);
    const who = w === "c" ? "c" : "g", lines = [], H = (LD.handoff || {})[w];
    if (o.hand && H && H.length && Math.random() < o.hand) lines.push(["p", pickFresh("hand" + w, H)]);
    lines.push([who, note[w]]);
    if (w === "c" && o.ack !== false && Math.random() < (o.ack || 0.12)) { const a = lineOf("resp.agree", {}, gx(id)); if (a) lines.push(["p", a.t, { lid: a.id, pri: 0 }]); }
    return talk(lines, { kind: "note", pri: 1, maxAge: o.maxAge || 9000, step: 3000, ev: o.ev, talk: true, noDep: true, g: who === "g" ? w : undefined }) ? w : "";
  }
  // The notes themselves. Each has Dewey's version and, where it suits them, the guests'. A missing version means
  // that voice leaves it to the others.
  const SIDE = (id, s) => { const t = teams(id); return s === "away" ? t.away : t.home; };
  function pitcherName(id, fld) { const b = BS[id]; const n = b && b.sp && b.sp[fld]; return n ? n.split(/\s+/).pop() : ""; }
  function batterNote(id, g, full) {
    const bk = book(g), key = Object.keys(bk.pa).find((k) => k === full) || (() => { const last = full.split(/\s+/).pop(), m = Object.keys(bk.pa).filter((k) => k.split(/\s+/).pop() === last); return m.length === 1 ? m[0] : ""; })();
    const pa = key ? bk.pa[key] : null; if (!pa || !pa.length) return null;
    const n = full.split(/\s+/).pop(), hits = pa.filter((x) => HITW[x]), ks = pa.filter((x) => x === "k").length, bbs = pa.filter((x) => x === "bb").length;
    const k = "bat:" + key + ":" + pa.join(",");
    if (hits.length >= 2) return noteT("bat.multi", { n, lst: listW(hits.map((x) => aN(HITW[x]))), h: say1(hits.length) }, k);
    if (hits.length === 1) return hits[0] === "hr" ? noteT("bat.hr1", { n }, k) : noteT("bat.one", { n, aw: aN(HITW[hits[0]]) }, k);
    if (ks >= 2) return noteT("bat.ks", { n, times: times(ks) }, k);
    if (bbs >= 2) return noteT("bat.bbs", { n, times: times(bbs) }, k);
    return null;
  }
  function pitchNote(id, g, r, p) {
    const P = r.P, pn = pitcherName(id, r.fld), who = pn || `the ${SIDE(id, r.fld)} pitcher`, Who = capF(who);
    if ((p.k === "k" || p.k === "kc") && [5, 8, 10, 12, 15].includes(P.k) && book(g).full) return noteT("pit.k", { who, Who, k: say1(P.k), K: capF(say1(P.k)) }, "pk:" + r.fld + ":" + P.k);
    if (["k", "kc", "out", "dp"].includes(p.k) && P.row >= 6 && P.row % 3 === 0) return noteT("pit.row", { who, Who, r: say1(P.row), R: capF(say1(P.row)) }, "prow:" + r.fld + ":" + P.row);
    if (p.k === "bb" && P.w >= 4 && book(g).full) return noteT("pit.bb", { who, Who, w: say1(P.w), W: capF(say1(P.w)) }, "pw:" + r.fld + ":" + P.w);
    return null;
  }
  function rallyNote(id, g, r) {
    const H = r.H, team = SIDE(id, r.bat);
    if (H.hitRow >= 3) return noteT("rally.hits", { team, r: say1(H.hitRow), R: capF(say1(H.hitRow)) }, "hrow:" + H.key + ":" + H.hitRow);
    if (H.reach >= 3 && H.hitRow < 3) return noteT("rally.reach", { team, r: say1(H.reach), R: capF(say1(H.reach)) }, "reach:" + H.key + ":" + H.reach);
    return null;
  }
  function leadNoteText(id, g, ev) {
    const bk = book(g), team = SIDE(id, ev.side), other = SIDE(id, ev.side === "away" ? "home" : "away"), d = bk.down[ev.side];
    const back = d >= 3 ? fill((NOTES["lead.back"] || {}).c || "", { d: say1(d) }) : "";
    if (ev.k === "change") return bk.full && bk.changes >= 2 ? noteT("lead.changeN", { team, other, back, k: say1(bk.changes) }, "lead:" + bk.changes) : noteT("lead.change", { team, other, back }, "lead:" + bk.changes);
    if (ev.k === "tie") return noteT("lead.tie", { back }, "tie:" + bk.changes + ":" + Date.now());
    if (ev.k === "first" && bk.full) return noteT("lead.first", { team }, "first");
    if (ev.k === "ahead" && back) return noteT("lead.ahead", { team, back }, "ahead:" + ev.side + ":" + d);
    return null;
  }
  // At the end of a half: what that half was, and now and then how the game stands.
  function halfNote(id, g, endHalf, inn) {
    const bk = book(g), b = BS[id] || {}, H = bk.lastHalf, bat = endHalf === "top" ? "away" : "home", team = SIDE(id, bat);
    const score = b.score || [0, 0], diff = Math.abs(score[0] - score[1]), lead = score[0] > score[1] ? "away" : score[1] > score[0] ? "home" : "";
    // late and close: say so once an inning
    if (inn >= 7 && diff <= 1 && fresh(g, "late:" + inn)) return noteT("half.late", { wd: diff ? "One-run game" : "Tie game", inning: ord(inn) }, "late:" + inn);
    // the pitcher who just worked the half, from the third on (only with the whole game in the book)
    const fld = bat === "away" ? "home" : "away", P = bk.pit[fld], pn = pitcherName(id, fld);
    if (bk.full && inn >= 3 && pn && (P.k >= 4 || P.w >= 3) && Math.random() < 0.5 && fresh(g, "pline:" + fld + ":" + P.k + ":" + P.w + ":" + P.h, 864e5) && fresh(g, "pline:" + fld, 360000)) {
      mark(g, "pline:" + fld);
      const parts = listW([`${say1(P.k)} strikeout${P.k === 1 ? "" : "s"}`, `${say1(P.w)} walk${P.w === 1 ? "" : "s"}`, `${say1(P.h)} hit${P.h === 1 ? "" : "s"}`]);
      return noteT("half.pline", { pn, i: say1(inn), parts, Parts: capF(parts) }, "pline:" + fld + ":" + P.k + ":" + P.w + ":" + P.h);
    }
    if (H && H.full && H.r >= 2) return noteT("half.recap", { team, r: say1(H.r), R: capF(say1(H.r)), h: `${say1(H.h)} hit${H.h === 1 ? "" : "s"}` }, "rec:" + H.key);
    if (endHalf === "bottom" && (inn === 3 || inn === 6) && bk.full && lead) {
      const L = bk.side[lead], O = bk.side[lead === "away" ? "home" : "away"], lt = SIDE(id, lead), ot = SIDE(id, lead === "away" ? "home" : "away");
      const hits = L.h > O.h ? fill((NOTES["half.thru.outhit"] || {}).c || "", { other: ot, a: say1(L.h), b: say1(O.h) }) : L.h < O.h ? fill((NOTES["half.thru.more"] || {}).c || "", { other: ot, a: say1(O.h), b: say1(L.h) }) : "";
      return noteT("half.thru", { team: lt, i: say1(inn), d: say1(diff), hits }, "thru:" + inn);
    }
    return null;
  }
  function radioGame() {
    const max = S.layout === "single" ? 1 : 4, ids = S.air.slice(0, max);
    if (R.game && ids.includes(R.game)) return R.game;
    return S.layout === "main3" ? ids[S.main] || ids[0] : ids[0];
  }
  const quipOdds = () => (R.quips === "off" ? 0 : SHOW() ? (R.quips === "lots" ? 0.85 : 0.55) : R.quips === "lots" ? 0.72 : 0.36);
  const teams = (id, half) => { const m = S.meta[id] || {}; const away = spk(m.away), home = spk(m.home); const top = /^T|top/i.test(half || ""); return { bat: top ? away : home, fld: top ? home : away, away, home, visBat: top }; };

  // ---- The live scoreboard feed: every pitch, the batter, the gun, the score ----
  const BS = {};
  const PARK_NAMES = ["League field", "Home field", "Homerun stadium", "World Park", "Monster Park", "BrickYard", "Alice's Park", "Field of Dreams", "Letterbox Park", "Jurassic Park", "Ocean Park", "Centennial Field"];
  // Which clubs in a game are the viewer's own (the site's profile says "mine"). Skill numbers on the batter
  // card are only talked about for your own clubs; stars are public, so those are fair game for everyone.
  const MINE = {};
  async function loadMine(id) {
    if (MINE[id]) return; MINE[id] = new Set(); const m = S.meta[id] || {};
    for (const tid of [m.aid, m.hid].filter(Boolean)) { try { const pr = await getJSON(`/teams/${tid}/profile`); if (pr && pr.mine) MINE[id].add(tid === m.aid ? "away" : "home"); } catch (_) {} }
  }
  const starWords = (x) => String(x).replace(/\.0$/, "");
  function scoreLine(id, b, final, plain) {
    const t = teams(id), [a, h] = b.score, L = (cat, v) => { const l = lineOf(cat, v); return l ? l.t : ""; };
    if (a === h) return final ? `${capF(say1(a))} all.` : L("pbp.score.tie", { a: say1(a), A: capF(say1(a)) }) || `We're tied at ${say1(a)}.`;
    const homeUp = h > a, hi = say1(Math.max(a, h)), lo = say1(Math.min(a, h)), lead = homeUp ? t.home : t.away, trail = homeUp ? t.away : t.home;
    if (homeUp && !final && !plain && R.lean !== "fair" && Math.random() < 0.4) return L("pbp.score.homer", { hi, lo, home: t.home }) || `The good guys are up, ${hi} to ${lo}!`;
    if (final) return `${lead} ${hi}, ${trail} ${lo}.`;
    return L("pbp.score.lead", { lead, hi, trail, lo }) || `${lead} ${hi}, ${trail} ${lo}.`;
  }
  function innWords(txt) {
    const n = +((/(\d+)/.exec(txt || "") || [])[1] || 0); if (!n) return "";
    return `${/▼|bot/i.test(txt) ? "bottom" : "top"} of the ${ord(n)}`;
  }
  const outWords = (o) => { const n = +String(o || "").replace(/\D/g, "") || 0; return n === 0 ? "nobody out" : n === 1 ? "one out" : "two outs"; };
  // ---- 🧭 The moment on screen, for the library's needs and placeholders (only what the player has shown) ----
  // Handedness comes from the game's rosters (the /games/{id} the radio already reads for the matchup); the runners
  // from the player's diamond; the count, outs, score, inning and speeds from its scoreboard.
  function handOf(id, side, name) {
    const H = (S.meta[id] || {}).hands, m = H && H[side]; if (!m || !name) return "";
    const n0 = pName(name); if (m[n0]) return m[n0];
    const last = n0.split(/\s+/).pop(), c = Object.keys(m).filter((k) => k.split(/\s+/).pop() === last);
    return c.length === 1 ? m[c[0]] : "";
  }
  const basesWords = (bs) => { if (!bs) return ""; const on = ["first", "second", "third"].filter((_, i) => bs[i]); return !on.length ? "bases empty" : on.length === 3 ? "bases loaded" : `${on.length > 1 ? "runners" : "a runner"} on ${listW(on)}`; };
  function gx(id, extra) {
    const b = BS[id] || {}, g = GS[id] || {}, bk = g.bk, cnt = b.cnt || [0, 0];
    const inn = +((/(\d+)/.exec(b.innTxt || "") || [])[1] || 0), top = !/▼|bot/i.test(b.innTxt || "");
    const bat = top ? "away" : "home", fld = top ? "home" : "away", t = teams(id, top ? "top" : "bottom");
    const batter = String(b.batter || "").replace(/\*+/g, "").trim(), pit = b.sp ? b.sp[fld] : "";
    const pa = bk && batter ? bk.pa[batter] || [] : [];
    const x = { inGame: true, game: true, b: cnt[0], s: cnt[1], outs: +String(b.outs || "").replace(/\D/g, "") || 0, bases: b.bases || null, inn, top, score: b.score || null,
      bhand: handOf(id, bat, batter), phand: handOf(id, fld, pit), stars: b.stars || 0, pa: pa.length, hitsToday: pa.filter((k) => HITW[k]).length, ksToday: pa.filter((k) => k === "k").length,
      kRun: g.kRun || 0, pc: b.pitches || 0, fast: b.fast || 0, slow: b.slowest || 0, parkD: PARKD[b.park] || null, leadChangeAt: g.leadChangeAt || 0 };
    const sn = (s) => pName(s).split(/\s+/).pop();
    x.vars = { n: sn(batter), pitcher: sn(pit), bhand: x.bhand, phand: x.phand, hand: x.bhand, team: t.bat, fteam: t.fld, inning: ord(inn), outs: outWords(b.outs), park: b.park || "", count: countWords(cnt[0], cnt[1]),
      bases: basesWords(x.bases), cf: x.parkD ? x.parkD.cf : "", fl: x.parkD ? x.parkD.fl : "", fr: x.parkD ? x.parkD.fr : "", base: x.parkD ? x.parkD.base : "", mph: b.lastMph || "" };
    return extra ? Object.assign(x, extra, { vars: Object.assign(x.vars, extra.vars || {}) }) : x;
  }
  // ---- 🎭 Situational talk: set off by what really happened, never invented to fit a joke ----
  // Comedy: a routine from comedy.sit for that event (if the booth's comedy clock allows). Classic: now and then one of
  // Dewey's one-liners for the moment (sit.c). Returns true if something was queued.
  const TRIG_NEED = { tie: "tie", leadChange: "justLeadChange", basesLoaded: "basesLoaded", extras: "extras", blowout: "blowout", scoreless: "scoreless", kStreak: "kStreak3", runnerOnFirst: "runnerOnFirst" };
  function sitJoke(id, trig, extra = {}) {
    const q = quipOdds(); if (!q || !gameOn()) return false;
    const x = gx(id, extra);
    if (R.humor === "comedy") {
      if (!routineOk(true) || Math.random() > Math.min(0.9, q + 0.2)) return false;
      const c = convOf("comedy.sit", x.vars, x, { trig });
      return !!(c && talk(c.lines, { id: c.id, kind: "comedy", topic: c.topic, pri: 1, maxAge: 9000, step: 5000, hold: 12000 }));
    }
    const nd = TRIG_NEED[trig]; if (!nd || !quipOk() || Math.random() > q * 0.6) return false;
    const l = lineOf("sit.c", x.vars, x, { rest: 30 * 60000, filter: (e) => needList(e.needs || "").includes(nd) });
    return !!(l && say("c", l.t, 1, { maxAge: 7000, lid: l.id, kind: "quip" }));
  }
  // A new batter, with nothing else to say about him: now and then the analyst's read on the matchup or the situation
  // (handedness, the count, runners, the park), a guest's version of it, a short serious exchange, or a joke that fits.
  function atBatTalk(id, g, x) {
    if (RQ.length > 1 || Math.random() > 0.45) return;
    const r = Math.random();
    if (R.humor === "comedy" && r < 0.18 && routineOk(true)) {
      const trig = pick(["runnerOnFirst", "hand", "basesLoaded", "park", "scoreless"].filter((t) => t === "hand" ? NEEDS.pitcherHand(x) : t === "park" ? NEEDS.parkKnown(x) : NEEDS[TRIG_NEED[t] || t] && NEEDS[TRIG_NEED[t] || t](x)));
      if (trig && sitJoke(id, trig)) return;
    }
    const gk = g.guestIn && g.guest && R.guests[g.guest] ? g.guest : "";
    if (gk && r < 0.3) { const G = GUESTS[gk]; const k = G && (G.know || []).filter((e) => needsOk(e, x) && !airedLately(e.t)); if (k && k.length) { const e = pick(k); talk([["g", e.t, { g: gk }]], { kind: "analysis", pri: 1, maxAge: 6000, g: gk }); return; } }
    if (r < 0.62) {   // Dewey's read, and sometimes Mack's nod
      const l = lineOf("analysis.c", x.vars, x, { rest: 40 * 60000 }); if (!l) return;
      const lines = [["c", l.t, { lid: l.id }]];
      if (Math.random() < 0.18) { const a = lineOf("resp.agree", {}, x); if (a) lines.push(["p", a.t, { lid: a.id, pri: 0 }]); }
      talk(lines, { kind: "analysis", topic: l.e.topic, pri: 1, maxAge: 7000, step: 3000 }); return;
    }
    if (r < 0.75) { const l = lineOf("analysis.p", x.vars, x, { rest: 40 * 60000 }); if (l) say("p", l.t, 1, { maxAge: 5000, lid: l.id, topic: l.e.topic, kind: "analysis" }); return; }
    if (r < 0.9 && !RQ.length) {   // a short serious exchange, no jokes
      const c = convOf("analysis.conv", Object.assign({}, x.vars, { parkSays: x.parkD ? fill(texts("park.dims")[0] || "", x.vars) : "" }), x, { rest: 3 * 36e5 });
      if (c) talk(c.lines, { id: c.id, kind: "serious", topic: c.topic, pri: 1, maxAge: 8000, step: 5000, hold: 6000 });
    }
  }
  function sitLine(id) {
    const b = BS[id]; if (!b || !b.score || !b.innTxt || /final/i.test(b.innTxt)) return "";
    const inn = innWords(b.innTxt); if (!inn) return "";
    const sk = inn + "|" + b.outs + "|" + b.score.join("-"); if (b.sitKey === sk && Date.now() - b.sitAt < 60000) return "";   // nothing's changed since he said it
    b.sitKey = sk; b.sitAt = Date.now();
    const x = gx(id), l = lineOf("pbp.sit", Object.assign({}, x.vars, { inn, outs: outWords(b.outs), score: scoreLine(id, b, false, true) }), x);
    return l ? capF(l.t.replace(/\s+/g, " ").trim()) : "";
  }
  const countWords = (b, s) => (b === 3 && s === 2 ? "full count" : `${b ? say1(b) : "oh"} and ${s ? say1(s) : "oh"}`);
  function pitchMode(b) {
    if (R.pitches === "off") return "off"; if (R.pitches === "all") return "all";
    if (R.pitches === "some" || SHOW()) return "some";        // the show: a pitch now and then, and every full count
    const iv = b.iv.slice(-4).sort((x, y) => x - y); const med = iv.length ? iv[Math.floor(iv.length / 2)] : 5000;
    return med < 2200 ? "off" : med < 3800 ? "key" : "all";       // 4× → results only, 2× → the big counts, 1× → every pitch
  }
  function watchBoard(f, id) {
    const b = BS[id] = { pitches: -1, cnt: [0, 0], pending: null, iv: [], lastPitch: 0, batter: "", score: null, final: false, hr: 0, err: [0, 0], fast: 0, slowest: 0, dueSaid: "", opened: false, bases: null, out: null };
    loadMine(id);
    const iv = setInterval(() => {
      if (!f.isConnected) { clearInterval(iv); return; }
      if (!gameOn() || id !== radioGame()) { b.pitches = -1; b.score = null; b.batter = ""; return; }   // re-sync when it comes back on
      let d; try { d = f.contentDocument; } catch (_) { return; } if (!d) return;
      const tx = (sel) => ((d.querySelector(sel) || {}).textContent || "").trim();
      const now = Date.now(), g = gstate(id);
      const pm = /(\d+)\s+pitch/.exec(tx("#stats")), np = pm ? +pm[1] : -1;
      const cm = /(\d+)\s*-\s*(\d+)/.exec(tx("#count")), cnt = cm ? [+cm[1], +cm[2]] : b.cnt;
      const score = [Number(tx("#score-a")) || 0, Number(tx("#score-b")) || 0];
      const inn = tx("#inning"), mph = +((/(\d+)\s*MPH/i.exec(tx(".sb-mph")) || [])[1] || 0);
      const outsTxt = tx("#outs");
      const msg = tx(".sb-msg"), bm = /Now batting:\s*#\d+\s+(?:\d+\s+)?(.+?),\s*(1B|2B|3B|SS|LF|CF|RF|DH|P|C)(?![A-Z0-9])/.exec(tx(".sb-msg b") || msg);
      const stats = tx("#stats"), hrN = +((/(\d+)\s*HR/.exec(stats) || [])[1] || 0);
      const errs = [...d.querySelectorAll(".sb-line .e")].map((e) => Number(e.textContent.trim())).filter((x) => !isNaN(x));
      const fastest = +((/fastest today\s*(\d+)/i.exec(tx(".sb-mph")) || [])[1] || 0);
      // the runners, from the player's diamond (first, second, third), when it shows them
      const dia = d.querySelectorAll("#diamond i[data-on]"); b.bases = dia.length === 3 ? [...dia].map((x) => x.getAttribute("data-on") === "1") : null;
      // what the last pitch or ball in play was ("Single" · "Squared it up · 312 ft"; "Ball" · "in the dirt"; "Called strike" · "taken")
      const oc = tx("#outcome"), od = tx("#outcome-detail");
      if (oc && (!b.out || b.out.k !== oc + "|" + od)) b.out = { k: oc + "|" + od, oc, od, at: now };
      const innPrev = b.innTxt; b.innTxt = inn; b.outs = outsTxt;
      if (b.pitches < 0) { b.pitches = np; b.cnt = cnt; b.score = score; b.batter = bm ? bm[1] : ""; b.final = /final/i.test(inn); b.hr = hrN; b.err = errs.slice(-2); b.fast = Math.max(fastest, mph); trackScore(g, score, true); return; }
      const q0 = quipOdds();
      // the opening: where we are, who's pitching (both on the player's opening banner)
      if (!b.opened) {
        const take = tx(".sb-take-txt") + " " + tx("#poster"), sp = /starting pitchers\s+(?:\d+\s+)?(.+?)\s+and\s+(?:\d+\s+)?(.+?)(?:\s*$|\s{2})/i.exec(tx(".sb-take-txt"));
        const park = PARK_NAMES.find((p) => take.includes(p));
        if (park || sp) {
          b.opened = true; b.park = park || ""; const t = teams(id, "top");
          if (sp) b.sp = { away: sp[1].replace(/\*+/g, "").trim(), home: sp[2].replace(/\*+/g, "").trim() };   // the starters pitch the whole game
          // the opening call and Dewey's word on the ballpark: one conversation (no remark on a park nobody named)
          const lines = [["p", `${park ? `We're coming to you from ${park}. ` : ""}${sp ? `On the mound, ${sp[1].replace(/\*+/g, "")} for the ${t.away}, and ${sp[2].replace(/\*+/g, "")} for the ${t.home}.` : ""}`]];
          if (q0 && park && PARKS[park] && Math.random() < 0.85) lines.push(["c", pickFresh("park" + park, PARKS[park]), { pri: 1 }]);
          else if (q0 && park && Math.random() < 0.5) { const x = gx(id), l = lineOf("park.dims", x.vars, x); if (l) lines.push(["c", l.t, { pri: 1, lid: l.id, kind: "analysis" }]); }
          talk(lines, { kind: "open", pri: 2, maxAge: 25000, step: 6000, glue: false });
          const mk = S.meta[id] || {};
          if (q0 && Math.random() < 0.6) { const kc = mk.kind === "exhibition" ? "game.exhibition" : mk.kind === "pro" ? "game.pro" : mk.good ? "game.good" : ""; const l = kc && lineOf(kc, {}); if (l) say(l.who, l.t, 1, { maxAge: 25000, lid: l.id }); }
        } else if (np > 0) b.opened = true;
      }
      // between halves: who's due up
      if (/^Due up for/i.test(msg)) {
        const clean = msg.replace(/\d+\s*MPH.*$/i, "");
        const names = [...clean.matchAll(/(?:^|[^\d])(\d{1,2})\s+([A-Z][^·\d]*?)\s*(?=·|$)/g)].map((x) => x[2].replace(/\*+/g, "").trim().split(/\s+/).pop()).filter(Boolean).slice(0, 3);
        const key = names.join("|");
        if (names.length && key !== b.dueSaid) {
          b.dueSaid = key;
          const list = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0];
          const due = /^Due up for\s+(.+?):/i.exec(clean), l = lineOf("pbp.due", { list, team: due ? spk(due[1]) : "" }, null, { filter: (e) => !!due || !/\{team\}/.test(e.t) });
          if (l) say("p", l.t, 2, { maxAge: 10000, lid: l.id });
        }
      }
      // errors on the line score
      if (errs.length >= 2) {
        const e2 = errs.slice(-2);
        [0, 1].forEach((i) => {
          if (e2[i] <= (b.err[i] || 0)) return;
          const t = teams(id), team = i === 0 ? t.away : t.home; g.errAt = now;
          if (q0 && e2[i] >= 2) { const l = lineOf("color.errors", { e: say1(e2[i]), team }); if (l) say("c", l.t, 1, { maxAge: 9000, lid: l.id }); }
          else if (!(g.missAt && now - g.missAt < 8000)) {   // (the play log named the error a moment ago: no need to say it twice)
            const l = lineOf("pbp.error.side", { team }); if (l) say("p", l.t, 1, { maxAge: 9000, lid: l.id });
            if (q0 && Math.random() < 0.35) { const l2 = lineOf("game.errLib", {}); if (l2) say("c", l2.t, 1, { maxAge: 9000, lid: l2.id }); }
          }
          sitJoke(id, "error");
        });
        b.err = e2;
      }
      // home run count for the game
      if (hrN > b.hr) { b.hr = hrN; if (hrN >= 2 && q0) { const l = lineOf("color.hrCount", { n: say1(hrN) }); if (l) say("c", l.t, 1, { maxAge: 10000, lid: l.id }); } }
      // the inning changed on the scoreboard: the score, every half (or every full inning), whatever the play log says
      if (innPrev && inn && innPrev !== inn && !/final/i.test(inn) && R.updates !== "off") {
        const n0 = +((/(\d+)/.exec(innPrev) || [])[1] || 0), wasBot = /▼|bot/i.test(innPrev), key = (wasBot ? "B" : "T") + n0;
        if (n0 && !(g.halfSaid && g.halfSaid[key]) && (R.updates === "half" || wasBot)) {
          (g.halfSaid || (g.halfSaid = {}))[key] = Date.now();
          const l = wasBot ? lineOf("pbp.endinn", { i: say1(n0), I: capF(say1(n0)) }) : lineOf("pbp.midinn", { inning: ord(n0) });
          say("p", (l ? l.t : "") + scoreLine(id, Object.assign({}, b, { score }), false, true), 3, { maxAge: 20000, lid: l && l.id });
          if (b.score) b.scoreSaid = true;
        }
      }
      // extra innings, once
      if (inn !== innPrev && +((/(\d+)/.exec(inn) || [])[1] || 0) >= 10 && !g.xSaid) { g.xSaid = true; setTimeout(() => sitJoke(id, "extras"), 4000); }
      // the batter
      if (bm && bm[1] !== b.batter) {
        b.batter = bm[1];
        const t = teams(id, /▲/.test(inn) ? "top" : "bottom"), n = shortName(g, bm[1]);
        const q = quipOdds();
        // the batter card: stars and hits today are public; skills only for your own clubs
        const card = d.querySelector(".sb-card"), ct = card ? card.textContent : "", last = pName(bm[1]).split(/\s+/).pop();
        const okCard = ct.includes(last), stars = okCard ? parseFloat((/([\d.]+)\s*★/.exec(ct) || [])[1]) : NaN, hToday = okCard ? +((/·\s*(\d+)\s*H\b/.exec(ct) || [])[1] || 0) : 0;
        b.stars = isNaN(stars) ? 0 : stars;
        const sk = okCard && MINE[id] && MINE[id].has(t.visBat ? "away" : "home") ? { pow: +((/POW\s*(\d+)/.exec(ct) || [])[1] || 0), con: +((/CON\s*(\d+)/.exec(ct) || [])[1] || 0), run: +((/RUN\s*(\d+)/.exec(ct) || [])[1] || 0) } : null;
        const x = gx(id), bx = Object.assign({}, x.vars, { n, posp: POSP[bm[2]] || "", s: isNaN(stars) ? "" : starWords(stars), team: t.bat, hits: say1(x.hitsToday), pa: say1(x.pa) });
        let line, lid;
        if (SHOW() && (RQ.length || speaking || Math.random() > 0.4)) { /* the show skips most intros */ }
        else if (q && R.lean !== "fair" && Math.random() < q * 0.5) { const l = lineOf(t.visBat ? "needle.visBatter" : "needle.homeBatter", { n, team: t.bat }); if (l) { line = l.t; lid = l.id; } }
        else { const l = lineOf("pbp.batter", bx, x, { filter: (e) => (e.needs !== "stars" || Math.random() < 0.6) && (POSP[bm[2]] || !/\{posp\}/.test(e.t)) }); if (l) { line = l.t; lid = l.id; } }
        // what he's done today, from the scorebook: the analyst's to tell, in place of Mack's add-on and the star quip
        const bn0 = q && Math.random() < 0.7 ? batterNote(id, g, pName(bm[1])) : null, bn = bn0 && fresh(g, bn0.key) ? bn0 : null;
        if (!bn && line && hToday >= 2 && !/ for .* today| so far/.test(line)) { line += ` He's already got ${say1(hToday)} hits today.`; lid = ""; }
        else if (!bn && !line && hToday >= 2 && Math.random() < 0.6) line = `${n} again. He's already got ${say1(hToday)} hits today.`;
        if (R.sit === "every" || (R.sit !== "off" && Math.random() < (mackHeavy() ? 0.11 : 0.22))) { const sl = sitLine(id); if (sl) say("p", sl, 1, { maxAge: 5000 }); }
        if (line) say("p", line, 1, { maxAge: 4000, lid });
        if (bn && analyze(id, g, bn, { maxAge: 7000, ack: false })) { /* said */ }
        else if (q && !isNaN(stars) && stars < 2 && Math.random() < q * 0.7) { const l = lineOf("color.starLow", { s: starWords(stars) }); if (l) say("c", l.t, 1, { maxAge: 5000, lid: l.id, kind: "quip" }); }
        else if (q && !isNaN(stars) && stars >= 6 && Math.random() < q * 0.45) { const l = lineOf("color.starHigh", { s: starWords(stars) }); if (l) say("c", l.t, 1, { maxAge: 5000, lid: l.id, kind: "quip" }); }
        else if (q && sk && Math.random() < q * 0.6) {
          const traits = [sk.pow >= 85 && "light-tower power", sk.con >= 90 && "a bat that finds everything", sk.run >= 90 && "wheels"].filter(Boolean);
          if (traits.length) say("c", `This guy's got ${traits.join(", and ")}. Our guy, Mack.`, 1, { maxAge: 5000 });
        }
        else if (q) atBatTalk(id, g, x);   // the matchup and the situation: Dewey's read, a guest's, a serious word, or a joke that fits
      }
      // a pitch
      if (np > b.pitches) {
        if (b.lastPitch) b.iv.push(now - b.lastPitch); b.lastPitch = now; g.last = now;
        const newHigh = mph > b.fast && b.fast > 0 && mph >= 85; if (mph > b.fast) b.fast = mph; if (mph && (!b.slowest || mph < b.slowest)) b.slowest = mph; b.lastMph = mph;
        b.pending = { at: now, before: b.cnt.slice(), mph, newHigh }; b.pitches = np;
        if (q0 && (np === 100 || np === 150)) { const l = lineOf("color.pitches100", {}); if (l) say("c", l.t.replace("one hundred", np === 150 ? "one fifty" : "one hundred").replace("a hundred", np === 150 ? "a hundred and fifty" : "a hundred"), 1, { maxAge: 6000, lid: l.id }); }
      }
      if (cnt[0] !== b.cnt[0] || cnt[1] !== b.cnt[1]) {
        const p = b.pending, mode = pitchMode(b);
        if (p && mode !== "off") {
          const [b0, s0] = p.before, [b1, s1] = cnt; let line = "", lid = "";
          // the call: no claims about where the pitch was. "In the dirt" and "taken" only when the player said so.
          const o = b.out && now - b.out.at < 4000 ? b.out : null, px = { dirt: !!(o && /dirt/i.test(o.od)), called: !!(o && /called/i.test(o.oc)) };
          const call = (cat, v) => { const l = lineOf(cat, v, px); if (l) { line = l.t; lid = l.id; } };
          if (b1 === b0 + 1 && s1 === s0) { if (b1 === 3 && s1 === 2) call("pbp.ball.full", {}); else if (s1 === 0 && b1 < 3) call(px.dirt && Math.random() < 0.5 ? "pbp.ball.dirt" : "pbp.ball.n", { n: say1(b1) }); else call("pbp.ball.count", { count: capF(countWords(b1, s1)) }); }
          else if (s1 === s0 + 1 && b1 === b0) { if (b1 === 3 && s1 === 2) call("pbp.strike.full", {}); else if (b1 === 0 && s1 < 2) call(px.called && Math.random() < 0.5 ? "pbp.strike.called" : "pbp.strike.n", { n: say1(s1) }); else call("pbp.strike.count", { count: capF(countWords(b1, s1)) }); }
          const key = (b1 === 3 && s1 === 2) || (b1 === 0 && s1 === 2) || (b1 === 3 && s1 === 0);
          const some = mode === "some" && !RQ.length && !speaking && ((b1 === 3 && s1 === 2 && Math.random() < 0.7) || Math.random() < 0.12);
          // a routine ball or strike gives way when Dewey or the guest is mid-thought or waiting to speak (a radio
          // play-by-play man doesn't call every pitch over his partner); the big counts are always called
          const booth = (speaking && speaking.who !== "p" && speaking.who !== "pause") || RQ.some((x) => x.who !== "p" && x.who !== "pause" && !x.seg);
          const yieldTo = mode === "all" && !key && booth && !(b1 === 3 && s1 === 2);
          if (line && !yieldTo && (mode === "all" || (mode === "key" && key) || some)) {
            if (p.newHigh) { line += ` ${p.mph} on the gun. That's the fastest pitch of the day!`; lid = ""; }
            else if (p.mph && Math.random() < 0.14) { line += ` ${say1(p.mph)} on the gun.`; }
            say("p", line, 1, { maxAge: 1800, live: true, lid });
            const q = quipOdds();
            if (q && p.mph && p.mph <= 70 && Math.random() < q * 0.35) { if (!sitJoke(id, "slow", { mph: p.mph })) { const l = lineOf("color.slow", { mph: p.mph }); if (l) say("c", l.t, 1, { maxAge: 3500, lid: l.id, kind: "quip" }); } }
            else if (q && p.mph >= 93 && Math.random() < q * 0.5) { if (!sitJoke(id, "fast", { mph: p.mph })) { const l = lineOf("color.fast", { mph: p.mph }); if (l) say("c", l.t, 1, { maxAge: 3500, lid: l.id, kind: "quip" }); } }
            else if (q && b1 === 3 && s1 === 2 && Math.random() < q * 0.5) { const l = lineOf("color.full", {}); if (l) say("c", l.t, 1, { maxAge: 3000, lid: l.id }); }
          }
        }
        b.pending = null; b.cnt = cnt;
      }
      // contact: a pitch, and the count didn't move. The ball's in play (or fouled off with two strikes).
      if (b.pending && now - b.pending.at > 750) {
        const pmode = pitchMode(b);
        if (pmode === "all" || pmode === "key" || (pmode === "some" && b.pending.before[1] < 2 && !RQ.length && Math.random() < 0.25)) { const l = lineOf("pbp.contact", {}); if (l) say("p", l.t, 2, { maxAge: 1500, cut: true, live: true, lid: l.id }); }
        b.pending = null;
      }
      // the score, as soon as the scoreboard changes
      if (score[0] !== b.score[0] || score[1] !== b.score[1]) {
        b.score = score; b.scoreAt = now; b.scoreSaid = false;
        const lev = trackScore(g, score);   // a lead change, a tie, the first run: the analyst's, once Mack has called the play
        if (lev && (lev.k === "change" || lev.k === "tie")) g.leadChangeAt = now;
        if (lev && q0) setTimeout(() => {
          if (!gameOn() || id !== radioGame()) return;
          // Comedy: a tie or a lead change may get its routine (the man who scored, when the play log named him) instead of the note
          if ((lev.k === "tie" || lev.k === "change") && sitJoke(id, lev.k === "tie" ? "tie" : "leadChange", { player: lev.k === "tie" && g.scorer && now - g.scorer.at < 15000 ? g.scorer.n : "", vars: { team: SIDE(id, lev.side), player: g.scorer ? g.scorer.n : "" } })) return;
          const ln = leadNoteText(id, g, lev); if (ln) analyze(id, g, ln, { maxAge: 12000, ack: 0.15 });
        }, 2500);
        if (q0 && Math.abs(score[0] - score[1]) >= 10 && !b.blowSaid) { b.blowSaid = true; setTimeout(() => { if (!sitJoke(id, "blowout")) { const l = lineOf("game.blowout", {}); if (l) say("c", l.t, 1, { maxAge: 8000, lid: l.id }); } }, 2500); }
      }
      if (b.scoreAt && !b.scoreSaid && now - b.scoreAt > 1500) { b.scoreSaid = true; b.scoreSaidAs = { v: b.score.join("-"), at: now }; say("p", scoreLine(id, b), 2, { maxAge: 12000 }); }
      // the final out
      if (/final/i.test(inn) && !b.final) {
        b.final = true; b.finalAt = Date.now(); organ(2);
        const l = lineOf("pbp.final", { score: scoreLine(id, b, true) });
        say("p", l ? l.t : `And that's the ballgame! Final score: ${scoreLine(id, b, true)}`, 3, { maxAge: 30000, cut: true, lid: l && l.id });
        if (quipOdds()) { const l2 = lineOf("color.final", {}); if (l2) say("c", l2.t, 3, { maxAge: 30000, lid: l2.id }); }
      }
    }, 150);
  }


  // ---- The show: segments for the breaks between half-innings ----
  // Stories (stories.js, from the Home Plate News archive and the old forums, see LORE.md), trivia (trivia.js),
  // Synthia (synthia.js), the BigLeague and the stretch. Each is one conversation: a line plays only after the one
  // before it was heard, so an answer never comes without its question.
  const SEG = { maxAge: 90000, seg: true, step: 0, pri: 2, glue: false, hold: 45000 };
  function storySeg() {
    const st = pickFresh("story", STORIES); if (!st) return;
    talk(st.map(([w, t]) => [w, t]), Object.assign({}, SEG, { kind: "story", id: "story#" + SBXR.hash(st[0][1]), on: () => tvCard({ k: "From the archives", h: "Tales from the Dugout", p: "Mack and Dewey dig into SmallBall history." }, 9000 * st.length) }));
  }
  // 📼 Synthia Small: the original voice of SmallBall Radio (2002), still in the booth and a little off her rocker.
  // Once a game she reads a "season report" from whatever year she thinks it is, and now and then she pipes up mid-game.
  function synthiaSeg() {
    const lines = [["p", pickFresh("synin", SYN.intro)], ["s", pickFresh("synhi", SYN.hello)]];
    const n = Math.random() < 0.5 ? 2 : 3, rep = new Set(); for (let i = 0; i < n; i++) rep.add(pickFresh("synrep", SYN.report)); rep.forEach((t) => lines.push(["s", t]));
    lines.push(["s", pickFresh("synout", SYN.out)]);
    const rx = pick(SYN.react); if (rx) lines.push([rx[0], rx[1]]);
    talk(lines, Object.assign({}, SEG, { kind: "synthia", on: () => tvCard({ k: "SmallBall Radio Classic", h: "📼 Synthia Small", p: "The original voice of SmallBall Radio, since 2002" }, 15000) }));
  }
  function triviaSeg(g) {
    const tq = pickFresh("trivia", TRIVIA); if (!tq) return;
    const [qq, a] = tq, host = g.guestIn && g.guest === "quiz" ? "g" : "p", lines = [];
    const op = lineOf("trivia.open", {}); lines.push(["p", op ? op.t : "It's time for SmallBall Trivia!", { lid: op && op.id }]);
    lines.push([host, qq, host === "g" ? { g: "quiz" } : {}]);
    lines.push(["pause", "🤔 Think about it…", { ms: 6000, on: () => tvCard({ k: "SmallBall Trivia", h: qq, p: "Answer in chat before the booth does.", clock: 6 }, 60000) }]);
    if (Math.random() < 0.6) { const w = lineOf("trivia.wrong", {}); if (w) lines.push(["c", w.t, { lid: w.id }]); }
    lines.push([host, (host === "g" ? "The correct question was... " : "The answer: ") + a, Object.assign(host === "g" ? { g: "quiz" } : {}, { on: () => tvCard({ k: "SmallBall Trivia · Answer", h: a, p: qq }, 12000) })]);
    talk(lines, Object.assign({}, SEG, { kind: "trivia", g: host === "g" ? "quiz" : undefined, on: () => tvCard({ k: "SmallBall Trivia", h: qq, p: "Answer in chat before the booth does." }, 60000) }));
  }
  async function leagueSeg(id) {
    try {
      const s = await getJSON("/season"); const big = (s.big || []).slice().sort((a, b) => a.rank - b.rank).slice(0, 3);
      if (!big.length) return storySeg();
      const nm = (x) => spk(x.name), lines = [];
      let line = `Around the BigLeague. Leading the way, the ${nm(big[0])}, with ${big[0].wins} wins.`;
      if (big[1]) line += ` Then the ${nm(big[1])}${big[2] ? `, and the ${nm(big[2])}` : ""}.`;
      const hidden = tvSpoilClubs();
      lines.push(["p", line]);
      const first = s.pro && (s.pro[1] || s.pro["1"]); const top = Array.isArray(first) && first[0];
      const days = s.season && s.season.closes_at ? Math.ceil((Date.parse(s.season.closes_at) - Date.parse(s.season.server_time || new Date().toISOString())) / 864e5) : 0;
      if (top && top.name) lines.push(["p", `Up in First League, the ${spk(top.name)} sit on top.${days > 0 ? ` ${capF(say1(days))} day${days === 1 ? "" : "s"} left in ${s.season.name || "the season"}.` : ""}`]);
      else if (days > 0) lines.push(["p", `${capF(say1(days))} day${days === 1 ? "" : "s"} left in ${s.season.name || "the season"}.`]);
      const ours = (s.big || []).find((x) => S.meta[id] && (x.team_id === S.meta[id].hid || x.team_id === S.meta[id].aid));
      if (ours) lines.push(["c", `And hey, the ${spk(ours.name)} are on that board too. Number ${ours.rank}. Somebody's been playing.`]);
      else { const l = lineOf("bigq", {}); if (l) lines.push(["c", l.t, { lid: l.id }]); }
      talk(lines, Object.assign({}, SEG, { kind: "league", on: () => tvCard({ k: "Around the BigLeague", h: "The Top Three", list: big.map((x) => `${spk(x.name)}${hidden.has(String(x.team_id)) ? "" : ` · ${x.wins}-${x.losses}`}`) }, 25000) }));
    } catch (_) { storySeg(); }
  }
  function stretchSeg() {
    const l = lineOf("stretch.c", {});
    talk([["p", LD["stretch.open"] || "It's the seventh inning stretch! Everybody up."], ["pause", "🎵 …", { ms: 7000 }], l && ["c", l.t, { lid: l.id }]], Object.assign({}, SEG, { kind: "stretch", on: () => { tvCard({ k: "Seventh inning stretch", h: "Everybody up!", p: "♪ Take Me Out to the Ball Game ♪" }, 16000); setTimeout(() => melody(), 2500); } }));
  }
  // The opening of "Take Me Out to the Ball Game" (1908, public domain) on the booth organ.
  function melody() {
    if (!R.organ || !talking()) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const N = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, G4: 392 };
      const tune = [["C5", 2], ["C6", 1], ["A5", 1], ["G5", 1], ["E5", 1], ["G5", 3], ["D5", 3], ["C5", 2], ["C6", 1], ["A5", 1], ["G5", 1], ["E5", 1], ["G5", 4]];
      let t = AC.currentTime + 0.05; const beat = 0.28;
      for (const [n, d] of tune) {
        for (const [mul, gain] of [[1, 0.11], [2, 0.04], [0.5, 0.05]]) {
          const o = AC.createOscillator(), gn = AC.createGain(); o.type = "sine"; o.frequency.value = N[n] * mul; const len = d * beat;
          gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(gain * VOL(), t + 0.02); gn.gain.setValueAtTime(gain * VOL(), t + len - 0.05); gn.gain.linearRampToValueAtTime(0, t + len);
          o.connect(gn).connect(AC.destination); o.start(t); o.stop(t + len + 0.02);
        }
        t += d * beat;
      }
    } catch (_) {}
  }
  // Which break gets which segment. Everything else gets a one-liner, most of the time.
  function segment(id, g, p, e) {
    const k = (p.half === "top" ? "T" : "B") + p.inn;
    g.segs = g.segs || {};
    if (g.segs[k]) return; g.segs[k] = 1;
    if (k === "B2" || k === "B4" || k === "B8") return storySeg();
    if (k === "B3" || k === "B6") return triviaSeg(g);
    if (k === "T5") { leagueSeg(id); return; }
    if (k === "T7") return stretchSeg();
    if (k === "T6" && R.synthia !== false && Math.random() < 0.8) return synthiaSeg();
    if (R.synthia !== false && Math.random() < 0.07) return say("s", pickFresh("syncam", SYN.cameo), 1, { maxAge: 20000, ev: e, kind: "quip" });
    if (Math.random() < 0.6) sayLore(1, { maxAge: 20000, ev: e });
  }

  // ---- The play log feed: what each play was ----
  // A guest's remark after a play, and, now and then, Mack's or Dewey's answer to it: one exchange, so the answer only
  // plays if the guest was actually heard. A remark in a quiet moment ("any") is a routine on the booth's comedy clock.
  function guestChime(g, cat, force) {
    const G = g.guest && GUESTS[g.guest]; if (!G || !g.guestIn || !R.guests[g.guest]) return false;
    const q = quipOdds(); if (!q || (!force && Math.random() > q * 0.4)) return false;
    const quiet = cat === "any" || !G.lines[cat];
    if (quiet ? !routineOk(true) : !quipOk()) return false;
    const arr = G.lines[cat] || (Math.random() < 0.35 ? G.lines.any : null); if (!arr) return false;
    const t = pickFresh("g" + g.guest + cat, arr.filter((x) => !airedLately(x))); if (!t) return false;
    const lines = [["g", t, { g: g.guest }]];
    if (Math.random() < 0.5) { const rr = pickFresh("roast" + g.guest, G.roast); if (rr) lines.push([rr[0], rr[1]]); }
    return !!talk(lines, { kind: quiet ? "guest" : "quip", pri: 1, maxAge: 5000, step: 2000, g: g.guest, hold: 0 });
  }
  const playOf = (e) => parsePlay(e.t ? (e.hl === "first time" ? "* FIRST: " + e.t.replace(/^FIRST:\s*/i, "") : e.t) : "");
  // The backlog (plays shown before the radio attached) goes into the scorebook without a word.
  function bookBacklog(id, events) { const g = gstate(id); for (const e of events) track(g, e, playOf(e)); }
  // How the ball was hit, from the player's result line ("Squared it up · 312 ft"), for the hit that was just logged.
  const HOW = [[/squared/i, "squared"], [/pulled/i, "pulled"], [/went with/i, "oppo"], [/out in front/i, "early"], [/late on/i, "late"]];
  function hitHow(b, k) {
    const o = b.out; if (!o || Date.now() - o.at > 12000) return {};
    const want = { "1b": /single|base hit/i, "2b": /double/i, "3b": /triple/i, hr: /home|homer/i }[k];
    if (want && o.oc && !want.test(o.oc) && /single|double|triple|home|homer|out|strike|ball|walk/i.test(o.oc)) return {};   // that result line is about something else
    const h = HOW.find(([re]) => re.test(o.od)), ft = +((/(\d{2,3})\s*ft/i.exec(o.od) || [])[1] || 0);
    return { how: h ? h[1] : "", ft };
  }
  function radioFeed(id, events) {
    const g = gstate(id), b = BS[id] || {};
    const plays = events.map((e) => { const p = playOf(e); return [e, p, track(g, e, p)]; });   // the scorebook keeps up even with the radio off
    if (!gameOn() || (!TTS && !kEff()) || id !== radioGame()) return;
    for (const [e, p, r] of plays) {
      PLAY = { call: null };
      try { feedOne(id, g, b, e, p, r); } finally { PLAY = null; }
    }
  }
  function feedOne(id, g, b, e, p, r) {
    {
      g.last = Date.now();
      const t = teams(id, e.h);
      if (g.half !== e.h && p.k !== "end") { g.half = e.h; g.halfRuns = 0; g.on = 0; g.kRun = 0; }
      const q = quipOdds();
      const R2 = { maxAge: 9000, cut: true };
      const call = (cat, v, x) => lineOf(cat, v, x) || { t: "", id: "" };
      // Dewey's reaction (reactions.js): a quip, now and then, if the booth hasn't just had one
      const col = (cat, o, boost = 0, x) => { if (q && quipOk() && Math.random() < Math.min(0.95, q + boost + (mackHeavy() ? 0.12 : 0))) { const l = lineOf("color." + cat, o, x); if (l) say("c", l.t, 1, { maxAge: 5000, ev: e, lid: l.id, kind: "quip" }); } };
      const mack = (cat, o, odds) => { if (R.lean === "fair") return; if (q && Math.random() < odds * (q / 0.36)) { const l = lineOf("needle." + cat, o); if (l) say("p", l.t, 1, { maxAge: 5000, ev: e, lid: l.id }); } };
      const n = p.name ? shortName(g, p.name) : "";
      // Analysis from the scorebook goes to Dewey or the guest, in place of a quip (not on top of one).
      const note = (x) => (x && q && Math.random() < Math.min(0.9, q + 0.4) ? analyze(id, g, x, { ev: e }) : "");
      if (["1b", "2b", "3b", "hr"].includes(p.k)) {
        g.hits[p.name] = (g.hits[p.name] || 0) + 1; g.on++; g.kRun = 0;
        const hx = hitHow(b, p.k), l = call("pbp." + p.k, { n, ft: hx.ft || "" }, hx);
        let s = l.t || `${capF(HITW[p.k])}, ${n}.`;
        g.halfRuns += p.k === "hr" && !p.scored ? 1 : p.scored;
        if (p.k === "hr") g.scorer = { n, at: Date.now() };   // (only a home run says for sure who scored)
        if (p.scored && p.k !== "hr") s += p.scored === 1 ? " A run scores." : ` ${capF(say1(p.scored))} runs score!`;
        if (p.k === "hr" && p.scored > 1) s += p.scored === 4 ? " A grand slam!" : ` That's ${say1(p.scored)} runs!`;
        const big = p.k === "hr" || p.k === "3b" || p.scored >= 2;
        say("p", s, 3, Object.assign({ ev: e, front: true, big, lid: s === l.t ? l.id : "", isCall: true }, R2));
        if (big) organ(p.k === "hr" ? 2 : 1);
        const h = g.hits[p.name];
        if (t.visBat) mack("visHit", {}, 0.22); else mack("homeHit", { team: t.bat }, 0.25);
        if (!note(r && rallyNote(id, g, r))) {
          if (p.k === "hr" && Math.random() < 0.35 && sitJoke(id, "hr")) { /* a routine instead */ }
          else if (h >= 2 && Math.random() < 0.6) col("multi", { n: shortName(g, p.name), h: say1(h) }, 0.3);
          else if (p.scored >= 2 && Math.random() < 0.5) col("score2", {}, 0.3);
          else col(p.k, { n, ft: hx.ft || "" }, p.k === "hr" ? 0.5 : p.k === "3b" ? 0.4 : 0, hx);
          guestChime(g, p.k);
        }
      } else if (p.k === "k" || p.k === "kc") {
        g.kRun++;
        if (!SHOW() || g.kRun >= 2 || Math.random() < 0.55) { const l = call("pbp." + p.k, { n }); if (l.t) say("p", l.t, 2, Object.assign({ ev: e, lid: l.id, isCall: true }, R2)); }
        if (t.visBat) mack("visOut", { n }, 0.25);
        if (!note(r && pitchNote(id, g, r, p))) {
          if (g.kRun >= 3 && Math.random() < 0.5 && sitJoke(id, "kStreak")) { /* a routine instead */ }
          else if (g.kRun >= 2) col("kstreak", { s: say1(g.kRun) }, 0.25); else col(p.k, { n });
          guestChime(g, "k");
        }
      } else if (p.k === "bb" || p.k === "hbp") {
        g.on++; g.kRun = 0; g.halfRuns += p.scored || 0;
        if (!SHOW() || p.scored || Math.random() < 0.45) { const l = call("pbp." + p.k, { n }); if (l.t) say("p", l.t + (p.scored ? " And that forces in a run!" : ""), p.scored ? 3 : 2, Object.assign({ ev: e, front: !!p.scored, lid: p.scored ? "" : l.id, isCall: true }, R2)); }
        if (!note(r && (pitchNote(id, g, r, p) || rallyNote(id, g, r))) && p.k === "bb") { col("bb", {}); guestChime(g, "bb"); }
      } else if (p.k === "out") {
        g.kRun = 0; g.halfRuns += p.scored || 0;
        const ox = { flyOut: p.how === "fly" && p.scored > 0 };
        if (p.scored) { const l = call("pbp.runsOnOut", {}, ox); say("p", l.t || (p.scored === 1 ? "A run scores on the play." : `${capF(say1(p.scored))} runs score on the play.`), 2, Object.assign({ ev: e, lid: l.id, isCall: true }, R2)); }
        else if (!SHOW() || (!RQ.length && Math.random() < 0.25)) { const l = call(pool("pbp." + p.how).length ? "pbp." + p.how : "pbp.out", { p: POS[p.pos] || p.pos, pn: POSN[p.pos] || p.pos, raw: p.raw }); if (l.t) say("p", l.t, 1, { maxAge: 6000, ev: e, lid: l.id, isCall: true }); }
        if (!note(r && pitchNote(id, g, r, p))) { if (pool("color." + p.how).length) col(p.how, {}, -0.2); guestChime(g, "out"); }
      } else if (p.k === "foul") {
        if (!SHOW() && pitchMode(b.iv ? b : { iv: [] }) === "all" && Math.random() < 0.5) { const l = call("pbp.foul", {}); if (l.t) say("p", l.t, 1, { maxAge: 1500, lid: l.id }); }
      } else if (p.k === "runner") {
        const l = call("pbp.runner", { n, what: p.what, base: p.base }); if (l.t) say("p", l.t, 1, { maxAge: 5000, ev: e });
      } else if (p.k === "pickoff") {
        const l = call("pbp.pickoff", { n, base: p.base || "the bag" }); if (l.t) say("p", l.t, 2, Object.assign({ ev: e, lid: l.id, isCall: true }, R2));
      } else if (p.k === "nocount") {
        const l = call("pbp.nocount", {}); if (l.t) say("p", l.t, 2, { maxAge: 8000, ev: e, lid: l.id });
      } else if (p.k === "miscue") {
        g.missAt = Date.now();
        const l = p.f ? call("pbp.error.who", { f: spk(p.f).split(/\s+/).pop() }) : call("pbp.miscue", {});
        say("p", l.t || "And it's mishandled!", 2, Object.assign({ ev: e, lid: l.id, isCall: true }, R2));
        if (!(Math.random() < 0.4 && sitJoke(id, "error"))) col("miscue", {}, 0.3);
      } else if (p.k === "dp") {
        const l = call("pbp.dp", {}); say("p", l.t || "Double play!", 2, Object.assign({ ev: e, big: true, lid: l.id, isCall: true }, R2));
        if (!note(r && pitchNote(id, g, r, p))) { if (!(Math.random() < 0.4 && sitJoke(id, "dp"))) col("dp", {}, 0.3); guestChime(g, "dp"); }
      } else if (p.k === "end") {
        const tm = p.half === "top" ? t.away : t.home, visHalf = p.half === "top";
        const eh = call("pbp.endhalf", { half: p.half, inning: ord(p.inn), nexthalf: p.half === "top" ? "bottom" : "top", nextinning: ord(p.half === "top" ? p.inn : p.inn + 1) });
        let s = eh.t || `That'll do it for the ${p.half} of the ${ord(p.inn)}.`, lid = eh.id;
        const hk = (p.half === "top" ? "T" : "B") + p.inn, already = g.halfSaid && g.halfSaid[hk];
        if (!already && R.updates !== "off" && (R.updates === "half" || p.half === "bottom")) (g.halfSaid || (g.halfSaid = {}))[hk] = Date.now();
        const justSaid = b.score && b.scoreSaidAs && b.scoreSaidAs.v === b.score.join("-") && Date.now() - b.scoreSaidAs.at < 20000;   // Mack gave this score a moment ago
        if (b.score && !already && !justSaid && R.updates !== "off" && (R.updates === "half" || p.half === "bottom")) { const sl = scoreLine(id, b, false, true); s += ` ${p.half === "bottom" ? `After ${say1(p.inn)}, ${sl}` : capF(sl)}`; lid = ""; }
        say("p", s, 3, { maxAge: 15000, ev: e, lid });
        if (b.score) b.scoreSaid = true;
        if (p.inn === 6 && p.half === "bottom" && q && !g.tiredSaid && Math.random() < 0.8) { g.tiredSaid = true; const l = call("game.tired", {}); if (l.t) say("c", l.t, 1, { maxAge: 12000, ev: e, lid: l.id }); }
        const bkh = book(g).lastHalf; if (bkh) bkh.r = g.halfRuns;
        const hn = q ? halfNote(id, g, p.half, p.inn) : null, recap = hn && Math.random() < 0.85 ? analyze(id, g, hn, { ev: e, maxAge: 15000, hand: 0.35, ack: 0.2 }) : "";
        if (recap) { if (g.halfRuns >= 3) g.bigAt = Date.now(); }
        else if (g.halfRuns >= 3) { col("big", { team: tm }, 0.4); g.bigAt = Date.now(); }
        else if (g.on === 0) { if (visHalf && q && R.lean !== "fair" && Math.random() < 0.6) { const l = call("needle.visClean", { team: tm }); if (l.t) say("p", l.t, 1, { maxAge: 6000, ev: e, lid: l.id }); } else col("clean", {}, 0.2); }
        else if (g.halfRuns === 0 && g.on >= 2) col("stranded", {}, 0.2);
        else if (!recap && b.score && !b.score[0] && !b.score[1] && p.inn >= 5 && Math.random() < 0.5) sitJoke(id, "scoreless");
        // the guest walks in after the first half (his hello only after he's introduced; a word back only after the hello)
        if (!g.guestIn && g.guest && q && R.guests[g.guest]) {
          const G = GUESTS[g.guest]; g.guestIn = true;
          const lines = [[G.intro[0], G.intro[1]], ["g", G.hello, { g: g.guest }]];
          if (Math.random() < 0.6) { const rr = pickFresh("roast" + g.guest, G.roast); if (rr) lines.push([rr[0], rr[1], { pri: 1 }]); }
          talk(lines, { kind: "intro", pri: 2, maxAge: 20000, step: 4000, g: g.guest, glue: false, hold: 20000 });
        }
        // between halves is the show: stories, trivia, the BigLeague, the stretch
        const segQ = RQ.some((x) => x.seg);
        if (SHOW() && q) segment(id, g, p, e);
        else if (!recap && q && (g.guestIn || p.inn > 1) && Math.random() < 0.5) sayLore(1, { maxAge: 15000, ev: e });
        // 🌎 around the league, at a break that the show isn't using (never in the middle of a half-inning)
        if (!segQ && !RQ.some((x) => x.seg)) NET.breakDue = { id, p, at: Date.now(), n: (LOG[id] || []).length };
        g.half = ""; g.halfRuns = 0; g.on = 0; g.kRun = 0;
      } else if (p.k === "bigfirst") {
        if (Date.now() - (g.bigAt || 0) > 15000) { col("big", { team: t.bat }, 0.5); g.bigAt = Date.now(); }
      } else if (p.k === "milestone") {
        const l = call("pbp.milestone", { t: String(p.t || "").replace(/^\d+\s+/, "").replace(/\*+/g, "") });
        say("p", p.name && p.what ? `Mark it down, folks: that ${p.what.toLowerCase()} is a first for ${shortName(g, p.name)}!` : l.t, 2, { maxAge: 9000, ev: e });
        col("milestone", {}, 0.4);
      }
      if (p.first && !["milestone", "bigfirst"].includes(p.k) && q && Math.random() < 0.5) { const l = call("color.first", {}); if (l.t) say("c", l.t, 1, { maxAge: 6000, ev: e, lid: l.id }); }
    }
  }

  // ---- Speech: one line at a time, freshest first ----
  // Each line has a shelf life (maxAge). Lines that went stale waiting are skipped; a big play (cut) stops a
  // joke mid-sentence. That's what keeps the call on the pitch instead of drifting behind it.
  const RQ = []; let speaking = null, rT = 0, cutAt = 0;
  // Chrome's speech engine is fragile: speaking right after cancel() can be dropped, an utterance can be
  // garbage-collected mid-line, and a network voice can fail without a word. So: keep a reference to every
  // line, wait a beat after a cancel, nudge the engine with resume(), and if a line never starts, reset the
  // engine and retry it once on a voice that lives on this computer.
  const KEEP = [], BADV = new Set(); let lastErr = "", heard = 0, fails = 0, speechDown = false;
  function say(who, text, pri, o = {}) {
    // Enhanced voices: a stock pitch call with more after it ("Ball one. 92 on the gun.") goes out as the stock call,
    // which is already recorded, plus the rest as its own line, so the call itself never waits.
    if (chbHear() && !o.chShared && !o.test) return null;   // 📻 channel listener: the booth's lines only
    const st = who === "p" && !o.conv && kLive({ who }) ? kStockText(text) : "";
    if (st) { say(who, st, pri, Object.assign({}, o, { cap: text })); return say(who, text.slice(st.length).trim(), pri, { maxAge: o.maxAge, cont: true, test: o.test, chShared: o.chShared }); }
    // a one-liner Dewey, a guest or Synthia said in the last 20 minutes isn't said again (Mack's calls repeat by nature)
    if (who !== "p" && who !== "pause" && !o.seg && !o.bit && !o.test && !o.cont && airedLately(text)) return null;
    // a guest's line remembers which guest says it (each has his own voice)
    const g = who === "g" ? o.g || guestNow() : "";
    text = capF(String(text || "")); if (!text) return null;
    const it = { chShared: !!o.chShared, who, g, text, pri, at: Date.now(), maxAge: o.maxAge || 6000, ev: o.ev, seg: !!o.seg, ms: o.ms || 0, on: o.on, cap: o.cap, cont: !!o.cont, test: !!o.test, news: !!o.news, brk: o.brk, talk: !!o.talk, big: !!o.big, live: !!o.live,
      conv: o.conv, ci: o.ci, lid: o.lid || idOf(text), topic: o.topic, kind: o.kind || (o.conv ? o.conv.kind : "") };
    if (it.lid) PICKED.set(it.lid, Date.now());
    if (o.isCall && PLAY) PLAY.call = it;
    else { const dp = o.dep !== undefined ? o.dep : !o.noDep && !o.live ? PLAY : null; if (dp) it.dep = dp; }
    // Live play-by-play (a pitch, the crack of the bat) goes ahead of analysis still waiting: the call can't wait.
    if (o.live && !o.front) { let i = 0; while (i < RQ.length && !RQ[i].talk && !RQ[i].seg && RQ[i].pri >= pri) i++; RQ.splice(i, 0, it); }
    else if (o.front) { let i = 0; while (i < RQ.length && RQ[i].pri >= pri && !RQ[i].seg) i++; RQ.splice(i, 0, it); } else RQ.push(it);
    while (RQ.length > 12 || RQ.filter((x) => !x.seg).length > 5) {
      // crowded: the least important line goes (a conversation goes as a whole, never half of it)
      let i = RQ.findIndex((x) => x.pri === 0 && !x.seg); if (i < 0) i = RQ.findIndex((x) => x.pri === 1 && !x.seg); if (i < 0) i = RQ.findIndex((x) => !x.seg); if (i < 0) i = RQ.length - 1;
      undelivered(RQ.splice(i, 1)[0], "crowded");
    }
    // a big play clears the jokes waiting in line (no mid-sentence cancel: it can crash ChromeOS speech)...
    // ...and any league news waiting: the game comes first
    if (o.cut) for (let i = RQ.length - 1; i >= 0; i--) if (RQ[i] && RQ[i] !== it && !(RQ[i].brk && RQ[i].brk.on) && ((RQ[i].pri < 2 && !RQ[i].seg) || RQ[i].news)) undelivered(RQ.splice(i, 1)[0], "cut");
    if (!RQ.includes(it)) return null;   // (crowded out at once)
    pump();
    kTick();   // Enhanced voices: fetch or start making the next line while this one plays
    return it;
  }
  const guestNow = () => (GS[radioGame()] || {}).guest || Object.keys(GUESTS).find((x) => R.guests[x]) || "quiz";

  // ---- 🗣️ Conversations: a line that answers another only plays if that one was heard ----
  // talk() queues a scripted exchange as one conversation. Its lines play in order, each only after the one before it
  // actually finished playing (not when it was made or queued). If a line is skipped (too late, crowded out, cut off by
  // a big play, the voice failed), the rest is dropped, so nobody answers something nobody heard. A play between two
  // lines ends a conversation too (a pitch call doesn't). With Enhanced voices a conversation starts only once every
  // line of it is ready to play; until then it waits off the air (never holding up the broadcast), and it's dropped if
  // its moment passes.
  // Developer trace (off unless localStorage "sbx-radio-dev" is "1"): every line heard or skipped, as a
  // "sbx-radio-test-out" event on the page, for tools/radio-booth-test.mjs. Nothing leaves the page.
  const DEVON = (() => { try { return localStorage.getItem("sbx-radio-dev") === "1"; } catch (_) { return false; } })();
  function dev(kind, it, why) {
    if (!DEVON || !it) return;
    try { document.dispatchEvent(new CustomEvent("sbx-radio-test-out", { detail: JSON.stringify({ kind, who: it.who, g: it.g || "", text: it.text || "", lid: it.lid || "", conv: it.conv ? it.conv.id || it.conv.kind : "", cs: it.conv ? it.conv.seq : 0, cn: it.conv ? it.conv.n : 0, ci: it.ci, ck: (it.conv && it.conv.kind) || it.kind || "", pri: it.pri, why: why || "", humor: R.humor, at: Date.now() }) })); } catch (_) {}
  }
  const STATS = { heard: 0, convs: 0, convsDone: 0, convsDropped: 0, skip: {}, held: 0 };
  const HELD = [];
  let CSEQ = 0;
  function convKill(C, why) {
    if (!C || C.dead) return; C.dead = true; C.why = why;
    if (C.started) STATS.convsDropped++;
    for (let i = RQ.length - 1; i >= 0; i--) if (RQ[i].conv === C) RQ.splice(i, 1);
    const h = HELD.indexOf(C); if (h >= 0) HELD.splice(h, 1);
  }
  function undelivered(it, why) {
    if (!it) return; STATS.skip[why] = (STATS.skip[why] || 0) + 1;
    if (it.conv) convKill(it.conv, why);
    dev("skip", it, why);
  }
  function delivered(it) {
    if (!it || it.done) return; it.done = true;
    if (it.who !== "pause") STATS.heard++;
    lastHeard = it;
    heardNow(it.lid);
    const C = it.conv;
    if (C) {
      C.next = it.ci + 1; C.last = it;
      if (it.ci === 0) { C.started = true; heardNow(C.id); if (C.topic) heardNow("topic:" + C.topic); boothRoutine(C); }
      if (C.next >= C.n) { STATS.convsDone++; C.done = true; }
    } else if (it.topic) heardNow("topic:" + it.topic);
    boothBeat(it);
    dev("heard", it);
  }
  // The play being reacted to, while radioFeed handles it: a reaction (Dewey's quip, Mack's needle, a guest's line,
  // a comedy bit about it) only plays if Mack's call of that play was heard. (In The show, where Mack sometimes
  // leaves a play to the picture, there's no call to wait for.)
  let PLAY = null;
  function talk(lines, o = {}) {
    if (PLAY && o.dep === undefined && !o.noDep) o.dep = PLAY;
    lines = (lines || []).filter((l) => l && l[1]);
    if (!lines.length) return null;
    const C = { id: o.id || "", seq: ++CSEQ, n: lines.length, next: 0, dead: false, glue: o.glue !== false, kind: o.kind || "", topic: o.topic, at: Date.now(), lines, o };
    STATS.convs++;
    if (ROUTINE.has(C.kind)) BOOTH.pend = C;
    // optional talk waits until every line can play (and is dropped if its moment passes); a call that matters (pri 2+)
    // goes now, as live lines always have: its follow-ups are dropped if it doesn't make it
    if ((o.pri || 0) < 2 && !convReady(C)) { if (o.hold === 0) { STATS.skip.notReady = (STATS.skip.notReady || 0) + 1; return null; } C.hold = Date.now() + (o.hold || Math.max(8000, o.maxAge || 9000)); STATS.held++; HELD.push(C); kTick(); return C; }
    return convQueue(C) ? C : null;
  }
  function convQueue(C) {
    const o = C.o, step = o.step != null ? o.step : 6000;
    C.at = Date.now();
    for (let i = 0; i < C.lines.length; i++) {
      const [w, t, lo] = C.lines[i];
      const it = say(w, t, lo && lo.pri != null ? lo.pri : o.pri != null ? o.pri : 1, Object.assign({}, o, lo || {}, { conv: C, ci: i, maxAge: (o.maxAge || 9000) + i * step, bit: true, on: i === 0 ? o.on : lo && lo.on }));
      if (!it) { convKill(C, "refused"); return false; }
    }
    return true;
  }
  // Every line of a conversation can play now: saved or made already (Enhanced), or it's on a Standard voice.
  function convReady(C) {
    if (!kEff() || stdOnly || (K.slow && TTS) || !(K.st === "ready" || (warm && K.st === "loading"))) return true;
    return C.lines.every(([w, t, lo]) => { const it = convIt(C, w, t, lo); return !kVoice(it) || K.mem.has(it.kkey) || K.disk.has(it.kkey); });
  }
  function convIt(C, w, t, lo) { const it = { who: w, g: (lo && lo.g) || C.o.g || "", text: capF(String(t)) }; if (w === "g" && !it.g) it.g = guestNow(); if (kVoice(it)) kJob(it); return it; }
  // Held conversations go on the air once they're ready and the booth is free, or are dropped when their moment passes.
  setInterval(() => {
    const now = Date.now();
    for (let i = HELD.length - 1; i >= 0; i--) {
      const C = HELD[i];
      if (C.dead) { HELD.splice(i, 1); continue; }
      if (now > C.hold || !talking()) { HELD.splice(i, 1); C.dead = true; STATS.skip.notReady = (STATS.skip.notReady || 0) + 1; continue; }
      if (!speaking && !RQ.length && convReady(C)) { HELD.splice(i, 1); convQueue(C); }
    }
  }, 300);

  // ---- 🎭 The booth's comedy clock: a baseball broadcast with jokes in it, not the other way round ----
  // One routine at a time (banter, a comedy bit, a guest's aside and its answer): after one, the booth waits 45 to 90
  // seconds (shorter on Active, longer on Occasional) and at least one piece of baseball before the next. Short answers
  // ("Good point.") aren't routines. A one-line joke waits a few seconds after any other.
  const BOOTH = { lastRoutine: 0, cd: 0, ball: 1, lastQuip: 0 };
  const ROUTINE = new Set(["banter", "comedy", "guest", "netbanter", "chat"]);
  function boothRoutine(C) { if (!ROUTINE.has(C.kind)) return; BOOTH.lastRoutine = Date.now(); BOOTH.ball = 0; BOOTH.cd = ({ quiet: 90000, steady: 70000, nonstop: 45000 }[R.air] || 70000) * (0.85 + Math.random() * 0.3); }
  function boothBeat(it) {
    if (it.conv && ROUTINE.has(it.conv.kind)) return;
    if (it.kind === "quip") { BOOTH.lastQuip = Date.now(); return; }
    if (it.who === "p" && !it.bit && !it.news && !it.seg) BOOTH.ball++;   // Mack calling the game
    else if (it.kind === "note" || it.kind === "analysis") BOOTH.ball++;
  }
  // (a routine already queued or waiting to be ready counts too, so two can't be lined up back to back)
  const routinePending = () => !!(BOOTH.pend && !BOOTH.pend.dead && !BOOTH.pend.done && Date.now() - BOOTH.pend.at < 60000);
  const routineOk = (inGame) => !routinePending() && Date.now() - BOOTH.lastRoutine >= BOOTH.cd && (!inGame || BOOTH.ball >= 1) && Date.now() - BOOTH.lastQuip > 8000;
  const quipOk = () => Date.now() - BOOTH.lastQuip > 12000 && Date.now() - BOOTH.lastRoutine > 15000;
  let VO = [];
  function loadVoices() { VO = TTS ? speechSynthesis.getVoices() : []; setTimeout(paintRadio, 0); }
  if (TTS) { loadVoices(); speechSynthesis.addEventListener?.("voiceschanged", loadVoices); }
  function voiceFor(who, localOnly, gk) {   // the Standard voice for Mack ("p"), Dewey ("c") or a guest ("g", gk = which one)
    const en = VO.filter((v) => /^en/i.test(v.lang) && !BADV.has(v.name) && (!localOnly || v.localService)); const want = who === "c" ? R.color : who === "g" ? R.gv[gk] || "" : who === "s" ? R.synthiaVoice : R.pbp;
    const byName = en.find((v) => v.name === want); if (byName) return byName;
    const taken = who === "p" ? [] : who === "c" ? [(voiceFor("p", localOnly) || {}).name] : [(voiceFor("p", localOnly) || {}).name, (voiceFor("c", localOnly) || {}).name];
    if (who === "s") { for (const re of [/Moira|Fiona|Karen|Tessa/i, /UK English Female/i, /Victoria|Samantha|Zira|Hazel|Susan/i, /Female/i]) { const v = en.find((x) => re.test(x.name) && !taken.includes(x.name)); if (v) return v; } }
    const pref = who === "c" ? [/UK English Male/i, /Daniel/i, /Fred/i, /Guy|Ryan|George/i, /Male/i] : who === "g" ? [/UK English Female/i, /Australia|Karen|Moira|Tessa/i, /Samantha|Victoria/i, /Female/i] : [/US English/i, /Alex/i, /Samantha/i, /Aria|Jenny|Mark/i];
    for (const re of pref) { const v = en.find((x) => re.test(x.name) && !taken.includes(x.name)); if (v) return v; }
    return en.find((x) => !taken.includes(x.name)) || en[0] || null;
  }
  const who2name = (w, gk) => (w === "p" ? "Mack" : w === "c" ? "Dewey" : w === "s" ? "Synthia Small" : (GUESTS[gk] || {}).name || "Guest");
  // ⏱️ The beat between lines (1.76): a hair when Mack keeps talking or the play is live, a breath when the mic
  // changes hands, and after a big call a couple of seconds for the crowd (the game comes back up from the duck)
  // before anyone analyses it. The next live call never waits for that.
  let lastEnd = 0, lastIt = null, gapT = 0;
  let lastHeard = null;
  function lineEnded(it) { lastEnd = Date.now(); lastIt = it; }
  function gapFor(nx) {
    if (!lastIt || nx.who === "pause" || lastIt.who === "pause" || nx.cont) return 0;
    const pbp = nx.live || (nx.who === "p" && nx.pri >= 2 && !nx.talk);
    if (pbp) return 120;
    if (nx.gapMs == null) {
      const same = voiceKey(nx) === voiceKey(lastIt);
      nx.gapMs = lastIt.big ? 1600 + Math.random() * 600 : same ? 160 : nx.seg || nx.news ? 300 + Math.random() * 200 : 350 + Math.random() * 300;
    }
    return nx.gapMs;
  }
  function pump() {
    if (speaking || !RQ.length || !talking()) return;
    if (Date.now() - cutAt < 120) { setTimeout(pump, 130); return; }
    while (RQ.length && Date.now() - RQ[0].at > RQ[0].maxAge) undelivered(RQ.shift(), "stale");   // stale lines don't hold up the beat
    if (!RQ.length) return;
    const wait = gapFor(RQ[0]) - (Date.now() - lastEnd);
    if (wait > 15) { clearTimeout(gapT); gapT = setTimeout(pump, wait); return; }
    const it = RQ.shift();
    // a conversation's next line only straight after the line before it was heard (a pitch call may come between)
    if (it.conv && (it.conv.dead || it.ci !== it.conv.next)) { undelivered(it, "order"); return pump(); }
    if (it.conv && it.conv.glue && it.ci > 0 && lastHeard && lastHeard !== it.conv.last && !lastHeard.live) { undelivered(it, "interrupted"); return pump(); }
    if (it.dep && it.dep.call && !it.dep.call.done) { undelivered(it, "noSetup"); return pump(); }   // a reaction to a call nobody heard
    if (it.brk) it.brk.on = true;   // a trip around the league, once it's begun, finishes (it's short) and comes back to the game
    if (it.on && !(kLive(it) && !it.kbad)) { try { it.on(); } catch (_) {} }   // Stream Mode cards go up the moment their line is spoken
    if (it.who === "pause") {           // a beat of silence (trivia thinking time)
      speaking = it; setCap(it.text ? esc(it.text) : "🤔 …"); tvCap("", "");
      setTimeout(() => { if (speaking === it) { speaking = null; delivered(it); pump(); } }, it.ms || 5000); return;
    }
    if (kLive(it) && !it.kbad) return kSpeak(it);    // Enhanced voices (it fires it.on when the line actually starts)
    // Warming up after a page change: lines already saved play in their Enhanced voice straight from storage (no model
    // needed); small talk that isn't saved waits for the engine; the calls that matter go out on the Standard voice.
    if (warm && K.st === "loading" && K.port && kVoice(it) && !it.kbad && !it.test) {
      if (!K.keysAt && Date.now() - warm < 5000) { RQ.unshift(it); setTimeout(pump, 250); return; }
      kJob(it);
      if (K.mem.has(it.kkey) || K.disk.has(it.kkey)) return kSpeak(it);
      if (it.pri < 2) { undelivered(it, "warming"); return pump(); }
    }
    if (speechDown || !TTS) { const nm0 = who2name(it.who, it.g); setCap(`🔇 <b>${esc(nm0)}:</b> ${esc(it.text)}`); tvCap(nm0, it.text); if (it.ev) (it.ev.radio || (it.ev.radio = [])).push(`${nm0}: ${it.text}`); speaking = it; onAir(it, 900 + it.text.length * 45); setTimeout(() => { if (speaking === it) { speaking = null; lineEnded(it); delivered(it); pump(); } }, 900 + it.text.length * 45); return; }
    const synth = speechSynthesis;
    const G = it.who === "g" ? GUESTS[it.g] : null;
    const u = new SpeechSynthesisUtterance(it.text), v = voiceFor(it.who, it.retry, it.g);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = it.who === "c" ? 1.0 : it.who === "s" ? 0.86 : it.who === "g" ? (G ? G.rate : 1) : RQ.length > 2 ? 1.2 : 1.1;   // Mack talks faster when he's behind; Synthia takes her time
    u.pitch = it.who === "c" ? 0.8 : it.who === "s" ? 1.25 : it.who === "g" ? (G ? G.pitch : 1) : 1.05; u.volume = VOL();
    speaking = it; KEEP.push(u); if (KEEP.length > 30) KEEP.shift();
    let started = false;
    // heard: the line started and ended (or ran its full length without an end event, which Chrome sometimes skips)
    const done = (again) => { if (speaking !== it) return; duck(false); speaking = null; clearTimeout(rT); lineEnded(it); if (started) delivered(it); else if (!again) undelivered(it, "voice"); setTimeout(pump, 100); };
    u.onstart = () => { started = true; heard++; lastSpoke = Date.now(); lastErr = ""; fails = 0; if (speaking === it) { duck(true, 3000 + it.text.length * 95, it.big); onAir(it, it.text.length * 65 / (u.rate || 1)); } };
    u.onend = () => { lastSpoke = Date.now(); done(); };
    u.onerror = (e) => { const er = (e && e.error) || "error"; if (er !== "interrupted" && er !== "canceled") { lastErr = er; if (v) BADV.add(v.name); if (++fails >= 4) { speechDown = true; if (it.retry !== 2) { it.retry = 2; RQ.unshift(it); return done(true), paintDiag(); } } else if (!it.retry) { it.retry = 1; RQ.unshift(it); return done(true), paintDiag(); } } done(); paintDiag(); };
    clearTimeout(rT); rT = setTimeout(done, 3000 + it.text.length * 95);   // Chrome sometimes never fires onend
    // a line that hasn't started after 2 seconds: the engine is stuck. Reset it and retry once on a local voice.
    setTimeout(() => {
      if (started || speaking !== it) return;
      if (v) BADV.add(v.name);
      lastErr = lastErr || "no sound from " + (v ? v.name : "the default voice");
      if (++fails >= 4) speechDown = true;
      try { synth.cancel(); } catch (_) {}   // a line that never started: clear the stuck queue once
      speaking = null; clearTimeout(rT); cutAt = Date.now();
      if (!it.retry) { it.retry = 1; it.at = Date.now(); RQ.unshift(it); } else undelivered(it, "voice");
      setTimeout(pump, 150); paintDiag();
    }, 2000);
    try { if (synth.paused) synth.resume(); } catch (_) {}
    synth.speak(u);
    const nmw = who2name(it.who, it.g);
    if (it.ev) (it.ev.radio || (it.ev.radio = [])).push(`${nmw}: ${it.text}`);   // transcripts keep what was actually said
    setCap(`<b>${esc(nmw)}:</b> ${esc(it.text)}`);
    tvCap(nmw, it.text);
  }
  function paintDiag() {
    const H = SH(), el = H && H.querySelector(".rdiag"); if (!el) return;
    if (speechDown) { el.innerHTML = `<b>This computer's text-to-speech isn't working</b> (${esc(lastErr || "no sound")}), so the booth is showing captions only. Every voice failed, so it's not the kit. Fix: restart Chrome (on a Chromebook, restart the Chromebook), then check the voice speaks in your system's text-to-speech settings. Then press Test the booth.`; return; }
    el.textContent = lastErr ? `Speech trouble: ${lastErr}. ${BADV.size ? `Skipping ${[...BADV].join(", ")}; using voices on this computer.` : ""}` : heard ? `Speech OK (${heard} lines heard).` : "";
  }
  function hush() {
    if (speaking && speaking.kT) clearTimeout(speaking.kT);
    const was = speaking; while (RQ.length) undelivered(RQ.shift(), "hush"); speaking = null; if (was) undelivered(was, "hush");
    for (const C of HELD.splice(0)) C.dead = true;
    clearTimeout(rT); cutAt = Date.now(); try { speechSynthesis.cancel(); } catch (_) {}
    duck(false);
    if (K.src) { try { K.src.onended = null; K.src.stop(); } catch (_) {} K.src = null; }   // Enhanced voices: stop the line mid-word
  }

  // A short original organ sting for the big moments.
  let AC = null;
  function organ(level) {
    if (!R.organ || !talking()) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const notes = level >= 2 ? [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5] : [392, 523.25, 659.25, 783.99];
      const t0 = AC.currentTime + 0.02, step = 0.14;
      notes.forEach((f, i) => {
        for (const [mul, gain] of [[1, 0.12], [2, 0.05], [0.5, 0.06]]) {
          const o = AC.createOscillator(), gn = AC.createGain(); o.type = "sine"; o.frequency.value = f * mul;
          const s = t0 + i * step, len = i === notes.length - 1 ? 0.5 : step * 0.9;
          gn.gain.setValueAtTime(0, s); gn.gain.linearRampToValueAtTime(gain * VOL(), s + 0.02); gn.gain.setValueAtTime(gain * VOL(), s + len - 0.04); gn.gain.linearRampToValueAtTime(0, s + len);
          o.connect(gn).connect(AC.destination); o.start(s); o.stop(s + len + 0.02);
        }
      });
    } catch (_) {}
  }

  // ---------- 🧠 Enhanced voices (Kokoro; optional, Standard is the browser's own speech) ----------
  // A neural voice for each member of the booth, made on this computer by Kokoro-82M (Apache-2.0). The kit ships
  // the code (kokoro/); the model and voice files download once, from Hugging Face, during the one-time setup, and
  // stay in the browser. Nothing about the game ever leaves the computer.
  // Enhanced voices run on a graphics card the browser can compute on (WebGPU; built-in graphics count), or else, in
  // Chrome, Edge and Brave, on the processor with four WebAssembly threads (the same fp32 model, so the downloads and
  // saved clips are shared). The hardware is picked by itself and checked before anything is downloaded; Enhanced
  // can't be picked without one or the other. Firefox extensions get a single processor thread, far too slow, so
  // there it's the graphics card or nothing. Every line's speed is watched, and the radio goes back to the Standard
  // voices on its own if this computer can't keep up.
  // The engine (kokoro/engine.html, a hidden frame at the extension's own origin, with the model in a worker) is
  // only loaded while it's needed: setup, the radio on the air, or the booth test. Setup pre-records the fixed
  // commentary (pitch calls, fielding calls, color, banter, lore, stories, trivia, the guests) in each character's
  // voice, so most of a broadcast plays from saved clips; lines with live game details are made on the spot.
  // Each line keeps its shelf life: a line is only made if it can be ready in time, and a late line is skipped.
  // A character with no Enhanced voice, or any line while the engine isn't ready, uses the Standard voices.
  const XAPI = (() => { try { const b = globalThis.browser; if (b && b.runtime && b.runtime.getURL) return b; const c = globalThis.chrome; if (c && c.runtime && c.runtime.getURL && c.runtime.id) return c; } catch (_) {} return null; })();
  const K_OK = !!XAPI && typeof MessageChannel !== "undefined" && typeof WebAssembly !== "undefined" && !!(window.AudioContext || window.webkitAudioContext);
  // Kokoro v1.0's English voices (US "a", UK "b"), best-rated first.
  const KALL = [["am_michael", "Michael (US man)"], ["am_fenrir", "Fenrir (US man)"], ["am_puck", "Puck (US man)"], ["am_echo", "Echo (US man)"], ["am_eric", "Eric (US man)"], ["am_liam", "Liam (US man)"], ["am_onyx", "Onyx (US man)"], ["am_adam", "Adam (US man)"], ["am_santa", "Santa (US man)"],
    ["bm_george", "George (UK man)"], ["bm_fable", "Fable (UK man)"], ["bm_lewis", "Lewis (UK man)"], ["bm_daniel", "Daniel (UK man)"],
    ["af_heart", "Heart (US woman)"], ["af_bella", "Bella (US woman)"], ["af_nicole", "Nicole (US woman)"], ["af_aoede", "Aoede (US woman)"], ["af_kore", "Kore (US woman)"], ["af_sarah", "Sarah (US woman)"], ["af_nova", "Nova (US woman)"], ["af_sky", "Sky (US woman)"], ["af_alloy", "Alloy (US woman)"], ["af_jessica", "Jessica (US woman)"], ["af_river", "River (US woman)"],
    ["bf_emma", "Emma (UK woman)"], ["bf_isabella", "Isabella (UK woman)"], ["bf_alice", "Alice (UK woman)"], ["bf_lily", "Lily (UK woman)"]];
  const KCHAR = [["p", "Mack Ramsey"], ["c", "Dewey Seeds"], ["s", "Synthia Small"], ["quiz", "Chet Lambert"], ["qb", "Brock Callahan"], ["obvious", "Gary Plainfield"]];
  const K = { st: "off", want: false, op: "", frame: null, port: null, dev: "", dtype: "", phase: "", loaded: 0, total: 0, err: "", note: "", busy: null, seq: 0, mem: new Map(), memBytes: 0, gens: [], fails: 0, rtf: 1, slow: false, late: 0, made: 0, hits: 0, disk: new Set(), getting: new Set(), fixed: new Set(), pre: null, src: null, usage: null, helloT: 0, after: null, vT: 0, hi: false, pT: 0, perr: "" };
  const UA = navigator.userAgent;
  const kGpu = () => (R.kgpu && R.kgpu.ua === UA && "device" in R.kgpu ? R.kgpu : null);   // (a check from before the processor option is run again)              // the last hardware check (graphics card, else processor), in this browser version
  const kWant = () => (kGpu() && kGpu().skipGpu ? "wasm" : "");                 // this graphics card garbled the voices: straight to the processor
  const kOnCpu = () => (K.dev || (kGpu() && kGpu().device)) === "wasm";
  const kWhere = () => (kOnCpu() ? "the processor" : "the graphics card");
  const kAvail = () => K_OK && !(kGpu() && !kGpu().ok);                          // Enhanced can be picked (not known to be unable)
  const kEff = () => kAvail() && R.engine === "enhanced";                        // Enhanced is picked and can run here
  const kSetUp = () => !!(R.ksetup && R.ksetup.done);
  const kChar = (it) => (it.who === "p" || it.who === "c" || it.who === "s" ? it.who : it.who === "g" ? it.g || "quiz" : "");
  let warm = 0;          // when the radio came back on by itself after a page change: saved Enhanced lines play while the engine loads
  let stdOnly = false;   // "Start with Standard voices": this broadcast (or test) skips Enhanced; the setting stays
  const kVoice = (it) => { const ch = kChar(it); return ch && kEff() && !stdOnly ? R.ev[ch] || "" : ""; };   // "" = this character uses Standard
  const kLive = (it) => K.st === "ready" && !(K.slow && TTS) && !!kVoice(it);
  const kKey = (v, sp, text) => `fp32|${v}|${sp}|${text}`;   // model, voice, speed, words: a clip is only reused for exactly that
  function kJob(it) {
    const v = kVoice(it), sp = KSP[kChar(it)] || 1;
    if (it.kkey && it.kv === v) return it;
    it.kv = v; it.ksp = sp; it.kkey = kKey(v, sp, it.text); return it;
  }
  const kEst = (text) => K.rtf * (800 + 68 * text.length);              // how long a line takes to make here: speed (learned as it goes) × how long it runs
  function kAC() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume().catch(() => {}); return AC; } catch (_) { return null; } }
  function kMemGet(k) { const c = K.mem.get(k); if (c) { K.mem.delete(k); K.mem.set(k, c); } return c; }
  function kMemPut(k, c) {
    if (K.mem.has(k)) return; K.mem.set(k, c); K.memBytes += c.pcm.byteLength;
    while (K.memBytes > 24e6 && K.mem.size > 1) { const [k0, c0] = K.mem.entries().next().value; K.mem.delete(k0); K.memBytes -= c0.pcm.byteLength; }   // ~4 minutes of speech in memory
  }

  // ---- The fixed commentary: every line the booth can say that has no live game details in it ----
  // Built from the dialogue library, in tiers, most needed first:
  //   0 the calls that can't wait (ball, strike, contact, foul) and the booth test
  //   1 the rest of the play-by-play, the reactions and the short answers
  //   2 banter, comedy, analysis, the guests, the network, the ballpark
  //   3 lore, stories, trivia and Synthia
  // A line in a library file can set its own tier (tier: 0–3).
  const TIER = (cat) => (/^pbp\.(contact|ball|strike|foul)/.test(cat) ? 0 : /^(pbp|color|needle|resp|respC|game|stretch|bigq)\b/.test(cat) ? 1 : /^(lore|stories|trivia|synthia)\b/.test(cat) ? 3 : 2);
  // Commentary storage (Radio settings): how much of that is kept on this computer for good. Everything else is still
  // said; it's made when it's needed and kept only for a while. (Estimates: see kEstBytes.)
  const CSTORE = {
    standard: { tier: 1, label: "Standard", what: "the play-by-play, the calls and the booth's quick reactions" },
    expanded: { tier: 2, label: "Expanded", what: "plus banter, comedy, analysis, the network and your guests" },
    extensive: { tier: 3, label: "Extensive", what: "plus the lore, the stories, trivia and Synthia" },
    complete: { tier: 3, all: true, label: "Complete", what: "everything, including guests you've switched off and lore in both voices" },
  };
  const cstore = () => (CSTORE[R.cstore] ? R.cstore : "expanded");
  // The ways a template with only these blanks can be filled in ahead of time (anything else is live: names, numbers)
  const EXPAND = {
    n: (cat) => (/^pbp\.ball/.test(cat) ? ["one", "two"] : /^pbp\.strike/.test(cat) ? ["one", "two"] : null),
    count: (cat) => { if (!/^pbp\.(ball|strike)/.test(cat)) return null; const o = []; for (let b = 0; b <= 3; b++) for (let s = 0; s <= 2; s++) if (!(b === 3 && s === 2) && (b || s)) o.push(capF(countWords(b, s))); return o; },
  };
  function expand(t, cat) {
    const ph = [...new Set([...t.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))];
    if (!ph.length) return [t];
    if (ph.every((x) => x === "p" || x === "pn")) return Object.keys(POS).map((pos) => fill(t, { p: POS[pos], pn: POSN[pos] }));   // fielding calls, every position
    if (ph.length === 1 && EXPAND[ph[0]]) { const v = EXPAND[ph[0]](cat); if (v) return v.map((x) => fill(t, { [ph[0]]: x })); }
    return [];
  }
  function kStockTexts() {   // the tier-0 pitch calls in Mack's voice, which can't wait to be made
    if (K.stockTx) return K.stockTx;
    const a = [];
    for (const [cat, arr] of Object.entries(LIB.pools)) if (/^pbp\.(contact|ball|strike)/.test(cat)) for (const e of arr) for (const t of expand(e.t, cat)) if (!a.includes(t)) a.push(t);
    K.stockLong = a.slice().sort((x, y) => y.length - x.length);
    return (K.stockTx = a);
  }
  function kStockText(text) {   // the stock call a line starts with ("Ball one." in "Ball one. 92 on the gun."), if it's saved
    if (!R.ev.p) return "";
    kStockTexts();
    const s = K.stockLong.find((x) => text.length > x.length && text.startsWith(x + " "));
    if (!s) return "";
    const k = kKey(R.ev.p, KSP.p, s);
    return K.mem.has(k) || K.disk.has(k) ? s : "";
  }
  // [character, words, tier] for every fixed line, most needed first. all: the guests who are switched off too, and
  // lore in both voices (Complete storage).
  function kLines(all) {
    const ck = (all ? 1 : 0) + JSON.stringify(R.guests);
    if (K.lc && K.lc.k === ck) return K.lc.v;
    const out = [], add = (ch, t, tier) => { if (t && !/[{}]/.test(t)) out.push([ch, capF(t), tier]); };   // (say() capitalises too)
    const on = (gk) => all || R.guests[gk];
    const guestsFor = (w) => (w === "g" ? Object.keys(GUESTS).filter(on) : [w]);
    kStockTexts().forEach((t) => add("p", t, 0));
    TEST_LINES.forEach(([ch, t]) => add(ch, t, 0));
    for (const [cat, arr] of Object.entries(LIB.pools)) for (const e of arr) {
      const tier = e.tier != null ? e.tier : TIER(cat), w = whoOf(e);
      if (GUESTS[w] && !on(w)) continue;
      for (const t of expand(e.t, cat)) for (const ch of guestsFor(w)) add(ch, t, tier);
    }
    for (const [cat, arr] of Object.entries(LIB.convs)) for (const c of arr) {
      const tier = c.tier != null ? c.tier : TIER(cat);
      for (const l of c.lines) for (const a of l.alts) for (const t of expand(a, cat)) for (const ch of guestsFor(l.w)) if (!GUESTS[ch] || on(ch)) add(ch, t, tier);
    }
    for (const [w, a] of Object.entries(LD.handoff || {})) if (w === "c" || on(w)) [].concat(a).forEach((t) => add("p", t, 1));   // Mack's handoffs and thanks
    for (const [w, t] of Object.values(LD["resp.comeback"] || {})) add(w, t, 1);
    add("p", LD["stretch.open"], 1); add("c", LD.backOnAir, 1);
    Object.values(PARKS).forEach((a) => [].concat(a).forEach((t) => add("c", t, 2)));
    for (const [gk, G] of Object.entries(GUESTS)) {
      if (!on(gk)) continue;
      add(G.intro[0], G.intro[1], 2); add(gk, G.hello, 2);
      Object.values(G.lines).forEach((a) => a.forEach((t) => add(gk, t, 2)));
      (G.know || []).forEach((k) => add(gk, k.t, 2));
      G.roast.forEach(([w, t]) => add(w, t, 2));
    }
    netFixed().forEach(([w, t]) => add(w, t, 2));   // 🌎 the network's station breaks, transitions and reactions
    TRIVIA.forEach(([q, a]) => { add("p", q, 3); add("p", "The answer: " + a, 3); if (on("quiz")) { add("quiz", q, 3); add("quiz", "The correct question was... " + a, 3); } });
    STORIES.forEach((st) => st.forEach(([w, t]) => add(w, t, 3)));
    LORE.forEach((t) => { if (all) { add("c", t, 3); add("p", t, 3); } else add(/\bMack\b/.test(t) ? "c" : /\bDewey\b/.test(t) ? "p" : "c", t, 3); });   // lore comes from either of them
    SYN.intro.forEach((t) => add("p", t, 3)); [...SYN.hello, ...SYN.report, ...SYN.out, ...SYN.cameo].forEach((t) => add("s", t, 3)); SYN.react.forEach(([w, t]) => add(w, t, 3));   // 📼 Synthia Small
    out.sort((a, b) => a[2] - b[2]);   // (stable: the order above within a tier)
    K.lc = { k: ck, v: out };
    return out;
  }
  // Saved size of a line, estimated: speech runs about 0.8 s + 68 ms a character; Opus at 32 kbps is about 3.6 KB a
  // second (measured on Kokoro speech), deflated 16-bit PCM 35 KB (24 kHz). Measured numbers replace these once clips exist (K.usage).
  const kEstSec = (text) => 0.8 + 0.068 * text.length;
  const kRate = () => (K.usage && K.usage.rate > 0 ? K.usage.rate : K.usage && K.usage.opus === false ? 35500 : 3700);
  // The lines to keep for a storage level in the current voices (characters without one are skipped), one per clip.
  function kJobsFor(level) {
    const L = CSTORE[level] || CSTORE.expanded, seen = new Set(), jobs = [];
    for (const [ch, text, tier] of kLines(!!L.all)) {
      if (tier > L.tier) continue;
      const v = R.ev[ch]; if (!v) continue;
      const sp = KSP[ch] || 1, key = kKey(v, sp, text);
      if (seen.has(key)) continue; seen.add(key);
      jobs.push({ key, text, v, sp, tier });
    }
    return jobs;
  }
  function kEstimate(level) {   // { lines, sec, bytes } for a storage level, in the current voices
    const jobs = kJobsFor(level); let sec = 0; for (const j of jobs) sec += kEstSec(j.text);
    return { lines: jobs.length, sec, bytes: sec * kRate() };
  }
  // Each level's estimate, for the settings (the current voices; saved clips' real size replaces the guess once known)
  function kEstText() {
    if (!kSetUp() && !K.usage) return "";
    const rows = Object.entries(CSTORE).map(([k, L]) => { const e = kEstimate(k); return `${L.label} ${e.lines.toLocaleString()} lines, about ${mb(e.bytes)}`; });
    return `Estimated for your voices: ${rows.join(" · ")}${K.usage && K.usage.rate > 0 ? "" : " (estimates until clips are saved)"}.`;
  }
  // The storage level changed: pin the new set (a smaller level gives the rest back as ordinary clips, which make way
  // first; a bigger one is filled in while the radio's on and the booth is quiet). Needs the engine frame, not the model.
  function kStoreChanged() {
    if (!kEff() || !kSetUp()) return;
    if (K.port) return kPreCheck();
    K.op = "store"; K.after = () => kPreCheck(); kFrame();
  }
  function kFixedJobs() {
    const jobs = kJobsFor(cstore());
    K.fixed = new Set(jobs.map((j) => j.key));
    return jobs;
  }

  // ---- The engine frame ----
  function kSend(m, tr) { try { K.port && K.port.postMessage(m, tr || []); } catch (_) {} }
  const kCastVoices = () => [...new Set(KCHAR.map(([ch]) => R.ev[ch]).filter(Boolean))].concat(Object.values(R.ev).some(Boolean) ? [] : [KV.p]);
  function kFrame() {   // open the engine frame (no model yet: that's "init")
    if (K.frame) return;
    let url; try { url = XAPI.runtime.getURL("kokoro/engine.html"); } catch (_) { kFail("the extension was reloaded; refresh the page"); return; }
    const f = document.createElement("iframe");
    f.src = url; f.setAttribute("aria-hidden", "true"); f.tabIndex = -1; f.title = "SmallBall Radio voice engine";
    f.style.cssText = "display:none!important";
    K.frame = f; K.hi = false;
    f.addEventListener("load", () => {
      if (K.frame !== f) return;
      const ch = new MessageChannel(); K.port = ch.port1;
      ch.port1.onmessage = (e) => kMsg(e.data || {});
      try { f.contentWindow.postMessage({ t: "sbx-kokoro-hello" }, new URL(url).origin, [ch.port2]); } catch (e) { kFail("couldn't reach the voice engine (" + e.message + ")"); }
    });
    clearTimeout(K.helloT);
    K.helloT = setTimeout(() => { if (K.frame === f && !K.hi) kFail("the voice engine didn't open"); }, 30000);   // (it loaded and never said hello counts too)
    (document.body || document.documentElement).appendChild(f);
  }
  // Load the model (after checking the graphics card, if this browser hasn't been checked yet).
  function kStart() {
    if (!kEff()) return;
    if (K.st === "ready" || (K.st === "loading" && K.want)) return;
    K.want = true; K.st = "loading"; K.phase = "start"; K.err = ""; K.perr = ""; K.act = Date.now(); K.t0 = Date.now();
    if (K.hi) kBoot(); else kFrame();
    kPaint(); paintStage();
  }
  function kBoot() {
    if (!(kGpu() && kGpu().ok)) { K.phase = "probe"; kProbeSend(); }
    else kSend({ t: "init", voices: kCastVoices(), want: kWant(), checked: kChecked() });
    kPaint();
  }
  // Voices already checked on this graphics card in this browser (a card that garbles a voice garbles it every time)
  const kChecked = () => { const g = kGpu(); return g && g.ok && g.device === "webgpu" && Array.isArray(g.checked) ? g.checked : []; };
  function kProbe() { if (!K_OK || K.op) return; K.op = "probe"; if (K.hi) kProbeSend(); else kFrame(); }
  // The hardware check has a time limit, so the settings never say "Checking…" for good. (The engine gives up on a graphics
  // card that doesn't answer after 20 seconds and tries the processor, so this one is for a check that never answers at all.)
  const K_CHECK_S = 45;
  function kProbeSend() {
    clearTimeout(K.pT); kSend({ t: "probe", want: kWant() });
    K.pT = setTimeout(() => { if (K.op === "probe" || (K.want && K.phase === "probe")) kFail(`the hardware check didn't answer within ${K_CHECK_S} seconds`); }, K_CHECK_S * 1000);
  }
  function kStop() {   // unload the engine and free its memory (the downloads and saved clips stay)
    clearTimeout(K.helloT); clearTimeout(K.pT);
    if (K.src) { try { K.src.onended = null; K.src.stop(); } catch (_) {} K.src = null; duck(false); }
    if (speaking && speaking.kw) { const w0 = speaking; clearTimeout(w0.kT); speaking = null; undelivered(w0, "engine"); setTimeout(pump, 50); }   // free the line it was on, so the booth carries on
    kSend({ t: "bye" });   // unloaded on purpose: the voice host lets the engine go too (a page load doesn't say bye)
    { const pt = K.port, fr = K.frame; if (pt) pt.onmessage = null; setTimeout(() => { try { pt && pt.close(); } catch (_) {} if (fr) fr.remove(); }, 300); }   // (a moment for the bye to arrive)
    Object.assign(K, { frame: null, port: null, hi: false, st: K.st === "failed" ? "failed" : "off", want: false, op: "", busy: null, phase: "", after: null, pre: null, mem: new Map(), memBytes: 0, kept: false, keysAt: 0, t0: 0 });
    warm = 0;
    K.getting.clear();
    kPaint(); paintStage();
  }
  function kFail(why, gpu) {
    if (gpu) { R.kgpu = { ok: false, why, device: "", ua: UA, at: Date.now() }; rsave(); }
    K.st = "failed"; K.err = why; K.busy = null; K.want = false; K.pre = null; K.op = ""; warm = 0;
    if (!kGpu()) K.perr = why;   // the hardware check itself never finished: the settings say why, with Check again
    if (speaking && speaking.kw) { const w0 = speaking; clearTimeout(w0.kT); speaking = null; undelivered(w0, "engine"); setTimeout(pump, 50); }
    if (K.frame) kStop();   // close the engine, so trying again opens a new one
    if (prep) prepDone();   // go on the air (or run the test) with the Standard voices
    paintRadio(); paintDiag();
  }
  // Is the engine needed right now? If not, the housekeeping below unloads it.
  const testActive = () => Date.now() - testing < 120000 && (RQ.some((x) => x.test) || !!(speaking && speaking.test));
  // Keep station ready (off to start): once the radio has used the engine on this page, keep it loaded while the radio is
  // off, so turning it back on is instant. It still goes after 15 minutes in a background tab, to give the GPU back.
  let hidAt = 0; document.addEventListener("visibilitychange", () => { hidAt = document.hidden ? Date.now() : 0; });
  const kKeep = () => !!R.keep && !!K.kept && !(hidAt && Date.now() - hidAt > 15 * 60000);
  // Chrome, Edge and Brave keep a loaded engine in the kit's voice host (an offscreen document) between page loads:
  // 3 minutes, or 15 with Keep station ready. Firefox has no offscreen documents, so there each page starts its own.
  const HOSTED = !/Firefox\//.test(navigator.userAgent);
  const kGrace = () => (R.keep ? 15 : 3) * 60000;
  const kNeed = () => kEff() && K.st !== "failed" && ((!stdOnly && (R.on || !!prep || testActive() || kKeep())) || !!(K.pre && K.pre.explicit));
  function kHouse() {
    // never leave the radio stuck getting ready: if the engine stopped loading, or went quiet for two minutes, go on with Standard
    if (prep && K.st !== "loading") prepDone();
    else if (prep && Date.now() - (K.act || 0) > 120000) kFail("the voices took too long to start");
    if (K.frame && !K.op && !K.after && !kNeed()) kStop();
  }
  setInterval(kHouse, 1000);

  // ---- Pre-recording: during setup, and whenever the voices change ----
  function kPreStart(kind) {
    if (!kEff()) return;
    K.pre = { kind, explicit: true, jobs: null, i: 0, made: 0, total: 0, have: 0, genMs: 0, n: 0 };
    if (K.st === "ready") kPreCheck(); else kStart();
    kPaint();
  }
  function kPreCheck() {   // which pre-recorded lines are missing for the current voices? (asks the engine's clip store)
    const jobs = kFixedJobs();
    K.preWant = jobs;
    kSend({ t: "has", id: "pre", keys: jobs.map((j) => j.key) });
  }
  // The space the chosen storage level may take for good: its estimate with room to spare (the estimate is rough
  // until clips exist), never under 8 MB. Past it, clips are still made and kept for a while, just not for good.
  const kLimit = (jobs) => { let sec = 0; for (const j of jobs) sec += kEstSec(j.text); return Math.max(8e6, Math.round(sec * kRate() * 1.6)); };
  function kPreHave(have) {
    const jobs = K.preWant || []; K.preWant = null;
    have.forEach((k) => K.disk.add(k));
    kSend({ t: "pin", keys: jobs.map((j) => j.key), limit: kLimit(jobs) });   // these stay; live lines can't push them out
    const miss = jobs.filter((j) => !K.disk.has(j.key));
    if (!miss.length) { if (K.pre || !kSetUp()) kPreDone(); return; }
    // missing lines, most needed first (the tiers): during setup or after a voice change, make them now; otherwise (a
    // bigger storage level, a library update, the browser cleared some storage) fill them in while the booth is quiet
    if (!K.pre) K.pre = { kind: kSetUp() ? "update" : "setup", explicit: false, i: 0, made: 0, genMs: 0, n: 0 };
    Object.assign(K.pre, { jobs: miss, i: 0, n: 0, total: miss.length, have: jobs.length - miss.length, ess: miss.filter((j) => j.tier === 0).length });
    kPaint(); kTick();
  }
  // Setup is usable as soon as the essentials (the calls that can't wait, and the booth test) are saved: the rest of
  // the commentary carries on being prepared, here while setup runs, then whenever the radio is on and the booth is quiet.
  function kEssentialsDone() {
    if (kSetUp()) return;
    R.ksetup = { done: true, at: Date.now(), tiers: 1 }; rsave();
    K.note = "Enhanced voices are ready to use. The rest of the commentary keeps being prepared in the background (here while setup runs, and later while the radio is on); anything not prepared yet is made as it's needed.";
    paintRadio();
  }
  function kPreDone() {
    const p = K.pre; K.pre = null;
    try { localStorage.removeItem("sbx-radio-kprep"); } catch (_) {}
    const first = !kSetUp() || (p && p.kind === "setup");
    if (!kSetUp()) { R.ksetup = { done: true, at: Date.now(), tiers: 1 }; rsave(); }
    if (p && p.total) K.note = first ? `Setup is done: ${p.total + p.have} lines are prepared (${CSTORE[cstore()].label} storage). Enhanced voices start by themselves when the radio goes on or you test the booth.` : `${p.explicit ? "The new voice is ready" : "Commentary prepared"}: ${p.total} lines${p.have ? `, ${p.have} reused` : ""}.`;
    else if (first) K.note = "Setup is done. Enhanced voices start by themselves when the radio goes on or you test the booth.";
    else if (p && p.explicit) K.note = "The new voice is ready: its commentary was already prepared, so it was reused.";
    kSend({ t: "usage" });
    paintRadio();
  }
  // A voice or guest changed: pre-record what's missing for the new voices, a moment after the last change.
  function kVoicesChanged() {
    clearTimeout(K.vT);
    K.vPend = kEff() && (kSetUp() || !!K.pre); kPaint();
    K.vT = setTimeout(() => {
      K.vPend = false;
      if (!kEff() || (!kSetUp() && !K.pre)) return kPaint();
      if (K.st === "ready") { K.pre = K.pre || { kind: kSetUp() ? "update" : "setup", explicit: true, i: 0, made: 0, genMs: 0, n: 0 }; K.pre.explicit = true; K.pre.jobs = null; kPreCheck(); }
      else kPreStart(kSetUp() ? "update" : "setup");
    }, 2500);
  }

  function kMsg(m) {
    K.act = Date.now();   // the engine is alive
    if (m.t === "hello") {
      clearTimeout(K.helloT); K.hi = true;
      kSend({ t: "grace", ms: kGrace() });
      kSend({ t: "keys" }); kSend({ t: "usage" });   // every clip this browser has saved, so saved lines are never remade or skipped
      if (K.want) kBoot(); else if (K.op === "probe") kProbeSend();
      if (K.after) { const a = K.after; K.after = null; a(); }
    }
    else if (m.t === "probe") {
      clearTimeout(K.pT); K.perr = "";
      const skip = !!(kGpu() && kGpu().skipGpu && m.device === "wasm");
      R.kgpu = { ok: !!m.ok, why: m.why || m.gpuWhy || "", gpu: m.gpu || "", device: m.device || "", cpu: m.cpu || "", skipGpu: skip, ua: UA, at: Date.now() }; rsave();
      if (K.op === "probe") K.op = "";
      if (K.want && K.st === "loading" && K.phase === "probe") { if (m.ok) { K.phase = "start"; kSend({ t: "init", voices: kCastVoices(), want: kWant(), checked: kChecked() }); } else return kFail(m.why, true); }
      paintRadio();
    }
    else if (m.t === "progress") { K.phase = m.phase; if (m.phase === "download") { K.loaded = m.loaded; K.total = m.total; } kPaint(); }
    else if (m.t === "note") { K.note = m.text; kPaint(); }
    else if (m.t === "keys") { (m.keys || []).forEach((k) => K.disk.add(k)); K.keysAt = Date.now(); kTick(); }
    else if (m.t === "ready") {
      K.st = "ready"; K.dev = m.device; K.dtype = m.dtype; K.threads = m.threads || 0; K.phase = ""; K.err = ""; warm = 0;
      if (kGpu() && m.device && kGpu().device !== m.device) { R.kgpu.device = m.device; rsave(); }
      if (kGpu() && Array.isArray(m.verified) && m.verified.length) { R.kgpu.checked = m.verified.slice(0, 40); rsave(); }
      if (m.ms) { K.start = { ms: m.ms, phases: m.phases || {}, at: Date.now(), pageMs: K.t0 ? Date.now() - K.t0 : 0 }; try { localStorage.setItem("sbx-radio-kstart", JSON.stringify(K.start)); } catch (_) {} }
      if (R.on || prep === "radio") K.kept = true;   // Keep station ready holds on to an engine the radio has used
      if (m.rtf > 0) K.rtf = m.rtf;   // the warm-up line is the first measure of speed
      kPreCheck(); kSend({ t: "usage" });
      if (prep) prepDone();
      kPaint(); paintDiag(); kTick();
    }
    else if (m.t === "error") {
      // a graphics card that garbles the voices: the processor can take over where it qualifies (a fresh engine, since
      // ONNX Runtime's thread count is fixed once it starts)
      if ((K.st === "loading" || K.want) && m.garbled && m.cpuOk) {
        R.kgpu = { ok: true, why: m.error || "", gpu: "", device: "wasm", cpu: "", skipGpu: true, ua: UA, at: Date.now() }; rsave();
        K.note = "The graphics card garbled the voices in testing, so they'll run on the processor instead.";
        kSend({ t: "bye" }); K.phase = "start"; kSend({ t: "init", voices: kCastVoices(), want: "wasm" }); kPaint(); return;
      }
      if (K.st === "loading" || K.want || K.op === "probe") kFail(m.error || "the voices couldn't start", m.gpu); else { K.err = m.error || ""; kPaint(); }
    }
    else if (m.t === "has") { if (m.id === "pre") kPreHave(m.keys || []); else (m.keys || []).forEach((k) => K.disk.add(k)); }
    else if (m.t === "usage" || m.t === "cleared") {
      K.usage = m; if (K.op === "store" && m.t === "usage" && !K.preWant) K.op = "";
      if (m.t === "cleared") { K.disk.clear(); K.op = ""; K.note = "Enhanced voice downloads and saved clips are cleared."; kStop(); paintRadio(); }
      kPaint();
    }
    else if (m.t === "made") {   // a pre-recorded line, saved
      if (K.busy && K.busy.id === m.id) K.busy = null;
      K.disk.add(m.key);
      if (K.pre && !m.cached) { K.pre.made++; K.pre.genMs += m.gen; if (m.dur > 0) { const r = m.gen / m.dur; K.rtf = K.rtf * 0.8 + r * 0.2; } }
      kPaint(); kTick();
    }
    else if (m.t === "audio" || m.t === "fail") {
      const job = K.busy && K.busy.id === m.id ? K.busy : null; if (job) K.busy = null;
      const got = K.getting.delete(m.key);
      if (m.t === "audio") {
        let pcm; try { pcm = new Float32Array(m.pcm); } catch (_) { pcm = Float32Array.from(m.pcm || []); }
        const clip = { sr: m.sr || 24000, pcm };
        kMemPut(m.key, clip);
        K.fails = 0;
        if (m.cached) { K.hits++; K.disk.add(m.key); }
        else if (m.gen > 0) {
          K.made++; if (job && job.keep) K.disk.add(m.key);
          const dur = (pcm.length / clip.sr) * 1000, r = m.gen / Math.max(1, dur);
          K.rtf = K.rtf * 0.6 + r * 0.4;
          K.gens.push(r); if (K.gens.length > 8) K.gens.shift();
          // Can this computer keep up? If making a line takes longer than saying it, the booth falls behind the game.
          if (K.gens.length >= 6 && TTS) { const s = K.gens.slice().sort((a, b) => a - b), med = s[Math.floor(s.length / 2)]; if (med > 1) { K.slow = true; K.note = `Enhanced voices are too slow on this computer (making a line takes ${med.toFixed(1)}× as long as saying it), so the booth is back on the Standard voices.`; paintDiag(); } }
        }
        if (speaking && speaking.kw && speaking.kkey === m.key && !speaking.kSrc) kPlay(speaking, clip);
      } else if (m.error === "miss") { if (got) K.disk.delete(m.key); }   // no longer saved (the browser cleared it): make it instead
      else {
        // Kokoro couldn't make this line: say it with the Standard voice instead, and stop using Enhanced after a few
        K.err = m.error; if (++K.fails >= 3) return kFail(m.error || "it kept failing");
        if (speaking && speaking.kw && speaking.kkey === m.key) { clearTimeout(speaking.kT); const it = speaking; speaking = null; it.kw = false; it.kbad = true; RQ.unshift(it); setTimeout(pump, 0); }
      }
      kPaint(); kTick();
    }
  }
  // What to do next. Saved lines in the queue are read from the clip store at once (no model needed). Then make the
  // line on deck, then the queue in order, skipping any line that can't be ready before it goes stale. With the
  // booth quiet, carry on pre-recording.
  function kGet(key) { K.getting.add(key); kSend({ t: "get", id: "g" + ++K.seq, key }); }
  function kTick() {
    if (!K.port) return;
    const on = talking(), live = on ? (speaking && speaking.kw ? [speaking] : []).concat(RQ.filter((x) => x.who !== "pause" && !x.kbad && kVoice(x))) : [];
    for (const it of live) { kJob(it); if (!K.mem.has(it.kkey) && K.disk.has(it.kkey) && !K.getting.has(it.kkey)) kGet(it.kkey); }
    if (K.st !== "ready" || K.busy) return;
    const now = Date.now();
    // 1 what's on the air or queued, in order, skipping what can't be ready before it goes stale
    for (const it of live) {
      if (K.mem.has(it.kkey) || K.disk.has(it.kkey) || K.getting.has(it.kkey)) continue;
      if (now + kEst(it.text) > it.at + it.maxAge) continue;
      return kReq(it.kkey, it.text, it.kv, it.ksp, it.text.length <= 240 ? (K.fixed.has(it.kkey) ? "fixed" : "dyn") : false);
    }
    // 2 conversations waiting to start: every line is made before the first one plays (they're dropped if their moment passes)
    if (on) for (const C of HELD) {
      if (C.dead) continue;
      for (const [w, t, lo] of C.lines) {
        const it = convIt(C, w, t, lo);
        if (!kVoice(it) || K.mem.has(it.kkey) || K.disk.has(it.kkey) || K.getting.has(it.kkey)) continue;
        return kReq(it.kkey, it.text, it.kv, it.ksp, it.text.length <= 240 ? (K.fixed.has(it.kkey) ? "fixed" : "dyn") : false);
      }
    }
    // 3 the commentary for the storage level, most needed first. With the booth talking, only on a computer with time to
    // spare (making a line takes under half as long as saying it), only short lines, and only once everything queued is
    // ready, so the broadcast never waits on it.
    const p = K.pre; if (!p || !p.jobs) return;
    if (!p.explicit && !on) return;
    const busy = on && (speaking || RQ.length);
    if (busy && !(K.rtf > 0 && K.rtf < 0.5 && live.every((it) => K.mem.has(it.kkey) || K.disk.has(it.kkey)))) return;
    while (p.i < p.jobs.length && K.disk.has(p.jobs[p.i].key)) { p.i++; p.n++; }
    const j = p.jobs[p.i];
    if (j && j.tier > 0 && !kSetUp()) kEssentialsDone();
    if (j && busy && kEst(j.text) > 2500) {   // a long line waits for a quiet moment; meanwhile the next short ones go ahead
      for (let k = p.i + 1, end = Math.min(p.jobs.length, p.i + 200); k < end; k++) {
        const s = p.jobs[k];
        if (!K.disk.has(s.key) && kEst(s.text) <= 2500) return kReq(s.key, s.text, s.v, s.sp, "fixed", true);
      }
      return;
    }
    if (j) { p.i++; p.n++; return kReq(j.key, j.text, j.v, j.sp, "fixed", true); }
    kPreDone();
  }
  function kReq(key, text, voice, speed, keep, quiet) { K.busy = { id: "j" + ++K.seq, key, text, keep, t0: Date.now(), est: kEst(text) }; kSend({ t: "say", id: K.busy.id, key, text, voice, speed, keep, quiet: !!quiet }); }
  // Speak a line with Enhanced voices: right away if it's made or saved, otherwise wait for it, but never past its shelf life.
  function kSpeak(it) {
    kJob(it); speaking = it; it.kw = true;
    const hit = kMemGet(it.kkey); if (hit) return kPlay(it, hit);
    const left = it.at + it.maxAge - Date.now();
    const coming = K.disk.has(it.kkey) || K.getting.has(it.kkey) || (K.busy && K.busy.key === it.kkey);
    // can it be made in time? (after whatever the engine is in the middle of making)
    if (!coming && kBusyLeft() + kEst(it.text) > left) {
      speaking = null; it.kw = false; K.late++;
      // a call that matters (a play, the score) goes out on the Standard voice instead of being lost; the rest is skipped
      if (it.pri >= 2 && TTS && !speechDown && !it.conv) { it.kbad = true; RQ.unshift(it); return pump(); }
      undelivered(it, "late"); return pump();
    }
    it.kT = setTimeout(() => { if (speaking === it && !it.kSrc) { speaking = null; it.kw = false; K.late++; undelivered(it, "late"); pump(); } }, Math.max(0, left));
    kTick();
  }
  const kBusyLeft = () => (K.busy && K.busy.t0 ? Math.max(0, (K.busy.est || 0) - (Date.now() - K.busy.t0)) : 0);
  // <bc> 🎚️ Broadcast sound for Enhanced voices (1.76): every clip is first brought to the same speech level, then one
  // shared chain does what a radio desk does: a rumble cut, a little less boxiness, presence where the words are,
  // gentle compression, and a limiter so nothing clips. It runs as a clip plays, so the saved clips never change.
  // Standard voices are the browser's own speech, which no page can process, so they play as they are.
  const BC = { target: -21, maxGain: 12, make: -4 };   // dBFS speech level into the chain; ±12 dB levelling at most; makeup after the compressor
  const dB = (x) => Math.pow(10, x / 20);
  // Speech level, roughly as loudness meters hear it (a K-weighting-style filter: rumble out, +4 dB above 1.5 kHz),
  // averaged over the 30 ms blocks within 30 dB of the loudest one, so pauses don't count.
  function clipLevel(clip) {
    if (clip.lvl != null) return clip.lvl;
    const sr = clip.sr, w = (2 * Math.PI * 1500) / sr, A = dB(2), cs = Math.cos(w), al = Math.sin(w) / Math.SQRT2, sq = 2 * Math.sqrt(A) * al;
    const a0 = (A + 1) - (A - 1) * cs + sq, b0 = (A * ((A + 1) + (A - 1) * cs + sq)) / a0, b1 = (-2 * A * ((A - 1) + (A + 1) * cs)) / a0, b2 = (A * ((A + 1) + (A - 1) * cs - sq)) / a0, a1 = (2 * ((A - 1) - (A + 1) * cs)) / a0, a2 = ((A + 1) - (A - 1) * cs - sq) / a0;
    const hp = Math.exp((-2 * Math.PI * 100) / sr);
    const x = clip.pcm, n = Math.max(1, Math.round(sr * 0.03)), e = []; let top = 0, x1 = 0, x2 = 0, y1 = 0, y2 = 0, hx = 0, hy = 0, s = 0, k = 0;
    for (let i = 0; i < x.length; i++) {
      const h = hp * (hy + x[i] - hx); hx = x[i]; hy = h;                       // high-pass, 100 Hz
      const y = b0 * h + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = h; y2 = y1; y1 = y;   // high shelf, +4 dB at 1.5 kHz
      s += y * y; if (++k === n) { s /= n; e.push(s); if (s > top) top = s; s = 0; k = 0; }
    }
    let sum = 0, c = 0; for (const v of e) if (v > top * 1e-3) { sum += v; c++; }
    return (clip.lvl = c && sum > 0 ? 10 * Math.log10(sum / c) : -60);
  }
  const clipGain = (clip) => dB(Math.max(-BC.maxGain, Math.min(BC.maxGain, BC.target - clipLevel(clip))));
  function bcChain(ac, vol) {
    const f = (type, freq, q, gain) => { const n = ac.createBiquadFilter(); n.type = type; n.frequency.value = freq; if (q != null) n.Q.value = q; if (gain != null) n.gain.value = gain; return n; };
    const hp1 = f("highpass", 85, 0.54), hp2 = f("highpass", 85, 1.31);          // 4th-order Butterworth rumble cut
    const box = f("peaking", 300, 1.0, -2.5), pres = f("peaking", 3000, 0.8, 3), air = f("highshelf", 8000, null, 1.5);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -24; comp.knee.value = 6; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.2;
    const make = ac.createGain(); make.gain.value = dB(BC.make);
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.08;
    const out = ac.createGain(); out.gain.value = vol;
    hp1.connect(hp2).connect(box).connect(pres).connect(air).connect(comp).connect(make).connect(lim).connect(out);
    return { input: hp1, out };
  }
  // </bc>
  function kBus(ac) {   // the shared chain, built once per audio context
    if (!K.bc || K.bc.ac !== ac) { const c = bcChain(ac, VOL()); c.out.connect(ac.destination); K.bc = Object.assign(c, { ac }); }
    return K.bc;
  }
  // Compare on the last Enhanced line: as made, then with the broadcast sound (the same clip, once each).
  function kCompare() {
    const clip = K.lastClip, ac = kAC(); if (!clip || !ac || K.src) return;
    const buf = ac.createBuffer(1, clip.pcm.length, clip.sr); buf.getChannelData(0).set(clip.pcm);
    const a = ac.createBufferSource(), ga = ac.createGain(); a.buffer = buf; ga.gain.value = VOL(); a.connect(ga).connect(ac.destination);
    const b = ac.createBufferSource(), gb = ac.createGain(), bus = kBus(ac); b.buffer = buf; gb.gain.value = clipGain(clip); bus.out.gain.value = VOL(); b.connect(gb).connect(bus.input);
    const t = ac.currentTime + 0.05; a.start(t); b.start(t + buf.duration + 0.7);
  }
  function kPlay(it, clip) {
    clearTimeout(it.kT);
    if (Date.now() - it.at > it.maxAge) { speaking = null; it.kw = false; K.late++; undelivered(it, "late"); return pump(); }   // made, but too late: the moment's gone
    const ac = kAC(); if (!ac) { speaking = null; it.kw = false; it.kbad = true; RQ.unshift(it); return pump(); }
    try {
      const buf = ac.createBuffer(1, clip.pcm.length, clip.sr); buf.getChannelData(0).set(clip.pcm);
      const src = ac.createBufferSource(), gn = ac.createGain(); src.buffer = buf;
      if (R.bcast !== false) { const bus = kBus(ac); gn.gain.value = clipGain(clip); bus.out.gain.value = VOL(); K.gn = bus.out; src.connect(gn).connect(bus.input); }
      else { gn.gain.value = VOL(); K.gn = gn; src.connect(gn).connect(ac.destination); }
      const first = !K.lastClip; K.lastClip = clip; if (first) setTimeout(paintSet, 0);   // the Compare button can show now
      it.kSrc = src; K.src = src;
      src.onended = () => { if (K.src === src) { K.src = null; duck(false); } lastSpoke = Date.now(); if (speaking !== it) return; speaking = null; lineEnded(it); delivered(it); setTimeout(pump, 100); };
      if (it.on) { try { it.on(); } catch (_) {} }
      src.start(); heard++; lastSpoke = Date.now(); duck(true, buf.duration * 1000, it.big); onAir(it, buf.duration * 1000);
    } catch (e) { speaking = null; it.kw = false; it.kbad = true; RQ.unshift(it); K.err = String(e.message || e); return pump(); }
    const nmw = who2name(it.who, it.g), said = it.cap || it.text;
    if (!it.cont) {   // the second half of a split line is already on the caption
      if (it.ev) (it.ev.radio || (it.ev.radio = [])).push(`${nmw}: ${said}`);
      setCap(`<b>${esc(nmw)}:</b> ${esc(said)}`);
      tvCap(nmw, said);
    }
    kTick();
  }

  // ---- Status ----
  const mb = (n) => (n >= 1e6 ? Math.round(n / 1e6) + " MB" : Math.max(1, Math.round(n / 1e3)) + " KB");
  const mins = (ms) => (ms < 90000 ? "about a minute" : `about ${Math.round(ms / 60000)} minutes`);
  const mmss = (ms) => { const t = Math.max(0, Math.round(ms / 1000)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  function kPhase() {
    const so = K.t0 ? ` (${mmss(Date.now() - K.t0)} so far)` : "";
    if (K.phase === "probe") return "Checking this computer's graphics card (and, if needed, its processor)…";
    if (K.phase === "download" && K.total) { const p = Math.min(100, Math.round((K.loaded / K.total) * 100)); return `${kSetUp() ? "Reading the voice model back from this browser's storage (nothing is downloaded again)" : "Downloading the voice model (first time only)"}: ${p}%, ${mb(K.loaded)} of ${mb(K.total)}.<div class="kbar"><i style="width:${p}%"></i></div>`; }
    if (K.phase === "warmup") return kOnCpu() ? `Starting the voices on the processor (four threads)${so}. This is the slow part: about a minute every time the browser starts the engine.` : `Starting the voices on the graphics card and checking each one sounds right${so}. This is the slow part: about a minute every time the browser starts the engine, even on a fast card (measured on an RTX 4070 SUPER).`;
    return `Starting the Enhanced voices${so}…`;
  }
  // Progress counts every line of the storage level that's saved, so it carries on from page to page (each page
  // starts its own engine on Firefox; what was saved on the last page is never made again).
  function kPreText() {
    const p = K.pre, last = kPrepLast();
    if (!p || !p.jobs) return `Checking which lines are already prepared…${last ? ` (${last.ready} of ${last.all} were ready last time)` : ""}`;
    const all = p.have + p.jobs.length; let ready = p.have; for (const j of p.jobs) if (K.disk.has(j.key)) ready++;
    kPrepSave(ready, all);
    const pc = all ? Math.min(100, Math.round((ready / all) * 100)) : 0, left = p.made ? (p.genMs / p.made) * Math.max(0, all - ready) : 0;
    const what = p.kind === "setup" ? "Preparing the booth's commentary" : p.explicit ? "Preparing commentary for the new voice" : `Preparing the rest of the commentary (${CSTORE[cstore()].label} storage)`;
    return `${what}: ${ready} of ${all} lines ready${left ? `, ${mins(left)} left` : ""}.${p.explicit ? "" : " It carries on whenever the radio is on, and picks up where it left off on the next page."}<div class="kbar"><i style="width:${pc}%"></i></div>`;
  }
  const kPrepLast = () => { try { const v = JSON.parse(localStorage.getItem("sbx-radio-kprep") || "null"); return v && v.all && v.ready < v.all ? v : null; } catch (_) { return null; } };
  const kPrepSave = (ready, all) => { if (K.prepSaved === ready + "/" + all) return; K.prepSaved = ready + "/" + all; try { localStorage.setItem("sbx-radio-kprep", JSON.stringify({ ready, all, at: Date.now() })); } catch (_) {} };
  function kStatus() {
    if (K.st === "failed") return `⚠️ Enhanced voices couldn't start: ${esc(K.err)}. The booth is using the Standard voices. <button class="s-btn" data-act="kretry">Try again</button>`;
    if (K.vPend) return "⏳ Voice changed: preparing its commentary in a moment. Changing a voice means preparing that character's commentary again, which can take several minutes (Mack's is about half of it).";
    if (K.st === "loading") return `⏳ ${!K.pre ? warm ? "Warming up: saved lines play in the Enhanced voices now; the rest are on the Standard voices until the engine is ready. " : "" : K.pre.kind === "setup" ? "Setting up Enhanced voices. " : K.pre.explicit ? "Preparing commentary for the new voice. " : ""}${kPhase()}${K.pre && K.pre.explicit ? ` <button class="s-btn" data-act="kcancel">${K.pre.kind === "setup" ? "Stop setup" : "Stop"}</button>` : ""}`;
    if (K.st === "ready") {
      if (K.slow && TTS) return `🐢 ${esc(K.note)} <button class="s-btn" data-act="kretry">Try Enhanced again</button>`;
      const pre = K.pre && K.pre.jobs && (K.pre.explicit || R.on) ? `<br>⏺ ${kPreText()}${K.pre.explicit ? ` <button class="s-btn" data-act="kcancel">Stop</button>` : ""}` : K.pre ? `<br>⏺ ${kPreText()}` : "";
      const kept = !R.on && !prep && !testActive() && !(K.pre && K.pre.explicit) && kKeep() ? " Kept ready on this page (Keep station ready), so turning the radio on is instant." : "";
      return `✅ Enhanced voices are running on ${kOnCpu() ? `the processor${K.threads ? ` (${K.threads} threads)` : ""}` : "the graphics card"}${K.made + K.hits ? `: ${K.made + K.hits} lines so far, ${K.hits} from saved clips${K.late ? `, ${K.late} skipped as too late` : ""}` : ""}.${kept}${pre}`;
    }
    if (!kSetUp()) return `One-time setup: checks this computer's graphics card (or, in Chrome and Edge, its processor), downloads the voice model (about 330 MB), starts it, checks every voice sounds right, then prepares the quick calls (ball, strike, contact: about 3 minutes of speech). After that the radio is ready to use, and the rest of the commentary for your Commentary storage level keeps being prepared, here while setup runs and later while the radio is on. <b>Plan on about 2 minutes</b> with a graphics card, <b>about 5</b> on the processor, before the radio is ready (estimates, plus the download the first time); you can stop it and carry on later, and the radio works on the Standard voices meanwhile. <button class="s-btn go" data-act="kset">${R.ksetup ? "Continue setup" : "Set up Enhanced voices"}</button>`;
    return `✅ Set up. The engine loads by itself when the radio goes on or you test the booth, and unloads when nothing needs it${R.keep ? " (or stays ready on the page once it's loaded: Keep station ready)" : ""}. Each start takes about a minute while the graphics card gets the voices going, even on a fast card; nothing is downloaded again.${HOSTED ? ` In this browser a loaded engine also carries over to the next SmallBall page for ${R.keep ? "15" : "3"} minutes, so moving between games and the trainer doesn't start it again.` : ""}`;
  }
  function kUseText() {
    const U = K.usage; if (!U) return "";
    const model = Math.max(0, (U.total || 0) - (U.clips || 0));
    return `Stored in this browser: ${mb(U.total || 0)} in all. Voice model about ${mb(model)}; commentary ${mb(U.clips || 0)} (${(U.fixedN || 0).toLocaleString()} lines kept for good${U.fixed ? `, ${mb(U.fixed)}` : ""}; ${(U.dynN || 0).toLocaleString()} recent lines kept for a while${U.dyn ? `, ${mb(U.dyn)}` : ""}).${U.full && Date.now() - U.full < 864e5 ? " ⚠️ The browser ran out of room for saved commentary today: lines are being made as they're needed instead. A smaller Commentary storage level, or more free disk space, fixes it." : ""}`;
  }
  function kPaint() {
    const H = SH();
    if (H) {
      const el = H.querySelector(".kstat"); if (el) el.innerHTML = kStatus() + (K.note && !(K.slow && K.st === "ready") ? ` <span class="muted">${esc(K.note)}</span>` : "");
      const u = H.querySelector(".kuse"); if (u) u.textContent = kUseText();
      const ke = H.querySelector(".kest"); if (ke && K.usage !== K.estFor) { K.estFor = K.usage; ke.textContent = kEstText(); }
      const d = H.querySelector(".kdiag"); if (d) d.textContent = kDiag();
    }
    if (prep) { const cap = ov.querySelector(".rcap"); if (cap && !cap.querySelector('[data-act="prepskip"]')) setCap(`${prep === "test" ? "Preparing Enhanced voices for the booth test." : "Tuning in: preparing Enhanced voices for your broadcast. This takes about a minute (much longer the very first time)."}<div class="rrow" style="margin:6px 0 0"><button type="button" class="mini" data-act="prepskip">${prep === "test" ? "Test with Standard voices" : "Start with Standard voices"}</button></div>`); }
    else if (warm && R.on && K.st === "loading") { const st = ov.querySelector(".rstat"); if (st) st.textContent = progLabel() + " · Enhanced voices warming up"; }
  }
  const KPH = { probe: "hardware check", lib: "libraries", load: "model", voices: "voice files", compile: "compile", check: "voice check", threads: "threads" };
  try { K.start = JSON.parse(localStorage.getItem("sbx-radio-kstart") || "null"); } catch (_) {}
  function kDiag() {
    const g = kGpu();
    return [`Engine: ${K.st}${K.dev ? ` on ${K.dev}` : ""}${K.dtype ? ` (${K.dtype})` : ""}${K.dev === "wasm" && K.threads ? `, ${K.threads} threads` : ""}`, g ? `hardware check: ${g.ok ? (g.device === "wasm" ? "processor" : "graphics card") : "failed"}${g.gpu ? ` (${g.gpu})` : g.cpu ? ` (${g.cpu})` : ""}${g.skipGpu ? ", graphics card skipped (garbled)" : ""}` : K.perr ? `hardware check: failed (${K.perr})` : "hardware check: not run yet",
      `speed: ${K.rtf ? K.rtf.toFixed(2) + "× real time" : "not measured"}`, `lines made ${K.made}, from saved clips ${K.hits}, skipped as late ${K.late}`, `saved clips known: ${K.disk.size}`,
      K.start ? `last start: ${(K.start.ms / 1000).toFixed(1)} s in the engine (${Object.entries(K.start.phases).map(([k, v]) => `${KPH[k] || k} ${(v / 1000).toFixed(1)} s`).join(", ")})${K.start.pageMs ? `, ${(K.start.pageMs / 1000).toFixed(1)} s from the click` : ""}` : "",
      `booth: ${STATS.heard} lines heard, ${STATS.convsDone} conversations finished, ${STATS.convsDropped} dropped, ${Object.values(STATS.skip).reduce((a, b) => a + b, 0)} lines skipped`].filter(Boolean).join(" · ");
  }
  function kClear() {
    const go = () => kSend({ t: "clear" });
    R.engine = "standard"; R.ksetup = null; rsave();
    if (prep) prepDone();
    if (K.src) { try { K.src.stop(); } catch (_) {} }
    K.pre = null; K.want = false; K.op = "clear"; if (K.st !== "failed") K.st = "off";
    if (K.port) go(); else { K.after = go; kFrame(); }
    paintRadio();
  }
  // Going on the air (or testing) with Enhanced voices waits for the engine to be ready.
  let prep = "";   // "radio" or "test" while waiting
  function prepDone() { const p = prep; prep = ""; if (p === "radio") radioGo(); else if (p === "test") testGo(); paintStage(); }

  function radioIntro() {
    if (!gameOn()) return;
    const id = radioGame(); if (!id) return;
    const g = gstate(id), pool = Object.keys(GUESTS).filter((k) => R.guests[k]);
    g.guest = pool.length ? pick(pool) : null; g.guestIn = false;
    const t = teams(id, "top");
    say("p", `Hello again, everybody. Mack Ramsey here with Dewey Seeds, and welcome to SmallBall Radio. It's the ${t.away} visiting your ${t.home}.`, 3, { maxAge: 30000 });
    if (R.quips !== "off") { const l = Math.random() < 0.3 && LD.backOnAir ? { t: LD.backOnAir } : lineOf("color.intro", {}); if (l) say("c", l.t, 3, { maxAge: 30000, lid: l.id }); }
  }
  // Fill the dead air now and then.
  setInterval(() => {
    if (!gameOn() || !live || speaking || RQ.length || R.quips === "off" || NET.breakDue) return;   // (not while a league break is waiting for its moment)
    const id = radioGame(); if (!id || (BS[id] && BS[id].final)) return; const g = gstate(id);
    const A = AIR[R.air] || AIR.steady, quietFor = Date.now() - Math.max(g.last, lastSpoke);
    if (quietFor > A.gap && Date.now() - (g.idle || 0) > A.every) { g.idle = Date.now(); filler(id, g); }
  }, 1000);
  // How chatty the booth is between plays: how long a silence it allows, and how often it fills one.
  const AIR = { quiet: { gap: 20000, every: 40000 }, steady: { gap: 5000, every: 9000 }, nonstop: { gap: 2000, every: 3500 } };
  let lastSpoke = 0;
  function filler(id, g) {
    const b = BS[id] || {}, roll = Math.random(), hitter = Object.entries(g.hits).sort((x, y) => y[1] - x[1])[0];
    if (R.updates !== "off" && roll < 0.22) { const sl = sitLine(id); if (sl) return say("p", sl, 0, { maxAge: 5000 }); }
    // the numbers go to the analysts (Dewey, or the guest in his own way), each topic once in a while
    const fill1 = (key, vars, k, rest) => analyze(id, g, Object.assign({ rest: rest || 240000 }, noteT(key, vars, k)), { maxAge: 6000, ack: 0.1 });
    if (roll < 0.32 && hitter && hitter[1] >= 2) { const hn = hitter[0].split(/\s+/).pop(); if (fill1("fill.hitter", { hn, h: say1(hitter[1]) }, "fh:" + hitter[0] + hitter[1])) return; }
    if (roll < 0.38 && b.pitches > 30) { if (fill1(b.pitches > 90 ? "fill.pcHigh" : "fill.pc", { pc: b.pitches }, "fpc", 300000)) return; }
    if (roll < 0.43 && b.fast >= 80 && fill1("fill.fast", { mph: b.fast }, "ffast:" + b.fast, 864e5)) return;
    if (g.guestIn && roll < 0.55 && routineOk(true)) return guestChime(g, "any", true);
    if (roll < 0.66 && catOn("talk") && !RQ.length && routineOk(true) && boothBit(gx(id), true)) return;
    if (roll < 0.82) return sayLore(0, { maxAge: 5000 });
    idleLine(gx(id), true);
  }
  // A conversation between Mack and Dewey: the Classic banter, or with Booth humor: Comedy one of the routines (now and
  // then Mack gets the punchline), or one of Dewey's observations with an answer from Mack. False if nothing fits now.
  function boothBit(x, inGame) {
    const opt = { maxAge: 9000, step: 6000, pri: 0, hold: 8000 };
    if (R.humor === "comedy") {
      const r = Math.random();
      if (r < 0.45) { const c = convOf(["comedy", "comedy.mack"], x.vars, x); if (c) return !!talk(c.lines, Object.assign({ id: c.id, kind: "comedy", topic: c.topic }, opt)); }
      if (r < 0.75 && obsTalk("comedy.obs", x)) return true;
    }
    const c = convOf("banter", x.vars, x); if (!c) return false;
    return !!talk(c.lines, Object.assign({ id: c.id, kind: "banter", topic: c.topic }, opt));
  }
  // An observation (one line), answered by intent now and then: not every remark gets a reply.
  function obsTalk(cat, x, o = {}, l0) {
    const l = l0 || lineOf(cat, x.vars, x, { rest: 6 * 36e5 }); if (!l) return false;
    const lines = [[l.who, l.t, { lid: l.id }]], intents = [].concat(l.e.resp || []);
    if (intents.length && Math.random() < 0.6) {
      const want = pick(intents), r = lineOf(l.who === "p" ? "respC." + want : "resp." + want, {}, x) || lineOf(l.who === "p" ? "respC.agree" : "resp.ack", {}, x);
      if (r) { lines.push([r.who === l.who ? (l.who === "p" ? "c" : "p") : r.who, r.t, { lid: r.id }]); const cb = (LD["resp.comeback"] || {})[r.t]; if (cb && Math.random() < 0.5) lines.push([cb[0], cb[1]]); }
    }
    return !!talk(lines, Object.assign({ kind: lines.length > 1 ? "comedy" : "quip", topic: l.e.topic, maxAge: 7000, step: 4000, pri: 0, hold: 6000 }, o));
  }
  // One of Dewey's quiet-moment lines (comedy observations count as routines, so they wait their turn).
  function idleLine(x, inGame) {
    if (R.humor === "comedy" && Math.random() < 0.4 && routineOk(inGame) && obsTalk("comedy.obs", x)) return true;
    const l = lineOf("banter.idle", x.vars, x, { rest: 20 * 60000, filter: (e) => inGame || !e.needs }); if (!l) return false;
    if (l.e.humor === "comedy" && !routineOk(inGame)) return false;
    if (l.e.resp) return obsTalk("banter.idle", x, {}, l);
    return !!say(l.who, l.t, 0, { maxAge: 4000, lid: l.id, kind: "quip", topic: l.e.topic });
  }

  // ---------- ⚙️ Settings: Club Kit settings → 📻 SmallBall Radio ----------
  // The kit draws the section's frame (and redraws it whenever its page repaints, then says so with "sbx-radio-settings");
  // the radio fills it. Same settings (tk-radio-v1), same engine: nothing is duplicated, and nothing here loads the
  // Enhanced voice model (only the small graphics-card check runs, once per browser version, if it hasn't yet).
  const SH = () => { const h = document.querySelector("#sbx-set [data-sbx-radio]"); return h && h.isConnected ? h : null; };
  function paintRadio() { if (isOpen()) paintStage(); paintSet(); }
  const MODE_NOTE = {
    auto: "Follows what you're doing: play-by-play when you watch a game (with league news at the breaks), training talk on the trainer, and sports radio everywhere else.",
    game: "Traditional play-by-play only. Off a game's page the booth stands by quietly until you open one.",
    league: "SmallBall sports radio everywhere: scores, standings, tournaments, the Hill and your clubs. No play-by-play, even on a game's page.",
  };
  function paintSet() {
    const H = SH(); if (!H) return;
    H.classList.add("rset");
    const en = VO.filter((v) => /^en/i.test(v.lang));
    const seg = (key, vals, cur) => `<span class="seg" data-seg="${key}">${vals.map(([v, l, dis]) => `<button type="button" data-v="${v}" class="${(cur !== undefined ? cur : R[key]) === v ? "on" : ""}"${dis ? " disabled" : ""}>${l}</button>`).join("")}</span>`;
    const row = (label, inner, cls) => `<div class="s-row${cls ? " " + cls : ""}"><b class="rl">${label}</b>${inner}</div>`;
    const sv = (ch) => (ch === "p" ? R.pbp : ch === "c" ? R.color : ch === "s" ? R.synthiaVoice : R.gv[ch] || "");
    const sOpts = (cur, who, gk) => { const a = (voiceFor(who, false, gk) || {}).name || ""; return `<option value="">Automatic${a ? ` (${esc(a)})` : ""}</option>` + en.map((v) => `<option${v.name === cur ? " selected" : ""}>${esc(v.name)}</option>`).join(""); };
    const eOpts = (cur) => `<option value=""${cur ? "" : " selected"}>Not set — use Standard</option>` + KALL.map(([id, n]) => `<option value="${id}"${cur === id ? " selected" : ""}>${esc(n)}</option>`).join("");
    const pv = (ch, n) => `<button type="button" class="s-btn" data-act="pv" data-ch="${ch}" title="Hear ${esc(n)}">▶</button>`;
    const sRows = TTS ? `<div class="vg">${KCHAR.map(([ch, n]) => `<div class="s-row"><span class="rl">${esc(n)}</span><select data-sv="${ch}" aria-label="${esc(n)}: Standard voice">${sOpts(sv(ch), ch === "p" || ch === "c" || ch === "s" ? ch : "g", ch)}</select>${pv(ch, n)}</div>`).join("")}</div>` : `<div class="s-row">This browser has no speech voices.</div>`;
    const eRows = `<div class="vg">${KCHAR.map(([ch, n]) => `<div class="s-row"><span class="rl">${esc(n)}</span><select data-ev="${ch}" aria-label="${esc(n)}: Enhanced voice">${eOpts(R.ev[ch])}</select>${pv(ch, n)}</div>`).join("")}</div>`;
    const gpu = kGpu(), checking = K_OK && !gpu && !K.perr, on = kEff();
    const why = !K_OK ? "this browser is missing something they need (WebAssembly or Web Audio in an extension)" : gpu && !gpu.ok ? gpu.why : "";
    const radioBtn = `<button type="button" class="s-btn ${R.on ? "on" : "go"}" data-act="radio"${prep === "radio" ? " disabled" : ""}>${prep === "radio" ? "⏳ Tuning in the station…" : R.on ? "📻 Turn the radio off" : "📻 Turn the radio on"}</button>`;
    H.innerHTML = `
      ${row("📻 On the air", `${radioBtn}<span class="muted">${esc(progLabel())}</span>`)}
      ${row("📌 This tab", pinElse() ? `<span class="muted">The radio is pinned to another tab.</span><button type="button" class="s-btn" data-act="pintake">Play it here instead</button>` : `<label><input type="checkbox" data-r="pin"${PIN ? " checked" : ""}${R.on || resumeWait || PIN || prep === "radio" ? "" : " disabled"}> Keep the radio playing in this tab</label><span class="muted">${R.on || resumeWait || PIN || prep === "radio" ? "Your other SmallBall tabs won't take the radio away. It lets go when you close this tab or turn the radio off here." : "Turn the radio on in this tab first. While it's pinned, your other SmallBall tabs won't take the radio away."}</span>`)}
      ${row("🪟 Radio panel", `<button type="button" class="s-btn" data-act="show">Show the panel</button><button type="button" class="s-btn" data-act="resetpos">Reset its position</button><span class="muted">Drag it anywhere by its title bar; ▁ folds it into a radio bar. It stays where you put it on every page.</span>`)}
      <div class="rsub">🎚️ Programming</div>
      ${row("What's on", seg("mode", [["auto", "Automatic"], ["game", "Game Day"], ["league", "Around the League"]]) + `<span class="muted">${esc(MODE_NOTE[R.mode])}</span>`)}
      ${row("How often they talk", seg("air", [["quiet", "Occasional"], ["steady", "Regular"], ["nonstop", "Active"]]) + `<span class="muted">From the odd update with quiet in between, to a busy broadcast. In a game it sets how they fill the quiet between plays.</span>`)}
      ${row("On the program", `<div class="cats">${CATS.map(([k, l]) => `<label><input type="checkbox" data-cat="${k}"${R.cats[k] !== false ? " checked" : ""}> ${esc(l)}</label>`).join("")}</div><span class="muted">Only real SmallBall data is reported: if something isn't available, that kind of report is simply left out. Finals wait until a game's report has aired, so nothing is spoiled.</span>`)}
      <div class="rsub">🎙️ Voices</div>
      ${TTS ? "" : `<div class="s-row warn">This browser has no speech voices${on ? ", so the radio needs the Enhanced voices below to talk here" : ", so the radio can't talk here"}.</div>`}
      ${row("Voices", seg("engine", [["standard", "Standard"], ["enhanced", "Enhanced" + (checking ? " (checking…)" : ""), !(kAvail() && gpu)]], on ? "enhanced" : "standard") + `<span class="muted">Standard is your browser's own speech. Enhanced is a natural neural voice made on this computer, on the graphics card or, in Chrome and Edge, the processor; it's picked for you (one-time setup).</span>`)}
      ${why ? `<div class="s-row warn">Enhanced voices aren't available here: ${esc(why)}.${R.engine === "enhanced" ? " The Standard voices are on." : ""} They need a graphics card the browser can use through WebGPU (most computers' built-in graphics qualify, in a recent Chrome or Edge, and Firefox on Windows from version 141), or, in Chrome, Edge or Brave, a processor with at least 4 threads. ${K_OK ? `<button type="button" class="s-btn" data-act="kcheck">Check again</button>` : ""}</div>` : K_OK && !gpu && K.perr ? `<div class="s-row warn">Couldn't check whether this computer can run the Enhanced voices: ${esc(K.perr)}. The radio uses the Standard voices meanwhile. <button type="button" class="s-btn" data-act="kcheck">Check again</button></div>` : checking ? `<div class="s-row">Checking whether this computer can run the Enhanced voices, on its graphics card or processor (nothing is downloaded)…</div>` : gpu && gpu.ok ? `<div class="s-row"><span class="muted">${gpu.device === "wasm" ? `Hardware check: passed, on the processor${gpu.cpu ? ` (${esc(gpu.cpu)})` : ""}, since ${gpu.skipGpu ? "the graphics card garbled the voices" : "no usable graphics card was found"}.` : `Graphics card check: passed${gpu.gpu ? ` (${esc(gpu.gpu)})` : ""}.`}</span><button type="button" class="s-btn" data-act="kcheck">Check again</button></div>` : ""}
      ${on ? `<div class="s-row"><p class="kstat"></p></div>
        ${row("Keep station ready", `<label><input type="checkbox" data-r="keep"${R.keep ? " checked" : ""}> Keep the Enhanced voices loaded on the page when the radio goes off</label><span class="muted">Turning the radio back on is then instant. Off by default: the engine is unloaded the moment nothing needs it, to give the graphics card back. ${HOSTED ? "It also carries over to the next SmallBall page for 15 minutes instead of 3 (the trainer and the game player are their own pages)" : "In Firefox it can't survive a page load (the trainer and the game player are their own pages)"}, and it's let go after 15 minutes in a background tab.</span>`)}
        ${row("Commentary storage", seg("cstore", Object.entries(CSTORE).map(([k, L]) => [k, L.label])) + `<span class="muted">${esc(CSTORE[cstore()].label)}: ${esc(CSTORE[cstore()].what)}.</span><span class="muted kest">${kEstText()}</span><span class="muted">SmallBall Radio can prepare and save commentary in advance so announcers can respond more quickly during broadcasts. Saving more commentary reduces real-time processing requirements, improves responsiveness, reduces skipped lines and makes conversations smoother. All dialogue remains available regardless of your storage selection. Dialogue that is not permanently saved can still be generated and played as needed. Additional commentary is prepared progressively without requiring you to wait for the entire library before listening.</span>`)}
        <div class="s-row"><span class="muted">Each character's Enhanced voice. "Not set" uses that character's Standard voice. Changing a voice means preparing that character's commentary again: a few minutes for most, longer for Mack (about half of it); commentary already prepared for a voice is reused. ▶ plays a sample. Nothing about the game is sent anywhere.</span></div>
        ${eRows}
        <details><summary>Standard voices · the backup, and for anyone not set above</summary>${sRows}</details>` : `${sRows}${R.ksetup && K_OK ? `<div class="s-row"><span class="muted">Enhanced voices are set up in this browser.</span><button type="button" class="s-btn" data-act="kclear">Clear Enhanced downloads</button></div>` : ""}`}
      ${row("Guests", Object.entries(GUESTS).map(([k, G]) => `<label><input type="checkbox" data-g="${k}"${R.guests[k] ? " checked" : ""}> ${esc(G.name)}</label>`).join("") + `<label title="Synthia Small, the original voice of SmallBall Radio: a season report once a game, and the odd remark"><input type="checkbox" data-r="synthia"${R.synthia !== false ? " checked" : ""}> 📼 Synthia Small</label>`)}
      <div class="rsub">⚾ Game broadcast</div>
      ${row("Booth style", seg("style", [["show", "The show"], ["pbp", "Play-by-play"]]))}
      ${row("Quips", seg("quips", [["off", "Off"], ["some", "Some"], ["lots", "Lots"]]))}
      ${row("Booth humor", seg("humor", [["classic", "Classic"], ["comedy", "Comedy"]]) + `<span class="muted">${R.humor === "comedy" ? "Comedy: deadpan routines and running bits between the baseball, set off by what's really happening on the field. Never more talk than Classic, and never two bits back to back." : "Classic: the booth's usual banter and quips."} The play-by-play and the analysis are the same either way.</span>`)}
      ${row("Pitch calls", seg("pitches", [["some", "Now and then"], ["all", "Every pitch"], ["off", "Off"]]))}
      ${row("Score updates", seg("updates", [["half", "Every half"], ["inning", "Every inning"], ["off", "Off"]]))}
      ${row("Situation", seg("sit", [["some", "Now and then"], ["every", "Every batter"], ["off", "Off"]]))}
      ${row("Mack", seg("lean", [["homer", "Home-team homer"], ["fair", "Down the middle"]]))}
      <div class="rsub">🔊 Sound</div>
      ${row("Volume", `<input type="range" min="0" max="1" step="0.05" value="${R.vol}" data-r="vol" style="width:180px"><label><input type="checkbox" data-r="mute"${R.vol <= 0 ? " checked" : ""}> Mute</label><label><input type="checkbox" data-r="organ"${R.organ ? " checked" : ""}> Organ stings</label>`)}
      ${row("Broadcast sound", `<label title="Evens out the voices' loudness and adds radio-style EQ and compression to the Enhanced voices as they play. Your saved recordings don't change. Standard voices are the browser's own and play as they are."><input type="checkbox" data-r="bcast"${R.bcast !== false ? " checked" : ""}> Level, EQ and compress the Enhanced voices</label>${K.lastClip ? `<button type="button" class="s-btn" data-act="kcmp" title="Plays the last Enhanced line twice: as it was made, then with the broadcast sound">▶ Compare on the last line</button>` : ""}`)}
      ${on ? row("Audio", `<span class="muted">Enhanced lines are made at 24 kHz on ${kWhere()}, checked for garbled sound before they play, and saved as Opus (about a twelfth the size of plain audio) where the browser supports it. A line that comes out garbled is spoken with the Standard voice instead.</span>`) : ""}
      <div class="rsub">🧪 Booth test</div>
      ${row("Test the booth", `<button type="button" class="s-btn" data-act="rtest">Test the booth</button><span class="muted">One line from each of the five, in their voices${on ? " (the Enhanced engine starts first if it isn't running: about a minute)" : ""}. If you see the words but hear nothing, pick a different voice above (voices without "Google" in the name live on your computer and are the most reliable).</span>`)}
      <div class="rsub">💾 Storage</div>
      ${row("Saved voices", `<span class="muted kuse"></span>${R.ksetup && K_OK ? `<button type="button" class="s-btn" data-act="kclear">Clear Enhanced downloads</button>` : ""}<span class="muted">The Enhanced model (~330 MB) and the prepared commentary are kept in this browser and reused every time; clearing deletes both and switches back to Standard. The radio's own memory (where the panel sits, what it has already reported today) is a few kilobytes.</span>`)}
      <div class="rsub">🩺 Diagnostics</div>
      <div class="s-row"><span class="muted rdiag"></span><span class="muted kdiag"></span></div>
      <details class="rhow"><summary>📋 How the broadcast goes</summary><ol class="muted">
        <li><b>Watching a game:</b> Mack and Dewey call it: the park and both starters, every batter, pitches, plays, the score, a guest after the first half, stories, trivia and the seventh-inning stretch at the breaks, the final. On Automatic, some breaks get a quick trip around the league, then "back to the action". A big play always comes first.</li>
        <li><b>Training:</b> the booth keeps an eye on the practice field (from the live gains in the Trainer's Assistant): a player's good session, a skill reaching a round number, a training report now and then, plus scores and news.</li>
        <li><b>Anywhere else:</b> sports radio: your clubs' results and standings, finals that matter to you, live games, tournaments (sign-ups closing, start times, winners), the Hill, standings and the season clock, with station breaks and the booth's own conversation in between.</li>
        <li><b>Turning it on</b> takes a click (browsers need one before a page can talk). After that it stays on as you move around SmallBall: on a new page it comes back at your first click there. Only one tab plays at a time: the last one you turned it on in, or the one you pinned with 📌.</li>
        <li><b>Nothing is made up:</b> every score, standing and result comes from SmallBall or the kit's own public files, the same ones SmallCast shows. Fans' hot takes come from smallball.club/hottakes, once they're approved. No AI service, account or key is used.</li>
      </ol></details>`;
    paintDiag(); kPaint();
    if (H.dataset.wired !== "1") { H.dataset.wired = "1"; H.addEventListener("click", onClick); H.addEventListener("input", onInput); }
    if (K_OK && !kGpu() && !K.op && !K.want && !K.perr) kProbe();   // is Enhanced possible here? (a tiny check; nothing downloaded, the model isn't loaded)
  }

  // ---------- On and off ----------
  let resumeWait = false, resumedAt = 0;
  function radioToggle(auto) {
    resumeWait = false;
    if (!R.on && prep !== "radio" && pinElse()) {   // another tab is keeping the radio: say so, and offer to move it
      setCap(PIN_CAP); if (!auto && !ov.getClientRects().length) tipShow("📌 The radio is pinned to another tab", 3500);
      paintRadio(); return;
    }
    if (prep === "radio") { prep = ""; pinDrop(); paintRadio(); return; }   // stop getting ready: the radio stays off
    if (R.on) { radioOff(); UI.on = false; uiSave(); return; }      // off: silence now, and the engine unloads
    stdOnly = false;
    if (!TTS && !kEff()) return;
    if (kEff() && K.st !== "ready") {   // Enhanced: get the engine ready first, then go on the air by itself
      kAC(); if (K.st === "failed") K.st = "off";
      // coming back on by itself after a page change: on the air at once, saved Enhanced lines first (see pump)
      if (kSetUp()) { warm = Date.now(); kStart(); radioGo(); return; }
      prep = "radio"; kStart(); claimTab();
      paintRadio(); kPaint(); return;
    }
    radioGo();
  }
  function radioOff(note) {
    pinDrop();   // the pin goes when the radio does
    R.on = false; stdOnly = false; prep = ""; hush(); kHouse(); NET.started = 0;
    if (note) setCap(note); else setCap("");
    paintRadio();
  }
  function radioGo() {
    R.on = true; UI.on = true; UI.beat = Date.now(); uiSave(); claimTab(); loadVoices(); kAC();
    NET.started = 0; NET.prog = prog();
    if (gameOn() && live) radioIntro();
    paintRadio(); kTick();
  }
  let testing = 0, testOnly = "";
  const talking = () => !document.getElementById("tk-ov") && (R.on || testActive());
  // Test the booth: one line from each of the five (or one character, for ▶), in their voices. With Enhanced voices the
  // engine starts first (if it isn't running) and unloads after the test unless the radio's on.
  function radioTest(only) {
    hush(); speechDown = false; fails = 0; BADV.clear(); lastErr = "";
    testOnly = only || "";
    if (!R.on) stdOnly = false;
    if (kEff()) { K.slow = false; K.gens = []; kAC(); }
    if (kEff() && !stdOnly && K.st !== "ready" && (!only || R.ev[only])) { if (!prep) prep = "test"; if (K.st === "failed") K.st = "off"; kStart(); paintRadio(); kPaint(); return; }
    testGo();
  }
  function testGo() {
    testing = Date.now();
    const only = testOnly; testOnly = "";
    const lines = only ? [[only, only === "s" ? SYN.hello[0] : (TEST_LINES.find(([c]) => c === only) || [])[1]]] : TEST_LINES;
    lines.forEach(([ch, t], i) => { if (!t) return; const g = ch === "p" || ch === "c" || ch === "s" ? "" : ch; say(g ? "g" : ch, t, 3, { maxAge: 60000, test: true, g }); if (!i && !only) organ(2); });
  }

  // ---------- Wiring: find the game in the player, and follow it ----------
  // 📻 SBSN channel shared booth (Slip's OK, Dec 15; for Lithodora to keep or rework, see issue #851)
  // The Club Kit tells the radio its job on the 📺 Community Channel: "booth" (call the channel's game and hand each line
  // to the kit, which shares it), "listen" (say the booth's lines, write none of our own) or "off" (as before).
  const CHB = { role: "off", game: 0 };
  const chbRead = () => { const h = document.documentElement.dataset; CHB.role = h.sbxChRadio || "off"; CHB.game = Number(h.sbxChGame) || 0; };
  // A new channel game (or ⏩ Catch up to LIVE reloading it) resets the call: drop the old game, clear what was queued, and pick
  // up the new one right away (Slip, Dec 15: "a radio reset in place when changing games… especially for the driver").
  chbRead(); document.addEventListener("sbx-ch-radio", (e) => { const g0 = CHB.game; chbRead();
    if ((e && e.detail && e.detail.reset) || CHB.game !== g0) { CHB.lastSay = 0; try { if (cur) drop(); else hush(); } catch (_) {} setTimeout(() => { try { follow(); } catch (_) {} }, 400); } });
  // a booth whose radio doesn't share yet (an older kit) sends nothing: then we call it ourselves
  const chbHear = () => CHB.role === "listen" && Date.now() - (CHB.lastSay || 0) < 16000;   // booth quiet 16 s: call it ourselves
  const chbDoc = () => { if (CHB.role === "off" || !CHB.game) return null; const f = document.querySelector("#sbx-chpage [data-v] iframe"); try { const d = f && f.contentDocument; return d && d.getElementById("playlog") && new URLSearchParams(d.location.search).get("watch") == String(CHB.game) ? d : null; } catch (_) { return null; } };
  document.addEventListener("sbx-ch-say", (e) => {
    const x = (e && e.detail) || {}; if (CHB.role !== "listen" || !R.on || !x.text) return;
    if (!chbHear()) hush(); CHB.lastSay = Date.now();   // the booth's call starts: our own lines step aside
    const [w, gk] = String(x.k || "p").split(":"), who = ["p", "c", "s", "g"].includes(w) ? w : "p";
    say(who, String(x.text), 2, { chShared: true, g: gk || "", maxAge: 12000, noDep: true });
  });
  let cur = null;   // { key, id, f }
  const nameOf = (sel) => ((document.querySelector(sel) || {}).textContent || "").trim();
  async function follow() {
    const chd = chbDoc();   // 📻 channel booth/listen: the game is in the channel's frame
    const pl = chd ? chd.getElementById("playlog") : gameLog(); if (!pl) { if (cur) drop(); return; }
    const wid = chd ? CHB.game : Number(new URLSearchParams(location.search).get("watch")) || 0;
    const nm2 = (sel) => (chd ? ((chd.querySelector(sel) || {}).textContent || "").trim() : nameOf(sel));
    const a = nm2("#name-a"), h = nm2("#name-b");
    const key = wid ? "g" + wid : a && h ? "n" + a + "|" + h : "";
    if (!key || (cur && cur.key === key)) return;
    if (cur) drop();
    const id = wid || -(Math.abs([...key].reduce((x, c) => (x * 31 + c.charCodeAt(0)) | 0, 7)) % 1e9 + 1);
    if (!S.meta[id]) {
      S.meta[id] = { id, kind: "", home: h || "the home team", away: a || "the visitors" };
      if (wid) try {   // what the game is, never how it ended: no runs are read
        const g = await getJSON(`/games/${wid}`);
        S.meta[id] = { id, kind: g.kind || "", good: !!g.good_match, home: g.home_name || h || "the home team", away: g.away_name || a || "the visitors", hid: g.home_team_id, aid: g.away_team_id };
        // which side each player hits and throws from (the same reply: no extra request)
        const hands = {}, R0 = g.rosters || {};
        for (const side of ["away", "home"]) { const cs = (R0[side] && R0[side].cards) || []; if (cs.length) hands[side] = Object.fromEntries(cs.filter((c) => c && c.name && typeof c.leftHanded === "boolean").map((c) => [pName(c.name), c.leftHanded ? "left" : "right"])); }
        if (hands.away || hands.home) S.meta[id].hands = hands;
      } catch (_) {}
    }
    const me = { key, id }; me.f = chd ? { get contentDocument() { return chbDoc() || chd; }, get isConnected() { return cur === me; } } : { get contentDocument() { return document; }, get isConnected() { return cur === me; } };
    cur = me; S.air = [id];
    attachLog(me.f, id);
    if (gameOn()) { hush(); radioIntro(); NET.prog = "game"; }
    paintStage();
  }
  function drop() { hush(); delete LOG[cur.id]; delete GS[cur.id]; delete BS[cur.id]; cur = null; S.air = []; paintStage(); }

  // ---------- 🌎 The SmallBall Radio Network: what's on, wherever you are in SmallBall ----------
  // Where you are: "game" (a game in the player), "training" (the trainer) or "browse" (the rest of SmallBall).
  // What's on: "game" (play-by-play), "net" (league programming) or "" (Game Day, standing by off a game's page).
  const gamePage = () => location.pathname === "/training" && /[?&](watch|game)=\d+/.test(location.search);
  const trainerPage = () => location.pathname === "/training" && !/[?&](watch|game)=/.test(location.search);
  // The trainer is the same page as the game player, so it carries a hidden, empty #playlog (and placeholder team
  // names, "Cardinals" and "Mariners"). Only a game page, or a play log that's actually on screen, is a game.
  function gameLog() {
    const pl = document.getElementById("playlog"); if (!pl) return null;
    return gamePage() || (!trainerPage() && pl.getClientRects().length) ? pl : null;
  }
  const CTX = () => (cur || gamePage() || gameLog() ? "game" : trainerPage() ? "training" : "browse");
  const catOn = (k) => !R.cats || R.cats[k] !== false;
  const gameOver = () => { const b = cur && BS[cur.id]; return !!(b && b.final && Date.now() - (b.finalAt || 0) > 45000); };
  function prog() {
    const c = CTX();
    if (R.mode === "game") return c === "game" && catOn("game") ? "game" : "";
    if (R.mode === "league") return "net";
    return c === "game" && catOn("game") && !gameOver() ? "game" : "net";
  }
  const gameOn = () => R.on && prog() === "game";
  function progLabel() {
    if (prep === "radio") return "Tuning in the station…";
    if (!R.on) return resumeWait ? "Back on the air at your next click" : "Off the air";
    const p = prog(), c = CTX(), m = S.meta[S.air[0]];
    if (p === "game") return "🎙️ Game Day" + (m ? ` · ${spk(m.away)} at ${spk(m.home)}` : "");
    if (p === "") return "🎙️ Game Day · standing by for a ballgame";
    if (c === "training" && R.mode === "auto") return "🏋️ The training show · and around the league";
    return c === "game" && gameOver() ? "🌎 Postgame: around the league" : "🌎 Around the League";
  }

  // Lines the network says. Fixed ones (no names or numbers) are pre-recorded with the Enhanced voices, like the rest.
  const DAYPART = () => { const h = new Date().getHours(); return h < 12 ? "this morning" : h < 17 ? "this afternoon" : h < 21 ? "this evening" : "tonight"; };
  const DAYPARTS = ["this morning", "this afternoon", "this evening", "tonight"];
  // The network's own lines (radio/dialogue/network.js)
  const N_ = (k) => NETL[k] || [];
  const STATION = N_("station").concat(texts("net.station")), STATION_C = N_("stationC"), OPEN_BROWSE = N_("openBrowse"), OPEN_TRAIN = N_("openTrain"), OPEN_C = N_("openC");
  const TRANS_OUT = N_("transOut"), TRANS_BACK = N_("transBack"), TRANS_BACK0 = N_("transBack0"), TRANS_NEXT = N_("transNext").concat(texts("net.transNext")), POSTGAME = N_("postgame");
  const SCORE_OPEN = N_("scoreOpen"), FINAL_OPEN = N_("finalOpen"), HANDOFF_HILL = N_("handoffHill"), HANDOFF_TOUR = N_("handoffTour");
  // The fixed network lines, for pre-recording (kLines).
  function netFixed() {
    const out = [];
    STATION.forEach((t) => out.push(["p", t])); STATION_C.forEach((t) => out.push(["c", t]));
    [...OPEN_BROWSE, ...OPEN_TRAIN, ...TRANS_OUT, ...TRANS_BACK0, ...TRANS_NEXT, ...POSTGAME, ...SCORE_OPEN, ...HANDOFF_TOUR].forEach((t) => out.push(["p", t]));
    TRANS_BACK.forEach((t) => PARK_NAMES.forEach((park) => out.push(["p", fill(t, { park })])));
    HANDOFF_HILL.forEach((t) => DAYPARTS.forEach((dp) => out.push(["p", fill(t, { dp })])));
    ["the BigLeague", "the Pro Leagues", "First League", "Second League", "Third League"].forEach((where) => FINAL_OPEN.forEach((t) => out.push(["p", fill(t, { where })])));
    OPEN_C.forEach((t) => out.push(["c", t]));
    Object.values(REACT).forEach((a) => a.forEach((t) => out.push(["c", t])));
    return out;
  }

  // What's been reported, kept for a day across pages and tabs, so nothing is announced twice.
  const SAIDK = "sbx-radio-said";
  let SAID = {};
  const saidLoad = () => { try { SAID = JSON.parse(localStorage.getItem(SAIDK) || "{}") || {}; } catch (_) { SAID = {}; } };
  const wasSaid = (k, ttl) => { const t = SAID[k]; return !!t && Date.now() - t < (ttl || 864e5); };
  function markSaid(keys) {
    saidLoad(); const now = Date.now();
    for (const k of [].concat(keys)) SAID[k] = now;
    for (const k of Object.keys(SAID)) if (now - SAID[k] > 864e5) delete SAID[k];
    try { localStorage.setItem(SAIDK, JSON.stringify(SAID)); } catch (_) {}
  }
  // Each club's place in its Pro League over time (for "...move into third place"), kept a few days.
  const STANDK = "sbx-radio-stand";
  let STAND = {}; try { STAND = JSON.parse(localStorage.getItem(STANDK) || "{}") || {}; } catch (_) { STAND = {}; }

  const DETK = "sbx-radio-det";
  const NET = { snap: null, at: 0, loadAt: 0, started: 0, prog: "", lastStory: 0, lastTalk: 0, lastId: 0, lastCat: "", breakAt: 0, det: (() => { try { return JSON.parse(sessionStorage.getItem(DETK) || "{}") || {}; } catch (_) { return {}; } })(), detAt: 0, tr: {}, trAt: 0, trSum: 0 };
  // The kit (kit.js) answers with what SmallCast already loaded: no requests of the radio's own for any of it.
  function netSnap(load) {
    let got = "";
    const h = (e) => { got = typeof e.detail === "string" ? e.detail : ""; };
    document.addEventListener("sbx-news", h);
    try { document.dispatchEvent(new CustomEvent("sbx-news-req", { detail: load ? "load" : "" })); } catch (_) {}
    document.removeEventListener("sbx-news", h);
    let d = null; try { d = got ? JSON.parse(got) : null; } catch (_) { d = null; }
    if (d) { d.got = Date.now(); NET.snap = d; NET.at = Date.now(); standTrack(d); }
    return NET.snap;
  }
  function netRefresh() {
    const now = Date.now(), load = now - NET.loadAt > 60000;
    if (load) NET.loadAt = now;
    netSnap(load);
    if (catOn("live") && now - NET.detAt > 90000) netDetailNext();
  }
  const LVN = ["", "First League", "Second League", "Third League", "Fourth League", "Fifth League", "Sixth League", "Seventh League"];
  const sNow = (d) => (d && d.now ? d.now + (Date.now() - d.got) : Date.now());   // the server's clock
  const isOwn = (d, id) => !!d && (d.own || []).includes(String(id));
  function proOf(d, team) {
    const P = d && d.season && d.season.pro; if (!P) return null;
    for (const lv of Object.keys(P)) { const L = P[lv] || []; const i = L.findIndex((r) => String(r.team_id) === String(team)); if (i >= 0) return { lv: +lv, rank: i + 1, row: L[i], n: L.length }; }
    return null;
  }
  function standTrack(d) {
    const P = d.season && d.season.pro; if (!P) return;
    const now = Date.now(); let ch = false;
    for (const lv of Object.keys(P)) (P[lv] || []).forEach((r, i) => {
      const id = String(r.team_id), h = STAND[id] || (STAND[id] = []), last = h[h.length - 1];
      if (!last || last[0] !== +lv || last[1] !== i + 1 || now - last[2] > 36e5) { h.push([+lv, i + 1, now]); if (h.length > 6) h.shift(); ch = true; }
    });
    if (ch) {
      for (const id of Object.keys(STAND)) if (now - STAND[id][STAND[id].length - 1][2] > 4 * 864e5) delete STAND[id];
      try { localStorage.setItem(STANDK, JSON.stringify(STAND)); } catch (_) {}
    }
  }
  const nm2 = (s) => spk(String(s || "").replace(/\s*-XsT-\s*$/, ""));
  const num = (n) => (n <= 10 ? say1(n) : String(n));
  const runs = (n) => (n === 1 ? "one-run" : n <= 10 ? say1(n) + "-run" : n + "-run");
  const aired = (d, x) => { const u = d.aired && d.aired[x.game_id]; return u ? u <= sNow(d) : Date.parse(x.finished_at) + 30 * 60000 <= sNow(d); };
  const where0 = (d, x) => (x.tour ? "the " + x.tour.replace(/^the\s+/i, "") : x.kind === "pro" ? (LVN[(proOf(d, x.home_team_id) || {}).lv] || "the Pro Leagues") : x.kind === "big" ? "the BigLeague" : "an exhibition");

  // ---- Live games: the site's own live bar (your clubs' games, with the score as it airs) and, for a couple of games
  // that matter to you, the same estimate SmallBall's bar makes from the game's line score and how far it has aired.
  function liveBar() {
    return [...document.querySelectorAll("#livebar .lb-row")].map((r) => {
      const id = +(((r.getAttribute("href") || "").match(/watch=(\d+)/) || [])[1] || r.dataset.game || 0);
      const bs = r.querySelectorAll(".lb-game b"), sc = /(\d+)\D+(\d+)/.exec((r.querySelector(".lb-sc") || {}).textContent || "");
      const inn = ((r.querySelector(".lb-inn") || {}).textContent || "").split("·"), over = r.classList.contains("over") || /final/i.test(inn[0] || "");
      return { id, away: (bs[0] || {}).textContent || "", home: (bs[1] || {}).textContent || "", am: !!(bs[0] && bs[0].classList.contains("mine")), hm: !!(bs[1] && bs[1].classList.contains("mine")), a: sc ? +sc[1] : null, h: sc ? +sc[2] : null, inn: (inn[0] || "").trim(), kind: (inn[1] || "").trim(), over };
    }).filter((x) => x.id && x.away && x.home && x.a != null);
  }
  async function netDetailNext() {
    const d = NET.snap; if (!d || !d.games) return;
    const now = sNow(d), bar = new Set(liveBar().map((x) => x.id)), watching = cur ? cur.id : 0, why = d.why || {};
    for (const k of Object.keys(NET.det)) if (NET.det[k].until && NET.det[k].until < now - 60000) delete NET.det[k];
    if (Object.keys(NET.det).length >= 3) return;
    const pick = d.games.filter((x) => x.finished_at && now - Date.parse(x.finished_at) < 20 * 60000 && x.kind !== "exhibition" && !bar.has(x.game_id) && x.game_id !== watching && !NET.det[x.game_id])
      .map((x) => ({ x, s: Math.max((why[x.away_team_id] || {}).s || 0, (why[x.home_team_id] || {}).s || 0, x.tour ? 90 : 0, x.kind === "pro" ? 35 : 0) }))
      .filter((r) => r.s >= 30).sort((p, q) => q.s - p.s)[0];
    if (!pick) return;
    NET.detAt = Date.now();
    try {
      const g = await getJSON(`/games/${pick.x.game_id}`), r = g.result || {};
      NET.det[pick.x.game_id] = { id: pick.x.game_id, fin: Date.parse(g.finished_at), pre: Number(g.pregame_ms ?? r.pregame_ms ?? 60000), live: Number(r.live_ms) || 0, inns: Math.max(9, r.innings || 9), line: r.line || null,
        until: Date.parse(g.live_until || "") || 0, park: g.park_id, lv: g.league_id, kind: g.kind, away: g.away_name, home: g.home_name, aid: g.away_team_id, hid: g.home_team_id, tour: pick.x.tour || "", s: pick.s };
      try { sessionStorage.setItem(DETK, JSON.stringify(NET.det)); } catch (_) {}
    } catch (_) {}
  }
  const sum = (a, n) => (a || []).slice(0, n).reduce((x, y) => x + (Number(y) || 0), 0);
  function whereNow(g, now) {   // SmallBall's live bar, same arithmetic: the showing runs at an even pace
    if (!g.line || !g.live) return null;
    const into = now - g.fin - g.pre, total = Math.max(1, g.live - g.pre);
    if (into < 0) return { start: true, a: 0, h: 0 };
    if (into >= total) return null;
    const hh = Math.min(g.inns * 2 - 1, Math.floor((into / total) * g.inns * 2)), inn = Math.floor(hh / 2) + 1, top = hh % 2 === 0;
    return { inn, top, a: sum(g.line.away, inn - 1) + (top ? 0 : Number(g.line.away[inn - 1]) || 0), h: sum(g.line.home, inn - 1) };
  }
  function liveState(A, H, a, h, inn, start) {
    if (start) return `the ${A} and the ${H} are just getting under way`;
    const at = inn ? ` in the ${ord(inn)}` : "";
    if (a === h) return a ? `it's tied at ${num(a)} between the ${A} and the ${H}${at}` : `it's scoreless between the ${A} and the ${H}${at}`;
    const lead = a > h ? A : H, m = Math.abs(a - h);
    return pickFresh("lvst", [`the ${lead} are holding onto a ${runs(m)} lead${at}`, `the ${lead} are up ${num(Math.max(a, h))} to ${num(Math.min(a, h))}${at}`, `it's the ${lead} in front, ${num(Math.max(a, h))} to ${num(Math.min(a, h))}${at}`]);
  }

  // ---- The stories: everything the network could report right now, each with a key (never twice), a category and a score
  function netStories() {
    const d = NET.snap, out = []; if (!d) return out;
    saidLoad();
    const now = sNow(d), why = d.why || {}, names = d.names || {}, ctx = CTX(), dp = DAYPART();
    const add = (key, cat, score, lines, ttl, key2) => { if (!catOn(cat) || wasSaid(key, ttl)) return; out.push({ key, cat, score, lines, key2 }); };
    const clubName = (id, fb) => nm2(names[id] || fb || "");
    const watching = cur ? cur.id : 0;
    // 🧢 + 📰 finals: your clubs' first (from the live bar the moment SmallBall shows them final), then games that matter to you
    const barRows = liveBar();
    for (const r of barRows) {
      if (r.id === watching) continue;
      const A = nm2(r.away), H = nm2(r.home), mine = r.am || r.hm;
      if (r.over) {
        if (!mine) continue;
        const us = r.am ? A : H, them = r.am ? H : A, ua = r.am ? r.a : r.h, ta = r.am ? r.h : r.a;
        const res = ua > ta ? `a ${num(ua)} to ${num(ta)} win over the ${them}` : ua < ta ? `a ${num(ta)} to ${num(ua)} loss to the ${them}` : `a ${num(ua)} to ${num(ta)} tie with the ${them}`;
        const kw = /pro/i.test(r.kind) ? "league" : /big/i.test(r.kind) ? "BigLeague" : "exhibition";
        add("fin:" + r.id, "club", 100, [["p", pickFresh("finmine", [`Your ${us} have just completed their latest ${kw} game: ${res}.`, `A final for one of yours: the ${us}, ${res}.`, `Word from your clubhouse: the ${us} are done, ${res}.`])], ["c", pickFresh(ua >= ta ? "rmw" : "rml", ua >= ta ? REACT.mineW : REACT.mineL), 0.6]]);
        continue;
      }
      const lw = /pro/i.test(r.kind) ? "the Pro Leagues" : /big/i.test(r.kind) ? "the BigLeague" : "an exhibition", inn = +((/(\d+)/.exec(r.inn) || [])[1] || 0);
      const key = "lv:" + r.id + ":" + (inn || 0);
      if (wasSaid("lvg:" + r.id, 5 * 60000)) continue;
      let line;
      if (mine) {
        const us = r.am ? A : H, them = r.am ? H : A, ua = r.am ? r.a : r.h, ta = r.am ? r.h : r.a, at = inn ? ` in the ${ord(inn)}` : "";
        line = /start/i.test(r.inn) ? `Your ${us} are just getting under way against the ${them}.` : ua > ta ? `Your ${us} are on the air right now, holding onto a ${runs(ua - ta)} lead over the ${them}${at}.` : ua < ta ? `Your ${us} are on the air right now, down ${num(ta)} to ${num(ua)} against the ${them}${at}.` : `Your ${us} are on the air right now, tied at ${num(ua)} with the ${them}${at}.`;
      } else line = `Meanwhile, over in ${lw}, ${liveState(A, H, r.a, r.h, inn, /start/i.test(r.inn))}.`;
      add(key, mine ? "club" : "live", mine ? 85 : 50, [["p", line]], 0, "lvg:" + r.id);
    }
    for (const g of Object.values(NET.det)) {
      if (g.id === watching || wasSaid("lvg:" + g.id, 6 * 60000)) continue;
      const w = whereNow(g, now); if (!w) continue;
      const A = nm2(g.away), H = nm2(g.home), lw = g.tour ? "the " + g.tour.replace(/^the\s+/i, "") : g.kind === "pro" ? LVN[g.lv] || "the Pro Leagues" : "the BigLeague";
      const key = "lv:" + g.id + ":" + (w.start ? 0 : w.inn);
      if (wasSaid(key)) continue;
      const it = { key, cat: "live", score: Math.min(80, g.s), lines: [["p", `${pickFresh("lvop", ["Meanwhile, over in", "Over in", "Elsewhere, in"])} ${lw}, ${liveState(A, H, w.a, w.h, w.inn, w.start)}.`]], key2: "lvg:" + g.id };
      if (catOn("live")) out.push(it);
    }
    for (const x of d.games || []) {
      if (!x.finished_at || x.game_id === watching) continue;
      const fin = Date.parse(x.finished_at); if (now - fin > 3 * 36e5 || !aired(d, x)) continue;
      const ma = isOwn(d, x.away_team_id), mh = isOwn(d, x.home_team_id), mine = ma || mh;
      if (x.kind === "exhibition" && !mine) continue;
      let s = Math.max((why[x.away_team_id] || {}).s || 0, (why[x.home_team_id] || {}).s || 0);
      if (x.tour) s = Math.max(s, 90); if (mine) s = 100; if (!s) s = x.kind === "pro" ? 25 : x.good_match ? 8 : 0;
      if (!s) continue;
      const A = nm2(x.away_name), H = nm2(x.home_name), a = +x.away_runs || 0, h = +x.home_runs || 0;
      if (!isFinite(a) || !isFinite(h)) continue;
      const homeW = h > a, W = homeW ? H : A, L = homeW ? A : H, w = Math.max(a, h), l = Math.min(a, h), m = w - l, wid = homeW ? x.home_team_id : x.away_team_id;
      const lines = [];
      if (mine && !(ma && mh)) {
        const us = ma ? A : H, them = ma ? H : A, ua = ma ? a : h, ta = ma ? h : a;
        const res = ua > ta ? `a ${num(ua)} to ${num(ta)} win over the ${them}` : ua < ta ? `a ${num(ta)} to ${num(ua)} loss to the ${them}` : `a ${num(ua)} all tie with the ${them}`;
        const kw = x.tour ? "tournament" : x.kind === "pro" ? "league" : x.kind === "big" ? "BigLeague" : "exhibition";
        lines.push(["p", pickFresh("finmine", [`Your ${us} have just completed their latest ${kw} game: ${res}.`, `A final for one of yours: the ${us}, ${res}.`, `Word from your clubhouse: the ${us} are done, ${res}.`])]);
        lines.push(["c", pickFresh(ua >= ta ? "rmw" : "rml", ua >= ta ? REACT.mineW : REACT.mineL), 0.6]);
      } else {
        const wh = where0(d, x), verb = a === h ? "" : l === 0 ? "blanked" : m >= 8 ? pickFresh("vb", ["rolled past", "routed", "ran away from"]) : m === 1 ? pickFresh("v1", ["edged", "held off", "slipped past"]) : pickFresh("vn", ["beat", "took down", "topped"]);
        const body = a === h ? `The ${A} and the ${H} finished tied at ${num(a)}.` : `The ${W} ${verb} the ${L}, ${num(w)} to ${num(l)}.`;
        lines.push(["p", (Math.random() < 0.6 ? fill(pickFresh("fop", FINAL_OPEN), { where: wh }) + " " : `Final from ${wh}${x.tlbl ? `, ${x.tlbl}` : ""}: `) + body]);
        const react = l === 0 && w ? "shutout" : m >= 10 ? "blowout" : m === 1 ? "close" : w + l >= 25 ? "slug" : x.tour ? "tour" : "";
        if (react) lines.push(["c", pickFresh("r" + react, REACT[react]), 0.5]);
      }
      // "With that victory, the City Watch move into third place": only when the standings say so, and this is their latest game
      const P = a !== h && x.kind === "pro" ? proOf(d, wid) : null, hist = P && STAND[String(wid)];
      if (P && hist && catOn("standings")) {
        const before = hist.filter((e) => e[2] < fin).pop(), latest = !(d.games || []).some((y) => y.game_id !== x.game_id && Date.parse(y.finished_at) > fin && (y.home_team_id === wid || y.away_team_id === wid));
        if (before && before[0] === P.lv && P.rank < before[1] && latest) lines.push(["p", `With that victory, the ${W} move into ${ord(P.rank)} place in ${LVN[P.lv]}.`]);
      }
      add("fin:" + x.game_id, mine ? "club" : "finals", s, lines);
    }
    // 🏆 tournaments: sign-ups closing, start times, under way, winners
    for (const t of d.tour || []) {
      const T = String(t.name || "").trim(); if (!T || !t.slug) continue;
      const clock = (ms) => new Date(ms).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      const tn = (ms) => { const dd = new Date(ms), td = new Date(); return dd.toDateString() === td.toDateString() ? (dd.getHours() >= 17 ? "tonight's " : "today's ") : ""; };
      if (t.status === "signups" && t.signupClose > now && t.signupClose - now < 3 * 36e5) {
        const m = (t.signupClose - now) / 60000, b = m <= 20 ? "15" : m <= 40 ? "30" : m <= 75 ? "60" : "3h", mm = Math.max(5, Math.round(m / 5) * 5);
        add(`tr:close:${t.slug}:${b}`, "tourney", m <= 40 ? 80 : 60, [["p", m <= 75 ? `Registration for ${tn(t.start || t.signupClose)}${T} closes in ${mm} minutes.${t.clubs ? ` ${capF(num(+t.clubs))} club${+t.clubs === 1 ? " is" : "s are"} in so far.` : ""}` : `Sign-ups are open for ${tn(t.start || t.signupClose)}${T}, until ${clock(t.signupClose)}.`]]);
      }
      if (t.start > now && t.start - now < 6 * 36e5 && t.status !== "live") add(`tr:start:${t.slug}:${t.start}`, "events", 45, [["p", `${capF(tn(t.start))}${T} gets under way at ${clock(t.start)}.`]], 2 * 36e5);
      if (t.status === "live") add(`tr:live:${t.slug}:${Math.floor(now / (2 * 36e5))}`, "tourney", 50, [["p", pickFresh("hot", HANDOFF_TOUR)], ["c", `${T} is under way right now${t.clubs ? `, with ${num(+t.clubs)} clubs in the field` : ""}.`], ["c", pickFresh("rtour", REACT.tour), 0.4]]);
      const champ = t.champ && (typeof t.champ === "string" ? t.champ : t.champ.n || t.champ.name), runner = t.runner && (typeof t.runner === "string" ? t.runner : t.runner.n || t.runner.name);
      if (t.status === "done" && champ && t.finished && now - t.finished < 864e5) add(`tr:done:${t.slug}`, "tourney", 75, [["p", `We have a champion: ${nm2(champ)} won ${T}${runner ? `, beating ${nm2(runner)} in the final` : ""}.`]]);
    }
    // ⛰️ the Hill: the champion's run, new kings, recent title fights and ladder moves, your clubs on the ladder
    const Hl = d.hill;
    if (Hl) {
      const byOwner = {}; for (const p of [Hl.ace].concat(Hl.ladder || []).filter(Boolean)) byOwner[p.name] = p;
      const cl = (owner) => { const p = byOwner[owner]; return p ? `the ${nm2(p.club)}` : String(owner || "").trim(); };
      const hand = () => (Math.random() < 0.5 ? [["p", fill(pickFresh("hoh", HANDOFF_HILL), { dp })]] : []);
      const ace = Hl.ace, since = ace && Date.parse(ace.since || "");
      if (ace && ace.club && since && now - since < 3 * 36e5 && (ace.rdef || 0) <= 1) add(`hl:new:${ace.clubId}:${ace.since}`, "hill", 70, [...hand(), ["c", `There's a new king of the Hill: ${ace.name}'s ${nm2(ace.club)} have taken the top spot.`], ["c", pickFresh("rhill", REACT.hill), 0.4]]);
      else if (ace && ace.club && (ace.rdef || ace.defenses || 0) >= 3) { const n = ace.rdef || ace.defenses, hh = hand(); add(`hl:ace:${ace.clubId}:${n}`, "hill", 40, [...hh, [hh.length ? "c" : "p", `The ${nm2(ace.club)} continue their impressive run atop the Hill: ${num(n)} straight title defenses.`], ["c", pickFresh("rhill", REACT.hill), 0.35]], 6 * 36e5); }
      for (const mt of (Hl.matches || []).slice(0, 6)) {
        const at = Date.parse(mt.date || ""); if (!at || now - at > 3 * 36e5 || !mt.game) continue;
        const sc = mt.wr != null && mt.lr != null ? `, ${num(+mt.wr)} to ${num(+mt.lr)}` : "", tk = /takes #(\d+)/.exec(mt.outcome || "");
        const t = /title/i.test(mt.type || "") ? `On the Hill, ${cl(mt.w)} turned back ${cl(mt.l)} in a title defense${sc}.` : tk ? `On the Hill ladder, ${cl(mt.w)} beat ${cl(mt.l)}${sc}, and take over the number ${num(+tk[1])} spot.` : `${capF(cl(mt.w))} beat ${cl(mt.l)} on the Hill${sc}.`;
        add("hl:m:" + mt.game, "hill", /title/i.test(mt.type || "") ? 45 : 35, [["p", t]]);
      }
      for (const p of Hl.ladder || []) if (isOwn(d, p.clubId)) add(`hl:mine:${p.clubId}:${p.rank}:${new Date().toDateString()}`, "club", 55, [["p", `Your ${nm2(p.club)} hold number ${num(+p.rank)} on the Hill ladder, at ${num(+p.w)} and ${num(+p.l)}.`]]);
      const he = Date.parse(Hl.seasonEnd || ""); if (he > now && he - now < 3 * 864e5) { const dd = Math.ceil((he - now) / 864e5); add(`ev:hill:${dd}`, "events", 25, [["p", `The Hill's season wraps up in ${dd === 1 ? "just a day" : num(dd) + " days"}.`]]); }
    }
    // 📊 standings and the season clock
    const S0 = d.season, P = S0 && S0.pro, day = new Date().toDateString();
    if (P) {
      for (const lv of Object.keys(P)) {
        const L = P[lv] || []; if (L.length < 2) continue;
        const t1 = L[0], t2 = L[1], gap = (t1.wins - t1.losses - (t2.wins - t2.losses)) / 2, mineIn = L.some((r) => isOwn(d, r.team_id));
        add(`st:top:${lv}:${t1.team_id}:${day}`, "standings", (mineIn ? 45 : 22) - +lv, [["p", `Up in ${LVN[lv]}, the ${nm2(t1.name)} sit on top at ${num(t1.wins)} and ${num(t1.losses)}${gap <= 1 ? `, with the ${nm2(t2.name)} right on their heels` : ""}.`], ["c", pickFresh("rst", REACT.stand), 0.25]]);
        L.forEach((r, i) => { if (isOwn(d, r.team_id) && i > 0) add(`st:mine:${r.team_id}:${lv}:${i + 1}:${day}`, "club", 60, [["p", `Your ${nm2(r.name)} sit ${ord(i + 1)} in ${LVN[lv]}, at ${num(r.wins)} and ${num(r.losses)}.`]]); else if (isOwn(d, r.team_id)) add(`st:mine:${r.team_id}:${lv}:1:${day}`, "club", 70, [["p", `Your ${nm2(r.name)} are on top of ${LVN[lv]} at ${num(r.wins)} and ${num(r.losses)}. Keep it up.`]]); });
      }
    }
    if (S0 && S0.big && S0.big[0]) { const b = S0.big[0]; add(`st:big:${b.team_id}:${day}`, "standings", 15, [["p", `Over in the BigLeague, the ${nm2(b.name)} lead the way with ${b.wins} wins.`]]); }
    if (S0 && S0.season && S0.season.closes_at) {
      const left = Date.parse(S0.season.closes_at) - now, dd = Math.ceil(left / 864e5), sn = S0.season.name || "the season";
      if (left > 0 && dd <= 3) {
        const tight = P ? Object.keys(P).filter((lv) => { const L = P[lv] || []; return L.length >= 3 && L[0].wins - L[2].wins <= 3; }).length : 0;
        add(`ev:end:${sn}:${dd}`, "events", 50, [["p", `We're approaching the end of ${sn}: ${dd === 1 ? "just one day" : num(dd) + " days"} to go${tight >= 2 ? `, and in ${num(tight)} of the Pro Leagues the top three are within three wins of each other` : ""}.`]]);
      } else if (left > 0) add(`ev:days:${sn}:${dd}`, "events", 12, [["p", `${capF(num(dd))} days left in ${sn}.`]]);
    }
    // 🏋️ training: the Trainer's Assistant's live gains on the trainer, summed up per man (never every single point)
    if (d.train && d.train.length) {
      for (const e of d.train) {
        if (e.at <= NET.trAt) continue; NET.trAt = Math.max(NET.trAt, e.at);
        const P0 = NET.tr[e.pid] || (NET.tr[e.pid] = { name: pName(e.name), team: e.team, g: {}, ms: null, n: 0 });
        P0.g[e.k] = (P0.g[e.k] || 0) + Math.max(0, e.to - e.from); P0.n += Math.max(0, e.to - e.from); P0.last = e.at;
        if (Math.floor(e.to / 10) > Math.floor(e.from / 10)) P0.ms = { k: e.k, to: e.to };
        NET.trSum += Math.max(0, e.to - e.from);
      }
      const SKW = { Pitching: ["on the mound", "pitching"], Catching: ["with the glove", "catching"], Throwing: ["with the arm", "throwing"], Running: ["on the basepaths", "running"], "Bat Skill": ["at the plate", "bat skill"], "Bat Power": ["at the plate", "batting power"], "Bat Contact": ["at the plate", "contact"] };
      const tw = ctx === "training" ? 30 : -30;
      for (const [pid, P0] of Object.entries(NET.tr)) {
        const n = String(P0.name || "").replace(/\*+|\(P\)/g, "").trim().split(/\s+/).pop(); if (!n || !P0.n) continue;
        if (P0.ms) { const [, sk] = SKW[P0.ms.k] || ["", P0.ms.k.toLowerCase()]; add(`trm:${pid}:${P0.ms.k}:${P0.ms.to}`, "training", 75 + tw, [["p", `Mark it down, folks: ${n} just reached ${P0.ms.to} in ${sk}.`], ["c", pickFresh("rtr", REACT.train), 0.5]]); continue; }
        const [k, v] = Object.entries(P0.g).sort((a, b) => b[1] - a[1])[0], [wh, sk] = SKW[k] || ["", String(k).toLowerCase()];
        const part = dp === "tonight" ? "night" : dp.replace("this ", "");
        const t = v === 1 ? pickFresh("tr1", [`${n} is having a productive ${part} ${wh}, picking up another point in ${sk}.`, `Another point in ${sk} for ${n}. Good work ${wh}.`])
          : pickFresh("trn", [`${n} is putting in the work ${wh}: up ${num(v)} in ${sk} this session.`, `${n} has picked up ${num(v)} points in ${sk} this session. That's a productive ${part}.`]);
        add(`trn:${pid}:${Math.floor(P0.n / 2)}`, "training", 55 + tw, [["p", t], ["c", pickFresh("rtr", REACT.train), 0.3]]);
      }
      if (NET.trSum >= 5 && ctx === "training") {
        const best = Object.values(NET.tr).sort((a, b) => b.n - a.n)[0], bn = best && String(best.name || "").replace(/\*+|\(P\)/g, "").trim().split(/\s+/).pop();
        const club = best && clubName(best.team, "");
        add(`trs:${Math.floor(Date.now() / (12 * 60000))}`, "training", 50, [["p", `Training report from the practice field: ${num(NET.trSum)} skill points so far this session${club ? ` for the ${club}` : ""}${bn ? `, led by ${bn} with ${num(best.n)}` : ""}.`]]);
      }
    }
    // 🏋️ the session on the trainer (the Trainer's Assistant's numbers): TP spent for skill gained, and who's run dry
    const Se = ctx === "training" && catOn("training") && d.sess;
    if (Se && Se.spent >= 10) {
      const club = nm2(Se.name || clubName(Se.team, "")), per = Se.gains ? Se.spent / Se.gains : 0;
      add(`tps:${Se.team}:${Se.at}:${Math.floor(Se.spent / 50)}`, "training", 60, [["p", pickFresh("tps", [
        `Training report on the ${club}: ${num(Se.spent)} TP spent this session, for ${num(Se.gains)} skill point${Se.gains === 1 ? "" : "s"}. ${num(Se.left)} TP left in the tank.`,
        `Let's check the ledger at the practice field. The ${club} have put ${num(Se.spent)} TP to work and picked up ${num(Se.gains)} skill point${Se.gains === 1 ? "" : "s"}, with ${num(Se.left)} TP still to spend.`])],
        ["c", per && per < 2.5 ? pickFresh("tpg", REACT.tpgood) : pickFresh("tpb", REACT.tpslow), 0.5]]);
    }
    if (Se && Se.dry && Se.dry.length >= 2) {
      const ns = Se.dry.map((n) => String(n).replace(/\*+|\(P\)/g, "").trim().split(/\s+/).pop()).filter(Boolean).slice(0, 3);
      if (ns.length >= 2) add(`tpd:${Se.team}:${Se.at}:${ns.join(",")}`, "training", 58, [["p", `Running on empty out there: ${ns.slice(0, -1).join(", ")} and ${ns[ns.length - 1]} are about out of TP.`], ["c", pickFresh("tpdc", REACT.tpdry), 0.5]]);
    }
    return out;
  }
  // The best story right now: what matters most to you, fresh, and not the same kind of thing twice running.
  function netPick(noTrain) {
    const all = netStories().filter((s) => !(noTrain && (s.cat === "training"))).filter((s) => s.lines.length);
    NET.backlog = all.filter((s) => s.score >= 30).length;
    if (!all.length) return null;
    const ctx = CTX();
    all.forEach((s) => { s.w = s.score + (s.cat === NET.lastCat ? -15 : 0) + (ctx === "training" && s.cat === "training" ? 15 : 0) + Math.random() * 12; });
    all.sort((a, b) => b.w - a.w);
    const top = all[0];
    // a scoreboard roundup when several finals are waiting
    const fins = all.filter((s) => s.cat === "finals" && /^fin:/.test(s.key));
    if (top.cat === "finals" && fins.length >= 3 && Math.random() < 0.5) {
      const pick3 = fins.slice(0, 3), lines = [["p", pickFresh("sbo", SCORE_OPEN)]];
      for (const s of pick3) lines.push(["p", s.lines[0][1].replace(/^(We have a final coming in from|A final just came across the wire from|Got a final for you from) [^.]*\.\.\. /, "").replace(/^Final from [^:]*: /, "")]);
      return { key: pick3.map((s) => s.key), cat: "finals", lines };
    }
    return top;
  }
  const nsay = (who, text, o) => say(who, text, 1, Object.assign({ maxAge: 70000, news: true }, o || {}));
  // A report and the booth's reaction to it go out as one conversation: no reaction to a report that wasn't heard.
  const NOPT = { kind: "news", news: true, pri: 1, maxAge: 70000, step: 4000, hold: 20000 };
  function netLines(st, o) {
    const keys = [].concat(st.key, st.key2 || []);
    markSaid(keys);
    const lines = [];
    if (!o && NET.lastStory && Date.now() - NET.lastStory < 4 * 60000 && NET.lastCat && NET.lastCat !== st.cat && Math.random() < 0.35) lines.push(["p", pickFresh("tnx", TRANS_NEXT)]);
    for (const [w, t, odds] of st.lines) { if (odds != null && (!quipOdds() || Math.random() > odds)) continue; lines.push([w, t]); }
    NET.lastStory = Date.now(); NET.lastCat = st.cat;
    return lines;
  }
  function netAir(st, o) { talk(netLines(st, o), Object.assign({}, NOPT, o || {})); }
  function stationId() {
    NET.lastId = Date.now();
    const lines = [["p", pickFresh("sid", STATION)]];
    if (Math.random() < 0.4) lines.push(["c", pickFresh("sidc", STATION_C)]);
    talk(lines, Object.assign({}, NOPT, { kind: "station" }));
  }
  function netOpen() {
    NET.started = Date.now(); NET.lastId = Date.now();
    const ctx = CTX(), lines = [];
    if (NET.prog === "game") lines.push(["p", pickFresh("pg", POSTGAME)]);
    else { lines.push(["p", pickFresh(ctx === "training" ? "otr" : "obr", ctx === "training" && R.mode === "auto" ? OPEN_TRAIN : OPEN_BROWSE)]); if (R.quips !== "off" && catOn("talk")) lines.push(["c", pickFresh("oc", OPEN_C)]); }
    talk(lines, Object.assign({}, NOPT, { kind: "station" }));
    NET.prog = "net";
    NET.lastStory = Date.now() - 60000;
  }
  // Off the game: the booth's own conversation (the network's, the ballpark's banter, and with Booth humor: Comedy now
  // and then one of Mack's punchlines), a piece of SmallBall lore, or one of Dewey's quiet lines.
  function netTalk() {
    NET.lastTalk = Date.now();
    const x = { inGame: false, vars: {} }, roll = Math.random();
    if (roll < 0.4 && routineOk(false)) {
      const cats = R.humor === "comedy" && Math.random() < 0.3 ? ["net.banter", "comedy.mack"] : Math.random() < 0.6 ? "net.banter" : ["net.banter", "banter"];
      const c = convOf(cats, {}, x);
      if (c) { talk(c.lines, Object.assign({}, NOPT, { id: c.id, kind: "netbanter", topic: c.topic, step: 6000, hold: 15000 })); return; }
    }
    if (roll < 0.75) { const t = pickFresh("lore", LORE); if (t) nsay(loreWho(t), t); return; }
    const l = lineOf("banter.idle", {}, x, { rest: 20 * 60000, filter: (e) => !e.needs && !/pitcher|wave|third row|organist|binoculars|popcorn|keep score|grounds crew/i.test(e.t) });
    if (l && (l.e.humor !== "comedy" || routineOk(false))) nsay(l.who, l.t, { lid: l.id, kind: "quip" });
  }
  // ---- 🔥 Fans' hot takes: Mack reads one, Dewey reacts ----
  // Fans send them at smallball.club/hottakes and Slip approves each one; only approved takes come back, with the name
  // already cut to what may be read out. One at most every 20 to 30 minutes, at a half-inning break (Automatic) or between
  // the network's stories, and the same take not again within a day. What's been heard is in the booth's memory
  // (sbx-radio-hist-v1: "take:<id>" and "topic:hottake"), so it holds across pages and tabs.
  const TAKES_URL = "https://smallball-bot.bamafan425.workers.dev/hottakes", TAKESK = "sbx-radio-takes";
  const TAKE = { at: 0, list: [], tried: 0, busy: false };
  const TAKE_GAP = { quiet: 30 * 60000, steady: 25 * 60000, nonstop: 20 * 60000 };
  const takesOn = () => R.on && catOn("takes") && R.quips !== "off" && R.mode !== "game" && CHB.role !== "listen";
  // Said out loud, so no ™, emoji, links or # signs
  const takeText = (s, n) => String(s == null ? "" : s).replace(/https?:\/\/\S+|<\/?[a-z][^<>]{0,60}>/gi, "").replace(/[™®©#*_~`|<>\[\]{}\\]/g, "").replace(/[\p{Extended_Pictographic}\u200d\ufe0f\u{1f1e6}-\u{1f1ff}\u{1f3fb}-\u{1f3ff}]/gu, "").replace(/\s+/g, " ").trim().slice(0, n);
  function takesIn(a) {
    return (Array.isArray(a) ? a : []).slice(0, 60).map((x) => {
      let t = takeText(x && x.t, 240); if (!x || !x.id || t.length < 4) return null;
      if (!/[.!?…]["'”’)]?$/.test(t)) t += ".";
      return { id: String(x.id).slice(0, 40), t, topic: String(x.topic || "other"), heat: Math.min(3, Math.max(1, +x.heat || 1)), who: takeText(x.who, 40) || "a fan", reply: takeText(x.reply, 240) };
    }).filter(Boolean);
  }
  async function takesRefresh() {
    if (TAKE.busy || Date.now() - TAKE.at < 10 * 60000) return;
    try { const c = JSON.parse(localStorage.getItem(TAKESK) || "null"); if (c && c.at > TAKE.at) { TAKE.at = c.at; TAKE.list = takesIn(c.takes); if (Date.now() - c.at < 10 * 60000) return; } } catch (_) {}
    TAKE.busy = true; TAKE.at = Date.now();   // (a failed try waits its turn too)
    try {
      const r = await fetch(TAKES_URL, { credentials: "omit" }); if (!r.ok) throw new Error("HTTP " + r.status);
      TAKE.list = takesIn((await r.json()).takes);
      try { localStorage.setItem(TAKESK, JSON.stringify({ at: TAKE.at, takes: TAKE.list })); } catch (_) {}
    } catch (_) {}
    TAKE.busy = false;
  }
  setInterval(() => { if (takesOn()) takesRefresh(); }, 5000);
  // The next take to read, or null: never heard first, then the longest ago.
  function takeNext() {
    const now = Date.now();
    if (!takesOn() || !TAKE.list.length || now - TAKE.tried < 90000) return null;
    let disk = {}; try { disk = JSON.parse(localStorage.getItem(HISTK) || "{}") || {}; } catch (_) {}   // another tab may have read one
    const last = (k) => Math.max(heardAt(k), (disk[k] && disk[k][0]) || 0);
    if (now - last("topic:hottake") < (TAKE_GAP[R.air] || TAKE_GAP.steady)) return null;
    const ok = TAKE.list.map((x) => [last("take:" + x.id), x]).filter(([h]) => now - h > 864e5).sort((a, b) => a[0] - b[0]);
    return ok.length ? ok[0][1] : null;
  }
  function takeAir(x, o) {
    TAKE.tried = Date.now();
    const lines = [], open = lineOf(x.who.toLowerCase() === "a fan" ? "take.openAnon" : "take.open", { who: x.who }); if (!open) return null;
    lines.push(["p", open.t, { lid: open.id }], ["p", x.t, { lid: "take:" + x.id }]);
    if (x.reply) lines.push(["c", x.reply]);
    else { const l = lineOf(["take." + x.topic, x.heat === 3 && Math.random() < 0.5 ? "take.hot" : "take.any"].filter((k) => pool(k).length), {}); if (l) lines.push(["c", l.t, { lid: l.id }]); }
    return talk(lines.concat((o && o.tail) || []), Object.assign({}, NOPT, { kind: "take", topic: "hottake", step: 16000, hold: 60000 }, (o && o.opt) || {}));
  }
  // How often they talk, off the game: how long a silence they keep, how often a story, how often conversation.
  const CAD = { quiet: { gap: 25000, story: 270000, talk: 240000, id: 15 * 60000, brk: 12 * 60000 }, steady: { gap: 9000, story: 100000, talk: 75000, id: 12 * 60000, brk: 7 * 60000 }, nonstop: { gap: 3500, story: 50000, talk: 32000, id: 9 * 60000, brk: 4 * 60000 } };
  const newsCats = () => ["live", "finals", "tourney", "hill", "standings", "club", "events"].some(catOn);
  setInterval(() => {
    if (!R.on || prep || !talking()) return;
    const p = prog();
    if (p !== "net") { if (p === "game" && Date.now() - NET.at > 120000 && R.mode === "auto" && newsCats()) netRefresh(); return; }
    const now = Date.now(), C = CAD[R.air] || CAD.steady;
    if (now - NET.at > 20000) netRefresh();
    if (speaking || RQ.length) return;
    if (warm && K.st === "loading" && !NET.started) return;   // the first words wait a moment for the saved Enhanced clips
    if (!NET.started) return netOpen();
    if (now - lastSpoke < C.gap) return;
    if (now - NET.lastStory > C.story * (NET.backlog > 3 ? 0.6 : 1)) { const st = netPick(); if (st) return netAir(st); }
    if (now - NET.lastId > C.id) return stationId();
    if (now - NET.started > 60000 && now - NET.lastStory > C.gap * 2) { const x = takeNext(); if (x) { NET.lastTalk = now; takeAir(x); return; } }
    if (catOn("talk") && R.quips !== "off" && now - NET.lastTalk > C.talk && now - NET.lastStory > C.gap * 2) return netTalk();
  }, 1000);
  // 🏏 The batting cage, live on the trainer: who steps in, the big hits, home runs and the longest ball of the practice.
  // It reads the kit's own batting stats (sessionStorage "sbx-bat", kept by trainer-bridge.js; ⚙ "batstats"), so it
  // only watches. The first read after the radio comes on is the starting point: nothing already hit is called.
  const CAGE = { v: -1, club: "", men: null, box: "", long: 0, upAt: 0, hardAt: 0 };
  const sur = (n) => String(n || "").replace(/\*+|\(P\)/g, "").trim().split(/\s+/).pop();
  const ft = (n) => num(Math.round(n)) + " feet";
  // Mack's call and, if there is one, Dewey's reaction: one conversation (no reaction to a call that wasn't heard)
  function cageTalk(l, react, pri, so) {
    const lines = [["p", l.t, { lid: l.id }]];
    if (react && react.length) lines.push(["c", pickFresh("cg" + pri, react), { pri: Math.max(1, pri - 1) }]);
    talk(lines, Object.assign({ kind: "cage", pri, step: 3000, hold: 8000 }, so));
  }
  setInterval(() => {
    const live = R.on && !prep && talking() && CTX() === "training" && prog() === "net" && catOn("training") && NET.started;
    if (!live) { CAGE.men = null; CAGE.v = -1; return; }   // a fresh starting point when coverage comes back
    let o = null; try { o = JSON.parse(sessionStorage.getItem("sbx-bat") || "null"); } catch (_) {}
    if (!o || !o.men || +o.v === CAGE.v) return;
    const prev = CAGE.club === String(o.club) ? CAGE.men : null;
    CAGE.v = +o.v; CAGE.club = String(o.club); CAGE.men = JSON.parse(JSON.stringify(o.men));
    const longest = Math.max(0, ...Object.values(o.men).map((x) => +x.long || 0));
    if (!prev) { CAGE.box = String(o.box || ""); CAGE.long = longest; return; }   // the starting point
    const now = Date.now(), C = CAD[R.air] || CAD.steady, quiet = !speaking && !RQ.length && now - lastSpoke > C.gap / 2;
    const so = { maxAge: 15000, news: true };
    for (const [pid, x] of Object.entries(o.men)) {
      const p = prev[pid] || { hr: 0, hard: 0, long: 0, fair: 0, sw: 0 }, n = sur(x.n); if (!n) continue;
      if ((+x.hr || 0) > (+p.hr || 0)) {
        const l = lineOf("cage.hr", { n, ftc: x.last ? `, ${ft(x.last)}` : "", about: x.last ? `, about ${ft(x.last)}` : "", nth: x.hr === 1 ? "his first homer" : `homer number ${num(x.hr)}` });
        if (l) cageTalk(l, quipOdds() && Math.random() < 0.6 ? REACT.cagehr : null, 3, so);
        if (x.long > CAGE.long) CAGE.long = x.long;
        continue;
      }
      if ((+x.long || 0) > CAGE.long && x.long >= 200 && x.long === x.last) {
        CAGE.long = x.long;
        if (quiet || now - CAGE.hardAt > 30000) { CAGE.hardAt = now; const l = lineOf("cage.long", { n, ft: ft(x.long) }); if (l) cageTalk(l, REACT.cagelong, 2, so); }
        continue;
      }
      if ((+x.hard || 0) > (+p.hard || 0) && quiet && now - CAGE.hardAt > 45000 && Math.random() < 0.5) {
        CAGE.hardAt = now;
        const fresh1 = x.last && x.at > now - 8000, l = lineOf("cage.hard", { n, ftc: fresh1 ? `, ${ft(x.last)}` : "", outto: fresh1 ? ` out to ${ft(x.last)}` : "" });
        if (l) cageTalk(l, quipOdds() && Math.random() < 0.4 ? REACT.cagehard : null, 1, so);
      }
    }
    // who steps in: now and then, with his line for the practice once he has one
    const box = String(o.box || "");
    if (box && box !== CAGE.box) {
      CAGE.box = box;
      const x = o.men[box], n = x && sur(x.n);
      if (n && quiet && now - CAGE.upAt > C.story / 3) {
        CAGE.upAt = now;
        const avg = x.sw >= 5 ? (x.fair / x.sw).toFixed(3).replace(/^0/, "") : "";
        const l = avg ? lineOf("cage.up", { n, avg, longc: x.long ? `, long ball ${ft(x.long)}` : "", hrc: x.hr ? `, with ${num(x.hr)} home run${x.hr === 1 ? "" : "s"}` : "" }) : lineOf("cage.up0", { n });
        if (l) say("p", l.t, 1, Object.assign({ lid: l.id }, so));
      }
    }
  }, 1500);
  // 🌎 A quick trip around the league at a half-inning break (Automatic only): out, one story (two on Active), and back.
  // (It waits for the booth to finish the half-inning's wrap-up, and is dropped if the next play comes first.)
  setInterval(() => {
    const B = NET.breakDue; if (!B) return;
    if (!gameOn() || (LOG[B.id] || []).length !== B.n || Date.now() - B.at > 25000 || B.id !== radioGame() || (BS[B.id] || {}).final) { NET.breakDue = null; return; }
    if (speaking || RQ.length) return;
    NET.breakDue = null; if (!takeBreak(B.id, B.p)) netBreak(B.id, B.p);
  }, 500);
  // 🔥 Now and then a fan's hot take instead of the trip around the league: read out, answered, and back to the ballpark.
  function takeBreak(id, p) {
    if (R.mode !== "auto" || !gameOn() || p.inn >= 9) return false;
    const b = BS[id] || {}; if (p.inn >= 7 && b.score && Math.abs(b.score[0] - b.score[1]) <= 2) return false;   // a close game late: stay with it
    const x = takeNext(); if (!x) return false;
    return !!takeAir(x, { tail: [["p", pickFresh("tbk0", TRANS_BACK0)]], opt: { seg: true, maxAge: 50000, brk: {}, hold: 25000 } });
  }
  function netBreak(id, p) {
    if (R.mode !== "auto" || !newsCats() || !gameOn()) return;
    const C = CAD[R.air] || CAD.steady, now = Date.now(), b = BS[id] || {};
    if (now - NET.breakAt < C.brk || p.inn >= 9) return;
    if (p.inn >= 7 && b.score && Math.abs(b.score[0] - b.score[1]) <= 2) return;   // a close game late: stay with it
    if (now - NET.at > 30000) netRefresh();
    const st = netPick(true); if (!st || st.cat === "talk") return;
    NET.breakAt = now;
    // one conversation: out to the league, the stories, and back to the ballpark (a break that can't start isn't half-run)
    const o = { seg: true, maxAge: 50000, brk: {} }, lines = [["p", pickFresh("tout", TRANS_OUT)]].concat(netLines(st, o));
    if (R.air === "nonstop" && Math.random() < 0.5) { const s2 = netPick(true); if (s2 && s2.key !== st.key) lines.push(...netLines(s2, o)); }
    const park = (BS[id] || {}).park;
    lines.push(["p", park ? fill(pickFresh("tbk", TRANS_BACK), { park }) : pickFresh("tbk0", TRANS_BACK0)]);
    talk(lines, Object.assign({}, NOPT, o, { kind: "break", step: 3000, hold: 25000 }));
  }

  // ---------- The panel on the page ----------
  setInterval(follow, 1500); follow();
  function defaultPos(h) {
    const tops = ["sbx-radio-launch", "sbx-skin-launch", "tk-launch", "tt-launch", "sbx-set-launch"].map((x) => document.getElementById(x)).filter((e) => e && e.getClientRects().length).map((e) => e.getBoundingClientRect().top).filter((t) => t > 0);   // (fixed buttons have no offsetParent)
    const top = tops.length ? Math.min(...tops) : window.innerHeight - 16;
    return { x: 16, y: Math.round(top - 10 - h) };
  }
  function clampPos() {
    if (!ov.classList.contains("open")) return;
    const r = ov.getBoundingClientRect(), w = r.width, h = Math.min(r.height, window.innerHeight - 8);
    let x = UI.x, y = UI.y;
    if (x == null || y == null) ({ x, y } = defaultPos(h));
    x = Math.max(4, Math.min(window.innerWidth - w - 4, x)); y = Math.max(4, Math.min(window.innerHeight - h - 4, y));
    ov.style.left = Math.round(x) + "px"; ov.style.top = Math.round(y) + "px";
  }
  function setOpen(open) { ov.classList.toggle("open", !!open); UI.open = !!open; uiSave(); if (open) { paintStage(); clampPos(); } }
  function setMin(min) { ov.classList.toggle("min", !!min); UI.min = !!min; uiSave(); paintStage(); clampPos(); }
  function resetPos() { UI.x = null; UI.y = null; uiSave(); clampPos(); }
  // The launcher stacks above the kits' other buttons (SmallCast's wings call it from their own toolbar).
  const place = () => {
    if (!document.body) return;
    if (!launch.isConnected) document.body.appendChild(launch);
    if (!ov.parentNode) { document.body.appendChild(ov); ov.classList.toggle("min", !!UI.min); if (UI.open) setOpen(true); }
    const tops = ["sbx-skin-launch", "tk-launch", "tt-launch", "sbx-set-launch"].map((x) => document.getElementById(x)).filter(Boolean).map((e) => e.getBoundingClientRect().top).filter((t) => t > 0);
    const bottom = tops.length ? Math.round(window.innerHeight - Math.min(...tops) + 10) : 16;
    launch.style.bottom = bottom + "px";
    clampPos();
  };
  place(); setInterval(place, 2000);
  window.addEventListener("resize", clampPos);
  // Drag by the title bar (or anywhere on the folded radio bar that isn't a button).
  let drag = null;
  ov.addEventListener("pointerdown", (e) => {
    const h = e.target.closest("[data-drag]"); if (!h || e.button !== 0 || e.target.closest("button, input, select, a")) return;
    const r = ov.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId, moved: false, h };
    try { h.setPointerCapture(e.pointerId); } catch (_) {}
    e.preventDefault();
  });
  ov.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.moved = true; ov.classList.add("drag");
    UI.x = e.clientX - drag.dx; UI.y = e.clientY - drag.dy; clampPos();
  });
  const endDrag = () => { if (!drag) return; if (drag.moved) { const r = ov.getBoundingClientRect(); UI.x = Math.round(r.left); UI.y = Math.round(r.top); uiSave(); } drag = null; ov.classList.remove("drag"); };
  ov.addEventListener("pointerup", endDrag); ov.addEventListener("pointercancel", endDrag);
  ov.addEventListener("dblclick", (e) => { if (e.target.closest(".hd") && !e.target.closest("button")) resetPos(); });

  ov.addEventListener("click", (e) => { const v = e.target.closest && e.target.closest("[data-vol]"); if (!v || v.tagName === "INPUT") return; e.preventDefault(); e.stopPropagation(); const k = v.dataset.vol; if (k === "mute") volMute(); else setVol((R.vol || 0) + (k === "+" ? 0.1 : -0.1)); }, true);
  ov.addEventListener("input", (e) => { if (e.target.dataset && e.target.dataset.vol === "set") setVol(Number(e.target.value) / 100); });
  launch.addEventListener("click", () => { const open = !ov.classList.contains("open"); if (open) place(); setOpen(open); if (open && UI.min) setMin(false); });
  function onClick(e) {
    const b = e.target.closest("button"); if (!b) return;
    const seg = b.closest(".seg");
    if (seg && seg.dataset.seg === "engine") {
      const was = kEff(); R.engine = b.dataset.v === "enhanced" && kAvail() ? "enhanced" : "standard"; rsave();
      if (kEff() && !was) {   // picking Enhanced: the one-time setup if it isn't done, else start it if the radio's on
        if (!kSetUp()) { kAC(); kPreStart("setup"); } else if (R.on) { kAC(); kStart(); }
      } else if (!kEff() && was) { K.pre = null; if (prep) prepDone(); if (K.st === "failed") K.st = "off"; kStop(); }   // Standard: unload now
      paintRadio(); return;
    }
    if (seg && seg.dataset.seg === "cstore") { if (R.cstore !== b.dataset.v) { R.cstore = b.dataset.v; rsave(); kStoreChanged(); } paintRadio(); return; }
    if (seg && ["quips", "pitches", "style", "updates", "sit", "air", "lean", "mode", "humor"].includes(seg.dataset.seg)) { R[seg.dataset.seg] = b.dataset.v; rsave(); if (seg.dataset.seg === "mode") progChanged(); paintRadio(); return; }
    const act = b.dataset.act;
    if (act === "close") return setOpen(false);
    if (act === "min") return setMin(true);
    if (act === "max") return setMin(false);
    if (act === "show") { place(); setOpen(true); setMin(false); return; }
    if (act === "resetpos") { resetPos(); place(); setOpen(true); return; }
    if (act === "gear") { try { document.dispatchEvent(new CustomEvent("sbx-open-settings", { detail: "radio" })); } catch (_) {} return; }
    if (act === "mute") { volMute(); return; }
    if (act === "pin") { setPin(!PIN); return; }
    if (act === "pintake") { try { localStorage.removeItem(PINK); } catch (_) {} setCap(""); if (!R.on) radioToggle(); return; }   // (the other tab lets go, then hears this one come on)
    if (act === "kset") { kAC(); if (K.st === "failed") K.st = "off"; kPreStart("setup"); return; }
    if (act === "kcancel") { if (K.pre) K.pre.explicit = false; if (!R.on && !prep && !testActive()) kStop(); else kPaint(); return; }
    if (act === "kretry") { K.slow = false; K.perr = ""; K.gens = []; K.note = ""; if (K.st === "failed") { K.st = "off"; K.err = ""; if (!kSetUp()) { kAC(); kPreStart("setup"); } else if (R.on) { kAC(); kStart(); } } paintRadio(); return; }
    if (act === "kcmp") { kCompare(); return; }
    if (act === "kcheck") { R.kgpu = null; rsave(); K.perr = ""; if (K.st === "failed") { K.st = "off"; K.err = ""; } kProbe(); paintRadio(); return; }
    if (act === "kclear") { kClear(); return; }
    if (act === "prepskip") { stdOnly = true; prepDone(); kHouse(); return; }   // this broadcast (or test) on Standard voices; the setting stays Enhanced
    if (act === "radio") { if (Date.now() - resumedAt < 1200) return; radioToggle(); }   // (the click that brought it back isn't also an "off")
    else if (act === "rtest") radioTest();
    else if (act === "pv") radioTest(b.dataset.ch);
  }
  function onInput(e) {
    const d = e.target.dataset || {};
    if (d.g) { R.guests[d.g] = e.target.checked; rsave(); kVoicesChanged(); return; }
    if (d.cat) { R.cats[d.cat] = e.target.checked; rsave(); if (d.cat === "game") progChanged(); paintStage(); return; }
    if (d.sv) { const v = e.target.value; if (d.sv === "p") R.pbp = v; else if (d.sv === "c") R.color = v; else if (d.sv === "s") R.synthiaVoice = v; else R.gv[d.sv] = v; rsave(); paintRadio(); return; }
    if (d.ev) { R.ev[d.ev] = e.target.value; rsave(); kVoicesChanged(); paintRadio(); return; }
    const k = d.r; if (!k) return;
    if (k === "mute") { volMute(); return; }
    if (k === "pin") { setPin(e.target.checked); return; }
    if (k === "vol") { setVol(Number(e.target.value)); return; }
    R[k] = e.target.type === "checkbox" ? e.target.checked : e.target.type === "range" ? Number(e.target.value) : e.target.value;
    rsave();
    if (k === "keep") { kSend({ t: "grace", ms: kGrace() }); if (!R.keep) kHouse(); kPaint(); }
  }
  function volNow() {
    if (K.gn) { try { K.gn.gain.value = VOL(); } catch (_) {} }
    // an Enhanced line playing now follows the slider, so the game's ducking follows whether it can be heard
    if (K.src) { if (!(VOL() > 0)) duck(false); else if (!ducking) duck(true, (K.src.buffer ? K.src.buffer.duration : 10) * 1000); }
  }   // the line playing now follows the slider (Standard voices pick it up from the next line)
  // A new mode (or Game commentary switched on or off) while on the air: the booth changes over cleanly.
  function progChanged() {
    if (!R.on) return;
    const p = prog(); if (p === NET.prog) return;
    hush();
    if (p === "game") { NET.prog = "game"; radioIntro(); }
    else { NET.started = 0; if (p === "") { NET.prog = ""; setCap("🎙️ Game Day: standing by for a ballgame."); } }
    paintStage();
  }
  // From game to postgame on the same page (Automatic): when the game ends, the studio picks up.
  setInterval(() => { if (R.on && NET.prog === "game" && prog() === "net" && !speaking && !RQ.length) NET.started = 0; }, 2000);
  ov.addEventListener("click", onClick);
  ov.addEventListener("input", onInput);
  document.addEventListener("sbx-radio-settings", () => paintSet());
  ov.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  // ---------- Staying on the air as you move around SmallBall ----------
  // The radio remembers it was on (and when, a heartbeat every 10 s). A new page brings it back at your first click or key
  // press there, because browsers won't let a page talk before that. Within 30 minutes; later it starts off. One tab plays
  // at a time: a tab going on the air tells the others to stop. A pinned tab (📌, above) keeps the radio: it doesn't stop for
  // another tab, and the others don't bring the radio back while it's held.
  const TABK = "sbx-radio-tab";
  function claimTab() { try { localStorage.setItem(TABK, JSON.stringify({ id: TABID, at: Date.now() })); } catch (_) {} }
  window.addEventListener("storage", (e) => {
    if (e.key === PINK) {
      if (PIN && !pinMine()) PIN = false;   // "Play it here instead" in another tab took it
      if (pinElse() && resumeWait) { resumeWait = false; setCap(PIN_CAP); }
      const cap = ov.querySelector(".rcap"); if (!R.on && !pinElse() && cap.querySelector('[data-act="pintake"]')) setCap("");
      paintRadio(); return;
    }
    if (e.key !== TABK || !e.newValue || (PIN && pinMine())) return;
    let v = null; try { v = JSON.parse(e.newValue); } catch (_) {}
    if (v && v.id !== TABID && (R.on || prep === "radio")) radioOff("📻 The radio moved to your other SmallBall tab.");
    if (v && v.id !== TABID && resumeWait) { resumeWait = false; paintStage(); }
  });
  setInterval(() => {
    if (PIN && !pinMine()) { PIN = false; paintRadio(); }
    if (PIN) { if (R.on || resumeWait || prep === "radio") pinWrite(); else { pinDrop(); paintRadio(); } }
    if (R.on && (PIN || !document.hidden)) { UI.beat = Date.now(); uiSave(); }
  }, 10000);
  window.addEventListener("pagehide", () => { if (R.on) { UI.beat = Date.now(); uiSave(); } if (PIN && pinMine()) pinWrite(true); });
  window.addEventListener("pageshow", (e) => { if (e.persisted && PIN) { if (pinMine()) pinWrite(); else { PIN = false; paintRadio(); } } });   // Back brought this very page back
  function resumeCheck() {
    if (!UI.on) return;
    if (Date.now() - (UI.beat || 0) > 30 * 60000) { UI.on = false; uiSave(); return; }
    if (pinElse()) { setCap(PIN_CAP); paintStage(); return; }
    const go = () => { if (!resumeWait) return; resumeWait = false; resumedAt = Date.now(); if (!R.on && !prep) radioToggle(true); else paintStage(); };
    resumeWait = true; paintStage();
    const ua = navigator.userActivation;
    if (ua && ua.hasBeenActive && document.visibilityState === "visible") return go();
    const once = () => { removeEventListener("pointerdown", once, true); removeEventListener("keydown", once, true); if (document.visibilityState === "visible") setTimeout(go, 0); };
    addEventListener("pointerdown", once, true); addEventListener("keydown", once, true);
  }
  paintStage();
  setTimeout(resumeCheck, 600);
})();
