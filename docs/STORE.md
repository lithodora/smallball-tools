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
- **Host access www.twitch.tv (content script, since 1.137.0):** shows a small bet and game-request panel on the SmallBallSportsNetwork channel page only (`twitch.js`). It reads the stream's public live feed and, when the user taps a bet, types the chat command into Twitch's chat box for them. It reads no Twitch data, sign-ins or other pages.
- **Remote code:** No. **Data collected:** only what a player chooses to send: a logo, a chat message, a 👍 👎 vote (with
  their owner name) or a 📝 Feedback report (what they wrote, a name, screenshots, the page and kit settings). See the privacy page.
- **Data usage boxes (Privacy practices tab):** tick Personally identifiable information, Personal communications, Website content and
  User activity. 🧰 My Club Kit keeps its answers on the device; sending them stays off (`SEND` in `docs/my-kit/my-kit.js`) until these
  boxes are ticked, the Firefox data notice is agreed with Lithodora, and the privacy page's "What it sends" table has a line for it.
- **☁️ Online copy (Club Kit kit code):** sends the player's settings, locked with their own code, only after they turn it on. It's covered by the
  same boxes and has its line on the privacy page. `clOk()` in `kit.js` keeps it out of the Firefox add-on until the Firefox data notice
  (`data_collection_permissions`) is agreed with Lithodora; then drop that check.

### Reviewer test notes
Reviewers need a SmallBall account to see anything (the kit only works on play.smallball.com). SmallBall accounts
are free: sign up at play.smallball.com, then open a club page, the Squad, a game, and the trainer. Don't hand
reviewers Slip's own login.

## Releases from now on
1. Release as usual (`RELEASING.md`): GitHub release, phone/iPad, website.
2. `python3 scripts/build-store.py`, then upload the Chrome zip to the Chrome Web Store and Edge Add-ons
   (same zip). Firefox Add-ons: run the **Firefox Add-ons** workflow (above). Each upload is reviewed, so batch store
   updates instead of one per release.
3. Later: upload automatically from GitHub Actions with each store's API (needs API keys as repo secrets).

## Firefox Add-ons (AMO): sent from GitHub Actions
Firefox only keeps signed add-ons after a restart, so the Firefox kit goes through Firefox Add-ons
(addons.mozilla.org). The **Firefox Add-ons** workflow (`.github/workflows/firefox-addons.yml`) builds the Firefox zip
with `build-store.py`, checks it with Mozilla's `web-ext lint`, and sends it with `web-ext sign`, together with the
source zip reviewers need for the minified Kokoro bundle (`SmallBall-Club-Kit-firefox-source-<ver>.zip`; its
`SOURCE-README.txt` gives the rebuild steps, which reproduce the bundle byte for byte).

**One-time setup (a person, not Claude):**
1. Sign in at https://addons.mozilla.org/developers/ with the Firefox account that will own the listing, and accept
   the developer agreement.
2. https://addons.mozilla.org/developers/addon/api/key/ → **Generate new credentials**.
3. In this repo: Settings → Secrets and variables → Actions → New repository secret: `AMO_JWT_ISSUER` = the
   JWT issuer (`user:…`), `AMO_JWT_SECRET` = the JWT secret. (Adding secrets needs admin access to the repo.)

**Sending a version: automatic.** Every 3 days (the 1st, 4th, 7th … of the month, 3:23 AM Pacific) the workflow takes the Club Kit from the latest release
(`RELEASE_TAG`), asks Firefox Add-ons whether it already has that version (`scripts/amo-has-version.mjs`), and sends it
as listed if not. So nothing needs doing per release, and all the releases in between become one submission. It was daily at first; Lithodora set it to every 3 days
(Dec 12, 2026) because a review can take about 3 days and a newer upload replaces one still waiting. Until the
secrets are set, the scheduled run just notes that and sends nothing. To send right away: Actions → **Firefox Add-ons** →
Run workflow → channel **listed**. The first version (1.130.0) was submitted by hand on the AMO website on
Dec 7, 2026, which created the listing. Every version the workflow sends also carries the listing's name, summary,
description, category and license from `scripts/amo-metadata.json`, so edit the listing text there (edits on the AMO
website get overwritten). Mozilla reviews each listed version (minutes to a few days); Firefox updates everyone after
approval.
Channel **unlisted** only signs a file (the run's Artifacts) for testing; a version number can only be used once on
AMO, so don't sign a version unlisted that should also go listed.

**After the first approval (done Dec 12, 2026, Club Kit 1.154.2):** listing link under Live listings below, "Add to
Firefox" buttons on the Club Kit page and install guides, and the store invite in `storeMove()` (kit.js) for Firefox.

## Live listings
- **Chrome Web Store** (approved Dec 5, 2026; also used by Edge, Brave and Opera):
  https://chromewebstore.google.com/detail/smallball-club-kit/fkhbfckgfhmlakmdmciohkggjiibijee (ID `fkhbfckgfhmlakmdmciohkggjiibijee`)
- **Firefox Add-ons:** https://addons.mozilla.org/firefox/addon/smallball-club-kit/ (ID `smallball-club-kit@slipnsliders`;
  1.130.0 submitted by hand Dec 7, 2026; live Dec 12, 2026). Edge Add-ons: not yet.

## Store updates (Slip)
Batch them: a store update every day or two, plus right away for a real bug fix. Claude builds the zip from the latest
release (`python3 scripts/build-store.py`); Slip uploads it: Developer Dashboard → the item → **Package** → **Upload new
package** → **Submit for review** (update the Privacy practices tab first if a permission changed). Chrome updates
installs by itself a few hours after approval. Once the Chrome Web Store robot below is set up, it does this every day
by itself and the hand upload is only a fallback.

## Chrome Web Store robot (`.github/workflows/chrome-store.yml` + `scripts/cws-publish.mjs`)
Daily at 11:47 UTC (Slip's call, Dec 19, 2026). Builds the Chrome zip from the latest release (`RELEASE_TAG`), asks the
store (API v2 `fetchStatus`) what it has, and only if the store is behind: `upload` then `publish` (submit for review,
publish on approval). It waits while a version is in review or staged (a new upload would restart the review) and
never cancels one. Run it by hand from Actions → Chrome Web Store → Run workflow (mode `check` only reports).
If a permission or host changes, update the Privacy practices tab before that release reaches the store, or review
may reject it.

**One-time setup (Slip, about 15 minutes, on a computer):**
1. https://console.cloud.google.com → new project (e.g. "SmallBall store robot") → APIs & Services → Library →
   **Chrome Web Store API** → Enable.
2. APIs & Services → OAuth consent screen: External, app name anything, add your own Google address as a test user.
   Then **Publish app** (to "In production"; no Google check is needed for your own use), otherwise the sign-in
   expires every 7 days.
3. APIs & Services → Credentials → Create credentials → OAuth client ID → **Web application**; under Authorized
   redirect URIs add `https://developers.google.com/oauthplayground`. Keep the Client ID and Client secret.
4. https://developers.google.com/oauthplayground → ⚙ (top right) → "Use your own OAuth credentials" → paste both.
   In "Input your own scopes" type `https://www.googleapis.com/auth/chromewebstore` → Authorize APIs (sign in with
   the Google account that owns the Club Kit listing) → Exchange authorization code for tokens → copy the
   **Refresh token**.
5. Chrome Web Store Developer Dashboard → Account (Publisher → Settings) → copy the **Publisher ID**.
6. GitHub → smallball-tools → Settings → Secrets and variables → Actions → New repository secret, four times:
   `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET`, `CWS_REFRESH_TOKEN`, `CWS_PUBLISHER_ID`.
7. Actions → Chrome Web Store → Run workflow → mode `check` to test; it says what it would send.
If a run says `invalid_grant`, the refresh token expired or was revoked: redo step 4 and replace `CWS_REFRESH_TOKEN`.

## Moving download-edition players over (Club Kit 1.119.0, `storeMove()` in kit.js)
- **Store edition** writes `localStorage sbx-store-ed` = `{v, at}` on each page (SmallBall's page storage, shared by
  both copies) and imports a hand-over from `localStorage sbx-migrate` into its own `chrome.storage.local` (keys
  `sbxLogos` merged with any logo it already has, `sbxClubs`, `sbxNotes`, `sbxAlertCfg` only where empty; once per
  hand-over, `sbxMigratedAt`), then removes `sbx-migrate`.
- **Download edition**: if `sbx-store-ed` was written in the last 15 minutes, the store copy is installed too: it
  hands over once (`sbxHandedAt`) and shows "You're on the store version · Remove the old copy" (again at the click),
  which asks the background (`alerts-bg.js`, `sbx-uninstall-self`) for `chrome.management.uninstallSelf` with
  Chrome's own confirm box. "Not now" = until the tab closes (two copies double every button). Otherwise an invite
  card ("Add to Chrome ›", Maybe later = 3 days, Don't ask again; `localStorage sbx-store-move`). In Firefox (1.154.2) the
  same pill and card say "Add to Firefox ›" and link to Firefox Add-ons; the store copy has the same add-on ID, so it
  takes the manual copy's place (after a restart if the about:debugging copy is still loaded) and imports the hand-over.
  Never on the trainer or a game, or while the tour is open.
- Every other kit setting lives in SmallBall's page storage, so it carries over without a hand-over.
- The Club Kit page leads with **Add to Chrome** (**Add to Firefox** when opened in Firefox on a computer); the zip is the
  "Manual install (Developer mode)" path, for Slip's own testing and anyone who wants it.
