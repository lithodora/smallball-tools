# Club Kit in the browser stores (Chrome Web Store, Edge Add-ons, Firefox Add-ons)

## Why
The download edition updates itself (`club-kit/extension/updater.js`): every few hours it fetches the released
`.js` files from GitHub and saves them into `Downloads/SmallBall-Club-Kit` with the browser's downloads, with the
download bubble turned off. On Windows that is exactly what a script "dropper" does, and Windows Defender started
removing `updater.js` and `radio.js` as a trojan (Dec 4, 2026). Removing one breaks the kit (Chrome won't load an
extension with a missing content script), and the updater then saves the file again, so Defender flags it again.

Store installs are signed by the store, live in the browser's own profile (not Downloads), and are updated by the
browser. No Developer mode, no self-updater.

## Building the store zips
```
python3 scripts/build-store.py
```
Makes `dist-store/SmallBall-Club-Kit-chrome-<ver>.zip` (Chrome Web Store **and** Edge Add-ons: same zip) and
`dist-store/SmallBall-Club-Kit-firefox-<ver>.zip` (Firefox Add-ons). `dist-store/` is git-ignored; the zips go
to the stores, not into the repo. The source folder isn't touched. The store edition is the same code minus:

| Left out | Why |
|---|---|
| `updater.js` and the `importScripts("updater.js")` line in `alerts-bg.js` | stores update the kit; store rules forbid self-updating code |
| `downloads`, `downloads.ui` permissions | only the updater used them |
| Chrome zip: `background.scripts`, `browser_specific_settings` | Firefox-only keys |
| Firefox zip: `background.service_worker`, `minimum_chrome_version`, `offscreen` | Chrome-only keys (`alerts-bg.js` checks `chrome.offscreen` first) |

`popup.js` and `kit.js` (`updBanner`) notice the missing `downloads` permission: the toolbar pop-up just says the
browser keeps it up to date, and the "new version is out" banner stays off (GitHub releases go out before store
review, so the banner would nag store users about a version they can't get yet).

## Remote code check (all stores reject code loaded from the internet)
- Everything the kit runs ships in the zip. `kokoro/worker.js` imports `./vendor/kokoro.bundle.js` and sets
  `env.wasmPaths` to the bundled folder, so the bundle's built-in cdn.jsdelivr.net fallback is never used.
- Data fetched at run time (allowed): SmallBall pages, the website's JSON/images on GitHub, the Kokoro voice model
  weights from huggingface.co (data, run locally), shared logos from the bot.
- `kokoro.bundle.js` is minified third-party code (kokoro-js + onnxruntime-web, licenses and `SOURCES.txt` in
  `kokoro/vendor/`). Firefox Add-ons asks for the source of minified code: point the reviewer to SOURCES.txt and
  the upstream packages/versions there.

## Store listing (paste-ready)
**Name:** SmallBall Club Kit (or "Club Kit for SmallBall Baseball" if the store objects to the SmallBall name)
**Summary (132 chars max):** Fan-made add-on for play.smallball.com: club dashboard, stats, lineup and trainer tools, SmallBall Radio and more.
**Description:**
> Unofficial, fan-made add-on for SmallBall Baseball (play.smallball.com). Not affiliated with or endorsed by SmallBall.
>
> • Club dashboard, quick club tabs and star tracking
> • Squad stats, Player of the game, box score tools and Team trends
> • Lineup Builder (fills SmallBall's form; you press Save)
> • Trainer helpers such as Don't Chase Balls and Fit to my screen, all off until you turn them on
> • SmallBall Radio: Mack and Dewey call your games and practice
> • Hold the Hill and SmallBall Tournament Central cards
> • Stadium skins and club logos
>
> It never plays games, buys anything or saves anything for you. Settings stay in your browser.
> Website: https://slipnsliders.github.io/smallball-tools/club-kit/
**Category:** Fun (Chrome) / Entertainment (Edge) / Games & Entertainment (Firefox)
**Privacy policy URL:** https://slipnsliders.github.io/smallball-tools/privacy/
**Icon:** `club-kit/extension/icons/icon-128.png`. **Screenshots:** 1280×800, from `docs/club-kit/img/`.

### Permission justifications (Chrome "Privacy practices" tab)
- **storage:** saves the player's own settings, picked clubs and logos in the browser.
- **notifications, alarms:** optional alerts when it's a player's turn on Hold the Hill or a tournament game opens.
- **offscreen (Chrome only):** keeps SmallBall Radio's voice model loaded between page loads so it doesn't reload every page.
- **Host access play.smallball.com (content scripts):** the kit adds its tools to SmallBall's own pages.
- **Host access raw.githubusercontent.com:** reads the public Hold the Hill board for alerts.
- **Remote code:** No. **Data collected:** none (the only things sent are a logo the player chooses to share and
  chat messages the player sends; see the privacy page).

### Reviewer test notes
Reviewers need a SmallBall account to see anything (the kit only works on play.smallball.com). SmallBall accounts
are free: sign up at play.smallball.com, then open a club page, the Squad, a game, and the trainer. Don't hand
reviewers Slip's own login.

## Releases from now on
1. Release as usual (`RELEASING.md`): GitHub release, phone/iPad, website.
2. `python3 scripts/build-store.py`, then upload the Chrome zip to the Chrome Web Store and Edge Add-ons
   (same zip) and the Firefox zip to Firefox Add-ons (Lithodora). Each upload is reviewed, so batch store
   updates (for example once a day) instead of one per release.
3. Later: upload automatically from GitHub Actions with each store's API (needs API keys as repo secrets).

## Moving download-edition players over
Once the store pages are live, the download edition's pop-up and banner should point players to the store page
and tell them to remove the Developer-mode copy (two copies would double every button).
