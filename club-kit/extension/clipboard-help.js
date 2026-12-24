// SmallBall Club Kit: ❓ the Assistant Trainer ClipBoard guide. ONE source for both the guide inside the ClipBoard (? button)
// and the website page docs/club-kit/clipboard.html, whose guide part is rebuilt from this file by
//   node scripts/build-clipboard-help.mjs
// Plain data only (no page, no storage). Loaded before kit.js (manifest and the phone/iPad builds). Player words, no jargon.
(function (root) {
  "use strict";
  const T = (id, title, html) => ({ id, title, html });
  const HELP = {
    title: "The Trainer’s Assistant ClipBoard",
    intro:
      "<p>The ClipBoard is SmallBall's own Deluxe Trainer ClipBoard, ready before you go to the field. You give each man <b>10 baseballs</b> a day across seven stations, and the trainer reads them as shares of his TP. This handbook has <b>Topics</b> and <b>How do I…</b> walkthroughs: pick one below. Each chapter ends with <b>Previous</b>, <b>Contents</b> and <b>Next</b>; <b>← Back</b> at the top returns to the ClipBoard just as you left it.</p>" +
      "<p>Nothing on the ClipBoard trains by itself. Only <b>Take it to the field</b> sends anything to a trainer, and only <b>AutoTrain ON</b> (Deluxe Trainer) presses DT's own AutoTrain.</p>",
    topics: [
      T("start", "Getting started",
        "<ol><li>Open 📋 <b>ClipBoard</b> from your club page, a club card, the Standard Trainer or the Deluxe Trainer.</li>" +
        "<li>The <b>Training Plan</b> sheet shows one man at a time. Step through the roster with the big <b>‹ ›</b> arrows (or ← →), or tap his name to pick anyone.</li>" +
        "<li>Deal his balls with <b>−</b> and <b>+</b>, or pick a <b>Preset</b>.</li>" +
        "<li>Press <b>Give everyone these balls</b> to give the whole team the same balls, then walk to the men who need something different.</li>" +
        "<li>Press <b>Take it to the field</b>.</li></ol>" +
        "<p>The four sheets: <b>Training Plan</b> (the balls), <b>Weekly Schedule</b> (which plan each day uses), <b>Player Record</b> (scouting report, roles, objectives, notes) and <b>Training Results</b> (what the kit saw happen). <b>?</b> opens this handbook. How the ClipBoard looks is in ⚙ Club Kit settings → 📋 ClipBoard.</p>"),
      T("balls", "Baseball allocations",
        "<p>Each man has a bag of <b>10 baseballs</b>. Every ball you deal goes to a station: Power cage (Bat Power), Skill cage (Bat Skill), Contact cage (Bat Contact), Bullpen (Pitching), Throwing lane (Throwing), Catching gun (Catching) and Track (Running).</p>" +
        "<ul><li>Balls are <b>shares</b>, not amounts: 6 Pitching + 2 Throwing is 75% / 25% of his TP. One Running ball alone puts all his TP on Running. The kit never stretches a partial bag to 10.</li>" +
        "<li><b>+</b> takes a ball from the bag; with the bag empty it moves one from the station holding the most. <b>−</b> puts one back in the bag.</li>" +
        "<li><b>Not set</b> = you haven't given him anything yet (the kit sends nothing for him, so the trainer keeps what it had). <b>0 baseballs</b> = you cleared him on purpose; it is sent as 0. Neither one means rest.</li>" +
        "<li>The number beside each station is his skill there, in the same star colours as the squad.</li></ul>"),
      T("roles", "Roles",
        "<p>Roles are your own groups of men, like Bullpen, Starters or Speed guys. A man can be in any number of roles, and a role can be any size.</p>" +
        "<ul><li>Make, rename and delete roles with <b>Roles…</b> (Training Plan) or <b>Manage roles…</b> (Player Record). Add or take out men there, or tap the role chips on a man's Player Record.</li>" +
        "<li>On the Training Plan, <b>Apply to</b> chooses who a <b>Preset</b>, <b>Clear</b> and the blue <b>Give</b> button reach: just him, everyone, or a role. − and + always change only the man on screen.</li>" +
        "<li>Giving a role balls gives <b>each man in it</b> those balls as his own. The team's balls stay as they were, even if the role holds the whole roster. There's nothing left over afterwards: if you later change one man, or give everyone new balls, the last thing you did wins.</li>" +
        "<li>When men who already have balls would lose them, the ClipBoard tells you how many first, and waits for <b>Apply</b>.</li>" +
        "<li>Roles never change your lineup, positions or anything in SmallBall.</li></ul>"),
      T("pitcher", "Pitcher designation",
        "<p><b>Pitchers</b> is a built-in role on every club. It is the kit's pitcher tag, the <b>P</b> chip you see on the squad, the Lineup Builder and the Trainer Board.</p>" +
        "<ul><li>A man is a pitcher if you tagged him, or if his name has <b>(P)</b> or <b>**</b> in it, unless you untagged him by hand (an untag always wins).</li>" +
        "<li>Tag or untag him from his Player Record (Pitchers chip), the Roles panel, or ⚾ on his Trainer Board card: all three are the same switch, so phones and iPads can do it too.</li>" +
        "<li>Being a pitcher doesn't change Fix weak spots: that preset still counts Pitching only for men whose best skill is Pitching.</li></ul>"),
      T("presets", "Presets",
        "<p>Presets fill in balls for you: Hitting day, Pitching day, Defense day, Speed day, Balanced day, Fix weak spots, and the All-one-skill presets. Pick one from <b>Preset…</b> on the Training Plan, or put one on a day of the Weekly Schedule.</p>" +
        "<ul><li><b>⚙ Edit presets…</b> (at the bottom of the Preset list) lets you change a preset's balls, <b>Restore</b> it to how it came, or make your own from the balls on the man on screen. Your own presets can be renamed and deleted.</li>" +
        "<li>Presets are shared by all your clubs on this device.</li>" +
        "<li>A saved team plan keeps its own balls, so changing a preset never changes a saved plan. A day on the Weekly Schedule that names a preset uses the preset as it is on that day.</li>" +
        "<li>Deleting one of your presets tells you which schedule days use it; those days then have no plan.</li></ul>"),
      T("weak", "Fix weak spots",
        "<p>Fix weak spots gives each man 4 / 3 / 3 balls on his three lowest skills. Pitching only counts for a man whose best skill is Pitching.</p>" +
        "<ul><li>It is worked out from each man's own skills, so it is never one set of balls for the team.</li>" +
        "<li>It is worked out again when you pick it, and each time the ClipBoard opens on a day that has it on the schedule. Changes you make to it that day are kept for that day.</li>" +
        "<li>Saving it as a team plan keeps the balls as they were worked out at that moment.</li>" +
        "<li>After Fix weak spots, the blue button reads <b>Give everyone their weak spots</b>: every man gets his own.</li></ul>"),
      T("saved", "Saved plans",
        "<ul><li><b>Save team plan</b> keeps what's on the ClipBoard as a named plan. <b>Save changes</b> updates the saved plan you're on (it tells you which weekdays use it). <b>Save as new plan</b> makes a copy. <b>Undo changes</b> goes back to the saved plan.</li>" +
        "<li>Saving never changes the Weekly Schedule. You don't have to save to take a plan to the field.</li>" +
        "<li>A saved plan can have a <b>team default</b> (Give everyone these balls) and men with their own balls (✎ in Whole team). A man who joins later gets the team default, or is Not set when there's none. Men are kept by player, never by roster slot, so a rename changes nothing.</li>" +
        "<li>Copy, rename and delete plans on the Weekly Schedule sheet.</li></ul>"),
      T("week", "Weekly schedule",
        "<ul><li>Each weekday can take a preset or one of your saved plans. Today's row is highlighted.</li>" +
        "<li>Choosing another plan from <b>Plan</b> at the top changes <b>today only</b>; the week stays as it is. Tomorrow goes back to its schedule.</li>" +
        "<li><b>Weekly presets…</b> fills the whole week in one go; <b>Clear the week</b> empties it.</li>" +
        "<li>A day with nothing on it opens on a blank sheet.</li></ul>"),
      T("working", "Working plans and labels",
        "<p>What the ClipBoard shows is your <b>working plan</b> for today. The name at the top tells you what it is:</p>" +
        "<ul><li><b>Blank sheet</b>: nobody has any balls yet.</li><li><b>Unsaved plan</b>: balls you dealt on a blank sheet, not saved under a name.</li>" +
        "<li>A preset's name, or a saved plan's name; <b>✎ Unsaved changes</b> means you changed it today and haven't saved.</li></ul>" +
        "<p>Unsaved work belongs to the day you did it. Tomorrow the ClipBoard opens on tomorrow's schedule. If you left unsaved changes on a saved plan (or an unsaved sheet), the ClipBoard keeps them and offers <b>Bring them back</b> or <b>Drop them</b>.</p>" +
        "<p><b>Start over</b> gives today a blank sheet. Saved plans, the week, notes and history are untouched.</p>"),
      T("st", "Standard Trainer",
        "<p>The Standard Trainer has no baseballs, so the ClipBoard is a <b>guide</b> there: nothing is set for you and nothing trains by itself.</p>" +
        "<ul><li>Pick a man and his Trainer Board card shows today's balls for him (📋 line). Change something on the ClipBoard and the guide follows.</li>" +
        "<li>Tap the 📋 line to switch how it reads: <b>Compact</b> (⚾ Power 7, Skill 3), <b>Baseballs</b> (⚾ icons), <b>Percentages</b> (Bat Power 70%), <b>Estimated TP</b> (Bat Power ≈ 35 TP, from his TP at the start of the session when the kit saw it, else his TP now). It's also in ⚙ Club Kit settings → 📋 ClipBoard.</li>" +
        "<li>📝 <b>Notes</b> beside the trainer lists everyone's balls and your notes.</li>" +
        "<li>It also says whether you've taken the plan to the field, and if the ClipBoard has changed since.</li></ul>"),
      T("dt", "Deluxe Trainer",
        "<ul><li><b>Take it to the field</b> sets each man's balls on DT's own ClipBoard, then reads every man back. A ✔ means the balls DT holds now are the ones you asked for; it does not mean any training happened.</li>" +
        "<li>Opened from elsewhere, the plan waits up to 10 minutes for this club's Deluxe Trainer in the same tab, and is used once.</li>" +
        "<li>If anyone doesn't match, or isn't in the Deluxe Trainer, you get a list with <b>Try again</b>. AutoTrain is then not pressed.</li>" +
        "<li><b>AutoTrain ON</b> (per club) presses DT's own AutoTrain once every man reads back the same. The kit never trains for you otherwise.</li>" +
        "<li>Changed balls in DT afterwards? <b>Copy these changes onto the ClipBoard</b>. <b>Switch to SmallBall's ClipBoard</b> opens DT's own.</li></ul>"),
      T("record", "Player Record",
        "<ul><li>His <b>scouting report</b> (stars, numbers, mood) and career line.</li><li><b>Today's balls</b>, and which plan they come from.</li>" +
        "<li><b>Roles</b>: tap a role to put him in or take him out.</li>" +
        "<li><b>Long-term objectives</b>: tick skills and set TP goals. Plans never change them. TP per skill is the kit's estimate.</li>" +
        "<li><b>Notes on him</b> and <b>Club notes</b>: the same notes as the Training Plan and the trainer's 📝 Notes.</li></ul>"),
      T("results", "Training Results",
        "<ul><li>What the kit saw: <b>Gains seen</b> (rises it watched happen), <b>TP (est.)</b> (its estimate of which skill the TP went to), <b>Net</b> (start of the period against now, losses included) and each session's before and after.</li>" +
        "<li><b>–</b> means the kit has nothing for that (it wasn't watching); <b>0</b> means it watched and nothing happened.</li>" +
        "<li>Net change needs a skill snapshot from the start of the period. The kit keeps up to 15 days of snapshots (150 per club), and says how far back it goes for him.</li>" +
        "<li>Results are what happened, not what the plan asked for. The plan for today is shown above them.</li></ul>"),
      T("look", "Appearance",
        "<p>The ClipBoard's look is a setting, so it lives with the rest of your settings: <b>⚙ Club Kit settings → 📋 ClipBoard</b>. There you'll find:</p>" +
        "<ul><li><b>Look</b>: one of six (below).</li><li><b>Use my Site colors</b>: lets the modern looks and Club Kit Classic pick up your Club Kit Site colors, only where they stay easy to read.</li><li><b>ST guide</b>: how the Standard Trainer guide shows each man's balls.</li><li><b>Training log</b>: where the training log shows (club page, ClipBoard or both).</li></ul>" +
        "<p>The six looks do the same things with the same buttons; they differ in how they're drawn:</p>" +
        "<ul><li><b>SmallBall</b> (the default): the wooden clipboard, metal clip and ruled paper, in SmallBall's sporty type.</li>" +
        "<li><b>Clean ClipBoard</b>: still a clipboard, with quiet paper, plain type and square, flat buttons.</li>" +
        "<li><b>Modern Light</b>: an app screen with no clipboard, a title bar and one − balls + control per station.</li>" +
        "<li><b>Modern Dark</b>: the same app screen in dark colours, easy at night.</li>" +
        "<li><b>Baseball Scorecard</b>: a bound scorebook with a spiral, ledger columns, serif headings and typewriter numbers.</li>" +
        "<li><b>Club Kit Classic</b>: the Club Kit's own panels: navy cards, gold tabs, the blue banner and plain type that's easy to read.</li></ul>"),
      T("backup", "Backup and your data",
        "<ul><li>Everything lives on this device, in this browser. ⚙ → 🧰 Kit → 💾 Back up saves it all: plans, the week, roles, your presets, the look, notes, objectives and the training log. The kit also saves itself every day you use it and keeps the last 7.</li>" +
        "<li>Restoring a backup on another device brings it all over.</li>" +
        "<li>Nothing is sent anywhere, and nothing on the ClipBoard changes SmallBall until you take it to the field.</li></ul>"),
    ],
    walks: [
      T("w-team", "Give the whole team the same balls", "<ol><li>Training Plan: deal the first man's balls (or pick a preset with <b>Apply to: Everyone</b>).</li><li>Press <b>Give everyone these balls</b>. If some men had their own balls, check the counts and press <b>Apply to everyone</b>.</li><li>Press <b>Take it to the field</b>.</li></ol>"),
      T("w-pitchers", "Give my pitchers their own balls", "<ol><li>Make sure your pitchers carry the P chip (Player Record → Pitchers, or Roles…).</li><li>Training Plan: set <b>Apply to</b> to <b>Pitchers</b>.</li><li>Pick <b>Pitching day</b> from Preset…, or deal balls on any man and press <b>Give Pitchers these balls</b>.</li><li>Everyone else keeps their balls.</li></ol>"),
      T("w-role", "Make a role (like Bullpen)", "<ol><li>Training Plan → <b>Roles…</b>.</li><li>Type a name under <b>New role</b> and press <b>Add role</b>.</li><li>Use <b>+ Add a player…</b> for each man, or tap the role on each man's Player Record.</li></ol>"),
      T("w-one", "Change one man only", "<ol><li>Go to him with ‹ › or tap his name.</li><li>Leave <b>Apply to</b> on him, and use − and + or a preset. He now has his own balls (✎ in Whole team).</li></ol>"),
      T("w-preset", "Change a preset or make my own", "<ol><li>Preset… → <b>⚙ Edit presets…</b>.</li><li><b>Change</b> a preset and use − and +; <b>Restore</b> puts a built-in back.</li><li>To make one: deal balls on a man, type a name and press <b>Make it from his balls</b>.</li></ol>"),
      T("w-week", "Set up my week", "<ol><li>Weekly Schedule sheet.</li><li>Pick a preset or saved plan for each day, or use <b>Weekly presets…</b>.</li><li>Each day the ClipBoard opens on that day's plan.</li></ol>"),
      T("w-today", "Do something different today only", "<ol><li>Pick another plan from <b>Plan</b> at the top (or change balls).</li><li>The week stays as it is; tomorrow goes back to its schedule.</li></ol>"),
      T("w-save", "Keep a plan for later", "<ol><li>Set the balls.</li><li>Press <b>Save team plan</b> and give it a name.</li><li>Put it on a weekday on the Weekly Schedule if you like.</li></ol>"),
      T("w-dt", "Load a plan into the Deluxe Trainer", "<ol><li>Open the ClipBoard in the Deluxe Trainer (or open it anywhere and press Take it to the field: DT opens with it).</li><li>Set <b>AutoTrain ON</b> if you want DT's AutoTrain pressed once every man reads back the same.</li><li>Press <b>Take it to the field</b> and read the ✔ or the list.</li></ol>"),
      T("w-st", "Follow a plan on the Standard Trainer", "<ol><li>Take it to the field from the ClipBoard (or just open the Standard Trainer: the guide follows today's plan).</li><li>Pick a man: his card shows his balls. Tap the 📋 line for percentages or estimated TP.</li><li>Train him yourself; the guide never moves anyone.</li></ol>"),
      T("w-start", "Start again from nothing", "<ol><li>Press <b>Start over</b> at the top.</li><li>Today is a blank sheet: everyone Not set. Saved plans and the week are kept.</li></ol>"),
      T("w-look", "Change how the ClipBoard looks", "<ol><li>Open ⚙ <b>Club Kit settings</b> and go to <b>📋 ClipBoard</b>.</li><li>Pick a <b>Look</b>. Your plans and the man on screen don't change.</li><li>Optional: <b>Use my Site colors</b>, the <b>ST guide</b> format and where the <b>Training log</b> shows are in the same place.</li></ol>"),
    ],
  };
  root.SBXCB_HELP = HELP;
  if (typeof module !== "undefined" && module.exports) module.exports = HELP;
})(typeof window !== "undefined" ? window : globalThis);
