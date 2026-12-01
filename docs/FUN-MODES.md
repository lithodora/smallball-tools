# 🏆 Fun modes (The Range, Long Range, Jurassic Darts) and their leaderboards

## In the Club Kit
`club-kit/extension/range.js` runs in the game player (MAIN world on `/training*`). At League field (park 2),
World Park (5) and Jurassic Park (11), a strip at the bottom of the game picture switches the park's mode on or off
(`localStorage` `sbx-range`). It reads each ball's flight from `smallball.hit.path` (computed when the ball is hit, in feet),
scores where the ball first comes down, and draws the result. The rules (`TARGETS`, `DARTS`, `BONUS`, `score()`) are
shared as `window.sbxFunModes`. The matching Gallery skins are painted from the same numbers.

## The leaderboard robot
- `.github/workflows/fun-scorer.yml` runs about once an hour (and by hand: Actions → "Fun modes leaderboard" → Run workflow,
  with an optional starting game number).
- `tools/fun-scorer.mjs` opens play.smallball.com in headless Chrome, signed in, and loads `range.js` plus
  `tools/fun-scorer-core.js`. It walks game numbers upward from `next` in `docs/fun/games.json`.
- Every finished game at a fun-mode park is replayed in a hidden frame and fast-forwarded to the end with the player's own
  inning jump (about a second a game). Games replay the same way every time (seeded), so every ball is the real one.
  The replay's final score has to match the official result, or the game isn't counted and is tried again next run.
- Results go to `docs/fun/games.json` (`{updated, next, games:[{id, park, season, kind, league, at, runs, sides:[away, home]}]}`).
  Each side has `pts, inPlay, scored, bulls, hr, best`, and for darts `legs, left, busts` (301). It's committed as
  `Fun modes leaderboard update` (an automatic data commit, like the Hill's).
- `docs/fun/index.html` builds the boards in the browser from that file.

## One-time setup: the SB_COOKIE secret
SmallBall only shows game data to someone signed in, so the robot needs a login, the same kind the Hill uses for star ratings.
1. On play.smallball.com (signed in), press Ctrl+Shift+I → Network → reload → right-click any request to play.smallball.com
   → Copy → Copy as cURL.
2. From it, copy just the cookie text (after `-b '` or `cookie: `, up to the closing quote).
3. On GitHub: the repo → Settings → Secrets and variables → Actions → New repository secret → name `SB_COOKIE`, paste, save.
4. Actions → "Fun modes leaderboard" → Run workflow.
If the login expires, the run stays green and logs a warning. Paste a fresh one into the same secret.

## Running it by hand
In a signed-in play.smallball.com tab's console, paste `range.js` and `tools/fun-scorer-core.js`, then
`await sbxFunScorer.scoreGame(9355)` or `await sbxFunScorer.run(9300, {max: 200, log: console.log})`.
