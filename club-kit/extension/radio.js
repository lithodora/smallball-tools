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
    #sbx-radio .mb { display: none; align-items: center; gap: 6px; cursor: grab; touch-action: none; }
    #sbx-radio.min { width: 420px; padding: 6px 8px; border-radius: 999px; overflow: hidden; }
    #sbx-radio.min .hd, #sbx-radio.min .full { display: none; }
    #sbx-radio.min .mb { display: flex; }
    #sbx-radio .mb .pw { width: 28px; height: 28px; border-radius: 999px; background: #1e293b; color: #fff; font-size: 13px; }
    #sbx-radio.on .mb .pw { background: #b91c1c; }
    #sbx-radio .mcap { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12.5px; }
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
      <button type="button" class="ib" data-act="gear" title="Radio settings" aria-label="Radio settings">⚙</button><button type="button" class="ib" data-act="min" title="Fold down to a radio bar" aria-label="Minimize">▁</button><button type="button" class="ib" data-act="close" title="Hide the panel (the radio keeps playing)" aria-label="Hide the panel">✕</button></div>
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
    if (tip && !(ov.classList.contains("open") && !ov.classList.contains("min"))) { let t = document.getElementById("sbx-radio-voltip"); if (!t) { t = document.createElement("div"); t.id = "sbx-radio-voltip"; document.body.appendChild(t); }
      const b = launch.getBoundingClientRect(); t.style.left = Math.round(b.left) + "px"; t.style.bottom = Math.round(window.innerHeight - b.top + 8) + "px";
      t.textContent = `${volIcon()} ${volPct()}%`; t.classList.add("on"); clearTimeout(setVol.t); setVol.t = setTimeout(() => t.classList.remove("on"), 1100); }
  }
  const volMute = () => setVol(R.vol > 0 ? 0 : (R.volBack || 0.8), true);
  launch.addEventListener("wheel", (e) => { e.preventDefault(); setVol((R.vol || 0) + (e.deltaY < 0 ? 0.05 : -0.05), true); }, { passive: false });
  document.addEventListener("sbx-radio-vol", (e) => { const d = e.detail; if (d === "mute") volMute(); else if (d === "+" || d === "-") setVol((R.vol || 0) + (d === "+" ? 0.1 : -0.1)); else if (typeof d === "number") setVol(d / 100); });
  document.addEventListener("sbx-radio-ask", paintVol);
  // The panel's place and state, kept for every page and session: { x, y, open, min, on, beat }
  const UIKEY = "sbx-radio-ui";
  let UI = {}; try { UI = JSON.parse(localStorage.getItem(UIKEY) || "{}") || {}; } catch (_) { UI = {}; }
  const uiSave = () => { try { localStorage.setItem(UIKEY, JSON.stringify(UI)); } catch (_) {} };
  const setCap = (html) => { for (const el of ov.querySelectorAll(".rcap, .mcap")) el.innerHTML = html; };
  function paintStage() {
    launch.classList.toggle("on", !!R.on); ov.classList.toggle("on", !!R.on); paintVol();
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
    bcast: true };   // 1.76: Broadcast sound (levelling, EQ and compression on the Enhanced voices)
  const CATS = [["game", "Game commentary"], ["training", "Training commentary"], ["live", "Live scores"], ["finals", "Final scores"], ["tourney", "Tournament news"], ["hill", "Hill updates"], ["standings", "League standings"], ["club", "Your clubs' news"], ["events", "Upcoming events"], ["talk", "Announcer conversation"]];
  let R; try { R = Object.assign({}, RDEF, JSON.parse(localStorage.getItem(RKEY) || "{}")); } catch (_) { R = Object.assign({}, RDEF); }
  R.guests = Object.assign({}, RDEF.guests, R.guests || {});
  R.cats = Object.assign(Object.fromEntries(CATS.map(([k]) => [k, true])), R.cats && typeof R.cats === "object" ? R.cats : {});
  if (!["auto", "game", "league"].includes(R.mode)) R.mode = "auto";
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
  function pickFresh(cat, a) { if (a.length < 2) return a[0]; const seen = lastPick[cat] || (lastPick[cat] = []), keep = Math.min(a.length - 1, Math.max(1, Math.floor(a.length * 0.7))); let s, n = 0; do { s = pick(a); } while (seen.includes(s) && ++n < 12); seen.push(s); while (seen.length > keep) seen.shift(); return s; }
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => (o[k] != null ? o[k] : ""));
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
    const nmClean = (s) => s.replace(/\*+/g, "").trim();
    if ((m = /^—\s*end of (top|bottom) (\d+)\s*—$/i.exec(t))) return { k: "end", half: m[1].toLowerCase(), inn: +m[2] };
    if ((m = /put up (\d+) in the (top|bottom) of the (\d+)/i.exec(t))) return { k: "bigfirst", runs: +m[1], first };
    if (/double play/i.test(t)) return { k: "dp", t, first };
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
      return { k: "out", pos: m[1], how: /fly/.test(how) ? "fly" : /line/.test(how) ? "line" : /ground/.test(how) ? "ground" : /pop/.test(how) ? "pop" : how, raw: m[2], first };
    }
    if (/^foul/i.test(t)) return { k: "foul" };
    if (/off the bag|error|bobble|drops|boot/i.test(t)) return { k: "miscue", t, first };
    if ((m = /^(.+?):\s*(forced at|out at|thrown out at|caught stealing|steals|picked off)\s*(\w+)?/i.exec(t))) return { k: "runner", name: nmClean(m[1]), what: m[2].toLowerCase(), base: (m[3] || "").toLowerCase(), first };
    return { k: first ? "milestone" : "raw", t, first };
  }

  // ---- What the booth says ----
  const L_PBP = {
    "1b": ["Base hit, {n}.", "{n} pokes one through. Single.", "{n} finds a hole, and he's aboard.", "Bouncer up the middle, base hit for {n}."],
    "2b": ["Into the gap! {n} into second with a double.", "Off the wall! Stand-up double for {n}.", "Two-bagger for {n}!", "Down the line, fair ball! {n} cruises into second."],
    "3b": ["He's going for three... and he's in! Triple, {n}!", "Triple! {n} is flying around the bases!", "Rattling around the corner, {n} into third standing up!"],
    hr: ["Gone! {n} with a home run!", "Way back... and outta here! {n}!", "Get up, baseball... it's gone! Home run, {n}!"],
    k: ["{n} strikes out.", "Struck him out! {n} goes down swinging.", "Strike three, and {n} sits down."],
    kc: ["{n} caught looking.", "Called strike three on {n}. He's not happy about it.", "Paint! {n} watches strike three go by."],
    bb: ["{n} draws a walk.", "Ball four. {n} takes his base.", "{n} works the walk."],
    hbp: ["Oh, it got him! {n} takes his base, and maybe some ice."],
    fly: ["Caught in {p}. Out.", "And it's caught. One more out.", "Settles under it in {p}. Out."],
    line: ["Lined right at {pn}. Out.", "Snared by {pn}!", "Right at {pn}. Out."],
    ground: ["Grounder to {pn}, throw on time. Out.", "Chopper to {pn}, and he's out.", "{pn} handles it. Out."],
    pop: ["Popped up. {pn} squeezes it.", "Infield pop, {pn} has it. Out."],
    out: ["{raw}, {pn}."],
    foul: ["Fouled away.", "Foul ball.", "Fouled back."],
    runner: ["{n}, {what} {base}."],
    miscue: ["Oh! The throw pulls him off the bag! Everybody's safe!", "And it's mishandled! Runners are moving!"],
    dp: ["Double play! Two outs on one swing!", "Around the horn, double play!"],
    milestone: ["Mark it down, folks: {t}. That's a first!"],
    contact: ["Swung on, and hit...", "Here's the swing... and contact!", "There's a drive...", "Swung on..."],
  };
  const L_COL = {
    hr: ["Tell that baseball to send us a postcard!", "Somebody in the parking lot just lost a windshield.", "That ball's got frequent flier miles now, Mack.", "He didn't just hit it. He evicted it.", "I'd like to apologize to that baseball on behalf of all of us."],
    "3b": ["Triples are the most fun thing in baseball, and I will not be taking questions.", "{n}'s running like the buffet's about to close.", "I haven't moved that fast since the ice cream truck in nineteen eighty-seven."],
    "2b": ["Right in the gap. That's where hits go to be happy.", "{n} is seeing it like a beach ball today.", "Doubles win ballgames, Mack. So do triples. And runs. I've said too much."],
    "1b": ["A single's a single. Doesn't have to be pretty, just has to be on first.", "Seeing-eye single. That ball had GPS.", "Duck snort! My favorite kind of hit. Don't ask me why."],
    multi: ["That's {h} hits for {n} today. Somebody check that bat for a permit.", "{n} is locked in. He could hit a pea with a pool noodle right now."],
    k: ["Sit down, son. The bench has snacks.", "He swung at that like it owed him money.", "That pitch had more moves than my uncle at a wedding."],
    kstreak: ["That's {s} strikeouts in a row. The fans are fanning themselves.", "{s} straight punchouts. Somebody tell the hitters the ball is round."],
    kc: ["Caught looking. That's the baseball version of watching the bus pull away.", "He'll be thinking about that one in the shower tonight."],
    bb: ["A walk's as good as a hit, unless you're trying to impress somebody.", "That pitch was somewhere in the next zip code.", "Free pass. Like the mints at the front desk."],
    fly: ["Can of corn.", "Hung up there long enough to file taxes."],
    line: ["Hit it hard, right at somebody. Cruel game, Mack.", "Atom ball. Nothing you can do."],
    ground: ["Rolled over that one.", "Routine as a Tuesday."],
    pop: ["That's a souvenir for nobody."],
    score2: ["Here they come! Run, run, run!", "Crooked number! I love a crooked number.", "Rally caps, everybody!"],
    miscue: ["Whoa! The glove went one way and the throw went the other.", "That'll be an awkward film session tomorrow."],
    dp: ["Twin killing! A pitcher's best friend.", "Two for the price of one. Very economical."],
    clean: ["Quick inning. I couldn't even finish my hot dog.", "In and out. Like me at the dentist."],
    big: ["The {team} are batting around like it's batting practice!", "Somebody get the bullpen on the phone. Landline, cell phone, carrier pigeon, anything."],
    stranded: ["Runners left aboard. You hate to see it.", "All dressed up and nowhere to go."],
    milestone: ["That's a first, Mack! Somebody grab that ball for the trophy case.", "Firsts are special. Ask me about my first mustache. Actually, don't."],
    slow: ["{mph} miles an hour. My mailman throws harder than that.", "{mph}. You could read the stitches on that one. You could read a novel.", "{mph} on the gun. That's not a fastball, that's a suggestion."],
    fast: ["{mph}! That's gas!", "{mph}. You hear that pop? That's a grown man's fastball."],
    full: ["Full count. This is where legends are made. Or not. Usually not.", "Payoff pitch coming. I can't look. I'm looking."],
    idle: ["Beautiful day for a ballgame, Mack.", "You can smell the popcorn from up here, Mack. Somebody's burning it, but you can smell it.", "I brought binoculars today. Wrong prescription. Everybody looks like a hot dog.",
      "Fun fact, Mack: nobody in this ballpark has ever caught a foul ball in the booth. I'd like to be the first. Throw it up here.", "The wave's trying to start in section twelve. It's not going to make it. It never makes it.",
      "My doctor told me to cut back on ballpark nachos. So I switched to ballpark nachos with extra cheese. That's a different food.", "Somewhere out there a kid's listening to this on the radio, Mack. Hi, kid. Do your homework.",
      "I tried to keep score with a pencil today. I'm on my third pencil and it's the second inning.", "You know what I love about baseball? There's no clock. You know what I hate about baseball? There's no clock.",
      "The grounds crew mowed a checkerboard into the outfield. I lost at checkers to it.", "I've got a lucky charm in my pocket, Mack. It's a peanut. I'm going to eat it in the ninth.",
      "Mack, if you could have any superpower in baseball, what would it be? Mine's being able to find my car after the game.", "The pitcher's taking his time. I respect that. I take my time with everything. Ask my wife about the deck.",
      "There's a guy in the third row with a sign that just says 'HI MOM'. Hi, mom. Not his mom. Mine. She listens.", "No bullpen, no DH drama, no replay review. SmallBall, Mack. Just ball.",
      "Every one of these players is one of a kind, Mack. Genetically. The game says so. Some of them are one of a kind in the wrong way.", "The organist here only knows three songs, and I'm pretty sure they're all the same song.", "If you're just joining us, pull up a chair. Not mine. Mine's taken.", "I've been doing this thirty years, Mack, and I still don't know the infield fly rule.", "I've seen a lot of baseball, Mack. Most of it from this exact seat. The seat has a dent now."],
    banter: [
      [["c", "Mack, settle something for me. Hot dog: a sandwich?"], ["p", "Dewey, we are calling a baseball game."], ["c", "That's not a no."]],
      [["p", "Dewey, what's the first thing you'd do as Commissioner?"], ["c", "Free hot dog Fridays. Then I'd fix football."], ["p", "There's no football."], ["c", "That's how bad it was."]],
      [["c", "I tried training my own club once, Mack."], ["p", "How'd that go?"], ["c", "I put the whole pie into running. Then I found out about the running bug."]],
      [["p", "Our producer says we've got listeners in fourteen states tonight."], ["c", "Fourteen! Say hi to the other thirty-six for me."]],
      [["c", "You ever notice the umpire never gets a mood face, Mack?"], ["p", "He doesn't have moods, Dewey. He has rules."], ["c", "Sounds like my landlord."]],
      [["p", "Dewey, rank the ballparks. Go."], ["c", "Ocean Park, for the sand. Then anywhere with a short line at the concession stand."], ["p", "That's every park in the seventh inning."]],
      [["c", "Mack, if this game had a theme song, what would it be?"], ["p", "Whatever the organist knows. So, one of four songs."]],
      [["p", "Quick reminder, folks: we're SmallBall Radio, and we have no sponsors."], ["c", "If you'd like to sponsor us, we accept hot dogs."]],
    ],
    sit: ["{inn}, {outs}. {score}", "{outs} here in the {inn}. {score}", "We're in the {inn} with {outs}. {score}", "Here in the {inn}, {outs}. {score}"],
    starLow: ["{s} stars. I've had Yelp reviews with more stars than that.", "{s} stars, Mack. He's here for the snacks.", "A {s} star hitter. Somebody's cousin needed a job."],
    starHigh: ["{s} stars. That's a grown man, Mack.", "{s} stars. Pitchers have nightmares about this guy.", "{s} stars. Pitch around him. Pitch around the whole zip code."],
    errors: ["That's {e} errors for the {team} today. Somebody check those gloves for holes.", "Error number {e} for the {team}. The infield has turned into a slip and slide."],
    pitches100: ["That's a hundred pitches in this one, Mack. My arm hurts just watching.", "Pitch number one hundred. Somebody bring that man a bucket of ice."],
    hrCount: ["That's {n} homers in this one. Somebody tell the grounds crew to check the fences.", "Homer number {n} today. Lock up your windshields."],
    // SmallBall lore, from the Home Plate News archive (2002–2009, 2026) and the SmallBall Library, in the booth's own words
    lore: [
      "SmallBall's been at this since 1999, Mack. First season opened February eighteenth, two thousand one.",
      "Season four eighty-three ended in the summer of 2019, then the lights went out for seven years. Welcome back, everybody.",
      "Busiest year ever was 2002. A hundred and twenty thousand sign-ups. Half of 'em named a guy R2-D2.",
      "In 2003 the game minted sixty-nine thousand four hundred twenty new clubs. I'm told that number is a coincidence.",
      "Somewhere in the vault there's still a HAL 9000 playing the field. Hasn't missed a ground ball. Hasn't been trained since the Bush administration.",
      "One of the last box scores to survive from 2019: skins forty-two, Comic Book Villains nothing. Somebody had a day.",
      "Remember the trainer wars, Mack? ST versus DT. Families were torn apart.",
      "Free DT Fridays. Best day of the week in two thousand four.",
      "Back in the day, a Zz next to a club meant free win. Still does, mostly.",
      "Sunday night spawner attacks. Guys making no-name clubs just to beat 'em up. Dark times, Dewey.",
      "Frogging. Three computers, three games at once. Some men chose violence.",
      "The Commish always said there are no slumps in SmallBall. I'd like him to come explain this lineup.",
      "The Commish still owns the New York 9. Club number one. Some things never change. Like all sales being final.",
      "Fourth League, Mack. The paper called it a crime against humanity back in oh-four. They weren't wrong.",
      "The oh-four day in the life of a SmallBaller: up at five, train four clubs, lambaste the Commish, fall asleep on the keyboard. Nailed it.",
      "SmallBall stickers used to come out of Half Moon Bay, California. Send a self-addressed stamped envelope. I'm still waiting on mine.",
      "These physics came straight out of the 1999 Java game. That ball's been flying the same way for twenty-seven years.",
      "Every man in this league is genetically unique, Mack. Some of 'em uniquely bad.",
      "Retired clubs sleep with their skills frozen. Rip Van Winkle with a glove.",
      "Back in the day you'd hear the umpire yell out from your boss's office and know he was sneaking a game in.",
      "When the forums went down on Fat Tuesday oh-four, grown men wrote poetry about it. I was one of them.",
      "Kids on dial-up found this game on RealArcade in 2001. Some of 'em are still training the same club.",
      "Fix football. Fix football. Fix football. The three pillars of every Commish wishlist ever written.",
      "Honor rating, Mack. Beat good clubs and it climbs. Beat the Zz's and you're just a spawner with extra steps.",
      "Plug and play guys. Brag on the forums, then challenge everybody. You know the type.",
      "Owners used to post hit lists. Clubs they were coming for. Very mafia.",
      "Legends of the First League: Ryes Crew, Retry, Dark Elf's Destroyers. For Elf, winning First League was like getting the morning paper.",
      "Season thirteen to eighty-two, only thirty-eight different clubs won First League. Out of a hundred ninety thousand. Good luck, everybody.",
      "Whole pie training. Spend the entire pie on one skill and pray. That's how I raised my kids.",
      "Herbert Hoover quotes used to show up in Home Plate News for no reason at all. Honestly, a better sports page than most.",
      "Back in 2002 the paper ran a piece on training monkeys. Verdict: a monkey training your team isn't cheating, as long as you tell the monkey where to spend the pie.",
      "There was a whole season in the early days where nobody could hit a home run. One-nothing games, twenty-three innings. Then they fixed it, and the next season everything was thirty to twenty-nine.",
      "The Factcat TP leak. Found on a Saturday night, fixed by Sunday. Legend says a club touched ten stars for a few minutes. A few glorious minutes.",
      "Remember the running bug? Train running and your whole pie vanished. So nobody trained running, and nobody could beat out a throw from right field.",
      "Pies used to refill every twelve hours, Mack. If you had a job, you had a problem.",
      "Monster Park's original name was Fox Stadium. To catch a fox, you need speed, a glove and an arm. Power alone won't cut it.",
      "Letterbox Park got discontinued back in January oh-four. And yet here it is. Nothing in SmallBall ever really dies.",
      "The 900 Club, 2002. Ninety-nine limited-edition clubs, numbered nine hundred to nine ninety-nine, sixty-five bucks apiece. And the paper told everybody else to go stomp 'em.",
      "They only ever made a hundred forty-four official SmallBall caps. The rest of us wore regular hats like animals.",
      "The SmallBall Mall once listed an official SmallBall Bug. A car. Twenty-seven thousand dollars. It did not exist, but they said they'd build you one.",
      "Knuckle dusted, Mack. That's when a club wins First League and then vanishes the very next season. Like a magician. A really good magician.",
      "U.F.O.: Unconfirmed Fraudulent Opponent. You can't prove he's cheating, but you know. You just know.",
      "DT envy. Those who don't have the Deluxe Trainer wish they did. Official glossary term, two thousand two.",
      "Back in 2002 SmallBall had sixty-five thousand owners in over thirty countries. Greece had two clubs, and one of 'em won First League.",
      "Ryes Crew won First League four seasons in a row. The champion right after said matching that was impossible. Nobody's argued.",
      "SmallBall Radio, the original, had season reports in 2002 and an open phone line to Northern California. We're the revival, Dewey. Show some respect.",
      "The original SmallBall Radio had a frog. Johnny Bosco. Management was terrified of what he'd say. He mostly said ribbit.",
      "There was a 2002 contest for the fictional origin of SmallBall. The winner: a kid breaks a window, mom says no baseball in the house, so he makes it small. SmallBall.",
      "Life in the SmallBall Lane: Seventh League is a highway rest stop. You stop to stretch, take a nap, and three seasons later you're still there.",
      "There's a legend of a strange old man in Sixth League preaching the evils of the tenth star. Ten-star club. Stuck in Sixth for four seasons. Make of that what you will.",
      "The Commissioner will never ask for your password. If he does, he's a fake. Words to live by since two thousand three.",
      "Two-day pies, 2002. Solipsta explained it with a jelly bean jar: same beans every day, bigger jar. Still the best explanation anyone's ever given.",
      "In the old days the Pro Leagues had a mercy rule. Imagine getting mercy-ruled in a league game by a four-star club.",
      "Somebody once took Easter off from training and lost a whole star. Family time is expensive in SmallBall.",
      "Pi shows up in Home Plate News over and over. Three point one four one five nine, on down the line. Twenty-four years, nobody's explained it. The Commish likes pie.",
      "The 600 Club came with a quote ticket. Your own message right on the scoreboard. Imagine what people put up there.",
      "The old paper said it best: the best clubs in SmallBall don't always have the best skills. They have the best managers.",
      "The Wildcat PL Push. Ask any old-timer about it. SmallBall at its peak, Mack.",
      "Christmas 2004. SmallStarz goes crazy. Tickets raining down on the moderators like confetti. Best holiday in SmallBall history.",
      "Dial-up days, Dewey. Ten, fifteen minutes on Net Zero just to load your team page. Then you'd find out you lost.",
      "Some owners ran thirteen clubs at once back in the day. Frustrating? Yes. Glorious? Also yes.",
      "The Official SmallBall Chat. Opened New Year's Eve 2003, shut down October 2006. Some owners didn't visit. They lived there. Slip'N'Sliders lived there.",
      "Sunday nights in the chat, everybody up late waiting on the First League guys to play their games. Appointment television, but it's a chat room.",
      "Hammer Wars. I wasn't there. Nobody who was there will talk about it.",
      "Freerolls, wake-up calls, late night chat. The old-timers say the community was the real game. The baseball was just the excuse.",
      "SmallBall used to be run by a company called AndNow. Owners had opinions about AndNow. Strong ones.",
      "The old forums had a thread called The Search for Commish. Two hundred eighty-six replies. The man vanished and the whole league turned detective.",
      "One owner wrote it plain back in 2006: PL4 was a breeze, PL3 is the devil. Five seasons in Third League. Still the truest thing ever posted.",
      // The Commish Returns: the SmallBall chat room, August 16, 2007 (the log on the ToolKits lore page)
      "August sixteenth, two thousand seven. The Commish walks into the chat room after two years gone. His first word was hell. Then he fixed it to hello.",
      "First thing the Commish wanted to know after two years away: is my form ID really six sixty-six? Priorities, Dewey.",
      "Two minutes into his big comeback, the Commish asks the chat room where the guys who want to sue him are. Reading the room, Mack.",
      "Right as the Commish logged back in, one guy announced hockey comes out tomorrow. Got kicked from the room for five minutes. Missed the return of the king.",
      "They asked the Commish what's next for SmallBall. His answer: fix stuff. Well. He used a stronger word than stuff.",
      "Mid Q and A, the Commish types brb. Somebody says brb in Commish time means two years. He was back in ten minutes. Growth.",
      "The night the Commish came back, the chat room hit thirty-nine people. Old record was twenty-nine. Somebody typed eat it, Grapevine.",
      "Lefty Ticket, five bucks. Seven hundred team, eighty-five. The Commish coming back to SmallBall? Priceless. Somebody actually typed that in the chat in oh-seven.",
      "The Commish came back on August sixteenth, oh-seven. Thirtieth anniversary of Elvis. One owner set his recorder for CNN in case the King came back too.",
      "Somebody asked the Commish if he was going to ban them. He asked right back: are you going to ban ME? Mutual assured banning.",
      "The Commish called SmallBall his baby. Said he never meant to be away so long. Time just kept on marching by.",
      "Hockey was so close, the Commish said, back in oh-seven. Hockey has been coming out tomorrow for about twenty years now.",
      "There was a SmallBall for the PlayStation 2, Mack. Really cool, the Commish said. Then the company paying for it went under.",
      "SmallBall Boxing. The Commish loved the idea. Said the training alone would make it worth it. I'd have trained a heavyweight.",
      "In oh-seven the Commish said new stadiums were coming. Maybe one for season two hundred. We're in the four hundreds, Dewey. I'm still refreshing.",
      "Somebody made the Commish promise to say something before he ever vanished again. He said yes, or he'd mail them his little finger.",
      "Alice, Ocean, Jurassic. The rare parks. In oh-seven the Commish swore they'd stay rare. Prizes only.",
      "The Commish once said six hundred clubs should only ever be prizes, never sold. Somebody write that on a napkin.",
      "Slip missed the Commish's whole comeback because he was in school. Somebody saved the chat log for him. That's the only reason anybody knows what got said.",
      "The Commish asked the room for the top ten things he missed while he was gone. Number one: the season crash. Number two: everybody complaining he left.",
      "The Commish told the chat he was now the newb of SmallBall. Typed not the newb first. Then corrected it. Honest man.",
      "Autotraining in the Deluxe Trainer, the Commish said, is kind of like a training bot. No little balls, no glory.",
      "The famous oh-seven chat ends with the Commish typing sniff, then poof. And he was gone. Again.",
      "Footy came back on the same morning the Commish did. SmallBall Football, Mack. Some guys had their teams at a hundred percent when it went down.",
      "Somebody in that oh-seven chat pitched a Commish welcome back tournament. Winner gets a seven hundred club. Nobody knows if it ever got played.",
      "The Commish told the old chat that if people are angry, they don't have to hold back. Bold thing to say to SmallBall owners.",
      "Which Commish comeback was your favorite, Dewey? Oh-seven or twenty twenty-six? Or are we missing a few?",
      "The Commish has come back at least twice now, Mack. August oh-seven in a chat room, and November twenty twenty-six with the whole league. I'm starting to think he likes the entrance.",
      "Oh-seven, he came back to a chat room of thirty-nine people. Twenty twenty-six, he came back to two hundred forty thousand clubs. Bigger crowd, Dewey.",
      "Rank the Commish comebacks. Oh-seven had the brb and the poof. Twenty twenty-six had seven years of dust and two point nine million men waking up. Tough call.",
      "If you've got a Commish comeback we don't know about, call the booth. Somebody out there saved a chat log. Somebody always does.",
      "Three things you can count on in SmallBall: the Commish disappears, the Commish comes back, and somebody asks about hockey.",
      "Where'd the Commish go for two years? Jobs and projects around San Francisco, he said. Nokia for a while. Even a pinball game for a phone.",
      "Old-timers used to hand out free Deluxe Trainer clubs to new owners on the forums. That's SmallBall. Somebody always hands you a glove.",
    ],
    park: {
      "Jurassic Park": ["Jurassic Park, folks. Teams have been known to lose their nerve when the dinosaur shows up.", "No homers over those cliffs, Mack. Everything stays in the yard. Fielders, earn your money."],
      "World Park": ["World Park. Deep fences. Home run hitters come here to cry. Speed and contact clubs love it.", "World Park, where one dropped flag can turn a whole ballgame. Ask the old poets."],
      "Monster Park": ["Monster Park. That wall in left has eaten more fly balls than I've eaten hot dogs.", "Monster Park. Bring speed, bring contact, leave the long ball at home.", "Monster Park. Back in oh-two they called it Fox Stadium. To catch a fox, you need legs, a glove and an arm."],
      "Ocean Park": ["Ocean Park! Scoreboard's gonna light up like a pinball machine.", "Ocean Park. Players have been known to lose focus and wander off to play in the sand."],
      "Alice's Park": ["Alice's Park. A lefty's paradise. And the players get distracted flirting with Alice.", "Alice's Park, built for the lefties. Righties, keep your eyes on the ball. And off Alice."],
      "Field of Dreams": ["Field of Dreams. Plays honest, all facets of the game. Somebody always wanders off into the corn.", "Field of Dreams. A fair park. Just don't hit it into the corn, you'll never see it again."],
      "BrickYard": ["The BrickYard. Right-handed power goes to die here.", "BrickYard. Old-school park. Righty sluggers, good luck.", "The BrickYard. Catch one off those bricks and it's not an out. Lefties love it here."],
      "Homerun stadium": ["Homerun stadium. Pinball scores, folks. Pitchers, bring a helmet.", "Homerun stadium. The name is not a suggestion.", "Homerun stadium, opened back in oh-three. Owners bought it on purpose. Think about that."],
      "Centennial Field": ["Centennial Field. Built to celebrate season one hundred. Five bucks a ticket back then. All sales final.", "Centennial Field, the season one hundred park. Some history in these seats."],
      "League field": ["League field, the park every club gets. Home of everybody who hasn't bought a stadium ticket.", "Good old League field. No frills, no excuses."],
      "Home field": ["Home field. The practice grounds, where every rep teaches somebody something.", "Home field. Nice and cozy."],
      "Letterbox Park": ["Letterbox Park. Wide and short. Like me.", "Letterbox Park. Bring your reading glasses.", "Letterbox Park! They discontinued this place in oh-four. Nothing in SmallBall ever really dies."],
    },
    exhibition: ["It's an exhibition, folks. Counts for nothing on the record, but with Passive Training on, every strikeout is a batting rep. Somebody's here to study.", "Exhibition game. No standings on the line, just pride. And reps."],
    pro: ["ProLeague game. The ladder, Mack. Nine rungs from Junior to First, one up or one down every season.", "ProLeague! The organ plays the home club's anthem before these. I stood. I always stand."],
    good: ["And it's a good match: two clubs at the same star rating. This one counts for the Junior League climb.", "Good match today. Same stars, no excuses."],
    blowout: ["This is getting out of hand. We're approaching skins forty-two, Comic Book Villains zero territory.", "Somebody call the Commish. This needs a mercy rule, and SmallBall doesn't have one."],
    tired: ["No bullpen in SmallBall, Mack. One man, one game. He's losing about a percent a pitch, so by now he's throwing on fumes.", "Seventh inning, and there's no bullpen to save him. Whatever he's got left, that's the menu."],
    errLib: ["Low-star clubs make more errors. That's not me talking, that's the SmallBall Library.", "The ball never teleports in this game, Mack. It just goes wherever the glove isn't."],
    final: ["All sales final, folks. Some things never change.", "Drive home safe, everybody. Tip your hot dog guy.", "That's a wrap. I'm going to go find my car. I parked it somewhere."],
    intro: ["Mack, I've got a good feeling about this one. Then again, I had a good feeling about the gas station sushi.", "I stretched, I hydrated, and I'm wearing my lucky socks. Both of them.", "Somebody parked in my spot again, Mack, so you know I'm fired up."],
  };
  // Mack bleeds home-team colors and has no time for the visitors.
  const NEEDLE = {
    visBatter: ["Here's {n}. His batting average is more of a rumor, really.", "{n} steps in. Folks, great time to grab a hot dog.", "Here comes {n}. Keep your expectations low and you'll never be disappointed."],
    homeBatter: ["Here's {n}. Let's go, {team}!", "{n} to the plate. This guy rakes, Dewey.", "{n} steps in, and the home crowd is on its feet. Well, some of it."],
    visOut: ["Sit down, {n}. And stay down.", "That swing was ugly as hell, and I say that with love. I don't.", "Shocking. Truly nobody saw that coming."],
    visClean: ["And the {team} go down in order. Drive safe, fellas. Watch for potholes on the way out.", "One, two, three for the {team}. Somebody check if their bus is still running."],
    visHit: ["Even a broken clock, Dewey.", "Fine. Good for him, I guess.", "Lucky. That's all that was."],
    homeHit: ["That's how we do it around here!", "Oh, the {team} smell blood now!", "Yes sir! Put it on the fridge!"],
  };
  // Guests drop by the booth. Original characters; any resemblance is the booth's problem.
  const GUESTS = {
    quiz: { name: "Chet Lambert", pitch: 1.18, rate: 1.0,
      intro: ["p", "Joining us in the booth, the host of television's longest running quiz show, Chet Lambert."], hello: "Thank you, Mack. And remember, folks: please phrase your cheers in the form of a question.",
      lines: { hr: ["Ballparks for one thousand. What is... gone?", "The answer: four hundred feet and a souvenir. The question: what is a home run?"], k: ["The answer: three strikes. The question: what is, sit down?", "Ooh, I'm sorry. We were looking for 'make contact.'"], bb: ["Four balls. What is a walk? Correct, and you control the board."], dp: ["It's a Daily Double! Two outs on one play!"], out: ["What is a can of corn? Correct, for two hundred.", "The category is Routine Outs. Nobody buzzed in."], any: ["Let's check the scores. Mack, you're doing well. Dewey, you're in the negatives.", "Fun fact about our next batter: he once ate a sandwich.", "SmallBall History for five hundred: this man still owns club number one. Who is the Commish?", "Glossary for three hundred: a club marked Zz. What is... asleep, and probably an easy win?", "Old Trainers for two hundred: the trainer that was free on Fridays. What is the DT?", "Potent Potables... I'm sorry, Potent Pies. What is Training Potential?", "SmallBall Slang for four hundred: wins First League, vanishes the next season. What is knuckle dusted?", "Defunct Ballparks for six hundred: discontinued in oh-four, and yet here we are. What is Letterbox Park?", "SmallBall Merchandise for one thousand: twenty-seven thousand dollars, does not exist. What is the SmallBall Bug?"] },
      roast: [["c", "Chet, nobody asked you a question."], ["p", "Chet, it's a ballgame. Put down the little cards."], ["c", "He's been doing that all night, Mack. I asked him where the bathroom was and he said, what is down the hall."], ["p", "Chet, the scoreboard is not a game board. Stop buzzing in."]] },
    qb: { name: "Brock Callahan", pitch: 0.88, rate: 1.04,
      intro: ["p", "Also with us, a man with more championship rings than fingers, quarterback Brock Callahan."], hello: "Happy to be here, guys. I've been hydrating since Tuesday.",
      lines: { hr: ["That's what I call hip rotation. You know what else rotates? Crops. Think about it.", "When I see a ball go out like that, I think: championship DNA. I had mine tested. It's mostly championship."], "3b": ["In football, we'd call that a quarterback sneak. It's not. But it's the same energy."], k: ["See, he's in his own head. I sleep in a pressurized egg, so I'm never in my own head. I'm in the egg."], out: ["He made a great play there. And when you make a great play, that's a great play."], bb: ["Four balls? In my day you got one ball and you were grateful."], any: ["I haven't eaten a strawberry since two thousand nine. Too many seeds. Seeds slow you down.", "You know what wins ballgames, Mack? Winning. I've done a lot of it.", "I like this pitcher's footwork. Reminds me of me. Everything reminds me of me.", "In my day we trained on the ST. Uphill. Both ways. In the snow.", "I quick trained once. Whole pie, one skill. Felt incredible. Couldn't feel my legs for a week.", "I had a trainer monkey once. Great work ethic. Terrible with the pie.", "I own a SmallBall Bug. The car. Twenty-seven grand. They said it didn't exist. They built it for me. That's championship energy."] },
      roast: [["c", "Brock, you said the hot dog vendor had championship DNA."], ["p", "Thank you, Brock. Riveting, as always."], ["c", "Brock just asked me if the infield dirt is gluten free."], ["p", "Brock, that's a bat. You can't throw it."]] },
    obvious: { name: "Gary Plainfield", pitch: 1.0, rate: 0.95,
      intro: ["p", "And in the booth, the analyst's analyst, Gary Plainfield."], hello: "Thanks, Mack. Today's key to the game: whoever scores more runs, wins.",
      lines: { hr: ["When the ball goes over the fence like that, that's a home run. That's just baseball."], k: ["Three strikes there, Mack. That's an out. I've studied this."], out: ["That's a big out. Because it's an out."], any: ["If they want to win this game, they'll need to score more runs than the other team.", "You can see he's a batter, Mack. He's holding a bat.", "The team that's ahead right now is winning.", "If a club has a Zz next to it, Mack, it's probably asleep. I've studied this.", "There's no bullpen in this game, so the pitcher who starts... is the pitcher. That's just facts.", "Seventh League is in between Eighth League and Sixth League, Mack. I've studied the map."] },
      roast: [["c", "Groundbreaking, Gary."], ["p", "Gary, they pay you for this."], ["c", "Somebody write that down. Actually, don't."]] },
  };

  // Per-game memory, built only from what's on screen.
  const GS = {};
  const gstate = (id) => GS[id] || (GS[id] = { hits: {}, kRun: 0, half: "", halfRuns: 0, on: 0, said: {}, last: Date.now(), guest: null, guestIn: false });
  const shortName = (g, full) => { const parts = full.split(/\s+/); const short = parts.length > 1 ? parts[parts.length - 1] : full; if (g.said[full]) return short; g.said[full] = 1; return full; };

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
  const airedLately = (t, ms) => AIRED.has(t) && Date.now() - AIRED.get(t) < (ms || 1200000);
  function freshBit(key, pool) { for (let i = 0; i < 6; i++) { const b = pickFresh(key, pool); if (!airedLately(b[0][1])) return b; } return null; }
  const voiceKey = (it) => (it.who === "g" ? it.g || "quiz" : it.who);
  function onAir(it, ms) {
    if (it.who === "pause") return;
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
  function sayLore(pri, o) { const t = pickFresh("lore", L_COL.lore); return say(loreWho(t), t, pri, o); }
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
  // Mack hands over now and then (fixed lines, pre-recorded), and says thanks less often.
  const HANDOFF = { c: ["Dewey, what are you seeing?", "Dewey?", "What do you make of it, Dewey?", "Dewey, take us through it."], quiz: ["Chet, your thoughts?", "Chet, what have you got?"], qb: ["Brock, how do you see it?", "Brock, what's your read?"], obvious: ["Gary, any analysis?", "Gary, break it down for us."] };
  const ACK = ["Good point.", "Well said.", "Can't argue with that.", "Fair enough.", "I'll buy that."];
  // Say an analysis note: pick the voice, maybe a handoff first, maybe a word from Mack after. Returns who spoke.
  function analyze(id, g, note, o = {}) {
    if (!note || (note.key && !fresh(g, note.key, note.rest))) return "";
    const w = pickAnalyst(g, note); if (!w) return "";
    if (note.key) mark(g, note.key);
    const who = w === "c" ? "c" : "g", base = { maxAge: o.maxAge || 9000, talk: true, ev: o.ev, g: who === "g" ? w : undefined };
    if (o.hand && Math.random() < o.hand) say("p", pickFresh("hand" + w, HANDOFF[w]), 1, Object.assign({}, base, { talk: true }));
    const said = say(who, note[w], 1, base);
    if (said && w === "c" && o.ack !== false && Math.random() < (o.ack || 0.12)) say("p", pickFresh("ack", ACK), 0, { maxAge: base.maxAge + 3000, talk: true, ackOf: said });
    return w;
  }
  // The notes themselves. Each has Dewey's version and, where it suits them, the guests'. A missing version means
  // that voice leaves it to the others.
  const SIDE = (id, s) => { const t = teams(id); return s === "away" ? t.away : t.home; };
  function pitcherName(id, fld) { const b = BS[id]; const n = b && b.sp && b.sp[fld]; return n ? n.split(/\s+/).pop() : ""; }
  function batterNote(id, g, full) {
    const bk = book(g), key = Object.keys(bk.pa).find((k) => k === full) || (() => { const last = full.split(/\s+/).pop(), m = Object.keys(bk.pa).filter((k) => k.split(/\s+/).pop() === last); return m.length === 1 ? m[0] : ""; })();
    const pa = key ? bk.pa[key] : null; if (!pa || !pa.length) return null;
    const n = full.split(/\s+/).pop(), hits = pa.filter((x) => HITW[x]), ks = pa.filter((x) => x === "k").length, bbs = pa.filter((x) => x === "bb").length;
    const sig = pa.join(",");
    if (hits.length >= 2) {
      const words = hits.map((x) => HITW[x]), lst = listW(words.map(aN));
      return { key: "bat:" + key + ":" + sig, c: `${n} already has ${lst} today.`, quiz: `The answer: ${lst}. The question: what has ${n} done today?`, obvious: `${n} has ${say1(hits.length)} hits today, Mack. That's more than none. I've studied this.`, qb: `${n}'s got ${say1(hits.length)} hits today. That's a winner's mentality. I'd know.` };
    }
    if (hits.length === 1) {
      const w = HITW[hits[0]];
      return { key: "bat:" + key + ":" + sig, c: hits[0] === "hr" ? `${n} homered earlier today. Pitchers remember that.` : `${n} has ${aN(w)} today already.`, quiz: `Earlier Today for two hundred: ${aN(w)}. Who is ${n}?`, qb: hits[0] === "hr" ? `${n} went deep earlier. Confidence, Mack. You can see it in the walk.` : "" };
    }
    if (ks >= 2) return { key: "bat:" + key + ":" + sig, c: `The pitcher has struck ${n} out ${times(ks)} already today.`, obvious: `${n} has struck out ${times(ks)} today. He'd like to stop doing that.`, qb: `${n}'s been punched out ${times(ks)}. Gotta flush it, Mack. I flush everything.` };
    if (bbs >= 2) return { key: "bat:" + key + ":" + sig, c: `${n}'s walked ${times(bbs)} today. Good eye, or nobody wants to pitch to him.` };
    return null;
  }
  function pitchNote(id, g, r, p) {
    const P = r.P, pn = pitcherName(id, r.fld), who = pn || `the ${SIDE(id, r.fld)} pitcher`, Who = capF(who);
    if ((p.k === "k" || p.k === "kc") && [5, 8, 10, 12, 15].includes(P.k) && book(g).full)
      return { key: "pk:" + r.fld + ":" + P.k, c: `That's ${say1(P.k)} strikeouts for ${who} today.`, quiz: `Strikeouts for six hundred: ${say1(P.k)}. What is a good day for ${who}?`, obvious: `${Who} has ${say1(P.k)} strikeouts, Mack. Strikeouts are good for pitchers.`, qb: `${capF(say1(P.k))} strikeouts. That's a closer's mentality, and he's a starter.` };
    if (["k", "kc", "out", "dp"].includes(p.k) && P.row >= 6 && P.row % 3 === 0)
      return { key: "prow:" + r.fld + ":" + P.row, c: `${Who} has retired ${say1(P.row)} in a row.`, obvious: `${Who} keeps getting people out, Mack. ${capF(say1(P.row))} in a row. That's what you want.`, qb: `${capF(say1(P.row))} straight. He's in a rhythm, Mack. Rhythm is everything. Ask my dance instructor.` };
    if (p.k === "bb" && P.w >= 4 && book(g).full) return { key: "pw:" + r.fld + ":" + P.w, c: `That's ${say1(P.w)} walks for ${who}. He's living dangerously.`, obvious: `${capF(say1(P.w))} walks. Walks put people on base, Mack.` };
    return null;
  }
  function rallyNote(id, g, r) {
    const H = r.H, team = SIDE(id, r.bat);
    if (H.hitRow >= 3) return { key: "hrow:" + H.key + ":" + H.hitRow, c: `That's ${say1(H.hitRow)} straight hits for the ${team}.`, qb: `${capF(say1(H.hitRow))} hits in a row. That's a two-minute drill, Mack. In baseball.`, quiz: `${capF(say1(H.hitRow))} straight hits. What is a rally? Correct, and the ${team} control the board.` };
    if (H.reach >= 3 && H.hitRow < 3) return { key: "reach:" + H.key + ":" + H.reach, c: `${capF(say1(H.reach))} straight ${team} aboard. Something's brewing.`, obvious: `The ${team} keep getting on base, Mack. That's how runs happen.` };
    return null;
  }
  function leadNoteText(id, g, ev) {
    const bk = book(g), team = SIDE(id, ev.side), other = SIDE(id, ev.side === "away" ? "home" : "away"), d = bk.down[ev.side];
    const back = d >= 3 ? ` They were down ${say1(d)} in this one.` : "";
    if (ev.k === "change") return { key: "lead:" + bk.changes, c: (bk.full && bk.changes >= 2 ? `That's lead change number ${say1(bk.changes)}. ` : "And that's a lead change. ") + `The ${team} are in front.` + back, qb: "That's momentum, Mack. You can't teach momentum. I've tried. Twice.", obvious: `The ${team} have more runs than the ${other} now. So they're winning.`, quiz: `Lead Changes for four hundred. Who are the ${team}? Correct.` };
    if (ev.k === "tie") return { key: "tie:" + bk.changes + ":" + Date.now(), c: `And we're all square.${back}`, obvious: "Both teams have the same number of runs, Mack. That's a tie." , qb: `Tie ballgame. This is where champions are made. I'd know. I've made several.` };
    if (ev.k === "first" && bk.full) return { key: "first", c: `First blood to the ${team}.`, quiz: `First to score, for two hundred. Who are the ${team}?` };
    if (ev.k === "ahead" && back) return { key: "ahead:" + ev.side + ":" + d, c: `The ${team} have climbed all the way back.${back}` };
    return null;
  }
  // At the end of a half: what that half was, and now and then how the game stands.
  function halfNote(id, g, endHalf, inn) {
    const bk = book(g), b = BS[id] || {}, H = bk.lastHalf, bat = endHalf === "top" ? "away" : "home", team = SIDE(id, bat);
    const score = b.score || [0, 0], diff = Math.abs(score[0] - score[1]), lead = score[0] > score[1] ? "away" : score[1] > score[0] ? "home" : "";
    // late and close: say so once an inning
    if (inn >= 7 && diff <= 1 && fresh(g, "late:" + inn)) {
      const wd = diff ? "One-run game" : "Tie game";
      return { key: "late:" + inn, c: `${wd} in the ${ord(inn)}. Every pitch matters now.`, qb: `${wd}, ${ord(inn)} inning. This is winning time, Mack. I've won a lot of times.`, obvious: `${wd}, late. Somebody's going to win this, Mack. Probably.` };
    }
    // the pitcher who just worked the half, from the third on (only with the whole game in the book)
    const fld = bat === "away" ? "home" : "away", P = bk.pit[fld], pn = pitcherName(id, fld);
    if (bk.full && inn >= 3 && pn && (P.k >= 4 || P.w >= 3) && Math.random() < 0.5 && fresh(g, "pline:" + fld + ":" + P.k + ":" + P.w + ":" + P.h, 864e5) && fresh(g, "pline:" + fld, 360000)) {
      mark(g, "pline:" + fld);
      const parts = [`${say1(P.k)} strikeout${P.k === 1 ? "" : "s"}`, `${say1(P.w)} walk${P.w === 1 ? "" : "s"}`, `${say1(P.h)} hit${P.h === 1 ? "" : "s"}`];
      return { key: "pline:" + fld + ":" + P.k + ":" + P.w + ":" + P.h, c: `${pn} through ${say1(inn)}: ${listW(parts)}.`, quiz: `${pn}'s line, for eight hundred: ${listW(parts)}. What is a day's work?`, obvious: `${pn} has thrown a lot of pitches, Mack. ${capF(listW(parts))}. Those are his numbers.` };
    }
    if (H && H.full && H.r >= 2) return { key: "rec:" + H.key, c: `The ${team}: ${say1(H.r)} runs on ${say1(H.h)} hit${H.h === 1 ? "" : "s"} that inning.`, quiz: `${capF(say1(H.r))} runs on ${say1(H.h)} hit${H.h === 1 ? "" : "s"}. What is a productive inning?`, obvious: `The ${team} scored ${say1(H.r)} runs that inning, Mack. Runs are the main thing.` };
    if (endHalf === "bottom" && (inn === 3 || inn === 6) && bk.full && lead) {
      const L = bk.side[lead], O = bk.side[lead === "away" ? "home" : "away"], lt = SIDE(id, lead), ot = SIDE(id, lead === "away" ? "home" : "away");
      const hits = L.h > O.h ? ` They've out-hit the ${ot} ${say1(L.h)} to ${say1(O.h)}.` : L.h < O.h ? ` The ${ot} have more hits, ${say1(O.h)} to ${say1(L.h)}, and less to show for it.` : "";
      return { key: "thru:" + inn, c: `Through ${say1(inn)}, the ${lt} lead by ${say1(diff)}.${hits}`, obvious: `Through ${say1(inn)}, the ${lt} are ahead, Mack. If the game ended now, they'd win. It doesn't end now.` };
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
    const t = teams(id), [a, h] = b.score;
    if (a === h) return final ? `${capF(say1(a))} all.` : `We're tied at ${say1(a)}.`;
    const homeUp = h > a, hi = Math.max(a, h), lo = Math.min(a, h), lead = homeUp ? t.home : t.away, trail = homeUp ? t.away : t.home;
    if (homeUp && !final && !plain && R.lean !== "fair" && Math.random() < 0.4) return `The good guys are up, ${say1(hi)} to ${say1(lo)}!`;
    return `${lead} ${say1(hi)}, ${trail} ${say1(lo)}.`;
  }
  function innWords(txt) {
    const n = +((/(\d+)/.exec(txt || "") || [])[1] || 0); if (!n) return "";
    return `${/▼|bot/i.test(txt) ? "bottom" : "top"} of the ${ord(n)}`;
  }
  const outWords = (o) => { const n = +String(o || "").replace(/\D/g, "") || 0; return n === 0 ? "nobody out" : n === 1 ? "one out" : "two outs"; };
  function sitLine(id) {
    const b = BS[id]; if (!b || !b.score || !b.innTxt || /final/i.test(b.innTxt)) return "";
    const inn = innWords(b.innTxt); if (!inn) return "";
    const sk = inn + "|" + b.outs + "|" + b.score.join("-"); if (b.sitKey === sk && Date.now() - b.sitAt < 60000) return "";   // nothing's changed since he said it
    b.sitKey = sk; b.sitAt = Date.now();
    return capF(fill(pickFresh("sit", L_COL.sit), { inn, outs: outWords(b.outs), score: scoreLine(id, b, false, true) }).replace(/\s+/g, " ").trim());
  }
  const countWords = (b, s) => (b === 3 && s === 2 ? "full count" : `${b ? say1(b) : "oh"} and ${s ? say1(s) : "oh"}`);
  function pitchMode(b) {
    if (R.pitches === "off") return "off"; if (R.pitches === "all") return "all";
    if (R.pitches === "some" || SHOW()) return "some";        // the show: a pitch now and then, and every full count
    const iv = b.iv.slice(-4).sort((x, y) => x - y); const med = iv.length ? iv[Math.floor(iv.length / 2)] : 5000;
    return med < 2200 ? "off" : med < 3800 ? "key" : "all";       // 4× → results only, 2× → the big counts, 1× → every pitch
  }
  function watchBoard(f, id) {
    const b = BS[id] = { pitches: -1, cnt: [0, 0], pending: null, iv: [], lastPitch: 0, batter: "", score: null, final: false, hr: 0, err: [0, 0], fast: 0, dueSaid: "", opened: false };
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
          say("p", `${park ? `We're coming to you from ${park}. ` : ""}${sp ? `On the mound, ${sp[1].replace(/\*+/g, "")} for the ${t.away}, and ${sp[2].replace(/\*+/g, "")} for the ${t.home}.` : ""}`, 2, { maxAge: 25000 });
          if (q0 && park && L_COL.park[park] && Math.random() < 0.85) say("c", pick(L_COL.park[park]), 1, { maxAge: 25000 });
          const mk = S.meta[id] || {};
          if (q0 && Math.random() < 0.6) { const kl = mk.kind === "exhibition" ? L_COL.exhibition : mk.kind === "pro" ? L_COL.pro : mk.good ? L_COL.good : null; if (kl) say(mk.kind === "pro" ? "p" : "c", pick(kl), 1, { maxAge: 25000 }); }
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
          say("p", pickFresh("due", [`Due up: ${list}.`, `Coming up this half: ${list}.`, `${list}, due up.`]), 2, { maxAge: 10000 });
        }
      }
      // errors on the line score
      if (errs.length >= 2) {
        const e2 = errs.slice(-2);
        [0, 1].forEach((i) => { if (e2[i] > (b.err[i] || 0)) { const t = teams(id); const team = i === 0 ? t.away : t.home; if (q0 && e2[i] >= 2) say("c", fill(pickFresh("err", L_COL.errors), { e: say1(e2[i]), team }), 1, { maxAge: 9000 }); else { say("p", `And that'll be an error on the ${team}.`, 1, { maxAge: 9000 }); if (q0 && Math.random() < 0.35) say("c", pick(L_COL.errLib), 1, { maxAge: 9000 }); } } });
        b.err = e2;
      }
      // home run count for the game
      if (hrN > b.hr) { b.hr = hrN; if (hrN >= 2 && q0) say("c", fill(pickFresh("hrc", L_COL.hrCount), { n: say1(hrN) }), 1, { maxAge: 10000 }); }
      // the inning changed on the scoreboard: the score, every half (or every full inning), whatever the play log says
      if (innPrev && inn && innPrev !== inn && !/final/i.test(inn) && R.updates !== "off") {
        const n0 = +((/(\d+)/.exec(innPrev) || [])[1] || 0), wasBot = /▼|bot/i.test(innPrev), key = (wasBot ? "B" : "T") + n0;
        if (n0 && !(g.halfSaid && g.halfSaid[key]) && (R.updates === "half" || wasBot)) {
          (g.halfSaid || (g.halfSaid = {}))[key] = Date.now();
          const lead = wasBot ? pickFresh("endinn", [`After ${say1(n0)}, `, `Through ${say1(n0)}, `, `${capF(say1(n0))} in the books: `]) : pickFresh("midinn", [`Middle of the ${ord(n0)}: `, `Halfway through the ${ord(n0)}, `, `At the break in the ${ord(n0)}, `]);
          say("p", lead + scoreLine(id, Object.assign({}, b, { score }), false, true), 3, { maxAge: 20000 });
          if (b.score) b.scoreSaid = true;
        }
      }
      // the batter
      if (bm && bm[1] !== b.batter) {
        b.batter = bm[1];
        const t = teams(id, /▲/.test(inn) ? "top" : "bottom"), n = shortName(g, bm[1].replace(/\*+/g, "").trim());
        const q = quipOdds();
        // the batter card: stars and hits today are public; skills only for your own clubs
        const card = d.querySelector(".sb-card"), ct = card ? card.textContent : "", last = bm[1].trim().split(/\s+/).pop();
        const okCard = ct.includes(last), stars = okCard ? parseFloat((/([\d.]+)\s*★/.exec(ct) || [])[1]) : NaN, hToday = okCard ? +((/·\s*(\d+)\s*H\b/.exec(ct) || [])[1] || 0) : 0;
        const sk = okCard && MINE[id] && MINE[id].has(t.visBat ? "away" : "home") ? { pow: +((/POW\s*(\d+)/.exec(ct) || [])[1] || 0), con: +((/CON\s*(\d+)/.exec(ct) || [])[1] || 0), run: +((/RUN\s*(\d+)/.exec(ct) || [])[1] || 0) } : null;
        let line;
        if (SHOW() && (RQ.length || speaking || Math.random() > 0.4)) { /* the show skips most intros */ }
        else if (q && R.lean !== "fair" && Math.random() < q * 0.5) line = fill(pickFresh(t.visBat ? "nvb" : "nhb", t.visBat ? NEEDLE.visBatter : NEEDLE.homeBatter), { n, team: t.bat });
        else if (!isNaN(stars) && Math.random() < 0.35) line = `Now batting, ${n}, a ${starWords(stars)} star hitter, ${POSP[bm[2]] || ""}.`;
        else line = pickFresh("bat", [`Now batting, ${n}, ${POSP[bm[2]] || ""}.`, `${n} steps in.`, `Here's ${n}.`]);
        // what he's done today, from the scorebook: the analyst's to tell, in place of Mack's add-on and the star quip
        const bn0 = q && Math.random() < 0.7 ? batterNote(id, g, bm[1].replace(/\*+/g, "").trim()) : null, bn = bn0 && fresh(g, bn0.key) ? bn0 : null;
        if (!bn && line && hToday >= 2) line += ` He's already got ${say1(hToday)} hits today.`;
        else if (!bn && !line && hToday >= 2 && Math.random() < 0.6) line = `${n} again. He's already got ${say1(hToday)} hits today.`;
        if (R.sit === "every" || (R.sit !== "off" && Math.random() < (mackHeavy() ? 0.11 : 0.22))) { const sl = sitLine(id); if (sl) say("p", sl, 1, { maxAge: 5000 }); }
        if (line) say("p", line, 1, { maxAge: 4000 });
        if (bn && analyze(id, g, bn, { maxAge: 7000, ack: false })) { /* said */ }
        else if (q && !isNaN(stars) && stars < 2 && Math.random() < q * 0.7) say("c", fill(pickFresh("slo", L_COL.starLow), { s: starWords(stars) }), 1, { maxAge: 5000 });
        else if (q && !isNaN(stars) && stars >= 6 && Math.random() < q * 0.45) say("c", fill(pickFresh("shi", L_COL.starHigh), { s: starWords(stars) }), 1, { maxAge: 5000 });
        else if (q && sk && Math.random() < q * 0.6) {
          const traits = [sk.pow >= 85 && "light-tower power", sk.con >= 90 && "a bat that finds everything", sk.run >= 90 && "wheels"].filter(Boolean);
          if (traits.length) say("c", `This guy's got ${traits.join(", and ")}. Our guy, Mack.`, 1, { maxAge: 5000 });
        }
      }
      // a pitch
      if (np > b.pitches) {
        if (b.lastPitch) b.iv.push(now - b.lastPitch); b.lastPitch = now; g.last = now;
        const newHigh = mph > b.fast && b.fast > 0 && mph >= 85; if (mph > b.fast) b.fast = mph;
        b.pending = { at: now, before: b.cnt.slice(), mph, newHigh }; b.pitches = np;
        if (q0 && (np === 100 || np === 150)) say("c", pickFresh("p100", L_COL.pitches100).replace("one hundred", np === 150 ? "one fifty" : "one hundred").replace("a hundred", np === 150 ? "a hundred and fifty" : "a hundred"), 1, { maxAge: 6000 });
      }
      if (cnt[0] !== b.cnt[0] || cnt[1] !== b.cnt[1]) {
        const p = b.pending, mode = pitchMode(b);
        if (p && mode !== "off") {
          const [b0, s0] = p.before, [b1, s1] = cnt; let line = "";
          if (b1 === b0 + 1 && s1 === s0) line = s1 === 0 && b1 < 3 ? pickFresh("ball", [`Ball ${say1(b1)}.`, `Outside, ball ${say1(b1)}.`, `Low. Ball ${say1(b1)}.`]) : b1 === 3 && s1 === 2 ? "Ball three. Full count!" : pickFresh("ball2", [`Ball. ${capF(countWords(b1, s1))}.`, `Misses. ${capF(countWords(b1, s1))}.`]);
          else if (s1 === s0 + 1 && b1 === b0) line = b1 === 0 && s1 < 2 ? pickFresh("strike", [`Strike ${say1(s1)}.`, `Strike ${say1(s1)}, on the corner.`]) : b1 === 3 && s1 === 2 ? "Strike two. Full count!" : pickFresh("strike2", [`Strike. ${capF(countWords(b1, s1))}.`, `Gets him. ${capF(countWords(b1, s1))}.`]);
          const key = (b1 === 3 && s1 === 2) || (b1 === 0 && s1 === 2) || (b1 === 3 && s1 === 0);
          const some = mode === "some" && !RQ.length && !speaking && ((b1 === 3 && s1 === 2 && Math.random() < 0.7) || Math.random() < 0.12);
          // a routine ball or strike gives way when Dewey or the guest is mid-thought or waiting to speak (a radio
          // play-by-play man doesn't call every pitch over his partner); the big counts are always called
          const booth = (speaking && speaking.who !== "p" && speaking.who !== "pause") || RQ.some((x) => x.who !== "p" && x.who !== "pause" && !x.seg);
          const yieldTo = mode === "all" && !key && booth && !(b1 === 3 && s1 === 2);
          if (line && !yieldTo && (mode === "all" || (mode === "key" && key) || some)) {
            if (p.newHigh) line += ` ${p.mph} on the gun. That's the fastest pitch of the day!`;
            else if (p.mph && Math.random() < 0.14) line += ` ${say1(p.mph)} on the gun.`;
            say("p", line, 1, { maxAge: 1800, live: true });
            const q = quipOdds();
            if (q && p.mph && p.mph <= 70 && Math.random() < q * 0.35) say("c", fill(pickFresh("slow", L_COL.slow), { mph: p.mph }), 1, { maxAge: 3500 });
            else if (q && p.mph >= 93 && Math.random() < q * 0.5) say("c", fill(pickFresh("fast", L_COL.fast), { mph: p.mph }), 1, { maxAge: 3500 });
            else if (q && b1 === 3 && s1 === 2 && Math.random() < q * 0.5) say("c", pickFresh("full", L_COL.full), 1, { maxAge: 3000 });
          }
        }
        b.pending = null; b.cnt = cnt;
      }
      // contact: a pitch, and the count didn't move. The ball's in play (or fouled off with two strikes).
      if (b.pending && now - b.pending.at > 750) {
        const pmode = pitchMode(b);
        if (pmode === "all" || pmode === "key" || (pmode === "some" && b.pending.before[1] < 2 && !RQ.length && Math.random() < 0.25)) say("p", pickFresh("contact", L_PBP.contact), 2, { maxAge: 1500, cut: true, live: true });
        b.pending = null;
      }
      // the score, as soon as the scoreboard changes
      if (score[0] !== b.score[0] || score[1] !== b.score[1]) {
        b.score = score; b.scoreAt = now; b.scoreSaid = false;
        const lev = trackScore(g, score);   // a lead change, a tie, the first run: the analyst's, once Mack has called the play
        if (lev && q0) setTimeout(() => { if (gameOn() && id === radioGame()) { const ln = leadNoteText(id, g, lev); if (ln) analyze(id, g, ln, { maxAge: 12000, ack: 0.15 }); } }, 2500);
        if (q0 && Math.abs(score[0] - score[1]) >= 10 && !b.blowSaid) { b.blowSaid = true; setTimeout(() => say("c", pick(L_COL.blowout), 1, { maxAge: 8000 }), 2500); }
      }
      if (b.scoreAt && !b.scoreSaid && now - b.scoreAt > 1500) { b.scoreSaid = true; b.scoreSaidAs = { v: b.score.join("-"), at: now }; say("p", scoreLine(id, b), 2, { maxAge: 12000 }); }
      // the final out
      if (/final/i.test(inn) && !b.final) {
        b.final = true; b.finalAt = Date.now(); organ(2);
        say("p", `And that's the ballgame! Final score: ${scoreLine(id, b, true)}`, 3, { maxAge: 30000, cut: true });
        if (quipOdds()) say("c", pickFresh("final", L_COL.final), 3, { maxAge: 30000 });
      }
    }, 150);
  }


  // ---- The show: segments for the breaks between half-innings ----
  // Stories are little two-man bits, from the Home Plate News archive and the old forums (see LORE.md).
  const STORIES = [
    [["p", "Dewey, tell the folks about the season nobody could hit a home run."], ["c", "Early days, Mack. Not one homer all season. Games went one-nothing, twenty-three innings, an hour and a half."], ["p", "And the next season?"], ["c", "They fixed it. Too well. Every game was thirty to twenty-nine. Three homers a game per hitter. Pitchers wept."]],
    [["c", "You know what the Factcat leak was, Mack?"], ["p", "Enlighten me."], ["c", "A bug that handed out free training. Found on a Saturday night, fixed by Sunday morning. Legend says a club touched ten stars for a few minutes."], ["p", "Ten stars. For a few minutes. Like Cinderella, if Cinderella was a shortstop."]],
    [["p", "Back in 2002 the SmallBall Mall sold an official cap. They made a hundred forty-four of them."], ["c", "And the SmallBall Bug, Mack. Don't forget the Bug."], ["p", "A car. Twenty-seven thousand dollars. It did not exist."], ["c", "But they said they'd build you one! That's customer service."]],
    [["c", "Mack, Monster Park didn't always have that name."], ["p", "No?"], ["c", "Fox Stadium. 2002. The paper said to catch a fox you need legs, a glove and an arm. Power alone won't cut it."], ["p", "So it's a fox hunt. With bats. Got it."]],
    [["p", "Ryes Crew won First League four seasons in a row, Dewey."], ["c", "And the next champion, a twenty-year-old from a Greek village of two thousand people, said matching that was impossible."], ["p", "She learned baseball watching CNN and won First League anyway."], ["c", "I learned baseball watching CNN and I'm in the booth. We all have our paths."]],
    [["c", "In 2002 the paper asked: if a monkey trained your team for you, would you be a cheater?"], ["p", "And?"], ["c", "Verdict: no. As long as you tell the monkey where to spend the pie. The monkey's a tool. You're still the manager."], ["p", "I've worked for that monkey."]],
    [["p", "Fat Tuesday, two thousand four. The forums went down."], ["c", "Grown men wrote poetry about it, Mack. Rhyming poetry. In the newspaper."], ["p", "Did the forums come back?"], ["c", "They did. The poetry did not improve."]],
    [["c", "Remember the Official SmallBall Chat?"], ["p", "New Year's Eve 2003 to October 2006."], ["c", "Some owners visited. Some owners lived there. Slip'N'Sliders lived there. They had to evict him."], ["p", "He's still looking for a new chat, Dewey. Somewhere, somehow, someway."]],
    [["p", "The original SmallBall Radio, Dewey. Two thousand two. Season reports and an open phone line to Northern California."], ["c", "And a frog. Johnny Bosco. Management was terrified of what he'd say."], ["p", "What did he say?"], ["c", "Ribbit. Mostly ribbit. We're carrying on his legacy."]],
    [["c", "The 900 Club, Mack. 2002. Ninety-nine limited edition clubs, numbered nine hundred to nine ninety-nine."], ["p", "What did they cost?"], ["c", "Sixty-five bucks. And the paper told everybody else to go stomp them when they showed up."], ["p", "Pay sixty-five dollars to get stomped. That's SmallBall."]],
    [["p", "In 2006 the Commish went quiet, and the forums started a thread called The Search for Commish."], ["c", "Two hundred eighty-six replies, Mack. Somebody spotted his name online one day and the whole league lost its mind."], ["p", "Did they find him?"], ["c", "He came back in 2026 with a new game. Took the long way."]],
    [["c", "Life in the SmallBall Lane, Mack. Old Home Plate News column."], ["p", "Go on."], ["c", "Seventh League is a highway rest stop. You pull in to stretch, maybe nap, and three seasons later you're friends with the vending machine guy."], ["p", "And Sixth League?"], ["c", "There's an old man in a tent preaching the evils of the tenth star. Ten-star club. Stuck in Sixth for four seasons."]],
    [["p", "Dial-up days, Dewey."], ["c", "Ten, fifteen minutes on Net Zero just to load your team page."], ["p", "And then?"], ["c", "And then you find out you lost to a club named Comic Book Villains. Character building."]],
    [["c", "A kid wrote the official fictional origin of SmallBall in 2002."], ["p", "Let's hear it."], ["c", "Kid breaks a window playing ball in the house. Mom says no baseball in the house. So he makes it small."], ["p", "SmallBall. Honestly that's better than most real origin stories."]],
  ];
  const TRIVIA = [
    ["What year did the first SmallBall season open?", "Two thousand one. February eighteenth."],
    ["Which club number does the Commish own?", "Number one. The New York 9."],
    ["What was Monster Park called back in 2002?", "Fox Stadium."],
    ["How many official SmallBall caps were ever made?", "One hundred forty-four."],
    ["What did the SmallBall Mall want for the SmallBall Bug?", "Twenty-seven thousand dollars. For a car that did not exist."],
    ["What does a Zz next to a club mean?", "Asleep. And probably an easy win."],
    ["What do you call a club that wins First League and vanishes the next season?", "Knuckle dusted."],
    ["What does U.F.O. stand for in SmallBall slang?", "Unconfirmed Fraudulent Opponent."],
    ["How many clubs were born in 2003, the biggest crop ever?", "Sixty-nine thousand four hundred twenty."],
    ["Which ballpark was discontinued in January 2004?", "Letterbox Park. And yet, here it is."],
    ["How many First League titles in a row did Ryes Crew win?", "Four."],
    ["What did a 900 Club team cost in 2002?", "Sixty-five dollars."],
    ["Before 2002, how often did your TP pie refill?", "Every twelve hours."],
    ["What was the name of the frog on the original SmallBall Radio?", "Johnny Bosco."],
    ["Which season did Centennial Park celebrate?", "Season one hundred."],
    ["How many clubs came back for the 2026 relaunch?", "Two hundred forty-two thousand, one hundred ninety-one."],
    ["How many levels are on the ProLeague ladder?", "Nine. Junior up to First."],
    ["How fast can a ten-star arm throw in this game?", "A hundred and one."],
    ["In old SmallBall slang, what's frogging?", "Starting games from several computers at once."],
    ["Which trainer was free every Friday?", "The Deluxe Trainer. Free DT Fridays."],
    ["What season number did the relaunch open with?", "Four eighty-four."],
    ["Where did the free SmallBall stickers ship from?", "Half Moon Bay, California."],
    ["How long is a SmallBall season?", "Two weeks."],
    ["How many bullpen pitchers does a SmallBall club carry?", "None. One man, one game."],
  ];
  // Fixed lines from the break segments and elsewhere, kept here so Enhanced voices can pre-record them.
  const TRIV_OPEN = ["It's time for SmallBall Trivia!", "SmallBall Trivia time, folks. Play along at home.", "Trivia break! Brought to you by nobody. We have no sponsors."];
  const STRETCH_OPEN = "It's the seventh inning stretch! Everybody up.";
  const STRETCH_C = ["I'm up. I'm stretching. Something popped.", "The organist is giving it everything she's got. She's got about four notes.", "Stretch it out, folks. The pitcher sure can't. No bullpen."];
  const BIGQ = ["Those clubs play more games than I eat hot dogs, and Mack, I eat a lot of hot dogs.", "The BigLeague: anybody can play anybody. It's democracy with bats.", "I'm told the standings are updated live. Unlike me."];
  const FIRST_NOTE = "And that's a first, by the way. Write it down.";
  const BACK_ON_AIR = "SmallBall Radio, back on the air. First time since the frog. Somebody check on Johnny Bosco.";
  // The booth test: one line from each of the five.
  const TEST_LINES = [["p", "Testing, one two. Mack Ramsey here. Two and one... swung on, and that ball is outta here!"], ["c", "And I'm Dewey Seeds. They've asked me to stop eating the microphone foam."],
    ["quiz", "Chet Lambert here. What is... a microphone check?"], ["qb", "Brock Callahan. I've been hydrating for this mic check since Tuesday."], ["obvious", "Gary Plainfield. If you can hear this, the microphone is working. I've studied this."]];
  const WRONG = ["Is it... Herbert Hoover?", "I'm going to say forty-two.", "Pass. I panicked.", "Whatever the Commish says, I'm saying that.", "Can I phone a friend? Johnny Bosco?", "Is the answer pie? It's usually pie."];
  function storySeg() {
    const st = pickFresh("story", STORIES);
    st.forEach(([w, t], i) => say(w, t, 2, { maxAge: 90000, seg: true, on: i === 0 ? () => tvCard({ k: "From the archives", h: "Tales from the Dugout", p: "Mack and Dewey dig into SmallBall history." }, 9000 * st.length) : null }));
  }
  // 📼 Synthia Small: the original voice of SmallBall Radio (2002), still in the booth and a little off her rocker.
  // Once a game she reads a "season report" from whatever year she thinks it is, and now and then she pipes up mid-game.
  const SYN = {
    intro: [
      "And now, back to the O.G. of SmallBall Radio. She's been doing this since two thousand two. Synthia Small.",
      "Folks, the original voice of SmallBall Radio is in the building. Synthia, the mic is yours.",
      "Now back to the O.G. of SmallBall Radio, Synthia Small. Somebody help her find the microphone.",
      "It's that time, everybody. The first lady of SmallBall Radio, the one, the only, Synthia Small.",
    ],
    hello: [
      "Thank you, Mack. Or is it Mark? It's always been one of you.",
      "Is this thing on? Johnny, stop chewing on the cord.",
      "Hello, hello. This is Synthia Small with your season report. Which season? A good one, dear.",
      "Good evening, SmallBallers. Or good morning. I don't have a window in here.",
    ],
    report: [
      "Here is your season report. The pies are refilling every twelve hours now, so set your alarm clocks, everybody.",
      "Big news from the Eighth League. There is an Eighth League now. I've been told that's news.",
      "The Deluxe Trainer is out, and Free DT Fridays are back. Or they're gone. One of those.",
      "A reminder from the Commissioner: he will never ask for your password. I asked for his once. He didn't give me his either.",
      "First League standings this week: Ryes Crew is on top. Ryes Crew is always on top. I checked in two thousand three and I haven't needed to check since.",
      "We have a caller on the open line from Northern California. Go ahead, caller. ... He hung up. They always hang up.",
      "My grandson tells me the game came back after seven years. I never left, dear. I've been sitting right here in this booth the whole time. Nobody brought me lunch.",
      "The weather in Half Moon Bay is lovely. That's where the stickers come from. I have four hundred of them in my purse. Would you like one?",
      "Johnny Bosco the frog sends his regards. He says ribbit. I think he means it this time.",
      "Don't forget to train your running, folks. Unless it eats your whole pie. Then don't.",
      "I'm told the score is something to something. I leave the numbers to the young men.",
      "In my day we loaded the team page on dial-up. Fifteen minutes. It built character. And dust.",
      "The Fourth League is a crime against humanity. I said that on the air in two thousand four and they made me apologize. I'm not sorry.",
      "A big hello to the Official SmallBall Chat. Thirty-nine people last night! A record! Somebody tell the Grapevine.",
      "And the Commish is back! Again! I've baked a pie. A two-day pie. It's in the jar with the jelly beans.",
      "Hockey comes out tomorrow. I've been saying that since two thousand seven, and one of these days I'm going to be right.",
      "Somebody asked me what a spawner is. I said it's a fish. They said no. I'm sticking with fish.",
      "Ten-star clubs are very nice, but I've always liked a nice four-star club. They call more often.",
    ],
    out: [
      "That's your season report. Back to you, Mack. Mack? Where did he go?",
      "This has been Synthia Small. Eat your vegetables and train your catchers.",
      "Back to the boys. Somebody wake up Dewey.",
      "That's all from me. I'll be right here. I'm always right here.",
    ],
    react: [
      ["c", "Thank you, Synthia. Some of that was even from this century."],
      ["p", "Synthia Small, everybody. A national treasure. Mostly national."],
      ["c", "She's been in that booth since two thousand two, Mack. Nobody knows how. The door's been locked from the outside."],
      ["p", "We love you, Synthia. Somebody walk her back to the lounge. The good chair."],
      ["c", "I'm checking, Mack. There is no Eighth League. There hasn't been for years. Don't tell her."],
    ],
    cameo: [
      "Was that a home run? In my day we called those doubles and we were grateful.",
      "Is it the seventh inning yet? I brought peanuts. They're from two thousand three but they're sealed.",
      "That young man in center field looks just like my second husband. He couldn't catch either.",
      "Mack, dear, is this the Fourth League? It feels like the Fourth League.",
      "Somebody tell Johnny the frog to get off the scorer's table.",
      "I'd like to dedicate this pitch to everyone still on dial-up.",
      "Oh, a walk. Lovely. I love a walk. Good for the heart.",
    ],
  };
  function synthiaSeg() {
    say("p", pickFresh("synin", SYN.intro), 2, { maxAge: 90000, seg: true, on: () => tvCard({ k: "SmallBall Radio Classic", h: "📼 Synthia Small", p: "The original voice of SmallBall Radio, since 2002" }, 15000) });
    say("s", pickFresh("synhi", SYN.hello), 2, { maxAge: 90000, seg: true });
    const n = Math.random() < 0.5 ? 2 : 3; for (let i = 0; i < n; i++) say("s", pickFresh("synrep", SYN.report), 2, { maxAge: 90000, seg: true });
    say("s", pickFresh("synout", SYN.out), 2, { maxAge: 90000, seg: true });
    const [w, t] = pick(SYN.react); say(w, t, 2, { maxAge: 90000, seg: true });
  }
  function triviaSeg(g) {
    const [qq, a] = pickFresh("trivia", TRIVIA), host = g.guestIn && g.guest === "quiz" ? "g" : "p";
    say("p", pickFresh("trivh", TRIV_OPEN), 2, { maxAge: 90000, seg: true, on: () => tvCard({ k: "SmallBall Trivia", h: qq, p: "Answer in chat before the booth does." }, 60000) });
    say(host, qq, 2, { maxAge: 90000, seg: true });
    say("pause", "🤔 Think about it…", 2, { maxAge: 90000, seg: true, ms: 6000, on: () => tvCard({ k: "SmallBall Trivia", h: qq, p: "Answer in chat before the booth does.", clock: 6 }, 60000) });
    if (Math.random() < 0.6) say("c", pick(WRONG), 2, { maxAge: 90000, seg: true });
    say(host, (host === "g" ? "The correct question was... " : "The answer: ") + a, 2, { maxAge: 90000, seg: true, on: () => tvCard({ k: "SmallBall Trivia · Answer", h: a, p: qq }, 12000) });
  }
  async function leagueSeg(id) {
    try {
      const s = await getJSON("/season"); const big = (s.big || []).slice().sort((a, b) => a.rank - b.rank).slice(0, 3);
      if (!big.length) return storySeg();
      const nm = (x) => spk(x.name);
      let line = `Around the BigLeague. Leading the way, the ${nm(big[0])}, with ${big[0].wins} wins.`;
      if (big[1]) line += ` Then the ${nm(big[1])}${big[2] ? `, and the ${nm(big[2])}` : ""}.`;
      const hidden = tvSpoilClubs();
      say("p", line, 2, { maxAge: 90000, seg: true, on: () => tvCard({ k: "Around the BigLeague", h: "The Top Three", list: big.map((x) => `${spk(x.name)}${hidden.has(String(x.team_id)) ? "" : ` · ${x.wins}-${x.losses}`}`) }, 25000) });
      const first = s.pro && (s.pro[1] || s.pro["1"]); const top = Array.isArray(first) && first[0];
      const days = s.season && s.season.closes_at ? Math.ceil((Date.parse(s.season.closes_at) - Date.parse(s.season.server_time || new Date().toISOString())) / 864e5) : 0;
      if (top && top.name) say("p", `Up in First League, the ${spk(top.name)} sit on top.${days > 0 ? ` ${capF(say1(days))} day${days === 1 ? "" : "s"} left in ${s.season.name || "the season"}.` : ""}`, 2, { maxAge: 90000, seg: true });
      else if (days > 0) say("p", `${capF(say1(days))} day${days === 1 ? "" : "s"} left in ${s.season.name || "the season"}.`, 2, { maxAge: 90000, seg: true });
      const ours = (s.big || []).find((x) => S.meta[id] && (x.team_id === S.meta[id].hid || x.team_id === S.meta[id].aid));
      if (ours) say("c", `And hey, the ${spk(ours.name)} are on that board too. Number ${ours.rank}. Somebody's been playing.`, 2, { maxAge: 90000, seg: true });
      else say("c", pickFresh("bigq", BIGQ), 2, { maxAge: 90000, seg: true });
    } catch (_) { storySeg(); }
  }
  function stretchSeg() {
    say("p", STRETCH_OPEN, 2, { maxAge: 90000, seg: true, on: () => tvCard({ k: "Seventh inning stretch", h: "Everybody up!", p: "♪ Take Me Out to the Ball Game ♪" }, 16000) });
    setTimeout(() => melody(), 2500);
    say("pause", "🎵 …", 2, { maxAge: 90000, seg: true, ms: 7000 });
    say("c", pickFresh("stretch", STRETCH_C), 2, { maxAge: 90000, seg: true });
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
    if (R.synthia !== false && Math.random() < 0.07) return say("s", pickFresh("syncam", SYN.cameo), 1, { maxAge: 20000, ev: e });
    if (Math.random() < 0.6) sayLore(1, { maxAge: 20000, ev: e });
  }

  // ---- The play log feed: what each play was ----
  function guestChime(g, cat, force) {
    const G = g.guest && GUESTS[g.guest]; if (!G || !g.guestIn) return;
    const q = quipOdds(); if (!q || (!force && Math.random() > q * 0.4)) return;
    const arr = G.lines[cat] || (Math.random() < 0.35 ? G.lines.any : null); if (!arr) return;
    say("g", pickFresh("g" + g.guest + cat, arr), 1, { maxAge: 5000 });
    if (Math.random() < 0.55) { const [w, s] = pick(G.roast); say(w, s, 1, { maxAge: 6000 }); }
  }
  const playOf = (e) => parsePlay(e.t ? (e.hl === "first time" ? "* FIRST: " + e.t.replace(/^FIRST:\s*/i, "") : e.t) : "");
  // The backlog (plays shown before the radio attached) goes into the scorebook without a word.
  function bookBacklog(id, events) { const g = gstate(id); for (const e of events) track(g, e, playOf(e)); }
  function radioFeed(id, events) {
    const g = gstate(id), b = BS[id] || {};
    const plays = events.map((e) => { const p = playOf(e); return [e, p, track(g, e, p)]; });   // the scorebook keeps up even with the radio off
    if (!gameOn() || (!TTS && !kEff()) || id !== radioGame()) return;
    for (const [e, p, r] of plays) {
      g.last = Date.now();
      const t = teams(id, e.h);
      if (g.half !== e.h && p.k !== "end") { g.half = e.h; g.halfRuns = 0; g.on = 0; g.kRun = 0; }
      const q = quipOdds();
      const R2 = { maxAge: 9000, cut: true };
      const col = (cat, o, boost = 0) => { if (q && Math.random() < Math.min(0.95, q + boost + (mackHeavy() ? 0.12 : 0))) say("c", fill(pickFresh("c" + cat, L_COL[cat]), o), 1, { maxAge: 5000, ev: e }); };
      const mack = (cat, o, odds) => { if (R.lean === "fair") return; if (q && Math.random() < odds * (q / 0.36)) say("p", fill(pickFresh("n" + cat, NEEDLE[cat]), o), 1, { maxAge: 5000, ev: e }); };
      const n = p.name ? shortName(g, p.name) : "";
      // Analysis from the scorebook goes to Dewey or the guest, in place of a quip (not on top of one).
      const note = (x) => (x && q && Math.random() < Math.min(0.9, q + 0.4) ? analyze(id, g, x, { ev: e }) : "");
      if (["1b", "2b", "3b", "hr"].includes(p.k)) {
        g.hits[p.name] = (g.hits[p.name] || 0) + 1; g.on++; g.kRun = 0;
        let s = fill(pickFresh(p.k, L_PBP[p.k]), { n });
        g.halfRuns += p.k === "hr" && !p.scored ? 1 : p.scored;
        if (p.scored && p.k !== "hr") s += p.scored === 1 ? " A run scores." : ` ${capF(say1(p.scored))} runs score!`;
        if (p.k === "hr" && p.scored > 1) s += ` That's ${say1(p.scored)} runs!`;
        const big = p.k === "hr" || p.k === "3b" || p.scored >= 2;
        say("p", s, 3, Object.assign({ ev: e, front: true, big }, R2));
        if (big) organ(p.k === "hr" ? 2 : 1);
        const h = g.hits[p.name];
        if (t.visBat) mack("visHit", {}, 0.22); else mack("homeHit", { team: t.bat }, 0.25);
        if (!note(r && rallyNote(id, g, r))) {
          if (h >= 2 && Math.random() < 0.6) col("multi", { n: shortName(g, p.name), h: say1(h) }, 0.3);
          else if (p.scored >= 2 && Math.random() < 0.5) col("score2", {}, 0.3);
          else col(p.k, { n }, p.k === "hr" ? 0.5 : p.k === "3b" ? 0.4 : 0);
          guestChime(g, p.k);
        }
      } else if (p.k === "k" || p.k === "kc") {
        g.kRun++;
        if (!SHOW() || g.kRun >= 2 || Math.random() < 0.55) say("p", fill(pickFresh(p.k, L_PBP[p.k]), { n }), 2, Object.assign({ ev: e }, R2));
        if (t.visBat) mack("visOut", { n }, 0.25);
        if (!note(r && pitchNote(id, g, r, p))) {
          if (g.kRun >= 2) col("kstreak", { s: say1(g.kRun) }, 0.25); else col(p.k, { n });
          guestChime(g, "k");
        }
      } else if (p.k === "bb" || p.k === "hbp") {
        g.on++; g.kRun = 0; g.halfRuns += p.scored || 0;
        if (!SHOW() || p.scored || Math.random() < 0.45) say("p", fill(pickFresh(p.k, L_PBP[p.k]), { n }) + (p.scored ? " And that forces in a run!" : ""), p.scored ? 3 : 2, Object.assign({ ev: e, front: !!p.scored }, R2));
        if (!note(r && (pitchNote(id, g, r, p) || rallyNote(id, g, r))) && p.k === "bb") { col("bb", {}); guestChime(g, "bb"); }
      } else if (p.k === "out") {
        g.kRun = 0;
        if (!SHOW() || (!RQ.length && Math.random() < 0.25)) say("p", fill(pickFresh(p.how, L_PBP[p.how] || L_PBP.out), { p: POS[p.pos] || p.pos, pn: POSN[p.pos] || p.pos, raw: p.raw }), 1, { maxAge: 6000, ev: e });
        if (!note(r && pitchNote(id, g, r, p))) { if (L_COL[p.how]) col(p.how, {}, -0.2); guestChime(g, "out"); }
      } else if (p.k === "foul") {
        if (!SHOW() && pitchMode(b.iv ? b : { iv: [] }) === "all" && Math.random() < 0.5) say("p", pickFresh("foul", L_PBP.foul), 1, { maxAge: 1500 });
      } else if (p.k === "runner") {
        say("p", fill(L_PBP.runner[0], { n, what: p.what, base: p.base }), 1, { maxAge: 5000, ev: e });
      } else if (p.k === "miscue") {
        say("p", pickFresh("miscue", L_PBP.miscue), 2, Object.assign({ ev: e }, R2)); col("miscue", {}, 0.3);
      } else if (p.k === "dp") {
        say("p", pickFresh("dp", L_PBP.dp), 2, Object.assign({ ev: e, big: true }, R2));
        if (!note(r && pitchNote(id, g, r, p))) { col("dp", {}, 0.3); guestChime(g, "dp"); }
      } else if (p.k === "end") {
        const tm = p.half === "top" ? t.away : t.home, visHalf = p.half === "top";
        let s = `That'll do it for the ${p.half} of the ${ord(p.inn)}.`;
        const hk = (p.half === "top" ? "T" : "B") + p.inn, already = g.halfSaid && g.halfSaid[hk];
        if (!already && R.updates !== "off" && (R.updates === "half" || p.half === "bottom")) (g.halfSaid || (g.halfSaid = {}))[hk] = Date.now();
        const justSaid = b.score && b.scoreSaidAs && b.scoreSaidAs.v === b.score.join("-") && Date.now() - b.scoreSaidAs.at < 20000;   // Mack gave this score a moment ago
        if (b.score && !already && !justSaid && R.updates !== "off" && (R.updates === "half" || p.half === "bottom")) s += ` ${p.half === "bottom" ? `After ${say1(p.inn)}, ` : ""}${scoreLine(id, b, false, true)}`;
        say("p", s, 3, { maxAge: 15000, ev: e });
        if (b.score) b.scoreSaid = true;
        if (p.inn === 6 && p.half === "bottom" && q && !g.tiredSaid && Math.random() < 0.8) { g.tiredSaid = true; say("c", pick(L_COL.tired), 1, { maxAge: 12000, ev: e }); }
        const bkh = book(g).lastHalf; if (bkh) bkh.r = g.halfRuns;
        const hn = q ? halfNote(id, g, p.half, p.inn) : null, recap = hn && Math.random() < 0.85 ? analyze(id, g, hn, { ev: e, maxAge: 15000, hand: 0.35, ack: 0.2 }) : "";
        if (recap) { if (g.halfRuns >= 3) g.bigAt = Date.now(); }
        else if (g.halfRuns >= 3) { col("big", { team: tm }, 0.4); g.bigAt = Date.now(); }
        else if (g.on === 0) { if (visHalf && q && R.lean !== "fair" && Math.random() < 0.6) say("p", fill(pickFresh("nvc", NEEDLE.visClean), { team: tm }), 1, { maxAge: 6000, ev: e }); else col("clean", {}, 0.2); }
        else if (g.halfRuns === 0 && g.on >= 2) col("stranded", {}, 0.2);
        // the guest walks in after the first half
        if (!g.guestIn && g.guest && q) { const G = GUESTS[g.guest]; g.guestIn = true; say(G.intro[0], G.intro[1], 2, { maxAge: 20000 }); say("g", G.hello, 2, { maxAge: 20000 }); if (Math.random() < 0.7) { const [w, s2] = pick(G.roast); say(w, s2, 1, { maxAge: 20000 }); } }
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
        say("p", p.name && p.what ? `Mark it down, folks: that ${p.what.toLowerCase()} is a first for ${shortName(g, p.name)}!` : fill(L_PBP.milestone[0], { t: p.t.replace(/^\d+\s+/, "").replace(/\*+/g, "") }), 2, { maxAge: 9000, ev: e });
        col("milestone", {}, 0.4);
      }
      if (p.first && !["milestone", "bigfirst"].includes(p.k) && q && Math.random() < 0.5) say("c", FIRST_NOTE, 1, { maxAge: 6000, ev: e });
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
    const st = who === "p" && kLive({ who }) ? kStockText(text) : "";
    if (st) { say(who, st, pri, Object.assign({}, o, { cap: text })); return say(who, text.slice(st.length).trim(), pri, { maxAge: o.maxAge, cont: true, test: o.test }); }
    // a one-liner Dewey, a guest or Synthia said in the last 20 minutes isn't said again (Mack's calls repeat by nature)
    if (who !== "p" && who !== "pause" && !o.seg && !o.bit && !o.test && !o.cont && airedLately(text)) return;
    // a guest's line remembers which guest says it (each has his own voice)
    const g = who === "g" ? o.g || (GS[radioGame()] || {}).guest || Object.keys(GUESTS).find((x) => R.guests[x]) || "quiz" : "";
    text = capF(String(text)); if (!text) return null;
    const it = { who, g, text, pri, at: Date.now(), maxAge: o.maxAge || 6000, ev: o.ev, seg: !!o.seg, ms: o.ms || 0, on: o.on, cap: o.cap, cont: !!o.cont, test: !!o.test, news: !!o.news, brk: o.brk, talk: !!o.talk, big: !!o.big, live: !!o.live, ackOf: o.ackOf };
    // Live play-by-play (a pitch, the crack of the bat) goes ahead of analysis still waiting: the call can't wait.
    if (o.live && !o.front) { let i = 0; while (i < RQ.length && !RQ[i].talk && !RQ[i].seg && RQ[i].pri >= pri) i++; RQ.splice(i, 0, it); }
    else if (o.front) { let i = 0; while (i < RQ.length && RQ[i].pri >= pri && !RQ[i].seg) i++; RQ.splice(i, 0, it); } else RQ.push(it);
    while (RQ.length > 12 || RQ.filter((x) => !x.seg).length > 5) { let i = RQ.findIndex((x) => x.pri === 0 && !x.seg); if (i < 0) i = RQ.findIndex((x) => x.pri === 1 && !x.seg); if (i < 0) i = RQ.findIndex((x) => !x.seg); if (i < 0) i = RQ.length - 1; RQ.splice(i, 1); }
    if (o.cut) for (let i = RQ.length - 1; i >= 0; i--) if (RQ[i] !== it && !(RQ[i].brk && RQ[i].brk.on) && ((RQ[i].pri < 2 && !RQ[i].seg) || RQ[i].news)) RQ.splice(i, 1);   // ...and any league news waiting: the game comes first   // a big play clears the jokes waiting in line (no mid-sentence cancel: it can crash ChromeOS speech)
    pump();
    kTick();   // Enhanced voices: fetch or start making the next line while this one plays
    return it;
  }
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
    while (RQ.length && Date.now() - RQ[0].at > RQ[0].maxAge) RQ.shift();   // stale lines don't hold up the beat
    if (!RQ.length) return;
    const wait = gapFor(RQ[0]) - (Date.now() - lastEnd);
    if (wait > 15) { clearTimeout(gapT); gapT = setTimeout(pump, wait); return; }
    const it = RQ.shift();
    if (it.ackOf && lastIt !== it.ackOf) return pump();   // Mack's "good point" only straight after the point
    if (it.brk) it.brk.on = true;   // a trip around the league, once it's begun, finishes (it's short) and comes back to the game
    if (it.on && !(kLive(it) && !it.kbad)) { try { it.on(); } catch (_) {} }   // Stream Mode cards go up the moment their line is spoken
    if (it.who === "pause") {           // a beat of silence (trivia thinking time)
      speaking = it; setCap(it.text ? esc(it.text) : "🤔 …"); tvCap("", "");
      setTimeout(() => { if (speaking === it) { speaking = null; pump(); } }, it.ms || 5000); return;
    }
    if (kLive(it) && !it.kbad) return kSpeak(it);    // Enhanced voices (it fires it.on when the line actually starts)
    // Warming up after a page change: lines already saved play in their Enhanced voice straight from storage (no model
    // needed); small talk that isn't saved waits for the engine; the calls that matter go out on the Standard voice.
    if (warm && K.st === "loading" && K.port && kVoice(it) && !it.kbad && !it.test) {
      if (!K.keysAt && Date.now() - warm < 5000) { RQ.unshift(it); setTimeout(pump, 250); return; }
      kJob(it);
      if (K.mem.has(it.kkey) || K.disk.has(it.kkey)) return kSpeak(it);
      if (it.pri < 2) return pump();
    }
    if (speechDown || !TTS) { const nm0 = who2name(it.who, it.g); setCap(`🔇 <b>${esc(nm0)}:</b> ${esc(it.text)}`); tvCap(nm0, it.text); if (it.ev) (it.ev.radio || (it.ev.radio = [])).push(`${nm0}: ${it.text}`); speaking = it; onAir(it, 900 + it.text.length * 45); setTimeout(() => { if (speaking === it) { speaking = null; lineEnded(it); pump(); } }, 900 + it.text.length * 45); return; }
    const synth = speechSynthesis;
    const G = it.who === "g" ? GUESTS[it.g] : null;
    const u = new SpeechSynthesisUtterance(it.text), v = voiceFor(it.who, it.retry, it.g);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = it.who === "c" ? 1.0 : it.who === "s" ? 0.86 : it.who === "g" ? (G ? G.rate : 1) : RQ.length > 2 ? 1.2 : 1.1;   // Mack talks faster when he's behind; Synthia takes her time
    u.pitch = it.who === "c" ? 0.8 : it.who === "s" ? 1.25 : it.who === "g" ? (G ? G.pitch : 1) : 1.05; u.volume = VOL();
    speaking = it; KEEP.push(u); if (KEEP.length > 30) KEEP.shift();
    let started = false;
    const done = () => { if (speaking !== it) return; duck(false); speaking = null; clearTimeout(rT); lineEnded(it); setTimeout(pump, 100); };
    u.onstart = () => { started = true; heard++; lastSpoke = Date.now(); lastErr = ""; fails = 0; if (speaking === it) { duck(true, 3000 + it.text.length * 95, it.big); onAir(it, it.text.length * 65 / (u.rate || 1)); } };
    u.onend = () => { lastSpoke = Date.now(); done(); };
    u.onerror = (e) => { const er = (e && e.error) || "error"; if (er !== "interrupted" && er !== "canceled") { lastErr = er; if (v) BADV.add(v.name); if (++fails >= 4) speechDown = true; else if (!it.retry) { it.retry = 1; RQ.unshift(it); } } done(); paintDiag(); };
    clearTimeout(rT); rT = setTimeout(done, 3000 + it.text.length * 95);   // Chrome sometimes never fires onend
    // a line that hasn't started after 2 seconds: the engine is stuck. Reset it and retry once on a local voice.
    setTimeout(() => {
      if (started || speaking !== it) return;
      if (v) BADV.add(v.name);
      lastErr = lastErr || "no sound from " + (v ? v.name : "the default voice");
      if (++fails >= 4) speechDown = true;
      try { synth.cancel(); } catch (_) {}   // a line that never started: clear the stuck queue once
      speaking = null; clearTimeout(rT); cutAt = Date.now();
      if (!it.retry) { it.retry = 1; it.at = Date.now(); RQ.unshift(it); }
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
    RQ.length = 0; speaking = null; clearTimeout(rT); cutAt = Date.now(); try { speechSynthesis.cancel(); } catch (_) {}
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
  const K = { st: "off", want: false, op: "", frame: null, port: null, dev: "", dtype: "", phase: "", loaded: 0, total: 0, err: "", note: "", busy: null, seq: 0, mem: new Map(), memBytes: 0, gens: [], fails: 0, rtf: 1, slow: false, late: 0, made: 0, hits: 0, disk: new Set(), getting: new Set(), fixed: new Set(), pre: null, src: null, usage: null, helloT: 0, after: null, vT: 0 };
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
  // These mirror the ball/strike/contact calls in watchBoard().
  function kStockTexts() {
    if (K.stockTx) return K.stockTx;
    const a = [...L_PBP.contact], add = (s) => { if (!a.includes(s)) a.push(s); };
    [1, 2].forEach((n) => { add(`Strike ${say1(1)}.`); add(`Ball ${say1(n)}.`); add(`Strike ${say1(1)}, on the corner.`); add(`Outside, ball ${say1(n)}.`); add(`Low. Ball ${say1(n)}.`); });
    add("Ball three. Full count!"); add("Strike two. Full count!");
    for (let b1 = 0; b1 <= 3; b1++) for (let s1 = 0; s1 <= 2; s1++) {
      if (b1 === 3 && s1 === 2) continue;
      const cw = capF(countWords(b1, s1));
      if (b1 >= 1 && !(s1 === 0 && b1 < 3)) { add(`Ball. ${cw}.`); add(`Misses. ${cw}.`); }
      if (s1 >= 1 && !(b1 === 0 && s1 < 2)) { add(`Strike. ${cw}.`); add(`Gets him. ${cw}.`); }
    }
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
  // [character, words], most useful first: the time-critical calls, the booth test, the play-by-play, then color,
  // banter, the guests who are on, the break segments, and the long stories and lore last.
  function kLines() {
    const out = [], add = (ch, t) => { if (t && !/[{}]/.test(t)) out.push([ch, capF(t)]); };   // (say() capitalises too)
    kStockTexts().forEach((t) => add("p", t));
    TEST_LINES.forEach(([ch, t]) => add(ch, t));
    for (const arr of Object.values(L_PBP)) for (const t of arr) {
      const ph = [...t.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
      if (ph.length && ph.every((x) => x === "p" || x === "pn")) for (const pos of Object.keys(POS)) add("p", fill(t, { p: POS[pos], pn: POSN[pos] }));   // fielding calls, every position
      else add("p", t);
    }
    for (const arr of Object.values(NEEDLE)) arr.forEach((t) => add("p", t));
    for (const [k, v] of Object.entries(L_COL)) {
      if (k === "lore" || k === "banter") continue;
      if (k === "park") Object.values(v).forEach((a) => a.forEach((t) => add("c", t)));
      else if (k === "pitches100") v.forEach((t) => { add("c", t); add("c", t.replace("one hundred", "one fifty").replace("a hundred", "a hundred and fifty")); });
      else if (Array.isArray(v)) v.forEach((t) => add(k === "pro" ? "p" : "c", t));
    }
    add("c", FIRST_NOTE); add("c", BACK_ON_AIR);
    for (const [w, a] of Object.entries(HANDOFF)) if (w === "c" || R.guests[w]) a.forEach((t) => add("p", t));   // Mack's handoffs and thanks
    ACK.forEach((t) => add("p", t));
    L_COL.banter.forEach((bit) => bit.forEach(([w, t]) => add(w, t)));
    for (const [gk, G] of Object.entries(GUESTS)) {
      if (!R.guests[gk]) continue;
      add(G.intro[0], G.intro[1]); add(gk, G.hello);
      Object.values(G.lines).forEach((a) => a.forEach((t) => add(gk, t)));
      G.roast.forEach(([w, t]) => add(w, t));
    }
    TRIV_OPEN.forEach((t) => add("p", t)); WRONG.forEach((t) => add("c", t));
    add("p", STRETCH_OPEN); STRETCH_C.forEach((t) => add("c", t)); BIGQ.forEach((t) => add("c", t));
    TRIVIA.forEach(([q, a]) => { add("p", q); add("p", "The answer: " + a); if (R.guests.quiz) { add("quiz", q); add("quiz", "The correct question was... " + a); } });
    STORIES.forEach((st) => st.forEach(([w, t]) => add(w, t)));
    L_COL.lore.forEach((t) => { add("c", t); add("p", t); });   // lore comes from either of them
    netFixed().forEach(([w, t]) => add(w, t));   // 🌎 the network's station breaks, transitions and reactions
    SYN.intro.forEach((t) => add("p", t)); [...SYN.hello, ...SYN.report, ...SYN.out, ...SYN.cameo].forEach((t) => add("s", t)); SYN.react.forEach(([w, t]) => add(w, t));   // 📼 Synthia Small
    return out;
  }
  // The lines to pre-record for the current Enhanced voices (characters without one are skipped), one per clip.
  function kFixedJobs() {
    const seen = new Set(), jobs = [];
    for (const [ch, text] of kLines()) {
      const v = R.ev[ch]; if (!v) continue;
      const sp = KSP[ch] || 1, key = kKey(v, sp, text);
      if (seen.has(key)) continue; seen.add(key);
      jobs.push({ key, text, v, sp });
    }
    K.fixed = seen;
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
    K.frame = f;
    f.addEventListener("load", () => {
      if (K.frame !== f) return;
      const ch = new MessageChannel(); K.port = ch.port1;
      ch.port1.onmessage = (e) => kMsg(e.data || {});
      try { f.contentWindow.postMessage({ t: "sbx-kokoro-hello" }, new URL(url).origin, [ch.port2]); } catch (e) { kFail("couldn't reach the voice engine (" + e.message + ")"); }
    });
    K.helloT = setTimeout(() => { if (K.frame === f && !K.port) kFail("the voice engine didn't open"); }, 20000);
    (document.body || document.documentElement).appendChild(f);
  }
  // Load the model (after checking the graphics card, if this browser hasn't been checked yet).
  function kStart() {
    if (!kEff()) return;
    if (K.st === "ready" || (K.st === "loading" && K.want)) return;
    K.want = true; K.st = "loading"; K.phase = "start"; K.err = ""; K.act = Date.now(); K.t0 = Date.now();
    if (K.port) kBoot(); else kFrame();
    kPaint(); paintStage();
  }
  function kBoot() {
    if (!(kGpu() && kGpu().ok)) { K.phase = "probe"; kSend({ t: "probe", want: kWant() }); }
    else kSend({ t: "init", voices: kCastVoices(), want: kWant() });
    kPaint();
  }
  function kProbe() { if (!K_OK || K.op) return; K.op = "probe"; if (K.port) kSend({ t: "probe", want: kWant() }); else kFrame(); }
  function kStop() {   // unload the engine and free its memory (the downloads and saved clips stay)
    clearTimeout(K.helloT);
    if (K.src) { try { K.src.onended = null; K.src.stop(); } catch (_) {} K.src = null; duck(false); }
    if (speaking && speaking.kw) { clearTimeout(speaking.kT); speaking = null; setTimeout(pump, 50); }   // free the line it was on, so the booth carries on
    kSend({ t: "bye" });   // unloaded on purpose: the voice host lets the engine go too (a page load doesn't say bye)
    { const pt = K.port, fr = K.frame; if (pt) pt.onmessage = null; setTimeout(() => { try { pt && pt.close(); } catch (_) {} if (fr) fr.remove(); }, 300); }   // (a moment for the bye to arrive)
    Object.assign(K, { frame: null, port: null, st: K.st === "failed" ? "failed" : "off", want: false, op: "", busy: null, phase: "", after: null, pre: null, mem: new Map(), memBytes: 0, kept: false, keysAt: 0, t0: 0 });
    warm = 0;
    K.getting.clear();
    kPaint(); paintStage();
  }
  function kFail(why, gpu) {
    if (gpu) { R.kgpu = { ok: false, why, device: "", ua: UA, at: Date.now() }; rsave(); }
    K.st = "failed"; K.err = why; K.busy = null; K.want = false; K.pre = null; K.op = ""; warm = 0;
    if (speaking && speaking.kw) { clearTimeout(speaking.kT); speaking = null; setTimeout(pump, 50); }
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
  function kPreHave(have) {
    const jobs = K.preWant || []; K.preWant = null;
    have.forEach((k) => K.disk.add(k));
    kSend({ t: "pin", keys: jobs.map((j) => j.key) });   // these stay; live lines can't push them out
    const miss = jobs.filter((j) => !K.disk.has(j.key));
    if (!miss.length) { if (K.pre || !kSetUp()) kPreDone(); return; }
    // missing lines: during setup or after a voice change, make them now; otherwise (the radio found a gap, say the
    // browser cleared some storage) fill them in quietly while the booth is idle
    if (!K.pre) K.pre = { kind: kSetUp() ? "update" : "setup", explicit: false, i: 0, made: 0, genMs: 0, n: 0 };
    Object.assign(K.pre, { jobs: miss, i: 0, total: miss.length, have: jobs.length - miss.length });
    kPaint(); kTick();
  }
  function kPreDone() {
    const p = K.pre; K.pre = null;
    const first = !kSetUp();
    R.ksetup = { done: true, at: Date.now() }; rsave();
    if (p && p.total) K.note = first ? `Setup is done: ${p.total + p.have} lines are prepared. Enhanced voices start by themselves when the radio goes on or you test the booth.` : `The new voice is ready: ${p.total} lines prepared${p.have ? `, ${p.have} reused` : ""}.`;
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
      clearTimeout(K.helloT);
      kSend({ t: "grace", ms: kGrace() });
      kSend({ t: "keys" }); kSend({ t: "usage" });   // every clip this browser has saved, so saved lines are never remade or skipped
      if (K.want) kBoot(); else if (K.op === "probe") kSend({ t: "probe", want: kWant() });
      if (K.after) { const a = K.after; K.after = null; a(); }
    }
    else if (m.t === "probe") {
      const skip = !!(kGpu() && kGpu().skipGpu && m.device === "wasm");
      R.kgpu = { ok: !!m.ok, why: m.why || m.gpuWhy || "", gpu: m.gpu || "", device: m.device || "", cpu: m.cpu || "", skipGpu: skip, ua: UA, at: Date.now() }; rsave();
      if (K.op === "probe") K.op = "";
      if (K.want && K.st === "loading" && K.phase === "probe") { if (m.ok) { K.phase = "start"; kSend({ t: "init", voices: kCastVoices(), want: kWant() }); } else return kFail(m.why, true); }
      paintRadio();
    }
    else if (m.t === "progress") { K.phase = m.phase; if (m.phase === "download") { K.loaded = m.loaded; K.total = m.total; } kPaint(); }
    else if (m.t === "note") { K.note = m.text; kPaint(); }
    else if (m.t === "keys") { (m.keys || []).forEach((k) => K.disk.add(k)); K.keysAt = Date.now(); kTick(); }
    else if (m.t === "ready") {
      K.st = "ready"; K.dev = m.device; K.dtype = m.dtype; K.threads = m.threads || 0; K.phase = ""; K.err = ""; warm = 0;
      if (kGpu() && m.device && kGpu().device !== m.device) { R.kgpu.device = m.device; rsave(); }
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
      if (K.st === "loading" || K.want) kFail(m.error || "the voices couldn't start", m.gpu); else { K.err = m.error || ""; kPaint(); }
    }
    else if (m.t === "has") { if (m.id === "pre") kPreHave(m.keys || []); else (m.keys || []).forEach((k) => K.disk.add(k)); }
    else if (m.t === "usage" || m.t === "cleared") {
      K.usage = m;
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
    for (const it of live) {
      if (K.mem.has(it.kkey) || K.disk.has(it.kkey) || K.getting.has(it.kkey)) continue;
      if (now + kEst(it.text) > it.at + it.maxAge) continue;
      return kReq(it.kkey, it.text, it.kv, it.ksp, it.text.length <= 240 ? (K.fixed.has(it.kkey) ? "fixed" : "dyn") : false);
    }
    if (on && (speaking || RQ.length)) return;   // pre-recording waits for a quiet booth
    const p = K.pre; if (!p || !p.jobs) return;
    if (!p.explicit && !on) return;
    while (p.i < p.jobs.length && K.disk.has(p.jobs[p.i].key)) { p.i++; p.n++; }
    const j = p.jobs[p.i];
    if (j) { p.i++; p.n++; return kReq(j.key, j.text, j.v, j.sp, "fixed", true); }
    kPreDone();
  }
  function kReq(key, text, voice, speed, keep, quiet) { K.busy = { id: "j" + ++K.seq, key, text, keep }; kSend({ t: "say", id: K.busy.id, key, text, voice, speed, keep, quiet: !!quiet }); }
  // Speak a line with Enhanced voices: right away if it's made or saved, otherwise wait for it, but never past its shelf life.
  function kSpeak(it) {
    kJob(it); speaking = it; it.kw = true;
    const hit = kMemGet(it.kkey); if (hit) return kPlay(it, hit);
    const left = it.at + it.maxAge - Date.now();
    const coming = K.disk.has(it.kkey) || K.getting.has(it.kkey) || (K.busy && K.busy.key === it.kkey);
    if (!coming && kEst(it.text) > left) { speaking = null; it.kw = false; K.late++; return pump(); }
    it.kT = setTimeout(() => { if (speaking === it && !it.kSrc) { speaking = null; it.kw = false; K.late++; pump(); } }, Math.max(0, left));
    kTick();
  }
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
    if (Date.now() - it.at > it.maxAge) { speaking = null; it.kw = false; K.late++; return pump(); }   // made, but too late: the moment's gone
    const ac = kAC(); if (!ac) { speaking = null; it.kw = false; it.kbad = true; RQ.unshift(it); return pump(); }
    try {
      const buf = ac.createBuffer(1, clip.pcm.length, clip.sr); buf.getChannelData(0).set(clip.pcm);
      const src = ac.createBufferSource(), gn = ac.createGain(); src.buffer = buf;
      if (R.bcast !== false) { const bus = kBus(ac); gn.gain.value = clipGain(clip); bus.out.gain.value = VOL(); K.gn = bus.out; src.connect(gn).connect(bus.input); }
      else { gn.gain.value = VOL(); K.gn = gn; src.connect(gn).connect(ac.destination); }
      const first = !K.lastClip; K.lastClip = clip; if (first) setTimeout(paintSet, 0);   // the Compare button can show now
      it.kSrc = src; K.src = src;
      src.onended = () => { if (K.src === src) { K.src = null; duck(false); } lastSpoke = Date.now(); if (speaking !== it) return; speaking = null; lineEnded(it); setTimeout(pump, 100); };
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
  function kPreText() {
    const p = K.pre; if (!p || !p.jobs) return "Checking which lines are already prepared…";
    const pc = p.total ? Math.min(100, Math.round((p.n / p.total) * 100)) : 0, left = p.made ? (p.genMs / p.made) * Math.max(0, p.total - p.n) : 0;
    return `${p.kind === "setup" ? "Preparing the booth's commentary" : "Preparing commentary for the new voice"}: ${p.n} of ${p.total}${left ? `, ${mins(left)} left` : ""}.${p.explicit ? "" : " (Only while the booth is quiet.)"}<div class="kbar"><i style="width:${pc}%"></i></div>`;
  }
  function kStatus() {
    if (K.st === "failed") return `⚠️ Enhanced voices couldn't start: ${esc(K.err)}. The booth is using the Standard voices. <button class="s-btn" data-act="kretry">Try again</button>`;
    if (K.vPend) return "⏳ Voice changed: preparing its commentary in a moment. Changing a voice means preparing that character's commentary again, which can take several minutes (Mack's is about half of it).";
    if (K.st === "loading") return `⏳ ${!K.pre ? warm ? "Warming up: saved lines play in the Enhanced voices now; the rest are on the Standard voices until the engine is ready. " : "" : K.pre.kind === "setup" ? "Setting up Enhanced voices. " : "Preparing commentary for the new voice. "}${kPhase()}${K.pre && K.pre.explicit ? ` <button class="s-btn" data-act="kcancel">${K.pre.kind === "setup" ? "Stop setup" : "Stop"}</button>` : ""}`;
    if (K.st === "ready") {
      if (K.slow && TTS) return `🐢 ${esc(K.note)} <button class="s-btn" data-act="kretry">Try Enhanced again</button>`;
      const pre = K.pre && K.pre.jobs && (K.pre.explicit || R.on) ? `<br>⏺ ${kPreText()}${K.pre.explicit ? ` <button class="s-btn" data-act="kcancel">Stop</button>` : ""}` : K.pre ? `<br>⏺ ${kPreText()}` : "";
      const kept = !R.on && !prep && !testActive() && !(K.pre && K.pre.explicit) && kKeep() ? " Kept ready on this page (Keep station ready), so turning the radio on is instant." : "";
      return `✅ Enhanced voices are running on ${kOnCpu() ? `the processor${K.threads ? ` (${K.threads} threads)` : ""}` : "the graphics card"}${K.made + K.hits ? `: ${K.made + K.hits} lines so far, ${K.hits} from saved clips${K.late ? `, ${K.late} skipped as too late` : ""}` : ""}.${kept}${pre}`;
    }
    if (!kSetUp()) return `One-time setup: checks this computer's graphics card (or, in Chrome and Edge, its processor), downloads the voice model (about 330 MB), starts it, checks every voice sounds right and prepares the booth's regular commentary (about 48 minutes of speech), then unloads until it's needed. <b>Plan on 10 minutes or longer</b> with a graphics card, <b>about 40 minutes</b> on the processor; you can stop it and carry on later, and the radio works on the Standard voices meanwhile. <button class="s-btn go" data-act="kset">${R.ksetup ? "Continue setup" : "Set up Enhanced voices"}</button>`;
    return `✅ Set up. The engine loads by itself when the radio goes on or you test the booth, and unloads when nothing needs it${R.keep ? " (or stays ready on the page once it's loaded: Keep station ready)" : ""}. Each start takes about a minute while the graphics card gets the voices going, even on a fast card; nothing is downloaded again.${HOSTED ? ` In this browser a loaded engine also carries over to the next SmallBall page for ${R.keep ? "15" : "3"} minutes, so moving between games and the trainer doesn't start it again.` : ""}`;
  }
  function kPaint() {
    const H = SH();
    if (H) {
      const el = H.querySelector(".kstat"); if (el) el.innerHTML = kStatus() + (K.note && !(K.slow && K.st === "ready") ? ` <span class="muted">${esc(K.note)}</span>` : "");
      const u = H.querySelector(".kuse"); if (u) u.textContent = K.usage ? `Stored in this browser: ${mb(K.usage.total || 0)}${K.usage.clips ? ` (saved lines: ${mb(K.usage.clips)})` : ""}.` : "";
      const d = H.querySelector(".kdiag"); if (d) d.textContent = kDiag();
    }
    if (prep) { const cap = ov.querySelector(".rcap"); if (cap && !cap.querySelector('[data-act="prepskip"]')) setCap(`${prep === "test" ? "Preparing Enhanced voices for the booth test." : "Tuning in: preparing Enhanced voices for your broadcast. This takes about a minute (much longer the very first time)."}<div class="rrow" style="margin:6px 0 0"><button type="button" class="mini" data-act="prepskip">${prep === "test" ? "Test with Standard voices" : "Start with Standard voices"}</button></div>`); }
    else if (warm && R.on && K.st === "loading") { const st = ov.querySelector(".rstat"); if (st) st.textContent = progLabel() + " · Enhanced voices warming up"; }
  }
  function kDiag() {
    const g = kGpu();
    return [`Engine: ${K.st}${K.dev ? ` on ${K.dev}` : ""}${K.dtype ? ` (${K.dtype})` : ""}${K.dev === "wasm" && K.threads ? `, ${K.threads} threads` : ""}`, g ? `hardware check: ${g.ok ? (g.device === "wasm" ? "processor" : "graphics card") : "failed"}${g.gpu ? ` (${g.gpu})` : g.cpu ? ` (${g.cpu})` : ""}${g.skipGpu ? ", graphics card skipped (garbled)" : ""}` : "hardware check: not run yet",
      `speed: ${K.rtf ? K.rtf.toFixed(2) + "× real time" : "not measured"}`, `lines made ${K.made}, from saved clips ${K.hits}, skipped as late ${K.late}`, `saved clips known: ${K.disk.size}`].join(" · ");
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
    if (R.quips !== "off") say("c", Math.random() < 0.3 ? BACK_ON_AIR : pickFresh("intro", L_COL.intro), 3, { maxAge: 30000 });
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
    const fill1 = (nt) => analyze(id, g, Object.assign({ rest: 240000 }, nt), { maxAge: 6000, ack: 0.1 });
    if (roll < 0.32 && hitter && hitter[1] >= 2) { const hn = hitter[0].split(/\s+/).pop(); if (fill1({ key: "fh:" + hitter[0] + hitter[1], c: `${hn} has ${say1(hitter[1])} hits today. He's the one to watch.`, obvious: `${hn} has ${say1(hitter[1])} hits, Mack. Keep an eye on him. Both eyes, if you can.`, quiz: `Hits Today for three hundred: ${say1(hitter[1])}. Who is ${hn}?` })) return; }
    if (roll < 0.38 && b.pitches > 30) { if (fill1({ key: "fpc", rest: 300000, c: `Pitch count's up to ${b.pitches}${b.pitches > 90 ? ", and there's no bullpen coming" : ""}.`, qb: b.pitches > 90 ? `${b.pitches} pitches and no bullpen. That's a gamer, Mack. I played through a broken everything.` : "" })) return; }
    if (roll < 0.43 && b.fast >= 80 && fill1({ key: "ffast:" + b.fast, rest: 864e5, c: `Fastest pitch so far today: ${b.fast} on the gun.`, obvious: `The fastest pitch today was ${b.fast}, Mack. Nothing's been faster.` })) return;
    if (g.guestIn && roll < 0.55) return guestChime(g, "any", true);
    if (roll < 0.66 && !RQ.length && catOn("talk")) { const bit = freshBit("banter", L_COL.banter); if (bit) { bit.forEach(([w, t], i) => say(w, t, 0, { maxAge: 8000 + i * 6000, bit: true })); return; } }
    if (roll < 0.82) return sayLore(0, { maxAge: 5000 });
    say("c", pickFresh("idle", L_COL.idle), 0, { maxAge: 4000 });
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
    const gpu = kGpu(), checking = K_OK && !gpu, on = kEff();
    const why = !K_OK ? "this browser is missing something they need (WebAssembly or Web Audio in an extension)" : gpu && !gpu.ok ? gpu.why : "";
    const radioBtn = `<button type="button" class="s-btn ${R.on ? "on" : "go"}" data-act="radio"${prep === "radio" ? " disabled" : ""}>${prep === "radio" ? "⏳ Tuning in the station…" : R.on ? "📻 Turn the radio off" : "📻 Turn the radio on"}</button>`;
    H.innerHTML = `
      ${row("📻 On the air", `${radioBtn}<span class="muted">${esc(progLabel())}</span>`)}
      ${row("🪟 Radio panel", `<button type="button" class="s-btn" data-act="show">Show the panel</button><button type="button" class="s-btn" data-act="resetpos">Reset its position</button><span class="muted">Drag it anywhere by its title bar; ▁ folds it into a radio bar. It stays where you put it on every page.</span>`)}
      <div class="rsub">🎚️ Programming</div>
      ${row("What's on", seg("mode", [["auto", "Automatic"], ["game", "Game Day"], ["league", "Around the League"]]) + `<span class="muted">${esc(MODE_NOTE[R.mode])}</span>`)}
      ${row("How often they talk", seg("air", [["quiet", "Occasional"], ["steady", "Regular"], ["nonstop", "Active"]]) + `<span class="muted">From the odd update with quiet in between, to a busy broadcast. In a game it sets how they fill the quiet between plays.</span>`)}
      ${row("On the program", `<div class="cats">${CATS.map(([k, l]) => `<label><input type="checkbox" data-cat="${k}"${R.cats[k] !== false ? " checked" : ""}> ${esc(l)}</label>`).join("")}</div><span class="muted">Only real SmallBall data is reported: if something isn't available, that kind of report is simply left out. Finals wait until a game's report has aired, so nothing is spoiled.</span>`)}
      <div class="rsub">🎙️ Voices</div>
      ${TTS ? "" : `<div class="s-row warn">This browser has no speech voices${on ? ", so the radio needs the Enhanced voices below to talk here" : ", so the radio can't talk here"}.</div>`}
      ${row("Voices", seg("engine", [["standard", "Standard"], ["enhanced", "Enhanced" + (checking ? " (checking…)" : ""), !(kAvail() && !checking)]], on ? "enhanced" : "standard") + `<span class="muted">Standard is your browser's own speech. Enhanced is a natural neural voice made on this computer, on the graphics card or, in Chrome and Edge, the processor; it's picked for you (one-time setup).</span>`)}
      ${why ? `<div class="s-row warn">Enhanced voices aren't available here: ${esc(why)}.${R.engine === "enhanced" ? " The Standard voices are on." : ""} They need a graphics card the browser can use through WebGPU (most computers' built-in graphics qualify, in a recent Chrome or Edge, and Firefox on Windows from version 141), or, in Chrome, Edge or Brave, a processor with at least 4 threads. ${K_OK ? `<button type="button" class="s-btn" data-act="kcheck">Check again</button>` : ""}</div>` : checking ? `<div class="s-row">Checking whether this computer can run the Enhanced voices, on its graphics card or processor (nothing is downloaded)…</div>` : gpu && gpu.ok ? `<div class="s-row"><span class="muted">${gpu.device === "wasm" ? `Hardware check: passed, on the processor${gpu.cpu ? ` (${esc(gpu.cpu)})` : ""}, since ${gpu.skipGpu ? "the graphics card garbled the voices" : "no usable graphics card was found"}.` : `Graphics card check: passed${gpu.gpu ? ` (${esc(gpu.gpu)})` : ""}.`}</span><button type="button" class="s-btn" data-act="kcheck">Check again</button></div>` : ""}
      ${on ? `<div class="s-row"><p class="kstat"></p></div>
        ${row("Keep station ready", `<label><input type="checkbox" data-r="keep"${R.keep ? " checked" : ""}> Keep the Enhanced voices loaded on the page when the radio goes off</label><span class="muted">Turning the radio back on is then instant. Off by default: the engine is unloaded the moment nothing needs it, to give the graphics card back. ${HOSTED ? "It also carries over to the next SmallBall page for 15 minutes instead of 3 (the trainer and the game player are their own pages)" : "In Firefox it can't survive a page load (the trainer and the game player are their own pages)"}, and it's let go after 15 minutes in a background tab.</span>`)}
        <div class="s-row"><span class="muted">Each character's Enhanced voice. "Not set" uses that character's Standard voice. Changing a voice means preparing that character's commentary again: a few minutes for most, longer for Mack (about half of it); commentary already prepared for a voice is reused. ▶ plays a sample. Nothing about the game is sent anywhere.</span></div>
        ${eRows}
        <details><summary>Standard voices · the backup, and for anyone not set above</summary>${sRows}</details>` : `${sRows}${R.ksetup && K_OK ? `<div class="s-row"><span class="muted">Enhanced voices are set up in this browser.</span><button type="button" class="s-btn" data-act="kclear">Clear Enhanced downloads</button></div>` : ""}`}
      ${row("Guests", Object.entries(GUESTS).map(([k, G]) => `<label><input type="checkbox" data-g="${k}"${R.guests[k] ? " checked" : ""}> ${esc(G.name)}</label>`).join("") + `<label title="Synthia Small, the original voice of SmallBall Radio: a season report once a game, and the odd remark"><input type="checkbox" data-r="synthia"${R.synthia !== false ? " checked" : ""}> 📼 Synthia Small</label>`)}
      <div class="rsub">⚾ Game broadcast</div>
      ${row("Booth style", seg("style", [["show", "The show"], ["pbp", "Play-by-play"]]))}
      ${row("Quips", seg("quips", [["off", "Off"], ["some", "Some"], ["lots", "Lots"]]))}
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
        <li><b>Training:</b> the booth keeps an eye on the practice field (from the Asst. Trainer's live gains): a player's good session, a skill reaching a round number, a training report now and then, plus scores and news.</li>
        <li><b>Anywhere else:</b> sports radio: your clubs' results and standings, finals that matter to you, live games, tournaments (sign-ups closing, start times, winners), the Hill, standings and the season clock, with station breaks and the booth's own conversation in between.</li>
        <li><b>Turning it on</b> takes a click (browsers need one before a page can talk). After that it stays on as you move around SmallBall: on a new page it comes back at your first click there. Only one tab plays at a time.</li>
        <li><b>Nothing is made up:</b> every score, standing and result comes from SmallBall or the kit's own public files, the same ones SmallCast shows. No AI service, account or key is used.</li>
      </ol></details>`;
    paintDiag(); kPaint();
    if (H.dataset.wired !== "1") { H.dataset.wired = "1"; H.addEventListener("click", onClick); H.addEventListener("input", onInput); }
    if (K_OK && !kGpu() && !K.op && !K.want) kProbe();   // is Enhanced possible here? (a tiny check; nothing downloaded, the model isn't loaded)
  }

  // ---------- On and off ----------
  let resumeWait = false, resumedAt = 0;
  function radioToggle(auto) {
    resumeWait = false;
    if (prep === "radio") { prep = ""; paintRadio(); return; }   // stop getting ready: the radio stays off
    if (R.on) { radioOff(); UI.on = false; uiSave(); return; }      // off: silence now, and the engine unloads
    stdOnly = false;
    if (!TTS && !kEff()) return;
    if (kEff() && K.st !== "ready") {   // Enhanced: get the engine ready first, then go on the air by itself
      kAC(); if (K.st === "failed") K.st = "off";
      // coming back on by itself after a page change: on the air at once, saved Enhanced lines first (see pump)
      if (auto && kSetUp()) { warm = Date.now(); kStart(); radioGo(); return; }
      prep = "radio"; kStart(); claimTab();
      paintRadio(); kPaint(); return;
    }
    radioGo();
  }
  function radioOff(note) {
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
  let cur = null;   // { key, id, f }
  const nameOf = (sel) => ((document.querySelector(sel) || {}).textContent || "").trim();
  async function follow() {
    const pl = gameLog(); if (!pl) { if (cur) drop(); return; }
    const wid = Number(new URLSearchParams(location.search).get("watch")) || 0;
    const a = nameOf("#name-a"), h = nameOf("#name-b");
    const key = wid ? "g" + wid : a && h ? "n" + a + "|" + h : "";
    if (!key || (cur && cur.key === key)) return;
    if (cur) drop();
    const id = wid || -(Math.abs([...key].reduce((x, c) => (x * 31 + c.charCodeAt(0)) | 0, 7)) % 1e9 + 1);
    if (!S.meta[id]) {
      S.meta[id] = { id, kind: "", home: h || "the home team", away: a || "the visitors" };
      if (wid) try {   // what the game is, never how it ended: no runs are read
        const g = await getJSON(`/games/${wid}`);
        S.meta[id] = { id, kind: g.kind || "", good: !!g.good_match, home: g.home_name || h || "the home team", away: g.away_name || a || "the visitors", hid: g.home_team_id, aid: g.away_team_id };
      } catch (_) {}
    }
    const me = { key, id }; me.f = { get contentDocument() { return document; }, get isConnected() { return cur === me; } };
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
  const STATION = ["You're listening to SmallBall Radio, your home for baseball around the league.", "This is SmallBall Radio. Mack Ramsey and Dewey Seeds, keeping you company.", "You're tuned to SmallBall Radio. No sponsors, no static, just ball.", "SmallBall Radio: scores, stories and the occasional hot dog.", "SmallBall Radio, all baseball, all the time. Well, most of the time."];
  const STATION_C = ["And I'm Dewey Seeds. Stay with us.", "Don't touch that dial, folks.", "We'll be here all day. Literally. They locked the door."];
  const OPEN_BROWSE = ["Hello again, everybody, and welcome to SmallBall Radio. Mack Ramsey here with Dewey Seeds, with scores and news from all around the league.", "Good to have you with us on SmallBall Radio. Mack Ramsey and Dewey Seeds, bringing you the scores, the standings and everything in between."];
  const OPEN_TRAIN = ["Welcome to SmallBall Radio. We're out at the practice field today, keeping an eye on the workouts, with scores from around the league.", "SmallBall Radio, coming to you from the practice field. Let's see who's putting in the work."];
  const OPEN_C = ["Good to be here, Mack. I brought snacks for the scoreboard.", "Let's get to it, Mack. I've got a whole notebook of scores. Mostly doodles, but some scores.", "Mack, I'm ready. I've had three coffees and a hot dog. Breakfast of champions."];
  const TRANS_OUT = ["Let's take a quick look at what's happening elsewhere around SmallBall.", "While they change sides, let's check in around the league.", "Time for a quick trip around the league.", "Let's check the out-of-town scoreboard."];
  const TRANS_BACK = ["And now, back to the action here at {park}.", "Back to the ballgame here at {park}."];
  const TRANS_BACK0 = ["And now, back to the action.", "Back to our ballgame.", "And that's the news. Back to the ballpark."];
  const TRANS_NEXT = ["Elsewhere around the league...", "Meanwhile, around SmallBall...", "In other news...", "Here's another one for you."];
  const POSTGAME = ["That's it from the ballpark. Let's head around the league.", "That one's in the books. Let's see what's happening elsewhere around SmallBall."];
  const SCORE_OPEN = ["Let's run through the scoreboard.", "Here's a look at some finals from around the league.", "Scoreboard time, folks."];
  const FINAL_OPEN = ["We have a final coming in from {where}...", "A final just came across the wire from {where}...", "Got a final for you from {where}..."];
  const HANDOFF_HILL = ["Dewey, we've got some interesting results coming in from the Hill {dp}.", "Dewey, what's the word from the Hill {dp}?"];
  const HANDOFF_TOUR = ["Dewey, you've got some tournament news for us.", "Dewey, what's happening in the tournaments?"];
  const REACT = {
    blowout: ["That one got out of hand early, Mack.", "That's not a ballgame, that's a demolition.", "Somebody check on the losing dugout. Bring cookies."],
    shutout: ["A shutout! Somebody give that pitcher a nap.", "Zero runs. You don't see a bagel like that every day, Mack."],
    close: ["One run. That's baseball at its finest, Mack.", "Down to the wire. I've got no fingernails left."],
    slug: ["Lot of runs in that one. The scoreboard operator needs a raise.", "Somebody check the fences for leaks."],
    mineW: ["That's how we like it, Mack!", "Put that one on the fridge!", "Good guys win! I love it when that happens."],
    mineL: ["You can't win 'em all. You can try, though.", "We'll get 'em next time, Mack.", "Shake it off. There's always another game in SmallBall."],
    hill: ["The Hill's a tough place to live, Mack. Ask anybody who's been knocked off it.", "King of the Hill. I'd settle for king of the snack bar.", "Everybody wants a piece of the top of the Hill."],
    tour: ["Tournament baseball, Mack. Everybody's a little more nervous.", "Bring your best club, folks. And a sandwich."],
    cagehr: ["Get out the measuring tape!", "That one's going to need a search party.", "Somebody tell the neighbors to duck.", "Batting practice, game day, doesn't matter. Gone is gone."],
    cagehard: ["Hit the snot out of that one.", "Listen to that bat, folks.", "That's a frozen rope.", "He squared that one up."],
    cagelong: ["Longest ball of the practice so far.", "That's the new mark for the day, folks.", "Nobody's hit one further today."],
    tpgood: ["That's a good rate of return, Mack. My bank should be so lucky.", "Points for the pie. That's efficient training."],
    tpslow: ["TP goes out, points come back. Slowly. Like my retirement account.", "Patience, folks. The pie pays off eventually."],
    tpdry: ["Somebody get those men a nap and a sandwich.", "Rest area's going to be crowded, Mack.", "Out of gas. Happens to the best of us. Happens to me by lunch."],
    train: ["Hard work pays off, Mack. That's what they tell me. I've never checked.", "That's the kind of session a trainer dreams about.", "Every point counts. Ask anybody stuck one point short of a star.", "Somebody's been doing their homework on the practice field."],
    stand: ["Standings don't lie, Mack. They exaggerate a little, but they don't lie.", "It's a long season. Unless it's almost over. Then it's a short season."],
  };
  const NET_BANTER = [
    [["c", "Mack, how many games are going on around the league right now?"], ["p", "More than I can count, Dewey."], ["c", "So, four?"]],
    [["p", "Dewey, you ever think about training your own club again?"], ["c", "Every day, Mack. Then I lie down until it passes."]],
    [["c", "I love a good scoreboard, Mack. All those numbers."], ["p", "Most of them are runs, Dewey."], ["c", "That's what I love about them."]],
    [["p", "Quiet stretch around the league, folks."], ["c", "Quiet's good, Mack. Quiet means everybody's training."], ["p", "Or napping."], ["c", "Or training while napping. The SmallBall way."]],
    [["c", "What's the best part of a SmallBall day, Mack?"], ["p", "The first pitch."], ["c", "Wrong. Lunch."]],
    [["p", "If you're just tuning in, this is SmallBall Radio."], ["c", "And if you've been here a while, thank you. Seriously. Go stretch your legs."]],
    [["c", "Mack, do you think the players can hear us?"], ["p", "No, Dewey."], ["c", "Good. I said some things about the left fielder."]],
  ];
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
    NET_BANTER.forEach((bit) => bit.forEach(([w, t]) => out.push([w, t])));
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
    // 🏋️ training: the Asst. Trainer's live gains on the trainer, summed up per man (never every single point)
    if (d.train && d.train.length) {
      for (const e of d.train) {
        if (e.at <= NET.trAt) continue; NET.trAt = Math.max(NET.trAt, e.at);
        const P0 = NET.tr[e.pid] || (NET.tr[e.pid] = { name: e.name, team: e.team, g: {}, ms: null, n: 0 });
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
    // 🏋️ the session on the trainer (the Asst. Trainer's numbers): TP spent for skill gained, and who's run dry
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
  function netAir(st, o) {
    const keys = [].concat(st.key, st.key2 || []);
    markSaid(keys);
    if (!o && NET.lastStory && Date.now() - NET.lastStory < 4 * 60000 && NET.lastCat && NET.lastCat !== st.cat && Math.random() < 0.35) nsay("p", pickFresh("tnx", TRANS_NEXT));
    for (const [w, t, odds] of st.lines) { if (odds != null && (!quipOdds() || Math.random() > odds)) continue; nsay(w, t, o); }
    NET.lastStory = Date.now(); NET.lastCat = st.cat;
  }
  function stationId() {
    NET.lastId = Date.now();
    nsay("p", pickFresh("sid", STATION));
    if (Math.random() < 0.4) nsay("c", pickFresh("sidc", STATION_C));
  }
  function netOpen() {
    NET.started = Date.now(); NET.lastId = Date.now();
    const ctx = CTX();
    if (NET.prog === "game") nsay("p", pickFresh("pg", POSTGAME));
    else { nsay("p", pickFresh(ctx === "training" ? "otr" : "obr", ctx === "training" && R.mode === "auto" ? OPEN_TRAIN : OPEN_BROWSE)); if (R.quips !== "off" && catOn("talk")) nsay("c", pickFresh("oc", OPEN_C)); }
    NET.prog = "net";
    NET.lastStory = Date.now() - 60000;
  }
  function netTalk() {
    NET.lastTalk = Date.now();
    const roll = Math.random();
    if (roll < 0.4) { const bit = Math.random() < 0.6 ? freshBit("nban", NET_BANTER) : freshBit("banter", L_COL.banter); if (bit) { bit.forEach(([w, t]) => nsay(w, t, { bit: true })); return; } }
    if (roll < 0.75) return (() => { const t = pickFresh("lore", L_COL.lore); return nsay(loreWho(t), t); })();
    nsay("c", pickFresh("idle", L_COL.idle.filter((t) => !/pitcher|wave|third row|organist|binoculars|popcorn|keep score|grounds crew/i.test(t))));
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
    if (catOn("talk") && R.quips !== "off" && now - NET.lastTalk > C.talk && now - NET.lastStory > C.gap * 2) return netTalk();
  }, 1000);
  // 🏏 The batting cage, live on the trainer: who steps in, the big hits, home runs and the longest ball of the practice.
  // It reads the kit's own batting stats (sessionStorage "sbx-bat", kept by trainer-bridge.js; ⚙ "batstats"), so it
  // only watches. The first read after the radio comes on is the starting point: nothing already hit is called.
  const CAGE = { v: -1, club: "", men: null, box: "", long: 0, upAt: 0, hardAt: 0 };
  const sur = (n) => String(n || "").replace(/\*+|\(P\)/g, "").trim().split(/\s+/).pop();
  const ft = (n) => num(Math.round(n)) + " feet";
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
        say("p", pickFresh("cgh", [`${n} gets all of it... and that ball is gone! A home run in the cage${x.last ? `, ${ft(x.last)}` : ""}.`, `Swing and a long drive by ${n}... see ya! Home run${x.last ? `, about ${ft(x.last)}` : ""}.`, `${n} launches one deep... and it's out of here! That's ${x.hr === 1 ? "his first homer" : `homer number ${num(x.hr)}`} of the practice.`]), 3, so);
        if (quipOdds() && Math.random() < 0.6) say("c", pickFresh("cghc", REACT.cagehr), 2, so);
        if (x.long > CAGE.long) CAGE.long = x.long;
        continue;
      }
      if ((+x.long || 0) > CAGE.long && x.long >= 200 && x.long === x.last) {
        CAGE.long = x.long;
        if (quiet || now - CAGE.hardAt > 30000) { CAGE.hardAt = now; say("p", pickFresh("cgl", [`${n} drives one ${ft(x.long)}.`, `A long fly ball from ${n}, ${ft(x.long)}.`]), 2, so); say("c", pickFresh("cglc", REACT.cagelong), 2, so); }
        continue;
      }
      if ((+x.hard || 0) > (+p.hard || 0) && quiet && now - CAGE.hardAt > 45000 && Math.random() < 0.5) {
        CAGE.hardAt = now;
        say("p", pickFresh("cgd", [`Hard contact from ${n}${x.last && x.at > now - 8000 ? `, ${ft(x.last)}` : ""}.`, `${n} rips one${x.last && x.at > now - 8000 ? ` out to ${ft(x.last)}` : ""}.`]), 1, so);
        if (quipOdds() && Math.random() < 0.4) say("c", pickFresh("cgdc", REACT.cagehard), 1, so);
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
        say("p", avg ? pickFresh("cgu", [`Now stepping into the cage, ${n}. He's hitting ${avg} this practice${x.long ? `, long ball ${ft(x.long)}` : ""}.`, `Here's ${n} at the plate. ${avg} so far today${x.hr ? `, with ${num(x.hr)} home run${x.hr === 1 ? "" : "s"}` : ""}.`])
          : pickFresh("cgu0", [`${n} grabs a bat and steps in.`, `Next up in the cage, ${n}.`, `Here comes ${n} to take his cuts.`]), 1, so);
      }
    }
  }, 1500);
  // 🌎 A quick trip around the league at a half-inning break (Automatic only): out, one story (two on Active), and back.
  // (It waits for the booth to finish the half-inning's wrap-up, and is dropped if the next play comes first.)
  setInterval(() => {
    const B = NET.breakDue; if (!B) return;
    if (!gameOn() || (LOG[B.id] || []).length !== B.n || Date.now() - B.at > 25000 || B.id !== radioGame() || (BS[B.id] || {}).final) { NET.breakDue = null; return; }
    if (speaking || RQ.length) return;
    NET.breakDue = null; netBreak(B.id, B.p);
  }, 500);
  function netBreak(id, p) {
    if (R.mode !== "auto" || !newsCats() || !gameOn()) return;
    const C = CAD[R.air] || CAD.steady, now = Date.now(), b = BS[id] || {};
    if (now - NET.breakAt < C.brk || p.inn >= 9) return;
    if (p.inn >= 7 && b.score && Math.abs(b.score[0] - b.score[1]) <= 2) return;   // a close game late: stay with it
    if (now - NET.at > 30000) netRefresh();
    const st = netPick(true); if (!st || st.cat === "talk") return;
    NET.breakAt = now;
    const o = { seg: true, maxAge: 50000, brk: {} };
    nsay("p", pickFresh("tout", TRANS_OUT), o);
    netAir(st, o);
    if (R.air === "nonstop" && Math.random() < 0.5) { const s2 = netPick(true); if (s2 && s2.key !== st.key) netAir(s2, o); }
    const park = (BS[id] || {}).park;
    nsay("p", park ? fill(pickFresh("tbk", TRANS_BACK), { park }) : pickFresh("tbk0", TRANS_BACK0), o);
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
    if (seg && ["quips", "pitches", "style", "updates", "sit", "air", "lean", "mode"].includes(seg.dataset.seg)) { R[seg.dataset.seg] = b.dataset.v; rsave(); if (seg.dataset.seg === "mode") progChanged(); paintRadio(); return; }
    const act = b.dataset.act;
    if (act === "close") return setOpen(false);
    if (act === "min") return setMin(true);
    if (act === "max") return setMin(false);
    if (act === "show") { place(); setOpen(true); setMin(false); return; }
    if (act === "resetpos") { resetPos(); place(); setOpen(true); return; }
    if (act === "gear") { try { document.dispatchEvent(new CustomEvent("sbx-open-settings", { detail: "radio" })); } catch (_) {} return; }
    if (act === "mute") { volMute(); return; }
    if (act === "kset") { kAC(); if (K.st === "failed") K.st = "off"; kPreStart("setup"); return; }
    if (act === "kcancel") { if (K.pre) K.pre.explicit = false; if (!R.on && !prep && !testActive()) kStop(); else kPaint(); return; }
    if (act === "kretry") { K.slow = false; K.gens = []; K.note = ""; if (K.st === "failed") { K.st = "off"; K.err = ""; if (!kSetUp()) { kAC(); kPreStart("setup"); } else if (R.on) { kAC(); kStart(); } } paintRadio(); return; }
    if (act === "kcmp") { kCompare(); return; }
    if (act === "kcheck") { R.kgpu = null; rsave(); if (K.st === "failed") { K.st = "off"; K.err = ""; } kProbe(); paintRadio(); return; }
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
  // at a time: a tab going on the air tells the others to stop.
  const TABK = "sbx-radio-tab", TABID = Math.random().toString(36).slice(2);
  function claimTab() { try { localStorage.setItem(TABK, JSON.stringify({ id: TABID, at: Date.now() })); } catch (_) {} }
  window.addEventListener("storage", (e) => {
    if (e.key !== TABK || !e.newValue) return;
    let v = null; try { v = JSON.parse(e.newValue); } catch (_) {}
    if (v && v.id !== TABID && (R.on || prep === "radio")) radioOff("📻 The radio moved to your other SmallBall tab.");
    if (v && v.id !== TABID && resumeWait) { resumeWait = false; paintStage(); }
  });
  setInterval(() => { if (R.on && !document.hidden) { UI.beat = Date.now(); uiSave(); } }, 10000);
  window.addEventListener("pagehide", () => { if (R.on) { UI.beat = Date.now(); uiSave(); } });
  function resumeCheck() {
    if (!UI.on) return;
    if (Date.now() - (UI.beat || 0) > 30 * 60000) { UI.on = false; uiSave(); return; }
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
