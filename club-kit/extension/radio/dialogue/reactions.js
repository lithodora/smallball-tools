// 📻 SmallBall Radio dialogue · reactions (Dewey Seeds, and Mack's home-team needle)
// What Dewey says right after a play. Most are a knowledgeable color man's take with a smile; a few are just silly.
// "color.<play>" is chosen by the play Mack just called. Same accuracy rule as the play-by-play: nothing about where
// the ball went unless the game showed it. {n} batter, {h} his hits today, {s} a streak count, {mph} the gun,
// {team} a club, {ft} feet.

SBXR.add("color.hr", [
  "Tell that baseball to send us a postcard!",
  "Somebody in the parking lot just lost a windshield.",
  "That ball's got frequent flier miles now, Mack.",
  "He didn't just hit it. He evicted it.",
  "I'd like to apologize to that baseball on behalf of all of us.",
  "That's what happens when you leave one where he can reach it.",
  "He was looking for that pitch, Mack. And he found it.",
  "No doubt about that one from the moment it left the bat.",
  "You can't defend that. You just watch it go.",
  "That's the swing he's been working on. Full extension.",
  { t: "Squared it up. When he does that, there's no park big enough.", needs: "squared" },
  { t: "{ft} feet. That's a long way to carry a baseball.", needs: "ft" },
  { t: "He pulled that one with authority, Mack.", needs: "pulled" },
  { t: "Opposite field power. That's a strong man.", needs: "oppo" },
]);
SBXR.add("color.3b", [
  "Triples are the most fun thing in baseball, and I will not be taking questions.",
  "{n}'s running like the buffet's about to close.",
  "I haven't moved that fast since the ice cream truck in nineteen eighty-seven.",
  "You need speed and a little nerve for a triple. He's got both.",
  "Ninety feet from home with less than two outs is a nice place to be, Mack.",
  "Never stopped thinking three out of the box. That's good baserunning.",
  "The rarest hit there is. Enjoy it, folks.",
]);
SBXR.add("color.2b", [
  "{n} is seeing it like a beach ball today.",
  "Doubles win ballgames, Mack. So do triples. And runs. I've said too much.",
  "That puts a man in scoring position. That's the whole idea.",
  "He hit that one hard. Two bases, no argument.",
  "A double changes the inning, Mack. Now one single scores him.",
  "Good piece of hitting. He stayed on it.",
  { t: "He squared that up. That's as good as contact gets.", needs: "squared" },
  { t: "Pulled it with some authority. That's his power side.", needs: "pulled" },
  { t: "Took it the other way. You love to see a hitter use the whole field.", needs: "oppo" },
]);
SBXR.add("color.1b", [
  "A single's a single. Doesn't have to be pretty, just has to be on first.",
  "That'll play. They don't ask how, they ask how many.",
  "Keep the line moving, Mack. That's how innings get started.",
  "Good at-bat, and he's rewarded.",
  "Nothing fancy. Just a professional piece of hitting.",
  "Now the pitcher has to think about a runner. Everything changes.",
  { t: "Out in front of it, and it still finds a spot. Sometimes you need a little luck.", needs: "early" },
  { t: "He was late on it, and it still found grass. I'll take it.", needs: "late" },
  { t: "He went with the pitch. That's textbook.", needs: "oppo" },
]);
SBXR.add("color.multi", [
  "That's {h} hits for {n} today. Somebody check that bat for a permit.",
  "{n} is locked in. He could hit a pea with a pool noodle right now.",
  "{h} hits today for {n}. He's seeing it well.",
  "{n} has {h} hits. Pitchers are going to have to find something new.",
  "That's {h} for {n}. He's having himself a day, Mack.",
]);
SBXR.add("color.k", [
  "Sit down, son. The bench has snacks.",
  "He swung at that like it owed him money.",
  "That pitch had more moves than my uncle at a wedding.",
  "He was guessing, and he guessed wrong.",
  "The pitcher's got him off balance today.",
  "Good pitcher's pitch there. Nothing to hit, and he went after it.",
  "That's the third strike the pitcher wanted to throw.",
  "He's going to want that one back, Mack.",
]);
SBXR.add("color.kstreak", [
  "That's {s} strikeouts in a row. The fans are fanning themselves.",
  "{s} straight punchouts. Somebody tell the hitters the ball is round.",
  "{s} in a row by strikeout. The pitcher's in a groove.",
  "That's {s} straight strikeouts, Mack. He's dealing.",
]);
SBXR.add("color.kc", [
  "Caught looking. That's the baseball version of watching the bus pull away.",
  "He'll be thinking about that one in the shower tonight.",
  "With two strikes, you've got to protect, Mack. He didn't.",
  "He thought it was a ball. The umpire didn't.",
  "Froze him. That's a pitcher who knows what he's doing.",
]);
SBXR.add("color.bb", [
  "A walk's as good as a hit, unless you're trying to impress somebody.",
  "Free pass. Like the mints at the front desk.",
  "Good eye. He didn't chase.",
  "Walks come back to haunt you, Mack. Ask any pitching coach.",
  "That's a patient at-bat. He made the pitcher work.",
  "Now there's traffic. The pitcher has to work from the stretch.",
]);
SBXR.add("color.fly", [
  "Can of corn.",
  "Hung up there long enough to file taxes.",
  "Got under it a little. That's a fly ball out.",
  "Plenty high, not enough far.",
  "Routine fly ball. The outfielder barely had to move.",
]);
SBXR.add("color.line", [
  "Hit it hard, right at somebody. Cruel game, Mack.",
  "Atom ball. Nothing you can do.",
  "Hard contact, no reward. That happens.",
  "He'll take that swing every time. It just found a glove.",
]);
SBXR.add("color.ground", [
  "Rolled over that one.",
  "Routine as a Tuesday.",
  "That's the ground ball the pitcher was looking for.",
  "Topped it. Not much he could do with that pitch.",
]);
SBXR.add("color.pop", [
  "That's a souvenir for nobody.",
  "Just missed it. A fraction lower and it's a line drive.",
  "Popped up. He got under that one.",
  "Pop-ups are a pitcher's way of saying thank you.",
]);
SBXR.add("color.score2", [
  "Here they come! Run, run, run!",
  "Crooked number! I love a crooked number.",
  "Rally caps, everybody!",
  "That's a big hit with men on, Mack. That's what wins games.",
  "Two-out hits, runs in. That's how you build a lead.",
]);
SBXR.add("color.miscue", [
  "Whoa! The glove went one way and the throw went the other.",
  "That'll be an awkward film session tomorrow.",
  "You can't give a good club extra outs, Mack.",
  "Errors happen. The question is whether they cost you.",
  "That one will sting if a run comes around.",
]);
SBXR.add("color.dp", [
  "Twin killing! A pitcher's best friend.",
  "Two for the price of one. Very economical.",
  "That's the ground ball you want with a man on first.",
  "Double play gets the pitcher out of trouble. Big turn.",
  "Two outs on one pitch. The pitcher will take that every time.",
]);
SBXR.add("color.clean", [
  "Quick inning. I couldn't even finish my hot dog.",
  "In and out. Like me at the dentist.",
  "One, two, three. Efficient.",
  "The pitcher is in control right now.",
  "Nothing doing that half. Good defense, good pitching.",
]);
SBXR.add("color.big", [
  "The {team} are batting around like it's batting practice!",
  "Somebody get the bullpen on the phone. Landline, cell phone, carrier pigeon, anything.",
  "That's a big inning for the {team}. That changes the game.",
  "The {team} put up a crooked number. That's how you take control.",
]);
SBXR.add("color.stranded", [
  "Runners left aboard. You hate to see it.",
  "All dressed up and nowhere to go.",
  "Men on, nobody home. That's a missed chance.",
  "They had the pitcher on the ropes and let him off.",
]);
SBXR.add("color.milestone", ["That's a first, Mack! Somebody grab that ball for the trophy case.", "Firsts are special. Ask me about my first mustache. Actually, don't.", "First time for everything, and that was it."]);
SBXR.add("color.slow", [
  "{mph} miles an hour. My mailman throws harder than that.",
  "{mph}. You could read the stitches on that one. You could read a novel.",
  "{mph} on the gun. That's not a fastball, that's a suggestion.",
  "{mph}. Changing speeds keeps a hitter honest.",
]);
SBXR.add("color.fast", [
  "{mph}! That's gas!",
  "{mph}. You hear that pop? That's a grown man's fastball.",
  "{mph} on the gun. That'll get your attention.",
  "{mph}. Not a lot of time to decide at that speed.",
]);
SBXR.add("color.full", [
  "Full count. This is where legends are made. Or not. Usually not.",
  "Payoff pitch coming. I can't look. I'm looking.",
  "Three and two. The pitcher can't afford ball four, and the hitter has to protect.",
  "Full count. Everything's on the line on this pitch.",
]);
SBXR.add("color.starLow", ["{s} stars. I've had Yelp reviews with more stars than that.", "{s} stars, Mack. He's here for the snacks.", "A {s} star hitter. Somebody's cousin needed a job."]);
SBXR.add("color.starHigh", ["{s} stars. That's a grown man, Mack.", "{s} stars. Pitchers have nightmares about this guy.", "{s} stars. Pitch around him. Pitch around the whole zip code."]);
SBXR.add("color.errors", ["That's {e} errors for the {team} today. Somebody check those gloves for holes.", "Error number {e} for the {team}. The infield has turned into a slip and slide.", "{e} errors for the {team}. That's giving away outs."]);
SBXR.add("color.pitches100", ["That's a hundred pitches in this one, Mack. My arm hurts just watching.", "Pitch number one hundred. Somebody bring that man a bucket of ice."]);
SBXR.add("color.hrCount", ["That's {n} homers in this one. Somebody tell the grounds crew to check the fences.", "Homer number {n} today. Lock up your windshields.", "{n} home runs in this game, Mack. The ball is flying today."]);
SBXR.add("color.final", ["All sales final, folks. Some things never change.", "Drive home safe, everybody. Tip your hot dog guy.", "That's a wrap. I'm going to go find my car. I parked it somewhere.", "Good ballgame, Mack. Good ballgame.", "And that's baseball. See you next time, folks."]);
SBXR.add("color.intro", [
  "Mack, I've got a good feeling about this one. Then again, I had a good feeling about the gas station sushi.",
  "I stretched, I hydrated, and I'm wearing my lucky socks. Both of them.",
  "Somebody parked in my spot again, Mack, so you know I'm fired up.",
  "Good to be here, Mack. Let's see some baseball.",
  "I've done my homework on both clubs, Mack. Then I ate it. Long story.",
]);
// The first time something has ever happened ("* FIRST:" in the play log)
SBXR.add("color.first", ["And that's a first, by the way. Write it down."]);

// Mack bleeds home-team colors (only with Mack: Home-team homer). {n} batter, {team} a club.
SBXR.add("needle.visBatter", ["Here's {n}. His batting average is more of a rumor, really.", "{n} steps in. Folks, great time to grab a hot dog.", "Here comes {n}. Keep your expectations low and you'll never be disappointed.", "{n} for the visitors. Nothing to worry about here."], { who: "p" });
SBXR.add("needle.homeBatter", ["Here's {n}. Let's go, {team}!", "{n} to the plate. This guy rakes, Dewey.", "{n} steps in, and the home crowd is on its feet. Well, some of it.", "Here's {n}. Big spot for the home team!"], { who: "p" });
SBXR.add("needle.visOut", ["Sit down, {n}. And stay down.", "That swing was ugly as hell, and I say that with love. I don't.", "Shocking. Truly nobody saw that coming.", "And the visitors go quietly. As they should."], { who: "p" });
SBXR.add("needle.visClean", ["And the {team} go down in order. Drive safe, fellas. Watch for potholes on the way out.", "One, two, three for the {team}. Somebody check if their bus is still running."], { who: "p" });
SBXR.add("needle.visHit", ["Even a broken clock, Dewey.", "Fine. Good for him, I guess.", "Lucky. That's all that was."], { who: "p" });
SBXR.add("needle.homeHit", ["That's how we do it around here!", "Oh, the {team} smell blood now!", "Yes sir! Put it on the fridge!"], { who: "p" });
