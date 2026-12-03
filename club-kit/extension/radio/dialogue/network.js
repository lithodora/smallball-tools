// 📻 SmallBall Radio dialogue · the network (between games: station IDs, scores, the league)
// Lines Mack and Dewey use while the radio is on away from a game or between innings, around the news the radio
// builds from SmallBall pages you already have open (finals, the Hill, tournaments, standings, training).
// {park} the ballpark, {where} a league, {dp} "this morning" and so on.

SBXR.set("net", {
  station: ["You're listening to SmallBall Radio, your home for baseball around the league.","This is SmallBall Radio. Mack Ramsey and Dewey Seeds, keeping you company.","You're tuned to SmallBall Radio. No sponsors, no static, just ball.","SmallBall Radio: scores, stories and the occasional hot dog.","SmallBall Radio, all baseball, all the time. Well, most of the time."],
  stationC: ["And I'm Dewey Seeds. Stay with us.","Don't touch that dial, folks.","We'll be here all day. Literally. They locked the door."],
  openBrowse: ["Hello again, everybody, and welcome to SmallBall Radio. Mack Ramsey here with Dewey Seeds, with scores and news from all around the league.","Good to have you with us on SmallBall Radio. Mack Ramsey and Dewey Seeds, bringing you the scores, the standings and everything in between."],
  openTrain: ["Welcome to SmallBall Radio. We're out at the practice field today, keeping an eye on the workouts, with scores from around the league.","SmallBall Radio, coming to you from the practice field. Let's see who's putting in the work."],
  openC: ["Good to be here, Mack. I brought snacks for the scoreboard.","Let's get to it, Mack. I've got a whole notebook of scores. Mostly doodles, but some scores.","Mack, I'm ready. I've had three coffees and a hot dog. Breakfast of champions."],
  transOut: ["Let's take a quick look at what's happening elsewhere around SmallBall.","While they change sides, let's check in around the league.","Time for a quick trip around the league.","Let's check the out-of-town scoreboard."],
  transBack: ["And now, back to the action here at {park}.","Back to the ballgame here at {park}."],
  transBack0: ["And now, back to the action.","Back to our ballgame.","And that's the news. Back to the ballpark."],
  transNext: ["Elsewhere around the league...","Meanwhile, around SmallBall...","In other news...","Here's another one for you."],
  postgame: ["That's it from the ballpark. Let's head around the league.","That one's in the books. Let's see what's happening elsewhere around SmallBall."],
  scoreOpen: ["Let's run through the scoreboard.","Here's a look at some finals from around the league.","Scoreboard time, folks."],
  finalOpen: ["We have a final coming in from {where}...","A final just came across the wire from {where}...","Got a final for you from {where}..."],
  handoffHill: ["Dewey, we've got some interesting results coming in from the Hill {dp}.","Dewey, what's the word from the Hill {dp}?"],
  handoffTour: ["Dewey, you've got some tournament news for us.","Dewey, what's happening in the tournaments?"],
});

// Dewey reacting to a piece of news (the key is the kind of news)
SBXR.set("react", {
  "blowout": [
    "That one got out of hand early, Mack.",
    "That's not a ballgame, that's a demolition.",
    "Somebody check on the losing dugout. Bring cookies."
  ],
  "shutout": [
    "A shutout! Somebody give that pitcher a nap.",
    "Zero runs. You don't see a bagel like that every day, Mack."
  ],
  "close": [
    "One run. That's baseball at its finest, Mack.",
    "Down to the wire. I've got no fingernails left."
  ],
  "slug": [
    "Lot of runs in that one. The scoreboard operator needs a raise.",
    "Somebody check the fences for leaks."
  ],
  "mineW": [
    "That's how we like it, Mack!",
    "Put that one on the fridge!",
    "Good guys win! I love it when that happens."
  ],
  "mineL": [
    "You can't win 'em all. You can try, though.",
    "We'll get 'em next time, Mack.",
    "Shake it off. There's always another game in SmallBall."
  ],
  "hill": [
    "The Hill's a tough place to live, Mack. Ask anybody who's been knocked off it.",
    "King of the Hill. I'd settle for king of the snack bar.",
    "Everybody wants a piece of the top of the Hill."
  ],
  "tour": [
    "Tournament baseball, Mack. Everybody's a little more nervous.",
    "Bring your best club, folks. And a sandwich."
  ],
  "cagehr": [
    "Get out the measuring tape!",
    "That one's going to need a search party.",
    "Somebody tell the neighbors to duck.",
    "Batting practice, game day, doesn't matter. Gone is gone."
  ],
  "cagehard": [
    "Hit the snot out of that one.",
    "Listen to that bat, folks.",
    "That's a frozen rope.",
    "He squared that one up."
  ],
  "cagelong": [
    "Longest ball of the practice so far.",
    "That's the new mark for the day, folks.",
    "Nobody's hit one further today."
  ],
  "tpgood": [
    "That's a good rate of return, Mack. My bank should be so lucky.",
    "Points for the pie. That's efficient training."
  ],
  "tpslow": [
    "TP goes out, points come back. Slowly. Like my retirement account.",
    "Patience, folks. The pie pays off eventually."
  ],
  "tpdry": [
    "Somebody get those men a nap and a sandwich.",
    "Rest area's going to be crowded, Mack.",
    "Out of gas. Happens to the best of us. Happens to me by lunch."
  ],
  "train": [
    "Hard work pays off, Mack. That's what they tell me. I've never checked.",
    "That's the kind of session a trainer dreams about.",
    "Every point counts. Ask anybody stuck one point short of a star.",
    "Somebody's been doing their homework on the practice field."
  ],
  "stand": [
    "Standings don't lie, Mack. They exaggerate a little, but they don't lie.",
    "It's a long season. Unless it's almost over. Then it's a short season."
  ]
});

// Mack and Dewey between stories
SBXR.conv("net.banter", [
  [["c","Mack, how many games are going on around the league right now?"],["p","More than I can count, Dewey."],["c","So, four?"]],
  [["p","Dewey, you ever think about training your own club again?"],["c","Every day, Mack. Then I lie down until it passes."]],
  [["c","I love a good scoreboard, Mack. All those numbers."],["p","Most of them are runs, Dewey."],["c","That's what I love about them."]],
  [["p","Quiet stretch around the league, folks."],["c","Quiet's good, Mack. Quiet means everybody's training."],["p","Or napping."],["c","Or training while napping. The SmallBall way."]],
  [["c","What's the best part of a SmallBall day, Mack?"],["p","The first pitch."],["c","Wrong. Lunch."]],
  [["p","If you're just tuning in, this is SmallBall Radio."],["c","And if you've been here a while, thank you. Seriously. Go stretch your legs."]],
  [["c","Mack, do you think the players can hear us?"],["p","No, Dewey."],["c","Good. I said some things about the left fielder."]],
  [["p", "Lot of baseball being played around SmallBall today, Dewey."], ["c", "Every club, every league. Somebody's always on the field."], ["p", "That's the nice thing about this game. It never really stops."]],
  [["c", "Mack, what do you look for first in a box score?"], ["p", "Hits and errors, Dewey. Runs tell you who won. Hits and errors tell you how."]],
  [["p", "If you're training a club right now, take a breath."], ["c", "And maybe a sandwich."], ["p", "A sandwich never hurt anybody's star count."]],
  [["c", "I tried to keep track of every score in the league once, Mack."], ["p", "How far did you get?"], ["c", "Lunch."]],
  [["p", "Dewey, what makes a good club?"], ["c", "Patience, Mack. You build it one point at a time."], ["p", "And the pie?"], ["c", "The pie is a separate conversation. A long one."]],
  [["c", "You know what I love about the standings, Mack?"], ["p", "What's that?"], ["c", "Somebody's always on top, and somebody's always about to be."]],
  [["p", "We'll keep the scores coming, folks."], ["c", "As fast as they come in. Faster, if Mack talks quickly."]],
  [["c", "Mack, do you ever root for the underdog?"], ["p", "Every broadcast, Dewey. Quietly."], ["c", "Me too. Loudly. They took my bell away."]],
  [["p", "Some long winning streaks out there right now."], ["c", "And some long losing ones. Hang in there, folks. Every streak ends."], ["p", "That's the good news and the bad news."]],
  [["c", "Mack, if you could manage any club in the league, which one?"], ["p", "One with a good shortstop."], ["c", "That's all of them, if you ask the shortstops."]],
  [["p", "Dewey, your favorite time of the season?"], ["c", "The start, when everybody's tied."], ["p", "And the end?"], ["c", "The end is for the people who won."]],
  [["c", "I talked to a manager this morning, Mack."], ["p", "What did he say?"], ["c", "He said his lineup's set. Then he changed it four times while I was standing there."]],
  [["p", "A lot of clubs moving up and down the leagues this time of year."], ["c", "It's like an elevator, Mack. Some go up, some go down, and some just stand there pressing buttons."]],
  [["c", "Mack, how do you remember all those team names?"], ["p", "I write them down, Dewey."], ["c", "Oh. I just make them up and hope."]],
  [["p", "We're coming to you from the booth, as always."], ["c", "Same booth, same chairs, same mystery stain on the carpet."], ["p", "We don't talk about the stain."]],
  [["c", "You know who doesn't get enough credit in SmallBall, Mack?"], ["p", "Who?"], ["c", "The trainers. Every star out there started as a point somebody earned."]],
  [["p", "Dewey, what's the best advice you ever got about baseball?"], ["c", "Keep your eye on the ball."], ["p", "Good advice."], ["c", "It was from my eye doctor. He meant something else."]],
  [["c", "I checked the scoreboard twice, Mack."], ["p", "Anything change?"], ["c", "Yes. I was looking at it upside down the first time."]],
  [["p", "If your club's on the field right now, good luck out there."], ["c", "And if it isn't, good luck anyway. Luck is free."]],
  [["c", "Mack, why do you think people love baseball?"], ["p", "Because anything can happen on any pitch, Dewey."], ["c", "And because of the hot dogs."], ["p", "That's a close second."]],
  [["p", "Plenty of close games around the league today."], ["c", "One-run games, Mack. Those are the ones you remember."]],
  [["c", "Mack, I've got a theory about the leagues."], ["p", "Let's hear it."], ["c", "The higher the number, the lower the league."], ["p", "That's not a theory, Dewey. That's how it works."], ["c", "Then I'm right."]],
  [["p", "Dewey, any clubs you're watching this week?"], ["c", "All of them, Mack. It's my job. Some of them I watch with one eye closed."]],
  [["c", "I took a nap during the last scoreboard update."], ["p", "We noticed."], ["c", "Did I miss anything?"], ["p", "The scoreboard update."]],
  [["c", "Mack, do you prefer pitching or hitting?"], ["p", "A good pitchers' duel, Dewey."], ["c", "I like a slugfest. More things to yell about."]],
  [["p", "News from around the league coming up."], ["c", "Good news, I hope."], ["p", "News, Dewey. We'll find out what kind."]],
  [["c", "Mack, what's the hardest league to win?"], ["p", "Whichever one you're in at the moment."], ["c", "That's very wise."], ["p", "It's also true."]],
  [["p", "Some clubs out there are resting today."], ["c", "Even ballplayers need a day off, Mack."], ["p", "So do broadcasters."], ["c", "Don't give them ideas."]],
  [["c", "I made a prediction this morning, Mack."], ["p", "How's it looking?"], ["c", "I predicted it would be morning. Nailed it."]],
  [["p", "Dewey, what's the best thing about a doubleheader?"], ["c", "Two games, one hot dog line."], ["p", "Efficient."]],
  [["c", "Mack, if you weren't on the radio, would you listen to us?"], ["p", "Every day, Dewey."], ["c", "That's nice of you."], ["p", "I'd want to know what you were going to say next. Nobody does."]],
  [["p", "Plenty going on around SmallBall. Let's get to it."], ["c", "Let's. I've been sitting here for twenty minutes waiting to say let's."]],
  [["c", "Somebody wrote in to the station, Mack."], ["p", "What did they say?"], ["c", "They asked if I'm a real person."], ["p", "And?"], ["c", "I said I'd get back to them."]],
  [["p", "Dewey, the season goes by fast, doesn't it?"], ["c", "It does, Mack. One day you're in First League, the next day you're in First League again."]],
  [["c", "Mack, what's your favorite stat?"], ["p", "On-base percentage, Dewey. You can't score if you don't get on."], ["c", "Mine's hot dogs per inning. It's a personal stat."]],
  [["p", "Good afternoon to everybody listening around the league."], ["c", "And good morning to anybody who just woke up. And good night to anybody going to bed. We cover all of it."]],
  [["c", "Mack, I've decided I'm a big fan of the scoreboard."], ["p", "You said that already."], ["c", "I'm a very big fan."]],
], { topic: "talk" });

// More station IDs and transitions (in addition to the ones above)
SBXR.add("net.station", [
  "You're listening to SmallBall Radio. Thanks for spending part of your day with us.",
  "SmallBall Radio, keeping an ear on every league.",
  "This is SmallBall Radio, coming to you from the booth with the scores that matter to you.",
], { who: "p", tier: 2 });
SBXR.add("net.transNext", ["Let's keep going around the league.", "Here's another one from around SmallBall.", "A little more news for you."], { who: "p", tier: 2 });
