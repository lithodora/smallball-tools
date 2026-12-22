# Working in this repo (for Claude sessions)

The owner, Slip (Benton), isn't a coder and doesn't use Git. Do the GitHub work for him and explain each step in plain language.

## Workflow rules
- **Every code change goes on a new branch with a pull request.** Never push code straight to `main`, and never upload a zip.
- **Your own pull requests:** merge them yourself as soon as GitHub shows no conflicts. Don't wait for Slip; tell him in one line what changed.
- **Pull requests from anyone else:** explain them to Slip in plain words and wait for his yes. Once he says yes, you do the merge for him.
- **After every merge**, load `club-kit/extension` from `main` in Chrome (unpacked) and check that it loads with no errors (`node tools/chrome-load-test.mjs club-kit/extension` does this; it needs Chrome and playwright-core); tell Slip right away if anything broke.
- Exception: the automatic data commits (`HtH Leaderboard update`, `Bracket update: …`) that the Google scripts push to `docs/hill/` and `docs/t/`, and `Player leaders update` that the Player leaders robot (GitHub Actions, `.github/workflows/player-leaders.yml` + `scripts/player-leaders.mjs`) pushes to `docs/players/leaders.json` and `docs/players/honors.json` (all-time no-hitters and perfect games; never reset, so don't hand-edit it) and `docs/players/teams/*.json` (each club's stat trends, with past seasons carried over). The same robot also rebuilds `docs/cards/sets.json` (Collector Cards set checklists, `scripts/cards-sets.mjs`; new no-hitters become Season Highlights cards), `docs/cards/packs/<season>/` (each club's season pack for smallball.club/cards/open/, `scripts/cards-packs.mjs`), `docs/cards/classics.json` + `docs/cards/hill-games.json` and `docs/realstats/<season>/classics.json` and `docs/realstats/rewatch.json` and `docs/realstats/upsets.json` (😱 Big upsets, `scripts/upsets.mjs`, rule `upsetOf()` in `docs/realstats/stats.mjs`) and `docs/realstats/watch.json` (🔭 Phenomena on the Watch, smallball.club/realstats/watch/, e.g. walks at Centennial Field; `scripts/phenomena.mjs`) (Drama scores for Real Stats' 🎞 Classics page and the Round-Up's 🎞 Rewatch; `scripts/classic-games.mjs`, formula `drama()` in `docs/realstats/stats.mjs`). The robot needs the repo secret `SB_COOKIE` (a logged-in SmallBall cookie). Also `Season snapshot update`, which the Season snapshot robot (`.github/workflows/season-snapshot.yml` + `scripts/season-snapshot.mjs`, same `SB_COOKIE`) pushes to `docs/seasons/<season number>/` (every league's full standings, the Star Leagues and the Player leaders board, frozen when the season closes; don't hand-edit past seasons) and `docs/seasons/peaks.json` (each club's best-ever stars for the kit's 🏅 peak badges, built by `scripts/star-peaks.mjs` from the repo's own snapshots; never lowered, don't hand-edit).
- Also `Real Stats update`, which the Real Stats robot (`.github/workflows/archive.yml` + `scripts/archive.mjs`, same `SB_COOKIE`) pushes to `docs/realstats/<season>/`, `docs/realstats/all/` (all-time, built once there are two seasons) and `docs/realstats/index.json`/`owners.json`/`tidbits.json` (facts for the Morning Round-Up) and `booth.json` (the Stats Booth's numbers on SmallBall Tonight, `scripts/booth.mjs`): every SmallBall game from Season 485 on (flagged good match / within 1★ / Pro League / exhibition), for smallball.club/realstats/. The deeper files (`<season>/ranks/`, `<season>/hot/`, `winprob.json`: rankings, streaks, win chance) come from `scripts/real-deep.mjs`, with rules shared with the page in `docs/realstats/deep.mjs`. It must never save skills, mood or fit (Slip's private research). The page's own files there (`index.html`, `app.mjs`, `stats.mjs`) are hand-edited; `stats.mjs` holds the stat formulas both the page and the robot use.
- Also `docs/history/` (🧬 Team History, `scripts/history.mjs`): the Player leaders robot updates `base.json`, `handoffs.json` and `clubs.json` for awake clubs, and the weekly Old SmallBall accounts robot (`owners-old.yml`, commit `Team History update`) does it for every club, keeping its full list on the one-commit branch `owner-snapshots` (don't delete or merge that branch). `handoffs.json` is the only record of past changes of owner: never reset or hand-edit it. `docs/history/find/` is the Check my teams wizard's name search (fingerprints of owner and club names, no names; rebuilt weekly, don't hand-edit; `norm()`/`SAME` in the script and in `docs/history/index.html` must match). Test: `node tools/history-test.mjs`.
- **Firefox Add-ons is automatic.** The Firefox Add-ons robot (`.github/workflows/firefox-addons.yml`, repo secrets `AMO_JWT_ISSUER`/`AMO_JWT_SECRET`) sends each new release to addons.mozilla.org every 3 days by itself (Lithodora set it to 3 days for Mozilla's review pace; don't make it daily again); nothing to do per release. Lithodora owns the Firefox listing. Details: `docs/STORE.md`.
- **Chrome Web Store is automatic too** (once set up). The Chrome Web Store robot (`.github/workflows/chrome-store.yml` + `scripts/cws-publish.mjs`, repo secrets `CWS_CLIENT_ID`/`CWS_CLIENT_SECRET`/`CWS_REFRESH_TOKEN`/`CWS_PUBLISHER_ID`) uploads and submits each new release daily (Slip's call), waiting while one is in review. Until the secrets exist it does nothing and store zips are still handed to Slip. Setup steps: `docs/STORE.md`.
- Edit source folders only. `downloads/` is built by `scripts/build-release.sh` at release time.
- **Phone and iPad editions are built, never hand-edited.** `club-kit/phone/…user.js` and `club-kit/ipad/…user.js` are made from `club-kit/extension/` (kit.js, freeze.js, builder.js, trainer-bridge.js, plus rotate.js on iPad) by `python3 scripts/build-mobile.py`. After any change to those source files, run it and commit the two rebuilt files in the same PR. Optimize per device inside kit.js with `MOBILE` (iPhone/Android: the curated `MOBILE_KEEP` list) and `TABLET` (iPad: everything but `TABLET_OFF`); what extra files each edition carries is in `EDITIONS` in the builder. Computer-only "What's new" entries get `mob: []` (or `mob: [...]` with phone/iPad wording). Test both with `node tools/mobile-load-test.mjs phone club-kit/phone/SmallBall-Club-Kit.user.js ipad club-kit/ipad/SmallBall-Club-Kit-iPad.user.js`.
- If a change conflicts with someone else's merged work, show Slip the conflict and recommend a fix before overwriting anything.
- Bump the tool's version and add a line under **Unreleased** in `RELEASE_NOTES.md`.
- Merging changes to `hold-the-hill/HoldTheHill.gs` or `tournament-script/SmallBallTournament.gs` deploys them live right away; say so in the pull request.

## More than one Claude session at a time
Slip often has two or three sessions working at once, so the repo can change under you.
- **Pull `main` right before you start any change, and again right before you push.** Make the change on top of what's there now.
- **Patch, don't replace.** Never copy a whole file from your own build or an older copy over the one in the repo (`kit.js`, the phone/iPad scripts, `manifest.json`). Apply only your change to the current file, and check the diff is just your piece (lots of deleted lines means you are about to undo someone's work: stop and tell Slip).
- If Slip names a lane for a session ("you own the watch page and chat"), stay in it and leave other areas to the other sessions.

## Style clashes with SmallBall's own page
SmallBall styles plain class names everywhere on its page (`.nm`, `.card`, `.chip`, `.note`…), so a kit element that uses one picks up SmallBall's look (Dec 18: `.nm` turned the nav drop-down lines into empty boxes).
- Give every class the kit adds a name that's yours: `sbx-…`, or a block prefix like `tq-…`. Never a short bare name.
- New menus, panels and pop-ups start with a reset of their own elements (see `#sbx-tmenu`).
- Run `node tools/css-clash-check.mjs` before every kit PR; it must say "No new clashes". It compares the kit against `tools/smallball-classes.json`, which the SmallBall styles robot (`.github/workflows/sb-classes.yml`, `scripts/sb-classes.mjs`) refreshes weekly (commit `SmallBall styles update`; don't hand-edit). `--list --rules` shows what SmallBall does to each name. Known clashes live in `tools/css-clash-baseline.json`. The risky ones are marked "GUARD": `SB_GUARD_CSS` in kit.js (built by `node tools/css-guard.mjs` from SmallBall's own rules) undoes SmallBall's box look for them inside the kit's own boxes. After a `SmallBall styles update` commit, run `node tools/css-guard.mjs --check`; if it says out of date, rebuild it and ship a kit release. To guard a new name, mark it "GUARD" in the baseline and rebuild.
- Kit tests on stand-in pages should carry SmallBall-like page styles (see `tools/my-smallball-test.mjs`).

## One style (Slip OK'd it Dec 21, after the full style audit)
- Titles are Alfa Slab One, reading text is Barlow (Barlow Condensed for small labels). Gold is the main button, one per spot. Green = Play or on, red = LIVE, Watch or a warning, blue = links, grey = off.
- Every website page links `docs/assets/one-style.css` last in its `<head>`. Give a main button the class `one-main` (`.go`, `.send`, `.btn.main` already count), a second choice `one-alt`, Play `one-play`, Watch `one-watch`. A page with its own big title keeps its size with `<html class="one-own-h1">`. CFB Playoff, Collector Cards, the brackets and the two Lore chat pages keep their own look.
- Run `node tools/style-check.mjs` before every kit or website PR; it must say "No new one-offs". It fails on a new kit text size, corner or color, or a new website font (known ones: `tools/style-baseline.json`). Use one that's already there; only run it with `--baseline` when Slip wants a new look.

## The private kit (smallball-private)
- Slip's private kit updates itself from `dist/SmallBall-Private-Club-Kit/` (its `updater.js` reads `files.json` there). A broken file there, or a merge-conflict marker, stops his updates, so check that folder loads in Chrome before every push.
- Same rule as here: pull first, patch on top of what's there, never copy an older build over it.

## Announcements
When Slip asks for an announcement or a post: Discord markdown in a code block, plain words for players, the website link to the tool, no @ tags (he adds those himself), and Discord timestamps (`<t:…:t>`, `<t:…:R>`) for any deadline.

## Chrome AND Firefox (both, always)
The Club Kit extension must work in both Chrome and Firefox. Lithodora maintains the Firefox side.
- Whenever you add or change a feature, make sure it works in both browsers.
- Use only extension features both browsers support (e.g. `chrome.storage`, `alarms`, `notifications`, `runtime`, `tabs.create`, content scripts; Firefox needs 128+ for `"world": "MAIN"`). Nothing Chrome-only such as `offscreen`, `sidePanel`, `tabGroups`, `chrome.debugger`.
- Keep the Firefox settings in `manifest.json`: the `browser_specific_settings.gecko` block, and `background` listing both `service_worker` (Chrome) and `scripts` (Firefox).
- If something can only work in one browser, **tell Slip before you build it.**

## SmallBall Radio belongs to Lithodora
Lithodora is building the radio, so don't edit his files: `club-kit/extension/radio.js` and everything in `club-kit/extension/kokoro/`.
- If Slip wants a radio change, open a GitHub issue for it (title starts with "Radio:", in plain words, with the data it could use) and leave the code to Lithodora.
- If another change really has to touch those files (a bug fix that can't wait, a version bump), tell Slip first and keep it to the smallest possible edit.
- **Everything of Lithodora's that gets merged also goes into Slip's private kit the same day** (smallball-private `dist/` and `dist/SmallBall-Private-Club-Kit/`): `radio.js` copied unchanged; his `kit.js` changes patched in (never copy the public kit.js over the private one); bump the private version and `files.json`. Don't wait for Slip to ask. (`kokoro/` isn't in the private `files.json`, so a change there needs a fresh private zip for Slip.)
- The Multiview radio (`broadcast-kit/tk.js`) is where the Club Kit radio came from. If you change the radio part there, say so to Slip so he can tell Lithodora.

## Two kinds of docs: update the right one
- **Technical** (how the code is laid out and works, how to contribute): `README.md`, `CONTRIBUTING.md`, `RELEASING.md`, each tool's `README.md`, `docs/*.md`.
- **For players** (what each tool does and how to use it, no jargon): the website pages in `docs/`, `RELEASE_NOTES.md`, and the `README.txt` files that ship inside the zips.

## "Make a release"
Follow `RELEASING.md`: release branch → bump/check versions → `bash scripts/build-release.sh` → release notes → website → set `RELEASE_TAG` to `vYYYY.MM.DD` → pull request, merge (it is your own PR) → check it loads in Chrome → the Release workflow tags the merge and publishes the GitHub Release (this session type can't push tags or create releases itself, so don't try) → give Slip a Discord announcement.

## Privacy
- **Owner names: a real full name is only ever saved or shown as the first name; handles stay as typed.** This goes for the raw data files too, not only the pages. Robots use `shown()` / `tidyOwners()` from `scripts/history.mjs`, Tournament Central uses `pubOwn_()`, the bot uses `histName()` (same rule in all three: change them together). If something must tell two owners with the same first name apart, save a fingerprint (`owner_h`, `ok`, `k`), never the name. Run `node tools/owner-names-check.mjs` after adding a file or field that holds owner names (add the new spot to it); `--fix` cuts what it finds.
Slip's own lineup optimizer, rookie evaluation and PL-qual opponent picks are private (smallball-private repo). Never add them here.
