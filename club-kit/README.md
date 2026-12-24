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

### 📋 Trainer’s Assistant ClipBoard (1.153.0, Phase 2 in 1.285.0)

`extension/clipboard-core.js` (the planning rules, `window.SBXCB`) and `extension/clipboard-help.js` (the in-window
guide, `window.SBXCB_HELP`; `node scripts/build-clipboard-help.mjs` copies it into `docs/club-kit/clipboard.html`),
both loaded before `kit.js` here and in both mobile editions, plus the "📋 Trainer’s Assistant ClipBoard" section of `kit.js`. It replaced the 🗓 TP Plan Wizard, the DT
TP-plan table and the full-page planner, and imports their saved data once (left in place). The window is a
Shadow DOM modelled on the native DT ClipBoard sheet (one man at a time), so page styles can't reach it. Storage
(`sbx-clipboard` v2, `sbx-cb-roles`, `sbx-cb-presets`, `sbx-cb-look`…), roles, presets, looks, the one plan resolver, the hand-off to the trainer, the DT read-back and how another tool reads the plan:
[`docs/CLIPBOARD.md`](../docs/CLIPBOARD.md). Tests: `node tools/clipboard-test.mjs`, `node tools/clipboard-ui-test.mjs`, `node tools/clipboard-phase2-test.mjs`, `node tools/clipboard-look-test.mjs`.

### SmallBall SFX pack (1.120.0)

Opt-in (`localStorage["sbx-audio"].sfx`, default false) replacement sounds for the game player: a wood bat, a
leather mitt (50/50 with the game's), a ballpark organ, and a recorded crowd from `extension/sfx/` (17 MP3s,
about 3.2 MB, from freesound.org: CC0 and CC BY 4.0, credits in `extension/sfx/CREDITS.md`, design and file
naming in `extension/sfx/README.md`).

- `extension/game-sfx.js` (MAIN world, `document_start`, `/training*`, top frame) returns at once unless the
  setting was on as the page loaded. It catches the player's private engine with a one-time
  `Object.prototype.white` setter (the engine's `build()` assigns `this.white`), removes the setter, and wraps
  methods on that instance only: `bat`, `glove`, `organNote` (own recipes), `voice`/`clap`/`chorus` (silent while
  the recordings play), `react`/`newBatter`/`anticipate`/`boo` (read `S.cheer`/`S.groan`/`S.boo`/`S.anticOn`
  before and after, and play the matching clip), `rhythmClaps` (the recorded clap-along). The game's beds and
  cheer hiss get a fader each (closed while the recordings play). Any error falls back to the game's own method.
  Turning the setting off works live; on needs a reload. The recordings go through one gain into `near` that
  follows 🌬️ Crowd ambience in Custom mix. After the first catch the engine's own `white` becomes an accessor,
  so a rebuild (close + new context + `build()`) sets everything up again on the new graph.
- A page script can't read extension files, so `extension/audio.js` fetches `sfx/*.mp3` (listed in
  `web_accessible_resources`) and hands the bytes over with `window.postMessage({ sbxSfxPack: 1, files })`;
  `game-sfx.js` asks again with `sbx-sfx-ask` if it missed them, and reports in `<html data-sbx-sfx>` +
  `sbx-sfx-status`.
- Test: `node tools/game-sfx-test.mjs` (stand-in engine with the player's method names; 27 checks).

### SmallBall Audio: the game player's own sound (1.76.0)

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

### SmallBall Radio: the dialogue library and whole conversations (1.103.0)

- **Words vs engine.** Every scripted line is in `extension/radio/dialogue/*.js`, registered through
  `extension/radio/lib.js` (`SBXR.add` pools, `SBXR.conv` conversations, `SBXR.set` structured blocks). The manifest
  loads `radio/lib.js`, the dialogue files, then `radio.js` into the same content-script world. The format, fields
  (`who`, `needs`, `humor`, `topic`, `w`, `tier`, `resp`) and rules are in `docs/radio-dialogue.md`. Lore, stories,
  trivia, Synthia, the ballparks and the network's reactions moved word for word (fingerprints in the test).
- **Ids and memory.** Each line and conversation has a stable id (category + fingerprint). `sbx-radio-hist-v1` in
  localStorage keeps `{id: [last heard, times]}` (3,000 ids, 30 days, merged across tabs on save). `choose()` picks
  from the least recently heard 40%, weighted (×2 when a line's `needs` fit); comedy can't repeat within 6 hours.
- **The moment on screen** (`gx()` + `NEEDS`): runners from `#diamond`, the last pitch / ball in play from
  `#outcome` / `#outcome-detail`, count, outs, score, inning and speeds from the scoreboard, handedness from the
  `/games/{id}` rosters `follow()` already fetched (`cards[].leftHanded`), park dimensions by name. No new requests.
- **Conversations** (`talk()`): an exchange is one object (`C`) whose lines are queued together and marked
  `conv`/`ci`. `delivered()` (a line actually finished) and `undelivered()` (skipped: stale, cut, crowded, late,
  engine, warming) drive it: a reply plays only after the line before it was heard (`pump()` checks), anything that
  breaks the chain (a skip, or other talk getting in between unless it's a live call) drops the rest
  (`convKill`). Optional talk (pri < 2) with Enhanced voices waits in `HELD` until every line is saved or made, then
  goes straight through, or is dropped when its moment passes; calls that matter (pri ≥ 2) go at once as before.
  Guests' answers, roasts, acknowledgments, network reports and reactions, breaks, the cage, Synthia, trivia and
  stories all go through it.
- **Comedy clock.** `BOOTH`: one routine (banter, comedy, guest aside, network banter) at a time, then 45/70/90 s
  (±15%, by How often they talk) and at least one piece of baseball before the next; one-liners wait 12 s after a
  quip and 15 s after a routine. Booth humor (`R.humor`: classic | comedy) picks the pools; Comedy replaces some of
  the Classic talk instead of adding to it.
- **Play log parsing:** `parsePlay()` now reads `Name homers (N runs)`, `E — Name throws it away|pulled off the bag`,
  `Name picked off 2` and "the run does not count", which the old parser missed.
- **Developer trace:** with localStorage `sbx-radio-dev` = `1`, every heard / skipped line is a `sbx-radio-test-out`
  event (JSON) on the page. `tools/radio-booth-test.mjs` uses it to check conversation integrity.
- **Enhanced:** tiered pre-recording, Commentary storage levels, the warm start, start-up phase timings and the
  storage format are in `extension/kokoro/README.md`.
- Tests: `node tools/radio-dialogue-test.mjs` (the library, no browser) and
  `node tools/radio-booth-test.mjs --humor classic|comedy` (a scripted game in Chrome).

### SmallBall Radio: the booth as a broadcast (1.76.0)

All in `radio.js`. What was there, what was wrong, and what changed:

- **Why Mack had ~90% of the air.** Everything game-side is Mack's: every pitch (`pitches: "all"` is the
  default), batter intros, play results, score lines, "due up", inning updates and the filler's numbers. Dewey
  only had quips (`quipOdds()` 0.36 in the default Play-by-play style) and every quip was a joke, never
  information. Guests got ~14% of plays after they walked in. Dewey's lines were pri 1 with a 5 s shelf life, so
  in a busy queue they expired behind pitch calls, and a big play's `cut` cleared them.
- **The scorebook** (`book()`, `track()`, `trackScore()`): per game, built only from the play log and the
  scoreboard, including the backlog the log already showed when the radio attached (`bookBacklog`), and kept
  even while the radio is off. Hits, walks and strikeouts by batter (the log names him); outs only by side (on a
  fielded out the log names the fielder, so no "oh for three"); per pitching side strikeouts, walks, hits and
  batters retired in a row; per half hits, walks, batters aboard in a row and hits in a row; lead, lead changes
  and the deepest deficit. `full` is true only if the log went back to the top of the first: whole-game totals
  (strikeout milestones, "out-hit them", "lead change number three") are quoted only then. Starting pitchers'
  names come from the opening banner (SmallBall has no bullpen).
- **Analysis notes** (`batterNote`, `pitchNote`, `rallyNote`, `leadNoteText`, `halfNote`, and the filler's
  numbers): each note has Dewey's wording and, where it suits them, Chet's (as a quiz), Brock's (as a jock) and
  Gary's (stating the obvious, but with the real number). A note is said once (`topics`), and it **replaces** the
  quip or Mack's add-on it would have sat next to, so the booth doesn't talk more often.
- **Who says it** (`pickAnalyst`): a weighted pick among the analysts on (Dewey always, the guest once he's in):
  role fit × time since that voice last spoke × (1.1 − its share of the last two minutes)², and a voice that just
  spoke twice running is unlikely to go a third time. Airtime is logged as lines actually play (`onAir`). Not a rota.
- **Exchanges**: at the end of a half Mack sometimes hands over ("Dewey, what are you seeing?") and now and then
  says thanks after (`HANDOFF`, `ACK`; fixed lines, so they're pre-recorded for Enhanced voices).
- **Timing** (`gapFor` in `pump`): 160 ms when the same voice goes on, 350–650 ms when the mic changes hands,
  and 1.6–2.2 s after a big call (homer, triple, two or more runs, double play) so the crowd carries the moment.
  Live calls (`live`: pitch calls, the crack of the bat; or any Mack line of priority 2+) never wait for a beat
  and go ahead of waiting analysis in the queue. Shelf lives, priorities and `cut` are unchanged.
- **Stadium**: a big call sends `{to: 0.6}` with its duck, so the game drops to 60% instead of 35% and the roar
  stays under Mack; the beat after it lets the game come back up before anyone analyses the play.
- **No repeats**: a score Mack gave in the last 20 s isn't added again to the end-of-half line.
- **Broadcast sound** (`<bc>` block, Enhanced voices only, on by default as `R.bcast`): each clip is levelled to
  −21 dBFS speech (a K-weighting-style measure over 30 ms blocks, pauses ignored; ±12 dB at most), then one shared
  chain: 85 Hz 4th-order high-pass, −2.5 dB at 300 Hz, +3 dB at 3 kHz, +1.5 dB shelf from 8 kHz, a 3:1
  compressor from −24 dB, then a −3 dB limiter and the Radio volume. It runs as a clip plays, so saved clips and
  their keys are untouched. ⚙ shows *Compare on the last line* (that clip as made, then processed). Standard
  voices are the browser's speech and can't be processed. On existing Kokoro recordings the level spread between
  lines went from 2.2 dB to 1.5 dB (and 4.3 to 1.0 dB on another set), peaks stay below −6 dBFS, and the
  processed level is about 2 dB above the raw average, so the volume slider feels the same.
- Tests: `node tools/radio-booth-test.mjs [extension] [--seed 7] [--innings 4] [--pace 4500] [--style pbp|show]`
  plays a seeded stand-in game (`tools/radio-booth-fixture.html`) with the kit loaded, and reports who talked
  and for how long, how fast Mack called each play, repeats and page errors.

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
- **📌 Keep the radio in this tab** (1.361.0): `localStorage["sbx-radio-pin"]` = `{tab, page, at, gone}`. `tab` lives in
  `sessionStorage["sbx-radio-pintab"]`, so the pin follows the tab from page to page; `page` is one page load, and `gone`
  is set on `pagehide`, so a duplicated tab doesn't inherit it. A pinned tab ignores the "moved" message; other tabs
  don't resume, and offer "Play it here instead". It's refreshed every 10 s and lapses 20 s after the tab closes
  (90 s after a crash), or as soon as the radio is turned off there.
- **🔥 Fans' hot takes** (1.361.0): `GET smallball-bot…/hottakes` (approved takes only), at most every 10 minutes and only
  while the radio is on (cached in `sbx-radio-takes`). One every 20/25/30 minutes by How often they talk, between the
  network's stories or in place of a trip around the league at a half-inning break, never on Game Day; the same take not
  again within 24 hours (`take:<id>` and `topic:hottake` in `sbx-radio-hist-v1`).
- Test for both, the folded bar and the Enhanced hardware check: `node tools/radio-requests-test.mjs [--only pin]`.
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
