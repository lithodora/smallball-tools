// SmallBall Club Kit: stadium skins. Runs in SmallBall's game player pages before the player starts.
// The player draws each park from one picture per park number. Since late Nov 2026 it loads them as files
// (/parks/8/art.jpg); before that they were built into the page as JPEGs. When it loads a park's picture and
// you've saved a skin for that park in the Club Kit (🏟 Skins), this hands the player your image instead.
// Nothing is sent anywhere: skins live in this browser only.
// Fun-mode skins (The Range, Long Range, Jurassic Darts) only show in your own exhibition games (and practice), like the
// ⛳ Fun modes themselves; in BigLeague / ProLeague games the park looks as usual. To tell which kind of game it
// is, this asks the site for the game (/games/<id>, the same thing the player loads) and holds the park picture
// until the answer comes back (at most 4 seconds; no answer = the usual park).
(() => {
  let skins = {};
  try {
    if (localStorage.getItem("sbx-skins-off") === "1") return;
    skins = JSON.parse(localStorage.getItem("sbx-skins") || "{}") || {};
  } catch (_) { return; }
  if (!Object.keys(skins).length) return;
  const desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  if (!desc || !desc.set) return;
  let txt = null;
  const FUN = /^park(02-the-range|05-the-range|11-jurassic-darts)$/;
  const isFun = (s) => !!(s && (s.fun || FUN.test(s.gal || "")));
  let gid = null; try { gid = new URLSearchParams(location.search).get("watch"); } catch (_) {}
  // Fun modes are for your own exhibition games: someone else's exhibition you're watching counts as "exhibition-other".
  // Your clubs come from the Club Kit's list of them (sbx-own-clubs); if it doesn't know them yet, nothing shows.
  const kindOf = (j) => {
    const k = String((j && j.kind) || "?");
    if (k !== "exhibition") return k;
    let own = []; try { own = (JSON.parse(localStorage.getItem("sbx-own-clubs") || "[]") || []).map(Number); } catch (_) {}
    return own.includes(Number(j.away_team_id)) || own.includes(Number(j.home_team_id)) ? "exhibition" : "exhibition-other";
  };
  // the small live player on SmallBall's home page (training?embed=live) is someone else's game, never practice
  const embed = /[?&]embed=/.test(location.search);
  let kind = gid ? null : embed ? "embed" : "practice", waiters = [];   // null = still asking
  const funOk = () => kind === "exhibition" || kind === "practice";
  const done = (k) => {
    if (kind !== null) return; kind = k;
    if (k !== "?") try { sessionStorage.setItem("sbx-gkind2-" + gid, k); } catch (_) {}
    const w = waiters; waiters = []; w.forEach((f) => { try { f(); } catch (_) {} });
  };
  if (kind === null) {
    try { kind = sessionStorage.getItem("sbx-gkind2-" + gid); } catch (_) {}
    if (kind === null && Object.values(skins).some(isFun)) {
      fetch("/games/" + encodeURIComponent(gid), { headers: { Accept: "application/json" } })
        .then((r) => (r.ok ? r.json() : {})).then((j) => done(kindOf(j))).catch(() => done("?"));
      setTimeout(() => done("?"), 4000);
    }
  }
  // Which park a built-in picture belongs to: find it in the page's own script and read the park number
  // written just before it ({2:"data:image/jpeg…", 3:"…", …}).
  function parkOf(v) {
    try {
      // JPEGs of the same size start alike, so match on the end of the picture, which is unique.
      const tail = v.slice(-400);
      for (let pass = 0; pass < 2; pass++) {
        if (txt === null || pass === 1) txt = Array.from(document.scripts).map((s) => s.textContent).join("\n");
        const i = txt.indexOf(tail);
        if (i >= 0) { const start = i + tail.length - v.length; const m = /[,{]\s*(\d{1,2})\s*:\s*["'`]$/.exec(txt.slice(Math.max(0, start - 12), start)); return m ? m[1] : null; }
      }
    } catch (_) {}
    return null;
  }
  Object.defineProperty(HTMLImageElement.prototype, "src", {
    configurable: true, enumerable: desc.enumerable,
    get() { return desc.get.call(this); },
    set(v) {
      if (typeof v === "string") {
        let id = null;
        // Park pictures as files: /parks/<n>/art.jpg (current site), or the older park<n>.jpg names.
        const m = /\/parks\/(\d{1,2})\/art\.(?:jpe?g|png|webp)(?:[?#].*)?$/i.exec(v) || /(?:^|\/)park(\d{1,2})(?:-hi)?\.jpe?g(?:[?#].*)?$/i.exec(v);
        if (m) id = m[1];
        else if (v.length > 20000 && v.startsWith("data:image/")) id = parkOf(v);   // built into the page (older site)
        const s = id && skins[id];
        if (s && s.src) {
          if (!isFun(s)) v = s.src;
          else if (kind === null) { const el = this, orig = v; waiters.push(() => desc.set.call(el, funOk() ? s.src : orig)); return; }
          else if (funOk()) v = s.src;
        }
      }
      desc.set.call(this, v);
    }
  });
})();
