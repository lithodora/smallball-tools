// 📻 SmallBall Radio dialogue · the booth's own business
// The microphone check, the seventh inning stretch, the BigLeague segment, coming back on the air, and the batting
// cage on the trainer page. {n} a hitter, {ft} "312 feet", {avg} "three for five", {hr} home runs, {nth} "his first
// homer" / "homer number three", {about} "about 312 feet".

// Settings → 🔊 Test: one line per voice
SBXR.set("test", [
  ["p", "Testing, one two. Mack Ramsey here. Two and one... swung on, and that ball is outta here!"],
  ["c", "And I'm Dewey Seeds. They've asked me to stop eating the microphone foam."],
  ["quiz", "Chet Lambert here. What is... a microphone check?"],
  ["qb", "Brock Callahan. I've been hydrating for this mic check since Tuesday."],
  ["obvious", "Gary Plainfield. If you can hear this, the microphone is working. I've studied this."],
]);
SBXR.set("stretch.open", "It's the seventh inning stretch! Everybody up.");
SBXR.add("stretch.c", ["I'm up. I'm stretching. Something popped.", "The organist is giving it everything she's got. She's got about four notes.", "Stretch it out, folks. The pitcher sure can't. No bullpen."], { who: "c", tier: 2 });
SBXR.add("bigq", ["Those clubs play more games than I eat hot dogs, and Mack, I eat a lot of hot dogs.", "The BigLeague: anybody can play anybody. It's democracy with bats.", "I'm told the standings are updated live. Unlike me."], { who: "c", tier: 2 });
SBXR.set("backOnAir", "SmallBall Radio, back on the air. First time since the frog. Somebody check on Johnny Bosco.");

// 🏏 The batting cage (the trainer page)
SBXR.add("cage.hr", ["{n} gets all of it... and that ball is gone! A home run in the cage{ftc}.", "Swing and a long drive by {n}... see ya! Home run{about}.", "{n} launches one deep... and it's out of here! That's {nth} of the practice."], { who: "p", tier: 2 });
SBXR.add("cage.long", ["{n} drives one {ft}.", "A long fly ball from {n}, {ft}."], { who: "p", tier: 3 });
SBXR.add("cage.up", ["Now stepping into the cage, {n}. He's hitting {avg} this practice{longc}.", "Here's {n} at the plate. {avg} so far today{hrc}."], { who: "p", tier: 3 });
SBXR.add("cage.up0", ["{n} grabs a bat and steps in.", "Next up in the cage, {n}.", "Here comes {n} to take his cuts."], { who: "p", tier: 3 });
SBXR.add("cage.hard", ["Hard contact from {n}{ftc}.", "{n} rips one{outto}."], { who: "p", tier: 3 });
