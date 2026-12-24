// 📻 SmallBall Radio dialogue · fans' hot takes
// Fans send hot takes at smallball.club/hottakes and Slip approves each one. Now and then Mack reads one and Dewey
// reacts. The take itself comes from the fan; these are the lines around it. {who} the fan's name, as it may be read out.
// Dewey hasn't been told what the take says, only its topic, so a reaction never agrees, disagrees or adds a fact.
// If Slip wrote a reply for the take, Dewey says that instead.

// Mack opens (the take is his next line)
SBXR.add("take.open", [
  "Hot take from the fans, and this one's from {who}.",
  "Time for a hot take. {who} sent this one in.",
  "We've got a hot take on the desk from {who}. Here it is.",
  "Dewey, brace yourself. A hot take from {who}.",
  "The fans have opinions, Dewey. Here's one from {who}.",
], { who: "p" });
SBXR.add("take.openAnon", [
  "Hot take from the fans. No name on this one.",
  "Time for a hot take. This one came in unsigned.",
  "Dewey, brace yourself. A fan sent in a hot take.",
  "The fans have opinions, Dewey. Here's one of them.",
], { who: "p" });

// Dewey reacts: any topic
SBXR.add("take.any", [
  "I've read that three times, Mack, and I need to sit down.",
  "Somebody's been waiting all season to say that.",
  "That's going up on the wall of the booth.",
  "I respect it. I'm not saying I agree, I'm saying I respect it.",
  "Well, that's one way to start an argument.",
  "Mack, don't look at me. I only work here.",
  "Read it again, slower. I want to enjoy it.",
  "I've heard worse from people with their own radio show. Us, for instance.",
  "Now that's what the mailbag is for.",
  "You can say that on the radio? I guess you can.",
], { who: "c" });

// Dewey reacts: the ones marked scorching
SBXR.add("take.hot", [
  "Somebody open a window. That one's still smoking.",
  "Hold it by the edges, Mack. That's hot.",
  "Do we have a fire extinguisher in this booth? Asking for the mailbag.",
  "That one came in with oven mitts on.",
], { who: "c" });

// Dewey reacts: by topic (the topics on the hot takes page)
SBXR.add("take.parks", [
  "Say what you want about the ballparks, Mack. They can't hear you. I checked.",
  "Everybody's an architect until it's time to mow the outfield.",
], { who: "c" });
SBXR.add("take.game", [
  "That's the beauty of this game, Mack. Everybody's an expert, including me.",
  "And people say baseball's too quiet.",
], { who: "c" });
SBXR.add("take.trainer", [
  "Strong words about training from somebody I assume is sitting down.",
  "I had opinions about practice too. Mostly that it was early.",
], { who: "c" });
SBXR.add("take.hill", [
  "Talk about the Hill and somebody always climbs up to answer you.",
  "Careful, Mack. People take that Hill personally.",
], { who: "c" });
SBXR.add("take.tourney", [
  "Nothing brings out opinions like a bracket.",
  "I had a bracket once. It lasted about an hour.",
], { who: "c" });
SBXR.add("take.pro", [
  "Big talk about the big clubs. I like it.",
  "Somewhere a Pro League owner just put down a sandwich.",
], { who: "c" });
SBXR.add("take.owners", [
  "Owners talking about owners. I'm staying out of it, Mack.",
  "I'd answer that, but I have to eat lunch in this town.",
], { who: "c" });
