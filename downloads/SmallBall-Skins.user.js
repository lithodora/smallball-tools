// ==UserScript==
// @name         SmallBall Skins (phone and iPad)
// @namespace    slipnsliders.smallball.skins
// @version      1.210.2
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
        if (s && s.src) { v = s.src; skinImg = this; skinWide = typeof s.wide === "string" ? s.wide : ""; sides(); }
      }
      desc.set.call(this, v);
    }
  });
  // 🌫 The side strips: the game player is wider than a park picture (about 1.59 : 1 against 4 : 3), and SmallBall fills
  // the strips left and right of the park with copies of the picture's edges. On its own art that blends in; on a skin
  // it shows as a repeated slice (Slip, Dec 12, on his phone). While a skin is showing, those strips get a soft blur and
  // a darker tint laid over them (nothing on the field moves). localStorage "sbx-skin-sides" = "off" leaves them as they are.
  // 🖼 A full art (wide) skin brings its own strips: the edges of its wide picture are laid in there instead of the blur
  // (Slip, Dec 13). Those show even with "sbx-skin-sides" off, since they're the maker's art.
  let skinImg = null, skinWide = "", wideAR = 0, wideFor = "", sideBox = null, sideCv = null;
  function sides() {
    try { if (localStorage.getItem("sbx-skin-sides") === "off" && !skinWide) return; } catch (_) {}
    if (sides.on) return; sides.on = true;
    const tick = () => { try { place(); } catch (_) {} };
    const start = () => { tick(); setInterval(tick, 1500); addEventListener("resize", tick); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  }
  function stage() {
    const c = document.querySelector(".stage-wrap canvas, canvas#stage"); if (c) return c;
    let best = null, area = 0; for (const x of document.querySelectorAll("canvas")) { const r = x.getBoundingClientRect(), a = r.width * r.height; if (a > area) { area = a; best = x; } }
    return area > 40000 ? best : null;
  }
  function place() {
    const cv = stage(), iw = skinImg && skinImg.naturalWidth, ih = skinImg && skinImg.naturalHeight;
    if (!cv || !iw || !ih || !cv.parentElement) { if (sideBox) sideBox.style.display = "none"; return; }
    const W = cv.offsetWidth, H = cv.offsetHeight; if (W < 50 || H < 50) return;
    // where the park picture sits: as large as fits, centered (the strips are what's left over)
    const k = Math.min(W / iw, H / ih), aw = iw * k, ah = ih * k, sx = (W - aw) / 2, sy = (H - ah) / 2;
    if (!sideBox || sideCv !== cv || !sideBox.isConnected) {
      sideBox?.remove(); sideCv = cv;
      sideBox = document.createElement("div"); sideBox.id = "sbx-skin-sides"; sideBox.setAttribute("aria-hidden", "true");
      sideBox.style.cssText = "position:absolute;pointer-events:none;margin:0;padding:0;border:0;";
      sideBox.innerHTML = '<i></i><i></i>';
      const fx = "position:absolute;display:block;-webkit-backdrop-filter:blur(9px) brightness(.62) saturate(.8);backdrop-filter:blur(9px) brightness(.62) saturate(.8);background:rgba(8,14,28,.28);";
      for (const el of sideBox.children) el.style.cssText = fx;
      if (getComputedStyle(cv.parentElement).position === "static") cv.parentElement.style.position = "relative";
      cv.insertAdjacentElement("afterend", sideBox);   // right after the canvas: above the field, under the game's own buttons
    }
    sideBox.style.display = "";
    // wide art: the whole wide picture spans the player's height, centered on the park (its middle is the park itself)
    if (skinWide && wideFor !== skinWide) { wideFor = skinWide; wideAR = 0; const t = new Image(), was = skinWide; t.onload = () => { if (wideFor === was) { wideAR = t.naturalWidth / t.naturalHeight; place(); } }; t.src = skinWide; }
    const ww = skinWide && wideAR ? Math.round(ah * wideAR) : 0, wd = ww ? `${ww}|${W}|${H}` : "";
    if (sideBox.dataset.wd !== wd) {
      sideBox.dataset.wd = wd;
      const wl = (W - ww) / 2;
      for (const el of sideBox.children) {
        el.style.backdropFilter = el.style.webkitBackdropFilter = wd ? "none" : "blur(9px) brightness(.62) saturate(.8)";
        el.style.background = wd ? `url("${skinWide}") no-repeat` : "rgba(8,14,28,.28)";
        el.style.backgroundSize = wd ? `${ww}px ${Math.round(ah)}px` : "";
        el.dataset.wl = wd ? String(wl) : "";
      }
    }
    sideBox.style.left = cv.offsetLeft + "px"; sideBox.style.top = cv.offsetTop + "px"; sideBox.style.width = W + "px"; sideBox.style.height = H + "px";
    const [a, b] = sideBox.children, put = (el, l, t, w, h) => { el.style.left = l + "px"; el.style.top = t + "px"; el.style.width = Math.max(0, w) + "px"; el.style.height = Math.max(0, h) + "px"; };
    if (sx >= 2) { put(a, 0, 0, Math.ceil(sx), H); put(b, Math.floor(sx + aw), 0, Math.ceil(W - sx - aw), H);
      if (wd) { const wl = +a.dataset.wl; a.style.backgroundPosition = `${Math.round(wl)}px ${Math.round(sy)}px`; b.style.backgroundPosition = `${Math.round(wl - Math.floor(sx + aw))}px ${Math.round(sy)}px`; } }
    else if (sy >= 2) { put(a, 0, 0, W, Math.ceil(sy)); put(b, 0, Math.floor(sy + ah), W, Math.ceil(H - sy - ah)); }
    else { put(a, 0, 0, 0, 0); put(b, 0, 0, 0, 0); }
  }
})();
