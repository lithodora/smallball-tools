// 📻 SmallBall Radio dialogue · play-by-play (Mack Ramsey)
// The calls Mack makes as the game happens. Keep them short: most have a shelf life of a few seconds.
// They must only say what the game has shown. SmallBall's play log says what a play was (a single, a double, a fly
// out to the center fielder) but not where the ball went, so no "into the gap" or "off the wall". The player's own
// result line adds how the ball was hit and how far ("Squared it up · 312 ft"); lines marked needs: "squared",
// "pulled", "oppo", "early", "late" or "ft" are only used when it said so.
// Placeholders: {n} batter, {p} fielder's spot ("left", "short"), {pn} the fielder ("the shortstop"), {ft} feet,
// {f} a fielder's name.

// ---- Hits ----
SBXR.add("pbp.1b", [
  "Base hit, {n}.",
  "{n} pokes one through. Single.",
  "{n} finds a hole, and he's aboard.",
  "Base hit for {n}.",
  "And that falls in. Single, {n}.",
  "{n} with a single.",
  "Safe at first. {n} has a hit.",
  "That's a base knock for {n}.",
  "{n} puts it in play, and it drops. Single.",
  "Nobody's getting to that one. Base hit, {n}.",
  "{n} slaps one through for a single.",
  "Single. {n} is on.",
  "Clean single, {n}.",
  "{n} gets one to fall. He's on first.",
  { t: "{n} squares it up. Base hit.", needs: "squared" },
  { t: "{n} turns on it and pulls a single.", needs: "pulled" },
  { t: "{n} goes the other way. Single.", needs: "oppo" },
  { t: "Out in front of it, but it finds grass. Single, {n}.", needs: "early" },
  { t: "A little late on the swing, but it drops in. Single for {n}.", needs: "late" },
  "And {n} is aboard with a single.",
], { who: "p", tier: 1 });
SBXR.add("pbp.2b", [
  "Two-bagger for {n}!",
  "{n} into second with a double.",
  "Double! {n} is standing on second.",
  "{n} hits it well, and he's in with a double.",
  "That's a double for {n}.",
  "{n} legs out a double!",
  "Extra bases! {n} with a double.",
  "{n} doubles.",
  "Hit hard, and {n} cruises into second.",
  "Here's the throw to second... in time? No! Double, {n}.",
  "{n} rips a double.",
  "Two bases for {n}. Double.",
  "That one'll go for two. Double, {n}.",
  "{n} with a two-base hit.",
  { t: "{n} squared that one up. Double!", needs: "squared" },
  { t: "{n} pulls one for a double.", needs: "pulled" },
  { t: "{n} goes the other way, and that's a double.", needs: "oppo" },
  { t: "{ft} feet, and {n} is in with a double.", needs: "ft" },
  "And {n} has himself a double.",
  "Double for {n}, and he's in scoring position.",
], { who: "p", tier: 1 });
SBXR.add("pbp.3b", [
  "He's going for three... and he's in! Triple, {n}!",
  "Triple! {n} is flying around the bases!",
  "{n} into third standing up!",
  "Triple for {n}!",
  "Here comes the throw to third... safe! {n} with a triple!",
  "{n} is not stopping. Triple!",
  "Three bases! {n}!",
  "{n} legs out a triple!",
  "A triple for {n}. The rarest hit in the game.",
  "{n} is in at third. That's a triple.",
  "Around second, heading for third... he makes it! Triple, {n}!",
  { t: "{n} squares it up, and it's a triple!", needs: "squared" },
  { t: "{ft} feet, and {n} is in with a triple!", needs: "ft" },
  "Triple! {n} is ninety feet from home.",
  "Look at {n} go. Triple!",
], { who: "p", tier: 1 });
SBXR.add("pbp.hr", [
  "Gone! {n} with a home run!",
  "Way back... and outta here! {n}!",
  "Get up, baseball... it's gone! Home run, {n}!",
  "{n} hits it a mile! Home run!",
  "Home run! {n}!",
  "That ball is gone! {n} goes deep!",
  "See ya! {n} with a homer!",
  "{n} launches one... gone!",
  "Touch 'em all, {n}! Home run!",
  "It's outta here! {n}!",
  "{n} gets all of it! Home run!",
  "Long drive... it's gone! {n}!",
  "Over the wall! {n} with a home run!",
  "Bye bye, baseball! {n}!",
  "{n} goes yard!",
  "A no-doubter! {n}!",
  "There it goes! Home run, {n}!",
  "Swing and a drive... gone! {n}!",
  "{n} sends one into the seats!",
  "Home run, {n}! He crushed it!",
  { t: "{n} squares it up... and it's gone! Home run!", needs: "squared" },
  { t: "Gone! {n}, {ft} feet!", needs: "ft" },
  { t: "{n} pulls it... and that ball is gone!", needs: "pulled" },
  { t: "{n} goes the other way... and it's gone! Opposite-field home run!", needs: "oppo" },
  { t: "Home run, {n}! That one went {ft} feet.", needs: "ft" },
], { who: "p", tier: 1 });

// ---- Strikeouts, walks, hit by pitch ----
SBXR.add("pbp.k", [
  "{n} strikes out.",
  "Struck him out! {n} goes down swinging.",
  "Strike three, and {n} sits down.",
  "Got him! {n} strikes out.",
  "Swing and a miss, strike three!",
  "{n} goes down on strikes.",
  "Punched out. {n} heads back to the dugout.",
  "Strike three! {n} is out.",
  "And {n} struck out.",
  "Swung through it. Strikeout, {n}.",
  "{n} chases strike three.",
  "Strikeout! That's another one for the pitcher.",
  "Rung up. {n} strikes out.",
  "{n} can't catch up to it. Strike three.",
  "Down goes {n}. Strikeout.",
  "Three strikes, and {n} is done.",
  "Strikeout, {n}.",
  "He fanned {n}!",
  "{n} swings and misses. That's strike three.",
  "Strike three, swinging.",
  "Sat him down! {n} strikes out.",
  "{n} goes down swinging.",
  "That's a strikeout. {n} heads back.",
  "Swing and a miss! {n} is out.",
  "Got him swinging. {n}.",
], { who: "p", tier: 0 });
SBXR.add("pbp.kc", [
  "{n} caught looking.",
  "Called strike three on {n}.",
  "Strike three called! {n} watched it go by.",
  "Rung up looking. {n}.",
  "{n} takes strike three.",
  "Caught looking! {n} is out.",
  "Called out on strikes. {n}.",
  "{n} doesn't swing, and that's strike three.",
  "Strike three, looking. {n} sits down.",
  "And the umpire rings up {n}.",
  "{n} looks at strike three.",
  "Frozen! {n} caught looking.",
  "Called strike three. {n} didn't move the bat.",
  "That's a called third strike on {n}.",
  "{n} is called out.",
], { who: "p", tier: 0 });
SBXR.add("pbp.bb", [
  "{n} draws a walk.",
  "Ball four. {n} takes his base.",
  "{n} works the walk.",
  "Ball four, and {n} trots to first.",
  "Walk to {n}.",
  "{n} takes ball four.",
  "That's a free pass for {n}.",
  "Four balls. {n} is aboard.",
  "{n} earns a walk.",
  "Ball four! {n} heads to first.",
  "The pitcher walks {n}.",
  "A walk to {n}, and the bases get a little busier.",
  "{n} lays off ball four.",
  "Ball four. Free pass, {n}.",
  "{n} drew the walk.",
], { who: "p", tier: 0 });
SBXR.add("pbp.hbp", [
  "Oh, it got him! {n} takes his base, and maybe some ice.",
  "{n} is hit by the pitch.",
  "That one caught {n}. He'll take first.",
  "Hit batsman. {n} is aboard.",
  "{n} wears one, and he's on first.",
  "Ouch. {n} takes one for the team.",
  "The pitch hits {n}. Take your base.",
  "{n} gets plunked. First base.",
  "That pitch got a piece of {n}. He's on.",
  "Hit by pitch. {n} jogs to first.",
], { who: "p", tier: 2 });

// ---- Outs in the field ({p} = "left", "short"…; {pn} = "the shortstop"…) ----
SBXR.add("pbp.ground", [
  "Grounder to {pn}, throw on time. Out.",
  "Chopper to {pn}, and he's out.",
  "{pn} handles it. Out.",
  "Ground ball to {pn}. One out more.",
  "Bouncer to {pn}, throw to first, in time.",
  "{pn} scoops it and fires. Out at first.",
  "On the ground to {pn}. He's out.",
  "Ground ball, {pn} takes care of it.",
  "Routine grounder to {pn}. Out.",
  "Hit on the ground to {pn}, and the throw beats him.",
  "{pn} with the grounder. One down.",
  "Ground out to {pn}.",
  "Rolled over, right to {pn}. Out.",
  "{pn} picks it clean and throws him out.",
  "Grounded to {pn}. Easy out.",
  "That's a ground ball out, {pn} to first.",
  "{pn} charges, throws... out!",
  "Two-hopper to {pn}. Out.",
  "Ground ball. {pn} makes the play.",
  "{pn} gloves it and gets the out.",
], { who: "p", tier: 1 });
SBXR.add("pbp.fly", [
  "Caught in {p}. Out.",
  "And it's caught. One more out.",
  "Settles under it in {p}. Out.",
  "Fly ball to {p}. Caught.",
  "Lifted to {p}, and {pn} puts it away.",
  "High fly ball... caught by {pn}.",
  "Fly ball, {pn} is there. Out.",
  "{pn} camps under it. Out.",
  "Fly out to {p}.",
  "Into {p}, and it's caught.",
  "{pn} drifts back... and makes the catch.",
  "Up in the air to {p}. Out.",
  "Fly ball, easy for {pn}.",
  "{pn} squeezes it. Out.",
  "Hit in the air to {p}. Caught.",
  "That one stays in the park. {pn} has it.",
  "Lazy fly ball to {p}. Out.",
  "{pn} gloves the fly ball.",
  "Flied out to {p}.",
  "And {pn} hauls it in.",
], { who: "p", tier: 1 });
SBXR.add("pbp.line", [
  "Lined right at {pn}. Out.",
  "Snared by {pn}!",
  "Right at {pn}. Out.",
  "Line drive, caught by {pn}.",
  "Hit hard, but right at {pn}.",
  "Liner to {pn}. He holds on.",
  "{pn} grabs the line drive!",
  "Lined out to {pn}.",
  "On a line, and {pn} snags it.",
  "Line drive... caught! {pn}!",
  "Scorched, but {pn} is in the way. Out.",
  "Line out to {pn}.",
  "{pn} reaches up and takes it away!",
  "Hard liner, and {pn} has it.",
  "A rope, right to {pn}. Out.",
], { who: "p", tier: 1 });
SBXR.add("pbp.pop", [
  "Popped up. {pn} squeezes it.",
  "Infield pop, {pn} has it. Out.",
  "Pop-up to {pn}. Out.",
  "High pop, {pn} waits... and catches it.",
  "Popped up, and {pn} puts it away.",
  "Up, up... {pn} has it.",
  "Pop fly to {pn}.",
  "That's a pop-up. {pn} makes the catch.",
  "Got under it. Popped up to {pn}.",
  "{pn} calls for it... and catches it.",
  "Pop out to {pn}.",
  "Sky-high pop-up, {pn} is there.",
  "Infield fly, {pn}. Out.",
  "Popped up behind the bag, {pn} has it.",
  "Easy pop for {pn}.",
], { who: "p", tier: 1 });
SBXR.add("pbp.out", ["{raw}, {pn}."], { who: "p", tier: 3 });
SBXR.add("pbp.foul", ["Fouled away.", "Foul ball.", "Fouled back.", "Foul, out of play.", "Fouled off."], { who: "p", tier: 0 });

// ---- Double plays, errors, runners ----
SBXR.add("pbp.dp", [
  "Double play! Two outs on one swing!",
  "Around the horn, double play!",
  "They turn two!",
  "Double play! That ends the threat.",
  "Two for one! Double play!",
  "Ground ball... they'll get two!",
  "Turned two, and the inning gets a lot quieter.",
  "Double play! The pitcher's best friend.",
  "Here's one... and here's two! Double play!",
  "Rolled into a double play.",
  "They get the lead runner, and the batter! Double play!",
  "Double play ball, and they turn it.",
  "Two outs on the play!",
  "Twin killing!",
  "That's a double play.",
], { who: "p", tier: 1 });
SBXR.add("pbp.miscue", [
  "Oh! The throw pulls him off the bag! Everybody's safe!",
  "And it's mishandled! Runners are moving!",
  "Error! That one got away.",
  "Bobbled! And he's safe.",
  "The throw is wild! Safe!",
  "Oh, that's an error. Everybody's safe.",
  "Dropped it! The runner's safe.",
  "Misplayed, and that'll be an error.",
  "The throw gets away! Safe!",
  "Can't handle it! Error!",
  "That's a gift. Everybody's safe.",
  "Off the glove, and he's safe!",
  "Error, and the batter is aboard.",
  "The throw is off target. Safe!",
  "Oh no. That's going to be an error.",
], { who: "p", tier: 1 });
SBXR.add("pbp.error.who", ["Error on {f}.", "That's an error on {f}.", "{f} can't make the play. Error.", "And {f} is charged with an error."], { who: "p", tier: 3 });
SBXR.add("pbp.runner", ["{n}, {what} {base}."], { who: "p", tier: 3 });
SBXR.add("pbp.pickoff", ["{n} is picked off at {base}!", "Picked off! {n} is out at {base}.", "And they nail {n} leaning at {base}. Pickoff!"], { who: "p", tier: 2 });
SBXR.add("pbp.milestone", ["Mark it down, folks: {t}. That's a first!"], { who: "p", tier: 3 });
SBXR.add("pbp.nocount", ["And the run won't count.", "The run doesn't count. Third out came first."], { who: "p", tier: 2 });
SBXR.add("pbp.runsOnOut", [
  { t: "Sacrifice fly, and a run scores.", needs: "flyOut" },
  { t: "That fly ball is deep enough. The run comes in.", needs: "flyOut" },
  "A run scores on the play.",
  "They give up the out, and a run comes in.",
  "The out is made, but the run scores.",
], { who: "p", tier: 1 });

// ---- The pitch, the swing ----
// These are prepared in Mack's voice ahead of time (they can't wait). {n} = "one", "two" or "three";
// {count} = "two and one", "full count"…
SBXR.add("pbp.contact", ["Swung on, and hit...", "Here's the swing... and contact!", "There's a drive...", "Swung on...", "In play...", "He hits it..."], { who: "p", tier: 0 });
SBXR.add("pbp.ball.n", ["Ball {n}.", "That's ball {n}."], { who: "p", tier: 0 });
SBXR.add("pbp.ball.dirt", ["In the dirt, ball {n}.", "Bounced in. Ball {n}."], { who: "p", tier: 0, needs: "dirt" });
SBXR.add("pbp.ball.count", ["Ball. {count}.", "Misses. {count}."], { who: "p", tier: 0 });
SBXR.add("pbp.ball.full", ["Ball three. Full count!"], { who: "p", tier: 0 });
SBXR.add("pbp.strike.n", ["Strike {n}.", "That's strike {n}."], { who: "p", tier: 0 });
SBXR.add("pbp.strike.called", ["Called strike {n}.", "Taken for strike {n}."], { who: "p", tier: 0, needs: "called" });
SBXR.add("pbp.strike.count", ["Strike. {count}.", "Gets him. {count}."], { who: "p", tier: 0 });
SBXR.add("pbp.strike.full", ["Strike two. Full count!"], { who: "p", tier: 0 });

// ---- The batter ({n} name, {posp} "playing short", {s} stars, {hand} "left"/"right") ----
SBXR.add("pbp.batter", [
  "Now batting, {n}, {posp}.",
  "{n} steps in.",
  "Here's {n}.",
  "Up next, {n}.",
  "{n} to the plate.",
  "Stepping in, {n}, {posp}.",
  "Here comes {n}.",
  "{n} digs in.",
  "And the batter is {n}.",
  "{n} is up.",
  "Leading off this time, {n}.",
  "Next up for the {team}, {n}.",
  "The {team} send up {n}.",
  "{n} takes his spot in the box.",
  "{n}, {posp}, is at the plate.",
  { t: "Now batting, {n}, a {s} star hitter, {posp}.", needs: "stars" },
  { t: "{n} steps in, a {s} star man.", needs: "stars" },
  { t: "Here's {n}, {s} stars.", needs: "stars" },
  { t: "{n}, hitting from the {hand} side.", needs: "batterHand" },
  { t: "{n} steps in from the {hand} side.", needs: "batterHand" },
  { t: "Now batting, {n}, a {hand}-handed hitter.", needs: "batterHand" },
  { t: "{n} to the plate. He's {hits} for {pa} today.", needs: "batterLine" },
  { t: "Here's {n}, {hits} for {pa} so far.", needs: "batterLine" },
  { t: "{n} comes up with a runner aboard.", needs: "runnerOn" },
  { t: "{n} steps in with men on base.", needs: "twoOn" },
], { who: "p", tier: 2 });
SBXR.add("pbp.due", ["Due up: {list}.", "Coming up this half: {list}.", "{list}, due up.", "Due up for the {team}: {list}.", "The {team} will send up {list}."], { who: "p", tier: 3 });
// How the game stands: {inn} "top of the fifth", {outs} "one out", {score}, {bases} "a man on second"
SBXR.add("pbp.sit", [
  "{inn}, {outs}. {score}",
  "{outs} here in the {inn}. {score}",
  "We're in the {inn} with {outs}. {score}",
  "Here in the {inn}, {outs}. {score}",
  { t: "{inn}, {outs}, {bases}. {score}", needs: "basesKnown" },
  { t: "{outs}, {bases}, {inn}. {score}", needs: "basesKnown" },
  { t: "{bases}, {outs}. {score}", needs: "runnerOn" },
], { who: "p", tier: 3 });

// ---- Between halves and innings ----
SBXR.add("pbp.endhalf", [
  "That'll do it for the {half} of the {inning}.",
  "And that's the end of the {half} of the {inning}.",
  "Three outs. That's the {half} of the {inning}.",
  "That retires the side.",
  "And the side is retired.",
  "That's three, and we'll head to the {nexthalf} of the {nextinning}.",
  "The {half} of the {inning} is in the books.",
  "Three down. The {half} of the {inning} is over.",
], { who: "p", tier: 2 });
SBXR.add("pbp.endinn", ["After {i}, ", "Through {i}, ", "{I} in the books: ", "{I} innings done: ", "At the end of {i}, ", "{I} complete: "], { who: "p", tier: 3 });
SBXR.add("pbp.midinn", ["Middle of the {inning}: ", "Halfway through the {inning}, ", "At the break in the {inning}, ", "Heading to the bottom of the {inning}, ", "Mid-{inning}: "], { who: "p", tier: 3 });
SBXR.add("pbp.newinning", [
  "We head to the {nexthalf} of the {nextinning}.",
  "On to the {nextinning}.",
  "Here comes the {nexthalf} of the {nextinning}.",
  "And we move along to the {nextinning} inning.",
  "Let's go to the {nexthalf} of the {nextinning}.",
  "Coming up, the {nexthalf} of the {nextinning}.",
], { who: "p", tier: 3 });

// ---- The score ({lead} {hi} {trail} {lo}; a tie is {a}) ----
SBXR.add("pbp.score.lead", [
  "{lead} {hi}, {trail} {lo}.",
  "It's {lead} {hi}, {trail} {lo}.",
  "{lead} lead it, {hi} to {lo}.",
  "The score: {lead} {hi}, {trail} {lo}.",
  "{lead} on top, {hi} to {lo}.",
  "{hi} to {lo}, {lead}.",
  "The {lead} are up {hi} to {lo}.",
  "{lead} in front, {hi} to {lo}.",
  "That makes it {lead} {hi}, {trail} {lo}.",
  "{trail} trail it, {lo} to {hi}.",
  "{lead} {hi}, and the {trail} with {lo}.",
  "We've got {lead} {hi}, {trail} {lo}.",
], { who: "p", tier: 3 });
SBXR.add("pbp.score.tie", ["We're tied at {a}.", "All even, {a} to {a}.", "It's a tie game, {a} apiece.", "Knotted up at {a}.", "{A} all.", "Dead even at {a}."], { who: "p", tier: 3 });
SBXR.add("pbp.score.homer", ["The good guys are up, {hi} to {lo}!", "Your {home} lead it, {hi} to {lo}!", "{hi} to {lo}, and the home folks are happy."], { who: "p", tier: 3 });
SBXR.add("pbp.final", ["And that's the ballgame! Final score: {score}", "That'll do it! Final: {score}", "Ballgame! The final: {score}"], { who: "p", tier: 3 });
SBXR.add("pbp.error.side", ["And that'll be an error on the {team}.", "Error charged to the {team}."], { who: "p", tier: 3 });
