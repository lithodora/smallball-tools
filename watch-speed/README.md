# SmallBall Watch Speed

A tiny separate add-on (not part of the Club Kit) that Slip shares on request. It adds 3×, 5× and 8× buttons to
SmallBall's own game-player speed row (`#speeds`, 1×/2×/4×) on `/training?watch=<id>` pages.

- `extension/watchspeed.js` runs in the MAIN world at `document_start` and inserts `[data-speed]` buttons before
  SmallBall's player script wires that row, so SmallBall's own code handles them (the speed is a multiplier on its
  playback clock; steps stay 16 ms). Read-only: nothing is fetched or sent.
- Chrome and Firefox (128+ for `"world": "MAIN"`), Manifest V3, no permissions.
- Not on the Club Kit's release train: bump `version` in `extension/manifest.json` when it changes, and zip the
  `extension/` folder to share it.
- History: the same mechanism shipped briefly in Club Kit 1.93.0 (exhibitions only) and was removed in 1.93.1.
