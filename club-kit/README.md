# 🧢 SmallBall Club Kit

A free make-over for play.smallball.com: your clubs, your stars and your records, on every page.
Website with screenshots: **https://slipnsliders.github.io/smallball-tools/club-kit/**

- `extension/` is the browser extension (Chrome, Edge, Brave). `extension/README.txt` has the full feature guide.
- `phone/SmallBall-Club-Kit.user.js` is the phone edition (Safari + Userscripts on iPhone, Firefox + Tampermonkey on Android).
- `ipad/SmallBall-Club-Kit-iPad.user.js` is the iPad edition (Safari + Userscripts).
- The zip, phone and iPad files in `downloads/` are built from these folders by `scripts/build-release.sh`; edit here, not there.
- **Self-updates (1.70.0+):** `extension/updater.js` (pulled into the background by `alerts-bg.js` in Chrome; listed next to it in Firefox) and its toolbar pop-up (`popup.html`/`popup.js`). It reads `downloads/club-kit-update.json`, which only a release changes, and saves changed files into `Downloads/SmallBall-Club-Kit` with the `downloads` permission, then reloads. See `RELEASING.md` for rolling back.

**Download the latest:** [SmallBall-Club-Kit.zip](https://github.com/slipnsliders/smallball-tools/raw/main/downloads/SmallBall-Club-Kit.zip) ·
[phone script](https://github.com/slipnsliders/smallball-tools/raw/main/downloads/SmallBall-Club-Kit.user.js)

`extension/radio.js` is built from the Broadcast Kit's radio booth (`broadcast-kit/tk.js`), so both kits share one radio.
The radio's optional Enhanced voices (Kokoro) live in `extension/kokoro/` (engine frame, worker and vendored kokoro-js / ONNX Runtime Web); `extension/kokoro/README.md` has the design notes. They're Club Kit only for now.

### SmallBall Radio as a network (1.60.0)

`radio.js` runs on every play.smallball.com page, not only the game player. Its pieces:

- **Settings** live in ⚙ Club Kit settings → 📻 SmallBall Radio. `kit.js` draws an empty `<div data-sbx-radio>` in its
  `ss-radio` section and fires `sbx-radio-settings` after each repaint; `radio.js` fills it (`paintSet`). Settings stay
  in `localStorage["tk-radio-v1"]` (shared with the Broadcast Kit); new keys: `mode` (`auto`/`game`/`league`),
  `cats` (category → `false` when switched off), `keep` (Keep station ready), `mute`. "How often they talk" is the
  existing `air` setting. Opening the section never loads the Enhanced model (only the small GPU check).
- **The panel** (`#sbx-radio`) is draggable and independent of SmallCast. Its state is `localStorage["sbx-radio-ui"]`
  `{x, y, open, min, on, beat}`: position (clamped to the window on resize, reset by double-click or in settings),
  open/minimized, and whether the radio was on. After a full page load a radio that was on in the last 30 minutes
  comes back at the first click or key press (`navigator.userActivation`; speech needs a user gesture).
  `localStorage["sbx-radio-tab"]` keeps it to one tab at a time.
- **News** comes from the kit, not new polling: `radio.js` sends `sbx-news-req` and `kit.js` answers `sbx-news` with
  what it already has (recent games and the tournament each belongs to, `/season` standings, tournaments and the
  Hill board from this repo's `docs/`, your clubs, aired-until times, the trainer's skill-gain events). The radio adds
  only the details of up to 3 airing games it reports on (`/games/{id}`, cached in `sessionStorage["sbx-radio-det"]`)
  to estimate the live score the same way the site does, and reads SmallBall's own live bar when it's on the page.
- **No spoilers, no made-up facts:** finals are reported only after the game has aired (`CD_UNTIL`, or
  `finished_at` + 30 min); a story type is skipped when its data is missing. Said stories are remembered for a day
  (`localStorage["sbx-radio-said"]`), standings for movement (`sbx-radio-stand`).
- **Programming** (`prog()`): on a game page in Automatic or Game Day, the game feed runs as before and league news
  only goes out at a half-inning break once the booth is quiet (dropped if the next play comes first, never in the
  9th, after the final, or late in a close game). A break, once started, finishes before the next call. Elsewhere
  a 1 s scheduler airs stories, station IDs and banter on the `CAD` cadence. Big plays clear any queued news.
- **Read-only:** the radio never clicks, types or changes anything on SmallBall's pages. Turned off, its timers
  return at once and it makes no requests.
- **Enhanced voices across pages:** in Chrome, Edge and Brave, the model runs in an offscreen document
  (`extension/kokoro/host.js`, opened by `alerts-bg.js`; the kit's only Chrome-only feature, approved as an optional
  speed-up). It stays loaded for 3 minutes after a page load (15 with Keep station ready). Firefox runs the model in
  each page's engine frame as before. Details: `extension/kokoro/README.md` (Engine lifecycle).

`extension/po3-interceptor.js` and `extension/po3-content.js` are **PlayerOptimizer III by Jon2s**, included with his blessing (his notes: `extension/PlayerOptimizer-III-README.txt`). 🙌
