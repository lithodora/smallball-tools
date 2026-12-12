# 📋 Assistant Trainer ClipBoard (Club Kit 1.153.0)

How the ClipBoard is built, what it stores, and how another tool can read it. Player-facing help is on the
website (`docs/club-kit/`) and in `club-kit/extension/README.txt`.

## Files

| File | What it does |
|---|---|
| `club-kit/extension/clipboard-core.js` | The rules, with no page, storage or game calls: spreads, the +/− bag rules, presets, team default + each man's own, mixed selections, status (Not set / 0 baseballs), resolve, today's plan, TP targets, read-back check, import from the old planners. Sets `window.SBXCB`. Loaded before `kit.js` in `manifest.json` and in both mobile editions (`scripts/build-mobile.py`). |
| `club-kit/extension/kit.js`, section "📋 Assistant Trainer ClipBoard" | The ClipBoard window (four sheets), the hand-off to the trainer, the Deluxe Trainer load + read-back + AutoTrain, the Standard Trainer guide, trainer-type marks. |

## The window (native-first, 1.153.0)

The Training Plan sheet is SmallBall's own DT ClipBoard sheet, one man at a time: a sticky `‹ name ›` heading
(the name opens a roster menu; ← → keys step too), Scouting report (a star per 10 skill points, 9 at most; green =
the kit saw that skill rise today), his career line from the club data the kit already has (no "This season" row:
the kit doesn't read it, so it isn't guessed), Schedule (a preset menu sets this man at once), the Ball bag, the
seven stations in DT's order, **Give everyone these balls** (`SBXCB.giveAll`: his spread becomes the team default and
every man's own spread is dropped; after Fix weak spots on him, every man gets his own weak spots instead), Clear
(0 baseballs), Notes on him (`sbx-trainplan` note) and a folded Whole team table (BP BS BC P T C R; red = differs
from the team default; click a man to open him). A man's own spread that equals the default is dropped (`tidy`).

The plan picker is in the small strip at the top; picking there sets `pick` for today (picking the schedule's
own plan clears it; changing today's weekday on the schedule clears it too), never the week. It lists the
Training Presets, the Saved Team Plans and "Blank sheet". Three kinds of working configuration:

| id | Starts from (`cbBase`) | Save actions |
|---|---|---|
| a saved plan id | the saved plan | dirty: **Save changes** (lists the weekdays that use it), **Save as new plan**, **Undo changes** |
| `"preset:<k>"` | `SBXCB.presetPlan(k, roster, skills)`, worked out when the ClipBoard opens (cached in `CB.gen` until it closes) | **Save team plan**; dirty: **Undo changes** |
| `"_"` | blank (everyone Not set) | **Save team plan** once anything is set |

Edits always go to `drafts[id]` (the plan or preset is never written by an edit). A preset's draft carries `day`
and is dropped on a later day, so a scheduled Fix weak spots is worked out afresh each day but your changes on the
day are kept. **Start over** (any configuration) drops the current draft and `drafts._`, sets `pick` to `"_"`;
it asks once inline when there are unsaved changes. Save team plan / Save as new plan store resolved spreads
(no `preset`/`day`) and never touch `week`. Saved-plan management (rename, open, copy, delete, new) and the week
are on the Weekly Schedule sheet. `week[d]` may be a saved plan id or `"preset:<k>"`; Weekly presets now write
`"preset:<k>"` for each day instead of making saved plans (plans made that way by 1.152.0 are kept).
AutoTrain ON/OFF and Take it to the field sit in a sticky bar at the bottom of every sheet.

**Styling is isolated.** The window is a Shadow DOM (`mode: "open"`) under `<div id="sbx-cb">`: page and kit
stylesheets can't reach inside, and its own `atc-…` classes can't reach out or collide with the native DT's `dt-…`
names. `:host` resets everything (`all: initial`, light colour scheme) and every element is styled explicitly. The
first installed version showed station names as dark pills because SmallBall's global `.nm` rule (a pill) matched
the kit's `.nm` station label; `tools/clipboard-ui-test.mjs` now injects that rule and others and checks the
computed styles. Fonts are system fonts with fallbacks (Impact/Anton for headings, Inter, a handwriting face for
notes); nothing is downloaded.
| `club-kit/extension/trainer-bridge.js` | Unchanged. Its existing `sched` op sets a man's DT baseballs (`m.sched` and DT's own `localStorage["sb.dt.balls.<pid>"]`), `auto` presses DT's own AutoTrain, and `<html data-sbx-dt-men>` publishes every man's `sched` twice a second, which is what the read-back uses. |
| `tools/clipboard-test.mjs` | Node tests for `clipboard-core.js`. |
| `tools/clipboard-ui-test.mjs` | Chrome tests on stand-in pages (club page, Deluxe Trainer stand-in driven through the real bridge, Standard Trainer). |

## Words

- **Spread**: one man's baseballs, `{ pen, gun, lane, track, skill, power, contY }` (DT's station names, shown as
  P C T R BS BP BC), whole numbers, 0 to 10 in all. Baseballs are **relative weights**, the way DT's own ClipBoard
  reads them (3 P + 1 T is about 75 / 25 of his TP). Fewer than 10 is allowed and never normalised.
- **Plan**: `{ id, name, def, men, from, at }`. `def` is the team default (or `null`), `men[pid]` a man's own spread.
  A man's **effective** spread is his own, else the team default, else none (**Not set**).
- **Not set** = no spread at all (needs attention; left out of what goes to the trainer, so DT keeps what it holds).
  **0 baseballs** = a real spread of zeros. The kit doesn't call it "not training": what DT does with it is SmallBall's.

## Storage

All on this device, in `localStorage`, included in the kit's Backup (keys starting `sbx-`).

`sbx-clipboard` = `{ [teamId]: Club }`, where Club is:

```js
{
  plans:   [{ id, name, def, men: { [pid]: spread }, from, at }],  // saved plans
  week:    { "0".."6": planId | "preset:<k>" },   // weekly schedule, 0 = Sunday; a preset is worked out on the day
  pick:    { id, day: "YYYY-MM-DD", at } | null,   // the plan picked up top: beats the schedule on that day only ("_" = blank sheet)
  drafts:  { [id]: plan },                   // unsaved edits (✎); id = plan id, "preset:<k>" (with day) or "_" (blank sheet)
  session: {                                 // the last configuration taken to a trainer
    mode: "dt" | "st", at, day: "YYYY-MM-DD",
    planId, name, dirty,                     // dirty = it included unsaved edits
    req: { [pid]: spread },                  // exactly what was sent (Not set men are absent)
    auto,                                    // AutoTrain was ON for this hand-off
    check: { ok, bad: [pid], missing: [pid], at },   // DT read-back (dt only)
    autoSays,                                // what happened to AutoTrain (dt only)
    xfer                                     // id of the hand-off it came from
  } | null,
  mig, migNote, migSeen                      // the one-time import from the old planners
}
```

Other keys: `sbx-cb-autotrain` (`"1"` = ⚾ AUTOTRAIN ON, default off), `sbx-cb-logloc` (`both` (default) | `team` |
`clip`: where the Training log shows; the kit records the history either way).

Long-term objectives stay where they were: `sbx-trainplan[team][pid] = { focus, budget, since, note }` and
`sbx-trainplan[team]._club.note`. The ClipBoard's Player Record edits them; plans never write them (the old
"take it to the field" copied a day plan into `focus`; that's gone). `sbx-traintrack` and `sbx-tplog-v1` keep their
shapes. `sbx-tplog-v1[team]` gains two optional fields: `trk: [{ a, b, k: "dt"|"st" }]` (stretches of time a trainer
page was open for that club) and, on new sessions, `trainer: "dt"|"st"` when exactly one kind of mark covers the
session. Older sessions are never classified after the fact.

### Reading it from another tool

```js
const all = JSON.parse(localStorage.getItem("sbx-clipboard") || "{}"), C = all[teamId] || {};
const day = new Date().toLocaleDateString("en-CA"), dow = new Date().getDay();
// the plan for today: the pick for today, else the schedule
const today = (C.pick && C.pick.day === day && C.plans.find((p) => p.id === C.pick.id)) || C.plans.find((p) => p.id === (C.week || {})[dow]) || null;
// a man's effective spread in a plan (what the ClipBoard shows; null = Not set)
const eff = (plan, pid) => (plan && ((plan.men || {})[pid] || plan.def)) || null;
// what this session's trainer was actually given (unsaved edits included), today only
const sess = C.session && C.session.day === day ? C.session : null;   // sess.req[pid] = spread
```

Use the saved plan (`plans`) for "the plan", `drafts[planId]` only if you want what's on screen, and
`session.req` for what the trainer was given. In the Deluxe Trainer, `<html data-sbx-dt-men>` `men[i].sched` is what
DT holds right now (it can differ from `session.req` if the owner changed it in DT).

## Take it to the field

1. The button builds `req = SBXCB.resolve(shown plan, roster)` (unsaved edits included) and writes the hand-off
   `sessionStorage["sbx-cb-xfer"] = { id, team, at, planId, name, dirty, req, auto, names }`. sessionStorage keeps it
   in this tab only; it's tied to one club.
2. Not on the trainer: it opens `/training?team=<id>` in the same tab. Already in DT for that club: it applies at once.
   Already in the Standard Trainer for that club: it becomes the session guide.
3. Deluxe Trainer (DT open, the bridge publishing men): the hand-off is removed first (used once), then
   - other club → nothing is loaded, a box says so;
   - older than 10 minutes → nothing is loaded, a box says so;
   - else each man in `req` who is in DT gets `sched` through the bridge; after about a second every man is read back
     (`SBXCB.verify`). All match → a short toast; if the hand-off had AutoTrain ON the kit presses DT's own AutoTrain
     (only if it isn't already running). Any mismatch, missing man or failed write → a box names the men (wanted vs
     DT holds) with Try again; AutoTrain is not pressed.
4. Standard Trainer: the hand-off is copied into `session` (`mode: "st"`) and left in place for DT, so going on to DT
   in the same tab still loads it.

Nothing else writes DT baseballs: not opening DT, not the weekly schedule, not opening the ClipBoard in a trainer,
not the trainer's own Train button. Once a day per club, DT shows a toast naming today's plan. The read-back checks
that DT holds the numbers asked for; it says nothing about how DT's engine then trains them.

## On plan / off plan

The live board and the wrap-up count a gain "on plan" when that man's session intent has baseballs on that skill:
DT's own current baseballs while DT is open, else today's `session.req` from a Standard Trainer hand-off. Men with no
known intent are left out, and the line isn't shown at all when there's no intent.

## The old planners

On first open per club, `sbx-dt-days` (day plans + week) and `sbx-dt-plans` (DT TP-plan saves) are copied in with
`SBXCB.migrate`: an "everyone" day plan's spread becomes the team default; a day plan for some men keeps those men and
leaves the rest Not set; Fix weak spots is worked out per man from that day's skills; DT saves keep their men (a name
clash gets " (DT)"). The old keys are not changed or deleted. `sbx-pw-load` is no longer read or written.

## Tests

```
node tools/clipboard-test.mjs                 # the rules (48 checks)
node tools/clipboard-ui-test.mjs              # Chrome, stand-in pages (47 checks)
```

Needs the owner's signed-in testing on the real trainer: what DT does with 0 baseballs for a man, rookie-ticket
player ids in DT, AutoTrain on the real engine after a load, and Firefox.
