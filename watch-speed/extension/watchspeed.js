// SmallBall Watch Speed: ⏩ 3×, 5× and 8× for SmallBall's game player (/training?watch=<id>).
// Runs in the page (MAIN world) at document_start, before SmallBall's player script.
// SmallBall's player has speed rows of [data-speed] buttons (1× 2× 4×): a hidden one in the scoreboard (#speeds) and
// the one you see under the field (#stage-ctl → #sc-speed, beside S M L XL). When it starts, it wires the
// [data-speed] buttons it finds, and the speed is only a multiplier on its playback clock (each step stays 16 ms, so
// nothing is skipped and the game plays out exactly the same).
// This adds 3×, 5× and 8× to every speed row. The ones in place before SmallBall's script runs get wired by SmallBall
// itself. A button SmallBall didn't wire (a row it built later) passes its click on to a wired twin, and the pressed
// look is kept in step across all rows. The Club Kit's wings copy the visible row, so they get the new speeds too.
// Nothing is sent anywhere and no game or player is touched. A live game can't play ahead of the live feed.
// Same idea as the Club Kit 1.93.0 test (taken out of the kit 1.93.1); this is a separate, opt-in add-on.
(() => {
  if (!/[?&]watch=\d+/.test(location.search)) return;   // never the trainer, only the game player
  const SPEEDS = [[3, 2], [5, 4], [8, 5]];             // [new speed, goes after this one]
  const sync = (v) => {
    for (const b of document.querySelectorAll("[data-speed]")) b.setAttribute("aria-pressed", b.dataset.speed === v ? "true" : "false");
  };
  const add = (row) => {
    for (const [v, after] of SPEEDS) {
      if (row.querySelector(':scope > [data-speed="' + v + '"]')) continue;
      const b = document.createElement("button");
      b.type = "button"; b.dataset.speed = String(v); b.setAttribute("aria-pressed", "false");
      b.textContent = v + "×"; b.className = "sbws-spd"; b.title = "Watch Speed add-on: " + v + "×";
      b.addEventListener("click", () => setTimeout(() => {
        // SmallBall marks the button it handled as pressed. If it didn't handle this one (a row it built later),
        // pass the click on to a twin in another row; then keep every row's pressed look the same.
        if (b.getAttribute("aria-pressed") !== "true" && !b.dataset.sbwsFwd) {
          const twin = [...document.querySelectorAll('[data-speed="' + v + '"]')].find((x) => x !== b && !x.dataset.sbwsFwd);
          if (twin) { b.dataset.sbwsFwd = "1"; twin.click(); setTimeout(() => { delete b.dataset.sbwsFwd; }, 50); }
        }
        setTimeout(() => sync(String(v)), 0);
      }, 0));
      const a = row.querySelector(':scope > [data-speed="' + after + '"]');
      if (a) a.after(b); else row.appendChild(b);
    }
  };
  // Every row that has a 4× gets the new speeds: the hidden #speeds and the visible #sc-speed beside S M L XL.
  const scan = () => {
    for (const four of document.querySelectorAll('[data-speed="4"]')) if (four.parentElement) add(four.parentElement);
  };
  // Clicking any speed (SmallBall's own too) keeps the pressed look the same in every row.
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-speed]");
    if (b) setTimeout(() => sync(b.dataset.speed), 0);
  }, true);
  // Scan right away on each change, so the buttons are in place while the page is still loading, before
  // SmallBall's own scripts (lower down the page) run and wire them.
  const mo = new MutationObserver(scan);
  mo.observe(document, { childList: true, subtree: true });   // at document_start there may be no <html> yet
  window.addEventListener("load", () => { scan(); setTimeout(() => mo.disconnect(), 15000); });
  scan();
})();
