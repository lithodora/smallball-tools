# 🎮 Fun modes: the Hitting Derby

Since Dec 1, 2026 the Club Kit's one fun mode is the **Hitting Derby** (code names: Fun mode / Batting Cage, `sbx-cage`) in SmallBall's club trainer. The older
game-player Fun modes (⛳ The Range, ⛳ Long Range, 🎯 Jurassic Darts in exhibition games, `range.js`) and their
hourly leaderboard robot (`fun-scorer`) were retired in Club Kit 1.91.0. Their skins stay in the Skin Gallery as
ordinary skins (they show in every game now).

## Where the code is
- `club-kit/extension/trainer-bridge.js`, the block headed "🎮 Fun mode: Batting Cage". It runs in the trainer page
  (MAIN world) on computer, phone and iPad (the phone/iPad userscripts are built from the same file).
- `club-kit/extension/kit.js`: the ⚙ switch `fun` (🏋️ Training), which writes localStorage `sbx-fun-btn`
  ("0" hides the button).

## How it works
- The club trainer always plays at park 3 (Home field). SmallBall's field object (`smallballPractice.field`) is
  wrapped, only to watch: `batRep(batter)` counts a swing, `hitBall(ball, hard, batter)` scores the ball. Only with
  the wood bat (`!field.abat`; the A-Bat hits fungoes instead), only `kind "bp"` balls, only the man at BOX.
- Points: contact +1, hard hit +2, home run +25 (a home run = `ball.overFence` changed during the hit, because balls
  are reused). Where the ball comes down is `ball.flight.to` (feet): rings on the fielders' spots
  (`field.spotXY`), 1B/3B 10, 2B/SS 20, LF/RF 30, CF 40, radius 15–18 ft, inner third ×2. Foul ground = no ring.
- Rounds of 10 swings per man; best round = high score; averages per 10 swings.
- Records: localStorage `sbx-cage` = `{clubs: {<club>: {<pid>: {n, sw, pts, hr, hard, con, best, bestAt}}}}`.
- Drawing: a strip `#sbx-cage` over the field, a canvas `#sbx-cage-cv` with the rings and landing marks
  (`smallballView.project`), and a panel `#sbx-cage-p` with the leaders, club records and a 📋 brag card.
- Players' page: `docs/fun/` (how it works).

## Not built yet
- A public Cage leaders board (through the Discord bot, like shared logos).
- A Training Ground skin with the rings painted in (park 3's art doesn't match its real map; use the map, see the
  project notes).
