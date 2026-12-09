# SmallBall Watch Speed

A tiny separate add-on (not part of the Club Kit) that Slip shares on request. It adds 3×, 5× and 8× buttons to
SmallBall's own game-player speed row (`#speeds`, 1×/2×/4×) on `/training?watch=<id>` pages.

- `extension/watchspeed.js` runs in the MAIN world at `document_start` and inserts `[data-speed]` buttons before
  SmallBall's player script wires that row, so SmallBall's own code handles them (the speed is a multiplier on its
  playback clock; steps stay 16 ms). Read-only: nothing is fetched or sent.
- Live games (Slip's call, Dec 9): SmallBall's player treats a game as live while `live_until` (from `/games/<id>`)
  is in the future, then forces 1× and ignores speed clicks (`va() || Xl(speed)`), and CSS hides `#sc-speed`
  (`body[data-live="1"]`). 1.0.2 wraps `window.fetch` and blanks `live_until` in that response, so the game opens
  as a replay (from the start or `&at=`). Can run past the live point.
- 1.0.3: off in a tab that is on the air with the private kit's 📺 On Air (`sessionStorage sbx-onair-tab` = "1" and
  `localStorage sbx-onair-v1`.on), the same check as the Club Kit's `watchspeed.js`; otherwise every game the
  broadcast cut to opened at the first pitch.
- Chrome and Firefox (128+ for `"world": "MAIN"`), Manifest V3, no permissions.
- Not on the Club Kit's release train: bump `version` in `extension/manifest.json` when it changes, and zip the
  `extension/` folder to share it.
- History: the same mechanism shipped briefly in Club Kit 1.93.0 (exhibitions only) and was removed in 1.93.1.
