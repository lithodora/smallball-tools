// ==UserScript==
// @name         SmallBall Skins (phone and iPad)
// @namespace    slipnsliders.smallball.skins
// @version      1.154.0
// @description  Shows the stadium skins you picked in the Club Kit (🏟 Skins) in SmallBall's game player. Goes with the phone or iPad Club Kit. Nothing is sent anywhere.
// @match        https://play.smallball.com/training*
// @run-at       document-start
// @inject-into  page
// @grant        none
// @updateURL    https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/downloads/SmallBall-Skins.user.js
// @downloadURL  https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/downloads/SmallBall-Skins.user.js
// ==/UserScript==
// SmallBall Club Kit: stadium skins. Runs in SmallBall's game player pages before the player starts.
// The player draws each park from one picture per park number. Since late Nov 2026 it loads them as files
// (/parks/8/art.jpg); before that they were built into the page as JPEGs. When it loads a park's picture and
// you've saved a skin for that park in the Club Kit (🏟 Skins), this hands the player your image instead.
// Nothing is sent anywhere: skins live in this browser only.
// The old Fun-mode skins (The Range, Long Range, Jurassic Darts) used to show only in exhibitions; since the game-player
// Fun modes were retired (Dec 1, 2026) they're ordinary skins that show in every game, like any other.
(() => {
  let skins = {};
  try { localStorage.setItem("sbx-skins-js", "1"); } catch (_) {}   // lets the phone/iPad kit know the SmallBall Skins script is installed
  try {
    if (localStorage.getItem("sbx-skins-off") === "1") return;
    skins = JSON.parse(localStorage.getItem("sbx-skins") || "{}") || {};
  } catch (_) { return; }
  if (!Object.keys(skins).length) return;
  const desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  if (!desc || !desc.set) return;
  let txt = null;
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
        if (s && s.src) v = s.src;
      }
      desc.set.call(this, v);
    }
  });
})();
