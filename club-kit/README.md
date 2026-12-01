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

### SmallBall Audio: the game player's own sound (1.75.0)

SmallBall's player makes every sound live with Web Audio in one engine and one `AudioContext` (no sound files).
Its crowd sits on a continuous "bed" of looping pink and brown noise bands, and its murmur, cheers and groans are
white noise through narrow formant filters; together they make the windy whoosh players complain about.

Settings (`localStorage["sbx-audio"]`): `mode` (`original` default | `custom`), `game` and `crowd` (0–100, gain =
pct², defaults 100 and 15), `duck` (true). Players see two sliders: **Game volume** and **Crowd ambience**.

- `extension/game-audio.js` runs in the page (MAIN world, `document_start`, `/training*`, top frame only). With
  `mode !== "custom"` it returns at once and touches nothing. With Custom mix it replaces `window.AudioContext`
  with a subclass (the player looks it up when its sound starts) and wraps `AudioNode.prototype.connect/disconnect`:
  - every connection to a context's `destination` goes through a per-context "game" gain (volume and ducking);
  - **crowd bed** (shape, no names): a looping buffer source created while the context is being built (same task
    as the constructor), wired straight into a `BiquadFilterNode`, whose buffer is coloured noise (lag-1
    autocorrelation > 0.3: pink ≈ 0.84, brown ≈ 0.98, white ≈ 0) gets its own gain in front of its filter.
    Fewer than 3 layers → the context isn't the game's and everything stays at 100% (fail-safe).
  - **murmur and reactions**: every buffer source / oscillator made after build is sorted by the **player's own
    sound-method names on the call stack** (`new Error().stack`, Chrome and Firefox formats). `voice` → murmur,
    `chorus` → reaction cheers and groans; these two get one gain after the source at the Crowd ambience level.
    First match wins (`ump|bat|glove|organ|…` → effects, `chant|sing|makeChoir|heyStomp|drumRally|kick|…` →
    chants, `boo`, `whistle`, `clap|syncClap`), so a voice inside a chant or a boo is left alone. These are class
    method names the site's minifier keeps today; if a build renames them, those sounds stay at 100% and the bed
    is still controlled.
  - The cheer hiss (white looping source found at build), chants, claps, whistles, boos, effects, umpire, organ
    and the reverb are not changed by the player settings.
  - **Start with the page**: the player only calls its engine's `start()` from one function it registers on
    `window` for both `pointerdown` and `keydown` (capture). Until that function is seen (or 2 minutes pass) the
    hook watches `window.addEventListener` through an own property, then deletes it. If the browser already
    allows sound (`navigator.getAutoplayPolicy("audiocontext") === "allowed"` in Firefox, sticky user activation,
    or a probe `AudioContext` that starts `running` in Chrome) and the tab is visible, it calls that function
    once; otherwise nothing changes and the first click starts the sound, as before. Status `auto`:
    `started` | `waiting-for-click`. Before this, on a page you only watch, the Radio's button was often the
    first click, so the game seemed to wait for the Radio. Original mode adds nothing, so it keeps SmallBall's
    first-click start.
  - `close()` drops a context, so the player's rebuild (close + new context) starts fresh; nothing is added per game.
  - Audio made by the kit itself (radio.js, the Enhanced voice frame) lives in the content-script world or an
    extension frame, which have their own Web Audio classes, so it never passes through these hooks.
- `extension/audio.js` (isolated world, every page) paints ⚙ settings → 🔊 SmallBall Audio: `kit.js` draws
  `<div data-sbx-audio>` in an `ss-audio` section only when `audio.js` has set `data-sbx-audio-ui` on `<html>`,
  then fires `sbx-audio-settings`. Changes go to the page with `sbx-audio-set` (JSON string detail); the page
  reports back in `<html data-sbx-audio>` + `sbx-audio-status`; `sbx-audio-ask` asks for a meter snapshot.
- Ducking: `radio.js` sends `sbx-audio-duck` `{on, ms}` when a line actually starts (Standard `onstart`, Enhanced
  `src.start()`) and `{on:false}` when it ends, errors, is cut off (`hush`), the engine stops, or the Radio is
  muted mid-line. The page lowers the game bus to 35% (τ 0.15 s), restores it 350 ms after the last line
  (τ 0.6 s), and always restores after the line's expected length + 1.5 s if no "off" arrives. A muted radio
  doesn't duck. The Radio never touches the player's mute or its sound start.
- 🔬 **Crowd diagnostics (developers only).** `localStorage["sbx-audio-dev"] = "1"` on play.smallball.com shows a
  panel under Custom mix with a level and Solo per kind (`diagOn` + `diag:{bed,hiss,voices,react,boos,claps,
  whistles,chants,reverb,fx}`, default 100) and a crowd meter. Without that switch both the panel and any saved
  `diag` levels are ignored. The crowd reverb level reroutes the near and far crowd buses' sends into the gain
  that feeds the `ConvolverNode` (found by graph shape) through one gain. Can't be split: groans vs. reaction
  cheers (one `chorus()` sound), claps and drums inside chants, the reverb of one kind alone.
- Tests: `node tools/game-audio-test.mjs` (Chrome + the stand-in player `tools/game-audio-fixture.html`): 53
  checks, including the four game sound on/muted × Radio on/off combinations.

### SmallBall Radio as a network (1.60.0)

`radio.js` runs on every play.smallball.com page, not only the game player. Its pieces:

- **Settings** live in ⚙ Club Kit settings → 📻 SmallBall Radio. `kit.js` draws an empty `<div data-sbx-radio>` in its
  `ss-radio` section and fires `sbx-radio-settings` after each repaint; `radio.js` fills it (`paintSet`). Settings stay
  in `localStorage["tk-radio-v1"]` (shared with the Broadcast Kit); new keys: `mode` (`auto`/`game`/`league`),
  `cats` (category → `false` when switched off), `keep` (Keep station ready), `mute`. "How often they talk" is the
  existing `air` setting. Opening the section never loads the Enhanced model (only the small hardware check).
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
