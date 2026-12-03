// 📻 SmallBall Radio dialogue · acknowledgments and responses
// Short answers, sorted by what they mean, so a reply fits what was just said. A comedy observation lists the kinds of
// answer that suit it (resp: ["dry", "disbelief"]); analysis gets agreement; a question gets an answer, not a shrug.
// Not every remark needs an answer: the booth often lets one sit.
// These are short and said a lot, so they're prepared ahead in each voice.

// ---- Mack, answering Dewey (or a guest) ----
SBXR.add("resp.agree", [
  "Right you are, Dewey!",
  "Good to know!",
  "I think you might be right, Dewey!",
  "Indeed!",
  "Good point.",
  "Well said.",
  "Can't argue with that.",
  "Fair enough.",
  "I'll buy that.",
  "That's exactly right.",
  "Agreed.",
  "No question about it.",
], { who: "p", tier: 1 });
SBXR.add("resp.ack", [
  "Dewey!",
  "Fascinating.",
  "Noted.",
  "Is that right?",
  "Hm.",
  "Okay, then.",
  "Interesting.",
  "Well, there you go.",
], { who: "p", tier: 1 });
SBXR.add("resp.disbelief", [
  "And you read that somewhere?",
  "I'll take your word for it.",
  "That's certainly one explanation.",
  "I don't think that's true, Dewey.",
  "I'm not sure that's how it works.",
  "Citation needed, Dewey.",
  "I'm going to check that later.",
], { who: "p", tier: 1, humor: "comedy" });
SBXR.add("resp.confusion", [
  "I don't follow, Dewey.",
  "I'm not sure what that means.",
  "Help me out here, Dewey.",
  "I've lost the thread.",
  "Wait. What?",
], { who: "p", tier: 1, humor: "comedy" });
SBXR.add("resp.exasperation", [
  "Please don't elaborate.",
  "Let's get back to baseball.",
  "Dewey.",
  "We have a game going on, Dewey.",
  "Thank you, Dewey.",
  "Moving on.",
  "Every day, Dewey. Every day.",
], { who: "p", tier: 1, humor: "comedy" });
SBXR.add("resp.dry", [
  "Another mystery solved.",
  "And that's why you're here.",
  "I'd make a note of that, but I don't have a pen.",
  "The research department thanks you.",
  "We'll put that in the yearbook.",
  "Somebody frame that.",
  "Bold of you.",
  "That will be on the test.",
  "I'll alert the authorities.",
  "Stop the presses.",
], { who: "p", tier: 1, humor: "comedy" });
// Dewey answering Mack's dry remark now and then ("I'd make a note of that, but I don't have a pen." → bullpen)
SBXR.set("resp.comeback", {
  "I'd make a note of that, but I don't have a pen.": ["c", "There's a bullpen down there, Mack."],
});

// ---- Dewey, answering Mack ----
SBXR.add("respC.agree", ["You got it, Mack.", "Couldn't have said it better.", "That's right, Mack.", "Exactly.", "Absolutely."], { who: "c", tier: 1 });
SBXR.add("respC.misread", ["I knew that.", "That's what I said.", "Same thing, Mack.", "I was testing you."], { who: "c", tier: 1, humor: "comedy" });

// ---- Mack hands over to an analyst, and thanks him (prepared ahead) ----
SBXR.set("handoff", {
  c: ["Dewey, what are you seeing?", "Dewey?", "What do you make of it, Dewey?", "Dewey, take us through it.", "Dewey, how do you see it?", "What's the story there, Dewey?"],
  quiz: ["Chet, your thoughts?", "Chet, what have you got?", "Chet, how do you read it?"],
  qb: ["Brock, how do you see it?", "Brock, what's your read?", "Brock, you've been there. Thoughts?"],
  obvious: ["Gary, any analysis?", "Gary, break it down for us.", "Gary, what's your take?"],
});
