// 📻 SmallBall Radio dialogue · the guests in the booth
// Chet Lambert treats the broadcast as a quiz show, and he knows his baseball. Brock Callahan relates everything to
// himself, and once in a while says something useful. Gary Plainfield states the obvious with complete authority.
// Each can be switched off in the Radio settings.
//
// lines.<play> is what the guest says after that play (hr, 3b, 2b, 1b, k, bb, dp, out, any = a quiet moment).
// know is real baseball from the guest, in his own manner; needs gates it to the right situation (see NEEDS).
// roast is how Mack or Dewey answers him: it only plays as the answer to a guest line that was actually heard.

SBXR.set("guests", {
  quiz: {
    name: "Chet Lambert", pitch: 1.18, rate: 1,
    intro: ["p", "Joining us in the booth, the host of television's longest running quiz show, Chet Lambert."],
    hello: "Thank you, Mack. And remember, folks: please phrase your cheers in the form of a question.",
    lines: {
      hr: [
        "Ballparks for one thousand. What is... gone?",
        "The answer: four hundred feet and a souvenir. The question: what is a home run?",
        "Round Trippers for eight hundred. The batter touches all four bases and nobody can stop him. What is a home run? Correct.",
      ],
      "3b": ["Rare Hits for one thousand: three bases, one swing. What is a triple? The board is yours."],
      "2b": ["Extra Bases for four hundred. What is a double? You're on a roll."],
      "1b": ["Singles for two hundred. What is a base hit? Correct, but it's a small amount."],
      k: [
        "The answer: three strikes. The question: what is, sit down?",
        "Ooh, I'm sorry. We were looking for 'make contact.'",
        "Strikeouts for six hundred. What is... no? I'm sorry, time's up.",
      ],
      bb: ["Four balls. What is a walk? Correct, and you control the board."],
      dp: [
        "It's a Daily Double! Two outs on one play!",
        "Two outs, one ground ball. What is the pitcher's best friend? Correct.",
      ],
      out: [
        "What is a can of corn? Correct, for two hundred.",
        "The category is Routine Outs. Nobody buzzed in.",
      ],
      any: [
        "Let's check the scores. Mack, you're doing well. Dewey, you're in the negatives.",
        "Fun fact about our next batter: he once ate a sandwich.",
        "SmallBall History for five hundred: this man still owns club number one. Who is the Commish?",
        "Glossary for three hundred: a club marked Zz. What is... asleep, and probably an easy win?",
        "Old Trainers for two hundred: the trainer that was free on Fridays. What is the DT?",
        "Potent Potables... I'm sorry, Potent Pies. What is Training Potential?",
        "SmallBall Slang for four hundred: wins First League, vanishes the next season. What is knuckle dusted?",
        "Defunct Ballparks for six hundred: discontinued in oh-four, and yet here we are. What is Letterbox Park?",
        "SmallBall Merchandise for one thousand: twenty-seven thousand dollars, does not exist. What is the SmallBall Bug?",
        "Baseball Numbers for four hundred: sixty feet, six inches. What is the distance from the mound to the plate?",
        "Rules for six hundred: the line is fair. What is, a ball on the foul line counts? Correct.",
      ],
    },
    know: [
      { needs: "fullCount", t: "Full Counts for eight hundred. The pitcher can't afford ball four, and the hitter has to protect. What is the most honest pitch of the at-bat?" },
      { needs: "dpSituation", t: "Infield Strategy for six hundred: a runner on first, fewer than two outs. What is a double play chance? The pitcher wants a ground ball." },
      { needs: "sacFly", t: "Situational Hitting for four hundred: a runner on third, fewer than two outs. What is, a fly ball scores him? Correct." },
      { needs: "oppHand", t: "Matchups for eight hundred. Hitter and pitcher throw from opposite sides. What is the platoon advantage? In SmallBall, it's a small edge to the hitter." },
      { needs: "sameHand", t: "Matchups for four hundred: same side against same side. What is a small edge to the pitcher? Correct." },
      { needs: "twoOuts+runnerOn", t: "Baserunning for two hundred: two outs. What is, the runners go on contact? Correct." },
      { needs: "lateClose", t: "Late Innings for one thousand: a close game, the same pitcher who started. What is, every pitch matters now?" },
      { needs: "basesLoaded", t: "Bases Loaded for six hundred. What is, a walk scores a run? So the pitcher has to throw strikes." },
    ],
    roast: [
      ["c", "Chet, nobody asked you a question."],
      ["p", "Chet, it's a ballgame. Put down the little cards."],
      ["c", "He's been doing that all night, Mack. I asked him where the bathroom was and he said, what is down the hall."],
      ["p", "Chet, the scoreboard is not a game board. Stop buzzing in."],
      ["p", "Thank you, Chet. That's correct, for once."],
    ],
  },
  qb: {
    name: "Brock Callahan", pitch: 0.88, rate: 1.04,
    intro: ["p", "Also with us, a man with more championship rings than fingers, quarterback Brock Callahan."],
    hello: "Happy to be here, guys. I've been hydrating since Tuesday.",
    lines: {
      hr: [
        "That's what I call hip rotation. You know what else rotates? Crops. Think about it.",
        "When I see a ball go out like that, I think: championship DNA. I had mine tested. It's mostly championship.",
        "I threw a ball that far once. Different ball. Different sport. Same feeling.",
      ],
      "3b": ["In football, we'd call that a quarterback sneak. It's not. But it's the same energy."],
      "2b": ["Two bases. In my day, we called that a first down. We didn't. But I would have."],
      "1b": ["A single. You take what the defense gives you. I said that on a cereal box."],
      k: [
        "See, he's in his own head. I sleep in a pressurized egg, so I'm never in my own head. I'm in the egg.",
        "You gotta have a short memory up there. I have a very short memory. I don't remember what I said before this.",
      ],
      out: [
        "He made a great play there. And when you make a great play, that's a great play.",
        "Good hands. I had good hands. Still do. Look at these hands, Mack.",
      ],
      bb: ["Four balls? In my day you got one ball and you were grateful."],
      dp: ["Two outs, one play. That's a sack and a fumble. I've done that. To other people."],
      any: [
        "I haven't eaten a strawberry since two thousand nine. Too many seeds. Seeds slow you down.",
        "You know what wins ballgames, Mack? Winning. I've done a lot of it.",
        "I like this pitcher's footwork. Reminds me of me. Everything reminds me of me.",
        "In my day we trained on the ST. Uphill. Both ways. In the snow.",
        "I quick trained once. Whole pie, one skill. Felt incredible. Couldn't feel my legs for a week.",
        "I had a trainer monkey once. Great work ethic. Terrible with the pie.",
        "I own a SmallBall Bug. The car. Twenty-seven grand. They said it didn't exist. They built it for me. That's championship energy.",
        "I visualize every at-bat, Mack. Even the ones I'm not in. Especially those.",
      ],
    },
    // Brock, occasionally useful despite himself.
    know: [
      { needs: "pitchCountHigh", t: "Pitch count's up there, Mack. Late in a game, the arm doesn't lie. I'd know. My arm told me things in the fourth quarter." },
      { needs: "twoStrikes", t: "Two strikes, you shorten up and protect. Put the ball in play. Same as a quarterback with a rush coming. Get rid of it." },
      { needs: "lateClose", t: "Late, close game. This is where the nerves show. You stay in your routine. Routine is everything." },
      { needs: "dpSituation", t: "Man on first. The pitcher wants a ground ball here. Two for one. I love a two for one. Restaurants, outs, anything." },
      { needs: "threeOh", t: "Three and oh. He's taking all the way. You make the pitcher prove he can throw a strike." },
      { needs: "risp", t: "Runner in scoring position. Now you just need a hit. Doesn't have to be pretty. Pretty's for the highlight reel." },
    ],
    roast: [
      ["c", "Brock, you said the hot dog vendor had championship DNA."],
      ["p", "Thank you, Brock. Riveting, as always."],
      ["c", "Brock just asked me if the infield dirt is gluten free."],
      ["p", "Brock, that's a bat. You can't throw it."],
      ["p", "That was actually a good point, Brock."],
    ],
  },
  obvious: {
    name: "Gary Plainfield", pitch: 1, rate: 0.95,
    intro: ["p", "And in the booth, the analyst's analyst, Gary Plainfield."],
    hello: "Thanks, Mack. Today's key to the game: whoever scores more runs, wins.",
    lines: {
      hr: [
        "When the ball goes over the fence like that, that's a home run. That's just baseball.",
        "A home run counts as a run, Mack. Sometimes more than one. I've studied this.",
      ],
      "3b": ["He's on third. That's the base before home. It's the last one. I've counted them."],
      "2b": ["That's a double. Two bases. One more than a single, Mack."],
      "1b": ["He's on first base. That's where you go first. It's in the name."],
      k: [
        "Three strikes there, Mack. That's an out. I've studied this.",
        "He swung and missed, and that's not what he was trying to do.",
      ],
      bb: ["Four balls is a walk, Mack. He gets to go to first base without hitting it. That's the rule."],
      dp: ["Two outs on one play. That's two outs, Mack. That's more than one."],
      out: ["That's a big out. Because it's an out."],
      any: [
        "If they want to win this game, they'll need to score more runs than the other team.",
        "You can see he's a batter, Mack. He's holding a bat.",
        "The team that's ahead right now is winning.",
        "If a club has a Zz next to it, Mack, it's probably asleep. I've studied this.",
        "There's no bullpen in this game, so the pitcher who starts... is the pitcher. That's just facts.",
        "Seventh League is in between Eighth League and Sixth League, Mack. I've studied the map.",
        "The pitcher is throwing the ball to the catcher, Mack. That's his job.",
        "The game ends after the last out. Not before. That's a key point.",
      ],
    },
    know: [
      { needs: "basesLoaded", t: "The bases are loaded, Mack. That means there's a runner on every base. All three. A hit here would be good for the hitting team." },
      { needs: "tie", t: "It's tied, Mack. Neither team is ahead. Whoever scores next will be ahead. I've studied this." },
      { needs: "twoOuts", t: "There are two outs. One more and the inning's over. That's how innings work." },
      { needs: "fullCount", t: "Full count, Mack. The next pitch is very important. It's the next one." },
      { needs: "extras", t: "We're in extra innings, Mack. That means they've played more innings than usual. It's extra." },
    ],
    roast: [
      ["c", "Groundbreaking, Gary."],
      ["p", "Gary, they pay you for this."],
      ["c", "Somebody write that down. Actually, don't."],
      ["p", "Thank you, Gary. I'm not sure we could have figured that out."],
    ],
  },
});
