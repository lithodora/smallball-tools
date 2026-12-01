# 🧢 SmallBall Club Kit

A free make-over for play.smallball.com: your clubs, your stars and your records, on every page.
Website with screenshots: **https://slipnsliders.github.io/smallball-tools/club-kit/**

- `extension/` is the browser extension (Chrome, Edge, Brave). `extension/README.txt` has the full feature guide.
- `phone/SmallBall-Club-Kit.user.js` is the phone edition (Safari + Userscripts on iPhone, Firefox + Tampermonkey on Android).
- `ipad/SmallBall-Club-Kit-iPad.user.js` is the iPad edition (Safari + Userscripts).
- The zip, phone and iPad files in `downloads/` are built from these folders by `scripts/build-release.sh`; edit here, not there.

**Download the latest:** [SmallBall-Club-Kit.zip](https://github.com/slipnsliders/smallball-tools/raw/main/downloads/SmallBall-Club-Kit.zip) ·
[phone script](https://github.com/slipnsliders/smallball-tools/raw/main/downloads/SmallBall-Club-Kit.user.js)

`extension/radio.js` is built from the Broadcast Kit's radio booth (`broadcast-kit/tk.js`), so both kits share one radio.
The radio's optional Enhanced voices (Kokoro) live in `extension/kokoro/` (engine frame, worker and vendored kokoro-js / ONNX Runtime Web); `extension/kokoro/README.md` has the design notes. They're Club Kit only for now.

### SmallBall Audio: the game player's own sound (1.61.0)

SmallBall's player makes every sound live with Web Audio in one engine and one `AudioContext` (no sound files);
its crowd sits on a continuous "bed" of looping pink and brown noise bands, the whoosh players complain about.

- `extension/game-audio.js` runs in the page (MAIN world, `document_start`, `/training*`, top frame only). With
  `localStorage["sbx-audio"].mode !== "custom"` it returns at once and touches nothing. With Custom mix it replaces
  `window.AudioContext` with a subclass (the player looks it up when its sound starts) and wraps
  `AudioNode.prototype.connect/disconnect`:
  - every connection to a context's `destination` goes through a per-context "game" gain (volume and ducking);
  - a looping buffer source created while the context is being built (same task as the constructor), wired straight
    into a `BiquadFilterNode`, whose buffer is coloured noise (lag-1 autocorrelation > 0.3: pink ≈ 0.84,
    brown ≈ 0.98, white ≈ 0) is a crowd-bed layer and gets its own gain in front of its filter. The white-noise
    cheer hiss is left alone. Fewer than 3 layers → the context isn't treated as the game's and stays at 100%.
  - No minified names are used. `close()` drops a context, so the player's rebuild (close + new context) starts
    fresh; nothing is added per game.
  - Audio made by the kit itself (radio.js, the Enhanced voice frame) lives in the content-script world or an
    extension frame, which have their own Web Audio classes, so it never passes through these hooks.
- `extension/audio.js` (isolated world, every page) paints ⚙ settings → 🔊 SmallBall Audio: `kit.js` draws
  `<div data-sbx-audio>` in an `ss-audio` section only when `audio.js` has set `data-sbx-audio-ui` on `<html>`,
  then fires `sbx-audio-settings`. Changes go to the page with `sbx-audio-set` (JSON string detail); the page
  reports back in `<html data-sbx-audio>` + `sbx-audio-status`; `sbx-audio-ask` asks for a meter snapshot (bed and
  hiss gain values as the player sets them, crowd sounds started per second).
- Ducking: `radio.js` sends `sbx-audio-duck` `{on, ms}` when a line actually starts (Standard `onstart`, Enhanced
  `src.start()`) and `{on:false}` when it ends, errors, is cut off (`hush`) or the engine stops. The page lowers the
  game bus to 35% (τ 0.15 s), restores it 350 ms after the last line (τ 0.6 s), and always restores after the
  line's expected length + 1.5 s if no "off" arrives. A muted radio doesn't duck.
- 🔬 **Crowd diagnostics (temporary, for listening tests).** `diagOn` + `diag:{bed,hiss,voices,react,boos,claps,
  whistles,chants,reverb,fx}` (0–100, default 100) in the same settings. Only in Custom mix, only for sounds made
  while it is on.
  - bed: multiplies the Crowd noise level. hiss: the white looping source found at build time gets its own gain.
  - reverb: after build, the hook follows each bed/hiss level gain (through an optional panner) to its crowd bus,
    walks forward ≤ 3 nodes to the links into the gain that feeds the `ConvolverNode`, and reroutes those links
    (normally 2: near and far) through one gain. Dry sound is untouched; organ and effects sends are not crowd.
  - Every buffer source / oscillator made after build is sorted by the **player's own method names on the call
    stack** (`new Error().stack`, Chrome and Firefox formats): `ump|bat|glove|organ|…` → fx; `chant|runBar|sing|
    makeChoir|heyStomp|drumRally|rhythmClaps|ouendan|kick` → chants; `boo`; `chorus` → react; `whistle`;
    `clap|syncClap` → claps; `voice` → voices. First match wins, so a voice inside `chorus` is a reaction and a
    clap inside a chant is a chant. A tagged source gets one gain after it; LFOs (< 20 Hz) are skipped.
    These are class method names the site's minifier keeps today; if a build renames them, sounds count as
    "unrecognised" and stay at 100%. This is why it is a diagnostic and not a setting.
  - Can't be split: groans and reaction cheers are the same `chorus()` sound; claps and drums inside chants;
    the reverb of one kind alone (the send is per bus, after the sounds are mixed).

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
