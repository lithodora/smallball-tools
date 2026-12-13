// 🎛 Game Center helper (Dec 13, Slip: "Game Center … for when you come into a game midway through so that you could get
// caught up quickly … key moments, highlights, stats"). Runs in the page itself on a game page (/training?watch=…).
// SmallBall plays every game in its own engine (window.smallball). Opening a game in the middle, it runs the engine from
// the first pitch up to "now" in one go, writing each play-by-play line as it goes; this helper writes those lines down
// too, with the game's own clock, score, outs and bases at that moment, plus SmallBall's own highlights (diving stops,
// leaping catches, double plays…). The Club Kit's Game Center (the 📺 View wings) asks for the list and builds the key
// moments, the win chance and the stats from it.
// ▶ Watching a moment uses SmallBall's own replay scrubber (#rv-scrub, the same control as its ⏮ inning buttons): the
// engine rewinds to that spot in the page itself, with no reload, and "Back to live" scrubs forward again.
// Read-only: nothing is sent anywhere, and the game itself is never changed.
(() => {
  if (window.__sbxGcBridge) return; window.__sbxGcBridge = 1;
  if (!/[?&]watch=\d/.test(location.search)) return;
  let E = null, seekAt = 0, gen = 1;
  const lines = [], keys = new Set(), gems = new Map();
  const rec = (e, t) => {
    try {
      const s = String(t || ""); if (!s || /^\*\s*FIRST/i.test(s) || e.mode !== "watch") return;
      const ck = Math.round(e.clock || 0), k = ck + "|" + s; if (keys.has(k)) return;   // a rewind plays the same lines again
      if (lines.length && ck < lines[lines.length - 1].ck) return;   // only new ground (the list stays in game order)
      keys.add(k);
      lines.push({ ck, h: typeof e.halfLabel === "function" ? e.halfLabel() : "", t: s, sc: Array.isArray(e.score) ? e.score.slice(0, 2) : null,
        inn: e.inning, top: !!e.top, o: e.bso ? e.bso.out : null, b: Array.isArray(e.bases) ? e.bases.map(Boolean) : null });
      if (lines.length > 4000) { const x = lines.splice(0, lines.length - 4000); for (const l of x) keys.delete(l.ck + "|" + l.t); }
    } catch (_) {}
  };
  const hook = (e) => {
    if (!e || typeof e !== "object") return; E = e;
    if (e.__sbxGc) return;
    try { Object.defineProperty(e, "__sbxGc", { value: 1 }); } catch (_) { return; }
    const note = e.note, reset = e.reset;
    if (typeof note === "function") e.note = function (t) { rec(this, t); return note.apply(this, arguments); };
    // a new game (the page's first load, or the stock park before it) starts the list again; a rewind keeps it
    if (typeof reset === "function") e.reset = function () { if (Date.now() - seekAt > 4000 && (this.clock || 0) < 20000) { lines.length = 0; keys.clear(); gems.clear(); gen++; } return reset.apply(this, arguments); };
    // the iPad edition starts after SmallBall has already played up to now: take the lines it still keeps
    try { if (!lines.length && Array.isArray(e.log)) for (const l of e.log.slice().reverse()) if (l && l.text && !/^\*\s*FIRST/i.test(l.text)) { lines.push({ ck: -1, h: l.half || "", t: String(l.text), sc: null }); } } catch (_) {}
  };
  try {
    const d = Object.getOwnPropertyDescriptor(window, "smallball");
    if (d && d.set) { const set0 = d.set; Object.defineProperty(window, "smallball", { configurable: true, get: d.get, set(v) { set0.call(this, v); hook(v); } }); if (d.get) hook(d.get.call(window)); }
    else { let cur = window.smallball; if (cur) hook(cur); Object.defineProperty(window, "smallball", { configurable: true, get: () => cur, set: (v) => { cur = v; hook(v); } }); }
  } catch (_) {}
  const gemRead = () => {
    try {
      const all = E && E.events && typeof E.events.all === "function" ? E.events.all() : [];
      for (const x of all) { const k = Math.round(x.at || 0) + "|" + x.kind + "|" + (x.who || ""); if (!gems.has(k)) gems.set(k, { k: x.kind, t: x.text, who: x.who || "", team: x.team, ck: Math.round(x.at || 0), h: x.half || "", tier: x.tier || "" }); }
    } catch (_) {}
  };
  document.addEventListener("sbx-gc-get", (ev) => {
    if (!E) try { hook(window.smallball); } catch (_) {}
    let from = 0; try { const q = JSON.parse(ev.detail || "{}"); from = q.gen === gen ? Math.max(0, +q.from || 0) : 0; } catch (_) {}
    gemRead();
    const e = E || {};
    let out;
    try {
      out = { gen, from: from > lines.length ? 0 : from, n: lines.length, lines: lines.slice(from > lines.length ? 0 : from), gems: [...gems.values()],
        clock: Math.round(e.clock || 0), sc: Array.isArray(e.score) ? e.score.slice(0, 2) : null, inn: e.inning || 0, top: !!e.top, outs: e.bso ? e.bso.out : 0,
        bases: Array.isArray(e.bases) ? e.bases.map(Boolean) : null, over: !!e.gameOver, mode: e.mode || "", hooked: !!(E && E.__sbxGc), seekable: !!document.getElementById("rv-scrub") };
    } catch (_) { out = { from: 0, n: 0, lines: [], gems: [], clock: 0 }; }
    document.dispatchEvent(new CustomEvent("sbx-gc-data", { detail: JSON.stringify(out) }));
  });
  // ▶ jump to a spot in the game (game clock), through SmallBall's own scrubber
  document.addEventListener("sbx-gc-seek", (ev) => {
    let clk = 0; try { clk = Math.max(0, Math.round(+(JSON.parse(ev.detail || "{}").clk) || 0)); } catch (_) { return; }
    const N = document.getElementById("rv-scrub"); if (!N) return;
    seekAt = Date.now();
    if (+N.max < clk + 10) N.max = String(clk + 10);
    N.value = String(clk); N.dispatchEvent(new Event("change", { bubbles: true }));
  });
})();
