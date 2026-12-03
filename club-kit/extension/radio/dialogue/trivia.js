// 📻 SmallBall Radio dialogue · SmallBall Trivia
// SmallBall Trivia: [question, answer]. ⚠️ Keep the existing questions exactly as written (tools/radio-dialogue-test.mjs
// checks); add new ones under "trivia.more" below.
SBXR.set("trivia", [
  ["What year did the first SmallBall season open?", "Two thousand one. February eighteenth."],
  ["Which club number does the Commish own?", "Number one. The New York 9."],
  ["What was Monster Park called back in 2002?", "Fox Stadium."],
  ["How many official SmallBall caps were ever made?", "One hundred forty-four."],
  ["What did the SmallBall Mall want for the SmallBall Bug?", "Twenty-seven thousand dollars. For a car that did not exist."],
  ["What does a Zz next to a club mean?", "Asleep. And probably an easy win."],
  ["What do you call a club that wins First League and vanishes the next season?", "Knuckle dusted."],
  ["What does U.F.O. stand for in SmallBall slang?", "Unconfirmed Fraudulent Opponent."],
  ["How many clubs were born in 2003, the biggest crop ever?", "Sixty-nine thousand four hundred twenty."],
  ["Which ballpark was discontinued in January 2004?", "Letterbox Park. And yet, here it is."],
  ["How many First League titles in a row did Ryes Crew win?", "Four."],
  ["What did a 900 Club team cost in 2002?", "Sixty-five dollars."],
  ["Before 2002, how often did your TP pie refill?", "Every twelve hours."],
  ["What was the name of the frog on the original SmallBall Radio?", "Johnny Bosco."],
  ["Which season did Centennial Park celebrate?", "Season one hundred."],
  ["How many clubs came back for the 2026 relaunch?", "Two hundred forty-two thousand, one hundred ninety-one."],
  ["How many levels are on the ProLeague ladder?", "Nine. Junior up to First."],
  ["How fast can a ten-star arm throw in this game?", "A hundred and one."],
  ["In old SmallBall slang, what's frogging?", "Starting games from several computers at once."],
  ["Which trainer was free every Friday?", "The Deluxe Trainer. Free DT Fridays."],
  ["What season number did the relaunch open with?", "Four eighty-four."],
  ["Where did the free SmallBall stickers ship from?", "Half Moon Bay, California."],
  ["How long is a SmallBall season?", "Two weeks."],
  ["How many bullpen pitchers does a SmallBall club carry?", "None. One man, one game."],
]);
// How the trivia break opens, and Dewey's guesses before the answer.
SBXR.add("trivia.open", [
  "It's time for SmallBall Trivia!",
  "SmallBall Trivia time, folks. Play along at home.",
  "Trivia break! Brought to you by nobody. We have no sponsors.",
], { who: "p", tier: 2 });
SBXR.add("trivia.wrong", [
  "Is it... Herbert Hoover?",
  "I'm going to say forty-two.",
  "Pass. I panicked.",
  "Whatever the Commish says, I'm saying that.",
  "Can I phone a friend? Johnny Bosco?",
  "Is the answer pie? It's usually pie.",
], { who: "c", tier: 2 });
