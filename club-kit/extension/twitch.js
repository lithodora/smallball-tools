/* 📺 SBSN on Twitch (Club Kit, computers only): a small bet + game panel on twitch.tv/smallballsportsnetwork.
   It reads the same live feed as the SBSN Companion (the sbsn-live relay: score, open Dinger lines, the games you can
   request, Up next) and, when you tap something, types the chat command (!bet 3 25, !game 12345, !hill Name...) into
   Twitch's own chat box and sends it as you. No Twitch sign-in of its own, no SmallBall data, nothing saved but your
   panel spot and amounts. If the chat box can't be reached (chat hidden, logged out), the command is copied instead.
   Runs on www.twitch.tv only, and only shows on the SBSN channel page and its pop-out chat. */
(() => {
  "use strict";
  if (window.__sbxTwitch) return;
  window.__sbxTwitch = true;

  const CHANNEL = "smallballsportsnetwork";
  const RELAY = "https://sbsn-live.bamafan425.workers.dev/state";
  const COMP = "https://smallball.club/sbsnlive/";
  const KITPAGE = "https://smallball.club/club-kit/";
  const HILL = "https://smallball.club/hill/";
  const STORE = "sbxTwitch";

  // ---------- where we are ----------
  function onChannel() {
    const p = location.pathname.toLowerCase().split("/").filter(Boolean);
    if (p[0] === CHANNEL) return p.length === 1 || p[1] === "chat";
    if (p[0] === "popout" || p[0] === "moderator") return p[1] === CHANNEL;
    return false;
  }

  // ---------- saved settings (this browser only) ----------
  const CFG = { x: null, y: null, min: false, tab: "bet", amt: "25", pre: [10, 25, 50], hill: "" };
  const save = () => { try { chrome.storage.local.set({ [STORE]: CFG }); } catch (_) {} };
  const loaded = new Promise((res) => {
    try { chrome.storage.local.get(STORE, (o) => { try { Object.assign(CFG, (o && o[STORE]) || {}); } catch (_) {} res(); }); }
    catch (_) { res(); }
  });

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (v) => Number(v) || 0;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const ord = (n) => n + (["th", "st", "nd", "rd"][(n % 100 - 20) % 10] || ["th", "st", "nd", "rd"][n % 100] || "th");

  // ---------- the live feed (same one the Companion reads) ----------
  const LIVE = { s: null, at: 0, fails: 0, t: 0 };
  const liveOn = () => !!(LIVE.s && LIVE.s.live && LIVE.s.at && Date.now() - LIVE.s.at < 120000);
  async function liveLoad() {
    clearTimeout(LIVE.t);
    if (!HOST) return;
    try {
      const r = await fetch(RELAY, { cache: "no-store" });
      if (!r.ok) throw 0;
      const j = await r.json();
      LIVE.fails = 0;
      const was = JSON.stringify(LIVE.s);
      LIVE.s = j && typeof j === "object" ? j : null; LIVE.at = Date.now();
      if (JSON.stringify(LIVE.s) !== was) paint();
    } catch (_) { LIVE.fails++; if (LIVE.fails === 1) paint(); }
    const wait = document.hidden || CFG.min ? 30000 : LIVE.fails ? Math.min(120000, 10000 * LIVE.fails) : liveOn() ? 4000 : 15000;
    LIVE.t = setTimeout(liveLoad, wait);
  }

  // ---------- sending: type into Twitch's chat box and press Send ----------
  const chatBox = () => document.querySelector('[data-a-target="chat-input"]');
  const boxText = (b) => (b.tagName === "TEXTAREA" || b.tagName === "INPUT" ? b.value : b.textContent || "").replace(/ |﻿/g, " ").trim();
  // Twitch's chat box is a rich editor (Slate) with its own copy of the text. A paste goes through that copy, so try it
  // first; typed text (execCommand) is the fallback. Either way, only what shows up in the box counts as typed.
  async function typeInto(b, cmd) {
    b.focus();
    if (b.tagName === "TEXTAREA" || b.tagName === "INPUT") {
      const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), "value").set;
      set.call(b, cmd); b.dispatchEvent(new Event("input", { bubbles: true }));
    } else {
      try { const dt = new DataTransfer(); dt.setData("text/plain", cmd); b.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true })); } catch (_) {}
      await sleep(120);
      if (boxText(b) !== cmd) {
        if (boxText(b)) { try { document.execCommand("selectAll", false); document.execCommand("delete", false); } catch (_) {} }
        try { document.execCommand("insertText", false, cmd); } catch (_) {}
      }
    }
    await sleep(60);
    return boxText(b) === cmd;
  }
  async function copyIt(cmd, why) {
    try { await navigator.clipboard.writeText(cmd); toast("📋 Copied " + cmd + " · " + why); }
    catch (_) { toast("Type this in chat: " + cmd + " · " + why, true); }
    return false;
  }
  // One at a time: a tap while the last one is still going waits its turn instead of getting lost.
  let queue = Promise.resolve(), waiting = 0;
  function send(cmd) {
    if (waiting >= 3) { toast("Easy! Still sending your last taps", true); return Promise.resolve(false); }
    waiting++;
    const run = queue.then(() => sendNow(cmd)).catch(() => false).finally(() => { waiting--; });
    queue = run; return run;
  }
  async function sendNow(cmd) {
    {
      const b = chatBox();
      if (!b || !b.isConnected || b.offsetParent === null) return await copyIt(cmd, "open the chat and paste it there");
      if (boxText(b)) return await copyIt(cmd, "you have a message typed in chat, so paste it after that one");
      if (!(await typeInto(b, cmd))) return await copyIt(cmd, "paste it in chat");
      // Send it: Twitch needs a moment to catch up with the new text, so wait, then press Send; if the text is still
      // there, press Enter in the box; then Send once more. Stop as soon as the box empties (that means it went).
      const gone = async (ms) => { for (let t = 0; t < ms; t += 100) { await sleep(100); if (!boxText(b)) return true; } return false; };
      const enter = () => { b.focus(); for (const type of ["keydown", "keypress", "keyup"]) b.dispatchEvent(new KeyboardEvent(type, { key: "Enter", code: "Enter", keyCode: 13, which: 13, charCode: type === "keypress" ? 13 : 0, bubbles: true, cancelable: true })); };
      const click = () => { const btn = document.querySelector('[data-a-target="chat-send-button"]'); if (btn && !btn.disabled) { btn.click(); return true; } return false; };
      await sleep(250);
      for (const step of [click, enter, click, enter]) {
        if (boxText(b) !== cmd) break;   // the viewer is typing too: leave it alone
        step();
        if (await gone(700)) { toast("✅ Sent: " + cmd); return true; }
      }
      toast(boxText(b) ? "It's in the chat box: press Enter to send " + cmd : "✅ Sent: " + cmd, !!boxText(b));
      return !boxText(b);
    }
  }

  // ---------- the panel ----------
  let HOST = null, ROOT = null, tT = 0;
  function toast(m, bad) {
    const t = ROOT && ROOT.getElementById("toast"); if (!t) return;
    t.textContent = m; t.className = "on" + (bad ? " bad" : "");
    clearTimeout(tT); tT = setTimeout(() => (t.className = ""), bad ? 6000 : 3000);
  }
  const CSS = `
    :host { all: initial; }
    * { box-sizing: border-box; }
    .p { position: fixed; z-index: 4000; width: 300px; max-height: min(72vh, 620px); display: flex; flex-direction: column;
      background: #0E1B33; color: #F4EBD9; border: 1px solid #2b3f66; border-radius: 12px; box-shadow: 0 10px 34px rgba(0,0,0,.55);
      font: 13px/1.35 Inter, "Segoe UI", system-ui, sans-serif; overflow: hidden; }
    .p.min { width: auto; max-height: none; border-radius: 22px; }
    .hd { display: flex; align-items: center; gap: 6px; padding: 7px 8px 7px 10px; background: #16284a; border-bottom: 1px solid #2b3f66; cursor: grab; user-select: none; touch-action: none; }
    .grip { color: #b9c3d6; font-size: 14px; letter-spacing: -2px; cursor: grab; padding-right: 2px; }
    .p.drag { opacity: .92; box-shadow: 0 14px 44px rgba(0,0,0,.7); }
    .p.min .hd { border-bottom: 0; padding: 6px 8px 6px 12px; }
    .hd b.t { font-weight: 800; letter-spacing: .02em; white-space: nowrap; }
    .hd .sc { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #b9c3d6; font-size: 12px; }
    .hd .sc b { color: #F4EBD9; }
    .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #5d6b86; margin-right: 4px; vertical-align: 1px; }
    .dot.on { background: #ff3b3b; box-shadow: 0 0 6px #ff3b3b; }
    button { font: 600 13px/1.15 Inter, "Segoe UI", system-ui, sans-serif; color: #F4EBD9; background: #0E1B33; border: 1px solid #2b3f66; border-radius: 8px; padding: 6px 8px; cursor: pointer; }
    button:hover:not(:disabled) { border-color: #f0b400; }
    button:disabled { opacity: .45; cursor: default; }
    button:focus-visible, input:focus-visible { outline: 2px solid #f0b400; outline-offset: 1px; }
    .ib { background: transparent; border: 0; padding: 2px 6px; font-size: 15px; }
    a { color: #f0b400; }
    nav { display: flex; gap: 4px; padding: 6px 8px; border-bottom: 1px solid #2b3f66; }
    nav button { flex: 1 1 0; border-radius: 16px; background: transparent; padding: 5px 4px; }
    nav button.on { background: #f0b400; color: #0E1B33; border-color: #f0b400; }
    .bd { overflow-y: auto; padding: 8px 10px 10px; }
    h3 { margin: 8px 0 5px; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: #b9c3d6; }
    h3:first-child { margin-top: 2px; }
    .chips { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
    .chips button.on { background: #f0b400; color: #0E1B33; border-color: #f0b400; }
    input { font: 13px Inter, "Segoe UI", system-ui, sans-serif; color: #F4EBD9; background: #0b1528; border: 1px solid #2b3f66; border-radius: 8px; padding: 6px 8px; min-width: 0; }
    .row { display: flex; gap: 5px; margin-top: 5px; }
    .row input { flex: 1 1 auto; }
    .amt input { width: 66px; }
    .line { margin-top: 7px; border: 1px solid #2b3f66; border-radius: 10px; padding: 6px; background: #12223f; }
    .line.lk { opacity: .6; }
    .lt { font-weight: 700; }
    .lt small { display: block; font-weight: 500; color: #b9c3d6; }
    .pks { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-top: 5px; }
    .pk { display: flex; gap: 6px; align-items: center; text-align: left; padding: 5px 6px; }
    .pk .n { flex: 0 0 auto; min-width: 22px; height: 22px; border-radius: 11px; background: #f0b400; color: #0E1B33; font-weight: 800; display: grid; place-items: center; font-size: 12px; }
    .pk span.nm { min-width: 0; overflow: hidden; }
    .pk span.nm small { display: block; color: #b9c3d6; font-weight: 500; font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .quick { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-top: 8px; }
    .empty, .note { color: #b9c3d6; font-size: 12px; margin: 6px 0 0; }
    ul { list-style: none; margin: 4px 0 0; padding: 0; }
    li { display: flex; align-items: center; gap: 6px; padding: 5px 0; border-top: 1px solid #22365c; }
    li:first-child { border-top: 0; }
    li .nm { flex: 1 1 auto; min-width: 0; }
    li .nm small { display: block; color: #b9c3d6; font-size: 11px; }
    ol { margin: 4px 0 0; padding-left: 18px; color: #d9dfea; }
    ol li { display: list-item; border: 0; padding: 2px 0; }
    .vote { width: 100%; text-align: left; margin-bottom: 4px; }
    .vote small, .quick small { display: block; font-weight: 500; color: #b9c3d6; font-size: 11px; margin-top: 2px; }
    .ft { display: flex; justify-content: space-between; gap: 6px; padding: 6px 10px; border-top: 1px solid #2b3f66; color: #b9c3d6; font-size: 11px; }
    #toast { position: absolute; left: 8px; right: 8px; bottom: 34px; padding: 7px 9px; border-radius: 8px; background: #16402a; color: #F4EBD9;
      font-size: 12px; opacity: 0; pointer-events: none; transition: opacity .2s; }
    #toast.on { opacity: 1; }
    #toast.bad { background: #5a1a22; }
    .tw-pk { color: #fde68a; } .tw-pk.hot { color: #fb923c; } .tw-pk.ok { color: #fff; background: #c2410c; border-radius: 6px; padding: 0 4px; }
    .tw-gl { margin-top: 6px; }
    .tw-gr { display: flex; justify-content: space-between; gap: 6px; font-size: 12px; }
    .tw-gb { height: 6px; border-radius: 999px; background: #22365c; overflow: hidden; margin-top: 3px; }
    .tw-gb i { display: block; height: 100%; background: #f0b400; border-radius: 999px; }
    .p.min .bd, .p.min nav, .p.min .ft, .p.min .sc, .p.min #toast { display: none; }
  `;

  function scoreHtml() {
    const g = liveOn() && LIVE.s.game;
    if (!g) return liveOn() ? "On the air" : LIVE.at ? "Off the air" : "Looking…";
    const inn = g.over ? "Final" : g.inning ? (g.top ? "▲" : "▼") + ord(num(g.inning)) : esc(g.inn || "");
    return `${esc(g.away)} <b>${esc(g.a ? g.a.r : g.sa)}–${esc(g.h ? g.h.r : g.sh)}</b> ${esc(g.home)} · ${inn}`;
  }
  const amtLabel = () => CFG.amt === "half" ? "half your Dingers" : CFG.amt + " Dingers";

  function betHtml() {
    const B = liveOn() && LIVE.s.bets;
    const lines = B && B.on ? (B.lines || []) : [];
    const open = lines.filter((L) => L.st === "open");
    const pre = (CFG.pre || [10, 25, 50]).map((a) => `<button data-amt="${num(a)}" class="${CFG.amt === String(num(a)) ? "on" : ""}">${num(a)}</button>`).join("");
    const amts = `<h3>Bet amount</h3><div class="chips amt">${pre}<button data-amt="half" class="${CFG.amt === "half" ? "on" : ""}">½</button><input id="amtx" inputmode="numeric" maxlength="6" placeholder="other" aria-label="Other amount" value="${/^\d+$/.test(CFG.amt) && !(CFG.pre || []).map(String).includes(CFG.amt) ? esc(CFG.amt) : ""}"></div>`;
    const card = (L) => {
      const lk = L.st !== "open", pot = num(L.pot);
      const pk = (x) => `<button class="pk" data-bet="${num(x.p)}" data-pn="${esc(x.name || "")}" ${lk ? "disabled" : ""}><span class="n">${num(x.p)}</span><span class="nm">${esc(x.name || "#" + num(x.p))}<small>${esc(x.odds || (pot && x.amt != null ? Math.round(num(x.amt) * 100 / pot) + "% of the pot" : ""))}</small></span></button>`;
      const when = lk ? "🔒 Locked · waiting on the result" : L.inn ? `Open · locks when the ${ord(num(L.inn))} starts` : "Open";
      return `<div class="line ${lk ? "lk" : ""}"><div class="lt">${esc(L.title || "Dinger line")}<small>${when}${pot ? " · " + pot.toLocaleString() + " Dingers bet" : ""}</small></div><div class="pks">${(L.picks || []).map(pk).join("")}</div></div>`;
    };
    const body = !liveOn() ? `<p class="empty">The open Dinger lines show here while SBSN is on the air.</p>`
      : lines.length ? `<h3>Open lines · one tap bets ${esc(amtLabel())}</h3>${open.map(card).join("") || '<p class="empty">No line is open right now. The next one opens soon.</p>'}${lines.filter((L) => L.st !== "open").map(card).join("")}`
      : `<p class="empty">No line is open right now. The next one opens soon.</p>`;
    return amts + body + `<h3>Another number</h3><div class="row"><input id="pickx" inputmode="numeric" maxlength="3" placeholder="Pick number (like 81)" aria-label="Pick number"><button data-act="pickgo">Bet</button></div>
      <div class="quick">
        <button data-c="!dingers">💰 My Dingers<small>Balance on stream</small></button>
        <button data-c="!odds">📋 Open bets<small>Lines and odds</small></button>
        <button data-c="!unbet">↩ Take it back<small>While it's open</small></button>
        <button data-c="!hawtdog">🌭 Hawt dog<small>Spend Dingers</small></button>
      </div>
      <p class="note">New here? Tap 💰 My Dingers: everyone starts with 100 free Dingers. Dingers are play money, never worth real money.</p>`;
  }

  function gamesHtml() {
    const R = liveOn() && LIVE.s.req, V = liveOn() && LIVE.s.vote;
    const vote = V ? `<button class="vote" data-c="!blowout" ${V.open ? "" : "disabled"}>🗳 Blowout! Change the game<small>${V.open ? (num(V.n) ? `${num(V.n)} of ${num(V.need)} votes so far` : num(V.need) === 1 ? "One vote does it" : num(V.need) + " votes change it") : "No vote right now: " + esc(V.why || "")}</small></button>` : "";
    const why = (g) => g.live ? "🔴 Live now" : g.why === "classic" ? "🔥 Instant Classic" : g.why === "hill" || g.why === "farm" ? "⛰️ Hill replay" : g.why === "tour" ? "🏆 Tournament replay" : "Replay";
    const pick = R ? (R.pick || []).slice(0, 15).map((g) => `<li><span class="nm"><b>${esc(g.a)} at ${esc(g.h)}</b><small>${why(g)}</small></span><button data-c="!game ${num(g.id)}">Request</button></li>`).join("") : "";
    const q = R ? (R.q || []).map((x) => `<li>${x.v ? "🙋 " : ""}${esc(x.vs)}${x.tag ? ` <small>${esc(x.tag)}</small>` : ""}</li>`).join("") : "";
    return vote + `<h3>Request a game</h3><div class="row"><input id="gidx" autocomplete="off" maxlength="160" placeholder="Game number or SmallBall link" aria-label="Game number or link"><button data-act="req">Request</button></div>
      <p class="note">Viewer requests go first while the channel is small.</p>
      ${R ? `<h3>Games you can ask for</h3>${pick ? `<ul>${pick}</ul>` : '<p class="empty">Nothing on the pick list right now. Type a game number above.</p>'}<h3>Up next on SBSN</h3>${q ? `<ol>${q}</ol>` : '<p class="empty">Nothing lined up. Request a game and it airs next.</p>'}` : '<p class="empty">While SBSN is on the air, the games you can ask for and Up next show here.</p>'}`;
  }

  function hillHtml() {
    return `<h3>Send your winnings to the Hill</h3>
      <p class="note" style="margin-top:0">Play Hold the Hill? Type your SmallBall club or owner name once. SBSN links it and your Dinger winnings go to your Hill wallet.</p>
      <div class="row"><input id="hillx" autocomplete="off" maxlength="40" placeholder="Your club or owner name" value="${esc(CFG.hill)}"><button data-act="hill">Link</button></div>
      <p class="note"><a href="${HILL}" target="_blank" rel="noopener">⛰️ Open Hold the Hill</a> · <a href="${COMP}" target="_blank" rel="noopener">🎰 Full SBSN Companion</a> (tournaments, ProLeagues, the bet feed and more)</p>`;
  }


  // ---------- 📣 Hype: SBSN's goals + one-tap hype lines (Slip, Dec 21: "Help charge the chat to reach goals and share") ----------
  const VIEWS = RELAY.replace(/\/state$/, "/views"), VPAGE = "https://smallball.club/sbsn/viewers/", TWURL = "twitch.tv/" + CHANNEL;
  const VW = { j: null, at: 0, busy: false };
  async function viewsLoad() {
    if (VW.busy || Date.now() - VW.at < 120000) return; VW.busy = true; VW.at = Date.now();
    try { const r = await fetch(VIEWS + "?d=30&h=1", { credentials: "omit" }); const j = r.ok ? await r.json() : null; if (j && j.ok) { VW.j = j; paint(); } } catch (_) {} finally { VW.busy = false; }
  }
  function hypeLines() {
    const j = VW.j || {}, N = j.now || {}, G = j.goals || {}, L = [];
    const n = N.live ? num(N.tw) : 0;
    if (G.tw) L.push(n && n < G.tw ? "🔥 " + n + " of us here, let's hit " + G.tw + "! Share the stream with a friend 👉 " + TWURL : "🔥 Share the stream with a friend and let's keep this crowd growing 👉 " + TWURL);
    if (G.fol && N.fol != null && N.fol < G.fol) L.push("❤️ " + (G.fol - N.fol) + " follows to go to " + G.fol + "! Not following yet? Tap Follow, it's free and pings you when SBSN goes live");
    else L.push("❤️ Not following yet? Tap Follow, it's free and pings you when SBSN goes live");
    L.push("📺 Got the Club Kit? Watch SmallBall together on the SBSN Community Channel too: play.smallball.com/#/sbsn");
    L.push("📈 Watch the SBSN crowd grow: smallball.club/sbsn/viewers");
    return L;
  }
  function meterHtml(label, have, goal) {
    if (!goal) return "";
    const p = Math.max(0, Math.min(100, Math.round((100 * (num(have) || 0)) / goal)));
    return `<div class="tw-gl"><div class="tw-gr"><span>${esc(label)}</span><b>${have == null ? "–" : num(have)} / ${num(goal)}${num(have) >= goal ? " ✓" : ""}</b></div><div class="tw-gb"><i style="width:${p}%"></i></div></div>`;
  }
  // 🪜 the next viewer level (3, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100…), same ladder as On Air: hot at 2 to go, 🔥 at 1
  const PK_LV = [3, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 5000];
  function peakChip() {
    const j = VW.j, N = (j && j.now) || {};
    if (!N.live) return "";
    const n = num(N.tw), next = PK_LV.find((L) => L > n) || Math.ceil((n + 1) / 1000) * 1000, left = next - n;
    return ` · <span class="tw-pk${left <= 1 ? " ok" : left <= 2 ? " hot" : ""}" title="SBSN's next viewer level">${left <= 1 ? "🔥 1 more!" : "🎯"} <b>${n}</b>/${next}</span>`;
  }
  function hypeHtml() {
    viewsLoad();
    const j = VW.j, N = (j && j.now) || {}, G = (j && j.goals) || {}, S = (j && j.streams) || [], ls = S[S.length - 1];
    const goals = j ? `<h3>🎯 SBSN goals</h3>${meterHtml("🟣 Watching now", N.live ? N.tw : 0, G.tw)}${meterHtml("🟣 Average, last stream", ls ? ls.avg : null, G.tw)}${meterHtml("❤️ Followers", N.fol, G.fol)}${meterHtml("📺 Community Channel now", N.ch, G.ch)}`
      : '<p class="empty">Loading the goals…</p>';
    const lines = hypeLines().map((t, i) => `<button class="vote" data-hype="${i}">${esc(t)}<small>Tap to send it in chat</small></button>`).join("");
    return goals + `<h3>Hype the chat</h3>${lines}<div class="quick"><button data-act="copylink">📋 Copy stream link<small>For Discord or a DM</small></button><button data-act="vpage">📈 Viewers page<small>History and records</small></button></div>`;
  }

  function paint() {
    if (!ROOT) return;
    const p = ROOT.getElementById("p");
    p.classList.toggle("min", !!CFG.min);
    viewsLoad(); ROOT.getElementById("sc").innerHTML = scoreHtml() + peakChip();   // 🎯 the peak goal rides in the header on every tab (bets or not)
    ROOT.getElementById("dot").className = "dot" + (liveOn() ? " on" : "");
    ROOT.getElementById("mn").textContent = CFG.min ? "▢" : "–";
    ROOT.getElementById("mn").title = CFG.min ? "Open the panel" : "Shrink the panel";
    ROOT.querySelectorAll("nav button").forEach((b) => b.classList.toggle("on", b.dataset.tab === CFG.tab));
    if (CFG.min) { place(); return; }
    const bd = ROOT.getElementById("bd"), a = ROOT.activeElement;
    if (a && a.tagName === "INPUT" && bd.contains(a)) return;   // don't wipe what they're typing; the next feed update repaints
    const top = bd.scrollTop;
    bd.innerHTML = CFG.tab === "games" ? gamesHtml() : CFG.tab === "hill" ? hillHtml() : CFG.tab === "hype" ? hypeHtml() : betHtml();
    bd.scrollTop = top;
    place();
  }

  function place() {
    const p = ROOT && ROOT.getElementById("p"); if (!p) return;
    p.style.maxHeight = "";   // measure at full height, then shorten it (it scrolls inside) if it sits low on the screen
    const w = p.offsetWidth || 300, h = p.offsetHeight || 60, room = Math.min(h, CFG.min ? h : 220);
    let x = CFG.x, y = CFG.y;
    if (x == null || y == null) {   // first time: bottom of the video, just left of Twitch's chat column
      const chat = document.querySelector(".chat-shell, [data-a-target='right-column-chat-bar'], .right-column");
      const cr = chat && chat.getBoundingClientRect();
      x = (cr && cr.width && cr.left > 340 ? cr.left : innerWidth) - w - 16; y = innerHeight - h - 90;
    }
    x = Math.max(4, Math.min(innerWidth - w - 4, x)); y = Math.max(4, Math.min(innerHeight - room - 4, y));
    p.style.left = x + "px"; p.style.top = y + "px";
    if (y + h > innerHeight - 4) p.style.maxHeight = (innerHeight - y - 4) + "px";
  }

  function mount() {
    if (HOST) return;
    HOST = document.createElement("div");
    HOST.id = "sbx-twitch";
    ROOT = HOST.attachShadow({ mode: "open" });
    ROOT.innerHTML = `<style>${CSS}</style><div class="p" id="p" role="region" aria-label="SBSN bets and games (Club Kit)">
      <div class="hd" id="hd" title="Drag to move"><span class="grip" aria-hidden="true">⠿</span><b class="t"><span class="dot" id="dot"></span>⚾ SBSN</b><span class="sc" id="sc"></span>
        <button class="ib" id="mn" data-act="min" aria-label="Shrink or open the panel">–</button></div>
      <nav><button data-tab="bet">🎰 Bet</button><button data-tab="games">🎟️ Games</button><button data-tab="hill">⛰️ Hill</button><button data-tab="hype" title="SBSN goals and hype lines for chat">📣 Hype</button></nav>
      <div class="bd" id="bd"></div>
      <div class="ft"><span>Club Kit · sends to chat as you</span><a href="${COMP}" target="_blank" rel="noopener">Companion ↗</a></div>
      <div id="toast" role="status" aria-live="polite"></div></div>`;
    document.documentElement.append(HOST);
    wire();
    paint(); place();
    liveLoad();
  }
  function unmount() {
    clearTimeout(LIVE.t);
    if (HOST) HOST.remove();
    HOST = null; ROOT = null;
  }

  function wire() {
    const p = ROOT.getElementById("p");
    p.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.tab) { CFG.tab = b.dataset.tab; save(); paint(); return; }
      if (b.dataset.amt) { CFG.amt = b.dataset.amt; save(); paint(); return; }
      if (b.dataset.bet) {
        const c = "!bet " + num(b.dataset.bet) + " " + (CFG.amt || "25");
        send(c).then((ok) => { if (ok) toast("✅ " + (CFG.amt === "half" ? "Half your Dingers" : CFG.amt + " Dingers") + " on " + (b.dataset.pn || "#" + b.dataset.bet) + " · ↩ Take it back below"); });
        return;
      }
      if (b.dataset.c) { send(b.dataset.c); return; }
      if (b.dataset.hype) { const t = hypeLines()[num(b.dataset.hype)]; if (t) send(t); return; }
      const a = b.dataset.act;
      if (a === "copylink") { copyIt("https://www." + TWURL, "share it anywhere"); return; }
      if (a === "vpage") { window.open(VPAGE, "_blank", "noopener"); return; }
      if (a === "min") { CFG.min = !CFG.min; save(); paint(); place(); if (!CFG.min) liveLoad(); return; }
      if (a === "pickgo") {
        const v = (ROOT.getElementById("pickx").value || "").replace(/\D/g, "");
        if (!v) { toast("Type the pick number from the stream", true); return; }
        send("!bet " + v + " " + (CFG.amt || "25")).then((ok) => { if (ok) ROOT && (ROOT.getElementById("pickx").value = ""); });
        return;
      }
      if (a === "req") {
        const m = String(ROOT.getElementById("gidx").value || "").match(/(\d{3,9})/);
        if (!m) { toast("Type a game number", true); return; }
        send("!game " + m[1]).then((ok) => { if (ok && ROOT) ROOT.getElementById("gidx").value = ""; });
        return;
      }
      if (a === "hill") {
        const v = (ROOT.getElementById("hillx").value || "").replace(/\s+/g, " ").trim();
        if (!v) { toast("Type your club or owner name", true); return; }
        CFG.hill = v; save(); send("!hill " + v);
      }
    });
    p.addEventListener("input", (e) => {
      if (e.target.id === "amtx") { let v = e.target.value.replace(/\D/g, "").slice(0, 6); if (Number(v) > 500) v = "500"; e.target.value = v; if (v) { CFG.amt = String(Number(v)); /* 500 Dingers is the most on one bet (Slip, Dec 12) */ save(); ROOT.querySelectorAll("[data-amt]").forEach((b) => b.classList.remove("on")); } }
    });
    p.addEventListener("keydown", (e) => {
      e.stopPropagation();   // keep Twitch's own keyboard shortcuts out of our boxes
      if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
      const go = { pickx: "pickgo", gidx: "req", hillx: "hill" }[e.target.id];
      const b = go && ROOT.querySelector(`[data-act="${go}"]`); if (b) b.click();
    });
    p.addEventListener("keyup", (e) => e.stopPropagation());
    p.addEventListener("keypress", (e) => e.stopPropagation());
    p.addEventListener("focusout", () => setTimeout(() => { if (ROOT && !(ROOT.activeElement && ROOT.activeElement.tagName === "INPUT")) paint(); }, 0));
    // drag by the header
    const hd = ROOT.getElementById("hd");
    // Mouse, pen and touch (touch-action: none keeps a finger drag from scrolling the page instead).
    // The listeners sit on the window so a fast drag that slips off the bar keeps going; the spot is saved on release.
    hd.addEventListener("pointerdown", (e) => {
      if ((e.pointerType === "mouse" && e.button !== 0) || e.target.closest("button")) return;
      e.preventDefault(); e.stopPropagation();
      const r = p.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, id = e.pointerId;
      try { hd.setPointerCapture(id); } catch (_) {}
      p.classList.add("drag"); hd.style.cursor = "grabbing";
      const mv = (ev) => { if (ev.pointerId !== id) return; ev.preventDefault(); CFG.x = ev.clientX - dx; CFG.y = ev.clientY - dy; place(); };
      const up = (ev) => {
        if (ev.pointerId !== id) return;
        for (const [t, f] of [["pointermove", mv], ["pointerup", up], ["pointercancel", up]]) removeEventListener(t, f, true);
        p.classList.remove("drag"); hd.style.cursor = "";
        const b = p.getBoundingClientRect(); CFG.x = Math.round(b.left); CFG.y = Math.round(b.top); save();
      };
      for (const [t, f] of [["pointermove", mv], ["pointerup", up], ["pointercancel", up]]) addEventListener(t, f, true);
    });
    hd.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) { CFG.min = !CFG.min; save(); paint(); place(); } });
  }

  // Twitch changes pages without reloading, so look every second whether we're on the SBSN channel.
  let lastPath = "";
  function check() {
    if (location.pathname === lastPath && (!!HOST === onChannel())) return;
    lastPath = location.pathname;
    if (onChannel()) mount(); else unmount();
  }
  loaded.then(() => {
    check();
    setInterval(check, 1000);
    addEventListener("resize", () => place());
    document.addEventListener("visibilitychange", () => { if (!document.hidden && HOST) liveLoad(); });
  });
})();
