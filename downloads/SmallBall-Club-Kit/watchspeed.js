// SmallBall Club Kit: ⏩ 3× and 5× for watching exhibition games. Runs in SmallBall's game player pages before the
// player starts (MAIN world, document_start), like skins.js.
// SmallBall's player has its own speed buttons (1× 2× 4×, #speeds). When the page starts it wires every [data-speed]
// button it finds, and the speed is only a multiplier on its playback clock (each step stays 16 ms, so nothing is
// skipped). This adds 3× and 5× buttons to that row before SmallBall's script runs, so SmallBall wires them itself.
// They show only when the game being watched is an exhibition (its kind from /games/<id>); otherwise they stay
// hidden. Nothing is sent anywhere. ⚙ switch "watchspeed" (localStorage sbx-watchspeed = "0" turns it off).
(() => {
  let on = true;
  try { on = localStorage.getItem("sbx-watchspeed") !== "0"; } catch (_) {}
  const gid = (location.search.match(/[?&]watch=(\d+)/) || [])[1];
  if (!on || !gid) return;
  const add = (row) => {
    if (row.querySelector('[data-speed="5"]')) return;
    const mk = (v, after) => {
      const b = document.createElement("button");
      b.dataset.speed = String(v); b.setAttribute("aria-pressed", "false"); b.textContent = v + "×";
      b.className = "sbx-wspd"; b.style.display = "none"; b.title = "Club Kit: " + v + "× for exhibition games";
      const a = row.querySelector('[data-speed="' + after + '"]');
      if (a) a.after(b); else row.appendChild(b);
      return b;
    };
    const b3 = mk(3, 2), b5 = mk(5, 4);
    fetch("/games/" + gid, { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((g) => { const k = g && (g.kind || (g.game && g.game.kind)); if (k === "exhibition") { b3.style.display = ""; b5.style.display = ""; } })
      .catch(() => {});
  };
  const now = document.getElementById("speeds");
  if (now) { add(now); return; }
  const mo = new MutationObserver(() => { const row = document.getElementById("speeds"); if (row) { mo.disconnect(); add(row); } });
  mo.observe(document, { childList: true, subtree: true });   // at document_start there may be no <html> yet
  setTimeout(() => mo.disconnect(), 15000);
})();
