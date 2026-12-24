# SmallBall Radio: the dialogue library

Everything the radio booth says from a script lives in `club-kit/extension/radio/dialogue/`, one file per kind of
talk. The engine (`radio.js`) only decides **when** to say **what**: it never needs a change to add, fix or remove a
line. This page is for anyone writing commentary.

## The files

| File | What's in it |
|---|---|
| `pbp.js` | Mack's play-by-play: every kind of hit and out, pitch calls, batter intros, inning changes, the score |
| `reactions.js` | Dewey's reactions to plays (`color.*`) and Mack's needle when he's a home-team homer (`needle.*`) |
| `analysis.js` | Real baseball: Dewey's reads (`analysis.c`), Mack's (`analysis.p`), short serious exchanges, and the scorebook notes |
| `situational.js` | The ballparks, the kind of game, and quips that fit the situation on screen |
| `responses.js` | Short answers by intent (agree, ack, disbelief, confusion, exasperation, dry), and Mack's hand-offs |
| `banter.js` | Mack and Dewey's conversations and Dewey's quiet-moment lines (both humor settings) |
| `comedy.js` | Booth humor: Comedy only. Routines, situational bits (each with a trigger), observations, Mack's punchlines |
| `guests.js` | Chet Lambert, Brock Callahan and Gary Plainfield: their lines after each kind of play, real knowledge, and the booth's answers |
| `network.js` | Around the League: station IDs, transitions, reactions to scores, and network banter |
| `hottakes.js` | Fans' hot takes: Mack's openings and Dewey's reactions (`take.*`; the takes themselves come from smallball.club/hottakes) |
| `booth.js` | The booth test, the seventh-inning stretch, the batting cage on the trainer |
| `lore.js`, `stories.js`, `trivia.js`, `synthia.js` | ⚠️ Slip's lore, the historical stories, the trivia and Synthia Small: **word for word**, don't edit (see below) |

`manifest.json` loads `radio/lib.js`, then every file here, then `radio.js`. A new file must be added to that list
(`tools/radio-dialogue-test.mjs` fails if it isn't).

## Writing lines

```js
SBXR.add("pbp.1b", [
  "Base hit, {n}.",                                         // a plain line (Mack, from the category)
  { t: "{n} pulls one through the right side.", needs: "batterLefty" },
  { t: "Ducks one in.", w: 0.5 },                           // half as likely as the others
], { who: "p", tier: 1 });                                  // defaults for every line in the list

SBXR.conv("banter", [                                       // a conversation: [who, words] per line
  [["c", "Mack, you ever been to Monster Park?"], ["p", "Every year."], ["c", "That wall's still there."]],
  { lines: [["p", ["Dewey?", "Dewey, what have you got?"]], ["c", "..."]], needs: "tie", humor: "comedy" },
]);
```

A line's fields (only `t` is required):

- `who`: `p` Mack · `c` Dewey · `s` Synthia · `g` whichever guest is in the booth · `quiz` Chet · `qb` Brock · `obvious` Gary.
- `needs`: what must be true **on screen** right now, e.g. `"runnerOnFirst"` or `"twoOuts+risp"`. The full list is
  `NEEDS` in `radio.js` (the count, runners, outs, score, inning, handedness, the park's fences, the hit's
  direction and distance…). A line with `needs` counts double when it fits. Never write a line that claims something
  the game hasn't shown (no "off the wall" unless you know where it went; no pitch types or locations).
- `humor`: `"comedy"` plays only with Booth humor: Comedy; `"classic"` only with Classic; leave it out for both.
- `topic`: `"ballpark"` lines only play during a game; `"talk"` anywhere; any other topic rests 15 minutes once heard.
- `w`: weight (default 1). `tier`: 0–3, how early Enhanced voices prepare it (see below). `resp`: for an observation,
  the kinds of answer that suit it (`["agree", "dry"]`); not every observation gets one.
- `id`: a stable name. Leave it out and the id is the category plus a fingerprint of the words (so fixing a typo makes
  it a "new" line, which is fine).

In a conversation, each line can be one string or a list of alternatives (`["p", ["Dewey?", "Dewey, go ahead."]]`).
A situational comedy bit (`comedy.sit`) also has a `trig`: the event that sets it off (`tie`, `runnerOnFirst`, `hand`,
`leadChange`, `hr`, `dp`, `kStreak`, `error`, `fast`, `slow`, `basesLoaded`, `scoreless`, `blowout`, `extras`, `park`).

Placeholders like `{n}` (the batter), `{pitcher}`, `{team}`, `{inning}`, `{count}`, `{park}` are filled in by the engine;
each file's header lists the ones it can use.

## How the booth uses them

- **Fresh first.** Every line and conversation has an id, and the booth remembers when each was last heard (in this
  browser, for 30 days, across games and pages). It picks from the least recently heard 40%, weighted, and a
  comedy routine never repeats within six hours. Silence is allowed: if nothing fits, nothing is said.
- **Conversations stay whole.** A reply is only queued after the line it answers, and only heard if that line was
  heard: if the setup is skipped, goes stale, or a play interrupts it, the rest is dropped. With Enhanced voices an
  optional conversation waits until every line of it is ready, then plays straight through (or is dropped when its
  moment passes). Play calls never wait for it.
- **Comedy is rationed.** One routine at a time (banter, a comedy bit, a guest's aside and the answer); after one the
  booth waits 45 to 90 seconds (by How often they talk) and at least one piece of baseball. Short answers don't count.
- **Real baseball vs SmallBall.** Lines about how the game is usually played say so ("traditionally", "in the big
  leagues"). Lines about SmallBall's own game state only what's been checked in its game player (see the header of
  `analysis.js`): one pitcher a game, a small platoon edge, hard-hit balls pulled to the hitter's side, each park's fences.

## Lore, stories, trivia and Synthia

These came from Slip and stay exactly as written. `tools/radio-dialogue-test.mjs` keeps a fingerprint of each (and of
the ballparks and the network's reactions) and fails if a word changes. New lore goes to Slip first.

## Enhanced voices: tiers

Lines without live details (names, numbers) are prepared ahead in the Enhanced voices, most needed first:
tier 0 (ball, strike, contact, the booth test), 1 (the rest of the play-by-play, reactions, short answers),
2 (banter, comedy, analysis, guests, network, ballparks), 3 (lore, stories, trivia, Synthia). The Commentary storage
setting decides how many tiers are kept for good (Standard 0–1, Expanded 0–2, Extensive 0–3, Complete everything,
including switched-off guests and lore in both voices). Every line is still available at any level; the rest are made
when they're needed.

## Checking your work

```
node tools/radio-dialogue-test.mjs             # the library: loads, verbatim, needs, speakers, sizes
node tools/radio-booth-test.mjs --humor comedy # a scripted game in Chrome: who talked, conversations, repeats
```
