# 🏆 SmallBall Tournament (script)

A Google Sheet + Form + Apps Script that runs a SmallBall tournament **on its own**, even when the organizer is away:

- **Sign-ups** on a Google Form it makes for you. Bad entries get a red ❌ in Discord with the reason.
- **Returning players sign up with a blank form:** the form knows them by their Google sign-in and fills in their Discord, ID, owner name, club and stars from last time (or from your Hold the Hill sheet).
- **A bracket preview** while sign-ups are open: the 16-club bracket you're aiming for, with sign-ups in their seeds and "Open spot" for the rest.
- **The bracket** is drawn when sign-ups close: double or single elimination, seeded by sign-up order, stars or a random draw.
- **Waves:** matches open at fixed times (every 60 minutes by default) and owners get @tagged with their opponent's club ID.
- **Results find themselves:** the script reads SmallBall's public game list every minute, finds the game between the two clubs, and posts the result **once the game has aired** (no spoilers), with a watch link while it airs.
- **No-shows and ties** are handled automatically (higher seed moves on; ties replay), so the tournament never stalls.
- **A live bracket page** anyone can open, with a 📷 *Save as image* button for posting the bracket.
- **The organizer's menu:** settle or undo a match, draw early, post the bracket, test the webhook.
- **Tournament Central (v2.0):** one Sheet runs tournament after tournament. **🆕 New tournament** saves the finished one, reopens the same form under the new name, gives it its own page, adds it to the [🏆 Tournaments page](https://slipnsliders.github.io/smallball-tools/tournaments/) and posts the announcement.
- **✅ Health check:** one click checks the webhooks, the form, the triggers, the GitHub key and the Hill Sheet, and it runs by itself 6 hours before sign-ups close (problems go to your private log channel).

![The live bracket](bracket-demo.png)

## Run one
1. Make a new Google Sheet → **Extensions → Apps Script**, paste [`SmallBallTournament.gs`](SmallBallTournament.gs), Save.
2. Run **setup** once and approve. It makes the sign-up form, the tabs, the triggers and a 🏆 Tournament menu.
3. In **Config**: paste a Discord webhook URL, set `TOURNEY_NAME`, `SIGNUP_CLOSE`, `START` and `WAVE_MINUTES`.
4. **Deploy → New deployment → Web app** (Execute as: Me · Who has access: Anyone) for the live bracket. Add `?demo=1` to see sample data.
5. Share the form link. That's it.

Read-only on SmallBall: it never plays, trains or saves anything there.

## The next tournament (about 2 minutes)
1. Pick **🏆 Tournament → 🆕 New tournament…** (six short questions)
2. Choose to run it alongside the others or reuse a finished one's slot (same sign-up link), then fill in the name, when sign-ups close and Wave 1 starts, minutes per match, format, game types, stars, max clubs and prizes. Paste a different channel's webhook only if this one should post somewhere else.
3. Click **Start it**. The script:
   - saves who played and who won to the **History** tab, and leaves the finished bracket up at its own link;
   - clears the bracket tabs (the **Roster** stays, so returning players still sign up with a blank form);
   - renames and reopens the **same sign-up form** (same link as before);
   - makes the new bracket page at `/t/<name>/` and adds it to the Tournaments page;
   - posts the sign-ups-open announcement, then shows the ✅ health check.
4. Pin the post in Discord.

It won't start a new one while a tournament is being played. A tournament that never got played can be replaced (tick *Replace it*).

**Several at once (v2.1):** one Sheet runs as many tournaments as you like side by side. In 🆕 New tournament, leave the first box blank to run the new one **alongside** the others: it gets its own sign-up form, its own tabs (`Config #2`, `Entrants #2`...) and its own page, while the Roster, History and Log are shared. **🔀 Working on** in the menu picks which tournament settle, undo, draw and the health check act on.

## 🃏 Scoreboards and team cards (v4.47)
The Discord bot draws the pictures (`POST /art`, see `discord-bot/README.md`). `TEAM_CARDS` = `false` in Config goes back to text.
- **One post per match.** `boardPost_` puts the scoreboard up when a match opens and keeps its Discord message ID in `m.msg`; `boardEdit_` fills it in as games are found and scores air; `resultSend_` makes one new post when it's decided. Scores are only drawn once they've been posted (`legs.posted`), so nothing is spoiled.
- **Pictures** also go on sign-ups (`signupSend_`), the draw (`fieldSend_`, `teamsSend_` for a Scramble), the 4-hour call (`lateSend_`) and the champion (`champSend_`). A Scramble match has the same kind of scoreboard (`scrPic_`, `scrEmbed_`, `scrResultSend_`): holes won on each nine, shown once both of that nine's games have aired. `strokeSend_` posts Round 1 stroke play.
- **If a picture or Discord fails**, each of those returns false and the old text post goes out.
- **Cards tab:** whose card a team's is, the Discord account that first signed it up. 🃏 Move a team card (menu) changes it.
- Test: `node tools/tournament-cards-test.mjs`.

## ⛳ Two Man Scramble (v2.5)
Set `FORMAT` to `scramble` (or pick it in 🆕 New tournament). Single elimination between two-club teams:
- **Partners:** the form gets an optional *Partner* box. Partners who name each other are paired first; everyone else is drawn at random when sign-ups close. An odd one out is the alternate.
- **A match is four BigLeague games**, every club against both clubs on the other team (front nine: A1 v B1, A2 v B2; back nine: A1 v B2, A2 v B1). Each team tees off once on each nine.
- **18 holes of match play** from the box scores: holes 1–9 are the innings of the front-nine games, 10–18 the back nine. Each hole, a team takes its better inning of its two clubs; more runs wins the hole; most holes wins (3 & 2, 1 up). Birdie = 1 run, eagle = 2, albatross = 3+. A home club that didn't need its bottom of the 9th gets a 1-run gimme. All square: lower total, then the biggest single game, then the higher seed.
- **Box scores need a SmallBall login:** 🏆 Tournament → 🔑 Connect SmallBall box scores (paste your SmallBall cookie; kept in the script's private settings). Without it, or if it expires, matches are scored as a **Nassau** from final scores (Front 9 / Back 9 best ball, Overall total; 2 points wins) and the result post says so.
- **Its own golf-course bracket page:** tee sheet, team list, scorecards, and a 🔎 matchup card for every match with 📷 Save image.
