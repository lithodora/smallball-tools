# 📋 Trainer’s Assistant ClipBoard (Club Kit 1.285.0)

How the ClipBoard is built, what it stores, and how another tool can read it. Player-facing help is in the
ClipBoard itself (the **?** button), on the website (`docs/club-kit/clipboard.html`) and in
`club-kit/extension/README.txt`.

## Files

| File | What it does |
|---|---|
| `club-kit/extension/clipboard-core.js` | The rules, with no page, storage or game calls: spreads, the +/− bag rules, the preset library (built-in + edited + custom), team default + each man's own, group apply and its impact count, status (Not set / 0 baseballs), resolve, today's plan, labels, guide formats, TP targets, read-back check, the Pitcher name rule, role list clean-up, import from the old planners. Sets `window.SBXCB`. |
| `club-kit/extension/clipboard-help.js` | The ClipBoard guide (15 topics, 12 walkthroughs) as data. Sets `window.SBXCB_HELP`. The same text is copied into the website guide by `node scripts/build-clipboard-help.mjs`. |
| `club-kit/extension/kit.js`, section "📋 Trainer’s Assistant ClipBoard" | The ClipBoard window (four sheets and three panels: Roles, Presets, the Help handbook), the hand-off to the trainer, the Deluxe Trainer load + read-back + AutoTrain, the Standard Trainer guide on the Trainer Board and the dock, trainer-type marks, the ClipBoard part of Club Kit settings. |
| `club-kit/extension/trainer-bridge.js` | Unchanged. Its `sched` op sets a man's DT baseballs (`m.sched` and DT's own `localStorage["sb.dt.balls.<pid>"]`), `auto` presses DT's own AutoTrain, and `<html data-sbx-dt-men>` publishes every man's `sched` twice a second, which is what the read-back uses. |
| `tools/clipboard-test.mjs` | Node tests for `clipboard-core.js`. |
| `tools/clipboard-ui-test.mjs` | Chrome tests on stand-in pages (club page, Deluxe Trainer stand-in driven through the real bridge, Standard Trainer). |
| `tools/clipboard-look-test.mjs` | Chrome tests for the final look pass: settings, the six looks (structure differs, not just colour), font fallbacks, sideways overflow on a computer / phone / 200% zoom with long names, all twelve men reachable, the handbook. Saves screenshots when given a folder. |
| `tools/clipboard-phase2-test.mjs` | Chrome tests for roles, group apply, presets, dated drafts, per-club AutoTrain, Help, the six looks (contrast measured), Backup, the ST guide. Saves screenshots when given a folder. |

`clipboard-core.js` and `clipboard-help.js` load before `kit.js` in `manifest.json` and in both mobile editions
(`EDITIONS` in `scripts/build-mobile.py`).

## Words

- **Spread**: one man's baseballs, `{ pen, gun, lane, track, skill, power, contY }` (DT's station names, shown as
  P C T R BS BP BC), whole numbers, 0 to 10 in all. Baseballs are **relative weights**, the way DT's own ClipBoard
  reads them (3 P + 1 T is about 75 / 25 of his TP). Fewer than 10 is allowed and never normalised.
- **Plan**: `{ id, name, def, men, from, at }`. `def` is the team default (or `null`), `men[pid]` a man's own spread.
  A man's **effective** spread is his own, else the team default, else none (**Not set**).
- **Not set** = no spread at all (needs attention; left out of what goes to the trainer, so DT keeps what it holds).
  **0 baseballs** = a real spread of zeros. The kit doesn't call it "not training": what DT does with it is SmallBall's.
- **Role**: a named group of men on one club. **Pitchers** is built in; others are made by the owner.

## The window

The Training Plan sheet is SmallBall's own DT ClipBoard sheet, one man at a time: a sticky `‹ name ›` heading
(the name opens a roster menu; ← → keys step too), Schedule (a preset menu), the Ball bag, the seven stations in
DT's order, **Apply to** + **Give … these balls**, Clear, folded notes, and the **Whole team** table (open by
default: roles, ✎ for a man with his own balls, counts of set / Not set / 0 baseballs). Scouting report and the
career line moved to the Player Record sheet in 1.285.0.

### Apply to (roles, #1112)

`Apply to` has three kinds of scope: **This player** (the stations edit him only), **Everyone**, and each role
(Pitchers first). With a group scope, *Give these balls* writes his spread to every member's `men[pid]`
(`SBXCB.applyTo`, op `spread`), a preset writes each member's preset spread (op `preset`, Fix weak spots per man)
and *Clear* writes 0 baseballs (op `zero`). A group apply never touches `def`, **even when the role covers the whole
roster**. Only *Give everyone* (scope This player or Everyone) uses `SBXCB.giveAll` and sets the team default.

Before a group write the kit counts it with `SBXCB.impact(plan, pids, op)` → `{ n, change, same, unset, over, own }`.
If it would overwrite men who already have balls (`over > 0`) a box asks first ("3 of 5 men already have balls…");
after it, a toast gives the counts.

Roles: the **Roles** panel (from Apply to, the Player Record, or the overview) creates, renames, fills and deletes
roles. A man can be in any number of roles. Deleting a role asks once and never changes anybody's balls.

**Pitchers** is built in and is the same thing as the (P) tags on name chips (`sbx-ptag`): a man is a pitcher when
`sbx-ptag[team][pid]` is 1, or when it's unset and his name carries the pitcher mark (`SBXCB.nameSaysP`: "(P)" or "**").
A manual 0 beats the name. Ticking or unticking him in the ClipBoard writes `sbx-ptag` (`ptagSet`),
so the Trainer Board and the name chips change too.

### Presets

The **Presets** panel (from the preset menu's "⚙ Edit presets…") edits a built-in's spread (restorable), and
creates, renames and deletes your own presets. Presets are **for this device, every club**. Built-in ids never
change. Fix weak spots (`each`) has no spread and isn't editable: it is worked out per man from his skills each day.

Deleting a custom preset asks once, showing where it's used; it then clears `week[d] = "preset:<k>"`, today's pick,
its draft and any stale draft in every club (those days become empty). A **saved plan never changes when a preset
does**: saving stores resolved spreads, never a preset reference.

### Plan names on the sheet

`SBXCB.label({ id, name, dirty, plan })`: `"_"` with nothing set = **Blank sheet**, `"_"` with something set =
**Unsaved plan**, otherwise the preset or saved plan's name, plus "(unsaved changes)" when `dirty`. The ST notes
panel shows no plan heading for an unnamed plan, and "No training plan today" when nothing is set.

### Looks (set in Club Kit settings)

The look is a setting, not a ClipBoard sheet: **⚙ Club Kit settings → 📋 ClipBoard** has the look (`sbx-cb-look`:
`smallball` (default), `clean`, `light`, `dark`, `score`, `kit`), **Use my Site colors** (`sbx-cb-tint`, default on),
the ST guide format (`sbx-cb-stfmt`) and the Training log location (`sbx-cb-logloc`). The 🎨 button and Appearance
sheet of 1.285.0's first build are gone; the keys and values are unchanged.

A look is more than colours (Lithodora, Dec 19). The host carries `data-look`; `cbLooksCss()` gives each look its own
block. Same markup and controls in all six; what changes:

| Look | Frame | Type | Man heading | ± controls | Stations |
|---|---|---|---|---|---|
| `smallball` | wooden board, metal clamp, ruled paper with a margin line | condensed sporty heads, handwriting notes | centred, big round arrows | round red / blue | striped rows |
| `clean` | lighter board, small flat clip, plain paper | system sans | left, small square arrows | square outlined | column heads, ruled rows |
| `light` / `dark` | no clipboard: an app window with a title bar | system sans | left, small square arrows | one − balls + stepper | column heads, ruled rows, plain skill numbers with a star-colour underline |
| `score` | green scorebook cover, spiral binding, "Scorebook" title | serif heads, typewriter skill numbers | left, small square arrows; folder tabs | small squared | ledger: dark column heads, boxed cells |
| `kit` | the kit's ⚙ settings panel: navy, blue slanted banner | system sans, heavy heads | a card | rounded squares (red / blue) | each station a card; gold pill tabs |

Tokens (`--paper`, `--ink`, `--cols` (the station grid, shared by the column heads), `--fdisp`, `--fbody`, …) sit on
`:host`; a look block sets them and the structural rules under `:host([data-look=<k>])`. **Use my Site colors**
sets `--site-l` / `--site-d` on the host only when the accent gives 4.5:1 against that look's paper; `clean`, `light`,
`dark` and `kit` use them for links and accents, the SmallBall and Scorecard looks keep their own.

**Fonts.** Nothing is downloaded. Every stack runs through faces each platform ships (Windows: Impact, Segoe;
macOS / iOS: Avenir Next Condensed, Helvetica; Android: Roboto, Roboto Condensed; Linux: Liberation, DejaVu) and
ends in a generic family. `tools/clipboard-look-test.mjs` checks every look with generic families only and with a
wide Linux face (DejaVu Sans), on a computer and a phone, for sideways overflow.

### Help (the manager's handbook)

**?** opens the handbook from `clipboard-help.js`: first the contents (Topics and How do I…, two columns where there
is room, one on phones; each item a full-width button with the kit's SVG baseball as its bullet), then one chapter
at a time across the full width, opened at its top, ending with **Previous · Contents · Next** buttons that name the
chapters (topics then walkthroughs, the contents' order; none before the first or after the last). One
**← Back to <sheet>** link sits under the header. Help changes only `CB.panel` and `CB.help`: never the club, man,
plan, drafts, Apply to or anything stored (tested).

**Styling is isolated.** The window is a Shadow DOM (`mode: "open"`) under `<div id="sbx-cb">`: page and kit
stylesheets can't reach inside, and its own `atc-…` classes can't reach out or collide with the native DT's `dt-…`
names. `:host` resets everything and every element is styled explicitly. Elements the kit adds to the page itself
(the Trainer Board guide line) use `sbx-…` classes (see CLAUDE.md, "Style clashes").

## Which plan is today's (one resolver)

Everything that shows "today's plan" (the window, the ST notes panel, the Trainer Board guide, the dock line, DT's
daily toast) goes through `cbTodayFor(team, here)` → `cbWork(team, here)`, in this order:

1. **On the field**: `session` is today's, same trainer (`here` = `"st"` / `"dt"`), and no pick was made after it.
2. **Today's pick** (`pick.day` = today), including `"_"` (Blank sheet).
3. **The schedule**: `week[weekday]`, a saved plan id or `"preset:<k>"` (`SBXCB.today`).
4. Otherwise the scratch sheet `"_"`.

The plan shown is that configuration's **draft for today** if there is one, else its base (`cbBase`: the saved plan,
the preset worked out for the roster, or blank).

### Drafts are dated (no silent loss)

Every edit goes to `drafts[id]` stamped with `day`. A draft only counts on its own day (`cbDraftOf`). When the
ClipBoard opens on a later day (`cbAge`): a preset's old draft is dropped (presets are worked out afresh each day);
a saved plan's draft or a non-empty scratch sheet moves to `stale[id]`, and the top strip offers **Bring them back**
(becomes today's draft) or **Drop them**. Before 1.285.0 a Start over / blank sheet could reappear on later days
(12.1); the pick is also dated, so it can't.

## Storage

All on this device, in `localStorage`. All keys below are in the kit's Backup.

`sbx-clipboard` = `{ [teamId]: Club }`, where Club is:

```js
{
  v: 2,                                      // schema version (1.285.0); absent = 1, read the same way
  plans:   [{ id, name, def, men: { [pid]: spread }, from, at }],  // saved plans
  week:    { "0".."6": planId | "preset:<k>" },   // weekly schedule, 0 = Sunday; a preset is worked out on the day
  pick:    { id, day: "YYYY-MM-DD", at } | null,   // the plan picked up top: beats the schedule on that day only ("_" = blank sheet)
  drafts:  { [id]: plan & { day } },         // unsaved edits (✎), for `day` only; id = plan id, "preset:<k>" or "_"
  stale:   { [id]: plan & { day } },         // earlier days' unsaved edits, waiting for Bring them back / Drop them
  auto:    true | false,                     // this club's AutoTrain; absent = the global sbx-cb-autotrain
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

Unknown fields on a Club are kept when the kit writes it (so a newer version's fields survive an older kit).

| Key | Shape | |
|---|---|---|
| `sbx-cb-roles` | `{ v: 1, [teamId]: [{ id, name, men: [pid] }] }` | custom roles per club; Pitchers isn't stored here (it is `sbx-ptag`) |
| `sbx-ptag` | `{ [teamId]: { [pid]: 1 \| 0 } }` | pitcher tags (unchanged; now also written from the ClipBoard) |
| `sbx-cb-presets` | `{ v: 1, edit: { [k]: spread }, custom: [{ k: "u…", name, S }] }` | device-wide preset changes; built-in `k` never change |
| `sbx-cb-look` | `smallball` \| `clean` \| `light` \| `dark` \| `score` \| `kit` | default `smallball` |
| `sbx-cb-tint` | `"1"` \| `"0"` | use Site colors, default on |
| `sbx-cb-stfmt` | `compact` \| `balls` \| `pct` \| `tp` | how the ST guide shows a man's balls, default `compact` |
| `sbx-cb-autotrain` | `"1"` | AutoTrain for clubs without their own `auto`, default off |
| `sbx-cb-logloc` | `both` \| `team` \| `clip` | where the Training log shows |

Long-term objectives stay where they were: `sbx-trainplan[team][pid] = { focus, budget, since, note }` and
`sbx-trainplan[team]._club.note`. The ClipBoard's Player Record edits them; plans never write them.
`sbx-traintrack` and `sbx-tplog-v1` keep their shapes. `sbx-tplog-v1[team]` has two optional fields: `trk: [{ a, b,
k: "dt"|"st" }]` (stretches of time a trainer page was open for that club) and, on new sessions, `trainer: "dt"|"st"`
when exactly one kind of mark covers the session. Older sessions are never classified after the fact.

**Backup** now includes `sbx-tplog-v1` (it was skipped before 1.285.0, although this file said otherwise). On
Restore it is merged per club (`tpMerge`): whichever side has the later session or snapshot wins for that club, so
restoring an old backup can't wipe newer training history. Snapshots (`skh`) are kept for 15 days, 150 per club.

### Reading it from another tool (read-only)

Five different things, kept apart:

| What | Where |
|---|---|
| **Scheduled intention** | `week[weekday]` (a saved plan id or `"preset:<k>"`) |
| **Today's working allocation** | the resolver above: today's pick, else the schedule, with today's draft if any |
| **Unsaved adjustments** | `drafts[id]` with `day` = today (and `stale` for earlier days) |
| **Recorded session selection** | `session.req` (today's `session.day`), what was sent to a trainer |
| **Verified DT hand-off** | `session.check.ok` + `session.check.at` (read back from DT); live: `<html data-sbx-dt-men>` `men[i].sched` |

```js
// Load the kit's rules first if you can (window.SBXCB is there on any SmallBall page with the kit);
// otherwise copy clipboard-core.js. SBXCB.usePresets must see the device's preset changes:
SBXCB.usePresets(JSON.parse(localStorage.getItem("sbx-cb-presets") || "{}"));
const all = JSON.parse(localStorage.getItem("sbx-clipboard") || "{}"), C = all[teamId] || {};
const day = new Date().toLocaleDateString("en-CA"), dow = new Date().getDay();
const pick = C.pick && C.pick.day === day ? C.pick.id : null;
const id = pick || (C.week || {})[dow] || "_";                    // (ignores "on the field", see the resolver)
const draft = (C.drafts || {})[id], live = draft && draft.day === day ? draft : null;
let plan = live || (C.plans || []).find((p) => p.id === id) || null;
if (!plan && SBXCB.isPreset(id)) plan = SBXCB.presetPlan(id.slice(7), roster, skillsByPid);  // Fix weak spots needs skills
const spreadOf = (pid) => (plan && ((plan.men || {})[pid] || plan.def)) || null;   // null = Not set
const sess = C.session && C.session.day === day ? C.session : null;   // sess.req[pid] = what the trainer was given
```

Don't write these keys from another tool: the kit writes whole club objects and would overwrite you.

## Take it to the field

1. The button builds `req = SBXCB.resolve(shown plan, roster)` (unsaved edits included) and writes the hand-off
   `sessionStorage["sbx-cb-xfer"] = { id, team, at, planId, name, dirty, req, auto, names }`, `name` being the
   sheet's label. sessionStorage keeps it in this tab only; it's tied to one club. `auto` = this club's AutoTrain.
2. Not on the trainer: it opens `/training?team=<id>` in the same tab. Already in DT for that club: it applies at once.
   Already in the Standard Trainer for that club: it becomes the session guide.
3. Deluxe Trainer (DT open, the bridge publishing men): the hand-off is removed first (used once), then
   - other club → nothing is loaded, a box says so;
   - older than 10 minutes → nothing is loaded, a box says so (unless the Standard Trainer already used it, then it
     is dropped quietly);
   - else each man in `req` who is in DT gets `sched` through the bridge; after about a second every man is read back
     (`SBXCB.verify`). All match → "balls set on DT's ClipBoard and read back the same for N men"; if AutoTrain was ON
     the kit presses DT's own AutoTrain (only if it isn't already running) and says DT's AutoTrain does the training.
     Any mismatch, missing man or failed write → a box names the men (wanted vs DT holds) with Try again; AutoTrain
     is not pressed.
4. Standard Trainer: the hand-off is copied into `session` (`mode: "st"`) and left in place for DT.

What writes DT baseballs: only this, and DT's own ClipBoard. Not opening DT, not the weekly schedule, not opening
the ClipBoard in a trainer. The read-back checks that DT holds the numbers asked for; it says nothing about how DT's
engine then trains them.

## Standard Trainer guide

The Trainer Board shows the selected man's balls for today under his name (`.sbx-cbg`), and the dock shows the same
line (no longer only when the dock is in plan mode). Both use `cbTodayFor(team, "st")`. Four formats
(`SBXCB.fmt(S, mode, tp)`, stored in `sbx-cb-stfmt`; the line's own button steps through them): **Compact**
("Power 7, Skill 3"), **Baseballs** (⚾ icons), **Percentage** ("Bat Power 70%"), **Estimated TP** ("Bat Power ≈ 35
TP", from his TP at the start). Not set shows "Not set", zeros "0 baseballs". The Standard Trainer doesn't train by
itself; it's a guide. The line updates when the ClipBoard changes in another tab (storage event).

## On plan / off plan

The live board and the wrap-up count a gain "on plan" when that man's session intent has baseballs on that skill:
DT's own current baseballs while DT is open, else today's `session.req` from a Standard Trainer hand-off. Men with no
known intent are left out. The Training Results sheet calls TP spent **estimated** (from his TP before and after),
shows `–` where the kit has no data and `0` only for a real zero, and says how far back snapshots go.

## The old planners

On first open per club, `sbx-dt-days` (day plans + week) and `sbx-dt-plans` (DT TP-plan saves) are copied in with
`SBXCB.migrate`: an "everyone" day plan's spread becomes the team default; a day plan for some men keeps those men and
leaves the rest Not set; Fix weak spots is worked out per man from that day's skills; DT saves keep their men (a name
clash gets " (DT)"). The old keys are not changed or deleted. `sbx-pw-load` is no longer read or written.

1.285.0 needs no migration step: v1 clubs read as before; drafts without `day` count as earlier days the first time
the ClipBoard opens (saved-plan drafts go to `stale`, so nothing is lost).

## Tests

```
node tools/clipboard-test.mjs                    # the rules (87 checks)
node tools/clipboard-ui-test.mjs                 # Chrome, stand-in pages (108 checks)
node tools/clipboard-phase2-test.mjs [ext] [dir] # Chrome: roles, presets, looks, help, backup, ST guide (67 checks)
node tools/clipboard-look-test.mjs [ext] [dir]   # Chrome: the six looks, fonts, layout on phone / 200% zoom, the handbook, settings (45 checks)
```

Needs the owner's signed-in testing on the real trainer: what DT does with 0 baseballs for a man, rookie-ticket
player ids in DT, AutoTrain on the real engine after a load, the Trainer Board guide on the real Standard Trainer,
the phone Lab skill locks, and Firefox.
