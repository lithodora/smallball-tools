// SmallBall Watch Speed: ⏩ 3×, 5× and 8× for SmallBall's game player (/training?watch=<id>).
// Runs in the page (MAIN world) at document_start, before SmallBall's player script.
// SmallBall's player has its own speed row (1× 2× 4×, #speeds). When it starts, it wires every [data-speed] button it
// finds, and the speed is only a multiplier on its playback clock (each step stays 16 ms, so nothing is skipped and
// the game plays out exactly the same). This adds 3×, 5× and 8× buttons to that row before SmallBall's script runs,
// so SmallBall wires them itself. Nothing is sent anywhere and no game or player is touched.
// A live game can't play ahead of the live feed: a fast speed there just catches up to live.
// Same idea as the Club Kit 1.93.0 test (taken out of the kit 1.93.1); this is a separate, opt-in add-on.
(() => {
  if (!/[?&]watch=\d+/.test(location.search)) return;   // never the trainer, only the game player
  const SPEEDS = [[3, 2], [5, 4], [8, 5]];             // [new speed, goes after this one]
  const add = (row) => {
    if (row.querySelector('[data-speed="8"]')) return;  // already added (or SmallBall has it now)
    for (const [v, after] of SPEEDS) {
      if (row.querySelector('[data-speed="' + v + '"]')) continue;
      const b = document.createElement("button");
      b.type = "button"; b.dataset.speed = String(v); b.setAttribute("aria-pressed", "false");
      b.textContent = v + "×"; b.className = "sbws-spd"; b.title = "Watch Speed add-on: " + v + "×";
      const a = row.querySelector('[data-speed="' + after + '"]');
      if (a) a.after(b); else row.appendChild(b);
    }
  };
  const now = document.getElementById("speeds");
  if (now) { add(now); return; }
  const mo = new MutationObserver(() => { const row = document.getElementById("speeds"); if (row) { mo.disconnect(); add(row); } });
  mo.observe(document, { childList: true, subtree: true });   // at document_start there may be no <html> yet
  setTimeout(() => mo.disconnect(), 15000);
})();
