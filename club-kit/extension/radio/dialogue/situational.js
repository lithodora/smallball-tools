// 📻 SmallBall Radio dialogue · situational commentary
// The ballparks, the kind of game it is, and what the moment on screen calls for. Lines with needs: are only used
// when that's true right now (see NEEDS in radio.js).

// Each ballpark, as the booth describes it when the game opens there.
SBXR.set("park", {
  "Jurassic Park": [
    "Jurassic Park, folks. Teams have been known to lose their nerve when the dinosaur shows up.",
    "No homers over those cliffs, Mack. Everything stays in the yard. Fielders, earn your money.",
  ],
  "World Park": [
    "World Park. Deep fences. Home run hitters come here to cry. Speed and contact clubs love it.",
    "World Park, where one dropped flag can turn a whole ballgame. Ask the old poets.",
  ],
  "Monster Park": [
    "Monster Park. That wall in left has eaten more fly balls than I've eaten hot dogs.",
    "Monster Park. Bring speed, bring contact, leave the long ball at home.",
    "Monster Park. Back in oh-two they called it Fox Stadium. To catch a fox, you need legs, a glove and an arm.",
  ],
  "Ocean Park": [
    "Ocean Park! Scoreboard's gonna light up like a pinball machine.",
    "Ocean Park. Players have been known to lose focus and wander off to play in the sand.",
  ],
  "Alice's Park": [
    "Alice's Park. A lefty's paradise. And the players get distracted flirting with Alice.",
    "Alice's Park, built for the lefties. Righties, keep your eyes on the ball. And off Alice.",
  ],
  "Field of Dreams": [
    "Field of Dreams. Plays honest, all facets of the game. Somebody always wanders off into the corn.",
    "Field of Dreams. A fair park. Just don't hit it into the corn, you'll never see it again.",
  ],
  "BrickYard": [
    "The BrickYard. Right-handed power goes to die here.",
    "BrickYard. Old-school park. Righty sluggers, good luck.",
    "The BrickYard. Catch one off those bricks and it's not an out. Lefties love it here.",
  ],
  "Homerun stadium": [
    "Homerun stadium. Pinball scores, folks. Pitchers, bring a helmet.",
    "Homerun stadium. The name is not a suggestion.",
    "Homerun stadium, opened back in oh-three. Owners bought it on purpose. Think about that.",
  ],
  "Centennial Field": [
    "Centennial Field. Built to celebrate season one hundred. Five bucks a ticket back then. All sales final.",
    "Centennial Field, the season one hundred park. Some history in these seats.",
  ],
  "League field": [
    "League field, the park every club gets. Home of everybody who hasn't bought a stadium ticket.",
    "Good old League field. No frills, no excuses.",
  ],
  "Home field": [
    "Home field. The practice grounds, where every rep teaches somebody something.",
    "Home field. Nice and cozy.",
  ],
  "Letterbox Park": [
    "Letterbox Park. Wide and short. Like me.",
    "Letterbox Park. Bring your reading glasses.",
    "Letterbox Park! They discontinued this place in oh-four. Nothing in SmallBall ever really dies.",
  ],
});
SBXR.add("game.exhibition", [
  "It's an exhibition, folks. Counts for nothing on the record, but with Passive Training on, every strikeout is a batting rep. Somebody's here to study.",
  "Exhibition game. No standings on the line, just pride. And reps.",
]);
SBXR.add("game.pro", [
  "ProLeague game. The ladder, Mack. Nine rungs from Junior to First, one up or one down every season.",
  "ProLeague! The organ plays the home club's anthem before these. I stood. I always stand.",
], { who: "p" });
SBXR.add("game.good", [
  "And it's a good match: two clubs at the same star rating. This one counts for the Junior League climb.",
  "Good match today. Same stars, no excuses.",
]);
SBXR.add("game.blowout", [
  "This is getting out of hand. We're approaching skins forty-two, Comic Book Villains zero territory.",
  "Somebody call the Commish. This needs a mercy rule, and SmallBall doesn't have one.",
]);
SBXR.add("game.tired", [
  "No bullpen in SmallBall, Mack. One man, one game. He's losing about a percent a pitch, so by now he's throwing on fumes.",
  "Seventh inning, and there's no bullpen to save him. Whatever he's got left, that's the menu.",
]);
SBXR.add("game.errLib", [
  "Low-star clubs make more errors. That's not me talking, that's the SmallBall Library.",
  "The ball never teleports in this game, Mack. It just goes wherever the glove isn't.",
]);

// The parks' measurements, read from SmallBall's game player (December 2026): base paths, the foul lines and about how
// far it is to straightaway center, in feet. If the game changes a park, change it here.
SBXR.set("parkDims", {
  "League field": { base: 90, fl: 250, fr: 250, cf: 309 },
  "Home field": { base: 117, fl: 336, fr: 336, cf: 397 },
  "Homerun stadium": { base: 90, fl: 213, fr: 225, cf: 271 },
  "World Park": { base: 90, fl: 300, fr: 300, cf: 345 },
  "Monster Park": { base: 90, fl: 321, fr: 305, cf: 400 },
  "BrickYard": { base: 90, fl: 280, fr: 280, cf: 362 },
  "Alice's Park": { base: 90, fl: 280, fr: 280, cf: 360 },
  "Field of Dreams": { base: 90, fl: 250, fr: 280, cf: 326 },
  "Letterbox Park": { base: 90, fl: 260, fr: 280, cf: 401 },
  "Jurassic Park": { base: 90, fl: 213, fr: 235, cf: 295 },
  "Ocean Park": { base: 90, fl: 250, fr: 235, cf: 299 },
  "Centennial Field": { base: 96, fl: 210, fr: 265, cf: 307 },
});
// How Dewey sums up a park from those numbers ({park} {base} {fl} {fr} {cf}). The engine picks the ones that fit.
SBXR.add("park.dims", [
  { t: "{park} is about {cf} feet to straightaway center, {fl} down the left field line and {fr} down the right.", needs: "parkKnown" },
  { t: "It's only about {fl} feet down the left field line here at {park}. Right-handed pull hitters will like that.", needs: "parkShortLeft" },
  { t: "Short porch in right at {park}, about {fr} feet. Left-handed hitters, take note.", needs: "parkShortRight" },
  { t: "About {cf} feet to dead center here. You have to really hit one to get it out to center at {park}.", needs: "parkDeepCenter" },
  { t: "A small yard, Mack. About {cf} to center. Pitchers have to keep the ball down here.", needs: "parkSmall" },
  { t: "The base paths here at {park} are {base} feet, not ninety. That's a long way to run, and a long throw across the infield.", needs: "parkLongBases" },
]);

// ---- The moment: one-liners for what's on the scoreboard (classic booth; Comedy has its own in comedy.js) ----
SBXR.add("sit.c", [
  { t: "We've got a tie ballgame, Mack. Start over. Best of what's left.", needs: "tie" },
  { t: "Tie game. Somebody's going to be a hero today.", needs: "tie" },
  { t: "That's a new lead, and a new ballgame.", needs: "justLeadChange" },
  { t: "Lead changes hands. You've got to love a game that won't sit still.", needs: "justLeadChange" },
  { t: "Bases loaded! Everybody take a breath.", needs: "basesLoaded" },
  { t: "Ducks on the pond, Mack. All three of them.", needs: "basesLoaded" },
  { t: "Ducks on the pond. Somebody bring bread.", needs: "basesLoaded" },
  { t: "Bonus baseball, folks! Free innings. Best deal in the park.", needs: "extras" },
  { t: "Extra innings. My dinner reservation just became a breakfast reservation.", needs: "extras" },
  { t: "This one's gotten away from somebody, Mack.", needs: "blowout" },
  { t: "Zeros everywhere. The scoreboard operator is taking a nap.", needs: "scoreless" },
  { t: "Long time between runs, Mack. Somebody has to break through.", needs: "scoreless" },
  { t: "Three strikeouts in a row, Mack. That's a pitcher in a groove.", needs: "kStreak3" },
  { t: "Man on first. The pitcher has to keep one eye over there now.", needs: "runnerOnFirst" },
  { t: "Runners at the corners, Mack. Lots of ways to score from here.", needs: "corners" },
  { t: "Two outs, so the runners go on anything.", needs: ["twoOuts", "runnerOn"] },
], { who: "c", tier: 2 });
