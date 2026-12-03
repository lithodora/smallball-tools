# SmallBall Radio: dialogue, personality and performance overhaul (Club Kit 1.103.0)

Report for review. Measured numbers say how they were measured; anything not measured is marked **estimate**.
Test machine: the cloud container (Linux VM, 4 vCPU, headless Chromium 158, **no GPU, no speech voices, no access to
play.smallball.com or Hugging Face**). Booth tests therefore run captions-only (same queue and timing rules) on the
scripted stand-in game, and Enhanced (Kokoro) inference could not be run here at all.

## 1. Dialogue separated from the engine

- `radio/lib.js` (registry) + 14 files in `radio/dialogue/` hold every scripted line; `radio.js` holds none
  (the old `L_PBP`, `L_COL`, `NEEDLE`, `GUESTS`, `NET_BANTER`, `HANDOFF`, `ACK`, trivia/stretch/test constants are gone).
- The manifest loads `radio/lib.js`, every dialogue file, then `radio.js` (same isolated world). `build-release.sh`
  zips the whole extension folder, so the new folder ships and the updater's file list picks it up.
- Contributor guide: `docs/radio-dialogue.md`. Check: `node tools/radio-dialogue-test.mjs`.
- **Slip's lore (102), the stories (14), the trivia (24), Synthia Small, the ballparks and the network's reactions
  are word for word** (SHA-256 of each block before and after is identical; the test keeps the fingerprints).
- Removed on purpose: a few old play-by-play lines that claimed things the game never shows (where a ball went,
  "off the wall"); everything else from the old constants is in the library.

## 2. Conversation integrity

- Every exchange is one conversation with stable ids. A line counts as heard only when it actually finished
  (speech end, Enhanced clip end, or captions time); skipped lines (stale, crowded out, cut by a big play, too late
  for Enhanced, engine stopped, warming up) are recorded with the reason.
- A reply plays only straight after the line it answers was heard (a live pitch call may come between); any skip or
  interruption drops the rest. Guests' answers and roasts, acknowledgments, notes, network reports and reactions,
  league breaks, the cage, Synthia, trivia, stories, the ballpark remark at the opening: all go through it.
- Reactions to a play (Dewey's quip, Mack's needle, a guest line, a comedy bit about it) only play if Mack's call of
  that play was heard. (In The show, where Mack sometimes leaves a play to the picture, there's no call to wait for.)
- Enhanced voices: an optional conversation waits until every line is saved or made (the engine makes those lines
  right after what's on the air), then plays straight through, or is dropped when its moment passes. Calls that
  matter (priority 2+) never wait; if one can't be made in time it goes out on the Standard voice as before.
- Booth test result (all runs below): **conversation integrity: every reply followed the line it answers**, 0 problems.
  "Gary, they pay you for this" without Gary can no longer happen: a roast is part of the guest's conversation.

## 3. Library size and repetition

| Kind | Before | After |
|---|---|---|
| Singles / doubles / triples / home runs | 4 / 4 / 3 / 3 | 20 / 20 / 15 / 25 |
| Strikeouts / called / walks / HBP | 3 / 3 / 3 / 1 | 25 / 15 / 15 / 10 |
| Ground / fly / pop / line outs | 3 / 3 / 2 / 3 | 20 / 20 / 15 / 15 |
| Double plays / errors | 2 / 2 | 15 / 15 |
| Batter intros, inning transitions, score lines | a few templates in code | 25, 25, 21 |
| General banter (conversations + quiet lines) | 8 + 20 | 35 + 36 (+ 6 Mack punchlines) |
| Network banter | 7 | 44 |
| Acknowledgments / short answers by intent | 5 | 35 acks (+ disbelief, confusion, exasperation: 58 in all) |
| Comedy (Comedy humor only) | – | 45 routines, 28 situational bits, 42 observations |
| Analysis (real baseball, situation-gated) | – | 40 Dewey reads, 7 Mack, 24 short serious exchanges |
| Guests | 39 lines, 11 roasts | 63 lines + 19 real-knowledge lines, 14 roasts |

In all: 797 lines in 111 pools and 182 conversations, plus the verbatim blocks. (HBP: SmallBall's player doesn't
seem to produce hit-by-pitch; the lines exist for completeness and only play if the log ever says so.)

Repetition: every line has an id; `sbx-radio-hist-v1` remembers when each was heard (30 days, 3,000 ids, across pages
and tabs). Selection takes the least recently heard 40%, weighted (×2 when its situation fits); comedy rests 6 hours
(never twice in a game); topics rest 15 minutes; silence is allowed when nothing fits.

## 4–7. Knowledge, personalities, Booth humor, situational comedy

- The moment on screen comes from what the player shows: runners (`#diamond`), the last pitch or ball in play
  (`#outcome`, `#outcome-detail`: "Pulled it · 312 ft", "in the dirt", "taken"), count, outs, score, inning, speeds,
  park dimensions, and handedness from the `/games/{id}` rosters the radio already fetched. **No new requests.**
- Real-world baseball is worded as such; SmallBall-specific claims are limited to what was checked in the player
  (one pitcher a game, the ×0.98 / ×1.025 platoon factor, pull side, each park's fences).
- Play log parser fixed for `homers (N runs)`, `E — … throws it away / pulled off the bag`, `picked off`,
  "the run does not count" (all missed before).
- Personalities: Mack the straight man, Dewey knowledgeable and absurd, Gary obvious, Brock about himself but
  occasionally useful, Chet's quiz with real knowledge; Synthia unchanged. Guest switches are respected.
- **Booth humor: Classic (default) | Comedy.** All of the brief's example dialogues are in `comedy.js`. Comedy
  replaces some Classic talk instead of adding to it; situational bits only fire on the real event; one routine at a
  time with a 45–90 s booth cooldown (guests included) and at least one piece of baseball in between; short answers
  are exempt; a routine already queued blocks the next one.

## 8–10. Enhanced voices: startup, preparation, storage

| | Before | After |
|---|---|---|
| Going on the air after setup | waits for the engine (~1 min on an RTX 4070 SUPER, measured earlier) | **at once**: saved clips play from storage while the model loads; calls go Standard until ready |
| Warm-up lines per start (GPU) | 1 compile + 1 per voice (garble check) + 1 speed | 1 compile + 1 (voices already checked on this GPU/browser are remembered); voice files fetched in parallel. **Estimate:** saves ~5 short generations per start with the default cast |
| Phase timing | total only | each phase (`probe`, `lib`, `load`, `voices`, `compile`, `check`, `threads`) shown in diagnostics |
| Setup until usable | all 648 lines (48 min of speech) | tier 0: 77 lines (3 min of speech). **Estimate:** ~20 s of generation at RTF 0.1 (GPU) vs ~5 min before; ~2.5 min at RTF 0.85 (CPU) vs ~40 min |
| Preparing while the radio plays | only with the booth quiet | also while talking, on a computer at RTF < 0.5, short lines only, never ahead of anything queued |
| Order | fixed list | on air → queued → held conversations → storage level by tier |

Commentary storage (default cast, all guests; **estimates** from 0.8 s + 68 ms/character at the measured Opus rate):

| Level | Lines | Speech | Opus | Deflated 16-bit fallback |
|---|---|---|---|---|
| Standard (tiers 0–1) | 944 | 48 min | ~11 MB | ~102 MB |
| Expanded (0–2), new setups | 1,854 | 115 min | ~25 MB | ~244 MB |
| Extensive (0–3), setups before 1.103 | 2,147 | 146 min | ~32 MB | ~250 MB (capped) |
| Complete (+ guests off, lore in both voices) | 2,249 | 162 min | ~36 MB | ~250 MB (capped) |

The setting never limits what's said. The engine pins the level's clips most-needed first up to its budget, keeps
anything over it as ordinary (temporary) clips, un-pins on a smaller level (reclaimed first), re-pins on reselect
(clips still there are reused), and on a quota error frees half the temporary clips and retries once, then says so
in the settings. The settings show each level's estimate, the space used (voice model vs commentary, kept for good
vs temporary) and the required explanation text. Clear Enhanced downloads is unchanged.
Verified in Chromium against the real engine code: pin ranking and budget, over-budget clips kept as temporary,
Opus round trip, deflated 16-bit round trip (max error one 16-bit step), usage, clear.

## 11. Audio storage format (measured)

Six Kokoro FP32 lines (34 s), per second of speech: Float32 94 KB; 16-bit PCM 47 KB (0.3 ms encode / 0.1 ms
decode); **16-bit + deflate 35 KB, lossless** (2.7 / 0.7 ms); **Opus 32 kbps 3.6 KB** (14 / 6 ms); Opus 24 kbps
2.7 KB; Opus 48 kbps 5.4 KB. Decision: keep Opus 32 kbps; store the fallback (no Opus encoder, e.g. Firefox before
130) deflated (26% smaller, lossless). FP32 model unchanged; EQ, compression, levelling and ducking run at playback,
so they're identical for every format. Details: `kokoro/README.md`.

## 12. Tests

| Test | Result |
|---|---|
| `tools/radio-dialogue-test.mjs` (new) | all checks pass (loads, verbatim, needs, speakers, ids, target sizes, manifest order) |
| `tools/chrome-load-test.mjs club-kit/extension` | 1.103.0 loads, no errors or warnings, no page errors |
| `tools/mobile-load-test.mjs` phone + iPad (rebuilt) | no errors on any page |
| Clip storage harness (engine.js in Chromium) | pass (see above) |
| `tools/radio-trainer-test.mjs` | 8 of 9; the one miss ("a man stepping into the cage") fails on the old code too in this container (timing) |
| `tools/radio-booth-test.mjs` | below |

Booth test, captions-only, 4 innings, a pitch every 4.5 s (same seed = same game; the fixture now uses the
player's real wording, `#diamond`, `#outcome` and rosters, and the "before" code ran on the same fixture):

| Run | Lines | Talk / game | Mack / Dewey / guest airtime | Plays called ≤ 8 s (median) | Same words twice | Integrity |
|---|---|---|---|---|---|---|
| Play-by-play, seed 11, **before** | 182 | 9.7 / 11.1 min | 56% / 33% / 11% | 29 of 29 (1.83 s) | 11 | not checked |
| Play-by-play, seed 11, after, Comedy | 169 | 10.2 / 11.1 min | 48% / 44% / 8% | 29 of 29 (**1.06 s**) | 5 | ✓ 0 problems |
| The show, seed 7, **before** | 191 | 10.5 / 12.0 min | 47% / 44% / 9% | 33 of 35 (1.84 s) | 21 | not checked |
| The show, seed 7, after, Classic | 183 | 11.0 / 12.0 min | 43% / 49% / 8% | 29 of 35 (3.49 s) | 14 | ✓ 0 problems |
| The show, seed 7, after, Comedy | 178 | 11.0 / 12.0 min | 37% / 54% / 9% | 30 of 35 (2.93 s) | 8 | ✓ 0 problems |

Notes: in The show, Mack leaves some strikeouts and routine outs to the picture by design (unchanged rule); the
plays "missed" were those, so the count varies with the random draw. Comedy and Classic talked the same 11.0
minutes in the same game. Gaps between routines (banter, comedy, guest bits) in the final runs: 47–92 s (Comedy),
54–97 s (Classic); an earlier run found two bits lined up 6 s apart, fixed by counting a routine already queued.
**Watch item:** in The show, Mack's call now comes a median 2.9–3.5 s after the log (1.8 s before), because Dewey
has more of the air (his lines are longer and a call waits for the current line to finish). In Play-by-play it got
faster (1.06 s vs 1.83 s). If it feels late on a real computer, the fix is to shorten the show's quiet-moment talk.

Not tested here (no hardware/network): Enhanced inference and real start-up times, Firefox, real speech voices,
the live site. Suggested checks on a real computer: turn the radio on after setup (should go on air at once), open
diagnostics after a start (phase timings), switch Commentary storage and watch the usage line, try Comedy for a game.

## 13. Scope kept

No new TTS engine, voice blending, emotional synthesis, external services, umpire or crowd changes, extra SmallBall
requests, new hardware requirements, or lore changes. Chrome and Firefox: only APIs both support (Firefox 128+;
CompressionStream 113+, WebCodecs Opus 130+ with the fallback below that).
