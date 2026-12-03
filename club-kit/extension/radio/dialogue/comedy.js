// 📻 SmallBall Radio dialogue · the Comedy booth (Booth humor: Comedy)
// Deadpan. Dewey says something absurd with total confidence, and Mack plays it straight, agrees without
// questioning it, or lets it sit. Puns, misunderstandings and unexpected conclusions; nothing crude, nothing mean.
// None of this plays with Booth humor: Classic (the default). The booth keeps a cooldown between routines and puts
// baseball between them, so a game stays a ballgame with jokes in it, not the other way round.
//
//   comedy          a routine for a quiet moment (any game situation).
//   comedy.sit      a routine set off by something that really happened. trig names the event (see TRIGGERS in
//                   radio.js); needs names what must be true on screen. A joke never invents an event.
//   comedy.obs      a one-line observation from Dewey. resp lists the kinds of answer that suit it (responses.js);
//                   the booth answers some of them and lets the rest sit.
// Placeholders: {player} the man who just scored, {n} batter, {pitcher}, {phand} "left"/"right", {team}, {park}.

SBXR.conv("comedy", [
  // ---- from the brief, as written ----
  [["c", "Did you know running from second to third base takes longer than running from first to second base?"], ["p", "Really? Why is that, Dewey?"], ["c", "Yeah, because there's a shortstop in the middle."]],
  [["c", "Why does a pitcher raise one leg when he throws the ball?"], ["p", "If he raised both legs, he would fall down."]],
  [["c", "Do you think the largest diamond in New York City is at Yankee Stadium?"], ["p", "No, the diamond itself is standardized across every ballpark."]],
  [["c", "I just read this great book about coal diggers who played baseball."], ["p", ["Really? What was it called?", "I didn't know you could read."]], ["c", "It was called The Miner Leaguers."]],
  [["c", "Did you know Pavarotti was an amazing baseball player?"], ["p", "The opera singer?"], ["c", "They say he had a perfect pitch."], ["p", "I think he had perfect pitch."], ["c", "Yeah, that's what I said."]],
  [["c", "If bowling and baseball were combined into one sport, would strikes be good or bad?"], ["p", "That's a real conundrum, Dewey."], ["c", "Oh, I hope not. My uncle had a conundrum in his backyard last summer. Took three guys and a chainsaw just to get it out of the yard."]],
  [["c", "Did you know I pitched one game once?"], ["p", "I didn't know that."], ["c", "Coach came to the mound to take me out of a game. I told him I wasn't tired. He said, \"Yeah, but the outfielders are.\""]],
  [["c", "Why do they call it the warning track?"], ["p", "It warns the outfielder that he's approaching the wall."], ["c", "Wouldn't a wall do that?"], ["p", "Eventually, Dewey."]],
  [["c", "My uncle had a bullpen."], ["p", "Was he a baseball coach?"], ["c", "No. Farmer. Very literal man."]],

  // ---- more in the same spirit ----
  [["c", "Mack, I finally figured out why they call it a fly ball."], ["p", "Go ahead."], ["c", "Because it's not a bird."], ["p", "That's one way to get there."]],
  [["c", "I asked the groundskeeper how he keeps the infield so flat."], ["p", "What did he say?"], ["c", "He said he rolls with it."]],
  [["c", "Mack, how many outs are in an inning?"], ["p", "Six, Dewey. Three for each side."], ["c", "That seems like a lot of outs for one inning."], ["p", "It's been that way for over a hundred years."], ["c", "Somebody should look into it."]],
  [["c", "I tried to steal home once."], ["p", "How did it go?"], ["c", "I made it as far as the parking lot. They found the plate in my trunk."]],
  [["c", "Did you know the catcher is the only player who faces the other way?"], ["p", "That's true, Dewey."], ["c", "I think he's just shy."]],
  [["c", "Mack, what's the difference between a sinker and a slider?"], ["p", "A sinker drops, a slider moves sideways."], ["c", "So one is sad and one is shy."], ["p", "We'll go with that."]],
  [["c", "My doctor told me to watch my cholesterol."], ["p", "Good advice, Dewey."], ["c", "So I put it in the seat next to me. It's having a great time."]],
  [["c", "I bought a baseball signed by the whole team, Mack."], ["p", "Which team?"], ["c", "I don't know. They all have terrible handwriting."]],
  [["c", "Why do they call it home plate?"], ["p", "Because that's where the runner is trying to get back to."], ["c", "Then why does nobody ever stay there?"], ["p", "They score, Dewey. Then they sit down."], ["c", "Seems like an odd way to treat your home."]],
  [["c", "I think the umpire and I would get along, Mack."], ["p", "Why's that?"], ["c", "He also likes to stand behind people and make decisions."]],
  [["c", "Mack, do you know why the batter's box is a rectangle?"], ["p", "I do not."], ["c", "Me neither. I was hoping you did."]],
  [["c", "Did you know the seams on a baseball are sewn by hand?"], ["p", "That's right, Dewey. A hundred and eight double stitches."], ["c", "I tried to sew a button on once. It took me a hundred and eight tries."]],
  [["c", "I've decided to become a switch hitter, Mack."], ["p", "That's a big change."], ["c", "I'm starting with the light switch. Working my way up."]],
  [["c", "Mack, I've been working on my curveball."], ["p", "Is it breaking?"], ["c", "Twice so far. The window and the birdbath."]],
  [["c", "Why are there nine innings in a game?"], ["p", "So everybody gets a fair turn at bat."], ["c", "I thought it was because eight felt rushed."], ["p", "That too."]],
  [["c", "I read that a baseball is about nine inches around."], ["p", "That's right."], ["c", "No wonder they keep missing it. That's tiny."]],
  [["c", "Mack, what do you call a pitcher who throws really hard but has no control?"], ["p", "What, Dewey?"], ["c", "Wild. I asked his catcher. He said a lot of other things too."]],
  [["c", "I'd like to be a pinch hitter someday."], ["p", "Off the bench, late in the game?"], ["c", "No, I'd just like to hit people with pinches. Gently."], ["p", "Let's not."]],
  [["c", "Do you know why first base is always so crowded?"], ["p", "Why's that, Dewey?"], ["c", "It's the first one anybody gets to."], ["p", "Hard to argue with."]],
  [["c", "My cousin played the outfield for years."], ["p", "Which position?"], ["c", "All of them. Nobody else showed up."]],
  [["c", "Mack, what's a can of corn?"], ["p", "An easy fly ball, Dewey."], ["c", "That makes sense. Corn's very easy to catch. It doesn't run."]],
  [["c", "I've been trying to throw a knuckleball, Mack."], ["p", "It's a hard pitch."], ["c", "It's a painful pitch. I've been throwing my knuckles."]],
  [["c", "The organist asked me for a request."], ["p", "What did you pick?"], ["c", "I asked her to play the ballgame. She said that's the players' job."], ["p", "She's not wrong."]],
  [["c", "Mack, if a ball lands on the foul line, is it fair?"], ["p", "It is, Dewey. The line is fair territory."], ["c", "That seems unfair to the line."]],
  [["c", "I read that the infield fly rule is the most misunderstood rule in baseball."], ["p", "It's tricky."], ["c", "I always thought it was about bugs."], ["p", "That's the second most misunderstood rule."]],
  [["c", "Mack, why does the manager wear a uniform?"], ["p", "Tradition, Dewey."], ["c", "I tried wearing a uniform to my old office job."], ["p", "How did that go?"], ["c", "They made me manager."]],
  [["c", "Do you think the ball gets tired, Mack?"], ["p", "They change it out pretty often."], ["c", "That's good. I'd hate for it to get hit like that all day."]],
  [["c", "I tried to catch a foul ball with my hat once."], ["p", "Did it work?"], ["c", "The hat is in the record books. I am not."]],
  [["c", "Mack, why is it called a box score?"], ["p", "Because the numbers go in boxes."], ["c", "I've been looking for the box for twenty years."]],
  [["c", "Mack, I think I know why the ball is white."], ["p", "Go on."], ["c", "So it matches the bases. Easier to find them in the dark."], ["p", "That's not why."], ["c", "It should be."]],
  [["c", "My grandfather was a big believer in the sacrifice bunt."], ["p", "Old school."], ["c", "Very. He bunted at my wedding."]],
  [["c", "I asked the batboy what he wanted to be when he grew up."], ["p", "What did he say?"], ["c", "A bat."]],
  [["c", "Mack, why do players chew so many sunflower seeds?"], ["p", "Something to do in the dugout."], ["c", "I chew them in the booth. Now I have nothing to do in the booth."]],
  [["c", "I'm thinking about a career in umpiring."], ["p", "You'd need to study the rule book."], ["c", "I'd mostly need to study pointing."]],
  [["c", "Mack, why do they call it a seventh inning stretch?"], ["p", "Because folks get up and stretch in the seventh inning."], ["c", "Huh. I always do mine in the fourth."], ["p", "You've been early for years, then."]],
  [["c", "Did you know a baseball has a cork center?"], ["p", "That's right."], ["c", "So technically every home run is a bottle of wine with seams."], ["p", "I don't think that's technically anything."]],
], { humor: "comedy", topic: "ballpark" });

// Routines set off by what just happened. trig is the event; needs is what must be true right now.
SBXR.conv("comedy.sit", [
  // from the brief
  { trig: "tie", needs: "tieScorer", lines: [["c", "{player} must have brought string with him."], ["p", "Why is that, Dewey?"], ["c", "He just tied up the score."]] },
  { trig: "runnerOnFirst", needs: "runnerOnFirst", lines: [["c", "Who's on first?"], ["p", "We don't have time to do that now, Dewey."], ["c", "Who is on first."], ["p", "Exactly."]] },
  { trig: "hand", needs: "pitcherHand", lines: [["c", "I've been scouting that pitcher all afternoon, Mack."], ["p", "What have you learned?"], ["c", "He's {phand}-handed."], ["p", "Anything else?"], ["c", "He's been {phand}-handed all afternoon."]] },
  // more
  { trig: "tie", lines: [["c", "All square, Mack."], ["p", "It's a tie ballgame."], ["c", "I like a tie. Very formal."]] },
  { trig: "tie", lines: [["c", "It's a tie, Mack."], ["p", "It is, Dewey."], ["c", "Somebody should break it."], ["p", "That's the plan for both teams."]] },
  { trig: "leadChange", lines: [["c", "New team in the lead, Mack."], ["p", "The {team} have gone in front."], ["c", "I'd like to welcome them to the lead. Make yourselves at home."]] },
  { trig: "leadChange", lines: [["c", "That lead didn't last long."], ["p", "Leads are like that, Dewey."], ["c", "So is my lunch."]] },
  { trig: "hr", lines: [["c", "That ball's not coming back, Mack."], ["p", "No, it is not."], ["c", "I hope it writes."]] },
  { trig: "hr", lines: [["c", "Mack, what happens to all the home run balls?"], ["p", "Somebody in the stands keeps them."], ["c", "So the fans are just collecting our baseballs."], ["p", "It's a tradition."], ["c", "It's a heist, Mack."]] },
  { trig: "hr", lines: [["c", "I think that ball needed a passport."], ["p", "It left in a hurry."]] },
  { trig: "dp", lines: [["c", "Two outs on one play. That's the economy size."], ["p", "Very efficient, Dewey."]] },
  { trig: "dp", lines: [["c", "Mack, why is it called a twin killing?"], ["p", "Two outs on one play."], ["c", "That's a relief. I was worried about the twins."]] },
  { trig: "kStreak", lines: [["c", "That's a lot of strikeouts in a row, Mack."], ["p", "The pitcher is rolling."], ["c", "If this were bowling, he'd be having a great night."], ["p", "It's not bowling, Dewey."], ["c", "Then it's a great night for somebody else."]] },
  { trig: "kStreak", lines: [["c", "Another strikeout. I'm starting to feel bad for the bats."], ["p", "The bats are fine."], ["c", "They haven't touched anything in a while, Mack. That's lonely."]] },
  { trig: "error", lines: [["c", "I think that ball was slippery."], ["p", "It's the same ball, Dewey."], ["c", "Then the glove was slippery. Something was slippery."]] },
  { trig: "error", lines: [["c", "That'll go in the scorebook as an error."], ["p", "It will."], ["c", "I'd have written it in pencil. Give the man a chance."]] },
  { trig: "fast", lines: [["c", "{mph} on the gun, Mack."], ["p", "That's moving."], ["c", "I've had speeding tickets for less."]] },
  { trig: "slow", lines: [["c", "{mph}, Mack."], ["p", "He's changing speeds."], ["c", "That one changed its mind about halfway."]] },
  { trig: "basesLoaded", needs: "basesLoaded", lines: [["c", "Bases are loaded, Mack."], ["p", "No place to put him."], ["c", "They should build a fifth base. Just for situations like this."], ["p", "That would be a fourth base, Dewey. Home is a base."], ["c", "See, they're already ahead of me."]] },
  { trig: "basesLoaded", needs: "basesLoaded", lines: [["c", "Full house, Mack."], ["p", "Bases loaded."], ["c", "In cards, that beats a straight."], ["p", "In baseball, it beats an empty bases situation."]] },
  { trig: "scoreless", needs: "scoreless", lines: [["c", "Still no runs, Mack."], ["p", "A pitchers' duel."], ["c", "I've seen faster duels in the old movies. They just shoot."], ["p", "Nobody's shooting, Dewey."]] },
  { trig: "scoreless", needs: "scoreless", lines: [["c", "Zero to zero. The scoreboard operator is having a quiet day."], ["p", "Easiest job in the building."], ["c", "He's been holding the same zero for an hour."]] },
  { trig: "blowout", needs: "blowout", lines: [["c", "Mack, is there a mercy rule in this game?"], ["p", "Not in this one, Dewey."], ["c", "Then I'd like to request some mercy personally."]] },
  { trig: "blowout", needs: "blowout", lines: [["c", "This one's gotten away from somebody."], ["p", "It has."], ["c", "If anybody finds it, please return it to the {fteam}."]] },
  { trig: "extras", needs: "extras", lines: [["c", "Extra innings, Mack."], ["p", "Free baseball."], ["c", "I'd like to speak to whoever's paying for it."]] },
  { trig: "extras", needs: "extras", lines: [["c", "Extra innings. I packed one sandwich, Mack."], ["p", "You should have packed two."], ["c", "I did pack two. That was the first one."]] },
  { trig: "park", needs: "parkKnown", lines: [["c", "Nice ballpark, {park}."], ["p", "One of the nicer ones."], ["c", "I'd live here. Mostly in the press box. Near the snacks."]] },
  { trig: "park", needs: "parkShortLeft", lines: [["c", "That left field fence is close, Mack."], ["p", "It's a short porch out there."], ["c", "I've been on porches like that. You can hear the neighbors."]] },
], { humor: "comedy" });

// Dewey's one-liners. Mack answers some of them; the rest just sit there, which is part of it.
SBXR.add("comedy.obs", [
  // from the brief
  { t: "Did you know most baseball games take place at night because bats sleep during the day?", resp: ["dry", "disbelief", "exasperation"] },
  { t: "I read that Dracula was a bat boy when he was young.", resp: ["dry", "disbelief"] },
  { t: "Did you know baseball stadiums get hot after a game because all the fans leave?", resp: ["dry", "disbelief", "ack"] },
  { t: "I have a joke about the pop fly, but it would probably go over your head.", resp: ["exasperation", "dry"] },
  { t: "There are no police on the field in SmallBall because no one ever steals a base.", resp: ["dry", "agree"] },
  // more
  { t: "I've always thought the dugout should have a door. So you can knock before a pitching change.", resp: ["confusion", "dry"] },
  { t: "The infield is a diamond, but nobody's ever proposed with it.", resp: ["dry", "exasperation"] },
  { t: "You know, a sacrifice fly isn't nearly as dramatic as it sounds.", resp: ["agree", "dry"] },
  { t: "I tried to bunt once. The ball was fine. My pride rolled foul.", resp: ["ack", "dry"] },
  { t: "The umpire's brush is for the plate. I asked. He wouldn't do my shoes.", resp: ["dry", "ack"] },
  { t: "I've always wanted to hit for the cycle. I'd settle for riding one.", resp: ["dry", "ack"] },
  { t: "Every pitch is a fresh start, Mack. Unless it's a foul ball. Then it's the same start again.", resp: ["agree", "ack"] },
  { t: "The catcher wears more equipment than anybody on the field, and he's the only one sitting down.", resp: ["agree", "dry"] },
  { t: "I don't trust a baseball. It's got a hundred and eight stitches and it's still always running away.", resp: ["disbelief", "dry"] },
  { t: "If I were a baseball, I'd want to be a foul ball. You get to meet the fans.", resp: ["dry", "ack"] },
  { t: "A ball, a strike and a foul walk into a bar. The count is one and two.", resp: ["exasperation", "dry"] },
  { t: "The pitcher's mound is the only hill in the world where nobody wants to be king for very long. Except here, on the Hill.", resp: ["agree", "ack"] },
  { t: "I think the rosin bag is just there to keep the pitcher company.", resp: ["disbelief", "dry"] },
  { t: "Baseball is the only sport where the defense has the ball.", resp: ["agree", "ack"] },
  { t: "I went to a baseball camp as a kid. We didn't play any baseball. We just camped.", resp: ["confusion", "dry"] },
  { t: "They say the third base coach is the loneliest man on the field. I've seen him. He waves at everybody.", resp: ["dry", "ack"] },
  { t: "A walk-off home run is the only time a man runs around the bases just to get to a party.", resp: ["agree", "dry"] },
  { t: "The batter's eye is the black wall out in center. I've never seen it blink.", resp: ["dry", "confusion"] },
  { t: "My bat has a sweet spot. So does my couch. Only one of them has seen any action this year.", resp: ["exasperation", "dry"] },
  { t: "I think a lot of balks could be prevented if the pitcher just didn't move at all.", resp: ["disbelief", "confusion"] },
  { t: "A ground rule double is just a double that follows the rules. I respect that.", resp: ["dry", "ack"] },
  { t: "They call it a pickoff, but nobody ever picks anything up off the ground.", resp: ["confusion", "exasperation"] },
  { t: "You can't spell outfield without out. You also can't spell it without field. Think about that.", resp: ["exasperation", "dry"] },
  { t: "A changeup is just a fastball that had second thoughts.", resp: ["agree", "dry"] },
  { t: "I asked a pitcher about his slider. He said it's his favorite pitch. Mine is the one that ends the game.", resp: ["agree", "ack"] },
  { t: "The on-deck circle is the only circle in baseball. Everything else is a diamond or a box. Shapes are important.", resp: ["confusion", "dry"] },
  { t: "The ball boy and the bat boy aren't related. I checked.", resp: ["dry", "ack"] },
  { t: "Every catcher I've ever met has very strong opinions about knees.", resp: ["agree", "ack"] },
  { t: "The foul pole is in fair territory. I think that's the most confusing thing I've ever heard. And I've heard me.", resp: ["agree", "dry"] },
  { t: "A balk is a pitch that changed its mind. I relate to that.", resp: ["dry", "ack"] },
  { needs: "noBullpen", t: "There's no bullpen in this game, Mack. One pitcher, all game. My uncle's farm had more pens than this.", resp: ["agree", "dry"] },
  { needs: "pitcherLefty", t: "They call a lefty a southpaw. I've seen him. His paws are no further south than anybody's.", resp: ["disbelief", "confusion"] },
  { needs: "batterLefty", t: "Left-handed hitter. He's a step closer to first base. Lefties have been getting a head start for a hundred years.", resp: ["agree", "ack"] },
  { needs: "twoStrikes", t: "Two strikes. In bowling that'd be a very good start.", resp: ["exasperation", "dry"] },
  { needs: "fullCount", t: "Full count. Which is funny, because I'm also full. I had the nachos.", resp: ["exasperation", "dry"] },
  { needs: "risp", t: "Runner in scoring position. All positions are scoring positions if you believe in yourself.", resp: ["disbelief", "dry"] },
  { needs: "scoreless", t: "Still nothing on the scoreboard. They could save a lot of light bulbs.", resp: ["dry", "ack"] },
], { who: "c", humor: "comedy", topic: "ballpark" });

// Mack delivers the punchline himself now and then (Dewey sets him up).
SBXR.conv("comedy.mack", [
  [["c", "Mack, why are baseball games so long?"], ["p", "Nine innings, Dewey. Plus your questions."]],
  [["c", "What's the hardest thing in baseball, Mack?"], ["p", "Hitting a round ball with a round bat, square."], ["c", "That's deep."], ["p", "So is center field."]],
  [["c", "Mack, did you play ball growing up?"], ["p", "Second base."], ["c", "Were you any good?"], ["p", "I was on second more often than most. Usually by accident."]],
  [["c", "Mack, if you could have one superpower in baseball, what would it be?"], ["p", "Getting a word in edgewise."], ["c", "Oh, that's a good one. I'd want to fly. Like a ball."]],
  [["c", "I think I'd make a good closer, Mack."], ["p", "You close every broadcast."], ["c", "That's what I'm saying."], ["p", "Usually at the snack bar."]],
  [["c", "What's the secret to a long career in broadcasting, Mack?"], ["p", "Patience, Dewey. Mostly with my partner."]],
], { humor: "comedy", topic: "talk" });
