# 🎺 SmallBall SFX pack

Turned on in ⚙ Club Kit settings → 🔊 SmallBall Audio → **SmallBall SFX pack** (off by default; takes effect
on the next game page load; turning it off works at once). Computer editions only (Chrome, Edge, Brave and
Firefox 128+). The code is `../game-sfx.js` (page side) and `../audio.js` (the setting, and reading these files).

## What it changes

| Sound | With the pack |
|---|---|
| Bat | A wooden bat made live: a short noise click, three wood "modes" and a low thump. A metal bat stays the game's own. |
| Catcher's mitt | Each catch is either the game's pop or a deeper leather pop, at random. |
| Organ | The game's 7 drawbars plus a key click, Hammond-style percussion and a Leslie-style vibrato. |
| Crowd | These recordings instead of the game's noise crowd (the steady whoosh, the whispered murmur, the white-noise cheer hiss, its claps and reaction bursts). |

Stays the game's own: chants, sung lines, whistles, drums, the umpire, the pitch and swing, the stadium echo.
🔊 Game volume, 🔇 Mute and the Radio's ducking still apply to everything, pack included, and in Custom mix
🌬️ Crowd ambience sets the recorded crowd's level.

The game still decides every moment: the kit reads the game's own crowd state just before and after each of its
crowd moments and plays the matching clip.

| Moment in the game | Clip |
|---|---|
| Always | Two murmur beds that play through and crossfade (2 s) into other murmurs; louder with a bigger crowd and more excitement, a bit lower under a cheer |
| A quiet spell (every 25–70 s) | The beer and programs vendor, far off |
| A play the crowd likes | A cheer, sized by how much the game raised its cheer: milder, mild, big, huge |
| Home run or grand slam | The huge cheer |
| A 7-star-plus batter coming up to a big hand | The favourite cheer |
| A play the crowd doesn't like | A small or big groan |
| Long fly ball | The "ooh" of `ooh_to_cheer` (held while the ball is in the air), turning into the cheer (fair, home run) or `ooh_to_groan` (caught, out) when the game says how it ended |
| Foul ball | Sometimes the tail of the ooh turning into the groan |
| Boos | `boos` |
| The organ's clap-along cue | `clap_rythm`, looped for the cue's ~9.5 s |

## File names

The kit sorts the files by the words in their names, so new clips just need a fitting name:

- `murmur…` (also ambience, walla, chatter, background): crowd beds
- `vendor…`, `beer…`, `program…`, `peanut…`, `hot dog…`: vendor calls
- `cheer…` (also roar, applause, clap, yeah): cheers; size by `milder` < `mild` < `big` < `huge` (or `homer`, `grand`); none = big
- `favorite…` (also walkup, intro): a star batter's cheer
- `groan…` (also aww, sigh): `milder` / `mild` / `small` = small groan, anything else = big
- `ooh_to_cheer…` / `ooh_to_groan…`: the long fly ball pair (they start with the same "ooh")
- `ooh…` (also gasp): a plain "ooh" (none in the pack for now)
- `boo…`: boos
- `clap_rhythm…` / `clap_rythm…` (also rally, stomp, chant): the clap-along

Each file is levelled to the same loudness as it loads (never boosted more than +12 dB). Keep clips short
(the pack is about 3.2 MB) and add every new file to the `SFX` list in `../audio.js` and to `CREDITS.md`.

Sound credits and licences: [CREDITS.md](CREDITS.md).
