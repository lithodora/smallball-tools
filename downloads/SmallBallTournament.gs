/**
 * SmallBall Tournament (v4.42: 📣 the 🩺 health report shows how many people asked for a live SBSN broadcast, when, and what they want to see (Slip, Dec 22). v4.41: 📲 a phone alert the push service refuses is written to the Log with its reason, and the 🩺 health report counts them (Slip, Dec 22: iPhone alerts could go missing with no trace). v4.40: 🎯 the good match picks in SB Alerts count clubs from 4★, SmallBall's own ProLeague rule (it said 5★). v4.39: ⚡ snappier results (Slip, Dec 22: a player thought tournament game reads and reports were laggy): a Slow Pitch game is found within a minute or two of first pitch (it waited ~20 minutes for SmallBall to show the runs, so the live link came late and betting stayed open), its score posts as soon as SmallBall shows it instead of a flat 25 minutes, a game started just before the deadline counts, and a bracket save GitHub turns away is tried again (one was lost for 3 hours on Dec 21). v4.38: ⭐ saved clubs show their current SmallBall stars (Slip, Dec 21: "my stars are out of date in list"). v4.37: 😱 Upsets of the day in the ☀ Morning Round-Up (Slip, Dec 21: "upsets of the day are great to track in morning round up and track those trends with any interesting stats"): yesterday's games where the lower-star club beat a club more than 1.5★ above it, with ▶ Rewatch and 📊 Box score, plus 📈 Upset trends (last 3/7/14 days vs since the comeback, by star gap, Pro League vs other, biggest upset, most upset wins), from docs/realstats/upsets.json; rides with the 📊 leaders pick. v4.36: 👵👦 the Lockout League reads easy for everyone (Slip, Dec 21: "nice and easy to navigate for youngsters to old folks"): the Lockout League Round-Up puts Your team (your games and ▶ Play buttons) before the news; the day's score is said in wins, not win %, everywhere in league emails (every game counts for both teams since v4.05; "Your squad started N games and won W" replaces "in the games it started"); Best of the SBMLB (both Round-Ups) uses MLB team names and owner · club ID instead of SBSN city names and SmallBall club names (rwMlbSwap_, rwMlbOwn_); v4.35: ₵ Brawl Bucks are now Club Bucks in Tournament Central's wording (My Account, the Round-Up, Hill wallets line, bracket bet tips; Slip, Dec 21); v4.34: ⚾ Best of the SBMLB looks like a sports page (Slip, Dec 21: "We need differentiation between teams and make this look more like a box score sports page"): each game a headline + line score with each side's MLB team badge and colour, winner bold; close game days get a Wins/Runs box, series a W/L strip (rwMlbHtml_, in the ☀ Round-Up and the league Round-Up). v4.33: 🎞 Best of the SBMLB yesterday in the Lockout League Round-Up email too (Slip, Dec 21: "Add to those emails and page"), after Stars of yesterday, from rewatch.json mlb. v4.32: ⚾ Best of the SBMLB yesterday in the ☀ Morning Round-Up's 🎞 Rewatch (Slip, Dec 21: "highlight any great SmallBall games from the SBmlb each day as well and any really good SBmlb daily games or series"): the Lockout League's top 3 games by Drama, the closest MLB game days and series that went to the wire, from rewatch.json mlb. v4.31: 🎞 Rewatch in the ☀ Morning Round-Up (Slip, Dec 21: "Morning round up should include any high drama games and season classics so folks can rewatch"): yesterday's top 3 games by Drama score and two rotating season Classics, each with ▶ Rewatch and 📊 Box score, from docs/realstats/rewatch.json; rides with the 📊 leaders pick. v4.30: 🏳️ CFB Playoff: a club that started both its games beats a club that didn't, whatever the runs say (Slip, Dec 19: "reverse the BYU Indiana game. BYU should win since they started their games"); BYU–Indiana is flipped once (BYU moves on to the Peach Bowl; no Discord post), and the page and final post say it was a forfeit. v4.29: 🔋 TP filling alerts are off until an owner picks a level (Slip, Dec 19: "Default to off for TP spending and filling alerts"): a blank TPAt now means Off instead of 60%; anyone who saved a level keeps it. v4.28: 🩺 League health moves to the bottom of the Lockout League Round-Up (Slip, Dec 19). v4.27: 🩺 League health in the Lockout League Round-Up (Slip, Dec 19): reps, teams with reps out of 30, teams still open (and whether one more makes an even count), how many teams started at least 1 game each finished game day, and each team's days with a start this series, green when it's more days than not (the goal); League Central shows the same. v4.26: 🏋️ do:'pocket' for the SB Pocket Trainer app (smallball.club/pocket/): every club on your alerts list with its team TP right now, fullest first (Slip, Dec 19: "pocket trainer is our next level training machine"); read-only. v4.25: 🔋 TP filling alerts open that club's trainer (Slip, Dec 19: "migrate TP alerts from SB alerts to the trainer app"): the phone alert and the email's link go to play.smallball.com/training?team=<club> instead of the club's page; the Club Kit's ⚙ → 🔔 TP alerts now sets the same TPAt level. v4.24: 📜 Lockout League history for Matchup HQ (Slip, Dec 17: "Matchup HQ as a history between MLB teams"): every finished and open series is published in full to docs/league/history.json (dates, locked rosters with stars, each day's score, every game with whether it counted and was a half win), kept forever; each saved game now carries an 8th flag slot (1 counted, 2 half win); nothing about scoring, draws or emails changes. v4.23: 📣 the SBMLB update report (who got the update email, which reps have no verified email) now also goes out when the update had already finished before 4.10 deployed; it never sent before. v4.22: 🧰 the ecosystem report's Club Kit number is kit owners spotted in the last 30 days (owners.json health.kit30, kept across seasons in docs/owners/kit-seen.json) instead of this season only, which restarts with every season (Slip, Dec 19: "Kit users spotted in last month?"); the season count shows beside it. v4.21: 🩺 the desk report grows into a twice-a-day ecosystem report (Slip, Dec 19: "This desk report could turn into something bigger to keep me updated on how each tournament, league, hill, etc is going. Twice a day health report for our whole ecosystem with stats to show how it's doing and if it's trending the right way"): a scoreboard up top with every part of SmallBall (games a day, good matches, clubs playing, owners starting games, Hill + Farm, Lockout League, tournaments, CFB Playoff, email readers, the SB Alerts app, the Club Kit), each with ▲ growing / ► steady / ▼ slipping and a two-week sparkline, then a section per part (each tournament's clubs, the Hill and Farm, the League, the CFB Playoff); every report saves its numbers on a new 🩺 Desk History tab so each one compares with a day and a week ago; games a day come from SmallBall Real Stats' day files (finished days kept in DESK_RS); the subject reads ▲ ► ▼ counts; one goes out right after this deploy (DESK_NOW_421); the bug report is unchanged. ; v4.21 also: 🐢 a round report for every running tournament (games still to start, grouped past due / under 3 h / 3 to 12 h; past due leads with owner names) and ⚾ Lockout League games started out of games that could have been (Slip, Dec 19).  v4.20: 📧 every alert email's footer says "Turn emails on or off" and opens the one 📧 Emails card on SB Alerts (Slip, Dec 19: "Make sure its obvious how to turn emails on and off in one central place"). v4.19: ⚔ Challenged and box-score emails suggest SB Alerts (LIVE now, New results, phone alerts) instead of email; email still allowed. v4.17: ⛰️ Hill Round-Up by email, twice a day (morning + midday), folded into the ☀ Round-Up / ⚾ On Deck when those are on (Slip, Dec 19: "a morning and mid day hill round up and fold it into other round ups if they opt in"), one-time Hill alerts invite, 📊 monthly email counter + Hill budget ("so it doesn't build up past 3000 emails a month"). v4.16: ⭐ ProLeague fixtures drop the round number in the Round-Up and Due Up (Slip, Dec 18: "Calling stuff rounds in the PL HQ is a little confusing" … "Do we need to label them?"). v4.15: ⭐ the ☀ Morning Round-Up's Your games today lists each ProLeague club's fixtures it still has to start (next opponent, how many it starts, how many are coming at it), the Club Kit's Pro League HQ phase 5 (Slip, Dec 18: "Phase 5 go"). v4.14: ⭐ do:'pl' checks every club on your alerts list for ProLeague fixtures, not only the clubs the Active Owners list knows (Slip, Dec 18: "I don't see pro league on sb alerts"). v4.13: ⭐ do:'pl' gives the SB Alerts app each of your ProLeague clubs' fixtures (yours to start, theirs to start, live, record), the same rule as the Club Kit's Pro League HQ (Slip, Dec 18: "build a SB alerts version that links to the full kit version"). v4.12: 📣 one-time Season 486 Slow Pitch announcements in the Slow Pitch channel (Slip, Dec 18: "Push some announcements to the slow pitch Channel"): the Major League name + two-clubs-per-owner rule, and "starts tomorrow morning" with the draw time and live club counts; posted once by the Major League (ANNOUNCE486_V412), only before its sign-ups close. v4.11: 👥 Slow Pitch's two-clubs-per-owner limit goes by the SmallBall owner (Slip, Dec 18: "Make sure no more than two teams per owner in each major and minor league"): an owner is the club's SmallBall owner ID joined with the email and Discord ID it was entered with, so signing up from Discord, the web page and an email (or a club moved over by stars) no longer gets a third club in; sign-up says no to a third club, and at the draw an owner still over the limit keeps their earliest sign-ups and the rest come out with a Discord note. 🏷️ the main Slow Pitch is renamed SBTC Slow Pitch Major League (Slip: "Add the word Major to the regular slow pitch"; once, MAJOR_NAME_V411; its web address stays the same). v4.10: 🆕 Lockout League newcomers join the series that's already running (Slip, Dec 17: "Can we include new comers in current series especially if even number of teams"): a new rep on a team that's playing is added to its locked roster and counts from that day (their games from earlier days never change a result); teams with reps that sit out this series (the odd team out, or a brand-new team) are paired with each other and play the days that are left, until the next draw at noon ET (days before they joined show as not in yet and don't count in the standings); the waiting list is placed mid-series too, so one newcomer can make a pair with the team sitting out; a Discord post and a 'you're in' email with ▶ Play buttons go out; Config LEAGUE_LATE_JOIN = no turns it off. 📣 the one-time SBMLB update email reports back: once it's done, the desk report's address gets its own copy plus who it went to and which reps have no verified email (Discord-only sign-ups can't get emails). v4.09: 🛡️ Clan HQ email codes (Slip, Dec 17: "Can we have clan HQ send codes and verification by email?"): the Clan HQ pages ask for a 6-digit code through the bot's /league/web route with city 'clan:' (do: start sends it from the usual email helper, so it goes from alerts@smallball.club with the Google fallback; do: verify checks it and answers with the address and its Clan HQ key, lgKey_(email, 'clan'), which the bot checks itself); same code limits as the League (one a minute, 5 every 6 hours per address); nothing is saved in the Sheet. v4.08: 📣 one-time SBMLB update email to every Lockout League rep with a verified email (Slip, Dec 17: "Could we send that out as an SBMLB email to everyone! Include the clubhouse news but mention it's still in working beta"): how a day works in 10 numbered points (SmallBall club vs MLB team spelled out, no reporting needed, two series a week and when they're drawn) and Team Clubhouses (beta); sent by the league clock right after deploy, at most 40 a run, LG_NOTE2_SENT remembers who got it. v4.07: 🔢 do:'live' carries each live game's line score and airing times (sc) so the SB Alerts app can show the score and inning in step with the broadcast (Slip, Dec 17: "a LIVE now section that includes any games going on and the live score/inning"). v4.06: 📋 every CFB Playoff Discord post ends with a Bracket link (Slip, Dec 17). v4.05: ⚾ every Lockout League game counts for both teams (Slip, Dec 17: "Switch it. All games count towards win %"): the winner's team gets the win and the loser's team the loss, whoever started the game (was: only the starter's team); each club still starts up to LEAGUE_PER_DAY games a day, once per opposing club, and being challenged doesn't use them up; the team that wins more of the day's games takes it (half wins for a 3★+ gap still apply); ties go to run difference, then the last game; the ⚾ Final email goes to both clubs' reps; Stars of yesterday count every league win; texts in Discord, emails and the /league reply say so. v4.04: 📡 Lockout League games show while they're playing (Slip, Dec 17: "Will things show when a game is found but not finished? … Some sort of notice on league page, sb alerts, and then maybe just an email when the game is over and result is posted"): a league game SmallBall lists with its runs still hidden is published in league.json (days[].live: game, clubs, side, the listed time, whether it will count) and holds its club's and pair's spot for the day, so League Central, the Club Kit and SB Alerts don't send anyone to play that club again; League Central shows 🔴 Playing now with 📺 Watch links, SB Alerts lists it under 📡 found; the league counts every 5 minutes while a series is open (was 10); ⚾📧 one Final email per finished league game to the rep whose club started it (score, counted or not, the team's day so far, box score, replay), skipped when that address already gets the ⚔ box-score final for that club; Config LEAGUE_FINALS = no turns it off. v4.03: ⚾ Lockout League days run midnight to midnight ET (Slip, Dec 17: "Windows should open earlier so folks can play games early in the morning. So like midnight to midnight"): series open Mon and Thu at 12:00 AM ET (draws at noon ET the day before), each game day is midnight to midnight ET, Series 1 now counts from Thu Dec 17, 12:00 AM ET (games already played today count; moved once, LG_MIDNIGHT_V); 🧩 temporary divisions until the league fills out (Slip, Dec 17: "Until the league is filled out, pair represented teams into full divisions with notes these will change as the league fills out"): only teams with reps, split in their real order (East, Central, West) into divisions of about 5 per league, rebuilt at every draw; the draw's division bonus, the standings on the league page, the Round-Up and the final email use them, each with a note that they change as the league fills; real divisions return once all 30 teams have reps (Config LEAGUE_TEMP_DIVS = no turns them off); Series 1's open email is an ⚾ Opening Day edition; the day's league email and the Round-Up go out at 7 AM ET (the 4-hours-left reminder at 8 PM ET). v4.02: 🏅 Real Stats leaders in the Round-Up show the club name and ID (Slip, Dec 16: "Put team name and ID"). v4.01: 📅 Yesterday's leaders come from SmallBall Real Stats (Slip, Dec 16: "The round up stats should be presented by SB Real Stats where only good on good games are counted and totals normalized"): good matches only, per game (at least 3 games yesterday), from tidbits.json leaders: home runs, hits and RBI a game, pitcher strikeouts a game and fewest runs allowed a game; the old all-games totals (players/daily.json) only show when Real Stats has nothing for yesterday; season leaders name owners from realstats/owners.json (owner-name rule already applied). v4.00: 📊 Real Stats leaders per game in the ☀ Morning Round-Up (Slip, Dec 16: "Pull the stat leaders for each round up from real stats and normalize per game for those stat padders"): the Real Stats box shows the season's top 3 in home runs, hits and RBI per game (good matches only, at least 150 plate appearances, from realstats/<season>/leaders/good-any.json), each with the owner · club ID and games played. v3.99: 🗞 a front-page story can carry a short list of findings under it (front.json fh = the list's heading, f = the lines; Slip, Dec 16: "make the round up article a little longer. Share some interesting findings (but don't attempt to explain)"). v3.98: ⚔ do:'live' says what kind of game each live game is (Slip, Dec 16: "A spot on sb alerts web app for live games challenged against you. Special spot or tag for pro league games"): kind, and for games another club started against yours the same label as the ⚔ Challenged email (🏆 ProLeague game with your place, tournament match, Hill/Farm charge, Lockout League, CFB Playoff, BigLeague, exhibition) as ctx with its letter ck (p = ProLeague); the app shows those in their own ⚔ spot. v3.97: 🗞 a front-page story for the ☀ Morning Round-Up from the website (Slip, Dec 16: "have SmallBall real stats be the headline for tomorrows roundup"): docs/roundup/front.json (day = the Eastern day it runs, kicker, headline, story, link, optional quote) leads that day's paper, the app edition and the Home Screen widget's front page, ahead of every other story; {games} {players} {clubs} {parks} in the story are filled from Real Stats' index.json when the paper is made, so new headlines need no script change. v3.96: Real Stats moved to smallball.club/realstats/. v3.95: 📊 SmallBall Real Stats in the ☀ Morning Round-Up (Slip, Dec 16: "start folding some of these findings into the morning round up"): after Yesterday's leaders, a Real Stats box with yesterday's good-match highlights (wildest game, best day at the plate, longest game, by the numbers) and a rotating Nerd stat of the day, all facts from docs/realstats/tidbits.json (the Real Stats robot), linked to smallball.club/archive/; rides with the 📊 leaders pick. v3.94: 🗂 the desk report goes out twice a day (6 AM and 6 PM ET) and once right after this deploy (Slip, Dec 16). v3.93: 📊 the desk report counts SB Alerts app users, phone-alert users and widget users (AppSeen/WidgetSeen columns, Slip, Dec 16). v3.92: 📲 a new-message phone alert opens ✉️ Messages inside the SB Alerts app (Slip, Dec 15: "Include our private message system in the sb alerts web app"). v3.91: 🧰 the Club Kit in every ☀ Morning Round-Up (Slip, Dec 16: "highlight different parts of the Club kit on each morning roundup. Stuff people might not know about if they aren't in the weeds" … "hit the major features first … Trainer Tips from the Kit (loss/gain factory) and then a Feature Spotlight … more of an actual article"): after Your clubs, a 🔦 Feature Spotlight written as a newspaper article (kicker, headline, deck, byline, paragraphs, Find it, live Active Owners numbers where it uses them) and a 🏋️ Trainer Tip box; one of each a day for everyone, big features first, from docs/club-kit/tips.json, none repeated until each list has had its turn. v3.90: the ⚔ Challenged / box-score final emails carry the full box score too (Slip, Dec 16: "Yes please"). v3.89: 📋 the SB Alerts app's 📰 Box is a full box score, every player's batting line plus pitching (Slip, Dec 16). v3.88: 🏦 The Prize Vault moved from club 1008 to club 1552, SmallBall.club Prize Vault (Slip, Dec 16). Tickets Slip gifts over from the old vault keep their original donor on the Prize Vault page; a Deluxe Trainer ticket (kind "dt") is named and Tier 1. v3.87: 🗞 Lockout League Round-Up (Slip, Dec 15: "Make a morning round-up style update for the MLB Lockout League that will go out in League Emails"): the daily game-day email (days 2+ of a series, 30 minutes after noon ET) is now a newspaper in the Morning Round-Up look: masthead with the series and game day, a lead story (the league's biggest result from yesterday), Your team (series dots, yesterday, today's games with ▶ Play, your squad so far), Around the league (every series: yesterday's game and the series score), Stars of yesterday (the clubs with the most wins in games they started), the standings of your division(s), and a 🧪 trial-run note; LEAGUE_PAPER = no brings back the old game-day email; 📲 SB Alerts promo (Slip: "Lockout League emails should contain some promo to get the Small ball Alerts web app and email alerts"): every league email (series open, Round-Up, 4-hour reminder, final, waiting-list placement) carries a card for the SB Alerts app (phone alerts and email alerts for every game you start, the Morning Round-Up) with your email and clubs filled in; owners who already have SB Alerts on their phone don't get it, and email-only readers get the phone pitch. v3.86: ⚾ Lockout League trial run (Slip, Dec 15: "really remind everyone that this is a trial run. if you forget to play or don't get used to it off the bat, thats fine. Play when you remember, ask questions, these first few weeks are getting our feet under us."): a 🧪 trial-run note in every league email (series open, game day, 4-hour reminder, final, waiting-list placement), the series-open and final Discord posts, the /league join reply and On Deck's league lines; league.json carries trial for the site and the Club Kit; menu ⚾ League: trial-run note on/off (LEAGUE_TRIAL = no turns it off everywhere); a drawn series now opens on the minute it starts (the clock used to sleep up to 6 hours past the draw and could open it a few minutes late). v3.85: 🏈 CFB Playoff posts with pizazz (Slip, Dec 15: "post when game is found and to watch live, then results... Pizazz it up for the CFB playoff. HUT HUT HIKE!"): a 🔴 LIVE post with a Watch link the moment each quarter's game starts airing, then END OF Qn posts with the score, who leads, a quarter strip and a line of color (lead change, shutout, shootout, nail-biter), and a FINAL with 🏆, comeback/blowout/thriller calls; games are looked for every 3 minutes. v3.84: ✉️ new-message alerts (Slip, Dec 15: "Yeah Phone/Email"): when someone writes to your club in Messages (Club Kit or smallball.club/inbox), a 📲 phone push right away and an 📧 email at most every 6 hours (letter p on the How you get each alert table; phone users get it switched on once); owners who never opened Messages hear about it too through their SB Alerts clubs. v3.83: 🐞 CFB Playoff quarters post once (Slip, Dec 15: one quarter posted 3 times): an open game now saves which quarters it posted after every scan, and only one CFB clock runs at a time. v3.82: 📱 do:'ru' with t = brief gives the Morning Round-Up's front page as data (lead story, two items, games due) for the large Home Screen widget's ☀ panel (Slip, Dec 15: rotate SB Alerts panels into the widget); v3.81: 🏈 menu CFB Playoff: set the Discord channel (Slip, Dec 15: a new playoff channel; the Script properties page is read-only past 50): saves CFB_CHANNEL, where every CFB post goes, and posts a hello there. v3.80: 🏈 CFB Playoff first-round windows open now (Slip, Dec 15: "open them all now, people will probably want to start playing"): all four first-round games count from Tue Dec 15, 10 AM MT; deadlines stay 1 hour before each real kickoff, and the waiting list fills Texas Tech when its window opens. v3.79: Yesterday's leaders leads with the best single games. v3.78: 📅 Yesterday's leaders in the Morning Round-Up (the Player leaders robot's daily.json, top 3 hitters and pitchers). v3.77: 📧 email and phone come apart (Slip, Dec 14: "If I removed from email then it removes from everywhere"): every club has its own 📧 email switch (Prefs e; off = no emails about that club, its phone alerts carry on), an email's Unsubscribe link turns emails off instead of the whole account, and every email (match open, On Deck, Challenged and finals, Round-Up, TP, sign up again) leaves out clubs with email off; v3.76: 🗞 the alerts app's Morning Round-Up looks like a real newspaper (Slip, Dec 14: "It can be more newspaper like!", from the approved mockup): blackletter masthead with ears and a folio line, a front-page lead with byline and drop cap, centred section heads, the SBSN desk and briefs in two columns, newsprint fonts; saved editions use it too, the email keeps its plain look; v3.75: ☀ the Morning Round-Up in the alerts app (Slip, Dec 14): do:'ru' gives today's paper for the app (t = a past day gives that day's edition from the 📚 archive the bot keeps for every address, and days lists them), and a 📲 phone alert can announce it (Push letter r; NoMail r skips the email); 📝 a new From the SBSN desk section (on for everyone; RUSecs x leaves it out) carries SBSN's published write-ups (Hill Report, Tournament Rundown, League Update) from the last 30 hours, ones naming your clubs first, and video recaps of your games; v3.74: 📺 every "game found" spot links to watch the game live (Slip, Dec 14: "anywhere it says your game is in vs xxx and lists game ID … easy click to watch the game once it's going"): the Scramble nine-found post gets a 📺 Watch it live link like the other Game found posts, bracket.json's Slow Pitch legs carry their game ID (the page's 📡 played chips link to it), and the alerts app's do:'due' adds 📡 found rows (your tournament games that are found and airing) with a 📺 Watch link; v3.73: 📦 recent results for the alerts app (Slip, Dec 14: box scores that disappear once you've seen them): do:'results' lists your clubs' finished games from the last 2 days, do:'box' sends one game's box score; v3.72: 🌐 email and web sign-up for every SBTC tournament (Slip, Dec 14: "extend it to every tournament"): smallball.club/signup and the alerts app list every tournament taking sign-ups and sign up any of your clubs (ones you entered before with that email, or on your alerts list) with 🏆 Sign me up, not only last time's Slow Pitch clubs (do: spin with t = the tournament's web name); a new tournament set up from the menu (and every weekly repeat) emails last time's players a 🔁 Sign me up again button and tags them in Discord; v3.71: 🗓 Slow Pitch sign-ups stay open between tournaments (Slip, Dec 14: "tournament runs and finishes, sign ups reopen until the first day of the next SmallBall season. itll decide what star you are at that time"): with REPEAT_SEASON the next one opens 10 minutes after the champion and closes (bracket starts) at 9 AM Eastern the morning after the next SmallBall season starts (Slip: "signups ... will remain open until 9am eastern the morning after season change", the standard); the two Slow Pitch sign-ups open on Dec 14 are moved to that close once (SEASON9_V371); stars are read fresh 15 minutes before the close and at it, so each club lands in the main Slow Pitch or the Minor League by its stars then (a club can move to a sibling that has just closed but isn't drawn yet); 🔁 opt-in auto sign-up (Slip: "Allow for people to opt-in for being automatically resigned up"): per club, off by default, saved on the Auto Signup tab (main tabs), set on the signup page and the alerts app (do: spauto), in Discord (/autosignup), linked from the Club Kit; opted-in clubs are carried into each new one through the same carry checks (forfeits, gone clubs, stars, per owner); bracket.json lists them (auto); v3.70: 🗂 one desk report sent right away (Slip, Dec 14: "Send desk report now"; flag DESK_NOW_361); v3.69: 🗓 Slow Pitch runs once a SmallBall season, no carry-over (Slip, Dec 14: "Lets make Slow Pitch Tournaments run once a season. And turn auto-resign up off. Just make it easy to resign up for players."): with REPEAT_SEASON = yes the next one opens when the next SmallBall season starts (not right after the champion), sign-ups stay open REPEAT_HOURS (no early close), nobody is signed up automatically (REPEAT_CARRY off); last time's clubs are invited back instead: a 🔁 Discord post tags them, and one email per owner (entrants with an email, plus alerts-app users with sign-ups on for that club) has a one-tap 🔁 Sign me up again button per club (docs/signup/); the alerts app and that page can also sign a returning club up or withdraw a club (do: sp / spin / spout / splogin, signed in by email); bracket.json lists last time's clubs (back) for the Club Kit; set once on both weekly Slow Pitch tournaments; v3.68: ⚾ ⚔ alerts only call a game Lockout League when the two clubs' cities are in an open series right now and it's a league game kind (Slip, Dec 14: a game between two clubs that rep Lockout teams got the tag before Opening Day); v3.67: 🔴 do:'live' for the alerts app (Slip, Dec 14: "Show LIVE games now with a number collapsed and then open to a list of all live games for your teams"): every game of your clubs still airing (runs hidden, air end ahead), read from SmallBall's public game lists at once, cached 1 minute; v3.66: 🎯 good matches leave Due Up (Slip, Dec 14: "When nothing is due up that's when we suggest BL games... mark teams trying to qualify and if they need more games to win"): do:'due' returns them as gm, for every BigLeague club (up to 8), each with its ProLeague standing (on track, or how many more wins it needs); the app shows them under "Feeling frisky?" only when nothing is due; v3.65: 🏆 Due Up's ProLeague line only counts fixtures your club starts (Slip, Dec 14: "only pull games that the team needs to initiate. Not games left to play against it"): the club must be the away side, as in every SmallBall challenge (the home club is the one challenged); "N to start"; v3.64: 🔋 TP alerts start on at 60% full by default (Slip, Dec 14: "Add default TP threshold at 50-60% (when bench is full)"): a blank TPAt means 60%, only a saved Off stops them; the alerts page and the Club Kit walk-through offer 50 / 60 / 75 / 90 / 100%; v3.63: 🔔 the Club Kit's "Want alerts?" walk-through asks do: 'has' (no email) whether any of up to 10 clubs already gets alerts, so it skips owners who signed up (only which of those clubs are on, nothing else); v3.62: ⚡ the alerts app's Due Up also lists 🏆 ProLeague fixtures your clubs still have to play (the next one per club, read from SmallBall with the script's login, with ▶ Play) and a 🎯 good match pick per BigLeague club for everyone: a random owner's club at the same stars that started a game in the last 3 days (Slip, Dec 14: "just a random same star BL matchup. Not the lowest star possible in same star rank"; none of the private kit's pick logic); v3.61: 📲 phone alerts and 🔋 TP alerts (Slip, Dec 14: "build the alerts web portal first... push notifications and emails in one spot", "TP threshold alerts... for selected (or all) teams"): the alerts page is also a Home Screen app; each alert (🔔 match open, ⚾ On Deck, ⚔ Challenged, 📦 finals, 🔋 TP) can go by 📧 email, 📲 phone push or both (Email Alerts columns Push = letters sent to the phone, NoMail = letters not emailed; m d c f t), sent through the bot's /push/send, which also keeps each app user's recent alerts; 🔋 TP alerts: every 30 minutes the ticked clubs' team TP is read from SmallBall and an alert goes out once a club reaches the address's threshold (TPAt %, 0 = off; TPSent remembers who was told until it drops 10 points below); the page's ⚡ Due Up list comes from On Deck's own lists (do: due); v3.60: 🗂 the desk report's bug list stops crying wolf (Slip's Dec 14 report): a GitHub robot only counts as failed when its latest run failed (a failed website deploy that GitHub's next run fixed is left out), and the HtH Leaderboard counts as stale after 12 quiet hours (it only republishes when something on the Hill changes, so a quiet night isn't a bug); v3.59: ⚔ games your own clubs start (Slip, Dec 14: "Alerts and Box scores for games you initiated as well. Maybe alerts for games you initiate is off by default but box scores on"): with ⚔ Challenged on, a game one of your ticked clubs starts (away) now sends its final score and box score too (on by default), and, if you tick it, a 📺 start email first so the final threads under it (off by default); same game kinds filter; Mine column on Email Alerts (letters s start, f final; '-' none; blank = f); v3.58: ⚔ Challenged emails say what kind of game it is (Slip, Dec 14): a 🏆 ProLeague game (your league and place), an SBTC tournament match, a ⛰️ Hill or 🌱 Farm charge (who's charging whom, title shots), a ⚾ Lockout League game, a 🏈 CFB Playoff game, a BigLeague game or an exhibition, in a label up top and in the subject; each address picks which kinds it wants on the alerts page (ChalKinds: p ProLeague, e tournaments/Hill/leagues/CFB, b other BigLeague, x exhibitions); v3.57: 📧 emails switched to alerts@smallball.club once by the script itself (Slip, Dec 13: "force email switch"); the 📧 menu item still turns it back to Google; v3.56: 🗂 daily desk report (Slip, Dec 13): once a day at DESK_HOUR ET (default 6 AM) an email only to the script's owner (or DESK_EMAIL) with email readers (new today, Round-Up, On Deck, Challenged), Club Kit owners spotted, SmallBall health, and a bug report (Log errors and email fall-backs in 24 h, failed GitHub robots, stale public data, the SmallBall login, email sending); menu 🗂 Desk report: send me one now; DESK_OFF = yes stops it; v3.55: 🐞 the Morning Round-Up and On Deck no longer go out again every 10 minutes (Sheets turned the saved send date into a date, so today never matched); 📧 Email Readers tab (menu 📧 Email readers: who gets what, and once a day by itself): every address with its owner names, clubs and which emails it gets, with totals; v3.54: 🏟 the Round-Up's Your clubs section gets club cards (Slip, Dec 13, from the approved mockup): a scoreboard strip (clubs, yesterday's W–L, leagues, tournaments, Hill & Farm), one card per club with a stripe in its team colours and yesterday's W/L chips, Lockout League teams and CFB schools as coloured badges with the series or window and games due, ProLeague place with ▲/▼ zones, Hill/Farm rank, tournaments (🎯 what's due, 👑 defending champion) and the trophy case; v3.53: ☀ the Morning Round-Up is a newspaper on your front step (Slip, Dec 13): masthead with the season day, a lead story (perfect game or no-hitter, a new King of the Hill, a champion, else the State of SmallBall), then the sections each owner picks on the alerts page (RUSecs: ⚡ your games today, 🏟 your clubs with yesterday's scores, 📰 around SmallBall, 📊 leaders, 🩺 State of SmallBall goals with progress bars); v3.52: ☀ Morning Round-Up (Slip, Dec 13): an opt-in daily newsletter on the alerts page (☀ switch, hour ET default 5 AM, per club ☀ column), quiet days too: ⚡ due today with ▶ Play and what's coming up (On Deck's lists), 🏟 your clubs (stars, BigLeague record, ProLeague place, Hill rank, Lockout League team, open events, last active, from owners.json), 📰 around SmallBall (champions crowned in the last day, the Hill's #1, the Health numbers); menu ☀ Morning Round-Up: send a preview; v3.51: ⚔ Challenged emails (Slip, Dec 13): opt-in on the alerts page (⚔ switch + per club); every 5 minutes the opted-in clubs' public game lists are read, and a new game where your club is home (the challenger plays away) that is still airing sends "X challenged Y" with a watch link; once it has aired, the final (score, line score, top hitters, home runs, replay link) goes out as a reply in the same email thread (In-Reply-To the bot's message id); Challenged tab; menu ⚔ Challenged: check now; v3.50: ⚾ On Deck (Slip, Dec 13): an opt-in daily email (switched on per address on the alerts page) for people on the Email Alerts tab, at their hour (ET, default noon) and only when something is due: ⚡ Due up (games your clubs start now, with ▶ Play and the deadline: tournament matches, Slow Pitch games, Scramble tee-offs, your Hill and Farm charges, Lockout League games left today, CFB Playoff games) and ⚾ On deck (what's coming: matches waiting on an opponent or the next wave, games the other club starts, charges against you, series and CFB windows about to open, sign-ups closing); it reads the same public files as the Club Kit's ⚡ Game due bar; per-club picks on the alerts page (games due, sign-ups) also decide which clubs get match-open emails; menu ⚾ On Deck: send a preview; v3.49: 📧 emails can come from alerts@smallball.club (Slip, Dec 13): every email (league, CFB, SBTC alerts, codes, feedback) goes through one helper that, with menu 📧 Email: send from alerts@smallball.club switched on (script property MAIL_VIA = bot), sends through the bot's /mail route (Cloudflare Email Service) and falls back to Google's MailApp for any email the bot can't send; off by default, so nothing changes until Slip flips it; menu 📧 Email: send me a test from alerts@smallball.club says in plain words what's still missing; v3.48: 🚫 weekly carry-over checks (Slip, Dec 13): when a weekly tournament reopens, a club that forfeited a game last time (Slow Pitch skipped game; a no-show counts for both clubs) isn't carried over (CARRY_FORFEITS = no turns that off; it can /signup again), nor a club SmallBall no longer has, a duplicate, or an owner's clubs past MAX_PER_OWNER; carried clubs' stars are read fresh, and a club outside the star range moves to the tournament it fits or comes out (a 7★ club never stays in the 0-6★ Minor League); the carry-over post lists who wasn't carried and why; ⭐ when SmallBall's profile can't be read, stars come from the Season snapshot robot's stars.json instead of the stored number (the Hill's Crez bug); v3.47: 📧 League owner emails (Slip, Dec 13, from approved mockups): one email per owner covering all their teams: 🆕 series open (your games up to LEAGUE_PER_DAY with ▶ Play, 3 steps, the day-by-day calendar), ⚾ game day each later day 30 min after noon ET (series score dots, yesterday, your games today with results, today so far + your squad), ⏰ 4 hours left only for clubs that haven't started a game today, 🏁 series final (game by game, your squad, division standings, next series); the team page can turn daily emails off (NotifyEmail 'series'); menu ⚾ League: preview the series emails sends all four to you (made-up games before Opening Day); the old per-club series email is replaced; v3.46: ⚾ League feedback + owner note (Slip, Dec 13): the league's feedback page (docs/league/feedback/, through the bot's /league/web route with city 'feedback:') saves each note on a League Feedback tab and emails it to the script owner; menu ⚾ League: email every owner a note sends the one-time "grow your squads" note (up to 3 teams, join other squads, early-weeks kinks, feedback link) to every rep with a verified email and email on, after showing the count and offering a preview to yourself first; v3.45: 🧭 bracket pages are written in the SmallBall.Club look (site header, assets/bracket.css; Friday Night Lights gets its own title font), so a rebuilt page keeps the shared tournament look; no change to how tournaments run; v3.44: ⚡ games are found the moment they start: SmallBall now hides a game's runs until it has aired, and the script used to wait for the runs, so Game found posts (and LIVE on the page) came about 20 minutes late; now the game is found right away and its score is filled in once SmallBall shows it; v3.43: 🏈 CFB late claims (Slip, Dec 9): a playoff school with no club when its window opens stays open to claim until air time; the club joins the live game right away (Discord post with Play links), and the page keeps its Claim button; v3.42: 🏈 CFB Playoff windows are 72 hours (Slip, Dec 9: games can be played up to 72 hours before the matchup): each window opens 72 hours before air time (73 h before the real kickoff) and closes at air time; v3.41: 🏈 CFB Playoff: no more fan first dibs (Slip, Dec 8): schools are first come, first served, a full school says Taken, /fan answers that declarations are retired; v3.40: 🏈 CFB Playoff format (Slip, Dec 8): live quarters (each game posts as found, final after 4 or at the deadline); one SmallBall club per school; in the 24-hour window each club starts 2 BigLeague games against the other (4 games = 4 quarters, in the order they finish), total runs wins, later quarters break ties; a school with no club loses to one with a club; v3.39: 📧 SBTC email alerts for any tournament (Slip: for people who prefer email): sign up on docs/alerts/ with email + club IDs (6-digit code through the bot's /league/web route, city 'alerts:'; Email Alerts tab), then every match that opens with one of your clubs (Quick Draw, Slow Pitch, Scramble) sends an email with who you play, ▶ Play buttons and the deadline; v3.38: 🏈 CFB Playoff gets the League's claims and alerts: claim a school on the playoff page by email (6-digit code, through the bot's /league/web route with city 'cfb:<school>'), a 🎲 waiting list that fills empty squad spots when a window opens (a fan's bump sends the walk-on there), squads shown as owner name · club ID, claims carry through the playoff (Event 'playoff'; a squad locks only while its window is open), W:<GameID> sides fill with that game's SmallBall winner, menu 🏈 load the real playoff bracket, and window-open emails with your quarter, who you play and a ▶ Play button; email helpers shared with the League (mailWrap_, tabX_); v3.37: ⚾ League small squads: a club may play the same opposing club ceil(LEAGUE_PER_DAY / their squad size) times a day (1-rep squad: 3 games vs it); v3.36: ⚾ League 🎲 waiting list: sign up with team 'Waiting list' (site option, /league city:Waiting list); placed at each draw where needed most (starts a squad when the active count is odd, else the thinnest squad, weakest on ties) and posted in the league channel; league.json wait; v3.35: 👤 owner name · club ID instead of SmallBall club names on bracket and Scramble pages and in Discord match posts; real first + last names show the first name only. v3.34: 🚚 a club outside a tournament's star range leaves it even when the tournament it fits is already being played (e.g. a 4★ club carried into the main Slow Pitch while the Minor League runs): it's taken out, with a note, and plays the next one there (carried over if it's already entered, else signed up when that one opens); v3.33: ⚾ League shows reps as owner name + club ID everywhere (Discord rosters, replies, emails), not club names (Slip); v3.32: ⚾ League Opening Day moved to Thu Dec 17, 12 PM ET (first series a full Thu-Sun, 4 games); v3.31: ⚾ League announced (Slip, Dec 7): promo is on unless LEAGUE_PROMO is 'no'; republished once; v3.30: ⚾ League announce switch: menu ⚾ League: ads and site banner on/off sets LEAGUE_PROMO, published as promo in league.json (site banner + SBSN league ad spots read it; off by default); v3.29: ⚾ League series follow the week (Slip): Mon-Wed (3 games) and Thu-Sun (4 games), each opening Mon/Thu 12:00 PM ET (daylight-time aware); Opening Day Tue Dec 15 is a 2-game Tue-Wed opener; series carry their end time in league.json; v3.28: ⚾ League: an owner can rep up to LEAGUE_MAX_TEAMS teams (default 3), a different club on each; website claims more teams from the team page (do:add, no new code), step down per team, alert switches and the Discord link cover all your teams; /league leave:True city: picks which; games between one owner's own clubs don't count; v3.27: ⚾ League scoring hardened: only games a club STARTS count (its first LEAGUE_PER_DAY a day, once per opposing club), so being challenged never uses up a club's games; each team's day = win % of its own started games with a one-win, one-loss head start (a team that started games beats one that didn't); a win LEAGUE_STAR_GAP★+ (default 3) over the club it challenged counts LEAGUE_GAP_WIN (default half); BigLeague games only (LEAGUE_KINDS default big); rosters and stars lock at each draw (Rosters column); email codes limited (1 a minute, 5 per 6 h per address, none while under 150 emails left today); v3.26: ⚾ League website sign-up: email + team + club → 6-digit email code → rep; team page (email/Discord settings, unsubscribe, step down); /league link: ties a website rep to Discord, /league email: adds email for a Discord rep; series-open emails with who to play and ▶ Play buttons; needs Google's email permission once (menu ⚾ League: send a test email); v3.25: ⚾ Lockout League series: draws 12 h before each 3-day window (teams with a rep; recent opponents avoided, division rivals favored, home alternates, odd team off), counts BigLeague + exhibition games between the two teams' clubs every 10 minutes (pair once a day, LEAGUE_PER_DAY games a club a day, default 3), each day = one game (more wins; ties: run difference, then the last game; none = rainout), series-open post with pings and final posts in LEAGUE_CHANNEL, standings in league.json; v3.24: ⚾ League uses the American League and National League (no Junior/Senior Circuit); any star level can rep a team; v3.23: ⚾ League shows real team names inside SmallBall (Discord, league page; league.json has team + city); city names stay the broadcast-safe name; no logos; v3.22: ⚾ SmallBall MLB Lockout League city claims: /league city: club: reps a big-league city (one owner, one club, one city; first rep is captain; cap LEAGUE_CAP, default 8), League Reps tab, docs/league/league.json; v3.21: bracket page: bigger club IDs, each on its own line, and a ▶ Play button on every unplayed Scramble game (tees off as the right club). v3.20: 🕐 times players read are in Eastern: messages say ET, bracket and Scramble pages show ET with the reader's own time (or their picked zone) beside it; v3.19: ⛳ open Scramble matches that aren't played yet get their tee times put right (front 9 top team, back 9 bottom team), for the two Scramble #2 quarterfinals that opened under 3.17; v3.18: ⛳ Scramble tee-off is by nine again (Slip: "Front 9 back 9"): the top team starts both front-nine games, the bottom team both back-nine games, in every match; a 🚩 line in each match post and a banner on the matchup card say who. (3.17's bracket-round rule was a misread, live for minutes, no match opened under it); v3.16: ⛳ Scramble tee-off wording matches how it works: every club tees off once, the top team on the front nine, the bottom team on the back; v3.15: ⛳ Scrambles from Dec 6 on are pure single elimination (Slip): no consolation bracket whatever CONSOLATION says; stroke play stays everyone's first match; v3.14: the new scoring isn't called "Scale D" anywhere players see it (Slip): it's just the scoring; v3.13: 💧 water ball removed (Slip): Scale D is plain, 0 runs is a bogey and nothing is worse; v3.12: ⛳ Scale D starts tonight with Scramble #2 (Slip), and the page's How it's scored, handicap and fine-print text match it; v3.11: ⛳ Scramble Scale D: each hole scored to par from its runs (0 bogey, 1-2 par, 3-5 birdie, 6-9 eagle, 10+ albatross; lower wins the hole), 💧 water ball: blanked while the other team scores 3+ on that hole = double bogey; same rules in every matchup (no star-gap bogey rule, no match-play strokes), no 3-run cap in stroke play; nine reveals and auto-clinch now use the exact hole rules of the final score; v3.10: 🎰 Odds box says you can bet on yourself with extra juice; v3.09: favicons on bracket pages (🏆, 🐢 for Slow Pitch); v3.08: 🏷️ club names follow SmallBall: a renamed club shows its new name on the bracket and in posts (every check during sign-ups, hourly while the bracket runs); v3.07: ⭐ every bracket page and post shows stars as SmallBall's whole-star level (older decimal entries like 7.2 show as 8★); v3.06: ⭐ stars pulled from SmallBall are whole-star levels the way SmallBall shows them (its star10 rating, else stars/10 rounded up), for sign-ups, pages, posts and star routing; v3.05: 🎰 match posts carry the sportsbook odds (opened: match + each game; after game 1: the new match odds; result: the closing odds and which bets cashed), Config BET_LINES; 🎰 odds boxes stack on phones and in bracket columns; v3.04: bracket pages say ⭐ My games instead of Mine; v3.03: 🎰 Odds mode on bracket pages: a toggle beside Mine · Live · Full shows the Hill sportsbook's match and game odds on each card with tap-to-bet links (off to start, remembered per browser); v3.02: bracket data keeps each aired Slow Pitch game's score (lg) after the match, for the Hill's game-by-game bets; v3.01: 🔁 weekly Slow Pitch restarts 48 hours after the champion (was 24); the open Minor League #2 gets the extra day; v3.00: 🆕 brand-new clubs with no games yet can sign up (checked on their SmallBall profile; their stars route them, so new clubs land in the Minor League); v2.99: one-time: Cen-Cal Gophers signed up for the next Minor League; v2.98: 🚚 clubs outside a tournament's star range move by themselves to one they fit (same pace, still open); a club's tier is its whole SmallBall stars (6.8★ = 6★); the main Slow Pitch is 7★ and up; a finished weekly tournament wakes for its restart in 11 minutes, not 6 hours; v2.97: ⭐ star levels come from SmallBall, not the form: sign-ups take SmallBall's stars, every entry's stars follow SmallBall while sign-ups are open (fresh at the close, then locked for the bracket), so pages, posts and seeding all show the real stars; v2.96: 🔁 weekly restart with carry-over (REPEAT_HOURS, REPEAT_CARRY): 10 minutes after the champion, the next one opens for REPEAT_HOURS with everyone already signed up (they can /withdraw, new clubs /signup), then draws by itself; on for both weekly Slow Pitch tournaments (24 h); v2.95: a new version wakes every tournament right away (so Slow Pitch matches that are ready open now); v2.94: 🐢 Slow Pitch matches open the moment both clubs are known, each with its own 24 hours (no more waiting for the daily turnover); v2.93: Slow Pitch looks for games every 5 minutes (was 15); v2.92: 🐢 Slow Pitch posts shout the 24 hours (bracket-set post, round-open post) and a ⏰ 4-hours-left reminder tags clubs that haven't played; v2.91: bracket pages get the Club Kit tournament-page look: sticky Now bar, ⭐ Mine / 🔴 Live / 🗂️ Full views, your path (Win → / Lose →), round pills, folded finished rounds, AIRING pulse, ✨ JUST IN glow, ▶ Start pills, star chips; v2.90: 🏛️ Scramble #1 archived to the Hall of champions, Scramble #2 opens (Sun Dec 6, 6 PM); Scramble pages list 🏛️ Past Scrambles; v2.89: ✍️ bracket.json carries the sign-up form's pre-fill fields (pf) and each scramble club's stars, for the Club Kit's My SBTC page; v2.88: bracket.json matches say where each side comes from (fa/fz), so the Club Kit can show "win → / lose →"; v2.87: ⏳ with MIN_CLUBS set, sign-ups close and the bracket draws the moment the minimum is reached; v2.86: 🟥 Scramble bogey rule (from the next Scramble, MP_BOGEY_GAP, default 3★): in match play the higher-star team's blank innings are bogeys when it has 3★+ on the other team, so the other team's blank wins the hole; it replaces the match-play strokes; v2.85: ⚾ SmallBall scoring view shows every game inning by inning (line scores); v2.84: ⚾ Scramble page switch: Golf scoring / SmallBall scoring (each game's final, team runs and game wins); v2.83: the main weekly Slow Pitch allows 2 clubs per owner too; v2.82: the Slow Pitch Minor League waits for 4 clubs and allows 2 per owner; v2.81: ⏳ MIN_CLUBS: short at sign-up close, the start moves back a day and sign-ups stay open (the weekly Slow Pitch waits for 8); v2.80: ⏩ Post a found result now works for Scramble games too; v2.79: 🔒 Scramble auto-clinch (a team out of reach advances now, scored in full later) and ⏭️ Advance now, score later in the menu; v2.78: from next week the Scramble counts exhibitions too and airs results after 10 minutes; the draw post explains the one-tee-off-each order; v2.77: a new page version republishes right away, even mid-tournament; v2.76: finished match cards keep the 🐦 birdie / 🦅 eagle / 💥 albatross badges; v2.75: finished Scramble match cards show the match score (holes won per nine and in all, the result) instead of runs to par; v2.74: ⛳ Scramble stroke play caps a hole at 3 runs, handicaps 2 strokes a star (max 12); from next week, match-play strokes for the lower-star team (1 per 1.5★, max 9) and "fewer blank holes" as the tiebreak after total runs; v2.73: nines revealed before v2.71 get their page score filled in; v2.72: 🏆 the stroke-play leaderboard updates after each revealed nine, and counts every team's first match (byes play theirs in round 2); v2.71: Scramble page: revealed nines show on the match cards (holes won per nine, game scores on the chips), rounds stack on phones; v2.70: 🏌️ Scramble nine reveals: once both games of a nine have aired, the two finals and who took that nine post right away; v2.69: 🏌️ Scramble tee-offs fixed: every club starts exactly one game (Team A both front-nine games, Team B both back-nine), was one club twice and one never; v2.68: ⏭️ /entry also tells you who you play next (your open match, your Scramble games with Start-it links, or what you're waiting on); v2.67: new sign-up forms are published when they're made; v2.66: the Scramble preview shows a 🧩 placeholder club when the count is odd (we add one more at close); v2.65: the Scramble's example draw shows the consolation; v2.64: 🥉 Scramble consolation (CONSOLATION, default yes): first-round losers play on in a consolation bracket (4 teams = one match, played while the final is on); the champion is crowned once it's done too, posts and page say so; v2.63: ⚾🌱 tournaments posting to the same Discord channel share one page with a Major League / Minor League switch (flips in place, #league= links, Your club carries over), and the sign-up box says 6★-and-under clubs can play both; v2.62: the Minor League setup reads the main Slow Pitch's times as dates (v2.61 stopped there) and reuses the blank slot that try left behind; v2.61: 🌱 one-time setup: the first run creates the SBTC Slow Pitch Minor League (6★ and under, same channel, times and format as the weekly Slow Pitch, weekly, sign-up card posted) and moves the main Slow Pitch's 6★-and-under clubs over; v2.60: 🚚 Move a club to another tournament (menu): copies its sign-up to the other tournament, withdraws it here, posts a note and refreshes both pages; v2.59: 🔄 Check SmallBall now refreshes the page of every tournament still taking sign-ups, not just the one you're working on; v2.58: a new script version republishes each page's data by itself (no sign-up or Config change needed); v2.57: How it works / Rules start open on every page; v2.56: 👀 the Scramble page previews the teams before the draw, marked not final: the same high-with-low pairing the draw makes (SmallBall stars, cached 30 min), the alternate, an example bracket (real seeds are random), and Your club shows your projected partner (snapshot: proj); v2.55: 🏅 the Scramble page shows How it's scored: match play (no handicap, tiebreaks, the Nassau fallback when box scores aren't connected), stroke play (low team net, low player gross and net) and a live handicap table for every club and team, the same math the stroke-play scorer uses (snapshot: scoring); v2.54: 🧩 SBTC page kit: every tournament page shares one set of pieces (sticky jump bar, status box, numbered steps, counts, Your club picker and next-step card, buttons), themed per page; the Sunday Scramble page gets it too (team-aware: your partner, your two games, who tees off, a Tee off button); compact headers with chips, calmer section colors, a smaller vault button on phones, the draw before the roster; v2.53: 🧭 bracket pages say what's happening and what to do: a status panel up top (sign-ups open with 3 steps and a countdown, or Live with to-play / games found / done counts, or Finished), a Your club picker that gives each player their exact next step (with a Start button, Slow Pitch shows your game and theirs), an On the field now list of every open match, Discord-first sign-up, the bracket preview folds away, swipe hints; snapshot adds the Discord channel link, the star range and each Slow Pitch game's status; v2.52: 🐢 two tournaments can share one channel (Slow Pitch + the Slow Pitch Minor League): /signup, the 🏆 button and /withdraw pick by your club's stars (a club that fits both goes to the Minors, with a note on how to enter the other) or by where you're entered; `tournament:` still picks one by name; v2.51: 🐢 Slow Pitch scores post game by game: each game's score as soon as it airs (with who leads on total runs), and a match is decided the moment both games are in; the round's close only settles anyone who didn't play; v2.50: ✍️ announcements lead with Discord sign-ups: the card itself carries 🏆 Sign me up / My entry / Withdraw buttons (through the bot), /signup and /join are the main way in, and the form is the backup; v2.49: 🃏 Discord posts go out as cards like the Hill's (CARD_POSTS); the announcement follows the pace: 🐢 Slow Pitch explains rounds, two games and total runs, ⚡ Quick Draw says no clock; v2.48: ⛳ SCRAMBLE_PARTNERS = matched (default): every Scramble team is paired by stars, highest with lowest, and partner picks are ignored; picks brings them back; v2.47: ⚡ Quick Draw / 🐢 Slow Pitch pace (PACE): Quick Draw = no clock, either club starts, the Scramble too; Slow Pitch = 24-hour rounds, each club starts one game, total runs wins, results revealed when the round closes (road runs, then the higher seed break ties; skip your game and you're out); 🔁 REPEAT_WEEKLY sets up next week's by itself an hour after the champion is crowned; v2.46: 🏈 SmallBall College Football Playoff: /fan declarations (Fans tab, docs/playoff/fans.json) and /squad squads (4 clubs, max 3 per owner, fans bump walk-ons in the playoff), the CFB Games tab, 24-hour windows, quarters by stars, the air-time reveal in #🏈・cfb-playoff (docs/playoff/cfb.json); v2.45: 🏅 Scramble stroke play: Round 1 is also a stroke-play round (low team net, low player net and gross, handicaps from stars), on the page and in Discord; v2.44: sign-ups always close 5 minutes before the start, when the bracket draws; v2.43: 🏷️ names: everyone shows as their SBTC display name (/name in Discord), else their SmallBall owner name, else the name they signed up with; Discord pings are unchanged; partners can be named by any of those; v2.42: ⚖️ Scramble partners without a pick are matched high with low by stars (SmallBall's own stars, locked at sign-up close): highest with lowest, 2nd with 2nd-lowest, and so on; v2.41: ⛳ the Scramble rules box is a 6-step walkthrough (teams, games, innings not wins, a worked front-nine example, what you want, fine print), and the all-square tiebreak now says plainly that more total runs wins; v2.40: Discord's 1015 block on Google goes through the bot relay right away instead of waiting; ⚕️ health check covers the bot; v2.39: 🪪 My SBTC Account panel: clubs + entries on one private card; v2.38: 🎟️ My clubs: /join saves every club once, /signup and 🏆 offer them as a pick list, a Join panel; v2.37: the bot's 🏆 button post goes through the Worker (Discord blocks Google); a club ID typed in another /signup box still counts; v2.36: 🤖 Discord sign-ups: 🏆 Sign me up button, /signup, /withdraw, /entry through a Cloudflare Worker; v2.35: Game found posts: the two clubs, watch link, when it's over; v2.34: one clean club line in every Discord post: @member · Club · ID; v2.33: no match clock: a match stays open until it's played, either club can start the game (the two decide in chat), and slow matches are the organizer's call; v2.32: Discord posts put each club's ID right after its name, and match posts drop the "check YOUR CLUB" note; v2.31: as soon as one grand finalist is known, the grand final jumps to the top of the bracket page and shines; finished rounds shrink to slim columns on the bracket page, so the rounds still being played get the room and sit in view without scrolling sideways; v2.30: every club named in a Discord post links to its team page in SmallBall; v2.29: knocked-out clubs are crossed off the club ID list with a 🥊 and their finish (#16 of 23), still-alive clubs first; v2.28: finished games and finished rounds fade back on the bracket page (hover to bring one up); v2.27: 🏁 knocked-out leaderboard: places by how far each club got, total runs breaking ties between clubs out in the same round; v2.26: once the bracket is live, the club ID list moves below the bracket; v2.25: the page's results timing follows POST_DELAY_MINUTES; v2.24: 🎯 Count a game for a match (a game played a little before the match opened, or one the search missed); v2.23: ⏩ Post a found result now (skips the airing wait for one match); v2.22: while the losers bracket's first round waits for the play-ins, the page lists who has dropped so far; v2.21: every tournament post carries the live bracket link (the sign-up link drops off once the bracket is drawn); v2.20: the rules box starts closed; v2.19: losers-bracket round 1 is re-paired by stars once the first-round games are done, so the low-star clubs who drop meet each other; v2.18: with byes, the lowest-star clubs play the first-round play-in games and the bigger clubs get the byes; v2.17: the seeding search finishes with seed swaps, so first games really pair similar stars; v2.16: big brackets (16+) draw compact one-line match cards, and first-round byes (and open spots on the preview) fold into a list instead of empty boxes; the bracket page republishes itself when its template changes; v2.15: club stars read the number out of answers like "8*" or "8 stars"; 🔁 Retry sign-ups menu item re-runs chosen form answers; v2.14: seeds also redraw when a club's stars or owner change; the same owner is found by Discord ID, then owner name, then sign-in, so two Google accounts don't hide it; v2.13: random seeding is redrawn with every new sign-up, shown on the preview, and that's the bracket that gets drawn; the page picks up Config changes (prizes...) on the next check; ⏰ sign-up reminder post; v2.12: the champion post names the grand finalists (winners- and losers-bracket champs) and the best low-star club (LOW_STAR_PRIZE); 🎙️ MVC poll menu item posts a Discord poll; v2.11: random seeding pairs similar-star clubs in their first games (and still keeps one owner's clubs apart); v2.10: 🏦 the Prize Vault credits every ticket to its SmallBall owner and club, including ones the vault club bought in the shop; v2.9: random seeding keeps one owner's clubs apart (opposite halves, as late a meeting as the bracket allows); v2.8: 🧪 Mock tournament: plays a whole pretend bracket through the real Discord posts, then 🗑️ deletes them; v2.7: every time says its zone (MT in the Sheet and form, "your time" in Discord, your zone on the pages); MAX_PER_OWNER lets an owner enter more than one club (🛠 Allow two clubs per owner); v2.6: 🏦 Prize Vault: club 1008's ticket tray published hourly for the Prize Vault page, with donors credited automatically, and a 🎁 Donate link on every bracket board; v2.5: ⛳ Scramble matches are 18 holes of match play from the box scores, with birdie/eagle scorecards (🔑 Connect SmallBall box scores; Nassau if they can't be read); v2.4: 📣 announcement menu item, 🔎 matchup cards; v2.3: ⛳ Two Man Scramble format (two-club teams, Nassau scoring) with its own golf-course bracket page; v2.2: the 🆕 New tournament pop-up is back, with run-alongside; v2.1: several tournaments at once in one Sheet, each with its own form, tabs and page; v2.0: Tournament Central: one Sheet runs tournament after tournament (🆕 New tournament), a ✅ Health check, and a Tournaments page; v1.4: the live bracket can live on GitHub Pages; v1.3: sleeps when nothing is due, to save Google run time; v1.2: a bracket preview while sign-ups are open; v1.1: blank-form sign-ups for returning players) · by Slip (slipnsliders) for the SmallBall community
 * A Google Sheet + Form + Apps Script that runs a SmallBall tournament on its own:
 *   sign-ups on a Google Form → a seeded bracket → fixed waves of matches → BigLeague games found on
 *   SmallBall automatically → results posted to Discord once each game has aired (no spoilers) → a live
 *   bracket web page with a "save as image" button. No-shows and ties are handled by the rules below, so
 *   it keeps running when the organizer is away.
 * Read-only on SmallBall: it only reads the public game list (/games/all?club=ID). It never plays,
 * trains or saves anything there. Owners play their own matches.
 *
 * SETUP: Extensions → Apps Script, paste this file, Save. Run `setup` once (approve). Fill in Config.
 * Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone) for the live bracket.
 */

// ===================== Settings (the Config tab) =====================
const DEFAULTS = {
  TOURNEY_NAME: ['Black Friday Brawl', 'Shown everywhere'],
  DISCORD_WEBHOOK_URL: ['', 'Discord channel → Edit Channel → Integrations → Webhooks → New Webhook → Copy URL'],
  LOG_WEBHOOK_URL: ['', 'Optional: a private channel that gets the Log (errors, rejections)'],
  FORMAT: ['double', 'double (double elimination), single (single elimination) or scramble (⛳ two-club teams, 18 holes of match play)'],
  GRAND_FINAL_RESET: ['yes', 'Double elimination: if the losers-bracket champ wins the grand final, play once more (yes/no)'],
  SEEDING: ['signup', 'signup (sign-up order), stars (most stars first) or random'],
  CARD_POSTS: ['true', 'Discord posts as cards like the Hill\'s (true) or plain text (false)'],
  SCRAMBLE_PARTNERS: ['matched', 'Scramble: matched (everyone is paired by stars, highest with lowest; partner picks are ignored) or picks (partners who name each other go first)'],
  STROKE_HCP_RATE: ['2', 'Scramble stroke play: handicap strokes (runs) per 18 holes for each star (10-star scale) behind the best in the field'],
  STROKE_HCP_MAX: ['12', 'Scramble stroke play: most handicap strokes anyone gets per 18 holes'],
  MP_BOGEY_GAP: ['3', 'Scramble match play: when a team has at least this many more stars than the other (both clubs added), its blank (0-run) innings count as a bogey, so the other team\'s blank wins that hole. 0 = off'],
  SIGNUP_CLOSE: ['2026-11-26 21:00', 'Not used any more: sign-ups now close 5 minutes before START, when the bracket is drawn'],
  START: ['2026-11-27 09:00', 'Wave 1 starts (yyyy-MM-dd HH:mm, Mountain time)'],
  PACE: ['', 'quickdraw (⚡ no clock: play as fast as you can, either club starts the game) or slowpitch (🐢 24-hour rounds: each club starts one game, total runs wins, results revealed when the round closes). Blank = the old way'],
  REPEAT_WEEKLY: ['no', 'yes = an hour after the champion is crowned, next week\'s opens for sign-ups by itself (same settings, a week later)'],
  WAVE_MINUTES: ['60', 'Minutes to play each match. Wave 1 opens at START; after that a match opens as soon as both clubs are known'],
  ALLOWED_KINDS: ['big', 'Game types that count, comma separated: big, pro, exhibition'],
  POST_DELAY_MINUTES: ['25', 'Results post this long after the game is played, once it has aired (official games air about 22 minutes)'],
  NO_SHOW: ['higher seed', 'No game in the match window: "higher seed" moves on automatically, or "commish" waits for you'],
  TIE_RULE: ['replay', 'A tie: "replay" (play again; the match gets 30 more minutes) or "higher seed"'],
  MAX_CLUBS: ['32', 'Sign-ups stop at this many clubs'],
  REPEAT_SEASON: ['no', 'With REPEAT_WEEKLY: yes = once per SmallBall season: the next one opens for sign-ups 10 minutes after the champion and sign-ups close at 9 AM Eastern the morning after the next SmallBall season starts; last time\'s clubs are invited back, and only clubs that opted in to auto sign-up are carried'],
  REPEAT_HOURS: ['', 'With REPEAT_WEEKLY: blank = next week at the same time; a number (like 24) = the next one opens 10 minutes after the champion is crowned and starts this many hours later'],
  REPEAT_CARRY: ['no', 'With REPEAT_WEEKLY: yes = everyone entered is signed up for the next one automatically (they can /withdraw), and sign-ups stay open the whole window'],
  CARRY_FORFEITS: ['', 'With REPEAT_CARRY: blank = a club that forfeited a game (skipped its game, or a no-show) is not carried into the next one (it can /signup again); no = carry it anyway'],
  BET_LINES: ['yes', 'yes = match posts show the Hill sportsbook odds (Slow Pitch: the match and each club\'s game)'],
  MIN_CLUBS: ['', 'Fewest clubs to draw the bracket. Short at sign-up close: the whole schedule moves back a day and sign-ups stay open (blank = 2)'],
  MAX_PER_OWNER: ['1', 'How many clubs one owner (one Google sign-in) can enter'],
  PREVIEW_SIZE: ['16', 'While sign-ups are open, the bracket page shows a preview bracket this big (16 = no byes). It grows to 32 if more sign up'],
  MIN_STARS: ['0', 'Lowest club stars allowed (0 = anyone)'],
  MAX_STARS: ['10', 'Highest club stars allowed'],
  FORM_LINK: ['', 'Short link to the sign-up form (filled in by setup; swap in a tinyurl if you like)'],
  BOARD_LINK: ['', 'Link to the live bracket for Discord posts. Blank = the web app link, found on its own'],
  PRIZES: ['SmallBall Tickets and pictures of dogs', 'Shown on the bracket and the champion post'],
  LOW_STAR_PRIZE: ['', 'Stars: the champion post names the club at this many stars or fewer that went furthest (blank = off)'],
  HILL_SHEET_ID: ['', 'Optional: the Hold the Hill spreadsheet ID (the long code in its link). Hill players can then sign up with a blank form'],
  FORM_ID: ['', '(set by setup)'],
  TZ: ['America/Denver', 'Time zone for the times above'],
  GITHUB_REPO: ['slipnsliders/smallball-tools', 'Optional: the GitHub repo that hosts the bracket page (owner/repo). Connect it from the 🏆 Tournament menu'],
  GITHUB_PATH: ['docs/brawl/bracket.json', 'Where the bracket data goes in that repo (the page sits next to it)'],
  SLUG: ['', 'Short web name for this tournament (set by 🆕 New tournament)'],
  CONSOLATION: ['no', 'Scramble: teams that lose their first match play on in a consolation bracket (yes or no). Off for every Scramble from Dec 6, 2026 on (Slip: pure single elimination)'],
  SCRAMBLE_SCORING: ['holes', 'Scramble only: holes (18 holes of match play from the box scores; needs 🔑 Connect SmallBall box scores) or nassau'],
  TOURNAMENTS_PATH: ['docs/tournaments/index.json', 'The Tournaments page\'s list in the GitHub repo. Every tournament adds itself; past champions stay'],
};
const SHEETS = { CONFIG: 'Config', ROSTER: 'Roster', ENTRANTS: 'Entrants', MATCHES: 'Matches', LOG: 'Log', STATE: 'State', BOARD: 'Board' };
const ENTRANT_COLS = ['Email', 'Discord', 'DiscordID', 'Owner', 'Club', 'ClubID', 'Stars', 'Joined', 'Status', 'Seed'];
// Everyone who has ever signed up here (it comes along when you copy this Sheet for the next tournament).
const ROSTER_COLS = ['Email', 'Discord', 'DiscordID', 'Owner', 'Club', 'ClubID', 'Stars', 'LastSeen'];
const FORM_DESC = 'Played before, or on Hold the Hill? Just submit: leave the boxes blank and we fill them in from your record (your Google sign-in tells us who you are). Fill in only what\'s new, like a different club.\n\nOne club per owner. BigLeague games only. Read-only: the tournament reads SmallBall\'s public game list and never plays or saves anything for you.';
const Q = {
  DISCORD: 'Discord username',
  DISCORD_ID: 'Discord user ID (optional: lets the bracket @tag you when your match opens)',
  OWNER: 'SmallBall owner name',
  CLUB: 'Club name',
  CLUB_ID: 'Club ID # (one club per owner)',
  STARS: 'Club stars (0-10, shown on your SmallBall club page)',
  PARTNER: 'Partner (optional: their Discord name or club ID)',
};
const BYE = -1;

// ✍️ The sign-up form's pre-fill fields (worked out once per form, then cached), so the Club Kit can open the form
// with a club already filled in: url + the entry name for each question.
function signupPrefill_(C) {
  const fid = norm_(C.FORM_ID); if (!fid) return null;
  const props = PropertiesService.getScriptProperties();
  try { const c = JSON.parse(props.getProperty('SIGNUP_PREFILL') || 'null'); if (c && c.v === 1 && c.formId === fid) return c.info; } catch (e) { }
  const form = FormApp.openById(fid), items = form.getItems(), marks = { owner: Q.OWNER, club: Q.CLUB, clubId: Q.CLUB_ID, stars: Q.STARS, discord: Q.DISCORD, discordId: Q.DISCORD_ID };
  let rs = form.createResponse(), any = false;
  Object.keys(marks).forEach((k) => { const it = items.find((i) => i.getTitle() === marks[k]); if (!it) return; try { rs = rs.withItemResponse(it.asTextItem().createResponse('__' + k + '__')); any = true; } catch (e) { } });
  if (!any) return null;
  const url = rs.toPrefilledUrl(), info = { url: url.split('?')[0] };
  url.replace(/entry\.(\d+)=__([a-zA-Z]+)__/g, (m, id, k) => { info[k] = 'entry.' + id; return m; });
  props.setProperty('SIGNUP_PREFILL', JSON.stringify({ v: 1, formId: fid, info }));
  return info;
}

// ===================== Small helpers =====================
const norm_ = (v) => String(v == null ? '' : v).trim();
const lc_ = (v) => norm_(v).toLowerCase();
const esc_ = (s) => norm_(s).replace(/([*_~`|>\\])/g, '\\$1');   // Discord markdown
const now_ = () => new Date();
function fail_(msg) { const e = new Error(msg); e.userFacing = true; throw e; }

function ss_() { return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(props_().getProperty('SHEET_ID')); }
function sheet_(name, header) {
  name = tab_(name);
  const ss = ss_(); let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); if (header) { sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold'); sh.setFrozenRows(1); } }
  return sh;
}
let CFG_CACHE = null;
// ===================== Several tournaments in one Sheet =====================
// Each tournament lives in a "slot". The first one uses the plain tabs (Config, Entrants, Matches, State, Board);
// the others get their own copies ("Config #2", "Entrants #2"...), their own sign-up form and their own page.
// Roster, History and Log are shared. CUR_ is the slot being worked on (null = the first one).
let CUR_ = null;
const PER_T_ = { Config: 1, Entrants: 1, Matches: 1, State: 1, Board: 1 };
const NEW_HTML_ = `<!DOCTYPE html><html><head><meta charset="utf-8"><base target="_top"><style>
body{font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1f2430;margin:0;padding:4px 6px}
label{display:block;font-weight:600;margin:10px 0 3px}small{color:#5b6475;font-weight:400}
input,select,textarea{width:100%;box-sizing:border-box;font:inherit;padding:6px 8px;border:1px solid #c7ccd6;border-radius:6px}
.row{display:flex;gap:10px}.row>div{flex:1}.chk{display:flex;gap:8px;align-items:flex-start;font-weight:400;margin-top:10px}.chk input{width:auto;margin-top:3px}
.note{background:#fff7e0;border:1px solid #f0d58a;border-radius:8px;padding:8px 10px;margin:4px 0 8px}.bad{background:#fde8e8;border-color:#f1a3a3}
button{background:#1a73e8;color:#fff;border:0;border-radius:6px;padding:9px 18px;font:600 14px system-ui;margin-top:14px;cursor:pointer}button[disabled]{opacity:.5}
#out{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:12px}.kinds label{display:inline-flex;gap:5px;font-weight:400;margin-right:12px}.kinds input{width:auto}
</style></head><body>
<div id="state"></div>
<label>Where</label><select id="slot"></select><div id="slotNote" class="note" style="display:none"></div>
<label>Name <small>shown everywhere, e.g. "New Year's Knockout"</small></label><input id="name" maxlength="60">
<div class="row"><div><label>Sign-ups close</label><input id="close" type="datetime-local"></div><div><label>Wave 1 starts</label><input id="start" type="datetime-local"></div></div>
<div class="row"><div><label>Pace</label><select id="pace"><option value="quickdraw">⚡ Quick Draw (live, no clock)</option><option value="slowpitch">🐢 Slow Pitch (24-hour rounds, two games, total runs)</option></select></div><div><label>Repeats</label><select id="repeat"><option value="">Just once</option><option value="1">🔁 Every week</option></select></div></div>
<div class="row" style="display:none"><div><label>Minutes per match</label><input id="wave" type="number" min="15" max="1440"></div>
<div><label>Format</label><select id="fmt"><option value="double">Double elimination</option><option value="single">Single elimination</option><option value="scramble">⛳ Two Man Scramble (teams, Nassau)</option></select></div></div>
<label>Game types that count</label><div class="kinds"><label><input type="checkbox" value="big">BigLeague</label><label><input type="checkbox" value="pro">Pro</label><label><input type="checkbox" value="exhibition">Exhibition</label></div>
<div class="row"><div><label>Stars from</label><input id="minS" type="number" min="0" max="10"></div><div><label>to</label><input id="maxS" type="number" min="0" max="10"></div><div><label>Max clubs</label><input id="max" type="number" min="2" max="64"></div></div>
<label>Prizes</label><input id="prizes">
<label>Different Discord channel? <small>paste its webhook; blank = same channel as now</small></label><input id="webhook" placeholder="https://discord.com/api/webhooks/...">
<label class="chk"><input type="checkbox" id="announce" checked><span>Post the sign-ups-open announcement to Discord</span></label>
<button id="go">🆕 Start it</button><div id="out"></div>
<script>
var I=__INIT__;function $(i){return document.getElementById(i)}
var st=$('state'),sel=$('slot');
var o0=document.createElement('option');o0.value='new';o0.textContent='➕ Alongside the others (its own sign-up form)';sel.appendChild(o0);
I.slots.forEach(function(x){if(x.live)return;var o=document.createElement('option');o.value=x.slot;o.textContent='♻️ Replace: '+x.name+' ('+x.status+') · keeps its sign-up link';sel.appendChild(o);});
var live=I.slots.filter(function(x){return x.live}).map(function(x){return x.name});
if(live.length){st.className='note';st.textContent='Being played now: '+live.join(', ')+'. A new one runs alongside without touching '+(live.length>1?'them':'it')+'.';}
sel.onchange=function(){var x=I.slots.filter(function(y){return String(y.slot)===sel.value})[0],n=$('slotNote');
  if(!x){n.style.display='none';return}n.style.display='block';n.className='note'+(x.played?'':' bad');
  n.textContent=x.played?'The '+x.name+' is saved to the History tab and its bracket page stays up for good.':'The '+x.name+' was never played: its '+x.signups+' sign-up(s) go to the History tab and it comes off the Tournaments page.';};
$('wave').value=I.wave;$('fmt').value=I.fmt;$('minS').value=I.minS;$('maxS').value=I.maxS;$('max').value=I.max;$('prizes').value=I.prizes;
I.kinds.split(',').forEach(function(k){var b=document.querySelector('.kinds input[value="'+k.trim()+'"]');if(b)b.checked=true});
$('go').onclick=function(){
  var kinds=[].slice.call(document.querySelectorAll('.kinds input:checked')).map(function(b){return b.value}).join(',');
  var o={slot:sel.value,name:$('name').value,close:$('close').value,start:$('start').value,wave:$('wave').value,fmt:$('fmt').value,pace:$('pace').value,repeat:!!$('repeat').value,kinds:kinds,minS:$('minS').value,maxS:$('maxS').value,max:$('max').value,prizes:$('prizes').value,webhook:$('webhook').value,announce:$('announce').checked,replace:sel.value!=='new'};
  $('go').disabled=true;$('out').textContent='Working… (archiving, setting up the form and page)';
  google.script.run.withSuccessHandler(function(r){
    var icon={ok:'✅',warn:'⚠️',bad:'❌'};
    $('out').textContent='🎉 '+r.name+' is set up'+(r.archived?' ('+r.archived+' saved to History)':'')+(r.alongside?', running alongside the others. The menu now works on it (🔀 to switch; reload the Sheet to see the new menu name).':'.')+'\\n\\nBracket page: '+r.url+'\\nSign-up form'+(r.alongside?' (its own, new link)':' (same link as before)')+': '+r.form+(r.alongside?'\\n👥 One check on the new form: Published → Responders → Anyone with the link (business-account forms start company-only).':'')+'\\n\\nHealth check:\\n'+r.health.map(function(x){return icon[x.s]+' '+x.t+(x.s!=='ok'&&x.fix?'\\n     → '+x.fix:'')}).join('\\n');
  }).withFailureHandler(function(e){$('go').disabled=false;var m=String(e&&e.message||e);
    $('out').textContent=/PERMISSION_DENIED|reading from storage/i.test(m)?'❌ Google blocked this box because Chrome is signed in to several Google accounts and this Sheet\\'s account isn\\'t the main one.\\n\\nFix: open the Sheet in a window signed in only to the account that owns it (an Incognito window works), then try again. Or close this and use 🆕 New tournament (question boxes) from the menu.\\n\\nNothing was changed.':'❌ '+m;}).newTournament(o);
};
</script></body></html>`;

const SHARED_PROPS_ = { GITHUB_TOKEN: 1, GH_BAD: 1, SHEET_ID: 1, SLOTS: 1, ADMIN_SLOT: 1, SB_COOKIE: 1, SB_BAD: 1 };
const tab_ = (name) => (CUR_ && PER_T_[name] ? name + ' #' + CUR_ : name);
function props_() {
  const p = PropertiesService['getScriptProperties'](), k = (key) => (CUR_ && !SHARED_PROPS_[key] ? key + '#' + CUR_ : key);
  return { getProperty: (key) => p.getProperty(k(key)), setProperty: (key, v) => p.setProperty(k(key), v), deleteProperty: (key) => p.deleteProperty(k(key)) };
}
function slots_() { let x = []; try { x = JSON.parse(PropertiesService['getScriptProperties']().getProperty('SLOTS') || '[]'); } catch (e) { } return [null].concat(x); }
function withSlot_(slot, fn) { const prev = CUR_; CUR_ = slot || null; CFG_CACHE = null; try { return fn(); } finally { CUR_ = prev; CFG_CACHE = null; } }
function adminSlot_() { const s = PropertiesService['getScriptProperties']().getProperty('ADMIN_SLOT'); return s && slots_().indexOf(s) >= 0 ? s : null; }
const SIGNUP_LEAD_MIN = 5;   // sign-ups close this many minutes before the start
function cfg_() {
  if (CFG_CACHE) return CFG_CACHE;
  const sh = sheet_(SHEETS.CONFIG, ['Key', 'Value', 'Notes']);
  const vals = sh.getDataRange().getValues(), C = {};
  for (let i = 1; i < vals.length; i++) if (vals[i][0]) C[norm_(vals[i][0])] = vals[i][1];
  Object.keys(DEFAULTS).forEach((k) => { if (C[k] === undefined || C[k] === '') C[k] = C[k] === '' ? '' : DEFAULTS[k][0]; });
  // Sign-ups always stay open until SIGNUP_LEAD_MIN minutes before the first game (the bracket draws then), whatever
  // SIGNUP_CLOSE says. Everything that reads the close time (form, bot, pages, Discord posts, the draw) follows.
  const st = when_(C.START, C); if (st) C.SIGNUP_CLOSE = new Date(st - SIGNUP_LEAD_MIN * 60000);
  CFG_CACHE = C; return C;
}
function setCfg_(key, value) {
  const sh = sheet_(SHEETS.CONFIG, ['Key', 'Value', 'Notes']), vals = sh.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) if (norm_(vals[i][0]) === key) { sh.getRange(i + 1, 2).setValue(value); CFG_CACHE = null; return; }
  sh.appendRow([key, value, DEFAULTS[key] ? DEFAULTS[key][1] : '']); CFG_CACHE = null;
}
function tz_(C) { return norm_((C || cfg_()).TZ) || 'America/Denver'; }
// A Config time: a real date (Sheets may turn it into one) or "yyyy-MM-dd HH:mm" in the tournament's time zone.
function when_(v, C) {
  if (v instanceof Date) return v.getTime();
  const s = norm_(v); if (!s) return 0;
  try { return Utilities.parseDate(s.replace('T', ' ').slice(0, 16), tz_(C), 'yyyy-MM-dd HH:mm').getTime(); } catch (e) { return Date.parse(s) || 0; }
}
const fmtT_ = (t, C) => Utilities.formatDate(new Date(t), 'America/New_York', 'EEE h:mm a') + ' ET';   // 🕐 Eastern for everyone (Slip, Dec 6); the sheet's own entries stay in TZ
const ts_ = (t) => '<t:' + Math.floor(t / 1000) + ':t> your time';      // Discord shows it in each reader's own time zone: say so
const tsR_ = (t) => '<t:' + Math.floor(t / 1000) + ':R>';

function log_(actor, action, details) {
  try {
    const sh = sheet_(SHEETS.LOG, ['Time', 'Actor', 'Action', 'Details']);
    const C = cfg_(); if (CUR_) action = '[' + norm_(C.TOURNEY_NAME) + '] ' + action;
    sh.appendRow([now_(), actor, action, norm_(details).slice(0, 4000)]);
    if (norm_(C.LOG_WEBHOOK_URL) && !/^Discord/.test(action)) queueLog_('`' + action + '` ' + norm_(details).slice(0, 300));
  } catch (e) { }
}
function queueLog_(line) {
  const p = props_();
  let q = []; try { q = JSON.parse(p.getProperty('LOG_QUEUE') || '[]'); } catch (e) { }
  q.push(line); p.setProperty('LOG_QUEUE', JSON.stringify(q.slice(-60)));
}
function flushLog_() {
  const p = props_(), C = cfg_(), url = norm_(C.LOG_WEBHOOK_URL);
  let q = []; try { q = JSON.parse(p.getProperty('LOG_QUEUE') || '[]'); } catch (e) { }
  if (!q.length || !url) return;
  p.setProperty('LOG_QUEUE', '[]');
  sendChunk_(url, '🏆 Tournament log', q.join('\n').slice(0, 1900));
}

// ===================== Discord =====================
function webhook_(C) { return norm_(C.DISCORD_WEBHOOK_URL); }
// One message to one webhook. Returns the HTTP code (0 = it never got there).
// Posts go out as cards, like the Hill's: the heading becomes the card's title, colored by its first emoji, and @pings
// stay outside the card so they still notify. CARD_POSTS = false on the Config tab sends plain text instead.
const CARD_COL_ = [[/^(🏆|👑|🎉)/, 0xF5B301], [/^(🐢|⛳|🏌)/, 0x2E8B57], [/^(⚡|🔔|🔥)/, 0xE67E22], [/^📺/, 0x9B59B6], [/^(✅|📡|➡)/, 0x3BA55D], [/^(🥊|⚔)/, 0xE74C3C], [/^(⏰|🤝|👋|🪑)/, 0x95A5A6], [/^(❌|⚠|😬)/, 0xC8102E], [/^🏈/, 0xC9920E]];
function cardOf_(chunk) {
  const lines = String(chunk).split('\n');
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  if (!lines.length) return null;
  const pings = (String(chunk).match(/<@!?\d+>/g) || []).filter((m, i, a) => a.indexOf(m) === i);
  const hi = lines.slice(0, 3).findIndex((l) => /^#{1,3}\s+/.test(l)), ti = hi >= 0 ? hi : 0;
  let first = lines[ti].replace(/^#{1,3}\s+/, '').trim(), title = '', body = lines;
  if (first.length <= 240 && !/\]\(|<@|<t:|^>|^-#/.test(first)) { title = first.replace(/\*\*/g, '').replace(/__/g, ''); body = lines.slice(0, ti).concat(lines.slice(ti + 1)); }
  const key = (title || first).replace(/^[\s*_>#-]+/, '');
  let color = 0x3B82F6; CARD_COL_.some((c) => { if (c[0].test(key)) { color = c[1]; return true; } return false; });
  const card = { color }; if (title) card.title = title.slice(0, 256);
  const desc = body.map((l) => (/^-#\s+/.test(l) ? '*' + l.replace(/^-#\s+/, '') + '*' : l)).join('\n').replace(/\]\(<([^>)]+)>\)/g, ']($1)').trim(); if (desc) card.description = desc.slice(0, 4000);
  if (!card.title && !card.description) return null;
  return { content: pings.join(' '), embed: card };
}
function sendChunk_(url, name, chunk, embeds) {
  let cardsOn = true; try { cardsOn = lc_(cfg_().CARD_POSTS) !== 'false'; } catch (e) { }
  if (cardsOn && !embeds && !/^-#/.test(String(chunk).trim())) {
    const card = cardOf_(chunk);
    if (card) {
      const b = { content: card.content, embeds: [card.embed], username: name, allowed_mentions: { parse: ['users'] } };
      try {
        const r0 = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify(b) });
        let c0 = r0.getResponseCode();
        if (c0 === 429 && /1015/.test(r0.getContentText())) { const rc = hookRelay_(url, b); if (rc >= 200 && rc < 300) return 200; }
        if (c0 < 300 || c0 === 429 || c0 >= 500) { if (c0 >= 300) log_('system', 'Discord error ' + c0 + ' (will retry)', chunk.slice(0, 120)); return c0; }
      } catch (e) { }
    }
  }
  return sendPlain_(url, name, chunk, embeds);
}
function sendPlain_(url, name, chunk, embeds) {
  const body = (text) => Object.assign({ content: text, username: name, allowed_mentions: { parse: ['users'] } }, embeds ? { embeds } : {});
  const send = (text) => UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify(body(text)) });
  let res, code;
  try { res = send(chunk); code = res.getResponseCode(); } catch (e) { log_('system', 'Discord error', String(e)); return 0; }
  // 1015 = Discord's Cloudflare turning Google's servers away for a few minutes: send it through the bot's relay now.
  if (code === 429 && /1015/.test(res.getContentText())) { const rc = hookRelay_(url, body(chunk)); if (rc >= 200 && rc < 300) return 200; }
  // "error code: 1015" is Cloudflare briefly blocking Google's servers: the retry queue handles that one.
  for (let tries = 0; code === 429 && tries < 2 && !/1015/.test(res.getContentText()); tries++) {
    let wait = 1.5; try { wait = Number(JSON.parse(res.getContentText()).retry_after) || 1.5; } catch (e) { }
    Utilities.sleep(Math.min(8, wait + 0.25) * 1000); res = send(chunk); code = res.getResponseCode();
  }
  if (code >= 400 && code !== 429 && code < 500) {   // formatting Discord didn't like: send it plain
    const plain = chunk.replace(/\[([^\]]*)\]\(<?([^)>]+)>?\)/g, '$1 $2').replace(/`/g, '');
    if (plain !== chunk) { res = send(plain); code = res.getResponseCode(); }
  }
  if (code >= 300) log_('system', 'Discord error ' + code + (code === 429 || code >= 500 ? ' (will retry)' : ''), String(res.getContentText()).slice(0, 80) + ' · ' + chunk.slice(0, 120));
  return code;
}
function hookRelay_(url, body) {
  const pr = PropertiesService['getScriptProperties'](), secret = norm_(pr.getProperty('BOT_SECRET')); if (!secret) return 0;
  const worker = norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
  try { return UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/hook', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ secret: secret, url: url, body: body }) }).getResponseCode(); } catch (e) { return 0; }
}
function post_(content, embeds) {
  const C = cfg_(), url = webhook_(C);
  // Every post carries the live bracket link (unless it already has it).
  const b = boardUrl_(C); if (b && String(content).indexOf(b) < 0) content = String(content) + '\n🗂️ [Live bracket](<' + b + '>)';
  if (!url) { log_('system', 'Discord (no webhook set)', content); return; }
  const chunks = []; let s = content;
  while (s.length > 1900) { const cut = s.lastIndexOf('\n', 1900); const at = cut > 0 ? cut : 1900; chunks.push(s.slice(0, at)); s = s.slice(at); }
  chunks.push(s);
  chunks.forEach((chunk, i) => {
    const code = sendChunk_(url, norm_(C.TOURNEY_NAME) || 'Tournament', chunk, i === chunks.length - 1 ? embeds : null);
    if (code === 429 || code >= 500 || code === 0) queueRetry_(chunk);
  });
}
function queueRetry_(chunk) {
  const p = props_();
  let q = []; try { q = JSON.parse(p.getProperty('RETRY_POSTS') || '[]'); } catch (e) { }
  q.push({ text: chunk, n: 0, first: Date.now(), at: Date.now() + 60000 });
  p.setProperty('RETRY_POSTS', JSON.stringify(q.slice(-40)));
}
function flushRetries_() {
  const p = props_();
  let q = []; try { q = JSON.parse(p.getProperty('RETRY_POSTS') || '[]'); } catch (e) { }
  if (!q.length) return;
  const C = cfg_(), url = webhook_(C), t = Date.now(), keep = []; let blocked = false, sent = 0;
  q.forEach((x) => {
    if (!url || blocked || x.at > t || sent >= 5) { keep.push(x); return; }
    const code = sendChunk_(url, norm_(C.TOURNEY_NAME) || 'Tournament', x.text);
    if (code >= 200 && code < 300) { sent++; return; }
    if (code === 429 || code >= 500 || code === 0) {
      blocked = true;
      if (t - x.first > 6 * 3600e3) { log_('system', 'Discord gave up', x.text.slice(0, 300)); return; }
      x.n++; x.at = t + Math.min(10, Math.pow(2, x.n)) * 60000; keep.push(x);
    }
  });
  p.setProperty('RETRY_POSTS', JSON.stringify(keep));
}
function boardUrl_(C) {
  let u = norm_(C.BOARD_LINK);
  if (!u) try { u = ScriptApp.getService().getUrl() || ''; } catch (e) { u = ''; }
  return u;
}
function linksLine_(C) {
  C = C || cfg_();
  const b = boardUrl_(C), f = norm_(C.FORM_LINK), bits = [];
  if (b) bits.push('🗂️ [Live bracket](<' + b + '>)');
  let drawn = false; try { drawn = !!stateGet_(); } catch (e) { }
  if (f && !drawn) bits.push('📝 [Sign-up form](<' + f + '>)');   // after the draw, sign-ups are closed
  return bits.length ? '\n' + bits.join(' · ') : '';
}

// ===================== Entrants =====================
function readTable_(name, cols) {
  const sh = sheet_(name, cols), vals = sh.getDataRange().getValues(), head = vals[0].map(norm_), rows = [];
  for (let i = 1; i < vals.length; i++) {
    const r = { _row: i + 1 }; head.forEach((h, j) => { r[h] = vals[i][j]; }); if (head.some((h) => norm_(r[h]))) rows.push(r);
  }
  return { sh, head, rows };
}
function writeRow_(t, r) { t.sh.getRange(r._row, 1, 1, t.head.length).setValues([t.head.map((h) => (r[h] === undefined ? '' : r[h]))]); }
function appendRow_(t, r) { t.sh.appendRow(t.head.map((h) => (r[h] === undefined ? '' : r[h]))); }
function entrants_() { return readTable_(SHEETS.ENTRANTS, ENTRANT_COLS); }
const tag_ = (e) => (e && e.Tags ? e.Tags : e && /^\d{15,21}$/.test(norm_(e.DiscordID)) ? '<@' + norm_(e.DiscordID) + '>' : '**' + esc_(e ? (norm_(e.Name) || dn_(e)) : '?') + '**');
// Every club named in a Discord post links to its SmallBall team page (<…> keeps Discord from adding a preview).
const teamUrl_ = (id) => 'https://play.smallball.com/#/team/' + norm_(id);
const clubLink_ = (name, id) => (norm_(id) ? '[' + String(name).replace(/[\[\]]/g, '\\$&') + '](<' + teamUrl_(id) + '>)' : name);
const idLink_ = (id) => '[' + norm_(id) + '](<' + teamUrl_(id) + '>)';
const linkName_ = (E, club) => { const e = E[club]; return e ? clubLink_(esc_(e.Club), club) : 'TBD'; };
// ⭐ Stars shown as SmallBall shows them: a whole-star level (an older 7.2 entry shows as 8★, SmallBall's rounding).
const lvl_ = (v) => { const t = norm_(v); if (t === '') return ''; const n = Number(t.replace(/[^\d.]/g, '')); if (!t.replace(/[^\d.]/g, '') || isNaN(n)) return t; return String(n % 1 ? Math.max(1, Math.ceil(n - 1e-9)) : n); };
const clubTxt_ = (e) => '**' + clubLink_(esc_(e.Club), e.ClubID) + '** · ' + idLink_(e.ClubID) + (norm_(e.Stars) !== '' ? ' · ' + lvl_(e.Stars) + '★' : '');
// The one club line every post uses: @member · Club · ID (the club and the ID open its team page).
// ping = tag them (match calls, results); otherwise their name in bold without a ping.
const nm_ = (E, club) => '**' + esc_(E[club] ? E[club].Club : 'Club ' + club) + '**';   // short form for follow-up lines
const who_ = (E, club, ping) => {
  const e = E[club]; if (!e) return 'TBD';
  const nm = ping ? tag_(e) : (ownFirst_(norm_(e.Name) || dn_(e)) ? '**' + esc_(ownFirst_(norm_(e.Name) || dn_(e))) + '**' : '');
  // 👤 Owner · club ID (Slip, Dec 8: "owner name and team ID" instead of SmallBall club names); the ID links to the club.
  return nm ? nm + ' · ID ' + idLink_(club) : '**' + clubLink_(esc_(e.Club), club) + '** · ' + idLink_(club);
};
// A real first + last name shows the first name only (the broadcast's privacy rule); handles show as typed.
function ownFirst_(s) {
  const t = String(s || '').replace(/\s+/g, ' ').trim(); if (!t) return '';
  const w = t.split(' ');
  return w.length >= 2 && w.length <= 4 && w.every((x) => /^\p{L}[\p{L}'’.-]*$/u.test(x)) && !/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|team|club|mister|uncle|aunt|papa|mama|doc)\.?$/i.test(w[0]) ? w[0] : t;
}
// Owner · club ID in plain text, for Discord lines (falls back to the club's name when no owner is known).
function ownId_(E, club) { const e = E[club]; if (!e) return 'TBD'; const o = ownFirst_(norm_(e.Name) || dn_(e)); return o ? o + ' · ID ' + club : norm_(e.Club); }

// ===================== Names: what SBTC calls you =====================
// Your SBTC display name (/name in Discord), else your club's SmallBall owner name, else the owner or Discord name you signed up with.
// Discord pings (@you) are untouched: they show your Discord name, so you still get notified.
const NAME_COLS_ = ['DiscordID', 'Discord', 'Name', 'Updated'];
let NAMES_ = null, OWNERS_ = null, OWNER_FETCHES_ = 0;
function sbtcNames_() {
  if (NAMES_) return NAMES_; NAMES_ = {};
  try { readTable_('Names', NAME_COLS_).rows.forEach((r) => { const id = norm_(r.DiscordID).replace(/[^\d]/g, ''); if (id && norm_(r.Name)) NAMES_[id] = norm_(r.Name); }); } catch (e) { }
  return NAMES_;
}
// A club's SmallBall owner name (owner_nick on its public profile), remembered for a week.
function sbOwner_(clubId) {
  const id = norm_(clubId).replace(/[^\d]/g, ''); if (!id) return '';
  const sp = PropertiesService['getScriptProperties']();
  if (!OWNERS_) { try { OWNERS_ = JSON.parse(sp.getProperty('SB_OWNERS') || '{}'); } catch (e) { OWNERS_ = {}; } }
  const hit = OWNERS_[id]; if (hit && Date.now() - hit.t < 7 * 864e5) return hit.n;
  if (OWNER_FETCHES_ >= 30) return hit ? hit.n : '';   // a few new clubs per run is plenty
  OWNER_FETCHES_++;
  try {
    const ck = sbCookie_(), q = UrlFetchApp.fetch('https://play.smallball.com/teams/' + id + '/profile', { muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } });
    if (q.getResponseCode() === 200) {
      const n = norm_(JSON.parse(q.getContentText()).owner_nick); OWNERS_[id] = { n, t: Date.now() };
      const keep = Object.keys(OWNERS_).filter((k) => Date.now() - OWNERS_[k].t < 30 * 864e5).sort((a, b) => OWNERS_[b].t - OWNERS_[a].t).slice(0, 250), o = {};
      keep.forEach((k) => { o[k] = OWNERS_[k]; }); OWNERS_ = o; sp.setProperty('SB_OWNERS', JSON.stringify(o));
      return n;
    }
  } catch (e) { }
  return hit ? hit.n : '';
}
// The name SBTC shows for a sign-up row (or anything with DiscordID / ClubID / Owner / Discord).
function dn_(r) {
  if (!r) return '';
  const id = norm_(r.DiscordID).replace(/[^\d]/g, ''), set = id ? sbtcNames_()[id] : '';
  return set || sbOwner_(r.ClubID) || norm_(r.Owner) || norm_(r.Discord);
}
// 🏷️ /name: set, show or reset your SBTC display name.
function botName_(p, me) {
  const t = readTable_('Names', NAME_COLS_), row = t.rows.find((r) => norm_(r.DiscordID).replace(/[^\d]/g, '') === me.uid);
  const first = myClubs_(me.uid)[0], sbName = first ? sbOwner_(first.ClubID) : '', fallback = sbName || me.name;
  const raw = norm_(p.name);
  if (!raw) return row ? '🏷️ SBTC shows you as **' + esc_(row.Name) + '**.\n-# Change it with `/name name:<new name>`, or go back to ' + (sbName ? 'your SmallBall owner name (**' + esc_(sbName) + '**)' : 'the default') + ' with `/name name:reset`.'
    : '🏷️ SBTC shows you as **' + esc_(fallback) + '**' + (sbName ? ' (your SmallBall owner name)' : '') + '.\n-# Got an old SmallBall username you\'d rather use? `/name name:<your name>`';
  if (/^(reset|clear|default|none|-)$/i.test(raw)) {
    if (row) { t.sh.deleteRow(row._row); NAMES_ = null; log_('discord:' + me.uid, 'Display name', 'reset'); }
    return '🏷️ Back to ' + (sbName ? 'your SmallBall owner name: **' + esc_(sbName) + '**' : 'the default') + '.';
  }
  const nm = raw.replace(/[*_`~|<>@#:\[\]\\]/g, '').replace(/\s+/g, ' ').trim();
  if (nm.length < 2 || nm.length > 24) fail_('A display name is 2 to 24 characters (letters, numbers, spaces, - and . are fine).');
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const t2 = readTable_('Names', NAME_COLS_), mine = t2.rows.find((r) => norm_(r.DiscordID).replace(/[^\d]/g, '') === me.uid);
    if (t2.rows.some((r) => r !== mine && lc_(r.Name) === lc_(nm))) fail_('Someone already goes by **' + esc_(nm) + '**. Pick another.');
    const v = { DiscordID: me.uid, Discord: me.name, Name: nm, Updated: now_() };
    if (mine) { Object.assign(mine, v); writeRow_(t2, mine); } else appendRow_(t2, v);
    try { t2.sh.getRange('A:A').setNumberFormat('@'); } catch (e) { }
  } finally { lock.releaseLock(); }
  NAMES_ = null; log_('discord:' + me.uid, 'Display name', nm);
  return '🏷️ Done: SBTC tournaments now show you as **' + esc_(nm) + '**.\n-# Pages update on their next refresh. `/name name:reset` goes back to your SmallBall owner name.';
}

// ===================== 🏈 SmallBall College Football Playoff: fans =====================
// /fan in Discord declares the school you root for. It's locked once saved (delete the row on the Fans tab to undo one).
// Fans tab: old /fan declarations (retired Dec 8; kept for the record).
const FAN_COLS_ = ['DiscordID', 'Discord', 'School', 'Since', 'Declared'];
const CFB_SCHOOLS_ = ["Alabama", "Arkansas", "Auburn", "Florida", "Georgia", "Kentucky", "LSU", "Ole Miss", "Mississippi State", "Missouri", "Oklahoma", "South Carolina", "Tennessee", "Texas", "Texas A&M", "Vanderbilt", "Illinois", "Indiana", "Iowa", "Maryland", "Michigan", "Michigan State", "Minnesota", "Nebraska", "Northwestern", "Ohio State", "Oregon", "Penn State", "Purdue", "Rutgers", "UCLA", "USC", "Washington", "Wisconsin", "Arizona", "Arizona State", "Baylor", "BYU", "Cincinnati", "Colorado", "Houston", "Iowa State", "Kansas", "Kansas State", "Oklahoma State", "TCU", "Texas Tech", "UCF", "Utah", "West Virginia", "Boston College", "California", "Clemson", "Duke", "Florida State", "Georgia Tech", "Louisville", "Miami", "NC State", "North Carolina", "Pittsburgh", "SMU", "Stanford", "Syracuse", "Virginia", "Virginia Tech", "Wake Forest", "Notre Dame", "Boise State", "Oregon State", "Washington State", "Fresno State", "San Diego State", "UNLV", "Air Force", "Army", "Navy", "Tulane", "Memphis", "South Florida", "North Texas", "UTSA", "Liberty", "James Madison", "Appalachian State", "Coastal Carolina", "Marshall", "Toledo", "Western Michigan", "Miami (OH)", "Georgia State", "Texas State", "Hawaii", "Utah State", "Colorado State", "New Mexico", "Nevada", "Wyoming", "San Jose State", "Louisiana", "Troy", "South Alabama", "Southern Miss", "UAB", "Rice", "Temple", "East Carolina", "Charlotte", "FAU", "FIU", "Western Kentucky", "Middle Tennessee", "Jacksonville State", "Sam Houston", "New Mexico State", "Kennesaw State", "UConn", "UMass", "Buffalo", "Ohio", "Bowling Green", "Kent State", "Akron", "Ball State", "Central Michigan", "Eastern Michigan", "Northern Illinois", "Arkansas State", "Old Dominion", "Georgia Southern", "Louisiana Tech", "UTEP", "Tulsa", "Delaware", "Missouri State"];
function cfbSchool_(s) {
  const t = norm_(s).replace(/[*_`~|<>@#\[\]\\]/g, '').replace(/\s+/g, ' ').trim();
  if (/^(the )?(waiting ?list|wait ?list|any( school)?|anywhere|wherever|place me|fill in)$/i.test(t)) return 'Waiting list';   // 🎲 the CFB waiting list
  const al = { 'miami (fl)': 'Miami', 'the u': 'Miami', 'bama': 'Alabama', 'ut': 'Texas', 'uga': 'Georgia', 'osu': 'Ohio State', 'tamu': 'Texas A&M', 'ole miss': 'Ole Miss', 'pitt': 'Pittsburgh', 'nd': 'Notre Dame', 'tech': 'Texas Tech', 'ttu': 'Texas Tech', 'iu': 'Indiana', 'wake': 'Wake Forest' };
  return CFB_SCHOOLS_.find((x) => lc_(x) === lc_(t)) || al[lc_(t)] || t;
}
function fanName_(uid, fallback) {
  const set = sbtcNames_()[uid]; if (set) return set;
  try { const c = myClubs_(uid)[0]; if (c) { const o = sbOwner_(c.ClubID); if (o) return o; } } catch (e) { }
  return norm_(fallback) || 'A fan';
}
// /fan is retired (Slip, Dec 8): CFB Playoff schools are first come, first served, no fan first dibs.
function botFan_(p, me) {
  return '🏈 Fan declarations are retired: every school in the SmallBall College Football Playoff is first come, first served. Claim one on ' + CFB_SITE_ + ' or with `/squad`.';
}
// docs/playoff/fans.json: fans per school (display names only, never Discord IDs).
function publishFans_() {
  const rows = readTable_('Fans', FAN_COLS_).rows.filter((r) => norm_(r.School)), by = {};
  rows.forEach((r) => { const k = norm_(r.School), u = norm_(r.DiscordID).replace(/[^\d]/g, ''); (by[k] = by[k] || []).push({ n: u ? fanName_(u, r.Discord) : norm_(r.Discord) || 'A fan', s: norm_(r.Since) }); });   // page fans have no Discord ID
  const schools = Object.keys(by).map((k) => ({ school: k, n: by[k].length, fans: by[k] })).sort((a, b) => b.n - a.n || a.school.localeCompare(b.school));
  return withSlot_(null, () => ghPut_('docs/playoff/fans.json', JSON.stringify({ updated: Date.now(), total: rows.length, schools }), '🏈 Fans: ' + rows.length + ' declared'));
}
// Menu: republish the fans list (after editing the Fans tab by hand).
function adminPublishFans() { withUi_(() => { publishFans_(); return '🏈 Fans list published.'; }); }

// ===================== 🏈 SmallBall College Football Playoff: squads, games, the reveal =====================
// CFB Games tab: one row per game (GameID, Event, Label, SchoolA, SchoolB, Kickoff as "yyyy-MM-dd HH:mm" Mountain time, or TBA).
// A side written W:<GameID> is "the SmallBall winner of that game": it fills in by itself when that game goes final
// (SBTC results decide who moves on: the alternate-universe bracket). A tie after four quarters sends SchoolA (the higher seed).
// Squads tab: one row per club on a school's squad for an event. Since Dec 8 (Slip) a school is ONE club (CFB_SIZE_),
// and an owner reps one school per event (a school that's out no longer counts). Claims carry through the event: every playoff
// game is Event 'playoff', so a club plays on while its school is alive. A declared fan can take a walk-on's spot until the
// window opens; the walk-on goes to the 🎲 waiting list. A spot locks while its game's window is open (72 hours before air time)
// and opens again after it airs. In the window each club starts 2 BigLeague games: 4 games = 4 quarters, total runs wins.
// 🎲 Waiting list (from the League): sign up with school "Waiting list"; when a window opens, its clubs fill that game's empty
// spots, the thinner squad first, first come first served. Placed clubs get a ping and an email.
// 📧 Claims and alerts (from the League): the playoff page signs players up by email (a 6-digit code, through the bot's
// /league/web route with city 'cfb:<school>'), and everyone with an email gets their quarter, who they play and a ▶ Play
// button when their window opens. Reps show as owner name · club ID (never the SmallBall club name).
// The window ends 1 hour before the real kickoff. Games post as quarters as they're found; the game is final after 4 (or then).
const CFB_GAME_COLS_ = ['GameID', 'Event', 'Label', 'SchoolA', 'SchoolB', 'Kickoff', 'Status', 'Result'];
const CFB_SQ_COLS_ = ['Event', 'School', 'DiscordID', 'Discord', 'ClubID', 'Club', 'Stars', 'Role', 'Joined'];
const CFB_SQ_ALL_ = CFB_SQ_COLS_.concat(['OwnerID', 'Owner', 'Email', 'EmailOK', 'NotifyEmail']);
const CFB_CHANNEL_DEFAULT_ = '1576637522719543317';
const CFB_SITE_ = 'https://slipnsliders.github.io/smallball-tools/playoff/';
const CFB_WAIT_ = 'Waiting list';
const CFB_SIZE_ = 1, CFB_STARTS_ = 2;   // 🏈 Slip, Dec 8: one club per school; each club starts 2 games, so 4 games = 4 quarters
const CFB_WINDOW_MS_ = 72 * 36e5,   // Slip, Dec 9: games can be played up to 72 hours before the matchup
      CFB_AIR_EARLY_MS_ = 60 * 60000;
const CFB_MAIL_ = { from: 'SmallBall College Football Playoff', head: '🏈 SmallBall College Football Playoff', bar: '#000', page: 'Your squad and email settings', code: 'Your CFB Playoff code: ',
  link: (e) => CFB_SITE_ + '#e=' + encodeURIComponent(lc_(e)) + '&k=' + lgKey_(e, 'cfb') };
const cfbUid_ = (r) => norm_(r.DiscordID).replace(/[^\d]/g, '');
const cfbPh_ = (s) => { const m = /^W:(.+)$/i.exec(norm_(s)); return m ? norm_(m[1]) : ''; };   // "W:R1-1" → "R1-1"
const cfbSides_ = (g) => [lc_(g.SchoolA), lc_(g.SchoolB)];
const cfbWho_ = (r) => cfbUid_(r) ? fanName_(cfbUid_(r), norm_(r.Owner) || r.Discord) : norm_(r.Owner) || norm_(r.Discord) || 'A player';
function cfbKick_(v) {
  if (v instanceof Date) return v.getTime();
  const s = norm_(v); if (!s || /tba/i.test(s)) return 0;
  try { return Utilities.parseDate(s, 'America/Denver', 'yyyy-MM-dd HH:mm').getTime(); } catch (e) { return 0; }
}
// 🏈 Slip, Dec 15: "open them all now, people will probably want to start playing": every first-round window (R1-*) opens Tue Dec 15, 10:00 AM MT.
const CFB_EARLY_OPEN_ = { 'R1-': 1797354000000 };
function cfbTimes_(g) { const k = cfbKick_(g.Kickoff); if (!k) return { kick: 0, air: 0, open: 0 };
  let open = k - CFB_AIR_EARLY_MS_ - CFB_WINDOW_MS_; const id = norm_(g.GameID);
  Object.keys(CFB_EARLY_OPEN_).forEach((pre) => { if (id.indexOf(pre) === 0) open = Math.min(open, CFB_EARLY_OPEN_[pre]); });
  return { kick: k, air: k - CFB_AIR_EARLY_MS_, open }; }
const cfbLocked_ = (g) => { const t = cfbTimes_(g); return !!(norm_(g.Status) || (t.open && Date.now() >= t.open)); };   // past its sign-up time
const cfbLive_ = (g) => cfbLocked_(g) && norm_(g.Status) !== 'final';   // window open, not aired yet
function cfbGames_() { return readTable_('CFB Games', CFB_GAME_COLS_); }
function cfbSquads_() { return tabX_('Squads', CFB_SQ_ALL_); }
function cfbSquad_(rows, ev, school) { return rows.filter((r) => norm_(r.Event) === ev && lc_(r.School) === lc_(school)).sort((a, b) => new Date(a.Joined) - new Date(b.Joined)); }
// Alive = the school still has a game in this event that hasn't aired (the waiting list is alive while the event is).
const cfbAlive_ = (G, ev, school) => G.some((g) => norm_(g.Event) === ev && norm_(g.Status) !== 'final' && (lc_(school) === lc_(CFB_WAIT_) || cfbSides_(g).indexOf(lc_(school)) >= 0));
const cfbSquadLocked_ = (G, ev, school) => lc_(school) !== lc_(CFB_WAIT_) && G.some((g) => norm_(g.Event) === ev && cfbSides_(g).indexOf(lc_(school)) >= 0 && cfbLive_(g));
// 🕐 Late claims (Slip, Dec 9: "Leave it open if no team has claimed a spot yet"): a playoff school that has no club when
// its window opens stays claimable until air time. The club joins that game right away (Discord post with Play links).
// Returns the empty sides of a live game: '', 'a', 'b' or 'ab'.
function cfbLateSide_(g) {
  if (norm_(g.Status) !== 'open' || norm_(g.Event) === 'warmup') return '';
  const tm = cfbTimes_(g); if (!tm.air || Date.now() >= tm.air) return '';
  let R = {}; try { R = JSON.parse(norm_(g.Result) || '{}'); } catch (e) { R = {}; }
  return (R.a ? '' : 'a') + (R.b ? '' : 'b');
}
const cfbLateGame_ = (G, want) => G.find((x) => { const e = cfbLateSide_(x); return (e.indexOf('a') >= 0 && lc_(x.SchoolA) === lc_(want)) || (e.indexOf('b') >= 0 && lc_(x.SchoolB) === lc_(want)); });
const cfbOpenSchools_ = (G) => { const o = []; G.filter((x) => !cfbLocked_(x)).forEach((x) => [x.SchoolA, x.SchoolB].forEach((s) => { s = norm_(s); if (s && !cfbPh_(s) && o.indexOf(s) < 0 && !cfbSquadLocked_(G, norm_(x.Event), s)) o.push(s); }));
  G.forEach((x) => { const e = cfbLateSide_(x); if (e.indexOf('a') >= 0 && o.indexOf(norm_(x.SchoolA)) < 0) o.push(norm_(x.SchoolA)); if (e.indexOf('b') >= 0 && o.indexOf(norm_(x.SchoolB)) < 0) o.push(norm_(x.SchoolB)); }); return o; };
const cfbMine_ = (rows, who) => rows.filter((r) => (who.uid && cfbUid_(r) === who.uid) || (who.email && lc_(r.Email) === who.email) || (who.ownerId && norm_(r.OwnerID) === who.ownerId));
// The school a person declared with /fan (Discord) or on the page (email).
// A club's name, whole stars (SmallBall's level), SmallBall owner and owner ID from its public profile.
function cfbClub_(id) {
  const ck = sbCookie_(), q = UrlFetchApp.fetch('https://play.smallball.com/teams/' + id + '/profile', { muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } });
  if (q.getResponseCode() !== 200) fail_('SmallBall has no club ' + id + '. Check the number on the club page.');
  const p = JSON.parse(q.getContentText()), st = starLevelOf_(p);
  return { id: String(id), name: norm_(p.name) || 'Club ' + id, stars: st == null ? '' : st, owner: norm_(p.owner_nick), ownerId: norm_(p.owner_id) };
}
const cfbLine_ = (r) => '**' + esc_(cfbWho_(r)) + '** · `' + norm_(r.ClubID) + '`' + (norm_(r.Stars) !== '' ? ' ' + lvl_(r.Stars) + '★' : '') + (norm_(r.Role) === 'fan' ? ' 🙋' : ' 🎒');   // owner name · club ID
function cfbRoster_(rows, ev, school) {
  const sq = cfbSquad_(rows, ev, school), wait = lc_(school) === lc_(CFB_WAIT_);
  return '**' + esc_(school) + '**' + (wait ? ' (' + sq.length + ')' : ' (' + sq.length + '/' + CFB_SIZE_ + ')') + (sq.length ? '\n' + sq.map((r) => '> ' + cfbLine_(r)).join('\n') : '\n> *no clubs yet*');
}

// 🧩 Join a squad: shared by /squad (Discord) and the playoff page (email). who = { uid, name, email, ownerId }.
// dry = check only (the page checks before it sends a code). Returns what happened.
function cfbJoin_(who, want, clubId, info, dry) {
  const GT = cfbGames_(), G = GT.rows.filter((g) => norm_(g.GameID));
  if (!G.length) fail_('No SmallBall College Football Playoff games are set up yet.');
  const wait = lc_(want) === lc_(CFB_WAIT_), open = G.filter((x) => !cfbLocked_(x)).sort((a, b) => (cfbKick_(a.Kickoff) || 9e15) - (cfbKick_(b.Kickoff) || 9e15));
  let g = wait ? (open.find((x) => norm_(x.Event) !== 'warmup') || open[0]) : open.find((x) => cfbSides_(x).indexOf(lc_(want)) >= 0), late = false;
  if (!g && !wait) { g = cfbLateGame_(G, want); late = !!g; }
  if (!g || cfbPh_(want)) fail_('**' + esc_(want) + '** isn\'t in an open game right now. Open schools: ' + (cfbOpenSchools_(G).map(esc_).join(', ') || 'none') + '.');
  const ev = norm_(g.Event), school = wait ? CFB_WAIT_ : lc_(g.SchoolA) === lc_(want) ? norm_(g.SchoolA) : norm_(g.SchoolB);
  if (!late && cfbSquadLocked_(G, ev, school)) fail_('The **' + esc_(school) + '** squad is locked while its game\'s window is open. It opens again after the game airs.');
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let n = 0;
  try {
    const t = cfbSquads_(), evRows = t.rows.filter((r) => norm_(r.Event) === ev);
    const on = evRows.find((r) => norm_(r.ClubID) === clubId && cfbAlive_(G, ev, r.School));   // a club from a school that's out can sign up again
    if (on) fail_('Club `' + clubId + '` is already on the **' + esc_(on.School) + '** ' + (lc_(on.School) === lc_(CFB_WAIT_) ? '' : 'squad') + '.');
    const other = cfbMine_(evRows, who).find((r) => lc_(r.School) !== lc_(school) && cfbAlive_(G, ev, r.School));
    if (other) fail_('You\'re already on **' + esc_(other.School) + '**. One school per owner (step down from it first).');
    const sq = cfbSquad_(t.rows, ev, school);
    if (!wait && cfbMine_(sq, who).length >= 3) fail_('Max 3 of your clubs on one squad: leave a spot for a teammate.');
    if (!wait && sq.length >= CFB_SIZE_) fail_('**' + esc_(school) + '** is taken (' + CFB_SIZE_ + '/' + CFB_SIZE_ + '). First come, first served: pick another school or join the waiting list, which fills empty spots when windows open.');
    n = sq.length + 1;
    if (dry) return { g, ev, school, n, wait, late };
    appendRow_(t, { Event: ev, School: school, DiscordID: who.uid || '', Discord: who.name || '', ClubID: clubId, Club: info.name, Stars: info.stars, Role: 'walk-on', Joined: now_(),
      OwnerID: info.ownerId || '', Owner: info.owner || '', Email: who.email || '', EmailOK: who.email ? 'yes' : '', NotifyEmail: who.email ? 'yes' : '' });
    try { ['C:C', 'E:E', 'J:J'].forEach((c) => t.sh.getRange(c).setNumberFormat('@')); } catch (e) { }
  } finally { lock.releaseLock(); }
  log_(who.uid ? 'discord:' + who.uid : 'web:' + String(who.email).replace(/(.).*@/, '$1…@'), 'Squad', 'joined ' + school + ' with ' + clubId + (late ? ' (late, window open)' : ''));
  if (late) try { cfbLateJoin_(GT, g, school); } catch (e) { log_('system', 'CFB late claim failed', String(e && e.message || e).slice(0, 200)); }
  try { publishCfb_(); } catch (e) { }
  return { g, ev, school, n, wait, late };
}
// A late claim drops the club straight into its live game: the game's club fields, a Discord post, and the clock wakes up to scan.
function cfbLateJoin_(GT, g, school) {
  const side = lc_(g.SchoolA) === lc_(school) ? 'a' : 'b', ev = norm_(g.Event), tm = cfbTimes_(g);
  const x = cfbSquad_(cfbSquads_().rows, ev, school)[0]; if (!x) return;
  let R = {}; try { R = JSON.parse(norm_(g.Result) || '{}'); } catch (e) { R = {}; }
  R[side] = norm_(x.ClubID); R[side + 'n'] = norm_(x.Club); R['o' + side] = cfbWho_(x); R['u' + side] = cfbUid_(x); R.q = R.q || [];
  g.Result = JSON.stringify(R); writeRow_(GT, g);
  PropertiesService['getScriptProperties']().deleteProperty('CFB_NEXT');
  const me = R[side], opp = R[side === 'a' ? 'b' : 'a'];
  const go = (m, o, sc) => '[' + esc_(sc) + ' starts a game](<https://play.smallball.com/?sbx_as=' + m + '#/team/' + o + '>)';
  cfbSend_('🏈 **' + esc_(g.Label) + '**: ' + (R['u' + side] ? '<@' + R['u' + side] + '>' : '**' + esc_(R['o' + side]) + '**') + ' · `' + me + '` claimed **' + esc_(school) + '** with the window open. Each club starts **2** BigLeague games before ' + ts_(tm.air) + ' (' + tsR_(tm.air) + ').' +
    (opp ? '\n👉 ' + go(me, opp, school) + ' · ' + go(opp, me, side === 'a' ? g.SchoolB : g.SchoolA) : '\n-# The other school is still open: first club to claim it plays.'), true);
}
// One email to a squad row's address, if it has one and alerts are on.
function cfbMail_(r, subject, inner) {
  const em = lc_(r.Email); if (!em || !norm_(r.EmailOK) || norm_(r.NotifyEmail) === 'no') return false;
  try { return lgSendMail_(em, subject, mailWrap_(CFB_MAIL_, inner, em), subject, CFB_MAIL_.from); } catch (e) { log_('system', 'CFB email failed', String(e && e.message || e).slice(0, 200)); return false; }
}

// /squad: join (school + club), leave (club + leave:true), or show yours. school:Waiting list joins the 🎲 waiting list.
function botSquad_(p, me) {
  const want = cfbSchool_(norm_(p.school)), clubId = norm_(p.club).replace(/[^\d]/g, ''), leave = String(p.leave) === 'true';
  const G = cfbGames_().rows.filter((g) => norm_(g.GameID));
  if (!G.length) fail_('No SmallBall College Football Playoff games are set up yet.');
  const tail = '\n-# Claim on the website too, with email alerts for your quarter: <' + CFB_SITE_ + '#claim>';
  if (leave) {
    if (!clubId) fail_('Which club? `/squad club:<club ID> leave:True`');
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    let gone = null;
    try {
      const t = cfbSquads_(), row = t.rows.find((r) => cfbUid_(r) === me.uid && norm_(r.ClubID) === clubId && cfbAlive_(G, norm_(r.Event), r.School) && !cfbSquadLocked_(G, norm_(r.Event), r.School));
      if (!row) fail_('Club ' + clubId + ' isn\'t on an open squad of yours (a squad locks while its game\'s window is open).');
      t.sh.deleteRow(row._row); gone = row;
    } finally { lock.releaseLock(); }
    log_('discord:' + me.uid, 'Squad', 'left ' + gone.School + ' (' + clubId + ')'); try { publishCfb_(); } catch (e) { }
    return '👋 Club `' + clubId + '` left the **' + esc_(gone.School) + '** ' + (lc_(gone.School) === lc_(CFB_WAIT_) ? '' : 'squad') + '.';
  }
  if (!want) {   // show
    const all = cfbSquads_().rows, mine = all.filter((r) => cfbUid_(r) === me.uid && cfbAlive_(G, norm_(r.Event), r.School));
    if (!mine.length) return '🏈 You\'re not on a squad yet. `/squad school:<school> club:<club ID>` joins one (or `school:Waiting list` to fill a spot where needed).\nOpen schools: ' + (cfbOpenSchools_(G).map(esc_).join(', ') || 'none') + '.' + tail;
    const seen = {};
    return mine.filter((r) => { const k = r.Event + '|' + lc_(r.School); if (seen[k]) return false; seen[k] = 1; return true; })
      .map((r) => { const g = G.find((x) => norm_(x.Event) === norm_(r.Event) && norm_(x.Status) !== 'final' && cfbSides_(x).indexOf(lc_(r.School)) >= 0); const t = g ? cfbTimes_(g) : {};
        return '🏈 ' + (g ? esc_(g.Label) + ' · ' : '') + cfbRoster_(all, norm_(r.Event), norm_(r.School)) + (t.air ? '\n-# Window opens ' + ts_(t.open) + ' · airs ' + ts_(t.air) : ''); }).join('\n\n') + tail;
  }
  if (!clubId) {
    const g = G.find((x) => !cfbLocked_(x) && cfbSides_(x).indexOf(lc_(want)) >= 0);
    if (!g && lc_(want) !== lc_(CFB_WAIT_)) fail_('**' + esc_(want) + '** isn\'t in an open game right now. Open schools: ' + (cfbOpenSchools_(G).map(esc_).join(', ') || 'none') + '.');
    const ev = g ? norm_(g.Event) : 'playoff', sc = g ? (lc_(g.SchoolA) === lc_(want) ? norm_(g.SchoolA) : norm_(g.SchoolB)) : CFB_WAIT_;
    return cfbRoster_(cfbSquads_().rows, ev, sc) + '\n-# Join with `/squad school:' + sc + ' club:<club ID>`.' + tail;
  }
  const info = cfbClub_(clubId);
  const o = cfbJoin_({ uid: me.uid, name: me.name, ownerId: info.ownerId }, want, clubId, info);
  try { saveClub_(me, clubId, info.name, info.stars); } catch (e) { }
  const t2 = cfbTimes_(o.g);
  if (o.wait) return '🎲 Club `' + clubId + '` is on the **waiting list**. When the next window opens' + (t2.open ? ' (' + ts_(t2.open) + ')' : '') + ', it fills an open squad spot and you get a ping.' + tail;
  if (o.late) return '🏈 Club `' + clubId + '` claimed **' + esc_(o.school) + '** for the ' + esc_(o.g.Label) + ', and its window is already open: start your 2 BigLeague games before ' + ts_(t2.air) + ' (' + tsR_(t2.air) + '). Total runs wins.' + tail;
  return '🏈 Club `' + clubId + '` joined **' + esc_(o.school) + '** for the ' + esc_(o.g.Label) + '. It reps the school by itself.' +
    (t2.open ? '\n-# The window opens ' + ts_(t2.open) + ': you and the other school\'s club each start 2 BigLeague games in the next 72 hours (until 1 hour before the real kickoff), total runs wins. You play on while ' + esc_(o.school) + ' keeps winning.' : '\n-# Kickoff TBA: the window opens 73 hours before it.') + tail;
}

// Post to #🏈・cfb-playoff as the bot (through the Worker). ping = let the @mentions notify.
function cfbSend_(content, ping) {
  // 📋 Slip, Dec 17: "CFB playoff posts in discord need a bracket link": every post ends with one (unless it already has it).
  content = String(content); if (content.indexOf(CFB_SITE_) < 0) content = content.slice(0, 1900) + '\n📋 [Bracket](<' + CFB_SITE_ + '>)';
  const pr = botProps_(), worker = norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev', ch = norm_(pr.getProperty('CFB_CHANNEL')) || CFB_CHANNEL_DEFAULT_;
  const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/send', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    payload: JSON.stringify({ secret: norm_(pr.getProperty('BOT_SECRET')), channel_id: ch, body: { content: String(content).slice(0, 1990), allowed_mentions: { parse: ping ? ['users'] : [] } } }) });
  if (r.getResponseCode() !== 200) log_('system', 'CFB post failed', r.getResponseCode() + ': ' + r.getContentText().slice(0, 200));
}

// The game's quarters: BigLeague games between the two clubs finished inside [from, to]. Each club's first CFB_STARTS_
// games it STARTS (SmallBall's away team) count, so 2 + 2 = 4 quarters, in the order they finished.
function cfbFindAll_(a, b, from, to, pre) {
  let rows = pre || []; if (!pre) try { rows = clubGames_(a); } catch (e) { return []; }
  const by = { a: 0, b: 0 }, out = [];
  rows.filter((x) => lc_(x.kind) === 'big' && x.away_runs != null && ((String(x.away_team_id) === String(a) && String(x.home_team_id) === String(b)) || (String(x.away_team_id) === String(b) && String(x.home_team_id) === String(a))))
    .map((x) => ({ x, t: Date.parse(x.finished_at) })).filter((o) => o.t >= from && o.t <= to).sort((p, q) => p.t - q.t)
    .forEach((o) => { const side = String(o.x.away_team_id) === String(a) ? 'a' : 'b'; if (by[side] >= CFB_STARTS_) return; by[side]++;
      const aAway = side === 'a'; out.push({ by: side, gid: String(o.x.game_id), t: o.t, ra: Number(aAway ? o.x.away_runs : o.x.home_runs), rb: Number(aAway ? o.x.home_runs : o.x.away_runs) }); });
  return out.map((q, i) => Object.assign(q, { n: i + 1 }));
}

// 📺 Games between the two clubs that are on the air right now (found, runs still hidden): the quarters to come, numbered after
// the ones already in. A club's starts stop counting at CFB_STARTS_, same as cfbFindAll_.
function cfbOnAir_(rows, a, b, Q) {
  const now = Date.now(), by = { a: 0, b: 0 }; Q.forEach((q) => { by[q.by] = (by[q.by] || 0) + 1; });
  const done = Q.map((q) => q.gid), out = [];
  rows.filter((x) => lc_(x.kind) === 'big' && (x.away_runs == null || x.home_runs == null) && (Date.parse(x.finished_at) || 0) > now && done.indexOf(String(x.game_id)) < 0 &&
    ((String(x.away_team_id) === String(a) && String(x.home_team_id) === String(b)) || (String(x.away_team_id) === String(b) && String(x.home_team_id) === String(a))))
    .sort((p, q) => Date.parse(p.finished_at) - Date.parse(q.finished_at))
    .forEach((x) => { const side = String(x.away_team_id) === String(a) ? 'a' : 'b'; if (by[side] >= CFB_STARTS_) return; by[side]++;
      out.push({ by: side, gid: String(x.game_id), ends: Date.parse(x.finished_at), n: Q.length + out.length + 1 }); });
  return out.filter((q) => q.n <= 4);
}
// 🏈 Pizazz (Slip, Dec 15: "Pizazz it up for the CFB playoff. HUT HUT HIKE!"): the quarter strip, who leads, and a line of color.
const cfbBoard_ = (Q) => [0, 1, 2, 3].map((i) => { const q = Q[i]; return '`Q' + (i + 1) + ' ' + (q && q.gid && q.ra != null ? q.ra + '–' + q.rb : '··') + '`'; }).join(' ');
const cfbLead_ = (A, B, ta, tb) => ta === tb ? '**All tied up!**' : '**' + esc_(ta > tb ? A : B) + '** leads by ' + Math.abs(ta - tb);
function cfbFlair_(q, A, B, pa, pb, ta, tb) {   // pa/pb = totals before this quarter, ta/tb = after
  const m = Math.abs(q.ra - q.rb), now = ta === tb ? '' : ta > tb ? A : B, was = pa === pb ? '' : pa > pb ? A : B, top = q.ra > q.rb ? A : B;
  if (q.n > 1 && now && was && now !== was) return '🔄 **LEAD CHANGE!** ' + esc_(now) + ' takes over!';
  if (q.ra === 0 && q.rb === 0) return '🥶 **Defensive slugfest:** a 0–0 quarter!';
  if (q.ra === 0 || q.rb === 0) return '🧱 **SHUTOUT QUARTER!** ' + esc_(top) + '\'s defense pitches a goal-line stand.';
  if (m >= 8) return '💥 **STATEMENT QUARTER!** ' + esc_(top) + ' wins it by ' + m + '.';
  if (q.ra + q.rb >= 20) return '🎆 **SHOOTOUT!** ' + (q.ra + q.rb) + ' runs in one quarter!';
  if (m <= 1) return '😬 **NAIL-BITER!** ' + (m ? 'One run' : 'Nothing') + ' between them.';
  return '';
}
// 🎲 When a window opens: waiting-list clubs fill the game's empty spots, the thinner squad first, first come first served.
function cfbFillWait_(g) {
  const ev = norm_(g.Event), t = cfbSquads_(), placed = [];
  const wait = cfbSquad_(t.rows, ev, CFB_WAIT_);
  if (!wait.length) return placed;
  const sides = [norm_(g.SchoolA), norm_(g.SchoolB)];
  for (let guard = 0; guard < 8 && wait.length; guard++) {
    const cnt = sides.map((s) => cfbSquad_(t.rows, ev, s).length), i = cnt[0] <= cnt[1] ? 0 : 1;
    if (cnt[i] >= CFB_SIZE_) break;
    const sq = cfbSquad_(t.rows, ev, sides[i]);
    const k = wait.findIndex((r) => sq.filter((x) => cfbMine_([x], { uid: cfbUid_(r), email: lc_(r.Email), ownerId: norm_(r.OwnerID) }).length).length < 3);
    if (k < 0) break;
    const r = wait.splice(k, 1)[0]; r.School = sides[i]; writeRow_(t, r); placed.push(r);
  }
  if (placed.length) log_('system', 'CFB waiting list placed', placed.map((r) => norm_(r.ClubID) + ' → ' + r.School).join(', '));
  return placed;
}
// 📧 Window-open email to each school's club: who you play, your 2 ▶ Play buttons, the deadline.
function cfbWindowEmails_(g, R, rows) {
  const tm = cfbTimes_(g), ev = norm_(g.Event), et = (ms) => Utilities.formatDate(new Date(ms), 'America/New_York', 'EEE MMM d, h:mm a') + ' ET';
  [['a', 'b', g.SchoolA, g.SchoolB], ['b', 'a', g.SchoolB, g.SchoolA]].forEach(([me, th, mine, other]) => {
    const r = rows.find((x) => norm_(x.Event) === ev && norm_(x.ClubID) === R[me]); if (!r || !R[th]) return;
    const em = lc_(r.Email); if (!em || !norm_(r.EmailOK) || norm_(r.NotifyEmail) === 'no') return;
    const play = '<a href="https://play.smallball.com/?sbx_as=' + encodeURIComponent(R[me]) + '#/team/' + encodeURIComponent(R[th]) + '" style="display:inline-block;background:#c8102e;color:#fff;text-decoration:none;font-weight:800;padding:10px 18px;border-radius:999px;margin:4px 6px 4px 0">▶ Play</a>';
    const html = mailWrap_(CFB_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 4px">' + lgH_(g.Label) + ': ' + lgH_(mine) + ' vs ' + lgH_(other) + '</div>' +
      '<div style="color:#f2b705;font-weight:700;margin:0 0 12px">Your window is open · play before ' + et(tm.air) + '</div>' +
      '<p style="margin:0 0 8px">Your club <b>' + lgH_(R[me]) + '</b> vs <b>' + lgH_(R['o' + th]) + '</b> · ' + lgH_(R[th]) + '. Four BigLeague games = four quarters: <b>you start 2</b> and they start 2. Total runs wins.</p>' +
      '<p style="margin:0 0 8px">' + play + play.replace('▶ Play', '▶ Play game 2') + '</p>' +
      '<ol style="padding-left:18px;color:#f4ebd9"><li>Tap ▶ Play: SmallBall opens ready to play as your club. Hit <b>Play</b> (not Exhibition).</li><li>Do it twice, before ' + et(tm.air) + '.</li><li>That\'s it: each game posts as a quarter in Discord and on the page as soon as it\'s found.</li></ol>' +
      '<p style="margin:10px 0 0"><a href="' + CFB_SITE_ + '" style="color:#f2b705">See the bracket</a></p>', em);
    try { lgSendMail_(em, '🏈 ' + norm_(g.Label) + ': your window is open (play before ' + et(tm.air) + ')', html, '', CFB_MAIL_.from); } catch (e) { log_('system', 'CFB email failed', String(e && e.message || e).slice(0, 200)); }
  });
}

// Every minute (from tick): lock when windows open, post each game as a quarter as it comes in, final after 4 (or at air time), move winners on.
// 🏈 Format (Slip, Dec 8): one club per school. In the 72-hour window each club starts 2 BigLeague games against the other
// (4 games = 4 quarters, in the order they finish). Total runs wins; a tie goes to whoever won the later quarters, then SchoolA.
// 🐞 Slip, Dec 15 (one quarter posted 3 times): only one CFB clock runs at a time (the document lock, which nothing
// else here uses), and an open game saves what it posted (R.posted) and when to look next (R.scan) after every scan.
// 🏳️ Slip, Dec 19 ("BYU should win since they started their games"): a club that started all its CFB_STARTS_ games beats a
// club that didn't, whatever the runs say. Returns the side that forfeits ('a' or 'b'), or '' when runs decide.
const cfbStarts_ = (Q, k) => (Q || []).filter((q) => q.gid && q.by === k).length;
function cfbForfeit_(R, Q) {
  if (!R.a || !R.b) return '';
  const na = cfbStarts_(Q, 'a'), nb = cfbStarts_(Q, 'b');
  return na >= CFB_STARTS_ && nb < CFB_STARTS_ ? 'b' : nb >= CFB_STARTS_ && na < CFB_STARTS_ ? 'a' : '';
}
// 4.30, once: games that went final before the forfeit rule (R1-1: Indiana won 9–3 on runs but never started a game; BYU
// started both). Flips the winner, and swaps the school in the next game if that game's window hasn't opened yet. No posts.
function cfbRecheckForfeits_() {
  const t = cfbGames_(), G = t.rows.filter((g) => norm_(g.GameID)); let n = 0;
  G.forEach((g) => {
    if (norm_(g.Status) !== 'final' || norm_(g.Event) === 'warmup') return;
    let R = {}; try { R = JSON.parse(norm_(g.Result) || '{}'); } catch (e) { return; }
    const ff = cfbForfeit_(R, R.q || []), nw = ff === 'a' ? 'b' : ff === 'b' ? 'a' : '';
    if (!nw || R.w === nw) return;
    const id = norm_(g.GameID), oldW = norm_(R.w === 'a' ? g.SchoolA : R.w === 'b' ? g.SchoolB : g.SchoolA), newW = norm_(nw === 'a' ? g.SchoolA : g.SchoolB);
    R.w = nw; R.fx = ff; g.Result = JSON.stringify(R); writeRow_(t, g); n++;
    // The next game: the one that was filled from this game's W:<id> (see CFB_PLAYOFF_). Only while its window is still shut.
    CFB_PLAYOFF_.forEach((r) => { const k = r[2] === 'W:' + id ? 'SchoolA' : r[3] === 'W:' + id ? 'SchoolB' : ''; if (!k) return;
      const x = G.find((y) => norm_(y.GameID) === r[0]); if (!x || norm_(x.Status) || lc_(x[k]) !== lc_(oldW)) return;
      x[k] = newW; writeRow_(t, x); });
    log_('system', 'CFB forfeit', id + ': ' + newW + ' wins (' + oldW + ' didn\'t start its games)');
  });
  if (n) publishCfb_();
  return n;
}
function cfbTick_() {
  const lk = LockService.getDocumentLock(); if (lk && !lk.tryLock(0)) return;   // another minute's clock is still working
  try { cfbTickRun_(); } finally { if (lk) lk.releaseLock(); }
}
function cfbTickRun_() {
  const sp = PropertiesService['getScriptProperties'](), now = Date.now();
  if (sp.getProperty('CFB_FX430') !== '1') { try { cfbRecheckForfeits_(); sp.setProperty('CFB_FX430', '1'); sp.deleteProperty('CFB_NEXT'); } catch (e) { log_('system', 'CFB forfeit recheck failed', String(e && e.message || e).slice(0, 200)); } }   // 4.30: BYU–Indiana, once
  if (sp.getProperty('CFB_PUBV') !== '3.80') { sp.setProperty('CFB_PUBV', '3.80'); sp.deleteProperty('CFB_NEXT'); try { publishCfb_(); } catch (e) { } }   // 72-hour windows: republish the new open times once
  if (now < Number(sp.getProperty('CFB_NEXT') || 0)) return;
  let t; try { t = cfbGames_(); } catch (e) { sp.setProperty('CFB_NEXT', String(now + 36e5)); return; }
  const G = t.rows.filter((g) => norm_(g.GameID)); let next = now + 6 * 36e5, changed = false, sq = null;
  const squads = () => sq || (sq = cfbSquads_().rows);
  G.forEach((g) => {
    const tm = cfbTimes_(g), st = norm_(g.Status); if (!tm.kick || st === 'final') return;
    if (cfbPh_(g.SchoolA) || cfbPh_(g.SchoolB)) { if (!st) next = Math.min(next, Math.max(tm.open, now + 36e5)); return; }   // waits for an earlier game's winner
    let R = {}; try { R = JSON.parse(norm_(g.Result) || '{}'); } catch (e) { R = {}; }
    if (!st && now >= tm.open) {   // 🔒 lock + fill from the waiting list
      const ev = norm_(g.Event);
      let placed = []; if (ev !== 'warmup') { try { placed = cfbFillWait_(g); } catch (e) { log_('system', 'CFB waiting list failed', String(e && e.message || e).slice(0, 200)); } if (placed.length) sq = null; }
      const x = cfbSquad_(squads(), ev, g.SchoolA)[0], y = cfbSquad_(squads(), ev, g.SchoolB)[0], id = (r) => r ? norm_(r.ClubID) : '';
      R = { a: id(x), b: id(y), an: x ? norm_(x.Club) : '', bn: y ? norm_(y.Club) : '', oa: x ? cfbWho_(x) : '', ob: y ? cfbWho_(y) : '', ua: x ? cfbUid_(x) : '', ub: y ? cfbUid_(y) : '', q: [] };
      g.Status = 'open'; g.Result = JSON.stringify(R); writeRow_(t, g); changed = true;
      const who = (u, o, c) => c ? (u ? '<@' + u + '>' : '**' + esc_(o) + '**') + ' · `' + c + '`' : '**no club yet**: still open to claim until the deadline';
      const go = (m, o) => '[' + (m === R.a ? esc_(g.SchoolA) : esc_(g.SchoolB)) + ' starts a game](<https://play.smallball.com/?sbx_as=' + m + '#/team/' + o + '>)';
      cfbSend_('# 🏈 ' + esc_(g.Label) + ': the window is open\n**' + esc_(g.SchoolA) + '** ' + who(R.ua, R.oa, R.a) + '\n**' + esc_(g.SchoolB) + '** ' + who(R.ub, R.ob, R.b) +
        (placed.length ? '\n🎲 From the waiting list: ' + placed.map((r) => '`' + norm_(r.ClubID) + '` → **' + esc_(r.School) + '**').join(', ') : '') +
        '\n\n**4 games = 4 quarters.** Each club starts **2** BigLeague games against the other before ' + ts_(tm.air) + ' (' + tsR_(tm.air) + '). Total runs wins.' +
        (R.a && R.b ? '\n👉 ' + go(R.a, R.b) + ' · ' + go(R.b, R.a) : '') + '\n-# Each game posts here as a quarter as soon as it\'s found. The game is final after 4 games, or at the deadline (1 hour before the real kickoff).', true);
      if (ev !== 'warmup') try { cfbWindowEmails_(g, R, squads()); } catch (e) { log_('system', 'CFB emails failed', String(e && e.message || e).slice(0, 200)); }
      next = Math.min(next, now + 10 * 60000);
    }
    if (norm_(g.Status) === 'open') {
      const air = now >= tm.air, scanDue = now >= Number(R.scan || 0);
      if ((air || scanDue) && R.a && R.b) {
        let rows = null; try { rows = clubGames_(R.a); } catch (e) { rows = null; }
        R.q = cfbFindAll_(R.a, R.b, tm.open, Math.min(now, tm.air), rows); R.scan = now + 3 * 60000; changed = true;
        // 📣 Live quarters (Slip, Dec 8: "We don't have to hold SmallBall results"): each game posts as it's found, in order.
        // Before 3.82 the first-round games never saved R.posted, but every quarter found was already posted (again and again), so start them as posted.
        const done = R.posted || (norm_(g.GameID).indexOf('R1-') === 0 ? R.q.map((q) => q.gid) : []), A = norm_(g.SchoolA), B = norm_(g.SchoolB); let ta = 0, tb = 0;
        const who = (k) => (R['o' + k] ? esc_(R['o' + k]) + ' · ' : '') + '`' + R[k] + '`';
        R.q.forEach((q) => { const pa = ta, pb = tb; ta += q.ra; tb += q.rb;
          if (done.indexOf(q.gid) >= 0) return; done.push(q.gid);
          if (R.q.length >= 4 && q.n === 4) return;   // the 4th quarter goes out with the final post
          const fl = cfbFlair_(q, A, B, pa, pb, ta, tb), left = 4 - q.n;
          try { cfbSend_('## 🏈 END OF Q' + q.n + ' · ' + esc_(g.Label) + '\n🏟️ **' + esc_(A) + ' ' + q.ra + ' – ' + q.rb + ' ' + esc_(B) + '** · ' + esc_(q.by === 'a' ? A : B) + ' started · [replay](<' + watchUrl_(q.gid) + '>)' +
            (fl ? '\n' + fl : '') + '\n📊 **' + esc_(A) + ' ' + ta + ', ' + esc_(B) + ' ' + tb + '** · ' + cfbLead_(A, B, ta, tb) + '\n' + cfbBoard_(R.q) +
            '\n-# ⏰ ' + left + ' quarter' + (left === 1 ? '' : 's') + ' to go · play by ' + ts_(tm.air) + ' (' + tsR_(tm.air) + ')', false); } catch (e) { } });
        // 🔴 Game found (Slip, Dec 15: "post when game is found and to watch live, then results"): once per game, the moment it starts airing.
        const seen = R.found || []; let pt = 0, pu = 0; R.q.forEach((q) => { pt += q.ra; pu += q.rb; });
        if (rows && !air) cfbOnAir_(rows, R.a, R.b, R.q).forEach((q) => {
          if (seen.indexOf(q.gid) >= 0) return; seen.push(q.gid);
          const me = q.by, th = me === 'a' ? 'b' : 'a', S = me === 'a' ? A : B, O = me === 'a' ? B : A;
          try { cfbSend_('## 🔴 LIVE · Q' + q.n + ' · ' + esc_(g.Label) + '\n🏈 **HUT, HUT, HIKE!** **' + esc_(S) + '** (' + who(me) + ') kicks off against **' + esc_(O) + '** (' + who(th) + ')\n📺 **[Watch it live](<' + watchUrl_(q.gid) + '>)**' +
            (q.n > 1 ? '\n📊 So far: **' + esc_(A) + ' ' + pt + ', ' + esc_(B) + ' ' + pu + '** · ' + cfbLead_(A, B, pt, pu) : '') + '\n-# The score posts here as soon as it airs (' + tsR_(q.ends) + ').', false); } catch (e) { } });
        if (seen.length) R.found = seen;
        if (done.length || R.posted) R.posted = done;   // a failed read (no games found) doesn't wipe the first-round seed
        if (!(air || R.q.length >= 4)) { g.Result = JSON.stringify(R); writeRow_(t, g); }   // remember the posts (the final below saves its own)
      }
      if (air || (R.q || []).length >= 4) {   // 🏁 final: all 4 quarters in, or the window closed (unplayed quarters are 0-0)
        const Q = R.q || []; let ta = 0, tb = 0; Q.forEach((q) => { ta += q.ra; tb += q.rb; });
        let w = !R.a && !R.b ? '' : !R.b ? 'a' : !R.a ? 'b' : ta > tb ? 'a' : tb > ta ? 'b' : '';
        for (let i = Q.length - 1; !w && i >= 0; i--) if (Q[i].ra !== Q[i].rb) w = Q[i].ra > Q[i].rb ? 'a' : 'b';
        const ff = cfbForfeit_(R, Q); if (ff && w !== (ff === 'a' ? 'b' : 'a')) { w = ff === 'a' ? 'b' : 'a'; R.fx = ff; }   // 🏳️ didn't start its games
        R.ta = ta; R.tb = tb; R.w = w || 'tie'; delete R.scan;
        g.Status = 'final'; g.Result = JSON.stringify(R); writeRow_(t, g); changed = true;
        const W = w === 'a' ? g.SchoolA : w === 'b' ? g.SchoolB : '';
        const nm = (s) => (R['o' + s] ? esc_(R['o' + s]) + ' ' : '') + '`' + R[s] + '`';
        const qs = [0, 1, 2, 3].map((i) => { const q = Q[i]; return '`Q' + (i + 1) + '` ' + (q ? '**' + q.ra + '–' + q.rb + '** · ' + esc_(q.by === 'a' ? g.SchoolA : g.SchoolB) + ' started · [watch](<' + watchUrl_(q.gid) + '>)' : 'not played (0–0)'); }).join('\n');
        // ➡️ SBTC results decide who moves on: fill any later game waiting on this one (a dead-even tie sends SchoolA, the higher seed).
        const adv = norm_(W || g.SchoolA), nextG = G.filter((x) => cfbPh_(x.SchoolA) === norm_(g.GameID) || cfbPh_(x.SchoolB) === norm_(g.GameID));
        nextG.forEach((x) => { if (cfbPh_(x.SchoolA) === norm_(g.GameID)) x.SchoolA = adv; else x.SchoolB = adv; writeRow_(t, x); });
        // 🎉 Color for the final: a comeback (trailed after 3), a blowout or a thriller.
        let t3a = 0, t3b = 0; Q.slice(0, 3).forEach((q) => { t3a += q.ra; t3b += q.rb; });
        const mg = Math.abs(ta - tb), back = W && Q.length >= 4 && t3a !== t3b && (t3a > t3b ? 'a' : 'b') !== w;
        const fx = !R.a || !R.b ? '' : R.fx ? '🏳️ **FORFEIT!** ' + esc_(R.fx === 'a' ? g.SchoolA : g.SchoolB) + ' started ' + cfbStarts_(Q, R.fx) + ' of its ' + CFB_STARTS_ + ' games; ' + esc_(W) + ' started all of theirs.' : back ? '🔥 **FOURTH-QUARTER COMEBACK!** ' + esc_(W) + ' trailed by ' + Math.abs(t3a - t3b) + ' going into Q4!' : mg >= 15 ? '💥 **BLOWOUT!** A ' + mg + '-run statement win.' : mg <= 2 && W ? '😱 **DOWN TO THE WIRE!** Decided by ' + mg + '.' : '';
        const hi = (k, n, sc) => (w === k ? '🏆 ' : '') + esc_(n) + ' ' + sc;
        cfbSend_('# 🏁 FINAL · ' + esc_(g.Label) + '\n## ' + hi('a', g.SchoolA, ta) + ', ' + hi('b', g.SchoolB, tb) + '\n' + cfbBoard_(Q) + '\n' + (fx ? fx + '\n' : '') + (R.a && R.b ? esc_(g.SchoolA) + ': ' + nm('a') + ' · ' + esc_(g.SchoolB) + ': ' + nm('b') + '\n' : '') + qs + '\n\n' +
          (W ? '🎉🏈 **' + esc_(W).toUpperCase() + (nextG.length ? ' WINS!**' : ' WINS THE SMALLBALL NATIONAL CHAMPIONSHIP!** 🏆🏆🏆') + (!R.a || !R.b ? ' (no club on the other side)' : R.fx ? ' (started its games, the other side didn\'t)' : ta === tb ? ' (tied on runs, won on the late quarters)' : '') : '🤝 Dead even: co-champions!' + (nextG.length ? ' **' + esc_(adv) + '** moves on as the higher seed.' : '')) +
          (nextG.length ? '\n➡️ Next: **' + esc_(adv) + '** in the ' + nextG.map((x) => esc_(x.Label)).join(', ') + '. Same club, unless the spot is open: claim it before that window opens.' : '') +
          '\n-# Enjoy the real game: kickoff ' + ts_(tm.kick) + '.');
        if (nextG.length) next = Math.min(next, now + 60000);
      } else next = Math.min(next, tm.air, Number(R.scan || tm.air));
    } else if (!norm_(g.Status)) next = Math.min(next, tm.open);
  });
  if (changed) try { publishCfb_(); } catch (e) { }
  sp.setProperty('CFB_NEXT', String(Math.max(now + 60000, next)));
}

// docs/playoff/cfb.json for the page: games, each school's club (owner name · club ID), the waiting list, games played, scores once final.
function publishCfb_() {
  const G = cfbGames_().rows.filter((g) => norm_(g.GameID)), S = cfbSquads_().rows;
  const club = (r) => ({ id: norm_(r.ClubID), st: lvl_(r.Stars), o: cfbWho_(r), fan: norm_(r.Role) === 'fan' });
  const side = (ev, school) => { const ph = cfbPh_(school), from = ph ? G.find((x) => norm_(x.GameID) === ph) : null;
    const fs = from ? [from.SchoolA, from.SchoolB].map(norm_) : [];
    return ph ? { school: fs.length && !fs.some(cfbPh_) ? fs.join('/') + ' winner' : 'Winner of the ' + (from ? norm_(from.Label).replace(/ · .*/, '') : ph), ph: 1, from: ph, clubs: [] } : { school: norm_(school), clubs: cfbSquad_(S, ev, school).map(club) }; };
  const games = G.map((g) => { const tm = cfbTimes_(g), st = norm_(g.Status); let R = {}; try { R = JSON.parse(norm_(g.Result) || '{}'); } catch (e) { R = {}; }
    const o = { id: norm_(g.GameID), event: norm_(g.Event), label: norm_(g.Label), kick: tm.kick, air: tm.air, open: tm.open, status: st || 'signups', a: side(norm_(g.Event), g.SchoolA), b: side(norm_(g.Event), g.SchoolB) };
    const Q = Array.isArray(R.q) ? R.q : [];
    if (st) { o.played = Q.filter((q) => q.gid).length; o.q = Q.map((q) => ({ n: q.n || 0, by: q.by || '', played: !!q.gid, ra: q.gid ? q.ra : null, rb: q.gid ? q.rb : null, gid: q.gid || '' })); o.ta = Q.reduce((x, q) => x + (q.ra || 0), 0); o.tb = Q.reduce((x, q) => x + (q.rb || 0), 0); }   // live quarters
    if (st === 'final') { o.ta = R.ta; o.tb = R.tb; o.w = R.w; if (R.fx) o.fx = R.fx; o.q = Q.map((q) => ({ n: q.n || 0, by: q.by || '', a: R.oa || q.oa || q.an || '', b: R.ob || q.ob || q.bn || '', played: !!q.gid, ra: q.gid ? q.ra : null, rb: q.gid ? q.rb : null, gid: q.gid || '' })); }
    return o; });
  const evs = []; G.forEach((g) => { const e = norm_(g.Event); if (evs.indexOf(e) < 0) evs.push(e); });
  const wait = {}; evs.forEach((e) => { const L = cfbSquad_(S, e, CFB_WAIT_); if (L.length) wait[e] = L.map(club); });
  return withSlot_(null, () => ghPut_('docs/playoff/cfb.json', JSON.stringify({ updated: Date.now(), size: CFB_SIZE_, starts: CFB_STARTS_, games, wait, open: cfbOpenSchools_(G) }), '🏈 CFB Playoff: ' + S.length + ' clubs on squads'));
}

// Menu: set up the CFB Games tab with the Championship Weekend warm-up (edit kickoffs there; Mountain time).
function adminCfbSetup() {
  withUi_(() => {
    const t = cfbGames_(); cfbSquads_();
    try { t.sh.getRange('F:F').setNumberFormat('@'); } catch (e) { }
    if (!t.rows.some((g) => norm_(g.Event) === 'warmup')) [
      ['W1', 'warmup', 'Big 12 Championship', 'Texas Tech', 'Utah', 'TBA'],
      ['W2', 'warmup', 'ACC Championship', 'Miami', 'Wake Forest', '2026-12-05 10:00'],
      ['W3', 'warmup', 'SEC Championship', 'Georgia', 'Texas', '2026-12-05 14:00'],
      ['W4', 'warmup', 'Big Ten Championship', 'Indiana', 'UCLA', 'TBA']].forEach((r) => appendRow_(t, { GameID: r[0], Event: r[1], Label: r[2], SchoolA: r[3], SchoolB: r[4], Kickoff: r[5] }));
    PropertiesService['getScriptProperties']().deleteProperty('CFB_NEXT');
    publishCfb_();
    return '🏈 CFB Games tab is ready with the Championship Weekend warm-up.\n\nKickoff = real kickoff in Mountain time, written like 2026-12-05 14:00 (TBA until known). The window opens 73 hours before kickoff and results air 1 hour before.';
  });
}
// The real 2026-27 bracket (Selection Sunday, Dec 6). Kickoffs in Mountain time. SchoolA is the higher seed.
// W:<GameID> = that game's SmallBall winner. Semifinal pairings follow the CFP bracket (1/8/9 v 4/5/12, 2/7/10 v 3/6/11);
// which semi is the Orange (Jan 14) and which the Sugar (Jan 15) wasn't published yet: check and swap Kickoff if needed.
const CFB_PLAYOFF_ = [
  ['R1-1', 'First round · (8) BYU vs (9) Indiana', 'BYU', 'Indiana', '2026-12-18 18:00'],
  ['R1-2', 'First round · (6) Tennessee vs (11) Iowa', 'Tennessee', 'Iowa', '2026-12-19 10:00'],
  ['R1-3', 'First round · (5) Texas vs (12) Boise State', 'Texas', 'Boise State', '2026-12-19 13:30'],
  ['R1-4', 'First round · (7) Miami vs (10) Texas Tech', 'Miami', 'Texas Tech', '2026-12-19 17:30'],
  ['QF-1', 'Fiesta Bowl · Quarterfinal', 'Utah', 'W:R1-4', '2026-12-30 17:30'],
  ['QF-2', 'Cotton Bowl · Quarterfinal', 'Notre Dame', 'W:R1-2', '2027-01-01 10:00'],
  ['QF-3', 'Peach Bowl · Quarterfinal', 'Georgia', 'W:R1-1', '2027-01-01 14:00'],
  ['QF-4', 'Rose Bowl · Quarterfinal', 'Wake Forest', 'W:R1-3', '2027-01-01 18:00'],
  ['SF-1', 'Orange Bowl · Semifinal', 'W:QF-1', 'W:QF-2', '2027-01-14 17:30'],
  ['SF-2', 'Sugar Bowl · Semifinal', 'W:QF-3', 'W:QF-4', '2027-01-15 17:30'],
  ['F', 'National Championship', 'W:SF-1', 'W:SF-2', '2027-01-25 17:30']];
function adminCfbLoadPlayoff() {
  withUi_(() => {
    const t = cfbGames_(); cfbSquads_();
    try { t.sh.getRange('F:F').setNumberFormat('@'); } catch (e) { }
    const have = t.rows.map((g) => norm_(g.GameID)), add = CFB_PLAYOFF_.filter((r) => have.indexOf(r[0]) < 0);
    add.forEach((r) => appendRow_(t, { GameID: r[0], Event: 'playoff', Label: r[1], SchoolA: r[2], SchoolB: r[3], Kickoff: r[4] }));
    PropertiesService['getScriptProperties']().deleteProperty('CFB_NEXT');
    publishCfb_();
    return '🏈 Added ' + add.length + ' playoff games to the CFB Games tab' + (add.length < CFB_PLAYOFF_.length ? ' (the rest were already there)' : '') + '.\n\nW:<game> means "the SmallBall winner of that game" and fills in by itself. Kickoffs are Mountain time: check the two semifinals (Orange Jan 14, Sugar Jan 15) once the real pairings are out.';
  });
}
// Menu (Slip, Dec 15: a new playoff channel; the Script properties page is read-only past 50 properties): set CFB_CHANNEL,
// where every CFB post goes (window open, quarters, finals, late claims). Posts a 🏈 hello there so you can see it works.
function adminCfbChannel() {
  withUi_((ui) => {
    const sp = PropertiesService['getScriptProperties'](), cur = norm_(sp.getProperty('CFB_CHANNEL')) || CFB_CHANNEL_DEFAULT_;
    const r = ui.prompt('🏈 CFB Playoff: Discord channel', 'Now posting in channel ' + cur + '.\nPaste the new channel ID (Discord → right-click the channel → Copy Channel ID). Blank = back to the default.', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const raw = norm_(r.getResponseText()), id = raw.replace(/[^\d]/g, '');
    if (raw && !/^\d{15,22}$/.test(id)) fail_('That doesn\'t look like a channel ID (a long number). Nothing changed.');
    if (id) sp.setProperty('CFB_CHANNEL', id); else sp.deleteProperty('CFB_CHANNEL');
    log_('admin', 'CFB channel', id || 'default');
    cfbSend_('🏈 **SmallBall College Football Playoff** posts land here now: windows opening, every quarter, finals.\n📋 Bracket: <' + CFB_SITE_ + '>', false);
    return '🏈 CFB posts now go to channel ' + (id || CFB_CHANNEL_DEFAULT_) + '. A hello post was sent there: if you don\'t see it, give the SmallBall bot View Channel + Send Messages in that channel.';
  });
}
// Menu: republish after editing the CFB tabs by hand.
function adminCfbPublish() { withUi_(() => { PropertiesService['getScriptProperties']().deleteProperty('CFB_NEXT'); publishCfb_(); return '🏈 Published.'; }); }
// Menu: send yourself a test CFB email (also asks Google for the email permission the first time).
function adminCfbTestEmail() {
  withUi_((ui) => {
    const r = ui.prompt('🏈 CFB email test', 'Send a test email to which address?', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const e = lc_(r.getResponseText()); if (!lgMailOk_(e)) return 'That doesn\'t look like an email address.';
    lgSendCode_(e, '123456', 'This is a test of the CFB Playoff emails. Emails left today: ' + MailApp.getRemainingDailyQuota() + '.', CFB_MAIL_);
    return '📧 Sent. Check ' + e + '.';
  });
}

// ===================== 🏈 CFB Playoff: claims on the website (email) =====================
// The playoff page → the bot's /league/web route (same limits as the League) → doPost via:'web' with city 'cfb:<school>[|fan]'.
// start: email + school + club → a 6-digit code → verify = on the squad. A club already on a squad from Discord with no email
// can add one the same way (its alerts go to that inbox). login: a code to sign in. With the mail key (k, scope 'cfb'):
// me, add (another club), prefs (alerts on/off), unsub, leave (one club). First come, first served.
function cfbWeb_(p) {
  const C = CacheService.getScriptCache(), email = lc_(p.email), act = norm_(p.do);
  const parts = norm_(p.city).replace(/^cfb:/i, '').split('|'), want = cfbSchool_(parts[0]);
  try {
    if (!lgMailOk_(email)) fail_('That email address doesn\'t look right.');
    if (act === 'start' || act === 'login') {
      const t = cfbSquads_(), mine = t.rows.filter((r) => lc_(r.Email) === email && norm_(r.EmailOK));
      const pend = { code: lgCode_(), tries: 0 }, club = norm_(p.club).replace(/[^\d]/g, '');
      if (act === 'start') {
        if (!/^\d{1,9}$/.test(club)) fail_('Type your club\'s ID (the number on its SmallBall club page).');
        const G = cfbGames_().rows.filter((g) => norm_(g.GameID)), on = t.rows.find((r) => norm_(r.ClubID) === club && cfbAlive_(G, norm_(r.Event), r.School));
        if (on && !lc_(on.Email)) pend.attach = club;   // on a squad from Discord: add this email for its alerts
        else if (on) fail_('Club ' + club + ' is already on the ' + on.School + (lc_(on.School) === lc_(CFB_WAIT_) ? '' : ' squad') + '. Sign in below to see it.');
        else {
          if (!want) fail_('Pick a school (or the waiting list).');
          const info = cfbClub_(club);
          cfbJoin_({ email: email, ownerId: info.ownerId }, want, club, info, true);
          Object.assign(pend, { school: want, club: club, name: info.name, stars: info.stars, ownerId: info.ownerId, owner: info.owner });
        }
      } else if (!mine.length) fail_('No squad uses that email yet. Claim a school below.');
      lgCodeGate_(email);
      C.put('cfv:' + email, JSON.stringify(pend), 1800);
      lgSendCode_(email, pend.code, pend.attach ? 'Here\'s your code to get CFB Playoff alerts for club ' + pend.attach + '.' : pend.club ? (lc_(pend.school) === lc_(CFB_WAIT_) ? 'Here\'s your code to put club ' + pend.club + ' on the waiting list.' : 'Here\'s your code to put club ' + pend.club + ' on the ' + pend.school + ' squad.') : 'Here\'s your code to sign in.', CFB_MAIL_);
      return { ok: true, sent: true };
    }
    if (act === 'verify') {
      const raw = C.get('cfv:' + email); if (!raw) fail_('That code ran out. Ask for a new one.');
      const pend = JSON.parse(raw);
      if (norm_(p.code) !== pend.code) { pend.tries++; if (pend.tries >= 5) C.remove('cfv:' + email); else C.put('cfv:' + email, JSON.stringify(pend), 1800); fail_('That code isn\'t right.'); }
      C.remove('cfv:' + email);
      if (pend.attach) {
        const lock = LockService.getScriptLock(); lock.waitLock(20000);
        try {
          const t = cfbSquads_(), row = t.rows.find((r) => norm_(r.ClubID) === pend.attach && !lc_(r.Email)); if (!row) fail_('That club isn\'t on a squad any more.');
          t.rows.filter((r) => r === row || (cfbUid_(row) && cfbUid_(r) === cfbUid_(row) && !lc_(r.Email))).forEach((r) => { Object.assign(r, { Email: email, EmailOK: 'yes', NotifyEmail: 'yes' }); writeRow_(t, r); });
        } finally { lock.releaseLock(); }
      } else if (pend.club) {
        cfbJoin_({ email: email, ownerId: pend.ownerId, name: pend.owner }, pend.school, pend.club, { name: pend.name, stars: pend.stars, ownerId: pend.ownerId, owner: pend.owner });
      }
      return cfbMe_(email);
    }
    if (norm_(p.k) !== lgKey_(email, 'cfb')) fail_('Sign in again: your link ran out.');
    if (act === 'me') return cfbMe_(email);
    if (act === 'add') {   // another club (the mail key proves the email)
      const club = norm_(p.club).replace(/[^\d]/g, ''); if (!/^\d{1,9}$/.test(club)) fail_('Type the club\'s ID (the number on its SmallBall club page).');
      if (!want) fail_('Pick a school (or the waiting list).');
      const first = cfbSquads_().rows.find((r) => lc_(r.Email) === email); if (!first) fail_('No squad uses that email.');
      const info = cfbClub_(club);
      cfbJoin_({ email: email, uid: cfbUid_(first), name: norm_(first.Discord), ownerId: info.ownerId }, want, club, info);
      return cfbMe_(email);
    }
    if (act === 'prefs' || act === 'unsub') {
      const t = cfbSquads_(), rowsE = t.rows.filter((r) => lc_(r.Email) === email); if (!rowsE.length) fail_('No squad uses that email.');
      rowsE.forEach((row) => { row.NotifyEmail = act === 'unsub' || p.emailOn === false || p.emailOn === 'false' ? 'no' : 'yes'; writeRow_(t, row); });
      return cfbMe_(email);
    }
    if (act === 'leave') {
      const G = cfbGames_().rows.filter((g) => norm_(g.GameID)), club = norm_(p.club).replace(/[^\d]/g, '');
      const lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        const t = cfbSquads_(), row = t.rows.find((r) => lc_(r.Email) === email && norm_(r.ClubID) === club && cfbAlive_(G, norm_(r.Event), r.School));
        if (!row) fail_('That club isn\'t on a squad of yours.');
        if (cfbSquadLocked_(G, norm_(row.Event), row.School)) fail_('The ' + row.School + ' squad is locked while its game\'s window is open.');
        t.sh.deleteRow(row._row);
      } finally { lock.releaseLock(); }
      try { publishCfb_(); } catch (e) { }
      const still = cfbMe_(email); return still.ok ? Object.assign(still, { left: true }) : { ok: true, left: true, none: true };
    }
    fail_('Unknown request.');
  } catch (e) { return { ok: false, error: e.userFacing ? String(e.message).replace(/\*\*|`/g, '') : 'Something went wrong on our end. Try again in a minute.' }; }
}
function cfbMe_(email) {
  const G = cfbGames_().rows.filter((g) => norm_(g.GameID)), rows = cfbSquads_().rows.filter((r) => lc_(r.Email) === email);
  if (!rows.length) return { ok: false, error: 'No squad uses that email.' };
  const clubs = rows.filter((r) => cfbAlive_(G, norm_(r.Event), r.School)).map((r) => {
    const g = G.filter((x) => norm_(x.Event) === norm_(r.Event) && norm_(x.Status) !== 'final' && cfbSides_(x).indexOf(lc_(r.School)) >= 0).sort((a, b) => (cfbKick_(a.Kickoff) || 9e15) - (cfbKick_(b.Kickoff) || 9e15))[0];
    const tm = g ? cfbTimes_(g) : {};
    return { id: norm_(r.ClubID), school: norm_(r.School), stars: lvl_(r.Stars), fan: norm_(r.Role) === 'fan', locked: cfbSquadLocked_(G, norm_(r.Event), r.School), game: g ? norm_(g.Label) : '', open: tm.open || 0, air: tm.air || 0 };
  });
  return { ok: true, email: email, k: lgKey_(email, 'cfb'), clubs: clubs, emailOn: rows.some((r) => norm_(r.NotifyEmail) !== 'no'), owner: cfbWho_(rows[0]) };
}

// ===================== The form =====================
// Each form's sign-ups go to its own tournament.
function onTourneyFormSubmit(e) {
  let fid = ''; try { fid = e.source.getId(); } catch (x) { }
  const slot = fid ? slots_().find((sl) => withSlot_(sl, () => norm_(cfg_().FORM_ID)) === fid) : null;
  return withSlot_(slot || null, () => submitOne_(e));
}
function submitOne_(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let sub = null;
  try {
    sub = readSubmission_(e);
    register_(sub);
  } catch (err) {
    log_(sub ? sub.email : 'form', 'Rejected', String(err.message || err));
    if (err.userFacing) rejectPost_(sub, err.message);
    else rejectPost_(sub, 'Something went wrong on our end. The organizer has been flagged.');
  } finally { lock.releaseLock(); }
}
// 🔁 Re-run chosen sign-ups from the form (after a fix, or for a rejected entry): the same steps as a new answer.
function adminRetrySignups() {
  withUi_((ui) => {
    const C = cfg_(); if (!norm_(C.FORM_ID)) return 'No form linked to the ' + norm_(C.TOURNEY_NAME) + '.';
    const r = ui.prompt('🔁 Retry sign-ups: ' + norm_(C.TOURNEY_NAME), 'Club IDs to re-run from the form (their latest answers), separated by spaces:', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const ids = (norm_(r.getResponseText()).match(/\d+/g) || []); if (!ids.length) return 'No club IDs given.';
    const all = FormApp.openById(norm_(C.FORM_ID)).getResponses(), done = [], missing = [];
    ids.forEach((id) => {
      const resp = all.slice().reverse().find((x) => { try { return readSubmission_({ response: x }).clubId === id; } catch (e) { return false; } });
      if (!resp) { missing.push(id); return; }
      submitOne_({ response: resp }); done.push(id);
    });
    const et = entrants_().rows.filter((x) => x.Status !== 'Withdrawn').map((x) => norm_(x.ClubID));
    return '🔁 Re-ran ' + done.length + ': ' + done.map((id) => id + (et.indexOf(id) >= 0 ? ' ✅ in' : ' ❌ still rejected (see the Log)')).join(', ') + (missing.length ? '\nNo form answer for: ' + missing.join(', ') : '');
  });
}
function readSubmission_(e) {
  const r = e && e.response; if (!r) fail_('No form response found.');
  const out = { email: lc_(r.getRespondentEmail()), a: {} };
  r.getItemResponses().forEach((ir) => { out.a[ir.getItem().getTitle()] = norm_(ir.getResponse()); });
  const pick = (k) => { if (out.a[k] !== undefined) return out.a[k]; const key = Object.keys(out.a).find((t) => t.toLowerCase().indexOf(k.toLowerCase().split(' (')[0]) === 0); return key ? out.a[key] : ''; };
  out.discord = pick(Q.DISCORD); out.discordId = pick(Q.DISCORD_ID); out.owner = pick(Q.OWNER); out.club = pick(Q.CLUB);
  out.clubId = pick(Q.CLUB_ID).replace(/[^\d]/g, ''); out.stars = pick(Q.STARS); out.partner = pick(Q.PARTNER);
  return out;
}
// What we already know about this Google account: this Sheet's Roster first, then the Hold the Hill sheet.
function knownPerson_(email, C) {
  const out = {};
  const take = (r) => { if (!r) return; ['Discord', 'DiscordID', 'Owner', 'Club', 'ClubID', 'Stars'].forEach((k) => { if (out[k] === undefined && norm_(r[k]) !== '') out[k] = norm_(r[k]); }); };
  try { take(readTable_(SHEETS.ROSTER, ROSTER_COLS).rows.find((r) => lc_(r.Email) === email)); } catch (e) { }
  if (norm_(C.HILL_SHEET_ID)) try {
    const hs = SpreadsheetApp.openById(norm_(C.HILL_SHEET_ID)), grab = (name) => { const sh = hs.getSheetByName(name); if (!sh) return []; const v = sh.getDataRange().getValues(), h = v[0].map(norm_); return v.slice(1).map((row) => { const o = {}; h.forEach((k, j) => { o[k] = row[j]; }); return o; }); };
    const p = grab('Players').find((r) => lc_(r.Email) === email);
    if (p) { take({ Discord: p.Discord, DiscordID: p.DiscordID, Owner: p.OwnerID, Club: p.Club, ClubID: p.ClubID });
      const st = grab('Stars').find((r) => norm_(r.ClubID) === norm_(p.ClubID)); if (st) take({ Stars: st.Stars }); }
  } catch (e) { log_('system', 'Hill sheet not readable', String(e.message || e)); }
  return out;
}
function remember_(rec) {
  const rt = readTable_(SHEETS.ROSTER, ROSTER_COLS), row = rt.rows.find((r) => lc_(r.Email) === rec.Email);
  const v = { Email: rec.Email, Discord: rec.Discord, DiscordID: rec.DiscordID, Owner: rec.Owner, Club: rec.Club, ClubID: rec.ClubID, Stars: rec.Stars, LastSeen: now_() };
  if (row) { Object.assign(row, v); writeRow_(rt, row); } else appendRow_(rt, v);
}
function register_(sub) {
  const C = cfg_(), t = Date.now();
  // Blank boxes are filled in from what we know about this Google account.
  if (sub.email) {
    const k = knownPerson_(sub.email, C), was = []; sub.knownId = norm_(k.DiscordID).replace(/[^\d]/g, '');
    if (!sub.discord && k.Discord) { sub.discord = k.Discord; was.push('Discord'); }
    if (!sub.discordId && k.DiscordID) { sub.discordId = k.DiscordID.replace(/[^\d]/g, ''); was.push('Discord ID'); }
    if (!sub.owner && k.Owner) { sub.owner = k.Owner; was.push('owner name'); }
    if (!sub.clubId && k.ClubID) { sub.clubId = k.ClubID.replace(/[^\d]/g, ''); if (!sub.club && k.Club) sub.club = k.Club; was.push('club'); }
    if (!sub.club && k.Club && sub.clubId === norm_(k.ClubID)) sub.club = k.Club;
    if (sub.stars === '' && k.Stars !== undefined && sub.clubId === norm_(k.ClubID)) sub.stars = k.Stars;
    sub.filled = was;
  }
  if (stateGet_()) fail_('Sign-ups are closed: the bracket has been drawn.');
  if (when_(C.SIGNUP_CLOSE, C) && t >= when_(C.SIGNUP_CLOSE, C)) fail_('Sign-ups closed ' + fmtT_(when_(C.SIGNUP_CLOSE, C), C) + '.');
  if (!sub.email) fail_('The form needs your Google sign-in (email) so you can update your entry.');
  if (!sub.discord || !sub.club || !sub.clubId) fail_('We need your ' + [!sub.discord && 'Discord username', !sub.club && 'club name', !sub.clubId && 'club ID'].filter(Boolean).join(', ') + '. We didn\'t have ' + (!sub.discord && !sub.club && !sub.clubId ? 'you' : 'that') + ' on record yet, so fill it in once and next time a blank form is enough.');
  // ⭐ SmallBall's own stars win over anything typed on the form (the typed number is only a fallback if SmallBall can't be read).
  if (sub.clubId) { const lv = sbStarLevel_(sub.clubId); if (lv != null) sub.stars = String(lv); }
  // "8", "8*", "8★", "8 stars" all mean 8.
  let stars = sub.stars === '' ? '' : (() => { const m = /\d+(?:\.\d+)?/.exec(String(sub.stars)); return m ? Number(m[0]) : NaN; })();
  if (stars !== '' && (isNaN(stars) || stars < 0 || stars > 10)) fail_('Club stars must be a number from 0 to 10 (just the number, like 8).');
  if (stars !== '' && !starFits_(C, stars)) fail_('Your club is ' + stars + '★ on SmallBall. This tournament is for ' + starsTxt_(C) + '.');
  // A mistyped Discord ID doesn't cost anyone their spot: we skip it (or use the one on record) and say so.
  if (sub.discordId && !/^\d{15,21}$/.test(sub.discordId)) {
    sub.discordId = sub.knownId && /^\d{15,21}$/.test(sub.knownId) ? sub.knownId : '';
    sub.idNote = '\n-# That Discord user ID didn\'t look right (it\'s the long number from *Copy User ID*), so ' + (sub.discordId ? 'we used the one on record.' : 'we skipped it. Send the form again with it to get @tagged when your match opens.');
  }
  if (isScr_(C)) ensureCol_(SHEETS.ENTRANTS, 'Partner');
  const et = entrants_(), active = et.rows.filter((r) => r.Status !== 'Withdrawn');
  // One owner (Google sign-in) can enter up to MAX_PER_OWNER clubs. With one, sending the form again swaps your
  // club; with more, it updates that club's entry or adds another club, up to the limit.
  const per = Math.max(1, Number(C.MAX_PER_OWNER) || 1);
  const ownRows = et.rows.filter((r) => lc_(r.Email) === sub.email);
  const mine = per > 1 ? ownRows.find((r) => norm_(r.ClubID) === sub.clubId) : ownRows[0];
  const ownActive = ownRows.filter((r) => r.Status !== 'Withdrawn');
  if (per > 1 && !mine && ownActive.length >= per) fail_('You already have ' + per + ' clubs in: ' + ownActive.map((r) => r.Club + ' (' + r.ClubID + ')').join(' and ') + '. That\'s the most per owner. To swap one, ask the commish.');
  if (!mine && lc_(C.PACE) === 'slowpitch') {   // 👥 v4.11: the same owner under another email or Discord ID counts too
    const me = { Email: sub.email, DiscordID: sub.discordId || '', ClubID: sub.clubId }, mk = ownKeys_(me);
    const theirs = active.filter((r) => norm_(r.ClubID) !== sub.clubId && ownKeys_(r).some((k) => mk.indexOf(k) >= 0));
    if (theirs.length >= per) fail_('You already have ' + theirs.length + ' club' + (theirs.length === 1 ? '' : 's') + ' in: ' + theirs.map((r) => r.Club + ' (' + r.ClubID + ')').join(' and ') + '. That\'s the most per owner (' + per + '). To swap one, /withdraw it first.');
  }
  const clash = active.find((r) => norm_(r.ClubID) === sub.clubId && r !== mine);
  if (clash) fail_('Club ID ' + sub.clubId + ' is already signed up (' + clash.Discord + ').');
  if (!mine && active.length >= Number(C.MAX_CLUBS || 32)) fail_('The bracket is full (' + C.MAX_CLUBS + ' clubs).');
  // Is it a real club? The public game list answers for most clubs; a brand-new club with no games yet is checked on
  // its SmallBall profile instead (new clubs are welcome: they land in the tournament their stars fit, like the Minor League).
  let rows = null; try { rows = clubGames_(sub.clubId); } catch (e) { rows = null; }
  if (rows && !rows.length) {
    const prof = clubProfile_(sub.clubId);
    if (prof === false) fail_('SmallBall has no club with ID ' + sub.clubId + '. Check the number on your club page.');
    if (prof && stars === '' && starLevelOf_(prof) != null) { const st0 = starLevelOf_(prof); if (!starFits_(C, st0)) fail_('Your club is ' + st0 + '★ on SmallBall. This tournament is for ' + starsTxt_(C) + '.'); stars = st0; }
  }
  const rec = { Email: sub.email, Discord: sub.discord, DiscordID: sub.discordId || '', Owner: sub.owner, Club: sub.club, ClubID: sub.clubId, Stars: stars, Status: 'In' };
  if (isScr_(C)) rec.Partner = norm_(sub.partner).slice(0, 60);
  try { remember_(rec); } catch (e) { }
  const fromRecord = (sub.filled && sub.filled.length ? ' *(filled in from your record: ' + sub.filled.join(', ') + ')*' : '') + (sub.idNote || '');
  if (mine) { Object.assign(mine, rec); writeRow_(et, mine); log_(sub.email, 'Updated', sub.club + ' (' + sub.clubId + ')'); post_('✏️ Updated entry: ' + tag_(mine) + ' · ' + clubTxt_(mine) + fromRecord); }
  else {
    rec.Joined = now_(); appendRow_(et, rec);
    const n = active.length + 1;
    log_(sub.email, 'Signed up', sub.club + ' (' + sub.clubId + ') #' + n);
    post_('🆕 New sign-up: ' + tag_(rec) + ' · ' + clubTxt_(rec) + '\n' + (isScr_(C) ? '**' + n + '** club' + (n === 1 ? '' : 's') + ' on the tee sheet for the **' + esc_(C.TOURNEY_NAME) + '**' + (rec.Partner && lc_(C.SCRAMBLE_PARTNERS) === 'picks' ? ' · 🤝 wants to play with **' + esc_(rec.Partner) + '**' : '') + '.' : '**' + n + ' of ' + Math.max(Number(C.PREVIEW_SIZE) || 16, pow2_(n)) + '** spots filled for the **' + esc_(C.TOURNEY_NAME) + '**.') + fromRecord +
      (minC_(C) > 2 && lc_(C.CARRIED) !== 'yes' ? '\n-# **' + n + ' of ' + minC_(C) + '** clubs. Sign-ups close the moment we hit ' + minC_(C) + '.' : when_(C.SIGNUP_CLOSE, C) ? '\n-# Sign-ups close ' + ts_(when_(C.SIGNUP_CLOSE, C)) + ' (' + tsR_(when_(C.SIGNUP_CLOSE, C)) + ').' : '') + linksLine_(C));
    // ⏳ MIN_CLUBS reached: close sign-ups right now (the bracket is drawn on the next minute's check), no waiting for the clock.
    if (minC_(C) > 2 && n >= minC_(C) && lc_(C.CARRIED) !== 'yes') {
      const ns = Date.now() + SIGNUP_LEAD_MIN * 60000;
      setCfg_('START', fmtCfg_(ns, C.TZ || 'America/Denver')); CFG_CACHE = null; wake_();
      post_('🎉 **' + esc_(C.TOURNEY_NAME) + ': that\'s ' + n + ' clubs!** Sign-ups are closed and the bracket is being drawn now. Round 1 opens ' + ts_(ns) + ' (' + tsR_(ns) + ').' + linksLine_(C));
      log_('system', 'Sign-ups closed early', n + ' of ' + minC_(C) + ' clubs');
    }
  }
  snapshot_();
}
const minC_ = (C) => Math.max(2, Number(C.MIN_CLUBS) || 2);
function rejectPost_(sub, msg) {
  const C = cfg_(), who = sub && sub.discordId && /^\d{15,21}$/.test(sub.discordId) ? '<@' + sub.discordId + '> ' : sub && sub.discord ? '**' + esc_(sub.discord) + '** ' : '';
  post_(who + '❌ Your sign-up didn\'t go through.', [{ color: 0xC8102E, title: '❌ Sign-up rejected', description: msg + (norm_(C.FORM_LINK) ? '\n\n🔁 Fix it and [send the form again](<' + norm_(C.FORM_LINK) + '>)' : '') }]);
}

// ===================== Discord bot: 🏆 Sign me up, /signup, /withdraw, /entry =====================
// Discord → Cloudflare Worker (checks Discord's signature, answers in under 3 s) → doPost here → we edit the
// private reply ourselves through the interaction token. The Worker and this script share BOT_SECRET.
// Who you are comes from Discord itself (your user ID), so nobody can sign up as someone else.
const BOT_API_ = 'https://discord.com/api/v10';
function botProps_() { return PropertiesService['getScriptProperties'](); }
function doPost(e) {
  let p = {}; try { p = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) { }
  const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const secret = norm_(botProps_().getProperty('BOT_SECRET'));
  if (!secret || norm_(p.secret) !== secret) return out({ ok: false, content: '🔒 Not allowed.' });
  if (p.via === 'twitch') return out(twitchRun_(p));
  if (p.via === 'pm') return out(pmNote_(p));   // ✉️ v3.84: a new owner message (from the bot's /pm/note, which the sbsn-live relay calls)
  if (p.via === 'web') return out(/^feedback:/i.test(norm_(p.city)) ? lgFeedback_(p) : /^cfb:/i.test(norm_(p.city)) ? cfbWeb_(p) : /^alerts:/i.test(norm_(p.city)) ? alWeb_(p) : /^clan:/i.test(norm_(p.city)) ? clanWeb_(p) : lgWeb_(p));   // 🛡️ Clan HQ email codes: city 'clan:' (v4.09)   // 📧 SBTC alerts page: city 'alerts:'   // 🏈 the CFB Playoff page uses the same route (city 'cfb:<school>')   // ⚾ the league page's sign-up (through the bot's /league/web)   // 📺 !join / !leave from SBSN's Twitch chat (On Air sends them)
  let content = '';
  try { content = botRun_(p); }
  catch (err) { content = err.userFacing ? '❌ ' + err.message : '❌ Something went wrong on our end. The commish has been flagged.'; if (!err.userFacing) try { log_('bot', 'Bot error', String(err.stack || err)); } catch (x) { } }
  let clubs = null; try { const uid = norm_(p.user && p.user.id).replace(/[^\d]/g, ''); if (uid) clubs = myClubs_(uid).map((r) => ({ id: norm_(r.ClubID), name: norm_(r.Club), stars: norm_(r.Stars) })); } catch (x) { }
  const reply = !!(p.app_id && p.token) && !p.no_reply;
  if (reply) botReply_(p.app_id, p.token, content);
  return out({ ok: true, content: content, clubs: clubs, replied: reply });
}
function botReply_(appId, token, content) {
  try {
    UrlFetchApp.fetch(BOT_API_ + '/webhooks/' + appId + '/' + token + '/messages/@original', { method: 'patch', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ content: String(content).slice(0, 1990), components: [], allowed_mentions: { parse: [] } }) });
  } catch (e) { }
}
function botRun_(p) {
  const u = p.user || {}, uid = norm_(u.id).replace(/[^\d]/g, '');
  if (!/^\d{15,21}$/.test(uid)) fail_('Discord didn\'t tell us who you are. Try again.');
  const me = { uid: uid, name: norm_(u.username || u.global_name) };
  if (p.action === 'signup') return botSignup_(p, me);
  if (p.action === 'withdraw') return botWithdraw_(p, me);
  if (p.action === 'autosignup') return botAuto_(p, me);   // 🔁 v3.70
  if (p.action === 'entry') return botEntry_(me);
  if (p.action === 'join') return botJoin_(p, me);
  if (p.action === 'myclubs') return botMyClubs_(p, me);
  if (p.action === 'account') return botAccount_(me);
  if (p.action === 'name') return botName_(p, me);
  if (p.action === 'fan') return botFan_(p, me);
  if (p.action === 'squad') return botSquad_(p, me);
  if (p.action === 'league') return botLeague_(p, me);
  fail_('Unknown command.');
}
// The tournament: the one whose channel this is, else the one named, else the only one taking sign-ups.
function botSlot_(p, me, mode) {
  BOT_NOTE_ = '';
  const all = slots_(), open = (sl) => withSlot_(sl, () => { const C = cfg_(), cl = when_(C.SIGNUP_CLOSE, C); return !stateGet_() && !(cl && Date.now() >= cl); });
  const cid = norm_(p.channel_id), want = lc_(p.tournament);
  // A named tournament wins (a club ID typed into that box doesn't count as a name).
  if (want && !/^\d{3,9}$/.test(want)) { if (p.via === 'twitch') { const hs = all.filter(open).filter((sl) => withSlot_(sl, () => lc_(cfg_().TOURNEY_NAME).indexOf(want) >= 0)); if (hs.length === 1) return hs[0]; if (hs.length > 1) return botPick_(hs, p, me, mode); }
    const hit = all.find((sl) => withSlot_(sl, () => lc_(cfg_().TOURNEY_NAME).indexOf(want) >= 0)); if (hit !== undefined) return hit; }
  // 📺 From Twitch chat: the tournament SBSN has on the air, if it's taking sign-ups.
  const onair = lc_(p.onair);
  if (onair && onair.length >= 3) { const hit = all.filter(open).filter((sl) => withSlot_(sl, () => { const n = lc_(cfg_().TOURNEY_NAME); return n && (n.indexOf(onair) >= 0 || onair.indexOf(n) >= 0); })); if (hit.length === 1) return hit[0]; if (hit.length > 1) return botPick_(hit, p, me, mode); }
  if (cid) {
    const hits = all.filter((sl) => withSlot_(sl, () => botChannel_(cfg_()) === cid));
    if (hits.length === 1) return hits[0];
    if (hits.length > 1) return botPick_(hits, p, me, mode);
  }
  const op = all.filter(open);
  if (op.length === 1) return op[0];
  if (p.via === 'twitch') { const on = op.map((sl) => withSlot_(sl, () => norm_(cfg_().TOURNEY_NAME))); fail_(on.length ? on.length + ' tournaments are open: ' + on.join(', ') + '. Add a word from its name, like !join 12345 ' + (lc_(on[0]).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !/^(the|sunday|monday|friday|night|weekly|tournament|league|season)$/.test(w)).sort((a, b) => b.length - a.length)[0] || '') : 'No tournament is taking sign-ups right now.'); }
  const names = all.map((sl) => withSlot_(sl, () => norm_(cfg_().TOURNEY_NAME)));
  fail_(op.length ? 'More than one tournament is taking sign-ups. Use this in that tournament\'s channel, or add `tournament:` (' + names.join(', ') + ').' : 'No tournament is taking sign-ups right now.');
}
// Several tournaments share one channel (Slow Pitch + Slow Pitch Minors): pick by the club's stars,
// or (withdraw) by where you're entered. Fits both → the tighter one (the Minors), with a note about the other.
var BOT_NOTE_ = '';
function botPick_(hits, p, me, mode) {
  const info = hits.map((sl) => withSlot_(sl, () => {
    const C = cfg_(), cl = when_(C.SIGNUP_CLOSE, C);
    return { sl: sl, name: norm_(C.TOURNEY_NAME), lo: Number(C.MIN_STARS || 0), hi: C.MAX_STARS === '' ? 10 : Number(C.MAX_STARS),
      open: !stateGet_() && !(cl && Date.now() >= cl), mine: me ? botMine_(botKey_(me.uid, C), me.uid) : [] };
  }));
  const id = norm_(p.club_id).replace(/[^\d]/g, '') || (/^\d{3,9}$/.test(norm_(p.tournament)) ? norm_(p.tournament) : '');
  const tag = (x) => '`/' + (mode === 'withdraw' ? 'withdraw' : 'signup') + ' tournament:' + x.name + '`';
  if (mode === 'withdraw') {
    const m = info.filter((x) => x.mine.length && (!id || x.mine.some((r) => norm_(r.ClubID) === id)));
    if (m.length === 1) return m[0].sl;
    if (!m.length) fail_('You don\'t have a club in ' + info.map((x) => '**' + esc_(x.name) + '**').join(' or ') + '.');
    fail_('You\'re in ' + m.map((x) => '**' + esc_(x.name) + '**').join(' and ') + '. Say which: ' + m.map(tag).join(' or '));
  }
  let pool = info.filter((x) => x.open); if (!pool.length) pool = info;
  if (pool.length === 1) return pool[0].sl;
  const saved = me ? myClubs_(me.uid) : [], club = id || (saved.length === 1 ? norm_(saved[0].ClubID) : '');
  const sv = saved.find((r) => norm_(r.ClubID) === club), typed = norm_(p.stars) !== '' ? norm_(p.stars) : sv ? norm_(sv.Stars) : '';
  let stars = NaN;
  if (club) { const n = clubStarsNow_({ ClubID: club, Stars: typed }); if (n > 0 || typed !== '') stars = n; }
  else if (typed !== '') stars = Number((/\d+(?:\.\d+)?/.exec(typed) || [NaN])[0]);
  const span = (x) => x.hi - x.lo, rng = (x) => x.lo <= 0 && x.hi >= 10 ? 'any club' : x.lo + '–' + x.hi + '★';
  if (isNaN(stars)) return pool.slice().sort((a, b) => span(b) - span(a))[0].sl;   // unknown stars: the open-to-all one; sign-up checks the rest
  const fits = pool.filter((x) => Math.floor(stars) >= x.lo && Math.floor(stars) <= x.hi);
  if (!fits.length) fail_('Your club is ' + stars + '★. This channel runs ' + pool.map((x) => '**' + esc_(x.name) + '** (' + rng(x) + ')').join(' and ') + '.');
  const fresh = fits.filter((x) => !x.mine.some((r) => !club || norm_(r.ClubID) === club));
  const pick = (fresh.length ? fresh : fits).slice().sort((a, b) => span(a) - span(b))[0];
  const other = fits.filter((x) => x !== pick);
  if (other.length) BOT_NOTE_ = '\n-# Your club also fits the ' + other.map((x) => '**' + esc_(x.name) + '**').join(' and ') + '. Want in there too? ' + other.map(tag).join(' or ');
  return pick.sl;
}
// Bump when the page data (snapshot) gains something, so a pasted script republishes every page by itself.
const PAGE_DATA_VER_ = '3.20';   // 3.20: republish pages with Eastern times
// (was 3.10)   // 3.03: republish pages for the 🎰 Odds toggle   // 2.98: bumped so every tournament wakes (the finished Minor League's restart)
// A tournament's channel = the channel its webhook posts to (asked once, remembered for 6 hours).
function botChannel_(C) {
  const url = webhook_(C); if (!url) return '';
  const key = 'chan_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, url)).slice(0, 20), cache = CacheService.getScriptCache();
  const got = cache.get(key); if (got !== null) return got;
  let cid = ''; try { const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true }); if (r.getResponseCode() === 200) cid = norm_(JSON.parse(r.getContentText()).channel_id); } catch (e) { }
  cache.put(key, cid, 21600); return cid;
}
// Your owner key: the Google account already tied to your Discord ID (Roster, then the Hill), else discord:<id>.
function botKey_(uid, C) {
  if (/^\d{1,12}$/.test(uid)) return 'twitch:' + uid;   // 📺 a Twitch account (Discord IDs are 15+ digits)
  try { const r = readTable_(SHEETS.ROSTER, ROSTER_COLS).rows.find((x) => norm_(x.DiscordID).replace(/[^\d]/g, '') === uid && norm_(x.Email)); if (r) return lc_(r.Email); } catch (e) { }
  if (norm_(C.HILL_SHEET_ID)) try {
    const sh = SpreadsheetApp.openById(norm_(C.HILL_SHEET_ID)).getSheetByName('Players');
    if (sh) { const v = sh.getDataRange().getValues(), h = v[0].map(norm_), ie = h.indexOf('Email'), id = h.indexOf('DiscordID');
      if (ie >= 0 && id >= 0) { const row = v.slice(1).find((x) => norm_(x[id]).replace(/[^\d]/g, '') === uid && norm_(x[ie])); if (row) return lc_(row[ie]); } }
  } catch (e) { }
  return 'discord:' + uid;
}
// 📺 Twitch chat sign-ups: On Air (holding this script's link code) sends { via: 'twitch', action: 'signup' | 'withdraw',
// twitch: { id, login, name }, club_id, tournament, onair }. A Twitch account is keyed twitch:<id>, its usual club is
// remembered in the Clubs tab like a Discord one (Twitch IDs are short, so they never clash with Discord IDs), and the
// answer comes back as plain text for the stream.
function twitchRun_(p) {
  const tw = p.twitch || {}, id = norm_(tw.id).replace(/[^\d]/g, '');
  const plain = (t) => String(t || '').replace(/<t:(\d+):\w>/g, (m, n) => fmtT_(Number(n) * 1000, cfg_())).replace(/\n-# [^\n]*/g, '').replace(/\*\*|`|__/g, '')
    .replace(/Press the 🏆 Sign me up button( and pick one)?/g, 'Type !join').replace(/\/signup club_id:/g, '!join ').replace(/\/withdraw club_id:/g, '!leave ').replace(/\/withdraw/g, '!leave').replace(/\/signup/g, '!join').replace(/\s*\n+\s*/g, ' · ').trim().slice(0, 420);
  try {
    if (!/^\d{1,12}$/.test(id)) fail_('Twitch didn\'t say who you are.');
    const me = { uid: id, name: norm_(tw.name || tw.login).slice(0, 40) + ' (Twitch)' }, q = Object.assign({}, p, { user: null, channel_id: '' });
    q.club_id = norm_(p.club_id).replace(/[^\d]/g, ''); q.tournament = norm_(p.tournament).slice(0, 40);
    if (p.action === 'signup') {
      if (!q.club_id) { const saved = myClubs_(id);
        if (!saved.length) fail_('Add your club ID (the number on your SmallBall club page), like !join 12345');
        if (saved.length > 1) fail_('Which club? ' + saved.map((r) => '!join ' + norm_(r.ClubID) + ' (' + norm_(r.Club) + ')').join(' or ')); }
      return { ok: true, content: plain(botSignup_(q, me)) };
    }
    if (p.action === 'withdraw') return { ok: true, content: plain(botWithdraw_(q, me)) };
    fail_('Unknown command.');
  } catch (err) {
    if (!err.userFacing) try { log_('twitch', 'Twitch sign-up error', String(err.stack || err)); } catch (e) { }
    return { ok: false, content: plain(err.userFacing ? '❌ ' + err.message : '❌ Something went wrong on our end.') };
  }
}
// 📺 Menu: the link code On Air needs for !join (this script's address + its shared secret). Paste it in the Producer Desk.
function adminTwitchLinkCode() {
  withUi_(() => {
    const pr = botProps_(); let s = pr.getProperty('BOT_SECRET');
    if (!s) { s = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); pr.setProperty('BOT_SECRET', s); }
    const url = ScriptApp.getService().getUrl(); if (!url) return 'Deploy this script as a web app first.';
    return '📺 Twitch sign-up link code (keep it private):\n\n' + url + '#' + s + '\n\nPaste it in the Producer Desk → Dinger Desk → 🔗 Hill links → 🏆 Twitch sign-ups.';
  });
}
// A club's name from its public game list (so a club ID alone is enough).
function botClubName_(clubId) {
  try { const g = clubGames_(clubId)[0]; if (g) return norm_(String(g.away_team_id) === String(clubId) ? g.away_name : g.home_name); } catch (e) { }
  return '';
}
function botSignup_(p, me) {
  const slot = botSlot_(p, me, 'signup'), note = BOT_NOTE_;
  return withSlot_(slot, () => {
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      const C = cfg_(), key = botKey_(me.uid, C);
      // A club ID typed into the wrong box (club name / tournament) still counts as the club ID.
      ['club_name', 'tournament'].forEach((k) => { if (!norm_(p.club_id) && /^\d{3,9}$/.test(norm_(p[k]))) { p.club_id = norm_(p[k]); p[k] = ''; } });
      const sub = { email: key, discord: me.name, discordId: /^\d{15,21}$/.test(me.uid) ? me.uid : '', owner: '', club: norm_(p.club_name).slice(0, 60), clubId: norm_(p.club_id).replace(/[^\d]/g, ''), stars: norm_(p.stars), partner: norm_(p.partner) };
      const saved = myClubs_(me.uid);
      if (!sub.clubId && saved.length === 1) sub.clubId = norm_(saved[0].ClubID);
      if (!sub.clubId && saved.length > 1) fail_('Which club? ' + saved.map((r) => esc_(r.Club) + ' `' + norm_(r.ClubID) + '`').join(' · ') + '\nPress the `🏆 Sign me up` button and pick one, or `/signup club_id:` and pick from the list.');
      const sv = saved.find((r) => norm_(r.ClubID) === sub.clubId);
      if (sv) { if (!sub.club) sub.club = norm_(sv.Club); if (sub.stars === '' && norm_(sv.Stars) !== '') sub.stars = norm_(sv.Stars); }
      if (!sub.clubId && !knownPerson_(key, C).ClubID) fail_('We don\'t have a club on record for you yet. Press the `🏆 Sign me up` button and type your club ID (the number on your SmallBall club page), or use `/signup club_id:12345`.');
      if (sub.clubId && !sub.club) { const k = knownPerson_(key, C); if (norm_(k.ClubID) !== sub.clubId) sub.club = botClubName_(sub.clubId); }
      try { register_(sub); }
      catch (err) { log_(key, 'Rejected (Discord)', String(err.message || err)); throw err; }
      const mine = entrants_().rows.find((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID) === norm_(sub.clubId));
      try { if (mine) saveClub_(me, norm_(mine.ClubID), norm_(mine.Club), norm_(mine.Stars)); } catch (e) { }
      const n = entrants_().rows.filter((r) => r.Status !== 'Withdrawn').length;
      const usual = !norm_(p.club_id) ? '\n-# No club ID given, so we used your usual club. Different club? `/signup club_id:12345`' : '';
      return '✅ You\'re in the **' + esc_(C.TOURNEY_NAME) + '**: **' + esc_(mine ? mine.Club : sub.club) + '** (' + norm_(sub.clubId) + ')' + (norm_(mine && mine.Stars) !== '' ? ' · ' + mine.Stars + '★' : '') + ' · ' + n + ' club' + (n === 1 ? '' : 's') + ' signed up.' +
        (when_(C.SIGNUP_CLOSE, C) ? '\nSign-ups close ' + ts_(when_(C.SIGNUP_CLOSE, C)) + '.' : '') + usual + note + '\n-# Changed your mind? `/withdraw` · Wrong club? Sign up again with the right club ID.' + (lc_(C.REPEAT_SEASON) === 'yes' && !autoOn_()[norm_(sub.clubId)] ? ' · Want in every season? `/autosignup`' : '');
    } finally { lock.releaseLock(); }
  });
}
function botMine_(key, uid) {
  return entrants_().rows.filter((r) => r.Status !== 'Withdrawn' && (lc_(r.Email) === key || norm_(r.DiscordID).replace(/[^\d]/g, '') === uid));
}
function botWithdraw_(p, me) {
  const slot = botSlot_(p, me, 'withdraw');
  return withSlot_(slot, () => {
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      const C = cfg_(), key = botKey_(me.uid, C), want = norm_(p.club_id).replace(/[^\d]/g, '');
      let mine = botMine_(key, me.uid);
      if (!mine.length) fail_('You don\'t have a club in the **' + esc_(C.TOURNEY_NAME) + '**.');
      if (stateGet_()) fail_('The bracket has been drawn, so withdrawing goes through the commish now.');
      if (want) mine = mine.filter((r) => norm_(r.ClubID) === want);
      if (!mine.length) fail_('That club isn\'t one of your entries.');
      if (mine.length > 1) fail_('You have ' + mine.length + ' clubs in. Say which: ' + mine.map((r) => '`/withdraw club_id:' + norm_(r.ClubID) + '` (' + esc_(r.Club) + ')').join(' or '));
      const et = entrants_(), row = et.rows.find((r) => r._row === mine[0]._row);
      row.Status = 'Withdrawn'; writeRow_(et, row);
      log_(key, 'Withdrew (Discord)', row.Club + ' (' + row.ClubID + ')');
      post_('👋 Withdrew: **' + esc_(dn_(row)) + '** · ' + clubTxt_(row));
      snapshot_();
      return '👋 Done. **' + esc_(row.Club) + '** is out of the **' + esc_(C.TOURNEY_NAME) + '**. Press the `🏆 Sign me up` button any time before sign-ups close to get back in.';
    } finally { lock.releaseLock(); }
  });
}
function botEntry_(me) {
  const lines = [];
  slots_().forEach((sl) => withSlot_(sl, () => {
    const C = cfg_(), key = botKey_(me.uid, C);
    botMine_(key, me.uid).forEach((r) => lines.push('• **' + esc_(C.TOURNEY_NAME) + '**: ' + esc_(r.Club) + ' (' + norm_(r.ClubID) + ')' + (norm_(r.Stars) !== '' ? ' · ' + r.Stars + '★' : '')));
  }));
  let nx = []; try { nx = botNext_(me); } catch (e) { }
  return lines.length ? '🎟️ Your entries:\n' + lines.join('\n') + (nx.length ? '\n\n' + nx.join('\n\n') : '') : 'You\'re not signed up for anything yet. Press the `🏆 Sign me up` button in a tournament channel.';
}
// ⏭️ /entry also answers "who do I play next?": for every drawn tournament you're in, your open match (and, in a
// Scramble, the games your club plays with Start-it links), or what you're waiting on, or how you finished.
function botNext_(me) {
  const out = [];
  slots_().forEach((sl) => withSlot_(sl, () => {
    const T = stateGet_(); if (!T || !T.matches) return;
    const C = cfg_(), key = botKey_(me.uid, C), E = entrantMap_(), scr = isScr_(C);
    botMine_(key, me.uid).forEach((r) => {
      const club = Number(r.ClubID);
      let side = club; if (scr && T.teams) { const k = Object.keys(T.teams).find((x) => T.teams[x].clubs.indexOf(club) >= 0); if (!k) { if (T.alt === club) out.push('⏭️ **' + esc_(C.TOURNEY_NAME) + '**: ' + esc_(r.Club) + ' is the alternate this time.'); return; } side = Number(k); }
      const mine = T.matches.filter((m) => !m.void && !m.bye && (sideClub_(T, m.a) === side || sideClub_(T, m.b) === side));
      const head = '⏭️ **' + esc_(C.TOURNEY_NAME) + '** · ' + esc_(r.Club) + (scr ? ' (Team ' + esc_(teamName_(E, teamOf_(T, side))) + ')' : '') + '\n';
      const live = mine.filter((m) => !m.winner).sort((a, b) => a.round - b.round)[0];
      const lostTo = mine.filter((m) => m.winner && m.loser === side && m.bracket !== 'C');
      if (!live) {
        const champ = T.matches.find((m) => m.id === T.final && m.winner === side);
        out.push(head + (champ ? '🏆 Champions! Nothing left to play.' : lostTo.length ? 'You\'re out. Thanks for playing! Follow the rest on the bracket page (`/bracket`).' : 'Nothing to play right now. Watch the channel for your next round.'));
        return;
      }
      const opp = sideClub_(T, live.a) === side ? sideClub_(T, live.b) : sideClub_(T, live.a);
      if (!(opp > 0)) {
        const from = (sideClub_(T, live.a) === side ? live.b : live.a) || {}, src = T.matches.find((x) => x.id === from.from);
        out.push(head + '**' + esc_(live.label) + '**: waiting on your opponent' + (src ? ', the ' + (from.take === 'L' ? 'loser' : 'winner') + ' of ' + esc_(src.label) : '') + '. You\'ll get a post in the channel when it opens.');
        return;
      }
      const due = live.deadline ? ' · play by ' + ts_(live.deadline) + ' (' + tsR_(live.deadline) + ')' : live.openAt ? '' : ' · opens soon (watch the channel)';
      const link = (a, b) => '👉 [Start it](<https://play.smallball.com/?sbx_as=' + a + '#/team/' + b + '>)';
      if (scr) {
        const A = teamOf_(T, sideClub_(T, live.a)), B = teamOf_(T, sideClub_(T, live.b));
        const games = live.games || SCR_GAMES_.map((g) => { const ca = A.clubs[g.a], cb = B.clubs[g.b]; return { nine: g.nine, a: ca, b: cb, tee: g.tee === 'A' ? ca : cb }; });
        const my = games.filter((g) => g.a === club || g.b === club).map((g) => { const other = g.a === club ? g.b : g.a, done = !!g.gid;
          return '> • ' + g.nine + ' nine vs ' + esc_(ownId_(E, other)) + (done ? ' · ✅ played' : g.tee === club ? ' · **you tee off** ' + link(club, other) : ' · they start this one'); });
        out.push(head + '**' + esc_(live.label) + '** vs Team ' + esc_(teamName_(E, teamOf_(T, opp))) + due + '\n' + my.join('\n'));
      } else if (isSlow_(C, T)) {   // 🐢 both clubs start a game: show both
        const L = live.legs || {}, meA = sideClub_(T, live.a) === side, mine = meA ? L.A : L.B, theirs = meA ? L.B : L.A;
        out.push(head + '**' + esc_(live.label) + '** vs ' + esc_(ownId_(E, opp)) + due + '\n> 🐢 Each club starts ONE game. Total runs over both wins.' +
          '\n> • **Your game:** ' + (mine ? '✅ played' : '⏳ not yet · ' + link(club, opp)) + '\n> • **Their game:** ' + (theirs ? '✅ played' : '⏳ not yet (they start it)'));
      } else out.push(head + '**' + esc_(live.label) + '** vs ' + esc_(ownId_(E, opp)) + due + '\n> ' + link(club, opp));
    });
  }));
  return out;
}
// 🎟️ My clubs: every club a player might bring, saved once to their Discord ID (the Clubs tab, shared by every
// tournament). /signup and the 🏆 button then offer them as a pick list.
const CLUB_COLS_ = ['DiscordID', 'Discord', 'ClubID', 'Club', 'Stars', 'Added'];
// ⭐ v4.38 (Slip, Dec 21: "my stars are out of date in list too"): saved clubs show SmallBall's stars now (sbStarLevel_: SmallBall, else
// the Season snapshot), not the number saved at /join; a changed number is written back to the Clubs tab.
function myClubs_(uid) {
  const t = readTable_('Clubs', CLUB_COLS_), mine = t.rows.filter((r) => norm_(r.DiscordID).replace(/[^\d]/g, '') === uid && norm_(r.ClubID));
  mine.forEach((r) => { try { const v = sbStarLevel_(r.ClubID); if (v != null && String(v) !== String(r.Stars)) { r.Stars = v; writeRow_(t, r); } } catch (e) { } });
  return mine;
}
function saveClub_(me, id, name, stars) {
  const t = readTable_('Clubs', CLUB_COLS_), row = t.rows.find((r) => norm_(r.DiscordID).replace(/[^\d]/g, '') === me.uid && norm_(r.ClubID) === id);
  const v = { DiscordID: me.uid, Discord: me.name, ClubID: id, Club: name, Stars: stars === '' || stars == null ? (row ? row.Stars : '') : stars };
  if (row) { Object.assign(row, v); writeRow_(t, row); } else { v.Added = now_(); appendRow_(t, v); }
  try { t.sh.getRange('A:A').setNumberFormat('@'); } catch (e) { }
}
// "8897 3247:9, 1064-4★" → [{id, stars}]
function botParseClubs_(txt) {
  const out = []; String(txt || '').split(/[\s,;]+/).forEach((tok) => {
    const m = /^(\d{2,9})(?:[:\-\/](\d{1,2}(?:\.\d)?)\s*[★*]?)?$/.exec(tok.replace(/[★*]$/, '')); if (!m) return;
    if (!out.some((x) => x.id === m[1])) out.push({ id: m[1], stars: m[2] !== undefined && Number(m[2]) <= 10 ? Number(m[2]) : '' });
  });
  return out;
}
function botJoin_(p, me) {
  const list = botParseClubs_([p.clubs, p.club_id].filter(Boolean).join(' '));
  if (!list.length) fail_('Give your club IDs (the number on each SmallBall club page), separated by spaces. Like `8897 3247`.');
  if (list.length > 12) fail_('That\'s a lot of clubs! 12 at most.');
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  const ok = [], bad = [];
  try {
    list.forEach((c) => {
      let rows = null; try { rows = clubGames_(c.id); } catch (e) { rows = null; }
      let prof = null; if (rows && !rows.length) { prof = clubProfile_(c.id); if (prof === false) { bad.push(c.id); return; } }   // a brand-new club (no games yet) is fine if SmallBall has it
      const g = rows && rows[0], name = g ? norm_(String(g.away_team_id) === c.id ? g.away_name : g.home_name) : prof ? norm_(prof.name || prof.team_name || (prof.team && prof.team.name) || '') : '';
      const have = myClubs_(me.uid).find((r) => norm_(r.ClubID) === c.id);
      saveClub_(me, c.id, name || (have ? norm_(have.Club) : 'Club ' + c.id), c.stars);
      ok.push(c.id);
    });
    // Your first club becomes your usual one for tournaments (only if you don't have one yet).
    const C = withSlot_(adminSlot_(), cfg_), key = botKey_(me.uid, C);
    if (ok.length && !knownPerson_(key, C).ClubID) { const r = myClubs_(me.uid).find((x) => norm_(x.ClubID) === ok[0]); try { remember_({ Email: key, Discord: me.name, DiscordID: me.uid, Owner: '', Club: r.Club, ClubID: r.ClubID, Stars: r.Stars }); } catch (e) { } }
    log_('discord:' + me.uid, 'My clubs', 'added ' + ok.join(' ') + (bad.length ? ' · no games: ' + bad.join(' ') : ''));
  } finally { lock.releaseLock(); }
  const mine = myClubs_(me.uid);
  return '🎟️ **Your clubs** (' + mine.length + '):\n' + mine.map((r) => '• ' + esc_(r.Club) + ' `' + norm_(r.ClubID) + '`' + (norm_(r.Stars) !== '' ? ' · ' + r.Stars + '★' : '')).join('\n') +
    (bad.length ? '\n⚠️ SmallBall shows no games for ' + bad.join(', ') + ', so those weren\'t saved. Check the number on the club page.' : '') +
    '\n\nTournaments: press the `🏆 Sign me up` button in a tournament channel and pick a club.';
}
function botMyClubs_(p, me) {
  const rm = norm_(p.remove).replace(/[^\d]/g, '');
  if (rm) {
    const t = readTable_('Clubs', CLUB_COLS_), row = t.rows.find((r) => norm_(r.DiscordID).replace(/[^\d]/g, '') === me.uid && norm_(r.ClubID) === rm);
    if (!row) fail_('Club ' + rm + ' isn\'t on your list.');
    t.sh.deleteRow(row._row);
  }
  const mine = myClubs_(me.uid);
  return (rm ? '🗑️ Removed ' + rm + '.\n' : '') + (mine.length ? '🎟️ **Your clubs:**\n' + mine.map((r) => '• ' + esc_(r.Club) + ' `' + norm_(r.ClubID) + '`' + (norm_(r.Stars) !== '' ? ' · ' + r.Stars + '★' : '')).join('\n') + '\n-# Add more: `/join clubs:12345 67890`' : 'No clubs saved yet. `/join clubs:12345 67890` (all your club IDs).');
}
// 🪪 My SBTC Account: your clubs and your tournament entries (the Worker adds the Hill part).
function botAccount_(me) {
  const clubs = myClubs_(me.uid), ent = [];
  slots_().forEach((sl) => withSlot_(sl, () => {
    const C = cfg_(), key = botKey_(me.uid, C), cl = when_(C.SIGNUP_CLOSE, C), open = !stateGet_() && !(cl && Date.now() >= cl);
    botMine_(key, me.uid).forEach((r) => ent.push('• **' + esc_(C.TOURNEY_NAME) + '**: ' + esc_(r.Club) + ' `' + norm_(r.ClubID) + '`' + (open && cl ? ' · sign-ups close ' + ts_(cl) : !open ? ' · 🎲 bracket drawn' : '')));
  }));
  const sbtcName = sbtcNames_()[me.uid] || (clubs[0] ? sbOwner_(clubs[0].ClubID) : '') || me.name;
  return '🏷️ **Name:** ' + esc_(sbtcName) + ' · change it with `/name`\n' + '🎟️ **Clubs:** ' + (clubs.length ? clubs.map((r) => esc_(r.Club) + ' `' + norm_(r.ClubID) + '`' + (norm_(r.Stars) !== '' ? ' ' + r.Stars + '★' : '')).join(' · ') : '*none saved yet: press the `➕ Add club` button*') +
    '\n🏆 **Tournaments:** ' + (ent.length ? '\n' + ent.join('\n') : '*not signed up for anything right now*');
}
// 🤖 Menu: post the 🎟️ Join SmallBall panel (one tap to save your clubs and step onto the Hill) in any channel.
function adminBotPostJoin() {
  withUi_((ui) => {
    const r = ui.prompt('🪪 Post the My SBTC Account panel', 'Channel ID to post it in (Discord → right-click the channel → Copy Channel ID):', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const cid = norm_(r.getResponseText()).replace(/[^\d]/g, ''); if (!/^\d{15,21}$/.test(cid)) return 'That isn\'t a channel ID (a long number).';
    const body = { content: '', allowed_mentions: { parse: [] },
      embeds: [{ color: 0x2ECC71, title: '🪪 My SBTC Account', description: '**SmallBall Tournament Central**: tournaments, ⛰️ Hold the Hill, the 🌱 Farm and the sportsbook, all on one account. Use the buttons below this message; only you see your account.\n\n`🪪 My Account` shows your clubs, Hill spot, Club Bucks, items and tournament entries, with buttons to add or remove clubs, join the Hill and manage entries.\n`🎟️ New here? Join` saves your club IDs once (and puts a club on the Hill if you want).\n`❓ How it works` walks you through everything.\n\n-# Then: the `🏆 Sign me up` button in a tournament channel · the Hill panel\'s buttons, or `/charge` `/bet` `/item`.' }],
      components: [{ type: 1, components: [
        { type: 2, style: 1, label: 'My Account', emoji: { name: '🪪' }, custom_id: 'acct' },
        { type: 2, style: 3, label: 'New here? Join', emoji: { name: '🎟️' }, custom_id: 'tjoin' },
        { type: 2, style: 2, label: 'How it works', emoji: { name: '❓' }, custom_id: 'help' }] }] };
    const worker = norm_(botProps_().getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
    const res = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/send', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ secret: norm_(botProps_().getProperty('BOT_SECRET')), channel_id: cid, body: body }) });
    return res.getResponseCode() === 200 ? '🪪 Account panel posted.' : 'Discord said ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 300) + '\n\n(Missing Permissions = give Spidey Bot View Channel + Send Messages + Embed Links in that channel.)';
  });
}
// 🤖 Menu: save the bot token + make the shared secret (shown once, for the Cloudflare Worker).
function adminBotKeys() {
  withUi_((ui) => {
    const pr = botProps_();
    const t = ui.prompt('🤖 Discord bot token', 'Paste the bot token from the Discord Developer Portal → your app → Bot → Reset Token.\n(Kept in this script\'s private settings. Leave blank to keep the saved one.)', ui.ButtonSet.OK_CANCEL);
    if (t.getSelectedButton() !== ui.Button.OK) return '';
    if (norm_(t.getResponseText())) pr.setProperty('BOT_TOKEN', norm_(t.getResponseText()));
    let s = pr.getProperty('BOT_SECRET');
    if (!s) { s = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); pr.setProperty('BOT_SECRET', s); }
    return '🤖 Saved.\n\nShared secret for the Cloudflare Worker (SHARED_SECRET):\n\n' + s + '\n\nThe Hill script uses the same one.';
  });
}
// 🤖 Menu: post the 🏆 Sign me up button in this tournament's channel (as the bot).
function adminBotPostButton() {
  withUi_(() => {
    const C = cfg_(), tok = norm_(botProps_().getProperty('BOT_TOKEN'));
    if (!tok && !botProps_().getProperty('BOT_SECRET')) return 'Run 🤖 Discord bot keys first.';
    const cid = botChannel_(C); if (!cid) return 'Couldn\'t find this tournament\'s channel from its webhook.';
    const cl = when_(C.SIGNUP_CLOSE, C);
    const body = { content: '', allowed_mentions: { parse: [] },
      embeds: [{ color: 0xF5B301, title: '🏆 ' + norm_(C.TOURNEY_NAME) + ': sign-ups are open', description: 'Press the `🏆 Sign me up` button and pick your club. New here? It asks for your club ID once and remembers it.\n\nOnly you see the reply. `/withdraw` takes you back out.' + (cl ? '\n\n⏰ Sign-ups close ' + ts_(cl) + ' (' + tsR_(cl) + ').' : '') }],
      components: [{ type: 1, components: [
        { type: 2, style: 3, label: 'Sign me up', emoji: { name: '🏆' }, custom_id: 'tsignup' },
        { type: 2, style: 2, label: 'My entry', emoji: { name: '🎟️' }, custom_id: 'tentry' },
        { type: 2, style: 4, label: 'Withdraw', custom_id: 'twithdraw' }] }] };
    // Discord turns away bot calls from Google's servers, so the Worker sends it (it holds the bot token).
    const worker = norm_(botProps_().getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
    const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/send', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ secret: norm_(botProps_().getProperty('BOT_SECRET')), channel_id: cid, body: body }) });
    if (r.getResponseCode() !== 200) return 'Discord said ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300) + '\n\n(Is the bot in the server, with Send Messages in that channel?)';
    return '🏆 Sign-up button posted in the ' + norm_(C.TOURNEY_NAME) + ' channel.';
  });
}
// 🤖 Menu: add / refresh the slash commands (no secret to copy: the script sends its own).
function adminBotRegister() {
  withUi_(() => {
    const secret = norm_(botProps_().getProperty('BOT_SECRET')); if (!secret) return 'Run 🤖 Discord bot keys first.';
    const worker = norm_(botProps_().getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
    const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/register?key=' + encodeURIComponent(secret), { muteHttpExceptions: true });
    return r.getResponseCode() === 200 ? r.getContentText() : 'Didn\'t work (' + r.getResponseCode() + '): ' + r.getContentText().slice(0, 300) + (r.getResponseCode() === 403 ? '\n\nThe secret here doesn\'t match SHARED_SECRET in Cloudflare.' : '');
  });
}
// 🤖 Menu: the web address the Worker sends to (Deploy → Manage deployments → Web app URL).
function adminBotHelp() {
  withUi_(() => 'Bot set-up checklist:\n\n1. 🤖 Discord bot keys (saves the token, shows the shared secret).\n2. Deploy → Manage deployments → the web app → Edit → New version → Deploy. Copy the Web app URL into the Worker as TOURNEY_URL.\n3. Open https://<your worker>/register?key=<shared secret> once to add the slash commands.\n4. 🏆 Post the Sign me up button.');
}

// ===================== ⚾ SmallBall MLB Lockout League: city claims =====================
// /league in Discord: rep a big-league team with one of your clubs. An owner reps up to LEAGUE_MAX_TEAMS teams, a different club on each.
// Cities go by city name only (no team names or logos); typing a team nickname still finds its city.
// A city joins the series rotation as soon as it has one rep. The first rep is its captain.
// Published for the website (owner display names only, never Discord IDs): docs/league/league.json.
const LG_COLS_ = ['DiscordID', 'Discord', 'City', 'ClubID', 'Club', 'Stars', 'OwnerID', 'Owner', 'Captain', 'Joined'];
const LG_SITE_ = 'https://slipnsliders.github.io/smallball-tools/league/';
const LG_TAB_ = 'League Reps', LG_CAP_DEFAULT_ = 8;
const LG_NAME_ = 'SmallBall MLB Lockout League';
const LG_OPENING_ = Date.parse('2026-12-17T05:00:00Z');   // v4.03 (Slip, Dec 17): midnight ET, was noon ET (17:00Z)
// [id, city, league (J = American League, S = National League), division, nicknames that find it]
const LG_CITIES_ = [
  ['bal', 'Baltimore', 'J', 'East', 'orioles o\'s'], ['bos', 'Boston', 'J', 'East', 'red sox sox'], ['bro', 'The Bronx', 'J', 'East', 'yankees yanks bronx new york al'],
  ['tb', 'Tampa Bay', 'J', 'East', 'rays tampa st. petersburg'], ['tor', 'Toronto', 'J', 'East', 'blue jays jays'],
  ['css', 'Chicago South Side', 'J', 'Central', 'white sox south side'], ['cle', 'Cleveland', 'J', 'Central', 'guardians'], ['det', 'Detroit', 'J', 'Central', 'tigers'],
  ['kc', 'Kansas City', 'J', 'Central', 'royals'], ['tc', 'Twin Cities', 'J', 'Central', 'twins minnesota minneapolis'],
  ['ana', 'Anaheim', 'J', 'West', 'angels la angels'], ['arl', 'Arlington', 'J', 'West', 'rangers texas dallas'], ['hou', 'Houston', 'J', 'West', 'astros'],
  ['sac', 'Sacramento', 'J', 'West', 'athletics a\'s oakland las vegas'], ['sea', 'Seattle', 'J', 'West', 'mariners'],
  ['atl', 'Atlanta', 'S', 'East', 'braves'], ['mia', 'Miami', 'S', 'East', 'marlins'], ['phi', 'Philadelphia', 'S', 'East', 'phillies philly'],
  ['que', 'Queens', 'S', 'East', 'mets new york nl'], ['was', 'Washington', 'S', 'East', 'nationals nats dc'],
  ['cns', 'Chicago North Side', 'S', 'Central', 'cubs north side wrigley'], ['cin', 'Cincinnati', 'S', 'Central', 'reds'], ['mil', 'Milwaukee', 'S', 'Central', 'brewers'],
  ['pit', 'Pittsburgh', 'S', 'Central', 'pirates bucs'], ['stl', 'St. Louis', 'S', 'Central', 'cardinals cards saint louis st louis'],
  ['den', 'Denver', 'S', 'West', 'rockies colorado'], ['la', 'Los Angeles', 'S', 'West', 'dodgers'], ['phx', 'Phoenix', 'S', 'West', 'diamondbacks dbacks d-backs arizona'],
  ['sd', 'San Diego', 'S', 'West', 'padres'], ['sf', 'San Francisco', 'S', 'West', 'giants'],
].map((c) => ({ id: c[0], city: c[1], circuit: c[2], div: c[3], nick: c[4] }));
const LG_CIRCUIT_ = { J: 'American League', S: 'National League' };   // Slip, Dec 7: AL / NL, not made-up circuit names
// Real team names (Slip, Dec 7): used inside SmallBall (Discord, the league page, the Club Kit). Never on a broadcast:
// SBSN / On Air and anything aimed outside SmallBall use the city name (league.json carries both: team and city). No logos.
const LG_TEAMS_ = { bal: 'Baltimore Orioles', bos: 'Boston Red Sox', bro: 'New York Yankees', tb: 'Tampa Bay Rays', tor: 'Toronto Blue Jays',
  css: 'Chicago White Sox', cle: 'Cleveland Guardians', det: 'Detroit Tigers', kc: 'Kansas City Royals', tc: 'Minnesota Twins',
  ana: 'Los Angeles Angels', arl: 'Texas Rangers', hou: 'Houston Astros', sac: 'Athletics', sea: 'Seattle Mariners',
  atl: 'Atlanta Braves', mia: 'Miami Marlins', phi: 'Philadelphia Phillies', que: 'New York Mets', was: 'Washington Nationals',
  cns: 'Chicago Cubs', cin: 'Cincinnati Reds', mil: 'Milwaukee Brewers', pit: 'Pittsburgh Pirates', stl: 'St. Louis Cardinals',
  den: 'Colorado Rockies', la: 'Los Angeles Dodgers', phx: 'Arizona Diamondbacks', sd: 'San Diego Padres', sf: 'San Francisco Giants' };
LG_CITIES_.forEach((c) => { c.team = LG_TEAMS_[c.id]; });
const lgTeam_ = (cityName) => { const c = LG_CITIES_.find((x) => x.city === norm_(cityName)); return c ? c.team : norm_(cityName); };
const lgUid_ = (r) => norm_(r.DiscordID).replace(/[^\d]/g, '');
// 🧢 An owner can rep up to LEAGUE_MAX_TEAMS teams (default 3), one club on each. "Yours" = same Discord, email or SmallBall owner.
const lgOwnKey_ = (r) => norm_(r.OwnerID) || (lgUid_(r) ? 'd' + lgUid_(r) : lc_(r.Email) ? 'e' + lc_(r.Email) : 'c' + norm_(r.ClubID));
function lgMaxTeams_() { const v = Number(norm_(cfg_().LEAGUE_MAX_TEAMS)); return v > 0 ? v : 3; }
const lgMine_ = (rows, who) => rows.filter((r) => (who.uid && lgUid_(r) === who.uid) || (who.email && lc_(r.Email) === who.email) || (who.ownerId && norm_(r.OwnerID) === who.ownerId));
function lgCanAdd_(rows, who, city) {
  const mine = lgMine_(rows, who), same = !lgIsFA_(city) && mine.find((r) => norm_(r.City) === city.city);
  if (same) fail_('You already rep the ' + lgTeam_(city.city) + ' with club ' + norm_(same.ClubID) + '. One club per team.');
  if (mine.length >= lgMaxTeams_()) fail_('You already rep ' + mine.length + ' teams (' + mine.map((r) => lgTeam_(r.City)).join(', ') + '). That\'s the most one owner can rep: step down from one to switch.');
  return mine;
}
const lgWho_ = (r) => lgUid_(r) ? fanName_(lgUid_(r), r.Discord) : norm_(r.Owner) || 'A rep';   // website reps show their SmallBall owner name
function lgCap_() { const v = Number(norm_(cfg_().LEAGUE_CAP)); return v > 0 ? v : LG_CAP_DEFAULT_; }
// "Yankees", "the bronx", "bro" and "Bronx" all find The Bronx.
// 🎲 The waiting list (Slip, Dec 7): "just add your teams to a waiting list and join the MLB squad that makes most sense".
// A pseudo-team: its clubs count toward an owner's 3, have no cap and no captain, and are placed on a real squad at the next draw.
const LG_FA_ = { id: 'fa', city: 'Waiting list', team: 'Waiting list', circuit: '', div: '', nick: 'waiting list free agent' };
const lgIsFA_ = (c) => !!c && c.city === LG_FA_.city;
function lgCity_(s) {
  const t = lc_(norm_(s).replace(/[*_`~|<>@#\[\]\\]/g, '').replace(/\s+/g, ' ').trim()).replace(/^the /, '');
  if (!t) return null;
  if (/^(waiting list|wait list|waitlist|fa|free agent|free agency|any|anywhere|wherever|place me)/.test(t)) return LG_FA_;
  const by = (f) => LG_CITIES_.filter(f);
  let hit = by((c) => lc_(c.city).replace(/^the /, '') === t || c.id === t || lc_(c.team) === t);
  if (!hit.length) hit = by((c) => (' ' + c.nick + ' ').indexOf(' ' + t + ' ') >= 0);
  if (!hit.length) hit = by((c) => lc_(c.city).indexOf(t) >= 0 || c.nick.indexOf(t) >= 0);
  return hit.length === 1 ? hit[0] : null;
}
function lgReps_() { return readTable_(LG_TAB_, LG_COLS_); }
const lgOf_ = (rows, city) => rows.filter((r) => norm_(r.City) === city.city).sort((a, b) => new Date(a.Joined) - new Date(b.Joined));
// A club's name, whole stars, owner name and owner ID from its SmallBall profile.
function lgClub_(id) {
  const ck = sbCookie_(), q = UrlFetchApp.fetch('https://play.smallball.com/teams/' + id + '/profile', { muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } });
  if (q.getResponseCode() !== 200) fail_('SmallBall has no club ' + id + '. Check the number on the club page.');
  const p = JSON.parse(q.getContentText());
  const st = starLevelOf_(p);
  return { id: String(id), name: norm_(p.name) || 'Club ' + id, stars: st == null ? '' : st, owner: norm_(p.owner_nick), ownerId: norm_(p.owner_id) };
}
const lgLine_ = (r) => '**' + esc_(lgWho_(r)) + '** · `' + norm_(r.ClubID) + '`' + (norm_(r.Stars) !== '' ? ' ' + r.Stars + '★' : '') + (norm_(r.Captain) ? ' 🧢' : '');   // owner name + club ID (Slip, Dec 7: IDs, not club names)
function lgRoster_(rows, city) {
  const L = lgOf_(rows, city);
  return '**' + esc_(city.team) + '** · ' + LG_CIRCUIT_[city.circuit] + ' ' + city.div + ' (' + L.length + '/' + lgCap_() + ')' + (L.length ? '\n' + L.map((r) => '> ' + lgLine_(r)).join('\n') : '\n> *no reps yet*');
}
// /league: join (city + club), leave (leave:true), see yours (blank), or see a city (city only).
function botLeague_(p, me) {
  if (norm_(p.link)) return lgBotLink_(p, me);
  if (norm_(p.email)) return lgBotEmail_(p, me);
  const want = norm_(p.city), clubId = norm_(p.club).replace(/[^\d]/g, ''), leave = String(p.leave) === 'true';
  const help = '\n-# `/league city:<city> club:<club ID>` reps a city · `/league leave:True city:<team>` steps down · `/league email:<address>` for series emails · the league page: ' + LG_SITE_;
  if (leave) {
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    let gone = null;
    try {
      const t = lgReps_(), mineL = t.rows.filter((r) => lgUid_(r) === me.uid), wc = norm_(p.city) && lgCity_(p.city);
      if (!mineL.length) fail_('You\'re not repping a team.');
      const row = wc ? mineL.find((r) => norm_(r.City) === wc.city) : mineL.length === 1 ? mineL[0] : null;
      if (!row) fail_(wc ? 'You don\'t rep the **' + esc_(wc.team) + '**.' : 'You rep ' + mineL.map((r) => '**' + esc_(lgTeam_(r.City)) + '**').join(', ') + '. Say which: `/league leave:True city:<team>`.');
      t.sh.deleteRow(row._row); gone = row;
      if (norm_(gone.Captain)) {   // the next rep in line takes the cap
        const t2 = lgReps_(), next = t2.rows.filter((r) => norm_(r.City) === norm_(gone.City)).sort((a, b) => new Date(a.Joined) - new Date(b.Joined))[0];
        if (next) { next.Captain = 'yes'; writeRow_(t2, next); }
      }
    } finally { lock.releaseLock(); }
    log_('discord:' + me.uid, 'League', 'left ' + gone.City + ' (' + norm_(gone.ClubID) + ')'); try { publishLeague_(); } catch (e) { }
    return '👋 Club `' + norm_(gone.ClubID) + '` stepped down from the **' + esc_(lgTeam_(gone.City)) + '**.' + help;
  }
  if (!want) {   // show mine
    const all = lgReps_().rows, mineA = all.filter((r) => lgUid_(r) === me.uid);
    if (!mineA.length) return '⚾ **' + LG_NAME_ + '**: you\'re not repping a team yet. Pick a team you root for and one of your clubs (up to ' + lgMaxTeams_() + ' teams, a different club on each).' + help;
    return '⚾ You rep:\n' + mineA.map((m) => { const c = lgCity_(m.City); return c ? lgRoster_(all, c) : '**' + esc_(lgTeam_(m.City)) + '**'; }).join('\n') + help;
  }
  const city = lgCity_(want);
  if (!city) fail_('Couldn\'t find a team called **' + esc_(want) + '**. Start typing and pick one from the list (team nicknames work too).');
  if (!clubId) return lgRoster_(lgReps_().rows, city) + help;
  const info = lgClub_(clubId);
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let n = 0, cap = false;
  try {
    const t = lgReps_(), rows = t.rows;
    const club = rows.find((r) => norm_(r.ClubID) === clubId);
    if (club) fail_('Club `' + clubId + '` already reps the **' + esc_(lgTeam_(club.City)) + '**.');
    lgCanAdd_(rows, { uid: me.uid, ownerId: info.ownerId }, city);
    const L = lgOf_(rows, city);
    if (!lgIsFA_(city) && L.length >= lgCap_()) fail_('The **' + esc_(city.team) + '** are full (' + L.length + '/' + lgCap_() + '). Try your second-favorite city.');
    cap = !L.length && !lgIsFA_(city);
    appendRow_(t, { DiscordID: me.uid, Discord: me.name, City: city.city, ClubID: clubId, Club: info.name, Stars: info.stars, OwnerID: info.ownerId, Owner: info.owner, Captain: cap ? 'yes' : '', Joined: now_() });
    try { t.sh.getRange('A:A').setNumberFormat('@'); t.sh.getRange('D:D').setNumberFormat('@'); t.sh.getRange('G:G').setNumberFormat('@'); } catch (e) { }
    n = L.length + 1;
  } finally { lock.releaseLock(); }
  try { saveClub_(me, clubId, info.name, info.stars); } catch (e) { }
  log_('discord:' + me.uid, 'League', 'joined ' + city.city + ' with ' + clubId);
  try { publishLeague_(); } catch (e) { }
  if (lgIsFA_(city)) return '🎲 Club `' + clubId + '` is on the **waiting list**. Within a few minutes it joins the squad that needs it most (it plays the series that\'s on now), and you\'ll get a ping.' + help;
  return '⚾ Club `' + clubId + '` now reps the **' + esc_(city.team) + '** in the ' + LG_NAME_ + '!' + (cap ? ' You\'re the first rep, so you\'re the captain 🧢. Any star level can rep a team: build it up by helping your teammates.' : ' That makes **' + n + '** reps.') +
    '\n' + (Date.now() < LG_OPENING_ ? 'Opening Day: ' + '<t:' + Math.floor(LG_OPENING_ / 1000) + ':F> (<t:' + Math.floor(LG_OPENING_ / 1000) + ':R>). Each day of a series, start BigLeague games against the other team\'s clubs (up to ' + lgPerDay_() + ' a day, one per opposing club); every game counts for both teams, and the team that wins more of them takes the day.' : 'You\'re added to the series that\'s on now within a few minutes, so you can play today.') + (lgTrial_() ? '\n' + LG_TRIAL_TXT_ : '') + help;
}
// docs/league/league.json: every team, its reps, the series and the standings. Display names only, never Discord IDs.
function publishLeague_() {
  const rows = lgReps_().rows.filter((r) => norm_(r.City));
  LG_TDIV_ = lgTempDivs_(lgActive_(rows));
  const cities = LG_CITIES_.map((c) => {
    const L = lgOf_(rows, c);
    return { id: c.id, team: c.team, city: c.city, circuit: c.circuit, div: c.div, tdiv: LG_TDIV_ && LG_TDIV_[c.city] ? lgDivOf_(c.city).label.replace(' (for now)', '') : '', n: L.length, reps: L.map((r) => ({ club: norm_(r.Club), id: norm_(r.ClubID), stars: norm_(r.Stars) === '' ? null : Number(r.Stars), name: lgWho_(r), cap: norm_(r.Captain) ? 1 : 0 })) };
  });
  let ser = []; try { ser = lgSeries_().rows.filter((x) => norm_(x.SeriesID)); } catch (e) { }
  const now = Date.now(), cur = lgWinAt_(now), keepW = ser.filter((x) => norm_(x.Status) !== 'drawn' || Number(x.Window) <= cur + 1);
  const recent = keepW.filter((x) => Number(x.Window) >= cur - 1).map((x) => ({ id: norm_(x.SeriesID), w: Number(x.Window), start: Number(x.Start), end: lgEndOf_(Number(x.Start)), home: norm_(x.Home), away: norm_(x.Away), status: norm_(x.Status),
    rost: (() => { const R = lgJ_(x.Rosters, null); return R && R.h ? { h: Object.keys(R.h), a: Object.keys(R.a) } : null; })(),
    days: lgJ_(x.Days, []).map((d) => ({ h: d.h, a: d.a, hg: d.hg, ag: d.ag, hp: d.hp, ap: d.ap, hr: d.hr, ar: d.ar, n: d.n, w: d.w, done: d.done, used: d.used, pairs: d.pairs, off: d.off ? 1 : 0, live: (d.live || []).filter((x) => !(x.e < now - 3 * 36e5)) })) }));
  const past = ser.filter((x) => norm_(x.Status) === 'final' && Number(x.Window) < cur - 1).slice(-60).map((x) => { const D = lgJ_(x.Days, []); return { id: norm_(x.SeriesID), w: Number(x.Window), home: norm_(x.Home), away: norm_(x.Away), hw: D.filter((d) => d.w === 'h').length, aw: D.filter((d) => d.w === 'a').length }; });
  const body = { name: LG_NAME_, opening: LG_OPENING_, cap: lgCap_(), perDay: lgPerDay_(), gap: lgGap_(), gapWin: lgGapWin_(), promo: PropertiesService['getScriptProperties']().getProperty('LEAGUE_PROMO') !== 'no', trial: lgTrial_(), tempDivs: !!LG_TDIV_, tdivNote: LG_TDIV_ ? LG_TDIV_NOTE_ : '', winMs: LG_WIN_MS_, window: cur, next: lgBounds_().filter((b) => b > now).slice(0, 4), reps: rows.length, active: cities.filter((c) => c.n).length, circuits: LG_CIRCUIT_, cities,
    series: recent, past, standings: lgStandings_(ser),
    wait: lgOf_(rows, LG_FA_).map((r) => ({ id: norm_(r.ClubID), stars: norm_(r.Stars) === '' ? null : Number(r.Stars), name: lgWho_(r) })) };
  try { lgPublishHistory_(ser); } catch (e) { log_('system', 'League history not published', String(e && e.message || e).slice(0, 200)); }
  const txt = JSON.stringify(body);
  return withSlot_(null, () => ghPut_('docs/league/league.json', JSON.stringify(Object.assign({ updated: now }, body)), '⚾ League: ' + rows.length + ' reps in ' + body.active + ' teams', txt));
}
// 📜 Matchup HQ history (Slip, Dec 17: "Matchup HQ as a history between MLB teams"): every finished (and open) series in full,
// kept forever in docs/league/history.json (league.json only keeps the last 60 finals' series scores). Per series: dates, both
// rosters with the stars they locked at, each day's score, and every game [gid, time, starter, opponent, starter runs,
// opponent runs, starter's side, flags 1 = counted / 2 = half win]. Only uploads when something changed.
function lgPublishHistory_(ser) {
  const L = ser.filter((x) => ['final', 'open'].indexOf(norm_(x.Status)) >= 0).map((x) => {
    const R = lgJ_(x.Rosters, null), D = lgJ_(x.Days, []);
    return { id: norm_(x.SeriesID), w: Number(x.Window), start: Number(x.Start), end: lgEndOf_(Number(x.Start)), home: norm_(x.Home), away: norm_(x.Away), status: norm_(x.Status),
      hw: D.filter((d) => d.done && d.w === 'h').length, aw: D.filter((d) => d.done && d.w === 'a').length,
      rost: R && R.h ? { h: R.h, a: R.a } : null,
      days: D.map((d) => ({ h: d.h, a: d.a, hr: d.hr, ar: d.ar, n: d.n, w: d.w, done: d.done })),
      games: lgJ_(x.Games, []).filter((g) => g.length >= 7).map((g) => [String(g[0]), g[1], String(g[2]), String(g[3]), g[4], g[5], g[6], g.length > 7 ? g[7] : null]) };
  }).sort((p, q) => p.start - q.start || String(p.id).localeCompare(String(q.id)));
  const body = JSON.stringify({ series: L });
  return withSlot_(null, () => ghPut_('docs/league/history.json', JSON.stringify({ updated: Date.now(), series: L }), '📜 League history: ' + L.length + ' series', body));
}
// Menu: republish the league page data (after editing the League Reps tab by hand).
function adminPublishLeague() { withUi_(() => { publishLeague_(); return '⚾ League page data published.'; }); }

// ===================== ⚾ Lockout League: series, daily scoring, standings =====================
// Series windows are Mon-Wed and Thu-Sun (see lgBounds_), each opening at 12:00 AM ET (v4.03). Each day (midnight to midnight ET) of a series is
// one game. Reps' clubs challenge the other team's clubs in SmallBall: a pair of clubs counts once a day, and a club
// counts at most LEAGUE_PER_DAY games a day (default 3; games it starts and games it's challenged into both count).
// The team with more counted wins that day takes the game (ties: run difference, then whoever won the last game;
// no games = rainout). Draws happen 12 hours before a window opens, among teams with at least one rep.
const LG_SER_COLS_ = ['Window', 'SeriesID', 'Start', 'Home', 'Away', 'Status', 'Games', 'Days', 'Posted', 'Rosters'];
const LG_SER_TAB_ = 'League Series', LG_DAY_MS_ = 864e5, LG_WIN_MS_ = 3 * 864e5, LG_DRAW_EARLY_MS_ = 12 * 36e5;
function lgPerDay_() { const v = Number(norm_(cfg_().LEAGUE_PER_DAY)); return v > 0 ? v : 3; }
function lgKinds_() { return (norm_(cfg_().LEAGUE_KINDS) || 'big').split(',').map(lc_).filter(String); }   // BigLeague games only (exhibitions are too easy to throw)
// ⭐ Star gap: a win by a club LEAGUE_STAR_GAP+ stars above the club it challenged counts LEAGUE_GAP_WIN of a win (default 3★, half).
function lgGap_() { const v = Number(norm_(cfg_().LEAGUE_STAR_GAP)); return v > 0 ? v : 3; }
function lgGapWin_() { const v = norm_(cfg_().LEAGUE_GAP_WIN); return v === '' || isNaN(Number(v)) ? 0.5 : Math.max(0, Math.min(1, Number(v))); }
// 📅 Series windows (Slip, Dec 7): Monday noon to Thursday noon ET (Mon-Wed, 3 games) and Thursday noon to Monday noon
// ET (Thu-Sun, 4 games), from Opening Day on. ET noon follows daylight time (2nd Sunday of March to 1st Sunday of November).
function lgNoonET_(y, m, d) {
  const sun = (mm, nth) => 1 + (7 - new Date(Date.UTC(y, mm, 1)).getUTCDay()) % 7 + 7 * (nth - 1);
  const v = m * 100 + d, dst = v >= 200 + sun(2, 2) && v < 1000 + sun(10, 1);
  return Date.UTC(y, m, d, dst ? 4 : 5);   // v4.03: midnight ET (Slip, Dec 17: "midnight to midnight"); the name is old
}
let LG_BOUNDS_ = null;
function lgBounds_() {
  if (LG_BOUNDS_) return LG_BOUNDS_;
  const B = [LG_OPENING_], o = new Date(LG_OPENING_);
  for (let i = 1; i < 1500; i++) {
    const d = new Date(Date.UTC(o.getUTCFullYear(), o.getUTCMonth(), o.getUTCDate() + i)), w = d.getUTCDay();
    if (w === 1 || w === 4) B.push(lgNoonET_(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  }
  return (LG_BOUNDS_ = B);
}
const lgWinStart_ = (k) => lgBounds_()[k];
function lgWinAt_(t) { const B = lgBounds_(); if (t < B[0]) return -1; let k = 0; while (k + 1 < B.length && B[k + 1] <= t) k++; return k; }
const lgEndOf_ = (start) => lgBounds_().find((b) => b > start) || start + LG_WIN_MS_;
const lgDaysOf_ = (start) => Math.max(1, Math.round((lgEndOf_(start) - start) / LG_DAY_MS_));
function lgSeries_() {   // adds any new column to an older tab once
  const sh = sheet_(LG_SER_TAB_, LG_SER_COLS_), head = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(norm_);
  const miss = LG_SER_COLS_.filter((c) => head.indexOf(c) < 0);
  if (miss.length) sh.getRange(1, head.filter(String).length + 1, 1, miss.length).setValues([miss]).setFontWeight('bold');
  return readTable_(LG_SER_TAB_, LG_SER_COLS_);
}
// 🔒 Rosters lock at the draw ({h: {club: stars}, a: {...}}). v4.10: a rep who joins later is added from that day (late), never moved.
function lgRosterOf_(s, repRows) {
  const R = lgJ_(s.Rosters, null); if (R && R.h && R.a) return R;
  const m = (city) => { const o = {}; lgOf_(repRows, { city }).forEach((r) => { o[norm_(r.ClubID)] = norm_(r.Stars) === '' ? null : Number(r.Stars); }); return o; };
  const o = {}; repRows.forEach((r) => { o[norm_(r.ClubID)] = lgOwnKey_(r); });
  return { h: m(s.Home), a: m(s.Away), o: o };
}
// Fresh SmallBall stars for many clubs at once (at the draw); falls back to what the tab has.
function lgStarsNow_(ids) {
  const ck = sbCookie_(), out = {};
  try {
    const res = UrlFetchApp.fetchAll(ids.map((id) => ({ url: 'https://play.smallball.com/teams/' + id + '/profile', muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } })));
    res.forEach((q, i) => { try { if (q.getResponseCode() === 200) { const st = starLevelOf_(JSON.parse(q.getContentText())); if (st != null) out[ids[i]] = Number(st); } } catch (e) { } });
  } catch (e) { }
  return out;
}
const lgJ_ = (v, d) => { try { return JSON.parse(norm_(v) || '') || d; } catch (e) { return d; } };
// 🧩 Temporary divisions (Slip, Dec 17): until every team has a rep, the teams WITH reps are split, league by league in their real
// order (East → Central → West), into divisions of about 5 (1 → one division, 2 → East/West, 3 → East/Central/West). Rebuilt at
// every draw and publish. Real divisions come back once all 30 teams are active, or with Config LEAGUE_TEMP_DIVS = no.
let LG_TDIV_ = null;
function lgTempDivs_(activeCities) {
  if (lc_(norm_(cfg_().LEAGUE_TEMP_DIVS)) === 'no' || activeCities.length >= LG_CITIES_.length) return null;
  const out = {};
  ['J', 'S'].forEach((k) => {
    const L = LG_CITIES_.filter((c) => c.circuit === k && activeCities.indexOf(c.city) >= 0), n = L.length; if (!n) return;
    const parts = Math.max(1, Math.min(3, Math.round(n / 5))), names = parts === 1 ? ['All'] : parts === 2 ? ['East', 'West'] : ['East', 'Central', 'West'];
    L.forEach((c, i) => { out[c.city] = { circuit: k, div: names[Math.min(parts - 1, Math.floor(i * parts / n))] }; });
  });
  return out;
}
const lgActive_ = (reps) => LG_CITIES_.filter((c) => lgOf_(reps, c).length).map((c) => c.city);
// A city's division right now: { key, label, temp } (temporary while LG_TDIV_ holds a map)
function lgDivOf_(city) {
  const T = LG_TDIV_ && LG_TDIV_[city], c = LG_CITIES_.find((x) => x.city === city); if (!c) return { key: '', label: '', temp: false };
  if (T) return { key: 't' + T.circuit + T.div, label: (T.circuit === 'J' ? 'AL' : 'NL') + (T.div === 'All' ? '' : ' ' + T.div) + ' (for now)', temp: true };
  return { key: c.circuit + c.div, label: (c.circuit === 'J' ? 'AL ' : 'NL ') + c.div, temp: false };
}
const lgDiv_ = (city) => { const d = lgDivOf_(city); return d.key ? d.key.replace(/^t/, '') : ''; };
const LG_TDIV_NOTE_ = 'Temporary divisions: only teams with reps, grouped so everyone has rivals. They\'ll change as the league fills out.';

// 🎲 Waiting-list placement, at each draw. Strongest clubs first. Each goes where it's needed most: if an odd number of
// squads are active (someone would sit out), it starts a new squad on an open team; otherwise it joins the active squad
// with the fewest reps (ties: fewest total stars). Never a team the owner already reps, never past the cap.
function lgNextDraw_() { const n = Date.now(), k = lgWinAt_(n); return (k < 0 ? LG_OPENING_ : lgWinStart_(k + 1)) - LG_DRAW_EARLY_MS_; }
function lgPlaceFA_() {
  const t = lgRepsX_(), cap = lgCap_();
  const fa = t.rows.filter((r) => norm_(r.City) === LG_FA_.city).sort((a, b) => (Number(b.Stars) || 0) - (Number(a.Stars) || 0) || new Date(a.Joined) - new Date(b.Joined));
  if (!fa.length) return [];
  const cnt = {}, st = {};
  LG_CITIES_.forEach((c) => { const L = lgOf_(t.rows, c); cnt[c.city] = L.length; st[c.city] = L.reduce((x, r) => x + (Number(r.Stars) || 0), 0); });
  const placed = [], rnd = (a) => a[Math.floor(Math.random() * a.length)];
  fa.forEach((r) => {
    const mine = lgMine_(t.rows.filter((x) => x !== r), { uid: lgUid_(r), email: lc_(r.Email), ownerId: norm_(r.OwnerID) }).map((x) => norm_(x.City));
    const ok = (c) => mine.indexOf(c.city) < 0 && cnt[c.city] < cap;
    const active = LG_CITIES_.filter((c) => cnt[c.city] > 0), open = LG_CITIES_.filter((c) => !cnt[c.city] && ok(c));
    let pick = (active.length < 2 || active.length % 2) && open.length ? rnd(open) : null;
    if (!pick) pick = active.filter(ok).sort((a, b) => cnt[a.city] - cnt[b.city] || st[a.city] - st[b.city])[0] || (open.length ? rnd(open) : null);
    if (!pick) return;
    r.City = pick.city; if (!cnt[pick.city]) r.Captain = 'yes';
    writeRow_(t, r); cnt[pick.city]++; st[pick.city] += Number(r.Stars) || 0; placed.push({ r, c: pick });
  });
  if (placed.length) log_('system', 'League waiting list placed', placed.map((x) => norm_(x.r.ClubID) + ' → ' + x.c.city).join(', '));
  return placed;
}

// 🎲 Tell the waiting-list clubs where they landed (Discord + email). now = placed mid-series (v4.10), so they play today.
function lgFAPost_(placed, w, now) {
        try { lgSend_('🎲 **Waiting list placed** for Series ' + (w + 1) + (now ? ' (playing now)' : '') + ':\n' + placed.map((x) => '> ' + (lgUid_(x.r) ? '<@' + lgUid_(x.r) + '>' : '**' + esc_(lgWho_(x.r)) + '**') + ' · `' + norm_(x.r.ClubID) + '` → **' + esc_(x.c.team) + '**' + (norm_(x.r.Captain) ? ' 🧢' : '')).join('\n'), true); } catch (e) { }
        placed.forEach((x) => { const em = lc_(x.r.Email); if (!em || !norm_(x.r.EmailOK) || norm_(x.r.NotifyEmail) === 'no') return;
          try { lgSendMail_(em, '🎲 Club ' + norm_(x.r.ClubID) + ' joins the ' + x.c.team, lgWrap_('<div style="font-size:20px;font-weight:900;margin:0 0 8px">Welcome to the ' + lgH_(x.c.team) + ' squad!</div><p>Your club <b>' + lgH_(x.r.ClubID) + '</b> came off the waiting list and joins the <b>' + lgH_(x.c.team) + '</b>' + (norm_(x.r.Captain) ? ' as its first rep, so you\'re the captain 🧢' : '') + '. ' + (now ? 'Series ' + (w + 1) + ' is on right now, and your squad plays the rest of it.' : 'Series ' + (w + 1) + ' opens ' + Utilities.formatDate(new Date(lgWinStart_(w)), 'America/New_York', 'EEE MMM d, h:mm a') + ' ET.') + '</p><p><a href="' + LG_SITE_ + '" style="color:#f2b705">Meet your squad and see who you play</a></p>' + lgTrialBox_() + lgAlertsPromo_(em, [norm_(x.r.ClubID)]), em)); } catch (e) { } });
}
// 🎲 The draw: pair every team with a rep. Avoid recent opponents, lean toward division rivals, alternate home.
function lgDraw_(k, active, past) {
  const met = {}, homes = {}, sat = {};
  past.forEach((s) => {
    const w = Number(s.Window);
    if (w >= k - 3) { met[s.Home + '|' + s.Away] = met[s.Away + '|' + s.Home] = 1; }
    homes[s.Home] = (homes[s.Home] || 0) + 1; homes[s.Away] = (homes[s.Away] || 0) - 1;
  });
  const playedLast = {}; past.filter((s) => Number(s.Window) === k - 1).forEach((s) => { playedLast[s.Home] = playedLast[s.Away] = 1; });
  let pool = active.slice().sort(() => Math.random() - 0.5);
  let bye = null;
  if (pool.length % 2) {   // the off day goes to a team that played last window (rotates fairly)
    const i = Math.max(0, pool.findIndex((c) => playedLast[c])); bye = pool.splice(i, 1)[0];
  }
  const pairs = [];
  while (pool.length > 1) {
    const a = pool.shift(); let best = 0, bs = -1e9;
    pool.forEach((b, i) => { const s = (met[a + '|' + b] ? -10 : 0) + (lgDiv_(a) === lgDiv_(b) ? 3 : lgDiv_(a).charAt(0) === lgDiv_(b).charAt(0) ? 1 : 0) + Math.random(); if (s > bs) { bs = s; best = i; } });
    const b = pool.splice(best, 1)[0];
    pairs.push((homes[a] || 0) <= (homes[b] || 0) ? [a, b] : [b, a]);
  }
  return { pairs, bye };
}

// 🆕 v4.10 (Slip, Dec 17: "Can we include new comers in current series especially if even number of teams"): while a series
// is running (until the next draw at noon ET), newcomers join it instead of waiting. (a) a new rep on a team that's playing
// is added to its locked roster from today (R.late); (b) teams with reps that aren't in a series this window (the odd team
// out, a brand-new team) are paired with each other and play the days that are left (R.from = today's game); (c) the
// waiting list is placed now too, so one newcomer can pair with the team sitting out. A club already on a roster this
// window stays where it was locked (no team hopping). Config LEAGUE_LATE_JOIN = no turns it off.
function lgLateJoin_(k, now) {
  if (lc_(norm_(cfg_().LEAGUE_LATE_JOIN)) === 'no' || lgWinAt_(now) !== k || now >= lgWinStart_(k + 1) - LG_DRAW_EARLY_MS_) return null;
  const start = lgWinStart_(k), di = Math.floor((now - start) / LG_DAY_MS_); if (di < 0 || di >= lgDaysOf_(start)) return null;
  let t = lgSeries_(); const all = t.rows.filter((s) => Number(s.Window) === k); if (!all.length) return null;
  const placed = lgPlaceFA_(); if (placed.length) try { lgFAPost_(placed, k, true); } catch (e) { }
  const reps = lgReps_().rows.filter((r) => norm_(r.City)), inSer = {}, inRost = {};
  all.forEach((s) => { inSer[norm_(s.Home)] = inSer[norm_(s.Away)] = 1; const R = lgJ_(s.Rosters, null); if (R && R.h) Object.keys(R.h).concat(Object.keys(R.a)).forEach((id) => { inRost[id] = 1; }); });
  const newR = reps.filter((r) => inSer[norm_(r.City)] && !inRost[norm_(r.ClubID)] && norm_(r.ClubID));
  const out = lgActive_(reps).filter((c) => !inSer[c]);
  LG_TDIV_ = lgTempDivs_(lgActive_(reps));
  const D = out.length >= 2 ? lgDraw_(k, out, t.rows) : { pairs: [] };
  if (!newR.length && !D.pairs.length) return null;
  const pairR = reps.filter((r) => D.pairs.some((p) => p.indexOf(norm_(r.City)) >= 0));
  const fresh = lgStarsNow_(newR.concat(pairR).map((r) => norm_(r.ClubID)));
  const st = (r) => { const id = norm_(r.ClubID); return fresh[id] != null ? fresh[id] : norm_(r.Stars) === '' ? null : Number(r.Stars); };
  const res = { k, di, reps: [], pairs: [] };
  all.filter((s) => norm_(s.Status) !== 'final').forEach((s) => {
    const R = lgJ_(s.Rosters, null); if (!R || !R.h) return; let ch = false;
    newR.forEach((r) => { const sd = norm_(r.City) === norm_(s.Home) ? 'h' : norm_(r.City) === norm_(s.Away) ? 'a' : ''; if (!sd) return; const id = norm_(r.ClubID);
      R[sd][id] = st(r); (R.o = R.o || {})[id] = lgOwnKey_(r); (R.late = R.late || {})[id] = di; ch = true; res.reps.push({ id, sid: norm_(s.SeriesID), r }); });
    if (ch) { s.Rosters = JSON.stringify(R); writeRow_(t, s); }
  });
  const lockR = (city) => { const o = {}; lgOf_(reps, { city }).forEach((r) => { o[norm_(r.ClubID)] = st(r); }); return o; };
  const ownR = (p) => { const o = {}; reps.filter((r) => p.indexOf(norm_(r.City)) >= 0).forEach((r) => { o[norm_(r.ClubID)] = lgOwnKey_(r); }); return o; };
  D.pairs.forEach((p, i) => { const sid = 'S' + (k + 1) + '-' + (all.length + i + 1);
    appendRow_(t, { Window: k, SeriesID: sid, Start: start, Home: p[0], Away: p[1], Status: 'drawn', Games: '[]', Days: '', Posted: 'yes', Rosters: JSON.stringify({ h: lockR(p[0]), a: lockR(p[1]), o: ownR(p), from: di }) });
    res.pairs.push({ sid, p }); });
  log_('system', 'League late join', 'Series ' + (k + 1) + ' game ' + (di + 1) + ': ' + res.pairs.map((x) => x.p.join(' vs ')).concat(res.reps.map((x) => norm_(x.r.ClubID) + ' → ' + norm_(x.r.City))).join(', ') + (D.bye ? ' · still off: ' + D.bye : ''));
  const ping = (r) => lgUid_(r) && norm_(r.NotifyDiscord) !== 'no' ? '<@' + lgUid_(r) + '>' : '**' + esc_(lgWho_(r)) + '**';
  const lines = res.pairs.map((x) => '🆕 **' + esc_(lgTeam_(x.p[1])) + '** @ **' + esc_(lgTeam_(x.p[0])) + '** join Series ' + (k + 1) + ' from Game ' + (di + 1) + ' (today)\n-# ' + lgOf_(reps, { city: x.p[1] }).map(ping).join(' ') + ' · ' + lgOf_(reps, { city: x.p[0] }).map(ping).join(' '))
    .concat(res.reps.map((x) => '➕ ' + ping(x.r) + ' · `' + norm_(x.r.ClubID) + '` joins the **' + esc_(lgTeam_(norm_(x.r.City))) + '** for the rest of Series ' + (k + 1)));
  try { lgSend_('# ⚾ Newcomers are in\n' + lines.join('\n') + '\n\nNo waiting for the next series: start games against the other team\'s clubs today (up to ' + lgPerDay_() + ' a day). Every game counts for both teams.\n👉 Who to play: <' + LG_SITE_ + '>', true); } catch (e) { }
  return res;
}
// 📧 "You're in" email for the newcomers (after the count, so today's games show).
function lgLateMail_(late, rows, now) {
  const ids = late.reps.map((x) => x.id), sids = late.pairs.map((x) => x.sid), all = lgRepsX_().rows.filter((r) => norm_(r.City)), n = late.k + 1;
  lgMailOwners_(all).forEach((O) => {
    const Vs = [];
    O.rows.forEach((r) => { const id = norm_(r.ClubID), s = rows.find((x) => Number(x.Window) === late.k && (sids.indexOf(norm_(x.SeriesID)) >= 0 ? (norm_(x.Home) === norm_(r.City) || norm_(x.Away) === norm_(r.City)) : ids.indexOf(id) >= 0 && (norm_(x.Home) === norm_(r.City) || norm_(x.Away) === norm_(r.City))));
      if (!s || (sids.indexOf(norm_(s.SeriesID)) < 0 && ids.indexOf(id) < 0)) return; const V = lgView_(s, id, all, now); if (V) Vs.push(V); });
    if (!Vs.length) return;
    const html = lgWrap_('<div style="font-size:22px;font-weight:900;margin:0 0 6px">You\'re in! ⚾</div><p style="margin:0 0 12px">No waiting for the next series: you play the rest of <b>Series ' + n + '</b>, starting today (Game ' + (late.di + 1) + ').</p>' + lgTrialBox_() +
      Vs.map((V) => '<div style="font-size:24px;font-weight:900;line-height:1.15;margin:0 0 6px">' + lgH_(lgShort_(V.me)) + ' vs ' + lgH_(lgShort_(V.them)) + '</div>' +
        '<div style="font-size:16px;margin:0 0 14px">Play <b>up to ' + V.cap + ' games a day</b> with club <b>' + lgH_(V.club) + '</b>. Even 1 helps your squad.</div>' + lgGamesBox_(V, 'Today\'s games (up to ' + V.cap + ') · tap to play') + lgCalendar_(V)).join(lgSep_) +
      lgAlertsPromo_(O.email, lgClubsOf_(O)) + lgFoot_, O.email);
    try { lgSendMail_(O.email, '⚾ You\'re in: Series ' + n + ' starts for you today', html, 'You\'re in Series ' + n + ' of the SmallBall MLB Lockout League, starting today.\n\nhttps://smallball.club/league/'); } catch (e) { log_('system', 'League late join email failed', O.email.replace(/(.).*@/, '$1…@')); }
  });
}

// 🔎 Count a series' games. Each club counts its first LEAGUE_PER_DAY games it STARTS a day (SmallBall's away team),
// once per opposing club, so being challenged never uses up your games. v4.05 (Slip, Dec 17: "All games count towards
// win %"): every counted game counts for BOTH teams, a win for the winner's team and a loss for the loser's, whoever
// started it (was: only the starter's team). So both teams play the same games each day and the one with more wins
// (win %) takes the day; a 3★+ bigger club's win over a smaller one is still half a win. No games = rainout.
// Ties: run difference, then whoever won the last game. Rosters are the ones locked at the draw.
function lgCount_(s, repRows) {
  const R = lgRosterOf_(s, repRows), H = Object.keys(R.h), A = Object.keys(R.a), star = Object.assign({}, R.h, R.a);
  const start = Number(s.Start), end = lgEndOf_(start), nd = lgDaysOf_(start), kinds = lgKinds_(), cap = lgPerDay_(), gap = lgGap_(), gapWin = lgGapWin_();
  const old = lgJ_(s.Games, []).filter((g) => g.length >= 7), seen = {}, found = [], liveG = [], now0 = Date.now();
  old.forEach((g) => { seen[g[0]] = 1; found.push({ gid: g[0], t: g[1], by: g[2], vs: g[3], br: g[4], vr: g[5], side: g[6] }); });
  const mine = H.length <= A.length ? H : A;
  // 🆕 v4.10: a late pair plays from day R.from; a rep added mid-series counts from the day it joined (R.late[club]),
  // so a newcomer's games never change a day that was already played.
  const from = Number(R.from) || 0, late = R.late || {}, dayOf = (t) => Math.min(nd - 1, Math.floor((t - start) / LG_DAY_MS_));
  const tooEarly = (g) => { const d = dayOf(g.t); return d < from || (late[g.by] || 0) > d || (late[g.vs] || 0) > d; };
  mine.forEach((club) => {
    let rows = []; try { rows = clubGames_(club); } catch (e) { return; }
    rows.forEach((x) => {
      const gid = String(x.game_id), t = Date.parse(x.finished_at);
      if (seen[gid] || !(t >= start && t < end) || kinds.indexOf(lc_(x.kind)) < 0) return;
      const by = String(x.away_team_id), vs = String(x.home_team_id);   // the challenger plays away
      const side = H.indexOf(by) >= 0 && A.indexOf(vs) >= 0 ? 'h' : A.indexOf(by) >= 0 && H.indexOf(vs) >= 0 ? 'a' : '';
      if (!side || (R.o && R.o[by] && R.o[by] === R.o[vs])) return;   // one owner's clubs on both teams: that game doesn't count
      // 📡 v4.04 (Slip, Dec 17: "Will things show when a game is found but not finished?"): a game SmallBall lists with its
      // runs still hidden is airing. It's published as live (League Central, SB Alerts) and holds its spot in the club's
      // games for the day, so nobody is told to play that club again; it's scored once the runs show.
      if (x.away_runs == null || x.home_runs == null) { if (t > now0 - 3 * 36e5) { seen[gid] = 1; liveG.push({ gid, t, by, vs, side }); } return; }
      seen[gid] = 1; found.push({ gid, t, by, vs, br: Number(x.away_runs), vr: Number(x.home_runs), side, fresh: 1 });
    });
  });
  found.sort((p, q) => p.t - q.t);
  const days = Array.from({ length: nd }, () => ({ h: 0, a: 0, hg: 0, ag: 0, hr: 0, ar: 0, last: '', n: 0, pairs: {}, used: {} }));
  const keep = [];
  found.forEach((g) => {
    const D = days[Math.min(nd - 1, Math.floor((g.t - start) / LG_DAY_MS_))]; keep.push(g); if (!D || tooEarly(g)) return;
    const pk = g.by + '-' + g.vs;
    // Small squads (Slip, Dec 7): a club may play the same opposing club ceil(cap / their squad size) times a day, so it can
    // always use all its games (1 opposing club = 3 games vs it, 2 = 2 each, 3+ = once each).
    const per = Math.ceil(cap / Math.max(1, (g.side === 'h' ? A : H).length));
    if ((D.pairs[pk] || 0) >= per || (D.used[g.by] || 0) >= cap) return;   // past this pair's or the club's games today: doesn't count
    D.pairs[pk] = (D.pairs[pk] || 0) + 1; D.used[g.by] = (D.used[g.by] || 0) + 1; D.n++; D.hg++; D.ag++; g.ok = 1;   // v4.05: a game counts for both teams
    const other = g.side === 'h' ? 'a' : 'h', sb = star[g.by], sv = star[g.vs];
    D[g.side + 'r'] += g.br; D[other + 'r'] += g.vr;
    if (g.br > g.vr) { const hf = sb != null && sv != null && sb - sv >= gap; D[g.side] += hf ? gapWin : 1; if (hf) g.half = 1; D.last = g.side; }
    else if (g.vr > g.br) { const hf = sb != null && sv != null && sv - sb >= gap; D[other] += hf ? gapWin : 1; if (hf) g.half = 1; D.last = other; }
  });
  // 📡 games still airing: listed per day, and (if they'll count) they take their pair's and club's spot now
  liveG.sort((p, q) => p.t - q.t).forEach((g) => {
    const D = days[Math.min(nd - 1, Math.floor((g.t - start) / LG_DAY_MS_))]; if (!D || tooEarly(g)) return;
    const pk = g.by + '-' + g.vs, per = Math.ceil(cap / Math.max(1, (g.side === 'h' ? A : H).length));
    const c = (D.pairs[pk] || 0) < per && (D.used[g.by] || 0) < cap ? 1 : 0;
    if (c) { D.pairs[pk] = (D.pairs[pk] || 0) + 1; D.used[g.by] = (D.used[g.by] || 0) + 1; }
    (D.live = D.live || []).push({ g: g.gid, by: g.by, vs: g.vs, s: g.side, e: g.t, c: c });
  });
  s._fresh = found.filter((g) => g.fresh);   // 📧 newly scored games, for lgGameMail_
  const now = Date.now(), pct = (w, n) => (w + 1) / (n + 2);
  days.forEach((D, i) => {
    D.done = now >= (i === nd - 1 ? end : start + (i + 1) * LG_DAY_MS_);
    D.hp = Math.round(pct(D.h, D.hg) * 1000); D.ap = Math.round(pct(D.a, D.ag) * 1000);
    D.w = !D.n ? '' : !D.ag ? 'h' : !D.hg ? 'a' : D.hp !== D.ap ? (D.hp > D.ap ? 'h' : 'a') : D.hg !== D.ag ? (D.hg > D.ag ? 'h' : 'a') : D.hr !== D.ar ? (D.hr > D.ar ? 'h' : 'a') : D.last;
    if (D.done && !D.n) D.w = 'rain';
    if (i < from) { D.off = 1; D.done = true; D.w = ''; }   // 🆕 before this pair joined: not in yet
  });
  // 📜 v4.24: an 8th slot keeps whether each game counted (1) and was a half win (2), for the matchup history (history.json)
  s.Games = JSON.stringify(keep.map((g) => [g.gid, g.t, g.by, g.vs, g.br, g.vr, g.side, (g.ok ? 1 : 0) + (g.half ? 2 : 0)]));
  s.Days = JSON.stringify(days.map((D) => ({ h: D.h, a: D.a, hg: D.hg, ag: D.ag, hp: D.hp, ap: D.ap, hr: D.hr, ar: D.ar, n: D.n, w: D.w, done: D.done ? 1 : 0, used: D.used, pairs: Object.keys(D.pairs).reduce((o, k) => o.concat(Array(D.pairs[k]).fill(k)), []), live: D.live || [], off: D.off ? 1 : 0 })));
  return keep;
}

// ⚾📧 v4.04 (Slip, Dec 17: "maybe just an email when the game is over and result is posted"): one email per finished
// league game to each club's rep (v4.05: both clubs, since every game counts for both teams): the score, whether it
// counted, the team's day so far and the box score. Not sent to an address that already gets the ⚔ final for that club
// (Challenged on: challenged games, and games you start with the box-score final), when the rep's email is off or set
// to series emails only, for a game seen more than 6 hours late, or with Config LEAGUE_FINALS = no.
function lgFinalsOn_() { return lc_(norm_(cfg_().LEAGUE_FINALS)) !== 'no'; }
function lgGameMail_(s, reps, fresh) {
  if (!fresh || !fresh.length || !lgFinalsOn_()) return 0;
  const now = Date.now(), Ds = lgJ_(s.Days, []), start = Number(s.Start), nd = lgDaysOf_(start), cap = lgPerDay_();
  let subs = null, sent = 0;
  fresh.forEach((g) => {
    if (now - g.t > 6 * 36e5) return;
    const di = Math.min(nd - 1, Math.floor((g.t - start) / LG_DAY_MS_)), D = Ds[di] || {}, pc = (p, n) => !n ? '–' : p >= 1000 ? '1.000' : '.' + ('00' + Math.round(p)).slice(-3);
    [[g.by, g.side, g.br, g.vr, g.vs, 1], [g.vs, g.side === 'h' ? 'a' : 'h', g.vr, g.br, g.by, 0]].forEach((P) => {
      const club = P[0], side = P[1], my = P[2], th = P[3], oid = P[4], starter = P[5], other = side === 'h' ? 'a' : 'h';
      const city = side === 'h' ? norm_(s.Home) : norm_(s.Away), oc = side === 'h' ? norm_(s.Away) : norm_(s.Home);
      const r = reps.find((x) => norm_(x.ClubID) === club && norm_(x.City) === city); if (!r) return;
      const em = lc_(r.Email); if (!em || !norm_(r.EmailOK) || ['no', 'series'].indexOf(lc_(r.NotifyEmail)) >= 0 || !lgMailOk_(em)) return;
      if (!subs) { try { subs = chSubs_(); } catch (e) { subs = {}; } }
      if ((subs[club] || []).some((x) => x.e === em && x.kinds.indexOf('e') >= 0 && (!starter || x.mine.indexOf('f') >= 0))) return;   // ⚔ already sends this final
      const opp = reps.find((x) => norm_(x.ClubID) === oid), oppName = (opp ? lgWho_(opp) : 'Club') + ' · ' + oid, won = my > th;
      const head = (won ? '✅ Your ' + club + ' beat ' : '❌ Your ' + club + ' lost to ') + oppName + ', ' + (won ? my + '-' + th : th + '-' + my);
      const why = g.ok ? '✅ It counts for both teams: a ' + (won ? 'win' : 'loss') + ' for the <b>' + lgH_(lgTeam_(city)) + '</b>' + (g.half ? ' (the winner got half a win: a 3★+ gap)' : '') + '.'
        : '➖ This one <b>didn\'t count</b>: ' + (starter ? (((D.used || {})[club] || 0) >= cap ? 'your club had already started its ' + cap + ' games today.' : 'you\'d already played that club as many times as today allows.') : 'that club had already used its games against your squad today.');
      const mine = (D.used || {})[club] || 0, left = Math.max(0, cap - mine);
      const rec = (k) => { const w = D[k] || 0, n = D[k + 'g'] || 0; return (Math.round(w * 2) / 2) + '-' + Math.max(0, Math.round((n - w) * 2) / 2); };
      const day = '<div style="background:#15264a;border:1px solid #2a3c66;border-radius:10px;padding:10px 12px;margin:12px 0">' +
        '<div style="font-size:13px;color:#aab5cd;margin:0 0 4px">Game ' + (di + 1) + ' of the series, so far today</div>' +
        '<div style="font-size:17px;font-weight:800">' + lgH_(lgTeam_(city)) + ' ' + rec(side) + ' <span style="color:#aab5cd;font-weight:400">(' + pc(D[side + 'p'], D[side + 'g']) + ')</span> · ' +
        lgH_(lgTeam_(oc)) + ' ' + rec(other) + ' <span style="color:#aab5cd;font-weight:400">(' + pc(D[other + 'p'], D[other + 'g']) + ')</span></div>' +
        '<div style="font-size:13px;color:#aab5cd;margin:4px 0 0">The team that wins more of today\'s games takes the day. Your club has started ' + Math.min(cap, mine) + ' of ' + cap + (left ? ': <b style="color:#f4ebd9">' + left + ' left</b> to start today.' : '. That\'s all it can start today.') + '</div></div>';
      const html = lgWrap_('<div style="display:inline-block;background:#15264a;border:1px solid #2a3c66;border-radius:6px;padding:4px 10px;font-weight:800;color:#f2b705;margin:0 0 10px">⚾ Lockout League · ' + lgH_(lgTeam_(norm_(s.Away))) + ' at ' + lgH_(lgTeam_(norm_(s.Home))) + '</div>' +
        '<div style="font-size:13px;color:#aab5cd;margin:0 0 2px">Final · ' + (starter ? 'you started it' : 'they started it') + ' · game ' + lgH_(g.gid) + '</div><div style="font-size:21px;font-weight:900;margin:0 0 8px">' + lgH_(head) + '</div>' +
        '<p style="margin:0">' + why + '</p>' + day + (function () { try { return chBox_(g.gid, club, true) || ''; } catch (e) { return ''; } })() +
        '<p style="margin:14px 0 6px">' + chBtn_(watchUrl_(g.gid), '▶ Watch the replay') + ' <a href="' + LG_SITE_ + '#today" style="color:#f2b705;margin-left:8px">League Central</a></p>' + (lgTrial_() ? '<p style="margin:8px 0 0;color:#aab5cd;font-size:13px">🧪 Trial run: play when you can, and ask questions anytime.</p>' : ''), em);
      try { if (lgSendMail_(em, '⚾ [Lockout League] Final: ' + head.replace(/^\S+ /, ''), html, head + '. Replay: ' + watchUrl_(g.gid))) sent++; }
      catch (e) { log_('system', 'League game email failed', String(e && e.message || e).slice(0, 200)); }
    });
  });
  if (sent) log_('system', 'League game emails', sent + ' sent');
  return sent;
}

// Post to the league's Discord channel as the bot (script property LEAGUE_CHANNEL; menu ⚾ Set the League channel).
function lgSend_(content, ping) {
  const pr = botProps_(), ch = norm_(pr.getProperty('LEAGUE_CHANNEL'));
  if (!ch) { log_('system', 'League post skipped (no LEAGUE_CHANNEL)', String(content).slice(0, 200)); return; }
  const worker = norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
  const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/send', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    payload: JSON.stringify({ secret: norm_(pr.getProperty('BOT_SECRET')), channel_id: ch, body: { content: String(content).slice(0, 1990), allowed_mentions: { parse: ping ? ['users'] : [] } } }) });
  if (r.getResponseCode() !== 200) log_('system', 'League post failed', r.getResponseCode() + ': ' + r.getContentText().slice(0, 200));
}
const lgT_ = (ms, f) => '<t:' + Math.floor(ms / 1000) + ':' + (f || 'f') + '>';

// Every minute from tick(): sleeps until something is due (draw, open, a 10-minute count while a window is live).
function lgTick_() {
  const sp = PropertiesService['getScriptProperties'](), now = Date.now();
  if (sp.getProperty('LG_PROMO_V') !== '2') { sp.setProperty('LG_PROMO_V', '2'); try { publishLeague_(); } catch (e) { } }   // Dec 7: Slip announced the league (promo on)
  if (sp.getProperty('LG_MIDNIGHT_V') !== '1') {   // v4.03: move drawn/open series from noon ET to midnight ET once
    sp.setProperty('LG_MIDNIGHT_V', '1'); sp.deleteProperty('LG_NEXT');
    try { const t0 = lgSeries_(); t0.rows.forEach((s) => { const w = Number(s.Window), st = norm_(s.Status); if (st !== 'final' && Number(s.Start) !== lgWinStart_(w)) { s.Start = lgWinStart_(w); writeRow_(t0, s); } }); log_('system', 'League', 'game days moved to midnight to midnight ET'); } catch (e) { log_('system', 'League midnight move failed', String(e && e.message || e).slice(0, 200)); }
  }
  try { lgNote2Tick_(); } catch (e) { log_('system', 'SBMLB update failed', String(e && e.message || e).slice(0, 200)); }   // 📣 one-time update (v4.08)
  if (now < Number(sp.getProperty('LG_NEXT') || 0)) return;
  const k = Math.max(0, lgWinAt_(now)), drawFor = now >= lgWinStart_(k + 1) - LG_DRAW_EARLY_MS_ ? k + 1 : now >= LG_OPENING_ - LG_DRAW_EARLY_MS_ ? k : -1;
  if (drawFor < 0) { sp.setProperty('LG_NEXT', String(Math.min(LG_OPENING_ - LG_DRAW_EARLY_MS_, now + 6 * 36e5))); return; }
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return;
  let changed = false;
  try {
    let reps = lgReps_().rows.filter((r) => norm_(r.City)), t = lgSeries_();
    // 1) the draw for the next window
    for (let w = Math.max(0, k); w <= drawFor; w++) {
      if (t.rows.some((s) => Number(s.Window) === w)) continue;
      const placed = lgPlaceFA_();
      if (placed.length) {
        reps = lgReps_().rows.filter((r) => norm_(r.City));
        lgFAPost_(placed, w, false);
      }
      const active = LG_CITIES_.filter((c) => lgOf_(reps, c).length).map((c) => c.city);
      LG_TDIV_ = lgTempDivs_(active);   // 🧩
      const D = lgDraw_(w, active, t.rows);
      const fresh = lgStarsNow_(reps.filter((r) => active.indexOf(norm_(r.City)) >= 0).map((r) => norm_(r.ClubID)));
      const lockR = (city) => { const o = {}; lgOf_(reps, { city }).forEach((r) => { const id = norm_(r.ClubID); o[id] = fresh[id] != null ? fresh[id] : norm_(r.Stars) === '' ? null : Number(r.Stars); }); return o; };
      const ownR = (pr) => { const o = {}; reps.filter((r) => pr.indexOf(norm_(r.City)) >= 0).forEach((r) => { o[norm_(r.ClubID)] = lgOwnKey_(r); }); return o; };
      D.pairs.forEach((p, i) => appendRow_(t, { Window: w, SeriesID: 'S' + (w + 1) + '-' + (i + 1), Start: lgWinStart_(w), Home: p[0], Away: p[1], Status: 'drawn', Games: '[]', Days: '', Posted: '', Rosters: JSON.stringify({ h: lockR(p[0]), a: lockR(p[1]), o: ownR(p) }) }));
      log_('system', 'League draw', 'Series ' + (w + 1) + ': ' + D.pairs.map((p) => p.join(' vs ')).join(', ') + (D.bye ? ' · off: ' + D.bye : ''));
      changed = true;
    }
    // 1b) 🆕 v4.10 newcomers join the series that's already running
    let late = null;
    try { late = lgLateJoin_(Math.max(0, lgWinAt_(now)), now); if (late) changed = true; } catch (e) { log_('system', 'League late join failed', String(e && e.message || e).slice(0, 200)); }
    if (late) reps = lgReps_().rows.filter((r) => norm_(r.City));
    // 2) open, count, close
    const t2 = changed ? lgSeries_() : t;
    t2.rows.forEach((s) => {
      const st = norm_(s.Status), start = Number(s.Start); if (st === 'final' || now < start) return;
      if (st === 'drawn') {
        s.Status = 'open'; changed = true;
        if (!norm_(s.Posted)) {
          const same = t2.rows.filter((x) => Number(x.Window) === Number(s.Window));
          if (same[0] === s) {   // one post per window, listing every series
            const ping = (city) => lgOf_(reps, { city }).filter((r) => lgUid_(r) && norm_(r.NotifyDiscord) !== 'no').map((r) => '<@' + lgUid_(r) + '>').join(' ');
            lgSend_('# ⚾ Series ' + (Number(s.Window) + 1) + ' is open\n' + (lgTrial_() ? '> ' + LG_TRIAL_TXT_ + ' Questions? Ask right here.\n\n' : '') + same.map((x) => '**' + esc_(lgTeam_(x.Away)) + '** @ **' + esc_(lgTeam_(x.Home)) + '**\n-# ' + ping(x.Away) + ' · ' + ping(x.Home)).join('\n') +
              '\n\nEvery day until ' + lgT_(lgEndOf_(start)) + ' is a game (' + lgDaysOf_(start) + ' games): start games against the other team\'s clubs (each club starts up to ' + lgPerDay_() + ' a day, once per opposing club; BigLeague games). Every game counts for both teams: the team that wins more of the day\'s games takes it.\n👉 Who to play: <' + LG_SITE_ + '>', true);
            same.forEach((x) => { x.Posted = 'yes'; });
            // 📧 the series-open emails go out 30 minutes later from lgMailTick_ (one per owner, all their teams)
          }
        }
      }
      lgCount_(s, reps); changed = true;
      try { lgGameMail_(s, reps, s._fresh); } catch (e) { log_('system', 'League game email failed', String(e && e.message || e).slice(0, 200)); }
      if (now >= lgEndOf_(start) + 30 * 60000) {   // 30 minutes' grace for late-listed games
        s.Status = 'final';
        const D = lgJ_(s.Days, []).filter((x) => !x.off), hw = D.filter((x) => x.w === 'h').length, aw = D.filter((x) => x.w === 'a').length;
        lgSend_('🏁 **' + esc_(lgTeam_(s.Away)) + '** ' + aw + ', **' + esc_(lgTeam_(s.Home)) + '** ' + hw + ' · Series ' + (Number(s.Window) + 1) + ' final' + (D.length > 1 && (hw === D.length || aw === D.length) ? ' 🧹 sweep!' : '') + (lgTrial_() ? '\n-# 🧪 Trial run: thanks for playing. Questions or ideas? Ask here or at <https://smallball.club/league/feedback/>' : ''), false);
      }
    });
    t2.rows.forEach((s) => writeRow_(t2, s));
    try { t2.sh.getRange('B:B').setNumberFormat('@'); } catch (e) { }
    if (late) try { lgLateMail_(late, t2.rows, now); } catch (e) { log_('system', 'League late join email failed', String(e && e.message || e).slice(0, 200)); }
  } finally { lock.releaseLock(); }
  if (changed) try { publishLeague_(); } catch (e) { log_('system', 'League publish failed', String(e && e.message || e)); }
  try { lgMailTick_(Date.now()); } catch (e) { log_('system', 'League emails failed', String(e && e.message || e).slice(0, 200)); }
  const S = lgSeries_().rows, live = S.some((s) => norm_(s.Status) === 'open');
  const opens = S.filter((s) => norm_(s.Status) === 'drawn' && Number(s.Start) > now).map((s) => Number(s.Start) + 30000);   // v3.86: wake right when a drawn series opens
  sp.setProperty('LG_NEXT', String(Math.min.apply(null, [now + (live ? 5 * 60000 : 6 * 36e5), lgWinStart_(Math.max(0, lgWinAt_(now)) + 1) - LG_DRAW_EARLY_MS_ + 60000].concat(opens))));
}

// Standings: every decided day is a W or L. Series W-L too.
function lgStandings_(series) {
  const S = {}; LG_CITIES_.forEach((c) => { S[c.city] = { w: 0, l: 0, sw: 0, sl: 0, rd: 0 }; });
  series.forEach((s) => {
    const D = lgJ_(s.Days, []), H = S[s.Home], A = S[s.Away]; if (!H || !A) return;
    D.forEach((d) => { if (!d.done || d.w === 'rain' || !d.w) return; if (d.w === 'h') { H.w++; A.l++; } else { A.w++; H.l++; } H.rd += d.hr - d.ar; A.rd += d.ar - d.hr; });
    if (norm_(s.Status) === 'final') { const hw = D.filter((x) => x.w === 'h').length, aw = D.filter((x) => x.w === 'a').length; if (hw > aw) { H.sw++; A.sl++; } else if (aw > hw) { A.sw++; H.sl++; } }
  });
  return S;
}
// Menu: post this window's series in the league channel again, or set the channel.
function adminLeagueChannel() {
  withUi_((ui) => {
    const cur = norm_(botProps_().getProperty('LEAGUE_CHANNEL'));
    const r = ui.prompt('⚾ League channel', 'The Discord channel ID the bot posts league series in (right-click the channel → Copy Channel ID).' + (cur ? '\nNow: ' + cur : ''), ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const id = norm_(r.getResponseText()).replace(/[^\d]/g, ''); if (!/^\d{15,21}$/.test(id)) return 'That isn\'t a channel ID.';
    botProps_().setProperty('LEAGUE_CHANNEL', id); return '⚾ League posts go to channel ' + id + '.';
  });
}
function adminLeagueCheckNow() { withUi_(() => { PropertiesService['getScriptProperties']().deleteProperty('LG_NEXT'); lgTick_(); return '⚾ League checked and republished.'; }); }

// ===================== ⚾ Lockout League: website sign-up (email), Discord link, series emails =====================
// The league page (docs/league/join/) → the bot's /league/web route (adds the shared secret, limits each address)
// → doPost here with via:'web'. Sign-up: email + team + club → a 6-digit code by email → verified = a rep.
// Each rep's "mail key" is a hash of their email and BOT_SECRET: it signs them in from email links and unsubscribes,
// so nothing secret is stored. Discord: the site shows a link code; /league link:<code> ties the Discord account on.
// Discord reps add an email with /league email:<address> (a code goes to that inbox; they enter it on the site).
const LG_EXTRA_COLS_ = ['Email', 'EmailOK', 'NotifyEmail', 'NotifyDiscord', 'LinkCode'];
const LG_ALL_COLS_ = LG_COLS_.concat(LG_EXTRA_COLS_);
// A tab with every column in cols: any that an older tab is missing are added to its header once (League Reps, Squads).
function tabX_(tab, cols) {
  const sh = sheet_(tab, cols), head = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(norm_);
  const miss = cols.filter((c) => head.indexOf(c) < 0);
  if (miss.length) sh.getRange(1, head.filter(String).length + 1, 1, miss.length).setValues([miss]).setFontWeight('bold');
  return readTable_(tab, cols);
}
function lgRepsX_() { return tabX_(LG_TAB_, LG_ALL_COLS_); }   // League Reps with the email columns
const lgMailOk_ = (e) => /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,}$/i.test(e);
function lgKey_(email, scope) {   // scope: 'league' (default) or 'cfb', so one key can't sign in to the other
  const raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, lc_(email) + '|' + norm_(botProps_().getProperty('BOT_SECRET')) + '|' + (scope || 'league'), Utilities.Charset.UTF_8);
  return Utilities.base64EncodeWebSafe(raw).replace(/=+$/, '').slice(0, 22);
}
const lgLink_ = (email) => LG_SITE_ + 'join/#e=' + encodeURIComponent(lc_(email)) + '&k=' + lgKey_(email);
// 📧 Code limits: one code a minute and 5 every 6 hours per address, and codes stop while fewer than 150 of the day's
// emails are left, so the series alerts always have room.
function lgCodeGate_(email) {
  const C = CacheService.getScriptCache();
  if (C.get('lgcd:' + email)) fail_('We just sent a code to that address. Give it a minute (check spam too).');
  const n = Number(C.get('lgcn:' + email) || 0); if (n >= 5) fail_('That address has had 5 codes in the last few hours. Try again later.');
  if (!mailViaBot_() && MailApp.getRemainingDailyQuota() < 150) fail_('The league has sent all the codes it can today. Try again tomorrow, or sign up with /league in Discord.');
  C.put('lgcd:' + email, '1', 60); C.put('lgcn:' + email, String(n + 1), 21600);
}
function lgCode_() { return String(100000 + Math.floor(Math.random() * 900000)); }
// 📧 Shared by the League and the CFB Playoff: each passes its own look (B: from, head, bar, link(email), page).
const LG_MAIL_ = { from: 'SmallBall MLB Lockout League', head: '⚾ SmallBall MLB Lockout League', bar: '#c8102e', link: (e) => lgLink_(e), page: 'Your team page and email settings', code: 'Your Lockout League code: ' };
// 📧 v3.49: with MAIL_VIA = bot, every email goes out from alerts@smallball.club through the bot (Cloudflare Email Service);
// anything the bot can't send (not set up yet, a recipient Cloudflare won't take on the free plan) goes through Google as before.
function lgSendMail_(to, subject, html, text, from, opt) {
  if (mailViaBot_()) {
    const r = botMail_(to, subject, html, text, from || LG_MAIL_.from, opt);
    if (r.ok) return r.id ? String(r.id) : true;   // v3.51: the bot's message id (truthy), so ⚔ Challenged can thread its final
    log_('system', 'Email sent by Google instead', (r.code || '') + ' ' + String(r.why || '').slice(0, 120));
  }
  if (MailApp.getRemainingDailyQuota() < 5) { log_('system', 'Email skipped (daily quota)', to.replace(/(.).*@/, '$1…@')); return false; }
  MailApp.sendEmail({ to: to, subject: subject, htmlBody: html, body: text || subject, name: from || LG_MAIL_.from });
  return true;
}
function mailViaBot_() { try { return norm_(botProps_().getProperty('MAIL_VIA')).toLowerCase() === 'bot'; } catch (e) { return false; } }
function mailWorker_() { return (norm_(botProps_().getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev').replace(/\/$/, ''); }
// One email through the bot's /mail route. opt: { replyTo, inReplyTo, references, unsub }. → { ok, id } or { ok: false, code, why }.
function botMail_(to, subject, html, text, name, opt) {
  const secret = norm_(botProps_().getProperty('BOT_SECRET')); if (!secret) return { ok: false, code: 'NO_SECRET', why: 'No bot secret.' };
  const o = opt || {};
  try {
    const r = UrlFetchApp.fetch(mailWorker_() + '/mail', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ secret: secret, to: to, subject: subject, html: html || '', text: text || '', name: name || 'SmallBall.club',
        replyTo: o.replyTo || '', inReplyTo: o.inReplyTo || '', references: o.references || '', unsub: o.unsub || '' }) });
    let j = {}; try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) { j = {}; }
    if (r.getResponseCode() === 200 && j.ok) return { ok: true, id: j.id || '' };
    return { ok: false, code: j.code || ('HTTP ' + r.getResponseCode()), why: j.why || '' };
  } catch (e) { return { ok: false, code: 'FETCH', why: String(e && e.message || e) }; }
}
// What a /mail failure means, in plain words for the menu.
function mailWhy_(r) {
  const c = String(r.code || '');
  if (c === 'NO_BINDING' || c === 'HTTP 404') return 'The bot doesn\'t have email yet: paste the new bot file and add the EMAIL binding (Send email) in Cloudflare.';
  if (c === 'NO_SECRET' || c === 'HTTP 403') return 'The bot and this script don\'t share a secret yet (🤖 Discord bot keys).';
  if (c === 'E_RECIPIENT_NOT_ALLOWED') return 'Cloudflare only sends to verified addresses until the account is on Workers Paid. Upgrade, or verify this address in Email Routing.';
  if (c === 'E_SENDER_NOT_VERIFIED' || c === 'E_SENDER_DOMAIN_NOT_AVAILABLE') return 'smallball.club isn\'t set up as a sending domain in Cloudflare Email Service yet.';
  if (c === 'E_DAILY_LIMIT_EXCEEDED' || c === 'E_RATE_LIMIT_EXCEEDED') return 'Cloudflare\'s sending limit was hit. Try again later.';
  return 'It didn\'t go through (' + c + (r.why ? ': ' + r.why : '') + ').';
}
function adminMailVia() {
  withUi_((ui) => {
    const on = mailViaBot_();
    const r = ui.alert('📧 Send from alerts@smallball.club', (on ? 'Emails now come from alerts@smallball.club (Google sends any the bot can\'t).\n\nSwitch back to sending everything from Google?' :
      'Emails now come from Google (this script\'s account).\n\nSwitch to alerts@smallball.club? Run 📧 send me a test first. Any email the bot can\'t send still goes out through Google.'), ui.ButtonSet.YES_NO);
    if (r !== ui.Button.YES) return '';
    botProps_().setProperty('MAIL_VIA', on ? 'google' : 'bot');
    return on ? '📧 Back to Google.' : '📧 Emails now go out from alerts@smallball.club.';
  });
}
function adminMailTest() {
  withUi_((ui) => {
    const p = ui.prompt('📧 Test alerts@smallball.club', 'Send a test email from alerts@smallball.club to which address?', ui.ButtonSet.OK_CANCEL);
    if (p.getSelectedButton() !== ui.Button.OK) return '';
    const e = lc_(p.getResponseText()); if (!lgMailOk_(e)) return 'That doesn\'t look like an email address.';
    const html = mailWrap_(AL_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 8px">📧 It works</div><p style="margin:0">This came from <b>alerts@smallball.club</b> through the SmallBall bot. ' +
      (mailViaBot_() ? 'Every SmallBall.club email is already switched to this address.' : 'Switch it on with 📧 Email: send from alerts@smallball.club.') + '</p>', '');
    const r = botMail_(e, '📧 Test from alerts@smallball.club', html, 'This came from alerts@smallball.club through the SmallBall bot.', 'SmallBall.club');
    return r.ok ? '📧 Sent from alerts@smallball.club. Check ' + e + ' (and spam).' + (r.id ? ' (id ' + r.id + ')' : '') : '📧 Not sent. ' + mailWhy_(r);
  });
}
const mailWrap_ = (B, inner, email) => '<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;background:#0e1b33;color:#f4ebd9;border-radius:14px;overflow:hidden">' +
  '<div style="background:' + B.bar + ';padding:12px 16px;font-weight:800;font-size:18px">' + B.head + '</div><div style="padding:16px">' + inner + '</div>' +
  (email ? '<div style="padding:10px 16px;font-size:12px;color:#aab5cd;border-top:1px solid #2a3c66"><a style="color:#f2b705;font-weight:700" href="' + B.link(email) + (/\/alerts\//.test(B.link(email)) ? '&go=mail' : '') + '">📧 Turn emails on or off</a> · <a style="color:#aab5cd" href="' + B.link(email) + '&unsub=1">Unsubscribe from ' + (/\/alerts\//.test(B.link(email)) ? 'all SmallBall.club alert emails' : 'these emails') + '</a></div>' : '') + '</div>';   // 📧 v4.20 (Slip, Dec 19: one obvious place to turn emails on and off)
const lgWrap_ = (inner, email) => mailWrap_(LG_MAIL_, inner, email);
const lgH_ = (s) => norm_(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function lgSendCode_(email, code, why, B) {
  B = B || LG_MAIL_;
  return lgSendMail_(email, B.code + code, mailWrap_(B, '<p style="margin:0 0 10px">' + lgH_(why) + '</p><p style="font-size:34px;font-weight:900;letter-spacing:6px;margin:8px 0;color:#f2b705">' + code + '</p><p style="color:#aab5cd;font-size:13px">Type it on the page you came from. It works for 30 minutes. Didn\'t ask for this? Ignore this email.</p>', ''), 'Your code: ' + code, B.from);
}
function lgRepView_(r) {
  const c = lgCity_(r.City);
  return { team: c ? c.team : norm_(r.City), city: norm_(r.City), club: norm_(r.Club), id: norm_(r.ClubID), stars: norm_(r.Stars), cap: norm_(r.Captain) ? 1 : 0, discord: !!lgUid_(r),
    link: lgUid_(r) ? '' : norm_(r.LinkCode), email: norm_(r.Email), emailOn: norm_(r.NotifyEmail) !== 'no', emailDaily: ['no', 'series'].indexOf(lc_(r.NotifyEmail)) < 0, discordOn: norm_(r.NotifyDiscord) !== 'no' };
}
function lgWeb_(p) {
  const C = CacheService.getScriptCache(), email = lc_(p.email), act = norm_(p.do);
  try {
    if (!lgMailOk_(email)) fail_('That email address doesn\'t look right.');
    if (act === 'start' || act === 'login') {   // send a code (sign up with team + club, or just sign in)
      const t = lgRepsX_(), mine = t.rows.find((r) => lc_(r.Email) === email && norm_(r.EmailOK));
      const pend = { code: lgCode_(), tries: 0 };
      if (act === 'start' && mine) fail_('That email already reps a team. Sign in below, then claim more teams from your team page.');
      if (act === 'start') {
        const city = lgCity_(p.city), club = norm_(p.club).replace(/[^\d]/g, '');
        if (!city) fail_('Pick your team.');
        if (!/^\d{1,9}$/.test(club)) fail_('Type your club\'s ID (the number on its SmallBall club page).');
        const info = lgClub_(club);
        const taken = t.rows.find((r) => norm_(r.ClubID) === club); if (taken) fail_('Club ' + club + ' already reps the ' + lgTeam_(taken.City) + '.');
        lgCanAdd_(t.rows, { ownerId: info.ownerId }, city);
        if (!lgIsFA_(city) && lgOf_(t.rows, city).length >= lgCap_()) fail_('The ' + city.team + ' are full. Try your second-favorite team.');
        Object.assign(pend, { city: city.city, club: club, name: info.name, stars: info.stars, ownerId: info.ownerId, owner: info.owner });
      } else if (!mine) fail_('No rep uses that email yet. Sign up below, or in Discord type /league email:' + email);
      lgCodeGate_(email);
      C.put('lgv:' + email, JSON.stringify(pend), 1800);
      lgSendCode_(email, pend.code, pend.club ? (pend.city === LG_FA_.city ? 'Here\'s your code to put club ' + pend.club + ' on the waiting list.' : 'Here\'s your code to rep the ' + lgTeam_(pend.city) + ' with club ' + pend.club + '.') : 'Here\'s your code to sign in to your team page.');
      return { ok: true, sent: true };
    }
    if (act === 'verify') {
      const raw = C.get('lgv:' + email); if (!raw) fail_('That code ran out. Ask for a new one.');
      const pend = JSON.parse(raw);
      if (norm_(p.code) !== pend.code) { pend.tries++; if (pend.tries >= 5) C.remove('lgv:' + email); else C.put('lgv:' + email, JSON.stringify(pend), 1800); fail_('That code isn\'t right.'); }
      C.remove('lgv:' + email);
      const lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        const t = lgRepsX_();
        if (pend.uid) {   // a Discord rep adding their email (/league email:)
          const mineU = t.rows.filter((r) => lgUid_(r) === pend.uid); if (!mineU.length) fail_('Your Discord account isn\'t repping a team any more.');
          if (t.rows.some((r) => mineU.indexOf(r) < 0 && lc_(r.Email) === email && lgUid_(r) && lgUid_(r) !== pend.uid)) fail_('Another rep already uses that email.');
          mineU.forEach((row) => { Object.assign(row, { Email: email, EmailOK: 'yes', NotifyEmail: 'yes' }); writeRow_(t, row); });
        } else if (pend.club) {   // a new rep from the website
          if (t.rows.some((r) => norm_(r.ClubID) === pend.club)) fail_('That club signed up a moment ago. Refresh the page.');
          const city = lgCity_(pend.city), L = lgOf_(t.rows, city);
          lgCanAdd_(t.rows, { email: email, ownerId: pend.ownerId }, city);
          if (!lgIsFA_(city) && L.length >= lgCap_()) fail_('The ' + city.team + ' filled up. Try another team.');
          lgAddWeb_(t, email, city, pend);
          try { t.sh.getRange('D:D').setNumberFormat('@'); t.sh.getRange('G:G').setNumberFormat('@'); } catch (e) { }
          log_('web:' + email.replace(/(.).*@/, '$1…@'), 'League', 'joined ' + city.city + ' with ' + pend.club);
        }
      } finally { lock.releaseLock(); }
      try { publishLeague_(); } catch (e) { }
      return lgMe_(email);
    }
    if (norm_(p.k) !== lgKey_(email)) fail_('Sign in again: your link ran out.');
    if (act === 'me') return lgMe_(email);
    if (act === 'add') {   // a signed-in rep claims another team (no new code: the mail key proves the email)
      const city = lgCity_(p.city), club = norm_(p.club).replace(/[^\d]/g, '');
      if (!city) fail_('Pick a team.');
      if (!/^\d{1,9}$/.test(club)) fail_('Type the club\'s ID (the number on its SmallBall club page).');
      const info = lgClub_(club);
      const lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        const t = lgRepsX_(), first = t.rows.find((r) => lc_(r.Email) === email); if (!first) fail_('No rep uses that email.');
        const taken = t.rows.find((r) => norm_(r.ClubID) === club); if (taken) fail_('Club ' + club + ' already reps the ' + lgTeam_(taken.City) + '.');
        lgCanAdd_(t.rows, { email: email, uid: lgUid_(first), ownerId: info.ownerId }, city);
        if (!lgIsFA_(city) && lgOf_(t.rows, city).length >= lgCap_()) fail_('The ' + city.team + ' are full. Try another team.');
        lgAddWeb_(t, email, city, { club: club, name: info.name, stars: info.stars, ownerId: info.ownerId, owner: info.owner }, first);
      } finally { lock.releaseLock(); }
      try { publishLeague_(); } catch (e) { }
      return lgMe_(email);
    }
    if (act === 'prefs' || act === 'unsub') {
      const t = lgRepsX_(), rowsE = t.rows.filter((r) => lc_(r.Email) === email); if (!rowsE.length) fail_('No rep uses that email.');
      rowsE.forEach((row) => {
        row.NotifyEmail = act === 'unsub' ? 'no' : p.emailOn === false || p.emailOn === 'false' ? 'no' : p.emailOn === 'series' ? 'series' : 'yes';   // 'series' = no daily emails
        if (act === 'prefs') row.NotifyDiscord = p.discordOn === false || p.discordOn === 'false' ? 'no' : 'yes';
        writeRow_(t, row);
      });
      return lgMe_(email);
    }
    if (act === 'leave') {
      const lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        const t = lgRepsX_(), rowsE = t.rows.filter((r) => lc_(r.Email) === email); if (!rowsE.length) fail_('No rep uses that email.');
        const row = rowsE.length === 1 ? rowsE[0] : rowsE.find((r) => norm_(r.City) === norm_(p.city)); if (!row) fail_('Pick which team to step down from.');
        t.sh.deleteRow(row._row);
        if (norm_(row.Captain)) { const t2 = lgRepsX_(), next = lgOf_(t2.rows, { city: norm_(row.City) })[0]; if (next) { next.Captain = 'yes'; writeRow_(t2, next); } }
      } finally { lock.releaseLock(); }
      try { publishLeague_(); } catch (e) { }
      const still = lgMe_(email); return still.ok ? Object.assign(still, { left: true }) : { ok: true, left: true, none: true };
    }
    fail_('Unknown request.');
  } catch (e) { return { ok: false, error: e.userFacing ? e.message : 'Something went wrong on our end. Try again in a minute.' }; }
}
function lgMe_(email) {
  const rows = lgRepsX_().rows.filter((r) => lc_(r.Email) === email);
  return rows.length ? { ok: true, email: email, k: lgKey_(email), rep: lgRepView_(rows[0]), reps: rows.map(lgRepView_), max: lgMaxTeams_() } : { ok: false, error: 'No rep uses that email.' };
}
// A website rep's new row. Extra teams share the first row's Discord link, link code and alert switches.
function lgAddWeb_(t, email, city, x, first) {
  const L = lgOf_(t.rows, city), f = first || t.rows.find((r) => lc_(r.Email) === email);
  appendRow_(t, { DiscordID: f ? norm_(f.DiscordID) : '', Discord: f ? norm_(f.Discord) : '', City: city.city, ClubID: x.club, Club: x.name, Stars: x.stars, OwnerID: x.ownerId, Owner: x.owner, Captain: L.length || lgIsFA_(city) ? '' : 'yes', Joined: now_(),
    Email: email, EmailOK: 'yes', NotifyEmail: f ? (norm_(f.NotifyEmail) || 'yes') : 'yes', NotifyDiscord: f ? (norm_(f.NotifyDiscord) || 'yes') : 'yes',
    LinkCode: f && lgUid_(f) ? '' : f && norm_(f.LinkCode) ? norm_(f.LinkCode) : 'LG-' + Utilities.getUuid().replace(/-/g, '').slice(0, 6).toUpperCase() });
  try { t.sh.getRange('A:A').setNumberFormat('@'); t.sh.getRange('D:D').setNumberFormat('@'); t.sh.getRange('G:G').setNumberFormat('@'); } catch (e) { }
}
// /league link:<code> (website rep → Discord) and /league email:<address> (Discord rep → email).
function lgBotLink_(p, me) {
  let n2 = 1;
  const code = norm_(p.link).toUpperCase().replace(/\s/g, '');
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const t = lgRepsX_();
    const rowsC = t.rows.filter((r) => norm_(r.LinkCode).toUpperCase() === code && !lgUid_(r)); if (!rowsC.length) fail_('That link code isn\'t right (it\'s on your team page on the website, like LG-7KQ2A9).');
    const have = t.rows.filter((r) => lgUid_(r) === me.uid && rowsC.indexOf(r) < 0);
    if (have.length + rowsC.length > lgMaxTeams_()) fail_('That would put your Discord account on more than ' + lgMaxTeams_() + ' teams.');
    if (have.some((h) => rowsC.some((r) => norm_(r.City) === norm_(h.City)))) fail_('Your Discord account already reps one of those teams.');
    const row = rowsC[0]; n2 = rowsC.length + have.length;
    rowsC.forEach((r) => { Object.assign(r, { DiscordID: me.uid, Discord: me.name, LinkCode: '' }); writeRow_(t, r); });
    try { t.sh.getRange('A:A').setNumberFormat('@'); } catch (e) { }
    log_('discord:' + me.uid, 'League', 'linked ' + row.City + ' (' + norm_(row.ClubID) + ')');
  } finally { lock.releaseLock(); }
  try { publishLeague_(); } catch (e) { }
  return '🔗 Linked! Your Discord account now reps ' + (n2 > 1 ? 'your ' + n2 + ' teams' : 'your team') + '. You\'ll get pinged when your series open.';
}
function lgBotEmail_(p, me) {
  const email = lc_(p.email); if (!lgMailOk_(email)) fail_('That email address doesn\'t look right.');
  const row = lgRepsX_().rows.find((r) => lgUid_(r) === me.uid); if (!row) fail_('Rep a team first: `/league city:<team> club:<club ID>`.');   // the code adds the email to all your teams
  const pend = { code: lgCode_(), tries: 0, uid: me.uid };
  lgCodeGate_(email);
  CacheService.getScriptCache().put('lgv:' + email, JSON.stringify(pend), 1800);
  lgSendCode_(email, pend.code, 'Here\'s your code to get Lockout League emails for the ' + lgTeam_(row.City) + '.');
  return '📧 We sent a 6-digit code to that address. Type it on the league page: ' + LG_SITE_ + 'join/#verify=' + encodeURIComponent(email);
}
// 📧 Series-open email for each rep who wants them: who to play, when, and a Play button for each opposing club.
// ===================== 📧 League owner emails (Slip, Dec 13): series open, daily game day, 4-hour reminder, final =====================
// "Give me a sample email for daily games to be played and status of a series ... we need to dial those in." Mockups
// approved Dec 13 ("Build it out"), with the first email made simpler. One email per owner covers all their teams.
// - Day 1 of a series, 30 min after noon ET: 🆕 series open (your games today, 3 steps, the day-by-day calendar).
// - Every later day, 30 min after noon ET: ⚾ game day (series score, yesterday, your games today, today so far, your squad).
// - 4 hours before a day ends: ⏰ reminder, only to owners with a club that hasn't started a game that day.
// - When a series is final: 🏁 final (game by game, your squad, division standings, next series).
// Rep column NotifyEmail: 'no' = no emails, 'series' = series open + final only, anything else = all of them.
// Up to LEAGUE_PER_DAY a day is the most a club can count, never a must (Slip: "They don't HAVE to play 3 games a day").
const LG_MAIL_GRACE_MS_ = 7 * 36e5, LG_REMIND_MS_ = 4 * 36e5;   // v4.03: days start at midnight ET, so the day's email goes at 7 AM ET (reminder 8 PM ET)
// 🧪 Trial run (Slip, Dec 15): "really remind everyone that this is a trial run. if you forget to play or don't get used to it off the bat,
// thats fine. Play when you remember, ask questions, these first few weeks are getting our feet under us." On unless script property
// LEAGUE_TRIAL is 'no' (menu ⚾ League: trial-run note on/off); league.json's trial flag turns the site's and the Club Kit's notes on and off too.
function lgTrial_() { return PropertiesService['getScriptProperties']().getProperty('LEAGUE_TRIAL') !== 'no'; }
const LG_TRIAL_TXT_ = '🧪 Trial run: forgot to play, or still getting the hang of it? That\'s fine. Play when you remember, and ask questions anytime. These first few weeks are about getting our feet under us.';
const lgTrialBox_ = () => !lgTrial_() ? '' : '<div style="background:#10301d;border:1px solid #22c55e;border-radius:12px;padding:12px;margin:0 0 14px;font-size:15px;line-height:1.45;color:#e6ffe9"><b style="color:#fff">🧪 This is a trial run.</b> ' +
  'Forgot to play, or still getting the hang of it? That\'s fine. <b style="color:#fff">Play when you remember</b>, and ask questions anytime in Discord or on the <a style="color:#f2b705" href="https://smallball.club/league/feedback/">feedback page</a>. ' +
  'These first few weeks are about getting our feet under us.</div>';
const lgEt_ = (ms, f) => Utilities.formatDate(new Date(ms), 'America/New_York', f || 'EEE MMM d, h:mm a') + ' ET';
const lgPct_ = (n) => (Number(n) / 1000).toFixed(3).replace(/^0/, '');
const lgHalf_ = (n) => { n = Number(n) || 0; const f = Math.floor(n); return n - f >= 0.5 ? (f ? f + '½' : '½') : String(f); };   // v4.36: 2.5 wins → 2½
const lgShort_ = (city) => { const t = lgTeam_(city); return t === 'Athletics' ? t : t.replace(/^(New York|Los Angeles|Chicago|St\. Louis|Kansas City|Tampa Bay|San Diego|San Francisco|[A-Z][a-z]+) /, ''); };
const LGM_ = {
  st: (n) => n == null || n === '' ? '' : ' <span style="background:#3a2a00;color:#ffd75e;border-radius:5px;padding:0 5px;font-size:12px">' + lgH_(n) + '★</span>',
  btn: (href, label, bg) => '<a href="' + href + '" style="display:inline-block;background:' + (bg || '#c8102e') + ';color:#fff;text-decoration:none;font-weight:800;padding:9px 16px;border-radius:999px;white-space:nowrap">' + label + '</a>',
  box: (title, inner, bg, edge) => '<div style="background:' + (bg || '#15264a') + ';border:' + (edge || '1px solid #2a3c66') + ';border-radius:12px;padding:12px;margin:0 0 12px">' +
    (title ? '<div style="font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:' + (edge ? '#f2b705' : '#aab5cd') + ';margin:0 0 8px">' + title + '</div>' : '') + inner + '</div>',
  dot: (x, label) => x === 'W' ? '<span style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:#22c55e;color:#04210f;font-weight:900;font-size:12px">W</span>'
    : x === 'L' ? '<span style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:#7a1d2b;color:#fff;font-weight:900;font-size:12px">L</span>'
    : x === 'R' ? '<span style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:#2a3c66;color:#aab5cd;font-weight:900;font-size:11px" title="rainout">☔</span>'
    : '<span style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;border:2px dashed #2a3c66;color:#aab5cd;font-size:10px">' + label + '</span>',
  num: (n) => '<span style="display:inline-block;width:28px;height:28px;line-height:28px;text-align:center;border-radius:50%;background:#f2b705;color:#0e1b33;font-weight:900;margin-right:10px">' + n + '</span>',
  td: 'padding:9px 0;border-top:1px solid #2a3c66',
  play: (mine, opp) => 'https://play.smallball.com/?sbx_as=' + encodeURIComponent(mine) + '#/team/' + encodeURIComponent(opp),
};
// The owners who get league emails: one entry per verified address, with every rep row (team) of theirs.
function lgMailOwners_(reps) {
  const by = {};
  reps.forEach((r) => {
    const e = lc_(r.Email); if (!e || !norm_(r.EmailOK) || norm_(r.NotifyEmail) === 'no' || !lgMailOk_(e)) return;
    const c = lgCity_(r.City); if (!c || c.id === 'fa') return;
    (by[e] = by[e] || { email: e, daily: true, rows: [] }).rows.push(r);
    if (lc_(r.NotifyEmail) === 'series') by[e].daily = false;
  });
  return Object.keys(by).map((e) => by[e]);
}
// Everything one owner's club needs to know about its series right now (or at the given day).
function lgView_(s, club, repRows, now) {
  const R = lgRosterOf_(s, repRows), H = norm_(s.Home), A = norm_(s.Away);
  const side = Object.prototype.hasOwnProperty.call(R.h, club) ? 'h' : Object.prototype.hasOwnProperty.call(R.a, club) ? 'a' : '';
  if (!side) return null;
  const other = side === 'h' ? 'a' : 'h', mineR = R[side], oppR = R[other];
  const start = Number(s.Start), end = lgEndOf_(start), nd = lgDaysOf_(start), cap = lgPerDay_();
  const di = Math.max(0, Math.min(nd - 1, Math.floor((now - start) / LG_DAY_MS_)));
  const dayStart = start + di * LG_DAY_MS_, dayEnd = di === nd - 1 ? end : dayStart + LG_DAY_MS_;
  const D = lgJ_(s.Days, []), G = lgJ_(s.Games, []).map((g) => ({ gid: g[0], t: g[1], by: String(g[2]), vs: String(g[3]), br: g[4], vr: g[5], side: g[6] }));
  const res = (d, i) => !d || !d.done || now < (i === nd - 1 ? end : start + (i + 1) * LG_DAY_MS_) ? '' : d.w === 'rain' ? 'R' : d.w === side ? 'W' : d.w === other ? 'L' : '';
  const dots = Array.from({ length: nd }, (_, i) => res(D[i], i));
  const mw = dots.filter((x) => x === 'W').length, tw = dots.filter((x) => x === 'L').length;
  const name = (id) => { const r = repRows.find((x) => norm_(x.ClubID) === String(id)); return r ? lgWho_(r) : 'Club'; };
  const today = G.filter((g) => g.t >= dayStart && g.t < dayEnd);
  const oppIds = Object.keys(oppR), per = Math.ceil(cap / Math.max(1, oppIds.length));
  const mineToday = today.filter((g) => g.by === club), playedN = Math.min(cap, mineToday.length);
  const rows = [];
  oppIds.forEach((o) => {
    const vs = mineToday.filter((g) => g.vs === o).slice(0, per);
    vs.forEach((g) => rows.push({ o, played: true, win: g.br > g.vr, score: g.br + '–' + g.vr, nth: 0 }));
    for (let i = vs.length; i < per; i++) rows.push({ o, played: false, nth: i });
  });
  let left = cap - playedN; const games = rows.filter((x) => x.played || (left-- > 0));
  const squad = Object.keys(mineR).map((c) => { const g = today.filter((x) => x.by === c).slice(0, cap); return { c, name: name(c), stars: mineR[c], n: g.length, w: g.filter((x) => x.br > x.vr).length }; });
  const seriesSquad = Object.keys(mineR).map((c) => { const g = G.filter((x) => x.by === c); return { c, name: name(c), n: g.length, w: g.filter((x) => x.br > x.vr).length }; });
  return { s, club, side, other, me: side === 'h' ? H : A, them: side === 'h' ? A : H, home: H, away: A, start, end, nd, di, dayStart, dayEnd, D, dots, mw, tw,
    G, today: D[di] || {}, yest: di > 0 && dots[di - 1] ? D[di - 1] : null, oppR, mineR, name, games, playedN, cap, squad, seriesSquad, n: Number(s.Window) + 1 };
}
const lgDays3_ = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const lgDow_ = (ms) => Utilities.formatDate(new Date(ms), 'America/New_York', 'EEE');
function lgScoreLine_(V, fin) {
  const me = lgShort_(V.me), them = lgShort_(V.them), a = V.mw, b = V.tw;
  if (fin && !a && !b) return me + ' vs ' + them + ': no games were played';
  if (fin) return a === b ? me + ' and ' + them + ' split ' + a + '–' + b : a > b ? (b === 0 && a === V.nd ? '🧹 ' + me + ' sweep the ' + them + ' ' : me + ' win the series ') + a + '–' + b : me + ' lose the series ' + a + '–' + b;
  if (!a && !b) return me + ' vs ' + them + ': all square';
  return a === b ? me + ' and ' + them + ' are tied ' + a + '–' + b : a > b ? me + ' lead the ' + them + ' ' + a + '–' + b : me + ' trail the ' + them + ' ' + a + '–' + b;
}
function lgGamesBox_(V, title) {
  const rows = V.games.map((g) => '<tr><td style="' + LGM_.td + '">' + lgH_(V.name(g.o)) + ' <span style="color:#aab5cd">· ' + lgH_(g.o) + '</span>' + LGM_.st(V.oppR[g.o]) + (g.nth ? ' <span style="color:#aab5cd;font-size:12px">(game ' + (g.nth + 1) + ' vs them)</span>' : '') + '</td>' +
    '<td style="' + LGM_.td + ';text-align:right">' + (g.played ? '<b style="color:' + (g.win ? '#22c55e' : '#ff8a8a') + '">' + (g.win ? '✅ W ' : 'L ') + g.score + '</b>' : LGM_.btn(LGM_.play(V.club, g.o), '▶ Play')) + '</td></tr>').join('');
  return LGM_.box(title || ('Your games today · club ' + lgH_(V.club) + ' · up to ' + V.cap),
    '<table style="width:100%;border-collapse:collapse;color:#f4ebd9;font-size:15px">' + (rows || '<tr><td>No opposing clubs yet.</td></tr>') + '</table>' +
    '<p style="margin:10px 0 0;font-size:14px;color:#ffb020;font-weight:700">⏰ Today\'s game ends ' + lgEt_(V.dayEnd) + '</p>', '#13284f', '2px solid #f2b705');
}
function lgSquadToday_(V) {
  const T = V.today, my = V.side === 'h' ? T.hp : T.ap, th = V.side === 'h' ? T.ap : T.hp;
  const rows = V.squad.map((q) => '<tr><td style="padding:6px 0;border-top:1px solid #22345c">' + lgH_(q.name) + ' <span style="color:#aab5cd">· ' + lgH_(q.c) + '</span>' + LGM_.st(q.stars) + (q.c === V.club ? ' <span style="color:#aab5cd">(you)</span>' : '') + '</td>' +
    '<td style="padding:6px 0;border-top:1px solid #22345c;text-align:right;white-space:nowrap">' + (q.n ? '<b>' + q.w + '-' + (q.n - q.w) + '</b> <span style="color:#aab5cd">(' + q.n + '/' + V.cap + ')</span>' : '<span style="color:#ffb020;font-weight:700">0/' + V.cap + ' ⏳</span>') + '</td></tr>').join('');
  const myW = V.side === 'h' ? T.h : T.a, thW = V.side === 'h' ? T.a : T.h;
  return LGM_.box('Today so far (live)', '<div style="font-size:18px;font-weight:900;margin:0 0 4px">' + lgH_(lgShort_(V.me)) + ' ' + lgHalf_(myW) + ' · ' + lgH_(lgShort_(V.them)) + ' ' + lgHalf_(thW) + '</div>' +
    '<div style="font-size:14px;color:#aab5cd;margin:0 0 8px">Wins in today\'s games between the two teams. Every game counts for both teams; more wins takes the day.</div>' +
    '<table style="width:100%;border-collapse:collapse;color:#f4ebd9;font-size:14px"><tr><td colspan="2" style="color:#aab5cd;font-weight:700">Your squad</td></tr>' + rows + '</table>');
}
function lgSeriesBox_(V) {
  const lab = (i) => 'G' + (i + 1);
  const meDots = V.dots.map((x, i) => LGM_.dot(x, lab(i))).join(' '), thDots = V.dots.map((x, i) => LGM_.dot(x === 'W' ? 'L' : x === 'L' ? 'W' : x, lab(i))).join(' ');
  let y = '';
  if (V.yest && V.yest.done) {
    const Y = V.yest, mp = V.side === 'h' ? Y.hp : Y.ap, tp = V.side === 'h' ? Y.ap : Y.hp, ys = V.start + (V.di - 1) * LG_DAY_MS_;
    const yg = V.G.filter((g) => g.side === V.side && g.t >= ys && g.t < ys + LG_DAY_MS_), mg = yg.length, mwn = yg.filter((g) => g.br > g.vr).length;
    y = Y.w === 'rain' ? 'Yesterday (Game ' + V.di + '): ☔ rainout, nobody played.' :
      'Yesterday (Game ' + V.di + '): <b style="color:#f4ebd9">' + lgH_(lgShort_(V.me)) + ' ' + lgHalf_(V.side === 'h' ? Y.h : Y.a) + ' – ' + lgHalf_(V.side === 'h' ? Y.a : Y.h) + ' ' + lgH_(lgShort_(V.them)) + '</b> in wins' + (Y.w === V.side ? ', a win.' : ', a loss.') +
      (mg ? ' Your squad started ' + mg + ' game' + (mg === 1 ? '' : 's') + ' and won ' + mwn + '.' : ' Your squad didn\'t start a game.');
  }
  const left = V.nd - V.mw - V.tw - V.dots.filter((x) => x === 'R').length, need = Math.floor(V.nd / 2) + 1;
  const clinch = V.mw < need && V.mw + 1 >= need && V.mw + left >= need ? ' One more win clinches the series.' : '';
  return LGM_.box('Series', '<table style="width:100%;color:#f4ebd9;border-collapse:collapse"><tr><td>' + lgH_(lgTeam_(V.me)) + '</td><td style="text-align:right">' + meDots + '</td></tr>' +
    '<tr><td style="padding-top:6px">' + lgH_(lgTeam_(V.them)) + '</td><td style="text-align:right;padding-top:6px">' + thDots + '</td></tr></table>' +
    (y || clinch ? '<p style="margin:10px 0 0;font-size:14px;color:#aab5cd">' + y + clinch + '</p>' : ''));
}
function lgCalendar_(V) {
  const cells = Array.from({ length: V.nd }, (_, i) => { const hl = i === V.di;
    return '<td style="text-align:center;padding:3px"><div style="background:' + (hl ? '#f2b705' : '#15264a') + ';color:' + (hl ? '#0e1b33' : '#f4ebd9') + ';border-radius:10px;padding:8px 2px;font-weight:800">' + lgDow_(V.start + i * LG_DAY_MS_ + 36e5) + '<div style="font-size:12px;font-weight:600;opacity:.8">Game ' + (i + 1) + '</div></div></td>'; }).join('');
  return '<div style="font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#aab5cd;margin:0 0 6px">This series: ' + V.nd + ' games, one a day</div><table style="width:100%;border-collapse:collapse;margin:0 0 14px"><tr>' + cells + '</tr></table>';
}
const lgFoot_ = '<p style="margin:12px 0 0;font-size:14px"><a style="color:#f2b705" href="https://smallball.club/league/">Live series and standings</a> · <a style="color:#f2b705" href="https://smallball.club/league/feedback/">Give feedback</a></p>';
const lgSep_ = '<div style="border-top:2px solid #2a3c66;margin:18px 0"></div>';
function lgNoteFor_(row, why) { return '<p style="margin:0 0 12px;color:#aab5cd">' + lgH_(lgTeam_(row.City)) + ' · club ' + lgH_(row.ClubID) + ': ' + why + '</p>'; }
// 📲 SB Alerts promo (Slip, Dec 15: "Lockout League emails should contain some promo to get the Small ball Alerts web app and email
// alerts"). Owners whose address already gets SB Alerts on a phone (Email Alerts tab, Push letters) see nothing; email-only readers get
// the phone pitch; everyone else gets both. The link fills in the owner's email and league clubs on the alerts page.
const LG_AL_URL_ = 'https://smallball.club/alerts/';
let LG_AL_ROWS_ = null;
function lgAlertsPromo_(email, clubs, paper) {
  let r = null; try { r = (LG_AL_ROWS_ = LG_AL_ROWS_ || alRows_())[lc_(email)] || null; } catch (e) { r = null; }
  const onMail = !!r && norm_(r.On) !== 'no', onPhone = onMail && !!norm_(r.Push);
  if (onPhone) return '';
  const url = LG_AL_URL_ + '#em=' + encodeURIComponent(lc_(email)) + '&clubs=' + encodeURIComponent((clubs || []).join(','));
  const head = onMail ? 'Put SB Alerts on your phone' : 'Never miss a game day: get SB Alerts';
  const body = onMail ? 'You already get SmallBall.club emails. Add the free <b>SB Alerts</b> app to your Home Screen and your phone buzzes when a Lockout League game is due, a tournament match opens or someone challenges your club.'
    : 'The free <b>SB Alerts</b> app tells you when your clubs have a game to start: Lockout League days, tournament matches, Hill charges. Pick <b>phone alerts, email alerts or both</b>, plus a ☀ Morning Round-Up of everything going on in SmallBall.';
  const ink = paper ? RU_INK_ : '#f4ebd9', mute = paper ? RU_MUTE_ : '#aab5cd', bg = paper ? '#efe6cf' : '#13284f', edge = paper ? '1px solid #cdbf9c' : '1px solid #2a3c66', go = paper ? RU_RED_ : '#1d4ed8';
  return '<table style="width:100%;border-collapse:collapse;background:' + bg + ';border:' + edge + ';border-radius:12px;margin:16px 0 4px"><tr>' +
    '<td style="width:64px;padding:12px 0 12px 12px;vertical-align:top"><img src="' + LG_AL_URL_ + 'img/app-180.png" width="52" height="52" alt="SB Alerts" style="display:block;border-radius:12px"></td>' +
    '<td style="padding:12px;font:14px/1.45 Arial,sans-serif;color:' + ink + '"><div style="font-weight:800;font-size:16px;margin:0 0 4px">📲 ' + head + '</div>' + body +
    '<div style="margin:10px 0 0"><a href="' + url + '" style="display:inline-block;background:' + go + ';color:#fff;text-decoration:none;font-weight:800;padding:8px 14px;border-radius:999px;white-space:nowrap">' + (onMail ? '📲 Add it to my phone' : '🔔 Get SB Alerts') + '</a>' +
    ' <span style="font-size:12px;color:' + mute + '">Free · 2 minutes · works on iPhone and Android</span></div></td></tr></table>';
}
const lgClubsOf_ = (O) => O.rows.map((r) => norm_(r.ClubID)).filter(String);

// 🗞 The Lockout League Round-Up (Slip, Dec 15: "Make a morning round-up style update for the MLB Lockout League that will go out in
// League Emails"): the game-day email (days 2+ of a series) as a newspaper in the Morning Round-Up's look. Ser = this window's
// series rows, all = every series row (standings). LEAGUE_PAPER = no goes back to the plain game-day email.
function lgPaperOn_() { return lc_(norm_(cfg_().LEAGUE_PAPER)) !== 'no'; }
// 🩺 v4.27 (Slip, Dec 19: "a health report for reps, teams, teams needed to fill, and then stats on X mlb clubs started at least
// 1 game. And a total start percentage for each team/series ... goal is both mlb teams start at least one game more days than not"):
// for the series rows given (this window), finished days only (and not days before a late pair joined): per game, how many
// teams started at least 1 league game (any rostered club with a counted or live start that day), and per series each
// team's days with a start. League Central shows the same from league.json (docs/league/index.html health()).
function lgHealth_(ser, reps) {
  const act = lgActive_(reps).length, games = [], rows = [];
  ser.forEach((s) => {
    const R = lgJ_(s.Rosters, null); if (!R || !R.h) return;
    const st = { a: 0, h: 0 }; let n = 0;
    lgJ_(s.Days, []).forEach((d, i) => {
      if (d.off || !d.done) return; n++;
      ['a', 'h'].forEach((k) => { const y = Object.keys(R[k] || {}).some((c) => ((d.used || {})[c] || 0) > 0); if (y) st[k]++; const g = games[i] = games[i] || { y: 0, of: 0 }; g.of++; if (y) g.y++; });
    });
    rows.push({ s, A: norm_(s.Away), H: norm_(s.Home), n, a: st.a, h: st.h });
  });
  const y = rows.reduce((t, r) => t + r.a + r.h, 0), of = rows.reduce((t, r) => t + 2 * r.n, 0);
  return { reps: reps.length, act, need: Math.max(0, LG_CITIES_.length - act), odd: act % 2 === 1, games, rows, pct: of ? Math.round(100 * y / of) : null };
}
// ⚾ v4.34 Best of the SBMLB as sports-page box scores (Slip, Dec 21: "We need differentiation between teams and make this look more
// like a box score sports page reporting games"): each game a headline + line score with the MLB team badge and colour per side,
// winner in bold; each close game day a Wins/Runs box; each series a W/L strip. M = rewatch.json mlb. Shared by the ☀ Round-Up
// and the Lockout League Round-Up. Inline styles only (email).
// v4.36 (Slip, Dec 21: "easy to navigate for youngsters to old folks"): inside SmallBall the league reads in team names and
// owner · club ID, like League Central; rewatch.json carries SBSN's city names and SmallBall club names, so swap them here.
let RW_OWN_ = null;
function rwMlbOwn_() {
  if (RW_OWN_) return RW_OWN_; RW_OWN_ = {};
  try { lgReps_().forEach((r) => { const id = norm_(r.ClubID); if (id && !RW_OWN_[id]) RW_OWN_[id] = odOwn_({ o: lgWho_(r) }); }); } catch (e) { }
  return RW_OWN_;
}
function rwMlbSwap_(t) {
  const own = rwMlbOwn_(); let s = String(t == null ? '' : t);
  s = s.replace(/([^,·]+?) · #(\d+)/g, (_, n, id) => n.match(/^\s*/)[0] + (own[id] || n.trim()) + ' · ' + id);
  let hit = false;
  LG_CITIES_.map((x) => x.city).sort((a, b) => b.length - a.length).forEach((c) => { if (s.indexOf(c) >= 0) { hit = true; s = s.split(c).join(lgShort_(c)); } });
  if (hit) [['takes', 'take'], ['wins', 'win'], ['walks off', 'walk off'], ['rallies', 'rally'], ['outlasts', 'outlast'], ['edges', 'edge'], ['tops', 'top']].forEach((v) => { s = s.replace(new RegExp(' ' + v[0] + ' ', 'g'), ' ' + v[1] + ' '); });
  return s;
}
function rwMlbHtml_(M) {
  const esc = lgH_, own = rwMlbOwn_(), sw = rwMlbSwap_, INK = RU_INK_, RED = RU_RED_, MUTE = RU_MUTE_, SER = RU_SERIF_, ART = 'Arial,sans-serif', RULE = '#cdbf9f';
  const ok = (u) => /^https:\/\/(play\.smallball\.com\/games\/\d+|smallball\.club\/(realstats|league)\/)/.test(String(u || ''));
  const col = (c) => { const t = RU_MLB_[lgTeam_(c)]; return t ? t[1] : '#999999'; };
  const bdg = (c) => { const t = RU_MLB_[lgTeam_(c)]; return t ? '<span style="display:inline-block;min-width:28px;padding:1px 3px;border-radius:4px;background:' + t[1] + ';color:' + t[2] + ';border:2px solid ' + t[3] + ';font:900 10px ' + ART + ';text-align:center;vertical-align:1px">' + t[0] + '</span> ' : ''; };
  const th = (t, al) => '<td style="font:bold 11px ' + ART + ';color:' + MUTE + ';text-align:' + (al || 'center') + ';padding:0 2px 3px;border-bottom:1px solid ' + INK + '">' + t + '</td>';
  const td = (t, x) => '<td style="font:' + (x && x.b ? 'bold ' : '') + '13px ' + ART + ';color:' + INK + ';text-align:center;padding:5px 2px;border-bottom:1px solid ' + RULE + (x && x.r ? ';border-left:1px solid ' + INK + ';font-size:15px;font-weight:bold' : '') + '">' + t + '</td>';
  const team = (c, won, sub) => '<td style="text-align:left;padding:5px 4px 5px 6px;border-bottom:1px solid ' + RULE + ';border-left:5px solid ' + col(c) + ';font:' + (won ? 'bold ' : '') + '13px ' + ART + ';color:' + INK + '">' + bdg(c) + esc(lgShort_(c)) + (won ? ' <span style="color:' + RED + ';font-size:10px">◀</span>' : '') + (sub ? '<div style="font:11px ' + ART + ';color:' + MUTE + ';font-weight:normal">' + esc(sub) + '</div>' : '') + '</td>';
  const box = (kick, head, table, note, links) => '<div style="border-top:2px solid ' + INK + ';padding:8px 0 12px"><div style="font:bold 11px ' + ART + ';letter-spacing:1px;text-transform:uppercase;color:' + RED + '">' + kick + '</div>' +
    '<div style="font:900 19px/1.2 ' + SER + ';color:' + INK + ';margin:3px 0 6px">' + esc(head) + '</div>' + table + (note ? '<div style="font:13px/1.4 ' + SER + ';color:#3b352d;margin-top:5px">' + esc(note) + '</div>' : '') + (links ? '<div style="font:bold 13px ' + ART + ';margin-top:5px">' + links + '</div>' : '') + '</div>';
  const T = (rows) => '<table style="width:100%;border-collapse:collapse">' + rows + '</table>';
  let out = '';
  (M.games || []).slice(0, 3).forEach((x) => { const b = x.bs; if (!b) return;
    const n = Math.max(9, (b.a.ln || []).length, (b.h.ln || []).length); let hd = th('Final' + (x.inn > 9 ? '/' + x.inn : ''), 'left');
    for (let i = 0; i < n; i++) hd += th(i + 1); hd += th('R');
    const row = (z, won) => { let c = ''; for (let k = 0; k < n; k++) c += td(z.ln && z.ln[k] != null ? Number(z.ln[k]) : '', { b: won }); return '<tr>' + team(z.c, won, (own[String(z.t)] || z.n) + ' · ' + z.t + (z.s ? ' · ' + z.s + '★' : '')) + c + td(Number(z.r), { b: 1, r: 1 }) + '</tr>'; };
    out += box('Game ' + Number(b.day) + ' · ' + esc(lgShort_(b.away)) + ' @ ' + esc(lgShort_(b.home)) + ' · Drama ' + Number(x.drama || 0) + (x.classic ? ' · ★ Classic' : ''), sw(b.hl),
      T('<tr>' + hd + '</tr>' + row(b.a, b.a.r > b.h.r) + row(b.h, b.h.r > b.a.r)), (x.tags || []).join(' · '),
      (ok(x.watch) ? '<a href="' + esc(x.watch) + '" style="color:' + RED + ';text-decoration:none">▶ Rewatch</a>' : '') + (ok(x.box) ? ' &nbsp;·&nbsp; <a href="' + esc(x.box) + '" style="color:' + INK + ';text-decoration:none">📊 Box score</a>' : ''));
  });
  (M.days || []).slice(0, 2).forEach((x) => { if (!x.away) return;
    out += box('Game ' + Number(x.day) + ' final · ' + Number(x.n) + ' club games', lgShort_(x.w === 'h' ? x.home : x.away) + ' take game ' + Number(x.day),
      T('<tr>' + th('Team', 'left') + th('Wins') + th('Runs') + '</tr>' + '<tr>' + team(x.away, x.w === 'a') + td(x.aw, { b: x.w === 'a' }) + td(x.ar, { b: x.w === 'a' }) + '</tr><tr>' + team(x.home, x.w === 'h') + td(x.hw, { b: x.w === 'h' }) + td(x.hr, { b: x.w === 'h' }) + '</tr>'), sw(x.why), '');
  });
  (M.series || []).slice(0, 2).forEach((x) => { if (!x.away) return;
    const dots = (k) => (x.dots || []).map((d) => '<span style="display:inline-block;width:16px;height:16px;line-height:16px;text-align:center;border-radius:3px;margin-right:2px;font:bold 10px ' + ART + ';color:#fff;background:' + (d === k ? '#1f6f2b' : RED) + '">' + (d === k ? 'W' : 'L') + '</span>').join('');
    const r = (c, k, w) => '<tr>' + team(c, x.w === k) + '<td style="padding:5px 2px;border-bottom:1px solid ' + RULE + '">' + dots(k) + '</td>' + td(Number(w), { b: 1, r: 1 }) + '</tr>';
    out += box('Series final', sw(x.h), T('<tr>' + th('Team', 'left') + th('Games', 'left') + th('W') + '</tr>' + r(x.away, 'a', x.aw) + r(x.home, 'h', x.hw)), sw(x.why), '');
  });
  return out;
}
let LG_RW_ = null;   // rewatch.json, once per run (v4.33)
function lgPaper_(O, Vs, notes, ser, reps, all, now) {
  const esc = lgH_, SER = RU_SERIF_, INK = RU_INK_, RED = RU_RED_, MUTE = RU_MUTE_, V0 = Vs[0], di = V0.di, ART = 'Arial,sans-serif';
  const sec = (icon, t) => '<div style="border-top:3px double ' + INK + ';margin:22px 0 8px;padding-top:6px;font:bold 13px ' + SER + ';letter-spacing:2.5px;text-transform:uppercase;color:' + INK + '">' + icon + ' ' + t + '</div>';
  const bdg = (city) => { const t = RU_MLB_[lgTeam_(city)]; return t ? '<span style="display:inline-block;min-width:30px;padding:1px 3px;border-radius:4px;background:' + t[1] + ';color:' + t[2] + ';border:2px solid ' + t[3] + ';font:900 10px ' + ART + ';text-align:center;vertical-align:1px">' + t[0] + '</span> ' : ''; };
  const sh = (c) => esc(lgShort_(c));
  const who = (id) => { const r = reps.find((x) => norm_(x.ClubID) === String(id)); return r ? odOwn_({ o: lgWho_(r) }) : 'Club'; };
  const cityOf = (id) => { const r = reps.find((x) => norm_(x.ClubID) === String(id)); return r ? norm_(r.City) : ''; };
  const me = O.rows[0], first = me ? odOwn_({ o: lgWho_(me) }).split(' ')[0] : '';
  // every series this window: yesterday's game and the series score
  const L = ser.map((s) => { const D = lgJ_(s.Days, []), Y = di > 0 ? D[di - 1] : null;
    return { s, D, Y, H: norm_(s.Home), A: norm_(s.Away), hw: D.filter((d, i) => i < di && d.done && d.w === 'h').length, aw: D.filter((d, i) => i < di && d.done && d.w === 'a').length }; });
  const ys = V0.start + (di - 1) * LG_DAY_MS_, ye = ys + LG_DAY_MS_;
  // 📰 the lead: yesterday's biggest result (a series lead beats a split; more games played beats fewer)
  const res = L.filter((x) => x.Y && x.Y.done && (x.Y.w === 'h' || x.Y.w === 'a')).map((x) => {
    const w = x.Y.w, W = w === 'h' ? x.H : x.A, Lo = w === 'h' ? x.A : x.H, wp = w === 'h' ? x.Y.h : x.Y.a, lp = w === 'h' ? x.Y.a : x.Y.h, sw = w === 'h' ? x.hw : x.aw, sl = w === 'h' ? x.aw : x.hw;
    return { x, W, Lo, wp, lp, sw, sl, r: (sw - sl) * 10 + (x.Y.n || 0) };
  }).sort((a, b) => b.r - a.r);
  const rain = L.filter((x) => x.Y && x.Y.w === 'rain');
  const lead = res[0];
  const sline = (z) => z.sw > z.sl ? (z.sl === 0 && z.sw === V0.nd ? 'sweep the series' : z.sw > V0.nd / 2 ? 'win the series ' + z.sw + '–' + z.sl : 'lead the series ' + z.sw + '–' + z.sl) : z.sw === z.sl ? 'even the series ' + z.sw + '–' + z.sl : 'trail the series ' + z.sw + '–' + z.sl;
  const dateline = Utilities.formatDate(new Date(now), 'America/New_York', 'EEEE, MMMM d, yyyy');
  let b = '<div style="text-align:center;padding:6px 0 0">' +
    '<div style="font:italic 12px ' + SER + ';color:' + MUTE + '">' + (first ? 'Delivered to ' + esc(first) + '\'s front step' : 'Your front-step edition') + ' · All the lockout ball that\'s fit to print</div>' +
    '<div style="font:900 32px/1.05 ' + SER + ';color:' + INK + ';margin:6px 0 6px;letter-spacing:-0.5px">The Lockout League<br>Round-Up</div>' +
    '<div style="border-top:1px solid ' + INK + ';border-bottom:1px solid ' + INK + ';padding:4px 0;font:bold 11px ' + ART + ';letter-spacing:1px;text-transform:uppercase;color:' + INK + '">' +
    'Series ' + V0.n + ' · Game ' + (di + 1) + ' of ' + V0.nd + ' &nbsp;|&nbsp; ' + esc(dateline) + ' &nbsp;|&nbsp; ' + L.length + ' series on</div></div>';
  if (lgTrial_()) b += '<div style="background:#e3eedb;border:1px solid #1f6f2b;border-radius:6px;padding:9px 11px;margin:12px 0 0;font:14px/1.45 ' + ART + ';color:' + INK + '"><b>🧪 This is a trial run.</b> Forgot to play, or still getting the hang of it? That\'s fine. <b>Play when you remember</b>, and ask questions anytime in Discord or on the <a style="color:' + RED + '" href="https://smallball.club/league/feedback/">feedback page</a>. These first few weeks are about getting our feet under us.</div>';
  if (notes) b += '<div style="margin:10px 0 0;font:13px ' + ART + ';color:' + MUTE + '">' + notes.replace(/color:#aab5cd/g, 'color:' + MUTE) + '</div>';
  // 🧢 your team(s)
  Vs.forEach((V) => {
    const T = V.today, my = V.side === 'h' ? T.hp : T.ap, th = V.side === 'h' ? T.ap : T.hp;
    b += sec('🧢', 'Your team · the ' + esc(lgTeam_(V.me)));
    b += '<div style="font:bold 19px ' + SER + ';color:' + INK + ';margin:0 0 6px">' + bdg(V.me) + esc(lgScoreLine_(V)) + '</div>';
    b += '<table style="border-collapse:collapse;margin:0 0 6px"><tr><td style="padding:2px 8px 2px 0;font:13px ' + ART + ';color:' + INK + '">' + sh(V.me) + '</td><td>' + V.dots.map((x, i) => LGM_.dot(x, 'G' + (i + 1))).join(' ') + '</td></tr>' +
      '<tr><td style="padding:2px 8px 2px 0;font:13px ' + ART + ';color:' + INK + '">' + sh(V.them) + '</td><td>' + V.dots.map((x, i) => LGM_.dot(x === 'W' ? 'L' : x === 'L' ? 'W' : x, 'G' + (i + 1))).join(' ') + '</td></tr></table>';
    if (V.yest && V.yest.done) { const Y = V.yest, mp = V.side === 'h' ? Y.hp : Y.ap, tp = V.side === 'h' ? Y.ap : Y.hp, yg = V.G.filter((g) => g.side === V.side && g.t >= ys && g.t < ye), mw = yg.filter((g) => g.br > g.vr).length;
      b += '<div style="font:14px/1.45 ' + SER + ';color:' + INK + ';margin:0 0 8px"><i>Yesterday:</i> ' + (Y.w === 'rain' ? '☔ rainout, nobody played.' : sh(V.me) + ' ' + lgHalf_(V.side === 'h' ? Y.h : Y.a) + ' wins, ' + sh(V.them) + ' ' + lgHalf_(V.side === 'h' ? Y.a : Y.h) + (Y.w === V.side ? ', a win for us.' : ', a loss.') + (yg.length ? ' Your squad went ' + mw + '-' + (yg.length - mw) + ' in the games it started.' : ' Your squad didn\'t start a game.')) + '</div>'; }
    const rows = V.games.map((g) => '<tr><td style="padding:7px 0;border-top:1px solid #d8ccb0;font:14px ' + ART + ';color:' + INK + '">' + esc(V.name(g.o)) + ' <span style="color:' + MUTE + '">· ' + esc(g.o) + '</span>' + (V.oppR[g.o] != null && V.oppR[g.o] !== '' ? ' <span style="color:' + MUTE + '">' + esc(V.oppR[g.o]) + '★</span>' : '') + (g.nth ? ' <span style="color:' + MUTE + ';font-size:12px">(game ' + (g.nth + 1) + ' vs them)</span>' : '') + '</td>' +
      '<td style="padding:7px 0;border-top:1px solid #d8ccb0;text-align:right">' + (g.played ? '<b style="font:bold 14px ' + ART + ';color:' + (g.win ? '#1f6f2b' : RED) + '">' + (g.win ? 'W ' : 'L ') + g.score + '</b>' : '<a href="' + LGM_.play(V.club, g.o) + '" style="background:' + RED + ';color:#fff;text-decoration:none;font:bold 13px ' + ART + ';padding:7px 14px;border-radius:4px;white-space:nowrap;display:inline-block">▶ Play</a>') + '</td></tr>').join('');
    b += '<div style="font:bold 12px ' + ART + ';letter-spacing:1px;text-transform:uppercase;color:' + MUTE + ';margin:4px 0 2px">Today · club ' + esc(V.club) + ' · up to ' + V.cap + ' games, even 1 helps</div>' +
      '<table style="width:100%;border-collapse:collapse">' + (rows || '<tr><td style="font:14px ' + ART + '">No opposing clubs yet.</td></tr>') + '</table>' +
      '<div style="font:13px ' + ART + ';color:' + RED + ';font-weight:bold;margin:6px 0 0">⏰ Game ' + (V.di + 1) + ' ends ' + esc(lgEt_(V.dayEnd)) + '</div>';
    b += '<div style="font:13px/1.5 ' + ART + ';color:' + INK + ';margin:8px 0 0"><b>Today so far:</b> ' + sh(V.me) + ' ' + lgHalf_(V.side === 'h' ? T.h : T.a) + ' · ' + sh(V.them) + ' ' + lgHalf_(V.side === 'h' ? T.a : T.h) + ' <span style="color:' + MUTE + '">(wins in today\'s games between the two teams; more wins takes the day)</span><br><b>Your squad:</b> ' +
      V.squad.map((q) => esc(q.name) + (q.c === V.club ? ' (you)' : '') + ' ' + (q.n ? q.w + '-' + (q.n - q.w) : '<span style="color:' + MUTE + '">0/' + V.cap + '</span>')).join(' · ') + '</div>';
  });
  // 📰 around the league
  b += sec('📰', 'Around the league');
  // v4.36: your games come first (Slip, Dec 21: easy for everyone), then the league's news
  // lead story
  if (lead) b += '<div style="margin:16px 0 4px"><div style="font:bold 11px ' + ART + ';letter-spacing:2px;text-transform:uppercase;color:' + RED + '">⚾ Game ' + di + ' · Series ' + V0.n + '</div>' +
    '<div style="font:900 25px/1.1 ' + SER + ';color:' + INK + ';margin:4px 0 6px">' + sh(lead.W) + ' top the ' + sh(lead.Lo) + ', ' + lgHalf_(lead.wp) + ' wins to ' + lgHalf_(lead.lp) + '</div>' +
    '<div style="font:16px/1.5 ' + SER + ';color:' + INK + '">The ' + esc(lgTeam_(lead.W)) + ' ' + sline(lead) + ' after taking Game ' + di + ' from the ' + esc(lgTeam_(lead.Lo)) + '. ' +
    (lead.x.Y.n ? lead.x.Y.n + ' game' + (lead.x.Y.n === 1 ? '' : 's') + ' counted' + (lead.x.Y.hr + lead.x.Y.ar ? ', ' + (lead.x.Y.hr + lead.x.Y.ar) + ' runs scored' : '') + '.' : '') +
    (res.length > 1 ? ' Elsewhere: ' + res.slice(1, 4).map((z) => 'the ' + sh(z.W) + ' beat the ' + sh(z.Lo)).join(', ') + '.' : '') + (rain.length ? ' ☔ Rained out: ' + rain.map((x) => sh(x.A) + ' @ ' + sh(x.H)).join(', ') + '.' : '') + '</div></div>';
  else b += '<div style="margin:16px 0 4px"><div style="font:900 25px/1.1 ' + SER + ';color:' + INK + '">' + (rain.length === L.length && L.length ? '☔ A quiet day around the league' : 'Game ' + (di + 1) + ' is on') + '</div>' +
    '<div style="font:16px/1.5 ' + SER + ';color:' + INK + '">' + (rain.length ? 'Yesterday was a rainout everywhere: nobody started a league game. ' : '') + 'A new day means a fresh start: every club gets ' + V0.cap + ' new games to start, and even 1 helps your squad.</div></div>';
  b += '<table style="width:100%;border-collapse:collapse">' + L.map((x) => { const Y = x.Y;
    const yl = !Y || !Y.done ? '' : Y.w === 'rain' ? '☔ rainout' : (Y.w === 'h' ? sh(x.H) : sh(x.A)) + ' won Game ' + di + ', ' + lgHalf_(Y.w === 'h' ? Y.h : Y.a) + '–' + lgHalf_(Y.w === 'h' ? Y.a : Y.h) + ' in wins';
    const mine = Vs.some((V) => V.s === x.s);
    return '<tr><td style="padding:6px 0;border-top:1px solid #d8ccb0;font:14px ' + ART + ';color:' + INK + (mine ? ';font-weight:bold' : '') + '">' + bdg(x.A) + sh(x.A) + ' @ ' + bdg(x.H) + sh(x.H) + (yl ? '<div style="font:12px ' + ART + ';color:' + MUTE + ';font-weight:normal;margin-top:2px">' + yl + '</div>' : '') + '</td>' +
      '<td style="padding:6px 0;border-top:1px solid #d8ccb0;text-align:right;font:bold 16px ' + SER + ';color:' + INK + ';white-space:nowrap">' + x.aw + '–' + x.hw + '</td></tr>'; }).join('') + '</table>' +
    '<div style="font:italic 12px ' + SER + ';color:' + MUTE + ';margin:4px 0 0">Series score, away team first.</div>';
  // ⭐ stars of yesterday: clubs with the most league wins (v4.05: games they were challenged into count too)
  if (di > 0) {
    const st = {};
    L.forEach((x) => lgJ_(x.s.Games, []).forEach((g) => { if (g.length < 7 || g[1] < ys || g[1] >= ye) return; [[String(g[2]), g[4] > g[5]], [String(g[3]), g[5] > g[4]]].forEach((q) => { const k = q[0]; st[k] = st[k] || { id: k, w: 0, l: 0 }; if (q[1]) st[k].w++; else st[k].l++; }); }));
    const top = Object.keys(st).map((k) => st[k]).filter((x) => x.w).sort((a, b) => b.w - a.w || a.l - b.l).slice(0, 5);
    if (top.length) b += sec('⭐', 'Stars of yesterday') + '<table style="width:100%;border-collapse:collapse">' + top.map((x, i) => '<tr><td style="padding:5px 0;border-top:1px solid #d8ccb0;font:14px ' + ART + ';color:' + INK + '">' + (i === 0 ? '🏅 ' : '') + '<b>' + esc(who(x.id)) + '</b> <span style="color:' + MUTE + '">· ' + esc(x.id) + '</span> ' + bdg(cityOf(x.id)) + '</td><td style="padding:5px 0;border-top:1px solid #d8ccb0;text-align:right;font:bold 15px ' + SER + ';color:' + INK + '">' + x.w + '-' + x.l + '</td></tr>').join('') + '</table>';
  }
  // 🎞 v4.33 Best of the SBMLB yesterday (Slip, Dec 21: "Add to those emails and page"): the same picks as the ☀ Round-Up's
  // Rewatch (docs/realstats/rewatch.json mlb, built by scripts/classic-games.mjs): best league games by Drama with ▶ Rewatch,
  // the closest game days and series that went to the wire. Read once per run.
  try {
    if (LG_RW_ === null) LG_RW_ = odGet_('realstats/rewatch.json') || {};
    const yd = Utilities.formatDate(new Date(now - 864e5), 'America/New_York', 'yyyy-MM-dd'), M = LG_RW_.day === yd && LG_RW_.mlb ? LG_RW_.mlb : {};
    const box = rwMlbHtml_(M);
    if (box) b += sec('🎞', 'Best of the SBMLB yesterday') + box +
      '<div style="font:italic 12px ' + SER + ';color:' + MUTE + ';margin:4px 0 0">Drama score = extra innings, walk-offs, comebacks, lead changes and close finishes; 15+ is a Classic. <a href="https://smallball.club/realstats/#/classics" style="color:' + RED + '">Every classic</a></div>';
  } catch (e) { }
  // 📊 standings: your division(s)
  const S = lgStandings_(all), divs = [];
  LG_TDIV_ = lgTempDivs_(lgActive_(reps));
  Vs.forEach((V) => { const d = lgDivOf_(V.me); if (d.key && divs.indexOf(d.key) < 0) divs.push(d.key); });
  if (divs.length) {
    b += sec('📊', 'Standings');
    divs.forEach((dk) => {
      const rows = LG_CITIES_.filter((x) => lgDivOf_(x.city).key === dk && (S[x.city].w + S[x.city].l > 0 || lgOf_(reps, x).length)).sort((a, z) => (S[z.city].w - S[z.city].l) - (S[a.city].w - S[a.city].l) || S[z.city].rd - S[a.city].rd);
      const d0 = lgDivOf_(rows.length ? rows[0].city : '');
      b += '<div style="font:bold 12px ' + ART + ';letter-spacing:1px;text-transform:uppercase;color:' + MUTE + ';margin:6px 0 2px">' + esc(d0.label) + '</div><table style="width:100%;border-collapse:collapse;font:14px ' + ART + ';color:' + INK + '"><tr style="color:' + MUTE + ';font-size:12px"><td>Team</td><td style="text-align:right">W-L</td><td style="text-align:right">Series</td></tr>' +
        rows.map((x) => '<tr><td style="padding:4px 0;border-top:1px solid #d8ccb0' + (Vs.some((V) => V.me === x.city) ? ';font-weight:bold' : '') + '">' + bdg(x.city) + sh(x.city) + '</td><td style="padding:4px 0;border-top:1px solid #d8ccb0;text-align:right">' + S[x.city].w + '-' + S[x.city].l + '</td><td style="padding:4px 0;border-top:1px solid #d8ccb0;text-align:right">' + S[x.city].sw + '-' + S[x.city].sl + '</td></tr>').join('') + '</table>';
    });
  }
    if (LG_TDIV_) b += '<div style="font:italic 12px ' + SER + ';color:' + MUTE + ';margin:4px 0 0">🧩 ' + esc(LG_TDIV_NOTE_) + '</div>';
  // 🩺 league health (v4.27)
  try { const Hh = lgHealth_(ser, reps), pc = (a, n) => n ? Math.round(100 * a / n) + '%' : '–';
    const cell = (a, n) => '<td style="padding:5px 0;border-top:1px solid #d8ccb0;text-align:right;font:bold 14px ' + ART + ';color:' + (!n ? MUTE : a * 2 > n ? '#1f6f2b' : '#b45309') + '">' + (n ? a + '/' + n + ' · ' + pc(a, n) : '–') + '</td>';
    b += sec('🩺', 'League health') + '<div style="font:15px/1.5 ' + SER + ';color:' + INK + '"><b>' + Hh.reps + '</b> reps on <b>' + Hh.act + '</b> of 30 MLB teams' + (Hh.need ? ', <b>' + Hh.need + '</b> teams still open to fill' + (Hh.odd ? ' (1 more makes an even count, so nobody sits out)' : '') : ', every team filled') + '.' +
      (Hh.games.some(Boolean) ? ' Teams that started at least 1 game: ' + Hh.games.map((g, i) => g ? 'Game ' + (i + 1) + ' <b>' + g.y + ' of ' + g.of + '</b>' : '').filter(String).join(', ') + '.' : '') +
      (Hh.pct != null ? ' This series, teams have started a game on <b>' + Hh.pct + '%</b> of their days.' : '') + '</div>';
    if (Hh.rows.some((r) => r.n)) b += '<table style="width:100%;border-collapse:collapse;margin:6px 0 0"><tr><td style="font:bold 11px ' + ART + ';color:' + MUTE + ';text-transform:uppercase;letter-spacing:1px">Days with a start</td><td style="font:bold 11px ' + ART + ';color:' + MUTE + ';text-align:right">AWAY</td><td style="font:bold 11px ' + ART + ';color:' + MUTE + ';text-align:right">HOME</td></tr>' +
      Hh.rows.map((r) => '<tr><td style="padding:5px 0;border-top:1px solid #d8ccb0;font:14px ' + ART + ';color:' + INK + '">' + bdg(r.A) + sh(r.A) + ' @ ' + bdg(r.H) + sh(r.H) + '</td>' + cell(r.a, r.n) + cell(r.h, r.n) + '</tr>').join('') + '</table>';
    b += '<div style="font:italic 12px ' + SER + ';color:' + MUTE + ';margin:4px 0 0">🎯 The goal: every team starts at least one game on more days than not (green). Games the other team starts count for both, so 100% isn\'t the bar.</div>';
  } catch (e) { }
  b += lgAlertsPromo_(O.email, lgClubsOf_(O), true);
  b += '<div style="border-top:3px double ' + INK + ';margin:18px 0 0;padding-top:8px;text-align:center;font:12px ' + ART + ';color:' + MUTE + '">Times are Eastern · <a href="https://smallball.club/league/" style="color:' + RED + '">Live series and standings</a> · <a href="https://smallball.club/league/feedback/" style="color:' + RED + '">Give feedback</a> · <a href="https://smallball.club/league/join/" style="color:' + RED + '">Bring a friend</a></div>';
  return '<div style="max-width:560px;margin:0 auto;background:' + RU_PAPER_ + ';color:' + INK + ';padding:18px 20px;border:1px solid #d8ccb0">' + b + '</div>' +
    '<div style="max-width:560px;margin:0 auto;padding:10px 4px;text-align:center;font:12px ' + ART + ';color:#8a8070"><a style="color:#8a8070" href="' + lgLink_(O.email) + '">Your team page and email settings</a> · <a style="color:#8a8070" href="' + lgLink_(O.email) + '&unsub=1">Unsubscribe</a></div>';
}
// 🆕 Day 1
function lgOpenMail_(O, Vs, notes) {
  const one = Vs.length === 1, V0 = Vs[0];
  const od = V0.n === 1 ? '<div style="text-align:center;background:linear-gradient(90deg,#0c2340,#c8102e,#0c2340);border-radius:12px;padding:14px 10px;margin:0 0 14px"><div style="font-size:26px;font-weight:900;color:#fff">⚾ It\'s Opening Day!</div><div style="font-size:14px;color:#f4ebd9;margin-top:4px">The SmallBall MLB Lockout League is underway. Thanks for being here for the first pitch.</div></div>' : '';
  const blocks = od + Vs.map((V) => '<div style="font-size:13px;color:#aab5cd;margin:0 0 2px">Series ' + V.n + ' starts today · ' + lgEt_(V.start) + '</div>' +
    '<div style="font-size:24px;font-weight:900;line-height:1.15;margin:0 0 6px">' + lgH_(lgShort_(V.me)) + ' vs ' + lgH_(lgShort_(V.them)) + '</div>' +
    '<div style="font-size:16px;margin:0 0 14px">Play <b>up to ' + V.cap + ' games a day</b> with club <b>' + lgH_(V.club) + '</b>. Even 1 helps your squad.</div>' +
    lgGamesBox_(V, 'Today\'s games (up to ' + V.cap + ') · tap to play') + lgCalendar_(V) +
    '<div style="font-size:14px;color:#aab5cd;margin:0 0 4px">Your squad: ' + V.squad.map((q) => '<b style="color:#f4ebd9">' + lgH_(q.name) + '</b>' + (q.c === V.club ? ' (you)' : '')).join(', ') + '.</div>').join(lgSep_);
  const how = '<div style="font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#aab5cd;margin:16px 0 8px">How it works</div>' +
    '<div style="margin:0 0 10px;font-size:15px">' + LGM_.num(1) + '<b>Tap ▶ Play</b> and play the game. SmallBall opens as your club.</div>' +
    '<div style="margin:0 0 10px;font-size:15px">' + LGM_.num(2) + '<b>Play as many as you like, up to ' + V0.cap + ' a day.</b> New games every day at midnight ET. Skipping a day is OK.</div>' +
    '<div style="margin:0 0 10px;font-size:15px">' + LGM_.num(3) + '<b>Your squad wins the day</b> if it wins more of its games than the other team wins of theirs. We track it all for you.</div>' +
    (O.daily ? '<p style="margin:0;font-size:14px;color:#aab5cd">Each game day you\'ll get 🗞 The Lockout League Round-Up: the scores around the league, your games and the standings.</p>' : '');
  return { subject: (V0.n === 1 ? '⚾ Opening Day! ' : '⚾ Series ' + V0.n + ' starts today: ') + '' + (one ? lgShort_(V0.me) + ' vs ' + lgShort_(V0.them) + ' · your games' : 'your ' + Vs.length + ' teams · your games'),
    html: lgWrap_(notes + lgTrialBox_() + blocks + how + lgAlertsPromo_(O.email, lgClubsOf_(O)) + lgFoot_, O.email) };
}
// ⚾ Days 2+
function lgDailyMail_(O, Vs, notes, ser, reps, all, now) {
  const V0 = Vs[0];
  if (ser && lgPaperOn_()) {   // 🗞 v3.87: the Round-Up
    const left0 = Vs.reduce((x, V) => x + V.games.filter((g) => !g.played).length, 0);
    return { subject: '🗞 Lockout League Round-Up · Game ' + (V0.di + 1) + ': ' + lgScoreLine_(V0) + (Vs.length > 1 ? ' (+' + (Vs.length - 1) + ' more)' : '') + (left0 ? ' · ' + left0 + ' game' + (left0 === 1 ? '' : 's') + ' to play' : ''),
      html: lgPaper_(O, Vs, notes, ser, reps, all, now || Date.now()) };
  }
  const blocks = Vs.map((V) => '<div style="font-size:13px;color:#aab5cd;margin:0 0 2px">Series ' + V.n + ' · Game ' + (V.di + 1) + ' of ' + V.nd + ' · ' + lgEt_(V.dayStart, 'EEE MMM d').replace(/ ET$/, '') + '</div>' +
    '<div style="font-size:20px;font-weight:900;margin:0 0 12px">' + lgH_(lgScoreLine_(V)) + '</div>' + lgSeriesBox_(V) + lgGamesBox_(V) + lgSquadToday_(V) +
    '<p style="margin:0">' + (V.games.some((g) => !g.played) ? LGM_.btn(LGM_.play(V.club, (V.games.find((g) => !g.played) || {}).o), '▶ Play my next game') : '<b style="color:#22c55e">✅ All your games are in for today. Nice!</b>') + '</p>').join(lgSep_);
  const left = Vs.reduce((x, V) => x + V.games.filter((g) => !g.played).length, 0);
  return { subject: '⚾ Game ' + (V0.di + 1) + ' today: ' + lgScoreLine_(V0) + (Vs.length > 1 ? ' (+' + (Vs.length - 1) + ' more)' : '') + (left ? ' · ' + left + ' game' + (left === 1 ? '' : 's') + ' to play' : ''),
    html: lgWrap_(notes + lgTrialBox_() + blocks + lgAlertsPromo_(O.email, lgClubsOf_(O)) + lgFoot_, O.email) };
}
// ⏰ 4 hours left, only for clubs that haven't started a game today
function lgRemindMail_(O, Vs) {
  const blocks = Vs.map((V) => { const T = V.today, my = V.side === 'h' ? T.hp : T.ap, th = V.side === 'h' ? T.ap : T.hp;
    return '<div style="font-size:20px;font-weight:900;margin:0 0 4px">' + lgH_(lgShort_(V.me)) + ' vs ' + lgH_(lgShort_(V.them)) + '</div>' +
      '<div style="color:#aab5cd;margin:0 0 12px">Today so far: ' + lgH_(lgShort_(V.me)) + ' ' + lgPct_(my || 500) + ' · ' + lgH_(lgShort_(V.them)) + ' ' + lgPct_(th || 500) + '. Club ' + lgH_(V.club) + ' hasn\'t played yet. No pressure: even 1 game helps, and if today slips by, there\'s always tomorrow.</div>' + lgGamesBox_(V); }).join(lgSep_);
  return { subject: '⏰ 4 hours left in today\'s game: ' + Vs.map((V) => lgShort_(V.me) + ' vs ' + lgShort_(V.them)).join(', '), html: lgWrap_(lgTrialBox_() + blocks + lgAlertsPromo_(O.email, lgClubsOf_(O)) + lgFoot_, O.email) };
}
// 🏁 Final
function lgFinalMail_(O, Vs, all) {
  const S = lgStandings_(all);
  const blocks = Vs.map((V) => {
    const gbg = V.D.map((d, i) => { const r = V.dots[i]; const mp = V.side === 'h' ? d.hp : d.ap, tp = V.side === 'h' ? d.ap : d.hp;
      return '<tr><td style="padding:5px 0;border-top:1px solid #22345c">G' + (i + 1) + ' ' + lgDow_(V.start + i * LG_DAY_MS_ + 36e5) + '</td><td style="padding:5px 0;border-top:1px solid #22345c;text-align:center">' + (r === 'R' ? 'rainout' : lgPct_(mp) + ' – ' + lgPct_(tp)) + '</td><td style="padding:5px 0;border-top:1px solid #22345c;text-align:right">' + LGM_.dot(r, '–') + '</td></tr>'; }).join('');
    const sq = V.seriesSquad.slice().sort((a, b) => b.w - a.w || b.n - a.n).map((q, i) => '<tr><td style="padding:5px 0;border-top:1px solid #22345c">' + lgH_(q.name) + ' · ' + lgH_(q.c) + (q.c === V.club ? ' (you)' : '') + '</td><td style="padding:5px 0;border-top:1px solid #22345c;text-align:right"><b>' + q.w + '-' + (q.n - q.w) + '</b> · ' + q.n + ' started' + (i === 0 && q.w ? ' 🏅' : '') + '</td></tr>').join('');
    const c = LG_CITIES_.find((x) => x.city === V.me) || {}, md = lgDivOf_(V.me), div = LG_CITIES_.filter((x) => lgDivOf_(x.city).key === md.key && (S[x.city].sw + S[x.city].sl + S[x.city].w + S[x.city].l > 0 || x.city === V.me))
      .sort((a, b) => (S[b.city].sw - S[b.city].sl) - (S[a.city].sw - S[a.city].sl) || (S[b.city].w - S[b.city].l) - (S[a.city].w - S[a.city].l));
    const st = '<table style="width:100%;border-collapse:collapse;color:#f4ebd9;font-size:14px"><tr style="color:#aab5cd"><td>Team</td><td style="text-align:right">Series</td><td style="text-align:right">Games</td></tr>' +
      div.map((x) => '<tr><td>' + (x.city === V.me ? '<b>' + lgH_(lgShort_(x.city)) + '</b>' : lgH_(lgShort_(x.city))) + '</td><td style="text-align:right">' + S[x.city].sw + '-' + S[x.city].sl + '</td><td style="text-align:right">' + S[x.city].w + '-' + S[x.city].l + '</td></tr>').join('') + '</table>';
    const nx = all.find((x) => Number(x.Window) === Number(V.s.Window) + 1 && (norm_(x.Home) === V.me || norm_(x.Away) === V.me));
    const nxs = Number(V.s.Window) + 1, nst = lgWinStart_(nxs), nnd = lgDaysOf_(nst);
    const next = nx ? '<b>Series ' + (nxs + 1) + ': ' + lgH_(lgShort_(nx.Away)) + ' @ ' + lgH_(lgShort_(nx.Home)) + '</b><br><span style="color:#aab5cd">' + lgEt_(nst) + ' to ' + lgEt_(lgEndOf_(nst)) + ' · ' + nnd + ' games</span><br><span style="font-size:14px">You\'ll get your games when it opens.</span>'
      : 'Series ' + (nxs + 1) + ' opens ' + lgEt_(nst) + '. ' + (Date.now() >= nst - LG_DRAW_EARLY_MS_ ? 'The ' + lgH_(lgShort_(V.me)) + ' sit this one out (odd number of teams).' : 'You\'ll hear who you play when it\'s drawn.');
    return '<div style="font-size:13px;color:#aab5cd;margin:0 0 2px">Series ' + V.n + ' · final</div><div style="font-size:22px;font-weight:900;margin:0 0 12px">' + lgH_(lgScoreLine_(V, true)) + '</div>' +
      LGM_.box('Game by game', '<table style="width:100%;border-collapse:collapse;color:#f4ebd9;font-size:14px">' + gbg + '</table>') +
      LGM_.box('⭐ Your squad this series', '<table style="width:100%;border-collapse:collapse;color:#f4ebd9;font-size:14px">' + sq + '</table>') +
      LGM_.box(lgH_(md.label) + ' standings', st + (md.temp ? '<p style="margin:8px 0 0;font-size:12px;color:#aab5cd">🧩 ' + lgH_(LG_TDIV_NOTE_) + '</p>' : '')) +
      LGM_.box('Next up', next, '#13284f') +
      '<p style="margin:0;font-size:14px">Your squad has ' + V.seriesSquad.length + ' owner' + (V.seriesSquad.length === 1 ? '' : 's') + '. Bigger squads play more games: <a style="color:#f2b705" href="https://smallball.club/league/join/">bring a friend</a>.</p>'; }).join(lgSep_);
  const V0 = Vs[0];
  return { subject: '🏁 Final: ' + lgScoreLine_(V0, true).replace(/^🧹 /, '🧹 ') + (Vs.length > 1 ? ' (+' + (Vs.length - 1) + ' more)' : ''), html: lgWrap_(blocks + lgSep_ + lgTrialBox_() + lgAlertsPromo_(O.email, lgClubsOf_(O)) + lgFoot_, O.email) };
}
// Builds each owner's views for the given series rows; notes for teams that sit out or joined after the draw.
function lgOwnerViews_(O, rows, reps, now, wantNotes) {
  const Vs = []; let notes = '';
  O.rows.forEach((r) => {
    const s = rows.find((x) => norm_(x.Home) === norm_(r.City) || norm_(x.Away) === norm_(r.City));
    if (!s) { if (wantNotes) notes += lgNoteFor_(r, 'off this series so far (odd number of teams). If another team joins before the next draw, you\'re paired up right away.'); return; }
    const V = lgView_(s, norm_(r.ClubID), reps, now);
    if (!V) { if (wantNotes) notes += lgNoteFor_(r, 'just joined: it\'s added to this series within a few minutes.'); return; }
    Vs.push(V);
  });
  return { Vs, notes };
}
function lgMailAll_(list, make) {
  let n = 0;
  list.forEach((x) => { try { const m = make(x); if (m && lgSendMail_(x.O.email, m.subject, m.html, m.subject + '\n\nhttps://smallball.club/league/')) n++; } catch (e) { log_('system', 'League email failed', String(e && e.message || e).slice(0, 200)); } });
  return n;
}
// From lgTick_ (every 10 minutes while a series is live), after the counts are fresh.
function lgMailTick_(now) {
  const sp = PropertiesService['getScriptProperties'](), t = lgSeries_(), reps = lgRepsX_().rows.filter((r) => norm_(r.City)), owners = lgMailOwners_(reps);
  LG_TDIV_ = lgTempDivs_(lgActive_(reps));   // 🧩
  if (!owners.length) return;
  // 🏁 finals not mailed yet
  const done = lgJ_(sp.getProperty('LG_MAIL_FINALS'), []);
  const fin = t.rows.filter((s) => norm_(s.Status) === 'final' && done.indexOf(norm_(s.SeriesID)) < 0);
  if (fin.length) {
    fin.forEach((s) => done.push(norm_(s.SeriesID))); sp.setProperty('LG_MAIL_FINALS', JSON.stringify(done.slice(-300)));
    const n = lgMailAll_(owners.map((O) => ({ O, v: lgOwnerViews_(O, fin, reps, now, false) })).filter((x) => x.v.Vs.length), (x) => lgFinalMail_(x.O, x.v.Vs, t.rows));
    log_('system', 'League final emails', n + ' sent');
  }
  // ⚾ the day's email, and the ⏰ reminder
  const k = lgWinAt_(now); if (k < 0) return;
  const open = t.rows.filter((s) => Number(s.Window) === k && norm_(s.Status) === 'open'); if (!open.length) return;
  const start = lgWinStart_(k), nd = lgDaysOf_(start), di = Math.max(0, Math.min(nd - 1, Math.floor((now - start) / LG_DAY_MS_)));
  const dayStart = start + di * LG_DAY_MS_, dayEnd = di === nd - 1 ? lgEndOf_(start) : dayStart + LG_DAY_MS_, key = k + ':' + di;
  if (now >= dayStart + LG_MAIL_GRACE_MS_ && now < dayEnd - LG_REMIND_MS_ && sp.getProperty('LG_MAIL_DAY') !== key) {
    sp.setProperty('LG_MAIL_DAY', key);   // before sending: better to miss one than to send twice
    const n = lgMailAll_(owners.filter((O) => di === 0 || O.daily).map((O) => ({ O, v: lgOwnerViews_(O, open, reps, now, true) })).filter((x) => x.v.Vs.length || (di === 0 && x.v.notes)),
      (x) => !x.v.Vs.length ? null : di === 0 ? lgOpenMail_(x.O, x.v.Vs, x.v.notes) : lgDailyMail_(x.O, x.v.Vs, x.v.notes, open, reps, t.rows, now));
    log_('system', 'League ' + (di === 0 ? 'series-open' : 'game-day') + ' emails', 'Series ' + (k + 1) + ' game ' + (di + 1) + ': ' + n + ' sent');
  }
  if (now >= dayEnd - LG_REMIND_MS_ && now < dayEnd - 30 * 60000 && sp.getProperty('LG_MAIL_REM') !== key) {
    sp.setProperty('LG_MAIL_REM', key);
    const n = lgMailAll_(owners.filter((O) => O.daily).map((O) => ({ O, Vs: lgOwnerViews_(O, open, reps, now, false).Vs.filter((V) => V.playedN === 0) })).filter((x) => x.Vs.length), (x) => lgRemindMail_(x.O, x.Vs));
    log_('system', 'League reminder emails', 'Series ' + (k + 1) + ' game ' + (di + 1) + ': ' + n + ' sent');
  }
}
// Menu: preview every league email to yourself with the live data (or made-up data before Opening Day).
function adminLeaguePreviewEmails() {
  withUi_((ui) => {
    const me = lc_(Session.getEffectiveUser().getEmail()), now = Date.now(), t = lgSeries_(), reps = lgRepsX_().rows.filter((r) => norm_(r.City));
    LG_TDIV_ = lgTempDivs_(lgActive_(reps));
    let rows = t.rows.filter((s) => norm_(s.Status) === 'open'), fake = false;
    if (!rows.length) { rows = lgDemoSeries_(reps); fake = true; }
    if (!rows.length) return 'Two teams need reps before there is anything to preview.';
    const s = rows[0], club = Object.keys(lgRosterOf_(s, reps).h)[0], O = { email: me, daily: true };
    const at = (di) => Number(s.Start) + di * LG_DAY_MS_ + 2 * 36e5, endAt = lgEndOf_(Number(s.Start)) + 36e5, tag = fake ? '[Preview, made-up games] ' : '[Preview] ';
    const V = (di) => [lgView_(s, club, reps, at(di))];
    const nd = lgDaysOf_(Number(s.Start)), m = [lgOpenMail_(O, V(0), ''), lgDailyMail_(O, V(nd - 1), '', rows, reps, t.rows.concat(fake ? rows : []), at(nd - 1)), lgRemindMail_(O, V(nd - 1)), lgFinalMail_(O, [lgView_(s, club, reps, endAt)], t.rows.concat(fake ? [Object.assign({}, s, { Status: 'final' })] : []))];
    m.forEach((x) => lgSendMail_(me, tag + x.subject, x.html));
    return '📧 Sent 4 previews to ' + me + ' (series open, game day, 4-hour reminder, final).' + (fake ? ' No series is live yet, so they use made-up games between real squads.' : '');
  });
}
// Made-up series between the first two teams with reps, for previews before Opening Day (never saved).
function lgDemoSeries_(reps) {
  const act = LG_CITIES_.filter((c) => lgOf_(reps, c).length >= 1).sort((a, b) => lgOf_(reps, b).length - lgOf_(reps, a).length).slice(0, 2);
  if (act.length < 2) return [];
  const start = LG_OPENING_, nd = lgDaysOf_(start), H = act[0].city, A = act[1].city;
  const R = { h: {}, a: {}, o: {} }; lgOf_(reps, act[0]).forEach((r) => { R.h[norm_(r.ClubID)] = norm_(r.Stars); }); lgOf_(reps, act[1]).forEach((r) => { R.a[norm_(r.ClubID)] = norm_(r.Stars); });
  const hk = Object.keys(R.h), ak = Object.keys(R.a), G = [];
  for (let d = 0; d < nd; d++) hk.forEach((h, i) => { const a = ak[(i + d) % ak.length]; G.push(['d' + d + h, start + d * LG_DAY_MS_ + 36e5 * (i + 1), h, a, 3 + d, 2 + (i % 2) * 3, 'h']); G.push(['e' + d + h, start + d * LG_DAY_MS_ + 36e5 * (i + 2), a, h, 4, 1 + d, 'a']); });
  G.pop();   // leave one game unplayed today so the Play buttons show
  const s = { Window: 0, SeriesID: 'demo', Start: start, Home: H, Away: A, Status: 'open', Games: JSON.stringify(G), Days: '', Posted: 'yes', Rosters: JSON.stringify(R) };
  const save = Date.now; Date.now = () => lgEndOf_(start) + 36e5;
  try { lgCountDemo_(s); } finally { Date.now = save; }
  return [s];
}
// lgCount_ without SmallBall: the made-up games are already in s.Games.
function lgCountDemo_(s) { const keep = clubGames_; try { clubGames_ = () => []; lgCount_(s, []); } finally { clubGames_ = keep; } }
// Menu: send yourself a test code email (also asks Google for the email permission the first time).
// 📣 Announce switch (Slip, Dec 7: sign-ups stay quiet until he announces): LEAGUE_PROMO on puts promo:true in league.json,
// which turns on the site banner and the SBSN On Air league ad spots. Off by default.
function adminLeaguePromo() {
  withUi_((ui) => {
    const sp = PropertiesService['getScriptProperties'](), on = sp.getProperty('LEAGUE_PROMO') !== 'no';
    const r = ui.alert('⚾ League ads and banner', 'They are ' + (on ? 'ON' : 'OFF') + ' now. ' + (on ? 'Turn them off?' : 'Turn them on? The site banner and the SBSN ad spots announce the league to everyone.'), ui.ButtonSet.YES_NO);
    if (r !== ui.Button.YES) return '';
    sp.setProperty('LEAGUE_PROMO', on ? 'no' : 'yes'); publishLeague_();
    return on ? '⚾ League ads and banner are off.' : '📣 League ads and banner are on (the site updates in a minute or two).';
  });
}
// 🧪 Menu: the trial-run note in league emails, Discord posts, the site and the Club Kit (on unless LEAGUE_TRIAL is 'no').
function adminLeagueTrial() {
  withUi_((ui) => {
    const sp = PropertiesService['getScriptProperties'](), on = lgTrial_();
    const r = ui.alert('🧪 League trial-run note', 'It is ' + (on ? 'ON' : 'OFF') + ' now (emails, Discord posts, the league page and the Club Kit). ' + (on ? 'Turn it off?' : 'Turn it back on?'), ui.ButtonSet.YES_NO);
    if (r !== ui.Button.YES) return '';
    sp.setProperty('LEAGUE_TRIAL', on ? 'no' : 'yes'); publishLeague_();
    return on ? '🧪 Trial-run note is off.' : '🧪 Trial-run note is on.';
  });
}
function adminLeagueTestEmail() {
  withUi_((ui) => {
    const r = ui.prompt('⚾ League email test', 'Send a test email to which address?', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const e = lc_(r.getResponseText()); if (!lgMailOk_(e)) return 'That doesn\'t look like an email address.';
    lgSendCode_(e, '123456', 'This is a test of the Lockout League emails. Emails left today: ' + MailApp.getRemainingDailyQuota() + '.');
    return '📧 Sent. Check ' + e + '.';
  });
}

// 💬 League feedback (Slip, Dec 13: "Please give feedback (build a spot to give feedback for them)").
// docs/league/feedback/ posts through the bot's /league/web route with city 'feedback:<topic>|<mood>'. Today's bot only
// passes a few short fields along (160 characters each), so the page splits the note over code / k / emailOn / discordOn
// (640 characters in all); a newer bot that also passes msg wins. Each note goes on the League Feedback tab and is
// emailed to the script owner. Anyone can send one (no sign-in), so it's rate-limited.
const LG_FB_TAB_ = 'League Feedback', LG_FB_COLS_ = ['When', 'Topic', 'Mood', 'Message', 'From', 'Email'];
const LG_FB_TOPICS_ = ['General', 'Rules and scoring', 'Sign-up and teams', 'Emails and Discord', 'Bug', 'Idea'];
const LG_FB_MOODS_ = { 1: '😞', 2: '😕', 3: '😐', 4: '🙂', 5: '🤩' };
function lgFeedback_(p) {
  try {
    const C = CacheService.getScriptCache();
    const head = norm_(p.city).replace(/^feedback:/i, '').split('|');
    const topic = LG_FB_TOPICS_.indexOf(norm_(head[0])) >= 0 ? norm_(head[0]) : 'General';
    const mood = LG_FB_MOODS_[Number(head[1])] ? Number(head[1]) : '';
    const msg = String(p.msg != null ? p.msg : [p.code, p.k, p.emailOn, p.discordOn].map((x) => x == null ? '' : String(x)).join('')).replace(/\r/g, '').trim().slice(0, 2000);
    if (msg.length < 3) fail_('Type a few words first.');
    const email = lc_(p.email); if (email && !lgMailOk_(email)) fail_('That email address doesn\'t look right (or leave it blank).');
    const from = norm_(p.club).replace(/[<>]/g, '').slice(0, 80);
    const hour = Number(C.get('lgfb:n') || 0); if (hour >= 40) fail_('Lots of feedback came in just now. Try again in an hour, or tell us in Discord.');
    const sig = 'lgfb:' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, msg, Utilities.Charset.UTF_8));
    if (C.get(sig)) return { ok: true, dup: true };
    C.put('lgfb:n', String(hour + 1), 3600); C.put(sig, '1', 21600);
    const safe = (v) => /^[=+\-@]/.test(v) ? "'" + v : v;   // no spreadsheet formulas from the web
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try { withSlot_(null, () => sheet_(LG_FB_TAB_, LG_FB_COLS_).appendRow([new Date(), topic, mood ? mood + ' ' + LG_FB_MOODS_[mood] : '', safe(msg), safe(from), email])); }
    finally { lock.releaseLock(); }
    try {
      const me = Session.getEffectiveUser().getEmail();
      if (me) lgSendMail_(me, '💬 League feedback: ' + topic + (mood ? ' ' + LG_FB_MOODS_[mood] : ''),
        lgWrap_('<p style="margin:0 0 8px;color:#aab5cd">' + lgH_(topic) + (mood ? ' · ' + LG_FB_MOODS_[mood] : '') + (from ? ' · from ' + lgH_(from) : '') + (email ? ' · ' + lgH_(email) : '') + '</p>' +
          '<p style="white-space:pre-wrap;margin:0">' + lgH_(msg) + '</p><p style="color:#aab5cd;font-size:13px;margin:12px 0 0">Every note is also on the League Feedback tab in Tournament Central.</p>', ''),
        'League feedback (' + topic + '): ' + msg);
    } catch (e) { }
    log_('system', 'League feedback', topic + (from ? ' · ' + from : ''));
    return { ok: true };
  } catch (e) { return { ok: false, error: e.userFacing ? e.message : 'Something went wrong on our end. Try again in a minute.' }; }
}

// 📣 One-time owner note (Slip, Dec 13): "remind them they can put in up to 3 teams and join other MLB teams ... The league
// will do better with more owners on each MLB team and creating a community. These early weeks will be slow and we will
// be working out kinks as we go but it should be fun. Please give feedback." Goes to every rep with a verified email and
// email alerts on (one email per address, naming their teams). Shows the count first; No sends just a preview to you.
// Addresses already sent are remembered (LG_NOTE1_SENT), so running it again only reaches new reps.
const LG_FB_SITE_ = 'https://smallball.club/league/feedback/';
function lgOwnerNote_(email, teams) {
  const n = teams.length, room = Math.max(0, lgMaxTeams_() - n);
  const btn = (href, label, bg) => '<a href="' + href + '" style="display:inline-block;background:' + bg + ';color:#fff;text-decoration:none;font-weight:800;padding:10px 16px;border-radius:999px;margin:4px 6px 4px 0">' + label + '</a>';
  const list = teams.map(lgH_).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const inner =
    '<p style="margin:0 0 12px">Thanks for joining the SmallBall MLB Lockout League! Opening Day is <b>Thursday, Dec 17 at 12 PM ET</b>.</p>' +
    '<p style="margin:0 0 12px"><b>You can rep up to ' + lgMaxTeams_() + ' MLB teams</b>, with a different club on each. Right now you rep the <b>' + list + '</b>' +
      (room ? '. You have room for ' + room + ' more.' : '. That\'s the max. Thank you!') + '</p>' +
    '<p style="margin:0 0 12px"><b>Join other squads too.</b> The league does better with more owners on each MLB team. More owners means more games, more help with lineups and training, and a real squad to win with. Know someone who would like it? Bring them along.</p>' +
    '<p style="margin:0 0 12px"><b>Watch your inbox.</b> Email is the main way we\'ll talk to everyone in this league, so expect regular emails to keep you in the loop. Everything also lives on <a style="color:#f2b705" href="https://smallball.club/league/">SmallBall.Club</a>, in our <a style="color:#f2b705" href="https://discord.gg/DH6KxXHgR">Discord</a>, and in the Club Kit.</p>' +
    '<p style="margin:0 0 12px">A heads up: these early weeks will be slow, and we\'ll be working out kinks as we go. Bear with us. It should be a lot of fun.</p>' +
    '<p style="margin:0 0 12px"><b>Tell us what you think.</b> Good, bad, confusing, or a wild idea, every note gets read.</p>' +
    '<p style="margin:0 0 6px">' + (room ? btn(lgLink_(email), '➕ Join another squad', '#c8102e') : '') + btn(LG_FB_SITE_, '💬 Give feedback', '#1d4ed8') + btn(LG_SITE_, '⚾ League page', '#15264a') + '</p>' +
    '<p style="margin:14px 0 0">See you on the field,<br>Slip</p>';
  const text = 'Thanks for joining the SmallBall MLB Lockout League! Opening Day is Thursday, Dec 17 at 12 PM ET.\n\n' +
    'You can rep up to ' + lgMaxTeams_() + ' MLB teams, with a different club on each. Right now you rep the ' + teams.join(', ') + '.' + (room ? ' You have room for ' + room + ' more: ' + lgLink_(email) : '') + '\n\n' +
    'Join other squads too. The league does better with more owners on each MLB team: more games, more help with lineups and training, and a real squad to win with.\n\n' +
    'Watch your inbox. Email is the main way we\'ll talk to everyone in this league, so expect regular emails to keep you in the loop. Everything also lives on SmallBall.Club (https://smallball.club/league/), in our Discord (https://discord.gg/DH6KxXHgR), and in the Club Kit.\n\n' +
    'These early weeks will be slow, and we\'ll be working out kinks as we go. It should be a lot of fun.\n\nTell us what you think: ' + LG_FB_SITE_ + '\n\nSee you on the field,\nSlip';
  return { subject: '⚾ Lockout League: rep up to 3 teams, and tell us what you think', html: lgWrap_(inner, email), text: text };
}
function lgOwnerNoteList_() {
  const by = {};
  lgRepsX_().rows.forEach((r) => {
    const e = lc_(r.Email); if (!e || !norm_(r.EmailOK) || norm_(r.NotifyEmail) === 'no' || !lgMailOk_(e)) return;
    const c = lgCity_(r.City); if (!c || c.id === 'fa') return;
    (by[e] = by[e] || []).push(c.team);
  });
  return Object.keys(by).map((e) => ({ email: e, teams: by[e] }));
}
function adminLeagueOwnerNote() {
  withUi_((ui) => {
    const sp = PropertiesService['getScriptProperties'](), sent = JSON.parse(sp.getProperty('LG_NOTE1_SENT') || '[]');
    const all = lgOwnerNoteList_(), todo = all.filter((x) => sent.indexOf(x.email) < 0), left = MailApp.getRemainingDailyQuota();
    const reps = lgRepsX_().rows.filter((r) => norm_(r.City) && norm_(r.City) !== 'Waiting list').length;
    const r = ui.alert('⚾ Email every owner a note',
      todo.length + ' owner' + (todo.length === 1 ? '' : 's') + ' will get it (verified email, email alerts on' + (sent.length ? '; ' + sent.length + ' already sent are skipped' : '') + '). ' +
      'The league has ' + reps + ' rep spots in all; reps who only use Discord get no email.\nEmails left today: ' + left + '.\n\n' +
      'YES = send to all ' + todo.length + ' now.\nNO = send one preview to you first (your own teams, or the first owner\'s).\nCANCEL = nothing.', ui.ButtonSet.YES_NO_CANCEL);
    if (r === ui.Button.NO) {
      const me = lc_(Session.getEffectiveUser().getEmail()), mine = all.find((x) => x.email === me) || all[0] || { email: me, teams: ['Seattle Mariners'] };
      const m = lgOwnerNote_(mine.email, mine.teams);
      lgSendMail_(me, '[Preview] ' + m.subject, m.html, m.text);
      return '📧 Preview sent to ' + me + '. Run this again and pick YES to send to everyone.';
    }
    if (r !== ui.Button.YES) return '';
    if (todo.length + 20 > left) return 'Not enough emails left today (' + left + '). Try again tomorrow.';
    let n = 0;
    todo.forEach((x) => {
      const m = lgOwnerNote_(x.email, x.teams);
      try { if (lgSendMail_(x.email, m.subject, m.html, m.text)) { sent.push(x.email); n++; } } catch (e) { log_('system', 'Owner note failed', x.email.replace(/(.).*@/, '$1…@')); }
    });
    sp.setProperty('LG_NOTE1_SENT', JSON.stringify(sent));
    log_('system', 'League owner note sent', n + ' emails');
    return '📣 Sent to ' + n + ' owner' + (n === 1 ? '' : 's') + '.';
  });
}

// 📣 One-time SBMLB update (Slip, Dec 17: "Could we send that out as an SBMLB email to everyone! Include the clubhouse news
// but mention it's still in working beta"): how a day works (numbered, light on the 3-game cap: "they can challenge as much or
// as little as they want, as long as the MLB club as a whole has games on the board") plus the 🏠 Team Clubhouse (beta).
// Same list as the owner note (verified email, email not off). Sent once by the league clock after deploy while LG_NOTE2_ON_
// is true; LG_NOTE2_SENT remembers who got it, so a quota cut-off carries on the next run and nobody gets it twice.
const LG_NOTE2_ON_ = true;   // Slip OK'd the preview, Dec 17
function lgNote2_(email, teams) {
  const btn = (href, label, bg) => '<a href="' + href + '" style="display:inline-block;background:' + bg + ';color:#fff;text-decoration:none;font-weight:800;padding:10px 16px;border-radius:999px;margin:4px 6px 4px 0">' + label + '</a>';
  const names = teams.map((t) => 'the ' + t.team + ' with SmallBall club ' + t.club), list = names.map(lgH_).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const club = 'https://smallball.club/league/club/';
  const steps = [
    ['Every day is a game.', 'Each day of a series, midnight to midnight ET, is one game between your MLB team and the MLB team you\'re playing.'],
    ['Two series a week.', 'Monday to Wednesday is a 3-game series and Thursday to Sunday is a 4-game series. Each one is drawn at noon ET the day before it opens (Sunday and Wednesday), and opens at midnight ET.'],
    ['Play any SmallBall club on the other MLB team.', 'Start BigLeague games with your SmallBall club against their SmallBall clubs. Play as much or as little as you like: each SmallBall club\'s first 3 games a day count, and even 1 helps.'],
    ['No reporting needed.', 'Any BigLeague game between SmallBall clubs on the two MLB teams counts by itself (up to 3 a day for the SmallBall club that starts it). Just play.'],
    ['Every game counts for both MLB teams.', 'Whoever started it, the winning SmallBall club\'s MLB team gets the win and the losing club\'s MLB team gets the loss.'],
    ['The better win % takes the day.', 'The MLB team that wins more of the day\'s games wins that day\'s game in the series.'],
    ['Get games on the board as a team.', 'It\'s the MLB team\'s record that counts, not any one SmallBall club. A few games from a few teammates go a long way.'],
    ['Timing is part of the fun.', 'Holding a game for late in the day can be smart: you\'ll know exactly where the day stands.'],
    ['Check the score any time.', 'League Central shows today\'s game, who\'s winning it if it ended now, and games playing live.']
  ];
  const ol = '<ol style="margin:0 0 14px;padding-left:22px">' + steps.map((x) => '<li style="margin:0 0 8px"><b>' + lgH_(x[0]) + '</b> ' + lgH_(x[1]) + '</li>').join('') + '</ol>';
  const inner =
    '<div style="font-size:21px;font-weight:900;margin:0 0 6px">How a Lockout League day works</div>' +
    '<p style="margin:0 0 12px">Series 1 is underway, and you\'re repping <b>' + list + '</b>. Here\'s the whole thing in a few lines:</p>' + ol +
    '<p style="margin:0 0 6px">' + btn(LG_SITE_, 'League Central', '#c8102e') + '</p>' +
    '<div style="background:#15264a;border:1px solid #2a3c66;border-radius:12px;padding:12px 14px;margin:16px 0 14px">' +
      '<div style="font-size:17px;font-weight:900;margin:0 0 6px">New: Team Clubhouses <span style="background:#f2b705;color:#1a1200;border-radius:6px;padding:2px 7px;font-size:12px;vertical-align:2px">BETA</span></div>' +
      '<p style="margin:0 0 8px">Every MLB team now has its own Clubhouse page: your squad, today\'s game, and a private team chat just for your MLB team\'s reps, with a spot for the captain to pin a note.</p>' +
      '<p style="margin:0 0 8px;color:#aab5cd;font-size:14px">It\'s still in working beta, so expect a few rough edges while we build it out. Tell us what breaks.</p>' +
      '<p style="margin:0">' + teams.map((t) => btn(club + '#' + encodeURIComponent(t.id), 'Your ' + lgH_(t.team.split(' ').slice(-1)[0]) + ' Clubhouse', '#1d4ed8')).join('') + '</p>' +
      '<p style="margin:8px 0 0;color:#aab5cd;font-size:13px">Sign in with this email address. Joined through Discord? Type <b>/league email:</b> with your address first.</p></div>' +
    lgTrialBox_() +
    '<p style="margin:0 0 12px">Questions, ideas, or something confusing? <a style="color:#f2b705" href="' + LG_FB_SITE_ + '">Tell us here</a>.</p>' +
    '<p style="margin:14px 0 0">See you on the field,<br>Slip</p>';
  const text = 'How a Lockout League day works\n\nSeries 1 is underway, and you\'re repping ' + names.join(', ') + '.\n\n' +
    steps.map((x, i) => (i + 1) + '. ' + x[0] + ' ' + x[1]).join('\n') + '\n\nLeague Central: ' + LG_SITE_ + '\n\n' +
    'New: Team Clubhouses (beta). Every team has its own page with a private team chat and a captain\'s pinned note. It\'s still in working beta, so expect rough edges. ' + club + '\n\n' +
    'Trial run: play when you can, and ask questions anytime. Feedback: ' + LG_FB_SITE_ + '\n\nSee you on the field,\nSlip';
  return { subject: '⚾ SBMLB: how a day works, plus Team Clubhouses (beta)', html: lgWrap_(inner, email), text: text };
}
function lgNote2List_() {
  const by = {};
  lgRepsX_().rows.forEach((r) => {
    const e = lc_(r.Email); if (!e || !norm_(r.EmailOK) || norm_(r.NotifyEmail) === 'no' || !lgMailOk_(e)) return;
    const c = lgCity_(r.City); if (!c || c.id === 'fa') return;
    const L = by[e] = by[e] || []; if (!L.some((x) => x.id === c.id)) L.push({ id: c.id, team: c.team, club: norm_(r.ClubID) });
  });
  return Object.keys(by).map((e) => ({ email: e, teams: by[e] }));
}
// 📣 v4.10 (Slip, Dec 17: "I didn't get it"): once the update is done, the desk report's address gets its own copy and
// a plain list: how many it went to, and every rep with no verified email (Discord-only sign-ups), so nobody guesses.
function lgNote2Report_(sent) {
  const to = deskTo_(); if (!to) return;
  const rows = lgRepsX_().rows.filter((r) => { const c = lgCity_(r.City); return c && c.id !== 'fa'; });
  const why = (r) => { const e = lc_(r.Email); return !e ? 'no email on file (signed up in Discord)' : !norm_(r.EmailOK) ? 'email not verified yet' : norm_(r.NotifyEmail) === 'no' ? 'turned league emails off' : !lgMailOk_(e) ? 'email looks wrong' : sent.indexOf(e) < 0 ? 'not sent (will retry)' : ''; };
  const miss = rows.filter((r) => why(r)), got = rows.filter((r) => !why(r));
  const li = (r) => '<li>' + lgH_(lgTeam_(r.City)) + ' · ' + lgH_(lgWho_(r)) + ' · ' + lgH_(r.ClubID) + (why(r) ? ' <span style="color:#ffb020">(' + lgH_(why(r)) + ')</span>' : '') + '</li>';
  const m = lgNote2_(to, []);
  const html = lgWrap_('<div style="font-size:20px;font-weight:900;margin:0 0 8px">📣 SBMLB update: who got it</div><p>Sent to <b>' + sent.length + '</b> email addresses, covering <b>' + got.length + '</b> of ' + rows.length + ' league reps.</p>' +
    (miss.length ? '<p><b>' + miss.length + ' reps didn\'t get it:</b></p><ul>' + miss.map(li).join('') + '</ul><p style="color:#aab5cd;font-size:14px">A rep who signed up in Discord has no email until they add one (smallball.club/league/ → your team → email, or /league email: in Discord). They\'ll get every league email from then on.</p>' : '<p>Every rep got it.</p>') +
    '<p style="color:#aab5cd;font-size:14px">Your own copy of the email is next.</p>', '');
  lgSendMail_(to, '📣 SBMLB update: sent to ' + sent.length + ', ' + miss.length + ' reps missed', html, 'SBMLB update sent to ' + sent.length + ' addresses; ' + miss.length + ' reps had no verified email.');
  lgSendMail_(to, '[Your copy] ' + m.subject, m.html, m.text);
}
function lgNote2Tick_() {
  if (!LG_NOTE2_ON_) return;
  const sp = PropertiesService['getScriptProperties']();
  if (sp.getProperty('LG_NOTE2_DONE') === '1') { if (sp.getProperty('LG_NOTE2_RPT') !== '1') { sp.setProperty('LG_NOTE2_RPT', '1'); try { lgNote2Report_(JSON.parse(sp.getProperty('LG_NOTE2_SENT') || '[]')); } catch (e) { log_('system', 'SBMLB update report failed', String(e && e.message || e).slice(0, 200)); } } return; }
  const lock = LockService.getScriptLock(); if (!lock.tryLock(5000)) return;
  try {
    const sent = JSON.parse(sp.getProperty('LG_NOTE2_SENT') || '[]'), todo = lgNote2List_().filter((x) => sent.indexOf(x.email) < 0);
    let n = 0;
    todo.slice(0, 40).forEach((x) => { const m = lgNote2_(x.email, x.teams);
      try { if (lgSendMail_(x.email, m.subject, m.html, m.text)) { sent.push(x.email); n++; } } catch (e) { log_('system', 'SBMLB update failed', x.email.replace(/(.).*@/, '$1…@')); } });
    sp.setProperty('LG_NOTE2_SENT', JSON.stringify(sent));
    if (todo.length <= 40 && n === todo.length) sp.setProperty('LG_NOTE2_DONE', '1');
    if (n) log_('system', 'SBMLB update sent', n + ' emails (' + sent.length + ' in all)');
    if (sp.getProperty('LG_NOTE2_DONE') === '1' && sp.getProperty('LG_NOTE2_RPT') !== '1') { sp.setProperty('LG_NOTE2_RPT', '1'); try { lgNote2Report_(sent); } catch (e) { log_('system', 'SBMLB update report failed', String(e && e.message || e).slice(0, 200)); } }
  } finally { lock.releaseLock(); }
}

// ===================== 📧 SBTC email alerts: opt-in, any tournament =====================
// Slip, Dec 8: "bringing the email alert system available to any tournaments or leagues we run if people prefer that system."
// Anyone can sign up on docs/alerts/ (email + their club IDs → a 6-digit code, through the bot's /league/web route with
// city 'alerts:'). Then, whenever an SBTC tournament opens a match with one of those clubs in it (Quick Draw, Slow Pitch or a
// Scramble), they get an email: the match, who they play, a ▶ Play button and the deadline. Discord posts don't change.
// One row per email on the Email Alerts tab (main tabs, not a tournament's). The Lockout League and the CFB Playoff keep
// their own alerts (they sign up there).
const AL_TAB_ = 'Email Alerts', AL_COLS_ = ['Email', 'Clubs', 'On', 'Joined', 'Updated', 'Deck', 'DeckHour', 'Prefs', 'DeckSent', 'Chal', 'RU', 'RUHour', 'RUSent', 'RUSecs', 'ChalKinds', 'Mine', 'Push', 'NoMail', 'TPAt', 'TPSent', 'AppSeen', 'WidgetSeen', 'Hill', 'HillSent'], AL_MAX_CLUBS_ = 10;
const AL_SITE_ = 'https://slipnsliders.github.io/smallball-tools/alerts/';
const AL_MAIL_ = { from: 'SBTC Tournaments', head: '🏆 SBTC Tournaments', bar: '#1d4ed8', page: 'Your alert settings', code: 'Your SBTC alerts code: ',
  link: (e) => AL_SITE_ + '#e=' + encodeURIComponent(lc_(e)) + '&k=' + lgKey_(e, 'alerts') };
function alTab_() { return withSlot_(null, () => tabX_(AL_TAB_, AL_COLS_)); }
// 📲 v3.61: how each alert goes out, per address. Letters: m match open, d On Deck, c Challenged (start), f finals, t 🔋 TP.
// Push = letters sent to the phone (none to start), NoMail = letters NOT emailed (none to start: email stays as it was).
const AL_WAYS_ = 'mdcftrph';   // h = ⛰️ Hill Round-Up (v4.17)
// r = ☀ Morning Round-Up (v3.75), p = ✉️ a new owner message (v3.84)
const alWay_ = (r, k) => ({ e: !r || norm_(r.NoMail).indexOf(k) < 0, p: !!r && norm_(r.Push).indexOf(k) >= 0 });
// 📧 v3.77 (Slip, Dec 14: "If I removed from email then it removes from everywhere"): each club has its own email switch
// (Prefs {id:{e:0}} = no emails about this club; its phone alerts and the app carry on).
const alEm_ = (r, id) => !r || odClubOn_(odPrefs_(r), id, 'e');
function alRows_() { const o = {}; alTab_().rows.forEach((r) => { o[lc_(r.Email)] = r; }); return o; }
const PUSH_BAD_ = 'Phone alert failed';
// One alert to the bot: it pushes to the address's phones when push is true, and keeps it in the app's recent alerts
// (only for addresses that opened the app; everyone else is skipped there). m: { title, body, url, tag, badge }.
function pushTo_(email, kind, push, m) {
  try {
    const secret = norm_(botProps_().getProperty('BOT_SECRET')); if (!secret) return 0;
    const r = UrlFetchApp.fetch(mailWorker_() + '/push/send', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ secret: secret, to: lc_(email), kind: kind, push: !!push, title: m.title || '', body: m.body || '', url: m.url || '', tag: m.tag || '', badge: m.badge }) });
    let j = {}; try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) { j = {}; }
    // 📲 v4.41: a refused alert leaves a trace (which kind and why, no address); the health report counts these rows
    if (push && !j.ok) log_('system', PUSH_BAD_, 'kind ' + kind + ' · the bot answered ' + r.getResponseCode());
    else (j.fails || []).forEach((f) => log_('system', PUSH_BAD_, 'kind ' + kind + ' · ' + norm_(f).slice(0, 120)));
    return j.sent || 0;
  } catch (e) { log_('system', PUSH_BAD_, String(e && e.message || e).slice(0, 160)); return 0; }
}
const alClubs_ = (s) => { const o = []; String(s || '').split(/[^\d]+/).forEach((x) => { if (/^\d{1,9}$/.test(x) && o.indexOf(x) < 0) o.push(x); }); return o; };
// clubID → [emails] for everyone with alerts on.
function alSubs_() {
  const by = {};
  alTab_().rows.forEach((r) => { if (norm_(r.On) === 'no' || !lgMailOk_(lc_(r.Email))) return; const P = odPrefs_(r); alClubs_(r.Clubs).filter((id) => odClubOn_(P, id, 'd')).forEach((id) => { (by[id] = by[id] || []).push(lc_(r.Email)); }); });
  return by;
}
// After a match-open post: email every subscriber whose club is in one of the opened matches (one email per address).
function tAlerts_(T, C, E, opened) {
  try {
    const subs = alSubs_(); if (!Object.keys(subs).length) return;
    const scr = T.fmt === 'scramble', slow = isSlow_(C, T), name = norm_(C.TOURNEY_NAME), page = boardUrl_(C);
    const et = (ms) => Utilities.formatDate(new Date(ms), 'America/New_York', 'EEE MMM d, h:mm a') + ' ET';
    const own = (id) => { const e = E[id]; return e ? ownFirst_(norm_(e.Name) || dn_(e)) || norm_(e.Club) : ''; };
    const mail = {};
    opened.forEach((m) => {
      const P = [];
      if (scr && m.games) m.games.forEach((g) => { P.push([g.a, g.b, g.tee === g.a, g.nine]); P.push([g.b, g.a, g.tee === g.b, g.nine]); });
      else { const a = sideClub_(T, m.a), b = sideClub_(T, m.b); P.push([a, b, true, ''], [b, a, true, '']); }
      P.forEach(([me, op, starts, nine]) => { if (!(me > 0 && op > 0)) return; (subs[String(me)] || []).forEach((em) => { (mail[em] = mail[em] || []).push({ m, me, op, starts, nine }); }); });
    });
    const AR = alRows_();
    Object.keys(mail).forEach((em) => {
      const L = mail[em], dl = L.map((x) => x.m.deadline || 0).filter(Boolean).sort()[0], w = alWay_(AR[em], 'm');
      const rows = L.map((x) => '<tr><td style="padding:8px 6px;border-top:1px solid #2a3c66"><b>' + lgH_(x.m.label) + (x.nine ? ' · ' + lgH_(x.nine) + ' 9' : '') + '</b><br>Your club <b>' + lgH_(x.me) + '</b> vs ' + lgH_(own(x.op)) + ' · ' + lgH_(x.op) +
        (E[x.op] && norm_(E[x.op].Stars) !== '' ? ' <span style="background:#3a2a00;color:#ffd75e;border-radius:5px;padding:0 5px;font-size:12px">' + lgH_(lvl_(E[x.op].Stars)) + '★</span>' : '') + '</td>' +
        '<td style="padding:8px 6px;border-top:1px solid #2a3c66;text-align:right">' + (x.starts ? '<a href="https://play.smallball.com/?sbx_as=' + encodeURIComponent(x.me) + '#/team/' + encodeURIComponent(x.op) + '" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:800;padding:7px 14px;border-radius:999px;white-space:nowrap">▶ Play</a>' : '<span style="color:#aab5cd;font-size:13px">they start it</span>') + '</td></tr>').join('');
      const how = scr ? 'Your team plays four games, one per club and nine. Tap ▶ Play on the games you start' + (dl ? ', all by <b>' + et(dl) + '</b>' : '') + '.'
        : slow ? '<b>You have 24 hours' + (dl ? ': play by ' + et(dl) : '') + '.</b> Each club starts one BigLeague game against the other, and total runs wins. Skip your game and you\'re out.'
        : 'No clock: play as soon as you can. Either club can start the BigLeague game, so sort out who starts it in Discord.';
      const html = mailWrap_(AL_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 4px">🔔 Your match is open</div><div style="color:#f2b705;font-weight:700;margin:0 0 12px">' + lgH_(name) + '</div>' +
        '<p style="margin:0 0 6px">' + how + '</p><table style="width:100%;border-collapse:collapse;color:#f4ebd9">' + rows + '</table>' +
        '<ol style="padding-left:18px;color:#f4ebd9"><li>Tap ▶ Play: SmallBall opens ready to play as your club.</li><li>Hit <b>Play</b> (not Exhibition).</li><li>That\'s it: the tournament finds the result by itself.</li></ol>' +
        (page ? '<p style="margin:10px 0 0"><a href="' + page + '" style="color:#f2b705">See the bracket</a></p>' : ''), em);
      if (w.e && L.some((x) => alEm_(AR[em], x.me))) try { lgSendMail_(em, '🔔 ' + name + ': your match is open', html, '', AL_MAIL_.from); } catch (e) { log_('system', 'Alert email failed', String(e && e.message || e).slice(0, 200)); }
      const f = L.find((x) => x.starts) || L[0];   // 📲 v3.61
      pushTo_(em, 'm', w.p, { title: '🔔 ' + name + ': your match is open', body: L.map((x) => 'Your ' + x.me + ' vs ' + own(x.op) + ' · ' + x.op).join('\n') + (dl ? '\nPlay by ' + et(dl) : ''),
        url: f && f.starts ? odPlay_(f.me, f.op) : (page || ''), tag: 'm' + norm_(f && f.m.id) });
    });
    log_('system', 'Email alerts', Object.keys(mail).length + ' sent');
  } catch (e) { log_('system', 'Email alerts failed', String(e && e.message || e).slice(0, 200)); }
}
// ===================== ⚾ On Deck: the daily games-to-start email (v3.50) =====================
// Slip, Dec 13: an opt-in email "like a daily summary of what games they need to play and potential games coming up".
// Named by Slip: ⚾ On Deck, with a **Due up** part (games your club starts now, with ▶ Play) and an **On deck** part
// (what's coming: matches waiting on an opponent, series about to start, CFB windows, Hill charges against you, sign-ups).
// It goes to everyone on the Email Alerts tab (docs/alerts/) who turned On Deck on there (opt-in, off to start), once a day at their hour (Eastern, default
// noon), and only when something is due up. It reads the same public files the Club Kit's ⚡ Game due bar reads
// (tournaments + brackets, the HtH Leaderboard, the Lockout League, the CFB Playoff), so the kit and the email agree.
// Per-club picks (Slip: "Choosing which teams to get alerts would be a necessary option"): the Prefs column holds
// { clubId: { d: 0|1 (games due: On Deck + match-open emails), s: 0|1 (sign-ups) } }; a club not in Prefs gets both.
const OD_RAW_ = 'https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/docs/', OD_SITE_ = 'https://slipnsliders.github.io/smallball-tools/';
const OD_HOUR_ = 12;   // default send hour, ET
const OD_MAIL_ = { from: 'SmallBall.club On Deck', head: '⚾ On Deck', bar: '#1d4ed8', page: 'Your email settings',
  link: (e) => AL_MAIL_.link(e) };
const OD_PAIRS_ = [{ nine: 'Front', a: 0, b: 0, tee: 'A' }, { nine: 'Front', a: 1, b: 1, tee: 'B' }, { nine: 'Back', a: 0, b: 1, tee: 'B' }, { nine: 'Back', a: 1, b: 0, tee: 'A' }];
const odPlay_ = (me, opp) => 'https://play.smallball.com/?sbx_as=' + encodeURIComponent(me) + '#/team/' + encodeURIComponent(opp);
const odEt_ = (ms) => Utilities.formatDate(new Date(ms), 'America/New_York', 'EEE h:mm a') + ' ET';
const odDay_ = (ms) => Utilities.formatDate(new Date(ms || Date.now()), 'America/New_York', 'yyyy-MM-dd');
// Owner names the way the tools show them: a real first + last name shows the first name only.
function odOwn_(c) {
  if (!c) return '';
  const t = norm_(c.o || c.owner || c.name || '').replace(/\s+/g, ' '), w = t.split(' ');
  if (t && w.length >= 2 && w.length <= 4 && w.every((x) => /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’.-]*$/.test(x)) && !/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|team|club|mister|uncle|aunt|papa|mama|doc)\.?$/i.test(w[0])) return w[0];
  return t || norm_(c.n).replace(/^Team /, '');
}
function odGet_(path) {
  try { const r = UrlFetchApp.fetch(OD_RAW_ + path + (path.indexOf('?') < 0 ? '?t=' : '&t=') + Math.floor(Date.now() / 60000), { muteHttpExceptions: true });
    return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null; } catch (e) { return null; }
}
// Every public file On Deck reads, once per run.
function odData_() {
  const idx = odGet_('tournaments/index.json'), T = [];
  ((idx && idx.list) || []).forEach((t) => {
    if (t.status === 'done') return;
    const m = /github\.io\/[^/]+\/(.*)$/.exec(t.url || ''); if (!m) return;
    const D = t.status === 'signups' ? null : odGet_(m[1].replace(/\/?$/, '/') + 'bracket.json');
    T.push({ t: t, D: D });
  });
  return { T: T, H: odGet_('hill/board.json'), L: odGet_('league/league.json'), F: odGet_('playoff/cfb.json') };
}
// What's due up and on deck for one owner's clubs. → { due: [item], deck: [item] }; item = { ev, line, by, me, opp, play }
function odItems_(X, clubs, signClubs) {
  const mine = {}; clubs.forEach((c) => { mine[String(c)] = 1; });
  const has = (id) => !!mine[String(id)], due = [], deck = [], found = [], seen = {};   // 📺 v3.74: found = your games that are found and airing (watch link)
  const add = (arr, x) => { const k = arr === due ? x.me + '>' + x.opp + '>' + x.ev : arr === found ? 'w' + x.watch : x.ev + x.line; if (seen[k]) return; seen[k] = 1; arr.push(x); };
  const vs = (c) => odOwn_(c) + ' · ' + norm_(c && c.id) + (c && norm_(c.st) !== '' ? ' (' + norm_(c.st) + '★)' : '');
  // 🏆 tournaments
  X.T.forEach(({ t, D }) => {
    const name = norm_(t.name).replace(/^SBTC\s+/i, ''), url = t.url || '';
    if (t.status === 'signups' && !(t.signupClose && t.signupClose < Date.now())) {
      const soon = t.signupClose && t.signupClose - Date.now() < 36 * 36e5;
      if (soon && signClubs.length) add(deck, { ev: '✍️ ' + name, line: 'Sign-ups close ' + odEt_(t.signupClose) + (t.stars ? ' · ' + t.stars : ''), url: url, by: t.signupClose });
      return;
    }
    if (!D || !D.matches || D.done) return;
    const scr = D.fmt === 'scramble';
    D.matches.forEach((m) => {
      if (m.w || m.v || m.bye) return;
      if (!(m.a && m.z)) {   // through, waiting on an opponent
        const x = m.a || m.z; if (!x) return;
        const me = scr ? (x.clubs || []).find((c) => has(c.id)) : has(x.id) ? x : null;
        if (me) add(deck, { ev: '🏆 ' + name + ' · ' + m.l, line: me.n + ' is through. The match opens when your opponent is known.', url: url });
        return;
      }
      const sideOf = (s) => scr ? (s.clubs || []).some((c) => has(c.id)) : has(s.id);
      const side = sideOf(m.a) ? 'A' : sideOf(m.z) ? 'B' : ''; if (!side) return;
      const meS = side === 'A' ? m.a : m.z, opS = side === 'A' ? m.z : m.a;
      if (!m.open) { add(deck, { ev: '🏆 ' + name + ' · ' + m.l, line: 'vs ' + (scr ? norm_(opS.n) : vs(opS)) + ' · opens ' + (D.start && D.start > Date.now() ? odEt_(D.start) : 'with the next wave'), url: url }); return; }
      const by = m.dl || 0;
      if (scr) {
        OD_PAIRS_.forEach((p, i) => {
          const ca = (m.a.clubs || [])[p.a], cb = (m.z.clubs || [])[p.b]; if (!ca || !cb) return;
          const me = side === 'A' ? ca : cb, op = side === 'A' ? cb : ca; if (!has(me.id)) return;
          const g = (m.games || [])[i] || {};
          if (g.g && !g.aired) add(found, { ev: '📡 ' + name + ' · ' + m.l + ' · ' + p.nine + ' 9', line: 'Your ' + me.id + ' vs ' + vs(op) + ' · score posts once it airs', watch: watchUrl_(g.g), url: url });
          if (g.g || g.aired) return;
          if (p.tee === side) add(due, { ev: '⛳ ' + name + ' · ' + m.l + ' · ' + p.nine + ' 9', line: 'Your ' + me.id + ' tees off vs ' + vs(op), by: by, me: String(me.id), opp: String(op.id), play: odPlay_(me.id, op.id), url: url });
          else add(deck, { ev: '⛳ ' + name + ' · ' + p.nine + ' 9', line: vs(op) + ' tees off vs your ' + me.id + '. Be ready.', by: by, url: url });
        });
        return;
      }
      if (D.pace === 'slowpitch') {
        const myK = side, opK = side === 'A' ? 'B' : 'A', sp = m.sp || {};
        if (!sp[myK]) add(due, { ev: '🐢 ' + name + ' · ' + m.l, line: 'Your ' + meS.id + ' vs ' + vs(opS) + ' · each club starts one game, total runs wins', by: by, me: String(meS.id), opp: String(opS.id), play: odPlay_(meS.id, opS.id), url: url });
        if (!sp[opK]) add(deck, { ev: '🐢 ' + name + ' · ' + m.l, line: vs(opS) + ' still starts their game vs you', by: by, url: url });
        [myK, opK].forEach((k) => { const L = sp[k]; if (L && !L.aired && L.g) add(found, { ev: '📡 ' + name + ' · ' + m.l, line: (k === myK ? 'Your ' + meS.id + ' vs ' + vs(opS) : vs(opS) + ' vs your ' + meS.id) + ' · score posts once it airs', watch: watchUrl_(L.g), url: url }); });
        return;
      }
      if (m.live && m.g) add(found, { ev: '📡 ' + name + ' · ' + m.l, line: 'Your ' + meS.id + ' vs ' + vs(opS) + ' · result once it airs', watch: watchUrl_(m.g), url: url });
      if (m.live || m.g) return;
      const starts = (meS.s || 99) > (opS.s || 99);
      if (starts) add(due, { ev: '🏆 ' + name + ' · ' + m.l, line: 'Your ' + meS.id + ' vs ' + vs(opS) + ' · you start it', by: by, me: String(meS.id), opp: String(opS.id), play: odPlay_(meS.id, opS.id), url: url });
      else add(deck, { ev: '🏆 ' + name + ' · ' + m.l, line: vs(opS) + ' starts the game vs your ' + meS.id + '. Be ready.', by: by, url: url });
    });
  });
  // ⛰️ Hold the Hill and the 🌱 Farm: charges (Hill 3.85+ boards carry both club IDs)
  const H = X.H;
  if (H) [H, H.farm ? Object.assign({ isFarm: true }, H.farm) : null].forEach((V) => {
    if (!V || !V.ladder) return;
    const all = (V.ace ? [V.ace] : []).concat(V.ladder), lbl = V.isFarm ? '🌱 Farm Hill' : '⛰️ Hold the Hill';
    const isSide = (c, k, p) => { const id = c[k + 'Id']; return id ? String(id) === String(p.clubId) : c[k] === p.name; };
    all.filter((p) => has(p.clubId)).forEach((me) => {
      const c = (V.charges || []).find((x) => x.ch && x.df && (isSide(x, 'ch', me) || isSide(x, 'df', me))); if (!c) return;
      if (/reported|airing/i.test(c.status || '')) return;
      const iCh = isSide(c, 'ch', me), opp = all.find((q) => isSide(c, iCh ? 'df' : 'ch', q)), by = Date.parse(c.deadline) || 0;
      const oc = opp ? { o: opp.name, id: opp.clubId } : { o: iCh ? c.df : c.ch, id: '' };
      if (iCh) add(due, { ev: lbl + ' · your charge', line: 'Your ' + me.clubId + ' vs ' + odOwn_(oc) + (oc.id ? ' · ' + oc.id : ''), by: by, me: String(me.clubId), opp: String(oc.id || ''), play: oc.id ? odPlay_(me.clubId, oc.id) : '', url: OD_SITE_ + 'hill/' });
      else add(deck, { ev: lbl + ' · you were charged', line: odOwn_(oc) + (oc.id ? ' · ' + oc.id : '') + ' charged your ' + me.clubId + '. They start it.', by: by, url: OD_SITE_ + 'hill/' });
    });
  });
  // ⚾ MLB Lockout League (same rules as the kit's Leagues tab)
  const L = X.L, DAY = 864e5;
  if (L && L.cities) {
    const cap = L.perDay || 3;
    L.cities.forEach((c) => (c.reps || []).forEach((r) => {
      const me = String(r.id); if (!has(me)) return;
      const s = (L.series || []).find((x) => (x.status === 'open' || x.status === 'drawn') && (x.home === c.city || x.away === c.city)); if (!s) return;
      const home = s.home === c.city, oc = L.cities.find((x) => x.city === (home ? s.away : s.home)) || { team: home ? s.away : s.home, reps: [] };
      const nd = (s.days && s.days.length) || Math.max(1, Math.round(((s.end || s.start + 3 * DAY) - s.start) / DAY)), di = Math.min(nd - 1, Math.floor((Date.now() - s.start) / DAY));
      const ev = '⚾ ' + (L.name || 'Lockout League') + ' · ' + c.team;
      if (s.status === 'drawn' || di < 0) { add(deck, { ev: ev, line: 'Series vs the ' + oc.team + ' starts ' + odEt_(s.start), url: OD_SITE_ + 'league/' }); return; }
      if (s.rost && (s.rost.h || []).concat(s.rost.a || []).map(String).indexOf(me) < 0) return;
      const d = (s.days || [])[di] || {}, used = d.used || {}, pairs = d.pairs || [], lock = s.rost ? (home ? s.rost.a : s.rost.h).map(String) : null;
      const reps = (oc.reps || []).filter((x) => !lock || lock.indexOf(String(x.id)) >= 0), per = Math.ceil(cap / Math.max(1, lock ? lock.length : reps.length));
      // 📡 v4.04: league games of this club that are on right now (either side), with a watch link
      (d.live || []).filter((g) => String(g.by) === me || String(g.vs) === me).forEach((g) => {
        const mine1 = String(g.by) === me, oid = String(mine1 ? g.vs : g.by), orep = (oc.reps || []).find((x) => String(x.id) === oid);
        add(found, { ev: '📡 ' + ev + ' · game ' + (di + 1), line: (mine1 ? 'Your ' + me + ' vs ' : '') + (orep ? odOwn_({ o: orep.name }) + ' · ' : '') + oid + (mine1 ? '' : ' started vs your ' + me) + ' (the ' + oc.team + ') · ' + (g.c ? 'counts for both teams once it airs' : 'won\'t count: over today\'s limit'), watch: watchUrl_(g.g), url: OD_SITE_ + 'league/' });
      });
      const left = Math.max(0, cap - (used[me] || 0)); if (!left) return;
      const opps = reps.filter((x) => pairs.filter((p) => p === me + '-' + x.id).length < per); if (!opps.length) return;
      const o = opps[0], ends = Math.min(s.start + (di + 1) * DAY, s.end || Infinity);
      add(due, { ev: ev + ' · game ' + (di + 1), line: 'Your ' + me + ' vs ' + odOwn_({ o: o.name }) + ' · ' + o.id + ' (the ' + oc.team + ') · ' + left + ' of ' + cap + ' left today' + (opps.length > 1 ? ' · ' + (opps.length - 1) + ' more to pick from' : '') + (L.trial !== false ? ' · 🧪 trial run: play when you can' : ''), by: ends, me: me, opp: String(o.id), play: odPlay_(me, o.id), url: OD_SITE_ + 'league/' });
    }));
  }
  // 🏈 CFB Playoff
  const F = X.F;
  if (F && F.games) F.games.forEach((g) => ['a', 'b'].forEach((k) => {
    const S = g[k] || {}, O = g[k === 'a' ? 'b' : 'a'] || {}, me = (S.clubs || []).find((c) => has(c.id)); if (!me || g.status === 'final') return;
    const starts = (g.q || []).filter((q) => q.by === k).length, opp = (O.clubs || [])[0], need = F.starts || 2, ev = '🏈 CFB Playoff · ' + S.school + ' vs ' + O.school;
    if (g.status === 'open' && opp && starts < need) add(due, { ev: ev, line: 'Your ' + me.id + ' vs ' + odOwn_({ o: opp.o || opp.n, id: opp.id }) + ' · ' + opp.id + ' · started ' + starts + ' of ' + need, by: g.air || 0, me: String(me.id), opp: String(opp.id), play: odPlay_(me.id, opp.id), url: OD_SITE_ + 'playoff/' });
    else if (g.status !== 'open' && g.open && g.open > Date.now()) add(deck, { ev: ev, line: 'Your window opens ' + odEt_(g.open), by: g.open, url: OD_SITE_ + 'playoff/' });
  }));
  due.sort((a, b) => (a.by || 9e15) - (b.by || 9e15));
  deck.sort((a, b) => (a.by || 9e15) - (b.by || 9e15));
  return { due: due, deck: deck, found: found };
}
function odMail_(email, I, hill) {
  const td = 'padding:9px 0;border-top:1px solid #2a3c66;vertical-align:middle';
  const btn = (u, t) => '<a href="' + u + '" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:800;padding:7px 14px;border-radius:999px;white-space:nowrap;display:inline-block">' + t + '</a>';
  const row = (x, play) => '<tr><td style="' + td + '"><b>' + lgH_(x.ev) + '</b><br><span style="color:#aab5cd;font-size:13px">' + lgH_(x.line) + (x.by ? ' · by <b style="color:#f4ebd9">' + lgH_(odEt_(x.by)) + '</b>' : '') + '</span></td>' +
    '<td style="' + td + ';text-align:right;padding-left:8px">' + (play && x.play ? btn(x.play, '▶ Play') : x.url ? '<a href="' + x.url + '" style="color:#f2b705;font-size:13px">Open</a>' : '') + '</td></tr>';
  const h2 = (t) => '<div style="font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:#f2b705;font-weight:800;margin:16px 0 4px">' + t + '</div>';
  const n = I.due.length;
  return mailWrap_(OD_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 2px">' + (n ? n + ' game' + (n === 1 ? '' : 's') + ' due up' : 'Nothing due up') + '</div>' +
    '<div style="color:#aab5cd;margin:0 0 4px">' + lgH_(Utilities.formatDate(new Date(), 'America/New_York', 'EEEE, MMM d')) + ' · times are Eastern</div>' +
    (n ? h2('⚡ Due up') + '<table style="width:100%;border-collapse:collapse;color:#f4ebd9">' + I.due.map((x) => row(x, true)).join('') + '</table>' : '') +
    (hill ? h2('⛰️ On the Hill · midday') + hlHtml_(hill, HL_DARK_) : '') +
    (I.deck.length ? h2('⚾ On deck') + '<table style="width:100%;border-collapse:collapse;color:#f4ebd9">' + I.deck.slice(0, 12).map((x) => row(x, false)).join('') + '</table>' : '') +
    (n ? '' : '<!--') + '<ol style="padding-left:18px;color:#aab5cd;font-size:13px;margin:14px 0 0"><li>Tap ▶ Play: SmallBall opens ready to play as the right club.</li><li>Hit <b>Play</b> (BigLeague, not Exhibition).</li><li>That\'s it: results are found by themselves.</li></ol>' + (n ? '' : '-->'), email);
}
const odPrefs_ = (r) => { try { const o = JSON.parse(norm_(r.Prefs) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
const odClubOn_ = (P, id, k) => !(P[String(id)] && P[String(id)][k] === 0);
// Runs from tick(): at most every 10 minutes; emails each address whose hour has come and hasn't had today's On Deck.
function odTick_(force) {
  const sc = CacheService.getScriptCache(); if (!force && sc.get('odtick')) return; sc.put('odtick', '1', 600);
  const hr = Number(Utilities.formatDate(new Date(), 'America/New_York', 'H')), today = odDay_();
  const t = alTab_(), todo = t.rows.filter((r) => norm_(r.On) !== 'no' && lc_(r.Deck) === 'yes' && lgMailOk_(lc_(r.Email)) && sentDay_(r.DeckSent) !== today &&
    hr >= (norm_(r.DeckHour) !== '' && !isNaN(Number(r.DeckHour)) ? Number(r.DeckHour) : OD_HOUR_));
  if (!todo.length) return;
  const X = odData_(); let sent = 0;
  todo.forEach((r) => {
    const email = lc_(r.Email), P = odPrefs_(r), all = alClubs_(r.Clubs);
    const I = odItems_(X, all.filter((id) => odClubOn_(P, id, 'd')), all.filter((id) => odClubOn_(P, id, 's')));
    try { t.sh.getRange(r._row, t.head.indexOf('DeckSent') + 1).setNumberFormat('@').setValue(today); } catch (e) { }   // checked for today, sent or not (only this cell, so a settings change isn't overwritten)
    const hlMaybe = hlOn_(r) && hlOdFolds_(r) && !hlSent_(r).pm;   // ⛰️ v4.17: the midday Hill Round-Up rides inside On Deck
    if (!I.due.length && !hlMaybe) return;
    const w = alWay_(r, 'd');   // 📲 v3.61
    if (I.due.length) pushTo_(email, 'd', w.p, { title: '⚾ On Deck: ' + I.due.length + ' game' + (I.due.length === 1 ? '' : 's') + ' due up', body: I.due.slice(0, 3).map((x) => x.ev + ': ' + x.line).join('\n') + (I.due.length > 3 ? '\n+ ' + (I.due.length - 3) + ' more' : ''),
      url: 'https://smallball.club/alerts/?app=1', tag: 'od' + today, badge: I.due.length });
    if (!w.e) return;
    const ec = all.filter((id) => alEm_(r, id)); if (!ec.length) return;   // 📧 v3.77: only clubs with email on
    if (ec.length < all.length) { const IE = odItems_(X, ec.filter((id) => odClubOn_(P, id, 'd')), ec.filter((id) => odClubOn_(P, id, 's'))); if (!IE.due.length && !hlMaybe) return; I.due = IE.due; I.deck = IE.deck; }
    let HD = null; if (hlMaybe) try { HD = hlFold_(t, r, X, true); } catch (e) { HD = null; }
    if (!I.due.length && !HD) return;
    try { if (lgSendMail_(email, I.due.length ? '⚾ On Deck: ' + I.due.length + ' game' + (I.due.length === 1 ? '' : 's') + ' due up' + (HD ? ' · ⛰️ Hill' : '') : '⛰️ ' + hlHead_(true, HD), odMail_(email, I, HD), '', OD_MAIL_.from, { unsub: OD_MAIL_.link(email) + '&unsub=1' })) sent++; }
    catch (e) { log_('system', 'On Deck email failed', String(e && e.message || e).slice(0, 200)); }
  });
  if (sent) log_('system', 'On Deck', sent + ' sent');
}
// Menu: send me my On Deck now (whatever is due for the clubs on my alerts, even if nothing is).
function adminOnDeckPreview() {
  withUi_((ui) => {
    const p = ui.prompt('⚾ On Deck preview', 'Which email on the Email Alerts tab? (its clubs are used; the email goes there)', ui.ButtonSet.OK_CANCEL);
    if (p.getSelectedButton() !== ui.Button.OK) return '';
    const e = lc_(p.getResponseText()), r = alTab_().rows.find((x) => lc_(x.Email) === e);
    if (!r) return 'That email isn\'t on the Email Alerts tab. Sign up on ' + AL_SITE_ + ' first.';
    const P = odPrefs_(r), all = alClubs_(r.Clubs), I = odItems_(odData_(), all.filter((id) => odClubOn_(P, id, 'd')), all.filter((id) => odClubOn_(P, id, 's')));
    if (!I.due.length) I.due.push({ ev: '(preview) Nothing is due up right now', line: 'A real On Deck only goes out when something is.', by: 0 });
    lgSendMail_(e, '⚾ On Deck (preview)', odMail_(e, I), '', OD_MAIL_.from);
    return '⚾ Sent to ' + e + ': ' + I.due.length + ' due up, ' + I.deck.length + ' on deck.';
  });
}
// ===================== ⚔ Challenged: someone started a game against your club (v3.51) =====================
// Slip, Dec 13: "Owners used to get an email every time a team challenged your team … When a game is initiated and then
// in the same email thread, replying with game final key moments links and box score." Opt-in on the alerts page
// (⚔ switch, then per club). Every 5 minutes the script reads each opted-in club's public game list (/games/all?club=),
// the same list the tournaments read. A new game where the club is HOME (the challenger plays away) that is still airing
// (SmallBall hides the runs until then) sends ⚔ "X challenged Y" with a watch link. Once SmallBall shows the runs and
// the game has aired, the final goes out as a reply in the same email thread: score, line score, top hitters, home
// runs and a replay link (box score details need the 🔑 SmallBall login; without it, the score only). A game first seen
// already final (missed, or from before you signed up) sends nothing. Games between one address's own clubs don't count.
// The Challenged tab keeps one row per game and address (MsgId threads the reply; the bot's Cloudflare id).
const CH_TAB_ = 'Challenged', CH_COLS_ = ['GameID', 'Club', 'Email', 'Opp', 'Ends', 'MsgId', 'Subject', 'Final', 'Seen', 'Kind', 'Side'];
// ⚔ games your own club starts (v3.59): Mine letters s = a start email, f = the final + box score. Default f only.
const CH_MINE_ = 'f';
const chMine_ = (r) => { const v = norm_(r.Mine); return v === '' ? CH_MINE_ : v.replace(/[^sf]/g, ''); };
const CH_MAIL_ = { from: 'SmallBall.club Challenged', head: '⚔ Challenged', bar: '#c8102e', page: 'Your email settings', link: (e) => AL_MAIL_.link(e) };
// 📲 v4.19 (Slip, Dec 19: "Suggest the web alerts for folks who want challenged and box score access but allow emails for now"):
// every ⚔ Challenged and box-score email ends with a tip that SB Alerts shows the same thing free (🔴 LIVE now, 📦 New results, phone alerts).
const chWrap_ = (inner, email) => mailWrap_(CH_MAIL_, inner + '<div style="margin:14px 0 0;padding:10px 12px;background:#15264a;border:1px solid #2a3c66;border-radius:8px;font-size:13px;line-height:1.45;color:#aab5cd">' +
  '📲 <b style="color:#f4ebd9">Same thing, no email needed:</b> the SB Alerts app shows games against your clubs under 🔴 LIVE now and every box score under 📦 New results, and it can buzz your phone instead. ' +
  '<a href="' + (email ? AL_MAIL_.link(email) : AL_SITE_) + '" style="color:#f2b705">Open SB Alerts</a>, then pick 📲 for Challenged and Final scores under How you get each alert.</div>', email);
const CH_MAX_CLUBS_ = 60;   // clubs read per run (each is one fetch; Google allows about 20,000 a day)
function chTab_() { return withSlot_(null, () => tabX_(CH_TAB_, CH_COLS_)); }
const chName_ = (s, id) => norm_(String(s || '').replace(/\s*-XsT-\s*$/, '')) || 'Club ' + id;
const chKind_ = (k) => { k = lc_(k); return k === 'big' ? 'BigLeague' : k === 'exhibition' || k === 'exh' ? 'Exhibition' : k ? k.charAt(0).toUpperCase() + k.slice(1) : 'SmallBall'; };
const chMid_ = (id) => { id = norm_(id); return !id ? '' : /^</.test(id) ? id : '<' + id + '>'; };
const chBtn_ = (u, t) => '<a href="' + u + '" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:800;padding:8px 16px;border-radius:999px;white-space:nowrap;display:inline-block">' + t + '</a>';
// ⚔ What kind of game a challenge is (Slip, Dec 14: "options to receive challenge emails for only pro league games, or
// only tournament/league games … note it in the challenge email"). → { k, label }; k: p = ProLeague, e = an event
// (SBTC tournament match, Hill/Farm charge, Lockout League, CFB Playoff), b = other BigLeague, x = exhibition.
// Each address picks its kinds on the alerts page (ChalKinds letters, default all).
const CH_KINDS_ = 'pebx';
function chCtx_(X, g, club) {
  const a = String(g.away_team_id), h = String(g.home_team_id), k = lc_(g.kind), pair = (x, y) => (x === a && y === h) || (x === h && y === a);
  if (k === 'pro' || k === 'proleague') { const O = X.O || {}, t = ((O.owners || []).map((o) => (o.teams || []).find((x) => String(x.id) === String(club))).filter(Boolean))[0];
    return { k: 'p', label: '🏆 ' + (t && t.pl ? ((O.leagues || {})[t.pl[0]] || '') + ' ProLeague game · you\'re ' + t.pl[1] + ' of ' + t.pl[2] : 'ProLeague game') }; }
  if (k === 'exhibition' || k === 'exh') return { k: 'x', label: '🎪 Exhibition' };
  for (const { t, D } of (X.T || [])) {   // 🏆 SBTC tournament matches
    if (!D || !D.matches) continue;
    const m = D.matches.find((x) => x.a && x.z && !x.w && (D.fmt === 'scramble' ? (x.a.clubs || []).concat(x.z.clubs || []).filter((c) => [a, h].indexOf(String(c.id)) >= 0).length === 2 && !((x.a.clubs || []).some((c) => String(c.id) === a) && (x.a.clubs || []).some((c) => String(c.id) === h)) : pair(String(x.a.id), String(x.z.id))));
    if (m) return { k: 'e', label: (D.pace === 'slowpitch' ? '🐢 ' : D.fmt === 'scramble' ? '⛳ ' : '🏆 ') + norm_(t.name).replace(/^SBTC\s+/i, '') + ' · ' + norm_(m.l) };
  }
  const H = X.H; if (H) for (const V of [H, H.farm ? Object.assign({ isFarm: true }, H.farm) : null]) {   // ⛰️ Hill / 🌱 Farm charges
    if (!V) continue; const c = (V.charges || []).find((x) => pair(String(x.chId || ''), String(x.dfId || ''))); if (!c) continue;
    const all = (V.ace ? [Object.assign({ rank: 0 }, V.ace)] : []).concat(V.ladder || []), rk = (id) => { const p = all.find((q) => String(q.clubId) === String(id)); return p ? (p.rank ? '#' + p.rank : 'the ' + (V.isFarm ? 'Farm Dog' : 'Ace')) : ''; };
    return { k: 'e', label: (V.isFarm ? '🌱 Farm Hill' : '⛰️ Hold the Hill') + ' charge · ' + [rk(c.chId), rk(c.dfId)].filter(Boolean).join(' charging ') + (/title/i.test(c.type || '') ? ' · 👑 title shot' : '') };
  }
  const L = X.L; if (L && L.cities) {   // ⚾ Lockout League
    // v3.68: only a game in an OPEN series between these two cities counts (Slip, Dec 14: an alert called a game Lockout League before Opening Day)
    const cityOf = (id) => L.cities.find((c) => (c.reps || []).some((r) => String(r.id) === id)), ca = cityOf(a), chh = cityOf(h), now = Date.now();
    const s = ca && chh && ca.city !== chh.city ? (L.series || []).find((x) => x.status === 'open' && ((x.home === ca.city && x.away === chh.city) || (x.home === chh.city && x.away === ca.city)) && (!x.start || x.start <= now) && (!x.end || now < x.end)) : null;
    if (s && lgKinds_().indexOf(k) >= 0) return { k: 'e', label: '⚾ Lockout League · ' + ca.team + ' at ' + chh.team };
  }
  const F = X.F; if (F && F.games) {   // 🏈 CFB Playoff
    const fg = F.games.find((x) => x.status !== 'final' && ((x.a && x.a.clubs) || []).concat((x.b && x.b.clubs) || []).filter((c) => [a, h].indexOf(String(c.id)) >= 0).length === 2);
    if (fg) return { k: 'e', label: '🏈 CFB Playoff · ' + fg.a.school + ' vs ' + fg.b.school };
  }
  return { k: 'b', label: '⚾ BigLeague game' };
}
// clubId → [emails] for everyone with ⚔ Challenged on (and that club ticked).
function chSubs_() {
  const by = {};
  alTab_().rows.forEach((r) => { if (norm_(r.On) === 'no' || lc_(r.Chal) !== 'yes' || !lgMailOk_(lc_(r.Email))) return; const P = odPrefs_(r);
    alClubs_(r.Clubs).filter((id) => odClubOn_(P, id, 'c')).forEach((id) => { (by[id] = by[id] || []).push({ e: lc_(r.Email), r: r, own: alClubs_(r.Clubs), kinds: norm_(r.ChalKinds) === '' ? CH_KINDS_ : norm_(r.ChalKinds), mine: chMine_(r) }); }); });
  return by;
}
function chStartMail_(email, g, club, cx) {
  if (String(g.away_team_id) === String(club)) return chMineMail_(email, g, club, cx);
  const me = chName_(g.home_name, club), op = chName_(g.away_name, g.away_team_id), ends = Date.parse(g.finished_at) || 0, tag = cx ? { p: 'ProLeague', e: cx.label.replace(/^\S+\s/, '').split(' · ')[0], x: 'Exhibition' }[cx.k] : '';
  const subject = '⚔ ' + (tag ? '[' + tag + '] ' : '') + op + ' challenged ' + me + ' (' + odEt_(Date.now()) + ')';
  const html = chWrap_( (cx ? '<div style="display:inline-block;background:#15264a;border:1px solid #2a3c66;border-radius:6px;padding:4px 10px;font-weight:800;color:#f2b705;margin:0 0 10px">' + lgH_(cx.label) + '</div>' : '') + '<div style="font-size:20px;font-weight:900;margin:0 0 4px">⚔ You\'ve been challenged</div>' +
    '<p style="margin:0 0 10px"><b>' + lgH_(op) + '</b> <span style="color:#aab5cd">(' + lgH_(g.away_team_id) + ')</span> started a ' + lgH_(cx && cx.k === 'p' ? 'ProLeague' : chKind_(g.kind)) + ' game against your <b>' + lgH_(me) + '</b> <span style="color:#aab5cd">(' + lgH_(club) + ')</span>. It\'s on now.</p>' +
    '<p style="margin:0 0 14px">' + chBtn_(watchUrl_(g.game_id), '📺 Watch it live') + '</p>' +
    '<p style="margin:0;color:#aab5cd;font-size:13px">' + (ends ? 'It\'s over about <b style="color:#f4ebd9">' + lgH_(odEt_(ends)) + '</b>. ' : '') + 'The final score and box score come as a reply in this email thread once the game has aired, so nothing gets spoiled.</p>', email);
  return { subject: subject, html: html, text: op + ' challenged your ' + me + '. Watch: ' + watchUrl_(g.game_id) };
}
// 📺 A game your own club started (v3.59, only if the address ticked it): the watch link, the final follows as a reply.
function chMineMail_(email, g, club, cx) {
  const me = chName_(g.away_name, club), op = chName_(g.home_name, g.home_team_id), ends = Date.parse(g.finished_at) || 0, tag = cx ? { p: 'ProLeague', e: cx.label.replace(/^\S+\s/, '').split(' · ')[0], x: 'Exhibition' }[cx.k] : '';
  const subject = '⚾ ' + (tag ? '[' + tag + '] ' : '') + me + ' vs ' + op + ' (' + odEt_(Date.now()) + ')';
  const html = chWrap_( (cx ? '<div style="display:inline-block;background:#15264a;border:1px solid #2a3c66;border-radius:6px;padding:4px 10px;font-weight:800;color:#f2b705;margin:0 0 10px">' + lgH_(cx.label) + '</div>' : '') + '<div style="font-size:20px;font-weight:900;margin:0 0 4px">⚾ Your game is on</div>' +
    '<p style="margin:0 0 10px">Your <b>' + lgH_(me) + '</b> <span style="color:#aab5cd">(' + lgH_(club) + ')</span> started a ' + lgH_(cx && cx.k === 'p' ? 'ProLeague' : chKind_(g.kind)) + ' game at <b>' + lgH_(op) + '</b> <span style="color:#aab5cd">(' + lgH_(g.home_team_id) + ')</span>.</p>' +
    '<p style="margin:0 0 14px">' + chBtn_(watchUrl_(g.game_id), '📺 Watch it live') + '</p>' +
    '<p style="margin:0;color:#aab5cd;font-size:13px">' + (ends ? 'It\'s over about <b style="color:#f4ebd9">' + lgH_(odEt_(ends)) + '</b>. ' : '') + 'The final score and box score come as a reply in this email thread once the game has aired.</p>', email);
  return { subject: subject, html: html, text: me + ' vs ' + op + '. Watch: ' + watchUrl_(g.game_id) };
}
// The box score part of the final, from the game record (needs the SmallBall login). '' if it can't be read.
function chBox_(gid, club, full) {
  const x = gameRecord_(gid); if (x.err) return '';
  const G = x.g, R = G.result || {}, P = R.players || {}, ro = G.rosters || {}, L = R.line || {};
  const sides = ['away', 'home'].map((sd) => { const r = ro[sd] || {}, ids = r.player_ids || [], cards = r.cards || [], pos = r.positions || [];
    const pl = ids.map((id, i) => { const s = P[id] || {}; return { n: (cards[i] || {}).name || '#' + id, pos: pos[i] || '', h: +s.h || 0, ab: +s.ab || 0, hr: +s.hr || 0, rbi: +s.rbi || 0, b2: +s.b2 || 0, b3: +s.b3 || 0, bb: +s.bb || 0, k: +s.k || 0, e: +s.e || 0, ip: +s.ip || 0 }; });
    return { sd: sd, name: chName_(G[sd + '_name'] || r.name, G[sd + '_team_id']), runs: Number(G[sd + '_runs'] != null ? G[sd + '_runs'] : R[sd + '_runs']) || 0, hits: pl.reduce((a, p) => a + p.h, 0), line: (L[sd] || []).map((v) => v == null || v === '' ? 'x' : String(v)), pl: pl }; });
  const n = Math.max(9, sides[0].line.length, sides[1].line.length), th = 'padding:3px 5px;text-align:center;color:#aab5cd;font-size:12px', tdc = 'padding:3px 5px;text-align:center;border-top:1px solid #2a3c66';
  let box = '<table style="width:100%;border-collapse:collapse;color:#f4ebd9;font-size:13px;margin:6px 0 12px"><tr><td style="' + th + ';text-align:left"></td>';
  for (let i = 0; i < n; i++) box += '<td style="' + th + '">' + (i + 1) + '</td>';
  box += '<td style="' + th + ';color:#f2b705">R</td><td style="' + th + '">H</td></tr>';
  sides.forEach((s) => { box += '<tr><td style="' + tdc + ';text-align:left;font-weight:700;white-space:nowrap">' + lgH_(s.name.slice(0, 18)) + '</td>';
    for (let i = 0; i < n; i++) box += '<td style="' + tdc + '">' + lgH_(s.line[i] != null ? s.line[i] : '') + '</td>';
    box += '<td style="' + tdc + ';font-weight:900;color:#f2b705">' + s.runs + '</td><td style="' + tdc + '">' + s.hits + '</td></tr>'; });
  box += '</table>';
  if (full) return box + chBoxFull_(sides, R);   // 📋 v3.89: the app's 📰 Box = every player's line (Slip, Dec 16: "a full box score with all player stat lines")
  const top = sides.map((s) => { const b = s.pl.slice().sort((p, q) => (q.h - p.h) || (q.hr - p.hr) || (q.rbi - p.rbi)).slice(0, 2).filter((p) => p.h > 0);
    return b.length ? '<div style="margin:0 0 4px"><b>' + lgH_(s.name) + ':</b> ' + b.map((p) => lgH_(p.n) + ' ' + p.h + '-' + p.ab + (p.hr ? ', ' + p.hr + ' HR' : '') + (p.rbi ? ', ' + p.rbi + ' RBI' : '')).join(' · ') + '</div>' : ''; }).join('');
  const hrs = []; sides.forEach((s) => s.pl.forEach((p) => { if (p.hr) hrs.push('💥 ' + lgH_(p.n) + ' (' + lgH_(s.name) + ')' + (p.hr > 1 ? ' ×' + p.hr : '')); }));
  return box + (top ? '<div style="font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:#f2b705;font-weight:800;margin:8px 0 4px">⭐ Top hitters</div><div style="font-size:14px">' + top + '</div>' : '') +
    (hrs.length ? '<div style="font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:#f2b705;font-weight:800;margin:12px 0 4px">💥 Home runs</div><div style="font-size:14px">' + hrs.join('<br>') + '</div>' : '');
}
// 📋 v3.89 (Slip, Dec 16: "I want a full box score with all player stat lines"): each club's batting order with AB H 2B 3B HR RBI BB K,
// a totals row and errors, then the pitching line (the pitcher's IP; hits, runs, walks, strikeouts and homers are what the other side did).
function chBoxFull_(sides, R) {
  const th = 'padding:3px 4px;text-align:right;color:#aab5cd;font-size:11px;font-weight:700', td = 'padding:3px 4px;text-align:right;border-top:1px solid #1e2d52;font-variant-numeric:tabular-nums',
    nm = 'padding:3px 4px;text-align:left;border-top:1px solid #1e2d52;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis', K = ['ab', 'h', 'b2', 'b3', 'hr', 'rbi', 'bb', 'k'], HD = ['AB', 'H', '2B', '3B', 'HR', 'RBI', 'BB', 'K'];
  const ttl = (t) => '<div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#f2b705;font-weight:800;margin:12px 0 2px">' + t + '</div>';
  const tbl = '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;color:#f4ebd9;font-size:13px">';
  let out = '';
  sides.forEach((s, si) => {
    const op = sides[1 - si], tot = {}; K.forEach((k) => { tot[k] = s.pl.reduce((a, p) => a + p[k], 0); });
    out += ttl('⚾ ' + lgH_(s.name) + ' batting') + tbl + '<tr><td style="' + th + ';text-align:left">Player</td>' + HD.map((h) => '<td style="' + th + '">' + h + '</td>').join('') + '</tr>';
    s.pl.forEach((p) => { out += '<tr><td style="' + nm + '">' + (p.pos ? '<span style="color:#aab5cd;font-size:11px;display:inline-block;min-width:22px">' + lgH_(p.pos) + '</span>' : '') + lgH_(p.n) + (p.e ? ' <span style="color:#ef4444;font-size:11px">E' + (p.e > 1 ? p.e : '') + '</span>' : '') + '</td>' +
      K.map((k) => '<td style="' + td + (k === 'hr' && p.hr ? ';color:#f2b705;font-weight:800' : '') + '">' + p[k] + '</td>').join('') + '</tr>'; });
    out += '<tr><td style="' + nm + ';font-weight:800">Totals' + (Number((R.errors || {})[s.sd]) ? ' <span style="color:#ef4444;font-size:11px">' + Number(R.errors[s.sd]) + ' E</span>' : '') + '</td>' + K.map((k) => '<td style="' + td + ';font-weight:800">' + tot[k] + '</td>').join('') + '</tr></table></div>';
    s.tot = tot; s.op = op;
  });
  out += ttl('🔥 Pitching') + tbl + '<tr><td style="' + th + ';text-align:left">Pitcher</td>' + ['IP', 'H', 'R', 'BB', 'K', 'HR'].map((h) => '<td style="' + th + '">' + h + '</td>').join('') + '</tr>';
  sides.forEach((s) => { const o = s.op.tot || {}; s.pl.filter((p) => p.pos === 'P' || p.ip > 0).forEach((p) => {
    out += '<tr><td style="' + nm + '"><span style="color:#aab5cd;font-size:11px;display:inline-block;min-width:34px">' + lgH_(s.name.slice(0, 3).toUpperCase()) + '</span>' + lgH_(p.n) + '</td>' + [p.ip || '—', o.h, s.op.runs, o.bb, o.k, o.hr].map((v) => '<td style="' + td + '">' + v + '</td>').join('') + '</tr>'; }); });
  return out + '</table></div>';
}
function chFinalMail_(email, g, club, ctx) {
  const meHome = String(g.home_team_id) === String(club), my = Number(meHome ? g.home_runs : g.away_runs), th = Number(meHome ? g.away_runs : g.home_runs);
  const me = chName_(meHome ? g.home_name : g.away_name, club), op = chName_(meHome ? g.away_name : g.home_name, meHome ? g.away_team_id : g.home_team_id);
  const won = my > th, head = (won ? '✅ ' + me + ' won ' : '❌ ' + me + ' lost ') + my + '-' + th;
  const html = chWrap_( '<div style="font-size:13px;color:#aab5cd;margin:0 0 2px">Final · ' + lgH_(norm_(ctx) || chKind_(g.kind)) + ' · vs ' + lgH_(op) + '</div>' +
    '<div style="font-size:22px;font-weight:900;margin:0 0 8px">' + lgH_(head) + '</div>' + chBox_(g.game_id, club, true) +
    '<p style="margin:14px 0 6px">' + chBtn_(watchUrl_(g.game_id), '▶ Watch the replay') + '</p>' +
    '<p style="margin:0;color:#aab5cd;font-size:13px">With the Club Kit, the replay\'s 🎛 Game Center lists every key moment with ▶ to jump right to it.</p>', email);
  return { html: html, text: head + ' vs ' + op + '. Replay: ' + watchUrl_(g.game_id) };
}
// Runs from tick(): at most every 5 minutes.
function chTick_(force) {
  const sc = CacheService.getScriptCache(); if (!force && sc.get('chtick')) return; sc.put('chtick', '1', 300);
  const subs = chSubs_(), clubs = Object.keys(subs); if (!clubs.length) return;
  const t = chTab_(), seen = {}, open = {}, now = Date.now(), col = (k) => t.head.indexOf(k) + 1;
  t.rows.forEach((r) => { const k = norm_(r.GameID) + '|' + lc_(r.Email); seen[k] = 1; if (norm_(r.Final) === '') (open[norm_(r.Club)] = open[norm_(r.Club)] || []).push(r); });
  // clubs with a game waiting on its final go first, then the rest (oldest-checked first would need more state; keep it simple)
  clubs.sort((a, b) => (open[b] ? 1 : 0) - (open[a] ? 1 : 0));
  let starts = 0, finals = 0, X = null, AR = null;
  const ctxOf = (g, club) => { try { if (!X) { X = odData_(); X.O = odGet_('owners/owners.json') || {}; } return chCtx_(X, g, club); } catch (e) { return { k: 'b', label: '⚾ BigLeague game' }; } };
  clubs.slice(0, CH_MAX_CLUBS_).forEach((club) => {
    let rows; try { rows = clubGames_(club); } catch (e) { return; }
    // ⚔ new challenges: this club is home, the game is still airing
    rows.forEach((g) => {
      const away = String(g.away_team_id) === String(club);   // v3.59: a game this club started
      if ((!away && String(g.home_team_id) !== String(club)) || g.away_runs != null || g.home_runs != null) return;
      const ends = Date.parse(g.finished_at) || 0; if (ends && ends < now - 10 * 60000) return;
      subs[club].forEach((s) => {
        const k = String(g.game_id) + '|' + s.e; if (seen[k]) return;
        if (away && !s.mine) return;   // games you start: nothing wanted (and no row, so turning it on later still catches it)
        seen[k] = 1;
        const opp = String(away ? g.home_team_id : g.away_team_id);
        const row = { GameID: String(g.game_id), Club: String(club), Email: s.e, Opp: opp, Ends: ends ? new Date(ends).toISOString() : '', MsgId: '', Subject: '', Final: '', Seen: now_(), Side: away ? 'away' : 'home' };
        if (s.own.indexOf(opp) >= 0) { row.Final = 'own'; appendRow_(t, row); return; }   // your own clubs playing each other
        const cx = ctxOf(g, club); row.Kind = cx.label;
        if (s.kinds.indexOf(cx.k) < 0) { row.Final = 'skip'; appendRow_(t, row); return; }   // a kind this address turned off
        if (away && s.mine.indexOf('s') < 0) { appendRow_(t, row); return; }   // box score only: no start email, the final comes on its own
        const m = chStartMail_(s.e, g, club, cx), w0 = alWay_(s.r, 'c'), w = { e: w0.e && alEm_(s.r, club), p: w0.p }; let id = '';
        if (w.e) try { const r = lgSendMail_(s.e, m.subject, m.html, m.text, CH_MAIL_.from, { unsub: CH_MAIL_.link(s.e) + '&unsub=1' }); id = typeof r === 'string' ? r : ''; if (r) starts++; }
        catch (e) { log_('system', 'Challenged email failed', String(e && e.message || e).slice(0, 200)); }
        pushTo_(s.e, 'c', w.p, { title: m.subject.replace(/ \([^)]*\)$/, ''), body: (cx && cx.label ? cx.label + '\n' : '') + '📺 Tap to watch it live', url: watchUrl_(g.game_id), tag: 'g' + g.game_id });   // 📲 v3.61
        row.MsgId = id; row.Subject = w.e ? m.subject : ''; appendRow_(t, row);   // no start email → the final comes as its own email
      });
    });
    // 🏁 finals for this club's open rows
    if ((open[club] || []).length && !AR) AR = alRows_();
    (open[club] || []).forEach((r) => {
      const g = rows.find((x) => String(x.game_id) === norm_(r.GameID)), ends = Date.parse(norm_(r.Ends)) || 0;
      if (!g) { if (ends && now - ends > 6 * 3600000) t.sh.getRange(r._row, col('Final')).setValue('gone'); return; }
      if (g.away_runs == null || g.home_runs == null || (Date.parse(g.finished_at) || 0) > now) return;
      t.sh.getRange(r._row, col('Final')).setValue(now_());   // first, so a slow send can't send it twice
      const m = chFinalMail_(lc_(r.Email), g, club, r.Kind), mid = chMid_(r.MsgId), subj = norm_(r.Subject) || '⚔ Challenged';
      const solo = !norm_(r.Subject);   // a game you started (box score only), or a start that went to the phone only (v3.61)   // v3.59: a game you started, box score only → its own email
      const kl = norm_(r.Kind), tag = /ProLeague/.test(kl) ? 'ProLeague' : /Exhibition/.test(kl) ? 'Exhibition' : !kl || /BigLeague game/.test(kl) ? '' : kl.replace(/^\S+\s/, '').split(' · ')[0];
      const fsub = solo ? '⚾ ' + (tag ? '[' + tag + '] ' : '') + 'Final: ' + m.text.split('. Replay')[0] : 'Re: ' + subj;
      const fw0 = alWay_(AR[lc_(r.Email)], 'f'), fw = { e: fw0.e && alEm_(AR[lc_(r.Email)], club), p: fw0.p };   // 📲 v3.61, 📧 v3.77 per club
      pushTo_(lc_(r.Email), 'f', fw.p, { title: '📦 ' + (tag ? '[' + tag + '] ' : '') + 'Final', body: m.text.split('. Replay')[0], url: watchUrl_(g.game_id), tag: 'g' + g.game_id });
      if (fw.e) try { if (lgSendMail_(lc_(r.Email), fsub, m.html, m.text, CH_MAIL_.from, { inReplyTo: mid, references: mid, unsub: CH_MAIL_.link(lc_(r.Email)) + '&unsub=1' })) finals++; }
      catch (e) { log_('system', 'Challenged final failed', String(e && e.message || e).slice(0, 200)); }
    });
  });
  if (starts || finals) log_('system', 'Challenged emails', starts + ' challenged, ' + finals + ' finals');
}
// Menu: check for challenges now (skips the 5-minute wait).
function adminChallengedNow() { withUi_(() => { chTick_(true); return '⚔ Checked. Anything new is on the Challenged tab.'; }); }
// The day a "Sent" cell holds, as yyyy-MM-dd ET. Sheets turns a written '2026-12-14' into a date, so a plain text compare
// never matched and the Round-Up / On Deck went out again every 10 minutes (fixed v3.55).
const sentDay_ = (v) => (v instanceof Date ? odDay_(v.getTime()) : norm_(v));
// 📧 Email Readers tab (Slip, Dec 13: "a running list of email alert users and morning round up readers"): one row per
// address with what they get, rebuilt by the menu and once a day by the Round-Up clock. Private: it stays in the Sheet.
const ER_TAB_ = 'Email Readers', ER_COLS_ = ['Email', 'Owner', 'Clubs', 'Match alerts', 'On Deck', 'Round-Up', 'Challenged', 'Last Round-Up', 'Joined'];
function erRefresh_() {
  const rows = alTab_().rows, O = odGet_('owners/owners.json') || {}, own = {};
  (O.owners || []).forEach((o) => (o.teams || []).forEach((t) => { own[String(t.id)] = o.n; }));
  const yes = (b) => (b ? '✅' : ''), out = rows.filter((r) => lgMailOk_(lc_(r.Email))).map((r) => { const on = norm_(r.On) !== 'no', cl = alClubs_(r.Clubs);
    return [lc_(r.Email), cl.map((id) => own[id]).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).join(', '), cl.join(' '), yes(on),
      on && lc_(r.Deck) === 'yes' ? '✅ ' + (norm_(r.DeckHour) !== '' ? r.DeckHour : OD_HOUR_) + ':00 ET' : '', on && lc_(r.RU) === 'yes' ? '✅ ' + (norm_(r.RUHour) !== '' ? r.RUHour : RU_HOUR_) + ':00 ET' : '',
      yes(on && lc_(r.Chal) === 'yes'), sentDay_(r.RUSent), r.Joined instanceof Date ? odDay_(r.Joined.getTime()) : norm_(r.Joined)]; });
  const n = (k) => out.filter((x) => x[k]).length;
  return withSlot_(null, () => {
    const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(ER_TAB_); if (!sh) sh = ss.insertSheet(ER_TAB_); sh.clear();
    sh.getRange(1, 1, 1, 6).setValues([['📧 ' + out.length + ' addresses', '🔔 ' + n(3) + ' match alerts', '⚾ ' + n(4) + ' On Deck', '☀ ' + n(5) + ' Round-Up', '⚔ ' + n(6) + ' Challenged', 'Updated ' + Utilities.formatDate(new Date(), 'America/New_York', 'MMM d, h:mm a') + ' ET']]).setFontWeight('bold');
    sh.getRange(2, 1, 1, ER_COLS_.length).setValues([ER_COLS_]).setFontWeight('bold').setBackground('#efe6cf');
    if (out.length) sh.getRange(3, 1, out.length, ER_COLS_.length).setNumberFormat('@').setValues(out);
    sh.setFrozenRows(2);
    return { all: out.length, al: n(3), od: n(4), ru: n(5), ch: n(6) };
  });
}
function adminEmailReaders() { withUi_(() => { const c = erRefresh_(); return '📧 Email Readers tab updated: ' + c.all + ' addresses · 🔔 ' + c.al + ' match alerts · ⚾ ' + c.od + ' On Deck · ☀ ' + c.ru + ' Round-Up · ⚔ ' + c.ch + ' Challenged.'; }); }
// ===================== ☀ Morning Round-Up: the daily newsletter + game alerts for all your clubs (v3.52) =====================
// Slip, Dec 13: "Opting in to a SmallBall.club Morning Round up … All clubs status' and information … part newsletter part
// game alert system." Default 5 AM ET ("for the early risers"), each owner picks their own hour. Opt-in on the alerts
// page (☀ switch + hour, per club ☀ column). It goes every day, quiet days too (it's a newsletter):
//   ⚡ Due today (On Deck's Due up, with ▶ Play) and Coming up (On Deck's on-deck list),
//   🏟 Your clubs (stars, BigLeague record, ProLeague place, Hill rank, Lockout League team, open events, last active),
//   📰 Around SmallBall (champions crowned in the last day, the Hill's #1, the SmallBall Health score and phase).
// Everything comes from the repo's public files (the same ones On Deck and the Active Owners page read).
const RU_HOUR_ = 5;   // default send hour, ET
const RU_MAIL_ = { from: 'SmallBall.club Round-Up', head: '☀ SmallBall.club Morning Round-Up', bar: '#b45309', page: 'Your email settings', link: (e) => AL_MAIL_.link(e) };
const ruAgo_ = (s) => { if (!s) return ''; const h = (Date.now() / 1000 - s) / 3600; return h < 24 ? 'active in the last 24 h' : h < 72 ? 'active in the last 3 days' : h < 168 ? 'active this week' : 'last active over a week ago'; };
// The Round-Up is a newspaper on your front step (Slip, Dec 13: "A little more pizazz … like a newspaper on your front
// step … owners decide how much info they want"): a masthead, a lead story, then the sections the owner picked on the
// alerts page (Prefs _rus, letters; default all): d = ⚡ your games today, c = 🏟 your clubs (with yesterday's scores),
// n = 📰 around SmallBall, l = 📊 leaders, h = 🩺 State of SmallBall.
const RU_SECS_ = 'dcnlhw';
// Team colours for the Round-Up's club cards (copied from docs/league/ and docs/playoff/): name → [abbr, background, text, border]
const RU_MLB_ = {"Baltimore Orioles": ["BAL", "#DF4601", "#FFFFFF", "#000000"], "Boston Red Sox": ["BOS", "#0C2340", "#FFFFFF", "#BD3039"], "New York Yankees": ["NYY", "#0C2340", "#FFFFFF", "#C4CED3"], "Tampa Bay Rays": ["TB", "#092C5C", "#8FBCE6", "#F5D130"], "Toronto Blue Jays": ["TOR", "#134A8E", "#FFFFFF", "#E8291C"], "Chicago White Sox": ["CWS", "#27251F", "#FFFFFF", "#C4CED4"], "Cleveland Guardians": ["CLE", "#00385D", "#FFFFFF", "#E50022"], "Detroit Tigers": ["DET", "#0C2340", "#FFFFFF", "#FA4616"], "Kansas City Royals": ["KC", "#004687", "#FFFFFF", "#BD9B60"], "Minnesota Twins": ["MIN", "#002B5C", "#FFFFFF", "#D31145"], "Los Angeles Angels": ["LAA", "#BA0021", "#FFFFFF", "#003263"], "Texas Rangers": ["TEX", "#003278", "#FFFFFF", "#C0111F"], "Houston Astros": ["HOU", "#002D62", "#FFFFFF", "#EB6E1F"], "Athletics": ["ATH", "#003831", "#EFB21E", "#EFB21E"], "Seattle Mariners": ["SEA", "#0C2C56", "#FFFFFF", "#005C5C"], "Atlanta Braves": ["ATL", "#13274F", "#FFFFFF", "#CE1141"], "Miami Marlins": ["MIA", "#000000", "#00A3E0", "#EF3340"], "Philadelphia Phillies": ["PHI", "#E81828", "#FFFFFF", "#002D72"], "New York Mets": ["NYM", "#002D72", "#FFFFFF", "#FF5910"], "Washington Nationals": ["WSH", "#AB0003", "#FFFFFF", "#14225A"], "Chicago Cubs": ["CHC", "#0E3386", "#FFFFFF", "#CC3433"], "Cincinnati Reds": ["CIN", "#C6011F", "#FFFFFF", "#000000"], "Milwaukee Brewers": ["MIL", "#12284B", "#FFC52F", "#FFC52F"], "Pittsburgh Pirates": ["PIT", "#27251F", "#FDB827", "#FDB827"], "St. Louis Cardinals": ["STL", "#C41E3A", "#FFFFFF", "#0C2340"], "Colorado Rockies": ["COL", "#33006F", "#FFFFFF", "#C4CED4"], "Los Angeles Dodgers": ["LAD", "#005A9C", "#FFFFFF", "#EF3E42"], "Arizona Diamondbacks": ["ARI", "#A71930", "#FFFFFF", "#E3D4AD"], "San Diego Padres": ["SD", "#2F241D", "#FFC425", "#FFC425"], "San Francisco Giants": ["SF", "#27251F", "#FD5A1E", "#FD5A1E"]};
const RU_CFB_ = {"Georgia": ["UGA", "#BA0C2F", "#000000"], "Utah": ["UTAH", "#CC0000", "#FFFFFF"], "Notre Dame": ["ND", "#0C2340", "#C99700"], "Wake Forest": ["WAKE", "#000000", "#9E7E38"], "Texas": ["TEX", "#BF5700", "#FFFFFF"], "Tennessee": ["TENN", "#FF8200", "#FFFFFF"], "Miami": ["MIA", "#005030", "#F47321"], "BYU": ["BYU", "#002E5D", "#FFFFFF"], "Indiana": ["IU", "#990000", "#EEEDEB"], "Texas Tech": ["TTU", "#CC0000", "#000000"], "Iowa": ["IOWA", "#FFCD00", "#000000"], "Boise State": ["BSU", "#0033A0", "#D64309"]};   // school → [abbr, colour, second colour]
const RU_INK_ = '#1d1a16', RU_RED_ = '#a3120f', RU_PAPER_ = '#f7f1e1', RU_SERIF_ = "Georgia,'Times New Roman',serif", RU_MUTE_ = '#6b6255';
// v3.75: w = 📝 From the SBSN desk (Slip, Dec 14: "Should we include Sbsn written recaps in the round-up? Hell yeah"): on for
// everyone, older saved picks included; the page saves x to leave it out.
const ruSecs_ = (r) => { const v = norm_(r && r.RUSecs); return (v === '' ? 'dcnlh' : v.replace(/[^dcnlh]/g, '')) + (v.indexOf('x') >= 0 ? '' : 'w'); };
// Each club's finished, aired games in the last 24 h (W/L lines for the paper). One public fetch per club.
function ruYday_(X, id) {
  X.cg = X.cg || {}; if (X.cg[id]) return X.cg[id];
  let rows = []; try { rows = clubGames_(id); } catch (e) { rows = []; }
  const now = Date.now(), out = rows.filter((g) => g.away_runs != null && g.home_runs != null && (Date.parse(g.finished_at) || 0) <= now && now - (Date.parse(g.finished_at) || 0) < 864e5).map((g) => {
    const home = String(g.home_team_id) === String(id), my = Number(home ? g.home_runs : g.away_runs), th = Number(home ? g.away_runs : g.home_runs);
    return { w: my > th, s: my + '-' + th, vs: chName_(home ? g.away_name : g.home_name, home ? g.away_team_id : g.home_team_id) };
  });
  return (X.cg[id] = out);
}
// 📰 v3.78: the Round-Up's news (biggest first; the first is the lead story), shared by the paper and the widget's front page.
function ruNews_(X, O, day) {
  const news = [];
  // 🗞 v3.97: a front-page story set on the website (docs/roundup/front.json) leads its day's paper.
  const FR = X.FR, RSI = X.RSI || {}, rs0 = ((RSI.seasons || []).slice(-1)[0]) || {}, rsN = { games: rs0.games, players: rs0.players, clubs: rs0.clubs, parks: Object.keys(RSI.parks || {}).length || null };
  const frFill = (t) => String(t || '').replace(/\{(\w+)\}/g, (m, k) => rsN[k] == null ? m : Number(rsN[k]).toLocaleString('en-US'));
  if (FR && FR.day === odDay_() && FR.h && !/\{\w+\}/.test(frFill(FR.h) + frFill(FR.d))) news.push({ r: 1000, k: FR.k || '🗞 Front page', h: frFill(FR.h), d: frFill(FR.d), u: ruOkUrl_(FR.u) ? FR.u : '', ut: FR.ut || 'Take a look', q: FR.q && FR.q.t ? { t: String(FR.q.t), by: String(FR.q.by || '') } : null, fh: frFill(FR.fh), f: (Array.isArray(FR.f) ? FR.f : []).map(frFill).filter((x) => x && !/\{\w+\}/.test(x)) });
  ((X.HN && X.HN.nh) || []).filter((x) => x.good && Date.parse(x.at) > day).forEach((x) => news.push({ r: x.perfect ? 100 : 80, k: x.perfect ? '💎 Perfect game' : '🚫 No-hitter',
    h: (x.perfect ? 'PERFECT! ' : 'No-no! ') + x.pn + ' sets down ' + (x.on && !/^\d+$/.test(x.on) ? x.on : 'the opposition'), d: x.pn + ' of ' + x.tn + ' threw ' + (x.perfect ? 'a perfect game' : 'a no-hitter') + ' with ' + x.k + ' strikeouts.' }));
  const ace = X.H && X.H.ace;
  if (ace && ace.name && Date.parse(ace.since) > day) news.push({ r: 70, k: '👑 Hold the Hill', h: 'New King of the Hill: ' + odOwn_({ o: ace.name }), d: odOwn_({ o: ace.name }) + '\'s ' + ace.club + ' (' + ace.clubId + ') took the mound. Reign #' + (ace.reign || '?') + ', ' + (ace.rdef || 0) + ' defense' + ((ace.rdef || 0) === 1 ? '' : 's') + ' so far.' });
  else if (ace && ace.name) news.push({ r: 20, k: '👑 Hold the Hill', h: odOwn_({ o: ace.name }) + ' still holds the Hill', d: ace.club + ' (' + ace.clubId + ') · ' + (ace.rdef || 0) + ' defense' + ((ace.rdef || 0) === 1 ? '' : 's') + ' this reign.' });
  (X.done || []).filter((t) => t.finished > day && t.champ).forEach((t) => { const nm = norm_(t.name).replace(/^SBTC\s+/i, ''), c = odOwn_({ o: t.champ.o, n: t.champ.n }) || t.champ.n;
    news.push({ r: 60, k: '🏆 ' + nm, h: c + ' wins the ' + nm, d: c + '\'s ' + norm_(t.champ.n) + ' (' + t.champ.id + ')' + (t.runner ? ' beat ' + (odOwn_({ o: t.runner.o, n: t.runner.n }) || t.runner.n) + '\'s ' + norm_(t.runner.n) + ' (' + t.runner.id + ') for the title.' : ' took the title.'), u: t.url }); });
  const Hh = O.health || {};
  if (Hh.active24 != null) news.push({ r: 10, k: '🩺 State of SmallBall', h: Hh.active24 + ' owners took the field yesterday', d: (Hh.perDay ? Hh.perDay + ' games a day this season' + (Hh.prevPerDay ? ' (last season: ' + Hh.prevPerDay + ')' : '') + '. ' : '') + 'Every game you start counts toward the community goals.' });
  news.sort((a, b) => b.r - a.r);
  return news;
}
// 🧰 v3.91 Club Kit in the Round-Up (Slip, Dec 16: "highlight different parts of the Club kit on each morning roundup. Stuff
// people might not know about if they aren't in the weeds" … "hit the major features first … Trainer Tips from the Kit (loss/gain
// factory) and then a Feature Spotlight … more of an actual article"): two lists on the website (docs/club-kit/tips.json:
// trainer = 🏋️ Trainer Tip, spotlight = 🔦 Feature Spotlight article), so adding one needs no script change. Everyone gets the
// same pick on the same Eastern day: the first in file order not shown yet this round; once all have had their day the round
// starts over. Script property RU_TIP remembers {day, ids, seen}. A removed entry is skipped; a new one gets its turn.
function ruTip_() {
  const F = odGet_('club-kit/tips.json'); if (!F) return null;
  const sp = PropertiesService['getScriptProperties'](), today = odDay_(); let R = {};
  try { R = JSON.parse(sp.getProperty('RU_TIP') || '{}') || {}; } catch (e) { R = {}; }
  const ids = R.ids || {}, seen = R.seen || {}, out = { get: F.get || 'https://smallball.club/club-kit/' }; let changed = false;
  [['trainer', (t) => t.t && t.d], ['spotlight', (t) => t.h && (t.p || []).length]].forEach(([k, ok]) => {
    const L = (F[k] || []).filter((t) => t && t.id && ok(t)); if (!L.length) return;
    let tip = R.day === today ? L.find((t) => t.id === ids[k]) : null;
    if (!tip) {
      let sn = (seen[k] || []).filter((id) => L.some((t) => t.id === id));
      tip = L.find((t) => sn.indexOf(t.id) < 0); if (!tip) { sn = []; tip = L[0]; }
      sn.push(tip.id); seen[k] = sn; ids[k] = tip.id; changed = true;
    }
    out[k] = tip;
  });
  if (changed || R.day !== today) try { sp.setProperty('RU_TIP', JSON.stringify({ day: today, ids: ids, seen: seen })); } catch (e) { }
  return out;
}
const ruOkUrl_ = (u) => /^https:\/\/(smallball\.club|slipnsliders\.github\.io)\//.test(String(u || ''));
// 🏋️ Trainer Tip: a boxed sidebar.
function ruTipBox_(K, SER, HED) {
  const T = K && K.trainer; if (!T) return '';
  const esc = lgH_;
  return '<table style="width:100%;border-collapse:collapse;margin:18px 0 4px;background:#fffaf0;border:2px solid ' + RU_INK_ + '"><tr><td style="padding:10px 13px">' +
    '<div style="font:bold 11px Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:' + RU_RED_ + '">🏋️ Trainer Tip from the Club Kit</div>' +
    '<div style="font:900 19px/1.2 ' + HED + ';color:' + RU_INK_ + ';margin:4px 0 5px">' + esc((T.i ? T.i + ' ' : '') + T.t) + '</div>' +
    '<div style="font:14px/1.45 ' + SER + ';color:#2b261f">' + esc(T.d) + '</div>' +
    (T.how ? '<div style="margin:7px 0 0;padding:6px 9px;background:#efe6cf;font:13px/1.4 Arial,sans-serif;color:' + RU_INK_ + '"><b>Find it:</b> ' + esc(T.how) + (T.where === 'computer' ? ' <span style="color:' + RU_MUTE_ + '">(on a computer)</span>' : '') + '</div>' : '') +
    '</td></tr></table>';
}
// 🔦 Feature Spotlight: a real article (kicker, headline, deck, byline, paragraphs; app edition gets a drop cap). {key} in the
// text = a live number from owners.json health; a paragraph with a number that isn't there is left out.
function ruSpot_(K, O, SER, HED, app) {
  const T = K && K.spotlight; if (!T) return '';
  const esc = lgH_, H = (O && O.health) || {}, fmt = (v) => typeof v === 'number' ? v.toLocaleString('en-US') : String(v);
  const fill = (t) => { let miss = false; const r = String(t || '').replace(/\{(\w+)\}/g, (m, k) => { const v = H[k]; if (v == null || v === '') { miss = true; return ''; } return fmt(v); }); return miss ? '' : r; };
  const P = (T.p || []).map(fill).filter(Boolean); if (!P.length) return '';
  const hd = fill(T.h) || T.h.replace(/\{\w+\}/g, ''), dk = fill(T.deck);
  return '<div style="border-top:3px double ' + RU_INK_ + ';margin:22px 0 0;padding-top:8px">' +
    '<div style="font:bold 11px Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:' + RU_RED_ + '">🔦 ' + esc(T.k || 'Feature Spotlight') + '</div>' +
    '<div style="font:900 ' + (app ? '25px/1.08' : '24px/1.15') + ' ' + HED + ';color:' + RU_INK_ + ';margin:4px 0 5px' + (app ? ';text-transform:uppercase;letter-spacing:-.2px' : '') + '">' + esc((T.i ? T.i + ' ' : '') + hd) + '</div>' +
    (dk ? '<div style="font:italic 15px/1.4 ' + SER + ';color:#3b352d;margin:0 0 6px">' + esc(dk) + '</div>' : '') +
    '<div style="border-top:1px solid ' + RU_INK_ + ';border-bottom:1px solid ' + RU_INK_ + ';padding:3px 0;margin:0 0 8px;font:bold 9px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:' + RU_INK_ + '">By the Club Kit desk</div>' +
    (ruOkUrl_(T.img) ? '<img src="' + esc(T.img) + '" alt="" style="display:block;width:100%;max-width:520px;height:auto;border:1px solid #d8ccb0;margin:2px 0 8px">' : '') +
    P.map((x, n) => '<p style="margin:0 0 8px;font:15px/1.5 ' + SER + ';color:#2b261f' + (app ? ';text-align:justify' : '') + '">' + (app && !n ? '<span style="float:left;font:900 40px/.85 ' + HED + ';padding:4px 5px 0 0;color:' + RU_INK_ + '">' + esc(x.charAt(0)) + '</span>' + esc(x.slice(1)) : esc(x)) + '</p>').join('') + '<div style="clear:both"></div>' +
    (T.how ? '<div style="margin:4px 0 0;padding:6px 9px;background:#efe6cf;font:13px/1.4 Arial,sans-serif;color:' + RU_INK_ + '"><b>Find it:</b> ' + esc(T.how) + (T.where === 'computer' ? ' <span style="color:' + RU_MUTE_ + '">(on a computer)</span>' : '') + '</div>' : '') +
    '<div style="margin:7px 0 0;font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">' + (ruOkUrl_(T.u) ? '<a href="' + esc(T.u) + '" style="color:' + RU_RED_ + ';font-weight:bold">Take a look</a> · ' : '') +
    'No Club Kit yet? <a href="' + esc(ruOkUrl_(K.get) ? K.get : 'https://smallball.club/club-kit/') + '" style="color:' + RU_RED_ + '">Get it free</a> for Chrome, Firefox, phone and iPad.</div></div>';
}
// 🗞 v3.97: a pull quote under a front-page story (a reader's words, as they wrote them).
// 🗞 v3.98: the findings list under a front-page story (facts only, each line as written in front.json).
function ruFinds_(lead, SER, HED) {
  const F = (lead && lead.f) || []; if (!F.length) return '';
  return '<div style="margin:10px 0 0">' + (lead.fh ? '<div style="font:900 15px ' + HED + ';color:' + RU_INK_ + ';margin:0 0 4px">' + lgH_(lead.fh) + '</div>' : '') +
    F.map((x) => '<div style="padding:5px 0 5px 16px;border-bottom:1px dotted #b9ad94;font:14px/1.45 ' + SER + ';color:#2b261f;position:relative"><span style="position:absolute;left:0;color:' + RU_RED_ + ';font-weight:bold">▸</span>' + lgH_(x) + '</div>').join('') + '</div>';
}
function ruQuote_(lead, SER, HED) {
  const Q = lead && lead.q; if (!Q || !Q.t) return '';
  return '<div style="margin:10px 0 2px;padding:8px 14px;border-left:4px solid ' + RU_RED_ + ';background:#fffaf0"><div style="font:italic 900 19px/1.3 ' + HED + ';color:' + RU_INK_ + '">\u201C' + lgH_(Q.t) + '\u201D</div>' +
    (Q.by ? '<div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_MUTE_ + ';margin-top:4px">\u2014 ' + lgH_(Q.by) + '</div>' : '') + '</div>';
}
function ruMail_(email, X, clubs, I, secs, app, hill) {
  // 🗞 v3.76 (Slip, Dec 14: "It can be more newspaper like!", approved mockup): app = the alerts app's edition: blackletter masthead
  // with ears and a folio line, a front-page lead with a byline and drop cap, centred section heads, briefs and the SBSN desk in two
  // columns, newsprint fonts (the app loads them). The email keeps the plain layout (mail apps drop fonts and columns).
  const SER = app ? "'Old Standard TT',Georgia,serif" : RU_SERIF_, HED = app ? "'Playfair Display',Georgia,serif" : RU_SERIF_;
  const O = X.O || {}, day = Date.now() - 26 * 3600000, S = secs == null ? RU_SECS_ : secs;
  const esc = lgH_, sec = (icon, t) => app ? '<div style="border-top:3px double ' + RU_INK_ + ';border-bottom:1px solid ' + RU_INK_ + ';margin:18px 0 8px;padding:4px 0;text-align:center;font:900 13px ' + HED + ';letter-spacing:.2em;text-transform:uppercase;color:' + RU_INK_ + '">' + icon + ' ' + t + '</div>' : '<div style="border-top:3px double ' + RU_INK_ + ';margin:22px 0 8px;padding-top:6px;font:bold 13px ' + HED + ';letter-spacing:2.5px;text-transform:uppercase;color:' + RU_INK_ + '">' + icon + ' ' + t + '</div>';
  const btn = (u) => '<a href="' + u + '" style="background:' + RU_RED_ + ';color:#fff;text-decoration:none;font:bold 13px Arial,sans-serif;padding:7px 14px;border-radius:4px;white-space:nowrap;display:inline-block">▶ Play</a>';
  const T = {}, own = {}; (O.owners || []).forEach((o) => (o.teams || []).forEach((t) => { T[String(t.id)] = t; own[String(t.id)] = o; }));
  const me = clubs.map((id) => own[id]).filter(Boolean)[0], first = me ? odOwn_({ o: me.n }) : '', LG = O.leagues || {};
  const tn = (t) => { const x = (X.LD && X.LD.teams && X.LD.teams[t]) || (X.HN && X.HN.teams && X.HN.teams[t]) || (X.DY && X.DY.teams && X.DY.teams[t]); return x ? x.n : 'club ' + t; };
  const news = ruNews_(X, O, day), Hh = O.health || {};
  const lead = news[0];
  // masthead
  const opened = Date.parse(O.opened_at || ''), closes = Date.parse(O.closes_at || ''), dayN = opened ? Math.floor((Date.now() - opened) / 864e5) + 1 : 0, dayT = opened && closes ? Math.round((closes - opened) / 864e5) : 0;
  const dateline = Utilities.formatDate(new Date(), 'America/New_York', 'EEEE, MMMM d, yyyy');
  const ear = (h) => '<td style="width:31%;border:1px solid ' + RU_INK_ + ';padding:4px 5px;text-align:center;font:700 9px/1.25 ' + SER + ';text-transform:uppercase;letter-spacing:.06em;color:' + RU_INK_ + '">' + h + '</td>';
  const volN = (String(O.season || '').match(/\d+/) || [''])[0];
  let b = app ? '<table style="width:100%;border-collapse:collapse"><tr>' + ear(I.due.length ? '⚾ ' + I.due.length + ' game' + (I.due.length === 1 ? '' : 's') + '<br>due today' : '☀ Clear skies<br>nothing due') +
      '<td style="text-align:center;font:italic 10px/1.25 ' + SER + ';color:' + RU_INK_ + '">"All the SmallBall<br>that\'s fit to print"</td>' + ear(esc(O.season || 'SmallBall') + (dayN && dayT ? '<br>Day ' + Math.min(dayN, dayT) + ' of ' + dayT : '')) + '</tr></table>' +
    '<div style="text-align:center;font:700 16px/1 UnifrakturCook,\'Old English Text MT\',serif;color:' + RU_INK_ + ';margin:9px 0 0">The SmallBall</div>' +
    '<div style="text-align:center;font:700 35px/1.05 UnifrakturCook,\'Old English Text MT\',serif;color:' + RU_INK_ + ';margin:0 0 4px">Morning Round-Up</div>' +
    '<table style="width:100%;border-collapse:collapse;border-top:3px double ' + RU_INK_ + ';border-bottom:1px solid ' + RU_INK_ + '"><tr>' + ['Vol. ' + (volN || '1') + (dayN ? ' · No. ' + dayN : ''), esc(dateline), 'One Club Buck'].map((x, i) => '<td style="padding:3px 0;white-space:nowrap;font:700 8px ' + SER + ';text-transform:uppercase;letter-spacing:.08em;color:' + RU_INK_ + ';text-align:' + ['left', 'center', 'right'][i] + '">' + x + '</td>').join('') + '</tr></table>' +
    (first ? '<div style="text-align:center;font:italic 11px ' + SER + ';color:' + RU_MUTE_ + ';margin-top:4px">Delivered to ' + esc(first) + '\'s front step</div>' : '')
    : '<div style="text-align:center;padding:6px 0 0">' +
    '<div style="font:italic 12px ' + SER + ';color:' + RU_MUTE_ + '">' + (first ? 'Delivered to ' + esc(first) + '\'s front step' : 'Your front-step edition') + ' · All the SmallBall that\'s fit to print</div>' +
    '<div style="font:900 34px/1.05 ' + SER + ';color:' + RU_INK_ + ';margin:6px 0 6px;letter-spacing:-0.5px">The SmallBall<br>Morning Round-Up</div>' +
    '<div style="border-top:1px solid ' + RU_INK_ + ';border-bottom:1px solid ' + RU_INK_ + ';padding:4px 0;font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_INK_ + '">' +
    esc(O.season || 'SmallBall') + (dayN && dayT ? ' · Day ' + Math.min(dayN, dayT) + ' of ' + dayT : '') + ' &nbsp;|&nbsp; ' + esc(dateline) + ' &nbsp;|&nbsp; ' + (I.due.length ? '⚾ ' + I.due.length + ' game' + (I.due.length === 1 ? '' : 's') + ' due' : '☀ Clear skies') + '</div></div>';
  // (the app's masthead is the first branch above)
  // lead story
  if (lead && app) b += '<div style="margin:12px 0 4px"><div style="font:bold 10px Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:' + RU_RED_ + '">' + esc(lead.k) + '</div>' +
    '<div style="font:900 28px/1.04 ' + HED + ';text-transform:uppercase;letter-spacing:-.3px;color:' + RU_INK_ + ';margin:3px 0 6px">' + esc(lead.h) + '</div>' +
    '<table style="width:100%;border-collapse:collapse;border-top:1px solid ' + RU_INK_ + ';border-bottom:1px solid ' + RU_INK_ + ';margin:0 0 8px"><tr><td style="padding:3px 0;font:bold 9px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:' + RU_INK_ + '">By the SBSN Desk</td><td style="padding:3px 0;text-align:right;font:bold 9px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:' + RU_INK_ + '">' + esc(Utilities.formatDate(new Date(), 'America/New_York', 'MMM d')) + '</td></tr></table>' +
    '<div style="font:14px/1.45 ' + SER + ';color:#2b261f;text-align:justify"><span style="float:left;font:900 42px/.85 ' + HED + ';padding:4px 5px 0 0;color:' + RU_INK_ + '">' + esc(String(lead.d).charAt(0)) + '</span>' + esc(String(lead.d).slice(1)) + (lead.u ? ' <a href="' + lead.u + '" style="color:' + RU_RED_ + '">' + esc(lead.ut || 'Full bracket') + '</a>' : '') + '</div><div style="clear:both"></div>' + ruFinds_(lead, SER, HED) + ruQuote_(lead, SER, HED) + '</div>';
  else if (lead) b += '<div style="margin:16px 0 4px"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:' + RU_RED_ + '">' + esc(lead.k) + '</div>' +
    '<div style="font:900 26px/1.15 ' + SER + ';color:' + RU_INK_ + ';margin:4px 0 6px">' + esc(lead.h) + '</div>' +
    '<div style="font:italic 15px/1.45 ' + SER + ';color:#3b352d">' + esc(lead.d) + (lead.u ? ' <a href="' + lead.u + '" style="color:' + RU_RED_ + '">' + esc(lead.ut || 'Full bracket') + '</a>' : '') + '</div>' + ruFinds_(lead, SER, HED) + ruQuote_(lead, SER, HED) + '</div>';
  // ⚡ your games today
  if (S.indexOf('d') >= 0) {
    b += sec('⚡', 'Your games today');
    b += I.due.length ? '<table style="width:100%;border-collapse:collapse">' + I.due.map((x) => '<tr><td style="padding:8px 0;border-bottom:1px dotted #b9ad94;vertical-align:middle;font:14px/1.35 ' + SER + ';color:' + RU_INK_ + '"><b>' + esc(x.ev) + '</b><br><span style="font:13px Arial,sans-serif;color:' + RU_MUTE_ + '">' + esc(x.line) + (x.by ? ' · by <b style="color:' + RU_RED_ + '">' + esc(odEt_(x.by)) + '</b>' : '') + '</span></td><td style="padding:8px 0 8px 8px;border-bottom:1px dotted #b9ad94;text-align:right">' + (x.play ? btn(x.play) : '') + '</td></tr>').join('') + '</table>'
      : '<p style="margin:0;font:italic 15px ' + SER + ';color:#3b352d">Nothing to start today. A fine morning for a BigLeague game or two.</p>';
    if (I.deck.length) b += '<div style="margin:10px 0 0;padding:8px 10px;background:#efe6cf;font:13px/1.45 Arial,sans-serif;color:' + RU_INK_ + '"><b>Coming up:</b> ' + I.deck.slice(0, 5).map((x) => esc(x.ev + ' · ' + x.line)).join(' &nbsp;•&nbsp; ') + '</div>';
  }
  if (hill && !app) b += sec('⛰️', 'On the Hill') + hlHtml_(hill, HL_PAPER_);   // ⛰️ v4.17: the morning Hill Round-Up, folded in
  // 🏟 your clubs (Slip, Dec 13: more aesthetics, leagues and participation, emojis, MLB and college team colours; approved mockup minus the participation bar)
  if (S.indexOf('c') >= 0 && clubs.length) {
    const pill = (tx, bg, fg, bd) => '<span style="display:inline-block;background:' + bg + ';color:' + fg + ';border:2px solid ' + (bd || bg) + ';border-radius:4px;padding:1px 6px;font:900 11px Arial,sans-serif;letter-spacing:.5px;vertical-align:middle">' + esc(tx) + '</span>';
    const wl = (g) => '<span style="display:inline-block;background:' + (g.w ? '#1f6f2b' : RU_RED_) + ';color:#fff;border-radius:3px;padding:1px 5px;font:bold 11px Arial,sans-serif;margin-left:3px">' + (g.w ? 'W' : 'L') + ' ' + esc(g.s) + '</span>';
    const line = (ic, main, note) => '<tr><td style="width:22px;padding:4px 0;vertical-align:top;font-size:15px">' + ic + '</td><td style="padding:4px 0;font:13px/1.4 Arial,sans-serif;color:' + RU_INK_ + '">' + main + (note ? '<div style="color:' + RU_MUTE_ + ';font-size:12px">' + note + '</div>' : '') + '</td></tr>';
    const L = X.L || {}, F = X.F || {}, mlbP = (nm) => { const c = RU_MLB_[nm]; return c ? pill(c[0], c[1], c[2], c[3]) : ''; }, cfbP = (sc) => { const c = RU_CFB_[sc]; return c ? pill(c[0], c[1], /^#(FFCD00|FF8200)/i.test(c[1]) ? '#000' : '#fff', c[2]) : ''; };
    let totW = 0, totL = 0, nLg = 0, nEv = 0, nHill = 0;
    const cards = clubs.map((id) => {
      const t = T[id] || {}, yd = ruYday_(X, id), rows = []; let stripe = RU_INK_;
      yd.forEach((g) => { if (g.w) totW++; else totL++; });
      const due = I.due.filter((x) => String(x.me) === String(id));
      // ⚾ Lockout League
      const city = (L.cities || []).find((c) => (c.reps || []).some((r) => String(r.id) === String(id)));
      if (city) { nLg++; const col = RU_MLB_[city.team]; if (col) stripe = col[1];
        const s = (L.series || []).find((x) => (x.status === 'open' || x.status === 'drawn') && (x.home === city.city || x.away === city.city));
        const oc = s ? (L.cities || []).find((c) => c.city === (s.home === city.city ? s.away : s.home)) : null, st = (L.standings || {})[city.city] || {};
        const dv = ((L.circuits || {})[city.circuit] || '').replace(/ League$/, '') + ' ' + (city.div || '');
        const main = mlbP(city.team) + ' <b>' + esc(city.team) + '</b> · Lockout League' + (s && oc ? ' · ' + (s.status === 'drawn' || (s.start || 0) > Date.now() ? 'series vs the <b>' + esc(oc.team) + '</b> starts ' + esc(odEt_(s.start)) : 'series vs the <b>' + esc(oc.team) + '</b>') : !s && L.opening > Date.now() ? ' · Opening Day ' + esc(odEt_(L.opening)) : '');
        const ld = due.find((x) => /^⚾/.test(x.ev));
        rows.push(line('⚾', main, [ld ? '🎯 ' + esc(ld.line.replace(/^Your \d+ /, '')) : '', esc(dv.trim()) + (st.w || st.l ? ' · ' + st.w + '–' + st.l : '')].filter(Boolean).join(' · '))); }
      // 🏈 CFB Playoff
      (F.games || []).forEach((g) => ['a', 'b'].forEach((k) => {
        const Sd = g[k] || {}, O = g[k === 'a' ? 'b' : 'a'] || {}; if (g.status === 'final' || !(Sd.clubs || []).some((c) => String(c.id) === String(id))) return;
        nLg++; if (stripe === RU_INK_ && RU_CFB_[Sd.school]) stripe = RU_CFB_[Sd.school][1];
        const cd = due.find((x) => /^🏈/.test(x.ev));
        rows.push(line('🏈', cfbP(Sd.school) + ' <b>' + esc(Sd.school) + '</b> · CFB Playoff · vs ' + cfbP(O.school) + ' ' + esc(O.school || 'TBD'),
          cd ? '🎯 ' + esc(cd.line.replace(/^Your \d+ /, '')) : g.status === 'open' ? '🔴 window open' : g.open ? '🕐 window opens ' + esc(odEt_(g.open)) : ''));
      }));
      // 🏆 ProLeague
      if (t.pl) rows.push(line('🏆', '<b>' + esc(LG[t.pl[0]] || 'ProLeague ' + t.pl[0]) + ' ProLeague</b> · <b>' + esc(t.pl[1]) + '</b> of ' + esc(t.pl[2]) + (t.pl[3] === 'up' ? ' <span style="color:#1f6f2b;font-weight:bold">▲ promotion zone</span>' : t.pl[3] === 'down' ? ' <span style="color:' + RU_RED_ + ';font-weight:bold">▼ relegation zone</span>' : ''), t.pl[4] != null ? t.pl[4] + '–' + t.pl[5] + ' in league play' : ''));
      else if (t.big) rows.push(line('📊', '<b>BigLeague</b> · ' + t.big[1] + '–' + t.big[2] + (t.big[0] ? ' · #' + t.big[0] : '')));
      // ⛰️ Hill / 🌾 Farm
      if (t.hill && t.hill.rk) { nHill++; if (t.hill.k === 'farm' && stripe === RU_INK_) stripe = '#2f6b3a';
        const hd = due.find((x) => /Hill|Farm/.test(x.ev));
        rows.push(line(t.hill.k === 'farm' ? '🌾' : '⛰️', '<b>' + (t.hill.k === 'farm' ? 'The Farm' : 'Hold the Hill') + ' #' + esc(t.hill.rk) + '</b>' + (t.hill.k !== 'farm' && t.hill.rk <= 3 ? ' · ' + (t.hill.rk === 1 ? 'next in line for the King' : 'closing in on the King') : ''), hd ? '🎯 ' + esc(hd.line.replace(/^Your \d+ /, '')) : '')); }
      // 🏟 tournaments
      const evs = (t.ev || []).filter((e) => e.st && e.st !== 'done'); if (evs.length) nEv++;
      evs.slice(0, 2).forEach((e) => { const nm = norm_(e.n).replace(/^SBTC\s+/i, ''), td = due.find((x) => x.ev.indexOf(nm) >= 0), was = (t.ev || []).find((x) => x.st === 'done' && x.r === 'champ' && norm_(x.n) === norm_(e.n));
        rows.push(line(/slow pitch/i.test(nm) ? '🐢' : /scramble/i.test(nm) ? '⛳' : '🏟', '<b>' + esc(nm) + '</b> · ' + (e.st === 'signups' ? 'signed up' : 'playing'), [td ? '🎯 ' + esc(td.line.replace(/^Your \d+ /, '')) : '', was ? '👑 defending champion' : ''].filter(Boolean).join(' · '))); });
      // 🏅 trophies
      if ((t.tr || []).length) rows.push(line('🏅', '<b>Trophy case</b> · ' + t.tr.slice(0, 2).map((x) => esc((x.i || '') + ' ' + x.t)).join(' · ')));
      if (!rows.length) rows.push(line('💤', '<span style="color:' + RU_MUTE_ + '">' + (t.n ? 'No leagues or events yet. A tournament sign-up is a good start.' : 'No games started this season yet.') + '</span>'));
      return '<table style="width:100%;border-collapse:collapse;margin:0 0 12px;background:#fffaf0;border:1px solid #d8ccb0"><tr><td style="width:7px;background:' + stripe + '"></td><td style="padding:10px 12px">' +
        '<table style="width:100%;border-collapse:collapse"><tr><td style="font:bold 18px ' + SER + ';color:' + RU_INK_ + '">' + esc(t.n || 'Club ' + id) + ' <span style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">' + esc(id) + '</span>' + (t.st ? ' <span style="background:#3a2a00;color:#ffd75e;border-radius:4px;padding:0 5px;font:bold 11px Arial,sans-serif">' + esc(t.st) + '★</span>' : '') + '</td>' +
        '<td style="text-align:right;white-space:nowrap;font:11px Arial,sans-serif;color:' + RU_MUTE_ + '">Yesterday ' + (yd.length ? yd.slice(0, 4).map(wl).join('') + (yd.length > 4 ? ' +' + (yd.length - 4) : '') : '<i>off</i>') + '</td></tr></table>' +
        '<table style="width:100%;border-collapse:collapse;margin-top:6px">' + rows.join('') + '</table></td></tr></table>';
    });
    const box = (n, l, c) => '<td style="text-align:center;padding:6px 2px;background:#efe6cf;border:1px solid #d8ccb0"><div style="font:900 20px ' + SER + ';color:' + (c || RU_INK_) + '">' + n + '</div><div style="font:bold 10px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_MUTE_ + '">' + l + '</div></td>';
    b += sec('🏟', 'Your clubs') + '<table style="width:100%;border-collapse:collapse;margin:0 0 12px"><tr>' + box(clubs.length, 'clubs') + box(totW + '–' + totL, 'yesterday', totW >= totL ? '#1f6f2b' : RU_RED_) + box(nLg, 'leagues') + box(nEv, 'tournaments') + box(nHill, 'Hill &amp; Farm') + '</tr></table>' + cards.join('');
  }
  b += ruSpot_(X.TIP, O, SER, HED, app) + ruTipBox_(X.TIP, SER, HED);   // 🧰 v3.91 🔦 Feature Spotlight + 🏋️ Trainer Tip
  // 📝 From the SBSN desk (v3.75): the written recaps SBSN publishes to SmallBall.club (⛰️ Hill Report, 🏆 Tournament Rundown,
  // 🗂️ League Update) from the last 30 hours, ones naming your clubs first, then the rest (up to 4), plus 🎞 video recaps of your games.
  if (S.indexOf('w') >= 0) {
    const since = Date.now() - 30 * 3600e3, mine = {}; clubs.forEach((id) => { mine[String(id)] = 1; });
    const WU = (X.WU || []).filter((x) => Number(x.t) > since), FL = { hill: '⛰️ Hill Report', tour: '🏆 Tournament Rundown', league: '🗂️ League Update' };
    const cardsW = WU.filter((x) => x.type === 'card').map((x) => ({ x: x, m: (x.clubs || []).some((c) => mine[String(c)]) ? 1 : 0 })).sort((a, b) => b.m - a.m || b.x.t - a.x.t).slice(0, 4);
    const vids = WU.filter((x) => x.type === 'video' && (mine[String(x.a)] || mine[String(x.h)])).slice(0, 3);
    if (cardsW.length || vids.length) {
      b += sec('📝', 'From the SBSN desk');
      b += (app ? '<div style="column-count:2;column-gap:14px;column-rule:1px solid #b9ad94">' : '') + cardsW.map(({ x, m }) => { const u = x.hill ? OD_SITE_ + 'hill/' : x.tour ? OD_SITE_ + 't/' + encodeURIComponent(x.tour) + '/' : '';
        const rows = (x.rows || []).slice(0, 6).filter((rw) => Array.isArray(rw));
        return '<div style="padding:8px 0;border-bottom:1px dotted #b9ad94;break-inside:avoid"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">' + esc(FL[x.fmt] || '📝 SBSN') + (m ? ' · <span style="color:#1f6f2b">your club</span>' : '') + '</div>' +
          '<div style="font:bold 17px/1.25 ' + SER + ';color:' + RU_INK_ + ';margin:2px 0">' + esc(x.title || '') + '</div>' + (x.sub ? '<div style="font:italic 13px ' + SER + ';color:' + RU_MUTE_ + '">' + esc(x.sub) + '</div>' : '') +
          (x.lines || []).slice(0, 5).map((l) => '<p style="margin:5px 0;font:14px/1.45 ' + SER + ';color:#3b352d">' + esc(l) + '</p>').join('') +
          (rows.length ? '<table style="width:100%;border-collapse:collapse;margin:4px 0">' + rows.map((rw) => '<tr>' + rw.slice(0, 4).map((c, i) => '<td style="padding:2px 4px 2px 0;font:12px Arial,sans-serif;color:' + RU_INK_ + (i ? ';text-align:right' : '') + '">' + esc(c) + '</td>').join('') + '</tr>').join('') + '</table>' : '') +
          (u ? '<div style="font:12px Arial,sans-serif"><a href="' + u + '" style="color:' + RU_RED_ + '">Read it on SmallBall.club</a></div>' : '') + '</div>'; }).join('') + (app ? '</div>' : '');
      if (vids.length) b += '<div style="margin:8px 0 0;font:13px/1.6 Arial,sans-serif;color:' + RU_INK_ + '">' + vids.map((v) => '🎞 <a href="' + esc(v.url) + '" style="color:' + RU_RED_ + ';font-weight:bold">' + esc(v.title || 'Game recap') + '</a>' + (v.ctx ? ' <span style="color:' + RU_MUTE_ + '">· ' + esc(v.ctx) + '</span>' : '')).join('<br>') + '</div>';
    }
  }
  // 📰 around SmallBall (everything but the lead)
  if (S.indexOf('n') >= 0 && news.length > 1) {
    b += sec('📰', 'Around SmallBall');
    b += (app ? '<div style="column-count:2;column-gap:14px;column-rule:1px solid #b9ad94">' : '') + news.slice(1).map((n) => '<div style="padding:6px 0;border-bottom:1px dotted #b9ad94;break-inside:avoid"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">' + esc(n.k) + '</div><div style="font:bold 16px/1.25 ' + SER + ';color:' + RU_INK_ + '">' + esc(n.h) + '</div><div style="font:13px/1.4 Arial,sans-serif;color:#3b352d">' + esc(n.d) + '</div></div>').join('') + (app ? '</div>' : '');
  }
  // 📊 leaders
  const LL = X.LD && X.LD.lists;
  if (S.indexOf('l') >= 0 && LL) {
    const pick = [['hr', 'Home runs'], ['avg', 'Batting avg'], ['pk', 'Strikeouts'], ['pog', 'Player of the game']].filter(([k]) => LL[k] && LL[k].d && LL[k].d.length);
    if (pick.length) {
      b += sec('📊', 'Leaders · ' + esc(X.LD.season || ''));
      b += '<table style="width:100%;border-collapse:collapse">' + pick.map(([k, nm]) => { const x = LL[k].d[0], v = k === 'avg' ? String(x.v.toFixed ? x.v.toFixed(3) : x.v).replace(/^0/, '') : x.v;
        return '<tr><td style="padding:5px 0;border-bottom:1px dotted #b9ad94;font:12px Arial,sans-serif;color:' + RU_MUTE_ + ';text-transform:uppercase;letter-spacing:1px;width:38%">' + nm + '</td><td style="padding:5px 0;border-bottom:1px dotted #b9ad94;font:15px ' + SER + ';color:' + RU_INK_ + '"><b>' + esc(x.n) + '</b> <span style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">' + esc(tn(x.t)) + '</span></td><td style="padding:5px 0;border-bottom:1px dotted #b9ad94;text-align:right;font:900 18px ' + SER + ';color:' + RU_RED_ + '">' + esc(v) + '</td></tr>'; }).join('') + '</table>' +
        '<div style="font:12px Arial,sans-serif;margin-top:4px"><a href="' + OD_SITE_ + 'players/" style="color:' + RU_RED_ + '">All the leaders</a></div>';
    }
  }
  // 📅 yesterday's leaders (v3.78, Slip, Dec 15: "Daily hitters and pitcher leader board? … Could be good for the morning
  // round up"): the Player leaders robot's docs/players/daily.json, yesterday in Eastern time, top 3 of each list. Rides
  // with the 📊 leaders pick (l).
  const yd = Utilities.formatDate(new Date(Date.now() - 864e5), 'America/New_York', 'yyyy-MM-dd');
  const DYd = X.DY && (X.DY.days || []).find((d) => d.day === yd);
  // 📅 v4.01 presented by SmallBall Real Stats: good matches only, per game (tidbits.json leaders); daily.json is the fallback.
  const RSy = X.RS && X.RS.day === yd && X.RS.leaders, RYk = RSy ? [['hr', '💥 Home runs a game'], ['h', '⚾ Hits a game'], ['rbi', '🏃 RBI a game'], ['ka', '🔥 Strikeouts a game (pitchers)'], ['ra', '🧱 Fewest runs allowed a game']].filter(([k]) => (RSy[k] || []).length) : [];
  if (S.indexOf('l') >= 0 && RYk.length) {
    b += sec('📅', "Yesterday's leaders · " + Number(RSy.games || 0) + ' good matches');
    b += '<div style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + ';margin:-2px 0 6px">Presented by <a href="https://smallball.club/realstats/" style="color:' + RU_RED_ + ';font-weight:bold">SmallBall Real Stats</a>: good matches only (both clubs at the same star rating), per game, players with ' + Number(RSy.min || 3) + '+ games yesterday.</div>';
    b += (app ? '<div style="column-count:2;column-gap:14px;column-rule:1px solid #b9ad94">' : '') + RYk.map(([k, nm]) => '<div style="padding:5px 0 6px;border-bottom:1px dotted #b9ad94;break-inside:avoid"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">' + nm + '</div>' +
      RSy[k].slice(0, 3).map((x, i) => '<div style="font:' + (i ? '13px' : 'bold 15px') + ' ' + SER + ';color:' + RU_INK_ + ';margin-top:2px"><b style="color:' + RU_RED_ + '">' + Number(x[2]).toFixed(2) + '</b> ' + esc(x[0] || 'Player') + ' <span style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">' + esc(x[1] || '') + ' · ' + Number(x[4]) + ' in ' + Number(x[3]) + ' G</span></div>').join('') + '</div>').join('') + (app ? '</div>' : '');
  } else if (S.indexOf('l') >= 0 && DYd && DYd.lists) {
    const DL = DYd.lists, pick = [['hr1', '💥 Homers in one game'], ['pk1', '🔥 Strikeouts in one game'], ['hr', '💥 Home runs, all day'], ['h', '⚾ Hits, all day'], ['pk', '🔥 Pitcher strikeouts, all day'], ['fast', '⚡ Fastest pitch']].filter(([k]) => DL[k] && DL[k].d && DL[k].d.length);
    if (pick.length) {
      b += sec('📅', "Yesterday's leaders · " + Number(DYd.games || 0) + ' games');
      b += (app ? '<div style="column-count:2;column-gap:14px;column-rule:1px solid #b9ad94">' : '') + pick.map(([k, nm]) => '<div style="padding:5px 0 6px;border-bottom:1px dotted #b9ad94;break-inside:avoid"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">' + nm + '</div>' +
        DL[k].d.slice(0, 3).map((x, i) => '<div style="font:' + (i ? '13px' : 'bold 15px') + ' ' + SER + ';color:' + RU_INK_ + ';margin-top:2px">' + esc(x.n || 'Player') + ' <span style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">' + esc(tn(x.t)) + '</span> <b style="color:' + RU_RED_ + '">' + esc(String(x.v) + (k === 'fast' ? ' mph' : '')) + '</b>' + (x.x ? ' <span style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">' + esc(x.x) + '</span>' : '') + '</div>').join('') + '</div>').join('') + (app ? '</div>' : '');
    }
  }
  // 📊 v3.95 SmallBall Real Stats (Slip, Dec 16): yesterday's good-match highlights + a rotating Nerd stat of the day, facts only,
  // from the Real Stats robot's docs/realstats/tidbits.json. Rides with the 📊 leaders pick (l).
  const RS = X.RS, rsOk = (u) => /^https:\/\/smallball\.club\/(realstats|archive)\//.test(String(u || ''));
  const RLt = X.RSL && X.RSL.tiers && X.RSL.tiers.all, RLk = [['hr10', '💥 Home runs a game'], ['h10', '🏏 Hits a game'], ['rbi10', '🏃 RBI a game']].filter(([k]) => RLt && RLt[k] && (RLt[k][1] || []).length);
  if (S.indexOf('l') >= 0 && ((RS && ((RS.day === yd && (RS.yesterday || []).length) || RS.season)) || RLk.length)) {
    const it = (x, big) => '<div style="padding:5px 0 6px;border-bottom:1px dotted #b9ad94;break-inside:avoid"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">' + esc(x.k || '') + '</div>' +
      '<div style="font:bold ' + (big ? '17px/1.25' : '15px/1.3') + ' ' + SER + ';color:' + RU_INK_ + ';margin-top:2px">' + (rsOk(x.u) ? '<a href="' + esc(x.u) + '" style="color:' + RU_INK_ + ';text-decoration:none">' + esc(x.h || '') + '</a>' : esc(x.h || '')) + '</div>' +
      (x.d ? '<div style="font:13px/1.4 Arial,sans-serif;color:#3b352d">' + esc(x.d) + '</div>' : '') + '</div>';
    b += sec('📊', 'SmallBall Real Stats');
    if (RS && RS.season) b += '<div style="margin:0 0 6px;padding:8px 10px;background:#efe6cf">' + it(RS.season, true).replace('border-bottom:1px dotted #b9ad94;', '') + '</div>';
    // 🏅 v4.00 season leaders per game (Real Stats' per-10-games boards ÷ 10): no stat padding, and more games don't win it
    if (RLk.length) {
      const who = (r) => { const c = X.RSC[String(r[2])], o = c && c[0] ? norm_(c[0]) : ''; return esc(r[1] || 'Player') + ' <span style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">' + esc((o ? o + ' · ' : '') + '#' + r[2]) + ' · ' + r[5] + ' G</span>'; };
      b += '<div style="margin:4px 0 2px;font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">🏅 ' + esc(X.RSN || 'Season') + ' leaders, per game</div>' +
        (app ? '<div style="column-count:3;column-gap:12px;column-rule:1px solid #b9ad94">' : '') + RLk.map(([k, t]) => '<div style="padding:4px 0 6px;break-inside:avoid' + (app ? '' : ';border-bottom:1px dotted #b9ad94') + '"><div style="font:900 14px ' + HED + ';color:' + RU_INK_ + '">' + esc(t) + '</div>' +
          RLt[k][1].slice(0, 3).map((r, i) => '<div style="font:' + (i ? '13px/1.35' : 'bold 14px/1.35') + ' ' + SER + ';color:' + RU_INK_ + ';margin-top:2px"><b style="color:' + RU_RED_ + '">' + (Number(r[4]) / 10).toFixed(2) + '</b> ' + who(r) + '</div>').join('') + '</div>').join('') + (app ? '</div>' : '') +
        '<div style="font:12px Arial,sans-serif;color:' + RU_MUTE_ + ';margin:2px 0 8px">Per game, so playing more games doesn\'t win it. Players with at least 150 plate appearances.</div>';
    }
    if (RS && RS.day === yd && (RS.yesterday || []).length) b += (app ? '<div style="column-count:2;column-gap:14px;column-rule:1px solid #b9ad94">' : '') + RS.yesterday.slice(0, 4).map((x) => it(x)).join('') + (app ? '</div>' : '');
    b += '<div style="font:12px Arial,sans-serif;margin-top:4px;color:' + RU_MUTE_ + '">Good matches only: both clubs at the same star rating. <a href="https://smallball.club/realstats/" style="color:' + RU_RED_ + ';font-weight:bold">Dig in at SmallBall Real Stats</a></div>';
  }
  // 🎞 v4.31 Rewatch (Slip, Dec 21: "Morning round up should include any high drama games and season classics so folks can
  // rewatch"): yesterday's top games by Drama score (every league, Hill and PL stages bumped) and two of the season's Classics
  // that rotate each day, each with ▶ Rewatch (SmallBall's replay) and 📊 Box score. From docs/realstats/rewatch.json
  // (scripts/classic-games.mjs). Rides with the 📊 leaders pick (l).
  const RW = X.RW, rwY = RW && RW.day === yd ? (RW.yesterday || []) : [], rwP = RW ? (RW.past || []) : [];
  // ⚾ v4.32 SBMLB (Slip, Dec 21: "highlight any great SmallBall games from the SBmlb each day as well and any really good SBmlb
  // daily games or series"): yesterday's best Lockout League games, the closest MLB game days and series that went to the wire.
  const rwM = RW && RW.day === yd && RW.mlb ? RW.mlb : {}, rwMG = rwM.games || [], rwMD = (rwM.days || []).concat(rwM.series || []);
  const rwUrl = (u) => /^https:\/\/(play\.smallball\.com\/games\/\d+|smallball\.club\/(realstats|league)\/)/.test(String(u || ''));
  if (S.indexOf('l') >= 0 && (rwY.length || rwP.length || rwMG.length || rwMD.length)) {
    const rwi = (x, kick) => '<div style="padding:6px 0 7px;border-bottom:1px dotted #b9ad94;break-inside:avoid"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">' + esc(kick) + ' · Drama ' + Number(x.drama || 0) + (x.classic ? ' · ★ Classic' : '') + '</div>' +
      '<div style="font:bold 15px/1.3 ' + SER + ';color:' + RU_INK_ + ';margin-top:2px">' + esc(x.h || '') + '</div>' +
      (x.d ? '<div style="font:13px/1.4 Arial,sans-serif;color:#3b352d">' + esc(x.d) + '</div>' : '') +
      '<div style="font:bold 13px Arial,sans-serif;margin-top:4px">' + (rwUrl(x.watch) ? '<a href="' + esc(x.watch) + '" style="color:' + RU_RED_ + ';text-decoration:none">▶ Rewatch</a>' : '') +
      (rwUrl(x.box) ? ' &nbsp;·&nbsp; <a href="' + esc(x.box) + '" style="color:' + RU_INK_ + ';text-decoration:none">📊 Box score</a>' : '') + '</div></div>';
    b += sec('🎞', 'Rewatch: high-drama games');
    b += (app ? '<div style="column-count:2;column-gap:14px;column-rule:1px solid #b9ad94">' : '') +
      rwY.slice(0, 3).map((x) => rwi(x, 'Yesterday')).join('') + rwP.slice(0, 2).map((x) => rwi(x, 'Season classic')).join('') + (app ? '</div>' : '');
    if (rwMG.length || rwMD.length) {
      b += '<div style="font:bold 13px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_INK_ + ';margin:12px 0 4px;border-top:3px double ' + RU_INK_ + ';padding-top:6px">⚾ Best of the SBMLB yesterday</div>' + rwMlbHtml_(rwM);
    }
    b += '<div style="font:12px Arial,sans-serif;margin-top:4px;color:' + RU_MUTE_ + '">Drama score = extra innings, walk-offs, comebacks, lead changes and close finishes, from the line score; 15+ is a Classic. <a href="' + (rwUrl(RW.u) ? esc(RW.u) : 'https://smallball.club/realstats/#/classics') + '" style="color:' + RU_RED_ + ';font-weight:bold">Every classic this season</a></div>';
  }
  // 😱 v4.37 Upsets of the day (Slip, Dec 21: "upsets of the day are great to track in morning round up and track those trends
  // with any interesting stats"): yesterday's games where the lower-star club beat a club more than 1.5★ above it (biggest gap
  // first, ▶ Rewatch + 📊 Box score), how many there were, and a few trend facts (last 3/7/14 days vs since the comeback, by star
  // gap, Pro League vs other). Facts only. From docs/realstats/upsets.json roundup (scripts/upsets.mjs). Rides with 📊 (l).
  const UPr = X.UP && X.UP.roundup && X.UP.roundup.day === yd ? X.UP.roundup : null;
  if (S.indexOf('l') >= 0 && UPr && ((UPr.list || []).length || (UPr.facts || []).length)) {
    const upUrl = (u) => /^https:\/\/(play\.smallball\.com\/games\/\d+|smallball\.club\/realstats\/)/.test(String(u || ''));
    const upi = (x) => '<div style="padding:6px 0 7px;border-bottom:1px dotted #b9ad94;break-inside:avoid"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">😱 Upset · ' + esc(x.d || '') + '</div>' +
      '<div style="font:bold 15px/1.3 ' + SER + ';color:' + RU_INK_ + ';margin-top:2px">' + esc(x.h || '') + '</div>' +
      '<div style="font:bold 13px Arial,sans-serif;margin-top:4px">' + (upUrl(x.watch) ? '<a href="' + esc(x.watch) + '" style="color:' + RU_RED_ + ';text-decoration:none">▶ Rewatch</a>' : '') +
      (upUrl(x.box) ? ' &nbsp;·&nbsp; <a href="' + esc(x.box) + '" style="color:' + RU_INK_ + ';text-decoration:none">📊 Box score</a>' : '') + '</div></div>';
    b += sec('😱', 'Upsets of the day');
    b += '<div style="font:bold 15px ' + SER + ';color:' + RU_INK_ + ';margin:0 0 4px">' + (UPr.upsets ? Number(UPr.upsets) + ' upset' + (UPr.upsets === 1 ? '' : 's') : 'No upsets') + ' yesterday in ' + Number(UPr.games || 0) + ' game' + (UPr.games === 1 ? '' : 's') + ' more than 1.5★ apart</div>';
    if ((UPr.list || []).length) b += (app ? '<div style="column-count:2;column-gap:14px;column-rule:1px solid #b9ad94">' : '') + UPr.list.slice(0, 3).map(upi).join('') + (app ? '</div>' : '');
    if ((UPr.facts || []).length) b += '<div style="margin:8px 0 2px;padding:8px 10px;background:#efe6cf"><div style="font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + RU_RED_ + '">📈 Upset trends</div>' +
      UPr.facts.slice(0, 6).map((f) => '<div style="font:13px/1.45 Arial,sans-serif;color:#3b352d;margin-top:3px">• ' + esc(f) + '</div>').join('') + '</div>';
    b += '<div style="font:12px Arial,sans-serif;margin-top:4px;color:' + RU_MUTE_ + '">An upset = the lower-star club beat a club more than 1.5★ above it (star ratings in tenths, exhibitions left out). <a href="' + (upUrl(UPr.u) ? esc(UPr.u) : 'https://smallball.club/realstats/#/upsets') + '" style="color:' + RU_RED_ + ';font-weight:bold">Every upset</a></div>';
  }
  // 🩺 State of SmallBall
  if (S.indexOf('h') >= 0 && Hh.phases) {
    const ph = Hh.phases.find((p) => (p.goals || []).some((g) => g.pct < 100)) || Hh.phases[Hh.phases.length - 1];
    if (ph) {
      b += sec('🩺', 'State of SmallBall');
      b += '<div style="font:bold 15px ' + SER + ';color:' + RU_INK_ + ';margin:0 0 6px">' + esc(ph.name) + (ph.note ? ' <span style="font:italic 13px ' + SER + ';color:' + RU_MUTE_ + '">· ' + esc(ph.note) + '</span>' : '') + '</div>' +
        (ph.goals || []).map((g) => { const pc = Math.max(0, Math.min(100, Number(g.pct) || 0));
          return '<div style="margin:0 0 7px;font:13px Arial,sans-serif;color:' + RU_INK_ + '">' + esc((g.icon || '') + ' ' + g.name) + ' <span style="color:' + RU_MUTE_ + '">· ' + esc(g.now) + ' of ' + esc(g.target) + '</span>' +
            '<table style="width:100%;border-collapse:collapse;margin-top:3px"><tr><td style="height:8px;width:' + pc + '%;background:' + (pc >= 100 ? '#1f6f2b' : RU_RED_) + '"></td><td style="height:8px;background:#e2d7bc"></td></tr></table></div>'; }).join('') +
        (closes ? '<div style="font:italic 13px ' + SER + ';color:' + RU_MUTE_ + '">' + Math.max(0, Math.ceil((closes - Date.now()) / 864e5)) + ' days left in ' + esc(O.season || 'the season') + '.</div>' : '');
    }
  }
  b += '<div style="border-top:3px double ' + RU_INK_ + ';margin:22px 0 0;padding-top:8px;text-align:center;font:12px Arial,sans-serif;color:' + RU_MUTE_ + '">Times are Eastern · <a href="' + OD_SITE_ + 'tournaments/" style="color:' + RU_RED_ + '">Tournaments</a> · <a href="' + OD_SITE_ + 'hill/" style="color:' + RU_RED_ + '">The Hill</a> · <a href="' + OD_SITE_ + 'owners/" style="color:' + RU_RED_ + '">Active Owners</a></div>';
  return (app ? '<div style="margin:0 auto;background:#f4ecd8 radial-gradient(rgba(120,90,40,.10) 1px,transparent 1.2px) 0 0/3px 3px;color:' + RU_INK_ + ';padding:12px 13px 14px;border-radius:4px;box-shadow:inset 0 0 40px rgba(120,90,40,.18);font-family:' + SER + '">' : '<div style="max-width:560px;margin:0 auto;background:' + RU_PAPER_ + ';color:' + RU_INK_ + ';padding:18px 20px;border:1px solid #d8ccb0">') + b + '</div>' +
    (email ? '<div style="max-width:560px;margin:0 auto;padding:10px 4px;text-align:center;font:12px Arial,sans-serif;color:#8a8070"><a style="color:#8a8070" href="' + RU_MAIL_.link(email) + '">Change what\'s in your paper</a> · <a style="color:#8a8070" href="' + RU_MAIL_.link(email) + '&unsub=1">Unsubscribe</a></div>' : '');
}
// ⭐ v4.15 (Pro League HQ phase 5, Slip, Dec 18: "Phase 5 go"): the ☀ Morning Round-Up's ⚡ Your games today lists each
// ProLeague club's fixtures it still has to start (the visiting club starts every ProLeague game), one row per club with the
// next opponent, how many it starts and how many are coming at it. SmallBall's /teams/<id>/fixtures with the script's login,
// cached 10 minutes per club so the archive, the email and the app share one read. ▶ Play opens SmallBall's Games page as that
// club (its ⭐ ProLeague tab has SmallBall's own Play; the Club Kit's ⚡ Game due bar and ⭐ Pro League HQ point at the fixture).
function ruPlDue_(I, clubs) {
  try {
    if (!I || !clubs || !clubs.length) return I;
    const O = odGet_('owners/owners.json') || {}, team = {}, ownOf = {};
    (O.owners || []).forEach((o) => (o.teams || []).forEach((t) => { team[String(t.id)] = t; ownOf[String(t.id)] = o.n || ''; }));
    const pro = clubs.map(String).slice(0, 15); if (!pro.length) return I;   // every club (owners.json only knows some clubs, as in v4.14); one with no fixtures isn't in a ProLeague
    const C = CacheService.getScriptCache(), F = {}, need = [];
    pro.forEach((id) => { const h = C.get('rupl:' + id); if (h) { try { F[id] = JSON.parse(h); } catch (e) { need.push(id); } } else need.push(id); });
    if (need.length) {
      const ck = sbCookie_(); let res = [];
      try { res = UrlFetchApp.fetchAll(need.map((id) => ({ url: 'https://play.smallball.com/teams/' + id + '/fixtures', muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } }))); } catch (e) { res = []; }
      res.forEach((q, i) => { let A = null; try { if (q.getResponseCode() === 200) A = JSON.parse(q.getContentText()); } catch (e) { A = null; }
        if (!Array.isArray(A)) return; const slim = A.map((x) => ({ r: x.round || 0, a: String(x.away_team_id), h: String(x.home_team_id), an: x.away_name || '', hn: x.home_name || '', g: x.game_id ? 1 : 0, lv: x.live ? 1 : 0, ln: x.league_name || '' }));
        F[need[i]] = slim; try { C.put('rupl:' + need[i], JSON.stringify(slim), 600); } catch (e) { } });
    }
    pro.forEach((me) => {
      const A = F[me]; if (!A) return;
      const open = A.filter((x) => !x.g && !x.lv), mine = open.filter((x) => x.a === me).sort((a, b) => a.r - b.r), theirs = open.filter((x) => x.h === me).length;
      if (!mine.length) return;
      const x = mine[0], opp = x.h, lg = (A.find((y) => y.ln) || {}).ln || '';
      I.due.push({ ev: '⭐ ' + (lg ? lg + ' ' : '') + 'ProLeague', line: 'Your ' + chName_(x.an, me) + ' (' + me + ') @ ' + (odOwn_({ o: ownOf[opp] || '' }) || chName_(x.hn, opp)) + ' (' + opp + ') · ' + mine.length + ' to start' + (theirs ? ', ' + theirs + ' coming at you' : ''), by: 0, me: me, opp: opp, play: 'https://play.smallball.com/?sbx_as=' + encodeURIComponent(me) + '#/games', url: '' });
    });
  } catch (e) { log_('system', 'Round-Up ProLeague read failed', String(e && e.message || e).slice(0, 200)); }
  return I;
}
// Runs from tick(): at most every 10 minutes; one Round-Up a day per address, at its hour.
function ruTick_(force) {
  const sc = CacheService.getScriptCache(); if (!force && sc.get('rutick')) return; sc.put('rutick', '1', 600);
  const hr = Number(Utilities.formatDate(new Date(), 'America/New_York', 'H')), today = odDay_();
  const t = alTab_(), todo = t.rows.filter((r) => norm_(r.On) !== 'no' && lc_(r.RU) === 'yes' && lgMailOk_(lc_(r.Email)) && sentDay_(r.RUSent) !== today &&
    hr >= (norm_(r.RUHour) !== '' && !isNaN(Number(r.RUHour)) ? Number(r.RUHour) : RU_HOUR_));
  if (!todo.length) return;
  const X = ruData_(); let sent = 0;
  todo.forEach((r) => {
    const email = lc_(r.Email), P = odPrefs_(r), clubs = alClubs_(r.Clubs).filter((id) => odClubOn_(P, id, 'r'));
    try { t.sh.getRange(r._row, t.head.indexOf('RUSent') + 1).setNumberFormat('@').setValue(today); } catch (e) { }
    if (!clubs.length) return;
    const I = ruPlDue_(odItems_(X, clubs.filter((id) => odClubOn_(P, id, 'd')), clubs.filter((id) => odClubOn_(P, id, 's'))), clubs.filter((id) => odClubOn_(P, id, 'd')));
    const subj = '☀ The Morning Round-Up · ' + Utilities.formatDate(new Date(), 'America/New_York', 'EEE, MMM d') + (I.due.length ? ' · ' + I.due.length + ' game' + (I.due.length === 1 ? '' : 's') + ' due' : '');
    // 📲 v3.75 (Slip, Dec 14: Round-Up in the alerts app "Cause you should!"): a phone alert that opens today's paper in the app (Push 'r'),
    // and NoMail 'r' skips the email (the app always has the paper).
    try { ruArc_('ruput', email, today, ruMail_('', X, clubs, I, ruSecs_(r), true)); } catch (e) { }   // 📚 keep today's edition
    const w = alWay_(r, 'r');
    pushTo_(email, 'r', w.p, { title: '☀ Your Morning Round-Up is here', body: I.due.length ? I.due.length + ' game' + (I.due.length === 1 ? '' : 's') + ' due today · tap to read' : 'Your clubs, yesterday\'s scores and around SmallBall · tap to read', url: 'https://smallball.club/alerts/?app=1#ru', tag: 'ru' + today, badge: I.due.length || undefined });
    if (!w.e) return;
    const ec = clubs.filter((id) => alEm_(r, id)); if (!ec.length) return;   // 📧 v3.77: only clubs with email on
    let HD = null; try { HD = hlFold_(t, r, X, false); } catch (e) { HD = null; }   // ⛰️ v4.17: this morning's Hill Round-Up rides inside
    try { if (lgSendMail_(email, subj, ruMail_(email, X, ec, ec.length < clubs.length ? ruPlDue_(odItems_(X, ec.filter((id) => odClubOn_(P, id, 'd')), ec.filter((id) => odClubOn_(P, id, 's'))), ec.filter((id) => odClubOn_(P, id, 'd'))) : I, ruSecs_(r), false, HD), '', RU_MAIL_.from, { unsub: RU_MAIL_.link(email) + '&unsub=1' })) sent++; }
    catch (e) { log_('system', 'Round-Up email failed', String(e && e.message || e).slice(0, 200)); }
  });
  if (sent) log_('system', 'Morning Round-Up', sent + ' sent');
  try { const sp = PropertiesService['getScriptProperties'](); if (sp.getProperty('ER_DAY') !== today) { erRefresh_(); sp.setProperty('ER_DAY', today); } } catch (e) { }   // 📧 Email Readers, once a day
}
// On Deck's data plus the finished tournaments (for champions).
function ruData_() { const X = odData_(), idx = odGet_('tournaments/index.json'); X.done = ((idx && idx.list) || []).filter((t) => t.status === 'done');
  X.RW = odGet_('realstats/rewatch.json'); X.UP = odGet_('realstats/upsets.json');
  X.O = odGet_('owners/owners.json') || {}; X.LD = odGet_('players/leaders.json'); X.HN = odGet_('players/honors.json'); X.DY = odGet_('players/daily.json'); X.RS = odGet_('realstats/tidbits.json'); X.FR = odGet_('roundup/front.json'); X.RSI = odGet_('realstats/index.json'); const rsS = X.RSI && (X.RSI.seasons || [])[0]; if (rsS && rsS.n) { X.RSL = odGet_('realstats/' + rsS.n + '/leaders/good-any.json'); X.RSC = X.RSL ? ((odGet_('realstats/' + rsS.n + '/clubs.json') || {}).c || {}) : {}; X.RSN = rsS.name || ''; } X.WU = ruWu_(); X.TIP = ruTip_(); return X; }
// 📝 v3.75: SBSN's published write-ups and video recaps (the bot's public /recaps list; cards carry the clubs they name).
function ruWu_() {
  try { const r = UrlFetchApp.fetch(mailWorker_() + '/recaps?cards=1&n=30', { muteHttpExceptions: true }); if (r.getResponseCode() !== 200) return [];
    const j = JSON.parse(r.getContentText() || '{}'); return Array.isArray(j.recaps) ? j.recaps : []; } catch (e) { return []; }
}
// 📚 v3.75: the Round-Up archive (Slip, Dec 14: "Have an archive of all the editions"): each address's paper is kept in the bot's
// storage, one per day (POST /push/ruput, /push/ruget with the shared secret); the alerts app lists and opens past editions.
function ruArc_(what, email, day, html) {
  try { const secret = norm_(botProps_().getProperty('BOT_SECRET')); if (!secret) return null;
    const r = UrlFetchApp.fetch(mailWorker_() + '/push/' + what, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ secret: secret, to: lc_(email), day: day || '', html: html || '' }) });
    return JSON.parse(r.getContentText() || '{}'); } catch (e) { return null; }
}
// Menu: send me my Round-Up now.
function adminRoundUpPreview() {
  withUi_((ui) => {
    const p = ui.prompt('☀ Morning Round-Up preview', 'Which email on the Email Alerts tab? (its clubs are used; the email goes there)', ui.ButtonSet.OK_CANCEL);
    if (p.getSelectedButton() !== ui.Button.OK) return '';
    const e = lc_(p.getResponseText()), r = alTab_().rows.find((x) => lc_(x.Email) === e);
    if (!r) return 'That email isn\'t on the Email Alerts tab. Sign up on ' + AL_SITE_ + ' first.';
    const P = odPrefs_(r), clubs = alClubs_(r.Clubs).filter((id) => odClubOn_(P, id, 'r')), X = ruData_();
    const I = ruPlDue_(odItems_(X, clubs.filter((id) => odClubOn_(P, id, 'd')), clubs.filter((id) => odClubOn_(P, id, 's'))), clubs.filter((id) => odClubOn_(P, id, 'd')));
    lgSendMail_(e, '☀ The Morning Round-Up (preview)', ruMail_(e, X, clubs, I, ruSecs_(r)), '', RU_MAIL_.from);
    return '☀ Sent to ' + e + ': ' + clubs.length + ' clubs, ' + I.due.length + ' due today.';
  });
}
// ===================== 🗂 Slip's Desk: a daily private report to the script's owner (v3.56) =====================
// Slip, Dec 13: "a count of club kit users and email readers … just for my eyes only … on phone too. Maybe a daily
// health email to myself with those numbers and a daily bug report." Once a day at DESK_HOUR (ET, default 6), to the
// Google account the script runs as (or script property DESK_EMAIL). Readers and kit users, SmallBall health, and a
// bug report: errors and email fall-backs in this Sheet's Log (24 h), failed GitHub robots (24 h), stale public data,
// the SmallBall login, email sending. Never sent to anyone else.
// 📊 v3.93 (Slip, Dec 16: "Anyway to count how many are using the web app and push notifications?"): the last day (ET) each address
// opened SB Alerts (AppSeen) or had its iPhone widget refresh (WidgetSeen). One cell write a day at most; only the desk report reads them.
function alSeen_(t, row, col) {
  try { const day = Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd'), C = CacheService.getScriptCache(), ck = 'alseen:' + col + ':' + lc_(row.Email);
    if (C.get(ck) === day) return; C.put(ck, day, 21600); if (sentDay_(row[col]) === day) return;
    t.sh.getRange(row._row, t.head.indexOf(col) + 1).setNumberFormat('@').setValue(day); } catch (e) { }
}
// ===================== 🩺 v4.21 Ecosystem health (Slip, Dec 19: "This desk report could turn into something bigger to keep me
// updated on how each tournament, league, hill, etc is going. Twice a day health report for our whole ecosystem with stats to
// show how it's doing and if it's trending the right way") =====================
// Every desk report saves a snapshot of its numbers on the 🩺 Desk History tab (one row per report), so each number can be
// compared with about a day ago and about a week ago. Daily lines that the public files already keep (games a day from Real
// Stats, Hill and Farm games a day, Lockout League games a day) give a trend and a 14-day sparkline from day one.
const DESK_HIST_ = 'Desk History', DESK_UP_ = 5;   // ±5% = steady
// ▁▂▃▅▇ sparkline; null = no data that day.
function deskSpark_(a) {
  const v = (a || []).filter((x) => x != null); if (!v.length) return '';
  const mx = Math.max.apply(null, v), mn = Math.min.apply(null, v), B = '▁▂▃▄▅▆▇█';
  return a.map((x) => x == null ? '·' : B[mx === mn ? 3 : Math.round((x - mn) / (mx - mn) * 7)]).join('');
}
// Which way a number is going: now vs then. { k: 'up'|'down'|'flat'|'new', pct, html }
function deskWay_(now, then, label) {
  if (now == null || then == null || isNaN(now) || isNaN(then)) return { k: 'new', pct: null, html: '<span style="color:#7c89a6">' + (label || 'trend starts building') + '</span>' };
  const pct = then ? Math.round((now - then) / then * 100) : (now ? 100 : 0), k = pct >= DESK_UP_ ? 'up' : pct <= -DESK_UP_ ? 'down' : 'flat';
  const c = k === 'up' ? '#22c55e' : k === 'down' ? '#f87171' : '#facc15', a = k === 'up' ? '▲' : k === 'down' ? '▼' : '►';
  return { k: k, pct: pct, html: '<span style="color:' + c + ';font-weight:800">' + a + ' ' + (pct > 0 ? '+' : '') + pct + '%</span>' };
}
// A number's change since a snapshot, as "+3" / "−2" / "=" (for tiles).
function deskDelta_(now, then) {
  if (now == null || then == null || isNaN(now) || isNaN(then)) return '';
  const d = Math.round((now - then) * 10) / 10;
  return d > 0 ? '<span style="color:#22c55e">▲' + d + '</span>' : d < 0 ? '<span style="color:#f87171">▼' + Math.abs(d) + '</span>' : '<span style="color:#7c89a6">=</span>';
}
const deskAvg_ = (a) => { const v = (a || []).filter((x) => x != null); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
// Last 3 finished days vs the 7 days before them (a short window so it reacts, a longer one so one odd day doesn't swing it).
function deskDayWay_(series) {
  const done = (series || []).slice(0, -1);   // the last entry is today so far
  if (done.length < 4) return deskWay_(null, null);
  return deskWay_(deskAvg_(done.slice(-3)), deskAvg_(done.slice(-10, -3)));
}
// 🩺 history tab: [{ t, d }] oldest first (last 60 reports read, about a month).
function deskHist_() {
  try { const sh = sheet_(DESK_HIST_, ['Time', 'Slot', 'Data']), n = sh.getLastRow(); if (n < 2) return [];
    const from = Math.max(2, n - 59);
    return sh.getRange(from, 1, n - from + 1, 3).getValues().map((r) => { let d = null; try { d = JSON.parse(r[2]); } catch (e) { } const t = r[0] instanceof Date ? r[0].getTime() : Date.parse(r[0]); return d && t ? { t: t, d: d } : null; }).filter(Boolean);
  } catch (e) { return []; }
}
// The snapshot nearest `ago` ms back, within `slack` ms.
function deskAgo_(H, ago, slack) {
  const want = Date.now() - ago; let best = null;
  (H || []).forEach((h) => { const off = Math.abs(h.t - want); if (off <= slack && (!best || off < Math.abs(best.t - want))) best = h; });
  return best ? best.d : null;
}
function deskSave_(slot, d) {
  try { const sh = sheet_(DESK_HIST_, ['Time', 'Slot', 'Data']); sh.appendRow([new Date(), slot || '', JSON.stringify(d)]);
    const n = sh.getLastRow(); if (n > 400) sh.deleteRows(2, n - 400); } catch (e) { log_('system', 'Desk history save failed', String(e && e.message || e).slice(0, 200)); }
}
// 📊 Real Stats per day (ET): [games, good matches, clubs that played, ProLeague games]. Finished days are kept in the script
// property DESK_RS so each day file (up to ~1 MB) is read once; yesterday and today are read fresh.
function deskRsDays_(n) {
  const sp = PropertiesService['getScriptProperties'](), today = odDay_(), yest = odDay_(Date.now() - 864e5);
  let C = {}; try { C = JSON.parse(sp.getProperty('DESK_RS') || '{}'); } catch (e) { C = {}; }
  const days = []; for (let i = n - 1; i >= 0; i--) days.push(odDay_(Date.now() - i * 864e5));
  const idx = odGet_('realstats/index.json'), S = ((idx && idx.seasons) || []).slice(0, 3), want = {};
  days.forEach((d) => { if (C[d] && d !== today && d !== yest) return; S.forEach((s) => { if ((s.days || []).indexOf(d) >= 0) (want[d] = want[d] || []).push(s.n); }); });
  const jobs = []; Object.keys(want).forEach((d) => want[d].forEach((sn) => jobs.push({ d: d, url: OD_RAW_ + 'realstats/' + sn + '/days/' + d + '.json?t=' + Math.floor(Date.now() / 60000) })));
  const got = {};
  for (let i = 0; i < jobs.length; i += 6) {
    let res = []; try { res = UrlFetchApp.fetchAll(jobs.slice(i, i + 6).map((j) => ({ url: j.url, muteHttpExceptions: true }))); } catch (e) { res = []; }
    res.forEach((r, k) => { const j = jobs[i + k]; let G = null; try { if (r.getResponseCode() === 200) G = JSON.parse(r.getContentText()).games; } catch (e) { }
      if (!Array.isArray(G)) return; const g = got[j.d] = got[j.d] || { n: 0, gm: 0, pro: 0, c: {} };
      G.forEach((x) => { g.n++; if (x.gm) g.gm++; if (x.k === 'pro') g.pro++; if (x.a && x.a.t) g.c[x.a.t] = 1; if (x.h && x.h.t) g.c[x.h.t] = 1; }); });
  }
  Object.keys(got).forEach((d) => { const g = got[d]; C[d] = [g.n, g.gm, Object.keys(g.c).length, g.pro]; });
  const keep = {}; Object.keys(C).sort().slice(-21).forEach((d) => { if (d !== today) keep[d] = C[d]; });
  try { sp.setProperty('DESK_RS', JSON.stringify(keep)); } catch (e) { }
  return days.map((d) => (d === today ? (got[d] ? [got[d].n, got[d].gm, Object.keys(got[d].c).length, got[d].pro] : null) : C[d]) || null).map((x, i) => ({ d: days[i], v: x }));
}
// ⚾ Lockout League games a day (ET) from every series' game days (a series starts at midnight ET; day i = start + i days).
function deskLgDays_(L, n) {
  const by = {}; ((L && L.series) || []).concat((L && L.past) || []).forEach((s) => (s.days || []).forEach((d, i) => { const day = odDay_(Number(s.start) + i * 864e5 + 3 * 3600e3); by[day] = (by[day] || 0) + (Number(d.n) || 0); }));
  const out = []; for (let i = n - 1; i >= 0; i--) { const d = odDay_(Date.now() - i * 864e5); out.push(d in by ? by[d] : null); }
  return out;
}
// 🐢 v4.21 (Slip, Dec 19: "Status report for games due that haven't been played and are due within 3-12 hours for slow pitch. A tournament
// round report if you will."): every running tournament's open matches, the games still to be started, grouped by how soon each is due.
function deskRound_(t, D, now) {
  if (!D || !D.matches) return '';
  const sp = D.pace === 'slowpitch', owe = [], openM = D.matches.filter((m) => m.open && m.a && m.z && !m.w && !m.v && !m.bye);
  let legs = 0, started = 0;
  const who = (c, own) => own && norm_(c.o) ? '<b style="color:#f87171;font-size:13px">' + lgH_(norm_(c.o)) + '</b> <span style="color:#7c89a6">' + lgH_(norm_(c.n)) + ' · ' + norm_(c.id) + '</span>'   // past due leads with the owner (Slip, Dec 19)
    : lgH_(norm_(c.n)) + ' <span style="color:#7c89a6">' + lgH_(norm_(c.o)) + ' · ' + norm_(c.id) + '</span>';
  openM.forEach((m) => {
    if (sp) ['A', 'B'].forEach((k) => { legs++; const L = (m.sp || {})[k]; if (L) { started++; return; } const me = k === 'A' ? m.a : m.z, op = k === 'A' ? m.z : m.a; owe.push({ m: m, me: me, op: op, dl: m.dl || 0 }); });
    else { legs++; if (m.g || m.live) { started++; return; } const aS = (m.a.s || 99) > (m.z.s || 99), me = aS ? m.a : m.z, op = aS ? m.z : m.a; owe.push({ m: m, me: me, op: op, dl: m.dl || 0 }); }
  });
  const waiting = D.matches.filter((m) => !m.w && !m.v && !m.bye && !m.open && (m.a || m.z)).length;
  const B = [['🚨 Past due', (x) => x.dl && x.dl <= now, '#f87171'], ['⏰ Due in under 3 hours', (x) => x.dl > now && x.dl - now < 3 * 3600e3, '#fb923c'], ['🕒 Due in 3 to 12 hours', (x) => x.dl - now >= 3 * 3600e3 && x.dl - now <= 12 * 3600e3, '#facc15'], ['🗓 Due later', (x) => !x.dl || x.dl - now > 12 * 3600e3, '#aab5cd']];
  let h = '<div style="margin:10px 0 4px;font-weight:800;color:#f4ebd9">' + lgH_(t.name) + '</div>' +
    '<div style="font-size:12px;color:#aab5cd">' + openM.length + ' open match' + (openM.length === 1 ? '' : 'es') + ' · <b style="color:#f4ebd9">' + started + ' of ' + legs + '</b> games started' + (sp ? ' (each club starts one)' : '') + (waiting ? ' · ' + waiting + ' waiting on an opponent' : '') + '</div>';
  B.forEach(([lab, f, c]) => { const L = owe.filter(f).sort((x, y) => (x.dl || 9e15) - (y.dl || 9e15)); if (!L.length) return;
    h += '<div style="font-size:12px;font-weight:800;color:' + c + ';margin:6px 0 2px">' + lab + ' · ' + L.length + '</div>' + (lab.indexOf('later') > 0 ? '' : L.map((x) => '<div style="font-size:12px;line-height:1.4;color:#f4ebd9;padding-left:8px">' + who(x.me, lab.indexOf('Past') > 0) + ' vs ' + (lab.indexOf('Past') > 0 && norm_(x.op.o) ? '<b>' + lgH_(norm_(x.op.o)) + '</b> <span style="color:#7c89a6">(' + lgH_(norm_(x.op.n)) + ')</span>' : lgH_(norm_(x.op.n))) + ' <span style="color:#7c89a6">· ' + lgH_(x.m.l || '') + (x.dl ? ' · by ' + lgH_(odEt_(x.dl)) : '') + '</span></div>').join('')); });
  if (!owe.length && openM.length) h += '<div style="font-size:12px;color:#22c55e">✅ Every open game has been started.</div>';
  return h;
}
// ⚾ v4.21 (Slip, Dec 19: "give me a total number of games that could've been started and how many were started (since each team
// has 3 games they could start each day)"): every club on an open series' rosters can start perDay games a day.
function deskLgStarts_(LG, now) {
  const cap = Number(LG.perDay) || 3, today = odDay_(now), yest = odDay_(now - 864e5), out = { t: [0, 0], y: [0, 0], s: [0, 0], idle: [] }, name = {};
  (LG.cities || []).forEach((c) => (c.reps || []).forEach((r) => { name[String(r.id)] = { club: r.club, team: c.team || c.city }; }));
  (LG.series || []).filter((s) => s.status === 'open').forEach((s) => {
    const R = (s.rost && (s.rost.h || []).concat(s.rost.a || [])) || [];
    (s.days || []).forEach((d, i) => {
      const day = odDay_(Number(s.start) + i * 864e5 + 3 * 3600e3); if (day > today) return;
      const used = d.used || {}, st = R.reduce((a, id) => a + Math.min(cap, Number(used[id]) || 0), 0), pos = R.length * cap;
      out.s[0] += st; out.s[1] += pos;
      if (day === today) { out.t[0] += st; out.t[1] += pos; }
      if (day === yest) { out.y[0] += st; out.y[1] += pos; R.forEach((id) => { if (!(Number(used[id]) > 0)) out.idle.push(name[String(id)] || { club: '#' + id, team: '' }); }); }
    });
  });
  return out;
}
// One row of the scoreboard at the top.
function deskRow_(icon, name, val, way, spark, note) {
  const td = 'padding:6px 4px;border-bottom:1px solid #2a3c66;color:#f4ebd9;vertical-align:top';
  return '<tr><td style="' + td + '">' + icon + ' <b style="color:#f4ebd9">' + name + '</b>' + (note ? '<div style="font-size:11px;color:#7c89a6">' + note + '</div>' : '') +
    (spark ? '<div style="font-family:monospace;font-size:13px;color:#f2b705;letter-spacing:-1px;white-space:nowrap">' + spark + '</div>' : '') + '</td>' +
    '<td style="' + td + ';text-align:right;font-weight:900;font-size:16px">' + val + '</td>' +
    '<td style="' + td + ';text-align:right;font-size:13px;white-space:nowrap">' + way.html + '</td></tr>';
}
function deskTo_() { const sp = PropertiesService['getScriptProperties'](); return lc_(sp.getProperty('DESK_EMAIL')) || lc_(Session.getEffectiveUser().getEmail()); }
function deskReport_(slot) {
  const now = Date.now(), day = now - 864e5, sp = PropertiesService['getScriptProperties']();
  const h2 = (t) => '<div style="font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:#f2b705;font-weight:800;margin:18px 0 6px">' + t + '</div>';
  const tile = (n, l, c, dl) => '<td style="text-align:center;padding:8px 2px;background:#15264a;border:1px solid #2a3c66"><div style="font-size:22px;font-weight:900;color:' + (c || '#f4ebd9') + '">' + n + '</div><div style="font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#aab5cd">' + l + '</div>' + (dl ? '<div style="font-size:11px;margin-top:2px">' + dl + '</div>' : '') + '</td>';
  const tiles = (a) => '<table style="width:100%;border-collapse:collapse"><tr>' + a.map((x) => tile.apply(null, x)).join('') + '</tr></table>';
  const note = (t) => '<div style="font-size:12px;color:#aab5cd;margin-top:4px">' + t + '</div>';
  const fmt = (x) => x == null ? '?' : Number(x).toLocaleString('en-US');
  // 🩺 v4.21: snapshots from about a day and a week ago (the tab keeps one row per report)
  const HI = deskHist_(), D1 = deskAgo_(HI, 864e5, 6 * 3600e3) || {}, D7 = deskAgo_(HI, 7 * 864e5, 18 * 3600e3) || {}, snap = { v: 1 };
  const dd = (k, v) => { snap[k] = v; return deskDelta_(v, D1[k]); };   // save + "since yesterday" for a tile
  // 📧 readers
  const R = alTab_().rows.filter((r) => lgMailOk_(lc_(r.Email))), on = R.filter((r) => norm_(r.On) !== 'no');
  const joined = (r) => (r.Joined instanceof Date ? r.Joined.getTime() : Date.parse(norm_(r.Joined))) || 0, fresh = R.filter((r) => joined(r) > day).length;
  const cnt = (f) => on.filter(f).length;
  // 📲 v3.93: SB Alerts app, phone alerts and the iPhone widget. Phone alerts = addresses with any alert sent to a phone (Push letters).
  const seenIn = (r, col, d) => { const s = sentDay_(r[col]); return !!s && (now - Date.parse(s + 'T12:00:00Z')) <= d * 864e5; };
  const appN = (d) => R.filter((r) => seenIn(r, 'AppSeen', d)).length, widN = (d) => R.filter((r) => seenIn(r, 'WidgetSeen', d)).length;
  const pushN = R.filter((r) => norm_(r.Push).replace(/[^mdcftrph]/g, '')).length;
  // public files
  const O = odGet_('owners/owners.json') || {}, H = O.health || {}, kit = (O.owners || []).filter((o) => o.kit);
  const HB = odGet_('hill/board.json') || {}, LG = odGet_('league/league.json') || {}, CF = odGet_('playoff/cfb.json') || {}, TI = odGet_('tournaments/index.json') || {};
  const RS = deskRsDays_(15), rsN = RS.map((x) => x.v ? x.v[0] : null), rsG = RS.map((x) => x.v ? x.v[1] : null), rsC = RS.map((x) => x.v ? x.v[2] : null);
  const yIdx = RS.length - 2, rsY = RS[yIdx] && RS[yIdx].v, rsT = RS[RS.length - 1] && RS[RS.length - 1].v;
  const hRun = HB.day && HB.day.day, hd = ((HB.games && HB.games.days) || []).filter((x) => x.d !== hRun).slice(-13).map((x) => (Number(x.hill) || 0) + (Number(x.farm) || 0)).concat(HB.games && HB.games.today ? [(Number(HB.games.today.hill) || 0) + (Number(HB.games.today.farm) || 0)] : []);
  const lgd = deskLgDays_(LG, 15), lgFirst = lgd.findIndex((x) => x != null), lgS = lgFirst < 0 ? [] : lgd.slice(lgFirst);
  const T = (TI.list || []), Topen = T.filter((t) => t.status === 'signups'), Trun = T.filter((t) => t.status !== 'signups' && t.status !== 'done'), Tdone7 = T.filter((t) => t.status === 'done' && t.finished > now - 7 * 864e5);
  const Tclubs = Topen.concat(Trun).reduce((s, t) => s + (Number(t.clubs) || 0), 0);
  const cfG = CF.games || [], cfClubs = {}; cfG.forEach((g) => [g.a, g.b].forEach((s) => ((s && s.clubs) || []).forEach((c) => { cfClubs[String(c.id || c.club || c)] = 1; })));
  const cfN = Object.keys(cfClubs).length, cfFinal = cfG.filter((g) => g.status === 'final').length, cfOpen = cfG.filter((g) => g.status === 'open').length;
  const seasonNew = O.opened_at && now - Date.parse(O.opened_at) < 2 * 864e5;
  // season-to-date numbers restart at a new season: no ▲▼ across the change
  const sKey = O.season_id || ''; snap.season = sKey; const sameS = (S) => S.season === sKey;
  // ===== the scoreboard: every part of SmallBall, which way it's going =====
  const rows = [], ways = [];
  const add = (icon, name, val, way, spark, nt) => { rows.push(deskRow_(icon, name, val, way, spark, nt)); ways.push(way.k); };
  add('⚾', 'SmallBall games a day', fmt(rsY ? rsY[0] : null), deskDayWay_(rsN), deskSpark_(rsN), 'yesterday · last 3 days vs the 7 before');
  add('🎯', 'Good matches a day', fmt(rsY ? rsY[1] : null), deskDayWay_(rsG), deskSpark_(rsG), rsY && rsY[0] ? Math.round(rsY[1] / rsY[0] * 100) + '% of games were good matches' : 'Real Stats');
  add('🏟', 'Clubs that played', fmt(rsY ? rsY[2] : null), deskDayWay_(rsC), deskSpark_(rsC), 'clubs in at least one game yesterday');
  snap.a24 = H.active24; add('🟢', 'Owners starting games', fmt(H.active24), deskWay_(H.active24, sameS(D7) && D7.a24 != null ? D7.a24 : sameS(D1) ? D1.a24 : null, seasonNew ? 'new season' : 'trend starts building'), '', 'started a game in the last 24 h' + (sameS(D7) && D7.a24 != null ? ' · vs a week ago' : sameS(D1) && D1.a24 != null ? ' · vs yesterday' : ''));
  add('⛰️', 'Hill + Farm games a day', fmt(hd.length > 1 ? hd[hd.length - 2] : null), deskDayWay_(hd), deskSpark_(hd), 'yesterday · ' + fmt(HB.games && HB.games.week ? (HB.games.week.hill || 0) + (HB.games.week.farm || 0) : null) + ' this week');
  add('⚾', 'Lockout League games a day', fmt(lgS.length > 1 ? lgS[lgS.length - 2] : null), deskDayWay_(lgS), deskSpark_(lgS), (LG.reps || 0) + ' reps on ' + (LG.active || 0) + ' teams');
  snap.tc = Tclubs; add('🏆', 'Tournament clubs', fmt(Tclubs), deskWay_(Tclubs, D1.tc, 'trend starts building'), '', Topen.length + ' taking sign-ups · ' + Trun.length + ' running · ' + Tdone7.length + ' finished this week');
  snap.cf = cfN; add('🏈', 'CFB Playoff clubs', fmt(cfN), deskWay_(cfN, D1.cf, 'trend starts building'), '', cfFinal + ' games played · ' + cfOpen + ' open now');
  snap.rd = R.length; add('📧', 'Email readers', fmt(R.length), deskWay_(R.length, D7.rd != null ? D7.rd : D1.rd, 'trend starts building'), '', fresh ? '+' + fresh + ' new today' : 'none new today');
  snap.app7 = appN(7); add('📲', 'SB Alerts app (7 days)', fmt(snap.app7), deskWay_(snap.app7, D7.app7 != null ? D7.app7 : D1.app7, 'trend starts building'), '', pushN + ' with phone alerts on');
  // 🧰 v4.22 (Slip, Dec 19: "can we just keep that number then? Kit users spotted in last month?"): kit owners seen in the last 30 days
  // (owners.json health.kit30, kept across seasons), so a new season doesn't reset it; the season count is the fallback.
  const k30 = H.kit30 != null, kitN = k30 ? H.kit30 : H.kitOwners != null ? H.kitOwners : kit.length; snap.kit30 = k30 ? kitN : null;
  add('🧰', 'Club Kit owners spotted', fmt(kitN), k30 ? deskWay_(kitN, D7.kit30 != null ? D7.kit30 : D1.kit30, 'trend starts building') : deskWay_(null, null, seasonNew ? 'new season' : 'trend starts building'), '', k30 ? 'a floor: seen using kit features in the last 30 days' : 'a floor: owners seen using kit features this season');
  // 📣 v4.42 (Slip, Dec 22: "Add to our ecosystem health check email report"): people who pressed "I could use some SBSN right now"
  let W = null; try { const r = UrlFetchApp.fetch('https://sbsn-live.bamafan425.workers.dev/want', { muteHttpExceptions: true }); W = r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null; } catch (e) { }
  if (!W || !W.ok) W = null;
  const wD = W ? (W.daily || []).map((x) => x[1]) : [], wT = W ? W.today : null, wY = wD.length > 1 ? wD[wD.length - 2] : null;
  add('📣', 'Asking for a live broadcast', fmt(wY == null ? wT : wY), deskDayWay_(wD), deskSpark_(wD), W ? (wY == null ? 'people so far today' : 'people yesterday · ' + wT + ' so far today') : 'couldn\'t read the counter');
  const up = ways.filter((k) => k === 'up').length, down = ways.filter((k) => k === 'down').length, flat = ways.filter((k) => k === 'flat').length;
  let b = '<div style="font-size:20px;font-weight:900;margin:0 0 2px">🩺 SmallBall ecosystem report</div><div style="color:#aab5cd;margin:0 0 6px">' + lgH_(Utilities.formatDate(new Date(), 'America/New_York', 'EEEE, MMM d · h:mm a')) + ' ET · only you get this</div>';
  b += '<div style="background:#15264a;border:1px solid #2a3c66;border-radius:8px;padding:10px 12px;margin:8px 0;font-size:15px"><b style="color:#22c55e">▲ ' + up + ' growing</b> &nbsp; <b style="color:#facc15">► ' + flat + ' steady</b> &nbsp; <b style="color:#f87171">▼ ' + down + ' slipping</b>' +
    (H.score != null ? '<div style="font-size:12px;color:#aab5cd;margin-top:4px">🩺 Health score ' + H.score + ' · ' + lgH_(((H.phases || [])[H.phase || 0] || {}).name || '') + '</div>' : '') +
    (seasonNew ? '<div style="font-size:12px;color:#facc15;margin-top:4px">🗓 ' + lgH_(O.season || 'A new season') + ' started ' + Math.round((now - Date.parse(O.opened_at)) / 3600e3) + ' hours ago, so season counts (active owners, games this season) just restarted. The daily lines below don\'t.</div>' : '') + '</div>';
  b += '<table style="width:100%;border-collapse:collapse;font-size:14px">' + rows.join('') + '</table>' +
    note('▲▼ = the last 3 finished days against the 7 days before them (±' + DESK_UP_ + '% counts as steady), or against the report from a week ago. The bars are the last two weeks, today last.');
  // ===== ⚾ SmallBall =====
  b += h2('⚾ SmallBall') + tiles([[fmt(rsY ? rsY[0] : null), 'games yesterday'], [fmt(rsY ? rsY[1] : null), 'good matches', '#22c55e'], [fmt(rsT ? rsT[0] : 0), 'games today'], [fmt(H.active24), 'owners 24 h', '', sameS(D1) ? deskDelta_(H.active24, D1.a24) : ''], [fmt(H.plTeams) + '/' + fmt(H.plCap), 'ProLeague seats', '', sameS(D1) ? deskDelta_(H.plTeams, D1.pl) : '']]) +
    tiles([[fmt(H.awake), 'clubs awake', '', dd('awake', H.awake)], [fmt(H.fresh7), 'new clubs 7 d', '', dd('f7', H.fresh7)], [fmt(H.woke7), 'woken 7 d', '', dd('w7', H.woke7)], [fmt(H.owners), 'owners this season', '', sameS(D1) ? deskDelta_(H.owners, D1.own) : '']]) +
    note('Games and good matches come from SmallBall Real Stats (every game; a good match is one SmallBall marks as a fair matchup). Owners and clubs come from the Active Owners robot.');
  snap.pl = H.plTeams; snap.own = H.owners;
  // ===== ⛰️ Hold the Hill + 🌱 Farm =====
  const lad = (HB.ladder || []).length, farm = ((HB.farm && HB.farm.ladder) || []).length, wal = (HB.wallet || []).length, ob = (HB.openBets && HB.openBets.total) || 0;
  const endIn = HB.seasonEnd ? Math.round((Date.parse(HB.seasonEnd) - now) / 864e5 * 10) / 10 : null;
  b += h2('⛰️ Hold the Hill') + tiles([[fmt(hd.length > 1 ? hd[hd.length - 2] : null), 'games yesterday'], [fmt(hd.length ? hd[hd.length - 1] : null), 'games today'], [lad, 'on the Hill', '', dd('lad', lad)], [farm, 'on the Farm', '', dd('farm', farm)], [ob, 'open bets', '', dd('ob', ob)]]) +
    note((HB.ace ? '👑 Ace: ' + lgH_(HB.ace.name || '') + ' (' + (HB.ace.defenses || 0) + ' defenses) · ' : '') + (HB.farm && HB.farm.ace ? '🐕 Farm Dog: ' + lgH_(HB.farm.ace.name || '') + ' · ' : '') + wal + ' Club Bucks wallets' + (endIn != null && endIn > 0 ? ' · ' + lgH_(HB.seasonName || 'season') + ' ends in ' + endIn + ' days' : ''));
  // ===== ⚾ Lockout League =====
  const ser = (LG.series || []).filter((s) => s.status === 'open'), liveN = ser.reduce((s, x) => s + (x.days || []).reduce((a, d) => a + ((d.live || []).length), 0), 0);
  b += h2('⚾ Lockout League') + tiles([[LG.reps || 0, 'reps', '', dd('reps', LG.reps || 0)], [LG.active || 0, 'teams with reps', '', dd('teams', LG.active || 0)], [ser.length, 'series open'], [fmt(lgS.length > 1 ? lgS[lgS.length - 2] : null), 'games yesterday'], [fmt(lgS.length ? lgS[lgS.length - 1] : null), 'games today'], [liveN, 'playing now', liveN ? '#22c55e' : '']]) +
    (() => { const S = deskLgStarts_(LG, now), pc = (x) => x[1] ? Math.round(x[0] / x[1] * 100) + '%' : '–'; snap.lgy = S.y[1] ? Math.round(S.y[0] / S.y[1] * 100) : null;
      return tiles([[S.y[0] + '/' + S.y[1], 'started yesterday', '', pc(S.y)], [S.t[0] + '/' + S.t[1], 'started today', '', pc(S.t)], [S.s[0] + '/' + S.s[1], 'this series', '', pc(S.s)]]) +
        note('Games started out of games that could have been: every club on a series roster can start ' + (Number(LG.perDay) || 3) + ' a day (today\'s rosters; only games that count).' + (S.idle.length ? ' 😴 Started none yesterday (' + S.idle.length + '): ' + S.idle.map((x) => lgH_(x.club) + (x.team ? ' (' + lgH_(x.team) + ')' : '')).join(', ') + '.' : '')); })() +
    note((LG.next && LG.next[0] ? 'Next series opens ' + lgH_(odEt_(LG.next[0])) + '. ' : '') + (30 - (LG.active || 0)) + ' MLB teams still have no rep.');
  // ===== 🏆 Tournaments (each one) =====
  b += h2('🏆 SBTC tournaments');
  const tl = Topen.concat(Trun).map((t) => { const was = D1['t:' + t.slug]; snap['t:' + t.slug] = Number(t.clubs) || 0;
    return '<tr><td style="padding:4px;border-bottom:1px solid #2a3c66;color:#f4ebd9">' + lgH_(t.name) + '<div style="font-size:11px;color:#7c89a6">' + (t.status === 'signups' ? '📝 sign-ups close ' + lgH_(odEt_(t.signupClose)) : '▶ ' + lgH_(t.status)) + '</div></td><td style="padding:4px;border-bottom:1px solid #2a3c66;text-align:right;font-weight:800;color:#f4ebd9;white-space:nowrap">' + (t.clubs || 0) + ' clubs</td><td style="padding:4px;border-bottom:1px solid #2a3c66;text-align:right;font-size:12px">' + (was != null ? deskDelta_(Number(t.clubs) || 0, was) + ' since yesterday' : '') + '</td></tr>'; });
  b += tl.length ? '<table style="width:100%;border-collapse:collapse;font-size:14px">' + tl.join('') + '</table>' : note('Nothing taking sign-ups or running right now.');
  Trun.forEach((t) => { const mm = /github\.io\/[^/]+\/(.*)$/.exec(t.url || ''); if (!mm) return; try { b += deskRound_(t, odGet_(mm[1].replace(/\/?$/, '/') + 'bracket.json'), now); } catch (e) { } });   // 🐢 round report
  const lastF = T.filter((t) => t.status === 'done').sort((x, y) => (y.finished || 0) - (x.finished || 0)), f5 = lastF.slice(0, 5), p5 = lastF.slice(5, 10);
  const fAvg = deskAvg_(f5.map((t) => Number(t.clubs) || 0)), pAvg = deskAvg_(p5.map((t) => Number(t.clubs) || 0));
  b += note('Field size: last 5 finished averaged ' + (fAvg != null ? Math.round(fAvg * 10) / 10 : '?') + ' clubs' + (pAvg != null ? ' (the 5 before: ' + Math.round(pAvg * 10) / 10 + ') ' + deskWay_(fAvg, pAvg).html : '') +
    (Tdone7.length ? ' · 🏆 this week: ' + Tdone7.map((t) => lgH_(t.name) + (t.champ ? ' → ' + lgH_(t.champ.n || '') : '')).join('; ') : ''));
  // ===== 🏈 CFB Playoff =====
  if (cfG.length) { const nx = cfG.filter((g) => g.status === 'open' || g.status === 'signups').sort((x, y) => (x.kick || 9e15) - (y.kick || 9e15))[0];
    b += h2('🏈 CFB Playoff') + tiles([[cfN, 'clubs on squads', '', deskDelta_(cfN, D1.cf)], [cfFinal, 'games played'], [cfOpen, 'open now', cfOpen ? '#22c55e' : ''], [cfG.length - cfFinal, 'to go']]) + (nx ? note('Next: ' + lgH_(nx.label || nx.id) + (nx.a && nx.b ? ' · ' + lgH_(nx.a.school || '') + ' vs ' + lgH_(nx.b.school || '') : '')) : ''); }
  // ===== 📣 SBSN requests + what people want from it =====
  if (W) {
    let N = null; try { const r = UrlFetchApp.fetch('https://sbsn-live.bamafan425.workers.dev/want', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ do: 'notes', key: norm_(botProps_().getProperty('BOT_SECRET')) }) }); N = r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null; } catch (e) { }
    const WANT_PICK_ = { mine: 'their own games on air', hill: 'Hill games', tourney: 'tournament games', pro: 'ProLeague games', tonight: 'SmallBall Tonight', dingers: 'Dinger bets', chat: 'chat', sched: 'a set schedule' }, pn = (k) => WANT_PICK_[k] || lgH_(k);
    const H3 = []; (W.heat || []).forEach((r, w) => { for (let i = 0; i < 24; i += 3) { const n = r[i] + r[i + 1] + r[i + 2]; if (n) H3.push([n, w, i]); } });
    const hr = (h) => (h % 12 || 12) + (h % 24 < 12 ? ' AM' : ' PM'), top = H3.sort((x, y) => y[0] - x[0]).slice(0, 3).map((x) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][x[1]] + ' ' + hr(x[2]) + ' to ' + hr(x[2] + 3) + ' (' + x[0] + ')');
    b += h2('📣 Asking for a live SBSN broadcast') + tiles([[W.now, 'right now', W.now ? '#22c55e' : ''], [W.today, 'people today'], [W.people, 'people, 8 weeks'], [W.asks, 'asks, 8 weeks']]) +
      note((top.length ? 'Busiest times (ET): ' + top.join(', ') + '. ' : 'Nobody has asked yet. ') + '<a href="https://smallball.club/sbsn/want/" style="color:#7db4ff">See the chart</a>. Asks only count while Twitch is off.');
    if (!N || !N.ok) b += note('Couldn\'t open what people wrote.');
    else if (N.total) { const P = Object.keys(N.picks || {}).sort((x, y) => N.picks[y] - N.picks[x]), nw = (N.notes || []).filter((x) => x.t > day);
      b += note('What people want (' + N.total + (N.total === 1 ? ' answer' : ' answers') + '): ' + (P.map((k) => pn(k) + ' ' + N.picks[k]).join(', ') || 'only written answers') + '.') +
        nw.map((x) => '<div style="font-size:13px;color:#f4ebd9;border-left:3px solid #9146ff;padding:2px 8px;margin:6px 0">' + (x.x ? lgH_(x.x) : x.p.map(pn).join(', ')) + '<div style="font-size:11px;color:#7c89a6">' + lgH_(x.n || 'No name') + ' · ' + lgH_(odEt_(x.t)) + '</div></div>').join(''); }
  }
  // ===== 📧 📲 🧰 reach =====
  b += h2('📧 Email readers') + tiles([[R.length, 'addresses', '', dd('rd', R.length)], [fresh ? '+' + fresh : '0', 'new today', fresh ? '#22c55e' : ''], [cnt((r) => lc_(r.RU) === 'yes'), '☀ Round-Up', '', dd('ru', cnt((r) => lc_(r.RU) === 'yes'))], [cnt((r) => lc_(r.Deck) === 'yes'), '⚾ On Deck', '', dd('deck', cnt((r) => lc_(r.Deck) === 'yes'))], [cnt((r) => lc_(r.Chal) === 'yes'), '⚔ Challenged', '', dd('chal', cnt((r) => lc_(r.Chal) === 'yes'))]]) +
    note(on.length + ' with emails on · full list on the Email Readers tab');
  try { const mc = mailCount_(true); if (mc) { const top = Object.keys(mc.k || {}).sort((a, c) => mc.k[c] - mc.k[a]).slice(0, 4).map((k) => lgH_(k.replace(/^SmallBall\.club /, '')) + ' ' + mc.k[k]).join(' · ');   // 📊 v4.17
    snap.mail = mc.n; b += '<div style="font-size:12px;color:' + (mc.n >= hlStop_() ? '#f87171' : '#aab5cd') + ';margin-top:4px">📊 ' + mc.n + ' emails sent this month (Cloudflare includes 3,000)' + (D1.mail != null && mc.n >= D1.mail ? ', ' + (mc.n - D1.mail) + ' since yesterday' : '') + (top ? ': ' + top : '') + (mc.n >= hlStop_() ? ' · ⛰️ separate Hill Round-Ups paused' : '') + '</div>'; } } catch (e) { }
  let pushBad = null;   // 📲 v4.41: phone alerts refused in the last 24 hours, from the Log tab (null = couldn't read it)
  try {
    const sh = sheet_(SHEETS.LOG, ['Time', 'Actor', 'Action', 'Details']), n = sh.getLastRow(), from = Math.max(2, n - 1500);
    pushBad = (n >= 2 ? sh.getRange(from, 1, n - from + 1, 3).getValues() : []).filter((r) => (r[0] instanceof Date ? r[0].getTime() : Date.parse(r[0])) > day && norm_(r[2]).replace(/^\[[^\]]*\]\s*/, '') === PUSH_BAD_).length;
  } catch (e) { }
  b += h2('📲 SB Alerts app') + tiles([[pushN, 'phone alerts on', '#22c55e', dd('push', pushN)], [pushBad == null ? '?' : pushBad, 'failed 24 h', pushBad ? '#f87171' : ''], [appN(1), 'app today'], [snap.app7, 'app 7 days', '', deskDelta_(snap.app7, D1.app7)], [widN(1), 'widget today'], [widN(7), 'widget 7 days', '', dd('wid7', widN(7))]]) +
    note('Counted since Dec 16, 2026: an address counts once a day when it opens the app or its widget refreshes. Phone alerts on = addresses sending at least one kind of alert to a phone. Failed = phone alerts a push service refused; the reason is in the bug report below.');
  b += h2('🧰 Club Kit') + tiles([[kitN, k30 ? 'spotted 30 days' : 'kit owners spotted', '', k30 ? deskDelta_(kitN, D1.kit30) : ''], [H.kitOwners != null ? H.kitOwners : kit.length, 'played this season'], [H.owners ? Math.round((H.kitOwners || 0) / H.owners * 100) + '%' : '?', 'of active owners']]) +
    note('Kit owners spotted = owners seen using kit features (logos, clans, clips, the Hill), so it\'s a floor. Store installs: Chrome Web Store and Firefox dashboards.');
  // 🐞 bug report
  const bugs = [];
  try {
    const sh = sheet_(SHEETS.LOG, ['Time', 'Actor', 'Action', 'Details']), n = sh.getLastRow(), from = Math.max(2, n - 1500);
    const rows = n >= 2 ? sh.getRange(from, 1, n - from + 1, 4).getValues() : [], by = {};
    rows.forEach((r) => { const t = r[0] instanceof Date ? r[0].getTime() : Date.parse(r[0]); if (!(t > day)) return; const a = norm_(r[2]);
      if (!/ERROR|failed|sent by Google instead|Email skipped|SmallBall error/i.test(a)) return; const k = a.replace(/^\[[^\]]*\]\s*/, ''); (by[k] = by[k] || { n: 0, d: '' }).n++; by[k].d = norm_(r[3]).slice(0, 160); });
    Object.keys(by).sort((x, y) => by[y].n - by[x].n).slice(0, 8).forEach((k) => bugs.push('🧾 <b>' + lgH_(k) + '</b> ×' + by[k].n + '<br><span style="color:#aab5cd;font-size:12px">' + lgH_(by[k].d) + '</span>'));
  } catch (e) { bugs.push('🧾 Couldn\'t read the Log tab: ' + lgH_(String(e.message || e))); }
  try {
    // v3.60: only robots whose latest finished run failed (a later success means it fixed itself, e.g. GitHub's own "try again later" deploys)
    const r = UrlFetchApp.fetch('https://api.github.com/repos/slipnsliders/smallball-tools/actions/runs?per_page=100', { muteHttpExceptions: true, headers: { Accept: 'application/vnd.github+json' } });
    if (r.getResponseCode() === 200) { const by = {}, last = {}; (JSON.parse(r.getContentText()).workflow_runs || []).filter((x) => x.status === 'completed' && x.conclusion !== 'cancelled' && x.conclusion !== 'skipped').forEach((x) => { if (!last[x.name]) last[x.name] = x.conclusion; });
      (JSON.parse(r.getContentText()).workflow_runs || []).filter((x) => x.conclusion === 'failure' && Date.parse(x.created_at) > day && last[x.name] === 'failure').forEach((x) => { (by[x.name] = by[x.name] || { n: 0, u: x.html_url }).n++; });
      Object.keys(by).forEach((k) => bugs.push('🤖 <b>' + lgH_(k) + '</b> failed ×' + by[k].n + ' · <a href="' + by[k].u + '" style="color:#f2b705">latest</a>')); }
  } catch (e) { }
  [['owners/owners.json', 'updated_at', 'Active Owners robot', 2], ['players/leaders.json', 'updated_at', 'Player leaders robot', 2], ['hill/board.json', 'updated', 'HtH Leaderboard', 12]].forEach(([p, k, nm, hrs]) => {
    const d = p === 'owners/owners.json' ? O : odGet_(p), t = d ? (typeof d[k] === 'number' ? d[k] : Date.parse(d[k] || '')) : 0;
    if (!t) bugs.push('📉 <b>' + nm + '</b>: couldn\'t read ' + p); else if (now - t > hrs * 3600e3) bugs.push('📉 <b>' + nm + '</b> hasn\'t updated in ' + Math.round((now - t) / 3600e3) + ' hours');
  });
  const bad = Number(sp.getProperty('SB_BAD') || 0); if (bad && now - bad < 2 * 864e5) bugs.push('🔑 <b>SmallBall login</b> expired ' + lgH_(odEt_(bad)) + ' (🔑 in the menu to reconnect)');
  if (!mailViaBot_()) bugs.push('📧 Emails are going out through Google, not alerts@smallball.club (📧 switch in the menu)');
  if (MailApp.getRemainingDailyQuota() < 30) bugs.push('📧 Google email quota is low: ' + MailApp.getRemainingDailyQuota() + ' left today');
  b += h2('🐞 Bug report') + (bugs.length ? '<div style="font-size:14px;line-height:1.45">' + bugs.join('<div style="border-top:1px solid #2a3c66;margin:6px 0"></div>') + '</div>' : '<p style="margin:0;color:#22c55e;font-weight:700">✅ All clear: no errors, failed robots or stale data in the last 24 hours.</p>');
  b += '<p style="margin:14px 0 0;font-size:12px;color:#aab5cd">Bug list: this Sheet only; Hold the Hill\'s own errors live in its Sheet. Every report saves its numbers on the 🩺 Desk History tab for the ▲▼ trends. Send times: script properties DESK_HOUR and DESK_HOUR2 (ET, 6 AM and 6 PM; DESK_HOUR2 = off for mornings only); all off: DESK_OFF = yes.</p>';
  return { html: mailWrap_({ head: '🩺 SmallBall.club ecosystem report', bar: '#334155' }, b, ''), bugs: bugs.length, readers: R.length, snap: snap, up: up, down: down, flat: flat };
}
// 🩺 v4.21: the subject says which way things are going at a glance.
function deskSubj_(d, tag) { return '🩺 Ecosystem' + (tag ? ' (' + tag + ')' : '') + ': ▲' + d.up + ' ►' + d.flat + ' ▼' + d.down + ' · ' + (d.bugs ? d.bugs + ' bug' + (d.bugs === 1 ? '' : 's') + ' to look at' : 'no bugs'); }
function deskTick_() {
  const sp = PropertiesService['getScriptProperties'](); if (lc_(sp.getProperty('DESK_OFF')) === 'yes') return;
  // 🩺 v4.21: one right after this deploy (the first ecosystem report; it also starts the 🩺 Desk History tab).
  if (!sp.getProperty('DESK_NOW_421')) { sp.setProperty('DESK_NOW_421', '1'); const d = deskReport_('now'); deskSave_('now', d.snap); lgSendMail_(deskTo_(), deskSubj_(d, 'first one'), d.html, '', 'SmallBall.club desk'); return; }
  // 🗂 v3.94 (Slip, Dec 16: "Send me one now! Twice a day is fine as well."): twice a day,
  // DESK_HOUR (ET, default 6 AM) and DESK_HOUR2 (default 6 PM; 'off' = mornings only).
  const today = odDay_(), hr = Number(Utilities.formatDate(new Date(), 'America/New_York', 'H')), at = Number(sp.getProperty('DESK_HOUR') || 6), h2 = sp.getProperty('DESK_HOUR2'), at2 = lc_(h2) === 'off' ? 99 : Number(h2 || 18);
  const slot = hr >= at2 ? 'pm' : hr >= at ? 'am' : '', was = sp.getProperty('DESK_DAY') || '';
  if (!slot || was === today + ':' + slot || (slot === 'am' && was === today)) return;
  sp.setProperty('DESK_DAY', today + ':' + slot);   // first, so a failure can't send it twice
  const d = deskReport_(slot); deskSave_(slot, d.snap);
  lgSendMail_(deskTo_(), deskSubj_(d, slot === 'pm' ? 'evening' : 'morning'), d.html, '', 'SmallBall.club desk');
}
function adminDeskNow() { withUi_(() => { const d = deskReport_('now'), to = deskTo_(); deskSave_('now', d.snap); lgSendMail_(to, deskSubj_(d, 'now'), d.html, '', 'SmallBall.club desk'); return '🩺 Sent to ' + to + '.'; }); }
// ===================== 🔋 TP alerts (v3.61) =====================
// Slip, Dec 14: "TP threshold alerts ... for both push and email notifications for selected (or all) teams". Each address picks a
// threshold (TPAt, % of the club's team TP; 0 = off, blank = 60% from v3.64) and which clubs (per-club t, all to start). Every 30 minutes the ticked clubs'
// SmallBall profiles are read (team_tp / team_tp_max, with the script's SmallBall login), and a club that has reached the
// threshold sends one alert (📧 and/or 📲, letter t). TPSent ({ club: 1 }) holds it until the club drops 10 points under, so
// training it and filling up again alerts again. A club whose TP SmallBall doesn't show is skipped (tpSeen_ tells the page).
const TP_EVERY_MS_ = 30 * 60000, TP_MAX_CLUBS_ = 80;
// v3.64 (Slip, Dec 14: "Add default TP threshold at 50-60% (when bench is full)"): a blank TPAt means the default, 60%;
// only a saved 0 turns TP alerts off.
const TP_DEFAULT_ = 0;   // v4.29: 🔋 TP filling alerts start off (Slip, Dec 19: "Default to off"); a saved level still works
function tpAt_(r) { const v = norm_(r.TPAt); if (v === '') return TP_DEFAULT_; const n = Number(v); return n > 0 ? Math.min(100, n) : 0; }
function tpRead_(ids) {
  const ck = sbCookie_(), out = {};
  for (let i = 0; i < ids.length; i += 20) {
    const part = ids.slice(i, i + 20);
    try {
      UrlFetchApp.fetchAll(part.map((id) => ({ url: 'https://play.smallball.com/teams/' + id + '/profile', muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } })))
        .forEach((q, j) => { try { if (q.getResponseCode() !== 200) return; const d = JSON.parse(q.getContentText()); const tp = Number(d.team_tp), mx = Number(d.team_tp_max) || 1200;
          if (d.team_tp == null || isNaN(tp)) { out[part[j]] = { none: 1 }; return; } out[part[j]] = { tp: Math.round(tp), max: mx, pct: Math.max(0, Math.min(100, Math.round(100 * tp / mx))), name: norm_(d.name) }; } catch (e) { } });
    } catch (e) { }
  }
  try { const C = CacheService.getScriptCache(), o = {}; Object.keys(out).forEach((id) => { o['tps:' + id] = out[id].none ? 'none' : String(out[id].pct); }); C.putAll(o, 6 * 3600); } catch (e) { }
  return out;
}
// What the page shows beside each club: its last TP % read, 'none' (SmallBall doesn't show it), or nothing yet.
function tpSeen_(ids) { try { const g = CacheService.getScriptCache().getAll(ids.map((id) => 'tps:' + id)), o = {}; ids.forEach((id) => { const v = g['tps:' + id]; if (v != null) o[id] = v === 'none' ? 'none' : Number(v); }); return o; } catch (e) { return {}; } }
function tpTick_(force) {
  const sc = CacheService.getScriptCache(); if (!force && sc.get('tptick')) return; sc.put('tptick', '1', TP_EVERY_MS_ / 1000);
  const t = alTab_(), want = t.rows.filter((r) => norm_(r.On) !== 'no' && tpAt_(r) > 0 && lgMailOk_(lc_(r.Email)));
  if (!want.length) return;
  const clubsOf = (r) => { const P = odPrefs_(r); return alClubs_(r.Clubs).filter((id) => odClubOn_(P, id, 't')); };
  const ids = []; want.forEach((r) => clubsOf(r).forEach((id) => { if (ids.indexOf(id) < 0) ids.push(id); }));
  const T = tpRead_(ids.slice(0, TP_MAX_CLUBS_)), col = t.head.indexOf('TPSent') + 1; let n = 0;
  want.forEach((r) => {
    const email = lc_(r.Email), at = tpAt_(r); let S = {}; try { S = JSON.parse(norm_(r.TPSent) || '{}') || {}; } catch (e) { S = {}; }
    const hit = [], before = JSON.stringify(S);
    clubsOf(r).forEach((id) => { const x = T[id]; if (!x || x.none) return;
      if (x.pct >= at && !S[id]) { hit.push(Object.assign({ id: id }, x)); S[id] = 1; } else if (S[id] && x.pct < at - 10) delete S[id]; });
    if (JSON.stringify(S) !== before) try { t.sh.getRange(r._row, col).setNumberFormat('@').setValue(JSON.stringify(S)); } catch (e) { }
    if (!hit.length) return;
    const w = alWay_(r, 't'), nm = (x) => (x.name || 'Club') + ' · ' + x.id, top = hit[0];
    const title = '🔋 ' + (hit.length === 1 ? nm(top) + ' is at ' + top.pct + '% TP' : hit.length + ' clubs are ready to train');
    const body = hit.map((x) => nm(x) + ': ' + x.tp + ' of ' + x.max + ' TP (' + x.pct + '%)').join('\n') + '\nTime to train!';
    pushTo_(email, 't', w.p, { title: title, body: body, url: 'https://play.smallball.com/training?team=' + encodeURIComponent(top.id), tag: 'tp' + top.id });
    const hitE = hit.filter((x) => alEm_(r, x.id));   // 📧 v3.77
    if (w.e && hitE.length) try {
      const rows = hitE.map((x) => '<tr><td style="padding:9px 0;border-top:1px solid #2a3c66"><b>' + lgH_(nm(x)) + '</b><br><span style="color:#aab5cd;font-size:13px">' + x.tp + ' of ' + x.max + ' TP</span>' +
        '<div style="background:#15264a;border-radius:6px;height:8px;margin-top:5px"><div style="background:#16a34a;height:8px;border-radius:6px;width:' + x.pct + '%"></div></div></td>' +
        '<td style="padding:9px 0 9px 10px;border-top:1px solid #2a3c66;text-align:right;white-space:nowrap"><b style="font-size:18px">' + x.pct + '%</b><br><a href="https://play.smallball.com/training?team=' + encodeURIComponent(x.id) + '" style="color:#f2b705;font-size:13px">🏋️ Train</a></td></tr>').join('');
      if (lgSendMail_(email, title, mailWrap_(TP_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 4px">Time to train</div><p style="margin:0 0 8px;color:#aab5cd">Your team TP reached your ' + at + '% alert.</p><table style="width:100%;border-collapse:collapse;color:#f4ebd9">' + rows + '</table>', email), body, TP_MAIL_.from, { unsub: TP_MAIL_.link(email) + '&unsub=1' })) n++;
    } catch (e) { log_('system', 'TP email failed', String(e && e.message || e).slice(0, 200)); }
  });
  if (n) log_('system', 'TP alerts', n + ' emailed');
}
const TP_MAIL_ = { from: 'SmallBall.club TP alerts', head: '🔋 TP alerts', bar: '#16a34a', page: 'Your alert settings', link: (e) => AL_MAIL_.link(e) };
// Menu: check TP now (skips the 30-minute wait) and say what SmallBall showed.
function adminTpNow() {
  withUi_(() => {
    tpTick_(true);
    const ids = []; alTab_().rows.filter((r) => tpAt_(r) > 0).forEach((r) => alClubs_(r.Clubs).forEach((id) => { if (ids.indexOf(id) < 0) ids.push(id); }));
    if (!ids.length) return '🔋 Nobody has TP alerts on yet.';
    const S = tpSeen_(ids), none = ids.filter((id) => S[id] === 'none'), read = ids.filter((id) => typeof S[id] === 'number');
    return '🔋 Checked ' + ids.length + ' clubs. TP read for ' + read.length + (none.length ? '. SmallBall didn\'t show TP for ' + none.join(', ') + ' (the script\'s SmallBall login may only see its own clubs\' TP).' : '.');
  });
}

// ===================== ⛰️ Hill Round-Up (v4.17) =====================
// Slip, Dec 19: Hill alerts by email "using similar system to everything else", then: "Lets just make it a morning and mid day hill
// round up and fold it into other round ups if they opt in". So no email per moment: twice a day, per address with ⛰️ Hill on
// (Email Alerts col Hill = 'yes', opt-in; per-club pref h), a short Hill section: your spot and record, open charges (charged / your
// charge, deadline, ▶ Play), who you can charge, the mound open to you, the Bell, wagers to you, results since the last edition.
// - Morning: at the address's Round-Up hour (default 5 AM ET). If the ☀ Round-Up email is on, the section rides inside it.
// - Midday: at the address's On Deck hour (default 12 PM ET). If ⚾ On Deck email is on, the section rides inside it (On Deck then goes
//   out even with nothing due, when the Hill has news). Otherwise a standalone ⛰️ Hill Round-Up, only when something's going on.
// Read from the public Hill board (docs/hill/board.json), so the Hill script doesn't change. HillSent = 'yyyy-MM-dd:am' or ':pm'.
// 📊 Budget (Slip: "so it doesn't build up past 3000 emails a month"): at most 2 Hill emails a day per address, and standalone Hill
// emails stop for the rest of the month once the bot has sent HILL_MAIL_STOP (script property, default 2700) emails this month.
// The phone gets the same round-up as a push when ⛰️ is ticked for 📲 (letter h).
const HL_MAIL_ = { from: 'SmallBall.club Hill Round-Up', head: '⛰️ Hill Round-Up', bar: '#7c2d12', page: 'Your email settings', link: (e) => AL_MAIL_.link(e) };
const HL_STOP_DEFAULT_ = 2700;
// 📊 This month's emails sent through the bot (alerts@smallball.club), from its counter. Cached 10 minutes. → { month, n, k, d } or null.
function mailCount_(fresh) {
  const sc = CacheService.getScriptCache(); if (!fresh) { const hit = sc.get('mailn'); if (hit) try { return JSON.parse(hit); } catch (e) { } }
  try { const secret = norm_(botProps_().getProperty('BOT_SECRET')); if (!secret) return null;
    const r = UrlFetchApp.fetch(mailWorker_() + '/mail?key=' + encodeURIComponent(secret), { muteHttpExceptions: true });
    const j = JSON.parse(r.getContentText() || '{}'); if (!j.count) return null;
    try { sc.put('mailn', JSON.stringify(j.count), 600); } catch (e) { } return j.count; } catch (e) { return null; }
}
function hlStop_() { const v = Number(PropertiesService['getScriptProperties']().getProperty('HILL_MAIL_STOP')); return v > 0 ? v : HL_STOP_DEFAULT_; }
// Is there budget left this month for a standalone Hill email? (No count yet = yes.)
function hlBudget_() { const c = mailCount_(); return !c || (Number(c.n) || 0) < hlStop_(); }
const hlOn_ = (r) => !!r && lc_(r.Hill) === 'yes' && norm_(r.On) !== 'no';
const hlClubs_ = (r) => { const P = odPrefs_(r); return alClubs_(r.Clubs).filter((id) => odClubOn_(P, id, 'h')); };
// What's going on for these clubs on the Hill and the Farm. since = ms (results after it count as new).
function hlData_(H, clubs, since) {
  const mine = {}; clubs.forEach((c) => { mine[String(c)] = 1; });
  const D = { clubs: [], charges: [], results: [], wagers: [], notes: [], news: 0 };
  if (!H || !H.ladder) return D;
  const et = (ms) => ms ? odEt_(ms) : '';
  [H, H.farm ? Object.assign({ isFarm: true }, H.farm) : null].forEach((V) => {
    if (!V || !V.ladder) return;
    const lbl = V.isFarm ? '🌱 Farm Hill' : '⛰️ Hold the Hill', all = (V.ace ? [Object.assign({}, V.ace, { rank: 0 })] : []).concat(V.ladder);
    const me = all.filter((p) => mine[String(p.clubId)]); if (!me.length) return;
    const names = {}; me.forEach((p) => { names[p.name] = 1; });
    const reach = Number(V.reach || H.reach) || 3, open = Number(V.moundOpenTo) || 1;
    me.forEach((p) => {
      const c = { lbl: lbl, n: p.club || '', id: String(p.clubId), rank: p.rank, w: p.w || 0, l: p.l || 0, ace: !p.rank };
      if (c.ace) c.line = '♠️ The Ace' + (p.defenses ? ' · ' + p.defenses + ' straight defenses' : '');
      else {
        const top = Math.max(1, p.rank - reach), can = all.filter((q) => q.rank && q.rank >= top && q.rank < p.rank);
        c.line = '#' + p.rank + (can.length ? ' · can charge #' + top + (p.rank - 1 > top ? '–#' + (p.rank - 1) : '') : '') + (p.rank <= open && V.ace ? ' · 👑 can charge the Ace' : '');
        if (p.rank <= open && open > 1 && V.ace) { c.title = 1; D.notes.push('👑 ' + lbl + ': the mound is open to #1–#' + open + ', so your ' + (p.club || p.clubId) + ' can charge the Ace (' + V.ace.name + ').'); D.news++; }
      }
      D.clubs.push(c);
    });
    (V.charges || []).forEach((x) => {
      const iCh = !!mine[String(x.chId || '')], iDf = !!mine[String(x.dfId || '')]; if (!iCh && !iDf) return;
      if (/reported|review|void|done|settled/i.test(x.status || '')) return;
      const by = Date.parse(x.deadline) || 0; if (by && by < Date.now()) return;
      D.charges.push({ lbl: lbl, iCh: iCh, title: /title/i.test(x.type || ''), ch: x.ch, df: x.df, by: by, game: x.game || '',
        play: iCh && x.dfId && !x.game ? odPlay_(x.chId, x.dfId) : '', watch: x.game ? watchUrl_(x.game) : '' });
      D.news++;
    });
    (V.matches || []).forEach((m) => {
      if (!(names[m.w] || names[m.l])) return; const at = Date.parse(m.date) || 0; if (at <= since) return;
      D.results.push({ lbl: lbl, won: !!names[m.w], w: m.w, l: m.l, s: (m.wr != null ? m.wr + '–' + m.lr : ''), out: m.outcome || '', at: at, game: m.game || '' });
      D.news++;
    });
    if (!V.isFarm) {
      const B = V.bell || {};
      if (B.open && B.until) { D.notes.push('🔔 The Bell is ringing until ' + et(Date.parse(B.until)) + ': anyone on the climb can charge the Ace (win by ' + (B.margin || 3) + '+).'); D.news++; }
      else if (B.next && Date.parse(B.next) > Date.now() && Date.parse(B.next) - Date.now() < 14 * 36e5) { D.notes.push('🔔 The Bell rings at ' + et(Date.parse(B.next)) + '.'); D.news++; }
      ((V.wagers && V.wagers.open) || []).forEach((w) => { if (names[w.t]) { D.wagers.push({ m: w.m, terms: String(w.terms || '').replace(/<[^>]+>/g, '') }); D.news++; } });
    }
  });
  D.results.sort((a, b) => b.at - a.at); D.charges.sort((a, b) => (a.by || 9e15) - (b.by || 9e15));
  if (H.twist && H.twist.name) D.notes.push('🎄 Today\'s twist: ' + H.twist.name + (H.twist.what ? '. ' + String(H.twist.what).replace(/<[^>]+>/g, '') : ''));
  return D;
}
// The section, in either look: P = { ink, mute, line, acc, red, font } (Round-Up paper or the dark SmallBall.club emails).
function hlHtml_(D, P) {
  const esc = lgH_, td = 'padding:7px 0;border-top:1px ' + (P.dot ? 'dotted ' : 'solid ') + P.line + ';vertical-align:middle;font:14px/1.35 ' + P.font + ';color:' + P.ink;
  const sm = (t) => '<span style="font:13px Arial,sans-serif;color:' + P.mute + '">' + t + '</span>';
  const btn = (u, t) => '<a href="' + u + '" style="background:' + P.red + ';color:#fff;text-decoration:none;font:bold 13px Arial,sans-serif;padding:6px 12px;border-radius:999px;white-space:nowrap;display:inline-block">' + t + '</a>';
  const link = (u, t) => '<a href="' + u + '" style="color:' + P.acc + ';font:13px Arial,sans-serif">' + t + '</a>';
  const row = (l, r) => '<tr><td style="' + td + '">' + l + '</td><td style="' + td + ';text-align:right;padding-left:8px">' + (r || '') + '</td></tr>';
  const tbl = (rows) => '<table style="width:100%;border-collapse:collapse">' + rows + '</table>';
  let b = '';
  if (D.charges.length) b += '<div style="margin:4px 0 2px;font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + P.acc + '">Open charges</div>' + tbl(D.charges.map((c) => row('<b>' + (c.iCh ? '🥊 Your charge' : c.title ? '👑 Title shot: you were charged' : '🛡️ You were charged') + '</b> · ' + esc(c.lbl) + '<br>' +
    sm(esc(c.ch) + ' charging ' + esc(c.df) + (c.game ? ' · game found' : c.by ? ' · ' + (c.iCh ? 'start it by ' : 'they start it by ') + '<b>' + esc(odEt_(c.by)) + '</b>' : '')),
    c.play ? btn(c.play, '▶ Play') : c.watch ? link(c.watch, '📺 Watch') : '')).join(''));
  if (D.wagers.length) b += tbl(D.wagers.map((w) => row('<b>🤝 ' + esc(w.m) + ' offered you a wager</b><br>' + sm(esc(w.terms) + ' · answer it on the Master Form'), link(OD_SITE_ + 'hill/', 'Hill')) ).join(''));
  const lab = (t) => '<div style="margin:10px 0 2px;font:bold 11px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:' + P.acc + '">' + t + '</div>';
  if (D.notes.length) b += '<div style="margin:8px 0;font:13px/1.45 Arial,sans-serif;color:' + P.ink + '">' + D.notes.map(esc).join('<br>') + '</div>';
  b += lab('Your spots') + tbl(D.clubs.map((c) => row('<b>' + esc(c.n || c.id) + '</b> ' + sm('· ' + esc(c.lbl)) + '<br>' + sm(esc(c.line) + ' · ' + c.w + '–' + c.l), '')).join(''));
  if (!D.clubs.length) b += '<p style="margin:6px 0;font:13px Arial,sans-serif;color:' + P.mute + '">None of these clubs is on the Hill or the Farm right now.</p>';
  if (D.results.length) b += lab('Latest results') + tbl(D.results.slice(0, 6).map((x) => row((x.won ? '✅ ' : '❌ ') + '<b>' + esc(x.w) + ' over ' + esc(x.l) + (x.s ? ' ' + esc(x.s) : '') + '</b> · ' + esc(x.lbl) + (x.out ? '<br>' + sm(esc(x.out)) : ''), x.game ? link(watchUrl_(x.game), 'Replay') : '')).join(''));
  return b + '<div style="margin:8px 0 0">' + link(OD_SITE_ + 'hill/', 'Open the Hill board') + ' · ' + link(AL_SITE_, 'Charge from SB Alerts') + '</div>';
}
const HL_PAPER_ = { ink: RU_INK_, mute: RU_MUTE_, line: '#b9ad94', acc: RU_RED_, red: RU_RED_, font: RU_SERIF_, dot: 1 };
const HL_DARK_ = { ink: '#f4ebd9', mute: '#aab5cd', line: '#2a3c66', acc: '#f2b705', red: '#c8102e', font: 'Arial,Helvetica,sans-serif' };
const hlHead_ = (pm, D) => (pm ? 'Midday' : 'Morning') + ' on the Hill' + (D.charges.length ? ' · ' + D.charges.length + ' open charge' + (D.charges.length === 1 ? '' : 's') : '');
// The two sent markers for today: { am, pm }.
const hlSent_ = (r) => { const s = norm_(r && r.HillSent), d = odDay_(); return { am: s.indexOf(d + ':am') >= 0 || s.indexOf(d + ':pm') >= 0, pm: s.indexOf(d + ':pm') >= 0 }; };
function hlMark_(t, r, pm) { try { const d = odDay_(), v = d + (pm ? ':pm' : ':am'); r.HillSent = v; t.sh.getRange(r._row, t.head.indexOf('HillSent') + 1).setNumberFormat('@').setValue(v); } catch (e) { } }
// Since when results count as new: the morning edition looks back 18 hours, the midday one to this morning's 5 AM ET.
const hlSince_ = (pm) => pm ? Date.now() - 7 * 36e5 : Date.now() - 18 * 36e5;
// For the ☀ Round-Up / ⚾ On Deck: the Hill section to fold in for this row (or ''), and marks it sent.
function hlFold_(t, r, X, pm) {
  if (!hlOn_(r)) return null; const s = hlSent_(r); if (pm ? s.pm : s.am) return null;
  const clubs = hlClubs_(r).filter((id) => alEm_(r, id)); if (!clubs.length) return null;
  const D = hlData_(X.H, clubs, hlSince_(pm)); if (pm && !D.news) return null;
  hlMark_(t, r, pm); return D;
}
// Folding happens only when that email will really go out by email: ☀ Round-Up on and emailed, ⚾ On Deck on and emailed.
const hlRuFolds_ = (r) => lc_(r.RU) === 'yes' && alWay_(r, 'r').e;
const hlOdFolds_ = (r) => lc_(r.Deck) === 'yes' && alWay_(r, 'd').e;
const hlAmHour_ = (r) => norm_(r.RUHour) !== '' && !isNaN(Number(r.RUHour)) ? Number(r.RUHour) : RU_HOUR_;
const hlPmHour_ = (r) => norm_(r.DeckHour) !== '' && !isNaN(Number(r.DeckHour)) ? Number(r.DeckHour) : OD_HOUR_;
function hlMail_(email, D, pm) {
  return mailWrap_(HL_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 2px">' + lgH_(hlHead_(pm, D)) + '</div>' +
    '<div style="color:#aab5cd;margin:0 0 6px">' + lgH_(Utilities.formatDate(new Date(), 'America/New_York', 'EEEE, MMM d')) + ' · times are Eastern</div>' + hlHtml_(D, HL_DARK_), email);
}
// The standalone editions (and the phone push), every 10 minutes. Runs after the Round-Up and On Deck, which fold theirs in first.
function hlTick_(force) {
  const sc = CacheService.getScriptCache(); if (!force && sc.get('hltick')) return; sc.put('hltick', '1', 600);
  const hr = Number(Utilities.formatDate(new Date(), 'America/New_York', 'H')), t = alTab_();
  const todo = t.rows.filter((r) => hlOn_(r) && lgMailOk_(lc_(r.Email))).map((r) => { const s = hlSent_(r);
    const pm = !s.pm && hr >= hlPmHour_(r) && hr < 22, am = !s.am && !pm && hr >= hlAmHour_(r) && hr < hlPmHour_(r);
    if (!(am || pm)) return null;
    // ☀ / ⚾ still to go out today by email: that one carries the Hill section (and sends its own phone alert), so leave it to them
    const today = odDay_(); if (pm ? hlOdFolds_(r) && sentDay_(r.DeckSent) !== today : hlRuFolds_(r) && sentDay_(r.RUSent) !== today) return null;
    return { r: r, pm: pm }; }).filter(Boolean);
  if (!todo.length) return;
  const X = odData_(); let sent = 0, held = 0, budget = null;
  todo.forEach(({ r, pm }) => {
    const email = lc_(r.Email), clubs = hlClubs_(r); hlMark_(t, r, pm);
    if (!clubs.length) return;
    const D = hlData_(X.H, clubs, hlSince_(pm)); if (pm && !D.news) return;
    const w = alWay_(r, 'h');
    if (w.p) pushTo_(email, 'h', true, { title: '⛰️ ' + hlHead_(pm, D), body: (D.charges.map((c) => (c.iCh ? '🥊 Your charge: ' : '🛡️ Charged: ') + c.ch + ' vs ' + c.df).concat(D.results.slice(0, 2).map((x) => (x.won ? '✅ ' : '❌ ') + x.w + ' over ' + x.l + (x.s ? ' ' + x.s : ''))).concat(D.notes.slice(0, 1)).join('\n') || D.clubs.map((c) => (c.n || c.id) + ': ' + c.line).join('\n')).slice(0, 300),
      url: 'https://smallball.club/alerts/?app=1', tag: 'hl' + odDay_() + (pm ? 'pm' : 'am') });
    if (!w.e) return;
    const ec = clubs.filter((id) => alEm_(r, id)); if (!ec.length) return;
    if (budget == null) budget = hlBudget_();
    if (!budget) { held++; return; }
    const DE = ec.length < clubs.length ? hlData_(X.H, ec, hlSince_(pm)) : D; if (pm && !DE.news) return;
    try { if (lgSendMail_(email, '⛰️ ' + hlHead_(pm, DE), hlMail_(email, DE, pm), '', HL_MAIL_.from, { unsub: HL_MAIL_.link(email) + '&unsub=1' })) sent++; }
    catch (e) { log_('system', 'Hill Round-Up email failed', String(e && e.message || e).slice(0, 200)); }
  });
  if (sent || held) log_('system', 'Hill Round-Up', sent + ' sent' + (held ? ', ' + held + ' held back (monthly email budget reached: ' + hlStop_() + ')' : ''));
}
// Menu: send me a Hill Round-Up now, for the clubs on one address (the email goes to that address).
function adminHillRoundUpPreview() {
  withUi_((ui) => {
    const p = ui.prompt('⛰️ Hill Round-Up preview', 'Which email on the Email Alerts tab? (its clubs are used; the email goes there)', ui.ButtonSet.OK_CANCEL);
    if (p.getSelectedButton() !== ui.Button.OK) return '';
    const e = lc_(p.getResponseText()), r = alTab_().rows.find((x) => lc_(x.Email) === e);
    if (!r) return 'That email isn\'t on the Email Alerts tab.';
    const D = hlData_(odData_().H, alClubs_(r.Clubs), hlSince_(false));
    lgSendMail_(e, '⛰️ ' + hlHead_(false, D) + ' (preview)', hlMail_(e, D, false), '', HL_MAIL_.from);
    return '⛰️ Sent. ' + D.clubs.length + ' Hill/Farm club(s), ' + D.charges.length + ' open charge(s), ' + D.results.length + ' recent result(s).';
  });
}
// Menu: 📊 how many emails went out this month (the bot's counter, by kind).
function adminMailCount() {
  withUi_(() => {
    const c = mailCount_(true); if (!c) return '📊 The bot has no email count yet. It starts counting with the first email after this update (Cloudflare\'s own count of the last 31 days: Compute → Email Service → Email Sending → Analytics).';
    const ks = Object.keys(c.k || {}).sort((a, b) => c.k[b] - c.k[a]).map((k) => '• ' + k + ': ' + c.k[k]).join('\n');
    return '📊 Emails sent from alerts@smallball.club in ' + c.month + ' (UTC): ' + c.n + '\n\n' + ks + '\n\nHill Round-Ups stop by themselves at ' + hlStop_() + ' (script property HILL_MAIL_STOP). Emails Google sends instead (when the bot can\'t) aren\'t counted here.';
  });
}

// ===================== ⛰️ Hill alerts invite (v4.17) =====================
// Slip, Dec 19: "One invite email is good." One email to every Hill and Farm player (their sign-up Google address on the Hill's
// Players tab, read through Config HILL_SHEET_ID), with a one-tap "Turn on Hill alerts" button: SB Alerts opens already signed in
// (the link carries the address's alerts key) and turns ⛰️ Hill on for their Hill clubs. Nobody is signed up without pressing it.
// Each address gets the invite once (script property HL_INVITED = [hashes]); addresses with Hill already on are skipped.
function hlPlayers_() {
  const C = cfg_(), id = norm_(C.HILL_SHEET_ID); if (!id) fail_('Set Config HILL_SHEET_ID (the Hold the Hill spreadsheet ID) first.');
  const by = {};
  ['Players', 'Farm Players'].forEach((name) => {
    let sh = null; try { sh = SpreadsheetApp.openById(id).getSheetByName(name); } catch (e) { sh = null; } if (!sh) return;
    const v = sh.getDataRange().getValues(), h = v[0].map(norm_), ie = h.indexOf('Email'), ic = h.indexOf('ClubID'), is = h.indexOf('Status');
    if (ie < 0) return;
    v.slice(1).forEach((x) => {
      const e = lc_(String(x[ie]).split('#')[0]); if (!lgMailOk_(e)) return;
      if (is >= 0 && norm_(x[is]) && !/^active$/i.test(norm_(x[is]))) return;   // Active players only (not Called up, Moved to Farm, Suspended)
      const c = ic >= 0 ? norm_(x[ic]).replace(/[^\d]/g, '') : (String(x[ie]).split('#')[1] || '').replace(/[^\d]/g, '');
      (by[e] = by[e] || []); if (c && by[e].indexOf(c) < 0) by[e].push(c);
    });
  });
  return by;
}
function hlInviteMail_(email, clubs) {
  const go = AL_SITE_ + '#e=' + encodeURIComponent(email) + '&k=' + lgKey_(email, 'alerts') + '&hillon=' + encodeURIComponent(clubs.join(' '));
  return mailWrap_(HL_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 8px">Hill alerts by email, twice a day</div>' +
    '<p style="margin:0 0 10px">Not on Discord all day? Get a short ⛰️ Hill Round-Up each morning and at midday: who charged you, your open charges and deadlines, who you can charge, the mound and the Bell, and your latest results, with ▶ Play buttons.</p>' +
    '<p style="margin:0 0 14px;color:#aab5cd;font-size:13px">If you already get the ☀ Morning Round-Up or ⚾ On Deck, the Hill part rides inside those instead of a separate email. One tap turns it on; one tap turns it off.</p>' +
    '<p style="margin:0 0 14px"><a href="' + go + '" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:800;padding:10px 18px;border-radius:999px;display:inline-block">⛰️ Turn on Hill alerts</a></p>' +
    '<p style="margin:0;color:#aab5cd;font-size:13px">For club' + (clubs.length === 1 ? ' ' : 's ') + lgH_(clubs.join(', ')) + '. This is the only invite we\'ll send. Ignore it and nothing changes.</p>', '');
}
function adminHillInvite() {
  withUi_((ui) => {
    const by = hlPlayers_(), al = alRows_(), sp = PropertiesService['getScriptProperties']();
    let done = []; try { done = JSON.parse(sp.getProperty('HL_INVITED') || '[]'); } catch (e) { done = []; }
    const hsh = (e) => Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, e)).slice(0, 12);
    const todo = Object.keys(by).filter((e) => by[e].length && done.indexOf(hsh(e)) < 0 && !hlOn_(al[e]) && !(al[e] && norm_(al[e].NoMail).indexOf('h') >= 0));
    const me = deskTo_();
    const a = ui.alert('⛰️ Hill alerts invite', todo.length + ' Hill/Farm player' + (todo.length === 1 ? '' : 's') + ' would get the one-time invite (' + Object.keys(by).length + ' on the Hill tabs; the rest already have Hill alerts or were invited).\n\nYES = send the invite to everyone now.\nNO = send ME a preview only (to ' + me + ').\nCANCEL = nothing.', ui.ButtonSet.YES_NO_CANCEL);
    if (a === ui.Button.NO) { const e0 = todo[0] || Object.keys(by)[0]; lgSendMail_(me, '⛰️ Get Hill alerts by email (preview)', hlInviteMail_(me, (e0 && by[e0]) || ['12345']), '', HL_MAIL_.from); return '⛰️ Preview sent to ' + me + '. Its button works for your own address.'; }
    if (a !== ui.Button.YES) return '';
    let n = 0;
    todo.forEach((e) => { try { if (lgSendMail_(e, '⛰️ Get Hill alerts by email', hlInviteMail_(e, by[e]), '', HL_MAIL_.from)) { n++; done.push(hsh(e)); } } catch (x) { log_('system', 'Hill invite failed', String(x && x.message || x).slice(0, 160)); } });
    sp.setProperty('HL_INVITED', JSON.stringify(done.slice(-900)));
    log_('system', 'Hill alerts invite', n + ' sent');
    return '⛰️ Invite sent to ' + n + ' player' + (n === 1 ? '' : 's') + '.';
  });
}

// ===================== ⚡ Due Up extras for the alerts app (v3.62) =====================
// Slip, Dec 14: "Include a good match option for them and then any pro league fixtures they need to initiate".
// 🏆 ProLeague: for each club in a ProLeague (owners.json pl), SmallBall's /teams/<id>/fixtures (script login) → the next
// fixture with no game yet goes in Due Up with ▶ Play and how many are left. A club whose fixtures can't be read is skipped.
// 🎯 Good match (a BigLeague game against a club at the same stars, which counts toward ProLeague qualifying), for everyone.
// Slip: "just a random same star BL matchup. Not the lowest star possible in same star rank": one pick per BigLeague club,
// picked at random from other owners' clubs at the same whole stars that started a game in the last 3 days. No strength
// ranking at all (the private kit's PL picks stay private). The app caches Due Up 3 minutes, so a pick holds that long.
function alDueExtra_(email, clubs, I) {
  if (!clubs.length) return;
  const O = odGet_('owners/owners.json') || {}, team = {}, ownOf = {};
  (O.owners || []).forEach((o) => (o.teams || []).forEach((t) => { team[String(t.id)] = t; ownOf[String(t.id)] = o.n || ''; }));
  const who = (id) => odOwn_({ o: ownOf[id] || (team[id] && team[id].n) || '' }) || 'Club';
  // 🏆 ProLeague fixtures
  const pro = clubs.filter((id) => team[id] && team[id].pl);
  if (pro.length) {
    const ck = sbCookie_();
    let res = []; try { res = UrlFetchApp.fetchAll(pro.map((id) => ({ url: 'https://play.smallball.com/teams/' + id + '/fixtures', muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } }))); } catch (e) { res = []; }
    res.forEach((q, i) => {
      let F = null; try { if (q.getResponseCode() === 200) F = JSON.parse(q.getContentText()); } catch (e) { F = null; }
      if (!Array.isArray(F)) return;
      const me = pro[i], left = F.filter((x) => !x.game_id && !x.live && String(x.away_team_id) === me).sort((a, b) => (a.round || 0) - (b.round || 0));   // v3.65: only fixtures this club starts (it's the away side; the home club is the one challenged)
      if (!left.length) return;
      const x = left[0], opp = String(x.home_team_id);
      I.due.push({ ev: '🏆 ProLeague', line: 'Your ' + me + ' vs ' + who(opp) + ' · ' + opp + ' · ' + left.length + ' to start', by: 0, me: me, opp: opp, play: odPlay_(me, opp), url: '' });
    });
  }
  // 🎯 Good match picks: random, same stars, recently active
  const now = Date.now() / 1000, mineSet = {}; clubs.forEach((id) => { mineSet[id] = 1; });
  const pool = Object.keys(team).filter((id) => !mineSet[id] && team[id].la && now - team[id].la < 3 * 86400);
  // v3.66 (Slip, Dec 14): good matches are their own list (I.gm), shown by the app only when nothing is due ("Feeling frisky?"),
  // for every BigLeague club, each marked with where it stands for the ProLeague: winning good-match record at 4★+ and in the
  // BigLeague's top 500 = on track; otherwise how many more wins it needs (BigLeague table: big = [rank, wins, losses]).
  const qOf = (t) => { if (!(t.st >= 4) || !t.big) return ''; const rk = t.big[0], w = t.big[1] || 0, l = t.big[2] || 0;
    if (w <= l) return '🎯 Needs ' + (l - w + 1) + ' more win' + (l - w + 1 === 1 ? '' : 's') + ' for PL';
    return rk && rk <= 500 ? '▲ PL qualifier · ' + w + '–' + l : '🎯 Outside BL top 500 (#' + rk + ')'; };
  I.gm = I.gm || [];
  clubs.filter((id) => team[id] && !team[id].pl && team[id].st != null).slice(0, 8).forEach((me) => {
    const same = pool.filter((id) => team[id].st === team[me].st); if (!same.length) return;
    const opp = same[Math.floor(Math.random() * same.length)];
    const h = Math.max(1, Math.round((now - team[opp].la) / 3600));
    I.gm.push({ ev: '🎯 Good match · BigLeague', line: 'Your ' + me + ' vs ' + who(opp) + ' · ' + opp + ' · both ' + team[me].st + '★, they played ' + (h < 48 ? h + 'h' : Math.round(h / 24) + 'd') + ' ago', by: 0, q: qOf(team[me]), play: odPlay_(me, opp), url: '' });
  });
  I.gm.sort((a, b) => (b.q && b.q.indexOf('▲') !== 0 ? 2 : b.q ? 1 : 0) - (a.q && a.q.indexOf('▲') !== 0 ? 2 : a.q ? 1 : 0));
}

// The alerts page (docs/alerts/) → /league/web with city 'alerts:'. start: email + clubs → code; verify → saved;
// login → code; with the mail key (scope 'alerts'): me, prefs (clubs + on/off), unsub.
// ✉️ v3.84 owner messages (Slip, Dec 15: "Yeah Phone/Email" for new messages): someone wrote to one of your clubs in
// Messages (Club Kit 💬 Chat → ✉️, or smallball.club/inbox). The sbsn-live relay hands it to the bot's /pm/note (service
// binding only, sender's sign-in checked there), and the bot sends it here. Who hears: the address that claimed the club in
// Messages (toE); if nobody has, every SB Alerts address with that club on its list (so owners without the kit learn a
// message is waiting). How: letter p on the 📲 How you get each alert table: a phone push each time (Push has p; every
// address that already had phone alerts gets p once, PM_P_V384), an email at most once every 6 hours (NoMail without p,
// and the club's 📧 switch on). Nothing goes out while the owner has Messages open (active).
const PM_MAIL_ = { from: 'SmallBall.club Messages', head: '✉️ SmallBall.club Messages', bar: '#b45309', page: 'Your alert settings', link: (e) => AL_MAIL_.link(e) };
function pmMigrate_() {
  const P = botProps_(); if (P.getProperty('PM_P_V384')) return;
  const t = alTab_(); t.rows.forEach((r) => { const x = norm_(r.Push); if (/[mdcftr]/.test(x) && x.indexOf('p') < 0) { r.Push = x.replace(/-/g, '') + 'p'; writeRow_(t, r); } });
  P.setProperty('PM_P_V384', String(Date.now()));
}
function pmNote_(p) {
  try {
    try { pmMigrate_(); } catch (e) { log_('system', 'Messages: phone switch-on failed', String(e && e.message || e).slice(0, 160)); }
    const to = norm_(p.to).replace(/\D/g, ''), from = norm_(p.from).replace(/\D/g, ''), sender = lc_(p.sender), toE = lc_(p.toE);
    if (to.length < 3 || from.length < 3) return { ok: false };
    if (toE && p.active) return { ok: true, skipped: 'active' };
    const AR = alRows_();
    let ems = toE && lgMailOk_(toE) ? [toE] : Object.keys(AR).filter((em) => norm_(AR[em].On) !== 'no' && alClubs_(AR[em].Clubs).indexOf(to) >= 0);
    ems = ems.filter((em) => em !== sender && lgMailOk_(em)).slice(0, 3);
    if (!ems.length) return { ok: true, sent: 0 };
    const who = ownFirst_(norm_(p.fromOwner)) || norm_(p.fromName) || ('club ' + from), club = norm_(p.fromName) || from;
    const x = norm_(p.x).slice(0, 160), wait = !toE, C = CacheService.getScriptCache();
    let mails = 0, pushes = 0;
    ems.forEach((em) => {
      const r = AR[em], w = alWay_(r, 'p');
      pushes += pushTo_(em, 'p', w.p, { title: '✉️ ' + who + ' sent you a message', body: (x ? '"' + x + '"' : 'Open your inbox to read it.') + '\nTo your club ' + to, url: 'https://smallball.club/alerts/?app=1#msgs', tag: 'pm' + norm_(p.tk).replace(/\D/g, '').slice(0, 24) });
      if (!w.e || (r && !alEm_(r, to)) || C.get('pmm:' + em)) return;
      const link = AL_MAIL_.link(em) + '&inbox=1';
      const html = mailWrap_(PM_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 8px">✉️ You have a new message</div>' +
        '<p style="margin:0 0 10px"><b>' + lgH_(who) + '</b>' + (club !== who ? ' (' + lgH_(club) + ' · ' + lgH_(from) + ')' : '') + ' wrote to your club <b>' + lgH_(to) + '</b>:</p>' +
        (x ? '<div style="background:#16284d;border-left:3px solid #f2b705;border-radius:6px;padding:10px 12px;margin:0 0 12px;white-space:pre-wrap">' + lgH_(x) + '</div>' : '') +
        '<p style="margin:0 0 14px"><a href="' + link + '" style="display:inline-block;background:#f2b705;color:#0e1b33;font-weight:900;text-decoration:none;padding:10px 16px;border-radius:8px">✉️ Read and reply</a></p>' +
        '<p style="color:#aab5cd;font-size:13px;margin:0">' + (wait ? 'It waits for you in your SmallBall.club inbox: sign in with this email to read it. With the Club Kit it shows up in 💬 Chat → ✉️ Messages too.' : 'It\'s also in the Club Kit\'s 💬 Chat → ✉️ Messages.') +
        ' We email at most once every 6 hours about messages. Turn these off under 📲 How you get each alert (✉️ New messages).</p>', em);
      try { if (lgSendMail_(em, '✉️ New message from ' + who, html, who + ' sent you a message on SmallBall.club: ' + (x || '') + '\n\nRead and reply: ' + link, PM_MAIL_.from, { unsub: AL_MAIL_.link(em) + '&unsub=1' })) { mails++; C.put('pmm:' + em, '1', 21600); } }
      catch (e) { log_('system', 'Message email failed', String(e && e.message || e).slice(0, 160)); }
    });
    return { ok: true, mails: mails, pushes: pushes };
  } catch (e) { try { log_('system', 'Message alert failed', String(e && e.message || e).slice(0, 200)); } catch (x) { } return { ok: false }; }
}
// 🛡️ v4.09 Clan HQ email codes (Slip, Dec 17): the clan pages (join without the kit, My Clan, leader sign-in, apply/claim)
// prove an email address with a 6-digit code. The bot keeps the clans; this only sends and checks the code, and answers with
// the address's Clan HQ key, which the bot can work out itself (sha256(email|secret|clan), the same recipe as lgKey_).
const CL_MAIL_ = { from: 'SmallBall Clan HQ', head: '🛡️ SmallBall Clan HQ', bar: '#7c5a10', page: 'Clan HQ', code: 'Your Clan HQ code: ', link: () => 'https://smallball.club/clans/' };
function clanWeb_(p) {
  try { return clanWebDo_(p); }
  catch (e) { if (!e.userFacing) log_('system', 'Clan HQ code failed', String(e && e.message || e).slice(0, 200)); return { ok: false, error: e.userFacing ? String(e.message) : 'Something went wrong on our end. Try again in a minute.' }; }
}
function clanWebDo_(p) {
  const C = CacheService.getScriptCache(), email = lc_(p.email), act = norm_(p.do);
  if (!lgMailOk_(email)) fail_('That email address doesn\'t look right.');
  if (act === 'start') {
    lgCodeGate_(email);
    const pend = { code: lgCode_(), tries: 0 };
    C.put('clv:' + email, JSON.stringify(pend), 1800);
    lgSendCode_(email, pend.code, 'Here\'s your code for SmallBall Clan HQ.', CL_MAIL_);
    return { ok: true, sent: true };
  }
  if (act === 'verify') {
    const raw = C.get('clv:' + email); if (!raw) fail_('That code ran out. Ask for a new one.');
    const pend = JSON.parse(raw);
    if (norm_(p.code) !== pend.code) { pend.tries++; if (pend.tries >= 5) C.remove('clv:' + email); else C.put('clv:' + email, JSON.stringify(pend), 1800); fail_('That code isn\'t right.'); }
    C.remove('clv:' + email);
    return { ok: true, email: email, k: lgKey_(email, 'clan') };
  }
  fail_('Unknown Clan HQ step.');
}
function alWeb_(p) {
  const C = CacheService.getScriptCache(), email = lc_(p.email), act = norm_(p.do);
  const view = (r) => ({ ok: true, email: email, k: lgKey_(email, 'alerts'), clubs: alClubs_(r.Clubs), on: norm_(r.On) !== 'no', max: AL_MAX_CLUBS_,
    deck: lc_(r.Deck) === 'yes', deckHour: norm_(r.DeckHour) !== '' && !isNaN(Number(r.DeckHour)) ? Number(r.DeckHour) : OD_HOUR_, prefs: odPrefs_(r), chal: lc_(r.Chal) === 'yes', chalKinds: norm_(r.ChalKinds) === '' ? CH_KINDS_ : norm_(r.ChalKinds).replace(/[^pebx]/g, ''), mine: chMine_(r),
    ru: lc_(r.RU) === 'yes', ruSecs: ruSecs_(r), ruHour: norm_(r.RUHour) !== '' && !isNaN(Number(r.RUHour)) ? Number(r.RUHour) : RU_HOUR_,
    hill: lc_(r.Hill) === 'yes', push: norm_(r.Push).replace(/[^mdcftrph]/g, ''), noMail: norm_(r.NoMail).replace(/[^mdcftrph]/g, ''), tpAt: tpAt_(r), tpSeen: tpSeen_(alClubs_(r.Clubs)) });   // 📲 🔋 v3.61   // ☀ Round-Up (v3.52)   // ⚾ On Deck (v3.50)
  try {
    if (act === 'has') {   // 🔔 v3.63: the kit's "Want alerts?" pop-up: which of these clubs already get alerts (yes/no per club only)
      const ids = alClubs_(p.club).slice(0, 10), on = {};
      alTab_().rows.forEach((r) => { if (norm_(r.On) !== 'no') alClubs_(r.Clubs).forEach((id) => { if (ids.indexOf(id) >= 0) on[id] = 1; }); });
      return { ok: true, on: Object.keys(on) };
    }
    if (!lgMailOk_(email)) fail_('That email address doesn\'t look right.');
    const t = alTab_(), row = t.rows.find((r) => lc_(r.Email) === email);
    if (act === 'splogin') {   // 🔁 v3.69: docs/signup/ sign-in: anyone who entered a tournament with this email, or has alerts
      const known = !!row || slots_().some((sl) => withSlot_(sl, () => { let b = []; try { b = JSON.parse(props_().getProperty('BACK_LIST') || '[]'); } catch (e) { } return b.some((x) => lc_(x.Email) === email) || entrants_().rows.some((r) => lc_(r.Email) === email); }));
      if (!known) fail_('No tournament entries use that email. Sign up in Discord with the 🏆 Sign me up button instead.');
      lgCodeGate_(email); const pend = { code: lgCode_(), tries: 0, clubs: null, sp: 1 };
      C.put('alv:' + email, JSON.stringify(pend), 1800);
      lgSendCode_(email, pend.code, 'Here\'s your code to sign up again for SBTC tournaments.', AL_MAIL_);
      return { ok: true, sent: true };
    }
    if (act === 'start' || act === 'login') {
      const clubs = alClubs_(p.club).slice(0, AL_MAX_CLUBS_);
      if (act === 'start' && !clubs.length) fail_('Type at least one club ID (the number on its SmallBall club page).');
      if (act === 'login' && !row) fail_('No alerts use that email yet. Sign up above.');
      lgCodeGate_(email);
      const pend = { code: lgCode_(), tries: 0, clubs: act === 'start' ? clubs : null };
      C.put('alv:' + email, JSON.stringify(pend), 1800);
      lgSendCode_(email, pend.code, act === 'start' ? 'Here\'s your code to get SBTC match alerts for club' + (clubs.length > 1 ? 's ' : ' ') + clubs.join(', ') + '.' : 'Here\'s your code to sign in to your SBTC alerts.', AL_MAIL_);
      return { ok: true, sent: true };
    }
    if (act === 'verify') {
      const raw = C.get('alv:' + email); if (!raw) fail_('That code ran out. Ask for a new one.');
      const pend = JSON.parse(raw);
      if (norm_(p.code) !== pend.code) { pend.tries++; if (pend.tries >= 5) C.remove('alv:' + email); else C.put('alv:' + email, JSON.stringify(pend), 1800); fail_('That code isn\'t right.'); }
      C.remove('alv:' + email);
      const lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        const t2 = alTab_(), r2 = t2.rows.find((r) => lc_(r.Email) === email);
        if (pend.clubs) {
          const clubs = (r2 ? alClubs_(r2.Clubs) : []).concat(pend.clubs).filter((x, i, a) => a.indexOf(x) === i).slice(0, AL_MAX_CLUBS_).join(' ');
          if (r2) { Object.assign(r2, { Clubs: clubs, On: 'yes', Updated: now_() }); writeRow_(t2, r2); } else appendRow_(t2, { Email: email, Clubs: clubs, On: 'yes', Joined: now_(), Updated: now_() });
          try { t2.sh.getRange('B:B').setNumberFormat('@'); } catch (e) { }
          log_('web:' + email.replace(/(.).*@/, '$1…@'), 'Email alerts', 'on for ' + clubs);
        }
      } finally { lock.releaseLock(); }
      const r3 = alTab_().rows.find((r) => lc_(r.Email) === email);
      if (pend.sp && !r3) return { ok: true, email: email, k: lgKey_(email, 'alerts') };   // 🔁 sign-up-again page, no alerts
      return view(r3 || {});
    }
    if (norm_(p.k) !== lgKey_(email, 'alerts')) fail_('Sign in again: your link ran out.');
    if (act === 'sp' || act === 'spin' || act === 'spout' || act === 'spauto') return spWeb_(email, row || null, act, p.club, p.auto, p.t);   // 🔁 v3.69, spauto v3.70
    if (act === 'hillon') {   // ⛰️ v4.17: the Hill invite's one-tap button: ⛰️ Hill on, and these Hill clubs added (a new row if needed)
      const add = alClubs_(p.club).slice(0, AL_MAX_CLUBS_), lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        const t2 = alTab_(), r2 = t2.rows.find((r) => lc_(r.Email) === email), clubs = (r2 ? alClubs_(r2.Clubs) : []).concat(add).filter((x, i, a) => a.indexOf(x) === i).slice(0, AL_MAX_CLUBS_).join(' ');
        if (!clubs) fail_('No Hill clubs came with that link. Add your club on this page.');
        if (r2) { Object.assign(r2, { Clubs: clubs, On: 'yes', Hill: 'yes', NoMail: norm_(r2.NoMail).replace(/h/g, ''), Updated: now_() }); writeRow_(t2, r2); }
        else appendRow_(t2, { Email: email, Clubs: clubs, On: 'yes', Hill: 'yes', Joined: now_(), Updated: now_() });
        try { t2.sh.getRange('B:B').setNumberFormat('@'); } catch (e) { }
        log_('web:' + email.replace(/(.).*@/, '$1…@'), 'Hill alerts', 'on for ' + clubs);
      } finally { lock.releaseLock(); }
      return Object.assign(view(alTab_().rows.find((r) => lc_(r.Email) === email) || {}), { hillOn: true });
    }
    if (!row) fail_('No alerts use that email.');
    if (act === 'me') return view(row);
    if (act === 'live') {   // 🔴 v3.67 (Slip, Dec 14): your clubs' games airing right now, for the app; cached 1 minute per address
      const ck = 'allive:' + email, hit = C.get(ck); if (hit) return JSON.parse(hit);
      const clubs = alClubs_(row.Clubs).slice(0, AL_MAX_CLUBS_), now = Date.now(), out = [], had = {}; let X = null;
      let res = []; try { res = UrlFetchApp.fetchAll(clubs.map((id) => ({ url: 'https://play.smallball.com/games/all?club=' + encodeURIComponent(id), muteHttpExceptions: true, headers: { Accept: 'application/json' } }))); } catch (e) { res = []; }
      res.forEach((q, i) => { let rows = []; try { if (q.getResponseCode() === 200) rows = JSON.parse(q.getContentText()).rows || []; } catch (e) { rows = []; }
        const me = clubs[i];
        rows.slice(0, 40).forEach((g) => {
          if (g.away_runs != null || g.home_runs != null || had[g.game_id]) return;   // runs show once it has aired
          const ends = Date.parse(g.finished_at) || 0; if (ends && ends < now) return;
          const away = String(g.away_team_id) === me; if (!away && String(g.home_team_id) !== me) return;
          had[g.game_id] = 1;
          const o1 = { gid: g.game_id, me: me, my: norm_(away ? g.away_name : g.home_name), opp: norm_(away ? g.home_name : g.away_name), oid: String(away ? g.home_team_id : g.away_team_id), side: away ? 'started' : 'challenged', ends: ends, url: watchUrl_(g.game_id), kind: chKind_(g.kind) };
          if (!away) {   // ⚔ v3.98: what kind of challenge it is, same label as the ⚔ Challenged email (ProLeague, tournament, Hill…)
            const k0 = lc_(g.kind); o1.ck = k0 === 'pro' || k0 === 'proleague' ? 'p' : k0 === 'exhibition' || k0 === 'exh' ? 'x' : 'b';
            try { if (!X) { X = odData_(); X.O = odGet_('owners/owners.json') || {}; } const cx = chCtx_(X, g, me); o1.ck = cx.k; o1.ctx = cx.label; } catch (e) { }
          }
          out.push(o1);
        }); });
      out.sort((a, b) => (a.ends || 9e15) - (b.ends || 9e15));
      out.slice(0, 20).forEach((o1) => { const s = alLiveSc_(o1.gid); if (s) o1.sc = s; });   // 🔢 v4.07: live score and inning
      const o = { ok: true, live: out.slice(0, 20), at: now }; try { C.put(ck, JSON.stringify(o), 60); } catch (e) { }
      return o;
    }
    // 📦 v3.73 (Slip, Dec 14: "a spot to look at box scores on alerts, and they disappear once you see them... a check in on
    // recent results"): your clubs' finished games from the last 2 days (aired, score showing), newest first; the app hides
    // the ones you've opened. do:'box' gives one game's box score (line score, top hitters, homers) as HTML, cached a day.
    // ⭐ v4.13 (Slip, Dec 18: "build a SB alerts version [of Pro League HQ] that links to the full kit version"): for each of your
    // ProLeague clubs (owners.json pl), SmallBall's /teams/<id>/fixtures with the script's login: the unplayed fixtures you start
    // (you're away: the visiting club starts every ProLeague game), the ones they start (you're home), live ones and your record
    // in the ones played. Same rule as the Club Kit's ⭐ Pro League HQ (#/plhq). Cached 3 minutes per address.
    if (act === 'pl') {
      const ck = 'alpl:' + email, hit = C.get(ck); if (hit) return JSON.parse(hit);
      const O = odGet_('owners/owners.json') || {}, team = {}, ownOf = {};
      (O.owners || []).forEach((o) => (o.teams || []).forEach((t) => { team[String(t.id)] = t; ownOf[String(t.id)] = o.n || ''; }));
      const pro = alClubs_(row.Clubs).slice(0, AL_MAX_CLUBS_), cookie = sbCookie_(), out = [];   // v4.14: every club on the list (owners.json only knows some clubs); a club with no fixtures isn't in a ProLeague
      let res = []; try { res = pro.length ? UrlFetchApp.fetchAll(pro.map((id) => ({ url: 'https://play.smallball.com/teams/' + id + '/fixtures', muteHttpExceptions: true, headers: cookie ? { Accept: 'application/json', Cookie: cookie } : { Accept: 'application/json' } }))) : []; } catch (e) { res = []; }
      res.forEach((q, i) => {
        let F = null; try { if (q.getResponseCode() === 200) F = JSON.parse(q.getContentText()); } catch (e) { F = null; }
        if (!Array.isArray(F) || !F.length) return;
        const me = pro[i], f0 = F[0] || {}, c = { id: me, n: norm_((team[me] || {}).n || '') || chName_(String(f0.home_team_id) === me ? f0.home_name : f0.away_name, me), lg: '', mine: [], theirs: [], live: [], w: 0, l: 0, total: F.length };
        F.slice().sort((a, b) => (a.round || 0) - (b.round || 0)).forEach((x) => {
          const away = String(x.away_team_id) === me; if (!away && String(x.home_team_id) !== me) return;
          const oid = String(away ? x.home_team_id : x.away_team_id), r = { oid: oid, opp: chName_(away ? x.home_name : x.away_name, oid), own: odOwn_({ o: ownOf[oid] || '' }), round: x.round || 0 };
          if (!c.lg && x.league_name) c.lg = norm_(x.league_name);
          if (x.live) { r.gid = x.game_id || ''; r.url = x.game_id ? watchUrl_(x.game_id) : ''; c.live.push(r); return; }
          if (x.game_id && x.home_runs != null && x.away_runs != null) { const my = Number(away ? x.away_runs : x.home_runs), th = Number(away ? x.home_runs : x.away_runs); if (my > th) c.w++; else if (my < th) c.l++; return; }
          if (x.game_id) return;   // found, still airing
          if (away) { r.play = odPlay_(me, oid); c.mine.push(r); } else c.theirs.push(r);
        });
        out.push(c);
      });
      const o = { ok: true, clubs: out, at: Date.now() }; try { C.put(ck, JSON.stringify(o), 180); } catch (e) { }
      return o;
    }
    if (act === 'results') {
      const ck = 'alres:' + email, hit = C.get(ck); if (hit) return JSON.parse(hit);
      const clubs = alClubs_(row.Clubs).slice(0, AL_MAX_CLUBS_), now = Date.now(), out = [], had = {};
      let res = []; try { res = UrlFetchApp.fetchAll(clubs.map((id) => ({ url: 'https://play.smallball.com/games/all?club=' + encodeURIComponent(id), muteHttpExceptions: true, headers: { Accept: 'application/json' } }))); } catch (e) { res = []; }
      res.forEach((q, i) => { let rows = []; try { if (q.getResponseCode() === 200) rows = JSON.parse(q.getContentText()).rows || []; } catch (e) { rows = []; }
        const me = clubs[i];
        rows.slice(0, 40).forEach((g) => {
          if (g.away_runs == null || g.home_runs == null || had[g.game_id]) return;   // not aired yet
          const at = Date.parse(g.finished_at) || 0; if (!at || at > now || now - at > 48 * 36e5) return;
          const away = String(g.away_team_id) === me; if (!away && String(g.home_team_id) !== me) return;
          had[g.game_id] = 1;
          const my = Number(away ? g.away_runs : g.home_runs), th = Number(away ? g.home_runs : g.away_runs);
          out.push({ gid: g.game_id, me: me, my: chName_(away ? g.away_name : g.home_name, me), opp: chName_(away ? g.home_name : g.away_name, away ? g.home_team_id : g.away_team_id), oid: String(away ? g.home_team_id : g.away_team_id),
            side: away ? 'started' : 'challenged', r: my, ra: th, won: my > th, kind: chKind_(g.kind), at: at, url: watchUrl_(g.game_id) });
        }); });
      out.sort((a, b) => b.at - a.at);
      const o = { ok: true, results: out.slice(0, 25), at: now }; try { C.put(ck, JSON.stringify(o), 120); } catch (e) { }
      return o;
    }
    if (act === 'box') {
      const gid = norm_(p.gid).replace(/\D/g, ''); if (!gid) fail_('Which game?');
      const ck = 'albox2:' + gid, hit = C.get(ck); if (hit) return { ok: true, html: hit };
      const html = chBox_(gid, '', true); if (html) { try { C.put(ck, html.slice(0, 90000), 86400); } catch (e) { } }
      return { ok: true, html: html };
    }
    // ☀ v3.75: today's Morning Round-Up for the app (Slip, Dec 14): the same paper as the email, built for this address's clubs
    // and sections; cached 15 minutes. off:true when the Round-Up is switched off for the address.
    if (act === 'ru') {
      if (lc_(row.RU) !== 'yes') return { ok: true, off: true };
      const day = /^\d{4}-\d\d-\d\d$/.test(norm_(p.t)) ? norm_(p.t) : '', A = ruArc_('ruget', email, day && day !== odDay_() ? day : '') || {}, days = (A.days || []).filter((d) => d !== odDay_()).slice(0, 400);
      if (day && day !== odDay_()) return { ok: true, html: A.html || '', day: day, days: days, old: true };   // 📚 a past edition
      if (norm_(p.t) === 'brief') {   // 📱 v3.78: the large widget's ☀ panel (front page only), cached 15 minutes
        const bk = 'alrub:' + email, bh = C.get(bk); if (bh) return JSON.parse(bh);
        const P0 = odPrefs_(row), cl0 = alClubs_(row.Clubs).filter((id) => odClubOn_(P0, id, 'r')), X0 = ruData_(), O0 = X0.O || {}, N0 = ruNews_(X0, O0, Date.now() - 26 * 3600000);
        const I0 = odItems_(X0, cl0.filter((id) => odClubOn_(P0, id, 'd')), cl0.filter((id) => odClubOn_(P0, id, 's'))), mine = {}; cl0.forEach((id) => { mine[id] = 1; });
        const FL = { hill: '⛰️ Hill Report', tour: '🏆 Tournament Rundown', league: '🗂️ League Update' };
        const desk = (X0.WU || []).filter((x) => x.type === 'card' && Number(x.t) > Date.now() - 30 * 3600e3).sort((a, b) => ((b.clubs || []).some((c) => mine[String(c)]) ? 1 : 0) - ((a.clubs || []).some((c) => mine[String(c)]) ? 1 : 0) || b.t - a.t).slice(0, 2).map((x) => ({ k: FL[x.fmt] || '📝 SBSN', h: x.title || '' }));
        const op = Date.parse(O0.opened_at || ''), out = { ok: true, brief: { season: O0.season || '', no: op ? Math.floor((Date.now() - op) / 864e5) + 1 : 0, date: Utilities.formatDate(new Date(), 'America/New_York', 'EEE, MMM d'), due: I0.due.length,
          lead: N0[0] ? { k: N0[0].k, h: N0[0].h, d: N0[0].d } : null, items: desk.concat(N0.slice(1, 4).map((n) => ({ k: n.k, h: n.h }))).slice(0, 2) } };
        try { C.put(bk, JSON.stringify(out), 900); } catch (e) { } return out;
      }
      const ck = 'alru2:' + email, hit = C.get(ck); if (hit) return { ok: true, html: hit, day: odDay_(), days: days };
      const P = odPrefs_(row), clubs = alClubs_(row.Clubs).filter((id) => odClubOn_(P, id, 'r')); if (!clubs.length) return { ok: true, html: '', day: odDay_(), days: days };
      const X = ruData_(), I = ruPlDue_(odItems_(X, clubs.filter((id) => odClubOn_(P, id, 'd')), clubs.filter((id) => odClubOn_(P, id, 's'))), clubs.filter((id) => odClubOn_(P, id, 'd')));
      const html = ruMail_('', X, clubs, I, ruSecs_(row), true); try { C.put(ck, html.slice(0, 95000), 900); } catch (e) { }
      return { ok: true, html: html, day: odDay_(), days: days };
    }
    if (act === 'due') {   // ⚡ Due Up for the app's home screen (v3.61): On Deck's own lists, cached 3 minutes per address
      alSeen_(t, row, norm_(p.t) === 'app' ? 'AppSeen' : 'WidgetSeen');   // 📊 v3.93: who uses the app / the widget (the desk report counts them)
      const ck = 'aldue3:' + email, hit = C.get(ck); if (hit) return JSON.parse(hit);
      const P = odPrefs_(row), all = alClubs_(row.Clubs), I = odItems_(odData_(), all.filter((id) => odClubOn_(P, id, 'd')), all.filter((id) => odClubOn_(P, id, 's')));
      const cut = (L) => L.slice(0, 15).map((x) => ({ ev: x.ev, line: x.line, by: x.by || 0, play: x.play || '', url: x.url || '' }));
      try { alDueExtra_(email, all.filter((id) => odClubOn_(P, id, 'd')), I); } catch (e) { log_('system', 'Due Up extras failed', String(e && e.message || e).slice(0, 160)); }   // 🏆 🎯 v3.62
      const o = { ok: true, due: cut(I.due), deck: cut(I.deck), found: (I.found || []).slice(0, 10).map((x) => ({ ev: x.ev, line: x.line, watch: x.watch || '', url: x.url || '' })), gm: (I.gm || []).slice(0, 8).map((x) => ({ ev: x.ev, line: x.line, q: x.q || '', play: x.play || '' })), at: Date.now() }; try { C.put(ck, JSON.stringify(o), 180); } catch (e) { }
      return o;
    }
    // 🏋️ v4.26: SB Pocket Trainer (smallball.club/pocket/, Slip, Dec 19: "pocket trainer is our next level training machine"):
    // each club on your alerts list with its team TP right now (read with the script's SmallBall login, like the TP alerts),
    // fullest first, so one tap opens the trainer for the club that's most ready. Cached 90 s per address.
    if (act === 'pocket') {
      const ck = 'pkt:' + email, hit = C.get(ck); if (hit && p.t !== 'fresh') return JSON.parse(hit);
      const ids = alClubs_(row.Clubs).slice(0, 40), tp = ids.length ? tpRead_(ids) : {};
      const clubs = ids.map((id) => { const x = tp[id] || {}; return { id: id, name: x.name || '', tp: x.none || x.tp == null ? null : x.tp, max: x.max || null, pct: x.none || x.pct == null ? null : x.pct }; })
        .sort((a, b) => (b.pct == null ? -1 : b.pct) - (a.pct == null ? -1 : a.pct));
      const o = { ok: true, email: email, clubs: clubs, tpAt: tpAt_(row), push: norm_(row.Push).replace(/[^mdcftrph]/g, ''), at: Date.now() };
      try { C.put(ck, JSON.stringify(o), 90); } catch (e) { }
      return o;
    }
    // 🔋 v4.25: the Club Kit's ⚙ → 🔔 TP alerts sets only the TP filling level (t = 0 Off, 50–100 %), leaving every other pick alone.
    if (act === 'tp') {
      const v = String(p.t == null ? '' : p.t).trim();
      if (!/^\d{1,3}$/.test(v) || Number(v) > 100) fail_('Pick a TP level from 0 to 100.');
      row.TPAt = Number(v); row.Updated = now_(); writeRow_(t, row);
      return view(row);
    }
    if (act === 'prefs' || act === 'unsub') {
      if (act === 'prefs' && p.club != null) { const clubs = alClubs_(p.club).slice(0, AL_MAX_CLUBS_); if (!clubs.length) fail_('Keep at least one club, or turn alerts off.'); row.Clubs = clubs.join(' '); }
      if (act === 'prefs' && p.deck != null) row.Deck = p.deck === false || p.deck === 'false' ? 'no' : 'yes';   // ⚾ On Deck (v3.50)
      if (act === 'prefs' && p.deckHour != null && /^\d{1,2}$/.test(String(p.deckHour)) && Number(p.deckHour) < 24) row.DeckHour = Number(p.deckHour);
      if (act === 'prefs' && typeof p.prefs === 'string') { try { p.prefs = JSON.parse(p.prefs); } catch (e) { p.prefs = null; } }
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._chal != null) p.chal = p.prefs._chal;   // ⚔ Challenged switch rides inside prefs (no bot change)
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._ru != null) row.RU = String(p.prefs._ru) === '0' || p.prefs._ru === false ? 'no' : 'yes';   // ☀ Round-Up rides in prefs too
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && /^\d{1,2}$/.test(String(p.prefs._ruh)) && Number(p.prefs._ruh) < 24) row.RUHour = Number(p.prefs._ruh);
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._rus != null) row.RUSecs = (String(p.prefs._rus).replace(/[^dcnlh]/g, '').slice(0, 5) || '-') + (String(p.prefs._rus).indexOf('w') >= 0 ? '' : 'x');   // ☀ which sections (v3.53)
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._chk != null) row.ChalKinds = String(p.prefs._chk).replace(/[^pebx]/g, '').slice(0, 4) || '-';   // ⚔ which kinds of games (v3.58)
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._mine != null) row.Mine = String(p.prefs._mine).replace(/[^sf]/g, '').slice(0, 2) || '-';   // ⚔ games you start (v3.59)
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._px != null) row.Push = String(p.prefs._px).replace(/[^mdcftrph]/g, '').slice(0, 8) || '-';   // 📲 sent to the phone (v3.61)
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._ex != null) row.NoMail = String(p.prefs._ex).replace(/[^mdcftrph]/g, '').slice(0, 8) || '-';   // 📧 not emailed (v3.61)
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._tp != null && /^\d{1,3}$/.test(String(p.prefs._tp)) && Number(p.prefs._tp) <= 100) row.TPAt = Number(p.prefs._tp);   // 🔋 TP threshold % (0 = off)
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object' && p.prefs._hill != null) row.Hill = String(p.prefs._hill) === '0' || p.prefs._hill === false ? 'no' : 'yes';   // ⛰️ Hill Round-Up (v4.17)
      if (act === 'prefs' && p.chal != null) row.Chal = p.chal === false || p.chal === 'false' || String(p.chal) === '0' ? 'no' : 'yes';
      if (act === 'prefs' && p.prefs && typeof p.prefs === 'object') { const keep = {}, ids = alClubs_(row.Clubs), b = (v) => String(v) === '0' || v === false ? 0 : 1;
        Object.keys(p.prefs).filter((id) => ids.indexOf(id) >= 0).forEach((id) => { const x = p.prefs[id] || {}; keep[id] = { d: b(x.d), s: b(x.s), c: b(x.c), r: b(x.r), t: b(x.t), e: b(x.e), h: b(x.h) }; });
        row.Prefs = JSON.stringify(keep); }
      // 📧 v3.77: an email's Unsubscribe link turns emails off (every kind), not the whole account, so phone alerts carry on.
      if (act === 'unsub') row.NoMail = AL_WAYS_; else row.On = p.emailOn === false || p.emailOn === 'false' ? 'no' : 'yes';
      row.Updated = now_(); writeRow_(t, row);
      return view(row);
    }
    fail_('Unknown request.');
  } catch (e) { return { ok: false, error: e.userFacing ? String(e.message).replace(/\*\*|`/g, '') : 'Something went wrong on our end. Try again in a minute.' }; }
}

// ===================== Bracket engine (from the SmallBall Tournament Kit) =====================
function seedOrder_(n) { let a = [1]; while (a.length < n) { const m = a.length * 2 + 1, b = []; for (const s of a) b.push(s, m - s); a = b; } return a; }
const pow2_ = (n) => { let p = 1; while (p < n) p *= 2; return Math.max(2, p); };
const roundName_ = (left, kind) => left === 2 ? (kind ? kind + ' final' : 'Final') : left === 4 ? (kind ? kind + ' semifinal' : 'Semifinal') : left === 8 ? (kind ? kind + ' quarterfinal' : 'Quarterfinal') : (kind ? kind + ' r' : 'R') + 'ound of ' + left;
function buildSingle_(clubs, opt) {
  opt = opt || {};
  const n = pow2_(clubs.length), order = seedOrder_(n), M = [], pre = opt.prefix || '';
  let prev = [];
  for (let i = 0; i < n / 2; i++) {
    const sa = order[2 * i], sb = order[2 * i + 1];
    const m = { id: pre + 'R1M' + (i + 1), round: 1, slot: i, a: { club: clubs[sa - 1] != null ? clubs[sa - 1] : BYE }, b: { club: clubs[sb - 1] != null ? clubs[sb - 1] : BYE }, bracket: opt.bracket || 'W' };
    M.push(m); prev.push(m.id);
  }
  let r = 1, left = n;
  M.filter((m) => m.round === 1).forEach((m) => (m.label = roundName_(left, opt.kind) + ' · Match ' + (m.slot + 1)));
  while (prev.length > 1) {
    r++; left /= 2; const next = [];
    for (let i = 0; i < prev.length / 2; i++) {
      const m = { id: pre + 'R' + r + 'M' + (i + 1), round: r, slot: i, a: { from: prev[2 * i], take: 'W' }, b: { from: prev[2 * i + 1], take: 'W' }, bracket: opt.bracket || 'W', label: roundName_(left, opt.kind) + (prev.length > 2 ? ' · Match ' + (i + 1) : '') };
      M.push(m); next.push(m.id);
    }
    prev = next;
  }
  return { matches: M, final: prev[0], rounds: r };
}
function buildDouble_(clubs, reset) {
  const W = buildSingle_(clubs, { bracket: 'W', kind: 'Winners', prefix: 'W' });
  const M = W.matches.slice(), k = W.rounds, wb = (r) => W.matches.filter((m) => m.round === r).map((m) => m.id);
  let cur = [], li = 0;
  const r1 = wb(1);
  for (let i = 0; i < r1.length; i += 2) { const m = { id: 'LR1M' + (++li), round: 1, slot: li - 1, bracket: 'L', a: { from: r1[i], take: 'L' }, b: { from: r1[i + 1], take: 'L' } }; M.push(m); cur.push(m.id); }
  let lround = 1;
  for (let r = 2; r <= k; r++) {
    const drop = wb(r).slice().reverse(), next = []; lround++; li = 0;   // reversed to dodge quick rematches
    for (let i = 0; i < cur.length; i++) { const m = { id: 'LR' + lround + 'M' + (++li), round: lround, slot: li - 1, bracket: 'L', a: { from: cur[i], take: 'W' }, b: { from: drop[i], take: 'L' } }; M.push(m); next.push(m.id); }
    cur = next;
    if (cur.length > 1) {
      lround++; li = 0; const nx = [];
      for (let i = 0; i < cur.length; i += 2) { const m = { id: 'LR' + lround + 'M' + (++li), round: lround, slot: li - 1, bracket: 'L', a: { from: cur[i], take: 'W' }, b: { from: cur[i + 1], take: 'W' } }; M.push(m); nx.push(m.id); }
      cur = nx;
    }
  }
  const lTotal = lround;
  M.filter((m) => m.bracket === 'L').forEach((m) => { const left = M.filter((x) => x.bracket === 'L' && x.round === m.round).length; m.label = m.round === lTotal ? 'Losers final' : 'Losers round ' + m.round + (left > 1 ? ' · Match ' + (m.slot + 1) : ''); });
  M.push({ id: 'GF', round: 1, slot: 0, bracket: 'F', label: 'Grand final', a: { from: W.final, take: 'W' }, b: { from: cur[0], take: 'W' } });
  if (reset) M.push({ id: 'GF2', round: 2, slot: 0, bracket: 'F', label: 'Grand final, reset', resetOf: 'GF', a: { from: 'GF', take: 'W' }, b: { from: 'GF', take: 'L' } });
  return { matches: M, final: reset ? 'GF2' : 'GF', wRounds: k, lRounds: lTotal };
}
function sideClub_(T, side) {
  if (!side) return null;
  if (side.club != null) return side.club;
  const m = T.matches.find((x) => x.id === side.from); if (!m || !m.winner) return null;
  return side.take === 'L' ? m.loser : m.winner;
}
// Byes advance; a reset final is dropped when the winners-bracket champ wins the first grand final.
function settle_(T) {
  for (let pass = 0; pass < 60; pass++) {
    let changed = false;
    for (const m of T.matches) {
      if (m.winner || m.void) continue;
      if (T.lbHold && m.bracket === 'L' && m.round === 1) continue;   // waits for the star re-pairing (lbReseed_)
      if (m.resetOf) { const gf = T.matches.find((x) => x.id === m.resetOf); if (gf && gf.winner && gf.winner === sideClub_(T, gf.a)) { m.void = true; changed = true; continue; } }
      // A losers-bracket slot fed by a bye's "loser" is empty: the other side walks through.
      const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
      if (a == null || b == null) continue;
      if (a === BYE || b === BYE) { m.winner = a === BYE ? b : a; m.loser = a === BYE ? a : b; m.bye = true; changed = true; }
    }
    if (!changed) break;
  }
}
function champion_(T) {
  if (T.fmt === 'double') {
    const gf = T.matches.find((m) => m.id === 'GF'), f2 = T.matches.find((m) => m.id === 'GF2');
    if (!gf || !gf.winner) return null;
    if (!f2) return gf.winner;
    if (f2.void) return gf.winner;
    return f2.winner || null;
  }
  const f = T.matches.find((m) => m.id === T.final); return f && f.winner > 0 ? f.winner : null;
}
// One owner, however they signed in: Discord ID first, then SmallBall owner name, then Discord name, then Google sign-in.
function ownerKey_(x) { const id = norm_(x.DiscordID); return /^\d{15,21}$/.test(id) ? 'd' + id : lc_(x.Owner) ? 'o' + lc_(x.Owner) : lc_(x.Discord) ? 'n' + lc_(x.Discord) : 'e' + (lc_(x.Email) || String(x.ClubID)); }
function seededEntrants_(entrants, C) {
  const how = lc_(C.SEEDING), e = entrants.slice();
  if (how === 'stars') e.sort((a, b) => (Number(b.Stars) || 0) - (Number(a.Stars) || 0) || new Date(a.Joined) - new Date(b.Joined));
  else if (how === 'random') {
    // Random seeding is redrawn whenever the field changes (a new entry, a swap, a withdrawal), with the same
    // nudges as the real draw, and kept: the preview shows it, and it's the bracket that gets drawn.
    const ids = e.map((x) => Number(x.ClubID)), pr = props_();
    let ord = []; try { ord = JSON.parse(pr.getProperty('SEED_ORDER') || '[]'); } catch (x) { ord = []; }
    const sig = 'v3|' + e.map((x) => x.ClubID + ':' + norm_(x.Stars) + ':' + ownerKey_(x)).sort().join(',');   // v2: redraw once with the better search   // stars or owner fixed by hand: redraw too
    if (!(ord.length === ids.length && ids.every((c) => ord.indexOf(c) >= 0)) || pr.getProperty('SEED_SIG') !== sig) {
      ord = ids.length >= 2 ? createTournament_(e, C, true).seeds.map((x) => x.club) : ids;
      pr.setProperty('SEED_ORDER', JSON.stringify(ord)); pr.setProperty('SEED_SIG', sig);
    }
    e.sort((a, b) => ord.indexOf(Number(a.ClubID)) - ord.indexOf(Number(b.ClubID)));
  }
  else e.sort((a, b) => new Date(a.Joined) - new Date(b.Joined));
  return e;
}
function createTournament_(entrants, C, fresh) {
  const how = lc_(C.SEEDING), e = entrants.slice();
  // The random seeds already shown on the preview (drawn at the last sign-up) are the ones used.
  if (how === 'random' && !fresh) {
    let ord = []; try { ord = JSON.parse(props_().getProperty('SEED_ORDER') || '[]'); } catch (x) { ord = []; }
    const ids = e.map((x) => Number(x.ClubID));
    if (ord.length === ids.length && ids.every((c) => ord.indexOf(c) >= 0)) {
      e.sort((a, b) => ord.indexOf(Number(a.ClubID)) - ord.indexOf(Number(b.ClubID)));
      return createTournament_(e, Object.assign({}, C, { SEEDING: 'signup-kept' }), true);
    }
  }
  if (how === 'stars') e.sort((a, b) => (Number(b.Stars) || 0) - (Number(a.Stars) || 0) || new Date(a.Joined) - new Date(b.Joined));
  else if (how === 'random') { for (let i = e.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const x = e[i]; e[i] = e[j]; e[j] = x; } }
  else if (how !== 'signup-kept') e.sort((a, b) => new Date(a.Joined) - new Date(b.Joined));
  const clubs = e.map((x) => Number(x.ClubID));
  let fmt = lc_(C.FORMAT) === 'single' ? 'single' : 'double';
  if (fmt === 'double' && clubs.length < 3) fmt = 'single';
  const T = { fmt, seeds: e.map((x, i) => ({ club: Number(x.ClubID), seed: i + 1 })), created: Date.now(), wave: 0, matches: [], final: null };
  const build = (cl) => (fmt === 'double' ? buildDouble_(cl, lc_(C.GRAND_FINAL_RESET) !== 'no') : buildSingle_(cl, {}));
  let built = build(clubs);
  // Random seeding, with two nudges: an owner with more than one club gets them spread apart (they meet as late
  // as possible), and first games pair clubs of similar stars (the low-star clubs play each other, not the giants).
  if (how === 'random') {
    const own = {}, stars = {}; e.forEach((x) => { const k = ownerKey_(x); (own[k] = own[k] || []).push(Number(x.ClubID)); stars[Number(x.ClubID)] = Number(x.Stars) || 0; });
    const pairs = []; Object.keys(own).forEach((k) => { const c = own[k]; for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) pairs.push([c[i], c[j]]); });
    // With byes, the first-round games are play-ins: they go to the lowest-star clubs (the bigger clubs get the byes).
    const sortedSt = clubs.map((c) => stars[c] || 0).sort((a, b) => a - b);
    const playIn = (b) => { const ps = []; b.matches.forEach((m) => { if (m.bracket === 'W' && m.round === 1 && m.a.club > 0 && m.b.club > 0) ps.push(m.a.club, m.b.club); });
      if (!ps.length || ps.length === clubs.length) return 0; const cut = sortedSt[ps.length - 1]; return ps.reduce((t, c) => t + Math.max(0, (stars[c] || 0) - cut), 0); };
    const cost = (cl, b) => (pairs.length ? meetScore_(b.matches, pairs) * 1000 : 0) + playIn(b) * 100 + firstGap_(b, cl, fmt, stars);
    let best = { cl: clubs, b: built, score: cost(clubs, built) };
    for (let t = 0; t < 300 && best.score > 0; t++) {
      const cl = clubs.slice(); for (let i = cl.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const x = cl[i]; cl[i] = cl[j]; cl[j] = x; }
      const b = build(cl), sc = cost(cl, b);
      if (sc < best.score) best = { cl, b, score: sc };
    }
    // Then polish: swap two seeds whenever that helps, until no swap does (or time's up).
    const t0 = Date.now();
    for (let pass = 0, better = true; better && pass < 6 && best.score > 0 && Date.now() - t0 < 12000; pass++) {
      better = false;
      for (let i = 0; i < best.cl.length && Date.now() - t0 < 12000; i++) for (let j = i + 1; j < best.cl.length; j++) {
        const cl = best.cl.slice(); const x = cl[i]; cl[i] = cl[j]; cl[j] = x;
        const b = build(cl), sc = cost(cl, b);
        if (sc < best.score) { best = { cl, b, score: sc }; better = true; }
      }
    }
    clubs.splice(0, clubs.length, ...best.cl); built = best.b;
    T.seeds = clubs.map((c, i) => ({ club: c, seed: i + 1 }));
  }
  Object.assign(T, built);
  if (fmt === 'double') T.lbHold = true;   // losers round 1 gets re-paired by stars after the first round
  settle_(T);
  return T;
}
// Star gaps in everyone's first game (after byes): a club waiting on a first-round winner counts the gap to both.
function firstGap_(b, cl, fmt, stars) {
  const T = { fmt, seeds: cl.map((c, i) => ({ club: c, seed: i + 1 })), matches: JSON.parse(JSON.stringify(b.matches)), final: b.final };
  settle_(T);
  let g = 0;
  T.matches.forEach((m) => {
    if (m.winner || m.void || m.bracket !== 'W') return;
    const x = sideClub_(T, m.a), y = sideClub_(T, m.b);
    if (x > 0 && y > 0) { const d = (stars[x] || 0) - (stars[y] || 0); g += d * d; return; }
    const one = x > 0 ? x : y > 0 ? y : 0, other = x > 0 ? m.b : m.a;
    if (one && other && other.from) { const f = T.matches.find((z) => z.id === other.from); if (f && !f.winner) [sideClub_(T, f.a), sideClub_(T, f.b)].forEach((z) => { if (z > 0) { const d = (stars[one] || 0) - (stars[z] || 0); g += d * d / 2; } }); }
  });
  return g;
}
// How early same-owner clubs could meet: for every match, which clubs could be on each side and how many games
// deep it is. Each pair scores more the earlier they could meet (0 = only in the last game or never).
function meetScore_(matches, pairs) {
  const by = {}; matches.forEach((m) => { by[m.id] = m; });
  const memo = {};
  const info = (id) => {
    if (memo[id]) return memo[id];
    const m = by[id], side = (sd) => (sd.from ? { set: info(sd.from).all, d: info(sd.from).d } : { set: sd.club > 0 ? [sd.club] : [], d: 0 });
    const a = side(m.a), b = side(m.b);
    return (memo[id] = { a: a.set, b: b.set, all: a.set.concat(b.set), d: 1 + Math.max(a.d, b.d) });
  };
  const all = matches.map((m) => info(m.id)), deep = Math.max.apply(null, all.map((x) => x.d));
  let score = 0;
  pairs.forEach(([x, y]) => {
    let first = deep + 1;
    all.forEach((m) => { if ((m.a.indexOf(x) >= 0 && m.b.indexOf(y) >= 0) || (m.a.indexOf(y) >= 0 && m.b.indexOf(x) >= 0)) first = Math.min(first, m.d); });
    score += Math.pow(Math.max(0, deep - first), 2);
  });
  return score;
}

// ===================== State =====================
function stateGet_() {
  const v = sheet_(SHEETS.STATE).getRange(1, 1).getValue();
  if (!v) return null; try { return JSON.parse(v); } catch (e) { return null; }
}
function stateSet_(T) { sheet_(SHEETS.STATE).getRange(1, 1).setValue(T ? JSON.stringify(T) : ''); }
function entrantMap_() {
  const m = {}; entrants_().rows.forEach((r) => { if (r.Status !== 'Withdrawn') { r.Name = dn_(r); m[Number(r.ClubID)] = r; } });
  const T = stateGet_();   // a scramble's teams answer to their team ID too
  if (T && T.teams) Object.keys(T.teams).forEach((k) => { const tm = T.teams[k]; m[Number(k)] = { Club: teamClubs_(m, tm), Discord: teamName_(m, tm), Name: teamName_(m, tm), DiscordID: '', team: tm, Tags: tm.clubs.map((c) => tag_(m[c])).join(' & ') }; });
  return m;
}
const seedOf_ = (T, club) => { const s = T.seeds.find((x) => x.club === club); return s ? s.seed : 99; };
function nameOf_(E, T, club) { return who_(E, club, true); }
function plainName_(E, club) { const e = E[club]; return e ? norm_(e.Club) : 'TBD'; }

// ===================== SmallBall =====================
function clubGames_(clubId) {
  const r = UrlFetchApp.fetch('https://play.smallball.com/games/all?club=' + encodeURIComponent(clubId), { muteHttpExceptions: true, headers: { Accept: 'application/json' } });
  if (r.getResponseCode() !== 200) throw new Error('SmallBall answered ' + r.getResponseCode());
  return (JSON.parse(r.getContentText()).rows || []);
}
const watchUrl_ = (gid) => 'https://play.smallball.com/training?watch=' + gid;

// ===================== The clock: runs every minute =====================
// Free Google accounts get about 90 minutes of trigger run time a day, shared by every script you own (Hold the
// Hill too). So the clock wakes every minute but only works when something is due: it writes down when that
// is (NEXT_AT) and goes straight back to sleep until then. Reading one script property costs almost nothing.
// The one-minute clock: each tournament in turn (a sleeping one costs one property read).
function tick() {
  try { forfeitOnce348_(); } catch (e) { try { log_('system', 'ERROR (forfeit clean-up)', String(e && e.stack || e)); } catch (x) { } }
  try { cenCalOnce_(); } catch (e) { try { log_('system', 'ERROR (Cen-Cal add)', String(e && e.stack || e)); } catch (x) { } }
  try { setupMinors_(); } catch (e) { try { log_('system', 'ERROR (Minor League setup)', String(e && e.stack || e)); } catch (x) { } }
  slots_().forEach((sl) => { try { withSlot_(sl, tickOne_); } catch (e) { try { withSlot_(sl, () => log_('system', 'ERROR (clock)', String(e && e.stack || e))); } catch (x) { } } });
  try { cfbTick_(); } catch (e) { try { log_('system', 'ERROR (CFB clock)', String(e && e.stack || e)); } catch (x) { } }
  try { lgTick_(); } catch (e) { try { log_('system', 'ERROR (League clock)', String(e && e.stack || e)); } catch (x) { } }
  try { odTick_(); } catch (e) { try { log_('system', 'ERROR (On Deck)', String(e && e.stack || e)); } catch (x) { } }   // ⚾ On Deck emails
  try { const sp = PropertiesService['getScriptProperties'](); if (!sp.getProperty('DESK_NOW_361')) { sp.setProperty('DESK_NOW_361', String(Date.now())); const d = deskReport_(), to = deskTo_(); lgSendMail_(to, '🗂 Desk report (now): ' + d.readers + ' readers · ' + d.bugs + ' to look at', d.html, '', 'SmallBall.club desk'); log_('system', 'Desk report', 'sent once on request (v3.70)'); } } catch (e) { try { log_('system', 'ERROR (desk report)', String(e && e.stack || e)); } catch (x) { } }   // 🗂 one-time send (Slip, Dec 14: "Send desk report now")
  try { const sp = PropertiesService['getScriptProperties'](); if (!sp.getProperty('MAIL_FORCED_357')) { sp.setProperty('MAIL_VIA', 'bot'); sp.setProperty('MAIL_FORCED_357', String(Date.now())); log_('system', 'Email', 'switched to alerts@smallball.club (one-time, v3.57)'); } } catch (e) { }   // 📧 Slip, Dec 13: force the switch on once
  try { deskTick_(); } catch (e) { try { log_('system', 'ERROR (desk report)', String(e && e.stack || e)); } catch (x) { } }   // 🗂 Slip's daily desk report
  try { ruTick_(); } catch (e) { try { log_('system', 'ERROR (Round-Up)', String(e && e.stack || e)); } catch (x) { } }   // ☀ Morning Round-Up
  try { chTick_(); } catch (e) { try { log_('system', 'ERROR (Challenged)', String(e && e.stack || e)); } catch (x) { } }   // ⚔ Challenged emails
  try { tpTick_(); } catch (e) { try { log_('system', 'ERROR (TP alerts)', String(e && e.stack || e)); } catch (x) { } }   // 🔋 TP alerts (v3.61)
  try { hlTick_(); } catch (e) { try { log_('system', 'ERROR (Hill Round-Up)', String(e && e.stack || e)); } catch (x) { } }   // ⛰️ Hill Round-Up (v4.17)
  const vsp = PropertiesService['getScriptProperties']();
  try { const why = vaultTick_(false); if (why) vsp.setProperty('VAULT_LAST_ERR', why); else vsp.deleteProperty('VAULT_LAST_ERR'); }
  catch (e) { vsp.setProperty('VAULT_LAST_ERR', 'Error: ' + String(e && e.stack || e).slice(0, 400)); vsp.setProperty('VAULT_NEXT', String(Date.now() + 10 * 60000)); }
}
function tickOne_() {
  const pr = props_();
  const nextAt = Number(pr.getProperty('NEXT_AT') || 0), retries = pr.getProperty('RETRY_POSTS');
  const pageNew = pr.getProperty('PAGE_VER_DONE') !== PAGE_DATA_VER_;   // a new page version republishes at once, even mid-tournament
  const redo = Number(pr.getProperty('GH_DIRTY') || 0), pageRedo = redo > 0 && Date.now() >= redo;   // v4.39: the last bracket save didn't reach GitHub
  if (Date.now() < nextAt && (!retries || retries === '[]') && !pageNew && !pageRedo && !peek_(pr)) return;
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return;
  try {
    CFG_CACHE = null;
    try { scr2Once_(pr); } catch (e) { log_('system', 'ERROR (Scramble #2 setup)', String(e && e.stack || e)); }
    if (pageNew) { try { if (stateGet_()) snapshot_(); pr.setProperty('PAGE_VER_DONE', PAGE_DATA_VER_); } catch (e) { log_('system', 'ERROR (page republish)', String(e && e.stack || e)); }
      pr.deleteProperty('NEXT_AT'); }   // a new version also wakes the tournament: anything the new code would do happens now
    else if (pageRedo) { try { snapshot_(); } catch (e) { log_('system', 'ERROR (page retry)', String(e && e.stack || e)); } }
    try { if (!pr.getProperty('ANNOUNCE486_V412')) { const CA = cfg_(), clA = when_(CA.SIGNUP_CLOSE, CA);   // Dec 18 (Slip): "Push some announcements to the slow pitch Channel"
      if (lc_(CA.PACE) === 'slowpitch' && !(Number(CA.MAX_STARS) < 10)) { pr.setProperty('ANNOUNCE486_V412', '1');
        if (!stateGet_() && clA && Date.now() < clA) {
          const cnt = () => entrants_().rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID)).length, nMaj = cnt();
          let nMin = null; slots_().forEach((sl) => { if (sl === CUR_ || nMin != null) return; withSlot_(sl, () => { const X = cfg_(); if (lc_(X.PACE) === 'slowpitch' && Number(X.MAX_STARS) < 10 && !stateGet_()) nMin = cnt(); }); });
          CFG_CACHE = null; const sec = Math.round(clA / 1000), clubs = (n) => n == null ? '' : ': **' + n + ' club' + (n === 1 ? '' : 's') + '** in so far';
          post_('🏷️ **Meet the SBTC Slow Pitch Major League** ⚾\n\nThe main Slow Pitch has a new name so it\'s clear next to the Minor League. Same tournament, same bracket page.\n🏆 **Major League:** 7★ and up\n🌱 **Minor League:** 6★ and under\n\n👥 **Two clubs per owner, per league.** That now counts every club you own on SmallBall, however you signed it up (Discord, the web page or email). A third sign-up gets turned away, and if you have more than two in at the draw, your first two sign-ups play. Want a different one to sit out? `/withdraw` it before the draw.');
          post_('⚾ **Season 486 Slow Pitch starts tomorrow morning!** 🐢\n\nBoth brackets are drawn at <t:' + sec + ':t> your time (9 AM Eastern, <t:' + sec + ':R>), and round 1 opens 5 minutes later.\n🏆 **SBTC Slow Pitch Major League** (7★ and up)' + clubs(nMaj) + '\n🌱 **SBTC Slow Pitch Minor League** (6★ and under)' + clubs(nMin) + '\n\n⭐ Your stars at the draw decide which bracket you play in. Sign up where you fit now and we\'ll move you if they change.\n\n✍️ **Not in yet? There\'s still time:**\n• In Discord: `/signup` or tap **🏆 Sign me up**\n• On the web: <https://smallball.club/signup>\n\n📺 All brackets: <https://smallball.club/tournaments/>\nGood luck, have fun, and play your games! 🐶');
          log_('system', '📣 Season 486 announcements', 'posted (Major ' + nMaj + ', Minor ' + nMin + ')');
        } } } } catch (e) { log_('system', 'ERROR (486 announcements)', String(e && e.stack || e)); }
    try { if (!pr.getProperty('MAJOR_NAME_V411')) { pr.setProperty('MAJOR_NAME_V411', '1'); const C9 = cfg_();   // Dec 18 (Slip): "Add the word Major to the regular slow pitch"
      if (lc_(C9.PACE) === 'slowpitch' && !(Number(C9.MAX_STARS) < 10) && norm_(C9.TOURNEY_NAME) === 'SBTC Weekly Slow Pitch Tournament') {
        setCfg_('TOURNEY_NAME', 'SBTC Slow Pitch Major League'); CFG_CACHE = null; log_('system', '🏷️ Renamed', 'SBTC Weekly Slow Pitch Tournament → SBTC Slow Pitch Major League');
        try { snapshot_(); } catch (e) { } } } } catch (e) { log_('system', 'ERROR (Major name)', String(e && e.stack || e)); }
    try { if (!pr.getProperty('SEASON9_V371')) { pr.setProperty('SEASON9_V371', '1'); const C8 = cfg_(), cl8 = when_(C8.SIGNUP_CLOSE, C8), ns8 = seasonStartNext_();   // Dec 14 (Slip): this round's Slow Pitch sign-ups stay open until 9 AM ET the morning after the season change
      if (lc_(C8.PACE) === 'slowpitch' && lc_(C8.REPEAT_WEEKLY) === 'yes' && !stateGet_() && cl8 && ns8) { const to = nineEtAfter_(ns8);
        if (to > cl8) { const tz8 = tz_(C8); setCfg_('SIGNUP_CLOSE', fmtCfg_(to, tz8)); setCfg_('START', fmtCfg_(to + 5 * 60000, tz8)); setCfg_('CARRIED', 'yes'); CFG_CACHE = null;
          log_('system', '🗓 Sign-ups extended', 'to ' + new Date(to).toISOString());
          post_('⏳ **' + esc_(C8.TOURNEY_NAME) + '**: sign-ups now stay open until **' + ts_(to) + '** (' + tsR_(to) + '), the morning after the new SmallBall season starts. Your stars then decide main Slow Pitch or Minor League.' + linksLine_(cfg_()));
          try { snapshot_(); } catch (e) { } } } } } catch (e) { log_('system', 'ERROR (sign-ups to 9 AM)', String(e && e.stack || e)); }
    try { if (!pr.getProperty('SEASON_V369')) { pr.setProperty('SEASON_V369', '1'); const C7 = cfg_();   // Dec 14 (Slip): Slow Pitch once a season, no auto re-sign-up
      if (lc_(C7.PACE) === 'slowpitch' && lc_(C7.REPEAT_WEEKLY) === 'yes') { setCfg_('REPEAT_SEASON', 'yes'); setCfg_('REPEAT_CARRY', 'no'); if (!(Number(C7.REPEAT_HOURS) > 0)) setCfg_('REPEAT_HOURS', 48); CFG_CACHE = null; log_('system', '🗓 Once a season', 'on; carry-over off'); } } } catch (e) { log_('system', 'ERROR (once a season)', String(e && e.stack || e)); }
    try { if (!pr.getProperty('H48_V301')) { pr.setProperty('H48_V301', '1'); const C6 = cfg_();   // Dec 1: weekly Slow Pitch restarts 48 h after the champion (was 24)
      if (lc_(C6.PACE) === 'slowpitch' && lc_(C6.REPEAT_WEEKLY) === 'yes') { setCfg_('REPEAT_HOURS', 48); CFG_CACHE = null;
        if (lc_(C6.CARRIED) === 'yes' && !stateGet_()) {   // the open restart (Minor League #2) gets the extra 24 h too
          const tz = tz_(C6), cl = when_(C6.SIGNUP_CLOSE, C6) + SP_DAY_, st = when_(C6.START, C6) + SP_DAY_;
          setCfg_('SIGNUP_CLOSE', fmtCfg_(cl, tz)); setCfg_('START', fmtCfg_(st, tz)); CFG_CACHE = null;
          post_('⏳ **' + esc_(C6.TOURNEY_NAME) + '**: sign-ups now stay open **48 hours** after a champion is crowned. This one closes ' + ts_(cl) + ' (' + tsR_(cl) + '), then the bracket draws itself.' + linksLine_(cfg_()));
          try { snapshot_(); } catch (e) { } } } } } catch (e) { log_('system', 'ERROR (48 h)', String(e && e.stack || e)); }
    try { if (!pr.getProperty('MAJOR_V298')) { pr.setProperty('MAJOR_V298', '1'); const C5 = cfg_();   // Dec 1: the main Slow Pitch is for clubs above the Minor League
      if (lc_(C5.PACE) === 'slowpitch' && !(Number(C5.MAX_STARS) < 10) && !(Number(C5.MIN_STARS) > 0)) { setCfg_('MIN_STARS', 7); CFG_CACHE = null; } } } catch (e) { }
    try { if (!pr.getProperty('CARRY_V296')) { pr.setProperty('CARRY_V296', '1'); const C4 = cfg_();   // Dec 1: weekly Slow Pitch restarts 24 h after the champion, everyone carried over
      if (lc_(C4.PACE) === 'slowpitch' && lc_(C4.REPEAT_WEEKLY) === 'yes') { setCfg_('REPEAT_HOURS', 24); setCfg_('REPEAT_CARRY', 'yes'); CFG_CACHE = null; } } } catch (e) { }
    try { if (!pr.getProperty('MAIN2_V283')) { pr.setProperty('MAIN2_V283', '1'); const C3 = cfg_();   // Nov 29: main weekly Slow Pitch allows 2 clubs per owner
      if (lc_(C3.PACE) === 'slowpitch' && !(Number(C3.MAX_STARS) < 10) && !stateGet_()) { setCfg_('MAX_PER_OWNER', 2); CFG_CACHE = null; try { snapshot_(); } catch (e) { } } } } catch (e) { }
    try { if (!pr.getProperty('MINOR_V282')) { pr.setProperty('MINOR_V282', '1'); const C2 = cfg_();   // Nov 29: the Minor League waits for 4 clubs, 2 per owner
      if (lc_(C2.PACE) === 'slowpitch' && Number(C2.MAX_STARS) < 10 && !stateGet_()) { if (norm_(C2.MIN_CLUBS) === '') setCfg_('MIN_CLUBS', 4); setCfg_('MAX_PER_OWNER', 2); CFG_CACHE = null; try { snapshot_(); } catch (e) { } } } } catch (e) { }
    try { if (!pr.getProperty('MIN8_V281')) { pr.setProperty('MIN8_V281', '1'); const C1 = cfg_();   // Nov 29: the main weekly Slow Pitch waits for 8 clubs
      if (lc_(C1.PACE) === 'slowpitch' && !(Number(C1.MAX_STARS) < 10) && norm_(C1.MIN_CLUBS) === '' && !stateGet_()) { setCfg_('MIN_CLUBS', 8); CFG_CACHE = null; } } } catch (e) { }
    try { if (!pr.getProperty('STROKE_V274')) { pr.setProperty('STROKE_V274', '1'); const C0 = cfg_();   // Nov 29: 2 strokes a star, 12 max
      if (String(C0.STROKE_HCP_RATE) === '3') setCfg_('STROKE_HCP_RATE', 2); if (String(C0.STROKE_HCP_MAX) === '18') setCfg_('STROKE_HCP_MAX', 12); CFG_CACHE = null; } } catch (e) { }
    try { flushRetries_(); } catch (e) { log_('system', 'ERROR (retries)', String(e && e.stack || e)); }
    const C = cfg_(), t = Date.now();
    let T = stateGet_();
    if (!T && isScr_(C)) ensurePartnerItem_(C);
    // The ✅ health check runs by itself once per tournament, 6 hours before sign-ups close.
    const hk = slugOf_(C), hclose = when_(C.SIGNUP_CLOSE, C);
    if ((!T || !T.done) && hclose && t >= hclose - 6 * 3600e3 && pr.getProperty('HEALTH_RAN') !== hk) { pr.setProperty('HEALTH_RAN', hk); try { autoHealth_(C); } catch (e) { log_('system', 'ERROR (health)', String(e && e.stack || e)); } }
    if (!T) {
      const close = when_(C.SIGNUP_CLOSE, C);
      const preClose = lc_(C.REPEAT_SEASON) === 'yes' && close && t >= close - 15 * 60000 && t < close && pr.getProperty('PRESTARS') !== String(close);   // 🗓 v3.70: one fresh read before the close, while the other one still takes moves
      if (preClose) pr.setProperty('PRESTARS', String(close));
      try { liveStars_(!!(close && (t >= close || preClose))); } catch (e) { log_('system', 'ERROR (stars)', String(e && e.stack || e)); }
      try { nameSync_(true); } catch (e) { log_('system', 'ERROR (names)', String(e && e.stack || e)); }
      if (close && t >= close) drawBracket_();
      try { flushLog_(); } catch (e) { }
      T = stateGet_(); if (!T) pr.deleteProperty('PEEK');
      // Sign-ups snapshot themselves as they come in; nothing else happens until sign-ups close.
      if (!T) {
        // A Config change (prizes, times...) reaches the bracket page on the next check.
        const h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(C) + PAGE_DATA_VER_));   // a new script version republishes too
        if (pr.getProperty('CFG_HASH') !== h) { try { snapshot_(); pr.setProperty('CFG_HASH', h); } catch (e) { log_('system', 'ERROR (snapshot)', String(e && e.stack || e)); } }
        pr.setProperty('NEXT_AT', String(close && t < close ? Math.min(close, t + 30 * 60000, lc_(C.REPEAT_SEASON) === 'yes' && t < close - 15 * 60000 ? close - 14 * 60000 : Infinity) : t + 5 * 60000)); return; }
    }
    if (T.done) { pr.deleteProperty('PEEK'); try { flushLog_(); } catch (e) { } let rep = false; try { rep = repeatWeekly_(T, C); } catch (e) { log_('system', 'ERROR (weekly)', String(e && e.stack || e)); }
      pr.setProperty('NEXT_AT', String(t + (lc_(C.REPEAT_WEEKLY) === 'yes' && !rep ? 15 * 60000 : 6 * 3600e3))); return; }
    let changed = false;
    try { changed = detect_(T, C) || changed; } catch (e) { log_('system', 'ERROR (detect)', String(e && e.stack || e)); }
    changed = postDue_(T, C) || changed;
    // v2.33: no match clock. A bracket already running drops the deadlines of its open matches once.
    if (T.fmt !== 'scramble' && !T.noClock && !isSlow_(C, T)) { T.noClock = true; T.matches.forEach((m) => { if (m.openAt && !m.winner && !m.void) m.deadline = 0; }); changed = true; log_('system', 'No clock', 'open matches have no deadline now'); }
    changed = deadlines_(T, C) || changed;
    changed = waves_(T, C) || changed;
    if (!T.done) { try { if (nameSync_(false)) changed = true; } catch (e) { log_('system', 'ERROR (names)', String(e && e.stack || e)); } }
    if (!T.done && crownReady_(T)) { crown_(T, C); changed = true; }
    if (changed) stateSet_(T);
    if (changed || !pr.getProperty('NEXT_AT')) snapshot_(T);
    try { flushLog_(); } catch (e) { }
    pr.setProperty('NEXT_AT', String(nextWork_(T, C)));
    peekSet_(pr, T, C);
  } finally { lock.releaseLock(); }
}
// 👀 v4.39: between full checks, one quick look a minute at SmallBall's newest games (one read shared by every tournament,
// no Sheet work) wakes the tournament the moment a game it waits for starts, or a hidden score comes out.
// PEEK = { k: kinds, p: [[starter, opponent, from, until]], g: [game IDs whose score is still hidden] }.
let PEEK_ROWS_ = null;
function peek_(pr) {
  let P = null; try { P = JSON.parse(pr.getProperty('PEEK') || 'null'); } catch (e) { }
  if (!P || !((P.p || []).length || (P.g || []).length)) return false;
  if (!PEEK_ROWS_) { try { const r = UrlFetchApp.fetch('https://play.smallball.com/games/all', { muteHttpExceptions: true, headers: { Accept: 'application/json' } });
    PEEK_ROWS_ = r.getResponseCode() === 200 ? JSON.parse(r.getContentText()).rows || [] : []; } catch (e) { PEEK_ROWS_ = []; } }   // no answer: the full check still comes round
  return PEEK_ROWS_.some((x) => {
    if ((P.g || []).indexOf(String(x.game_id)) >= 0) return x.away_runs != null && x.home_runs != null;
    const ft = Date.parse(x.finished_at), a = String(x.away_team_id), h = String(x.home_team_id);
    return (P.k || []).indexOf(lc_(x.kind)) >= 0 && (P.u || []).indexOf(String(x.game_id)) < 0 && (P.p || []).some((q) => String(q[0]) === a && String(q[1]) === h && ft >= q[2] && (!q[3] || ft <= q[3]));
  });
}
function peekSet_(pr, T, C) {
  const P = { k: norm_(C.ALLOWED_KINDS || 'big').split(',').map(lc_).filter(String), p: [], g: [], u: [] };
  if (!T.done && T.fmt !== 'scramble') T.matches.forEach((m) => {
    if (!m.openAt || m.winner || m.void || m.flag) return;
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b), from = m.openAt - 120000, to = m.deadline || 0;
    if (!(a > 0 && b > 0)) return;
    if (isSlow_(C, T)) { const L = m.legs || {}; [['A', a, b], ['B', b, a]].forEach(([k, me, op]) => { if (!L[k]) P.p.push([me, op, from, to]); else if (L[k].ra == null) P.g.push(L[k].gid); }); }
    else if (!m.pend) P.p.push([a, b, from, to], [b, a, from, to]);
    else if (m.pend.ra == null) P.g.push(m.pend.gid);
    P.u = P.u.concat(m.used || []);   // a tie's first game can't wake the replay
  });
  pr.setProperty('PEEK', JSON.stringify(P));
}
// When the clock next has something to do: a wave starting, a result airing, a deadline, or (while a match
// is open with no game found yet) a look at SmallBall every 2 minutes.
function nextWork_(T, C) {
  const t = Date.now(), soon = [t + 30 * 60000];
  if (T.done) return lc_(C.REPEAT_WEEKLY) === 'yes' ? t + ((Number(C.REPEAT_HOURS) || 0) ? 11 : 61) * 60000 : t + 6 * 3600e3;   // weekly: wake for the repeat
  const start = when_(C.START, C); if (start > t) soon.push(start);
  if (isSlow_(C, T)) {
    if (start && t < start) soon.push(start + 30000);
    if (T.matches.some((m) => !m.winner && !m.void && !m.openAt && sideClub_(T, m.a) > 0 && sideClub_(T, m.b) > 0)) soon.push(t + 60000);   // a match is ready: open it
    T.matches.forEach((m) => { if (m.openAt && !m.winner && !m.void && !m.flag) { soon.push(m.deadline + 30000); const L = m.legs || {}; if (!(L.A && L.B)) soon.push(t + 5 * 60000); [L.A, L.B].forEach((x) => { if (x && !x.posted) soon.push(x.ra == null ? t + 5 * 60000 : x.airs + 15000); }); } });   // a hidden score: peek_ sees it come out, this is the backstop
    return Math.max(t + 50000, Math.min.apply(null, soon.filter((x) => x > t - 1)));
  }
  for (const m of T.matches) {
    if (m.winner || m.void) continue;
    if (m.pend) soon.push(m.pend.ra == null ? t + 60000 : m.pend.airs);   // score still hidden: look again in a minute
    else if (m.openAt && !m.flag) { soon.push(t + 2 * 60000); if (m.deadline) soon.push(m.deadline); }
  }
  return Math.max(t + 50000, Math.min.apply(null, soon.filter((x) => x > t - 1)));
}
// Anything that changes the tournament from outside the clock wakes it on its next minute.
function wake_() { try { props_().deleteProperty('NEXT_AT'); } catch (e) { } }
function waveStart_(C, w) { return when_(C.START, C) + (w - 1) * waveMs_(C); }
function waveMs_(C) { return Math.max(15, Number(C.WAVE_MINUTES) || 60) * 60000; }
function currentWave_(C, t) { const s = when_(C.START, C); return t < s ? 0 : Math.floor((t - s) / waveMs_(C)) + 1; }

function drawBracket_() {
  const C = cfg_();
  try { ownerCap_(C); } catch (e) { log_('system', 'ERROR (per-owner limit)', String(e && e.stack || e)); }   // 👥 v4.11
  const E = entrants_().rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID));
  if (isScr_(C)) {
    const T = drawScramble_(C, E); if (!T) return;
    stateSet_(T);
    const et = entrants_(); et.rows.forEach((r) => { const id = Number(r.ClubID), s = T.seeds.find((x) => teamOf_(T, x.club).clubs.indexOf(id) >= 0);
      if (s) { r.Seed = s.seed; writeRow_(et, r); } else if (id === T.alt) { r.Status = 'Alternate'; writeRow_(et, r); } });
    try { if (norm_(C.FORM_ID)) FormApp.openById(norm_(C.FORM_ID)).setAcceptingResponses(false).setCustomClosedFormMessage('Sign-ups are closed. Follow the scramble in Discord!'); } catch (e) { }
    log_('system', 'Teams drawn', T.seeds.length + ' teams');
    scrDrawPost_(T, C);
    return;
  }
  // ⏳ MIN_CLUBS: still short at close? Move the start back a day (sign-ups stay open) and say so.
  const min = Math.max(2, Number(C.MIN_CLUBS) || 2), st0 = when_(C.START, C);
  if (E.length < min && min > 2 && st0) {
    let ns = st0; while (ns - SIGNUP_LEAD_MIN * 60000 <= Date.now()) ns += 864e5;
    setCfg_('START', fmtCfg_(ns, C.TZ || 'America/Denver')); CFG_CACHE = null;
    const cl = ns - SIGNUP_LEAD_MIN * 60000;
    log_('system', 'Sign-ups extended', E.length + ' of ' + min + ' clubs; start moved to ' + fmtCfg_(ns, C.TZ || 'America/Denver'));
    post_('⏳ **' + esc_(C.TOURNEY_NAME) + ': sign-ups extended.** We have **' + E.length + ' of the ' + min + ' clubs** we need, so the bracket waits a day. Sign-ups stay open until ' + ts_(cl) + ' (' + tsR_(cl) + '). Bring a friend: `/signup`' + linksLine_(C));
    try { snapshot_(); } catch (e) { }
    return;
  }
  if (E.length < 2) {
    if (!props_().getProperty('TOO_FEW_POSTED')) {
      props_().setProperty('TOO_FEW_POSTED', '1');
      post_('😬 Only ' + E.length + ' club' + (E.length === 1 ? '' : 's') + ' signed up for the **' + esc_(C.TOURNEY_NAME) + '**, so there\'s no bracket yet. Sign-ups stay open: as soon as a second club joins, the bracket is drawn.' + linksLine_(C));
    }
    return;
  }
  const T = createTournament_(E, C);
  stateSet_(T);
  const et = entrants_(); et.rows.forEach((r) => { const s = T.seeds.find((x) => x.club === Number(r.ClubID)); if (s) { r.Seed = s.seed; writeRow_(et, r); } });
  try { if (norm_(C.FORM_ID)) FormApp.openById(norm_(C.FORM_ID)).setAcceptingResponses(false).setCustomClosedFormMessage('Sign-ups are closed. Follow the bracket in Discord!'); } catch (e) { }
  log_('system', 'Bracket drawn', T.seeds.length + ' clubs · ' + T.fmt);
  post_(drawnText_(T, C, entrantMap_()));
}
function drawnText_(T, C, Em) {
  if (isSlow_(C, T)) return spDrawnText_(T, C, Em);
  const start = when_(C.START, C);
  const firsts = T.matches.filter((m) => !m.winner && !m.void && sideClub_(T, m.a) > 0 && sideClub_(T, m.b) > 0);
  return ('# 🏆 The ' + esc_(C.TOURNEY_NAME) + ' bracket is set!\n' +
    '**' + T.seeds.length + ' clubs · ' + (T.fmt === 'double' ? 'double elimination (two losses and you\'re out)' : 'single elimination') + ' · BigLeague games only**\n\n' +
    '**Seeds**\n' + T.seeds.map((s) => s.seed + '. ' + tag_(Em[s.club]) + ' · ' + clubTxt_(Em[s.club])).join('\n') + '\n\n' +
    '**How it works**\n> Wave 1 starts ' + ts_(start) + ' (' + tsR_(start) + '). After that, **your next match opens the moment both clubs are known**. No clock: play it as soon as you can.\n' +
    '> When your match opens you\'ll be tagged here. **Either club can start the BigLeague game** (the ping has a one-click link for each side): sort out in chat who starts it. The sooner your result airs, the sooner your next match opens.\n' +
    '> The script finds the game on SmallBall by itself. Results post once the game has aired: **no spoilers**.\n' +
    '> Someone missing for a while? We give grace; if a match really stalls, the organizer decides. A tie: ' + (lc_(C.TIE_RULE) === 'higher seed' ? 'the higher seed moves on.' : 'play it again.') + '\n\n' +
    '**Wave 1** (' + firsts.length + ' match' + (firsts.length === 1 ? '' : 'es') + '):\n' + firsts.map((m) => '• ' + nameOf_(Em, T, sideClub_(T, m.a)) + ' vs ' + nameOf_(Em, T, sideClub_(T, m.b))).join('\n') +
    (T.matches.some((m) => m.bye && m.bracket === 'W' && m.round === 1) ? '\n-# Top seeds with a bye wait for the next wave.' : '') + linksLine_(C));
}

// 🐢 The Slow Pitch bracket-set post: the 24 hours up front.
function spDrawnText_(T, C, Em) {
  const start = when_(C.START, C);
  const firsts = T.matches.filter((m) => !m.winner && !m.void && sideClub_(T, m.a) > 0 && sideClub_(T, m.b) > 0);
  return '# 🏆 The ' + esc_(C.TOURNEY_NAME) + ' bracket is set!\n' +
    '**' + T.seeds.length + ' clubs · ' + (T.fmt === 'double' ? 'double elimination (two losses and you\'re out)' : 'single elimination') + ' · 🐢 Slow Pitch**\n\n' +
    '## ⏰ Every match gets 24 HOURS\n**Round 1 opens ' + ts_(start) + ' and closes ' + ts_(start + SP_DAY_) + ' (' + tsR_(start + SP_DAY_) + ').** After that, **your next match opens the moment your opponent is known**, with 24 hours from then.\n' +
    '> **Each club starts ONE BigLeague game** against its opponent (your ping has a one-click link). **Total runs over the two games wins.**\n' +
    '> **Skip your game inside the 24 hours and you\'re out.** Scores post as each game airs: no spoilers.\n\n' +
    '**Seeds**\n' + T.seeds.map((s) => s.seed + '. ' + tag_(Em[s.club]) + ' · ' + clubTxt_(Em[s.club])).join('\n') + '\n\n' +
    '**Round 1** (' + firsts.length + ' match' + (firsts.length === 1 ? '' : 'es') + '):\n' + firsts.map((m) => '• ' + nameOf_(Em, T, sideClub_(T, m.a)) + ' vs ' + nameOf_(Em, T, sideClub_(T, m.b))).join('\n') +
    (T.matches.some((m) => m.bye && m.bracket === 'W' && m.round === 1) ? '\n-# Top seeds with a bye play in Round 2.' : '') + linksLine_(C);
}
// Open matches as soon as they're ready. Wave 1 opens every first-round match at START; after that, a match
// opens the moment both clubs are known from results already posted (so nobody learns a result early), and
// gets its own window (WAVE_MINUTES) from that moment.
function waves_(T, C) {
  if (isSlow_(C, T)) { const rm = spRemind_(T, C); return spWaves_(T, C) || rm; }
  const t = Date.now(), start = when_(C.START, C);
  if (!start || t < start) return false;
  const win = waveMs_(C), E = entrantMap_(), opened = [], first = !(T.wave > 0);
  for (const m of T.matches) {
    if (m.winner || m.void || m.openAt) continue;
    if (T.lbHold && m.bracket === 'L' && m.round === 1) continue;
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    if (!(a > 0 && b > 0)) continue;
    m.openAt = first && t - start < 10 * 60000 ? start : t;
    // No clock (SmallBall's own challenge rules can hold a club up): a match stays open until it's played.
    // Scramble matches keep their window for the four games.
    m.deadline = T.fmt === 'scramble' && !isQuick_(C) ? Math.max(m.openAt + win, t + win * 0.75) : 0;
    opened.push(m);
  }
  if (!opened.length) return false;
  T.wave = (T.wave || 0) + 1; opened.forEach((m) => { m.wave = T.wave; });
  const line = (m) => {
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    // Either club can start the game: whoever's free first. Each gets a one-click link.
    const st = (me, op) => '[' + esc_(E[me] ? E[me].Club : me).replace(/[\[\]]/g, '') + '](<https://play.smallball.com/?sbx_as=' + me + '#/team/' + op + '>)';
    return '**' + esc_(m.label) + '** · play as soon as you can\n> ⚾ ' + nameOf_(E, T, a) + '\n> ⚾ ' + nameOf_(E, T, b) +
      '\n> 👉 Start it from either side: ' + st(a, b) + ' · ' + st(b, a) + ', then **Play** (not Exhibition)';
  };
  const head = first ? '## 🔔 Wave 1 is on! First pitch for the ' + esc_(C.TOURNEY_NAME) + '\n'
    : '## 🔔 ' + (opened.length === 1 ? 'Next match is ready' : opened.length + ' matches are ready') + '\n';
  if (T.fmt === 'scramble') post_((first ? '## ⛳ First tee time! The ' + esc_(C.TOURNEY_NAME) + ' is on\n' : '## ⛳ ' + (opened.length === 1 ? 'Next match is on the tee' : opened.length + ' matches are on the tee') + '\n') +
    opened.map((m) => scrLine_(T, m, E)).join('\n\n') + '\n-# Each link opens the other club with your club picked: hit **Play** (not Exhibition). ' + (isQuick_(C) ? '⚡ Quick Draw: no clock, play all four games as fast as you can.' : 'All four games inside ' + Math.round(win / 60000) + ' minutes.') + ' The script finds them on SmallBall.' + linksLine_(C));
  else post_(head + opened.map(line).join('\n') +
    '\n-# 🤝 Either club can start the BigLeague game: sort out in chat who starts it and play as soon as you can. No clock. The script finds the game on SmallBall.' + linksLine_(C));
  tAlerts_(T, C, E, opened);   // 📧 opt-in email alerts
  log_('system', first ? 'Wave 1' : 'Opened', opened.map((m) => m.id).join(', '));
  return true;
}

// ===================== ⚡ Quick Draw / 🐢 Slow Pitch =====================
// PACE (Config): quickdraw = no clock, play as fast as you can, either club starts (the Scramble too).
//                slowpitch = 24-hour rounds. Each club starts ONE BigLeague game against the other (two legs),
//                total runs wins. Results stay secret until the round closes, then post all at once.
// Blank PACE = the old way (Scramble keeps its match window), so tournaments set up before v2.47 don't change.
const SP_DAY_ = 24 * 36e5;
const isSlow_ = (C, T) => lc_((C || cfg_()).PACE) === 'slowpitch' && !(T && T.fmt === 'scramble') && !isScr_(C);
const isQuick_ = (C) => lc_((C || cfg_()).PACE) === 'quickdraw';
const spRound_ = (C, m) => Math.floor(((m.openAt || Date.now()) - when_(C.START, C)) / SP_DAY_) + 1;
// Open every match whose clubs are known, at the start of a 24-hour round (a late clock still opens it in the first 3 hours).
// A match that becomes ready during a round (its feeders finished early) waits for the next round.
// ⏰ 4 hours before a Slow Pitch round closes: tag every club that hasn't played its game yet (once per match).
function spRemind_(T, C) {
  const t = Date.now(), E = entrantMap_(), late = [];
  T.matches.forEach((m) => {
    if (!m.openAt || m.winner || m.void || !m.deadline || m.remind4 || t < m.deadline - 4 * 36e5 || t >= m.deadline) return;
    m.remind4 = t; const L = m.legs || {}, a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    if (!L.A && a > 0) late.push([a, b, m]); if (!L.B && b > 0) late.push([b, a, m]);
  });
  if (!late.length) return T.matches.some((m) => m.remind4 === t);
  const dl = late[0][2].deadline;
  post_('## ⏰ 4 hours left in this round\n**Round closes ' + ts_(dl) + ' (' + tsR_(dl) + ').** Still to play:\n' + late.map((x) => '> ⚾ ' + tag_(E[x[0]]) + ' (' + esc_(E[x[0]] ? E[x[0]].Club : x[0]) + ') vs ' + esc_(E[x[1]] ? E[x[1]].Club : x[1]) +
    ' · [start your game](<https://play.smallball.com/?sbx_as=' + x[0] + '#/team/' + x[1] + '>)').join('\n') + '\n-# Skip your game and you\'re out.' + linksLine_(C));
  return true;
}
// 🐢 Slow Pitch: Round 1 opens at START; after that every match opens the moment both its clubs are known, and each
// match gets its own 24 hours from when it opens.
// 🎰 The Hill sportsbook's odds for a match (same model as the Hill: one game's margin ≈ normal, 0.6 runs a star, 4.5-run spread, 4.5% vig).
function tbPhi_(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), q = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - q : q; }
function tbAm_(q) { q = Math.max(0.03, Math.min(0.97, q * 1.045)); const o = q >= 0.5 ? -100 * q / (1 - q) : 100 * (1 - q) / q; return Math.round(o / 5) * 5 || 100; }
const tbFo_ = (o) => (o > 0 ? '+' : '−') + Math.abs(o);
function tbOdds_(E, a, b, lead) {   // lead = a's run lead after game 1 (undefined before any game)
  const mu = 0.6 * ((Number(E[a] && E[a].Stars) || 0) - (Number(E[b] && E[b].Stars) || 0));
  const pm = lead === undefined ? tbPhi_(2 * mu / (4.5 * Math.SQRT2)) : tbPhi_((lead + mu) / 4.5), pg = tbPhi_(mu / 4.5);
  return { a: tbAm_(pm), b: tbAm_(1 - pm), ga: tbAm_(pg), gb: tbAm_(1 - pg) };
}
function tbLine_(T, C, E, m) {
  if (lc_(C.BET_LINES) === 'no') return '';
  const a = sideClub_(T, m.a), b = sideClub_(T, m.b), o = tbOdds_(E, a, b), n = (x) => esc_(E[x] ? E[x].Club : x);
  return '\n> 🎰 **Odds** · ' + n(a) + ' **' + tbFo_(o.a) + '** · ' + n(b) + ' **' + tbFo_(o.b) + '**' + (lc_(C.PACE) === 'slowpitch' ? ' · each game ' + tbFo_(o.ga) + ' / ' + tbFo_(o.gb) : '') + ' · `/bet`';
}
function spWaves_(T, C) {
  const t = Date.now(), start = when_(C.START, C);
  if (!start) return false;
  let ready = false;
  T.matches.forEach((m) => { if (!m.winner && !m.void && !m.openAt && !m.readyAt && sideClub_(T, m.a) > 0 && sideClub_(T, m.b) > 0) { m.readyAt = t; ready = true; } });
  if (t < start) return ready;
  T.noClock = true;
  const E = entrantMap_(), opened = [];
  for (const m of T.matches) {
    if (m.winner || m.void || m.openAt || !m.readyAt) continue;
    if (T.lbHold && m.bracket === 'L' && m.round === 1) continue;
    m.openAt = m.readyAt <= start ? start : t; m.deadline = m.openAt + SP_DAY_; m.legs = {}; opened.push(m);
  }
  if (!opened.length) return ready;
  T.wave = (T.wave || 0) + 1; opened.forEach((m) => { m.wave = T.wave; });
  const st = (me, op) => '[' + esc_(E[me] ? E[me].Club : me).replace(/[\[\]]/g, '') + ' starts its game](<https://play.smallball.com/?sbx_as=' + me + '#/team/' + op + '>)';
  const dl = opened[0].deadline, one = opened.length === 1;
  post_('## 🐢 ' + (one ? esc_(opened[0].label) + ' is open' : opened.length + ' matches are open') + ' · ' + esc_(C.TOURNEY_NAME) + '\n## ⏰ You have 24 HOURS to play\n**' + (one ? 'Closes ' : 'They close ') + ts_(dl) + ' (' + tsR_(dl) + ').** **Each club starts ONE BigLeague game** against its opponent: total runs over the two games wins.\n\n' +
    opened.map((m) => { const a = sideClub_(T, m.a), b2 = sideClub_(T, m.b);
      return '**' + esc_(m.label) + '**\n> ⚾ ' + nameOf_(E, T, a) + '\n> ⚾ ' + nameOf_(E, T, b2) + '\n> 👉 ' + st(a, b2) + ' · ' + st(b2, a) + tbLine_(T, C, E, m); }).join('\n') +
    '\n-# Each game\'s score posts as soon as it airs, and a match is decided the moment both games are in. Your next match opens the moment your opponent is known. Skip your game and you\'re out. Tie on total runs: road runs (runs in the game you started), then the higher seed.' + linksLine_(C));
  tAlerts_(T, C, E, opened);   // 📧 opt-in email alerts
  log_('system', 'Slow Pitch matches opened', opened.map((m) => m.id).join(', '));
  return true;
}
// Find each club's game (the first BigLeague game it started against its opponent inside the round), post each score once
// it has aired, and decide the match as soon as both games are in.
function spDetect_(T, C) {
  const open = T.matches.filter((m) => m.openAt && !m.winner && !m.void && !m.flag && m.legs);
  if (!open.length) return false;
  const kinds = norm_(C.ALLOWED_KINDS || 'big').split(',').map(lc_).filter(String), E = entrantMap_(), used = {}, t = Date.now(), delay = Math.max(0, Number(C.POST_DELAY_MINUTES) || 0) * 60000;
  T.matches.forEach((m) => { const L = m.legs || {}; [L.A, L.B].forEach((x) => { if (x) used[x.gid] = 1; }); (m.used || []).forEach((g) => { used[g] = 1; }); });
  let changed = false;
  for (const m of open) {
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    if (!m.legs.A || !m.legs.B || m.legs.A.ra == null || m.legs.B.ra == null) {
      let rows = null; try { rows = clubGames_(a); } catch (e) { log_('system', 'SmallBall error', String(e.message || e)); }
      // v4.39: a game found while it aired: is its score out yet? Out = it has aired, so it posts now.
      ['A', 'B'].forEach((k) => { const x = m.legs[k]; if (!x || x.ra != null) return;
        const g = (rows || []).find((y) => String(y.game_id) === x.gid);
        if (g && g.away_runs != null && g.home_runs != null) { const aw = String(g.away_team_id) === String(a);
          x.ra = Number(aw ? g.away_runs : g.home_runs); x.rb = Number(aw ? g.home_runs : g.away_runs); x.airs = Math.min(x.airs, t); changed = true; log_('system', 'Score in', m.id + ' ' + k + ' game ' + x.gid); }
        else if (rows && t > x.at + 3 * 36e5 && !x.late) { x.late = true; changed = true; log_('system', 'Score still hidden', m.id + ' ' + k + ' game ' + x.gid + ' started over 3 hours ago and SmallBall still shows no score. The match waits; settle it from the menu if it never comes.'); } });
      const games = (rows || []).filter((g) => { const ft = Date.parse(g.finished_at), ids = [String(g.away_team_id), String(g.home_team_id)];
        return ids.indexOf(String(a)) >= 0 && ids.indexOf(String(b)) >= 0 && kinds.indexOf(lc_(g.kind)) >= 0 && ft >= m.openAt - 120000 && ft <= m.deadline && !used[String(g.game_id)]; })
        .sort((x, y) => Date.parse(x.finished_at) - Date.parse(y.finished_at));
      [['A', a], ['B', b]].forEach(([k, starter]) => {
        if (m.legs[k]) return;
        const g = games.find((x) => String(x.away_team_id) === String(starter) && !used[String(x.game_id)]); if (!g) return;
        const aAway = String(g.away_team_id) === String(a), at = Date.parse(g.finished_at), hid = g.away_runs == null || g.home_runs == null;   // hidden = still airing
        m.legs[k] = { gid: String(g.game_id), ra: hid ? null : Number(aAway ? g.away_runs : g.home_runs), rb: hid ? null : Number(aAway ? g.home_runs : g.away_runs), at, airs: at + delay };
        used[m.legs[k].gid] = 1; changed = true;
        log_('system', 'Leg found', m.id + ' ' + k + ' game ' + g.game_id);
        post_('📡 ' + who_(E, starter, false) + (hid ? ' started its game in **' : ' played its game in **') + esc_(m.label) + '** · [watch it' + (hid ? ' live' : '') + '](<' + watchUrl_(g.game_id) + '>)\n-# The score posts ' + (hid ? 'as soon as the game ends, around ' + ts_(m.legs[k].airs) + '.' : ts_(m.legs[k].airs) + ', once it has aired.'));
      });
    }
    // 📺 Scores, in the order the games aired.
    const L = m.legs, aired = ['A', 'B'].filter((k) => L[k] && !L[k].posted && L[k].ra != null && L[k].airs <= t).sort((x, y) => L[x].airs - L[y].airs);
    aired.forEach((k) => {
      const g = L[k], starter = k === 'A' ? a : b, other = starter === a ? b : a, n = ['A', 'B'].filter((x) => L[x] && L[x].posted).length + 1;
      g.posted = true; changed = true;
      const line = '📺 **' + esc_(m.label) + ' · game ' + n + '** (' + esc_(E[starter] ? E[starter].Club : starter) + ' started): **' + esc_(E[a] ? E[a].Club : a) + ' ' + g.ra + ', ' + esc_(E[b] ? E[b].Club : b) + ' ' + g.rb + '**';
      if (n === 1) {
        const sa = g.ra, sb = g.rb, lead = sa === sb ? 'All square at ' + sa + '–' + sb : (sa > sb ? nm_(E, a) : nm_(E, b)) + ' leads **' + Math.max(sa, sb) + '–' + Math.min(sa, sb) + '** on total runs';
        const ol = lc_(C.BET_LINES) === 'no' ? null : tbOdds_(E, a, b, sa - sb);
        post_(line + '\n> ' + lead + ' heading into ' + nm_(E, other) + '\'s game, due by ' + ts_(m.deadline) + '.' +
          (ol ? '\n> 📈 **Match odds now** · ' + esc_(E[a] ? E[a].Club : a) + ' **' + tbFo_(ol.a) + '** · ' + esc_(E[b] ? E[b].Club : b) + ' **' + tbFo_(ol.b) + '** · ' + nm_(E, other) + '\'s game alone ' + tbFo_(other === b ? ol.gb : ol.ga) + ' · `/bet` until that game is found' : ''));
      } else post_(spDecide_(T, m, C, E, line));
    });
  }
  return changed;
}
// Decide one match from its two games (or the missing one). Returns the post.
function spDecide_(T, m, C, E, lead) {
  const a = sideClub_(T, m.a), b = sideClub_(T, m.b), L = m.legs || {}, A = L.A, B = L.B, hi = seedOf_(T, a) < seedOf_(T, b) ? a : b;
  let w, how = '', p = null, note = '';
  if (A && B) {
    const sa = A.ra + B.ra, sb = A.rb + B.rb; p = { gid: B.gid, ra: sa, rb: sb };
    note = '🐢 Total runs: **' + esc_(E[a] ? E[a].Club : a) + ' ' + sa + ', ' + esc_(E[b] ? E[b].Club : b) + ' ' + sb + '**';
    if (sa !== sb) w = sa > sb ? a : b;
    else if (A.ra !== B.rb) { w = A.ra > B.rb ? a : b; how = 'road runs'; note += '\n🤝 Level on total runs: road runs decide it (' + A.ra + ' to ' + B.rb + ').'; }
    else { w = hi; how = 'higher seed'; note += '\n🤝 Level on total runs and road runs: the higher seed moves on.'; }
  } else if (A || B) {
    w = A ? a : b; how = 'skipped game'; note = '⏰ ' + nm_(E, A ? b : a) + ' didn\'t start its game in time, so ' + nm_(E, w) + ' moves on.';
  } else {
    if (lc_(C.NO_SHOW) === 'commish') { m.flag = true; return '⏰ **' + esc_(m.label) + '** · neither club played: the organizer will decide.'; }
    w = hi; how = 'no-show'; note = '⏰ Neither club played, so the higher seed moves on.';
  }
  finish_(T, m, w, p, how);
  if (p) m.score = w === a ? [p.ra, p.rb] : [p.rb, p.ra];
  let txt = resultText_(T, m, E, C, note);
  if (A && B && lc_(C.BET_LINES) !== 'no') {   // 🎰 how the book saw it
    const o = tbOdds_(E, a, b), ow = w === a ? o.a : o.b, ga = A.ra > A.rb ? a : A.rb > A.ra ? b : '', gb = B.ra > B.rb ? a : B.rb > B.ra ? b : '';
    txt += '\n> 🎰 Closing odds: ' + esc_(E[w] ? E[w].Club : w) + ' was **' + tbFo_(ow) + '**: ' + (ow > 0 ? 'the **underdog** cashes 💸' : 'the favorite cashes') +
      ' · game bets: ' + (ga ? nm_(E, ga) : 'push') + ', ' + (gb ? nm_(E, gb) : 'push') + '. Payouts post in the sportsbook within minutes.';
  }
  return (lead ? lead + '\n' : '') + txt;
}
// The round closes: matches still waiting (a game not played, or not aired yet) are decided now.
function spClose_(T, C) {
  const t = Date.now(), E = entrantMap_(), done = [];
  for (const m of T.matches) {
    if (!m.openAt || m.winner || m.void || m.flag || !m.deadline || t < m.deadline) continue;
    const L = m.legs || {};
    if ([L.A, L.B].some((x) => x && !x.posted && (x.ra == null || x.airs > t))) continue;   // a game still airing: its score posts first
    done.push(spDecide_(T, m, C, E, '').replace(linksLine_(C), ''));
  }
  if (!done.length) return false;
  post_('## ⏰ ' + esc_(C.TOURNEY_NAME) + ' · time\'s up on ' + (done.length === 1 ? 'a match' : done.length + ' matches') + '\n\n' + done.join('\n\n') + linksLine_(C));
  return true;
}
// 🔁 Weekly: an hour after the champion is crowned, next week's opens for sign-ups (same settings, 7 days later).
function repeatWeekly_(T, C) {
  const hrs = Number(C.REPEAT_HOURS) || 0;
  if (lc_(C.REPEAT_WEEKLY) !== 'yes' || !T || !T.done || Date.now() < T.done + (hrs ? 10 * 60000 : 36e5)) return false;
  const pr = props_(), key = 'REPEATED:' + slugOf_(C); if (pr.getProperty(key)) return false;
  const seasonal = lc_(C.REPEAT_SEASON) === 'yes';
  pr.setProperty(key, '1');
  const tz = tz_(C), start = when_(C.START, C); let next = start + 7 * SP_DAY_;
  while (next < Date.now() + 2 * 36e5) next += 7 * SP_DAY_;
  if (hrs) next = Math.ceil((Date.now() + hrs * 36e5) / 3e5) * 3e5;   // 🔁 the next one opens now and starts REPEAT_HOURS later
  if (seasonal) { const ns = seasonStartNext_(); next = nineEtAfter_(Math.max(ns || Date.now() + 48 * 36e5, Date.now() + 12 * 36e5)) + 5 * 60000;   // 🗓 v3.71: open now; sign-ups close 9 AM ET the morning after the next season starts
    if (!ns) log_('system', '🗓 Season', 'couldn\'t read SmallBall\'s season; next one starts in 48 hours'); }
  const back = seasonal || lc_(C.REPEAT_CARRY) !== 'yes' ? backFrom_(T) : [];   // 🔁 v3.69: last time's clubs, invited back (not signed up)
  let carry = seasonal ? autoCarry_() : lc_(C.REPEAT_CARRY) === 'yes' ? entrants_().rows.filter((r) => r.Status !== 'Withdrawn').map((r) => Object.assign({}, r)) : [], dropped = [];
  if (carry.length) { try { const sc = carryScreen_(T, C, carry); carry = sc.keep; dropped = sc.drop; } catch (e) { log_('system', 'ERROR (carry-over check)', String(e && e.stack || e)); } }
  if (!lc_(C.PACE)) setCfg_('PACE', 'quickdraw');   // from here on, weekly tournaments play Quick Draw
  try {
    const r = startIn_({ name: norm_(C.TOURNEY_NAME), close: fmtCfg_(next - 5 * 60000, tz), start: fmtCfg_(next, tz), wave: Number(C.WAVE_MINUTES) || 60, fmt: lc_(C.FORMAT),
      kinds: norm_(C.ALLOWED_KINDS) || 'big', minS: C.MIN_STARS, maxS: C.MAX_STARS, max: C.MAX_CLUBS, prizes: norm_(C.PRIZES), announce: true, replace: true }, null);
    log_('system', '🔁 Weekly', 'next one set up: ' + r.url);
    if (!seasonal && lc_(C.REPEAT_CARRY) !== 'yes') { pr.setProperty('BACK_LIST', JSON.stringify(back)); try { if (back.length) spInvite_(back); } catch (e) { log_('system', 'ERROR (sign up again invites)', String(e && e.stack || e)); } }   // 🌐 v3.72: weekly repeats without carry-over invite too
    if (seasonal) { setCfg_('CARRIED', 'yes'); CFG_CACHE = null; pr.setProperty('BACK_LIST', JSON.stringify(back));   // full window, no early close
      const auto = carry.map((x) => norm_(x.ClubID)); try { spInvite_(back.filter((x) => auto.indexOf(x.ClubID) < 0)); } catch (e) { log_('system', 'ERROR (sign up again invites)', String(e && e.stack || e)); } snapshot_(); }
    if (carry.length || dropped.length) {   // 🔁 everyone from last time is already in; they can /withdraw
      setCfg_('CARRIED', 'yes'); CFG_CACHE = null;
      const et = entrants_(); carry.forEach((x) => { x.Status = 'In'; x.Joined = now_(); x.Seed = ''; appendRow_(et, x); });
      // 🚫 v3.48: a carried club now outside the star range moves to the tournament it fits (🚚 note), and if none fits it comes out.
      if (carry.length) { try { starRoute_(); } catch (e) { log_('system', 'ERROR (star routing)', String(e && e.stack || e)); }
        const C1 = cfg_(), e2 = entrants_();
        e2.rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.Stars) !== '' && !starFits_(C1, r.Stars) && carry.some((x) => norm_(x.ClubID) === norm_(r.ClubID))).forEach((r) => {
          r.Status = 'Withdrawn'; writeRow_(e2, r); dropped.push({ x: r, why: lvl_(r.Stars) + '★ on SmallBall, outside this one\'s ' + starsTxt_(C1) });
          log_(lc_(r.Email), '🚫 Not carried over', norm_(r.Club) + ' (' + norm_(r.ClubID) + '): ' + r.Stars + '★, outside ' + starsTxt_(C1)); });
        const inNow = entrants_().rows.filter((r) => r.Status !== 'Withdrawn').map((r) => norm_(r.ClubID));
        carry = carry.filter((x) => inNow.indexOf(norm_(x.ClubID)) >= 0); }
      const C2 = cfg_(), cl = when_(C2.SIGNUP_CLOSE, C2);
      const out = dropped.length ? '\n\n🚫 **Not carried over this time:**\n' + dropped.map((d) => '• ' + tag_(d.x) + ' · ' + clubTxt_(d.x) + ': ' + d.why).join('\n') +
        '\n-# Forfeits and stars are checked at every weekly restart. Played every game last time and fit the stars? `/signup` to come back in.' : '';
      post_('## 🔁 ' + esc_(C2.TOURNEY_NAME) + ': ' + (carry.length ? 'you\'re already in!\n' + carry.map((x) => '• ' + tag_(x) + ' · ' + clubTxt_(x)).join('\n') +
        (seasonal ? '\n\nThese clubs opted in to **🔁 auto sign-up every season**. Sitting this one out? `/withdraw` before sign-ups close ' + ts_(cl) + ' (' + tsR_(cl) + '). Turn it off: `/autosignup on:Off`.' : '\n\nEveryone from last time is **signed up automatically**. Sitting this one out? `/withdraw` before sign-ups close ' + ts_(cl) + ' (' + tsR_(cl) + ').') : 'sign-ups are open!') +
        out + '\nNew clubs: `/signup` to join. The bracket draws by itself at the close.' + linksLine_(C2));
      snapshot_();
    }
    let q = []; try { q = JSON.parse(pr.getProperty('STAR_NEXT') || '[]'); } catch (e) { }   // 🚚 v3.34: clubs moved here by stars while this one was being played
    if (q.length) { pr.deleteProperty('STAR_NEXT'); const et = entrants_(), C3 = cfg_();
      const add = q.filter((x) => !et.rows.some((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID) === norm_(x.ClubID)));
      add.forEach((x) => { x.Status = 'In'; x.Joined = now_(); x.Seed = ''; appendRow_(et, x); log_(lc_(x.Email), '🚚 Signed up (moved by stars)', norm_(x.Club) + ' (' + norm_(x.ClubID) + ')'); });
      if (add.length) { post_('🚚 Also signed up for the **' + esc_(C3.TOURNEY_NAME) + '** (moved here by stars): ' + add.map((x) => tag_(x) + ' · ' + clubTxt_(x)).join(' · ') + linksLine_(C3)); snapshot_(); } }
  } catch (e) { pr.deleteProperty(key); log_('system', 'ERROR (weekly repeat)', String(e && e.stack || e)); }
  return true;
}
// 🚫 v3.48 (Slip, Dec 13): who gets carried into the next weekly one. Not carried: a club that forfeited a game last time
// (Slow Pitch: didn't start its game, a 'skipped game'; any pace: a 'no-show', where neither club played, counts for both),
// a club SmallBall no longer has, and the same club twice. Stars are refreshed from SmallBall (Season snapshot if the
// login can't read it) so routing uses real stars, never the number stored last week. Owners over MAX_PER_OWNER keep
// their earliest entries. CARRY_FORFEITS = 'no' carries forfeiters too. Returns { keep, drop: [{ x, why }] }.
function carryScreen_(T, C, carry) {
  const keep = [], drop = [], seen = {}, ff = {};
  if (T && T.fmt !== 'scramble' && lc_(C.CARRY_FORFEITS) !== 'no') (T.matches || []).forEach((m) => {
    if (m.void || m.bye || !m.winner) return;
    if (m.how === 'skipped game') ff[String(m.loser)] = 'skipped its game';
    else if (m.how === 'no-show') { ff[String(m.loser)] = ff[String(m.loser)] || 'no-show'; ff[String(m.winner)] = ff[String(m.winner)] || 'no-show'; }
  });
  const no = (x, why) => { drop.push({ x, why }); log_(lc_(x.Email), '🚫 Not carried over', norm_(x.Club) + ' (' + norm_(x.ClubID) + '): ' + why); };
  carry.forEach((x) => {
    const id = norm_(x.ClubID);
    if (id && seen[id]) return; seen[id] = 1;   // the same club twice: carried once, quietly
    if (id && ff[id]) return no(x, ff[id] === 'no-show' ? 'didn\'t play its match last time (forfeit)' : 'didn\'t start its game last time (forfeit)');
    if (id) {
      CacheService.getScriptCache().remove('sbc_' + id);
      const p = clubProfile_(id);
      if (p === false) return no(x, 'SmallBall has no club with this ID any more');
      const sn = p ? null : snapStars_(), lv = p ? starLevelOf_(p) : sn && id in sn ? sn[id] : null;
      if (lv != null) x.Stars = String(lv);
    }
    keep.push(x);
  });
  const per = Math.max(1, Number(C.MAX_PER_OWNER) || 1), by = {};
  return { keep: keep.sort((a, b) => new Date(a.Joined) - new Date(b.Joined)).filter((x) => {
    const k = lc_(x.Email) || norm_(x.DiscordID); if (!k) return true;
    by[k] = (by[k] || 0) + 1; if (by[k] <= per) return true;
    no(x, 'more than ' + per + ' club' + (per === 1 ? '' : 's') + ' from one owner'); return false; }), drop };
}
// 👥 v4.11 (Slip, Dec 18: "Make sure no more than two teams per owner in each major and minor league"): the per-owner
// limit used to go by sign-up email only, so the same owner signing up from Discord, the web page and an email (or a
// club moved over by stars) could get a third club in. Now an owner is the SmallBall owner of the club (its profile's
// owner_id), joined with the email and Discord ID it was entered with: any of them in common = one owner.
function ownerOf_(id) {   // a club's SmallBall owner ID ('' when the profile can't be read), cached 6 hours
  id = norm_(id); if (!id) return '';
  const cache = CacheService.getScriptCache(), k = 'sbo_' + id, hit = cache.get(k); if (hit !== null) return hit;
  const p = clubProfile_(id), o = p ? norm_(p.owner_id) : '';
  if (p !== null) try { cache.put(k, o, 21600); } catch (e) { }
  return o;
}
const ownKeys_ = (r) => { const k = [], o = ownerOf_(r.ClubID), em = lc_(r.Email), d = norm_(r.DiscordID);
  if (o) k.push('o:' + o); if (em) k.push('e:' + em); if (/^\d{15,21}$/.test(d)) k.push('d:' + d); return k; };
// Rows grouped by owner (any shared key joins them). Returns an owner number for each row, in the same order.
function ownerGroups_(rows) {
  const up = rows.map((_, i) => i), find = (i) => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; }, seen = {};
  rows.forEach((r, i) => ownKeys_(r).forEach((k) => { if (seen[k] == null) seen[k] = i; else up[find(i)] = find(seen[k]); }));
  return rows.map((_, i) => find(i));
}
// At the draw (and nowhere else, so an owner has until sign-ups close to pick by /withdraw): an owner over
// MAX_PER_OWNER keeps their earliest sign-ups, the rest come out with a Discord note. Slow Pitch only.
function ownerCap_(C) {
  if (lc_(C.PACE) !== 'slowpitch' || stateGet_()) return 0;
  const per = Math.max(1, Number(C.MAX_PER_OWNER) || 1), et = entrants_();
  const act = et.rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID)).sort((a, b) => (new Date(a.Joined) - new Date(b.Joined)) || (a._row - b._row));
  const g = ownerGroups_(act), kept = {}; let n = 0;
  act.forEach((r, i) => {
    const mine = kept[g[i]] = kept[g[i]] || []; if (mine.length < per) { mine.push(r); return; }
    r.Status = 'Withdrawn'; writeRow_(et, r); n++;
    log_(lc_(r.Email), '👥 Over the per-owner limit', norm_(r.Club) + ' (' + norm_(r.ClubID) + ') out of ' + norm_(C.TOURNEY_NAME) + '; kept ' + mine.map((x) => norm_(x.ClubID)).join(', '));
    post_('👥 ' + tag_(r) + ': **' + esc_(norm_(r.Club)) + '** comes out of the **' + esc_(C.TOURNEY_NAME) + '**. It\'s ' + per + ' club' + (per === 1 ? '' : 's') + ' per owner, and your first ' + (per === 1 ? 'sign-up is' : per + ' sign-ups are') + ' in: ' + mine.map((x) => '**' + esc_(norm_(x.Club)) + '**').join(' and ') + '.' + linksLine_(C));
  });
  if (n) { CFG_CACHE = null; try { snapshot_(); } catch (e) { } }
  return n;
}
// ===================== 🗓 v3.69: Slow Pitch once a SmallBall season, sign up again in one tap =====================
// Slip, Dec 14: "Lets make Slow Pitch Tournaments run once a season. And turn auto-resign up off. Just make it easy to
// resign up for players." With REPEAT_SEASON = yes the next one opens when the next SmallBall season starts (seasons run
// about 2 weeks), nobody is carried over, and last time's clubs get a 🔁 Discord tag and an email with one-tap buttons.
// SmallBall's season right now: { n, opened, closes } (ms), from SmallBall's /season, else the Season snapshot robot's copy.
function seasonNow_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('SEASON_NOW');
  if (hit) { try { return JSON.parse(hit); } catch (e) { } }
  let o = null;
  try {
    const ck = sbCookie_(), q = UrlFetchApp.fetch('https://play.smallball.com/season', { muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } });
    if (q.getResponseCode() === 200) { const z = (JSON.parse(q.getContentText()) || {}).season || {}; const op = Date.parse(z.opened_at || ''), cl = Date.parse(z.closes_at || '');
      if (op && cl) o = { n: (String(z.name || '').match(/\d+/) || [''])[0], opened: op, closes: cl }; }
  } catch (e) { }
  if (!o) try {
    const raw = OD_RAW_ + 'seasons/', ix = JSON.parse(UrlFetchApp.fetch(raw + 'index.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText());
    const n = ix && ix.seasons && ix.seasons[0] && ix.seasons[0].n;
    if (n) { const z = (JSON.parse(UrlFetchApp.fetch(raw + n + '/season.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText()) || {}).season || {};
      const op = Date.parse(z.opened_at || ''), cl = Date.parse(z.closes_at || ''); if (op && cl) o = { n: String(n), opened: op, closes: cl }; }
  } catch (e) { }
  if (o) try { cache.put('SEASON_NOW', JSON.stringify(o), 1800); } catch (e) { }
  return o;
}
// When the next SmallBall season starts (the current one's close). null = can't tell.
function seasonStartNext_() { const S = seasonNow_(); return S && S.closes > Date.now() ? S.closes : null; }
// 9:00 AM Eastern, the first one after time t (the season changes about 9:23 PM ET, so this is the next morning).
function nineEtAfter_(t) {
  const at = (ms) => { const d = Utilities.formatDate(new Date(ms), 'America/New_York', 'yyyy-MM-dd'), off = Utilities.formatDate(new Date(ms), 'America/New_York', 'XXX'); return Date.parse(d + 'T09:00:00' + off); };
  let c = at(t); if (c <= t) c = at(t + 864e5); return c;
}
// 🔁 v3.70 opt-in auto sign-up, per club (main tabs, shared by every tournament). Key = the owner as the entry had it.
const AUTO_TAB_ = 'Auto Signup', AUTO_COLS_ = ['ClubID', 'Club', 'Email', 'Discord', 'DiscordID', 'Owner', 'On', 'Updated', 'By'];
function autoTab_() { return withSlot_(null, () => tabX_(AUTO_TAB_, AUTO_COLS_)); }
function autoOn_() { const o = {}; try { autoTab_().rows.forEach((r) => { if (lc_(r.On) === 'yes' && norm_(r.ClubID)) o[norm_(r.ClubID)] = r; }); } catch (e) { } return o; }
function autoSet_(rec, on, by) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { const t = autoTab_(), id = norm_(rec.ClubID), r = t.rows.find((x) => norm_(x.ClubID) === id);
    const v = { ClubID: id, Club: norm_(rec.Club), Email: lc_(rec.Email), Discord: norm_(rec.Discord), DiscordID: norm_(rec.DiscordID), Owner: norm_(rec.Owner), On: on ? 'yes' : 'no', Updated: now_(), By: by };
    if (r) { Object.assign(r, v); writeRow_(t, r); } else appendRow_(t, v);
    try { t.sh.getRange('A:A').setNumberFormat('@'); } catch (e) { }
    log_(by, on ? '🔁 Auto sign-up on' : '🔁 Auto sign-up off', v.Club + ' (' + id + ')');
  } finally { lock.releaseLock(); }
  slots_().forEach((sl) => withSlot_(sl, () => { try { if (!stateGet_()) snapshot_(); } catch (e) { } }));
}
// Opted-in clubs to carry into this new one: not already in another open tournament (that one carried it).
function autoCarry_() {
  const A = autoOn_(), here = CUR_, ids = Object.keys(A); if (!ids.length) return [];
  const taken = {}; slots_().forEach((sl) => { if (sl === here) return; withSlot_(sl, () => { const X = cfg_(), cl = when_(X.SIGNUP_CLOSE, X); if (stateGet_() || (cl && Date.now() >= cl)) return;
    entrants_().rows.forEach((r) => { if (r.Status !== 'Withdrawn') taken[norm_(r.ClubID)] = 1; }); }); });
  return ids.filter((id) => !taken[id]).map((id) => { const r = A[id]; return { Email: lc_(r.Email), Discord: norm_(r.Discord), DiscordID: norm_(r.DiscordID), Owner: norm_(r.Owner), Club: norm_(r.Club), ClubID: id, Stars: '', Joined: norm_(r.Updated) || now_(), Status: 'In' }; });
}
// 🤖 /autosignup club_id: on: (Discord): only your own saved clubs, or a club you entered.
function botAuto_(p, me) {
  const id = norm_(p.club_id).replace(/[^\d]/g, ''), on = !/^(off|no|false|0)$/i.test(norm_(p.on) || 'on');
  const saved = myClubs_(me.uid), cid = id || (saved.length === 1 ? norm_(saved[0].ClubID) : '');
  if (!cid) fail_(saved.length ? 'Which club? ' + saved.map((r) => '`/autosignup club_id:' + norm_(r.ClubID) + '` (' + esc_(r.Club) + ')').join(' · ') : 'Add your club ID: `/autosignup club_id:12345`.');
  let rec = saved.find((r) => norm_(r.ClubID) === cid) ? { ClubID: cid, Club: norm_(saved.find((r) => norm_(r.ClubID) === cid).Club) } : null;
  slots_().forEach((sl) => withSlot_(sl, () => { const C = cfg_(), key = botKey_(me.uid, C); botMine_(key, me.uid).forEach((r) => { if (norm_(r.ClubID) === cid) rec = rec || { ClubID: cid, Club: norm_(r.Club) }; }); }));
  if (!rec) fail_('That isn\'t one of your clubs. Save it first with `/join` (or sign it up once), then try again.');
  const C0 = cfg_(); Object.assign(rec, { Email: botKey_(me.uid, C0), Discord: me.name, DiscordID: me.uid });
  autoSet_(rec, on, 'discord:' + me.uid);
  return on ? '🔁 **' + esc_(rec.Club) + '** (' + cid + ') will be **signed up automatically for every Slow Pitch**, in the main one or the Minor League by its stars. You can still `/withdraw` from any one. Turn it off: `/autosignup club_id:' + cid + ' on:Off`.'
    : '👌 Auto sign-up is **off** for **' + esc_(rec.Club) + '** (' + cid + '). Tap 🏆 Sign me up when you want in.';
}
// Last time's clubs (one row each, as the entrants tab had them), for the invites and the one-tap sign-up.
function backFrom_(T) {
  const seen = {}, out = [];
  entrants_().rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID)).forEach((r) => { const id = norm_(r.ClubID); if (seen[id]) return; seen[id] = 1;
    out.push({ ClubID: id, Club: norm_(r.Club), Email: lc_(r.Email), Discord: norm_(r.Discord), DiscordID: norm_(r.DiscordID), Owner: norm_(r.Owner), Stars: norm_(r.Stars) }); });
  return out;
}
const SP_AGAIN_ = 'https://smallball.club/signup/';
const isSlowC_ = (C) => lc_(C.PACE) === 'slowpitch';
const spAgainUrl_ = (em, id) => SP_AGAIN_ + '#e=' + encodeURIComponent(lc_(em)) + '&k=' + lgKey_(em, 'alerts') + (id ? '&c=' + encodeURIComponent(id) : '');
// 🔁 The new one just opened: tag last time's players in Discord and email each owner one-tap buttons (no one is signed up).
function spInvite_(back) {
  const C = cfg_(), name = norm_(C.TOURNEY_NAME), cl = when_(C.SIGNUP_CLOSE, C);
  const seas = lc_(C.REPEAT_SEASON) === 'yes';
  if (back.length) post_('## 🔁 ' + esc_(name) + (seas ? ': a new season, sign-ups are open!\nPlayed last time? **You\'re not signed up automatically any more.** Tap' : ': sign-ups are open!\nPlayed last time? Tap') + ' **🏆 Sign me up** on the card above to get back in' + (cl ? ' before ' + ts_(cl) + ' (' + tsR_(cl) + ')' : '') + '.\n' +
    back.slice(0, 40).map((x) => '• ' + tag_(x) + ' · ' + clubTxt_(x)).join('\n') + '\n-# Or use the 🔁 Sign me up again button in your email or the SmallBall.club alerts app. New clubs welcome: `/signup`.' + linksLine_(C));
  const mail = {}, ids = back.map((x) => x.ClubID), add = (em, x) => { em = lc_(em); if (!lgMailOk_(em)) return; const L = mail[em] = mail[em] || []; if (!L.some((y) => y.ClubID === x.ClubID)) L.push(x); };
  back.forEach((x) => add(x.Email, x));
  try { alTab_().rows.forEach((r) => { if (norm_(r.On) === 'no') return; const P = odPrefs_(r);
    alClubs_(r.Clubs).forEach((id) => { const i = ids.indexOf(id); if (i >= 0 && odClubOn_(P, id, 's')) add(r.Email, back[i]); }); }); } catch (e) { }
  const AR = alRows_(), et = (ms) => Utilities.formatDate(new Date(ms), 'America/New_York', 'EEE MMM d, h:mm a') + ' ET';
  let n = 0;
  Object.keys(mail).slice(0, 120).forEach((em) => {
    const L = mail[em], w = alWay_(AR[em], 'm');
    const rows = L.filter((x) => alEm_(AR[em], x.ClubID)).map((x) => '<tr><td style="padding:8px 6px;border-top:1px solid #2a3c66"><b>' + lgH_(x.Club) + '</b> · ' + lgH_(x.ClubID) + '</td><td style="padding:8px 6px;border-top:1px solid #2a3c66;text-align:right">' +
      '<a href="' + spAgainUrl_(em, x.ClubID) + '" style="background:#c8102e;color:#fff;text-decoration:none;font-weight:800;padding:8px 12px;border-radius:999px;white-space:nowrap">🔁 Sign me up again</a></td></tr>').join('');
    const html = mailWrap_(AL_MAIL_, '<div style="font-size:20px;font-weight:900;margin:0 0 4px">' + (seas ? '🔁 New season, new Slow Pitch' : '🔁 Sign-ups are open') + '</div><div style="color:#f2b705;font-weight:700;margin:0 0 12px">' + lgH_(name) + '</div>' +
      '<p style="margin:0 0 6px">Sign-ups are open' + (cl ? ' until <b>' + et(cl) + '</b>' : '') + '. ' + (seas ? 'Slow Pitch now runs <b>once a SmallBall season</b>: sign-ups close at 9 AM Eastern the morning after the next season starts, and your stars then decide main or Minor League. ' : 'You played last time. ') + 'Want back in? One tap:</p>' +
      '<table style="width:100%;border-collapse:collapse;color:#f4ebd9">' + rows + '</table>' +
      '<p style="margin:10px 0 0;color:#aab5cd;font-size:13px">In Discord, the 🏆 Sign me up button in the tournament channel works too. Sitting this one out? Do nothing.' + (seas ? ' Want in every season without asking? Turn on <b>🔁 auto sign-up</b> on that page, or <code>/autosignup</code> in Discord.' : '') + '</p>' +
      (boardUrl_(C) ? '<p style="margin:10px 0 0"><a href="' + boardUrl_(C) + '" style="color:#f2b705">See the sign-ups</a></p>' : ''), em);
    try { if (rows && lgSendMail_(em, '🔁 ' + name + (seas ? ': sign up again for the new season' : ': sign-ups are open'), html, '', AL_MAIL_.from) !== false) n++; } catch (e) { log_('system', 'Sign up again email failed', String(e && e.message || e).slice(0, 200)); }
    if (AR[em]) pushTo_(em, 'm', w.p, { title: '🔁 ' + name + ': sign-ups are open', body: (seas ? 'New season. ' : '') + 'Tap to sign ' + L.map((x) => x.Club).join(', ') + ' up again.', url: spAgainUrl_(em, L.length === 1 ? L[0].ClubID : ''), tag: 'sp' + slugOf_(C) });
  });
  log_('system', '🔁 Sign up again', back.length + ' clubs invited · ' + n + ' emails');
}
// 🌐 The alerts app and docs/signup/ (signed in by email): Slow Pitch sign-ups for your clubs.
// do 'sp' lists the open tournaments with your clubs; 'spin' signs a club from last time back up (as it was entered then);
// 'spout' withdraws a club you entered with this email (Discord entries: the card's Withdraw button or /withdraw).
function spWeb_(email, row, act, club, on, tslug) {
  const all = slots_(), info = [], backBy = {}, mine = {};
  all.forEach((sl) => withSlot_(sl, () => {
    const C = cfg_(), cl = when_(C.SIGNUP_CLOSE, C), open = !stateGet_() && !(cl && Date.now() >= cl);
    let back = []; try { back = JSON.parse(props_().getProperty('BACK_LIST') || '[]'); } catch (e) { }
    back.forEach((x) => { backBy[x.ClubID] = backBy[x.ClubID] || x; if (lc_(x.Email) === email) mine[x.ClubID] = 1; });
    const ents = entrants_().rows.filter((r) => r.Status !== 'Withdrawn');
    ents.forEach((r) => { if (lc_(r.Email) === email) mine[norm_(r.ClubID)] = 1; });
    if (open) info.push({ sl: sl, slug: slugOf_(C), name: norm_(C.TOURNEY_NAME), close: cl, stars: starsTxt_(C), lo: Number(C.MIN_STARS || 0), hi: norm_(C.MAX_STARS) === '' ? 10 : Number(C.MAX_STARS), C: C,
      ents: ents, chat: (() => { try { const ch = botChannel_(C); return ch ? 'https://discord.com/channels/' + SBTC_GUILD_ + '/' + ch : ''; } catch (e) { return ''; } })(), form: norm_(C.FORM_LINK), page: boardUrl_(C) });
  }));
  if (row) alClubs_(row.Clubs).forEach((id) => { mine[id] = mine[id] || 2; });   // 2 = on your alerts list (sign-up only)
  const id = norm_(club).replace(/[^\d]/g, '');
  if (act === 'spauto') {   // 🔁 v3.70: auto sign-up every season, per club (needs an entry or last time's entry to know the owner)
    if (!id || !mine[id]) fail_('That club isn\'t on your list.');
    let rec = backBy[id] || null; info.forEach((t) => { const r = t.ents.find((x) => norm_(x.ClubID) === id); if (r && !rec) rec = r; });
    if (!rec) { const A = autoTab_().rows.find((x) => norm_(x.ClubID) === id); if (A) rec = A; }
    if (!rec) fail_('Sign this club up once first (🏆 Sign me up in Discord, or the form), then turn on auto sign-up.');
    autoSet_({ ClubID: id, Club: rec.Club, Email: rec.Email || email, Discord: rec.Discord, DiscordID: rec.DiscordID, Owner: rec.Owner }, !/^(off|no|false|0)$/i.test(norm_(on)), email);
  } else if (act === 'spin') {
    if (!id || !mine[id]) fail_('That club isn\'t on your list. Add it in the alerts app, or sign up in Discord.');
    // 🌐 v3.72: any of your clubs, any open tournament. Who it's entered as: last time's entry, else another entry of that club with this email, else this email.
    let b = backBy[id] || null; if (!b) info.forEach((t) => { const r = t.ents.find((x) => norm_(x.ClubID) === id && lc_(x.Email) === email); if (r && !b) b = r; });
    if (!b) { const x = sbClub_(id); b = { Email: email, Discord: email.replace(/@.*/, ''), DiscordID: '', Owner: '', Club: (x && x.name) || 'Club ' + id }; }
    const want = norm_(tslug), lv = sbStarLevel_(id);
    let pool = want ? info.filter((t) => t.slug === want) : info.filter((t) => isSlowC_(t.C));
    if (want && !pool.length) fail_('That tournament isn\'t taking sign-ups any more.');
    if (pool.some((t) => t.ents.some((r) => norm_(r.ClubID) === id))) fail_('That club is already signed up.');
    const fits = pool.filter((t) => lv == null || starFits_(t.C, lv)).sort((a, z) => a.hi - z.hi);
    if (!fits.length) fail_(pool.length ? 'A ' + lv + '★ club doesn\'t fit ' + (want ? 'that tournament' : 'an open one') + ' right now.' : 'No tournament is taking sign-ups right now.');
    withSlot_(fits[0].sl, () => {
      const lock = LockService.getScriptLock(); lock.waitLock(20000);
      try { register_({ email: lc_(b.Email) || email, discord: b.Discord || b.Owner || email.replace(/@.*/, ''), discordId: /^\d{15,21}$/.test(b.DiscordID) ? b.DiscordID : '', owner: b.Owner, club: b.Club, clubId: id, stars: '' }); log_(email, '🔁 Signed up again (web)', b.Club + ' (' + id + ')'); }
      finally { lock.releaseLock(); }
    });
  } else if (act === 'spout') {
    let done = false;
    info.forEach((t) => { if (done) return; const r = t.ents.find((x) => norm_(x.ClubID) === id); if (!r) return;
      const b = backBy[id]; if (lc_(r.Email) !== email && !(b && lc_(b.Email) === email && lc_(r.Email) === lc_(b.Email))) fail_('That entry came from Discord. Withdraw there: the Withdraw button on the sign-up card, or /withdraw.');
      withSlot_(t.sl, () => { const lock = LockService.getScriptLock(); lock.waitLock(20000);
        try { const et = entrants_(), rr = et.rows.find((x) => x._row === r._row && x.Status !== 'Withdrawn'); if (!rr) return; rr.Status = 'Withdrawn'; writeRow_(et, rr);
          log_(email, 'Withdrew (web)', rr.Club + ' (' + rr.ClubID + ')'); post_('👋 Withdrew: **' + esc_(dn_(rr)) + '** · ' + clubTxt_(rr)); snapshot_(); } finally { lock.releaseLock(); } });
      done = true; });
    if (!done) fail_('That club isn\'t signed up for anything open.');
  }
  if (act !== 'sp') return spWeb_(email, row, 'sp', '');
  const ids = Object.keys(mine).slice(0, 12), A = autoOn_(), AT = {}; try { autoTab_().rows.forEach((x) => { AT[norm_(x.ClubID)] = 1; }); } catch (e) { }
  const name = (cid) => { let n = ''; info.forEach((t) => { const r = t.ents.find((x) => norm_(x.ClubID) === cid); if (r && !n) n = norm_(r.Club); }); return n || (backBy[cid] && backBy[cid].Club) || (A[cid] && norm_(A[cid].Club)) || ''; };
  return { ok: true, email: email, k: lgKey_(email, 'alerts'), v: 2,
    auto: ids.filter((cid) => backBy[cid] || AT[cid] || info.some((t) => t.ents.some((x) => norm_(x.ClubID) === cid))).map((cid) => ({ id: cid, n: name(cid) || 'Club ' + cid, on: !!A[cid] })),
    open: info.map((t) => ({ t: t.slug, slow: isSlowC_(t.C), name: t.name, close: t.close, stars: t.stars, chat: t.chat, form: t.form, page: t.page,
    clubs: ids.map((cid) => { const r = t.ents.find((x) => norm_(x.ClubID) === cid), b = backBy[cid], x = sbClub_(cid), lv = x && x.lvl != null ? x.lvl : null;
      if (!r && lv != null && !starFits_(t.C, lv)) return null;
      return { id: cid, n: norm_(r ? r.Club : b ? b.Club : x && x.name) || 'Club ' + cid, st: lv, s: r ? 'in' : b ? 'again' : 'new', out: !!r && (lc_(r.Email) === email || !!(b && lc_(b.Email) === email && lc_(r.Email) === lc_(b.Email))) }; }).filter(Boolean) })) };
}
// Menu: switch weekly repeat on or off for the tournament you're on.
function adminRepeatWeekly() {
  withUi_((ui) => {
    const C = cfg_(), on = lc_(C.REPEAT_WEEKLY) === 'yes';
    if (ui.alert('🔁 Repeat weekly', 'The ' + norm_(C.TOURNEY_NAME) + ' repeats weekly: ' + (on ? 'ON' : 'OFF') + '.\n\nTurn it ' + (on ? 'OFF' : 'ON') + '?' + (on ? '' : '\n\nAn hour after the champion is crowned, next week\'s opens for sign-ups by itself (same settings, same time next week, Quick Draw pace) and the announcement posts.'), ui.ButtonSet.YES_NO) !== ui.Button.YES) return '';
    setCfg_('REPEAT_WEEKLY', on ? 'no' : 'yes'); wake_();
    return '🔁 Weekly repeat is ' + (on ? 'off.' : 'on.');
  });
}

// Find each open match's game on SmallBall. The result is held until the game has aired.
function detect_(T, C) {
  if (T.fmt === 'scramble') return scrDetect_(T, C);
  if (isSlow_(C, T)) return spDetect_(T, C);
  // v3.44: SmallBall now lists a game the moment it starts but hides its runs until it has aired, so a game is
  // found right away (Game found post, LIVE on the page) and its score is filled in once SmallBall shows it.
  const open = T.matches.filter((m) => m.openAt && !m.winner && !m.void && !m.flag && (!m.pend || m.pend.ra == null));
  if (!open.length) return false;
  const kinds = norm_(C.ALLOWED_KINDS || 'big').split(',').map(lc_).filter(String), E = entrantMap_();
  let changed = false;
  for (const m of open) {
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    let rows; try { rows = clubGames_(a); } catch (e) { log_('system', 'SmallBall error', String(e.message || e)); continue; }
    if (m.pend) {   // found while it was still airing: is the score out yet?
      const g = rows.find((x) => String(x.game_id) === m.pend.gid);
      if (g && g.away_runs != null && g.home_runs != null) { const aw = String(g.away_team_id) === String(a);
        m.pend.ra = Number(aw ? g.away_runs : g.home_runs); m.pend.rb = Number(aw ? g.home_runs : g.away_runs); m.pend.airs = Math.min(m.pend.airs, Date.now()); changed = true; log_('system', 'Score in', m.id + ' game ' + m.pend.gid); }
      continue;
    }
    const used = [].concat.apply([], T.matches.map((x) => x.used || []));   // a game counts for one match only
    const hits = rows.filter((g) => {
      const ft = Date.parse(g.finished_at), ids = [String(g.away_team_id), String(g.home_team_id)];
      return ids.indexOf(String(a)) >= 0 && ids.indexOf(String(b)) >= 0 && kinds.indexOf(lc_(g.kind)) >= 0 &&
        ft >= m.openAt - 120000 && (!m.deadline || ft <= m.deadline) && used.indexOf(String(g.game_id)) < 0;
    }).sort((x, y) => Date.parse(x.finished_at) - Date.parse(y.finished_at));
    if (!hits.length) continue;
    const g = hits[0], aAway = String(g.away_team_id) === String(a), hid = g.away_runs == null || g.home_runs == null;
    const ra = hid ? null : Number(aAway ? g.away_runs : g.home_runs), rb = hid ? null : Number(aAway ? g.home_runs : g.away_runs);
    const airs = Date.parse(g.finished_at) + Math.max(0, Number(C.POST_DELAY_MINUTES) || 0) * 60000;
    m.pend = { gid: String(g.game_id), ra, rb, airs };
    m.used = (m.used || []).concat(String(g.game_id));   // this match's own games (the global list is built fresh each time)
    log_('system', 'Game found', m.id + ' game ' + g.game_id);
    post_('📡 **Game found** · ' + esc_(m.label) + '\n> ⚾ ' + who_(E, a, false) + '\n> ⚾ ' + who_(E, b, false) + '\n📺 [Watch it live](<' + watchUrl_(g.game_id) + '>)\n🏁 Game\'s over ' + ts_(airs) + '. The result posts ' + (hid ? 'as soon as it ends' : 'then') + ' (no spoilers).');
    changed = true;
  }
  return changed;
}

// Results whose game has aired: post them and move the bracket on.
function postDue_(T, C) {
  if (T.fmt === 'scramble') return scrPostDue_(T, C, false);
  if (isSlow_(C, T)) return false;
  const t = Date.now(), E = entrantMap_();
  let changed = false;
  for (const m of T.matches) {
    if (!m.pend || m.pend.airs > t || m.winner || m.pend.ra == null) continue;   // no score from SmallBall yet: wait for it
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b), p = m.pend;
    if (p.ra === p.rb) {
      m.pend = null;
      if (lc_(C.TIE_RULE) === 'higher seed') { finish_(T, m, seedOf_(T, a) < seedOf_(T, b) ? a : b, p, 'tie'); post_(resultText_(T, m, E, C, '🤝 A ' + p.ra + '–' + p.rb + ' tie, so the higher seed moves on.')); }
      else {
        if (m.deadline) m.deadline = Math.max(m.deadline, t + 30 * 60000);
        post_('🤝 **' + esc_(m.label) + '** · a **' + p.ra + '–' + p.rb + ' tie** (game `' + p.gid + '`), so play it again' + (m.deadline ? ' by ' + ts_(m.deadline) : ' as soon as you can') + '\n> ⚾ ' + nameOf_(E, T, a) + '\n> ⚾ ' + nameOf_(E, T, b) + linksLine_(C));
      }
      changed = true; continue;
    }
    finish_(T, m, p.ra > p.rb ? a : b, p, '');
    post_(resultText_(T, m, E, C, ''));
    changed = true;
  }
  return changed;
}
// Losers-bracket round 1 is re-paired by stars once every first-round (play-in) game is done: the clubs who
// dropped meet the nearest-star club that dropped with them, instead of whoever the bracket lines up.
function lbReseed_(T) {
  if (!T.lbHold || T.fmt !== 'double') return false;
  const w1 = T.matches.filter((m) => m.bracket === 'W' && m.round === 1);
  if (w1.some((m) => !m.winner && !m.void)) return false;
  const E = entrantMap_(), st = (c) => (E[c] && norm_(E[c].Stars) !== '' ? Number(E[c].Stars) : 0);
  const drop = w1.filter((m) => !m.bye && m.loser > 0).map((m) => m.loser).sort((a, b) => st(a) - st(b) || Math.random() - 0.5);
  const L1 = T.matches.filter((m) => m.bracket === 'L' && m.round === 1).sort((a, b) => a.slot - b.slot);
  const pairs = []; for (let i = 0; i < drop.length; i += 2) pairs.push([drop[i], drop[i + 1] != null ? drop[i + 1] : BYE]);
  const spots = pairs.map((_, i) => Math.floor(i * L1.length / Math.max(1, pairs.length)));
  L1.forEach((m, i) => { const k = spots.indexOf(i), pr = k >= 0 ? pairs[k] : [BYE, BYE];
    m.a = { club: pr[0] }; m.b = { club: pr[1] }; delete m.winner; delete m.loser; delete m.bye; });
  delete T.lbHold;
  log_('system', 'Losers bracket round 1 re-paired by stars', pairs.map((p) => p.join(' v ')).join(', '));
  return true;
}
function finish_(T, m, winner, p, how) {
  const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
  m.winner = winner; m.loser = winner === a ? b : a; m.how = how || '';
  if (p) { m.gid = p.gid; m.score = winner === a ? [p.ra, p.rb] : [p.rb, p.ra]; }
  m.pend = null; m.doneAt = Date.now();
  lbReseed_(T);
  settle_(T);
  log_('system', 'Result', m.id + ': ' + winner + ' over ' + m.loser + (m.score ? ' ' + m.score.join('-') : '') + (how ? ' (' + how + ')' : ''));
}
function lossesOf_(T, club) { return T.matches.filter((m) => m.loser === club && !m.bye).length; }
function resultText_(T, m, E, C, note) {
  if (T.fmt === 'scramble') return scrResultText_(T, m, E, C, note);
  const w = m.winner, l = m.loser, out = T.fmt === 'double' ? lossesOf_(T, l) >= 2 || m.id === 'GF2' || (m.id === 'GF' && T.matches.find((x) => x.id === 'GF2' && x.void)) : true;
  let s = '🏆 **' + esc_(m.label) + '**' + (m.score ? ' · final **' + Math.max(m.score[0], m.score[1]) + '–' + Math.min(m.score[0], m.score[1]) + '**' : '') + (m.gid ? ' · game `' + m.gid + '`' : '') +
    '\n> ✅ ' + who_(E, w, true) + '\n> ❌ ' + who_(E, l, true);
  if (note) s += '\n' + note;
  if (m.id === 'GF' && T.matches.find((x) => x.id === 'GF2' && !x.void && !x.winner)) s += '\n🔥 The losers-bracket champ wins the first grand final! **Bracket reset:** one more game decides it all.';
  else if (out && !champion_(T)) s += '\n💀 ' + nm_(E, l) + ' is out.';
  else if (!out && T.fmt === 'double') s += '\n⬇️ ' + nm_(E, l) + ' drops to the losers bracket.';
  const next = T.matches.find((x) => !x.winner && !x.void && (sideClub_(T, x.a) === w || sideClub_(T, x.b) === w));
  if (next && !champion_(T)) s += '\n➡️ ' + nm_(E, w) + ' plays next in the **' + esc_(next.label) + '**: it opens as soon as the other club is known.';
  return s + linksLine_(C);
}

// The end of a wave: no game, no result.
function deadlines_(T, C) {
  if (T.fmt === 'scramble') return scrPostDue_(T, C, true);
  if (isSlow_(C, T)) return spClose_(T, C);
  const t = Date.now(), E = entrantMap_();
  let changed = false;
  for (const m of T.matches) {
    if (!m.openAt || m.winner || m.void || m.pend || m.flag || !m.deadline || t < m.deadline) continue;
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    if (lc_(C.NO_SHOW) === 'commish') {
      m.flag = true; changed = true;
      post_('⏰ **' + esc_(m.label) + '** · no game yet, the organizer will decide\n> ⚾ ' + who_(E, a, false) + '\n> ⚾ ' + who_(E, b, false));
      log_('system', 'No-show (commish)', m.id);
      continue;
    }
    const w = seedOf_(T, a) < seedOf_(T, b) ? a : b;
    finish_(T, m, w, null, 'no-show');
    post_(resultText_(T, m, E, C, '⏰ No game was played before the deadline, so the higher seed moves on.'));
    changed = true;
  }
  return changed;
}
// Extra honors for the champion post: both grand finalists (double elimination) and the best low-star club.
function prizeLines_(T, E, C, champ) {
  let s = '';
  const gf = T.matches.find((m) => m.id === 'GF');
  if (T.fmt === 'double' && gf) {
    const a = sideClub_(T, gf.a), b = sideClub_(T, gf.b);
    if (a > 0 && b > 0) s += '\n🏅 Grand finalists: ' + who_(E, a, true) + ' (winners-bracket champ) and ' + who_(E, b, true) + ' (losers-bracket champ)';
  }
  const lim = Number(norm_(C.LOW_STAR_PRIZE));
  if (norm_(C.LOW_STAR_PRIZE) !== '' && lim >= 0) {
    const best = lowStarBest_(T, E, lim, champ);
    if (best) s += '\n⭐ Best club at ' + lim + '★ and under: ' + who_(E, best.club, true) + ' (' + best.stars + '★) · ' + best.wins + ' win' + (best.wins === 1 ? '' : 's') + (best.last ? ', last played the ' + esc_(best.last) : '');
  }
  return s;
}
// The low-star club that went furthest: most wins (byes don't count), then the one that lasted longest. The
// champion has a prize already, so it's the next one.
function lowStarBest_(T, E, lim, champ) {
  const rows = T.seeds.map((x) => x.club).filter((c) => c !== champ && E[c] && norm_(E[c].Stars) !== '' && Number(E[c].Stars) <= lim).map((c) => {
    const ms = T.matches.filter((m) => !m.bye && !m.void && m.winner && (m.winner === c || m.loser === c));
    const last = ms.sort((a, b) => (a.doneAt || 0) - (b.doneAt || 0)).pop();
    return { club: c, stars: Number(E[c].Stars), wins: ms.filter((m) => m.winner === c).length, at: last ? last.doneAt || 0 : 0, last: last ? last.label : '' };
  });
  rows.sort((a, b) => b.wins - a.wins || b.at - a.at || a.stars - b.stars);
  return rows[0] || null;
}
// ⏰ The prizes and how long is left to sign up, for a nudge before sign-ups close.
function reminderText_(C) {
  const close = when_(C.SIGNUP_CLOSE, C), start = when_(C.START, C), t = Date.now();
  const n = (() => { try { return entrants_().rows.filter((r) => r.Status !== 'Withdrawn').length; } catch (e) { return 0; } })();
  const hrs = close > t ? (close - t) / 3600e3 : 0, left = hrs >= 1.5 ? Math.round(hrs) + ' hours' : hrs > 0 ? Math.max(1, Math.round(hrs * 60)) + ' minutes' : '';
  const prizes = norm_(C.PRIZES).split(/\s+·\s+/).map(norm_).filter(Boolean);
  return (left ? '# ⏰ ' + left + ' left to join the ' + esc_(C.TOURNEY_NAME) + '!\n' : '# 🏆 The ' + esc_(C.TOURNEY_NAME) + '\n') +
    '**' + n + ' club' + (n === 1 ? '' : 's') + ' in.** Sign-ups close ' + ts_(close) + ' (' + tsR_(close) + ')' + (start ? ', first pitch ' + ts_(start) : '') + '.' +
    (Math.max(1, Number(C.MAX_PER_OWNER) || 1) > 1 ? ' Owners can enter up to ' + Math.max(1, Number(C.MAX_PER_OWNER) || 1) + ' clubs.' : '') + '\n' +
    (prizes.length ? '\n**🎁 Up for grabs**\n' + prizes.map((x) => '> ' + esc_(x)).join('\n') + '\n' : '') +
    (lc_(C.SEEDING) === 'random' ? '\n-# Seeds are a random draw, reshuffled with every new sign-up: clubs with similar stars meet in their first games, and one owner\'s clubs are kept apart. Check the live bracket for where you stand.' : '') + linksLine_(C);
}
function adminSignupReminder() {
  withUi_((ui) => {
    const C = cfg_(); if (!webhook_(C)) return 'No Discord webhook in Config for the ' + norm_(C.TOURNEY_NAME) + '.';
    const txt = reminderText_(C);
    if (ui.alert('⏰ Post this to Discord?', txt.slice(0, 1500), ui.ButtonSet.YES_NO) !== ui.Button.YES) return '';
    post_(txt); return 'Posted.';
  });
}
// 🎙️ A Discord poll for the tournament's Most Valuable Chatter (or anything else), posted by the tournament's webhook.
function adminMvcPoll() {
  withUi_((ui) => {
    const C = cfg_(), url = webhook_(C); if (!url) return 'No Discord webhook in Config for the ' + norm_(C.TOURNEY_NAME) + '.';
    const r = ui.prompt('🎙️ MVC poll: ' + norm_(C.TOURNEY_NAME), 'Who\'s up for Most Valuable Chatter? Type up to 10 names, separated by commas. The poll runs 24 hours (change it with "hours=12" at the end).', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    let txt = norm_(r.getResponseText()), hours = 24; const hm = /hours\s*=\s*(\d+)/i.exec(txt); if (hm) { hours = Math.max(1, Math.min(168, Number(hm[1]))); txt = txt.replace(hm[0], ''); }
    const names = txt.split(/[,\n]/).map(norm_).filter(Boolean).slice(0, 10);
    if (names.length < 2) return 'Give at least two names.';
    const res = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ username: norm_(C.TOURNEY_NAME) || 'Tournament', allowed_mentions: { parse: [] },
      content: '🎙️ **Most Valuable Chatter of the ' + esc_(C.TOURNEY_NAME) + '!** Who kept the chat rolling? Vote below. ' + (norm_(C.PRIZES) && /mvc|chatter/i.test(C.PRIZES) ? '' : 'The winner gets a prize. ') + '🐶' + (boardUrl_(C) ? '\n🗂️ [Live bracket](<' + boardUrl_(C) + '>)' : ''),
      poll: { question: { text: 'MVC of the ' + norm_(C.TOURNEY_NAME).slice(0, 250) + '?' }, answers: names.map((n) => ({ poll_media: { text: n.slice(0, 55) } })), duration: hours, allow_multiselect: false } }) });
    const code = res.getResponseCode();
    return code < 300 ? '🎙️ Poll posted: ' + names.length + ' names, open ' + hours + ' hours.' : 'Discord said ' + code + ': ' + res.getContentText().slice(0, 200);
  });
}
// 🏁 Who's out, best finish first: the later the round you went out in, the higher you place; clubs out in
// the same round are split by total runs scored in the tournament. The champion is 1st once it's over.
function standings_(T, E) {
  const runs = {}, wins = {}, losses = {}, last = {};
  T.matches.forEach((m) => { if (!m.winner || m.bye || m.void) return;
    wins[m.winner] = (wins[m.winner] || 0) + 1; losses[m.loser] = (losses[m.loser] || 0) + 1;
    if (m.score) { runs[m.winner] = (runs[m.winner] || 0) + m.score[0]; runs[m.loser] = (runs[m.loser] || 0) + m.score[1]; }
    last[m.loser] = m; });
  const champ = champion_(T), stage = (m) => (m.id === 'GF2' ? 1001 : m.id === 'GF' ? 1000 : (m.bracket === 'L' ? 100 : 0) + m.round);
  const isOut = (c) => (T.fmt === 'double' ? (losses[c] || 0) >= 2 || (last[c] && (last[c].id === 'GF2' || (last[c].id === 'GF' && c !== champ && T.done))) : (losses[c] || 0) >= 1);
  const clubs = T.seeds.map((x) => x.club).filter((c) => c > 0);
  const out = clubs.filter((c) => c !== champ && isOut(c)).sort((a, b) => stage(last[b]) - stage(last[a]) || (runs[b] || 0) - (runs[a] || 0));
  const alive = clubs.length - out.length;
  const row = (c, place, how) => ({ id: c, n: E[c] ? norm_(E[c].Club) : 'Club ' + c, o: E[c] ? norm_(E[c].Name) : '', st: E[c] ? lvl_(E[c].Stars) : '', place, how, r: runs[c] || 0, w: wins[c] || 0, l: losses[c] || 0 });
  const rows = []; let place = alive;
  out.forEach((c, i) => { const prev = out[i - 1], same = prev && stage(last[prev]) === stage(last[c]) && (runs[prev] || 0) === (runs[c] || 0);
    if (!same) place = alive + i + 1; rows.push(row(c, place, last[c] ? String(last[c].label || last[c].id).split(' · ')[0] : '')); });
  if (T.done && champ) rows.unshift(row(champ, 1, '👑 Champion'));
  return rows;
}
function crown_(T, C) {
  if (T.fmt === 'scramble') return scrCrown_(T, C);
  const E = entrantMap_(), c = champion_(T); T.done = Date.now();
  const runner = (() => { const f = T.matches.filter((m) => m.bracket === 'F' || m.id === T.final).filter((m) => m.winner && !m.void).pop(); return f ? f.loser : null; })();
  const lossless = lossesOf_(T, c) === 0; T.runner = runner || null;
  post_('# 👑 ' + esc_(E[c] ? E[c].Club : c) + ' wins the ' + esc_(C.TOURNEY_NAME) + '!\n' +
    who_(E, c, true) + ' (#' + seedOf_(T, c) + ' seed) takes it' + (lossless ? ' without a single loss' : ' the hard way, out of the losers bracket') + '. 🎉' +
    (runner ? '\n🥈 Runner-up: ' + who_(E, runner, true) : '') +
    prizeLines_(T, E, C, c) +
    (norm_(C.PRIZES) ? '\n🎁 Prizes: ' + esc_(C.PRIZES) : '') + '\nThanks for playing, everybody! 🐶' + linksLine_(C));
  log_('system', 'Champion', String(c));
}

// ===================== The live bracket: a snapshot the web page reads =====================
const SBTC_GUILD_ = '1575052455345922048';   // the SBTC Discord server (for channel links on the pages)
function snapshot_(T) {
  T = T || stateGet_();
  const C = cfg_(), E = entrantMap_(), et = entrants_().rows.filter((r) => r.Status !== 'Withdrawn');
  const club = (id) => { if (!(id > 0)) return null; const e = E[id];
    if (e && e.team) return { id, n: 'Team ' + norm_(e.Name), s: seedOf_(T, id), how: e.team.how, clubs: e.team.clubs.map((c) => ({ id: c, n: E[c] ? norm_(E[c].Club) : 'Club ' + c, o: E[c] ? norm_(E[c].Name) : '', st: E[c] ? lvl_(E[c].Stars) : '' })) };
    return e ? { id, n: norm_(e.Club), o: norm_(e.Name), s: T ? seedOf_(T, id) : 0, st: lvl_(e.Stars) } : { id, n: 'Club ' + id }; };
  const snap = {
    name: norm_(C.TOURNEY_NAME), updated: Date.now(), prizes: norm_(C.PRIZES), seeding: lc_(C.SEEDING) || 'signup', delay: Math.max(0, Number(C.POST_DELAY_MINUTES) || 0), form: norm_(C.FORM_LINK), perOwner: Math.max(1, Number(C.MAX_PER_OWNER) || 1),
    signupClose: when_(C.SIGNUP_CLOSE, C), start: when_(C.START, C), waveMin: Math.round(waveMs_(C) / 60000), noClock: !isScr_(C) || isQuick_(C), pace: isSlow_(C) ? 'slowpitch' : isQuick_(C) ? 'quickdraw' : '', partners: lc_(C.SCRAMBLE_PARTNERS) === 'picks' ? 'picks' : 'matched', weekly: lc_(C.REPEAT_WEEKLY) === 'yes', seasonal: lc_(C.REPEAT_WEEKLY) === 'yes' && lc_(C.REPEAT_SEASON) === 'yes', tz: tz_(C),
    auto: (() => { try { return Object.keys(autoOn_()).map(Number).filter((x) => x > 0); } catch (e) { return []; } })(),
    back: (() => { try { return T ? [] : JSON.parse(props_().getProperty('BACK_LIST') || '[]').map((x) => Number(x.id)).filter((x) => x > 0); } catch (e) { return []; } })(),
    stars: starsTxt_(C), chat: (() => { try { const ch = botChannel_(C); return ch ? 'https://discord.com/channels/' + SBTC_GUILD_ + '/' + ch : ''; } catch (e) { return ''; } })(),
    entrants: et.map((r) => ({ n: norm_(r.Club), o: dn_(r), id: Number(r.ClubID), st: lvl_(r.Stars), p: norm_(r.Partner) })),
  };
  if (!T && isScr_(C)) { try { snap.proj = scrPreview_(et, C); } catch (e) { } }   // 👀 projected teams (not final) until the draw
  else if (!T) {
    // The bracket we're aiming for: today's sign-ups in seed order, the rest "open spots". Placeholders are -1000-k.
    const ord = seededEntrants_(et, C), size = Math.max(Number(C.PREVIEW_SIZE) || 16, pow2_(ord.length));
    const ids = ord.map((r) => Number(r.ClubID)); for (let k = ids.length; k < size; k++) ids.push(-1000 - k);
    const P = lc_(C.FORMAT) === 'single' ? buildSingle_(ids, {}) : buildDouble_(ids, lc_(C.GRAND_FINAL_RESET) !== 'no');
    const Tp = { seeds: ids.map((c, i) => ({ club: c, seed: i + 1 })), matches: P.matches };
    // A club facing an open spot would get a bye if nobody else signs up: the preview moves it to the next round.
    P.matches.forEach((m) => { if (m.bracket !== 'W' || m.round !== 1) return; const a = sideClub_(Tp, m.a), b = sideClub_(Tp, m.b);
      if ((a <= -1000) !== (b <= -1000)) { m.winner = a <= -1000 ? b : a; m.loser = a <= -1000 ? a : b; m.bye = true; } });
    const pc = (id) => id == null ? null : id <= -1000 ? { id, n: 'Open spot', s: -999 - id, open: true } : (() => { const e = E[id]; return e ? { id, n: norm_(e.Club), o: norm_(e.Name), s: seedOf_(Tp, id), st: lvl_(e.Stars) } : null; })();
    // Put the live bracket's link on the sign-up form once the web app is deployed.
    try { const url = boardUrl_(C), pr = props_();
      if (url && norm_(C.FORM_ID) && pr.getProperty('FORM_LINKED') !== url) { FormApp.openById(norm_(C.FORM_ID)).setDescription(FORM_DESC + '\n\n📋 The bracket preview and who\'s in: ' + url); pr.setProperty('FORM_LINKED', url); } } catch (e) { }
    snap.preview = { size, filled: ord.length, fmt: lc_(C.FORMAT) === 'single' ? 'single' : 'double', seeding: lc_(C.SEEDING) || 'signup',
      matches: P.matches.map((m) => { const a = sideClub_(Tp, m.a), z = sideClub_(Tp, m.b), lb = m.bracket !== 'W';
        return { id: m.id, b: m.bracket, r: m.round, l: m.label, a: lb && a <= -1000 ? null : pc(a), z: lb && z <= -1000 ? null : pc(z), byeA: lb && a <= -1000, byeZ: lb && z <= -1000, v: false }; }) };
  }
  if (T) {
    snap.fmt = T.fmt; snap.lbHold = !!T.lbHold; snap.wave = T.wave || 0; snap.done = !!T.done; snap.champ = T.done ? club(champion_(T)) : null; snap.runner = T.done && T.runner ? club(T.runner) : null;
    snap.seeds = T.seeds.map((s) => club(s.club));
    // Only what Discord has been told: a match's winner shows once its result posted; a pending game shows as "game found".
    snap.matches = T.matches.map((m) => ({ id: m.id, b: m.bracket, r: m.round, l: m.label, a: club(sideClub_(T, m.a)), z: club(sideClub_(T, m.b)),
      byeA: sideClub_(T, m.a) === BYE, byeZ: sideClub_(T, m.b) === BYE, w: m.winner > 0 ? m.winner : null, sc: m.score || null, how: m.how || '', bye: !!m.bye, v: !!m.void,
      open: !!m.openAt && !m.winner && !m.void, dl: m.deadline || 0, g: m.pend ? m.pend.gid : (m.gid || ''), live: !!m.pend, flag: !!m.flag,
      fa: m.a && m.a.from ? m.a.from + ':' + (m.a.take || 'W') : '', fz: m.b && m.b.from ? m.b.from + ':' + (m.b.take || 'W') : '',   // where each side comes from ("WR1M1:L" = the loser of WR1M1), for "your path"
      nas: m.winner && m.nassau ? m.nassau : null, mp: m.winner && m.mp ? { a: m.mp.a, b: m.mp.b, run: m.mp.run, res: m.mp.res, clinch: m.mp.clinch, ca: m.mp.ca, cb: m.mp.cb, bogey: m.mp.bogey || '', sd: m.mp.sd || 0, sa: m.mp.sa || null, sb: m.mp.sb || null } : null, found: (m.games || []).filter((g) => g.gid).length,
      sp: m.legs && !m.winner ? (() => { const o = {}; ['A', 'B'].forEach((k) => { const x = m.legs[k]; if (x) o[k] = x.ra != null && x.airs <= Date.now() ? { aired: true, ra: x.ra, rb: x.rb, g: x.gid || '' } : { aired: false, g: x.gid || '' }; }); return o; })() : null,   // 📺 v3.74: g = the game ID, for watch links
      lg: m.legs ? (() => { const o = {}; ['A', 'B'].forEach((k) => { const x = m.legs[k]; if (x && x.ra != null && x.airs <= Date.now()) o[k] = { ra: x.ra, rb: x.rb }; }); return Object.keys(o).length ? o : null; })() : null,   // 🏆 aired Slow Pitch scores, kept after the match (the Hill settles game-by-game bets from them)
      nr: !m.winner && m.nineRes ? m.nineRes : null, prov: !!m.prov,
      // ⚾ The plain game finals for the "SmallBall scoring" view: every game once the match is final, or a revealed nine's games (no spoilers).
      gr: m.games ? m.games.filter((g) => g.gid && g.ra != null && (g.airs || 0) <= Date.now() && ((m.winner && !m.prov) || (m.nineOut && m.nineOut[g.nine])))
        .map((g) => ({ nine: g.nine, an: plainName_(E, g.a), bn: plainName_(E, g.b), ra: g.ra, rb: g.rb,
          la: g.la ? g.la.slice(0, 9).map((v) => (v == null || v === '' ? '' : String(v))) : null, lb: g.lb ? g.lb.slice(0, 9).map((v) => (v == null || v === '' ? '' : String(v))) : null })) : null,
      games: m.games && !m.winner ? m.games.map((g) => { const o = { nine: g.nine, an: plainName_(E, g.a), bn: plainName_(E, g.b), teen: E[g.tee] ? norm_(E[g.tee].Name) : '', ta: g.tee === g.a, g: g.gid || '', aired: !!(g.gid && g.airs <= Date.now()) };
        if (o.aired && m.nineOut && m.nineOut[g.nine]) { o.ra = g.ra; o.rb = g.rb; } return o; }) : null }));
    if (T.fmt !== 'scramble') try { snap.out = standings_(T, E); } catch (e) { }
    if (T.fmt === 'scramble') { try { snap.stroke = strokePlay_(T, E); } catch (e) { } }
    if (T.fmt === 'scramble') { snap.fmt = 'scramble'; snap.alt = T.alt && E[T.alt] ? { n: norm_(E[T.alt].Club), o: norm_(E[T.alt].Name) } : null; }
  }
  if (isScr_(C)) { snap.consol = scrConsol_(T, C); snap.scale = SCR_D_(T) ? 'D' : ''; try { snap.scoring = scrScoring_(T, C, et); } catch (e) { } }
  else { try { snap.leagues = leagues_(C); } catch (e) { } }
  sheet_(SHEETS.BOARD).getRange(1, 1).setValue(JSON.stringify(snap));
  try { const pf = signupPrefill_(C); if (pf) snap.pf = pf; } catch (e) { }   // ✍️ for the Club Kit: the sign-up form, filled in
  // v4.39: marked unsaved until GitHub has it, so a save that's turned away (or times out) goes again on a later minute.
  { const gp = props_(); if (gp.getProperty('GITHUB_TOKEN') && !gp.getProperty('GH_BAD')) gp.setProperty('GH_DIRTY', String(Date.now() + 2 * 60000));
    let ok = false; try { ok = ghPush_(snap); } catch (e) { log_('system', 'GitHub save failed', String(e.message || e)); }
    if (ok || gp.getProperty('GH_BAD')) gp.deleteProperty('GH_DIRTY'); }
  try { updateIndex_(snap); } catch (e) { log_('system', 'Tournaments page not updated', String(e.message || e)); }
  // A readable Matches tab for the organizer.
  if (T) {
    const sh = sheet_(SHEETS.MATCHES, ['ID', 'Match', 'Club A', 'Club B', 'Status', 'Winner', 'Score', 'Game', 'Opens', 'Deadline']);
    const rows = T.matches.filter((m) => !m.void).map((m) => { const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
      return [m.id, m.label, a > 0 ? plainName_(E, a) : a === BYE ? 'bye' : 'TBD', b > 0 ? plainName_(E, b) : b === BYE ? 'bye' : 'TBD',
        m.winner ? (m.bye ? 'Bye' : m.how ? 'Done (' + m.how + ')' : 'Done') : m.flag ? 'Needs the organizer' : m.pend ? 'Game found, airing' : m.openAt ? 'Open' : 'Waiting',
        m.winner > 0 ? plainName_(E, m.winner) : '', m.score ? m.score.join('-') : '', m.pend ? m.pend.gid : m.gid || '', m.openAt ? new Date(m.openAt) : '', m.deadline ? new Date(m.deadline) : '']; });
    if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 10).clearContent();
    if (rows.length) sh.getRange(2, 1, rows.length, 10).setValues(rows);
  }
}


// ===================== The bracket on GitHub Pages =====================
// The token lives in Script Properties (never on a tab). Each change to the bracket is saved as one small JSON
// file in the repo; the page next to it reads that file. Nothing is sent when the bracket hasn't changed.
function ghPush_(snap, force) {
  const C = cfg_(), key = JSON.stringify(Object.assign({}, snap, { updated: 0 }));
  if (norm_(C.GITHUB_PATH)) try { ghPut_(pageDir_(C) + 'index.html', pageHtml_(C), 'Bracket page: ' + (snap.name || 'tournament')); } catch (e) { }   // only uploads when the page itself changed
  return ghPut_(norm_(C.GITHUB_PATH) || 'docs/brawl/bracket.json', JSON.stringify(snap), 'Bracket update: ' + (snap.name || 'tournament'), key, force);
}
// One file in the repo, saved only when it changed. hashSrc = what counts as "changed" (default: the text itself).
function ghPut_(path, body, message, hashSrc, force) {
  const pr = props_(), tok = pr.getProperty('GITHUB_TOKEN');
  if (!tok || pr.getProperty('GH_BAD')) return false;   // a dead key stays quiet until it's reconnected
  const C = cfg_(), repo = norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools';
  const hk = path === (norm_(C.GITHUB_PATH) || 'docs/brawl/bracket.json') ? 'GH_HASH' : 'GH_HASH:' + path;
  const hash = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, (hashSrc == null ? body : hashSrc) + repo + path, Utilities.Charset.UTF_8));
  if (!force && pr.getProperty(hk) === hash) return true;
  const api = ghApi_(repo, path), headers = ghHeaders_(tok);
  for (let attempt = 0; attempt < 4; attempt++) {   // another save landed first (409): the Hill, the robots and the League save here too
    if (attempt) Utilities.sleep(attempt * 1000);
    let sha = null;
    const g = UrlFetchApp.fetch(api, { headers, muteHttpExceptions: true });
    if (g.getResponseCode() === 200) try { sha = JSON.parse(g.getContentText()).sha; } catch (e) { }
    else if (g.getResponseCode() === 401 || g.getResponseCode() === 403) { pr.setProperty('GH_BAD', '1'); log_('system', 'GitHub key stopped working', 'GitHub said ' + g.getResponseCode() + '. The live page is paused: make a key (or reuse your current one) and use the menu: 🐙 Connect again.'); return false; }
    else if (g.getResponseCode() !== 404) { log_('system', 'GitHub read failed', g.getResponseCode() + ' ' + g.getContentText().slice(0, 200)); return false; }
    const payload = { message, content: Utilities.base64Encode(body, Utilities.Charset.UTF_8) };
    if (sha) payload.sha = sha;
    const r = UrlFetchApp.fetch(api, { method: 'put', headers, contentType: 'application/json', payload: JSON.stringify(payload), muteHttpExceptions: true });
    const code = r.getResponseCode();
    if (code === 200 || code === 201) { pr.setProperty(hk, hash); return true; }
    if (code !== 409 && code !== 422) { log_('system', 'GitHub save failed', code + ' ' + r.getContentText().slice(0, 200)); return false; }
  }
  log_('system', 'GitHub save failed', 'four tries met another save: ' + path);
  return false;
}
const ghApi_ = (repo, path) => 'https://api.github.com/repos/' + repo + '/contents/' + path.split('/').map(encodeURIComponent).join('/');
const ghHeaders_ = (tok) => ({ Authorization: 'Bearer ' + tok, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' });
// Read a text file from the repo (null if it isn't there or GitHub isn't connected).
function ghGet_(path) {
  const pr = props_(), tok = pr.getProperty('GITHUB_TOKEN');
  if (!tok || pr.getProperty('GH_BAD')) return null;
  const C = cfg_(), r = UrlFetchApp.fetch(ghApi_(norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools', path), { headers: Object.assign(ghHeaders_(tok), { Accept: 'application/vnd.github.raw+json' }), muteHttpExceptions: true });
  return r.getResponseCode() === 200 ? r.getContentText() : null;
}
function ghPageUrl_(C) {
  const repo = (norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools').split('/'), path = norm_(C.GITHUB_PATH) || 'docs/brawl/bracket.json';
  const dir = path.replace(/^docs\//, '').replace(/[^/]*$/, '');
  return 'https://' + repo[0].toLowerCase() + '.github.io/' + repo[1] + '/' + dir;
}
function adminConnectGithub() {
  withUi_((ui) => {
    const r = ui.prompt('Connect the GitHub bracket page',
      'Paste a GitHub fine-grained token with "Contents: Read and write" on ' + (norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools') + ' only.\n' +
      'It is kept in the script\'s private settings, not on any tab. Leave it blank and click OK to disconnect.', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const pr = props_(), tok = norm_(r.getResponseText());
    if (!tok) { pr.deleteProperty('GITHUB_TOKEN'); pr.deleteProperty('GH_HASH'); pr.deleteProperty('GH_BAD'); return 'GitHub disconnected.'; }
    pr.setProperty('GITHUB_TOKEN', tok); pr.deleteProperty('GH_HASH'); pr.deleteProperty('GH_BAD');
    const C = cfg_(), url = ghPageUrl_(C);
    snapshot_(stateGet_());
    if (!pr.getProperty('GH_HASH')) return 'GitHub didn\'t accept that token. Check it has Contents: Read and write on the repo, then try again (the Log tab has the details).';
    setCfg_('BOARD_LINK', url);
    snapshot_(stateGet_());   // so the form's description picks up the new link
    return 'Connected! The live bracket is at ' + url + ' (give GitHub a minute the first time). Discord posts now link there.';
  });
}

// ===================== Web page =====================
function doGet(e) {
  const t = e && e.parameter && e.parameter.t;
  if (t && slots_().indexOf(String(t)) > 0) return withSlot_(String(t), () => doGetOne_(e));
  return doGetOne_(e);
}
function doGetOne_(e) {
  const demo = e && e.parameter && e.parameter.demo;
  let snap = demo ? demoSnap_() : null;
  if (!snap) { const v = sheet_(SHEETS.BOARD).getRange(1, 1).getValue(); try { snap = JSON.parse(v || '{}'); } catch (x) { snap = {}; } }
  const safe = JSON.stringify(snap).replace(/</g, '\\u003c');
  const html = (isScr_(cfg_()) ? GOLF_HTML_ : BRACKET_HTML_).replace('__DATA__', function () { return safe; });   // a function, so "$" in names stays as is
  return HtmlService.createHtmlOutput(html).setTitle((snap.name || 'SmallBall Tournament') + ' · bracket')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ===================== Organizer menu =====================
function onOpen() {
  let now = ''; try { now = withSlot_(adminSlot_(), () => norm_(cfg_().TOURNEY_NAME)); } catch (e) { }
  const many = slots_().length > 1;
  SpreadsheetApp.getUi().createMenu('🏆 Tournament')
    .addItem(many ? '🔀 Working on: ' + now + ' (switch)' : '🔀 Working on: ' + now, 'adminSwitch')
    .addItem('🆕 New tournament…', 'adminNewTournament')
    .addItem('🚚 Move a club to another tournament', 'adminMoveClub')
    .addItem('✅ Health check', 'adminHealth')
    .addSeparator()
    .addItem('Set up / repair (form, tabs, triggers)', 'setup')
    .addItem('🔄 Check SmallBall now', 'adminCheckNow')
    .addItem('✅ Settle a match by hand', 'adminSettle')
    .addItem('⏭️ Advance now, score later', 'adminAdvanceEarly')
    .addItem('⏩ Post a found result now (skip the airing wait)', 'adminAirNow')
    .addItem('🎯 Count a game for a match (by game ID)', 'adminCountGame')
    .addItem('↩️ Undo a match result', 'adminUndo')
    .addItem('📣 Post the sign-up announcement', 'adminAnnounce')
    .addItem('🗂️ Post the bracket to Discord', 'adminPostBracket')
    .addItem('🎲 Draw the bracket now (close sign-ups early)', 'adminDrawNow')
    .addItem('🧪 Test the Discord webhook', 'adminTestWebhook')
    .addItem('⏰ Post the prizes + sign-up reminder', 'adminSignupReminder')
    .addItem('🔁 Retry sign-ups (re-run form answers by club ID)', 'adminRetrySignups')
    .addItem('🎙️ Post an MVC poll (Most Valuable Chatter)', 'adminMvcPoll')
    .addItem('🧪 Mock tournament (test posts in Discord)', 'adminMockTournament')
    .addItem('🗑️ Delete the mock test posts', 'adminDeleteMockPosts')
    .addItem('🏦 Update the Prize Vault now', 'adminVaultNow')
    .addItem('👥 Allow two clubs per owner', 'adminTwoPerOwner')
    .addItem('🐙 Connect the GitHub bracket page', 'adminConnectGithub')
    .addItem('🔑 Connect SmallBall box scores (Scramble)', 'adminConnectSmallBall')
    .addItem('🤖 Discord bot keys (token + shared secret)', 'adminBotKeys')
    .addItem('🏆 Post the Sign me up button (bot)', 'adminBotPostButton')
    .addItem('📺 Twitch sign-up link code (!join)', 'adminTwitchLinkCode')
    .addItem('🪪 Post the My SBTC Account panel (bot)', 'adminBotPostJoin')
    .addItem('🔁 Repeat this tournament weekly (on/off)', 'adminRepeatWeekly')
    .addItem('🏈 CFB Playoff: set up games (warm-up)', 'adminCfbSetup')
    .addItem('🏈 CFB Playoff: republish squads + games', 'adminCfbPublish')
    .addItem('🏈 CFB Playoff: set the Discord channel', 'adminCfbChannel')
    .addItem('🏈 CFB Playoff: load the real playoff bracket', 'adminCfbLoadPlayoff')
    .addItem('🏈 CFB Playoff: send a test email', 'adminCfbTestEmail')
    .addItem('🏈 Republish the CFB Playoff fans list', 'adminPublishFans')
    .addItem('⚾ Republish the Lockout League page data', 'adminPublishLeague')
    .addItem('⚾ League: check games now', 'adminLeagueCheckNow')
    .addItem('⚾ League: set the Discord channel', 'adminLeagueChannel')
    .addItem('⚾ League: send a test email (allows emails)', 'adminLeagueTestEmail')
    .addItem('⚾ League: ads and site banner on/off', 'adminLeaguePromo')
    .addItem('⚾ League: trial-run note on/off', 'adminLeagueTrial')
    .addItem('⚾ League: email every owner a note (grow your squads)', 'adminLeagueOwnerNote')
    .addItem('⚾ League: preview the series emails (to you)', 'adminLeaguePreviewEmails')
    .addItem('🤖 Add / refresh the slash commands', 'adminBotRegister')
    .addItem('📧 Email: send from alerts@smallball.club (on/off)', 'adminMailVia')
    .addItem('📧 Email: send me a test from alerts@smallball.club', 'adminMailTest')
    .addItem('⚾ On Deck: send a preview', 'adminOnDeckPreview')
    .addItem('⚔ Challenged: check now', 'adminChallengedNow')
    .addItem('🔋 TP alerts: check now', 'adminTpNow')
    .addItem('⛰️ Hill Round-Up: send a preview', 'adminHillRoundUpPreview')
    .addItem('⛰️ Hill alerts: invite Hill players (preview first)', 'adminHillInvite')
    .addItem('📊 Emails sent this month', 'adminMailCount')
    .addItem('📧 Email readers: who gets what', 'adminEmailReaders')
    .addItem('🩺 Ecosystem report: send me one now', 'adminDeskNow')
    .addItem('☀ Morning Round-Up: send a preview', 'adminRoundUpPreview')
    .addItem('🤖 Discord bot set-up checklist', 'adminBotHelp')
    .addItem('🧪 Practice round (Scramble box-score test)', 'adminPracticeRound')
    .addSeparator()
    .addItem('🆕 New tournament (question boxes)', 'adminNewTournamentBoxes')
    .addItem('🧹 Start over (clear the bracket, keep sign-ups)', 'adminResetBracket')
    .addToUi();
}
// Menu items act on the tournament you're working on (🔀 to switch).
function withUi_(fn) {
  const ui = SpreadsheetApp.getUi();
  withSlot_(adminSlot_(), () => { try { const msg = fn(ui); if (msg) ui.alert(msg); } catch (e) { if (!(e && e.cancel)) ui.alert('Problem: ' + (e.message || e)); } });
}
function setup() {
  const ss = ss_(); props_().setProperty('SHEET_ID', ss.getId());
  slots_().forEach((sl) => withSlot_(sl, setupOne_));
  installTriggers_();
  const C = withSlot_(adminSlot_(), cfg_);
  try { SpreadsheetApp.getUi().alert('Set up ✅\n\nSign-up form for the ' + norm_(C.TOURNEY_NAME) + ': ' + norm_(C.FORM_LINK) + (slots_().length > 1 ? '\n\n' + slots_().length + ' tournaments in this Sheet, all checked.' : '') + '\n\nNext: run ✅ Health check.'); } catch (e) { }
}
// Tabs, settings and the sign-up form for one tournament.
function setupOne_() {
  const sh = sheet_(SHEETS.CONFIG, ['Key', 'Value', 'Notes']), have = {};
  sh.getRange('B:B').setNumberFormat('@');   // keep times as typed (before writing them)
  sh.getDataRange().getValues().slice(1).forEach((r) => { have[norm_(r[0])] = true; });
  Object.keys(DEFAULTS).forEach((k) => { if (!have[k]) sh.appendRow([k, DEFAULTS[k][0], DEFAULTS[k][1]]); });
  sheet_(SHEETS.ENTRANTS, ENTRANT_COLS).getRange('C:C').setNumberFormat('@');
  [SHEETS.MATCHES, SHEETS.LOG, SHEETS.STATE, SHEETS.BOARD].forEach((n) => sheet_(n, n === SHEETS.LOG ? ['Time', 'Actor', 'Action', 'Details'] : null));
  sheet_(SHEETS.ROSTER, ROSTER_COLS).getRange('C:C').setNumberFormat('@');
  CFG_CACHE = null; const C = cfg_();
  let form = null;
  try { if (norm_(C.FORM_ID)) form = FormApp.openById(norm_(C.FORM_ID)); } catch (e) { form = null; }
  if (!form) {
    form = makeForm_(norm_(C.TOURNEY_NAME));
    setCfg_('FORM_ID', form.getId());
    if (!norm_(C.FORM_LINK)) setCfg_('FORM_LINK', form.getPublishedUrl());
  }
  // Returning players: every box optional (blank = from your record). Also brings an older form up to date.
  try { form.setDescription(FORM_DESC).setCollectEmail(true); form.getItems(FormApp.ItemType.TEXT).forEach((it) => it.asTextItem().setRequired(false)); } catch (e) { }
  wake_();
  log_('organizer', 'Setup', 'Form ' + form.getId());
  snapshot_();
}
function makeForm_(name) {
  const form = FormApp.create(name + ' · sign-up');
  try { if (form.setPublished) form.setPublished(true); } catch (e) { }   // new Google Forms start unpublished; responders still need "Anyone with the link" (Publish → Responders)
  form.setDescription(FORM_DESC)
    .setCollectEmail(true).setAllowResponseEdits(true).setLimitOneResponsePerUser(false)
    .setConfirmationMessage('Got it! Watch the tournament channel in Discord: your sign-up shows there within a minute (or a red ❌ if something needs fixing).');
  form.addTextItem().setTitle(Q.DISCORD);
  form.addTextItem().setTitle(Q.DISCORD_ID).setHelpText('Discord → Settings → Advanced → Developer Mode on, then right-click your name → Copy User ID. A long number. Optional.');
  form.addTextItem().setTitle(Q.OWNER);
  form.addTextItem().setTitle(Q.CLUB);
  form.addTextItem().setTitle(Q.CLUB_ID).setHelpText('The number on your club page.');
  form.addTextItem().setTitle(Q.STARS).setHelpText('Optional, for seeding and the bracket.');
  try { form.setDestination(FormApp.DestinationType.SPREADSHEET, ss_().getId()); } catch (e) { }
  return form;
}
// One clock for every tournament, and one sign-up trigger per form.
function installTriggers_() {
  ScriptApp.getProjectTriggers().forEach((t) => { if (['onTourneyFormSubmit', 'tick'].indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t); });
  slots_().forEach((sl) => withSlot_(sl, () => { const id = norm_(cfg_().FORM_ID);
    if (id) try { ScriptApp.newTrigger('onTourneyFormSubmit').forForm(FormApp.openById(id)).onFormSubmit().create(); } catch (e) { log_('system', 'Form trigger failed', String(e.message || e)); } }));
  ScriptApp.newTrigger('tick').timeBased().everyMinutes(1).create();
}
function adminCheckNow() { withUi_(() => { wake_(); tick(); slots_().forEach((sl) => { try { withSlot_(sl, () => { if (!stateGet_()) snapshot_(); }); } catch (e) { } });   // every tournament still taking sign-ups gets its page refreshed
  const T = stateGet_(); return T ? 'Checked. Wave ' + (T.wave || 0) + (T.done ? ' · finished' : '') + '. See the Matches tab.' : 'Checked. No bracket yet: it\'s drawn when sign-ups close.'; }); }
function adminDrawNow() { withUi_((ui) => { if (stateGet_()) return 'The bracket is already drawn.'; if (ui.alert('Close sign-ups and draw the bracket now?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return ''; drawBracket_(); snapshot_(); return stateGet_() ? 'Bracket drawn and posted.' : 'Not enough clubs yet.'; }); }
function adminPostBracket() { withUi_(() => { const T = stateGet_(); if (!T) return 'No bracket yet.'; post_(bracketText_(T)); return 'Posted.'; }); }
function bracketText_(T) {
  const C = cfg_(), E = entrantMap_(), L = ['🗂️ **' + esc_(C.TOURNEY_NAME) + ' · where it stands**'];
  const sec = (title, list) => { if (!list.length) return; L.push('\n**' + title + '**'); list.forEach((m) => { const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    L.push((m.winner ? '✅ ' : m.openAt ? '🔴 ' : '▫️ ') + esc_(m.label) + ': ' + (a > 0 ? who_(E, a, false) : 'TBD') + ' vs ' + (b > 0 ? who_(E, b, false) : 'TBD') + (m.winner > 0 ? ' → **' + who_(E, m.winner, false) + '**' + (m.score ? ' ' + m.score.join('–') : '') : '')); }); };
  const real = T.matches.filter((m) => !m.void && !m.bye);
  sec('Winners bracket', real.filter((m) => m.bracket === 'W'));
  sec('Losers bracket', real.filter((m) => m.bracket === 'L'));
  sec('Grand final', real.filter((m) => m.bracket === 'F'));
  return L.join('\n') + linksLine_(C);
}
function adminSettle() {
  withUi_((ui) => {
    const T = stateGet_(); if (!T) return 'No bracket yet.';
    const E = entrantMap_(), open = T.matches.filter((m) => !m.winner && !m.void && sideClub_(T, m.a) > 0 && sideClub_(T, m.b) > 0);
    if (!open.length) return 'No match is waiting for a result.';
    const list = open.map((m) => m.id + ': ' + m.label + ' · ' + plainName_(E, sideClub_(T, m.a)) + ' (' + sideClub_(T, m.a) + ') vs ' + plainName_(E, sideClub_(T, m.b)) + ' (' + sideClub_(T, m.b) + ')').join('\n');
    const r1 = ui.prompt('Settle a match', list + '\n\nType: MATCH-ID WINNER-CLUB-ID [score like 5-3]\ne.g. WR1M2 640335 5-3', ui.ButtonSet.OK_CANCEL);
    if (r1.getSelectedButton() !== ui.Button.OK) return '';
    const parts = norm_(r1.getResponseText()).split(/\s+/), m = open.find((x) => x.id === parts[0]);
    if (!m) return 'No open match ' + parts[0] + '.';
    const w = Number(parts[1]), a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    if (w !== a && w !== b) return 'The winner must be ' + a + ' or ' + b + '.';
    const sc = /^(\d+)-(\d+)$/.exec(parts[2] || ''), p = sc ? { gid: '', ra: w === a ? +sc[1] : +sc[2], rb: w === a ? +sc[2] : +sc[1] } : null;
    m.flag = false; finish_(T, m, w, p, 'organizer');
    post_(resultText_(T, m, E, cfg_(), '🧑‍⚖️ Settled by the organizer.'));
    if (crownReady_(T) && !T.done) crown_(T, cfg_());
    stateSet_(T); snapshot_(T); wake_(); return 'Settled ' + m.id + '.';
  });
}
// ⏭️ Advance now, score later: send a team through while a game is still going; the match is scored in full when its
// last game airs (and flagged if the score disagrees).
function adminAdvanceEarly() {
  withUi_((ui) => {
    const T = stateGet_(); if (!T) return 'No bracket yet.';
    const E = entrantMap_(), open = T.matches.filter((m) => !m.winner && !m.void && sideClub_(T, m.a) > 0 && sideClub_(T, m.b) > 0);
    if (!open.length) return 'No match is waiting for a result.';
    const list = open.map((m) => m.id + ': ' + m.label + ' · ' + plainName_(E, sideClub_(T, m.a)) + ' (' + sideClub_(T, m.a) + ') vs ' + plainName_(E, sideClub_(T, m.b)) + ' (' + sideClub_(T, m.b) + ')').join('\n');
    const r1 = ui.prompt('⏭️ Advance now, score later', list + '\n\nType: MATCH-ID WINNER-ID (the number in brackets)\nThe match is still scored in full when its last game airs.', ui.ButtonSet.OK_CANCEL);
    if (r1.getSelectedButton() !== ui.Button.OK) return '';
    const parts = norm_(r1.getResponseText()).split(/\s+/), m = open.find((x) => x.id === parts[0]);
    if (!m) return 'No open match ' + parts[0] + '.';
    const w = Number(parts[1]), a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    if (w !== a && w !== b) return 'The winner must be ' + a + ' or ' + b + '.';
    m.flag = false; finish_(T, m, w, null, 'organizer'); m.prov = !!m.games;
    post_('⏭️ **' + esc_(m.label) + ':** the organizer sends **' + esc_(ownId_(E, w)) + '** through so the next match can start.' + (m.prov ? ' The full score posts when the last game airs.' : ''));
    if (crownReady_(T) && !T.done) crown_(T, cfg_());
    stateSet_(T); snapshot_(T); wake_(); return 'Advanced ' + m.id + '.';
  });
}
function adminUndo() {
  withUi_((ui) => {
    const T = stateGet_(); if (!T) return 'No bracket yet.';
    const E = entrantMap_(), done = T.matches.filter((m) => m.winner > 0 && !m.bye);
    const r1 = ui.prompt('Undo a result', done.map((m) => m.id + ': ' + m.label + ' → ' + plainName_(E, m.winner)).join('\n') + '\n\nType the match ID. Matches that came after it are cleared too.', ui.ButtonSet.OK_CANCEL);
    if (r1.getSelectedButton() !== ui.Button.OK) return '';
    const m = done.find((x) => x.id === norm_(r1.getResponseText())); if (!m) return 'No such finished match.';
    // Clear this match and everything that depends on it.
    const clear = (id) => { T.matches.forEach((x) => { if ((x.a.from === id || x.b.from === id || x.resetOf === id) && (x.winner || x.openAt || x.void || x.pend)) { clear(x.id); } if (x.a.from === id || x.b.from === id || x.resetOf === id) { delete x.winner; delete x.loser; delete x.score; delete x.gid; delete x.how; delete x.bye; delete x.void; delete x.pend; delete x.openAt; delete x.deadline; delete x.flag; delete x.games; delete x.nassau; delete x.mp; } }); };
    clear(m.id); delete m.games; delete m.nassau; delete m.mp; delete m.winner; delete m.loser; delete m.score; delete m.gid; delete m.how; m.pend = null; m.flag = false; delete T.done;
    if (T.fmt === 'scramble') m.deadline = Math.max(m.deadline || 0, Date.now() + waveMs_(cfg_())); else m.deadline = 0;
    settle_(T); stateSet_(T); snapshot_(T); wake_();
    post_('↩️ The organizer reopened **' + esc_(m.label) + '**.' + linksLine_(cfg_()));
    return 'Reopened ' + m.id + '.';
  });
}
function adminTestWebhook() { withUi_(() => { post_('🧪 Test from the **' + esc_(cfg_().TOURNEY_NAME) + '** script: the webhook works!' + linksLine_(cfg_())); return 'Sent. Check Discord.'; }); }
// ===================== 🧪 Mock tournament =====================
// Plays a pretend bracket from sign-up close to champion through the REAL code (bracket, waves, game found,
// results, a tie, a no-show, the crown), posting to this tournament's Discord channel with a 🧪 TEST tag.
// Nothing touches the real bracket, sign-ups, Log or web page, and nobody is pinged (pretend owners).
// Every post's message ID is kept so 🗑️ Delete the mock test posts can remove them all afterwards.
const MOCK_TAG_ = '-# 🧪 TEST · mock tournament, not real results\n';
function mockSend_(url, name, text) {
  const ids = [];
  const chunks = []; let s = text;
  while (s.length > 1850) { const cut = s.lastIndexOf('\n', 1850); const at = cut > 0 ? cut : 1850; chunks.push(s.slice(0, at)); s = s.slice(at); }
  chunks.push(s);
  chunks.forEach((c) => {
    const go = () => UrlFetchApp.fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'wait=true', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ content: MOCK_TAG_ + c, username: '🧪 ' + (norm_(cfg_().TOURNEY_NAME) || 'Tournament') + ' (TEST)', allowed_mentions: { parse: [] } }) });
    let r = go();
    for (let n = 0; r.getResponseCode() === 429 && n < 4; n++) { let w = 2; try { w = Number(JSON.parse(r.getContentText()).retry_after) || 2; } catch (e) { } Utilities.sleep(Math.min(15, w + 0.5) * 1000); r = go(); }
    if (r.getResponseCode() === 200) { try { ids.push(String(JSON.parse(r.getContentText()).id)); } catch (e) { } }
    Utilities.sleep(2100);   // Discord allows about 30 webhook posts a minute per channel
  });
  return ids;
}
function mockIds_() { let x = []; try { x = JSON.parse(props_().getProperty('MOCK_MSGS') || '[]'); } catch (e) { } return x; }
function adminMockTournament() {
  withUi_((ui) => {
    const C0 = cfg_(), url = webhook_(C0);
    if (!url) return 'No Discord webhook in Config for the ' + norm_(C0.TOURNEY_NAME) + '.';
    if (isScr_(C0)) return 'The mock runs bracket tournaments (single or double elimination), not ⛳ Scrambles.';
    const r = ui.prompt('🧪 Mock tournament: ' + norm_(C0.TOURNEY_NAME), 'This plays a pretend tournament start to finish and posts every announcement to this tournament\'s Discord channel (about 30 to 40 posts over 2 or 3 minutes), each tagged 🧪 TEST. Pretend clubs and owners: nobody is pinged, and the real bracket, sign-ups and page aren\'t touched.\n\nHow many pretend clubs? (4 to 8, blank = 6)\n\nAfterwards, 🗑️ Delete the mock test posts removes every one of them.', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const n = Math.max(4, Math.min(8, Number(norm_(r.getResponseText())) || 6));
    const out = mockRun_(n);
    return '🧪 Mock tournament done: ' + out.posts + ' test posts in Discord' + (out.champ ? ', ' + out.champ + ' won' : '') + '.\n' + out.steps.join(' → ') + '\n\nWhen you\'re done looking: 🏆 Tournament → 🗑️ Delete the mock test posts.';
  });
}
function mockRun_(n) {
  const C0 = cfg_(), url = webhook_(C0), G = globalThis, saved = {}, keep = ['post_', 'entrantMap_', 'stateGet_', 'stateSet_', 'clubGames_', 'log_', 'cfg_', 'tAlerts_'];
  keep.forEach((k) => { saved[k] = G[k]; });
  const ids = mockIds_(), steps = [], save = () => props_().setProperty('MOCK_MSGS', JSON.stringify(ids.slice(-400)));
  const names = ['Mock Mudcats', 'Test Tube Titans', 'Dry Run Dingers', 'Sandbox Sluggers', 'Placeholder Pelicans', 'Dummy Data Dodgers', 'Fake Plastic Trees', 'Rehearsal Rattlers'];
  const owners = ['TestOwner Ace', 'TestOwner Ace', 'TestOwner Bo', 'TestOwner Cy', 'TestOwner Cy', 'TestOwner Di', 'TestOwner Ed', 'TestOwner Fi'];
  const rows = names.slice(0, n).map((nm, i) => ({ ClubID: String(990001 + i), Club: '🧪 ' + nm, Discord: owners[i], DiscordID: '', Stars: String(8 - i), Joined: new Date(Date.now() - (n - i) * 3600e3), Status: 'In' }));
  const E = {}; rows.forEach((x) => { E[Number(x.ClubID)] = x; });
  const C = Object.assign({}, C0, { START: new Date(Date.now() - 60000), POST_DELAY_MINUTES: 0 });
  let T = null, gid = 7700000, tieDone = false, noShow = null, posts = 0;
  try {
    G.cfg_ = () => C;
    G.post_ = (text) => { const got = mockSend_(url, '', text); got.forEach((x) => ids.push(x)); posts += got.length; save(); };
    G.tAlerts_ = () => {};   // a mock never emails anyone
    G.entrantMap_ = () => E; G.stateGet_ = () => T; G.stateSet_ = (x) => { T = x; }; G.log_ = () => {};
    // SmallBall's game list, faked: each open match's game is "played" (one tie gets replayed, one match no-shows).
    G.clubGames_ = (club) => {
      const out = [], t = Date.now();
      T.matches.filter((m) => m.openAt && !m.winner && !m.void && !m.pend && m !== noShow).forEach((m) => {
        const a = sideClub_(T, m.a), b = sideClub_(T, m.b); if (a !== Number(club) && b !== Number(club)) return;
        let ra = 1 + Math.floor(Math.random() * 7), rb = 1 + Math.floor(Math.random() * 7); if (ra === rb) rb++;
        if (!tieDone && m.bracket === 'W' && m.round === 2) { tieDone = true; rb = ra; }
        out.push({ game_id: ++gid, away_team_id: a, home_team_id: b, away_runs: ra, home_runs: rb, kind: 'big', finished_at: new Date(t).toISOString() });
      });
      return out;
    };
    G.post_('# 🧪 TEST: mock tournament incoming\nThe ' + esc_(C0.TOURNEY_NAME) + ' script is running a **pretend tournament** to check its announcements. The next few dozen posts are **not real**: pretend clubs, pretend scores, nobody pinged. They\'ll be deleted after the test. Carry on! 🐶');
    T = createTournament_(rows, C); G.post_(drawnText_(T, C, E)); steps.push('bracket (' + T.fmt + ')');
    for (let i = 0; i < 40 && !T.done; i++) {
      if (waves_(T, C)) steps.push('wave ' + T.wave);
      // One match in wave 2 is a no-show: its window runs out with no game.
      if (!noShow) { const m = T.matches.find((x) => x.wave === 2 && !x.winner && !x.pend); if (m) noShow = m; }
      if (noShow && !noShow.winner && noShow.openAt) noShow.deadline = Date.now() - 1000;
      if (detect_(T, C)) steps.push('games found');
      if (postDue_(T, C)) steps.push('results');
      if (deadlines_(T, C)) steps.push('no-show');
      if (noShow && noShow.flag && !noShow.winner) {   // NO_SHOW = commish: play the organizer settling it by hand
        const a = sideClub_(T, noShow.a), b = sideClub_(T, noShow.b); noShow.flag = false;
        finish_(T, noShow, seedOf_(T, a) < seedOf_(T, b) ? a : b, null, 'organizer'); G.post_(resultText_(T, noShow, E, C, '🧑‍⚖️ The organizer moved the higher seed on.'));
      }
      if (!T.done && crownReady_(T)) { crown_(T, C); steps.push('champion'); }
    }
    G.post_('🧪 **End of the mock tournament.** That was every kind of post the ' + esc_(C0.TOURNEY_NAME) + ' makes: bracket, waves, game found, results, a tie replay, a no-show and the champion. These test posts will be cleaned up shortly.');
    return { posts, steps, champ: T && T.done ? plainName_(E, champion_(T)) : '' };
  } finally { keep.forEach((k) => { G[k] = saved[k]; }); CFG_CACHE = null; save(); }
}
function adminDeleteMockPosts() {
  withUi_((ui) => {
    const ids = mockIds_(), url = webhook_(cfg_());
    if (!ids.length) return 'No mock test posts to delete.';
    if (!url) return 'No Discord webhook in Config.';
    if (ui.alert('Delete ' + ids.length + ' 🧪 TEST posts from Discord?', 'Only the mock tournament\'s posts are deleted. Real posts are untouched.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return '';
    const base = url.split('?')[0], left = []; let gone = 0;
    ids.forEach((id) => {
      let r = null;
      for (let n = 0; n < 4; n++) {
        r = UrlFetchApp.fetch(base + '/messages/' + id, { method: 'delete', muteHttpExceptions: true });
        if (r.getResponseCode() !== 429) break;
        let w = 2; try { w = Number(JSON.parse(r.getContentText()).retry_after) || 2; } catch (e) { } Utilities.sleep(Math.min(15, w + 0.5) * 1000);
      }
      const c = r.getResponseCode(); if (c === 204 || c === 404) gone++; else left.push(id);
      Utilities.sleep(600);
    });
    props_().setProperty('MOCK_MSGS', JSON.stringify(left));
    return '🗑️ Deleted ' + gone + ' test post' + (gone === 1 ? '' : 's') + '.' + (left.length ? ' ' + left.length + ' didn\'t go (Discord busy): run it again.' : '');
  });
}
function adminResetBracket() {
  withUi_((ui) => {
    if (ui.alert('Clear the bracket and every result? Sign-ups stay. Type nothing; just confirm.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return '';
    stateSet_(null); props_().deleteProperty('TOO_FEW_POSTED');
    try { const C = cfg_(); if (norm_(C.FORM_ID)) FormApp.openById(norm_(C.FORM_ID)).setAcceptingResponses(true); } catch (e) { }
    const sh = sheet_(SHEETS.MATCHES); if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).clearContent();
    snapshot_(null); wake_(); log_('organizer', 'Reset', 'bracket cleared');
    return 'Cleared. The bracket is drawn again when sign-ups close (or with "Draw the bracket now").';
  });
}

// ===================== Tournament Central: one Sheet runs tournament after tournament =====================
// 🆕 New tournament: archives the one that just finished, clears the tabs, reopens the same sign-up form under the
// new name (same link, so returning players still sign up with a blank form), gives the new tournament its own
// page at /t/<name>/, adds it to the Tournaments page, and (if you like) posts the announcement.
const slug_ = (s) => lc_(s).normalize('NFKD').replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'tournament';
// 🏛️ Nov 30, one time: the first Sunday Sandlot Scramble goes into the Hall of champions (archived, its final bracket
// stays at its own link) and Scramble #2 opens for sign-ups: Sunday Dec 6, sign-ups close 5:55 PM, first match 6:00 PM.
function scr2Once_(pr) {
  if (pr.getProperty('SCR2_V290')) return;
  const C = cfg_(); if (slugOf_(C) !== 'sunday-sandlot-scramble') return;
  const T = stateGet_(); if (!T || !T.done) return;
  pr.setProperty('SCR2_V290', '1');
  setCfg_('MAX_PER_OWNER', 1); CFG_CACHE = null; const C1 = cfg_();
  const r = startIn_({ name: 'Sunday Sandlot Scramble #2', close: '2026-12-06 17:55', start: '2026-12-06 18:00', wave: Number(C1.WAVE_MINUTES) || 60, fmt: 'scramble',
    kinds: norm_(C1.ALLOWED_KINDS) || 'big', minS: C1.MIN_STARS, maxS: C1.MAX_STARS, max: C1.MAX_CLUBS, prizes: norm_(C1.PRIZES), announce: false, replace: true }, null);
  log_('system', '🏛️ Scramble #1 archived', 'Scramble #2 set up: ' + r.url);
}
const slugOf_ = (C) => norm_(C.SLUG) || slug_(C.TOURNEY_NAME);
const KIND_NAMES_ = { big: 'BigLeague', pro: 'pro', exhibition: 'exhibition' };
const kindsTxt_ = (C) => norm_(C.ALLOWED_KINDS || 'big').split(/\s*,\s*/).filter(Boolean).map((k) => KIND_NAMES_[lc_(k)] || k).join(' or ');
// ⭐ A club's tier is its whole-star level on SmallBall (SmallBall's own rating), checked against MIN_STARS–MAX_STARS.
const starFits_ = (C, st) => { const t = Math.floor(Number(st) + 1e-9), hi = norm_(C.MAX_STARS) === '' ? 10 : Number(C.MAX_STARS); return t >= Number(C.MIN_STARS || 0) && t <= hi; };
const starsTxt_ = (C) => { const lo = Number(C.MIN_STARS || 0), hi = Number(C.MAX_STARS || 10); return lo <= 0 && hi >= 10 ? 'Any club' : lo === hi ? lo + '★ clubs' : lo + '–' + hi + '★ clubs'; };
const htmlEsc_ = (s) => norm_(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Every tournament in this Sheet, for the menus.
function slotList_() {
  return slots_().map((sl) => withSlot_(sl, () => {
    const C = cfg_(), T = stateGet_(), n = entrants_().rows.filter((r) => r.Status !== 'Withdrawn').length;
    const status = T ? (T.done ? 'finished' : 'being played') : n ? n + ' signed up, sign-ups ' + (when_(C.SIGNUP_CLOSE, C) > Date.now() ? 'open' : 'closed') : 'no sign-ups yet';
    return { slot: sl, name: norm_(C.TOURNEY_NAME), status, live: !!(T && !T.done), played: !!T, signups: n };
  }));
}
// 🚚 Move a club from the tournament you're working on to another one still taking sign-ups (e.g. a 4★ club
// from the main Slow Pitch to the Slow Pitch Minor League). Its sign-up is copied over first, then withdrawn here.
function adminMoveClub() {
  withUi_((ui) => {
    const L = slotList_(), cur = adminSlot_();
    if (L.length < 2) return 'There\'s only one tournament in this Sheet. Start the other one first with 🆕 New tournament.';
    const here = L.find((x) => x.slot === cur) || L[0];
    const r = ui.prompt('🚚 Move a club', 'Moving a club OUT of: ' + here.name + '\n\nType the club ID, then the number of the tournament to move it to:\n' +
      L.map((x, i) => (i + 1) + '. ' + x.name + ' · ' + x.status + (x.slot === cur ? '   ← moving from here' : '')).join('\n') + '\n\nExample: 1064 2', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const nums = norm_(r.getResponseText()).match(/\d+/g) || [];
    if (nums.length < 2) return 'Type the club ID and the tournament number, like: 1064 2';
    const id = nums[0], dest = L[Number(nums[1]) - 1];
    if (!dest) return 'There\'s no tournament number ' + nums[1] + '.';
    if (dest.slot === cur) return 'That\'s the tournament the club is already in. Pick the other one.';
    if (dest.played) return dest.name + ' has already been drawn, so it can\'t take new clubs.';
    if (stateGet_()) return here.name + ' has already been drawn, so its clubs are locked in.';
    const et = entrants_(), row = et.rows.find((x) => x.Status !== 'Withdrawn' && norm_(x.ClubID) === id);
    if (!row) return 'Club ' + id + ' isn\'t signed up in ' + here.name + '.';
    const copy = {}; ENTRANT_COLS.forEach((c) => { copy[c] = row[c]; });
    const note = withSlot_(dest.slot, () => {
      const C = cfg_(), dt = entrants_();
      if (dt.rows.some((x) => x.Status !== 'Withdrawn' && norm_(x.ClubID) === id)) return 'already';
      const st = Number(String(copy.Stars || '').replace(/[^\d.]/g, ''));
      const warn = norm_(copy.Stars) !== '' && !isNaN(st) && (st < Number(C.MIN_STARS || 0) || st > Number(C.MAX_STARS || 10)) ? '\n⚠️ Heads up: ' + st + '★ is outside this tournament\'s ' + C.MIN_STARS + '–' + C.MAX_STARS + '★ range. It was moved anyway.' : '';
      copy.Status = 'In'; copy.Seed = ''; appendRow_(dt, copy);
      log_(lc_(copy.Email), 'Moved in', norm_(copy.Club) + ' (' + id + ') from ' + here.name);
      post_('🚚 **' + esc_(norm_(copy.Club)) + '** moves over to the **' + esc_(C.TOURNEY_NAME) + '** · ' + clubTxt_(copy));
      snapshot_(); return 'ok' + warn;
    });
    if (note !== 'already' && note.indexOf('ok') !== 0) return 'Something went wrong moving the club.';
    row.Status = 'Withdrawn'; writeRow_(et, row);
    log_(lc_(row.Email), 'Moved out', norm_(row.Club) + ' (' + id + ') to ' + dest.name);
    snapshot_();
    return '🚚 Done: ' + norm_(row.Club) + ' (' + id + ') is out of ' + here.name + (note === 'already' ? ' (it was already signed up in ' + dest.name + ').' : ' and in ' + dest.name + '. Both pages update in a minute or two, and Discord got a note.' + note.slice(2));
  });
}
// 🌱 One-time setup (Nov 29): the SBTC Slow Pitch Minor League (6★ and under) beside the weekly Slow Pitch, posting
// to the same 🐢・slow-pitch channel (same webhook), same times and format, weekly, with its sign-up card posted.
// Then every club of 6★ or under in the main Slow Pitch moves over. Runs once (MINORS_SETUP), on the first tick.
// 🚫 One-time (v3.48, Slip's OK): Minor League #4 reopened on Dec 13 before the carry-over check existed, so the clubs that
// forfeited in Minor League #3 were carried in. They come out now (they can /signup again), with one note in Discord.
// From #3's bracket: Akatsuki 88146 (no-show + skipped twice), Mist 504 (no-show + skipped), Powhatan 1414 and
// Grove City 561150 (no-show, neither played). Stars are fixed by the live star check, not here.
function forfeitOnce348_() {
  const pr = PropertiesService['getScriptProperties'](); if (pr.getProperty('FORFEIT_V348')) return;
  pr.setProperty('FORFEIT_V348', String(Date.now()));   // first, so it never runs twice
  const ids = ['88146', '504', '1414', '561150'];
  const minor = slots_().find((sl) => withSlot_(sl, () => { const X = cfg_(), cl = when_(X.SIGNUP_CLOSE, X);
    return /minor/i.test(norm_(X.TOURNEY_NAME)) && !stateGet_() && !(cl && Date.now() >= cl); }));
  if (minor === undefined) { log_('system', 'Forfeit clean-up skipped', 'no Minor League taking sign-ups'); return; }
  withSlot_(minor, () => {
    const C = cfg_(), et = entrants_(), out = et.rows.filter((r) => r.Status !== 'Withdrawn' && ids.indexOf(norm_(r.ClubID)) >= 0);
    if (!out.length) return;
    out.forEach((r) => { r.Status = 'Withdrawn'; writeRow_(et, r); log_(lc_(r.Email), '🚫 Not carried over', norm_(r.Club) + ' (' + norm_(r.ClubID) + '): forfeited in the last Minor League'); });
    post_('🚫 **' + esc_(C.TOURNEY_NAME) + ' · carry-over check**\nThese clubs forfeited a match last time, so they aren\'t carried into this one:\n' + out.map((r) => '• ' + tag_(r) + ' · ' + clubTxt_(r)).join('\n') +
      '\n-# From now on, forfeits and stars are checked every time the weekly sign-ups reopen. Ready to play every game? `/signup` to come back in.' + linksLine_(C));
    snapshot_();
  });
}
// 🌱 One-time (v2.99): Cen-Cal Gophers (1041, 2.8★) snuck into this week's main Slow Pitch; it also gets signed up
// for the next Minor League (copied from its main sign-up), with a note in Discord.
function cenCalOnce_() {
  const pr = PropertiesService['getScriptProperties'](); if (pr.getProperty('CENCAL_V299')) return;
  const all = slots_(), by = (fn) => all.find((sl) => withSlot_(sl, fn));
  const minor = by(() => /minor/i.test(norm_(cfg_().TOURNEY_NAME)) && !stateGet_());
  const main = by(() => entrants_().rows.some((r) => norm_(r.ClubID) === '1041') && !/minor/i.test(norm_(cfg_().TOURNEY_NAME)));
  pr.setProperty('CENCAL_V299', String(Date.now()));
  if (minor === undefined || main === undefined) { log_('system', 'Cen-Cal add skipped', 'tournament not found'); return; }
  const row = withSlot_(main, () => entrants_().rows.find((r) => norm_(r.ClubID) === '1041'));
  withSlot_(minor, () => {
    const dt = entrants_(); if (dt.rows.some((x) => x.Status !== 'Withdrawn' && norm_(x.ClubID) === '1041')) return;
    const c = {}; ENTRANT_COLS.forEach((k) => { c[k] = row[k]; }); c.Status = 'In'; c.Seed = ''; c.Joined = now_(); appendRow_(dt, c);
    log_(lc_(c.Email), 'Signed up by the commish', norm_(c.Club) + ' (1041)');
    post_('🌱 ' + tag_(c) + ': **' + esc_(norm_(c.Club)) + '** is signed up for the next **' + esc_(cfg_().TOURNEY_NAME) + '** (' + starsTxt_(cfg_()) + ') too. Play out this week\'s main Slow Pitch as drawn; from now on, clubs land in the tournament that fits their SmallBall stars. `/withdraw` if you\'d rather sit it out.' + linksLine_(cfg_()));
    snapshot_();
  });
}
function setupMinors_() {
  const pr = PropertiesService['getScriptProperties'](); if (pr.getProperty('MINORS_SETUP2')) return;
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return;
  try {
    if (pr.getProperty('MINORS_SETUP2')) return;
    pr.setProperty('MINORS_SETUP2', String(Date.now()));   // first, so a slow or failed run never makes two
    const all = slots_(), named = (re) => all.find((sl) => withSlot_(sl, () => re.test(norm_(cfg_().TOURNEY_NAME))));
    const main = named(/slow pitch/i) !== undefined ? all.find((sl) => withSlot_(sl, () => { const n = norm_(cfg_().TOURNEY_NAME); return /slow pitch/i.test(n) && !/minor/i.test(n); })) : undefined;
    if (main === undefined) { log_('system', 'Minor League setup skipped', 'no weekly Slow Pitch found'); return; }
    let minors = all.find((sl) => withSlot_(sl, () => /minor/i.test(norm_(cfg_().TOURNEY_NAME))));
    if (minors === undefined) {
      const src = withSlot_(main, () => cfg_()), tz = tz_(src);
      // The first try (v2.61) stopped after making a blank slot (still named the default "Black Friday Brawl", nobody in, never drawn): use it.
      const blank = all.find((sl) => sl !== main && withSlot_(sl, () => { const C = cfg_(); return norm_(C.TOURNEY_NAME) === DEFAULTS.TOURNEY_NAME[0] && !norm_(C.SLUG) && !stateGet_() && !entrants_().rows.length; }));
      const id = blank !== undefined ? blank : withSlot_(main, () => addSlot_(src));
      withSlot_(id, () => startIn_({ name: 'SBTC Slow Pitch Minor League', close: fmtCfg_(when_(src.SIGNUP_CLOSE, src), tz), start: fmtCfg_(when_(src.START, src), tz), wave: Number(src.WAVE_MINUTES) || 60,
        fmt: lc_(src.FORMAT) === 'single' ? 'single' : 'double', kinds: norm_(src.ALLOWED_KINDS) || 'big', minS: 0, maxS: 6, max: Number(src.MAX_CLUBS) || 32,
        prizes: norm_(src.PRIZES), pace: 'slowpitch', repeat: true, webhook: norm_(src.DISCORD_WEBHOOK_URL), announce: true }, src));
      minors = id; log_('system', 'Minor League created', 'slot ' + id);
    }
    // Move the main Slow Pitch's 6★-and-under clubs over (only while both are still taking sign-ups).
    const moved = [];
    withSlot_(main, () => {
      if (stateGet_()) return;
      const et = entrants_();
      et.rows.filter((r) => r.Status !== 'Withdrawn').forEach((row) => {
        const st = Number(String(row.Stars || '').replace(/[^\d.]/g, '')); if (norm_(row.Stars) === '' || isNaN(st) || st > 6) return;
        const ok = withSlot_(minors, () => { if (stateGet_()) return false; const dt = entrants_(), id = norm_(row.ClubID);
          if (!dt.rows.some((x) => x.Status !== 'Withdrawn' && norm_(x.ClubID) === id)) { const c = {}; ENTRANT_COLS.forEach((k) => { c[k] = row[k]; }); c.Status = 'In'; c.Seed = ''; appendRow_(dt, c); }
          return true; });
        if (!ok) return;
        row.Status = 'Withdrawn'; writeRow_(et, row); moved.push(row);
        log_(lc_(row.Email), 'Moved to the Minor League', norm_(row.Club) + ' (' + norm_(row.ClubID) + ')');
      });
      if (moved.length) snapshot_();
    });
    if (moved.length) withSlot_(minors, () => { snapshot_(); post_('🚚 Moved to the **' + esc_(cfg_().TOURNEY_NAME) + '** (6★ and under): ' + moved.map((r) => clubTxt_(r)).join(' · ') + '\n-# Bigger clubs: the main Slow Pitch is still yours. Both brackets post right here.'); });
  } finally { lock.releaseLock(); }
}
function adminSwitch() {
  const ui = SpreadsheetApp.getUi(), L = slotList_();
  if (L.length < 2) { ui.alert('There\'s one tournament in this Sheet: ' + L[0].name + '.\n\nStart another alongside it with 🆕 New tournament.'); return; }
  const cur = adminSlot_();
  const r = ui.prompt('🔀 Which tournament?', L.map((x, i) => (i + 1) + '. ' + x.name + ' · ' + x.status + (x.slot === cur ? '   ← now' : '')).join('\n') + '\n\nType its number. Settle, undo, draw, health check and the rest then act on that one.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const pick = L[Number(norm_(r.getResponseText())) - 1];
  if (!pick) { ui.alert('No tournament with that number.'); return; }
  PropertiesService['getScriptProperties']().setProperty('ADMIN_SLOT', pick.slot || '');
  onOpen();
  ui.alert('Now working on: ' + pick.name);
}
// 🆕 New tournament: a form in a pop-up box.
function adminNewTournament() {
  withSlot_(adminSlot_(), () => {
    const C = cfg_(), init = {
      slots: slotList_(), fmt: lc_(C.FORMAT) === 'single' ? 'single' : 'double', wave: Number(C.WAVE_MINUTES) || 60, kinds: norm_(C.ALLOWED_KINDS) || 'big',
      minS: Number(C.MIN_STARS || 0), maxS: C.MAX_STARS === '' ? 10 : Number(C.MAX_STARS), max: Number(C.MAX_CLUBS) || 32, prizes: norm_(C.PRIZES), tz: tz_(C),
      gh: !!props_().getProperty('GITHUB_TOKEN') };
    init.slots.forEach((x) => { x.slot = x.slot || ''; });
    const html = NEW_HTML_.replace('__INIT__', () => JSON.stringify(init).replace(/</g, '\\u003c'));
    SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(540).setHeight(680), '🆕 New tournament');
  });
}
// The same thing as plain question boxes: a backup for browsers where Google blocks the pop-up (several Google accounts signed in).
function adminNewTournamentBoxes() {
  withUi_((ui) => {
    const ask = (title, msg) => { const r = ui.prompt(title, msg, ui.ButtonSet.OK_CANCEL); if (r.getSelectedButton() !== ui.Button.OK) throw { cancel: true }; return norm_(r.getResponseText()); };
    const L = slotList_(), src = cfg_(), o = { slot: 'new' };
    // 1. Alongside, or in place of a finished one
    const reusable = L.map((x, i) => ({ x, i })).filter((y) => !y.x.live);
    if (reusable.length) {
      const a = ask('🆕 New tournament (1 of 6)', 'In this Sheet now:\n' + L.map((x, i) => (i + 1) + '. ' + x.name + ' · ' + x.status).join('\n') +
        '\n\nLeave blank (or type "new") to run the new one ALONGSIDE these, with its own sign-up form.\nOr type the number of one that isn\'t being played to put it away and reuse its sign-up link.');
      if (a && !/^new$/i.test(a)) {
        const y = L[Number(a) - 1]; if (!y) return 'No tournament with that number.';
        if (y.live) return 'The ' + y.name + ' is being played, so it can\'t be replaced. Leave the box blank to run the new one alongside it.';
        if (!y.played && y.signups && ui.alert('Replace the ' + y.name + '?', 'It has ' + y.signups + ' sign-up(s) and was never played. They\'re saved to the History tab, and it comes off the Tournaments page.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return '';
        o.slot = y.slot || ''; o.replace = true;
      }
    }
    // 2-6. The details
    o.name = ask('🆕 New tournament (2 of 6)', 'Name, e.g. Sunday Sandlot Scramble');
    if (!o.name) return 'It needs a name.';
    o.close = ask('🆕 New tournament (3 of 6)', 'When do sign-ups close? (Mountain time)\nFormat: yyyy-MM-dd HH:mm, e.g. 2026-12-06 17:00');
    o.start = ask('🆕 New tournament (4 of 6)', 'When does Wave 1 start? (Mountain time)\nFormat: yyyy-MM-dd HH:mm, e.g. 2026-12-06 18:00');
    const def = (lc_(src.FORMAT) === 'single' ? 'single' : 'double') + ', ' + (Number(src.WAVE_MINUTES) || 60) + ' min, ' + (norm_(src.ALLOWED_KINDS) || 'big').replace(/,/g, '+') + ', stars ' + (Number(src.MIN_STARS) || 0) + '-' + (src.MAX_STARS === '' ? 10 : Number(src.MAX_STARS)) + ', ' + (Number(src.MAX_CLUBS) || 32) + ' clubs';
    const st = lc_(ask('🆕 New tournament (5 of 6)', 'Format, pace, game types, stars and max clubs. Add "slow pitch" for 24-hour rounds (two games, total runs), and "weekly" to repeat it every week.\nLeave blank for the same as now:\n\n' + def + '\n\nOr type your own in that shape, e.g.  single, 45 min, big+pro, stars 0-10, 16 clubs') || def);
    o.fmt = /scramble/.test(st) ? 'scramble' : /single/.test(st) ? 'single' : 'double';
    o.wave = (/(\d+)\s*min/.exec(st) || [0, src.WAVE_MINUTES || 60])[1];
    o.pace = /slow/.test(st) ? 'slowpitch' : 'quickdraw'; o.repeat = /week/.test(st);
    o.kinds = ['big', 'pro', 'exhibition'].filter((k) => new RegExp('\\b' + k).test(st)).join(',') || 'big';
    const sr = /stars?\s*(\d+)\s*[-–to ]+\s*(\d+)/.exec(st); o.minS = sr ? sr[1] : 0; o.maxS = sr ? sr[2] : 10;
    o.max = (/(\d+)\s*clubs?/.exec(st) || [0, src.MAX_CLUBS || 32])[1];
    const pz = ask('🆕 New tournament (6 of 6)', 'Prizes? Leave blank for: ' + (norm_(src.PRIZES) || 'none') + '\n\nTo post in a different Discord channel, paste that channel\'s webhook link after the prizes (or on its own). Otherwise it posts where the ' + norm_(src.TOURNEY_NAME) + ' does.');
    const lines = pz.split(/\n|\s+(?=https:\/\/)/); o.prizes = /^https:/.test(lines[0] || '') ? norm_(src.PRIZES) : (lines[0] || norm_(src.PRIZES)); o.webhook = (lines.find((x) => /^https:\/\//.test(x)) || '').trim();
    o.announce = ui.alert('Post the announcement?', 'Post "The ' + o.name + ' is open for sign-ups!" to Discord now?', ui.ButtonSet.YES_NO) === ui.Button.YES;
    const r = newTournament(o);
    try { onOpen(); } catch (e) { }
    return '🎉 ' + r.name + ' is set up' + (r.archived ? ' (' + r.archived + ' saved to History)' : '') + '.' + (r.alongside ? ' It runs alongside the others, and the menu now works on it (🔀 to switch).' : '') +
      '\n\nSign-up form: ' + r.form + (r.alongside ? '\n👥 One check on the new form: Published → Responders → Anyone with the link (business-account forms start company-only).' : '') + '\nBracket page: ' + r.url + '\n\n' + healthText_(r.health, true);
  });
}

// o: { slot ('new' = alongside, '' = the first tournament, '2'... = that one; default: the one you're working on), name, close, start,
//      wave, fmt, kinds, minS, maxS, max, prizes, webhook, announce, replace }
function newTournament(o) {
  if (CUR_ === null && adminSlot_()) return withSlot_(adminSlot_(), () => newTournament(o));   // called from the pop-up
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    if (o.slot === 'new') { const src = cfg_(), id = addSlot_(src); const r = withSlot_(id, () => startIn_(o, src)); props_()['setProperty']('ADMIN_SLOT', id); r.alongside = true; return r; }
    return withSlot_(o.slot === undefined ? CUR_ : (o.slot || null), () => startIn_(Object.assign({ invite: !!o.announce }, o), null));   // 🌐 v3.72: invite last time's players
  } finally { lock.releaseLock(); }
}
// A new slot: its own settings (Discord, Hill and GitHub settings come from the tournament you're on), tabs and form.
function addSlot_(src) {
  const pr = PropertiesService['getScriptProperties'](), have = slots_().filter(Boolean).map(Number), id = String(Math.max.apply(null, [1].concat(have)) + 1);
  pr.setProperty('SLOTS', JSON.stringify(have.map(String).concat([id])));
  const carry = { DISCORD_WEBHOOK_URL: 1, LOG_WEBHOOK_URL: 1, HILL_SHEET_ID: 1, TZ: 1, GITHUB_REPO: 1, TOURNAMENTS_PATH: 1, NO_SHOW: 1, TIE_RULE: 1, SEEDING: 1, GRAND_FINAL_RESET: 1, PREVIEW_SIZE: 1, POST_DELAY_MINUTES: 1, PRIZES: 1 };
  withSlot_(id, () => {
    const sh = sheet_(SHEETS.CONFIG, ['Key', 'Value', 'Notes']); sh.getRange('B:B').setNumberFormat('@');
    Object.keys(DEFAULTS).forEach((k) => sh.appendRow([k, carry[k] ? norm_(src[k]) : /^(FORM_ID|FORM_LINK|BOARD_LINK|SLUG)$/.test(k) ? '' : DEFAULTS[k][0], DEFAULTS[k][1]]));
    sheet_(SHEETS.ENTRANTS, ENTRANT_COLS).getRange('C:C').setNumberFormat('@');
    [SHEETS.MATCHES, SHEETS.STATE, SHEETS.BOARD].forEach((n) => sheet_(n));
    const form = makeForm_('New tournament'); setCfg_('FORM_ID', form.getId()); setCfg_('FORM_LINK', form.getPublishedUrl());
    ScriptApp.newTrigger('onTourneyFormSubmit').forForm(form).onFormSubmit().create();
  });
  return id;
}
function startIn_(o, fresh) {
  {
    const C = cfg_(), T = stateGet_(), ents = entrants_().rows.filter((r) => r.Status !== 'Withdrawn');
    const name = norm_(o.name).slice(0, 60);
    // Safety first: never pull the rug out from under a tournament that's being played.
    if (T && !T.done) fail_('The ' + norm_(C.TOURNEY_NAME) + ' is still being played. Let it finish (or use 🧹 Start over) before starting a new one.');
    if (!T && ents.length && !o.replace) fail_('The ' + norm_(C.TOURNEY_NAME) + ' has ' + ents.length + ' sign-up' + (ents.length === 1 ? '' : 's') + ' and hasn\'t been played. Tick "Replace it" to drop it and start fresh.');
    if (!name) fail_('Give the tournament a name.');
    const tz = tz_(C), when = (v) => when_(norm_(v).replace('T', ' '), { TZ: tz });
    const close = when(o.close), start = when(o.start), wave = Math.round(Number(o.wave) || 60);
    if (!close || !start) fail_('Pick when sign-ups close and when Wave 1 starts.');
    if (close <= Date.now()) fail_('Sign-ups would already be closed: pick a later close time.');
    if (start < close) fail_('Wave 1 has to start after sign-ups close.');
    if (wave < 15 || wave > 24 * 60) fail_('Minutes per match: somewhere from 15 to 1440.');
    if (o.pace === 'slowpitch' && o.fmt === 'scramble') fail_('The Scramble plays Quick Draw. Slow Pitch is for single or double elimination.');
    const minS = Number(o.minS || 0), maxS = Number(o.maxS === '' || o.maxS == null ? 10 : o.maxS), max = Math.round(Number(o.max) || 32);
    if (!(minS >= 0 && maxS <= 10 && minS <= maxS)) fail_('Stars: a range inside 0–10.');
    if (max < 2 || max > 64) fail_('Max clubs: 2 to 64.');
    const kinds = norm_(o.kinds || 'big').split(/\s*,\s*/).map(lc_).filter((k) => KIND_NAMES_[k]);
    if (!kinds.length) fail_('Pick at least one game type.');
    const hook = norm_(o.webhook);
    if (hook && !/^https:\/\/(\w+\.)?discord(app)?\.com\/api\/webhooks\//.test(hook)) fail_('That doesn\'t look like a Discord webhook link.');

    // 1. Put the old one away.
    const old = archive_(C, T, ents);
    // 2. A web name nobody has used yet.
    let slug = slug_(name); const taken = old.taken; taken[old.slug] = 1;
    slots_().forEach((sl) => { if (sl !== CUR_) taken[withSlot_(sl, () => slugOf_(cfg_()))] = 1; });
    if (taken[slug]) { let k = 2; while (taken[slug + '-' + k]) k++; slug = slug + '-' + k; }
    // 3. The new settings.
    const set = { TOURNEY_NAME: name, SLUG: slug, SIGNUP_CLOSE: fmtCfg_(close, tz), START: fmtCfg_(start, tz), WAVE_MINUTES: String(wave),
      FORMAT: o.fmt === 'scramble' ? 'scramble' : o.fmt === 'single' ? 'single' : 'double', ALLOWED_KINDS: kinds.join(','), MIN_STARS: String(minS), MAX_STARS: String(maxS),
      MAX_CLUBS: String(max), PRIZES: norm_(o.prizes), GITHUB_PATH: 'docs/t/' + slug + '/bracket.json' };
    if (o.pace) set.PACE = o.pace === 'slowpitch' && o.fmt !== 'scramble' ? 'slowpitch' : 'quickdraw';
    if (o.repeat !== undefined) set.REPEAT_WEEKLY = o.repeat ? 'yes' : 'no';
    set.CARRIED = ''; try { props_().deleteProperty('BACK_LIST'); } catch (e) { }   // a fresh tournament: nobody carried over (the weekly repeat sets it after)
    if (hook) set.DISCORD_WEBHOOK_URL = hook;
    Object.keys(set).forEach((k) => setCfg_(k, set[k]));
    const pr = props_();
    setCfg_('BOARD_LINK', pr.getProperty('GITHUB_TOKEN') && !pr.getProperty('GH_BAD') ? ghPageUrl_(cfg_()) : '');
    // 4. A clean slate (the Roster of everyone who ever signed up stays, so blank forms keep working).
    stateSet_(null);
    clearRows_(SHEETS.ENTRANTS); clearRows_(SHEETS.MATCHES); sheet_(SHEETS.BOARD).getRange(1, 1).setValue('');
    ['NEXT_AT', 'TOO_FEW_POSTED', 'GH_HASH', 'FORM_LINKED', 'IDX_HASH', 'HEALTH_RAN'].forEach((k) => pr.deleteProperty(k));
    CFG_CACHE = null; const C2 = cfg_();
    // 5. The same form, renamed and reopened.
    try { if (norm_(C2.FORM_ID)) FormApp.openById(norm_(C2.FORM_ID)).setTitle(name + ' · sign-up').setDescription(FORM_DESC).setAcceptingResponses(true); }
    catch (e) { log_('system', 'Form not reopened', String(e.message || e)); }
    // 6. Its own page, then the (empty) bracket data and the Tournaments list.
    ghPut_(pageDir_(C2) + 'index.html', pageHtml_(C2), 'New tournament page: ' + name);
    snapshot_(null);
    log_('organizer', 'New tournament', name + ' (' + slug + ')' + (old.name ? ' · archived ' + old.name : ''));
    if (o.announce) postAnnouncement_(C2);
    if (o.invite && !fresh) { try { const back = ents.filter((r) => norm_(r.ClubID)).map((r) => ({ ClubID: norm_(r.ClubID), Club: norm_(r.Club), Email: lc_(r.Email), Discord: norm_(r.Discord), DiscordID: norm_(r.DiscordID), Owner: norm_(r.Owner), Stars: norm_(r.Stars) }))
      .filter((x, i, a) => a.findIndex((y) => y.ClubID === x.ClubID) === i); props_().setProperty('BACK_LIST', JSON.stringify(back)); if (back.length) spInvite_(back); } catch (e) { log_('system', 'ERROR (sign up again invites)', String(e && e.stack || e)); } }   // 🌐 v3.72
    wake_();
    return { ok: true, name, url: boardUrl_(C2), form: norm_(C2.FORM_LINK), archived: old.name || '', health: health_(C2) };
  }
}
const fmtCfg_ = (t, tz) => Utilities.formatDate(new Date(t), tz, 'yyyy-MM-dd HH:mm');
const pageDir_ = (C) => (norm_(C.GITHUB_PATH) || 'docs/brawl/bracket.json').replace(/[^/]*$/, '');
function clearRows_(name) { const sh = sheet_(name); if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, Math.max(1, sh.getLastColumn())).clearContent(); }

// Saves who played (and who won) on the History tab, and marks the old one finished on the Tournaments page.
function archive_(C, T, ents) {
  const out = { name: '', slug: slugOf_(C), taken: {} };
  let list = []; try { list = (JSON.parse(ghGet_(idxPath_(C)) || '{}').list) || []; } catch (e) { }
  list.forEach((x) => { out.taken[x.slug] = 1; });
  if (!ents.length && !T) { try { updateIndex_(null, { drop: out.slug }); } catch (e) { } return out; }   // never played, nobody in: just off the list
  out.name = norm_(C.TOURNEY_NAME);
  const champ = T && T.done ? champion_(T) : null, runner = T && T.runner, seeds = {};
  if (T) T.seeds.forEach((s) => { seeds[s.club] = s.seed; });
  const H = ['Tournament', 'Slug', 'Finished', 'Place', 'Email', 'Discord', 'DiscordID', 'Club', 'ClubID', 'Stars', 'Seed'];
  const sh = sheet_('History', H), when = T && T.done ? new Date(T.done) : now_();
  const rows = ents.map((r) => { const id = Number(r.ClubID);
    return [out.name, out.slug, when, !T ? 'Not played' : id === champ ? '🏆 Champion' : id === runner ? '🥈 Runner-up' : 'Played', r.Email, r.Discord, norm_(r.DiscordID), r.Club, r.ClubID, r.Stars, seeds[id] || '']; });
  if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, H.length).setValues(rows);
  if (T && T.done) { try { snapshot_(T); } catch (e) { } }             // the final bracket stays up at its own link
  else try { updateIndex_(null, { drop: out.slug }); } catch (e) { }   // never played: off the list
  return out;
}

// The bracket page for this tournament's folder: the same page as the Apps Script one, reading its bracket.json.
const VAULT_PILL_ = '<a id="vault-pill" href="https://slipnsliders.github.io/smallball-tools/vault/" target="_blank" rel="noopener" style="position:fixed;left:14px;bottom:14px;z-index:50;display:flex;align-items:center;gap:8px;text-decoration:none;font:800 14px/1 system-ui,sans-serif;color:#1b1300;background:linear-gradient(135deg,#fde68a,#f59e0b);border-radius:999px;padding:11px 16px;box-shadow:0 8px 24px rgba(0,0,0,.45)">🏦 Prize Vault · 🎁 Donate a ticket</a>';
// ===== SBTC page kit: the shared look and pieces of every tournament page (status box, steps, club picker, nav). =====
// Pages set their theme with --k-* colors; /*KIT_CSS*/ and //KIT_JS in a template are swapped for these.
const PAGE_KIT_CSS_ = `/* ===== SBTC page kit (shared by every tournament page; themed with --k-* colors) ===== */
html{scroll-behavior:smooth;scroll-padding-top:58px}
.k-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:2px;overflow-x:auto;white-space:nowrap;padding:8px 12px;margin:0 0 4px;background:var(--k-bar);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--k-edge);font:700 13px/1 system-ui,-apple-system,sans-serif;scrollbar-width:none}
.k-bar::-webkit-scrollbar{display:none}
.k-bar b{color:var(--k-barink);margin-right:8px;max-width:38vw;overflow:hidden;text-overflow:ellipsis;font-weight:800}
.k-bar a{color:var(--k-barmuted);text-decoration:none;padding:7px 11px;border-radius:999px}.k-bar a:hover{background:rgba(127,127,127,.18);color:var(--k-barink)}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.chips span{border-radius:999px;padding:4px 11px;font:700 12.5px/1.2 system-ui,sans-serif;background:var(--k-chip);color:var(--k-chipink);border:1px solid var(--k-chipedge)}
.now{position:relative;margin:12px auto;max-width:900px;padding:16px 18px 18px;border-radius:16px;background:var(--k-panel);color:var(--k-ink);border:1px solid var(--k-edge);border-top:5px solid var(--k-state,var(--k-accent));box-shadow:0 10px 26px rgba(0,0,0,.25);font:15.5px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.now.su{--k-state:var(--k-ok)}.now.live{--k-state:var(--k-go)}.now.fin{--k-state:var(--k-accent)}
.nowh{display:flex;align-items:flex-start;gap:10px;font:800 20px/1.25 system-ui,sans-serif}.nowh>span:last-child{flex:1}
.nowh em{font-style:normal;font:700 14px/1 system-ui,sans-serif;white-space:nowrap;display:inline-block;vertical-align:3px;margin-left:4px;padding:5px 10px;border-radius:999px;background:var(--k-field);color:var(--k-accent);border:1px solid var(--k-edge)}
.dot{width:12px;height:12px;border-radius:50%;flex:0 0 12px;margin-top:6px;background:var(--k-state,var(--k-accent));box-shadow:0 0 0 4px rgba(127,127,127,.18)}.now.live .dot{animation:k-blink 1.4s ease-in-out infinite}
@keyframes k-blink{50%{opacity:.3}}
.nt{margin:16px 0 4px;font:800 12px/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--k-accent)}
.steps{margin:0 0 14px;padding:0;list-style:none;counter-reset:k}.steps li{counter-increment:k;position:relative;padding:10px 0 10px 42px;border-top:1px solid var(--k-line)}.steps li:first-child{border-top:0}
.steps li::before{content:counter(k);position:absolute;left:0;top:10px;width:28px;height:28px;border-radius:50%;background:var(--k-go);color:#fff;font:800 14px/28px system-ui,sans-serif;text-align:center}
.now a:not(.k-btn),.k-sub a{color:var(--k-link)}
.now code{background:var(--k-field);border:1px solid var(--k-edge);border-radius:6px;padding:1px 6px;font:700 14px ui-monospace,Menlo,monospace;color:var(--k-code)}
.k-sub{color:var(--k-muted);font-size:14px;margin:4px 0 0}
.k-btn{display:inline-block;background:var(--k-go);color:#fff!important;text-decoration:none;border-radius:999px;padding:11px 20px;font:800 15.5px/1 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);margin:4px 8px 4px 0}.k-btn.alt{background:transparent;color:var(--k-ink)!important;border:1px solid var(--k-edge);box-shadow:none}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 2px}.stats div{background:var(--k-field);border:1px solid var(--k-edge);border-radius:12px;padding:10px 6px;text-align:center}
.stats b{display:block;font:800 28px/1 system-ui,sans-serif;color:var(--k-ink)}.stats b small{font-size:16px;color:var(--k-muted);font-weight:700}.stats span{display:block;margin-top:4px;font:700 12px/1.2 system-ui,sans-serif;color:var(--k-muted)}
.you{margin-top:14px;padding-top:14px;border-top:1px dashed var(--k-line)}
.find{display:block}.find span{display:block;margin-bottom:6px;font:800 12px/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--k-accent)}
.find select{width:100%;font:700 16px system-ui,sans-serif;color:var(--k-ink);background:var(--k-field);border:1px solid var(--k-edge);border-radius:10px;padding:11px 12px}
.mine{margin-top:10px;background:var(--k-field);border:2px solid var(--k-ok);border-radius:14px;padding:12px 14px}.mine p{margin:6px 0}
.mh{font:800 18px/1.25 system-ui,sans-serif}.mh i{font-style:normal;color:var(--k-muted);font-weight:700;font-size:13px;margin-left:4px}.mh a{font:700 13px system-ui,sans-serif;margin-left:6px}
.mlab{color:var(--k-muted)}.mlab b{color:var(--k-ink)}.do{font-size:16px}
.legs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.legs>div{background:var(--k-panel);border:1px solid var(--k-edge);border-radius:10px;padding:8px 10px;font-size:14px}.legs.one{grid-template-columns:1fr}
.legs span{display:block;font:800 11px/1.2 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--k-accent);margin-bottom:3px}
.legend{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}.lg{font:700 12.5px/1 system-ui,sans-serif;border-radius:999px;padding:6px 10px;background:var(--k-field);color:var(--k-ink);border:1px solid var(--k-edge)}.lg.o{border-color:var(--k-go)}.lg.l{border-color:var(--k-accent)}
.k-me{outline:3px solid var(--k-ok)!important;outline-offset:3px}
@media(max-width:700px){.now{margin:10px 8px;padding:14px 14px 16px}.nowh{font-size:18.5px}#vault-pill{font-size:0!important;gap:0!important;padding:12px!important;left:auto!important;right:12px!important}#vault-pill::before{content:"🏦";font-size:20px}}
`;
const PAGE_KIT_JS_ = `// ===== SBTC page kit: helpers every tournament page shares =====
function cnt(ms){var s=Math.max(0,ms-Date.now())/1000,d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return d?d+'d '+h+'h':h?h+'h '+m+'m':Math.max(1,m)+' min'}
var ME=(function(){var q=/[?&]club=(\\d+)/.exec(location.search);if(q)return +q[1];try{return +(localStorage.getItem('sbtc_club')||0)}catch(e){return 0}})();
function pick(v){try{v?localStorage.setItem('sbtc_club',v):localStorage.removeItem('sbtc_club')}catch(e){}ME=+v||0;render();var b=document.getElementById('now');if(b&&ME)b.scrollIntoView({block:'start',behavior:'smooth'})}
function picker(L,label){L=(L||[]).filter(function(c){return c&&c.id>0}).slice().sort(function(a,b){return String(a.n).localeCompare(String(b.n))});if(!L.length)return '';
  return '<label class="find"><span>'+(label||'Your club')+'</span><select onchange="pick(this.value)"><option value="">Pick your club to see your next step…</option>'+L.map(function(c){return '<option value="'+esc(c.id)+'"'+(c.id===ME?' selected':'')+'>'+esc(c.n)+(c.o?' · '+esc(own(c.o)):'')+'</option>'}).join('')+'</select></label>'}
function steps(a){return '<ol class="steps">'+a.filter(Boolean).map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'}
function chipRow(a){return '<div class="chips">'+a.filter(Boolean).map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>'}
function stats(a){return '<div class="stats">'+a.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div>'}
function nowHead(txt){return '<div class="nowh"><span class="dot"></span><span>'+txt+'</span></div>'}
function kbar(name,links){return '<nav class="k-bar"><b>'+esc(name||'')+'</b>'+links.filter(Boolean).map(function(l){return '<a href="#'+l[0]+'">'+l[1]+'</a>'}).join('')+'</nav>'}
function playBtn(me,opp,txt){return '<a class="k-btn" href="https://play.smallball.com/?sbx_as='+esc(me.id)+'#/team/'+esc(opp.id)+'" target="_blank">▶ '+txt+'</a>'}
function changeLink(){return '<a href="#" onclick="pick(0);return false">change</a>'}
function signupBtn(){return D.chat?'<a class="k-btn" href="'+esc(D.chat)+'" target="_blank">💬 Sign up in Discord</a>':D.form?'<a class="k-btn" href="'+esc(D.form)+'" target="_blank">📝 Sign up</a>':''}
function chatLink(txt){return D.chat?'<a href="'+esc(D.chat)+'" target="_blank">'+txt+'</a>':txt}
function rnd(m){return ((m&&m.l)||'').split(' · ')[0]}
// 👤 Owner name first (Slip, Dec 8: "owner name and team ID" instead of SmallBall club names). A real first + last
// name shows the first name only (the broadcast's privacy rule); handles show as typed. No owner = the club's name.
function own(s){var t=String(s||'').replace(/\\s+/g,' ').trim();if(!t)return '';var w=t.split(' ');return w.length>=2&&w.length<=4&&w.every(function(x){return /^\\p{L}[\\p{L}'’.-]*$/u.test(x)})&&!/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|team|club|mister|uncle|aunt|papa|mama|doc)\\.?$/i.test(w[0])?w[0]:t}
function onm(c){return c?(own(c.o)||c.n||(c.id>0?'Club '+c.id:'')):''}
`;
const SITE_HEAD_ = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow+Condensed:ital,wght@0,700;0,800;1,900&family=Barlow:wght@400;500;600;700&display=swap">' +
  '<link rel="stylesheet" href="../../assets/bracket.css"><script src="../../assets/sitebar.js" defer></script>';
function pageHtml_(C) {
  const name = norm_(C.TOURNEY_NAME) || 'SmallBall Tournament', repo = norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools', path = norm_(C.GITHUB_PATH);
  const head = '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + htmlEsc_(name) + ' · live bracket</title>\n' +
    '<meta property="og:title" content="' + htmlEsc_(name) + ' · live bracket"><meta property="og:description" content="A SmallBall ' + (lc_(C.FORMAT) === 'single' ? 'single' : 'double') + '-elimination tournament. Sign up, see the bracket, follow every result.">';
  const src = ['https://api.github.com/repos/' + repo + '/contents/' + path + '?ref=main', 'https://raw.githubusercontent.com/' + repo + '/main/' + path, 'bracket.json'];
  const loader = 'var SRC=' + JSON.stringify(src) + ",last='';\n" +
    'function load(i){\n  i=i||0;if(i>=SRC.length)return;\n  var u=SRC[i]+(i?(SRC[i].indexOf(\'?\')<0?\'?\':\'&\')+\'t=\'+Date.now():\'\');\n' +
    "  fetch(u,{cache:'no-store',headers:i===0?{Accept:'application/vnd.github.raw+json'}:{}})\n" +
    '    .then(function(r){if(!r.ok)throw r.status;return r.text()})\n' +
    "    .then(function(txt){var d=JSON.parse(txt);if(txt!==last&&!document.getElementById('shot')){var op=document.querySelector('details.rules');last=txt;D=d;render();var np=document.querySelector('details.rules');if(op&&np)np.open=op.open;}})\n" +
    '    .catch(function(){load(i+1)});\n}\nrender();load();\n' +
    "setInterval(function(){if(!document.hidden)load()},90000);\ndocument.addEventListener('visibilitychange',function(){if(!document.hidden)load()});";
  const reload = "render();\nif(!/demo=1/.test(location.search))setTimeout(function(){location.reload()},60000);";
  let t = isScr_(C) ? GOLF_HTML_ : BRACKET_HTML_;
  t = t.replace('/*KIT_CSS*/', () => PAGE_KIT_CSS_).replace('//KIT_JS', () => PAGE_KIT_JS_);
  if (t.indexOf(reload) < 0 || t.indexOf('var D=__DATA__;') < 0) throw new Error('bracket page template changed');
  t = t.replace('</body>', () => VAULT_PILL_ + '</body>');
  // 🧭 SmallBall.Club look (v3.45): the site header (assets/sitebar.js) and the shared bracket sheet (assets/bracket.css).
  // The look lives in those two website files, so it can change without touching this script.
  const look = isScr_(C) ? 't-golf' : 't-park' + (/friday night lights/i.test(name) ? ' t-fnl' : '');
  if (t.indexOf('<!DOCTYPE html><html>') === 0) t = t.replace('<!DOCTYPE html><html>', () => '<!DOCTYPE html><html lang="en" class="' + look + '">');
  if (t.indexOf('assets/bracket.css') < 0) t = t.replace('</head>', () => SITE_HEAD_ + '</head>');
  t = t.replace('<meta charset="utf-8">', () => head).replace('var D=__DATA__;', () => 'var D=' + JSON.stringify({ name }).replace(/</g, '\\u003c') + ';').replace(reload, () => loader);
  return t;
}

// ----- 🏦 The Prize Vault: club 1552's ticket tray, published for everyone to see -----
// Donors gift tickets to the vault club from their trainer tray. Only the owner can see a tray, so this reads
// it with the connected SmallBall login (🔑) once an hour and saves docs/vault/vault.json for the Prize Vault page.
// A running ledger (who gave what, what has left the vault) keeps donors on the wall after their tickets go out.
const VAULT_CLUB_DEFAULT = 1552;   // SmallBall.club Prize Vault (v3.88; was 1008)
const VAULT_OLD_CLUBS_ = [1008];   // earlier vault clubs: tickets gifted from them keep their first donor
const VAULT_SKILL_ = { pitch_skill: 'Pitching', catch_skill: 'Catching', pass_power: 'Throwing', run_speed: 'Running', swing_skill: 'Bat Skill', swing_power: 'Bat Power', contact_odds: 'Bat Contact' };
// Tier 1 = the champion's prizes ($5–8), Tier 2 = runner-up ($2–3), Tier 3 = semifinalists ($1).
function vaultTicket_(t) {
  const k = String(t.kind || '').toLowerCase(), arg = String(t.arg || '');
  if (/manual/.test(k)) return null;   // the free Owner's Manual isn't a prize
  if (k === 'qt' && VAULT_SKILL_[arg]) return { label: 'Quick Train: ' + VAULT_SKILL_[arg], tier: 3 };
  if (/qt|quick/.test(k) && /pack|all|seven/.test(k + arg)) return { label: 'Quick Train Pack (all seven skills)', tier: 1 };
  if (/ticket.?pack|pack/.test(k)) return { label: 'The Ticket Pack', tier: 1 };
  if (t.park_name || /park|stadium/.test(k)) return { label: 'Stadium: ' + (t.park_name || 'a new park'), tier: 1 };
  if (/abat|alum|bat$/.test(k)) return { label: 'Aluminum Bat', tier: 1 };
  if (k === 'dt' || /deluxe/.test(k)) return { label: 'Deluxe Trainer', tier: 1 };
  if (/holiday/.test(k)) return { label: 'Holiday', tier: 2 };
  if (/field.?ball/.test(k)) return { label: 'Field Balls', tier: 2 };
  if (/camp/.test(k)) return { label: 'Batting Camp', tier: 2 };
  if (/balance/.test(k)) return { label: 'Balance', tier: 2 };
  if (/name/.test(k)) return { label: 'Name Changer', tier: 2 };
  return { label: k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Ticket', tier: 2 };
}
function vaultTick_(force) {
  const sp = PropertiesService['getScriptProperties']();
  if (!force && sp.getProperty('VAULT_LEDGER') && Date.now() < Number(sp.getProperty('VAULT_NEXT') || 0)) return '';
  sp.setProperty('VAULT_NEXT', String(Date.now() + 10 * 60000));   // pushed out to an hour once it works
  const ck = sbCookie_(); if (!ck) return 'No SmallBall login connected (🔑).';
  if (!sp.getProperty('GITHUB_TOKEN') || sp.getProperty('GH_BAD')) return 'GitHub is not connected (🐙).';
  let club = Number(sp.getProperty('VAULT_CLUB') || VAULT_CLUB_DEFAULT);
  if (VAULT_OLD_CLUBS_.includes(club)) club = VAULT_CLUB_DEFAULT;   // an old VAULT_CLUB setting never points back at a retired vault
  let r; try { r = UrlFetchApp.fetch('https://play.smallball.com/teams/' + club + '/profile', { muteHttpExceptions: true, headers: { Accept: 'application/json', Cookie: ck } }); } catch (e) { return 'SmallBall did not answer.'; }
  const code = r.getResponseCode();
  if (code === 401 || code === 403) { sp.setProperty('SB_BAD', String(Date.now())); return 'The SmallBall login has expired (🔑 to reconnect).'; }
  if (code !== 200) return 'SmallBall answered ' + code + '.';
  let d; try { d = JSON.parse(r.getContentText()); } catch (e) { return 'Unreadable club data.'; }
  if (!d.mine || !d.inventory) return 'The connected login does not own club ' + club + ', so its tray is hidden.';
  let led = {}; try { led = JSON.parse(sp.getProperty('VAULT_LEDGER') || '{}'); } catch (e) { led = {}; }
  const now = Date.now(), inTray = {}, tickets = [], owners = {};
  // Each donor is shown as their SmallBall owner name and club. A gift's club comes with the ticket; its owner is
  // read from that club's public profile once and kept in the ledger.
  const ownerOf = (cid) => {
    if (owners[cid] !== undefined) return owners[cid];
    let nick = ''; try { const q = UrlFetchApp.fetch('https://play.smallball.com/teams/' + cid + '/profile', { muteHttpExceptions: true, headers: { Accept: 'application/json', Cookie: ck } }); if (q.getResponseCode() === 200) nick = norm_(JSON.parse(q.getContentText()).owner_nick); } catch (e) { }
    return (owners[cid] = nick);
  };
  const vaultOwner = norm_(d.owner_nick) || 'Slip', vaultTeam = norm_(d.name) || 'club ' + club;
  // v3.88 vault move: a ticket gifted over from an old vault club keeps its ledger donor. If SmallBall gave it a new
  // ticket id, it takes over a same-kind ledger ticket that is no longer in the tray (left in the last 3 days or not yet marked).
  const trayIds = {}; (d.inventory.tickets || []).forEach((t) => (trayIds[String(t.ticket_id)] = 1));
  const spare = Object.keys(led).filter((x) => !trayIds[x] && (!led[x].out || now - led[x].out < 3 * 864e5));
  for (const t of (d.inventory.tickets || [])) {
    const v = vaultTicket_(t); if (!v) continue;
    const id = String(t.ticket_id); inTray[id] = 1;
    const fromOwn = t.gift_from == null;   // in the vault's tray but not gifted: bought in the shop for the vault
    const fromOld = !fromOwn && VAULT_OLD_CLUBS_.includes(Number(t.gift_from));
    if (fromOld && !led[id]) { const i = spare.findIndex((x) => led[x] && led[x].label === v.label); if (i >= 0) { const o = led[spare[i]]; delete led[spare[i]]; spare.splice(i, 1); led[id] = { label: v.label, tier: v.tier, from: o.from, owner: o.owner, team: o.team, at: o.at, bought: o.bought }; } }
    const L = led[id] || (led[id] = { label: v.label, tier: v.tier, from: fromOwn ? club : t.gift_from, at: Date.parse(t.granted_at || '') || now });
    if (fromOld && L.team) { /* moved over from the old vault: keep the original donor */ }
    else if (fromOwn) { L.from = club; L.owner = vaultOwner; L.team = vaultTeam; L.bought = t.reason === 'shop' || undefined; }
    else { L.from = t.gift_from; L.team = norm_(t.gift_from_name) || L.team || 'club ' + t.gift_from; if (!L.owner) L.owner = ownerOf(t.gift_from); }
    L.by = (L.owner ? L.owner + ' · ' : '') + L.team;
    L.label = v.label; L.tier = v.tier; delete L.out;
    tickets.push({ id, label: v.label, tier: v.tier, owner: L.owner || '', team: L.team, by: L.by, from: L.from, at: L.at });
  }
  Object.keys(led).forEach((id) => { if (!inTray[id] && !led[id].out) led[id].out = now; });   // left the vault: given out as a prize
  const ids = Object.keys(led).sort((a, b) => (led[b].out || led[b].at) - (led[a].out || led[a].at)).slice(0, 400), nl = {}; ids.forEach((id) => (nl[id] = led[id])); led = nl;
  sp.setProperty('VAULT_LEDGER', JSON.stringify(led)); sp.setProperty('VAULT_NEXT', String(Date.now() + 55 * 60000));
  const donors = {};
  Object.values(led).forEach((L) => { if (!L.team && !L.owner) return; const k = (L.owner || '') + '|' + (L.from || L.team); const o = donors[k] || (donors[k] = { name: L.owner || L.team, owner: L.owner || '', team: L.team || '', club: L.from, n: 0, last: 0 }); o.n++; o.last = Math.max(o.last, L.at); });
  const given = Object.values(led).filter((L) => L.out).sort((a, b) => b.out - a.out).slice(0, 30).map((L) => ({ label: L.label, tier: L.tier, owner: L.owner || '', team: L.team || '', by: L.by, out: L.out }));
  const snap = { updated: now, club: { id: club, name: d.name || '' }, tickets: tickets.sort((a, b) => a.tier - b.tier || a.at - b.at),
    donors: Object.values(donors).sort((a, b) => b.n - a.n || b.last - a.last), given };
  return withSlot_(null, () => ghPut_('docs/vault/vault.json', JSON.stringify(snap), '🏦 Prize Vault: ' + tickets.length + ' ticket' + (tickets.length === 1 ? '' : 's'), JSON.stringify(Object.assign({}, snap, { updated: 0 })))) ? '' : 'GitHub save failed (see the Log).';
}
function adminTwoPerOwner() {   // for the tournament picked in the menu
  withUi_(() => { setCfg_('MAX_PER_OWNER', 2); snapshot_(); return '👥 ' + norm_(cfg_().TOURNEY_NAME) + ': owners can now sign up a second club (one form each). Set MAX_PER_OWNER in its Config back to 1 to undo.'; });
}
function adminVaultNow() {
  withUi_((ui) => { const why = vaultTick_(true); ui.alert('🏦 Prize Vault', why || 'Updated. The Prize Vault page shows it within a minute or two.', ui.ButtonSet.OK); });
}

// ----- The Tournaments page: docs/tournaments/index.json lists every tournament any Sheet has run -----
const idxPath_ = (C) => norm_(C.TOURNAMENTS_PATH) || 'docs/tournaments/index.json';
function indexEntry_(C, snap) {
  const p = (c) => (c ? { n: c.n, o: c.o || '', id: c.id } : null);
  return { slug: slugOf_(C), name: norm_(C.TOURNEY_NAME), url: boardUrl_(C), form: norm_(C.FORM_LINK), prizes: norm_(C.PRIZES),
    fmt: isScr_(C) ? 'scramble' : lc_(C.FORMAT) === 'single' ? 'single' : 'double', kinds: kindsTxt_(C), stars: starsTxt_(C), wave: Math.round(waveMs_(C) / 60000),
    signupClose: when_(C.SIGNUP_CLOSE, C), start: when_(C.START, C), clubs: snap.entrants ? snap.entrants.length : 0,
    status: snap.done ? 'done' : snap.matches ? 'live' : 'signups', finished: snap.done ? (stateGet_() || {}).done || Date.now() : 0,
    champ: p(snap.champ), runner: p(snap.runner) };
}
// Only touches GitHub when this tournament's line actually changes (status, sign-up count, champion...).
function updateIndex_(snap, opt) {
  const pr = props_(); opt = opt || {};
  if (!pr.getProperty('GITHUB_TOKEN') || pr.getProperty('GH_BAD')) return false;
  const C = cfg_(), e = snap ? indexEntry_(C, snap) : null;
  const key = opt.drop ? 'drop:' + opt.drop : JSON.stringify(e);
  if (pr.getProperty('IDX_HASH') === key) return true;
  let doc = {}; try { doc = JSON.parse(ghGet_(idxPath_(C)) || '{}'); } catch (x) { doc = {}; }
  let list = Array.isArray(doc.list) ? doc.list : [];
  if (opt.drop) list = list.filter((x) => x.slug !== opt.drop);
  if (e) list = list.filter((x) => x.slug !== e.slug && x.url !== e.url).concat([e]);
  list.sort((a, b) => (b.start || 0) - (a.start || 0));
  const ok = ghPut_(idxPath_(C), JSON.stringify({ updated: Date.now(), list }, null, 1), 'Tournaments page: ' + (e ? e.name + ' (' + e.status + ')' : 'removed ' + opt.drop), JSON.stringify(list), true);
  if (ok) pr.setProperty('IDX_HASH', key);
  return ok;
}

// The sign-ups-open post for Discord.
function announceText_(C) {
  C = C || cfg_();
  if (isScr_(C)) return scrAnnounce_(C);
  const nIn = (() => { try { return entrants_().rows.filter((r) => r.Status !== 'Withdrawn').length; } catch (e) { return 0; } })();
  const close = when_(C.SIGNUP_CLOSE, C), start = when_(C.START, C), f = norm_(C.FORM_LINK), b = boardUrl_(C), slow = isSlow_(C), dbl = lc_(C.FORMAT) !== 'single';
  const full = (t) => '<t:' + Math.floor(t / 1000) + ':F>';
  const lines = ['# ' + (slow ? '🐢' : '⚡') + ' The ' + esc_(C.TOURNEY_NAME) + ' is open for sign-ups!',
    '**' + (slow ? '🐢 Slow Pitch' : '⚡ Quick Draw') + '** · ' + (dbl ? 'double elimination (two losses and you\'re out)' : 'single elimination') + ' · ' + starsTxt_(C) + ' · ' + kindsTxt_(C) + ' games only · up to ' + (Number(C.MAX_CLUBS) || 32) + ' clubs', ''];
  lines.push('✍️ **Sign up right here:** tap **🏆 Sign me up**, or type `/signup` in this channel. New to SBTC? `/join` saves your clubs once, then signing up is one tap.');
  if (close) lines.push('🗓️ Sign-ups close ' + full(close) + ' (' + tsR_(close) + ').');
  if (slow) {
    lines.push('## ⏰ Every match gets 24 HOURS');
    if (start) lines.push('🔔 **Round 1 opens ' + full(start) + '.** After that, your next match opens **the moment your opponent is known**, with 24 hours from then.');
    lines.push('⚾ **Each club starts ONE BigLeague game** against its opponent. **Total runs over the two games wins.** Play whenever you like inside the round.');
    lines.push('📺 Each game\'s score posts as soon as it airs, and your match is decided the moment both games are in.');
    lines.push('⏰ Skip your game and you\'re out. Tied on total runs: road runs (runs in the game you started), then the higher seed.');
  } else {
    if (start) lines.push('🔔 **Wave 1 starts ' + full(start) + '.** Your next match opens the moment both clubs are known.');
    lines.push('⚡ **No clock: play as fast as you can.** Either club can start the game, so sort out in chat who starts it.');
    lines.push('🤖 No reporting: the script finds the game and posts the result once it airs.');
  }
  if (lc_(C.REPEAT_WEEKLY) === 'yes') lines.push(lc_(C.REPEAT_SEASON) === 'yes' ? '🗓 Runs **once every SmallBall season**: sign-ups reopen as soon as a champion is crowned and close at 9 AM Eastern the morning after the next season starts (your stars then decide main or Minor League). Only clubs that opted in (`/autosignup`) are signed up automatically.' : '🔁 Runs **every week**: next week\'s opens for sign-ups as soon as this one has a champion.');
  if (norm_(C.PRIZES)) lines.push('🎁 Prizes: ' + esc_(C.PRIZES));
  if (nIn) lines.push('🔥 **' + nIn + ' club' + (nIn === 1 ? '' : 's') + '** already in.');
  if (b) lines.push('🗂️ [Live bracket](<' + b + '>) · fills in as people sign up');
  if (f) lines.push('-# No Discord handy? The [sign-up form](<' + f + '>) works too.');
  return lines.join('\n');
}

// ----- 18 holes of match play, from each game's inning-by-inning box score -----
// Holes 1-9 are innings 1-9 of the front-nine games, holes 10-18 the back-nine games. On each hole a team takes its
// better inning of its two clubs (the scramble). More runs wins the hole; the same halves it. Golf names on the card:
// 0 runs = par, 1 = birdie, 2 = eagle, 3+ = albatross. A home club that didn't need its bottom of the 9th gets a gimme.
// Box scores need a SmallBall login, so the organizer connects one (🔑 in the menu). Without it: the Nassau.
const GIMME_RUNS_ = 1;
function sbCookie_() { return PropertiesService['getScriptProperties']().getProperty('SB_COOKIE') || ''; }
// 🔢 v4.07 (Slip, Dec 17: "a LIVE now section that includes any games going on and the live score/inning"): what the SB Alerts app
// needs to show a live game's score where the broadcast is: the line score by inning (away a, home h) and when the airing
// started and ends (t0 = finished_at + pregame, t1 = live_until, both in ms). The app works out the half-inning on screen from
// the clock and only adds up innings already played, so it never runs ahead of the stream. Cached 30 minutes per game (the
// record doesn't change); null when SmallBall doesn't give a line score yet.
function alLiveSc_(gid) {
  const C = CacheService.getScriptCache(), ck = 'alsc:' + gid, hit = C.get(ck); if (hit) { try { return JSON.parse(hit) || null; } catch (e) { } }
  const x = gameRecord_(gid); let s = null;
  if (!x.err) { const G = x.g, L = G.result.line || {}, fin = Date.parse(G.finished_at) || 0, lu = Date.parse(G.live_until) || 0, pre = isFinite(Number(G.pregame_ms)) ? Number(G.pregame_ms) : 60000;
    const ln = (v) => (v || []).slice(0, 30).map((r) => r == null || r === '' ? 'x' : String(r));
    if (fin && lu > fin) s = { a: ln(L.away), h: ln(L.home), t0: fin + pre, t1: lu }; }
  try { C.put(ck, JSON.stringify(s), s ? 1800 : 120); } catch (e) { }
  return s;
}
function gameRecord_(gid) {
  const ck = sbCookie_(); if (!ck) return { err: 'no login connected' };
  let r; try { r = UrlFetchApp.fetch('https://play.smallball.com/games/' + encodeURIComponent(gid), { muteHttpExceptions: true, headers: { Accept: 'application/json', Cookie: ck } }); } catch (e) { return { err: String(e.message || e) }; }
  const code = r.getResponseCode();
  if (code === 401 || code === 403) { PropertiesService['getScriptProperties']().setProperty('SB_BAD', String(Date.now())); return { err: 'the SmallBall login has expired' }; }
  if (code !== 200) return { err: 'SmallBall answered ' + code };
  try { const g = JSON.parse(r.getContentText()); return g && g.result && g.result.line ? { g } : { err: 'no box score in the game record' }; } catch (e) { return { err: 'unreadable game record' }; }
}
// Read the box scores of a match's games (each game once). Returns '' when all were read, or why not.
function readLines_(m) {
  for (const g of (m.games || [])) {
    if (!g.gid || g.la) continue;
    const x = gameRecord_(g.gid); if (x.err) return x.err;
    const L = x.g.result.line, aAway = String(x.g.away_team_id) === String(g.a);
    g.la = (aAway ? L.away : L.home || []).slice(0, 9); g.lb = (aAway ? L.home : L.away || []).slice(0, 9); g.aAway = aAway;
  }
  return '';
}
// ⛳ Scale D (Scrambles drawn from Sun Dec 6, 2026 on): a hole is scored to par from its runs: 0 = bogey (+1), 1-2 = par,
// 3-5 = birdie (−1), 6-9 = eagle (−2), 10+ = albatross (−3); the lower score wins the hole. It replaces the 3-run cap.
// Plain scale (Slip, Dec 6): the water ball (+2 for a blank while the other team scored 3+) came out before the first
// Scramble used it. Same rules in every matchup (no star-gap rule, no strokes). Starts with
// Scramble #2 (Sun Dec 6).
const SCALE_D_FROM_ = Date.parse('2026-12-06T12:00:00Z');   // 5 AM MT Sun Dec 6: Slip wants it from tonight's Scramble #2 on
const SCR_D_ = (T) => (T && T.created ? Number(T.created) : Date.now()) >= SCALE_D_FROM_;   // no bracket yet: the next one's rules
const parD_ = (r) => (r === 0 ? 1 : r <= 2 ? 0 : r <= 5 ? -1 : r <= 9 ? -2 : -3);
// One hole to par from its runs (null = no game).
function holeD_(r) { return r == null ? null : parD_(r); }
function holes_(m, S, BG, SD) {
  if (SD) { S = null; BG = null; }   // Scale D plays straight up: 0 runs is a bogey in every matchup, no strokes or star-gap rule
  const G = {}; (m.games || []).forEach((g) => { G[g.k] = g; });
  const inn = (g, side, i) => {   // one club's runs in one inning; null = no game
    if (!g || !g.gid || !g.la) return null;
    const line = side === 'a' ? g.la : g.lb, home = side === 'a' ? (g.homeA != null ? g.homeA : !g.aAway) : (g.homeB != null ? g.homeB : g.aAway), v = line[i];
    if (v == null || v === '' || String(v).toLowerCase() === 'x') return i === 8 && home ? GIMME_RUNS_ : 0;
    return Number(v) || 0;
  };
  const team = (side) => { const out = [];
    for (let h = 0; h < 18; h++) { const ks = h < 9 ? ['F1', 'F2'] : ['K1', 'K2'], v = ks.map((k) => inn(G[k], side, h % 9)).filter((x) => x != null);
      out.push(v.length ? Math.max.apply(null, v) : null); }
    return out; };
  const A = team('a'), B = team('b');
  const SA = SD ? A.map(holeD_) : null, SB = SD ? B.map(holeD_) : null;
  let diff = 0, res = '', clinch = 0; const run = [], win = [];
  for (let h = 0; h < 18; h++) {
    let w;
    if (SD) {   // ⛳ Scale D: the lower score to par wins the hole; a team with no inning on it loses it
      let a = SA[h] == null ? 99 : SA[h], b = SB[h] == null ? 99 : SB[h];
      if (S && S.set[h]) { if (S.side === 'a' && SA[h] != null) a--; else if (S.side === 'b' && SB[h] != null) b--; }
      w = a < b ? 1 : a > b ? -1 : 0;
    } else {
      let a = A[h] == null ? -1 : A[h], b = B[h] == null ? -1 : B[h];
      if (S && S.set[h]) { if (S.side === 'a' && A[h] != null) a++; else if (S.side === 'b' && B[h] != null) b++; }   // a stroke: +1 run on this hole
      if (BG) { if (BG.side === 'a' && A[h] === 0) a = -0.5; else if (BG.side === 'b' && B[h] === 0) b = -0.5; }   // 🟥 the higher-star team's blank is a bogey: loses to a blank, halves no one
      w = a > b ? 1 : a < b ? -1 : 0;
    }
    win.push(w); diff += w; run.push(diff);
    if (!res && Math.abs(diff) > 17 - h) { res = Math.abs(diff) + (17 - h ? ' & ' + (17 - h) : ' UP'); clinch = h + 1; }
  }
  if (!res) res = diff ? Math.abs(diff) + ' UP' : 'AS';
  const sum = (x) => x.reduce((s, v) => s + (v || 0), 0), cnt = (x, f) => x.filter((v) => v != null && f(v)).length;
  const card = SD ? (x) => ({ out: sum(x.slice(0, 9)), inn: sum(x.slice(9)), par: sum(x), bird: cnt(x, (v) => v === -1), eagle: cnt(x, (v) => v === -2), alb: cnt(x, (v) => v <= -3), bog: cnt(x, (v) => v === 1), dbl: cnt(x, (v) => v === 2), trip: cnt(x, (v) => v >= 3) })
    : (x) => ({ out: -sum(x.slice(0, 9)), inn: -sum(x.slice(9)), par: -sum(x), bird: cnt(x, (v) => v === 1), eagle: cnt(x, (v) => v === 2), alb: cnt(x, (v) => v >= 3) });
  const tot = SD ? (x) => x.reduce((s, v) => s + (v == null ? 1 : v), 0) : null;   // Scale D tiebreak: lower total to par (a hole with no inning counts as a bogey)
  const lead = diff > 0 ? 'a' : diff < 0 ? 'b' : SD ? (tot(SA) !== tot(SB) ? (tot(SA) < tot(SB) ? 'a' : 'b') : '') : (sum(A) !== sum(B) ? (sum(A) > sum(B) ? 'a' : 'b') : '');
  const out = { a: A, b: B, run, win, res, clinch, lead, tieBy: diff ? '' : lead ? 'to par' : '', ca: card(SD ? SA : A), cb: card(SD ? SB : B), zero: [cnt(A, (v) => v === 0), cnt(B, (v) => v === 0)], strokes: S ? { side: S.side, n: S.n } : null, bogey: BG ? BG.side : '' };
  if (SD) { out.sd = 1; out.sa = SA; out.sb = SB; }
  return out;
}
const STROKE_CAP_ = 3;   // stroke play: most runs one hole can count
// 🆕 Rules that start with the next Scramble (drawn after Nov 29, 2026): match-play strokes for the lower-star team, and
// "fewer blank holes" as the tiebreak after total runs. Tonight's bracket keeps the rules it started with.
const SCR_NEXT_ = (T) => Number(T && T.created || 0) >= Date.parse('2026-11-30T12:00:00Z');
// 🏌️ Match-play strokes: 1 for every 1.5★ the lower team trails (team stars added), up to 9, on holes in this order (alternating nines).
const SCR_FAST_DELAY_ = 10;   // minutes a found Scramble game waits before it airs (next week on)
const MP_STROKE_ORDER_ = [0, 9, 4, 13, 2, 11, 6, 15, 8, 17, 1, 10, 5, 14, 3, 12, 7, 16];
function mpStrokes_(T, m) {
  if (!SCR_NEXT_(T) || !T.stars || mpBogeyGap_() > 0) return null;   // the bogey rule replaces strokes
  const A = teamOf_(T, sideClub_(T, m.a)), B = teamOf_(T, sideClub_(T, m.b)); if (!A || !B) return null;
  const st = (tm) => tm.clubs.reduce((x, c) => x + (Number(T.stars[String(c)]) || 0), 0), gap = st(A) - st(B);
  const n = Math.min(9, Math.floor(Math.abs(gap) / 1.5)); if (!n) return null;
  const set = {}; MP_STROKE_ORDER_.slice(0, n).forEach((h) => { set[h] = 1; });
  return { side: gap > 0 ? 'b' : 'a', n, set };
}
// 🟥 Bogey rule (from the next Scramble): when one team has MP_BOGEY_GAP★ or more over the other (both clubs added), the
// higher-star team's blank innings count as a bogey in match play: the other team's blank beats it. Runs still win holes.
function mpBogeyGap_() { const v = Number(cfg_().MP_BOGEY_GAP); return isFinite(v) && v > 0 ? v : 0; }
function mpBogey_(T, m) {
  const gapMin = mpBogeyGap_(); if (!gapMin || !SCR_NEXT_(T) || !T.stars) return null;
  const A = teamOf_(T, sideClub_(T, m.a)), B = teamOf_(T, sideClub_(T, m.b)); if (!A || !B) return null;
  const st = (tm) => tm.clubs.reduce((x, c) => x + (Number(T.stars[String(c)]) || 0), 0), gap = st(A) - st(B);
  return Math.abs(gap) >= gapMin - 1e-9 ? { side: gap > 0 ? 'a' : 'b', gap: Math.round(Math.abs(gap) * 10) / 10 } : null;
}
const toPar_ = (n) => (n === 0 ? 'E' : n > 0 ? '+' + n : String(n).replace('-', '−'));
// ⛳ The Scale D line for Discord posts.
const SCALE_D_TXT_ = '**Scoring:** 0 runs = bogey (+1) · 1–2 = par · 3–5 = 🐦 birdie (−1) · 6–9 = 🦅 eagle (−2) · 10+ = 💥 albatross (−3). Lower score wins the hole.';
// 🔑 Connect a SmallBall login, so Scramble matches can be scored hole by hole from the box scores.
function adminConnectSmallBall() {
  const ui = SpreadsheetApp.getUi(), pr = PropertiesService['getScriptProperties']();
  const r = ui.prompt('🔑 Connect SmallBall box scores',
    'The Scramble scores hole by hole from each game\'s box score, which SmallBall only shows to someone logged in. Paste your SmallBall login here and the script reads box scores with it (read-only, nothing else). It\'s kept in the script\'s private settings, not on any tab.\n\n' +
    'Easiest way: on play.smallball.com (logged in) press Ctrl+Shift+I → Network tab → reload the page → right-click any row (like "live" or "all?club=…") → Copy → Copy as cURL, then paste the whole thing here. The script picks out the part it needs.\n\nLeave it blank and click OK to disconnect.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const v = sbCookieFrom_(r.getResponseText());
  if (!v) { pr.deleteProperty('SB_COOKIE'); pr.deleteProperty('SB_BAD'); ui.alert('SmallBall box scores disconnected. Scramble matches are scored as a Nassau.'); return; }
  pr.setProperty('SB_COOKIE', v); pr.deleteProperty('SB_BAD');
  ui.alert(sbTest_().msg);
}
// 🧪 Practice round: real box scores, no tournament needed. Four clubs; each club's two latest BigLeague games stand in for
// its front and back nine. The result goes to a practice page (with the scorecard and matchup card), never to Discord.
function adminPracticeRound() {
  withUi_((ui) => {
    if (!sbCookie_()) return 'Connect SmallBall first: 🔑 Connect SmallBall box scores.';
    const def = entrants_().rows.filter((r) => r.Status !== 'Withdrawn').slice(0, 4).map((r) => norm_(r.ClubID)).filter(Boolean);
    const r = ui.prompt('🧪 Practice round (box-score test)', 'Four club IDs: Team A is the first two, Team B the last two. Each club\'s two latest BigLeague games stand in for its front and back nine. Nothing is posted to Discord.\n\n' + (def.length === 4 ? 'Leave blank for: ' + def.join(' ') : 'Example: 8897 131351 640335 643394'), ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const ids = (norm_(r.getResponseText()) || def.join(' ')).match(/\d+/g) || [];
    if (ids.length !== 4) return 'Please give exactly four club IDs.';
    const P = practice_(ids);
    if (P.err) return P.err;
    return '🧪 ' + P.text + '\n\nScorecard: ' + P.url + '#m=P1\n(GitHub takes a minute the first time.)';
  });
}
function practice_(ids) {
  const per = {};
  for (const id of ids) {
    let rows; try { rows = clubGames_(id).filter((g) => lc_(g.kind) === 'big' && g.away_runs != null).slice(0, 2); } catch (e) { return { err: 'SmallBall error: ' + (e.message || e) }; }
    if (rows.length < 2) return { err: 'Club ' + id + ' has fewer than two BigLeague games.' };
    per[id] = [];
    for (const row of rows) {
      const x = gameRecord_(row.game_id); if (x.err) return { err: 'Couldn\'t read game ' + row.game_id + ': ' + x.err };
      const away = String(x.g.away_team_id) === String(id), L = x.g.result.line;
      per[id].push({ gid: String(row.game_id), inn: ((away ? L.away : L.home) || []).slice(0, 9), home: !away, name: norm_(away ? row.away_name : row.home_name) || 'Club ' + id });
    }
  }
  const [a1, a2, b1, b2] = ids, F = 1, K = 0;   // the older game is the front nine, the latest the back nine
  const mk = (k, ca, cb, i) => ({ k, a: ca, b: cb, gid: per[ca][i].gid + '/' + per[cb][i].gid, la: per[ca][i].inn, lb: per[cb][i].inn, homeA: per[ca][i].home, homeB: per[cb][i].home });
  const m = { games: [mk('F1', a1, b1, F), mk('F2', a2, b2, F), mk('K1', a1, b2, K), mk('K2', a2, b1, K)] };
  const mp = holes_(m, null, null, SCR_D_(null)), club = (id) => ({ id: Number(id), n: per[id][0].name, o: '' });
  const A = { id: TEAM0_ + 1, n: 'Team ' + per[a1][0].name + ' & ' + per[a2][0].name, s: 1, how: 'picked', clubs: [club(a1), club(a2)] };
  const B = { id: TEAM0_ + 2, n: 'Team ' + per[b1][0].name + ' & ' + per[b2][0].name, s: 2, how: 'picked', clubs: [club(b1), club(b2)] };
  const sum = (x) => x.reduce((t, v) => t + (v || 0), 0);
  const w = mp.lead === 'b' ? B : A, how = mp.tieBy || (mp.lead ? '' : 'higher seed');
  const M = { id: 'P1', b: 'W', r: 1, l: 'Practice round', a: A, z: B, w: w.id, how, mp: { a: mp.a, b: mp.b, run: mp.run, res: mp.res, clinch: mp.clinch, ca: mp.ca, cb: mp.cb, sd: mp.sd || 0, sa: mp.sa || null, sb: mp.sb || null }, v: false, bye: false, open: false };
  const C = cfg_(), repo = norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools', path = 'docs/t/practice/bracket.json';
  const PC = { TOURNEY_NAME: 'Practice Round', GITHUB_REPO: repo, GITHUB_PATH: path, FORMAT: 'scramble' };
  const snap = { name: 'Practice Round', updated: Date.now(), fmt: 'scramble', scale: mp.sd ? 'D' : '', done: true, champ: w, seeds: [A, B], matches: [M], entrants: [], prizes: 'Bragging rights' };
  ghPut_('docs/t/practice/index.html', pageHtml_(PC), 'Practice round page');
  ghPut_(path, JSON.stringify(snap), 'Practice round: ' + A.n + ' vs ' + B.n, null, true);
  const games = ids.map((id) => id + ': front ' + per[id][F].gid + ', back ' + per[id][K].gid).join(' · ');
  log_('organizer', 'Practice round', A.n + ' vs ' + B.n + ' → ' + mp.res + ' · ' + games);
  const text = w.n + ' win ' + (mp.res === 'AS' ? '(all square, ' + (how || 'tie') + ')' : mp.res) + '\n' + A.n + ': ' + toPar_(mp.ca.par) + ' (' + mp.ca.bird + ' birdies, ' + mp.ca.eagle + ' eagles, ' + mp.ca.alb + ' albatross)\n' + B.n + ': ' + toPar_(mp.cb.par) + ' (' + mp.cb.bird + ' birdies, ' + mp.cb.eagle + ' eagles, ' + mp.cb.alb + ' albatross)\n\nHoles (runs): ' + A.n + ' ' + mp.a.map((v) => (v == null ? '·' : v)).join(' ') + '\n' + B.n + ' ' + mp.b.map((v) => (v == null ? '·' : v)).join(' ') + '\n\nGames used: ' + games;
  return { text, url: ghPageUrl_(PC), mp, A, B, w };
}
// Accepts the cookie line itself, "cookie: ..." or a whole "Copy as cURL" / "Copy as fetch" paste.
function sbCookieFrom_(txt) {
  const t = String(txt || '').trim();
  const m = /-H\s+\$?['"]cookie:\s*([^'"]+)['"]/i.exec(t) || /-b\s+\$?['"]([^'"]+)['"]/i.exec(t) || /["']cookie["']\s*:\s*["']([^"']+)["']/i.exec(t);
  return (m ? m[1] : t.replace(/^cookie:\s*/i, '')).trim();
}
// Reads one real box score with the connected login.
function sbTest_() {
  if (!sbCookie_()) return { ok: false, msg: 'No SmallBall login connected.' };
  let gid = '';
  try { slots_().some((sl) => withSlot_(sl, () => entrants_().rows.some((e) => { const rows = clubGames_(norm_(e.ClubID)); if (rows.length) { gid = String(rows[0].game_id); return true; } return false; }))); } catch (e) { }
  if (!gid) try { gid = String(clubGames_('8897')[0].game_id); } catch (e) { }
  if (!gid) return { ok: false, msg: 'Couldn\'t find a game to test with. Try again in a minute.' };
  const x = gameRecord_(gid);
  if (x.err) return { ok: false, msg: '❌ That didn\'t work (' + x.err + '). Copy the cookie line again and paste it in, making sure you\'re logged in to SmallBall first.' };
  return { ok: true, msg: '✅ Connected! Read the box score of game ' + gid + ' (' + x.g.result.line.away.join('') + ' / ' + x.g.result.line.home.join('') + '). Scramble matches will be scored hole by hole.' };
}

// The Sunday-best version for a ⛳ Two Man Scramble.
function scrAnnounce_(C) {
  const close = when_(C.SIGNUP_CLOSE, C), start = when_(C.START, C), f = norm_(C.FORM_LINK), b = boardUrl_(C);
  const nIn = (() => { try { return entrants_().rows.filter((r) => r.Status !== 'Withdrawn').length; } catch (e) { return 0; } })();
  const L = ['# ⛳ The ' + esc_(C.TOURNEY_NAME) + ' tees off!',
    (lc_(C.SCRAMBLE_PARTNERS) === 'picks' ? '**Grab a partner (or let us draw you one) and hit the links.**' : '**Sign up solo: partners are matched by stars, highest with lowest.**') + ' Two-club teams, four games a match, 18 holes of match play. 🏌️', '',
    '**🏌️ How it plays**',
    '> Every club plays both clubs on the other team: two games on the **front nine**, two on the **back nine**.',
    '> Who tees off: **the top team starts both front-nine games, the bottom team both back-nine games** (every club starts one). Your match post says exactly who. One-click start links land right here when your match opens.', '',
    '**⛳ 18 holes of match play**',
    '> Every inning is a hole: innings 1–9 of your front-nine games, then your back nine. Your team plays its **better inning** on each one.',
    SCR_D_(null) ? '> ' + SCALE_D_TXT_ : '> More runs wins the hole. Most holes takes the match, golf style: *3 & 2*, *1 up*.',
    SCR_D_(null) ? '> Most holes takes the match, golf style: *3 & 2*, *1 up*. Full scorecards after each match.' : '> 🐦 **Birdie** = 1 run · 🦅 **Eagle** = 2 · 💥 **Albatross** = 3+. Full scorecards with every birdie circled after each match.',
    '> Single elimination, ' + kindsTxt_(C) + ' games only, ' + Math.round(waveMs_(C) / 60000) + ' minutes a match.', ''];
  L.push('✍️ **Get on the tee sheet right here:** tap **🏆 Sign me up**, or type `/signup` in this channel. New to SBTC? `/join` saves your clubs once.');
  if (close) L.push('🗓️ Tee sheet closes <t:' + Math.floor(close / 1000) + ':F> (' + tsR_(close) + ')' + (start ? ' · first tee time <t:' + Math.floor(start / 1000) + ':t>' : ''));
  if (nIn) L.push('👀 **' + nIn + ' club' + (nIn === 1 ? '' : 's') + '** on the tee sheet already.');
  if (norm_(C.PRIZES)) L.push('🎁 Prizes: ' + esc_(C.PRIZES));
  if (b) L.push('🗂️ [The course](<' + b + '>): tee sheet now, live scorecards on Sunday');
  L.push((lc_(C.SCRAMBLE_PARTNERS) === 'picks' ? '🤝 Got a partner? Name them when you sign up. Flying solo? We\'ll match you by stars.' : '⚖️ No partner needed: teams are matched by stars when sign-ups close, highest with lowest.'));
  L.push('-# No spoilers: a match\'s scores post once all four games have aired. Read-only on SmallBall.' + (f ? ' No Discord handy? The [sign-up form](<' + f + '>) works too.' : ''));
  return L.join('\n');
}
// The sign-up buttons, under a card. Through the bot (the Worker sends it: Discord turns Google away). '' = posted.
function botPanel_(C, embed) {
  if (!botProps_().getProperty('BOT_SECRET')) return 'no bot keys';
  const cid = botChannel_(C); if (!cid) return 'no channel';
  const body = { content: '', allowed_mentions: { parse: [] }, embeds: [embed], components: [{ type: 1, components: [
    { type: 2, style: 3, label: 'Sign me up', emoji: { name: '🏆' }, custom_id: 'tsignup' },
    { type: 2, style: 2, label: 'My entry', emoji: { name: '🎟️' }, custom_id: 'tentry' },
    { type: 2, style: 4, label: 'Withdraw', custom_id: 'twithdraw' }] }] };
  const worker = norm_(botProps_().getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
  try {
    const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/send', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ secret: norm_(botProps_().getProperty('BOT_SECRET')), channel_id: cid, body: body }) });
    return r.getResponseCode() === 200 ? '' : 'Discord said ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 200);
  } catch (e) { return String(e.message || e); }
}
// The sign-up announcement: a card with 🏆 Sign me up / My entry / Withdraw buttons, or plain through the webhook if the bot can't.
function postAnnouncement_(C) {
  const txt = announceText_(C), b = boardUrl_(C), card = cardOf_(b && txt.indexOf(b) < 0 ? txt + '\n🗂️ [Live bracket](<' + b + '>)' : txt);
  const why = card ? botPanel_(C, card.embed) : 'no card';
  if (why) { log_('system', 'Announcement without buttons', why); post_(txt); }
}

// 📣 Post (or re-post) the sign-up announcement for the tournament you're working on, after a look at it.
function adminAnnounce() {
  withUi_((ui) => {
    const C = cfg_(), txt = announceText_(C);
    if (!webhook_(C)) return 'No Discord webhook in Config for the ' + norm_(C.TOURNEY_NAME) + '.';
    if (ui.alert('📣 Post this to Discord?', txt.replace(/<t:(\d+):[A-Za-z]>/g, (m, x) => fmtT_(Number(x) * 1000, C)).replace(/\(<(https?:[^>]+)>\)/g, ' ($1)').slice(0, 1800), ui.ButtonSet.YES_NO) !== ui.Button.YES) return '';
    postAnnouncement_(C); log_('organizer', 'Announcement', norm_(C.TOURNEY_NAME));
    return 'Posted the ' + norm_(C.TOURNEY_NAME) + ' announcement.';
  });
}

// ===================== ✅ Health check =====================
// Everything that bit us before a tournament, checked in one go. Nothing is posted anywhere while checking.
function health_(C) {
  C = C || cfg_();
  const out = [], pr = props_(), add = (s, t, fix) => out.push({ s, t, fix: fix || '' });
  const T = stateGet_(), t = Date.now(), close = when_(C.SIGNUP_CLOSE, C), start = when_(C.START, C);
  const hook = (url) => { try { const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true }); if (r.getResponseCode() !== 200) return 'Discord said ' + r.getResponseCode(); const j = JSON.parse(r.getContentText()); return j && j.channel_id ? '' : 'not a webhook'; } catch (e) { return String(e.message || e); } };
  // Discord
  if (!webhook_(C)) add('bad', 'No Discord webhook', 'Config → DISCORD_WEBHOOK_URL (Discord channel → Edit Channel → Integrations → Webhooks → Copy URL)');
  else { const w = hook(webhook_(C)); w ? add('bad', 'Discord webhook doesn\'t work (' + w + ')', 'Make a new webhook in the channel and paste it into Config → DISCORD_WEBHOOK_URL') : add('ok', 'Discord webhook works'); }
  if (!norm_(C.LOG_WEBHOOK_URL)) add('warn', 'No private log channel', 'Optional: a private channel\'s webhook in Config → LOG_WEBHOOK_URL gets errors and rejections');
  else { const w = hook(norm_(C.LOG_WEBHOOK_URL)); w ? add('bad', 'Log webhook doesn\'t work (' + w + ')', 'Paste a fresh webhook into Config → LOG_WEBHOOK_URL') : add('ok', 'Log channel webhook works'); }
  let q = []; try { q = JSON.parse(pr.getProperty('RETRY_POSTS') || '[]'); } catch (e) { }
  if (q.length) add('warn', q.length + ' Discord post' + (q.length === 1 ? '' : 's') + ' waiting to retry', 'Usually Discord being busy; they go out on their own');
  // 🤖 The Discord bot (sign-up buttons, /signup, the account panel)
  const bp = PropertiesService['getScriptProperties'](), bs = norm_(bp.getProperty('BOT_SECRET'));
  if (!bs) add('warn', 'Discord bot not set up', '🤖 Discord bot keys, then 🤖 Add / refresh the slash commands');
  else {
    const wk = (norm_(bp.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev').replace(/\/$/, '');
    let up = false; try { up = UrlFetchApp.fetch(wk + '/', { muteHttpExceptions: true }).getResponseCode() === 200; } catch (e) { }
    up ? add('ok', 'Discord bot relay is up') : add('bad', 'Discord bot relay doesn\'t answer', 'Check the smallball-bot Worker in Cloudflare');
    let n = 0; try { n = readTable_('Clubs', CLUB_COLS_).rows.length; } catch (e) { }
    add('ok', 'Bot keys saved · ' + n + ' saved club' + (n === 1 ? '' : 's') + ' in My SBTC accounts');
    const cid = botChannel_(C);
    if (!cid) add('warn', 'Couldn\'t find this tournament\'s channel from its webhook', 'The 🏆 Sign me up button needs it');
  }
  // The form
  let form = null; try { if (norm_(C.FORM_ID)) form = FormApp.openById(norm_(C.FORM_ID)); } catch (e) { }
  if (!form) add('bad', 'Sign-up form not found', 'Run "Set up / repair"');
  else {
    const open = !T && close > t, acc = form.isAcceptingResponses();
    if (open && !acc) add('bad', 'The form is closed but sign-ups should be open', 'Form → Responses → turn on "Accepting responses"');
    else if (!open && acc && T) add('warn', 'The form is still open after the draw', 'Late sign-ups get a polite ❌; close it in the form if you like');
    else add('ok', 'Form is ' + (acc ? 'open' : 'closed') + ', as it should be');
    let domainOnly = false; try { domainOnly = form.requiresLogin(); } catch (e) { }
    if (domainOnly) add('bad', 'Only people in your Google Workspace can open the form', 'Form → Settings → Responses → untick "Restrict to users in your organization"');
    try { if (!form.collectsEmail()) add('bad', 'The form doesn\'t collect emails, so blank sign-ups can\'t work', 'Run "Set up / repair"'); } catch (e) { }
  }
  if (!norm_(C.FORM_LINK)) add('warn', 'No form link in Config', 'Config → FORM_LINK (the form\'s Send → link)');
  // Triggers and the clock
  let trig = []; try { trig = ScriptApp.getProjectTriggers().map((x) => x.getHandlerFunction()); } catch (e) { }
  if (trig.indexOf('tick') < 0) add('bad', 'The clock isn\'t running', 'Run "Set up / repair" (as the account that should own it)');
  let mine = trig.indexOf('onTourneyFormSubmit') >= 0;
  try { const ts = ScriptApp.getProjectTriggers().filter((x) => x.getHandlerFunction() === 'onTourneyFormSubmit'); if (ts.length && ts[0].getTriggerSourceId) mine = ts.some((x) => x.getTriggerSourceId() === norm_(C.FORM_ID)); } catch (e) { }
  if (!mine) add('bad', 'This tournament\'s form isn\'t hooked up, so its sign-ups are ignored', 'Run "Set up / repair"');
  const nextAt = Number(pr.getProperty('NEXT_AT') || 0);
  if (trig.indexOf('tick') >= 0 && nextAt && nextAt < t - 20 * 60000) add('bad', 'The clock is stuck (last due ' + fmtT_(nextAt, C) + ')', 'Run "🔄 Check SmallBall now"; if it stays stuck, run "Set up / repair"');
  else if (trig.indexOf('tick') >= 0 && mine) add('ok', 'Clock and form triggers are running');
  // GitHub
  const tok = pr.getProperty('GITHUB_TOKEN'), repo = norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools';
  if (!tok) add('warn', 'GitHub isn\'t connected, so the bracket page is the Apps Script one', 'Menu → 🐙 Connect the GitHub bracket page');
  else if (pr.getProperty('GH_BAD')) add('bad', 'The GitHub key stopped working; the page is paused', 'Make a key and use 🐙 Connect again (same key on every Sheet that uses it)');
  else {
    let code = 0; try { code = UrlFetchApp.fetch('https://api.github.com/repos/' + repo, { headers: ghHeaders_(tok), muteHttpExceptions: true }).getResponseCode(); } catch (e) { }
    if (code === 200) add('ok', 'GitHub key works'); else add('bad', 'GitHub key rejected (' + (code || 'no answer') + ')', 'Menu → 🐙 Connect the GitHub bracket page with a working key');
  }
  const url = boardUrl_(C);
  if (url) { let code = 0; try { code = UrlFetchApp.fetch(url, { muteHttpExceptions: true, followRedirects: true }).getResponseCode(); } catch (e) { }
    code === 200 ? add('ok', 'Bracket page loads') : add('warn', 'Bracket page didn\'t load (' + (code || 'no answer') + ')', 'Right after 🆕 New tournament, GitHub needs a minute. Otherwise check BOARD_LINK'); }
  // Scramble box scores
  if (isScr_(C) && lc_(C.SCRAMBLE_SCORING || 'holes') !== 'nassau') {
    if (!sbCookie_()) add('warn', 'No SmallBall login connected, so Scramble matches are scored as a Nassau', 'Menu → 🔑 Connect SmallBall box scores, for 18 holes of match play');
    else { const x = sbTest_(); x.ok ? add('ok', 'SmallBall box scores readable: 18 holes of match play') : add('bad', 'SmallBall login stopped working, so Scramble matches fall back to a Nassau', 'Menu → 🔑 Connect SmallBall box scores, and paste a fresh one'); }
  }
  // Returning players
  if (norm_(C.HILL_SHEET_ID)) { let ok = false; try { ok = !!SpreadsheetApp.openById(norm_(C.HILL_SHEET_ID)).getSheetByName('Players'); } catch (e) { }
    ok ? add('ok', 'Hill Sheet readable: Hill players can sign up with a blank form') : add('bad', 'Can\'t read the Hold the Hill Sheet', 'Share the Hill Sheet (Viewer is enough) with the account that runs this script'); }
  // Times
  if (!close || !start) add('bad', 'Sign-up close or start time is missing or unreadable', 'Config → SIGNUP_CLOSE / START as yyyy-MM-dd HH:mm');
  else if (start < close) add('bad', 'Wave 1 starts before sign-ups close', 'Fix SIGNUP_CLOSE / START in Config');
  else if (!T && close < t) add('warn', 'Sign-up close time has passed but there\'s no bracket yet', 'Needs 2+ clubs; or use 🎲 Draw the bracket now');
  else add('ok', T ? (T.done ? 'Finished' : 'Under way') + ': ' + norm_(C.TOURNEY_NAME) : 'Sign-ups close ' + fmtT_(close, C) + ', Wave 1 ' + fmtT_(start, C));
  return out;
}
function healthText_(h, plain) {
  const icon = { ok: '✅', warn: '⚠️', bad: '❌' }, bad = h.filter((x) => x.s === 'bad').length, warn = h.filter((x) => x.s === 'warn').length;
  const top = bad ? '❌ ' + bad + ' problem' + (bad === 1 ? '' : 's') + ' to fix' : warn ? '✅ Ready (' + warn + ' note' + (warn === 1 ? '' : 's') + ')' : '✅ All good';
  return top + '\n\n' + h.map((x) => icon[x.s] + ' ' + x.t + (x.s !== 'ok' && x.fix ? (plain ? '\n     → ' : ' → ') + x.fix : '')).join('\n');
}
function adminHealth() { withUi_(() => healthText_(health_(cfg_()), true)); }
// Runs by itself once, a few hours before sign-ups close; problems go to the private log channel.
function autoHealth_(C) {
  const h = health_(C), issues = h.filter((x) => x.s !== 'ok');
  log_('system', issues.some((x) => x.s === 'bad') ? 'Health check: needs you' : 'Health check', issues.length ? issues.map((x) => (x.s === 'bad' ? '❌ ' : '⚠️ ') + x.t + ' → ' + x.fix).join(' | ') : 'All good for the ' + norm_(C.TOURNEY_NAME));
}


// ===================== ⛳ Two Man Scramble (FORMAT = scramble) =====================
// Single elimination between two-club teams. Partners: name one on the form, or get matched at sign-up close:
// the clubs without a partner are ranked by stars, and the highest is paired with the lowest, 2nd with 2nd-lowest, and so on.
// A match is four BigLeague games, every club against both clubs on the other team:
//   Front nine: A1 v B1, A2 v B2        Back nine: A1 v B2, A2 v B1
// Scored as a Nassau (golf's classic three-part bet), from final scores only:
//   Front 9 = the better of your two clubs' runs in the front-nine games (best ball)
//   Back 9  = the same for the back nine
//   Overall = all your runs in all four games
// One point each (a tie halves it). Most points wins; still level: the biggest single game ("longest drive"), then the higher seed.
const TEAM0_ = 1e9;                                 // team IDs live far above any club ID
const isScr_ = (C) => lc_((C || cfg_()).FORMAT) === 'scramble';
const isTeam_ = (id) => Number(id) >= TEAM0_;
const SCR_GAMES_ = [   // which club of each team plays (who tees off: scrTee_, by round)
  { k: 'F1', nine: 'Front', a: 0, b: 0, tee: 'A' },
  { k: 'F2', nine: 'Front', a: 1, b: 1, tee: 'A' },
  { k: 'K1', nine: 'Back', a: 0, b: 1, tee: 'B' },
  { k: 'K2', nine: 'Back', a: 1, b: 0, tee: 'B' },
];
// ⛳ Who tees off (Slip, Dec 6: "Front 9 back 9"): in every match the top team (A) starts both front-nine games and the
// bottom team (B) both back-nine games, as SCR_GAMES_ says.
const teamOf_ = (T, id) => (T && T.teams ? T.teams[String(id)] : null);
const teamName_ = (E, tm) => tm.clubs.map((c) => (E[c] ? ownFirst_(norm_(E[c].Name) || dn_(E[c])) : String(c))).join(' & ');
// 👤 Club IDs, not SmallBall club names (Slip, Dec 8).
const teamClubs_ = (E, tm) => tm.clubs.map((c) => 'ID ' + c).join(' + ');

// The partner box on the form (added once, when a tournament is a scramble).
function ensurePartnerItem_(C) {
  if (!norm_(C.FORM_ID)) return;
  const pr = props_(), mark = norm_(C.FORM_ID) + '|' + lc_(C.SCRAMBLE_PARTNERS); if (pr.getProperty('PARTNER_ITEM') === mark) return;
  try {
    const f = FormApp.openById(norm_(C.FORM_ID)), has = f.getItems().some((it) => norm_(it.getTitle()).indexOf('Partner') === 0);
    const it = f.getItems().find((x) => norm_(x.getTitle()).indexOf('Partner') === 0);
    if (it && lc_(C.SCRAMBLE_PARTNERS) !== 'picks') try { it.setHelpText('Not used right now: every team is matched by stars when sign-ups close (highest with lowest). Leave it blank.'); } catch (e) { }
    if (!has) f.addTextItem().setTitle(Q.PARTNER).setHelpText('Got a partner in mind? Their Discord name or club ID. They sign up too. Leave it blank to be matched: the highest-star club without a partner gets the lowest, and so on.');
    pr.setProperty('PARTNER_ITEM', mark);
  } catch (e) { log_('system', 'Partner box not added', String(e.message || e)); }
}
function ensureCol_(name, col) {
  const sh = sheet_(name, name === SHEETS.ENTRANTS ? ENTRANT_COLS : null), head = sh.getDataRange().getValues()[0].map(norm_);
  if (head.indexOf(col) < 0) sh.getRange(1, head.filter(Boolean).length + 1).setValue(col);
}

// ⭐ While sign-ups are open, every entry's Stars follow SmallBall (cached 30 minutes; fresh at the close, then locked
// for the bracket). Pages, posts and seeding all read the Stars column, so they all show SmallBall's own stars.
function liveStars_(fresh) {
  const et = entrants_(); let n = 0;
  et.rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID)).forEach((r) => {
    if (fresh) CacheService.getScriptCache().remove('sbc_' + norm_(r.ClubID));
    const v = sbStarLevel_(r.ClubID);
    if (v == null) return;
    const sv = String(v);
    if (norm_(r.Stars) !== sv) { r.Stars = sv; writeRow_(et, r); n++; }
  });
  if (n) { log_('system', '⭐ Stars', n + ' updated from SmallBall'); try { snapshot_(); } catch (e) { } }
  try { starRoute_(); } catch (e) { log_('system', 'ERROR (star routing)', String(e && e.stack || e)); }
  return n;
}
// 🚚 A club whose SmallBall stars are outside this tournament's range moves by itself to a tournament it fits
// (same pace, still taking sign-ups, not drawn), with a note in Discord. No tournament fits: it stays, and the log says so.
function starRoute_() {
  const C = cfg_(), here = CUR_; if (stateGet_()) return 0;
  const et = entrants_(), out = et.rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.Stars) !== '' && !starFits_(C, r.Stars));
  if (!out.length) return 0;
  const sibs = slots_().filter((sl) => sl !== here && withSlot_(sl, () => { const X = cfg_(), cl = when_(X.SIGNUP_CLOSE, X);
    return lc_(X.PACE) === lc_(C.PACE) && norm_(X.TOURNEY_NAME) !== '' && !stateGet_() && !(cl && Date.now() >= cl + 20 * 60000); }));   // v3.70: just closed but not drawn yet still takes a move
  let moved = 0;
  out.forEach((row) => {
    const dest = sibs.find((sl) => withSlot_(sl, () => starFits_(cfg_(), row.Stars)));
    if (dest === undefined && starLater_(C, here, row)) { row.Status = 'Withdrawn'; writeRow_(et, row); moved++; return; }
    if (dest === undefined) { const k = 'NOFIT:' + norm_(row.ClubID); if (!props_().getProperty(k)) { props_().setProperty(k, '1'); log_(lc_(row.Email), '⚠️ Stars out of range', norm_(row.Club) + ' (' + norm_(row.ClubID) + ') is ' + row.Stars + '★; no open tournament fits. Left in.'); } return; }
    const id = norm_(row.ClubID), copy = {}; ENTRANT_COLS.forEach((c) => { copy[c] = row[c]; });
    withSlot_(dest, () => {
      const X = cfg_(), dt = entrants_();
      if (!dt.rows.some((x) => x.Status !== 'Withdrawn' && norm_(x.ClubID) === id)) { copy.Status = 'In'; copy.Seed = ''; appendRow_(dt, copy); }
      log_(lc_(copy.Email), '🚚 Moved by stars', norm_(copy.Club) + ' (' + id + ', ' + copy.Stars + '★) from ' + norm_(C.TOURNEY_NAME));
      post_('🚚 ' + tag_(copy) + ': **' + esc_(norm_(copy.Club)) + '** is ' + copy.Stars + '★ on SmallBall, so it moves from the **' + esc_(C.TOURNEY_NAME) + '** (' + starsTxt_(C) + ') to the **' + esc_(X.TOURNEY_NAME) + '** (' + starsTxt_(X) + '). Nothing to do: you\'re signed up there.' + linksLine_(X));
      snapshot_();
    });
    row.Status = 'Withdrawn'; writeRow_(et, row); moved++;
  });
  if (moved) snapshot_();
  return moved;
}
// 🚚 v3.34: no open tournament fits, but one of the same pace does (already drawn, like a Minor League still being
// played): the club leaves here anyway, so it never plays a bracket it's outside of. Already entered there: the weekly
// restart carries it over. Not entered: it waits in that tournament's STAR_NEXT list for its next sign-ups.
function starLater_(C, here, row) {
  const fit = slots_().find((sl) => sl !== here && withSlot_(sl, () => { const X = cfg_(); return lc_(X.PACE) === lc_(C.PACE) && norm_(X.TOURNEY_NAME) !== '' && starFits_(X, row.Stars); }));
  if (fit === undefined) return false;
  const id = norm_(row.ClubID), copy = {}; ENTRANT_COLS.forEach((c) => { copy[c] = row[c]; });
  withSlot_(fit, () => {
    const X = cfg_(), pr = props_(), inThere = entrants_().rows.some((x) => x.Status !== 'Withdrawn' && norm_(x.ClubID) === id);
    if (!inThere) { let q = []; try { q = JSON.parse(pr.getProperty('STAR_NEXT') || '[]'); } catch (e) { }
      if (!q.some((x) => norm_(x.ClubID) === id)) { q.push(copy); pr.setProperty('STAR_NEXT', JSON.stringify(q)); } }
    log_(lc_(copy.Email), '🚚 Moved by stars (next one)', norm_(copy.Club) + ' (' + id + ', ' + copy.Stars + '★) from ' + norm_(C.TOURNEY_NAME) + ' to the next ' + norm_(X.TOURNEY_NAME));
    post_('🚚 ' + tag_(copy) + ': **' + esc_(norm_(copy.Club)) + '** is ' + copy.Stars + '★ on SmallBall, so it comes out of the **' + esc_(C.TOURNEY_NAME) + '** (' + starsTxt_(C) + ') and plays in the **' + esc_(X.TOURNEY_NAME) + '** (' + starsTxt_(X) + '). ' +
      (inThere ? 'You\'re already in that one, and you\'re carried into the next one automatically.' : 'You\'re signed up for the next one automatically when its sign-ups open.') + linksLine_(X));
  });
  return true;
}
// ⭐ A club's star level the way SmallBall shows it: its whole-star rating (profile star10), else stars/10 rounded up, at least 1.
function starLevelOf_(p) { if (!p) return null; if (p.star10 != null && !isNaN(p.star10)) return Number(p.star10); if (p.stars != null && !isNaN(p.stars)) return Math.max(1, Math.ceil(Number(p.stars) / 10)); return null; }
// v3.48: when SmallBall's profile can't be read (the login needs renewing: profile answers 401 "an API key is required"),
// the club's real stars come from the Season snapshot robot instead of a stale stored number (the Hill's Crez bug, Dec 13).
function sbStarLevel_(id) { const x = sbClub_(id); if (x && x.lvl != null) return x.lvl; const sn = snapStars_(), k = norm_(id); return sn && k in sn ? sn[k] : null; }
// ⭐ v3.48: every club's SmallBall stars (star10) as the Season snapshot robot saved them (docs/seasons/<n>/stars.json,
// refreshed every few hours with its own SmallBall login). Cached 30 minutes. Same as the Hill's snapStars_.
function snapStars_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('SNAP_STARS');
  if (hit) { try { return JSON.parse(hit); } catch (e) { } }
  try {
    const repo = norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools', raw = 'https://raw.githubusercontent.com/' + repo + '/main/docs/seasons/';
    const ix = JSON.parse(UrlFetchApp.fetch(raw + 'index.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText());
    const n = ix && ix.seasons && ix.seasons[0] && ix.seasons[0].n; if (!n) return null;
    const d = JSON.parse(UrlFetchApp.fetch(raw + n + '/stars.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText()), out = {};
    Object.keys(d).forEach((k) => { (d[k].rows || []).forEach((r) => { if (r.team_id != null && r.star10 != null) out[String(r.team_id)] = Number(r.star10); }); });
    if (!Object.keys(out).length) return null;
    try { cache.put('SNAP_STARS', JSON.stringify(out), 1800); } catch (e) { }
    return out;
  } catch (e) { return null; }
}
// 🏷️ A club's star level and current name on SmallBall (cached 30 minutes; a failed read isn't cached).
function sbClub_(id) {
  id = norm_(id); if (!id) return null; const cache = CacheService.getScriptCache(), k = 'sbc_' + id, got = cache.get(k);
  if (got !== null) try { return got === '' ? null : JSON.parse(got); } catch (e) { }
  const p = clubProfile_(id), x = p ? { lvl: starLevelOf_(p), name: norm_(p.name || p.team_name || (p.team && p.team.name) || '') } : null;
  if (p !== null) cache.put(k, x ? JSON.stringify(x) : '', 1800);
  return x;
}
// 🏷️ Club names follow SmallBall: a renamed club shows its new name on the bracket and in posts (hourly, any time
// before the champion is crowned; during sign-ups every check).
function nameSync_(force) {
  const pr = props_(), last = Number(pr.getProperty('NAMES_AT') || 0);
  if (!force && Date.now() - last < 3600e3) return 0;
  pr.setProperty('NAMES_AT', String(Date.now()));
  const et = entrants_(); let n = 0;
  et.rows.filter((r) => r.Status !== 'Withdrawn' && norm_(r.ClubID)).forEach((r) => {
    const x = sbClub_(r.ClubID); if (!x || !x.name || x.name === norm_(r.Club)) return;
    log_(lc_(r.Email), '🏷️ Club renamed', norm_(r.Club) + ' → ' + x.name + ' (' + norm_(r.ClubID) + ')');
    r.Club = x.name; writeRow_(et, r); n++;
  });
  if (n) { CFG_CACHE = null; try { snapshot_(); } catch (e) { } }
  return n;
}
// 🆕 A club's SmallBall profile: the profile, false when SmallBall says there's no such club, null when it can't be read.
function clubProfile_(id) {
  try {
    const ck = sbCookie_(), q = UrlFetchApp.fetch('https://play.smallball.com/teams/' + norm_(id) + '/profile', { muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } });
    const code = q.getResponseCode(); if (code === 404) return false; if (code !== 200) return null;
    const p = JSON.parse(q.getContentText()); return p && typeof p === 'object' && (p.stars != null || p.name || p.team) ? p : false;
  } catch (e) { return null; }
}
// A club's stars right now on the 0-10 scale: SmallBall's profile (stars / 10, one decimal), else the stars typed on the form.
function clubStarsNow_(r) {
  const id = norm_(r.ClubID), typed = Number(String(r.Stars).replace(/[^\d.]/g, '')) || 0;
  if (!id) return typed;
  try {
    const ck = sbCookie_(), q = UrlFetchApp.fetch('https://play.smallball.com/teams/' + id + '/profile', { muteHttpExceptions: true, headers: ck ? { Accept: 'application/json', Cookie: ck } : { Accept: 'application/json' } });
    if (q.getResponseCode() === 200) { const p = JSON.parse(q.getContentText()); if (p && p.stars != null && !isNaN(p.stars)) return Math.round(Number(p.stars)) / 10; }
  } catch (e) { }
  const sn = snapStars_(); if (sn && id in sn) return sn[id];   // v3.48: the Season snapshot's real stars before the typed ones
  return typed;
}

// Sign-ups close: make the teams, then a single-elimination bracket between them (random seeds: it's a scramble).
function drawScramble_(C, E) {
  const pr = props_(), list = E.slice().sort((a, b) => new Date(a.Joined) - new Date(b.Joined));
  if (list.length < 4) {
    if (!pr.getProperty('TOO_FEW_POSTED')) { pr.setProperty('TOO_FEW_POSTED', '1');
      post_('😬 Only ' + list.length + ' club' + (list.length === 1 ? '' : 's') + ' signed up for the **' + esc_(C.TOURNEY_NAME) + '**: a scramble needs at least 4 (two teams). Sign-ups stay open, and the teams are drawn as soon as there are 4.' + linksLine_(C)); }
    return null;
  }
  const key = (r) => [lc_(r.Discord), lc_(r.Owner), lc_(dn_(r)), lc_(sbOwner_(r.ClubID)), lc_(r.Club), norm_(r.ClubID)].filter(Boolean);
  const want = (r) => { const p = lc_(r.Partner).replace(/^@/, ''); if (!p) return null; return list.find((o) => o !== r && key(o).indexOf(p) >= 0) || null; };
  const paired = new Map(), teams = [];
  const pair = (x, y, how) => { paired.set(x, y); paired.set(y, x); teams.push({ rows: [x, y], how }); };
  if (lc_(C.SCRAMBLE_PARTNERS) === 'picks') {   // matched (the default): everyone is paired by stars, picks are ignored
    list.forEach((r) => { const w = want(r); if (w && !paired.has(r) && !paired.has(w) && want(w) === r) pair(r, w, 'picked'); });        // asked each other
    list.forEach((r) => { const w = want(r); if (w && !paired.has(r) && !paired.has(w) && !want(w)) pair(r, w, 'picked'); });            // asked someone who asked nobody
  }
  let rest = list.filter((r) => !paired.has(r)), alt = null;
  if (rest.length % 2) { alt = rest[rest.length - 1]; rest = rest.slice(0, -1); }                                                   // the last sign-up waits
  // High with low: rank the clubs left by stars (SmallBall's own number, locked now; the form's stars if it can't be read),
  // then pair the highest with the lowest, the 2nd highest with the 2nd lowest, and so on. Equal stars are shuffled first.
  for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const x = rest[i]; rest[i] = rest[j]; rest[j] = x; }
  const stars = {}; list.forEach((r) => { stars[norm_(r.ClubID)] = clubStarsNow_(r); });
  rest.sort((x, y) => stars[norm_(y.ClubID)] - stars[norm_(x.ClubID)]);
  for (let i = 0, j = rest.length - 1; i < j; i++, j--) pair(rest[i], rest[j], 'drawn');
  // Random seeds, then the bracket.
  for (let i = teams.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const x = teams[i]; teams[i] = teams[j]; teams[j] = x; }
  const T = { fmt: 'scramble', teams: {}, seeds: [], created: Date.now(), wave: 0, matches: [], final: null, alt: alt ? Number(alt.ClubID) : null, stars };
  teams.forEach((tm, i) => { const id = TEAM0_ + i + 1; T.teams[String(id)] = { id, clubs: tm.rows.map((r) => Number(r.ClubID)), how: tm.how }; T.seeds.push({ club: id, seed: i + 1 }); });
  Object.assign(T, buildSingle_(T.seeds.map((s) => s.club), {}));
  if (scrConsol_(T, C)) addConsolation_(T);
  settle_(T);
  return T;
}
// 🥉 Pure single elimination from Dec 6, 2026 (Slip): a consolation bracket only for older Scrambles that had it on.
function scrConsol_(T, C) { return !SCR_D_(T) && lc_(C.CONSOLATION || 'yes') !== 'no'; }
// 🥉 Consolation: the first-round losers play on in their own little single-elimination bracket (4 teams = one match).
// Its matches are bracket 'C', rounds 91+, fed by the first-round matches' losers; the champion is crowned once it's done too.
function addConsolation_(T) {
  const r1 = T.matches.filter((m) => m.bracket === 'W' && m.round === 1).sort((a, b) => a.slot - b.slot);
  if (r1.length < 2) return;
  let prev = r1.map((m) => ({ from: m.id, take: 'L' })), r = 0;
  while (prev.length > 1) {
    r++; const next = [], last = prev.length === 2;
    for (let i = 0; i < prev.length / 2; i++) {
      const id = 'C' + r + 'M' + (i + 1);
      T.matches.push({ id, round: 90 + r, slot: i, a: prev[2 * i], b: prev[2 * i + 1], bracket: 'C', label: (last ? (r === 1 ? 'Consolation' : 'Consolation final') : 'Consolation round ' + r) + ' · Match ' + (i + 1) });
      next.push({ from: id, take: 'W' });
    }
    prev = next;
  }
}
// The champion is crowned once the final AND any consolation match are done (so nothing is left hanging).
const crownReady_ = (T) => !!champion_(T) && T.matches.every((m) => (m.bracket !== 'C' || m.winner || m.void) && !m.prov);   // an early-advanced match is scored first

// Waves for a scramble: each match opens with its four tee times.
function scrLine_(T, m, E) {
  const a = teamOf_(T, sideClub_(T, m.a)), b = teamOf_(T, sideClub_(T, m.b));
  m.games = m.games || SCR_GAMES_.map((g) => { const ca = a.clubs[g.a], cb = b.clubs[g.b]; return { k: g.k, nine: g.nine, a: ca, b: cb, tee: g.tee === 'A' ? ca : cb }; });
  const teeOf = (nine) => { const gs = m.games.filter((x) => x.nine === nine); return gs.every((x) => x.tee === x.a) ? a : gs.every((x) => x.tee === x.b) ? b : null; }, tF = teeOf('Front'), tK = teeOf('Back');
  const who = (c) => who_(E, c, true);
  const g = (x) => { const other = x.tee === x.a ? x.b : x.a;
    return '> • ' + who(x.tee) + ' **starts against** ' + who_(E, other, false) + ' · 👉 [Start it](<https://play.smallball.com/?sbx_as=' + x.tee + '#/team/' + other + '>)'; };
  const card = boardUrl_(cfg_()) ? ' · 🔎 [Matchup card](<' + boardUrl_(cfg_()) + '#m=' + m.id + '>)' : '';
  return '⛳ **' + esc_(m.label) + '** · all four games by ' + ts_(m.deadline) + ' (' + tsR_(m.deadline) + ')\n> 🏌️ **Team ' + esc_(teamName_(E, a)) + '** vs **Team ' + esc_(teamName_(E, b)) + '**' + card + '\n' +
    '> 🚩 **Front 9: Team ' + esc_(teamName_(E, tF || a)) + ' tees off**\n' + m.games.filter((x) => x.nine === 'Front').map(g).join('\n') + '\n> 🚩 **Back 9: Team ' + esc_(teamName_(E, tK || b)) + ' tees off**\n' + m.games.filter((x) => x.nine === 'Back').map(g).join('\n');
}

// Find each of the four games. Two look-ups per match cover all four (each club of team A is in two of them).
function scrDetect_(T, C) {
  const open = T.matches.filter((m) => m.openAt && !m.winner && !m.void && !m.flag && m.games);
  if (!open.length) return false;
  // 🆕 From next week the Scramble also counts exhibitions (no waiting between games, box scores right away) and airs
  // results after at most SCR_FAST_DELAY_ minutes. Tonight's bracket keeps BigLeague only and the usual delay.
  const kind0 = lc_(norm_(C.ALLOWED_KINDS || 'big')), kinds = (SCR_NEXT_(T) && kind0 === 'big' ? 'big,exhibition' : kind0).split(',').map(lc_).filter(String), E = entrantMap_(), used = {};
  const dMin = Math.max(0, Number(C.POST_DELAY_MINUTES) || 0), airMin = SCR_NEXT_(T) ? Math.min(dMin, SCR_FAST_DELAY_) : dMin;
  T.matches.forEach((m) => (m.games || []).forEach((g) => { if (g.gid) used[g.gid] = 1; }));
  let changed = false;
  for (const m of open) for (const g of m.games) {   // tee times as SCR_GAMES_ says (front 9 the top team, back 9 the bottom team) for any game not found yet
    const d = SCR_GAMES_.find((x) => x.k === g.k); if (!d || g.gid) continue;
    const want = d.tee === 'A' ? g.a : g.b; if (g.tee !== want) { g.tee = want; changed = true; log_('system', 'Tee time put right', m.id + ' ' + g.k); }
  }
  for (const m of open) {
    const cache = {};
    for (const g of m.games) {
      if (g.gid) continue;
      let rows = cache[g.a]; if (!rows) { try { rows = cache[g.a] = clubGames_(g.a); } catch (e) { log_('system', 'SmallBall error', String(e.message || e)); continue; } }
      const hit = rows.filter((x) => { const ft = Date.parse(x.finished_at), ids = [String(x.away_team_id), String(x.home_team_id)];
        return ids.indexOf(String(g.a)) >= 0 && ids.indexOf(String(g.b)) >= 0 && kinds.indexOf(lc_(x.kind)) >= 0 && ft >= m.openAt - 120000 && (!m.deadline || ft <= m.deadline) && !used[String(x.game_id)] && x.away_runs != null; })
        .sort((x, y) => Date.parse(x.finished_at) - Date.parse(y.finished_at))[0];
      if (!hit) continue;
      const aAway = String(hit.away_team_id) === String(g.a);
      g.gid = String(hit.game_id); g.ra = Number(aAway ? hit.away_runs : hit.home_runs); g.rb = Number(aAway ? hit.home_runs : hit.away_runs);
      g.airs = Date.parse(hit.finished_at) + airMin * 60000; used[g.gid] = 1;
      log_('system', 'Game found', m.id + ' ' + g.k + ' game ' + g.gid);
      post_('📡 **' + (g.nine === 'Front' ? 'Front' : 'Back') + ' nine** game found in ' + esc_(m.label) + ': ' + who_(E, g.a, false) + ' vs ' + who_(E, g.b, false) + ' · game `' + g.gid + '`\n📺 [Watch it live](<' + watchUrl_(g.gid) + '>) · scores post when all four games have aired. (No spoilers.)');
      changed = true;
    }
  }
  return changed;
}
// The Nassau, from whichever games were played.
function nassau_(m) {
  const G = {}; (m.games || []).forEach((g) => { G[g.k] = g; });
  const r = (k, side) => (G[k] && G[k].gid ? (side === 'a' ? G[k].ra : G[k].rb) : null);
  const best = (x, y) => (x == null && y == null ? 0 : Math.max(x == null ? -1 : x, y == null ? -1 : y));
  // Team A is "a" in every game; team B is "b".
  const f = [best(r('F1', 'a'), r('F2', 'a')), best(r('F1', 'b'), r('F2', 'b'))];
  const k = [best(r('K1', 'a'), r('K2', 'a')), best(r('K1', 'b'), r('K2', 'b'))];
  const sum = (side) => ['F1', 'F2', 'K1', 'K2'].reduce((s, x) => s + (r(x, side) || 0), 0);
  const t = [sum('a'), sum('b')];
  const pt = (p) => (p[0] > p[1] ? [1, 0] : p[0] < p[1] ? [0, 1] : [0.5, 0.5]);
  const P = [f, k, t].map(pt), p = [P[0][0] + P[1][0] + P[2][0], P[0][1] + P[1][1] + P[2][1]];
  const big = (side) => Math.max.apply(null, [0].concat(['F1', 'F2', 'K1', 'K2'].map((x) => r(x, side) || 0)));
  return { f, k, t, p, drive: [big('a'), big('b')], played: (m.games || []).filter((g) => g.gid).length };
}
// 🏌️ A nine's reveal: once both games of the front (or back) nine have aired, post those two finals and who took
// that nine (holes won in it, from the box scores; or best ball runs if box scores can't be read). Once per nine;
// the match's full result still posts when all four are in.
function scrNinePost_(T, m, C, E, t) {
  m.nineOut = m.nineOut || {}; let did = false;
  const a = sideClub_(T, m.a), b = sideClub_(T, m.b), A = teamOf_(T, a), B = teamOf_(T, b);
  [['Front', ['F1', 'F2'], 0], ['Back', ['K1', 'K2'], 9]].forEach((nn) => {
    const [nine, ks, off] = nn; m.nineRes = m.nineRes || {};
    const again = !!m.nineOut[nine]; if (again && m.nineRes[nine]) return;   // already posted (and scored for the page)
    const gs = m.games.filter((g) => ks.indexOf(g.k) >= 0);
    if (gs.length !== 2 || !gs.every((g) => g.gid && (g.airs || 0) <= t)) return;
    if (!again) m.nineOut[nine] = Date.now(); did = true;
    const fin = gs.map((g) => '> ⚾ ' + who_(E, g.a, false) + ' **' + g.ra + '** · ' + who_(E, g.b, false) + ' **' + g.rb + '**').join('\n');
    let verdict = ''; m.nineRes = m.nineRes || {};
    try {
      const why = lc_(C.SCRAMBLE_SCORING || 'holes') !== 'nassau' ? readLines_(m) : 'nassau';
      if (!why) {
        const H = holes_(m, mpStrokes_(T, m), mpBogey_(T, m), SCR_D_(T)); let wa = 0, wb = 0, hv = 0;
        for (let h = off; h < off + 9; h++) { const w = H.win[h]; if (w > 0) wa++; else if (w < 0) wb++; else hv++; }   // same hole rules as the final score
        m.nineRes[nine] = { a: wa, b: wb, h: hv, by: 'holes' };
        verdict = wa === wb ? '🤝 **All square** on the ' + lc_(nine) + ' nine (' + wa + '–' + wb + ', ' + hv + ' halved).'
          : '⛳ **Team ' + esc_(teamName_(E, wa > wb ? A : B)) + '** takes the ' + lc_(nine) + ' nine, **' + Math.max(wa, wb) + '–' + Math.min(wa, wb) + '** in holes' + (hv ? ' (' + hv + ' halved)' : '') + '.';
      } else {
        const ba = Math.max.apply(null, gs.map((g) => g.ra)), bb = Math.max.apply(null, gs.map((g) => g.rb));
        m.nineRes[nine] = { a: ba, b: bb, h: 0, by: 'runs' };
        verdict = ba === bb ? '🤝 Even on the ' + lc_(nine) + ' nine (best ball ' + ba + '–' + bb + ').' : '⛳ **Team ' + esc_(teamName_(E, ba > bb ? A : B)) + '** takes the ' + lc_(nine) + ' nine (best ball ' + Math.max(ba, bb) + '–' + Math.min(ba, bb) + ').';
      }
    } catch (e) { }
    const left = m.games.filter((g) => !g.gid).length;
    if (again) return;   // a nine posted before its score was kept: just fill in the page
    post_('🏌️ **' + esc_(m.label) + ' · ' + nine + ' nine is in**\n' + fin + (verdict ? '\n' + verdict : '') + (left ? '\n-# ' + left + ' game' + (left === 1 ? '' : 's') + ' left in this match. The full result posts when all four are in.' : ''));
  });
  return did;
}
// 🔒 Auto-clinch: once the nines that are fully in put a team further up than the holes still to come, it advances now
// (m.prov) and the match is scored in full when its last game airs. Match play (holes) only.
function scrClinch_(T, m, C, E, t) {
  if (lc_(C.SCRAMBLE_SCORING || 'holes') === 'nassau') return false;
  const done = (nine) => m.games.filter((g) => g.nine === nine).every((g) => g.gid && (g.airs || 0) <= t);
  const fullF = done('Front'), fullB = done('Back'); if (!fullF && !fullB) return false;
  if (readLines_(m)) return false;
  const H = holes_({ games: m.games.filter((g) => done(g.nine)) }, mpStrokes_(T, m), mpBogey_(T, m), SCR_D_(T));
  let diff = 0, fixed = 0;
  for (let h = 0; h < 18; h++) { if (!(h < 9 ? fullF : fullB)) continue; fixed++; diff += H.win[h]; }
  const left = 18 - fixed; if (!left || Math.abs(diff) <= left) return false;   // all 18 in: the normal scoring handles it
  const a = sideClub_(T, m.a), b = sideClub_(T, m.b), w = diff > 0 ? a : b;
  finish_(T, m, w, null, 'clinched'); m.prov = true;
  post_('🔒 **' + esc_(m.label) + ': Team ' + esc_(teamName_(E, teamOf_(T, w))) + ' has clinched it**, ' + Math.abs(diff) + ' up with ' + left + ' holes to come. They move on now; the full score posts when the last game airs.');
  return true;
}
// Score a match once all four games have aired (or, at the deadline, with the games that were played).
function scrPostDue_(T, C, atDeadline) {
  const t = Date.now(), E = entrantMap_();
  let changed = false;
  for (const m of T.matches) {
    if (!m.openAt || m.void || m.flag || !m.games || (m.winner && !m.prov)) continue;   // m.prov: advanced early, full score still to come
    const found = m.games.filter((g) => g.gid), airing = found.some((g) => g.airs > t);
    if (!(found.length === 4 && !airing)) { try { if (scrNinePost_(T, m, C, E, t)) changed = true; } catch (e) { log_('system', 'Nine reveal error', String(e && e.stack || e)); } }
    if (!m.winner) { try { if (scrClinch_(T, m, C, E, t)) { changed = true; continue; } } catch (e) { log_('system', 'Clinch check error', String(e && e.stack || e)); } }
    if (airing) continue;
    if (found.length < 4 && !(atDeadline && m.deadline && t >= m.deadline)) continue;
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b);
    if (!found.length) {
      if (lc_(C.NO_SHOW) === 'commish') { m.flag = true; post_('⏰ **' + esc_(m.label) + '**: no games were played. The organizer will decide.'); changed = true; continue; }
      finish_(T, m, seedOf_(T, a) < seedOf_(T, b) ? a : b, null, 'no-show');
      post_(scrResultText_(T, m, E, C, '⏰ Nobody teed off before the deadline, so the higher seed moves on.')); changed = true; continue;
    }
    const n = nassau_(m); let w, how = '', mp = null, why = '';
    const early = m.winner && m.prov ? m.winner : 0;   // already advanced: score it, keep the winner, flag a disagreement
    const fin = (win, hw) => { if (early) { delete m.prov; if (win !== early) { m.clash = win; } } else finish_(T, m, win, null, hw); };
    if (lc_(C.SCRAMBLE_SCORING || 'holes') !== 'nassau') {
      why = readLines_(m);
      // SmallBall having a bad minute: try again on the next tick (for up to half an hour past the deadline).
      if (why && !/expired|no login|no box score/.test(why) && t < Math.max(m.deadline, Math.max.apply(null, found.map((g) => g.airs))) + 30 * 60000) continue;
      if (!why) mp = holes_(m, mpStrokes_(T, m), mpBogey_(T, m), SCR_D_(T));
    }
    m.nassau = n;
    if (mp) {
      m.mp = mp;
      if (mp.lead) { w = mp.lead === 'a' ? a : b; how = mp.tieBy; }
      else if (SCR_NEXT_(T) && mp.zero && mp.zero[0] !== mp.zero[1]) { w = mp.zero[0] < mp.zero[1] ? a : b; how = 'fewer blank holes'; }
      else if (n.drive[0] !== n.drive[1]) { w = n.drive[0] > n.drive[1] ? a : b; how = 'longest drive'; }
      else { w = seedOf_(T, a) < seedOf_(T, b) ? a : b; how = 'higher seed'; }
      fin(w, how); m.score = [mp.res];
    } else {
      if (n.p[0] !== n.p[1]) w = n.p[0] > n.p[1] ? a : b;
      else if (n.drive[0] !== n.drive[1]) { w = n.drive[0] > n.drive[1] ? a : b; how = 'longest drive'; }
      else { w = seedOf_(T, a) < seedOf_(T, b) ? a : b; how = 'higher seed'; }
      fin(w, how);
      m.score = w === a ? [n.p[0], n.p[1]] : [n.p[1], n.p[0]];
    }
    const notes = [];
    if (found.length < 4) notes.push('⏰ ' + (4 - found.length) + ' of the four games weren\'t played before the deadline; they count for nothing.');
    if (!mp && why) { notes.push('📋 Box scores weren\'t available (' + why + '), so this one is scored as a Nassau.'); log_('system', 'Scored as a Nassau', m.id + ': ' + why); }
    if (early) notes.push(m.clash ? '⚠️ **The full score says Team ' + esc_(teamName_(E, teamOf_(T, m.clash))) + ' won this one**, but the other team was already sent through. The organizer will sort it out.' : '⏭️ This team was sent through early; here\'s the full score.');
    post_(scrResultText_(T, m, E, C, notes.join('\n')));
    changed = true;
  }
  if (!T.strokePosted) { try { const S = strokePlay_(T, E); if (S && S.done) { T.strokePosted = Date.now(); post_(strokePostText_(S, C)); changed = true; } } catch (e) { log_('system', 'Stroke play not posted', String(e.message || e)); } }
  return changed;
}
// 🏅 Stroke play: everyone's first 18 (Round 1) is also a stroke-play round, so a Scramble crowns four things:
// the match-play champion team (the bracket), the low team (net), and low player gross and low player net.
// Scoring is golf-style from the same box scores: each hole's score to par is minus the runs on it (a 2-run
// inning is an eagle, −2). Teams take their better inning per hole, as in match play; a player is his own club's
// 18 innings (his front-nine game plus his back-nine game). Handicaps come from stars locked at sign-up: one stroke
// (= one run) per 18 holes for every STROKE_HCP_RATE stars behind the best in the field (team stars = both clubs
// added), capped at STROKE_HCP_MAX. Both live in Config so the organizer can tune them as results come in.
function strokePlay_(T, E) {
  if (!T || T.fmt !== 'scramble' || !T.matches) return null;
  // Each team's first real match is its stroke-play round (top seeds with a bye play theirs in round 2).
  const firstOf = {};
  T.matches.filter((m) => m.bracket !== 'L' && !m.void && !m.bye).sort((x, y) => x.round - y.round).forEach((m) => {
    [sideClub_(T, m.a), sideClub_(T, m.b)].forEach((tid) => { if (tid > 0 && !firstOf[tid]) firstOf[tid] = m; }); });
  const r1 = T.matches.filter((m) => Object.keys(firstOf).some((k) => firstOf[k] === m));
  const counts = (m, tid) => firstOf[tid] === m;
  // Stars on SmallBall's 100 scale: the ones locked at the draw (T.stars, 0-10 with a decimal), else the form's.
  const st = (id) => { const v = T.stars ? T.stars[String(id)] : null; if (v != null && !isNaN(v) && v !== '') return Math.round(Number(v) * 10);
    const e = Number(String((E[id] || {}).Stars || '').replace(/[^\d.]/g, '')) || 0; return e <= 10 ? Math.round(e * 10) : e; };
  const P = {}, TM = {};
  const SD = SCR_D_(T);   // ⛳ Scale D: each hole to par from its runs (no cap); before it, a hole counted at most STROKE_CAP_ runs
  const CAP = SD ? Infinity : STROKE_CAP_;   // ⛳ a hole counts at most 3 runs (an albatross), golf's "maximum score": one blowout can't run away with it
  const raw = (g, side, i) => {
    const line = side === 'a' ? g.la : g.lb, home = side === 'a' ? (g.homeA != null ? g.homeA : !g.aAway) : (g.homeB != null ? g.homeB : g.aAway), v = line[i];
    if (v == null || v === '' || String(v).toLowerCase() === 'x') return i === 8 && home ? GIMME_RUNS_ : 0;
    return Number(v) || 0; };
  // "runs" below are minus strokes to par: old scale = the runs (capped), Scale D = −holeD_
  const inn = (g, side, i) => (SD ? -holeD_(raw(g, side, i)) : Math.min(CAP, raw(g, side, i)));
  for (const m of r1) {
    if (!m.games || !(m.mp || m.nineOut)) continue;   // a whole match, or (🏌️ live) each nine as soon as it's revealed
    const shown = (nine) => !!m.mp || !!(m.nineOut && m.nineOut[nine]);
    const ta = sideClub_(T, m.a), tb = sideClub_(T, m.b), teamA = teamOf_(T, ta), teamB = teamOf_(T, tb);
    const tidOf = (club) => (teamA && teamA.clubs.indexOf(club) >= 0 ? ta : tb);
    for (const g of m.games) {
      if (!g.gid || !g.la || !g.lb || !shown(g.nine)) continue;
      [['a', g.a], ['b', g.b]].forEach(([side, id]) => {
        if (!counts(m, tidOf(id))) return;
        const p = P[id] || (P[id] = { id: Number(id), runs: 0, holes: 0, back: 0 });
        for (let i = 0; i < 9; i++) { const r = inn(g, side, i); p.runs += r; p.holes++; if (g.nine !== 'Front') p.back += r; }
      });
    }
    let H = m.mp && (!SD || m.mp.sa) ? m.mp : null; if (!H) { try { H = holes_(m, null, null, SD); } catch (e) { H = null; } } if (!H) continue;
    [['a', ta], ['b', tb]].forEach(([side, tid]) => {
      const tm = teamOf_(T, tid); if (!tm || !counts(m, tid)) return;
      const h = (SD ? H['s' + side] : H[side]) || [], t = TM[tid] = { id: Number(tid), runs: 0, holes: 0, back: 0, clubs: tm.clubs };
      h.forEach((v, i) => { if (v == null || !shown(i < 9 ? 'Front' : 'Back')) return; v = SD ? -v : Math.min(STROKE_CAP_, v); t.runs += v; t.holes++; if (i >= 9) t.back += v; });
    });
  }
  const pl = Object.keys(P).map((k) => P[k]), tl = Object.keys(TM).map((k) => TM[k]);
  if (!pl.length && !tl.length) return null;
  tl.forEach((t) => { t.st = t.clubs.reduce((s, c) => s + st(c), 0); });
  pl.forEach((p) => { p.st = st(p.id); });
  const topP = Math.max.apply(null, [0].concat(pl.map((p) => p.st))), topT = Math.max.apply(null, [0].concat(tl.map((t) => t.st)));
  const C = cfg_(), rate = (Number(C.STROKE_HCP_RATE) || 2) / 10, mx = Number(C.STROKE_HCP_MAX) || 12;
  const hcp = (gap) => Math.max(0, Math.min(mx, Math.round(gap * rate)));
  const fin = (x, top) => { x.hcp = hcp(top - x.st); x.gross = -x.runs; x.net = x.gross - x.hcp; return x; };
  const players = pl.map((p) => fin(p, topP)).map((p) => ({ id: p.id, n: (E[p.id] && ownFirst_(dn_(E[p.id]))) || (E[p.id] ? norm_(E[p.id].Club) : 'Club ' + p.id), o: 'ID ' + p.id, st: (p.st / 10).toFixed(1), hcp: p.hcp, gross: p.gross, net: p.net, holes: p.holes, back: -p.back }));
  const teams = tl.map((t) => fin(t, topT)).map((t) => ({ id: t.id, n: 'Team ' + teamName_(E, teamOf_(T, t.id)), clubs: teamClubs_(E, teamOf_(T, t.id)), st: (t.st / 10).toFixed(1), hcp: t.hcp, gross: t.gross, net: t.net, holes: t.holes, back: -t.back }));
  const done = r1.length > 0 && r1.every((m) => m.winner);
  return { round: 1, done, teams, players, max: mx, rate, sd: SD ? 1 : 0 };
}
// ⚾🌱 Leagues: tournaments that post to the same Discord channel (the weekly Slow Pitch and its Minor League) share one
// page with a Major / Minor switch. A league with a star cap under 10 is the Minor League. Major first.
function leagues_(C) {
  const hook = norm_(C.DISCORD_WEBHOOK_URL); if (!hook) return null;
  const L = slots_().map((sl) => withSlot_(sl, () => { const X = cfg_(); if (isScr_(X) || norm_(X.DISCORD_WEBHOOK_URL) !== hook || !norm_(X.SLUG)) return null;
    const hi = X.MAX_STARS === '' ? 10 : Number(X.MAX_STARS);
    return { n: norm_(X.TOURNEY_NAME), slug: slugOf_(X), minor: hi < 10, stars: starsTxt_(X), clubs: entrants_().rows.filter((r) => r.Status !== 'Withdrawn').length }; })).filter(Boolean);
  return L.length > 1 ? L.sort((a, b) => (a.minor ? 1 : 0) - (b.minor ? 1 : 0)) : null;
}
// 👀 The Scramble's projected teams before the draw (not final): the same pairing drawScramble_ will make (the last
// sign-up of an odd number sits out as the alternate; the rest high stars with low), with SmallBall's stars cached for
// 30 minutes so the page can refresh without hammering SmallBall. Ties keep sign-up order here (the draw shuffles them).
function scrStarsCached_(r) {
  const id = norm_(r.ClubID); if (!id) return null; const cache = CacheService.getScriptCache(), k = 'stars_' + id, got = cache.get(k);
  if (got !== null) return got === '' ? null : Number(got);
  let v = null; try { v = clubStarsNow_(r); } catch (e) { }
  if (v === 0 && norm_(r.Stars) === '') v = null;
  cache.put(k, v == null ? '' : String(v), 1800); return v;
}
function scrPreview_(et, C) {
  const list = et.slice().sort((a, b) => new Date(a.Joined) - new Date(b.Joined)); if (list.length < 2) return null;
  let rest = list.slice(), alt = null; if (rest.length % 2) { alt = rest[rest.length - 1]; rest = rest.slice(0, -1); }
  const st = {}; rest.forEach((r) => { st[norm_(r.ClubID)] = scrStarsCached_(r); });
  const sv = (r) => (st[norm_(r.ClubID)] == null ? -1 : st[norm_(r.ClubID)]);
  rest.sort((x, y) => sv(y) - sv(x));
  const club = (r) => ({ id: Number(r.ClubID), n: norm_(r.Club), o: dn_(r), st: st[norm_(r.ClubID)] == null ? null : Math.round(st[norm_(r.ClubID)] * 10) / 10 });
  const teams = []; for (let i = 0, j = rest.length - 1; i < j; i++, j--) { const cs = [club(rest[i]), club(rest[j])]; teams.push({ clubs: cs, st: (cs.reduce((a, c) => a + (c.st || 0), 0)).toFixed(1) }); }
  return { teams, alt: alt ? { id: Number(alt.ClubID), n: norm_(alt.Club), o: dn_(alt), st: (function () { const v = scrStarsCached_(alt); return v == null ? null : Math.round(v * 10) / 10; })() } : null, picks: lc_(C.SCRAMBLE_PARTNERS) === 'picks' };
}
// 🏅 What the Scramble page shows under "How it's scored": the scoring mode, whether box scores are connected, and every
// club's (and, once drawn, every team's) handicap strokes, worked out exactly as strokePlay_ does. Before the draw the
// form's stars stand in; at the draw SmallBall's own stars are locked (T.stars).
function scrScoring_(T, C, et) {
  const rate = Number(C.STROKE_HCP_RATE) || 2, mx = Number(C.STROKE_HCP_MAX) || 12, locked = !!(T && T.stars);
  const st = (r) => { const v = locked ? T.stars[norm_(r.ClubID)] : null; if (v != null && v !== '' && !isNaN(v)) return Math.round(Number(v) * 10);
    const e = Number(String(r.Stars || '').replace(/[^\d.]/g, '')); return norm_(r.Stars) === '' || isNaN(e) ? null : e <= 10 ? Math.round(e * 10) : Math.round(e); };
  const hcp = (gap) => Math.max(0, Math.min(mx, Math.round(gap * rate / 10)));
  const clubs = et.map((r) => ({ id: Number(r.ClubID), s: st(r) })).filter((c) => c.s != null);
  const top = Math.max.apply(null, [0].concat(clubs.map((c) => c.s)));
  const out = clubs.map((c) => ({ id: c.id, st: (c.s / 10).toFixed(1), hcp: hcp(top - c.s) }));
  let teams = null;
  if (T && T.teams) { const S = {}; clubs.forEach((c) => { S[c.id] = c.s; });
    const tl = Object.keys(T.teams).map((k) => { const tm = T.teams[k]; return { id: tm.id, s: tm.clubs.reduce((a, c) => a + (S[c] || 0), 0) }; });
    const tt = Math.max.apply(null, [0].concat(tl.map((x) => x.s)));
    teams = tl.map((x) => ({ id: x.id, st: (x.s / 10).toFixed(1), hcp: hcp(tt - x.s) })); }
  return { mode: lc_(C.SCRAMBLE_SCORING || 'holes') === 'nassau' ? 'nassau' : 'holes', box: !!sbCookie_() && !PropertiesService['getScriptProperties']().getProperty('SB_BAD'), rate, max: mx, locked, clubs: out, teams };
}
// Best first: lower score wins; ties go to the better back nine, then they share the spot.
function strokeRank_(list, key) {
  return list.slice().sort((x, y) => (x[key] - y[key]) || ((key === 'net' ? x.back - x.hcp / 2 : x.back) - (key === 'net' ? y.back - y.hcp / 2 : y.back)));
}
function strokePostText_(S, C) {
  const medal = ['🥇', '🥈', '🥉'], full = (x) => x.holes >= 18;
  const tn = strokeRank_(S.teams.filter(full), 'net').slice(0, 3), pn = strokeRank_(S.players.filter(full), 'net').slice(0, 3), pg = strokeRank_(S.players.filter(full), 'gross').slice(0, 3);
  const row = (x, i, key) => medal[i] + ' **' + esc_(x.n) + '**' + (x.o ? ' (' + esc_(x.o) + ')' : '') + ' ' + toPar_(x[key]) + (key === 'net' ? ' · gross ' + toPar_(x.gross) + ', ' + x.hcp + ' stroke' + (x.hcp === 1 ? '' : 's') : '');
  return '# 🏅 Round 1 stroke play is in\nEveryone\'s first 18, scored like golf: ' + (S.sd ? 'each hole by its runs (0 runs +1, 1–2 par, 3–5 −1, 6–9 −2, 10+ −3)' : 'each hole is minus the runs on it (🐦 1 run = −1, 🦅 2 = −2)') + '. Net = gross minus handicap strokes (from stars at sign-up).\n\n' +
    '**🏌️ Low team (net)**\n' + tn.map((x, i) => row(x, i, 'net')).join('\n') + '\n\n**🎯 Low player · net**\n' + pn.map((x, i) => row(x, i, 'net')).join('\n') +
    '\n\n**💪 Low player · gross**\n' + pg.map((x, i) => row(x, i, 'gross')).join('\n') + '\n\n⛳ The match-play bracket rolls on for the team title.' +
    (boardUrl_(C) ? '\n📋 [Full stroke-play leaderboard](<' + boardUrl_(C) + '#stroke>)' : '') + linksLine_(C);
}
const half_ = (x) => (x % 1 ? (Math.floor(x) ? Math.floor(x) : '') + '½' : String(x));
function scrResultText_(T, m, E, C, note) {
  const a = sideClub_(T, m.a), b = sideClub_(T, m.b), A = teamOf_(T, a), B = teamOf_(T, b), w = m.winner, n = m.nassau;
  const W = w === a ? A : B, L = w === a ? B : A;
  let s = '⛳ **' + esc_(m.label) + '**: Team ' + W.clubs.map((c) => tag_(E[c])).join(' & ') + ' beats Team ' + esc_(teamName_(E, L));
  const mp = m.mp;
  if (mp) {
    const cw = w === a ? mp.ca : mp.cb, cl = w === a ? mp.cb : mp.ca;
    const line = (nm, c) => '`' + (nm + '              ').slice(0, 14) + ' ' + (toPar_(c.par) + '   ').slice(0, 4) + '` OUT ' + toPar_(c.out) + ' · IN ' + toPar_(c.inn) + (c.bird + c.eagle + c.alb ? ' · ' + [c.bird && c.bird + ' birdie' + (c.bird > 1 ? 's' : ''), c.eagle && c.eagle + ' eagle' + (c.eagle > 1 ? 's' : ''), c.alb && c.alb + ' albatross' + (c.alb > 1 ? 'es' : '')].filter(Boolean).join(', ') : '') +
      (c.bog ? ' · ' + c.bog + ' bogey' + (c.bog > 1 ? 's' : '') : '');
    s += ' **' + (mp.res === 'AS' ? 'all square after 18, wins on ' + (m.how === 'to par' ? 'total score' : m.how || 'the tiebreak') : mp.res) + '** in match play.\n' + line(teamName_(E, W).slice(0, 14), cw) + '\n' + line(teamName_(E, L).slice(0, 14), cl) +
      (boardUrl_(C) ? '\n📋 [Full scorecard](<' + boardUrl_(C) + '#m=' + m.id + '>)' : '') + '\n-# Games: ' + m.games.filter((g) => g.gid).map((g) => '`' + g.gid + '`').join(' ');
  } else if (n) {
    const row = (lab, p) => '`' + (lab + '         ').slice(0, 9) + '` ' + (w === a ? p[0] + '–' + p[1] : p[1] + '–' + p[0]);
    s += ' **' + half_(m.score[0]) + '–' + half_(m.score[1]) + '** on the Nassau' + (m.how ? ' (' + m.how + ')' : '') + '.\n' +
      row('Front 9', n.f) + (n.f[0] === n.f[1] ? ' · halved' : '') + '\n' + row('Back 9', n.k) + (n.k[0] === n.k[1] ? ' · halved' : '') + '\n' + row('Overall', n.t) + (n.t[0] === n.t[1] ? ' · halved' : '') +
      '\n-# Games: ' + m.games.filter((g) => g.gid).map((g) => '`' + g.gid + '`').join(' ');
  } else s += (m.how ? ' (' + m.how + ')' : '') + '.';
  if (note) s += '\n' + note;
  const next = T.matches.find((x) => !x.winner && !x.void && (sideClub_(T, x.a) === w || sideClub_(T, x.b) === w));
  if (next && !champion_(T)) s += '\n➡️ They play next in the **' + esc_(next.label) + '**, which opens as soon as their opponents are known.';
  const cons = T.matches.find((x) => x.bracket === 'C' && !x.winner && !x.void && [x.a, x.b].some((sd) => sd && sd.from === m.id && sd.take === 'L'));
  if (cons) s += '\n🥉 Team ' + esc_(teamName_(E, L)) + ' isn\'t done: they play on in the **' + esc_(cons.label.split(' · ')[0]) + '**.';
  if (m.bracket === 'C' && !T.matches.some((x) => x.bracket === 'C' && x.round > m.round && !x.void)) s += '\n🥉 Team ' + esc_(teamName_(E, W)) + ' wins the consolation!';
  return s + linksLine_(C);
}
function scrCrown_(T, C) {
  const E = entrantMap_(), c = champion_(T), tm = teamOf_(T, c); T.done = Date.now();
  const f = T.matches.find((m) => m.id === T.final); T.runner = f ? f.loser : null;
  const R = teamOf_(T, T.runner);
  post_('# 🏆 Team ' + esc_(teamName_(E, tm)) + ' wins the ' + esc_(C.TOURNEY_NAME) + '!\n' + tm.clubs.map((x) => who_(E, x, true)).join(' & ') + ' take the trophy. ⛳🎉' +
    (R ? '\n🥈 Runner-up: Team ' + esc_(teamName_(E, R)) : '') + (function () { const cs = T.matches.filter((m) => m.bracket === 'C' && !m.void && m.winner > 0).sort((a, b) => b.round - a.round)[0]; const ct = cs && !T.matches.some((m) => m.bracket === 'C' && m.round > cs.round && !m.void) ? teamOf_(T, cs.winner) : null; return ct ? '\n🥉 Consolation: Team ' + esc_(teamName_(E, ct)) : ''; })() + strokeCrownLine_(T, E) + (norm_(C.PRIZES) ? '\n🎁 Prizes: ' + esc_(C.PRIZES) : '') + '\nThanks for playing, everybody! See you next Sunday. 🐶' + linksLine_(C));
  log_('system', 'Champion', String(c));
}
function strokeCrownLine_(T, E) {
  try { const S = strokePlay_(T, E); if (!S) return ''; const full = (x) => x.holes >= 18;
    const tn = strokeRank_(S.teams.filter(full), 'net')[0], pn = strokeRank_(S.players.filter(full), 'net')[0], pg = strokeRank_(S.players.filter(full), 'gross')[0];
    return '\n🏅 Stroke play (Round 1): low team ' + (tn ? '**' + esc_(tn.n) + '** ' + toPar_(tn.net) + ' net' : '–') + ' · low net ' + (pn ? '**' + esc_(pn.o || pn.n) + '** ' + toPar_(pn.net) : '–') + ' · low gross ' + (pg ? '**' + esc_(pg.o || pg.n) + '** ' + toPar_(pg.gross) : '–');
  } catch (e) { return ''; } }
// The bracket-drawn post for a scramble.
function scrDrawPost_(T, C) {
  const E = entrantMap_(), start = when_(C.START, C);
  const lines = T.seeds.map((s) => { const tm = teamOf_(T, s.club); return s.seed + '. Team ' + tm.clubs.map((c) => tag_(E[c])).join(' & ') + ' · ' + teamClubs_(E, tm) + (tm.how === 'picked' ? ' 🤝' : ' ⚖️'); });
  post_('# ⛳ The ' + esc_(C.TOURNEY_NAME) + ' teams are set!\n**' + T.seeds.length + ' two-man teams · single elimination · 18 holes of match play**\n\n' + lines.join('\n') + '\n-# 🤝 picked their partner · ⚖️ matched high with low by stars' +
    (T.alt ? '\n\n🪑 ' + tag_(E[T.alt]) + ' is the alternate this week (odd number of clubs): first in line if anyone drops, and first in next week.' : '') +
    '\n\n**How a match works**\n> Every club plays both clubs on the other team: four games (' + (SCR_NEXT_(T) ? 'BigLeague or exhibition, either counts' : 'BigLeague') + '). Every club tees off (starts the game) in one of its two: one team starts both front-nine games, the other both back-nine games.\n' +
    '> **18 holes of match play:** holes 1–9 are the innings of your front-nine games, 10–18 your back nine. Each hole, your team takes its **better inning** of your two clubs; ' + (SCR_D_(T) ? 'the lower score wins the hole' : 'more runs wins the hole') + '. Most holes wins (*3 & 2* = 3 up with 2 to play).\n' +
    (SCR_D_(T) ? '> ' + SCALE_D_TXT_ + '\n' : '> 🐦 birdie = 1 run · 🦅 eagle = 2 · albatross = 3+.\n') + '> Scores post once all four games have aired: no spoilers.\n' +
    '> 🏅 **Round 1 is also stroke play:** low team (net), low player net and low player gross, with handicaps from stars.\n' +
    (T.matches.some((m) => m.bracket === 'C') ? '> 🥉 **Lose your first match? You still play:** the first-round losers meet in a consolation match.\n' : '') + '\n' +
    '🔔 First tee time: ' + ts_(start) + ' (' + tsR_(start) + '). Your next match opens the moment your opponents are known.' + linksLine_(C));
}

const GOLF_HTML_ = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3CradialGradient id='g' cx='36%' cy='30%' r='72%'%3E%3Cstop offset='0' stop-color='%23ffffff'/%3E%3Cstop offset='.65' stop-color='%23edf0f2'/%3E%3Cstop offset='1' stop-color='%23aeb7be'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='32' cy='32' r='29' fill='url(%23g)' stroke='%237d8890' stroke-width='2.5'/%3E%3Ccircle cx='24' cy='20' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='34' cy='16' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='44' cy='22' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='18' cy='30' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='29' cy='28' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='40' cy='31' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='50' cy='33' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='22' cy='41' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='33' cy='39' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='44' cy='43' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='28' cy='50' r='2.6' fill='%23c3cbd1'/%3E%3Ccircle cx='39' cy='52' r='2.6' fill='%23c3cbd1'/%3E%3C/svg%3E">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;1,600&family=IBM+Plex+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{--turf:#1f5a36;--turf2:#24653d;--deep:#0c3322;--cream:#f7f2e4;--paper:#fffdf6;--ink:#1d2a22;--muted:#5e6b62;--sand:#e8d6a6;--flag:#c8102e;--gold:#c9a227;--line:#d9d0b8}
*{box-sizing:border-box}
body{margin:0;color:var(--ink);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--turf);
 background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 70px,rgba(0,0,0,.035) 70px 140px),radial-gradient(ellipse at 50% -10%,rgba(255,255,255,.12),transparent 60%);min-height:100vh}
a{color:inherit}
.wrap{max-width:1200px;margin:0 auto;padding:18px 14px 40px}
.home{display:inline-block;color:var(--sand);font:600 13px/1 system-ui,sans-serif;text-decoration:none;margin:0 0 10px;opacity:.95}.home:hover{text-decoration:underline}
header{background:linear-gradient(180deg,#0f3d29,var(--deep));color:var(--cream);border-radius:18px;padding:20px 24px;display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;justify-content:space-between;
 box-shadow:0 14px 34px rgba(0,0,0,.35),inset 0 0 0 2px rgba(201,162,39,.45),inset 0 0 0 6px var(--deep),inset 0 0 0 7px rgba(201,162,39,.25);position:relative;overflow:hidden}
header:after{content:"";position:absolute;right:-30px;bottom:-60px;width:220px;height:140px;border-radius:50%;background:radial-gradient(ellipse,rgba(232,214,166,.18),transparent 70%)}
.kick{font:700 12px/1 system-ui,sans-serif;letter-spacing:3px;color:var(--gold);text-transform:uppercase}
h1{font:800 clamp(30px,6vw,52px)/1.02 'Playfair Display',Georgia,serif;margin:6px 0 4px;letter-spacing:.3px}
.sub{color:#cfe0d2;font-size:14px}
.meta{text-align:right;color:#dfe9df;font-size:14px;position:relative;z-index:1}.meta b{color:#fff}
.btn{display:inline-block;margin-top:8px;text-decoration:none;font:700 14px system-ui,sans-serif;border-radius:999px;padding:9px 16px;background:var(--sand);color:#2b2410;border:0;cursor:pointer}
.btn.flag{background:var(--flag);color:#fff}
h2{font:700 26px/1.1 'Playfair Display',Georgia,serif;color:var(--cream);margin:28px 0 12px;display:flex;align-items:center;gap:10px;text-shadow:0 2px 0 rgba(0,0,0,.25)}
h2 small{font:600 12px system-ui,sans-serif;background:rgba(0,0,0,.25);color:var(--sand);padding:3px 10px;border-radius:999px;letter-spacing:.5px}
.card{background:var(--paper);border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,.25);border:1px solid #efe6cf}
.champ{margin:18px 0 0;padding:18px 20px;border-radius:14px;background:linear-gradient(135deg,#fff8dc,#f2e2a8);color:#3b2f08;font:700 24px/1.2 'Playfair Display',Georgia,serif;box-shadow:0 10px 26px rgba(0,0,0,.3);display:flex;gap:14px;align-items:center}
.champ .t{font-size:40px}.champ small{display:block;font:500 14px system-ui,sans-serif;color:#6b5a1a;margin-top:4px}
/* tee sheet */
.tee{padding:6px 0;background-image:repeating-linear-gradient(180deg,transparent 0 37px,#eadfc3 37px 38px)}
.tee .row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:8px 16px;min-height:38px}
.tee .n{font:700 13px 'IBM Plex Mono',monospace;color:var(--muted);width:26px}
.tee .who{font-weight:700}.tee .club{color:var(--muted)}
.cid{display:inline-block;font:700 15px 'IBM Plex Mono',monospace;background:var(--sand);color:#3a2d06;border-radius:7px;padding:4px 9px;min-height:22px;line-height:22px;text-decoration:none;letter-spacing:.5px;border:1px solid #d9c27a}
.clr{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0}
.cid:hover{filter:brightness(.95)}
.pr{font-size:12px;background:#e6f1e8;color:#1f5a36;border-radius:999px;padding:2px 8px}
.note{color:var(--muted);font-size:13px;padding:10px 16px 14px}
/* bracket */
.rounds{display:flex;gap:18px;overflow-x:auto;padding:4px 2px 12px;align-items:stretch}
.nv{display:inline-block;min-width:26px;padding:2px 6px;border-radius:6px;background:#efe7d2;font:800 17px 'IBM Plex Mono',monospace}.nv.up{background:var(--turf,#1f5a36);color:#fff}
.gs{display:inline-block;padding:0 6px;border-radius:5px;background:var(--deep);color:var(--cream);font:700 12px 'IBM Plex Mono',monospace}
.sc .foot .bd{display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border-radius:999px;background:#f3ecd8;border:1px solid #e4d8b6;font:700 11.5px system-ui,sans-serif;color:var(--deep)}
.pastl{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}.pastc{display:block;text-decoration:none;background:var(--paper,#fffdf6);border:1px solid #ece2c8;border-top:4px solid #c9a227;border-radius:12px;padding:12px 14px;color:var(--deep)}.pastc b{display:block;font:800 17px Georgia,serif}.pastc span{display:block;margin-top:3px;font:700 13.5px system-ui,sans-serif;color:var(--muted)}.pastc i{display:block;margin-top:6px;font:700 12.5px system-ui,sans-serif;font-style:normal;color:#2a6fdb}
.sbt{display:inline-flex;gap:4px;padding:4px;margin:0 0 12px;border-radius:999px;background:rgba(0,0,0,.25)}.sbt button{border:0;border-radius:999px;padding:7px 14px;font:800 13px system-ui,sans-serif;background:transparent;color:var(--cream);cursor:pointer}.sbt button.on{background:var(--cream);color:var(--deep)}
.sc.sbm .gl{padding:6px 10px 10px;display:flex;flex-direction:column;gap:10px}.sc.sbm .gb{border-top:1px solid var(--line);padding-top:8px}.sc.sbm .gb:first-child{border-top:0;padding-top:2px}
.sc.sbm .ls{overflow-x:auto;margin-top:6px}.sc.sbm .ls table{width:100%;border-collapse:collapse;font:600 12.5px 'IBM Plex Mono',ui-monospace,monospace}.sc.sbm .ls th{background:var(--deep);color:var(--cream);font-weight:700;padding:3px 0;text-align:center;min-width:20px}.sc.sbm .ls td{text-align:center;padding:4px 0;border-bottom:1px solid #efe7d2;color:var(--muted)}.sc.sbm .ls td.rn{color:var(--ink);font-weight:800}.sc.sbm .ls td.nm{text-align:left;font:700 12px system-ui,sans-serif;color:var(--ink);padding-left:4px;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sc.sbm .ls .r{font-weight:800;color:var(--ink);background:#f3ecd8}.sc.sbm .ls tr.w td.nm{color:var(--deep)}.sc.sbm .gg{display:grid;grid-template-columns:44px 1fr auto 1fr;gap:6px;align-items:center;font:600 13px system-ui,sans-serif}.sc.sbm .gg .gn{color:var(--muted);font-size:11.5px;font-weight:800;text-transform:uppercase}.sc.sbm .gg span:last-child{text-align:right}.sc.sbm .gw{font-weight:800;color:var(--deep)}
.nines{display:flex;flex-direction:column;gap:6px;padding:8px 10px 10px;border-top:1px solid var(--line)}.nn{font:600 13px system-ui,sans-serif;color:var(--muted)}.nn.on{font:800 14.5px system-ui,sans-serif;color:var(--deep)}
@media(max-width:640px){.rounds{flex-direction:column;overflow:visible;gap:22px}.rounds .col{min-width:0!important;width:100%}.rounds .col .list{justify-content:flex-start}.sc td{font-size:14px}.sc .hd{flex-wrap:wrap;gap:4px}}
.col{min-width:300px;flex:1;display:flex;flex-direction:column}
.col h3{font:600 italic 18px 'Playfair Display',Georgia,serif;color:var(--cream);margin:0 0 10px;text-align:center}
.col .list{display:flex;flex-direction:column;justify-content:space-around;flex:1;gap:16px}
.sc{background:var(--paper);border-radius:10px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.25);border:1px solid #ece2c8}
.sc.live{box-shadow:0 0 0 3px rgba(200,16,46,.55),0 6px 18px rgba(0,0,0,.25)}
.sc .hd{display:flex;justify-content:space-between;align-items:center;background:var(--deep);color:var(--cream);font:600 12px system-ui,sans-serif;padding:7px 10px;letter-spacing:.3px}
.sc .hd .st{color:var(--sand)}.sc.live .hd .st{color:#ffb3bf}
table{width:100%;border-collapse:collapse;font-size:14px}
th{font:700 10px system-ui,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--muted);text-align:center;padding:5px 4px;border-bottom:1px solid var(--line);background:#f8f3e3}
th:first-child{text-align:left;padding-left:10px}
td{padding:7px 4px;border-bottom:1px solid #efe7d2;text-align:center;font:700 15px 'IBM Plex Mono',monospace;color:#2c3a30}
td.tm{text-align:left;padding-left:10px;font:600 14px system-ui,sans-serif;color:var(--ink);line-height:1.25}
td.tm .cl{display:block;font:500 12px system-ui,sans-serif;color:var(--muted);margin-top:2px}
td.tm .cl a{margin-right:4px}
tr.w td{background:#eef6ef}tr.w td.tm{font-weight:800}tr.w td.pt{color:var(--flag)}
tr:last-child td{border-bottom:0}
td.pt{font-size:17px}
.seed{display:inline-block;min-width:20px;text-align:center;font:700 11px 'IBM Plex Mono',monospace;color:#fff;background:var(--turf);border-radius:4px;padding:1px 4px;margin-right:5px}
.tbd{color:#9aa39c;font-style:italic;font-weight:500}
.games{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;border-top:1px dashed var(--line);background:#fbf8ee}
.g{font:600 11px system-ui,sans-serif;border-radius:999px;padding:3px 8px;background:#efe9d6;color:#5b5236;white-space:nowrap}
.g.f{background:#ffe8ec;color:#8a0f22}.g.d{background:#e2f0e5;color:#1f5a36}
.g a{text-decoration:none}
.games .gr{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;flex-wrap:wrap}
.games .gr .g{white-space:normal}
.pb{display:inline-block;font:800 14px system-ui,sans-serif;background:var(--turf,#1f5a36);color:#fff!important;border-radius:10px;padding:9px 14px;min-height:20px;text-decoration:none;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.pb:hover{filter:brightness(1.12)}
.pb.w{background:#8a0f22}
.foot{font:500 12px system-ui,sans-serif;color:var(--muted);padding:6px 10px 9px}
.foot b{color:var(--ink)}
/* rules */
details.rules{margin-top:14px}
details.rules summary{cursor:pointer;list-style:none;color:var(--cream);font:700 18px 'Playfair Display',Georgia,serif}
details.rules summary::-webkit-details-marker{display:none}
.rulebox{padding:16px 18px;margin-top:10px}
.rulebox h4{margin:12px 0 4px;font:700 15px 'Playfair Display',Georgia,serif;color:var(--deep)}
.rulebox p,.rulebox li{margin:4px 0;color:#2f3b33}
.nas{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}
.nas div{background:#f3ecd7;border-radius:10px;padding:10px;text-align:center}
.nas b{display:block;font:800 18px 'Playfair Display',Georgia,serif;color:var(--deep)}
.nas span{font-size:12px;color:var(--muted)}
.pair{font:600 13px 'IBM Plex Mono',monospace;background:#f3ecd7;border-radius:8px;padding:8px 10px;margin:6px 0}
.tsteps{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}
.tsteps button{border:0;cursor:pointer;font:700 12px system-ui,sans-serif;border-radius:999px;padding:6px 10px;background:#efe9d6;color:#5b5236}
.tsteps button.on{background:var(--deep);color:var(--cream)}
.tk{font:700 11px system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase;color:var(--gold)}
.rulebox h4.tt{margin:2px 0 8px;font-size:20px}
.tnav{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;padding-top:12px;border-top:1px dashed var(--line)}
.tnav .btn{margin:0}.tnav .btn[disabled]{opacity:.35;cursor:default}
.callout{background:#eef6ef;border-left:4px solid var(--turf);border-radius:8px;padding:10px 12px;margin:10px 0;color:#1d2a22}
.tlist{margin:6px 0;padding-left:20px}.tlist li{margin:6px 0}
.wrapx{overflow-x:auto;margin:8px 0}
table.ex{min-width:330px}
.ex td{font:700 13px 'IBM Plex Mono',monospace;padding:5px 2px;border-bottom:1px solid #efe7d2}
.ex td.nm{text-align:left;font:600 12px system-ui,sans-serif;white-space:nowrap;padding:5px 6px;color:var(--ink)}
.ex td.ih{color:var(--muted);font-size:11px}
.ex tr.best td{background:#f3ecd7;font-weight:800;color:var(--deep)}
.ex tr.gap td{border:0;padding:3px}
.ex td.hi{box-shadow:inset 2px 0 0 var(--gold),inset -2px 0 0 var(--gold)}
.ex .wa,.ex .wb{display:inline-block;min-width:20px;border-radius:5px;color:#fff;font-size:12px;padding:1px 4px}
.ex .wa{background:var(--turf)}.ex .wb{background:var(--flag)}.ex .hv{color:var(--muted)}
.empty{color:var(--cream);opacity:.9;padding:12px 0}
.upd{color:#cfe0d2;font-size:12px;text-align:center;margin-top:20px}
.sc.tap{cursor:pointer}.sc.tap:hover{transform:translateY(-1px);box-shadow:0 10px 24px rgba(0,0,0,.3)}
.mu{font:600 11px system-ui,sans-serif;color:var(--sand);text-decoration:none;margin-left:8px;opacity:.9}
.ov{position:fixed;inset:0;background:rgba(6,24,15,.78);z-index:20;overflow:auto;padding:18px 10px;display:flex;flex-direction:column;align-items:center}
.ov .bar{display:flex;gap:10px;margin:0 0 12px;flex-wrap:wrap;justify-content:center}
.mc{width:min(900px,100%);background:var(--paper);border-radius:18px;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,.4)}
.mc .top{background:linear-gradient(180deg,#0f3d29,var(--deep));color:var(--cream);padding:14px 20px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.mc .top .k{font:700 11px system-ui,sans-serif;letter-spacing:2.5px;color:var(--gold);text-transform:uppercase}
.mc .top h3{margin:4px 0 0;font:800 24px 'Playfair Display',Georgia,serif}
.mc .top .t{text-align:right;font-size:13px;color:#dfe9df}.mc .top .t b{display:block;color:#fff;font-size:16px}
.mc .vs{display:grid;grid-template-columns:1fr 70px 1fr;align-items:center;padding:16px 20px 4px;gap:8px}
.mc .team h4{margin:0 0 6px;font:800 22px/1.15 'Playfair Display',Georgia,serif;color:var(--deep)}.mc .team.r{text-align:right}
.mc .club{margin-top:4px;font-size:14px}.mc .club b{font:700 12px 'IBM Plex Mono',monospace;color:var(--muted)}
.mc .mid{text-align:center;font:italic 700 28px 'Playfair Display',Georgia,serif;color:var(--gold)}
.mc .course{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:12px 20px 16px}
.mc .nine{border-radius:14px;padding:12px 14px;background:linear-gradient(180deg,#2c7a46,#23663a);color:#fff;position:relative;overflow:hidden}
.mc .nine:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(100deg,rgba(255,255,255,.06) 0 26px,transparent 26px 52px)}
.mc .nine h5{position:relative;margin:0 0 8px;font:700 italic 18px 'Playfair Display',Georgia,serif;color:var(--sand)}
.mc .pair{position:relative;display:grid;grid-template-columns:1fr 34px 1fr;align-items:center;background:rgba(0,0,0,.2);border-radius:14px;padding:8px 12px;margin:7px 0;font:700 14px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.2}
.mc .pair .b{text-align:right}.mc .pair small{display:block;font:600 11px 'IBM Plex Mono',monospace;color:#cfe6d4}
.mc .pair .fl{text-align:center;font-size:18px}
.mc .teeb{margin:10px 0 4px;padding:8px 12px;border-radius:10px;background:var(--flag);color:#fff;font:600 14px system-ui,sans-serif;text-align:center}.mc .teeb b{font-weight:800}
.mc .tee{display:inline-block;background:var(--flag);color:#fff;font:700 9px system-ui,sans-serif;letter-spacing:.5px;border-radius:999px;padding:2px 6px;margin:2px 0 0;vertical-align:1px}
.mc .gs{display:block;font:600 10px system-ui,sans-serif;color:#ffe6a6;margin-top:3px}
.mc .score{display:grid;grid-template-columns:repeat(4,1fr);border-top:2px dashed #e2d7ba;margin:0 20px;padding:12px 0 14px;text-align:center}
.mc .score div{font:700 11px system-ui,sans-serif;letter-spacing:1px;color:var(--muted);text-transform:uppercase}
.mc .score b{display:block;font:700 24px 'IBM Plex Mono',monospace;color:var(--ink);letter-spacing:0;margin-top:2px}
.mc .score .p b{color:var(--flag)}
.mc .foot{background:#f3ecd7;color:var(--muted);font-size:12px;padding:9px 20px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
.ov img.shot{max-width:min(900px,100%);border-radius:12px;margin-top:12px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.ov .hint{color:var(--cream);font-size:13px;margin-top:8px;text-align:center}
@media(max-width:640px){.mc .course{grid-template-columns:1fr}.mc .vs{grid-template-columns:1fr;text-align:center}.mc .team.r{text-align:center}.mc .score b{font-size:19px}}
.c18{width:100%;border-collapse:collapse;font:600 13px 'IBM Plex Mono',monospace;margin:4px 0}
.c18 th{font:700 10px system-ui,sans-serif;color:var(--muted);background:#f3ecd7;padding:5px 2px;text-align:center;border:1px solid #e6dcc0;letter-spacing:.5px}
.c18 td{padding:4px 2px;text-align:center;border:1px solid #efe7d2;color:#2c3a30;font:700 13px 'IBM Plex Mono',monospace}
.c18 td.nm{text-align:left;padding-left:8px;font:700 12px system-ui,sans-serif;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis}
.c18 td.sum{background:#f8f3e3;color:var(--deep)}
.c18 .r{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%}
.c18 .b1{box-shadow:0 0 0 1.5px var(--flag)}
.c18 .b2{box-shadow:0 0 0 1.5px var(--flag),0 0 0 3px #fff,0 0 0 4.5px var(--flag)}
.c18 .b3{background:var(--flag);color:#fff}
.c18 .par{color:#a7ae9f}
.c18 .bog{color:#c0392b;font-weight:700}
.c18 .o1{border-radius:3px;box-shadow:0 0 0 1.5px #3b5a9a;color:#3b5a9a}
.c18 .o2{border-radius:3px;box-shadow:0 0 0 1.5px #3b5a9a,0 0 0 3px #fff,0 0 0 4.5px #3b5a9a;color:#3b5a9a}
.c18 .o3{border-radius:3px;background:#3b5a9a;color:#fff}
.c18 tr.ms td{font:700 9px system-ui,sans-serif;color:var(--muted);background:#fbf8ee;padding:3px 1px}
.c18 tr.ms td.ua{color:#1f5a36}.c18 tr.ms td.ub{color:#8a5a00}
.c18 td.cl{background:#fff3c4}
.res18{text-align:center;font:700 italic 20px 'Playfair Display',Georgia,serif;color:var(--deep);padding:6px 0 2px}
.legend{font:500 11px system-ui,sans-serif;color:var(--muted);text-align:center;padding:2px 0 8px}
.wrap18{overflow-x:auto;padding:4px 20px 8px}
@media(max-width:640px){header{padding:16px}.meta{text-align:left}.col{min-width:84vw}.nas{grid-template-columns:1fr}}
/*KIT_CSS*/
/* ── Golf theme for the SBTC page kit ── */
:root{--k-panel:#fffdf6;--k-field:#f5efdc;--k-edge:#e0d4b2;--k-line:#e6dcc0;--k-ink:#1d2a22;--k-muted:#5e6b62;--k-accent:#8a6a0c;--k-go:#c8102e;--k-ok:#1f7a45;--k-link:#1f5a36;--k-code:#3b2f08;
  --k-bar:rgba(12,51,34,.92);--k-barink:#fff;--k-barmuted:#cfe0d2;--k-chip:rgba(255,255,255,.1);--k-chipink:#f7f2e4;--k-chipedge:rgba(201,162,39,.5)}
body{padding-bottom:84px}
#app.wrap{padding-top:0}
.k-bar{margin:0 -14px 10px}
header{display:block}.meta{display:none}
.sc.me{outline:3px solid var(--k-ok);outline-offset:3px}
.games span{white-space:normal!important;max-width:100%;overflow-wrap:anywhere}
.scg{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}.scc{padding:14px 16px}.scc h3{margin:0 0 8px;font:800 17px/1.2 system-ui,sans-serif;color:#0c3322}.scc p{margin:6px 0}
.scn{background:#fff4d6;border:1px solid #e8d6a6;border-radius:10px;padding:8px 10px;font-size:14px}
.hct{width:100%;border-collapse:collapse;margin-top:8px;font-size:14px}.hct th{text-align:left;font:800 11px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#5e6b62;border-bottom:1px solid #e0d4b2;padding:5px 6px}
.hct td{padding:6px;border-bottom:1px solid #efe6cf}.hct td i{color:#5e6b62;font-style:normal;font-size:12.5px}.hct th:nth-child(n+2),.hct td:nth-child(n+2){text-align:right;white-space:nowrap}.hct tr.mi td{background:#e7f4ea;font-weight:700}
.nf{background:#fff4d6;border:2px dashed #c9a227;color:#3b2f08;border-radius:12px;padding:10px 14px;margin:0 0 12px;font-size:15px}
.pg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.pt{padding:0 0 6px;overflow:hidden;opacity:.97;background-image:repeating-linear-gradient(135deg,rgba(201,162,39,.06) 0 8px,transparent 8px 16px)}
.ph{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:9px 14px;background:#0c3322;color:#f7f2e4;font:800 14px system-ui,sans-serif}.ph b{font:700 12.5px system-ui,sans-serif;color:#e8d6a6}
.pc{display:flex;justify-content:space-between;gap:8px;padding:8px 14px;border-top:1px solid #efe6cf;font-size:15px}.pc:first-of-type{border-top:0}.pc i{font-style:normal;color:#5e6b62;font-size:13px}.pc b{font:700 14px system-ui,sans-serif;color:#1f5a36;white-space:nowrap}.pc.mi{background:#e7f4ea;font-weight:700}
.pa{color:#f7f2e4;font-size:14.5px;margin:10px 2px}
.ex{margin-top:14px;padding-bottom:8px}.em{display:grid;grid-template-columns:1fr;gap:2px;margin:0 14px 10px;padding:9px 12px;border:1px dashed #d9d0b8;border-radius:10px;font:600 15px system-ui,sans-serif}.em i{font-style:normal;color:#5e6b62;font-weight:500;font-size:13px}
.em .el{font:800 11px system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#8a6a0c}.em .vs{font:700 12px system-ui,sans-serif;color:#5e6b62}.em.fin{background:#f5efdc}
.scc .hct td,.scc .hct th{font-family:system-ui,-apple-system,sans-serif!important;text-align:left;letter-spacing:0;background:none}.scc .hct th{letter-spacing:.08em}.scc .hct td:nth-child(n+2),.scc .hct th:nth-child(n+2){text-align:right;font-variant-numeric:tabular-nums}.scc .hct tr.mi td{background:#e7f4ea}

@media(max-width:700px){.k-bar b{display:none}}
</style></head><body><div class="wrap" id="app"></div>
<script>
var D=__DATA__;
//KIT_JS
function gClubs(){if(!D.matches)return D.entrants||[];var L=[];(D.seeds||[]).forEach(function(x){(x.clubs||[]).forEach(function(c){L.push({id:c.id,n:c.n,o:c.o})})});return L}
function myTeam(){if(!ME||!D.matches)return null;return (D.seeds||[]).filter(function(x){return (x.clubs||[]).some(function(c){return c.id===ME})})[0]||null}
function tHas(m,T){return !!T&&((m.a&&m.a.id===T.id)||(m.z&&m.z.id===T.id))}
function gMine(){
  if(!ME)return '';
  if(!D.matches){var e=(D.entrants||[]).filter(function(c){return c.id===ME})[0];
    if(!e)return '<div class="mine"><b>That club isn’t signed up.</b> Use <code>/signup</code> in Discord. '+changeLink()+'</div>';
    return '<div class="mine"><div class="mh">'+esc(e.n)+changeLink()+'</div><p>✅ <b>You’re on the tee sheet.</b> Your partner is drawn when sign-ups close'+(D.signupClose?' ('+t(D.signupClose)+')':'')+(D.partners==='picks'?'.':', matched by stars: highest with lowest.')+' First tee time: '+(D.start?t(D.start):'right after the draw')+'.</p>'+(function(){var P=D.proj,tm=P&&(P.teams||[]).filter(function(x){return x.clubs.some(function(c){return c.id===ME})})[0],pal=tm&&tm.clubs.filter(function(c){return c.id!==ME})[0];return pal?'<p>👀 <b>Projected partner right now:</b> '+esc(pal.n)+(pal.o?' ('+esc(pal.o)+')':'')+' · <i>not final</i>, it can change until the draw.</p>':P&&P.alt&&P.alt.id===ME?'<p>🪑 Right now you’re the <b>alternate</b>: one more sign-up and you’re in.</p>':''})()+'</div>'}
  var T=myTeam(),me=gClubs().filter(function(c){return c.id===ME})[0];
  if(!T||!me)return '<div class="mine"><b>That club isn’t in this week’s draw.</b> '+changeLink()+'</div>';
  var pal=(T.clubs||[]).filter(function(c){return c.id!==ME})[0];
  var h='<div class="mine"><div class="mh">'+esc(me.n)+changeLink()+'</div><p class="mlab">Team '+esc(T.s)+(pal?' · your partner: <b>'+esc(pal.n)+'</b>'+(pal.o?' ('+esc(pal.o)+')':''):'')+'</p>';
  if(D.champ&&D.champ.id===T.id)return h+'<p>🏆 <b>Champions!</b> You and your partner won the '+esc(D.name)+'.</p></div>';
  var M=(D.matches||[]).filter(function(m){return tHas(m,T)&&!m.v&&!m.bye}),now=M.filter(function(m){return !m.w&&m.open})[0];
  if(now){var opp=now.a.id===T.id?now.z:now.a,G=(now.games||[]).filter(function(g){return g.an===me.n||g.bn===me.n}),need=null;
    h+='<p class="mlab">'+esc(rnd(now)||'Your match')+' · vs <b>'+esc(opp.n)+'</b></p>';
    if(G.length){
      h+='<div class="legs one">'+G.map(function(g){var oN=g.an===me.n?g.bn:g.an,oc=(opp.clubs||[]).filter(function(c){return c.n===oN})[0],tee=!!(g.teen&&me.o&&g.teen===me.o);
        if(!g.g&&tee&&oc&&!need)need=oc;
        return '<div><span>'+esc(g.nine)+' nine · vs '+esc(oN)+'</span>'+(g.aired?'✅ Final':g.g?'📡 Played · score posts once it airs · <a href="https://play.smallball.com/training?watch='+esc(g.g)+'" target="_blank">📺 Watch</a>':'⏳ Not played yet · '+(tee?'<b>you tee off</b>':esc(g.teen||'they')+' tees off'))+'</div>'}).join('')+'</div>';
      h+=need?'<p class="do">👉 <b>Your move:</b> tee off against '+esc(need.n)+'.</p>'+playBtn(me,need,'Tee off vs '+need.n):'<p class="do">'+(G.every(function(g){return g.g})?'✅ <b>Your games are in.</b> Scores post as they air.':'⏳ <b>Waiting on your opponent</b> to tee off. Give them a nudge in Discord.')+'</p>';
    } else h+='<p class="do">👉 <b>Your match is on.</b> Each club plays one game per nine. Your Discord tag says who tees off.</p>';
    return h+(now.dl?'<p class="k-sub">Play by '+t(now.dl)+' · '+cnt(now.dl)+' left.</p>':'')+'</div>'}
  var pend=M.filter(function(m){return !m.w&&!m.open})[0];
  if(pend)return h+'<p>⏳ <b>Next: '+esc(rnd(pend))+'.</b> '+(pend.b==='C'?'You lost your first match, but your night isn’t over: the consolation opens as soon as the other first-round match is done.':'It opens as soon as your opponent is known.')+' You get tagged in Discord.</p></div>';
  var lost=M.filter(function(m){return m.w&&m.w!==T.id})[0];
  if(lost)return h+'<p>⛳ <b>Your run is over</b> ('+esc(rnd(lost))+'). '+(D.done?'Thanks for playing!':'Stick around: scores post in Discord as they air.')+'</p></div>';
  return h+'<p>⏳ <b>Waiting for your next match.</b> You get tagged in Discord when it opens.</p></div>'}
function projSec(){
  var P=D.proj;if(!P||!P.teams||!P.teams.length)return '';
  var mineT=function(tm){return tm.clubs.some(function(c){return c.id===ME})};
  var cl=function(c){return '<div class="pc'+(c.id===ME?' mi':'')+'"><span title="'+esc(c.n||'')+'">'+esc(onm(c))+(c.id>0?' <i>ID '+esc(c.id)+'</i>':'')+'</span><b>'+(c.st!=null?c.st+'★':'?')+'</b></div>'};
  var team=function(tm,i){return '<div class="card pt'+(mineT(tm)?' k-me':'')+'"><div class="ph"><span>Team '+(i+1)+'</span><b>'+tm.st+'★ together</b></div>'+tm.clubs.map(cl).join('')+'</div>'};
  var h='<h2 id="proj">👀 Projected teams <small>not final</small></h2><div class="nf">🚧 <b>Preview only: not final.</b> If sign-ups closed right now, these are the teams you’d get. The real teams are drawn at '+(D.signupClose?'<b>'+t(D.signupClose)+'</b>':'sign-up close')+' with SmallBall’s stars at that moment, so a new sign-up or a star change can reshuffle everything.</div>';
  h+='<div class="pg">'+P.teams.map(team).join('')+(P.alt?'<div class="card pt"><div class="ph"><span>Team '+(P.teams.length+1)+'</span><b>?</b></div>'+cl({id:P.alt.id,n:P.alt.n,o:P.alt.o,st:P.alt.st})+'<div class="pc"><span>🧩 <i>One more club, added at close</i></span><b>?</b></div></div>':'')+'</div>';
  if(P.alt){
    h+='<p class="pa">🧩 <b>Odd number right now.</b> We’ll add one more club at the end of sign-ups to even out the teams as best we can, so '+esc(P.alt.n)+(P.alt.o?' ('+esc(P.alt.o)+')':'')+' gets to play. (One more sign-up does the same thing.)</p>';}
  var T=P.teams;
  if(T.length>=2){
    var nm=function(i){return T[i]?'Team '+(i+1)+' <i>'+T[i].clubs.map(function(c){return esc(c.o||c.n)}).join(' &amp; ')+'</i>':'Bye'};
    var size=1;while(size<T.length)size*=2;
    var order=[[0,3],[1,2],[4,7],[5,6]],ms=[];
    if(T.length===2)ms=[[0,1]];else if(T.length<=4)ms=[[0,3],[1,2]];else ms=[[0,7],[3,4],[1,6],[2,5]];
    h+='<div class="card ex"><div class="ph"><span>Example draw</span><b>not the real seeding</b></div><p class="k-sub" style="margin:6px 14px 8px">Seeds are drawn at random when sign-ups close, so who meets whom will change. This just shows the shape.</p>'+
      ms.map(function(p,i){return '<div class="em"><span class="el">'+(T.length<=2?'Final':T.length<=4?'Semifinal '+(i+1):'Quarterfinal '+(i+1))+'</span><div>'+nm(p[0])+'</div><div class="vs">vs</div><div>'+nm(p[1])+'</div></div>'}).join('')+
      (T.length>2?'<div class="em fin"><span class="el">Final</span><div>Winners meet for the title</div></div>':'')+
      (T.length>2&&D.consol!==false?'<div class="em fin"><span class="el">🥉 Consolation</span><div>'+(T.length<=4?'The two semifinal losers play on':'The '+(T.length<=4?2:T.length<=8?4:8)+' first-round losers play on in their own bracket')+'</div><div class="vs">Played while the final is on</div></div>':'')+'</div>';
  }
  return h;
}
function scoringSec(){
  var S=D.scoring;if(!S)return '';
  var nm={};(D.entrants||[]).forEach(function(e){nm[e.id]=e});gClubs().forEach(function(c){nm[c.id]=nm[c.id]||c});
  var tn={};(D.seeds||[]).forEach(function(x){tn[x.id]=x});
  var nas=S.mode==='nassau'||!S.box;
  var h='<h2 id="scoring">🏅 How it’s scored <small>'+(D.done?'final':D.matches?'tonight':'this week')+'</small></h2><div class="scg">';
  h+='<div class="card scc"><h3>🏆 Match play · the bracket</h3>'+(D.scale==='D'?'<p><b>Win holes, not ballgames.</b> Every inning is a hole. Your team keeps its better inning of your two clubs and scores it like golf; the lower score wins the hole.</p><ul class="tlist"><li><b>Scoring:</b> 0 runs = bogey (+1) · 1–2 = par · 3–5 = birdie (−1) · 6–9 = eagle (−2) · 10+ = albatross (−3).</li><li>Same rules in every matchup: no strokes, no star-gap rule.</li><li>Most holes wins the match: <i>3 &amp; 2</i>, <i>1 UP</i>.</li><li><b>Single elimination:</b> win and you move on, lose and you’re out.</li><li>All square after 18: the lower total score, then <b>fewer blank (0-run) holes</b>, then the higher seed.</li></ul>':'<p><b>Win holes, not ballgames.</b> Every inning is a hole. Your team keeps its better inning of your two clubs; more runs than the other team’s better inning wins the hole.</p><ul class="tlist"><li>Most holes wins the match: <i>3 &amp; 2</i>, <i>1 UP</i>.</li><li><b>🟥 Bogey rule (new next week):</b> when one team has 3★ or more on the other (both clubs added), the higher-star team’s blank (0-run) innings are <b>bogeys</b>. The other team’s blank beats a bogey, so the bigger team has to score to win or halve a hole. Any runs still beat a blank. Closer matches play straight up.</li><li>All square after 18: more total runs, then <b>fewer blank (0-run) holes</b> (new next week; tonight the biggest single game), then the higher seed.</li></ul>')+
    (nas?'<p class="scn">⚠️ '+(S.mode==='nassau'?'This week is scored as a <b>Nassau</b>':'Box scores aren’t connected right now, so matches fall back to a <b>Nassau</b>')+': front 9, back 9 and overall runs, a point each; 2 points wins.</p>':'')+'</div>';
  h+='<div class="card scc"><h3>🏅 Stroke play · Round 1</h3><p>'+(D.scale==='D'?'Every team’s <b>first match</b> (a team with a bye plays its first in round 2) is also a <b>stroke-play round</b> for teams and for each club, golf style: ':'Your first 18 also counts as a <b>stroke-play round</b>, golf style: ')+(D.scale==='D'?'every hole is scored like match play (0 runs bogey, 1–2 par, 3–5 birdie, 6–9 eagle, 10+ albatross)':'every run is −1 to par')+', so lower is better.</p><ul class="tlist"><li><b>Low team (net):</b> your team’s better inning on each hole.</li><li><b>Low player (gross):</b> your own club’s 18 innings, front game + back game.</li><li><b>Low player (net):</b> the same, after handicap strokes.</li>'+(D.scale==='D'?'':'<li><b>Max 3 a hole:</b> a hole counts at most 3 runs (an albatross), so one blowout can’t run away with it.</li>')+'<li>Ties: the better back nine wins.</li></ul></div>';
  var cl=(S.clubs||[]).slice().sort(function(a,b){return b.st-a.st||a.hcp-b.hcp});
  var tbl=function(rows,head){return '<table class="hct"><tr><th>'+head+'</th><th>★</th><th>Strokes</th></tr>'+rows.join('')+'</table>'};
  h+='<div class="card scc"><h3>🎚️ Handicaps (net)</h3><p>Net = gross − strokes'+(D.scale==='D'?' (stroke play only; match play has no strokes): <b>'+S.rate+' strokes</b> per star':'. <b>1 stroke = 1 run</b>: '+S.rate+' per star')+' behind the best '+(S.teams?'club (teams: both clubs’ stars added)':'club')+', up to '+S.max+'. '+(S.locked?'Locked at the draw from SmallBall stars.':'Shown from sign-up stars for now; locked from SmallBall’s own stars at the draw.')+'</p>'+
    (S.teams&&S.teams.length?tbl(S.teams.slice().sort(function(a,b){return b.st-a.st}).map(function(x){var t=tn[x.id];return '<tr'+(t&&t.clubs&&t.clubs.some(function(c){return c.id===ME})?' class="mi"':'')+'><td>'+esc(t?t.n:'Team')+'</td><td>'+x.st+'</td><td><b>'+(x.hcp?'−'+x.hcp:'0')+'</b></td></tr>'}),'Team'):'')+
    (cl.length?tbl(cl.map(function(c){var e=nm[c.id]||{};return '<tr'+(c.id===ME?' class="mi"':'')+'><td>'+esc(onm(e)||('Club '+c.id))+' <i>ID '+esc(c.id)+'</i>'+'</td><td>'+c.st+'</td><td><b>'+(c.hcp?'−'+c.hcp:'0')+'</b></td></tr>'}),'Player'):'<p class="scn">No star ratings yet.</p>')+'</div>';
  return h+'</div>';
}
function gNow(){
  if(!D.matches){var cl=D.signupClose,open=!cl||cl>Date.now();
    return '<section class="now su" id="now">'+nowHead(open?'Sign-ups are open'+(cl?' <em>closes in '+cnt(cl)+'</em>':''):'Sign-ups are closed · teams are being drawn')+'<div class="nt">How to play this week</div>'+steps([
      '<b>Sign up in Discord.</b> Type <code>/signup</code> in '+chatLink('the Scramble channel')+', or tap <b>🏆 Sign me up</b> on the post. Just your club: no partner needed.'+(D.form?'<div class="k-sub">No Discord handy? <a href="'+esc(D.form)+'" target="_blank">Use the sign-up form</a>.</div>':''),
      '<b>Teams are drawn</b> when sign-ups close'+(cl?', <b>'+t(cl)+'</b>':'')+'. '+(D.partners==='picks'?'Partners who named each other team up; everyone else is matched by stars.':'Every club is paired by stars: <b>highest with lowest</b>, 2nd with 2nd-lowest, and so on.'),
      '<b>Tee off</b>'+(D.start?' <b>'+t(D.start)+'</b>':'')+'. Your match is <b>four games</b>: each club plays one opponent on the front nine and the other on the back. Your Discord tag says who tees off.'+(D.noClock?' No clock: play as soon as you can.':'')+(D.consol?' <b>Lose your first match? You still play</b> a consolation match.':'')])+
      signupBtn()+'<div class="you">'+picker(gClubs())+gMine()+'</div></section>';}
  var R=D.matches.filter(function(m){return !m.v&&!m.bye}),done=R.filter(function(m){return m.w}).length;
  if(D.done)return '<section class="now fin" id="now">'+nowHead('Final'+(D.champ?' · 🏆 <b>'+esc(D.champ.n)+'</b> win it':''))+'<div class="you">'+picker(gClubs())+gMine()+'</div></section>';
  var op=R.filter(function(m){return m.open&&!m.w}),gf=0,rds=[];op.forEach(function(m){(m.games||[]).forEach(function(g){if(g.g&&!g.aired)gf++});var r=rnd(m);if(r&&rds.indexOf(r)<0)rds.push(r)});
  return '<section class="now live" id="now">'+nowHead('On the course'+(rds.length?' · '+esc(rds.join(' & ')):''))+stats([[op.length,'match'+(op.length===1?'':'es')+' on'],[gf,'game'+(gf===1?'':'s')+' airing'],[done+'<small>/'+R.length+'</small>','matches done']])+
    '<div class="you">'+picker(gClubs())+(ME?gMine():'<p class="k-sub">Pick your club and this box tells you exactly what to do next.</p>')+'</div></section>';
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function etWhen(ms,o,noLocal){var d=new Date(ms);if(!ms||isNaN(d))return'';var J=function(){var r={};for(var i=0;i<arguments.length;i++)for(var k in arguments[i])r[k]=arguments[i][k];return r},c={hour:'numeric',minute:'2-digit'},et,h,ed,hd;var P='';try{P=localStorage.getItem('sbx-tz')||''}catch(e){}if(P){try{return d.toLocaleString([],J(o||{},c,P==='auto'?{}:{timeZone:P},{timeZoneName:'short'}))}catch(e){}}try{et=d.toLocaleString([],J(o||{},c,{timeZone:'America/New_York'}));ed=d.toLocaleDateString('en-CA',{timeZone:'America/New_York'})}catch(e){return d.toLocaleString([],J(o||{},c,{timeZoneName:'short'}))}h=d.toLocaleString([],J(o||{},c));hd=d.toLocaleDateString('en-CA');if(noLocal||h===et)return et+' ET';return et+' ET ('+d.toLocaleString([],J(hd===ed?{}:{weekday:'short'},c,{timeZoneName:'short'}))+')'}
function t(ms){return ms?etWhen(ms,{weekday:'short'}):''}
function tp(n){return n===0?'E':n>0?'+'+n:'−'+(-n)}
function hf(x){if(x==null)return'';var w=Math.floor(x);return x%1?(w?w:'')+'½':String(x)}
function cid(c){return '<a class="cid" href="https://play.smallball.com/#/team/'+esc(c.id)+'" target="_blank">'+esc(c.id)+'</a>'}
var HOME=location.host.slice(-9)==='github.io'?location.pathname.split('/').slice(0,2).join('/')+'/tournaments/':'https://slipnsliders.github.io/smallball-tools/tournaments/';
function teamCell(x,seedOn){
  if(!x)return '<td class="tm"><span class="tbd">Winner of the last match</span></td>';
  var cl=(x.clubs||[]).map(function(c){return '<span class="clr">'+esc(onm(c))+' '+cid(c)+'</span>'}).join('');
  return '<td class="tm">'+(seedOn&&x.s?'<span class="seed">'+x.s+'</span>':'')+esc(x.n)+'<span class="cl">'+cl+'</span></td>'}
function SDm(M){return !!(M&&M.sd&&M.sa&&M.sb)}
function dk(s){return s==null?'':s<=-3?'b3':s===-2?'b2':s===-1?'b1':s===0?'par':s===1?'o1':s===2?'o2':'o3'}
function mpCard(m,tap){
  var M=m.mp,aw=m.a&&m.w===m.a.id,R=M.run||[],won=[[0,0],[0,0]],hv=[0,0];
  R.forEach(function(v,h){var d=v-(h?R[h-1]:0),n=h<9?0:1;if(d>0)won[n][0]++;else if(d<0)won[n][1]++;else hv[n]++});
  var h='<div class="sc tap'+(tHas(m,myTeam())?' me':'')+'" data-m="'+esc(m.id)+'"><div class="hd"><span>'+esc(m.l)+'<span class="mu">🔎 Scorecard</span></span><span class="st">Final · '+esc(M.res==='AS'?'AS, '+(m.how==='to par'?'on total':m.how):M.res)+'</span></div><table><tr><th>Team</th><th>F9</th><th>B9</th><th>Holes</th><th></th></tr>';
  function row(x,i,w){var f=won[0][i],b=won[1][i],fo=won[0][1-i],bo=won[1][1-i];
    return '<tr'+(w?' class="w"':'')+'>'+teamCell(x,true)+'<td><b class="nv'+(f>fo?' up':'')+'">'+f+'</b></td><td><b class="nv'+(b>bo?' up':'')+'">'+b+'</b></td><td><b class="nv'+(f+b>fo+bo?' up':'')+'">'+(f+b)+'</b></td><td class="pt">'+(w?'⛳':'')+'</td></tr>'}
  return h+row(m.a,0,aw)+row(m.z,1,!aw)+'</table><div class="foot">'+(function(){var b=M.ca.bird+M.cb.bird,e=M.ca.eagle+M.cb.eagle,a=M.ca.alb+M.cb.alb,o=[];if(b)o.push('<span class="bd">🐦 '+b+' birdie'+(b>1?'s':'')+'</span>');if(e)o.push('<span class="bd">🦅 '+e+' eagle'+(e>1?'s':'')+'</span>');if(a)o.push('<span class="bd">💥 '+a+' albatross'+(a>1?'es':'')+'</span>');return o.join(' ')})()+'<span class="bd">🤝 '+(hv[0]+hv[1])+' halved</span></div></div>'}
var SBM=(function(){try{return localStorage.getItem('sbx-sbm')==='1'}catch(e){return false}})();
// ⚾ SmallBall scoring view: the same match as plain baseball, each game's final and each team's total runs.
function sbCard(m){
  var G=m.gr,ta=0,tb=0,wa=0,wb=0;G.forEach(function(g){ta+=g.ra;tb+=g.rb;if(g.ra>g.rb)wa++;else if(g.rb>g.ra)wb++});
  var aw=m.w&&m.a&&m.w===m.a.id,zw=m.w&&m.z&&m.w===m.z.id,fin=m.w&&!m.prov;
  var h='<div class="sc sbm'+(tHas(m,myTeam())?' me':'')+(canMU(m)?' tap':'')+'" data-m="'+esc(m.id)+'"><div class="hd"><span>'+esc(m.l)+'</span><span class="st">⚾ '+(fin?'Final':G.length+' of 4 games shown')+'</span></div>';
  h+='<table><tr><th>Team</th><th>Runs</th><th>Wins</th></tr>'+[[m.a,ta,wa,ta>tb,aw],[m.z,tb,wb,tb>ta,zw]].map(function(x){
    return '<tr'+(x[4]?' class="w"':'')+'>'+teamCell(x[0],true)+'<td><b class="nv'+(x[3]?' up':'')+'">'+x[1]+'</b></td><td><b class="nv">'+x[2]+'</b></td></tr>'}).join('')+'</table>';
  // Inning by inning: a line score for every game (the box score), or just the final if it couldn't be read.
  var ln=function(g){if(!g.la||!g.lb)return '';var cell=function(v){return '<td'+(Number(v)>0?' class="rn"':'')+'>'+(v===''?'–':esc(v))+'</td>'};
    return '<div class="ls"><table><tr><th></th>'+[1,2,3,4,5,6,7,8,9].map(function(i){return '<th>'+i+'</th>'}).join('')+'<th class="r">R</th></tr>'+
      '<tr'+(g.ra>g.rb?' class="w"':'')+'><td class="nm">'+esc(g.an)+'</td>'+g.la.map(cell).join('')+'<td class="r">'+g.ra+'</td></tr>'+
      '<tr'+(g.rb>g.ra?' class="w"':'')+'><td class="nm">'+esc(g.bn)+'</td>'+g.lb.map(cell).join('')+'<td class="r">'+g.rb+'</td></tr></table></div>'};
  h+='<div class="gl">'+G.map(function(g){return '<div class="gb"><div class="gg"><span class="gn">'+(g.nine==='Front'?'Front':'Back')+'</span><span'+(g.ra>g.rb?' class="gw"':'')+'>'+esc(g.an)+'</span><b class="gs">'+g.ra+'–'+g.rb+'</b><span'+(g.rb>g.ra?' class="gw"':'')+'>'+esc(g.bn)+'</span></div>'+ln(g)+'</div>'}).join('')+'</div>';
  if(fin&&m.sc&&m.sc[0])h+='<div class="foot">⛳ Golf result: <b>'+esc(m.sc[0])+'</b> (the result that counts)</div>';
  return h+'</div>'}
// 🏛️ Past Scrambles: every finished one from the Tournaments list, newest first, with its champion and a link.
var PAST=null;function pastFill(){var el=document.getElementById('past');if(!el)return;
  if(PAST){el.innerHTML=PAST;return}
  fetch('https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/docs/tournaments/index.json?t='+Date.now()).then(function(r){return r.json()}).then(function(J){
    var me=location.pathname.split('/').filter(String).pop(),L=(J.list||[]).filter(function(t){return t.status==='done'&&t.fmt==='scramble'&&t.slug!==me}).sort(function(a,b){return(b.finished||b.start||0)-(a.finished||a.start||0)});
    PAST=L.length?'<h2>🏛️ Past Scrambles</h2><div class="pastl">'+L.map(function(t){var d=new Date(t.finished||t.start||0);
      return '<a class="pastc" href="'+esc(t.url)+'"><b>'+esc(t.name)+'</b><span>'+d.toLocaleDateString([],{month:'short',day:'numeric'})+(t.champ?' · 👑 '+esc(t.champ.n):'')+'</span><i>See the final bracket →</i></a>'}).join('')+'</div>':'';
    el.innerHTML=PAST}).catch(function(){})}
setTimeout(pastFill,800);setInterval(function(){if(document.getElementById('past')&&!document.getElementById('past').innerHTML&&PAST)pastFill()},2000);
function sbmBar(){return '<div class="sbt" role="group" aria-label="Scoring view"><button data-sbm="0" class="'+(SBM?'':'on')+'">⛳ Golf scoring</button><button data-sbm="1" class="'+(SBM?'on':'')+'">⚾ SmallBall scoring</button></div>'}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.sbt button'):null;if(!b)return;SBM=b.getAttribute('data-sbm')==='1';try{localStorage.setItem('sbx-sbm',SBM?'1':'0')}catch(x){}render()});
function card(m){
  if(SBM&&m.gr&&m.gr.length)return sbCard(m);
  var live=m.open&&!m.w, n=m.nas, aw=m.w&&m.a&&m.w===m.a.id, zw=m.w&&m.z&&m.w===m.z.id;
  var st=m.w?(m.prov?'Advanced'+(m.how==='clinched'?' · clinched':'')+' · full score soon':m.how==='no-show'?'Walkover':'Final'+(m.how?' · '+m.how:'')):live?(m.found?m.found+' of 4 games found':'On the tee'+(m.dl?' · by '+t(m.dl):'')):'Waiting';
  var tap=canMU(m);if(m.mp)return mpCard(m,tap);var h='<div class="sc'+(tHas(m,myTeam())?' me':'')+(live?' live':'')+(tap?' tap':'')+'" data-m="'+esc(m.id)+'"><div class="hd"><span>'+esc(m.l)+(tap?'<span class="mu">🔎 Matchup</span>':'')+'</span><span class="st">'+esc(st)+'</span></div><table><tr><th>Team</th><th>F9</th><th>B9</th><th>Tot</th><th>Pts</th></tr>';
  var R=m.nr||null,nv=function(k,i){var r=R&&R[k];if(!r)return '';var me=i?r.b:r.a,ot=i?r.a:r.b;return '<b class="nv'+(me>ot?' up':'')+'">'+me+'</b>'};
  function row(x,i,won){var p=n?[n.f[i],n.k[i],n.t[i],hf(n.p[i])]:R?[nv('Front',i),nv('Back',i),(function(){var t=0,o=0;['Front','Back'].forEach(function(k){var r=R[k];if(r&&r.by==='holes'){t+=i?r.b:r.a;o+=i?r.a:r.b}});return (R.Front||R.Back)&&(R.Front||R.Back).by==='holes'?'<b class="nv'+(t>o?' up':'')+'">'+t+'</b>':''})(),'']:['','','',''];
    return '<tr'+(won?' class="w"':'')+'>'+teamCell(x,true)+'<td>'+p[0]+'</td><td>'+p[1]+'</td><td>'+p[2]+'</td><td class="pt">'+(won?'⛳ ':'')+p[3]+'</td></tr>'}
  h+=row(m.a,0,aw)+row(m.z,1,zw)+'</table>';
  if(live&&m.games&&m.games.length){h+='<div class="games">'+m.games.map(function(g){
    var cls=g.aired?'g d':g.g?'g f':'g', ic=g.aired?'✓':g.g?'📡':'○';
    var lab=(g.nine==='Front'?'Front':'Back')+': '+esc(g.an)+(g.ra!=null?' <b class="gs">'+g.ra+'–'+g.rb+'</b> ':' v ')+esc(g.bn);
    var cs=[].concat((m.a&&m.a.clubs)||[],(m.z&&m.z.clubs)||[]),byN=function(nm){for(var i=0;i<cs.length;i++)if(cs[i].n===nm)return cs[i];return null};
    var tA=g.ta!=null?!!g.ta:true,me=byN(tA?g.an:g.bn),op=byN(tA?g.bn:g.an);
    var btn=g.g?'<a class="pb w" href="https://play.smallball.com/training?watch='+esc(g.g)+'" target="_blank">📺 Watch</a>':(me&&op&&me.id>0&&op.id>0?'<a class="pb" href="https://play.smallball.com/?sbx_as='+esc(me.id)+'#/team/'+esc(op.id)+'" target="_blank" title="'+esc(me.n)+' ('+esc(me.id)+') starts against '+esc(op.n)+' ('+esc(op.id)+')">▶ Play · '+esc(me.n)+' tees off</a>':'');
    return '<div class="gr"><span class="'+cls+'">'+ic+' '+lab+(g.g?'':' · '+esc(g.teen)+' tees off')+'</span>'+btn+'</div>'}).join('')+'</div>'}
  if(!m.w&&R)h+='<div class="nines">'+['Front','Back'].map(function(k){var r=R[k];if(!r)return '<span class="nn">'+k+' nine: still playing</span>';var an=m.a&&m.a.n,zn=m.z&&m.z.n;
    return '<span class="nn on">⛳ '+k+' nine: '+(r.a===r.b?'All square':esc(r.a>r.b?an:zn)+' '+Math.max(r.a,r.b)+'–'+Math.min(r.a,r.b))+(r.by==='holes'?' in holes':' best ball')+'</span>'}).join('')+'</div>';
  if(m.w&&n&&m.how!=='no-show')h+='<div class="foot">Front <b>'+n.f.join('–')+'</b> · Back <b>'+n.k.join('–')+'</b> · Overall <b>'+n.t.join('–')+'</b></div>';
  return h+'</div>'}
var TS=0;
var TOUR=[
 {c:'Teams',t:'👥 Two clubs, one team',h:function(){
  return '<p>Every team is <b>two clubs</b>. '+(D.partners==='picks'?'Name a partner when you sign up (they sign up too and name you back), or leave the box blank and get matched when sign-ups close.':'Sign up solo: <b>every team is matched by stars</b> when sign-ups close. No picking partners.')+'</p>'+
  '<div class="callout"><b>⚖️ High with low.</b> '+(D.partners==='picks'?'Clubs without a partner are':'All the clubs are')+' ranked by their SmallBall stars at sign-up close. The <b>highest</b> is paired with the <b>lowest</b>, the 2nd highest with the 2nd lowest, and so on, so every team comes out close to even.</div>'+
  '<p>Example with 8 clubs, best to worst: 8.8, 8.8, 8.3, 8.3, 8.0, 7.7, 7.3, 3.2★</p><div class="pair">Team 1: 8.8★ + 3.2★<br>Team 2: 8.8★ + 7.3★<br>Team 3: 8.3★ + 7.7★<br>Team 4: 8.3★ + 8.0★</div>'+
  '<p>An odd club out (the last to sign up) is the alternate. Single elimination, random seeds. Win your match and you move on.</p>'}},
 {c:'Games',t:'⚾ A match is four games',h:function(){
  return '<p>Each of your clubs plays <b>both</b> clubs on the other team. '+(D.scale==='D'?'BigLeague or exhibition games, either counts.':'BigLeague games (and from next week, exhibitions too).')+'</p>'+
  '<div class="pair">Front nine: A1 v B1 · A2 v B2<br>Back nine:&nbsp; A1 v B2 · A2 v B1</div>'+
  '<p>Who tees off (starts the game from its club): <b>the top team starts both front-nine games, the bottom team both back-nine games</b>, so every club starts one game. Each match card says who. Tee times and one-click start links post in Discord when your match opens.</p>'}},
 {c:'Innings',t:'⛳ Innings, not wins',h:function(){
  return '<div class="callout">Winning or losing the ballgame doesn’t matter. <b>Innings do.</b></div>'+
  '<p>Every inning is a <b>hole</b>. Innings 1–9 of your front-nine games are holes 1–9; innings 1–9 of your back-nine games are holes 10–18.</p>'+
  (D.scale==='D'?'<p>On each hole your team keeps its <b>better inning</b> of your two clubs (that’s the scramble) and scores it like golf:</p>'+
  '<div class="nas"><div><b>Bogey +1</b><span>0 runs</span></div><div><b>Par</b><span>1–2 runs</span></div><div><b>Birdie −1</b><span>3–5 runs</span></div><div><b>Eagle −2</b><span>6–9 runs</span></div><div><b>Albatross −3</b><span>10+ runs</span></div></div>'+
  '<p>The lower score wins the hole; the same score halves it (a tie). Win the most holes and you win the match. Same rules in every matchup.</p>'
  :'<p>On each hole your team keeps its <b>better inning</b> of your two clubs (that’s the scramble) and puts it up against the other team’s better inning. More runs wins the hole; the same runs halves it (a tie). Win the most holes and you win the match.</p>')}},
 {c:'Example',t:'📋 Example: a front nine',h:function(){
  var A1=[0,2,0,1,0,0,3,0,0],A2=[1,0,0,0,0,1,0,0,0],B1=[0,0,1,0,0,0,0,5,0],B2=[1,0,0,0,0,0,0,0,1],i,a=[],b=[],wa=0,wb=0,hv=0;
  var SD=D.scale==='D',pd=function(r){return r===0?1:r<=2?0:r<=5?-1:r<=9?-2:-3},sa=[],sb=[];
  for(i=0;i<9;i++){a.push(Math.max(A1[i],A2[i]));b.push(Math.max(B1[i],B2[i]));}
  for(i=0;i<9;i++){sa.push(pd(a[i],b[i]));sb.push(pd(b[i],a[i]));var ax=SD?-sa[i]:a[i],bx=SD?-sb[i]:b[i];if(ax>bx)wa++;else if(bx>ax)wb++;else hv++}
  var tpx=function(n){return n===0?'E':n>0?'+'+n:'−'+(-n)};
  function row(n,x,cl){var r='<tr'+(cl?' class="'+cl+'"':'')+'><td class="nm">'+n+'</td>';for(i=0;i<9;i++)r+='<td'+(i===7?' class="hi"':'')+'>'+x[i]+'</td>';return r+'</tr>'}
  var w='<tr class="win"><td class="nm">Hole goes to</td>';for(i=0;i<9;i++){var xa=SD?-sa[i]:a[i],xb=SD?-sb[i]:b[i];w+='<td'+(i===7?' class="hi"':'')+'>'+(xa>xb?'<span class="wa">A</span>':xb>xa?'<span class="wb">B</span>':'<span class="hv">=</span>')+'</td>'}w+='</tr>';
  var h='<tr><td class="nm">Inning</td>';for(i=1;i<=9;i++)h+='<td class="ih">'+i+'</td>';h+='</tr>';
  return '<p>Team A (Club 1 + Club 2) vs Team B (Club 3 + Club 4). Runs by inning:</p>'+
  '<div class="wrapx"><table class="ex">'+h+row('Club 1',A1)+row('Club 2',A2)+row('Team A best',a,'best')+(SD?row('Team A score',sa.map(tpx),'best'):'')+'<tr class="gap"><td colspan="10"></td></tr>'+row('Club 3',B1)+row('Club 4',B2)+row('Team B best',b,'best')+(SD?row('Team B score',sb.map(tpx),'best'):'')+w+'</table></div>'+
  '<p>Team A wins <b>'+wa+'</b> holes, Team B wins <b>'+wb+'</b>, and <b>'+hv+'</b> are halved, so <b>'+(wa===wb?'it’s all square':(wa>wb?'Team A':'Team B')+' is '+Math.abs(wa-wb)+' UP')+'</b> heading to the back nine.</p>'+
  (SD?'<div class="callout">Look at the 8th: Team B’s 5 runs make a <b>birdie</b> against Team A’s bogey. It’s still just <b>one</b> hole, the same as a 1-run par beating a blank.</div>'
  :'<div class="callout">Look at the 8th: Team B’s 5-run inning still won only <b>one</b> hole. Team A’s 1-run innings counted just as much.</div>')}},
 {c:'Strategy',t:'🎯 What you want',h:function(){
  if(D.scale==='D')return '<p><b>Never blank a hole.</b> Any run gets your team to par, so a blank (a bogey) is the one thing to avoid.</p>'+
  '<ul class="tlist"><li>Big innings matter now: 3 runs is a birdie, 6 an eagle, and they beat a 1-run par.</li>'+
  '<li>Your partner has your back: a scoreless inning only hurts if your partner was scoreless in that inning too.</li>'+
  '</ul>'+
  '<p><i>3 &amp; 2</i> means 3 holes up with only 2 to play, so the match is over.</p>';
  return '<p><b>Runs in as many innings as possible.</b> A 1-run inning wins a hole just as well as a 5-run inning.</p>'+
  '<ul class="tlist"><li>Steady scoring beats one big inning.</li>'+
  '<li>Your club can lose its game 6–2 and still win the match for your team, if its 2 runs come in innings where your partner was held scoreless.</li>'+
  '<li>Your partner has your back: a scoreless inning only hurts if your partner was scoreless in that inning too.</li></ul>'+
  '<p>The scorecard talks golf:</p>'+
  '<div class="nas"><div><b>Birdie</b><span>1 run on a hole</span></div><div><b>Eagle</b><span>2 runs</span></div><div><b>Albatross</b><span>3 or more</span></div></div>'+
  '<p>No runs is par. <i>3 &amp; 2</i> means 3 holes up with only 2 to play, so the match is over.</p>'}},
 {c:'Fine print',t:'📜 Fine print',h:function(){
  return '<ul class="tlist">'+
  '<li><b>Gimme:</b> a home club that didn’t need its bottom of the 9th gets 1 run on that hole'+(D.scale==='D'?' (par)':'')+'.</li>'+
  '<li><b>Extra innings</b> don’t count.</li>'+(D.consol?'<li><b>Consolation:</b> lose your first match and you still play. The first-round losers meet in a consolation match while the final is on.</li>':'')+
  (D.scale==='D'?'<li><b>All square after 18:</b> the lower total score wins, then <b>fewer blank (0-run) holes</b>, then the higher seed.</li>':'<li><b>All square after 18:</b> the team with <b>more total runs</b> wins (the lower golf score), then <b>fewer blank (0-run) holes</b> (from next week; before that the biggest single game), then the higher seed.</li>')+
  '<li><b>Timing:</b> '+(D.noClock?'no clock: play each game as soon as you can.':'all four games inside the match window'+(D.waveMin?' ('+D.waveMin+' minutes)':'')+'.')+'</li>'+
  '<li><b>A game that isn’t played</b> counts for nothing, but your partner’s innings still count. If your team has no inning at all on a hole, the other team wins it; if neither team does, it’s halved.</li>'+
  '<li><b>No spoilers:</b> scores post once all four games have aired.</li></ul>'+
  '<p style="font-size:13px;color:#5e6b62">If the box scores can’t be read, a match is scored as a Nassau instead: Front 9 and Back 9 = your better score of the two games, Overall = every run; one point each, 2 points wins.</p>'}}
];
function tourHtml(){var s=TOUR[TS],i,h='<div class="tsteps">';
 for(i=0;i<TOUR.length;i++)h+='<button class="'+(i===TS?'on':'')+'" onclick="tour('+i+')">'+(i+1)+' · '+TOUR[i].c+'</button>';
 return h+'</div><div class="tk">Step '+(TS+1)+' of '+TOUR.length+'</div><h4 class="tt">'+s.t+'</h4>'+s.h()+
 '<div class="tnav"><button class="btn" onclick="tour('+(TS-1)+')"'+(TS?'':' disabled')+'>← Back</button>'+
 (TS<TOUR.length-1?'<button class="btn flag" onclick="tour('+(TS+1)+')">Next →</button>':'<button class="btn" onclick="tour(0)">↺ Start over</button>')+'</div>'}
function tour(i){TS=Math.max(0,Math.min(TOUR.length-1,i));var b=document.getElementById('tourbox');if(b)b.innerHTML=tourHtml()}
function rules(){return '<details id="rules" class="rules" open><summary>⛳ How the Two Man Scramble works ▾</summary><div class="card rulebox tour" id="tourbox">'+tourHtml()+'</div></details>'}
var PAIRS=[{k:'F1',nine:'Front',a:0,b:0,tee:'A'},{k:'F2',nine:'Front',a:1,b:1,tee:'A'},{k:'K1',nine:'Back',a:0,b:1,tee:'B'},{k:'K2',nine:'Back',a:1,b:0,tee:'B'}];
function findM(id){return (D.matches||[]).filter(function(m){return m.id===id})[0]}
function canMU(m){return m&&m.a&&m.z&&m.a.clubs&&m.z.clubs&&!m.bye}
function muData(m){
  var A=m.a,B=m.z,G={};(m.games||[]).forEach(function(g,i){G[PAIRS[i].k]=g});
  var ps=PAIRS.map(function(p){var ca=A.clubs[p.a],cb=B.clubs[p.b],g=G[p.k];
    return{nine:p.nine,a:ca,b:cb,teeA:g&&g.ta!=null?!!g.ta:p.tee==='A',st:g?(g.aired?'Played':g.g?'Game found, airing':'Not played yet'):''}});
  var n=m.nas,st=m.w?(m.how==='no-show'?'Walkover':'Final'+(m.how?' ('+m.how+')':'')):m.open?'All four games by':'Tee times when both teams are set';
  return{A:A,B:B,ps:ps,n:n,head:st,when:m.open&&!m.w?t(m.dl):'',w:m.w}}
function sc18(m){
  var M=m.mp,A=m.a,B=m.z,i,h='<div class="res18">'+esc(m.w===A.id?A.n:B.n)+' win '+esc(M.res==='AS'?'(all square, on '+(m.how==='to par'?'total score':m.how)+')':M.res)+'</div><div class="wrap18"><table class="c18"><tr><th>Hole</th>';
  for(i=1;i<=18;i++){h+='<th>'+i+'</th>';if(i===9)h+='<th>Out</th>'}h+='<th>In</th><th>Tot</th></tr>';
  function cell(v,cl,bg,sd){var k=sd?dk(sd[i]):v==null?'':v>=3?'b3':v===2?'b2':v===1?'b1':bg?'bog':'par';return '<td'+(cl?' class="cl"':'')+'><span class="r '+k+'">'+(v==null?'·':sd?v:v===0?(bg?'□':'–'):v)+'</span></td>'}
  function row(T,x,c,bg,sd){var r='<tr><td class="nm">'+esc(T.n.replace(/^Team /,''))+'</td>';for(i=0;i<18;i++){r+=cell(x[i],M.clinch===i+1,bg,sd);if(i===8)r+='<td class="sum">'+tp(c.out)+'</td>'}return r+'<td class="sum">'+tp(c.inn)+'</td><td class="sum">'+tp(c.par)+'</td></tr>'}
  var ms='<tr class="ms"><td class="nm">Match</td>';for(i=0;i<18;i++){var d=M.run[i];ms+='<td class="'+(d>0?'ua':d<0?'ub':'')+'">'+(d?Math.abs(d)+(d>0?'▲':'▼'):'AS')+'</td>';if(i===8)ms+='<td></td>'}ms+='<td></td><td></td></tr>';
  var sd=SDm(M);
  return h+row(A,M.a,M.ca,M.bogey==='a',sd&&M.sa)+ms+row(B,M.b,M.cb,M.bogey==='b',sd&&M.sb)+'</table></div><div class="legend">Runs on each hole (your team’s better inning): '+(sd?'◯ birdie (3–5) · ◎ eagle (6–9) · ● albatross (10+) · plain = par (1–2) · □ bogey (0)':'◯ birdie (1) · ◎ eagle (2) · ● albatross (3+) · – par'+(M.bogey?' · □ bogey (the higher-star team’s blank)':''))+' · ▲ '+esc(A.n.replace(/^Team /,''))+' up · ▼ '+esc(B.n.replace(/^Team /,''))+' up'+(M.clinch?' · yellow = match decided':'')+'</div>'}
function openM(id){
  var m=findM(id);if(!canMU(m))return;
  if(location.hash!=='#m='+id)history.replaceState(null,'','#m='+id);
  var d=muData(m),A=d.A,B=d.B,n=d.n;
  function club(c,lab,r){return '<div class="club">'+(r?esc(onm(c))+' '+cid(c)+' <b>'+lab+'</b>':'<b>'+lab+'</b> '+esc(onm(c))+' '+cid(c))+'</div>'}
  function pair(p){return '<div class="pair"><div class="a">'+esc(onm(p.a))+(p.teeA?' <span class="tee">TEES OFF</span>':'')+'<small>'+esc(p.a.id)+'</small></div><div class="fl">⛳</div><div class="b">'+(p.teeA?'':'<span class="tee">TEES OFF</span> ')+esc(onm(p.b))+'<small>'+esc(p.b.id)+'</small></div>'+(p.st&&!n?'<span class="gs" style="grid-column:1/4;text-align:center">'+esc(p.st)+'</span>':'')+'</div>'}
  function sc(lab,v,cls){return '<div'+(cls?' class="'+cls+'"':'')+'>'+lab+'<b>'+(v?v[0]+' · '+v[1]:'– · –')+'</b></div>'}
  var h='<div class="bar"><button class="btn flag" onclick="shotM()">📷 Save image</button><button class="btn" onclick="closeM()">✕ Close</button></div>'+
   '<div class="mc" id="mc"><div class="top"><div><div class="k">⛳ '+esc(D.name||'Scramble')+'</div><h3>'+esc(m.l)+'</h3></div><div class="t">'+esc(d.head)+(d.when?'<b>'+esc(d.when)+'</b>':'')+'</div></div>'+
   '<div class="vs"><div class="team"><h4>'+(A.s?'<span class="seed">'+A.s+'</span>':'')+esc(A.n)+(d.w===A.id?' ⛳':'')+'</h4>'+club(A.clubs[0],'A1')+club(A.clubs[1],'A2')+'</div><div class="mid">vs</div>'+
   '<div class="team r"><h4>'+(d.w===B.id?'⛳ ':'')+esc(B.n)+(B.s?' <span class="seed">'+B.s+'</span>':'')+'</h4>'+club(B.clubs[0],'B1',1)+club(B.clubs[1],'B2',1)+'</div></div>'+
   (function(){if(m.w)return '';function who(nine){var gs=d.ps.filter(function(p){return p.nine===nine});return gs.every(function(p){return p.teeA})?A:gs.every(function(p){return !p.teeA})?B:null}var f=who('Front'),k=who('Back');if(!f||!k)return '';return '<div class="teeb">🚩 Front 9: <b>'+esc(f.n)+'</b> tees off · Back 9: <b>'+esc(k.n)+'</b> tees off</div>'})()+
   '<div class="course"><div class="nine"><h5>Front nine</h5>'+d.ps.filter(function(p){return p.nine==='Front'}).map(pair).join('')+'</div><div class="nine"><h5>Back nine</h5>'+d.ps.filter(function(p){return p.nine==='Back'}).map(pair).join('')+'</div></div>'+
   (m.mp?sc18(m):'<div class="score">'+sc('Front 9',n&&n.f)+sc('Back 9',n&&n.k)+sc('Overall',n&&n.t)+sc('Points',n&&[hf(n.p[0]),hf(n.p[1])],'p')+'</div>')+
   '<div class="foot"><span>'+(m.mp?(SDm(m.mp)?'Each hole: your team’s better inning · lower score wins · 0 bogey, 1–2 par, 3–5 birdie, 6–9 eagle, 10+ albatross':'Each hole: your team’s better inning · more runs wins the hole · birdie 1 run, eagle 2, albatross 3+'):'Front 9 &amp; Back 9: better of your two games · Overall: every run · 2 points wins')+'</span><span>'+esc(location.host+location.pathname)+'</span></div></div><div id="shotbox"></div>';
  var ov=document.getElementById('ov');if(!ov){ov=document.createElement('div');ov.id='ov';ov.className='ov';ov.onclick=function(e){if(e.target===ov)closeM()};document.body.appendChild(ov)}
  ov.innerHTML=h;ov.setAttribute('data-id',id)}
function closeM(){var ov=document.getElementById('ov');if(ov)ov.remove();if(/^#m=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)}
function rr(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
function fit(x,s,w){s=String(s);while(s.length>3&&x.measureText(s).width>w)s=s.slice(0,-2)+'…';return s}
function shotM(){
  var id=(document.getElementById('ov')||{}).getAttribute?document.getElementById('ov').getAttribute('data-id'):'',m=findM(id);if(!canMU(m))return;
  var d=muData(m),A=d.A,B=d.B,n=d.n,W=1200,H=m.mp?880:760,k=2,c=document.createElement('canvas');c.width=W*k;c.height=H*k;var x=c.getContext('2d');x.scale(k,k);
  var SERIF="'Playfair Display', Georgia, serif",SANS='system-ui, -apple-system, Segoe UI, Roboto, sans-serif',MONO="'IBM Plex Mono', monospace";
  x.fillStyle='#1f5a36';x.fillRect(0,0,W,H);for(var i=0;i<W;i+=140){x.fillStyle='rgba(255,255,255,.045)';x.fillRect(i,0,70,H)}
  rr(x,30,30,W-60,H-60,22);x.fillStyle='#fffdf6';x.fill();x.save();rr(x,30,30,W-60,H-60,22);x.clip();
  var g=x.createLinearGradient(0,30,0,130);g.addColorStop(0,'#0f3d29');g.addColorStop(1,'#0c3322');x.fillStyle=g;x.fillRect(30,30,W-60,100);
  x.fillStyle='#c9a227';x.font='700 15px '+SANS;x.fillText(('⛳ '+(D.name||'Scramble')).toUpperCase(),60,68);
  x.fillStyle='#f7f2e4';x.font='800 36px '+SERIF;x.fillText(fit(x,m.l,700),60,110);
  x.textAlign='right';x.fillStyle='#dfe9df';x.font='15px '+SANS;x.fillText(d.head,W-60,74);if(d.when){x.fillStyle='#fff';x.font='700 22px '+SANS;x.fillText(d.when,W-60,104)}x.textAlign='left';
  function team(T,X,al,labs){x.textAlign=al;x.fillStyle='#0c3322';x.font='800 32px '+SERIF;x.fillText(fit(x,(T.s?'#'+T.s+' ':'')+T.n+(d.w===T.id?' ⛳':''),470),X,180);
    x.font='18px '+SANS;T.clubs.forEach(function(cc,j){x.fillStyle='#1d2a22';x.fillText(fit(x,labs[j]+'  '+cc.n+'  ·  '+cc.id,470),X,214+j*28)});x.textAlign='left'}
  team(A,60,'left',['A1','A2']);team(B,W-60,'right',['B1','B2']);
  x.textAlign='center';x.fillStyle='#c9a227';x.font='italic 700 40px '+SERIF;x.fillText('vs',W/2,196);x.textAlign='left';
  [['Front nine',60],['Back nine',W/2+10]].forEach(function(nn,ni){var X=nn[1],Y=280,PW=W/2-70,PH=250;
    x.save();rr(x,X,Y,PW,PH,18);x.clip();var gg=x.createLinearGradient(0,Y,0,Y+PH);gg.addColorStop(0,'#2c7a46');gg.addColorStop(1,'#23663a');x.fillStyle=gg;x.fillRect(X,Y,PW,PH);
    for(var s=-PH;s<PW;s+=52){x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(X+s,Y+PH);x.lineTo(X+s+26,Y+PH);x.lineTo(X+s+26+PH*0.18,Y);x.lineTo(X+s+PH*0.18,Y);x.fill()}
    x.fillStyle='#e8d6a6';x.font='italic 700 24px '+SERIF;x.fillText(nn[0],X+20,Y+38);
    d.ps.filter(function(p){return p.nine===(ni?'Back':'Front')}).forEach(function(p,pi){var py=Y+62+pi*90;rr(x,X+16,py,PW-32,76,16);x.fillStyle='rgba(0,0,0,.2)';x.fill();
      x.fillStyle='#fff';x.font='700 19px '+SANS;x.fillText(fit(x,onm(p.a),PW/2-70),X+32,py+32);x.textAlign='right';x.fillText(fit(x,onm(p.b),PW/2-70),X+PW-32,py+32);
      x.fillStyle='#cfe6d4';x.font='600 13px '+MONO;x.fillText(String(p.b.id),X+PW-32,py+54);x.textAlign='left';x.fillText(String(p.a.id),X+32,py+54);
      x.textAlign='center';x.font='26px '+SANS;x.fillText('⛳',X+PW/2,py+46);
      var tx=p.teeA?X+32+Math.min(x.measureText('').width,0):X+PW-32,lab='TEES OFF';x.font='700 11px '+SANS;var tw=x.measureText(lab).width+14;
      var bx=p.teeA?X+32+ (function(){x.font='600 13px '+MONO;var w=x.measureText(String(p.a.id)).width;return w+10})():X+PW-32-(function(){x.font='600 13px '+MONO;return x.measureText(String(p.b.id)).width+10})()-tw;
      x.font='700 11px '+SANS;rr(x,bx,py+42,tw,17,8);x.fillStyle='#c8102e';x.fill();x.fillStyle='#fff';x.textAlign='left';x.fillText(lab,bx+7,py+54);x.textAlign='left'});
    x.restore()});
  x.strokeStyle='#e2d7ba';x.lineWidth=2;x.setLineDash([8,6]);x.beginPath();x.moveTo(60,560);x.lineTo(W-60,560);x.stroke();x.setLineDash([]);
  if(m.mp){var M=m.mp;x.textAlign='center';x.fillStyle='#0c3322';x.font='italic 700 26px '+SERIF;x.fillText((m.w===A.id?A.n:B.n)+' win '+(M.res==='AS'?'(all square, on '+(m.how==='to par'?'total score':m.how)+')':M.res),W/2,598);
    var cols=[];for(var q=0;q<18;q++){cols.push(q);if(q===8)cols.push('out')}cols.push('in','tot');
    var X0=200,CW=(W-60-X0)/cols.length,Y0=618,RH=40;
    x.fillStyle='#f3ecd7';x.fillRect(60,Y0,W-120,26);x.fillStyle='#5e6b62';x.font='700 12px '+SANS;x.textAlign='left';x.fillText('HOLE',72,Y0+18);x.textAlign='center';
    cols.forEach(function(cc,ci){x.fillText(cc==='out'?'OUT':cc==='in'?'IN':cc==='tot'?'TOT':String(cc+1),X0+CW*ci+CW/2,Y0+18)});
    [[A,M.a,M.ca,SDm(M)&&M.sa],[B,M.b,M.cb,SDm(M)&&M.sb]].forEach(function(T,ti){var y=Y0+26+ti*(RH+18);x.textAlign='left';x.fillStyle='#1d2a22';x.font='700 15px '+SANS;x.fillText(fit(x,T[0].n.replace(/^Team /,''),125),72,y+26);x.textAlign='center';
      cols.forEach(function(cc,ci){var cx=X0+CW*ci+CW/2,cy=y+20;
        if(typeof cc==='number'){var v=T[1][cc];if(M.clinch===cc+1){x.fillStyle='#fff3c4';x.fillRect(X0+CW*ci,y,CW,RH)}
          var sv=T[3]?T[3][cc]:null,lv=T[3]?(sv==null?0:sv<0?-sv:0):(v>=3?3:v||0),ov=T[3]&&sv>0?sv:0;   // lv: circles under par, ov: squares over par (Scale D)
          if(lv){x.strokeStyle='#c8102e';x.lineWidth=1.6;if(lv>=3){x.fillStyle='#c8102e';x.beginPath();x.arc(cx,cy,13,0,7);x.fill()}else{x.beginPath();x.arc(cx,cy,13,0,7);x.stroke();if(lv===2){x.beginPath();x.arc(cx,cy,17,0,7);x.stroke()}}}
          if(ov){x.strokeStyle='#3b5a9a';x.lineWidth=1.6;if(ov>=3){x.fillStyle='#3b5a9a';x.fillRect(cx-12,cy-12,24,24)}else{x.strokeRect(cx-12,cy-12,24,24);if(ov===2)x.strokeRect(cx-16,cy-16,32,32)}}
          x.fillStyle=lv>=3||ov>=3?'#fff':T[3]?(ov?'#3b5a9a':sv===0?'#5e6b62':'#1d2a22'):v===0?'#a7ae9f':'#1d2a22';x.font='700 15px '+MONO;x.fillText(v==null?'·':T[3]?String(v):v===0?'–':String(v),cx,cy+5)}
        else{var c=T[2],val=cc==='out'?c.out:cc==='in'?c.inn:c.par;x.fillStyle='#f8f3e3';x.fillRect(X0+CW*ci,y,CW,RH);x.fillStyle='#0c3322';x.font='700 15px '+MONO;x.fillText(tp(val),cx,cy+5)}});
      if(!ti){var my=y+RH+12;cols.forEach(function(cc,ci){if(typeof cc!=='number')return;var dd=M.run[cc];x.fillStyle=dd>0?'#1f5a36':dd<0?'#8a5a00':'#5e6b62';x.font='700 11px '+SANS;x.fillText(dd?Math.abs(dd)+(dd>0?'▲':'▼'):'AS',X0+CW*ci+CW/2,my)})}});
    x.textAlign='left';x.fillStyle='#5e6b62';x.font='13px '+SANS;x.fillText(SDm(M)?'◯ birdie (3–5 runs)  ◎ eagle (6–9)  ● albatross (10+)  par (1–2)  □ bogey (0)   ▲ / ▼ who is up':'◯ birdie (1 run)  ◎ eagle (2)  ● albatross (3+)  – par   ▲ / ▼ who is up',72,Y0+26+2*(RH+18)+14);
  } else
  [['FRONT 9',n&&n.f],['BACK 9',n&&n.k],['OVERALL',n&&n.t],['POINTS',n&&[hf(n.p[0]),hf(n.p[1])]]].forEach(function(s,si){var cx=60+(W-120)/8*(si*2+1);x.textAlign='center';
    x.fillStyle='#5e6b62';x.font='700 14px '+SANS;x.fillText(s[0],cx,594);x.fillStyle=si===3?'#c8102e':'#1d2a22';x.font='700 34px '+MONO;x.fillText(s[1]?s[1][0]+' · '+s[1][1]:'– · –',cx,636)});
  x.textAlign='left';x.fillStyle='#f3ecd7';x.fillRect(30,H-80,W-60,50);x.fillStyle='#5e6b62';x.font='15px '+SANS;x.fillText(m.mp?(SDm(m.mp)?'Each hole: your team’s better inning · the lower score wins the hole':'Each hole: your team’s better inning · more runs wins the hole'):'Front 9 & Back 9: better of your two games · Overall: every run · 2 points wins',60,H-49);
  x.textAlign='right';x.fillText(location.host+location.pathname,W-60,H-49);x.textAlign='left';x.restore();
  var url=c.toDataURL('image/png'),a=document.createElement('a');a.href=url;a.download=(m.l||'matchup').replace(/[^A-Za-z0-9]+/g,'-')+'.png';
  try{a.click()}catch(e){}
  var box=document.getElementById('shotbox');if(box)box.innerHTML='<img id="shot" class="shot" src="'+url+'" alt="Matchup card"><div class="hint">📷 Saved. If it didn’t download, right-click the picture (or long-press on a phone) to save it, then post it in Discord.</div>'}
window.addEventListener('hashchange',function(){var h=/^#m=(.+)$/.exec(location.hash);if(h)openM(decodeURIComponent(h[1]))});

document.addEventListener('click',function(e){var el=e.target.closest?e.target.closest('.sc.tap'):null;if(el&&!e.target.closest('a'))openM(el.getAttribute('data-m'))});
function render(){
  var h=kbar(D.name,D.matches?[['now','Now'],['draw','The draw'],D.scoring&&['scoring','Scoring'],['teams','Teams'],['rules','How it works']]:[['now','How to play'],D.proj&&['proj','Teams (preview)'],D.scoring&&['scoring','Scoring'],['tee','Tee sheet'],['rules','How it works']]);
  h+='<a class="home" href="'+HOME+'" target="_top">← 🏆 All tournaments</a><header><div><div class="kick">⛳ Two Man Scramble · Match play</div><h1>'+esc(D.name||'Scramble')+'</h1><div class="sub">SmallBall · single elimination · two-club teams</div>'+chipRow([D.noClock?'⚡ Quick Draw':'⏱ '+(D.waveMin||60)+'-min matches',D.weekly?'🔁 Every Sunday':'',D.matches?(D.seeds||[]).length+' teams':(D.entrants||[]).length+' signed up',D.prizes?'🎁 '+(D.prizes.length<=40?esc(D.prizes):'Prizes: see How it works'):''])+'</div><div class="meta">';
  if(!D.matches)h+=(D.signupClose?'Sign-ups close <b>'+t(D.signupClose)+'</b><br>':'')+(D.start?'First tee time <b>'+t(D.start)+'</b>':'')+(D.form?'<br><a class="btn flag" href="'+esc(D.form)+'" target="_blank">📝 Sign up</a>':'');
  else h+=(D.done?'<b>Final</b>':'<b>On the course</b> · '+(D.noClock?'⚡ Quick Draw, no clock':(D.waveMin||60)+'-minute matches'))+(D.weekly?' · 🔁 weekly':'')+'<br>'+(D.seeds||[]).length+' teams'+(D.prizes?'<br>🎁 '+esc(D.prizes):'');
  h+='</div></header>';
  h+=gNow();
  if(D.champ)h+='<div class="champ"><span class="t">🏆</span><div>'+esc(D.champ.n)+' win the '+esc(D.name)+'!<small>'+(D.champ.clubs||[]).map(function(c){return esc(onm(c))}).join(' + ')+(D.prizes?' · 🎁 '+esc(D.prizes):'')+'</small></div></div>';
  if(!D.matches){
    var E=D.entrants||[];
    h+=projSec()+scoringSec();
    h+='<h2 id="tee">📋 Tee sheet <small>'+E.length+' signed up · '+Math.floor(E.length/2)+' team'+(Math.floor(E.length/2)===1?'':'s')+'</small></h2><div class="card tee">'+
      (E.length?E.map(function(e,i){return '<div class="row"><span class="n">'+(i+1)+'</span><span class="who" title="'+esc(e.n||'')+'">'+esc(onm(e))+'</span>'+cid(e)+(e.p&&D.partners==='picks'?'<span class="pr">🤝 with '+esc(e.p)+'</span>':'')+'</div>'}).join(''):'<div class="row">Nobody yet. Be the first on the tee sheet!</div>')+
      '<div class="note">Teams are made when sign-ups close: '+(D.partners==='picks'?'partners who named each other first. Everyone else is matched by stars:':'everyone is matched by stars, so')+' the highest-star club gets the lowest, 2nd highest gets 2nd lowest, and so on. An odd one out (the last to sign up) is the alternate.</div></div>';
    h+=rules();
  } else {
    var R={},order=[];(D.matches||[]).forEach(function(m){if(m.v)return;if(!R[m.r]){R[m.r]=[];order.push(m.r)}R[m.r].push(m)});
    h+='<h2 id="draw">⛳ The draw</h2>'+sbmBar()+'<div class="rounds">'+order.map(function(r){var L=R[r].filter(function(m){return !m.bye});if(!L.length)return'';
      var nm=L[0].l.split(' · ')[0];return '<div class="col"><h3>'+esc(nm)+'</h3><div class="list">'+L.map(card).join('')+'</div></div>'}).join('')+'</div>';
    h+=scoringSec();
    h+='<div id="past"></div>';
    h+='<h2 id="teams">🏌️ Teams <small>'+(D.seeds||[]).length+'</small></h2><div class="card tee">'+(D.seeds||[]).map(function(x){return '<div class="row"><span class="n">'+x.s+'</span><span class="who">'+esc(x.n)+'</span>'+(x.clubs||[]).map(function(c){return '<span class="club">'+esc(onm(c))+'</span>'+cid(c)}).join('')+(x.how==='picked'?'<span class="pr">🤝 picked</span>':'<span class="pr" style="background:#f3ecd7;color:#6b5a1a">⚖️ matched</span>')+'</div>'}).join('')+(D.alt?'<div class="note">🪑 Alternate this week: '+esc(D.alt.o)+' ('+esc(D.alt.n)+'), first in line if anyone drops.</div>':'')+'</div>';
    h+=rules();
  }
  if(D.updated)h+='<div class="upd">Updated '+t(D.updated)+' · refreshes by itself</div>';
  document.getElementById('app').innerHTML=h;
  var hm=/^#m=(.+)$/.exec(location.hash);if(hm&&!document.getElementById('shot'))openM(decodeURIComponent(hm[1]))}
render();
if(!/demo=1/.test(location.search))setTimeout(function(){location.reload()},60000);
</script><script src="../stroke.js"></script></body></html>
`;

// ===================== Demo data for ?demo=1 =====================
function demoSnap_() {
  const names = [['Leming Satellites', 'philipgonzales3', 9], ['The Usual Suspects', 'rgbartley', 9], ['Terrapin Station', 'slipnsliders', 9], ['Flying Lavender Zebras', 'ArchHen', 9], ['Tide Pride', 'evil slip', 8], ['Teton Sliders', 'Slip', 3]];
  const ents = names.map((x, i) => ({ Club: x[0], Discord: x[1], ClubID: 1000 + i, Stars: x[2], Joined: new Date(2026, 10, 25, 8, i), Status: 'In' }));
  const C = { SEEDING: 'signup', FORMAT: 'double', GRAND_FINAL_RESET: 'yes' };
  const T = createTournament_(ents, C), byId = {}; ents.forEach((e) => { byId[e.ClubID] = e; });
  // Play the first few real matches: the higher seed wins, with one upset.
  let gid = 6990;
  for (let k = 0; k < 6; k++) {
    const m = T.matches.find((x) => !x.winner && !x.void && sideClub_(T, x.a) > 0 && sideClub_(T, x.b) > 0); if (!m) break;
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b), hi = seedOf_(T, a) < seedOf_(T, b) ? a : b, w = k === 2 ? (hi === a ? b : a) : hi;
    m.winner = w; m.loser = w === a ? b : a; m.score = [4 + (k % 3), k % 3]; m.gid = String(++gid); settle_(T);
  }
  const live = T.matches.find((x) => !x.winner && !x.void && sideClub_(T, x.a) > 0 && sideClub_(T, x.b) > 0);
  const now = Date.now();
  const club = (id) => (id > 0 ? { id, n: byId[id].Club, o: byId[id].Discord, s: seedOf_(T, id), st: String(byId[id].Stars) } : null);
  return { name: 'Black Friday Brawl (demo)', updated: now, prizes: 'SmallBall Tickets and pictures of dogs', signupClose: now - 864e5, start: now - 3 * 36e5, waveMin: 60, fmt: T.fmt, wave: 4, done: false,
    entrants: ents.map((e) => ({ n: e.Club, o: e.Discord, id: e.ClubID, st: String(e.Stars) })), seeds: T.seeds.map((s) => club(s.club)),
    matches: T.matches.map((m) => ({ id: m.id, b: m.bracket, r: m.round, l: m.label, a: club(sideClub_(T, m.a)), z: club(sideClub_(T, m.b)), byeA: sideClub_(T, m.a) === BYE, byeZ: sideClub_(T, m.b) === BYE,
      w: m.winner > 0 ? m.winner : null, sc: m.score || null, how: '', bye: !!m.bye, v: !!m.void, open: !m.winner && !m.void && sideClub_(T, m.a) > 0 && sideClub_(T, m.b) > 0, dl: now + 25 * 60000, g: live && m.id === live.id ? '7012' : '', live: !!live && m.id === live.id, flag: false })) };
}

// ===================== The bracket page =====================
const BRACKET_HTML_ = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@400;600&display=swap" rel="stylesheet">
<link id="fav" rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%8F%86%3C/text%3E%3C/svg%3E">
<style>
:root{--bg:#0E1B33;--panel:#15274a;--edge:#2b4170;--ink:#F4EBD9;--muted:#9fb0cf;--red:#C8102E;--gold:#ffd166;--green:#34d399}
*{box-sizing:border-box}body{margin:0;background:var(--bg) repeating-linear-gradient(135deg,rgba(255,255,255,.02) 0 1px,transparent 1px 14px);color:var(--ink);font:15px/1.4 Oswald,system-ui,sans-serif}
.bb{font-family:"Bebas Neue",Oswald,sans-serif;letter-spacing:.04em}
header{padding:18px 22px 8px;display:flex;flex-wrap:wrap;gap:12px 24px;align-items:end;justify-content:space-between}
h1{margin:0;font-size:46px;line-height:.95}h1 small{display:block;font-size:17px;color:var(--gold);letter-spacing:.12em}
.meta{color:var(--muted);font-size:14px;text-align:right}.meta b{color:var(--ink)}
.btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;justify-content:flex-end}
.btn{background:var(--panel);border:1px solid var(--edge);color:var(--ink);border-radius:999px;padding:7px 14px;font:600 13px Oswald,sans-serif;cursor:pointer;text-decoration:none}
.btn.go{background:var(--red);border-color:var(--red)}
.champ{margin:8px 22px;padding:14px 18px;border-radius:12px;background:linear-gradient(90deg,rgba(200,16,46,.5),rgba(255,209,102,.2));box-shadow:0 0 0 2px var(--gold) inset;font-size:22px}
.sec{padding:6px 22px 18px}.sec h2{margin:10px 0 8px;font-size:28px;color:var(--gold)}
.cols{display:flex;gap:14px;overflow-x:auto;padding-bottom:8px}
.col{display:flex;flex-direction:column;justify-content:space-around;gap:10px;min-width:210px}
.col h3{margin:0 0 2px;font:600 12px Oswald,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.m{background:var(--panel);border:1px solid var(--edge);border-radius:10px;overflow:hidden}
.m.bye{opacity:.5}.m.open{border-color:var(--red);box-shadow:0 0 0 1px var(--red)}.m.live{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold)}
.m .lab{font-size:11px;color:var(--muted);padding:4px 9px 2px;display:flex;justify-content:space-between;gap:8px}
.m .s{display:grid;grid-template-columns:24px 1fr auto;gap:6px;align-items:center;padding:5px 9px;border-top:1px solid rgba(255,255,255,.05)}
.cid{color:var(--gold);font-weight:700;text-decoration:none;border-bottom:1px dotted var(--gold)}.cid:hover{color:#fff}
.ids{display:flex;flex-wrap:wrap;gap:8px}.ids a{display:inline-flex;align-items:baseline;gap:8px;background:var(--panel);border:1px solid var(--edge);border-radius:10px;padding:7px 12px;color:var(--ink);text-decoration:none}.ids a:hover{border-color:var(--gold)}.ids b{font:600 18px Oswald,sans-serif;color:var(--gold);letter-spacing:.03em}.ids i{font-style:normal;color:var(--muted);font-size:12px}.ids em{font-style:normal;color:var(--muted);font-size:12px;min-width:18px}
.m .s .sd{font-size:12px;color:var(--muted);text-align:right}.m .s .n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.m .s .n small{color:var(--muted);margin-left:5px}
.m .s.w{background:rgba(52,211,153,.12)}.m .s.w .n{font-weight:600}.m .s.l .n{opacity:.5;text-decoration:line-through}
.m .s .sc{font-weight:600;min-width:16px;text-align:right}.m .tbd{color:var(--muted);font-style:italic}
.m .ft{font-size:11px;padding:3px 9px 5px;color:var(--gold)}.m .ft a{color:var(--gold)}
.pv{background:var(--panel);border:1px dashed var(--gold);border-radius:12px;padding:12px 16px;font-size:16px}.pv span{color:var(--muted);font-size:14px}.pv .btn{margin-left:8px}
.m .s.openspot .n{color:#6f84ab}
.ents{display:flex;flex-wrap:wrap;gap:8px}.ents span{background:var(--panel);border:1px solid var(--edge);border-radius:999px;padding:5px 12px}
.empty{color:var(--muted);padding:20px 22px}
.rules{background:var(--panel);border:1px solid var(--edge);border-radius:12px;padding:4px 18px 14px}
.rules summary{cursor:pointer;list-style:none;padding:12px 0 6px}.rules summary::-webkit-details-marker{display:none}
.rules summary h2{display:inline;margin:0}.rules summary span{color:var(--muted);font-size:13px;margin-left:8px}
.rgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:6px}
.rcard{background:rgba(255,255,255,.03);border:1px solid var(--edge);border-radius:10px;padding:10px 14px}
.rcard h3{margin:0 0 6px;font:600 15px Oswald,sans-serif;color:var(--gold);letter-spacing:.04em}
.rcard ul{margin:0;padding-left:18px}.rcard li{margin:3px 0;font-size:14px}.rcard b{color:var(--ink)}
.when{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 2px}.when span{background:rgba(255,209,102,.12);border:1px solid rgba(255,209,102,.4);border-radius:999px;padding:4px 12px;font-size:13px}
footer{color:var(--muted);font-size:12px;padding:14px 22px 26px}
/* ── Ballpark look: textures, scoreboard scores, colour-coded brackets ── */
body{background-color:#0b1730;background-image:
  radial-gradient(1200px 600px at 50% -10%,rgba(255,209,102,.10),transparent 60%),
  radial-gradient(900px 500px at 110% 110%,rgba(200,16,46,.14),transparent 60%),
  repeating-linear-gradient(90deg,rgba(255,255,255,.018) 0 2px,transparent 2px 44px),
  repeating-linear-gradient(135deg,rgba(255,255,255,.022) 0 1px,transparent 1px 12px);background-attachment:fixed}
.home{display:inline-block;color:var(--gold);font:600 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-decoration:none;margin:0 0 8px;opacity:.9}.home:hover{opacity:1;text-decoration:underline}
header{margin:14px 16px 6px;padding:16px 20px;border-radius:16px;background:linear-gradient(180deg,#13254a,#0d1b38);border:1px solid #2b4170;box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06);position:relative;overflow:hidden}
header::before{content:"";position:absolute;inset:6px;border-radius:12px;pointer-events:none;border:2px dashed rgba(200,16,46,.55)}
header::after{content:"⚾";position:absolute;right:-18px;bottom:-34px;font-size:120px;opacity:.06;transform:rotate(-18deg)}
h1{font-size:52px;text-shadow:0 2px 0 rgba(0,0,0,.4)}
.sec h2{display:inline-block;font-size:30px;padding-bottom:2px;border-bottom:3px solid var(--red)}
.sec.wb,.sec.lb,.sec.gf{margin:10px 16px;padding:12px 16px 16px;border-radius:16px;border:1px solid #2b4170;background:linear-gradient(180deg,rgba(21,39,74,.85),rgba(11,23,48,.85))}
.sec.wb{box-shadow:inset 4px 0 0 var(--gold)}.sec.lb{box-shadow:inset 4px 0 0 var(--red)}
.sec.gf{box-shadow:inset 4px 0 0 var(--gold),0 0 40px rgba(255,209,102,.12);background:linear-gradient(180deg,rgba(60,44,10,.55),rgba(11,23,48,.9))}
.sec.lb h2{border-bottom-color:var(--gold)}
.cols{gap:28px;padding:4px 2px 10px}
.col{min-width:238px;gap:10px;justify-content:flex-start}.ms{flex:1;display:flex;flex-direction:column;justify-content:space-around;gap:14px}
.col h3{align-self:flex-start;background:rgba(255,209,102,.12);border:1px solid rgba(255,209,102,.35);color:var(--gold);border-radius:999px;padding:3px 10px;font-size:11px}
.m{position:relative;overflow:visible;border-radius:12px;border:1px solid #31497a;background:
  linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,0) 40%),
  repeating-linear-gradient(0deg,rgba(255,255,255,.015) 0 1px,transparent 1px 3px),#142649;box-shadow:0 6px 16px rgba(0,0,0,.35)}
.col:not(:last-child) .m::after{content:"";position:absolute;right:-29px;top:50%;width:28px;border-top:2px solid rgba(159,176,207,.35)}
.col:not(:first-child) .m::before{content:"";position:absolute;left:-29px;top:50%;width:14px;border-top:2px solid rgba(159,176,207,.35)}
.m .lab{font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;padding:6px 10px 4px;border-bottom:1px solid rgba(255,255,255,.06);border-radius:12px 12px 0 0;background:rgba(0,0,0,.18)}
.m .s{grid-template-columns:26px 1fr 34px;padding:7px 10px;border-top:1px solid rgba(255,255,255,.06)}
.m .s:nth-child(odd){background:rgba(255,255,255,.02)}
.m .s .sd{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#0b1730;border:1px solid #3a5488;color:var(--muted);font-size:11px;text-align:center}
.m .s .n{white-space:normal;overflow:visible;font-size:15px;line-height:1.15}
.m .s .n small{display:block;margin:2px 0 0;font-size:11.5px}
.m .s .sc{display:inline-grid;place-items:center;min-width:30px;height:26px;border-radius:6px;background:#06101f;border:1px solid #233a66;color:#ffe9a8;font:600 17px "Bebas Neue",Oswald,sans-serif;letter-spacing:.04em;box-shadow:inset 0 1px 6px rgba(0,0,0,.6)}
.m .s .sc:empty{background:transparent;border-color:transparent;box-shadow:none}
.m .s.w{background:linear-gradient(90deg,rgba(52,211,153,.22),rgba(52,211,153,.04));box-shadow:inset 3px 0 0 var(--green)}
.m .s.w .sd{border-color:var(--green);color:var(--green)}.m .s.w .sc{color:#b9ffe0;border-color:#1e6b52}
.m .s.l .n{opacity:.45;text-decoration:none}.m .s.l .sc{opacity:.6}
.m.open{border-color:var(--red);box-shadow:0 0 0 1px var(--red),0 0 18px rgba(200,16,46,.35)}
.m.open .lab{background:linear-gradient(90deg,rgba(200,16,46,.55),rgba(200,16,46,.15));color:#fff}
.m.live{border-color:var(--gold);animation:live 2s ease-in-out infinite}
.m.live .lab{background:linear-gradient(90deg,rgba(255,209,102,.45),rgba(255,209,102,.1));color:#fff}
@keyframes live{0%,100%{box-shadow:0 0 0 1px var(--gold),0 0 8px rgba(255,209,102,.25)}50%{box-shadow:0 0 0 1px var(--gold),0 0 22px rgba(255,209,102,.55)}}
.m.bye{opacity:.35;filter:saturate(.4)}
.m .ft{font-size:11.5px;padding:6px 10px 8px;border-top:1px dashed rgba(255,209,102,.25)}
.ids a{border-radius:12px;background:linear-gradient(180deg,#183058,#122444);box-shadow:0 4px 10px rgba(0,0,0,.25)}
.ids b{font:600 20px "Bebas Neue",Oswald,sans-serif;background:#06101f;border:1px solid #233a66;border-radius:6px;padding:0 7px;color:#ffe9a8}
.pv{background:linear-gradient(90deg,rgba(255,209,102,.10),rgba(21,39,74,.6));border-radius:14px}
.rules{background:linear-gradient(180deg,rgba(21,39,74,.9),rgba(11,23,48,.9));border-radius:16px}
.rcard{background:rgba(6,16,31,.45);border-radius:12px}

/* ── Readability pass: clear sans for small text, bigger sizes, brighter secondary text, plain card faces ── */
:root{--muted:#c3cfe6}
body{font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.m{background:#15294f}
.m .s:nth-child(odd){background:transparent}
.m .lab{font:700 11.5px system-ui,sans-serif;letter-spacing:.05em;color:#dbe4f5}
.m .s{padding:8px 10px}
.m .s .n{font:600 15.5px/1.2 system-ui,sans-serif;color:#fff}
.m .s .n small{font:500 12.5px system-ui,sans-serif;color:var(--muted)}
.m .s .n small .cid{font-weight:700}
.m .s .sd{font:700 11.5px system-ui,sans-serif;color:#dbe4f5;width:24px;height:24px}
.m .s.l .n{opacity:.62}.m .s.l .n small{opacity:.9}
.m .tbd{color:#9fb0cf;font-weight:500}
.m .ft{font:600 12.5px system-ui,sans-serif}
.ids a.ko{opacity:.55;background:#0f1a30}.ids a.ko span,.ids a.ko b{text-decoration:line-through;text-decoration-color:rgba(200,16,46,.85);text-decoration-thickness:2px}.ids a.ko:hover{opacity:.9}
.ids em.rk{display:inline-block;background:#2a0f17;border:1px solid rgba(200,16,46,.6);color:#ffb3c0;border-radius:999px;padding:1px 8px;font:700 12px system-ui,sans-serif;text-decoration:none}.ids em.rk small{opacity:.75;font-weight:600}
.ids a.champ1{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold)}.ids a.champ1 em.rk{background:#3a2a05;border-color:var(--gold);color:var(--gold)}
.m.done{opacity:.6;filter:saturate(.6);transition:opacity .2s,filter .2s}.m.done:hover{opacity:1;filter:none}
.col.past .m.done{opacity:.38}.col.past .m.done:hover{opacity:1}.col.past h3{opacity:.5}
.cols .col.past{min-width:126px!important;max-width:150px;flex:0 0 auto}.cols .col.past .ms{gap:4px}
.col.past h3{font-size:9.5px!important;padding:2px 7px!important}
.col.past .m .lab,.col.past .m .ft,.col.past .m .s .sd,.col.past .m .s .n small,.col.past .byes span,.col.past .byes br{display:none!important}
.col.past .m .s{grid-template-columns:1fr 20px!important;gap:4px;padding:2px 6px!important}
.col.past .m .s .n{font-size:11px!important;line-height:1.25!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis}
.col.past .m .s .sc{height:16px!important;min-width:18px!important;font-size:12px!important;border-radius:4px}
.col.past .byes{font-size:10.5px;padding:4px 6px;max-width:150px}
.cols.shrunk .col:not(.past):not(.fold){flex:1 1 0}
.cols.shrunk.big .col:not(.past) .m .s .n{font-size:15px;white-space:normal;overflow:visible}
.sec.gf.hot{position:relative;overflow:hidden;border:2px solid var(--gold);padding:16px 18px 22px;animation:gfGlow 2.2s ease-in-out infinite alternate}
@keyframes gfGlow{from{box-shadow:inset 4px 0 0 var(--gold),0 0 18px rgba(255,209,102,.25)}to{box-shadow:inset 4px 0 0 var(--gold),0 0 46px rgba(255,209,102,.6)}}
.sec.gf.hot::after{content:"";position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,236,170,.16),transparent);animation:gfSheen 3.6s ease-in-out infinite;pointer-events:none}
@keyframes gfSheen{0%{left:-40%}60%,100%{left:120%}}
.sec.gf.hot h2{font-size:36px;text-shadow:0 0 18px rgba(255,209,102,.55);text-align:center}.sec.gf.hot h2::after{margin-left:auto;margin-right:auto}
.sec.gf.hot .cols{justify-content:center;overflow:visible}.sec.gf.hot .col{min-width:min(420px,90vw)}
.sec.gf.hot .m{border:2px solid var(--gold);box-shadow:0 0 22px rgba(255,209,102,.35)}.sec.gf.hot .m .s .n{font-size:20px}.sec.gf.hot .m .s .sc{font-size:22px;height:32px;min-width:38px}
@media(prefers-reduced-motion:reduce){.sec.gf.hot,.sec.gf.hot::after{animation:none}}.cols.shrunk.big .col:not(.past) .m .s{padding:6px 9px}
table.lb{border-collapse:collapse;width:100%;max-width:820px;font:14px system-ui,sans-serif}table.lb th{text-align:left;color:var(--muted);font-weight:600;font-size:12px;padding:6px 8px;border-bottom:1px solid #31497a}table.lb td{padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.06)}table.lb td i{color:var(--muted);font-style:normal;font-size:12px}table.lb td:nth-child(n+4){text-align:right}table.lb th:nth-child(n+4){text-align:right}
.cols.big{gap:22px}.cols.big .col{min-width:205px}.cols.big .ms{gap:8px}
.cols.big .m .lab{padding:3px 8px;font-size:10px}
.cols.big .m .s{padding:4px 8px;grid-template-columns:22px 1fr 30px}
.cols.big .m .s .n{font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cols.big .m .s .n small{display:inline;margin-left:6px;font-size:11px}
.cols.big .m .s .sd{width:20px;height:20px;font-size:10px}.cols.big .m .s .sc{height:22px;min-width:26px;font-size:15px}
.cols.big .m .ft{font-size:11px;padding:4px 8px 6px}
.cols.big .col:not(:last-child) .m::after{right:-23px;width:22px}.cols.big .col:not(:first-child) .m::before{left:-23px;width:11px}
.col.fold+.col .m::before{display:none}
.byes{font:500 12px system-ui,sans-serif;color:var(--muted);background:rgba(255,255,255,.03);border:1px dashed #31497a;border-radius:10px;padding:7px 9px;margin:0 0 8px;max-width:260px}.byes b{color:var(--gold)}
.byes span{display:inline-block;background:#0b1730;border:1px solid #31497a;border-radius:999px;padding:1px 8px;margin:4px 4px 0 0;color:#dbe4f5;font-weight:600}
.col h3{font:800 11.5px system-ui,sans-serif;letter-spacing:.07em}
.ids a span{font:600 15px system-ui,sans-serif}.ids i{font-size:12.5px}.ids em{font:700 12.5px system-ui,sans-serif}
.meta{font-size:14.5px}
.pv{font-size:16px}.pv span{font-size:14.5px}
.rcard li{font-size:15px;line-height:1.45}.rcard h3{font:700 16px system-ui,sans-serif}
.when span{font-size:14px}
.btn{font:700 13.5px system-ui,sans-serif}
@media(max-width:640px){h1{font-size:40px}.col{min-width:216px}.sec.wb,.sec.lb,.sec.gf{margin:8px 8px;padding:10px}}

/*KIT_CSS*/
/* ── Ballpark theme for the SBTC page kit, and v2.54 layout refinements ── */
:root{--k-panel:#13264b;--k-field:#0a1630;--k-edge:#2e4675;--k-line:rgba(255,255,255,.09);--k-ink:#f6f0e2;--k-muted:#b9c6df;--k-accent:#ffd166;--k-go:#d4163a;--k-ok:#34d399;--k-link:#ffd166;--k-code:#ffe9a8;
  --k-bar:rgba(10,22,48,.88);--k-barink:#fff;--k-barmuted:#c3cfe6;--k-chip:rgba(255,255,255,.07);--k-chipink:#e6edf9;--k-chipedge:#3a5488}
body{padding-bottom:84px}
header{display:block;margin:10px auto 4px;max-width:900px;padding:14px 18px 16px}header::before{opacity:.45}
@media(max-width:700px){header{margin:8px 8px 4px}header::after{display:none}}
h1{font-size:44px;line-height:.98}h1 small{font-size:12px;letter-spacing:.18em;margin-bottom:6px;opacity:.9}
.hbtn{margin-top:12px;display:flex;gap:8px;flex-wrap:wrap}
.sec h2{font-size:28px}
.todo{margin:10px 16px;padding:12px 16px 16px;border-radius:16px;border:1px solid #2b4170;background:linear-gradient(180deg,rgba(21,39,74,.85),rgba(11,23,48,.85));box-shadow:inset 4px 0 0 var(--red)}
.tl{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}.tl .m::before,.tl .m::after{display:none!important}
.m.me{outline:3px solid var(--k-ok);outline-offset:2px}.m.me .lab::after{content:"⭐ YOURS";color:var(--k-ok);margin-left:auto}
.m .lab{display:flex}
.swipe{display:none;font:600 12.5px system-ui,sans-serif;color:var(--muted);margin:-2px 0 8px}
.cols{scroll-snap-type:x proximity;padding-right:24px}.col{scroll-snap-align:start}
details.pvb{margin:10px 16px}details.pvb>summary{cursor:pointer;list-style:none;font:700 16px system-ui,sans-serif;background:var(--panel);border:1px dashed var(--gold);border-radius:14px;padding:12px 16px}details.pvb>summary::-webkit-details-marker{display:none}details.pvb>summary span{color:var(--muted);font-weight:500;font-size:14px}
details.pvb[open]>summary{margin-bottom:8px}details.pvb .sec.wb,details.pvb .sec.lb,details.pvb .sec.gf{margin:10px 0}
.rules summary h2{font-size:26px}
@media(max-width:700px){.k-bar b{display:none}}
.lgbar{display:flex;gap:6px;max-width:900px;margin:10px auto 0;padding:5px;border-radius:16px;background:var(--k-field);border:1px solid var(--k-edge)}
.lgbar button{flex:1;cursor:pointer;border:0;border-radius:12px;padding:10px 8px;background:transparent;color:var(--k-muted);font:800 15.5px/1.2 system-ui,sans-serif}
.lgbar button small{display:block;font:600 12px system-ui,sans-serif;margin-top:3px;opacity:.85}
.lgbar button.on{background:var(--k-accent);color:#1b1300;box-shadow:0 4px 12px rgba(0,0,0,.3)}
@media(max-width:700px){.lgbar{margin:8px 8px 0}}
.rules summary span{display:block;margin:4px 0 0}
@media(max-width:700px){h1{font-size:32px}.sec h2{font-size:24px}.rules summary h2{font-size:22px}.swipe{display:block}.todo{margin:8px;padding:12px}details.pvb{margin:8px}
  .ids{flex-direction:column}.ids a{justify-content:space-between}}
/* ===== Now bar, views, round pills, folds, airing pulse, just in, Start pills, star chips (same family as the Club Kit's tournament page) ===== */
.nb{position:sticky;top:46px;z-index:15;display:flex;gap:6px;flex-wrap:wrap;padding:9px 22px;background:var(--bg)}
.nb button,.nb a{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;font:700 13px Oswald,system-ui,sans-serif;background:var(--panel);border:1px solid var(--edge);color:var(--ink);cursor:pointer;white-space:nowrap;text-decoration:none}
.nb .me{background:var(--gold);color:#1b1300;border-color:var(--gold)}.nb .lv{border-color:var(--red);color:#fecaca}.nb a.go{background:var(--green);color:#04210f;border-color:var(--green);box-shadow:0 0 0 3px rgba(52,211,153,.25)}
.dt{width:8px;height:8px;border-radius:50%;background:var(--red);animation:pls 1.4s infinite}.dt.off{animation:none;background:#64748b}
@keyframes pls{0%{box-shadow:0 0 0 0 rgba(200,16,46,.75)}70%{box-shadow:0 0 0 7px rgba(200,16,46,0)}100%{box-shadow:0 0 0 0 rgba(200,16,46,0)}}
.vw{display:flex;gap:6px;padding:4px 22px 10px}.vw button{flex:1;max-width:220px;padding:9px 0;border-radius:10px;font:700 14px Oswald,system-ui,sans-serif;background:var(--panel);border:1px solid var(--edge);color:var(--muted);cursor:pointer}
.vw button.on{background:var(--red);border-color:var(--red);color:#fff}
.vw button.odt{flex:0 0 auto;padding:9px 12px}.vw button.odt.on{background:var(--gold,#ffd166);border-color:var(--gold,#ffd166);color:#1b1300}
.odds{margin-top:8px;padding:8px;border-radius:10px;background:rgba(255,209,102,.07);border:1px dashed rgba(255,209,102,.45);font:600 13px system-ui,sans-serif}
.odds .orow{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px}.col .odds .orow{grid-template-columns:1fr}
@media(max-width:700px){.odds{font-size:14px;padding:8px 7px}.odds .orow{grid-template-columns:1fr}.odds .ob{padding:9px 10px;white-space:normal}.odds .ok{font-size:12.5px}}.odds .ok{grid-column:1/-1;font-size:12px;color:var(--muted);letter-spacing:.02em}
.odds .ob{display:flex;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:8px;background:var(--panel);border:1px solid var(--edge);color:var(--ink,#fff);text-decoration:none;white-space:nowrap;overflow:hidden}
.odds a.ob:hover{border-color:var(--gold,#ffd166)}.odds .ob b{color:#ffd166}.odds .otip{font-size:11.5px;opacity:.7;font-weight:500}.odds .on2{font-size:12.5px;opacity:.8}
.rp{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.rp button{padding:5px 11px;border-radius:999px;font:700 12px Oswald,system-ui,sans-serif;background:var(--panel);border:1px solid var(--edge);color:var(--muted);cursor:pointer}
.rp button.on{background:var(--gold);color:#1b1300;border-color:var(--gold)}.rp button small{opacity:.75}
.cols .col.fc,.cols.shrunk .col.fc,.cols.big .col.fc{min-width:44px!important;width:44px!important;max-width:44px!important;flex:0 0 44px!important;justify-content:flex-start;padding:0!important;background:none!important;border:0!important}.col.fc button{writing-mode:vertical-rl;transform:rotate(180deg);padding:12px 7px;border-radius:10px;background:transparent;border:1px dashed var(--edge);color:var(--muted);font:700 12px Oswald,system-ui,sans-serif;cursor:pointer;white-space:nowrap}
.col.fc button b{color:var(--ink)}
.tg{display:inline-flex;align-items:center;gap:5px;font:700 10.5px system-ui,sans-serif;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.12);color:var(--ink);letter-spacing:.03em}
.tg.l{background:#7f1d1d;color:#fecaca}.tg.j{background:#14532d;color:#bbf7d0}
.m.just{border-color:var(--green);box-shadow:0 0 0 3px rgba(52,211,153,.2),0 0 18px rgba(52,211,153,.3)}
.m.me{border-color:var(--gold);box-shadow:0 0 0 2px var(--gold)}
.pls{display:flex;flex-wrap:wrap;gap:6px;padding:6px 9px 8px;background:rgba(255,209,102,.07);border-top:1px solid rgba(255,209,102,.25)}
.pl{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:999px;background:var(--gold);color:#1b1300!important;text-decoration:none;font:700 12.5px system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3)}
.pl.wait{background:transparent;color:var(--muted)!important;border:1px dashed var(--edge);box-shadow:none}
.stc{display:inline-block;margin-left:5px;padding:0 6px;border-radius:999px;background:rgba(255,209,102,.16);color:var(--gold);font:700 10.5px system-ui,sans-serif;vertical-align:1px}
.path{margin:0 22px 12px;background:var(--panel);border:2px solid var(--gold);border-radius:14px;padding:12px 14px}
.path h3{margin:0 0 8px;font:700 13px Oswald,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--gold)}
.path div{display:flex;gap:10px;margin:4px 0;font-size:14px}.path i{font-style:normal;font-weight:700;min-width:58px}.path .g{color:var(--green)}.path .r{color:#f87171}
.runs{display:flex;flex-wrap:wrap;gap:12px;padding:0 22px 12px}.runs .m{width:240px}
.vempty{margin:0 22px 14px;padding:14px;border:1px dashed var(--edge);border-radius:12px;color:var(--muted)}
@media(max-width:640px){.nb{padding:8px 12px;top:44px;flex-wrap:nowrap;overflow-x:auto}.rp{flex-wrap:nowrap;overflow-x:auto;padding-bottom:2px}.rp button,.nb button,.nb a{flex:none}.vw{padding:4px 12px 10px}.path{margin:0 12px 12px}.runs{padding:0 12px 12px}.runs .m{width:100%}.vempty{margin:0 12px 14px}}
</style></head><body><div id="app"></div>
<script>
var D=__DATA__;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function etWhen(ms,o,noLocal){var d=new Date(ms);if(!ms||isNaN(d))return'';var J=function(){var r={};for(var i=0;i<arguments.length;i++)for(var k in arguments[i])r[k]=arguments[i][k];return r},c={hour:'numeric',minute:'2-digit'},et,h,ed,hd;var P='';try{P=localStorage.getItem('sbx-tz')||''}catch(e){}if(P){try{return d.toLocaleString([],J(o||{},c,P==='auto'?{}:{timeZone:P},{timeZoneName:'short'}))}catch(e){}}try{et=d.toLocaleString([],J(o||{},c,{timeZone:'America/New_York'}));ed=d.toLocaleDateString('en-CA',{timeZone:'America/New_York'})}catch(e){return d.toLocaleString([],J(o||{},c,{timeZoneName:'short'}))}h=d.toLocaleString([],J(o||{},c));hd=d.toLocaleDateString('en-CA');if(noLocal||h===et)return et+' ET';return et+' ET ('+d.toLocaleString([],J(hd===ed?{}:{weekday:'short'},c,{timeZoneName:'short'}))+')'}
function t(ms){return etWhen(ms,{weekday:'short'})}
function side(c,bye,m,isA){
  if(bye)return '<div class="s"><span class="sd"></span><span class="n tbd">bye</span><span></span></div>';
  if(!c)return '<div class="s"><span class="sd"></span><span class="n tbd">TBD</span><span></span></div>';
  if(c.open)return '<div class="s openspot"><span class="sd">'+c.s+'</span><span class="n tbd">Open spot</span><span></span></div>';
  var cls=m.w?(m.w===c.id?' w':' l'):'',sc=m.sc&&m.w?(m.w===c.id?m.sc[0]:m.sc[1]):'';
  return '<div class="s'+cls+'"><span class="sd">'+(c.s||'')+'</span><span class="n"'+(c.id>0&&c.n?' title="'+esc(c.n)+'"':'')+'>'+esc(onm(c))+'<small>'+(c.id>0?'<a class="cid" href="https://play.smallball.com/#/team/'+esc(c.id)+'" target="_blank" title="Open on SmallBall">ID '+esc(c.id)+'</a>':'')+'</small>'+(c.st!==''&&c.st!=null?'<span class="stc">'+esc(c.st)+'★</span>':'')+'</span><span class="sc">'+sc+'</span></div>';
}
// ✨ Just in: a result this browser hadn't seen yet glows for 10 minutes (the first visit just takes stock).
var JS=(function(){try{return JSON.parse(sessionStorage.getItem('sbtc_ji_'+(D.name||''))||'null')}catch(e){return null}})();
function justIn(m){if(!m.w||m.bye||m.v)return false;var now=Date.now(),first=!JS;if(first)JS={};if(!(m.id in JS))JS[m.id]=JS.__seeded?now:0;return JS[m.id]&&now-JS[m.id]<600000}
function jsSave(){if(!JS)return;JS.__seeded=1;try{sessionStorage.setItem('sbtc_ji_'+(D.name||''),JSON.stringify(JS))}catch(e){}}
// ▶ Start pills for an open match (yours first); slow pitch: one per club, each club starts its own game.
function startPills(m){
  if(!m.open||m.w||!m.a||!m.z||!(m.a.id>0)||!(m.z.id>0))return '';
  var lk=function(x,y){return 'https://play.smallball.com/?sbx_as='+x.id+'#/team/'+y.id},P=[];
  if(D.pace==='slowpitch'){[[m.a,m.z,'A'],[m.z,m.a,'B']].forEach(function(q){var L=(m.sp||{})[q[2]];
      P.push(L?'<span class="pl wait">'+esc(onm(q[0]))+': '+(L.aired?'✅ '+L.ra+'–'+L.rb:'📡 played')+(L.g?' · <a href="https://play.smallball.com/training?watch='+esc(L.g)+'" target="_blank">📺 watch</a>':'')+'</span>':'<a class="pl" target="_blank" href="'+esc(lk(q[0],q[1]))+'">▶ '+esc(onm(q[0]))+' starts</a>')});}
  else if(!m.live){P.push('<a class="pl" target="_blank" href="'+esc(lk(m.a,m.z))+'">▶ Start as '+esc(onm(m.a))+'</a>');P.push('<a class="pl" target="_blank" href="'+esc(lk(m.z,m.a))+'">▶ Start as '+esc(onm(m.z))+'</a>');}
  if(ME&&has(m,ME))P.sort(function(a,b){return (b.indexOf('sbx_as='+ME+'#')>=0?1:0)-(a.indexOf('sbx_as='+ME+'#')>=0?1:0)});
  return P.length?'<div class="pls">'+P.join('')+'</div>':'';
}
function box(m,full){
  var st=m.v?'':m.bye?'':m.w?(m.how==='no-show'?'No-show: higher seed on':m.how==='organizer'?'Settled by the organizer':m.how==='tie'?'Tie: higher seed on':''):m.live?'📡 Game found · result once it airs':m.flag?'Waiting on the organizer':m.open?(m.dl?'🔴 Open · play by '+t(m.dl):'🔴 Open · play when you can'):'';
  var pills=startPills(m),ji=justIn(m);
  if(pills){st=m.live?'📡 Game found · result once it airs':(m.dl?'🔴 '+(D.pace==='slowpitch'?'Round closes ':'Play by ')+t(m.dl):'🔴 Open · play when you can');}
  else if(D.pace==='slowpitch'&&m.open&&!m.w&&m.a&&m.z&&m.a.id>0&&m.z.id>0){var sl2=function(x,y){return '<a class="cid" href="https://play.smallball.com/?sbx_as='+esc(x.id)+'#/team/'+esc(y.id)+'" target="_blank">start</a>'};st=(m.dl?'🔴 Round closes '+t(m.dl):'🔴 Open')+'<br>'+esc(onm(m.a))+'’s game: '+legTxt(m,true)+(m.sp&&m.sp.A?'':' · '+sl2(m.a,m.z))+'<br>'+esc(onm(m.z))+'’s game: '+legTxt(m,false)+(m.sp&&m.sp.B?'':' · '+sl2(m.z,m.a));}
  else if(m.open&&!m.live&&!m.w&&m.a&&m.z&&m.a.id>0&&m.z.id>0){var sl=function(x,y){return '<a class="cid" href="https://play.smallball.com/?sbx_as='+esc(x.id)+'#/team/'+esc(y.id)+'" target="_blank">'+esc(onm(x))+'</a>'};st+='<br>▶ Start it from either side: '+sl(m.a,m.z)+' · '+sl(m.z,m.a);}
  var ft=m.g?(st?st+' · ':'')+'<a href="https://play.smallball.com/training?watch='+esc(m.g)+'" target="_blank">📺 game '+esc(m.g)+'</a>':st;
  var tag=ji?'<span class="tg j">✨ JUST IN</span>':m.live&&!m.w?'<span class="tg l"><i class="dt"></i>AIRING</span>':'';
  return '<div id="m-'+esc(m.id)+'" class="m'+(ME&&has(m,ME)?' me':'')+(m.w&&!m.bye?' done':'')+(m.live?' live':m.open?' open':'')+(ji?' just':'')+(m.byeA||m.byeZ?' bye':'')+'"><div class="lab"><span>'+esc(full?(m.l||m.id):(((m.l||m.id).split(' · ')[1])||m.l||m.id))+'</span>'+tag+'</div>'+side(m.a,m.byeA,m,true)+side(m.z,m.byeZ,m,false)+(ft?'<div class="ft">'+ft+'</div>':'')+pills+(ODDS?oddsStrip(m):'')+'</div>';
}
var OPEN={};
function cols(list,name,key){
  var rs={};list.forEach(function(m){(rs[m.r]=rs[m.r]||[]).push(m)});
  var RK=Object.keys(rs).sort(function(a,b){return a-b}),cur=RK.filter(function(r){return rs[r].some(function(m){return !m.w&&!m.v&&!m.bye})})[0],last=RK[RK.length-1];
  var pill=key&&RK.length>1?'<div class="rp">'+RK.map(function(r){var ms=rs[r].filter(function(m){return !m.v&&!m.bye});if(!ms.length)return '';
    return '<button type="button" data-rp="'+key+r+'"'+(r===cur?' class="on"':'')+'>'+esc(name(r,ms))+' <small>'+ms.filter(function(m){return m.w}).length+'/'+ms.length+'</small></button>'}).join('')+'</div>':'';
  var big=list.length>=15,anyPast=false;
  var inner=Object.keys(rs).sort(function(a,b){return a-b}).map(function(r){
    var byes=[],wait=[],ms=rs[r].filter(function(m){
      if(D.lbHold&&m.b==='L'&&+r===1){[m.a,m.z].forEach(function(c){if(c&&c.id>0)wait.push(c)});return false}
      if(m.v||(m.bye&&m.byeA&&m.byeZ)||(m.b==='L'&&(m.byeA||m.byeZ)))return false;
      var oa=m.byeA||(m.a&&m.a.open),oz=m.byeZ||(m.z&&m.z.open);
      if(m.b==='W'&&+r===1&&(oa||oz)){var c=oa?m.z:m.a;if(c&&!c.open)byes.push(c);return false}
      return true});
    if(wait.length)return '<div class="col fold"><h3>'+esc(name(r,rs[r]))+'</h3><div class="byes"><b>'+wait.length+' dropped so far</b>: paired up by stars (low with low) once the last play-in game is done<br>'+wait.map(function(c){return '<span>'+esc(onm(c))+(c.st!==''&&c.st!=null?' · '+esc(c.st)+'★':'')+'</span>'}).join('')+'</div></div>';
    if(!ms.length&&!byes.length)return'';
    var bl=byes.length?'<div class="byes"><b>'+byes.length+' bye'+(byes.length===1?'':'s')+'</b> straight to the next round'+(D.matches?'':' (until more clubs sign up)')+(ms.length?'; the lowest-star clubs play in':'')+'<br>'+byes.sort(function(a,b){return (a.s||99)-(b.s||99)}).map(function(c){return '<span>'+(c.s?'#'+esc(c.s)+' ':'')+esc(onm(c))+'</span>'}).join('')+'</div>':'';
    var past=ms.length&&ms.every(function(m){return m.w});if(past)anyPast=true;
    if(key&&past&&r!==cur&&r!==last&&!OPEN[key+r]&&!bl)return '<div class="col fc" id="r-'+key+r+'"><button type="button" data-ro="'+key+r+'" title="Show this round">▸ <b>'+esc(name(r,ms))+'</b> · '+ms.length+'/'+ms.length+' done</button></div>';
    return '<div'+(key?' id="r-'+key+r+'"':'')+' class="col'+(byes.length?' fold':'')+(past?' past':'')+'"><h3>'+(byes.length&&ms.length?'Play-in games':esc(name(r,ms.length?ms:rs[r])))+'</h3>'+bl+'<div class="ms">'+ms.map(function(m){return box(m)}).join('')+'</div></div>'}).join('');
  return pill+'<div class="cols'+(big?' big':'')+(anyPast?' shrunk':'')+'">'+inner+'</div>';
}
// 🎰 Odds mode: the Hill sportsbook's lines on each match card (off to start, remembered in this browser).
var ODDS=(function(){try{return localStorage.getItem('sbtc_odds')==='1'}catch(e){return false}})(),TBL=null,BLK=null,ODT=0;
var SLUG=(location.pathname.match(/\\/t\\/([^\\/]+)/)||[])[1]||'';
function loadOdds(){fetch('../../hill/board.json?t='+Date.now()).then(function(r){return r.json()}).then(function(H){TBL={};(H.tourLines||[]).forEach(function(L){if(L.slug===SLUG)(TBL[L.mid]=TBL[L.mid]||[]).push(L)});BLK=H.betLink||null;render()}).catch(function(){TBL={};render()})}
function setOdds(on){ODDS=on;try{localStorage.setItem('sbtc_odds',on?'1':'0')}catch(e){}clearInterval(ODT);if(on){loadOdds();ODT=setInterval(loadOdds,120000)}render()}
function oddsStrip(m){
  if(m.w||m.v||m.bye)return '';
  if(!TBL)return '<div class="odds"><span class="on2">🎰 loading odds…</span></div>';
  var Ls=TBL[m.id];if(!Ls||!Ls.length)return m.open&&m.a&&m.z?'<div class="odds"><span class="on2">🎰 Betting closed for now (a game is in progress)</span></div>':'';
  var fo=function(o){o=+o;return o>0?'+'+o:'−'+Math.abs(o)},bl=function(x){var u=BLK?BLK.url+'?usp=pp_url&'+BLK.action+'='+encodeURIComponent(BLK.actionVal)+'&'+BLK.bet+'='+encodeURIComponent(x.lab):'';var xn=onm(x);var nm=esc(xn.length>26?xn.slice(0,25)+'…':xn);return u?'<a class="ob" target="_blank" rel="noopener" href="'+esc(u)+'" title="Bet this on the Master Form">'+nm+' <b>'+fo(x.odds)+'</b></a>':'<span class="ob">'+nm+' <b>'+fo(x.odds)+'</b></span>'};
  return '<div class="odds">'+Ls.map(function(L){return '<div class="orow"><span class="ok">'+(L.mk==='TLEG'?'🎯 '+esc(L.starter.length>16?L.starter.slice(0,15)+'…':L.starter)+'’s game':'🏆 Match'+(L.note?' · '+esc(L.note):''))+'</span>'+bl(L.side.a)+bl(L.side.z)+'</div>'}).join('')+'<div class="otip">Club Bucks from your Hill wallet · tap to bet, or <code>/bet</code> in Discord · bet on yourself = extra juice, never against yourself</div></div>';
}
if(ODDS){loadOdds();ODT=setInterval(loadOdds,120000)}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-odds]'):null;if(b)setOdds(!ODDS)});
// ⭐ Mine / 🔴 Live / 🗂️ Full bracket
var VIEW=(function(){try{return sessionStorage.getItem('sbtc_view')||''}catch(e){return ''}})();
function viewOf(){if(VIEW)return VIEW;return ME&&!D.done&&D.matches&&D.matches.some(function(m){return has(m,ME)&&!m.w&&!m.v&&!m.bye})?'mine':'full'}
function setView(v){VIEW=v;try{sessionStorage.setItem('sbtc_view',v)}catch(e){}render();var el=document.getElementById('vw');if(el)el.scrollIntoView({block:'start'})}
function nowBar(){
  var R=D.matches.filter(function(m){return !m.v&&!m.bye}),lv=R.filter(function(m){return m.live&&!m.w}),op=R.filter(function(m){return m.open&&!m.live&&!m.w}),dn=R.filter(function(m){return m.w}).length;
  var my=ME&&R.filter(function(m){return has(m,ME)&&!m.w&&(m.open||m.live)})[0],go='';
  if(my&&my.open&&!my.live&&my.a&&my.z){var isA=my.a.id===ME,opp=isA?my.z:my.a,L=(my.sp||{})[isA?'A':'B'];if(!(D.pace==='slowpitch'&&L))go='<a class="go" target="_blank" href="https://play.smallball.com/?sbx_as='+ME+'#/team/'+esc(opp.id)+'">▶ Play now vs '+esc(onm(opp))+'</a>'}
  return '<div class="nb">'+go+(my?'<button type="button" class="me" data-jump="m-'+esc(my.id)+'">⏱ Your match'+(my.dl&&!my.live?' · '+cnt(my.dl):my.live?' · airing':'')+'</button>':'')+
    '<button type="button" class="lv" data-v="live"><i class="dt'+(lv.length?'':' off')+'"></i>'+lv.length+' airing</button><button type="button" data-v="live">⏱ '+op.length+' open</button>'+
    '<button type="button" data-v="full">✅ '+dn+'/'+R.length+' done</button>'+(D.champ?'<button type="button" data-v="full">👑 '+esc(onm(D.champ))+'</button>':'')+'</div>'+
    '<div class="vw" id="vw">'+[['mine','⭐ My games'],['live','🔴 Live'],['full','🗂️ Full bracket']].map(function(x){return '<button type="button" data-v="'+x[0]+'"'+(viewOf()===x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+(D.done||D.fmt==='scramble'?'':'<button type="button" class="odt'+(ODDS?' on':'')+'" data-odds="1" title="Show the Hill sportsbook odds on every match">🎰 Odds '+(ODDS?'on':'off')+'</button>')+'</div>';
}
// Where your open match's winner and loser go next ("WR1M2:L" style links in the bracket data).
function nextOf(m,take){var k=m.id+':'+take,nx=D.matches.filter(function(x){return (x.fa===k||x.fz===k)&&!x.v})[0];if(!nx)return '';
  var oth=nx.fa===k?nx.z:nx.a,ok=nx.fa===k?nx.fz:nx.fa,opp='';
  if(oth&&oth.id>0)opp='<b>'+esc(onm(oth))+'</b>';else if(ok){var q=ok.split(':'),src=D.matches.filter(function(x){return x.id===q[0]})[0];if(src&&src.a&&src.z&&src.a.id>0&&src.z.id>0)opp='<b>'+esc(onm(src.a))+'</b> or <b>'+esc(onm(src.z))+'</b>'+(q[1]==='L'?' (the loser)':'');else if(src)opp=(q[1]==='L'?'the loser of ':'the winner of ')+esc(src.l||src.id)}
  return esc(rnd(nx)||nx.l||nx.id)+(opp?' vs '+opp:'')}
function mineView(){
  if(!ME)return '<div class="vempty">Pick your club in the box above and this tab shows your match, where a win or a loss takes you, and your run so far.</div>';
  var M=D.matches.filter(function(m){return has(m,ME)&&!m.v&&!m.bye}),cur=M.filter(function(m){return !m.w&&(m.open||m.live||m.flag)})[0]||M.filter(function(m){return !m.w})[0],h='';
  var links=D.matches.some(function(x){return x.fa||x.fz});
  if(cur&&!links)h+='<div class="runs">'+box(cur,true)+'</div>';
  else if(cur){var wn=nextOf(cur,'W'),ls=nextOf(cur,'L');h+='<div class="path"><h3>Your path · '+esc(rnd(cur)||'next match')+'</h3>'+(wn?'<div><i class="g">Win →</i><span>'+wn+'</span></div>':(D.matches.some(function(x){return x.fa||x.fz})?'<div><i class="g">Win →</i><span>'+(cur.b==='F'?'👑 champion':'you move on')+'</span></div>':''))+(D.matches.some(function(x){return x.fa||x.fz})?'<div><i class="r">Lose →</i><span>'+(ls||'you\u2019re out')+'</span></div>':'')+'</div>'+'<div class="runs">'+box(cur,true)+'</div>';}
  else h+='<div class="vempty">'+(D.done?'The tournament is over.':'No match of yours is open right now. It shows up here the moment your next one is set.')+'</div>';
  var run=M.filter(function(m){return m.w});if(run.length)h+='<div class="sec" style="padding-bottom:0"><h2 class="bb">Your run · '+run.length+' played</h2></div><div class="runs">'+run.map(function(m){return box(m,true)}).join('')+'</div>';
  return h;
}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-v],[data-ro],[data-rp],[data-jump]'):null;if(!b)return;
  if(b.dataset.v){setView(b.dataset.v);return}
  if(b.dataset.ro){OPEN[b.dataset.ro]=1;render();var c=document.getElementById('r-'+b.dataset.ro);if(c)c.scrollIntoView({inline:'center',block:'nearest'});return}
  if(b.dataset.rp){var k=b.dataset.rp;if(!document.querySelector('#r-'+k+' .m'))OPEN[k]=1;if(viewOf()!=='full'){VIEW='full'}render();var el=document.getElementById('r-'+k);if(el)el.scrollIntoView({inline:'start',block:'nearest',behavior:'smooth'});return}
  if(b.dataset.jump){if(viewOf()==='live'||!document.getElementById(b.dataset.jump)){VIEW='mine';render()}var j=document.getElementById(b.dataset.jump);if(j)j.scrollIntoView({block:'center',behavior:'smooth'})}});
// Bring the rounds still being played into view: each bracket row scrolls to its first unfinished round.
function focusLive(){
  var cs=document.querySelectorAll('.cols');for(var i=0;i<cs.length;i++){var c=cs[i];if(c.scrollWidth<=c.clientWidth+4)continue;
    var live=c.querySelector('.col:not(.past)');if(live)c.scrollLeft=Math.max(0,c.scrollLeft+live.getBoundingClientRect().left-c.getBoundingClientRect().left-160)}
}
//KIT_JS
function fmtOf(){return D.fmt||(D.preview&&D.preview.fmt)||'double'}
function paceChip(){return D.pace==='slowpitch'?'🐢 Slow Pitch':D.noClock?'⚡ Quick Draw':'⏱ '+(D.waveMin||60)+'-min windows'}
function allClubs(){return (D.matches?(D.seeds||[]):(D.entrants||[])).filter(function(c){return c&&c.id>0})}
function has(m,id){return !!id&&((m.a&&m.a.id===id)||(m.z&&m.z.id===id))}
function legTxt(m,isA){var L=m.sp||{},x=isA?L.A:L.B;return !x?'⏳ Not played yet':x.aired?'✅ Final · '+x.ra+'–'+x.rb:'📡 Played · score posts once it airs'+(x.g?' · <a href="https://play.smallball.com/training?watch='+esc(x.g)+'" target="_blank">📺 Watch it live</a>':'')}
function mine(){
  if(!ME)return '';var me=allClubs().filter(function(c){return c.id===ME})[0];
  if(!me)return '<div class="mine"><b>That club isn’t in this one.</b> '+(D.matches?'':'Sign it up with <code>/signup</code> in Discord.')+' '+changeLink()+'</div>';
  var h='<div class="mine"><div class="mh">'+esc(me.n)+(me.s?'<i>#'+esc(me.s)+' seed</i>':'')+changeLink()+'</div>';
  if(!D.matches)return h+'<p>✅ <b>You’re in.</b> The bracket draws '+(D.signupClose?t(D.signupClose):'when sign-ups close')+'. Watch Discord for your tag when Round 1 opens'+(D.start?' ('+t(D.start)+')':'')+'.</p></div>';
  if(D.champ&&D.champ.id===ME)return h+'<p>👑 <b>Champion!</b> You won the '+esc(D.name)+'.</p></div>';
  var M=D.matches.filter(function(m){return has(m,ME)&&!m.v&&!m.bye&&!m.w});
  var now=M.filter(function(m){return m.open||m.live||m.flag})[0];
  if(now){var isA=now.a&&now.a.id===ME,opp=isA?now.z:now.a;
    h+='<p class="mlab">'+esc(rnd(now)||'Your match')+' · vs <b>'+esc(onm(opp))+'</b>'+(opp.id>0?' · ID '+esc(opp.id):'')+'</p>';
    if(now.flag)return h+'<p>🧑‍⚖️ <b>Waiting on the organizer</b> to settle this one.</p></div>';
    if(D.pace==='slowpitch'){var mineG=(now.sp||{})[isA?'A':'B'];
      h+='<div class="legs"><div><span>Your game</span>'+legTxt(now,isA)+'</div><div><span>Their game</span>'+legTxt(now,!isA)+'</div></div>';
      h+=!mineG?'<p class="do">👉 <b>Your move:</b> start your one BigLeague game against them. Total runs over both games wins.</p>'+playBtn(me,opp,'Start your game'):'<p class="do">✅ <b>You’ve played your game.</b> Now it’s on them. The match is decided once both games air.</p>';
      return h+(now.dl?'<p class="k-sub">Round closes '+t(now.dl)+' · '+cnt(now.dl)+' left. Skip your game and you’re out.</p>':'')+'</div>';}
    if(now.live)return h+'<p class="do">📡 <b>Your game was found.</b> The result posts once it airs (no spoilers).</p>'+(now.g?'<a class="k-btn alt" href="https://play.smallball.com/training?watch='+esc(now.g)+'" target="_blank">📺 Watch game '+esc(now.g)+'</a>':'')+'</div>';
    return h+'<p class="do">👉 <b>Your move: play them now.</b> Either club can start the game. Sort out who in Discord, then hit Play (not Exhibition).</p>'+playBtn(me,opp,'Start the game')+(now.dl?'<p class="k-sub">Play by '+t(now.dl)+' · '+cnt(now.dl)+' left.</p>':'')+'</div>';}
  var out=(D.out||[]).filter(function(r){return r.id===ME})[0];
  if(out)return h+'<p>🥊 <b>You’re out.</b> Finished #'+out.place+' of '+allClubs().length+' · went out in the '+esc(out.how)+' · '+out.w+'-'+out.l+'.</p>'+(D.done?'':'<p class="k-sub">Stick around and cheer: results post in Discord as they air.</p>')+'</div>';
  if(M[0])return h+'<p>⏳ <b>Waiting for your next opponent</b> ('+esc(rnd(M[0]))+'). You get tagged in Discord the moment it opens'+(D.pace==='slowpitch'?' (with 24 hours from then)':'')+'.</p></div>';
  return h+'<p>Nothing to play right now. Check back soon.</p></div>';
}
function leagueBar(){var L=D.leagues;if(!L||L.length<2)return '';
  return '<div class="lgbar" role="tablist">'+L.map(function(x){return '<button data-s="'+esc(x.slug)+'" onclick="league(this.dataset.s)" class="'+(x.n===D.name?'on':'')+'">'+(x.minor?'🌱 Minor League':'⚾ Major League')+'<small>'+esc(x.stars)+(x.clubs!=null?' · '+x.clubs+' in':'')+'</small></button>'}).join('')+'</div>'}
function league(sl){if(typeof SRC==='undefined')return;
  SRC=SRC.map(function(u){var i=u.indexOf('docs/t/');if(i>=0){var j=u.indexOf('/bracket.json',i);return u.slice(0,i)+'docs/t/'+sl+u.slice(j)}return '../'+sl+'/bracket.json'});
  last='';try{history.replaceState(null,'','#league='+sl)}catch(e){}load();}
function bothNote(){var L=D.leagues;if(!L||L.length<2)return '';var maj=L.filter(function(x){return !x.minor})[0];
  return '<div class="k-sub">⚾🌱 Two leagues share this channel, and <b>6★-and-under clubs can play in both</b>. <code>/signup</code> puts them in the Minor League first'+(maj?'; add <code>tournament:'+esc(maj.n)+'</code> to enter the Major League too':'')+'.</div>'}
setTimeout(function(){var m=/league=([a-z0-9-]+)/i.exec(location.hash);if(m&&typeof SRC!=='undefined'&&SRC[0].indexOf('/'+m[1]+'/')<0)league(m[1])},0);
function nowPanel(){
  if(!D.matches){var cl=D.signupClose,open=!cl||cl>Date.now();
    return '<section class="now su" id="now">'+nowHead(open?'Sign-ups are open'+(cl?' <em>closes in '+cnt(cl)+'</em>':''):'Sign-ups are closed · the bracket is drawing')+
      '<div class="nt">How to get in</div>'+steps([
      '<b>Sign up in Discord.</b> Type <code>/signup</code> in '+chatLink('the tournament channel')+', or tap <b>🏆 Sign me up</b> on the tournament post.'+(D.form?'<div class="k-sub">No Discord handy? <a href="'+esc(D.form)+'" target="_blank">Use the sign-up form</a>.</div>':''),
      '<b>The bracket draws</b> when sign-ups close'+(cl?', <b>'+t(cl)+'</b>':'')+'.',
      '<b>Round 1 opens</b>'+(D.start?' <b>'+t(D.start)+'</b>':'')+'. You get tagged in Discord with a Start link. '+(D.pace==='slowpitch'?'Each club starts <b>one game</b> against its opponent, and <b>total runs over both games</b> wins. Each round lasts 24 hours.':D.noClock?'<b>No clock:</b> play as soon as you’re both on. Either club can start the game.':'You have '+(D.waveMin||60)+' minutes to play.')])+
      bothNote()+signupBtn()+'<div class="you">'+picker(allClubs())+mine()+'</div></section>';}
  var R=D.matches.filter(function(m){return !m.v&&!m.bye}),done=R.filter(function(m){return m.w}).length;
  if(D.done)return '<section class="now fin" id="now">'+nowHead('Finished'+(D.champ?' · 👑 <b>'+esc(onm(D.champ))+'</b> wins it':''))+(D.prizes?'<p class="k-sub">🎁 '+esc(D.prizes)+'</p>':'')+'<div class="you">'+picker(allClubs())+mine()+'</div></section>';
  var op=R.filter(function(m){return m.open&&!m.live&&!m.w}),lv=R.filter(function(m){return m.live&&!m.w}),rds=[];
  op.concat(lv).forEach(function(m){var r=rnd(m);if(r&&rds.indexOf(r)<0)rds.push(r)});
  return '<section class="now live" id="now">'+nowHead('Live'+(rds.length?' · '+esc(rds.slice(0,2).join(' & ')):''))+
    stats([[op.length,'to play'],[lv.length,'game'+(lv.length===1?'':'s')+' found'],[done+'<small>/'+R.length+'</small>','matches done']])+
    '<div class="you">'+picker(allClubs())+(ME?mine():'<p class="k-sub">Pick your club and this box tells you exactly what to do next.</p>')+'</div></section>';
}
function todo(){
  if(!D.matches||D.done)return '';var L=D.matches.filter(function(m){return !m.v&&!m.bye&&!m.w&&(m.open||m.live||m.flag)});if(!L.length)return '';
  L.sort(function(a,b){return (has(b,ME)?1:0)-(has(a,ME)?1:0)||(a.live?1:0)-(b.live?1:0)});
  return '<div class="sec todo" id="field"><h2 class="bb">⚾ On the field now</h2><div class="legend"><span class="lg o">🔴 Waiting to be played</span><span class="lg l">📡 Game found · result after it airs</span></div><div class="tl">'+L.map(function(m){return box(m,true)}).join('')+'</div></div>';
}
function rules(){
  var w=D.waveMin||60,open=!D.matches;
  function li(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
  function card(t,a){return '<div class="rcard"><h3>'+t+'</h3>'+li(a)+'</div>'}
  var h='<div class="sec" id="rules"><details class="rules" open><summary><h2 class="bb">📜 Rules &amp; how it works</h2><span>tap to show or hide</span></summary>';
  h+='<div class="when">'+(D.signupClose?'<span>📝 Sign-ups close <b>'+t(D.signupClose)+'</b></span>':'')+(D.start?'<span>⚾ Wave 1 opens <b>'+t(D.start)+'</b></span>':'')+(D.pace==='slowpitch'?'<span>🐢 <b>Slow Pitch</b>: 24-hour rounds, each score posts as it airs</span>':D.noClock?'<span>⏱ <b>No clock</b>: play each match as soon as you can</span>':'<span>⏱ Each match: <b>'+w+' minutes to play</b></span>')+'<span>📺 Results: <b>'+(D.delay!=null?'~'+D.delay+' min':'soon')+' after the game</b></span></div>';
  h+='<div class="rgrid">';
  h+=card('✍️ Signing up',['<b>In Discord:</b> type <code>/signup</code> in the tournament channel, or tap its <b>🏆 Sign me up</b> button. New? <code>/join</code> saves your clubs once. No Discord handy? The form works too.',(Number(D.perOwner) > 1 ? 'Up to ' + D.perOwner + ' clubs per owner.' : 'One club per owner.') + ' <b>BigLeague</b> games · ' + esc(D.stars||'any star level') + '.',(D.seeding==='random'?'Seeded by a <b>random draw</b>, reshuffled with every sign-up: similar stars meet first, and one owner\u2019s clubs are kept apart.':D.seeding==='stars'?'Seeded by <b>stars</b>, most first.':'Seeded by <b>sign-up order</b>: first in is the #1 seed.'),'Wrong club? <code>/withdraw</code>, then <code>/signup</code> with the right club ID before sign-ups close. After the draw, your club is locked in.']);
  if(D.pace==='slowpitch'){
  h+=card('🐢 Slow Pitch rounds',['Every match gets <b>24 hours</b>. Round 1 opens'+(D.start?' '+t(D.start):' at the start')+'. After that, <b>your next match opens the moment your opponent is known</b>, and its 24 hours start then.','Play whenever you like inside the round. Nobody has to be online at the same time.','You get tagged in Discord when your match opens, with a Start link for your game.']);
  h+=card('⚾ Two games, total runs',['<b>Each club starts ONE BigLeague game</b> against its opponent: you start one, they start one.','<b>Total runs over the two games wins.</b> A 9–2 win and a 3–5 loss is 12–7: you move on.','<b>Skip your game and you’re out</b>, whatever the score of the other one.','Tied on total runs: <b>road runs</b> (runs in the game you started), then the higher seed.']);
  h+=card('📺 Scores as they happen',['Each game’s score posts in Discord <b>as soon as it airs</b>, with who leads on total runs.','A match is decided <b>the moment both games are in</b>. No waiting for the round to end.','When the round closes, anyone who didn’t play is settled and the next round opens.']);
  h+=card('⚖️ Good to know',['<b>Double elimination:</b> one loss drops you to the losers bracket; two and you’re out.','Exhibitions and pro games don’t count, and warm-up games against your opponent don’t either: only the first game each club starts.','Problem with a result? Ping the organizer; results can be fixed by hand.']);
  } else if(D.noClock){
  h+=card('⏱ When you play',['<b>Wave 1</b> opens every first-round match at once'+(D.start?' ('+t(D.start)+')':'')+'.','After that, <b>your next match opens the moment both clubs are known</b>. You get tagged in the tournament channel.','<b>No clock.</b> SmallBall can make a club wait out its open challenges before it starts a game, so there\u2019s no time limit: play as soon as you can.','Someone missing for a bit? We give grace. If a match really stalls, the organizer decides.']);
  h+=card('🥊 Playing your game',['<b>Either club can start the game</b>: sort out in chat who starts it. The ping has a Start link for each side; tap yours, then hit Play (not Exhibition).','Play <b>one BigLeague game</b> against your opponent. Exhibitions and pro games don\u2019t count.','<b>The first game you two finish after the match opens is the one that counts.</b> No warm-up games against your opponent.','No reporting: the bracket finds the game on SmallBall by itself.']);
  h+=card('⚖️ When things go sideways',['<b>A tie:</b> play it again.','<b>A stalled match:</b> the organizer decides.','<b>Double elimination:</b> one loss drops you to the losers bracket; two and you\u2019re out.','<b>Grand final:</b> if the losers-bracket champ wins, one more game decides it.']);
  h+=card('🤝 Expectations',['Stick around while you\u2019re still alive. Your next match can open any time.','Be quick to answer your opponent in chat so the bracket keeps moving.','Results post once each game has aired, so watch live without spoilers, and don\u2019t post scores early.','Problem with a result? Ping the organizer in the tournament channel; results can be fixed by hand.']);
  } else {
  h+=card('⏱ Your match window',['<b>Wave 1</b> opens every first-round match at once'+(D.start?' ('+t(D.start)+')':'')+'.','After that, <b>your next match opens the moment both clubs are known</b> (once the earlier results have aired). You get tagged in the tournament channel.','You have <b>'+w+' minutes</b> from the ping to play.','<b>Play early in your window:</b> the sooner your result airs, the sooner your next match opens. Stick around while you’re still alive.']);
  h+=card('🥊 Playing your game',['<b>The lower seed starts the game</b>: tap the Start-the-game link in the ping, check YOUR CLUB at the top of SmallBall, then hit Play (not Exhibition). Nothing for the higher seed to accept.','Play <b>one BigLeague game</b> against your opponent. Exhibitions and pro games don’t count.','<b>The first game you two finish inside the window is the one that counts.</b> No warm-up games against your opponent.','No reporting: the bracket finds the game on SmallBall by itself.']);
  h+=card('⚖️ When things go sideways',['<b>No game in time:</b> the higher seed moves on. Lower seeds, it’s on you to make it happen.','<b>A tie:</b> play it again. The match gets 30 more minutes.','<b>Double elimination:</b> one loss drops you to the losers bracket; two and you’re out.','<b>Grand final:</b> if the losers-bracket champ wins, one more game decides it.']);
  h+=card('🤝 Expectations',['Be around from Wave 1 until you’re out. Your next match can open any time, not just on the hour.','Higher seeds: keep your lineup ready; the game can start any time in your window. Lower seeds: don’t wait for the clock to run out.','Results post once each game has aired, so watch live without spoilers, and don’t post scores early.','Problem with a result? Ping the organizer in the tournament channel; results can be fixed by hand.']);
  }
  h+='</div>'+(D.prizes?'<p style="margin:12px 2px 0">🎁 <b>Prizes:</b> '+esc(D.prizes)+'</p>':'')+'</details></div>';
  return h;
}
var FAV_SP='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ctext y=%27.9em%27 font-size=%2790%27%3E%F0%9F%90%A2%3C/text%3E%3C/svg%3E';
function render(){var fv=document.getElementById('fav');if(fv&&D&&D.pace==='slowpitch'&&fv.getAttribute('href')!==FAV_SP)fv.setAttribute('href',FAV_SP);
  var HOME=/github\.io$/.test(location.host)?location.pathname.split('/').slice(0,2).join('/')+'/tournaments/':'https://slipnsliders.github.io/smallball-tools/tournaments/';
  var h=kbar(D.name,D.matches?[['now','Now'],!D.done&&['field','On the field'],['bracket','Bracket'],D.out&&D.out.length&&['standings',D.done?'Standings':'Knocked out'],['clubs','Clubs'],['rules','Rules']]:[['now','How to join'],['clubs','Who’s in'],['rules','Rules'],['bracket','Preview']]);
  h+=leagueBar();
  h+='<header><a class="home" href="'+HOME+'" target="_top">← 🏆 All tournaments</a><h1 class="bb"><small>SMALLBALL TOURNAMENT</small>'+esc(D.name||'Tournament')+'</h1>';
  h+=chipRow([paceChip(),fmtOf()==='single'?'Single elimination':'Double elimination',D.stars?esc(D.stars):'',D.weekly?'🔁 Every week':'',allClubs().length+' club'+(allClubs().length===1?'':'s'),D.prizes?'🎁 '+(D.prizes.length<=40?esc(D.prizes):'Prizes: see the rules'):'']);
  h+=D.matches?'<div class="hbtn">'+(D.chat?'<a class="btn" href="'+esc(D.chat)+'" target="_blank">💬 Discord channel</a>':'')+'<button class="btn" onclick="png()">📷 Save as image</button></div>':'';
  h+='</header>';
  if(D.champ&&0)h+='<div class="champ bb">👑 '+esc(onm(D.champ))+' wins the '+esc(D.name)+'!'+(D.prizes?' <span style="font-size:15px;font-family:Oswald">🎁 '+esc(D.prizes)+'</span>':'')+'</div>';
  var IDL=D.matches?(D.seeds||[]):(D.entrants||[]);
  var idsH='<div class="sec" id="clubs"><h2 class="bb">'+(D.matches?'🆔 Club IDs':'Signed up · '+IDL.length)+'</h2><div style="color:var(--muted);font-size:13px;margin:-4px 0 8px">Tap a club to open it on SmallBall.</div>'+(IDL.length?'<div class="ids">'+(function(){var KO={},N=IDL.length;(D.out||[]).forEach(function(r){KO[r.id]=r});
      var L=IDL.slice().sort(function(a,b){var x=KO[a.id],y=KO[b.id];return (x?(x.place===1?-1:1):0)-(y?(y.place===1?-1:1):0)||(x&&y?x.place-y.place:0)});
      return L.map(function(e){var k=KO[e.id],ch=k&&k.place===1;return '<a class="'+(k&&!ch?'ko':ch?'champ1':'')+'" href="https://play.smallball.com/#/team/'+esc(e.id)+'" target="_blank" title="'+(k?(ch?'Champion':'Out in the '+esc(k.how))+' · finished #'+k.place+' of '+N:'Still alive')+'">'+(k?'<em class="rk">'+(ch?'👑':'🥊')+' #'+k.place+'<small>/'+N+'</small></em>':(e.s?'<em>#'+esc(e.s)+'</em>':''))+'<span title="'+esc(e.n||'')+'">'+esc(onm(e))+' <i>'+(e.st!==''&&e.st!=null?esc(e.st)+'★':'')+'</i></span><b>'+esc(e.id)+'</b></a>'}).join('')})()+'</div>':'<div class="empty">Nobody yet. Be the first!</div>')+'</div>';
  h+=nowPanel();
  var V=D.matches?viewOf():'full';
  if(D.matches)h+=nowBar();
  if(D.matches&&V==='mine')h+=mineView();
  if(D.matches&&V==='live')h+=(todo()||'<div class="vempty">Nothing airing or open right now. The next round opens soon.</div>');
  if(!D.matches)h+=idsH;   // live bracket: the club IDs sit below it
  if(!D.matches&&D.preview){
    var P=D.preview,sd={signup:'sign-up order (the sooner you sign up, the higher your seed)',stars:'stars, most first',random:'a random draw, reshuffled with every new sign-up (similar stars meet first, one owner\u2019s clubs kept apart)'}[P.seeding]||'sign-up order';
    h+=rules();
    var PW=P.matches.filter(function(m){return m.b==='W'}),PL=P.matches.filter(function(m){return m.b==='L'}),PF=P.matches.filter(function(m){return m.b==='F'});
    h+='<details class="pvb" id="bracket"'+(P.filled>=4?' open':'')+'><summary>👀 Bracket preview <span>· '+P.filled+' of '+P.size+' spots filled · the real one draws when sign-ups close · tap to '+(P.filled>=4?'hide':'show')+'</span></summary>';
    h+='<div class="sec wb"><h2 class="bb">'+(P.fmt==='double'?'🏆 Winners bracket':'🏆 Bracket')+'</h2>'+cols(PW,function(r,ms){return ms[0].l.split(' · ')[0]})+'</div>';
    if(PL.length)h+='<div class="sec lb"><h2 class="bb">🥊 Losers bracket</h2><div class="byes" style="max-width:none;font-size:13px">One loss drops you here (two and you\u2019re out), so it fills in as the winners bracket plays and feeds the grand final. It shows up in full once the bracket is drawn.</div></div>';
    if(PF.length)h+='<div class="sec gf"><h2 class="bb">👑 Grand final</h2><div class="cols">'+PF.map(function(m){return '<div class="col">'+box(m)+'</div>'}).join('')+'</div></div>';
    h+='</details>';
  }
  if(!D.matches){
    // (the sign-up list now sits at the top, with club IDs)
  } else if(V==='full'){
    var W=D.matches.filter(function(m){return m.b==='W'}),L=D.matches.filter(function(m){return m.b==='L'}),F=D.matches.filter(function(m){return m.b==='F'&&!m.v});
    var wr=Math.max.apply(null,W.map(function(m){return m.r})),lr=Math.max.apply(null,L.map(function(m){return m.r}).concat([0]));
    // 👑 As soon as one grand finalist is known, the grand final goes to the top of the bracket, and it shines.
    var gfOn=F.some(function(m){return (m.a&&m.a.id>0)||(m.z&&m.z.id>0)});
    var gfH=F.length?'<div class="sec gf'+(gfOn?' hot':'')+'"><h2 class="bb">👑 Grand final</h2><div class="cols">'+F.map(function(m){return '<div class="col">'+box(m)+'</div>'}).join('')+'</div></div>':'';
    if(gfOn)h+=gfH;
    h+='<div class="sec wb" id="bracket"><h2 class="bb">'+(D.fmt==='double'?'🏆 Winners bracket':'🏆 Bracket')+'</h2><div class="swipe">👉 Swipe sideways for every round</div>'+cols(W,function(r,ms){return ms[0].l.split(' · ')[0]},'W')+'</div>';
    if(L.length)h+='<div class="sec lb"><h2 class="bb">🥊 Losers bracket</h2><div class="swipe">👉 Swipe sideways for every round</div>'+cols(L,function(r,ms){return ms[0].l.split(' · ')[0]},'L')+'</div>';
    if(!gfOn)h+=gfH;
  }
  if(D.out&&D.out.length&&(!D.matches||V==='full')){var med=function(p){return p===1?'🥇':p===2?'🥈':p===3?'🥉':''};
    h+='<div class="sec" id="standings"><h2 class="bb">🏁 '+(D.done?'Final standings':'Knocked out')+' <span style="font:500 13px system-ui;color:var(--muted)">by how far each club got · same round: most total runs</span></h2><table class="lb"><tr><th>#</th><th>Owner · club ID</th><th>Went out in</th><th>W-L</th><th>Runs</th></tr>'+D.out.map(function(r){return '<tr><td>'+med(r.place)+r.place+'</td><td><b title="'+esc(r.n||'')+'">'+esc(onm(r))+'</b> <i>'+(r.id>0?'ID '+esc(r.id):'')+(r.st!==''&&r.st!=null?' · '+esc(r.st)+'★':'')+'</i></td><td>'+esc(r.how)+'</td><td>'+r.w+'-'+r.l+'</td><td>'+r.r+'</td></tr>'}).join('')+'</table></div>';}
  if(D.matches)h+=idsH;
  if(D.matches)h+=rules();
  h+='<footer>Updated '+t(D.updated||Date.now())+' · refreshes on its own · results show once each game has aired (no spoilers) · read-only on SmallBall</footer>';
  document.getElementById('app').innerHTML=h;jsSave();
  try{focusLive()}catch(e){}
}
// A picture of the whole bracket, drawn on a canvas (no outside services).
function png(){
  var secs=[],W=D.matches.filter(function(m){return m.b==='W'}),L=D.matches.filter(function(m){return m.b==='L'}),F=D.matches.filter(function(m){return m.b==='F'&&!m.v});
  function group(list){var rs={};list.filter(function(m){return !m.v&&!(m.bye&&m.byeA&&m.byeZ)&&!(m.b==='L'&&(m.byeA||m.byeZ))}).forEach(function(m){(rs[m.r]=rs[m.r]||[]).push(m)});return Object.keys(rs).sort(function(a,b){return a-b}).map(function(r){return rs[r]})}
  secs.push([D.fmt==='double'?'WINNERS BRACKET':'BRACKET',group(W)]);if(L.length)secs.push(['LOSERS BRACKET',group(L)]);if(F.length)secs.push(['GRAND FINAL',[F]]);
  var BW=230,BH=64,GX=24,GY=12,PAD=28,y=110,maxCols=0,heights=[];
  secs.forEach(function(s){maxCols=Math.max(maxCols,s[1].length);var most=Math.max.apply(null,s[1].map(function(c){return c.length}));heights.push(40+most*(BH+GY))});
  var cw=PAD*2+maxCols*(BW+GX),ch=y+heights.reduce(function(a,b){return a+b},0)+(D.champ?60:0)+30;
  var c=document.createElement('canvas'),k=2;c.width=cw*k;c.height=ch*k;var x=c.getContext('2d');x.scale(k,k);
  x.fillStyle='#0E1B33';x.fillRect(0,0,cw,ch);
  x.fillStyle='#ffd166';x.font='600 14px Oswald, sans-serif';x.fillText('SMALLBALL TOURNAMENT',PAD,40);
  x.fillStyle='#F4EBD9';x.font='40px "Bebas Neue", Oswald, sans-serif';x.fillText(D.name||'Tournament',PAD,80);
  x.fillStyle='#9fb0cf';x.font='13px Oswald, sans-serif';x.fillText((D.done?'Final':'Live')+' · '+new Date().toLocaleString([],{timeZoneName:'short'}),cw-PAD-260,80);
  if(D.champ){x.fillStyle='#C8102E';x.fillRect(PAD,y-6,cw-PAD*2,44);x.fillStyle='#ffd166';x.font='28px "Bebas Neue", Oswald, sans-serif';x.fillText('👑 '+D.champ.n+' wins!',PAD+14,y+26);y+=60}
  secs.forEach(function(s,si){
    x.fillStyle='#ffd166';x.font='24px "Bebas Neue", Oswald, sans-serif';x.fillText(s[0],PAD,y+22);
    var top=y+36,colsH=heights[si]-40;
    s[1].forEach(function(col,ci){
      var cx=PAD+ci*(BW+GX),step=colsH/col.length;
      col.forEach(function(m,mi){
        var by=top+mi*step+(step-BH)/2;
        x.fillStyle='#15274a';x.strokeStyle=m.open?'#C8102E':m.live?'#ffd166':'#2b4170';x.lineWidth=1.5;
        x.beginPath();x.rect(cx,by,BW,BH);x.fill();x.stroke();
        x.fillStyle='#9fb0cf';x.font='10px Oswald, sans-serif';x.fillText((m.l||m.id).slice(0,40),cx+8,by+12);
        [[m.a,m.byeA,0],[m.z,m.byeZ,1]].forEach(function(p){
          var cc=p[0],ry=by+18+p[2]*22,won=m.w&&cc&&m.w===cc.id;
          if(won){x.fillStyle='rgba(52,211,153,.18)';x.fillRect(cx+1,ry,BW-2,22)}
          x.fillStyle=cc?(m.w&&!won?'#7b8aa8':'#F4EBD9'):'#7b8aa8';x.font=(won?'600 ':'')+'13px Oswald, sans-serif';
          x.fillText(p[1]?'bye':cc?((cc.s?cc.s+'  ':'')+cc.n).slice(0,28):'TBD',cx+8,ry+16);
          if(m.sc&&m.w&&cc){x.textAlign='right';x.fillText(String(m.w===cc.id?m.sc[0]:m.sc[1]),cx+BW-8,ry+16);x.textAlign='left'}
        });
      });
    });
    y+=heights[si];
  });
  x.fillStyle='#9fb0cf';x.font='11px Oswald, sans-serif';x.fillText('Results show once each game has aired · read-only on SmallBall',PAD,ch-12);
  var url=c.toDataURL('image/png');
  try{var a=document.createElement('a');a.download=(D.name||'bracket').replace(/[^a-z0-9]+/gi,'-')+'.png';a.href=url;document.body.appendChild(a);a.click();a.remove();}catch(e){}
  var o=document.getElementById('shot')||document.createElement('div');o.id='shot';
  o.style.cssText='position:fixed;inset:0;background:rgba(5,10,20,.92);z-index:9;overflow:auto;padding:18px;text-align:center';
  o.innerHTML='<p style="margin:0 0 10px">📷 Here\\u2019s the bracket. If it didn\\u2019t download, right-click it (or long-press on a phone) and save it, then post it in Discord. <button class="btn" onclick="this.closest(\\'#shot\\').remove()">Close</button></p><img style="max-width:100%;border-radius:8px" src="'+url+'">';
  document.body.appendChild(o);
}
render();
if(!/demo=1/.test(location.search))setTimeout(function(){location.reload()},60000);
</script></body></html>`;

// One-off: the Black Friday Brawl countdown hype post (run from the editor; posts to the Brawl's channel).
function postBrawlHype() {
  withSlot_(null, () => {
    const C = cfg_(), close = when_(C.SIGNUP_CLOSE, C), start = when_(C.START, C), t = Date.now();
    const n = entrants_().rows.filter((r) => r.Status !== 'Withdrawn').length;
    const mins = Math.round((close - t) / 60000), left = mins >= 105 ? 'T-MINUS 2 HOURS' : mins >= 60 ? 'UNDER 2 HOURS' : mins > 0 ? 'UNDER AN HOUR' : 'SIGN-UPS CLOSED';
    const T = (ms, f) => '<t:' + Math.floor(ms / 1000) + ':' + f + '>';
    post_('# ⏰ ' + left + ': THE BLACK FRIDAY BRAWL 🥊\nLeftovers are gone. The Brawl is not.\n\n' +
      '**🗓️ Sign-ups close ' + T(close, 't') + '** (' + T(close, 'R') + ')\n**⚾ Wave 1 first pitch ' + T(start, 't') + '** (' + T(start, 'R') + ')\n\n' +
      '**' + n + ' clubs are in.** Double elimination, BigLeague games only. Two losses and you\'re out, and the grand final can reset if the losers-bracket champ wins.\n\n' +
      '**🎁 What\'s on the line**\n> 🏟️ **Field of Dreams stadium** for the champion\n> ⚾ **Batting Camp** for the best club at 6★ and under\n> ⚡ **Quick Train** each for both grand finalists\n> 🎙️ **Quick Train** for the MVC (Most Valuable Chatter, picked by poll), so bring the noise\n\n' +
      '**🎲 How the bracket works**\n> Seeds are a random draw, reshuffled with every new sign-up.\n> The lowest-star clubs play the **play-in games**, and everyone else gets a bye.\n> Clubs with similar stars meet in their first games, and one owner\'s two clubs are kept apart.\n\n' +
      '**🥊 When your match opens**\n> You get pinged here, then have **' + Math.round(waveMs_(C) / 60000) + ' minutes** to play.\n> The **lower seed starts the game**: use the link in the ping, then hit **Play** (not Exhibition).\n> The bracket finds the game by itself, and results post once the game airs. No spoilers.\n> Play early: the sooner your result airs, the sooner your next match opens. Stick around while you\'re alive.\n\n' +
      'Up to ' + Math.max(1, Number(C.MAX_PER_OWNER) || 1) + ' clubs per owner. Last call to grab a spot. 🐶\n🗂️ [Live bracket + sign-up](<https://slipnsliders.github.io/smallball-tools/brawl/>)');
  });
}

// One-off (Black Friday Brawl): release the losers bracket's first round now instead of waiting for every play-in.
// Clubs that already dropped are paired low-star with low-star; the play-ins still going feed the leftover slots.
function lbSendNow() {
  withSlot_(null, () => {
    const lock = LockService.getScriptLock(); lock.waitLock(30000);
    try {
      const T = stateGet_(), C = cfg_(); if (!T || !T.lbHold) { Logger.log('Nothing held.'); return; }
      const E = entrantMap_(), st = (c) => (E[c] && norm_(E[c].Stars) !== '' ? Number(E[c].Stars) : 0);
      const w1 = T.matches.filter((m) => m.bracket === 'W' && m.round === 1);
      const drop = w1.filter((m) => m.winner && !m.bye && m.loser > 0).map((m) => m.loser).sort((a, b) => st(a) - st(b)).map((c) => ({ club: c }));
      const pend = w1.filter((m) => !m.winner && !m.void).map((m) => ({ from: m.id, take: 'L' }));
      const sides = drop.concat(pend), pairs = [];
      for (let i = 0; i < sides.length; i += 2) pairs.push([sides[i], sides[i + 1] || { club: BYE }]);
      const L1 = T.matches.filter((m) => m.bracket === 'L' && m.round === 1).sort((a, b) => a.slot - b.slot);
      const spots = pairs.map((_, i) => Math.floor(i * L1.length / Math.max(1, pairs.length)));
      L1.forEach((m, i) => { const k = spots.indexOf(i), pr = k >= 0 ? pairs[k] : [{ club: BYE }, { club: BYE }];
        m.a = pr[0]; m.b = pr[1]; delete m.winner; delete m.loser; delete m.bye; });
      delete T.lbHold;
      settle_(T);
      waves_(T, C);
      stateSet_(T); snapshot_(T);
      log_('commish', 'Losers bracket round 1 sent now', pairs.map((p) => p.map((x) => x.club != null ? (x.club > 0 ? plainName_(E, x.club) : 'bye') : 'loser of ' + x.from).join(' v ')).join(' · '));
      Logger.log(pairs.map((p) => p.map((x) => x.club != null ? (x.club > 0 ? plainName_(E, x.club) + ' ' + st(x.club) + '*' : 'bye') : 'loser of ' + x.from).join(' v ')).join('\n'));
    } finally { lock.releaseLock(); }
  });
}

// ⏩ A game's been found but its result is waiting to air: post it now and move the bracket on.
function adminAirNow() {
  withUi_((ui) => {
    const T = stateGet_(); if (!T) return 'No bracket yet.';
    const waiting = T.matches.filter((m) => airWait_(m)), E = entrantMap_();
    if (!waiting.length) return 'No found games are waiting to air right now.';
    const nm = (m, id) => (T.fmt === 'scramble' ? 'Team ' + teamName_(E, teamOf_(T, id)) : plainName_(E, id));
    const list = waiting.map((m) => m.id + ': ' + nm(m, sideClub_(T, m.a)) + ' vs ' + nm(m, sideClub_(T, m.b)) + ' (game' + (m.pend ? ' ' + m.pend.gid : 's ' + airWait_(m).map((g) => g.gid).join(', ')) + ')').join('\n');
    const r = ui.prompt('⏩ Post a found result now', 'Waiting to air:\n' + list + '\n\nType a match ID (or ALL):', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    return airNow_(norm_(r.getResponseText()).toUpperCase());
  });
}
// A match with found games still waiting out the airing delay: the one game (brackets) or the Scramble's found games.
function airWait_(m) {
  if (m.pend && !m.winner) return [m.pend];
  if (!m.games || (m.winner && !m.prov)) return null;
  const w = m.games.filter((g) => g.gid && (g.airs || 0) > Date.now()); return w.length ? w : null;
}
function airNow_(which) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const T = stateGet_(), C = cfg_(); if (!T) return 'No bracket yet.';
    const pick = T.matches.filter((m) => airWait_(m) && (which === 'ALL' || m.id === which));
    if (!pick.length) return 'No found game waiting for ' + which + '.';
    pick.forEach((m) => { if (m.pend) m.pend.airs = Date.now() - 1000; else airWait_(m).forEach((g) => { g.airs = Date.now() - 1000; }); });
    postDue_(T, C); waves_(T, C);
    if (!T.done && crownReady_(T)) crown_(T, C);
    stateSet_(T); snapshot_(T); wake_();
    log_('organizer', 'Posted early', pick.map((m) => m.id).join(', '));
    return '⏩ Posted: ' + pick.map((m) => m.id).join(', ') + '. Next matches opened where both clubs are known.';
  } finally { lock.releaseLock(); }
}
function airNowOne() { withSlot_(null, () => Logger.log(countGame_('WR4M1', '8552'))); }   // editor shortcut: set the match ID, Run

// 🎯 Count a specific SmallBall game for a match and post its result now (the two clubs must be the match's clubs).
function adminCountGame() {
  withUi_((ui) => {
    const r = ui.prompt('🎯 Count a game for a match', 'Match ID and game ID, like: WR4M1 8552', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const t = norm_(r.getResponseText()).toUpperCase().split(/\s+/);
    return countGame_(t[0], (t[1] || '').replace(/\D/g, ''));
  });
}
function countGame_(mid, gid) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const T = stateGet_(), C = cfg_(); if (!T) return 'No bracket yet.';
    const m = T.matches.find((x) => x.id === mid); if (!m) return 'No match ' + mid + '.';
    if (m.winner) return mid + ' is already decided.';
    const a = sideClub_(T, m.a), b = sideClub_(T, m.b); if (!(a > 0 && b > 0)) return mid + ' doesn\'t have both clubs yet.';
    const g = clubGames_(a).find((x) => String(x.game_id) === String(gid)); if (!g) return 'Game ' + gid + ' isn\'t in ' + a + '\'s games.';
    const ids = [String(g.away_team_id), String(g.home_team_id)];
    if (ids.indexOf(String(a)) < 0 || ids.indexOf(String(b)) < 0) return 'Game ' + gid + ' isn\'t between the two clubs in ' + mid + '.';
    if (g.away_runs == null || g.home_runs == null) return 'Game ' + gid + ' hasn\'t finished.';
    const aAway = String(g.away_team_id) === String(a);
    m.pend = { gid: String(gid), ra: Number(aAway ? g.away_runs : g.home_runs), rb: Number(aAway ? g.home_runs : g.away_runs), airs: Date.now() - 1000 };
    m.used = (m.used || []).concat(String(gid));
    if (!m.openAt) { m.openAt = Date.now(); m.deadline = T.fmt === 'scramble' ? Date.now() + waveMs_(C) : 0; }
    postDue_(T, C); waves_(T, C);
    if (!T.done && crownReady_(T)) crown_(T, C);
    stateSet_(T); snapshot_(T); wake_();
    log_('organizer', 'Counted game', mid + ' game ' + gid);
    return '🎯 ' + mid + ': game ' + gid + ' counted and posted.';
  } finally { lock.releaseLock(); }
}
// Editor shortcut: one custom post to this tournament's channel (edit the text, then Run).
function postOne() { withSlot_(null, () => {
  // One-off: samples of each post type, built from a finished real match (WR4M1). Nobody is tagged.
  const T = stateGet_(), E = entrantMap_(), C = cfg_(), m = T.matches.find((x) => x.id === 'WR4M1');
  const w = m.winner, l = m.loser, a = sideClub_(T, m.a), b = sideClub_(T, m.b), sc = m.score || [0, 0];
  const st = (me, op) => '[' + esc_(E[me] ? E[me].Club : me).replace(/[\[\]]/g, '') + '](<https://play.smallball.com/?sbx_as=' + me + '#/team/' + op + '>)';
  const head = (n, what) => '-# 📋 Sample ' + n + ' of 5: ' + what + ' (a replay of ' + esc_(m.label) + ', no pings)\n';
  post_(head(1, 'a match opens') + '## 🔔 Next match is ready\n**' + esc_(m.label) + '** · play as soon as you can\n> ⚾ ' + who_(E, a, false) + '\n> ⚾ ' + who_(E, b, false) +
    '\n> 👉 Start it from either side: ' + st(a, b) + ' · ' + st(b, a) + ', then **Play** (not Exhibition)' +
    '\n-# 🤝 Either club can start the BigLeague game: sort out in chat who starts it and play as soon as you can. No clock. The script finds the game on SmallBall.');
  post_(head(2, 'the game is found') + '📡 **Game found** · ' + esc_(m.label) + ' · game `' + m.gid + '`\n> ⚾ ' + who_(E, a, false) + '\n> ⚾ ' + who_(E, b, false) +
    '\n📺 [Watch it live](<' + watchUrl_(m.gid) + '>) · the result posts once it has aired (no spoilers).');
  post_(head(3, 'the result') + '🏆 **' + esc_(m.label) + '** · final **' + Math.max(sc[0], sc[1]) + '–' + Math.min(sc[0], sc[1]) + '** · game `' + m.gid + '`\n> ✅ ' + who_(E, w, false) + '\n> ❌ ' + who_(E, l, false) +
    '\n⬇️ ' + nm_(E, l) + ' drops to the losers bracket.\n➡️ ' + nm_(E, w) + ' plays next in the **Winners final**: it opens as soon as the other club is known.');
  post_(head(4, 'a tie (pretend score)') + '🤝 **' + esc_(m.label) + '** · a **4–4 tie** (game `0000`), so play it again as soon as you can\n> ⚾ ' + who_(E, a, false) + '\n> ⚾ ' + who_(E, b, false));
  const r = E[w];
  post_(head(5, 'a sign-up') + '🆕 New sign-up: ' + (dn_(r) ? '**' + esc_(dn_(r)) + '**' : '') + ' · ' + clubTxt_(r) + '\n**23** clubs in for the **' + esc_(C.TOURNEY_NAME) + '**.');
}); }
