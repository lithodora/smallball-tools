// 📻 SmallBall Radio dialogue · baseball analysis
// Dewey is a real color commentator: most of what he says should help a listener understand the game. Guests give
// the same notes in their own way (Chet as a quiz answer, Gary stating the obvious, Brock about himself).
//
// Two kinds of baseball knowledge, kept apart on purpose:
//   • Real-world baseball ("traditionally", "in the big leagues"): how the game is usually played and managed.
//   • SmallBall's own game, only where it's been checked in SmallBall's game player (December 2026): there's no
//     bullpen (one man pitches the whole game); a hitter makes contact a little more often against a pitcher who
//     throws from the other side (×1.025) and a little less against the same side (×0.98); a left-handed hitter's
//     hard-hit balls are steered toward right field and a right-hander's toward left; each park has its own fences
//     and base paths (see situational.js). Don't claim anything else about how SmallBall plays without checking.
//
// Placeholders: {n} batter, {pitcher} the pitcher's name, {bhand}/{phand} "left"/"right", {team} batting club,
// {fteam} fielding club, {inning} "seventh", {outs} "one out", {park}, {count} "two and one".

// ---- Notes from the scorebook (built from what the game has shown; the engine picks the voice) ----
// Each note has Dewey's version (c) and, where it suits them, Chet's (quiz), Brock's (qb) and Gary's (obvious).
SBXR.set("notes", {
  "bat.multi": { c: "{n} already has {lst} today.", quiz: "The answer: {lst}. The question: what has {n} done today?", obvious: "{n} has {h} hits today, Mack. That's more than none. I've studied this.", qb: "{n}'s got {h} hits today. That's a winner's mentality. I'd know." },
  "bat.hr1": { c: "{n} homered earlier today. Pitchers remember that.", quiz: "Earlier Today for two hundred: a home run. Who is {n}?", qb: "{n} went deep earlier. Confidence, Mack. You can see it in the walk." },
  "bat.one": { c: "{n} has {aw} today already.", quiz: "Earlier Today for two hundred: {aw}. Who is {n}?" },
  "bat.ks": { c: "The pitcher has struck {n} out {times} already today.", obvious: "{n} has struck out {times} today. He'd like to stop doing that.", qb: "{n}'s been punched out {times}. Gotta flush it, Mack. I flush everything." },
  "bat.bbs": { c: "{n}'s walked {times} today. Good eye, or nobody wants to pitch to him." },
  "pit.k": { c: "That's {k} strikeouts for {who} today.", quiz: "Strikeouts for six hundred: {k}. What is a good day for {who}?", obvious: "{Who} has {k} strikeouts, Mack. Strikeouts are good for pitchers.", qb: "{K} strikeouts. That's a closer's mentality, and he's a starter." },
  "pit.row": { c: "{Who} has retired {r} in a row.", obvious: "{Who} keeps getting people out, Mack. {R} in a row. That's what you want.", qb: "{R} straight. He's in a rhythm, Mack. Rhythm is everything. Ask my dance instructor." },
  "pit.bb": { c: "That's {w} walks for {who}. He's living dangerously.", obvious: "{W} walks. Walks put people on base, Mack." },
  "rally.hits": { c: "That's {r} straight hits for the {team}.", qb: "{R} hits in a row. That's a two-minute drill, Mack. In baseball.", quiz: "{R} straight hits. What is a rally? Correct, and the {team} control the board." },
  "rally.reach": { c: "{R} straight {team} aboard. Something's brewing.", obvious: "The {team} keep getting on base, Mack. That's how runs happen." },
  "lead.change": { c: "And that's a lead change. The {team} are in front.{back}", qb: "That's momentum, Mack. You can't teach momentum. I've tried. Twice.", obvious: "The {team} have more runs than the {other} now. So they're winning.", quiz: "Lead Changes for four hundred. Who are the {team}? Correct." },
  "lead.changeN": { c: "That's lead change number {k}. The {team} are in front.{back}", qb: "That's momentum, Mack. You can't teach momentum. I've tried. Twice.", obvious: "The {team} have more runs than the {other} now. So they're winning.", quiz: "Lead Changes for four hundred. Who are the {team}? Correct." },
  "lead.tie": { c: "And we're all square.{back}", obvious: "Both teams have the same number of runs, Mack. That's a tie.", qb: "Tie ballgame. This is where champions are made. I'd know. I've made several." },
  "lead.first": { c: "First blood to the {team}.", quiz: "First to score, for two hundred. Who are the {team}?" },
  "lead.ahead": { c: "The {team} have climbed all the way back.{back}" },
  "lead.back": { c: " They were down {d} in this one." },
  "half.late": { c: "{wd} in the {inning}. Every pitch matters now.", qb: "{wd}, {inning} inning. This is winning time, Mack. I've won a lot of times.", obvious: "{wd}, late. Somebody's going to win this, Mack. Probably." },
  "half.pline": { c: "{pn} through {i}: {parts}.", quiz: "{pn}'s line, for eight hundred: {parts}. What is a day's work?", obvious: "{pn} has thrown a lot of pitches, Mack. {Parts}. Those are his numbers." },
  "half.recap": { c: "The {team}: {r} runs on {h} that inning.", quiz: "{R} runs on {h}. What is a productive inning?", obvious: "The {team} scored {r} runs that inning, Mack. Runs are the main thing." },
  "half.thru": { c: "Through {i}, the {team} lead by {d}.{hits}", obvious: "Through {i}, the {team} are ahead, Mack. If the game ended now, they'd win. It doesn't end now." },
  "half.thru.outhit": { c: " They've out-hit the {other} {a} to {b}." },
  "half.thru.more": { c: " The {other} have more hits, {a} to {b}, and less to show for it." },
  "fill.hitter": { c: "{hn} has {h} hits today. He's the one to watch.", obvious: "{hn} has {h} hits, Mack. Keep an eye on him. Both eyes, if you can.", quiz: "Hits Today for three hundred: {h}. Who is {hn}?" },
  "fill.pc": { c: "Pitch count's up to {pc}.", qb: "" },
  "fill.pcHigh": { c: "Pitch count's up to {pc}, and there's no bullpen coming.", qb: "{pc} pitches and no bullpen. That's a gamer, Mack. I played through a broken everything." },
  "fill.fast": { c: "Fastest pitch so far today: {mph} on the gun.", obvious: "The fastest pitch today was {mph}, Mack. Nothing's been faster." },
});

// ---- Dewey's analysis, one line at a time, chosen for the situation on screen ----
SBXR.add("analysis.c", [
  // handedness (only when the game's rosters say who throws and hits from which side)
  { t: "Lefty against lefty here, Mack. Traditionally that's the matchup a manager wants with a left-handed pitcher on the mound.", needs: "sameHandL", topic: "platoon" },
  { t: "Right-hander against right-hander. In the big leagues that's the pitcher's matchup, the breaking ball runs away from the hitter.", needs: "sameHandR", topic: "platoon" },
  { t: "{n} hits from the {bhand} side against a {phand}-hander. That's the platoon advantage, Mack: he sees the ball a little better coming toward him.", needs: "oppHand", topic: "platoon" },
  { t: "Here's something about this game, Mack: hitters make contact a little more often against a pitcher from the other side. Not a lot. But a little.", needs: "oppHand", topic: "platoon-sb" },
  { t: "Same side matchup. In SmallBall that takes a hair off the hitter's chances of making contact. A hair, but it's there.", needs: "sameHand", topic: "platoon-sb" },
  { t: "{n} is a left-handed hitter, so the hard stuff tends to go to right field. Watch where the right fielder is standing.", needs: "batterLefty", topic: "spray" },
  { t: "Right-handed hitter. When he gets around on one, it's headed for left field.", needs: "batterRighty", topic: "spray" },
  { t: "A left-handed hitter starts a step or two closer to first base, Mack. In a close play, that step matters.", needs: "batterLefty", topic: "lefty-first" },
  { t: "{pitcher} is a lefty, and he's got the runner on first looking right at him. Hard to get a jump on a left-hander.", needs: ["pitcherLefty", "runnerOnFirst"], topic: "lefty-hold" },
  // the count
  { t: "Full count. The pitcher can't afford to miss, and the hitter has to protect the plate. Something has to give.", needs: "fullCount", topic: "count" },
  { t: "Two strikes. Now he shortens up and just tries to put the ball in play.", needs: "twoStrikes", topic: "count" },
  { t: "Three and oh. The hitter can sit on one pitch here. The pitcher has to throw a strike.", needs: "threeOh", topic: "count" },
  { t: "Oh and two. The pitcher's in charge. He can waste one if he wants.", needs: "ohTwo", topic: "count" },
  { t: "Getting ahead in the count is everything for a pitcher, Mack. Strike one changes the whole at-bat.", needs: "firstStrike", topic: "count" },
  // runners and outs
  { t: "Man on first, less than two out. The infield's thinking double play here.", needs: "dpSituation", topic: "dp" },
  { t: "Runner on third with less than two outs. A fly ball deep enough scores him. The hitter knows it.", needs: "sacFly", topic: "sacfly" },
  { t: "Bases loaded. Nowhere to put him. The pitcher has to come to the hitter now.", needs: "basesLoaded", topic: "loaded" },
  { t: "Bases loaded, Mack, and there's a force at every base. The defense has options.", needs: "basesLoaded", topic: "loaded" },
  { t: "Runner in scoring position. A single probably scores him.", needs: "risp", topic: "risp" },
  { t: "Two outs, nobody on. The pitcher just wants to finish the inning cleanly.", needs: "twoOutsEmpty", topic: "outs" },
  { t: "Two outs, so the runners will be going on contact. Anything that drops, they're running.", needs: ["twoOuts", "runnerOn"], topic: "outs" },
  { t: "Nobody out and a man on. This is the time to build an inning.", needs: ["noOuts", "runnerOn"], topic: "outs" },
  // the game
  { t: "Late in a close game. Every out is precious now, Mack.", needs: "lateClose", topic: "late" },
  { t: "This is where pitchers earn their money. Late, close, and he's out there alone.", needs: "lateClose", topic: "late" },
  { t: "In SmallBall the starter finishes what he starts. No bullpen. By now he's had to manage every ounce.", needs: "lateInning", topic: "fatigue" },
  { t: "Pitch count's getting up there. In the majors you'd see somebody warming up. Here, he's the only option.", needs: "pitchCountHigh", topic: "fatigue" },
  { t: "The pitcher's been changing speeds well. That's how you keep a lineup off balance.", needs: "speedSpread", topic: "speed" },
  { t: "Down by a bunch, the trailing club just wants baserunners. One at a time.", needs: "blowout", topic: "blowout" },
  { t: "Long stretch without a run. Both pitchers have been sharp.", needs: "scoreless", topic: "scoreless" },
  { t: "Extra innings, and both pitchers are still out there. Somebody has to blink.", needs: "extras", topic: "extras" },
  { t: "A tie game, so every baserunner feels like a big deal.", needs: "tie", topic: "tie" },
  { t: "The {team} have the lead, so the {fteam} pitcher just wants outs. No free passes.", needs: "battingLead", topic: "lead" },
  // the hitter's day
  { t: "{n} has been swinging the bat well. You pitch him carefully.", needs: "hotHitter", topic: "hot" },
  { t: "{n} hasn't figured out this pitcher yet today. He'll be looking for something to drive.", needs: "coldHitter", topic: "cold" },
  // general knowledge, no situation needed
  { t: "Good hitters wait for their pitch, Mack. Patience is a skill.", topic: "disc" },
  { t: "The best at-bats make a pitcher throw a lot of pitches, even when they end in an out.", topic: "disc" },
  { t: "Defense wins more ballgames than people think. Every out you take away is a run you don't give up.", topic: "def" },
  { t: "A pitcher's best friend is strike one. Everything gets easier after that.", topic: "count" },
  { t: "You want to hit the ball hard and in the air with men on. That's where runs come from.", topic: "hit" },
  { t: "Walks and errors. The two things that turn a good inning into a long one.", topic: "def" },
]);
// Mack's short read on the situation (he's knowledgeable too)
SBXR.add("analysis.p", [
  { t: "Double play's in order with a man on first.", needs: "dpSituation", topic: "dp" },
  { t: "Bases loaded, and the pitcher can't afford ball four.", needs: "basesLoaded", topic: "loaded" },
  { t: "Runner at third, less than two out. Get the ball in the air and he scores.", needs: "sacFly", topic: "sacfly" },
  { t: "Lefty on lefty here.", needs: "sameHandL", topic: "platoon" },
  { t: "Righty on righty.", needs: "sameHandR", topic: "platoon" },
  { t: "Full count, and the runners will be moving.", needs: ["fullCount", "twoOuts", "runnerOn"], topic: "count" },
  { t: "Tie game, late. Here we go.", needs: ["tie", "lateInning"], topic: "late" },
], { who: "p" });

// ---- Serious conversations: Mack and Dewey talking baseball, no jokes ----
SBXR.conv("analysis.conv", [
  { needs: "oppHand", topic: "platoon", lines: [["p", "Dewey, {n} hits from the {bhand} side against a {phand}-hander. How much does that matter?"], ["c", "Traditionally, a lot. The ball moves toward the hitter instead of away. In this game it's a small edge, but it's real: a little more contact."]] },
  { needs: "sameHand", topic: "platoon", lines: [["c", "Same-side matchup here, Mack. The pitcher has the edge on paper."], ["p", "How does a hitter deal with that?"], ["c", "Shorten up, stay on the ball longer, and don't try to pull everything."]] },
  { needs: "pitcherLefty", topic: "lefty-p", lines: [["p", "{pitcher} is a left-hander, Dewey."], ["c", "And left-handed pitching is rarer, Mack, so hitters see less of it. That's always been the lefty's advantage."]] },
  { needs: "batterLefty", topic: "lefty-first", lines: [["c", "{n} hits left-handed, Mack. That box is a step or two closer to first base."], ["p", "Does that matter in this game?"], ["c", "In real baseball it gets a few infield hits a year. Here, I'd say watch the close plays at first and judge for yourself."]] },
  { needs: "dpSituation", topic: "dp", lines: [["p", "Man on first, less than two out. What's the defense thinking?"], ["c", "Ground ball. Two outs on one pitch. The pitcher wants it on the ground, the hitter wants it in the air."]] },
  { needs: "sacFly", topic: "sacfly", lines: [["c", "Runner on third, Mack, and less than two outs."], ["p", "So the hitter's job just got simpler."], ["c", "Exactly. He doesn't need a hit. A fly ball deep enough brings the run home."]] },
  { needs: "basesLoaded", topic: "loaded", lines: [["p", "Bases loaded, Dewey. Who's under more pressure?"], ["c", "The pitcher. He can't walk him, so the hitter knows a strike is coming."], ["p", "And the defense?"], ["c", "They've got a force at every base, so any ground ball has a chance to be an out at home."]] },
  { needs: "risp", topic: "risp", lines: [["c", "Runner in scoring position, Mack."], ["p", "A single scores him from second most of the time."], ["c", "Which is why the pitcher won't give him anything easy to hit."]] },
  { needs: "fullCount", topic: "count", lines: [["p", "Full count. What do you look for here, Dewey?"], ["c", "The pitcher's best strike. Nobody wants to walk a man on three and two, so he'll come with what he trusts."]] },
  { needs: "twoStrikes", topic: "count", lines: [["c", "Two strikes on him, Mack."], ["p", "Two-strike approach now."], ["c", "Choke up, protect the plate, put it in play. Strikeouts don't move runners."]] },
  { needs: "lateClose", topic: "late", lines: [["p", "Late innings, close game. What changes, Dewey?"], ["c", "Everything gets smaller. One walk, one error, one good at-bat decides it. And with no bullpen, the starter has to finish it himself."]] },
  { needs: "pitchCountHigh", topic: "fatigue", lines: [["c", "Look at that pitch count, Mack."], ["p", "In the big leagues there'd be somebody up in the bullpen."], ["c", "No bullpen in SmallBall. One man, one game. He has to pace himself, and the hitters know it."]] },
  { needs: "scoreless", topic: "scoreless", lines: [["p", "Long time between runs, Dewey."], ["c", "Good pitching and good defense. When it's like this, the first run is worth a lot."]] },
  { needs: "blowout", topic: "blowout", lines: [["p", "Big lead now, Dewey. How does the leading club play it?"], ["c", "Throw strikes. Make them earn it. Down this far, the other club needs baserunners, and walks are the gift you don't give."]] },
  { needs: "extras", topic: "extras", lines: [["c", "Extra innings, Mack."], ["p", "Same pitchers still out there."], ["c", "And both of them running low. The first club to string two hits together probably wins it."]] },
  { needs: "tie", topic: "tie", lines: [["p", "All tied up, Dewey."], ["c", "A tie game makes every runner matter. Now it's about who gets the big hit with a man on."]] },
  { needs: "hotHitter", topic: "hot", lines: [["c", "{n} has been on the ball today, Mack."], ["p", "How do you pitch a man who's seeing it well?"], ["c", "Carefully. Don't give in. If you walk him, you walk him, and you go after the next man."]] },
  { needs: "parkKnown", topic: "park", lines: [["p", "Dewey, how does {park} play?"], ["c", "{parkSays}"]] },
  { topic: "disc", lines: [["p", "Dewey, what makes a good at-bat?"], ["c", "Not swinging at the pitcher's pitch. Wait for one you can drive. Even an out can be a good at-bat if he makes the pitcher work."]] },
  { topic: "def", lines: [["c", "You know what doesn't get enough credit, Mack? Catching the ball."], ["p", "Defense."], ["c", "Every error is an extra out for the other club. Good clubs don't give those away."]] },
  { topic: "count", lines: [["p", "Strike one, Dewey. How big is it?"], ["c", "Huge. Ahead in the count, the pitcher can expand the zone. Behind, he has to come in where the hitter wants it."]] },
  { topic: "hit", lines: [["c", "Hard contact, Mack. That's what you're really looking for."], ["p", "Even when it's caught?"], ["c", "Even then. Hit the ball hard enough, often enough, and the hits come."]] },
  { topic: "speed", lines: [["p", "What makes a pitcher tough to hit, Dewey? Is it just speed?"], ["c", "Speed helps, but changing speeds is what gets hitters out front or late. The radar gun only tells you half of it."]] },
  { needs: "lateInning", topic: "fatigue", lines: [["c", "Here's something folks forget about this game, Mack. There's no bullpen."], ["p", "So the starter goes the distance."], ["c", "Every time. That's why you see a pitcher's speed and control matter more as the game goes on."]] },
]);
