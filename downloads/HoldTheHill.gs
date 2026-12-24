/**
 * ⛰️ HOLD THE HILL — SmallBall ladder (v4.70: 🎅 Christmas Eve twist: every charge made that day and played gives the charger 2 random items (Slip, Dec 23). v4.69: 👑 each open charge on the board says how many runs it must win by (`need`), so SBSN can celebrate a live takeover at the last out (Slip, Dec 23). v4.68: ⚾🃏 SBMLB squads chip Club Bucks into their team card's pot from the Clubhouse (mlbChip_). v4.67: 🃏 /card works for tournament teams too: an owner who isn't on the Hill can buy card upgrades with the tournament winnings held for them (Slip, Dec 22). v4.66: 🍪 Double Cookie Day twist: double streak pay + a 2-for-1 shop (SHOP_BOGO), freebies carry into Season 2 (Slip, Dec 22). v4.65: 📚 Collector Cards binder pages: smallball.club/cards/open/ buys more binder room (+100 / +250 / +500 slots) with Club Bucks from the Hill wallet, Config BINDER_PRICES, once per purchase id so a retry is never charged twice (Benton, Dec 23: "I like it", on the binder plan). v4.64: 🌫️ every everyday picture shares one calm look, and the bar beside it does too; the bold look is for the Drama pictures (Slip, Dec 22: "Lets make the colors more uniform. ITs SO much right now. Its all now too dramatic and bold. That was great for the drama scale"). v4.63: ⚾ one matchup card per game: a result, a game found, a charge, a title shot and an Ace's Revenge are each one picture with both clubs, the score, the game ID, the ladder spots and the Club Bucks (Slip, Dec 22: "a matchup card that gives all the info in one big graphic", "Not everything has to be super flashy, some stuff is just info", "Combine elements to one graphic where possible and logical"); the Ace and the title shots share a ladder picture. v4.62: 🎨 the My Look page on SmallBall.club (smallball.club/look/) reads an owner's clubs, card upgrades and Club Bucks and buys upgrades, with the SB Alerts sign-in (Slip, Dec 22: "Give users a dashboard to control their card colors"). v4.61: the Drama strips and big moments have outlined lettering (docs/assets/drama2), like the bot's other pictures (Slip, Dec 22: "Outline some other the bigger text to stick out"). v4.60: every list in a Discord picture is one column: the ladder zones, a charge's odds and props, and the Sportsbook board, which is now up to three wide pictures in the same post (Slip, Dec 22: "Make them all one column"). v4.59: 📰 the season countdown, Opening Day, the Ajax Assassins Rule and Farm call-ups are pictures too, and the Prop of the Hour posts in the Sportsbook channel (POTH_IN_BOOK = FALSE puts it back in the main feed) (Slip, Dec 22). v4.58: 📰 results, the Prop of the Hour, the daily twist, the nightly wrap, the awards, tournament payday and the mound opening are pictures too, with a line or two of text (Slip, Dec 22). v4.57: 🪜 the ladder in Discord posts is a set of pictures, one per zone: on the mound, title shot, striking distance, the climb; the Farm has its own (Slip, Dec 22). v4.56: 🌙 the Ace at midnight picks in the Sportsbook channel show as mini owner cards: on the day's board with how many bets are on each, on the tickets and on the midnight receipt (Slip, Dec 22). v4.55: 📣 Game found posts have an "I could use a live SBSN broadcast right now" link when Twitch is off air (Slip, Dec 22). v4.54: 🎰 the Sportsbook channel has one board a day that updates itself, a paper ticket for the big bets (stamped when they're decided), one shared post for the small ones and one receipt per payout, all drawn by the bot; whale and longshot callouts post again (Slip, Dec 22). v4.53: 📺 Game found posts link every way to watch: the game itself, the Community Channel and SBSN on Twitch, marked 🔴 LIVE when it is; 🔔 the Bell posts are a few short lines (Slip, Dec 22: "still a wall of text"). v4.52: 🃏 charge and result posts get a card for each club (logo, owner, battle cry) and charges get a matchup graphic, both drawn by the bot; /card changes a club's look and words, with upgrades for Club Bucks (Slip, Dec 22). v4.51: 👑 New Ace, title shot and Bell posts get their own picture, and every Farm Hill picture has the Farm's look (Slip, Dec 22). v4.50: 🎭 the Drama bar in the posts is a SmallBall picture now: a man runs the bases to the score (Slip, Dec 22: "The red bar is kinda hard to read … We need the announcements to feel more smallball"). v4.49: 😴 no Snoozer alerts (Slip, Dec 22: "Don't send out alerts for snoozers"): a title shot or revenge under Drama 5 gets no #trash-talk post, and a score that low is never shown. v4.48: 🛒 Season 2 items (Slip, Dec 21: "Hill items go go"): 🛡️ Shield, 🩹 Bench Insurance, 🎲 Double or Nothing, 🎯 Called Shot, 🪤 Trap Card, 🚶 Intentional Walk + Walk 4-Pack, on sale from NEW_ITEMS_FROM (2); 🎒 /use and the Master Form bag page. v4.47: 🏷️ "Change my Hill name" on the Master Form + a feed post when someone changes it (Slip, Dec 21). v4.46: 🏷️ /join keeps an owner's Hill name on the Farm instead of their Discord username; Farm rows fixed once (Slip, Dec 21). v4.45: 🛷 Sledding Hill twist = reach +2, any win counts, lost charge drops 1 (Slip, Dec 21). v4.44: 🎁 every Farm club gets a starter set, one of every Farm item (Slip, Dec 21). v4.43: 🌱 Hill owners can /join the Farm with a small club again; only homegrown clubs swap onto the Hill (Slip, Dec 21). v4.42: 🎭 drama posts no longer need the Hill’s own SmallBall login: they fall back to the Real Stats archive and post late (Slip, Dec 21). v4.41: 🗑 one hello post in #farm-trash to check the webhook. v4.40: 🗑 the Farm gets its own trash talk: Config FARM_TALK_WEBHOOK_URL (#farm-trash) for Farm drama, title fights, new Farm Dogs and a Farm wrap (Slip, Dec 21: "farm trash"). v4.39: 🔁 an owner already on Hold the Hill who registers another club swaps on the Hill instead of being sent to the Farm; Crez 1121 → 1064 fixed. v4.38: 🔔 the Farm rings about once a day, 7 Bells a week (Slip, Dec 21: "More bells"). v4.37: ⭐ every Hill/Farm club's stars refresh every 20 min (docs/hill/club-stars.json) + /stars re-checks yours now (Slip, Dec 21). v4.36: 🌱 Farm Hill rules switched on now, on the Holiday Ladder (Slip, Dec 21 card: "Turn it on now"); Farm page text updated. v4.35: 🌱 Farm Hill rules for Season 2, switched on at Season 2 (Slip, Dec 21: "How big farm build? Let's do it"): reach 3, 12 h rematch, Farm Dog loss → #4 + 20 min, Bell 2/week × 45 min, Revenge at 300, items a third of the price and used on the Farm, 3 of each carried up on promotion, Farm pay +25% capped ₵10,000/owner/day; 🌱 the Farm line is 7.77★ (Slip, Dec 21: "bump up the farm hill to when a team reaches over 7.77* and hold the hill they get promoted" … "Push new farm hill star limit for holiday ladder"): Farm clubs are called up once they're over 7.77★ and hold the Farm mound; the line uses SmallBall's exact stars (tenths), so 7.8★ and up; clubs at 7.77★ or under can join the Farm; clubs marked for call-up at or under the new line stay down; v4.33: 🔁 club swaps (Slip, Dec 21: "Free swaps all holiday ladder. Locks by New Year's Day. Can swap in season for some bucks and starting at bottom of ladder and be heavy"): register or /join with a different club while you're on Hold the Hill and it takes your club's place; free and same spot on the Holiday Ladder, SWAP_PRICE (₵10,000) in a real season, at the bottom and heavy for that season; not while you're the Ace or in an open charge; v4.32: ₵ Brawl Bucks are now Club Bucks, ×10 (Slip, Dec 21: "Go for the new name and scale up"; Dingers keep their name): every amount shows as ₵2,500; a one-time step (CLUB10_V432, under the lock, before anything else) multiplies every wallet, the money settings on the Config tab, open bets and wagers, the gang's pot and held Unclaimed winnings by 10, renames the Master Form's wording, and posts in the Hill feed and #trash-talk; SBSN Dingers bank at ₵10 each; 💰 wallets really carry into the next season now (the Holiday Ladder opened with every wallet back at the starting stack): Season 1 balances are brought across once; v4.31: 🎄 holiday items say which regular item they are (Slip, Dec 21: "Need to add context for holiday items on what they are as normal items"): ❄️ Snow Plow (Margin Eraser) in the bot, the Master Form, the shop and posts; v4.30: 📣 #trash-talk announcements (Slip, Dec 21): High Drama (10+) and Classic results, a short recap of every title shot and revenge, 👑 new Ace crowned, the nightly 🌙 Heckler's wrap after midnight MT, all led by the named Drama scale (Snoozer, Ballgame, High Drama, Classic, Instant Legend) with red boxes; a one-time scale post to pin; v4.29: 📈 SmallBall season futures (Slip, Dec 21: picked "Season Futures"; "fantasy section should have the betting too"): Brawl Bucks lines on SmallBall's own Pro League season (who wins a league, who moves up or drops out, club win totals), made by the Season Futures robot (docs/fantasy/futures.json, scripts/season-futures.mjs) and bet like any other line (Bet Board, smallball.club/fantasy/futures/, Master Form, /bet); a SmallBall season's lines are only offered when it ends inside the Hill season, so every bet settles in the wallet it came from; settled hourly from the robot's results with a sportsbook post; Config SEASON_FUTURES = FALSE turns them off; v4.28: 📣 the Holiday Ladder's daily twist is also announced in #trash-talk (Slip, Dec 21: "we need to announce holiday twists each day in trash talk"), once a day, today's included; v4.27: 🎰 the Dinger bank (Slip, Dec 5, rebuilt Dec 21 from PR #427): SBSN Dinger Line winnings of Twitch viewers linked to an owner on the Dinger Desk go into that owner's Hill wallet, once each; owners not on the Hill have them held on the Unclaimed tab; an hourly post in the sportsbook channel lists who got what; On Air calls doPost with its own key (DINGER_KEY, Hill menu 🎰 Dinger bank link code); Config DINGER_BANK = FALSE turns it off; v4.26: 🎞 drama in the Hill Discord (Slip, Dec 21: "special announcements for classics and high drama in hill discord. Title shots get a special recap of what happened in game"): every Hill and Farm result gets a Drama score from the box score (same points as Real Stats, plus the Hill stage bonus); 10+ adds a 🔥 High drama line, 15+ marks the post 🎞 HILL CLASSIC, both with ▶ Rewatch and 📊 Box score links; title shots and the Ace's Revenge add a 📰 recap (how the runs came, top 2 bats, both pitchers); v4.25: 🤠 anyone can charge anyone in Wild West hours (Slip, Dec 20: "Anyone can charge anyone! Bring your best ball"): no reach limit until Season 1's buzzer, with a Hill feed post; v4.24: 🤠 Wild West hours (Slip, Dec 20: "No recoveries or anything for these final hours … Come and get it"): from now until Season 1's buzzer no recovery after a failed title charge and no rematch wait (script property WILD_UNTIL), with a Hill feed post; v4.23: 🎄 Holiday Ladder opening day (Slip, Dec 20: "until tomorrow 7am when the Holiday Ladder starts with one team per owner. Take highest star for each owner unless they say otherwise. Double brawl bucks and half priced items tomorrow. Items holdover until season 2. Each item is a limit of 5 … Now is the time to stock up for Hill season 2"): the next ladder can wait for a set time (NEXT_SEASON_START; the Holiday Ladder opens Mon Dec 21, 7:00 AM MT) and the closed season's board is saved as its recap (docs/hill/recap/season-1.json) just before; one club per owner keeps the Ace, else the owner's highest-star club (Config KEEP_CLUBS names a club an owner asked to keep instead); items bought on a special ladder and not used there carry into the next real season; at most ITEM_CAP (5) of each item, counting what you'll take into the next real season; Dec 21's twist is the Tree Lighting Sale (double pay + half-price shop); v4.22: 🔔 the Final Bell (Slip, Dec 20: "Push a final bell ring that opens the mound until the final whistle blows"): on Season 1's last night the Bell rings right away and stays open to everyone until the final buzzer; once a Bell charge is settled the mound opens again for the next challenger; the day's surprise Bells are done; charges made before the buzzer still count when played after it; v4.21: ♠️ every time the Ace keeps the hill is a reign defense (Slip, Dec 20: "count every time an ace keeps the hill a reign defense. When iso just lost the game but kept the hill he didn't get one"): a challenger who wins by less than the Brass Knuckles or the Bell needed, an Ace's Revenge that falls short, and a tied title game or revenge now each count as a defense with its usual points (they used to count none); one-time credit for the current reigns' missed defenses; v4.20: 👑 the quick-regain and reign-count points start with the Holiday Ladder (Slip, Dec 19: "let's save the new regain and total reign points for season 2 … take mine away that I just got and introduce it for holiday ladder and season 2"): none in Season 1 (Config CROWN_BONUS_FROM 1.5), and the ones already given in Season 1 are taken back once (reign points, career points, best reign); v4.19: 🎁 Holiday Ladder twists are a surprise and Slip approves each day's (Slip, Dec 19: "Let's day by day approve twists for holiday ladder so keep them a surprise until each day"): a twist runs only on a day listed in hold-the-hill/twists.json in the repo (ET day → twist name from HOLIDAY_TWISTS_), read every 5 minutes; no entry = no twist that day; the day's post goes out once it's approved; v4.18: ⏳ the big countdown to a season's final buzzer (Slip, Dec 19: "Have a big countdown to final bell ring for the hill season 1"): Hill feed posts 24, 12, 6, 3 and 1 hours and 30 and 10 minutes out (COUNTDOWN_HOURS) with the Ace, the top of the climb and what opens next, and a big ticking clock on the HtH Leaderboard for the last 48 hours; 🔔 4 surprise Bells on a season's last day (Slip: "4 no warning 45 minute bell rings on the last day"): FINAL_BELLS rings of FINAL_BELL_MINUTES at random Mountain times in FINAL_BELL_HOURS, no heads-up post, the Bell shield doesn't stop them, regular Bells sit out that day, one post at the start of the day says they're coming; the final buzzer post names the special ladder that opens next; 🌱 the Farm Hill keeps every club an owner has (Slip: "Farm can have multiples"); only Hold the Hill goes to one club per owner; v4.17: 🧱 the board outgrew one Sheet cell (50,000 characters), so every board save failed and the HtH Leaderboard page and alerts stopped updating from 6:50 AM MT Dec 19 while Discord kept posting; the board is now kept in pieces down the Board tab's column A, and the live page is saved even if the Sheet copy fails; v4.16: 🔁 the HtH Leaderboard page keeps saving: a GitHub key that was turned away is tried again once an hour instead of pausing the page until 🐙 Connect again, and GitHub's busy/rate-limit answers no longer pause it at all (Slip, Dec 19: "Hold the hill main page isn't updating" while Discord kept posting); v4.15: 👑 more ways to build reign points (Slip, Dec 19: "reign points for regaining the crown quickly and also for number of different reigns. More than just long reigns build up those points"): a club that takes the hill starts its new reign with ⚡ quick-regain points if it lost the hill this season not long ago (REGAIN_BONUS, 12 h +250, 24 h +150, 3 days +75, a week +40) and 🔁 reign-count points for every earlier reign this season (REIGN_BONUS, +100 for the 2nd reign, +200 for the 3rd and so on, no cap; Slip: "Dominating 1 reign shouldn't be the only way to 1000s"); title wins, the Bell, the Ace's Revenge and the Assassins playoff all count; the points count like defense points (Bench Clearer Cup, career, Revenge, Bounty Hunter); v4.14: 🎫 one-time take-back of the Brawl Bucks shared out when N*S bought an Extra Hill Club in the minute before they were switched off (his 2,000 BB was already refunded; Slip, Dec 15: "refund him and take away the distributed brawl bucks"); v4.13: ⛰️ Season 2 ends Sun Feb 7, 11:59 PM Mountain, the night before Super Bowl week (Slip, Dec 15: "Feb 7 before SUper Bowl week is good for now"); v4.12: 🎄 the Holiday Ladder is a special ladder between seasons (Slip, Dec 15): it doesn't count as a season (SEASON 1.5; Season 2 is still Season 2), runs from Season 1's close to midnight ET Dec 31 with a twist every day (config changes for the day, HOLIDAY_TWISTS), its own set of holiday items (the same powers in holiday wrapping) and one of each for every owner to start; Season 1 items wait and come back in Season 2 (items carry over between real seasons); Season 2 opens right after in the Holiday Ladder's order (THEN_SEASON_*), newcomers at the bottom; 🏛️ the Rafters rule is off (RETIRE_SEASONS 0: "a non-dominant ace could actually win"); 👥 one main-Hill club per owner at every season change, homegrown clubs too (the Ace, or else the higher club, stays); 🌱 any Farm club can be promoted, second clubs included (no FARM_PROMO_SECOND star limit); v4.11: 🎫 Extra Hill Clubs turned off (Slip, Dec 15: "Turn extra hill clubs off and unlock Jwizz"): Config SLOT_PRICES = off takes the 🎫 slot out of the shop, the Master Form, /shop and the leaderboard and stops new extra clubs registering; any unused slot already bought is refunded; 🔓 Jwizz's charge lock (189660) lifted; v4.10: 📣 one-time Hill feed announcement of Extra Hill Clubs (Slip, Dec 15: "Can we push an announcement in the hill feed?"); v4.09: 🎫 the main club pays too (Slip, Dec 15: "Main team is taxed 25% for having 1 extra team and 50% for having 2 extra teams"): while an owner has Extra Hill Clubs on Hold the Hill, Brawl Bucks their own Hold the Hill club earns are taxed SLOT_MAIN_TAX (25% with 1, 50% with 2), shared across the other owners like the 75%; 🌱 homegrown clubs still never taxed; v4.08: 🎫 Extra Hill Clubs last one season (Slip, Dec 15: "lets make them last only 1 season actually"): a slot is good for the season it's bought in; when the next season opens, extra clubs leave Hold the Hill (status Slot expired; one holding the mound stays until it loses it) and unused slots lapse; buy again to bring a club back at the bottom; v4.07: 🔒 a club ID in CHARGE_LOCKS locks only that club (Slip, Dec 15: "His farm club can be unlocked"); a Discord name or email still locks the whole owner; v4.06: 🔒 commish charge locks for misconduct (Slip, Dec 15: "Make it a feature that we can lock players for misconduct. All charges wont go through. He will drop slowly"): owners listed in Config CHARGE_LOCKS (Discord name, club ID or Google email, optional @YYYY-MM-DD end date) can't charge anyone on either ladder, declare the Ace's Revenge or join the gang; everyone else can still charge them, so they slide down; the first lock is Jwizz (Immortal Hostillians 189660); v4.05: 🎫 Extra Hill Clubs are heavy (Slip, Dec 15: "they can only charge 1 spot at a time and can only charge the ace from #1"): a club on with a bought slot charges only the club right above it (no Ladder Jump past that) and the Ace only from #1 (not through the open mound, the Bell or Golden Knuckles); Who can I charge?, the Charge buttons and club picking follow it; v4.04: 🎫 Extra Hill Club tax (Slip, Dec 15: "tax owners who join the Extra Hill Clubs, brawl buck earned with those teams gets taxed heavily and distributed to the ladder. 75%"): Brawl Bucks a club earns that came on with a bought slot (game pay, bounties, anything paid to that club) lose SLOT_TAX (75%), shared evenly across every other owner on Hold the Hill like the slot price; owners' first clubs and 🌱 homegrown clubs up from the Farm aren't taxed; v4.03: 🎫 Extra Hill Club (Slip, Dec 15: "Allow users to buy a second team on the main hold the hill for 2000 brawl bucks" … "3rd spot is 3000"): a new 🛒 shop item buys a slot for another club on Hold the Hill (2nd club 2000 BB, 3rd club 3000 BB, Config SLOT_PRICES; 3 at most; the Ace pays the same); register the club on the Master Form or /join and it starts at the bottom of the ladder; what it costs is spread evenly across every other owner on Hold the Hill (one share per owner, Slip: "spread evenly across the whole hill"), keyed email#clubId like a Farm promotion; your own clubs still can't charge each other; slots carry over from season to season; v4.02: 🎰 the morning Today's board post links the Bet Board; v4.01: ⚾ daily home run total (Slip, Dec 15: "total home runs in hill games today prop? How to make line somewhat accurate?"): an over/under on every home run hit in today's Hill and Farm games (results posted before midnight Mountain), counted from SmallBall box scores; the line = homers so far + games still expected (last 7 days' average, scaled by how much of the day is left) × homers per game (last 50 games), re-set every hour, always a half run, −110 both ways; OVER cashes the moment it's passed, UNDER pays at midnight; games whose box score can't be read are left out; off while the SmallBall login is down; v4.00: 🎰 the Bet Board (Slip, Dec 15: "a board like the new shop. One touch betting"): SmallBall.club's Bet Board places any sportsbook bet in one tap with the alerts sign-in, when it's your Hill Google email; same rules as the Master Form and /bet (biggest bet, daily free bet, self-bet juice, odds checked), and if the odds moved since the page loaded it answers with the new line instead of betting; v3.99: 🥊 Brass Knuckles soften a Knockout Punch (Slip, Dec 15): when the Ace wears Brass Knuckles and the challenger lands a 💥 Knockout Punch (4+ win), the old Ace falls halfway down the ladder (half the bottom spot, rounded down the ladder, never above the usual #3) instead of to the bottom; still no Ace's Revenge; v3.98: ⚡ the minute check steps aside for a waiting charge (Slip, Dec 14: every one-tap charge said the Hill was busy, "Seems like a quality of life improvement for hill players"): a charge, report or bet that is waiting for the Hill's lock leaves a note, and the every-minute check looks for it between its steps, hands the lock over, waits for that charge to finish, then carries on, so a charge goes in within seconds instead of waiting out the whole check (one-tap, Discord and the Master Form alike); v3.97: 📺 game IDs are watch links (Slip, Dec 14: "easy click to watch the game once it's going"): reported games, mismatched reports and wager games found link the game on SmallBall, and the HtH Leaderboard's charges carry their game ID (game) once it's in, so the leaderboard, Club Kit, alerts app and bot can link it; v3.96: ⏳ one-tap charges from the alerts app wait up to 2.5 minutes for the Hill's lock like a Master Form does (was 30 seconds, then "busy, send it again"); the app no longer waits on the reply; v3.95: 🏷️ club names really follow SmallBall: the name check runs every 30 minutes from the minute check, guarded, instead of at the end of the hourly run where an earlier step could skip it (Slip, Dec 14: Chattanooga Colonels / Teton Sliders still showed); v3.94: ⚡ faster charges: the every-minute check fetches SmallBall's games for all open charges at once before it takes the Hill's one-at-a-time lock (it used to fetch them one by one while holding it), so one-tap, Discord and Master Form charges wait far less; FLUSH_MS (script property) records how long the check held the lock; v3.93: 👥 the main Hill's charges on the HtH Leaderboard carry both club IDs too (3.87 only did the Farm), so an owner with two Hill clubs sees a fight only on the club that's in it (Slip, Dec 14: rgbartley's charge showed on both Terrapin Station and Chattanooga Colonels); v3.92: 🏷️ club names come from SmallBall itself (Slip, Dec 14): every hour the Hill takes each club's name from SmallBall's club list (the Season snapshot robot's stars.json, no login needed), then from the SmallBall login, so a renamed club shows its new name on both ladders, not the name typed on the sign-up form; v3.91: 🛒 the Hill Shop (Slip, Dec 15): buy items in one tap on SmallBall.club's shop page (alerts app and Club Kit open it) with the alerts sign-in, when it's your Hill Google email; same shop rules as the Master Form (Ace pays more, Golden Knuckles never sold, balance checked, posts in the shop channel); v3.90: 🥊 one-touch charges (Slip, Dec 15): a charge from Discord's Charge buttons replies with a ▶ Start the game link (SmallBall as your club with the opponent ready; you press Play), and the alerts app can charge in one tap for an address whose alerts sign-in is its Hill Google email; v3.89: 📧 emails switched to alerts@smallball.club once by the script itself (Slip, Dec 13); the 📧 menu item still turns it back to Google; v3.88: 📧 form-problem emails can come from alerts@smallball.club (Slip, Dec 13): with menu 📧 Email: send from alerts@smallball.club switched on (script property MAIL_VIA = bot) they go through the bot's /mail route (Cloudflare Email Service), and through Google as before if the bot can't send one; off by default; v3.87: 👥 the HtH Leaderboard's charges carry both club IDs (chId/dfId), so the Club Kit shows a fight only on the club that's in it, not on the owner's other Hill club; v3.86: 💸 the Tournament payday post no longer lists "Unclaimed, waiting for you" winnings for owners not on the Hill (still held for them on the Unclaimed tab); v3.85: 👥 owners with 2+ clubs on a ladder pick which club is charging (Master Form "Charging with", /charge club:, the 🥊 Charge buttons name your club); rest and rank are checked for that club; you can't charge your own other club (the Ace included); 🥇 Golden Knuckles go only on the club that came up from the Farm; /reach and the Discord ID update cover every club; v3.84: 🐕 the Farm Dog's stars are checked every minute, so a 7★ Farm Dog goes up right away; ⭐ the Farm Hill board shows every club's real SmallBall stars (snapshot first), not the last hourly check of 8 clubs or the sign-up stars; v3.83: ⭐ star levels fall back to SmallBall's own stars from the Season snapshot robot (docs/seasons/<n>/stars.json) when the Hill's login can't read a club, so Farm clubs past 7★ really get promoted (Crez's Kingdom Keys read 3★, was 7★); the Farm Dog's stars are checked every hour; 🥇 Golden Knuckles (Slip): every club promoted from the Farm Hill earns one, never sold, carried across seasons: charge the Ace from anywhere, any time (no open mound, recovery or rematch wait), and any win takes the hill (the Ace's Brass Knuckles don't count); a big 🌟 CALLED UP post in the Hill feed and a 3-day promotion banner on the leaderboard; v3.82: 📉 a lost ladder charge costs as many spots as you reached up (Slip: reach 3 up and lose, drop 3; one up, drop 1), Config LADDER_LOSS_DROP (reach or a number); the Farm still drops 1; v3.81: 📊 Hill games played on the HtH Leaderboard: today, the last 7 days and the season, Hill and Farm (board.json games); v3.80: 📡 games are found the moment they start: SmallBall now hides a game's runs until it has aired, and the Hill was waiting for them, so Game found came ~20 minutes late; the result posts as soon as SmallBall shows the score; head-to-head wagers find their game the same way; v3.79: ⚡ faster Discord posts: the post goes out first and the HtH Leaderboard rebuilds once afterwards (it used to rebuild and save to GitHub before every post); a busy Hill waits longer for a form and tells the player if it still can't take it; v3.78: 📱 the Master Form fits a phone: charge choices read #rank · owner · club ID, THE ACE / THE FARM DOG say just (title shot), shorter help text (old labels still accepted); v3.77: 🕐 times players read (rest, rematch, season opening, sportsbook header) say ET; the sheet's entries, the Bell and the daily reset stay on Mountain; v3.76: 🌟 Farm promotion: a Farm club past FARM_MAX_STARS (7★+) goes up to the bottom of Hold the Hill the next time it holds the Farm mound, and Farm #1 becomes the Farm Dog; an owner's second club can come up this way if it joined the Farm at FARM_PROMO_SECOND (4)★ or under; owners with 2+ Hill clubs pick the club when charging or reporting; v3.75: 🎄 the next season opens by itself right after one closes (NEXT_SEASON_NAME/END/FRESH): the Holiday Ladder follows Season 1, fresh climb in sign-up order, the Ace on the mound stays, Brawl Bucks kept, ends Dec 31 11:59 PM MT; SEASON_NAME labels a season in posts and on the leaderboard; v3.74: 🎄 Season 1 ends Sun Dec 20, 11:59 PM Mountain (SEASON_END); v3.73: 🪞 you can bet on yourself (your own charge, matchup line, tournament match or game, and futures), never against yourself; your odds carry extra juice (SELF_JUICE, 10%), and the post says you get better odds on other teams; v3.72: 🔥 the Ace's Revenge must be declared within 12 hours (Config set to 12; a pending window is capped at 12 hours after the reign ended); the leaderboard shows the declare-by countdown; v3.71: 🌙 the open-mound clock runs overnight too (MOUND_QUIET now blank; SmallBall doesn't sleep); v3.70: 🏷️ club names follow SmallBall hourly on both ladders (a renamed club shows its new name on the board and in posts); v3.69: 🏆 tournament bets settle every 5 minutes (was hourly); v3.68: 🏆 Slow Pitch bets game by game: each club's game has its own line, and the match line (total runs) re-prices after game 1 and stays open until game 2 is found; v3.67: 🏆 tournament betting: moneylines on SBTC bracket matches (odds from SmallBall stars, open until a game in the match is found, no betting on your own match), bet with /bet or the Master Form from the Hill wallet, settled hourly with a post; lines on the Sportsbook tab; v3.66: 🎟️ open bets: the leaderboard's 🎰 Sportsbook tab lists every open bet (who, the bet, odds, stake, what it pays) and the latest winners, and /me lists your own; v3.65: 🔔📣 when the Bell rings, the Hill Heckler calls out everyone on the climb who can answer it in #trash-talk; v3.64: 🎁 one-time commish gift: a free Margin Eraser for rgbartley; v3.63: 💰 Bounty Hunter on a revenge reign counts the reign it came back from (a take-back), one-time top-up for the bounty already paid; v3.62: 📝 board.json's prefill also names the Register fields and the shop / Discord ID / who-can-I-charge actions, for the Club Kit's My SBTC page; v3.61: 🗡️ once a gang starts forming, title shots wait up to AAR_HOLD_HOURS (12) for it to fill; v3.60: 📨 /gang do:Invite who:@someone, a gang member invites an owner (with a Join button; they still choose); v3.59: the leaderboard's 🗡️ Assassins banner and 🏛️ Rafters list come from the main Hill (they were stuck in the Farm's part); v3.58: 🗡️ starting the gang follows the open mound: when the title shot opens to #2, #2 can start the gang too (24/48-hour backstop stays); v3.57: 📣 one-time ping that the Gauntlet window is open now; v3.56: 🗡️ nudges to gang up: ⏰ reminders every 12 h while the window sits open and a post each time the Ace defends again, 🔁 #2 can start the gang after 24 h (#3 after 48 h), 🧲 recruiting pings tag the next clubs up, 🔥 pot hype at each firepower step, 🎰 a sportsbook line (Will the Ace survive the Gauntlet?) from full-and-funded until the first Gauntlet result; v3.55: 🗡️ Assassins buy-in: the gang puts 250+ BB in the pot (any split, /gang bb:), more pot = more firepower (Ace's runs count 80% → 50%), the gang's combined runs vs the Ace's, #1 pulls the trigger (/gang do:Go); Iron Ace takes the pot + bounty, a winning gang gets its buy-in back; v3.54: 🏛️ the Rafters: the club that finishes a season as the Ace retires for RETIRE_SEASONS (5) seasons, #1 inherits the mound, the owner can /join with another club; the Rafters list is on the leaderboard (and feeds the Champions Ladder, planned); v3.53: only the #1 contender can start the gang (others join after; if #1 calls it off, the gang breaks up); v3.52: the Ajax Assassins Rule command is /gang; v3.51: 🗡️ The Ajax Assassins Rule (in honor of N*S): after 10 straight defenses a gang of 2 can team up on the Ace (/gang), 3 at 15, 4 at 20…; the Ace must beat every one in the Gauntlet or the gang plays off for the Hill (old Ace to #1 with a free charge back), Iron Ace keeps the bounty; banner + rules on the leaderboard; v3.50: 🥊 every card where the ladder moves (results, newcomers, the mound or the Bell opening, a new season) gets a Charge now button that opens who you can charge, plus a /reach tip; v3.49: 💸 unclaimed Brawl Bucks: tournament winnings for owners not on the Hill are held on an Unclaimed tab until they join, then paid in with a post; the board lists what's waiting; v3.48: 💰 tournament payday: finished SBTC tournaments pay Brawl Bucks into Hill wallets (playing, match wins, places, Scramble stroke-play winners), once each, with a Discord post; v3.47: 🌱 the Farm feed can be just a channel ID or link (the bot posts there), no webhook needed; v3.46: 🎟️ the daily free bet works on any sportsbook bet (matchup lines, futures, 🔮 matchup odds, not just 🎯🌙🎲); v3.45: 🌱 Farm Hill posts can have their own Discord feed (Config FARM_WEBHOOK_URL); v3.44: the bot sends every private reply itself (Discord throttles replies from Google), so buttons stop hanging on "thinking"; v3.43: Discord's 1015 block on Google goes through the bot relay right away; v3.42: the Hill part of the 🪪 My SBTC Account card; v3.41: 🃏 feed posts are cards (colored stripe + title), charges / new Aces / Prop of the Hour carry 🎰 bet and 🥊 charge buttons, and a ⛰️ Hill panel: tap to charge, bet, shop, me; v3.40: 🎟️ /join puts a Discord-only player on the Hill (or the 🌱 Farm by stars); v3.39: 🤖 Discord bot commands (/charge /item /bet /reach /me) through a Cloudflare Worker, same rules as the form; v3.38: board charges carry both ranks (to highlight who's charging whom on the climb); v3.37: items have no daily limit (ITEM_COOLDOWN_HOURS 0 = none); v3.36: 🎯 Prop of the Hour in the Hill feed (25% boost), 🎟️ daily free bet (stake 0), ⏰ last-call posts, 🔗 one-tap bet links; v3.35: 🎰 sportsbook rework: matchups are moneyline only, 🌙 daily Ace-at-midnight bets, 🎲 daily fun props, ⚾ player props (homers, pitcher Ks) from box scores; v3.34: 🐕 an empty Farm doghouse fills itself with Farm #1; v3.33: 🐕 the Farm Ace is now the Farm Dog (posts, form, board), Farm-only owners show in the Brawl Bucks wallet list; v3.32: recovery after losing at the Ace defaults to 42 minutes (0.7 h); v3.31: Hill games pay Brawl Bucks with no daily limit (PAID_GAMES_PER_DAY 0 = no limit); v3.30: the ⏳ title-shot clock data now reaches the main board; v3.29: ⏳ the open mound counts down to the next title-shot spot (4h 20m a spot by default); v3.28: every Discord post ends with a ━━━ break line; three title-charge items: 💥 Brass Knuckles as a Knockout Punch, 🔁 Mulligan, 💰 Bounty Hunter; v3.27: clean Discord posts (Game found: the two clubs, watch link, when it's over): one @member · Club · ID line per club (club and ID link to the team page), results and charges lead with those lines, standings list the climb the same way, every post carries the leaderboard link; v3.26: 🏁 Fresh start stamps Opening Day, leaves clubs that moved ladders where they went and puts BOTTOM_CLUBS (the commish's own) last; the board shows each player's biggest bet right now; and the board page throws a 24-hour Opening Day party; v3.25: fixes from lithodora's review: a charge names the exact club first (owners with several Farm clubs), moved-down clubs can register back on the Hill after a call-up, Farm-only owners can shop, bet, vote and wager from the shared wallet, and Farm games count toward the daily streak; v3.24: 🏁 Fresh start: one menu item wipes both ladders' results and every Brawl Bucks wallet, re-ranks both by sign-up order, and crowns the tournament champion's owner as the Ace if they're on the Hill; v3.23: Discord times say "(your time)", Mountain times say MT; the Farm Hill is an open ladder, no reach limit, cooldowns, recovery, Bell or margins; v3.22: the Farm Hill is for clubs at 7.77★ and under (10-star scale), owners can put several young clubs on it, smaller clubs register onto it by themselves, ⬇️ move-down tool; v3.21: 🌱 the Farm Hill, a second ladder on the same engine (shared Brawl Bucks wallet, same Master Form, its own Ace, mound and Bell, call-ups when a club outgrows it); v3.20: 🩹 a failed charge at the Ace drops you to #5 and you recover 2 hours (3 if the Ace wore Brass Knuckles) before you can charge anyone; v3.19: pre-fill link worked out hourly outside the lock; dashboard waits longer for a busy check; v3.18: pre-filled charge links for the Club Kit (⚔️ Charge this club); v3.17: 🎛️ Commish dashboard (Sheet menu: settings in plain words, live status, Ring/Skip/Pause the Bell); v3.16: 🔔 The Bell (a few random one-hour windows a week when anyone can charge the Ace: win by 3+ for the title, less = #1 contender; Ace bounty + 48 h shield); v3.15: faster open mound (#2 can charge the Ace after 8 hours, then one more spot a day, never widening overnight); v3.14: "Master Form" and "Live Hold the Hill Leaderboard" everywhere; v3.13: 🏟️ The Bleacher Vote (players' season award); v3.12: no betting on yourself (wagers are for that), tuned Brawl Bucks pay and item prices, 3 paid Hill games a day, 🛒 shop channel, The Sharp = betting winnings, 🔥 The Grinder award, 250 BB bet ceiling; v3.11: bets capped at 4.2% of your Brawl Bucks, head-to-head wagers 4.2% (10% with the commish's OK); v3.10: 🪜 Ladder Jump+, 🔥 Hill streaks (daily Brawl Bucks for playing, growing every day in a row, milestones), 🌧️ Rain Delay item, +15 charge bonus; v3.9: 🛒 Brawl Bucks items (🥊 Brass Knuckles, 🧽 Margin Eraser, 🪜 Ladder Jump), Brawl Bucks for every Hill game, title charges can need a margin; v3.8: 🥊 Start-the-game links in Discord that open SmallBall on your opponent with your club checked, clickable club IDs on the board; v3.7: a cleaner form with 🥊 Charge the Hill up top, 🤝 head-to-head wagers (straight up, odds or run line, up to 250 BB a side), The Hustler award, commish fines that split a cheater's Brawl Bucks across the league; v3.6: the HtH Leaderboard lives on GitHub Pages (fast, and old board links forward there), tidy Discord links; v3.5: HtH Leaderboard and form links on the big posts, Discord posts that get blocked are retried instead of lost, v3.4: Who can I charge?, v3.3: the Ace on top of the Climb, v3.2.1: sturdier Discord posting, Check SmallBall now, 1-minute checks, Discord ID update, louder rejections, callout test, club IDs everywhere, 📣 callouts fix, rejections posted in Discord, overlapping charges, launch reset, watch links, betting-close wording, everything sportsbook in #sportsbook, preseason matchup lines, #sportsbook channel, 🔮 matchup lines, bet option fix, #hill-log, form link on the board, 🤖 auto-reporting, stars from the form, star-gap odds, scaled upset bonus, ♠️ Ace futures, demo board, 🎰 Hill Sportsbook + My bets, season start date, 1-hour charges, daily Brawl points, open mound, The Bench Clearer Cup)
 * Google Sheets + Google Form + Discord webhook engine
 * Version 1.1
 *
 * HtH Leaderboard: a live web page (see the bottom of this file). Deploy → New deployment → Web app,
 *   Execute as: Me, Who has access: Anyone. Share that URL.
 *
 * v1.1 (built with what the SmallBall chat knows about the game):
 *   - No accept step: SmallBall challenges are just played. Declaring a challenge starts the clock.
 *   - One "Report my game" step: game ID, game type and score together. The challenger's report
 *     settles it once the game has aired; the defender only reports to dispute it.
 *   - Ties happen in SmallBall. TIE_RULE in Config: HOLD (defender/Ace keeps it, no points) or REPLAY.
 *   - Game types that count are set in Config (ALLOWED_KINDS).
 *   - Results post after the game has aired (POST_DELAY_MINUTES), so nobody gets spoiled.
 *   - SmallBall's game record needs a login (it answers 401 signed out), so the script can't read
 *     games itself; matching reports settle it, mismatches go to the commish.
 *
 * SETUP (once):
 *   1. Create a blank Google Sheet.
 *   2. Extensions → Apps Script. Delete the starter code, paste this whole file, save.
 *   3. Run `setup` (approve the permissions it asks for).
 *   4. In the new "Config" tab, paste your Discord webhook URL next to DISCORD_WEBHOOK_URL.
 *   5. Players → select the first Ace's row → menu ⛰️ Hold the Hill → Crown selected player as Ace.
 *
 * Everything players do goes through the one form. The script checks every rule,
 * updates the tabs, and posts results/standings to Discord. Anything it can't settle
 * on its own lands in the Challenges tab with Status = Review for the commish.
 */

// ───────────────────────────── Constants ─────────────────────────────

const SHEETS = {
  CONFIG: 'Config',
  PLAYERS: 'Players',
  CHALLENGES: 'Challenges',
  MATCHES: 'Matches',
  REIGNS: 'Reigns',
  PAYOUTS: 'Payouts',
  LINES: 'Lines',
  STARS: 'Stars',
  BETS: 'Bets',
  WAGERS: 'Wagers',
  LEDGER: 'Ledger',
  ITEMS: 'Items',
  VOTES: 'Votes',
  STREAKS: 'Streaks',
  LOG: 'Log',
};

const HEADERS = {
  Config: ['Key', 'Value', 'Notes'],
  Players: ['Email', 'Discord', 'DiscordID', 'OwnerID', 'Club', 'ClubID', 'Status', 'Rank', 'Joined',
    'Wins', 'Losses', 'CareerPts', 'Defenses', 'Reigns', 'BestReignPts'],
  Challenges: ['ID', 'Type', 'Status', 'Challenger', 'ChallengerName', 'Defender', 'DefenderName',
    'Created', 'AcceptedAt', 'Deadline', 'GameID', 'GameKind', 'FirstReport', 'ChallengerReport', 'DefenderReport', 'CommishScore', 'Notes'],
  Matches: ['MatchID', 'Date', 'Season', 'ChallengeID', 'Type', 'GameID', 'Winner', 'WinnerEmail',
    'Loser', 'LoserEmail', 'WinnerRuns', 'LoserRuns', 'Margin', 'Outcome', 'Points', 'Source'],
  Reigns: ['Reign', 'Season', 'Email', 'Discord', 'Club', 'Start', 'End', 'Defenses', 'ReignPts', 'EndedBy', 'Revenge'],
  Payouts: ['Day', 'Season', 'Email', 'Discord', 'Spot', 'Pts'],
  Lines: ['ChallengeID', 'Season', 'Opened', 'Closes', 'Status', 'Away', 'AwayEmail', 'Home', 'HomeEmail', 'AwayML', 'HomeML', 'Fav', 'FavRL', 'DogRL', 'Total', 'OverOdds', 'UnderOdds', 'Result'],
  Stars: ['ClubID', 'Club', 'Stars', 'Source', 'Updated'],
  Bets: ['BetID', 'Placed', 'Season', 'Email', 'Bettor', 'ChallengeID', 'Market', 'Pick', 'Odds', 'Stake', 'Status', 'Profit'],
  Wagers: ['WagerID', 'Season', 'Offered', 'Status', 'Maker', 'MakerName', 'MakerClubID', 'Taker', 'TakerName', 'TakerClubID', 'Terms', 'Line',
    'MakerStake', 'TakerStake', 'Expires', 'AcceptedAt', 'Deadline', 'GameID', 'MakerRuns', 'TakerRuns', 'AirsAt', 'Winner', 'Settled', 'Notes'],
  Ledger: ['Date', 'Season', 'Email', 'Player', 'Amount', 'Reason'],
  Items: ['Date', 'Season', 'Email', 'Player', 'Item', 'Action', 'Price', 'ChallengeID', 'Notes'],
  Streaks: ['Email', 'Player', 'Streak', 'Best', 'LastPlayed', 'Season'],
  Votes: ['Date', 'Season', 'Email', 'Voter', 'Pick', 'PickEmail'],
  Log: ['Time', 'Actor', 'Action', 'Details'],
};

// Columns kept as plain text so Sheets never turns IDs into numbers or "5-3" into a date.
// 📺 v3.97: a game's watch page on SmallBall, and a Discord link for "game 123"
const watchUrl_ = function (gid) { return 'https://play.smallball.com/training?watch=' + encodeURIComponent(norm_(gid)); };
const gameLink_ = function (gid) { return '[' + norm_(gid) + '](<' + watchUrl_(gid) + '>)'; };
const TEXT_COLUMNS = ['MakerClubID', 'TakerClubID', 'Line', 'Value', 'Day', 'DiscordID', 'OwnerID', 'ClubID', 'GameID', 'ChallengerReport', 'DefenderReport', 'CommishScore'];

const DEFAULTS = {
  DISCORD_WEBHOOK_URL: ['', 'Discord channel → Edit Channel → Integrations → Webhooks → New Webhook → Copy URL'],
  SEASON: [1, 'Current season number'],
  SEASON_START: ['2026-11-27 00:00', 'When the season opens, Mountain time (YYYY-MM-DD HH:MM). Clubs can register before this; charges and Brawl points start here.'],
  RETIRE_SEASONS: [0, '🏛️ The club that finishes a season as the Ace retires for this many seasons (0 = off). The owner can keep playing with another club'],
  SEASON_NAME: ['', 'Optional name for this season in posts and on the leaderboard (blank = Season N)'],
  NEXT_SEASON_NAME: ['🎄 Holiday Ladder', 'Next season, started automatically right after this one closes: its name (blank = no automatic next season)'],
  NEXT_SEASON_END: ['2026-12-31 23:59', 'Next season: when it ends, Mountain time (YYYY-MM-DD HH:MM)'],
  NEXT_SEASON_SPECIAL: ['', '🎄 Next season is a special ladder between seasons (yes/blank): it doesn\'t count as a season (Season 1 → 1.5 → 2), has its own items (one set each to start) and the holiday twists'],
  THEN_SEASON_NAME: ['', 'The season after the next one, opened right after it closes (moves into NEXT_SEASON_* when the next season opens)'],
  THEN_SEASON_END: ['', 'That season: when it ends, Mountain time (blank = not set yet)'],
  THEN_SEASON_FRESH: ['', 'That season: yes = fresh climb, no = the ladder carries over'],
  HOLIDAY_TWISTS: ['yes', '🎄 Holiday Ladder twists (yes/no): a different rule each day (ET), see the leaderboard'],
  NEXT_SEASON_FRESH: ['yes', 'Next season: yes = fresh climb (everyone back in sign-up order, 0-0; the Ace who inherits the mound stays), Club Bucks wallets kept. no = ladder carries over'],
  SEASON_END: ['2026-12-20 23:59', 'When the season ends, Mountain time (YYYY-MM-DD HH:MM). New charges lock then; charges already made can still be played and reported.'],
  FORM_LINK: ['https://tinyurl.com/holdthehillsb', 'Link to the Master Form, shown as a button on the HtH Leaderboard'],
  GITHUB_REPO: ['slipnsliders/smallball-tools', 'Optional: the GitHub repo that hosts the HtH Leaderboard (owner/repo). Connect it from the Hill menu'],
  GITHUB_PATH: ['docs/hill/board.json', 'Where the board data goes in that repo (the page sits next to it)'],
  BOARD_LINK: ['', 'Link to the live HtH Leaderboard for Discord posts (a short link is nice). Blank = the web app link, found on its own'],
  BOOK_WEBHOOK_URL: ['', 'Optional: a webhook for a #sportsbook channel. Bets and the daily odds board post there instead of the main feed'],
  BOOK_ODDS_EVERY_HOURS: [1, 'How often the odds board posts to the sportsbook channel, in hours (only when something changed)'],
  NUDGES: ['TRUE', 'Callouts that nudge idle clubs to charge (TRUE/FALSE)'],
  NUDGE_HOURS: ['11,17,21', 'Hours (Mountain, 0-23) the callouts can post'],
  NUDGE_IDLE_HOURS: [24, 'A club gets called out after this many hours without charging'],
  NUDGE_MAX: [3, 'Most clubs called out at a time'],
  TALK_WEBHOOK_URL: ['', 'Optional: a webhook for #trash-talk. Callouts post there instead of the main feed'],
  FARM_TALK_WEBHOOK_URL: ['', '🌱 Optional: a webhook for the Farm\'s own trash-talk channel (#farm-trash). Farm drama, title fights, new Farm Dogs and the Farm\'s nightly wrap post there; empty = they go to TALK_WEBHOOK_URL'],
  POST_REJECTIONS: ['TRUE', 'Post rejected form submissions in Discord with the reason, tagging the player (TRUE/FALSE)'],
  HELP_WEBHOOK_URL: ['', 'Optional: a webhook for #hill-help. Rejected submissions post there instead of the main feed'],
  LOG_WEBHOOK_URL: ['', 'Optional: a webhook for a PRIVATE commish channel (#hill-log). Every Log line goes there, batched every 5 minutes'],
  AUTO_DETECT: ['TRUE', 'Find Hill games on SmallBall automatically (TRUE/FALSE). Hand reports still work'],
  UPSET_POINTS: ['5,25,75', 'Upset bonus Brawl points when a lower-star club wins, by star gap: 1★, 2★, 3★ or more'],
  BUSH_MAX_STARS: [7, 'Best of the Bush award: clubs with this many stars or fewer'],
  BOOK_ON: ['TRUE', 'Sportsbook on (TRUE/FALSE). Play money only'],
  BOOK_BANKROLL: [10000, 'Club Bucks every player starts the season with'],
  BOOK_WINDOW_MIN: [0, 'Minutes after a charge that betting on it stays open (0 = bets lock at the charge; matchup lines carry the action)'],
  SELF_JUICE: [0.1, 'Betting on yourself (your own game, match or futures; never against yourself): your winnings are cut by this much (0.1 = 10%)'],
  BOOK_HOLD_HOURS: [48, 'Matchup bets: refunded if that charge is not played within this many hours'],
  BOOK_VIG: [0.045, 'House edge built into the odds (0.045 = 4.5%)'],
  SEASON_FUTURES: ['TRUE', '📈 SmallBall season futures (league winners, up/down, win totals) from the Season Futures robot (TRUE/FALSE)'],
  BOOK_POST_BETS: ['TRUE', 'Post each bet in Discord (TRUE/FALSE)'],
  WAGER_ON: ['TRUE', 'Head-to-head wagers on (TRUE/FALSE). Needs the sportsbook on'],
  BET_MAX_PCT: [4.2, 'Most you can put on one sportsbook bet, as a % of your Club Bucks right now'],
  BET_MAX_FLAT: [2500, 'And never more than this many Club Bucks on one bet or wager (a commish-OK big wager can go past it)'],
  SHOP_WEBHOOK_URL: ['', 'Discord webhook for the 🛒 shop channel (purchases, items used, refunds). Blank = they post in the sportsbook channel'],
  TOURNEY_PAY: ['TRUE', '💰 Finished SBTC tournaments pay Club Bucks into Hill wallets (TRUE/FALSE)'],
  DINGER_BANK: ['TRUE', '🎰 SBSN Dinger Line winnings (Twitch viewers linked to an owner on the Dinger Desk) go into Hill wallets (TRUE/FALSE)'],
  TOURNEY_BB_PLAY: [250, '💰 Club Bucks for every club that plays a tournament'],
  TOURNEY_BB_WIN: [150, '💰 Club Bucks for every match win (in a Scramble, each club on the winning team)'],
  TOURNEY_BB_PLACES: ['3000,1500,750,750', '💰 Club Bucks for 1st, 2nd, 3rd, 4th... (comma separated; Scramble teams: each club on the team)'],
  TOURNEY_BB_STROKE: ['1500,1000,1000', '💰 Scramble stroke play: low team net (each club), low player net, low player gross'],
  FARM_WEBHOOK_URL: ['', 'The 🌱 Farm Hill feed (Farm charges, results, new Farm Dogs): a Discord webhook, or just the channel ID or link (the bot posts there). Blank = Farm posts go in the main Hill feed'],
  VOTE_DAYS: [7, 'The 🏟️ Bleacher Vote opens this many days before the season ends'],
  PAID_GAMES_PER_DAY: [0, 'How many Hill games a day pay Club Bucks per player. 0 = no limit: every game pays'],
  WAGER_MAX_PCT: [4.2, 'Most either side can put on one head-to-head wager, as a % of their Club Bucks right now'],
  WAGER_BIG_PCT: [10, 'With the commish\'s OK (menu: 🤝 Allow a big wager), a head-to-head wager can go up to this %'],
  WAGER_OFFER_HOURS: [24, 'Hours a wager offer stays open for the other player to accept'],
  WAGER_PLAY_HOURS: [48, 'Hours after a wager is accepted to play the game that settles it (else everyone is refunded)'],
  ITEMS_ON: ['FALSE', 'Club Bucks items shop on (TRUE/FALSE). Needs the sportsbook on. The 🛒 menu item turns it on'],
  ITEM_PRICES: ['knuckles:2500,eraser:2000,jump:1500,jumpplus:3000,rain:1000', 'Item prices in Club Bucks: Brass Knuckles, Margin Eraser, Ladder Jump, Ladder Jump+, Rain Delay'],
  BOOK_LOOK: ['TRUE', '🎰 Sportsbook channel: one live board a day, paper tickets and receipts, drawn by the Discord bot (TRUE/FALSE). FALSE = the old text posts'],
  POTH_IN_BOOK: ['TRUE', '🎯 The Prop of the Hour posts in the Sportsbook channel (TRUE/FALSE). FALSE = in the main Hill feed'],
  CLUB_CARDS: ['TRUE', '🃏 Club cards and matchup graphics in the charge and result posts (TRUE/FALSE). Drawn by the Discord bot; FALSE = text posts'],
  BINDER_PRICES: ['100:5000,250:10000,500:18000', 'Collector Cards binder pages in Club Bucks (smallball.club/cards/open/): slots:price. Kept for good'],
  CARD_PRICES: ['line:500,sticker:400,look:1500', 'Club card upgrades in Club Bucks (/card in Discord): an extra line of your own words, a sticker, a special look. Kept for good'],
  ITEM_ACE_X: [2, 'The Ace pays this many times the price for an item'],
  CHARGE_LOCKS: ['', '🔒 Commish charge locks for misconduct: owners who can\'t charge anyone (both ladders, the Ace\'s Revenge and the gang too). Others can still charge them. Comma separated Discord names, club IDs or Google emails; add @YYYY-MM-DD to lift it after that day (Mountain), e.g. Jwizz@2026-12-31. Delete an entry to lift it now'],
  SLOT_MAIN_TAX: ['25,50', '🎫 % taken from what an owner\'s main Hold the Hill club earns while they have 1, 2… Extra Hill Clubs on the Hill (comma separated), shared across every other owner. Homegrown clubs are never taxed'],
  SLOT_TAX: [75, '🎫 % of the Club Bucks an Extra Hill Club earns (game pay, bounties…) that is taken and shared evenly across every other owner on Hold the Hill. 0 = no tax. First clubs and homegrown clubs are never taxed'],
  SWAP_PRICE: [10000, '🔁 Club swap on Hold the Hill (Slip, Dec 21): free on a special ladder (the Holiday Ladder); in a real season it costs this many Club Bucks, the new club starts at the bottom and is heavy (like an Extra Hill Club) for the rest of the season. off = no swaps'],
  SLOT_PRICES: ['20000,30000', '🎫 Extra Hill Club: Club Bucks for an owner\'s 2nd club on Hold the Hill, then the 3rd (comma separated; one price per extra club, so 2 prices = 3 clubs at most). The Ace pays the same'],
  ITEM_COOLDOWN_HOURS: [0, 'Hours between items for each player (0 = no limit: an item on every charge if you like)'],
  PLAY_BUCKS: ['played:100,win:250,charge:100', 'Club Bucks for a Hill game: both clubs get played, the winner also gets win, the challenger also gets charge'],
  STREAK_BUCKS: ['day:150,step:50,max:400', 'Daily 🔥 Hill streak pay: day = any day you play a Hill game; +step more for each day in a row (day 2 +5, day 3 +10 …), up to max extra a day'],
  STREAK_MILESTONES: ['3:250,7:750,14:1500,21:2500,28:4000', 'One-time streak bonuses: days:BB'],
  STATE_LAST_STREAK_DAY: ['', 'Managed by script'],
  WAGER_KINDS: ['big', 'Game types that can settle a wager, comma separated: big, pro, exhibition'],
  BOTTOM_CLUBS: ['8897', 'Club IDs that start at the bottom of their ladder after a 🏁 Fresh start (the commish\'s own clubs), comma separated'],
  PRIZES: ['SmallBall Tickets and pictures of dogs', 'Shown on the board and in the awards post'],
  CHALLENGE_REACH: [3, 'How many spots above you that you can challenge'],
  MATCH_HOURS: [1, 'Hours after a challenge is declared to start the game and report it'],
  TIE_RULE: ['HOLD', 'HOLD = a tie keeps the defender (or the Ace) in place, no points; REPLAY = play another game'],
  ALLOWED_KINDS: ['big', 'Game types that count, comma separated: big, pro, exhibition'],
  POST_DELAY_MINUTES: [25, 'Wait this long after the first report before posting a result (official games air about 22 minutes). 0 = right away'],
  COOLDOWN_HOURS: [24, 'Hours before the same two players can play each other again'],
  BASE_REWARD: [10, 'Points for the first defense'],
  DOUBLE_UNTIL: [6, 'Defense reward doubles through this defense, then stays flat'],
  REGAIN_BONUS: ['12:250,24:150,72:75,168:40', '👑 Quick-regain reign points: take the hill back within this many hours of losing it (this season) and the new reign starts with these points (hours:pts, the first window that fits; blank = off)'],
  NEXT_SEASON_START: ['', '🎄 When the next season opens (Mountain time, e.g. 2026-12-21 07:00). Blank = right after this one closes'],
  KEEP_CLUBS: ['', '👥 One club per owner: club IDs an owner asked to keep (otherwise the Ace, else their highest-star club)'],
  NEW_ITEMS_FROM: [2, '🛒 The Season 2 items (🛡️ Shield, 🩹 Bench Insurance, 🎲 Double or Nothing, 🎯 Called Shot, 🪤 Trap Card, 🚶 Intentional Walk) go on sale from this season number'],
  NEW_ITEM_RULES: ['shield:6,called:1000,double:3000,trap:2,walkpay:250,immune:3', '🛒 Season 2 item sizes: Shield hours, Called Shot ₵ per run called, Double or Nothing bonus ₵, Trap Card extra drop, ₵ a walked club gets, walks of the same club before it\'s immune (per season)'],
  ITEM_CAP: [5, '🛒 Most of each item an owner can hold (0 = no limit). On a special ladder it counts what carries into the next season'],
  CROWN_BONUS_FROM: [1.5, '👑 Quick-regain and reign-count points start with this season number (1.5 = the Holiday Ladder)'],
  REIGN_BONUS: ['step:100,max:0', '👑 Reign-count points: your 2nd reign this season starts with step points, the 3rd with 2 × step and so on, up to max (max:0 = no cap; step:0 = off)'],
  REVENGE_THRESHOLD: [500, "Reign points needed to earn the Ace's Revenge"],
  REVENGE_DECLARE_HOURS: [12, "Hours a dethroned Ace has to declare the Ace's Revenge"],
  EX_ACE_RANK: [3, 'Ladder spot a dethroned Ace drops to'],
  LADDER_LOSS_DROP: ['reach', '📉 Lose a ladder charge and you drop this many spots: reach = as many spots as you reached up (at least 1), or a number like 1. The Farm always drops 1'],
  ACE_LOSS_RANK: [5, '🩹 Lose a charge at the Ace (title, Bell or revenge) and you drop to this spot (or one spot, if you were already lower)'],
  ACE_LOSS_REST_HOURS: [0.7, '🩹 After losing a charge at the Ace: hours of recovery before you can charge anyone (0.7 = 42 minutes)'],
  ACE_LOSS_REST_KNUCKLES_HOURS: [3, '🩹 The same, when the Ace was wearing Brass Knuckles'],
  MOUND_OPEN_MAX: [5, 'Open mound: only #1 can charge the Ace at first; with no title charge it opens one more spot at a time, down to this spot'],
  MOUND_FIRST_HOURS: ['4:20', 'Open mound: time with no title charge before #2 can charge the Ace too (hours, or H:MM like 4:20)'],
  MOUND_STEP_HOURS: ['4:20', 'Open mound: after that, time for each further spot (#3, #4...) (hours, or H:MM like 4:20)'],
  BELL_PER_WEEK: [3, '🔔 The Bell: open-mound windows a week (0 = off). While it rings, anyone on the climb can charge the Ace'],
  BELL_MINUTES: [60, '🔔 The Bell: how long each window lasts'],
  BELL_WEEKDAY: ['06:30-08:00, 11:30-13:00, 21:00-22:30', '🔔 The Bell: Mountain-time windows it can ring in, Mon–Fri'],
  BELL_WEEKEND: ['08:00-10:00, 13:00-15:00, 21:00-22:30', '🔔 The Bell: Mountain-time windows it can ring in, Sat–Sun'],
  BELL_GAP_HOURS: [36, '🔔 The Bell: at least this many hours between rings'],
  BELL_WARN_MINUTES: [30, '🔔 The Bell: heads-up post this many minutes before it rings'],
  BELL_MARGIN: [3, '🔔 The Bell: win by this much to take the title. A smaller win makes you the #1 contender'],
  BELL_SHIELD_HOURS: [48, '🔔 The Bell: after the Ace beats a Bell charge, no Bell rings for this long'],
  AAR_ON: ['yes', '🗡️ Ajax Assassins Rule (main Hill): after AAR_START straight defenses, a gang can team up on the Ace (yes or no)'],
  AAR_START: [10, '🗡️ Straight defenses before a gang of 2 can form (a gang of 3 after AAR_STEP more, and so on)'],
  AAR_STEP: [5, '🗡️ Every this many more defenses, the gang grows by one club'],
  AAR_HOURS: [24, '🗡️ Hours to play each Gauntlet game and each playoff round'],
  AAR_HOLD_HOURS: [12, '🗡️ Once a gang starts forming, title shots wait this many hours for it to fill (0 = no hold)'],
  AAR_POT_MIN: [2500, '🗡️ Club Bucks the gang must put in the pot before it can go (any split). At the minimum the Ace\'s runs count 80%'],
  AAR_POT_STEP: [1000, '🗡️ Every this many Club Bucks more in the pot knocks another 10% off the Ace\'s runs (down to 50%)'],
  AAR_FORFEIT_RUNS: [5, '🗡️ A Gauntlet game nobody plays: 0 runs for the gang member, this many for the Ace'],
  AAR_BOUNTY_PER: [250, '🗡️ Club Bucks on the Ace per defense from AAR_START on (Iron Ace keeps it; toppled = split by the gang)'],
  BELL_BOUNTY: [500, '🔔 The Bell: Club Bucks to the Ace for beating a Bell charge'],
  FINAL_BELLS: [4, '🔔 Last day of a season: surprise Bells that ring with no warning (0 = off). Regular Bells sit out that day'],
  FINAL_BELL_MINUTES: [45, '🔔 Last day of a season: how long each surprise Bell rings'],
  FINAL_BELL_HOURS: ['08:00-22:45', '🔔 Last day of a season: Mountain times a surprise Bell can start'],
  COUNTDOWN_HOURS: ['24,12,6,3,1,0.5,0.17', '⏳ Hill feed countdown posts this many hours before the final buzzer (blank = off)'],
  BELL_ROLE_ID: ['', '🔔 The Bell: Discord role ID to ping when it rings (an opt-in "Mound Alerts" role). Blank = no ping'],
  STATE_BELL_NEXT: ['', 'Managed by script'],
  STATE_BELL_WARNED: ['', 'Managed by script'],
  STATE_BELL_UNTIL: ['', 'Managed by script'],
  STATE_BELL_USED: ['', 'Managed by script'],
  STATE_BELL_SHIELD: ['', 'Managed by script'],
  MOUND_QUIET: ['', 'Open mound: hours (Mountain) when the mound waits to open wider, like 22:30-06:30. Blank = any time (SmallBall doesn\'t sleep)'],
  DAILY_POINTS: ['10,5,4,3,2,2,1,1,1,1,1', 'Brawl points paid once a day for where you sit: the Ace, then #1, #2, #3 … (comma separated)'],
  LADDER_POST_SIZE: [15, 'How many contenders to show in Discord standings'],
  EMAIL_REJECTIONS: ['TRUE', 'Email players when a submission is rejected (TRUE/FALSE)'],
  FORM_ID: ['', 'Set by setup — do not edit'],
  STATE_REVENGE_EX_ACE: ['', 'Managed by script'],
  STATE_REVENGE_MARGIN: ['', 'Managed by script'],
  STATE_REVENGE_DEADLINE: ['', 'Managed by script'],
  STATE_LAST_TITLE_ACTIVITY: ['', 'Managed by script'],
  STATE_SEASON_OPENED: ['', 'Managed by script'],
  STATE_AUTO_STATUS: ['', 'Managed by script: last auto-report check'],
  STATE_SEASON_BUZZER: ['', 'Managed by script'],
  STATE_LAST_PAYDAY: ['', 'Managed by script'],
  STATE_MOUND_OPEN_TO: ['', 'Managed by script'],
  STATE_SEASON_CLOSED: ['', 'Managed by script'],
};
// 🌱 Farm Hill settings, and a Farm copy of every STATE_ key (its own Ace, revenge, Bell and open mound).
DEFAULTS.FARM_ON = ['true', '🌱 Farm Hill on (true/false): the ladder for clubs at or under FARM_MAX_STARS; Hold the Hill is for clubs above it'];
DEFAULTS.FARM_PROMOTE = ['true', '🌱 Farm promotion on (true/false): a Farm club past FARM_MAX_STARS goes up to the bottom of Hold the Hill the next time it holds the Farm mound. false = it leaves the Farm right away (the old call-up)'];
DEFAULTS.FARM_PROMO_SECOND = [4, '🌱 Farm promotion: an owner can bring a second (or third…) club up to Hold the Hill only if that club joined the Farm at this many stars or fewer'];
DEFAULTS.FARM_MAX_STARS = [6, '🌱 Farm Hill: clubs at or under this many stars (the 1–10 star rating on the club page) play on the Farm; above it, Hold the Hill. A Farm club that grows past it is called up'];
// 🌱 v4.35 Farm Hill rules (Slip, Dec 21: "We'll bring all the hill rules (with some nerfs if needed) to the farm hill for season 2. Discounted items and
// slightly juiced club buck payouts"). They switch on at season FARM_RULES_FROM; before that (Season 1, the Holiday Ladder) the Farm stays the open ladder.
DEFAULTS.FARM_RULES = ['on', '🌱 Farm Hill rules (on/off): from season FARM_RULES_FROM the Farm plays the Hill rules below (reach, rematch wait, recovery, Bell, Revenge, items, pay). off = the old open Farm'];
DEFAULTS.FARM_RULES_FROM = [1.5, '🌱 Farm Hill rules start at this season number (1.5 = the Holiday Ladder; v4.36, Slip, Dec 21: turn them on now)'];
DEFAULTS.FARM_REACH = [3, '🌱 Farm Hill: how many spots up a club can charge (Ladder Jumps add to it)'];
DEFAULTS.FARM_COOLDOWN_HOURS = [12, '🌱 Farm Hill: hours before the same two clubs can play again'];
DEFAULTS.FARM_ACE_LOSS_RANK = [4, '🌱 Farm Hill: a failed charge at the Farm Dog drops the challenger to this spot'];
DEFAULTS.FARM_REST_HOURS = [0.33, '🌱 Farm Hill: hours of recovery after a failed charge at the Farm Dog (0.33 = 20 minutes)'];
DEFAULTS.FARM_BELL_PER_WEEK = [7, '🌱 Farm Hill: 🔔 Bells a week (v4.38, Slip: "More bells": about one a day)'];
DEFAULTS.FARM_BELL_MINUTES = [45, '🌱 Farm Hill: how long each 🔔 Bell lasts'];
DEFAULTS.FARM_REVENGE_THRESHOLD = [300, "🌱 Farm Hill: reign points that earn the Farm Dog's Revenge"];
DEFAULTS.FARM_ITEM_PRICE = [0.33, '🌱 Farm Hill: items bought for the Farm cost this share of the full price (0.33 = a third). They are used on the Farm'];
DEFAULTS.FARM_CARRY_UP = [3, '🌱 Farm Hill: a club called up to Hold the Hill brings up to this many of each Farm item with it'];
DEFAULTS.FARM_PAY_X = [1.25, '🌱 Farm Hill: game pay is this times the Hill pay (1.25 = 25% more)'];
DEFAULTS.FARM_PAY_CAP = [10000, '🌱 Farm Hill: most Club Bucks an owner can earn from Farm games in one day, all their Farm clubs together (0 = no cap)'];
Object.keys(DEFAULTS).filter(function (k) { return /^STATE_/.test(k); }).forEach(function (k) { DEFAULTS['FARM_' + k] = [DEFAULTS[k][0], '🌱 Farm Hill: ' + DEFAULTS[k][1]]; });

const ACTIONS = {
  REGISTER: '📝 Register my club (new players start here)',
  CHALLENGE: '🥊 CHARGE THE HILL (challenge someone above you)',
  REPORT: '📋 Report my game (only if the Hill missed it)',
  REVENGE: "🔥 Declare the Ace's Revenge (dethroned Ace only)",
  BET: '🎰 Place a bet (Sportsbook, play money)',
  DISCORD_ID: '🔔 Update my Discord ID (get tagged for alerts)',
  REACH: '🔎 Who can I charge? (your list posts in #hill-help)',
  WAGER: '🤝 Wager an opponent (head-to-head Club Bucks)',
  WAGER_REPLY: '🤝 Answer a wager (accept, decline or cancel)',
  SHOP: '🛒 Club Bucks shop (buy an item)',
  VOTE: '🏟️ The Bleacher Vote (season award)',
  HILLNAME: '🏷️ Change my Hill name',
  BAG: '🎒 Use an item from my bag (Shield, Trap Card, Intentional Walk)',
};

const Q = {
  ACTION: 'What do you want to do?',
  DISCORD: 'Discord username',
  DISCORD_ID: 'Discord user ID (optional, for @mentions)',
  OWNER: 'SmallBall Owner Name',
  CLUB: 'Club Name',
  CLUB_ID: 'Club ID # (only 1 team per owner)',
  OPPONENT: 'Opponent',
  GAME_ID: 'SmallBall game ID',
  KIND: 'Game type',
  MY_RUNS: "My club's runs",
  OPP_RUNS: "Opponent's runs",
  CONFIRM_REVENGE: 'Confirm revenge',
  BET: 'Your bet',
  STAKE: 'Stake (Club Bucks)',
  STARS: 'Club stars (0-10, shown on your SmallBall club page)',
  MY_ID: 'Your numeric Discord user ID',
  W_OPP: 'Opponent club ID (who you are wagering)',
  W_STAKE: 'Your stake (Club Bucks)',
  W_TERMS: 'Terms',
  W_ODDS: 'Odds (only for an odds bet, like 2-1)',
  W_RUNS: 'Runs (only for a run-line bet)',
  W_ID: 'Wager # (from the Discord post, like W-0003)',
  W_REPLY: 'Your answer',
  ITEM: 'Item to buy',
  USE_ITEM: 'Use an item on this charge?',
  VOTE: 'Your Bleacher Vote',
  HILLNAME: 'New Hill name (2-24 characters)',
  CALL: 'Called Shot: your margin (1-8 runs)',
  BAG_ITEM: 'Which item from your bag?',
  WALK_WHO: 'Walk who? (club IDs or owner names, commas between)',
  BAG_CLUB: 'Your club ID (only if you have 2+ clubs on the ladders)',
  LADDER: 'Which ladder?',
  MY_CLUB: 'Charging with (your club ID, only if you have 2+ on that ladder)',
};
const MY_CLUB_RX_ = /^charging with/i;   // v3.85: the old title ("…your Farm club ID…") still counts
const REG_HELP_ = 'One club per owner (a 🎫 Extra Hill Club from the 🛒 Hill Shop makes room for a 2nd or 3rd: then register that club here with the same Google account). This Google account becomes your Hold the Hill identity. You start at the bottom of the ladder.';
const MY_CLUB_HELP_ = 'Only if you have more than one club on the ladder you are charging (Hold the Hill or the 🌱 Farm): the club ID doing the charging. Otherwise leave it blank.';
function myClubItem_(form) { return form.getItems().find(function (i) { return MY_CLUB_RX_.test(norm_(i.getTitle())); }); }

const ACE_CHOICE = '♠ THE ACE (title shot)';   // short, so it fits a phone's drop-down
const ACE_OLD = '♠ THE ACE (charge the mound: title shot, #1 contender, or lower when the mound is open)';   // older forms and Club Kit links
const OPEN = ['Pending', 'Accepted', 'Started', 'Review'];
const BOOK_HELP = 'Play money only: everyone starts the season with the same stack of Club Bucks (see the Leaderboard). 🔮 Matchup bets: bet on a charge before it happens. Betting on that matchup closes the moment the charge is made, and the bet is refunded if it isn\'t played within 48 hours. ♠️ Futures: pick who finishes the season as the Ace. Max bet: a share of your Club Bucks right now (the Leaderboard shows yours). No betting on yourself or your own games: that\'s what 🤝 head-to-head wagers are for. Bets settle once the game has aired.';
const FORM_CONFIRM = 'Got it! Check Discord in about a minute: ✅ it posts in #hill-feed (bets in #sportsbook) if it went through, or ❌ a red REJECTED post (and an email) tells you exactly what to fix. Nothing either way after 5 minutes? Ask in #hill-help.';
const NO_LINES = 'No open lines right now. Lines open when someone charges the hill.';
const KINDS = { 'BigLeague': 'big', 'Pro League': 'pro', 'Exhibition': 'exhibition' };

// ───────────────────────────── 🌱 Two ladders: the Hill and the Farm Hill ─────────────────────────────
// The same engine runs both. LAD_ says which one the code is working on: '' = the main Hill, 'farm' = the Farm Hill.
// Each ladder has its own Players, Challenges, Matches, Reigns and Payouts tabs (the Farm's start with "Farm ") and
// its own STATE_ settings (FARM_STATE_...): Ace, revenge, Bell, open mound. Everything tied to the owner is shared:
// Brawl Bucks wallet, streaks, items, bets, wagers and votes. Farm charges are F-0001, F-0002...
let LAD_ = '';
const PER_LAD_ = { Players: 1, Challenges: 1, Matches: 1, Reigns: 1, Payouts: 1 };
const LADS_ = ['', 'farm'];
function isFarm_() { return LAD_ === 'farm'; }
// 🌱 v4.35: is the Farm playing the Hill rules (Season 2 on)? farmOpen_() = the Farm as the old open ladder.
let FARM_RULES_ = null;
function farmRulesOn_(c) { return Number(c.SEASON) >= (Number(c.FARM_RULES_FROM) || 2) && !/^(off|no|false|0)$/i.test(norm_(c.FARM_RULES)); }
function farmRules_() { if (!isFarm_()) return false; if (FARM_RULES_ === null) cfg_(); return !!FARM_RULES_; }
function farmOpen_() { return isFarm_() && !farmRules_(); }
const FARM_ITEM_TAG_ = '🌱 Farm item';
const farmItem_ = (x) => String(x && x.Notes || '').indexOf(FARM_ITEM_TAG_) === 0;
// Farm clubs are keyed "email#clubId" so an owner can have several; the Brawl Bucks wallet, items and item
// cooldowns always go by the account (the part before #).
function acct_(e) { return String(e == null ? '' : e).split('#')[0]; }
function farmKey_(email, clubId) { return lc_(acct_(email)) + '#' + norm_(clubId).replace(/\D/g, ''); }
function ladTab_(name) { return isFarm_() && PER_LAD_[name] ? 'Farm ' + name : name; }
function withLad_(lad, fn) { const prev = LAD_; LAD_ = lad || ''; try { return fn(); } finally { LAD_ = prev; } }
function farmReady_() { try { return !!SpreadsheetApp.getActive().getSheetByName('Farm Players') && lc_(withLad_('', cfg_).FARM_ON) !== 'false'; } catch (e) { return false; } }
// Runs fn on each ladder that is set up; one ladder failing never stops the other.
function eachLad_(fn) {
  LADS_.forEach(function (l) {
    if (l === 'farm' && !farmReady_()) return;
    try { withLad_(l, fn); } catch (e) { log_('system', 'ERROR (' + (l || 'hill') + ')', String(e && e.stack || e)); }
  });
}
const FARM_ACE_CHOICE = '🌱 🐕 THE FARM DOG (title shot)';
const FARM_DOG_OLD = '🌱 🐕 THE FARM DOG (charge the Farm Dog for the top of the Farm: title shot, any time)';   // until v3.77
const FARM_ACE_OLD = '🌱 THE FARM ACE (charge the Farm mound: title shot, #1 contender, or lower when the mound is open)';   // older forms and Club Kit links
function isAceChoice_(s) { return s === aceChoice_() || (isFarm_() ? s === FARM_ACE_OLD || s === FARM_DOG_OLD : s === ACE_OLD); }
function aceChoice_() { return isFarm_() ? FARM_ACE_CHOICE : ACE_CHOICE; }
const LADDER_CHOICES = ['⛰️ Hold the Hill (over 7.77★)', '🌱 Farm Hill (7.77★ and under)'];
const ladLabel_ = () => (isFarm_() ? '🌱 Farm Hill' : '⛰️ Hold the Hill');

// ───────────────────────────── Small helpers ─────────────────────────────

class HillError extends Error {}
function fail_(msg) { throw new HillError(msg); }
function now_() { return new Date(); }
function hoursFrom_(d, h) { return new Date(d.getTime() + h * 3600000); }
function norm_(s) { return String(s === null || s === undefined ? '' : s).trim(); }
function lc_(s) { return norm_(s).toLowerCase(); }
function num_(v) { return Number(v || 0); }
function pad_(n) { return ('000' + n).slice(-4); }
function hasRank_(p) { return p.Rank !== '' && p.Rank !== null && p.Rank !== undefined; }
function esc_(s) { return norm_(s).replace(/([*_~`|\\>])/g, '\\$1'); }
function ts_(d) { return '<t:' + Math.floor(new Date(d).getTime() / 1000) + ':f> (your time)'; }   // Discord shows each reader their own time zone; say so
function rel_(d) { return '<t:' + Math.floor(new Date(d).getTime() / 1000) + ':R>'; }
function tag_(p) {
  const id = norm_(p.DiscordID).replace(/\D/g, '');
  return id ? '<@' + id + '>' : '**' + esc_(p.Discord) + '**';
}
// The one club line every post uses: @member · Club · ID (the club and the ID open its SmallBall team page).
const teamUrl_ = (id) => 'https://play.smallball.com/#/team/' + norm_(id);
function clubLink_(p) { const nm = esc_(p.Club).replace(/[\[\]]/g, ''); return norm_(p.ClubID) ? '[' + nm + '](<' + teamUrl_(p.ClubID) + '>)' : nm; }
function idLink_(p) { return norm_(p.ClubID) ? '[' + norm_(p.ClubID) + '](<' + teamUrl_(p.ClubID) + '>)' : ''; }
function line_(p, ping) { if (!p) return 'TBD'; const id = idLink_(p); return (ping ? tag_(p) : '**@' + esc_(p.Discord) + '**') + ' · **' + clubLink_(p) + '**' + (id ? ' · ' + id : ''); }
function who_(p) { return line_(p, true); }
function nm_(p) { return '**' + esc_(p ? p.Club : '?') + '**'; }   // the short form for the story under a post's club lines

function parseScore_(v) {
  const m = norm_(v).match(/^(\d+)\D+(\d+)$/);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

// ───────────────────────────── Sheet tables ─────────────────────────────

function sheet_(name) {
  const tab = ladTab_(name), sh = SpreadsheetApp.getActive().getSheetByName(tab);
  if (!sh) fail_('Missing tab "' + tab + '". Run setup' + (isFarm_() ? ' (or 🌱 Set up the Farm Hill)' : '') + '.');
  return sh;
}

function readTable_(name) {
  const sh = sheet_(name);
  const vals = sh.getDataRange().getValues();
  const headers = vals[0];
  const rows = [];
  vals.slice(1).forEach(function (r, i) {
    if (r.every(function (v) { return v === '' || v === null; })) return;
    const o = { _row: i + 2 };
    headers.forEach(function (h, j) { o[h] = r[j]; });
    rows.push(o);
  });
  return { sh: sh, headers: headers, rows: rows };
}

function rowValues_(headers, o) {
  return headers.map(function (h) { return o[h] === undefined || o[h] === null ? '' : o[h]; });
}

function writeRow_(t, o) {
  t.sh.getRange(o._row, 1, 1, t.headers.length).setValues([rowValues_(t.headers, o)]);
}

function appendObj_(name, o) {
  if (name === SHEETS.BETS) LAST_BET_ = o;   // 🎰 the bet being posted right now (betAnnounce_)
  const sh = sheet_(name);
  sh.appendRow(rowValues_(HEADERS[name], o));
}

function log_(actor, action, details) {
  try { appendObj_(SHEETS.LOG, { Time: now_(), Actor: actor, Action: action, Details: details }); } catch (e) { /* never block on logging */ }
  if (/^Discord/.test(action)) return;   // copies of feed posts don't need repeating
  try {
    const props = PropertiesService.getScriptProperties();
    let q = []; try { q = JSON.parse(props.getProperty('LOG_QUEUE') || '[]'); } catch (e) { q = []; }
    q.push(Utilities.formatDate(now_(), 'America/Denver', 'M/d h:mm a') + ' · **' + action + '** · ' + actor + ' · ' + String(details).slice(0, 300));
    props.setProperty('LOG_QUEUE', JSON.stringify(q.slice(-60)));
  } catch (e) { }
}
// Sends queued Log lines to the private #hill-log webhook (every 5 minutes, in messages under Discord's limit).
function flushLog_() {
  const props = PropertiesService.getScriptProperties();
  let q = []; try { q = JSON.parse(props.getProperty('LOG_QUEUE') || '[]'); } catch (e) { q = []; }
  if (!q.length) return;
  const url = norm_(cfg_().LOG_WEBHOOK_URL);
  props.setProperty('LOG_QUEUE', '[]');
  if (!url) return;
  let msg = '';
  const send = function (m) {
    try { UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ username: 'Hill Log', content: m, allowed_mentions: { parse: [] } }) }); } catch (e) { }
  };
  q.forEach(function (line) { if (msg.length + line.length + 1 > 1900) { send(msg); msg = ''; } msg += (msg ? '\n' : '') + line; });
  if (msg) send(msg);
}

// ───────────────────────────── Config ─────────────────────────────

function cfg_() {
  const t = readTable_(SHEETS.CONFIG);
  const c = {};
  Object.keys(DEFAULTS).forEach(function (k) { c[k] = DEFAULTS[k][0]; });
  t.rows.forEach(function (r) {
    if (!r.Key || !(r.Key in DEFAULTS)) return;
    const def = DEFAULTS[r.Key][0];
    if (typeof def === 'number') c[r.Key] = (r.Value === '' || r.Value === null) ? def : Number(r.Value);
    else c[r.Key] = r.Value instanceof Date ? r.Value.toISOString() : norm_(r.Value);
  });
  if (isFarm_()) Object.keys(c).forEach(function (k) { if (/^STATE_/.test(k)) c[k] = c['FARM_' + k]; });
  try { holidayCfg_(c); } catch (e) { }   // 🎄 v4.12: holiday item wrapping + today's twist
  ANY_WIN_ = c.ANY_WIN === 'yes';   // 🛷 v4.45: a twist can make any ladder win count (no margin)
  // 🌱 The Farm Hill is the open ladder: charge anyone above you (the Farm Dog included) at any time, no
  // rematch cooldowns, no recovery after a failed title charge, no Bell (the mound is always open), just win.
  if (isFarm_()) FARM_RULES_ = farmRulesOn_(c);
  if (isFarm_() && FARM_RULES_) {   // 🌱 v4.35 Season 2: the Hill's rules, a bit softer
    c.CHALLENGE_REACH = c.FARM_REACH; c.COOLDOWN_HOURS = c.FARM_COOLDOWN_HOURS; c.ACE_LOSS_RANK = c.FARM_ACE_LOSS_RANK;
    c.ACE_LOSS_REST_HOURS = c.FARM_REST_HOURS; c.ACE_LOSS_REST_KNUCKLES_HOURS = c.FARM_REST_HOURS;
    c.BELL_PER_WEEK = c.FARM_BELL_PER_WEEK; c.BELL_MINUTES = c.FARM_BELL_MINUTES; c.REVENGE_THRESHOLD = c.FARM_REVENGE_THRESHOLD;
  } else if (isFarm_()) { c.CHALLENGE_REACH = 999; c.COOLDOWN_HOURS = 0; c.ACE_LOSS_REST_HOURS = 0; c.ACE_LOSS_REST_KNUCKLES_HOURS = 0; c.BELL_PER_WEEK = 0; }
  if (wild_()) { c.COOLDOWN_HOURS = 0; c.ACE_LOSS_REST_HOURS = 0; c.ACE_LOSS_REST_KNUCKLES_HOURS = 0; c.CHALLENGE_REACH = 999; }   // 🤠 v4.24 Wild West hours; v4.25: anyone can charge anyone
  return c;
}
// 🤠 v4.24 (Slip, Dec 20: "No recoveries or anything for these final hours. Its the final hours of chaos for the hill … the wild west. Come and get it."):
// until the time in script property WILD_UNTIL (Season 1's buzzer), no recovery after a failed title charge and no rematch wait.
function wild_() { try { return Date.now() < Number(PropertiesService.getScriptProperties().getProperty('WILD_UNTIL') || 0); } catch (e) { return false; } }

function setCfg_(key, val) {
  if (isFarm_() && /^STATE_/.test(key)) key = 'FARM_' + key;
  const t = readTable_(SHEETS.CONFIG);
  const r = t.rows.find(function (x) { return x.Key === key; });
  if (r) { r.Value = val; writeRow_(t, r); }
  else appendObj_(SHEETS.CONFIG, { Key: key, Value: val, Notes: (DEFAULTS[key] || ['', ''])[1] });
}

function clearRevenge_() {
  setCfg_('STATE_REVENGE_EX_ACE', '');
  setCfg_('STATE_REVENGE_MARGIN', '');
  setCfg_('STATE_REVENGE_DEADLINE', '');
}

// ───────────────────────────── Players, ladder, reigns ─────────────────────────────

function players_() { return readTable_(SHEETS.PLAYERS); }
function challenges_() { return readTable_(SHEETS.CHALLENGES); }
function findBy_(t, email) { return t.rows.find(function (p) { return lc_(p.Email) === lc_(email); }); }
function ace_(pt) { return pt.rows.find(function (p) { return p.Status === 'Active' && hasRank_(p) && Number(p.Rank) === 0; }); }
function ladder_(pt) {
  return pt.rows.filter(function (p) { return p.Status === 'Active' && hasRank_(p) && Number(p.Rank) > 0; })
    .sort(function (a, b) { return Number(a.Rank) - Number(b.Rank); });
}
function setLadder_(arr) { arr.forEach(function (p, i) { p.Rank = i + 1; }); }
function savePlayers_(pt) { pt.rows.forEach(function (p) { writeRow_(pt, p); }); trackClimb_(pt.rows); }

// ───────────────────────────── Season, Cup and awards ─────────────────────────────

const AWARDS = [
  { key: 'ace', icon: '♠️', name: 'Season Ace', what: 'On the mound when the season ends' },
  { key: 'cup', icon: '🏆', name: 'The Bench Clearer Cup', what: 'Most Brawl points all season: defenses plus daily pay' },
  { key: 'longest', icon: '👑', name: 'Longest Reign', what: 'Most days on the mound in one reign' },
  { key: 'iron', icon: '🛡️', name: 'Iron Mound', what: 'Most title defenses in one reign' },
  { key: 'climber', icon: '📈', name: 'Biggest Climber', what: 'Most spots climbed from their lowest spot' },
  { key: 'haymaker', icon: '💥', name: 'Haymaker', what: 'Biggest winning margin' },
  { key: 'brawler', icon: '🥊', name: 'Brawler', what: 'Most charges thrown, win or lose' },
  { key: 'giant', icon: '🗡️', name: 'Giant Killer', what: 'Biggest star-gap upset of the season' },
  { key: 'bush', icon: '🌱', name: 'Best of the Bush', what: 'Most Brawl points among lower-star clubs' },
  { key: 'sharp', icon: '💰', name: 'The Sharp', what: 'Most Club Bucks won betting the sportsbook' },
  { key: 'grinder', icon: '🔥', name: 'The Grinder', what: 'Longest 🔥 Hill streak (days in a row with a Hill game)' },
  { key: 'hustler', icon: '🤝', name: 'The Hustler', what: 'Most Club Bucks won head-to-head (wagers)' },
  { key: 'bleacher', icon: '🏟️', name: 'The Bleacher Vote', what: 'Voted by the players: who made the season the most fun' },
];

// ── Open mound: only #1 can charge the Ace; with no title charge, #2 joins after MOUND_FIRST_HOURS (8),
//    then one more spot every MOUND_STEP_HOURS (24), down to MOUND_OPEN_MAX. It never widens overnight (MOUND_QUIET).
function lastTitle_(C) {
  let t;
  if (C.STATE_LAST_TITLE_ACTIVITY) t = new Date(C.STATE_LAST_TITLE_ACTIVITY);
  else { const reign = currentReign_(readTable_(SHEETS.REIGNS)); t = reign ? new Date(reign.Start) : now_(); }
  const st = seasonStart_(C);
  return st && st > t ? st : t;   // the open-mound clock never starts before the season does
}
function moundQuiet_(C) {
  const m = norm_(C.MOUND_QUIET).match(/^(\d{1,2}):?(\d{2})\s*-\s*(\d{1,2}):?(\d{2})$/);
  if (!m) return false;
  const hm = Utilities.formatDate(now_(), 'America/Denver', 'HH:mm').split(':');
  const t = Number(hm[0]) * 60 + Number(hm[1]), a = Number(m[1]) * 60 + Number(m[2]), b = Number(m[3]) * 60 + Number(m[4]);
  return a <= b ? (t >= a && t < b) : (t >= a || t < b);
}
// Hours from a setting: 4.5, or H:MM like 4:20.
function hrsOf_(v, dflt) { const t = norm_(v), m = t.match(/^(\d+):(\d{2})$/); const h = m ? Number(m[1]) + Number(m[2]) / 60 : Number(t); return h > 0 ? h : dflt; }
const fmtHrs_ = (h) => { const m = Math.round(h * 60); return Math.floor(m / 60) + 'h' + (m % 60 ? ' ' + (m % 60) + 'm' : ''); };
// When the next spot opens (null once it's as wide as it gets). Overnight (MOUND_QUIET) it waits for morning.
function moundNextAt_(C) {
  if (farmOpen_()) return null;
  const to = moundOpenTo_(C), max = Number(C.MOUND_OPEN_MAX) || 1; if (to >= max) return null;
  const first = hrsOf_(C.MOUND_FIRST_HOURS, 4 + 1 / 3), step = hrsOf_(C.MOUND_STEP_HOURS, 4 + 1 / 3);
  let at = new Date(lastTitle_(C).getTime() + 3600000 * (first + step * (to - 1)));
  if (at < now_()) at = now_();   // due now: it's waiting out the night
  const q = norm_(C.MOUND_QUIET).match(/^(\d{1,2}):?(\d{2})\s*-\s*(\d{1,2}):?(\d{2})$/);
  if (q) {
    const hm = Utilities.formatDate(at, 'America/Denver', 'HH:mm').split(':'), t = Number(hm[0]) * 60 + Number(hm[1]);
    const a = Number(q[1]) * 60 + Number(q[2]), b = Number(q[3]) * 60 + Number(q[4]);
    const inQ = a <= b ? (t >= a && t < b) : (t >= a || t < b);
    if (inQ) { let wait = b - t; if (wait <= 0) wait += 1440; at = new Date(Math.ceil((at.getTime() + wait * 60000) / 60000) * 60000); }
  }
  return at;
}
function moundRaw_(C) {
  const h = (now_() - lastTitle_(C)) / 3600000, first = hrsOf_(C.MOUND_FIRST_HOURS, 4 + 1 / 3), step = hrsOf_(C.MOUND_STEP_HOURS, 4 + 1 / 3);
  const to = h < first ? 1 : 2 + Math.floor((h - first) / step);
  return Math.max(1, Math.min(Number(C.MOUND_OPEN_MAX) || 1, to));
}
function moundOpenTo_(C) {
  if (farmOpen_()) return 999;   // 🌱 the open Farm's mound is always open (v4.35: from Season 2 it opens like the Hill's)
  const raw = moundRaw_(C), was = Math.max(1, Number(C.STATE_MOUND_OPEN_TO) || 1);
  return raw > was && moundQuiet_(C) ? was : raw;   // overnight it holds where it was; it widens in the morning
}
// ── 🔔 The Bell: a few random one-hour windows a week, at sane Mountain hours, when anyone on the climb can
//    charge the Ace. Win by BELL_MARGIN to take the hill; a smaller win makes you the #1 contender. Beat a Bell
//    charge and the Ace earns BELL_BOUNTY Brawl Bucks and a BELL_SHIELD_HOURS break from the Bell.
function bellState_(C) {
  const t = now_(), until = C.STATE_BELL_UNTIL ? new Date(C.STATE_BELL_UNTIL) : null, next = C.STATE_BELL_NEXT ? new Date(C.STATE_BELL_NEXT) : null;
  const warn = (Number(C.BELL_WARN_MINUTES) || 30) * 60000;
  return { on: Number(C.BELL_PER_WEEK) > 0, open: !!(until && until > t), until: until, used: !!norm_(C.STATE_BELL_USED), next: next,
    soon: !!(next && next - t <= warn && next > t), shield: C.STATE_BELL_SHIELD && new Date(C.STATE_BELL_SHIELD) > t ? new Date(C.STATE_BELL_SHIELD) : null };
}
function bellWindows_(C, d) {   // [[startMin, endMin], ...] for that Mountain day
  const dow = Number(Utilities.formatDate(d, 'America/Denver', 'u'));   // 1 = Mon … 7 = Sun
  return norm_(dow >= 6 ? C.BELL_WEEKEND : C.BELL_WEEKDAY).split(',').map(function (x) {
    const m = x.trim().match(/^(\d{1,2}):?(\d{2})\s*-\s*(\d{1,2}):?(\d{2})$/);
    return m ? [Number(m[1]) * 60 + Number(m[2]), Number(m[3]) * 60 + Number(m[4])] : null;
  }).filter(Boolean);
}
function bellFits_(C, d) {   // can a Bell start at d and finish inside the same window?
  const hm = Utilities.formatDate(d, 'America/Denver', 'HH:mm').split(':'), t = Number(hm[0]) * 60 + Number(hm[1]), len = Number(C.BELL_MINUTES) || 60;
  return bellWindows_(C, d).some(function (w) { return t >= w[0] && t + len <= w[1]; });
}
function bellPick_(C, from) {   // a random 15-minute start between from and ~2 average gaps later
  const per = Math.max(1, Number(C.BELL_PER_WEEK) || 3), avg = 168 / per, gap = Number(C.BELL_GAP_HOURS) || 0;
  const span = Math.max(12, 2 * Math.max(0, avg - gap)) * 3600000;
  const q = 15 * 60000, start = new Date(Math.ceil(from.getTime() / q) * q);
  for (let tries = 0; tries < 4; tries++) {
    const ok = [];
    for (let x = start.getTime(); x <= start.getTime() + span * (tries + 1); x += q) { const d = new Date(x); if (bellFits_(C, d)) ok.push(d); }
    if (ok.length) return ok[Math.floor(Math.random() * ok.length)];
  }
  return null;
}
// 🔔 v4.18 (Slip, Dec 19: "4 no warning 45 minute bell rings on the last day"): on the Mountain day a real season ends,
// FINAL_BELLS surprise Bells of FINAL_BELL_MINUTES ring at random times in FINAL_BELL_HOURS (one in each equal slice of
// the day, so they spread out). No heads-up post and no time on the leaderboard; the Bell shield doesn't stop them.
// Regular Bells sit out that day. A Bell that comes due while it can't ring (no Ace, revenge pending) waits for its
// chance until the window's last start time. Main Hill only. Returns true on the final day (regular Bells skip).
function finalBellDay_(C) {
  if (isFarm_() || isSpecial_(C) || !(Number(C.FINAL_BELLS) > 0)) return null;
  const end = seasonEnd_(C); if (!end) return null;
  const day = Utilities.formatDate(end, 'America/Denver', 'yyyy-MM-dd');
  return Utilities.formatDate(now_(), 'America/Denver', 'yyyy-MM-dd') === day ? day : null;
}
function finalBellPlan_(C) {
  const day = finalBellDay_(C); if (!day) return null;
  const P = PropertiesService.getScriptProperties(), key = 'FINAL_BELLS_' + C.SEASON;
  let plan = null; try { plan = JSON.parse(P.getProperty(key) || 'null'); } catch (e) { plan = null; }
  if (plan && plan.day === day) return plan;
  const n = Math.min(12, Math.max(1, Math.round(Number(C.FINAL_BELLS)))), len = Number(C.FINAL_BELL_MINUTES) || 45;
  const m = norm_(C.FINAL_BELL_HOURS).match(/^(\d{1,2}):?(\d{2})\s*-\s*(\d{1,2}):?(\d{2})$/) || [0, 8, 0, 22, 45];
  const at = function (h, mi) { return Utilities.parseDate(day + ' ' + ('0' + h).slice(-2) + ':' + ('0' + mi).slice(-2), 'America/Denver', 'yyyy-MM-dd HH:mm').getTime(); };
  const lastStart = Math.min(at(Number(m[3]), Number(m[4])), seasonEnd_(C).getTime() - len * 60000 - 5 * 60000);
  const first = Math.max(at(Number(m[1]), Number(m[2])), now_().getTime() + 5 * 60000);
  const q = 5 * 60000, times = [];
  if (lastStart > first) {
    const slice = (lastStart - first) / n;
    for (let i = 0; i < n; i++) {   // one start in each slice, never overlapping the one before
      const lo = Math.max(first + slice * i, times.length ? times[times.length - 1] + (len + 10) * 60000 : 0), hi = first + slice * (i + 1) - (i < n - 1 ? (len + 10) * 60000 : 0);
      if (hi < lo) continue;
      times.push(Math.ceil((lo + Math.random() * (hi - lo)) / q) * q);
    }
  }
  plan = { day: day, n: times.length, len: len, at: times.map(function (x) { return new Date(x).toISOString(); }), rung: 0, told: '' };
  P.setProperty(key, JSON.stringify(plan));
  log_('system', '🔔 Final-day Bells', plan.n + ' planned: ' + plan.at.map(function (x) { return Utilities.formatDate(new Date(x), 'America/Denver', 'HH:mm'); }).join(', ') + ' MT');
  return plan;
}
// 🔔 v4.22 (Slip, Dec 20: "Push a final bell ring that opens the mound until the final whistle blows. Any game started before the
// final bell of season change over counts"): once switched on (script property FINAL_OPEN_<season>), the Bell rings now and rings
// until the season's final buzzer. A Bell charge takes the shot as usual; once no title fight is open, the mound opens again for the
// next challenger. The planned surprise Bells are done. Main Hill only. Returns true while it's in charge of the Bell.
function finalOpenTick_(C, t, ace, pt, B) {
  if (isFarm_() || isSpecial_(C)) return false;
  const P = PropertiesService.getScriptProperties(), key = 'FINAL_OPEN_' + C.SEASON; if (!P.getProperty(key)) return false;
  const end = seasonEnd_(C); if (!end || t >= end || C.STATE_SEASON_CLOSED) return false;
  try { const fk = 'FINAL_BELLS_' + C.SEASON, pl = JSON.parse(P.getProperty(fk) || 'null'); if (pl && pl.rung < pl.n) { pl.rung = pl.n; P.setProperty(fk, JSON.stringify(pl)); } } catch (e) { }
  if (C.STATE_BELL_NEXT) { setCfg_('STATE_BELL_NEXT', ''); setCfg_('STATE_BELL_WARNED', ''); }
  if (!ace || C.STATE_REVENGE_EX_ACE) return true;   // waits for an Ace on the mound (or the Ace's Revenge to be settled)
  const titleOpen = challenges_().rows.some(function (c) { return c.Type !== 'Ladder' && OPEN.indexOf(c.Status) >= 0; });
  if (B.open) {
    if (B.until && B.until.getTime() < end.getTime()) setCfg_('STATE_BELL_UNTIL', end.toISOString());   // a surprise Bell ringing now runs to the buzzer
    if (B.used && !titleOpen) {   // the last Bell charge is settled: open the mound again
      setCfg_('STATE_BELL_USED', '');
      post_('🔔 **THE FINAL BELL IS STILL RINGING.**\n♠ ' + who_(ace) + '\nThe mound is open to everyone again until the buzzer.\n' + bellHow_(C, end));
    }
    if (!P.getProperty(key + '_POST')) { P.setProperty(key + '_POST', t.toISOString()); finalOpenPost_(C, ace, end); }
    return true;
  }
  const until = end;
  setCfg_('STATE_BELL_UNTIL', until.toISOString()); setCfg_('STATE_BELL_USED', titleOpen ? 'waiting' : ''); setCfg_('STATE_BELL_SHIELD', '');
  P.setProperty(key + '_POST', t.toISOString());
  finalOpenPost_(C, ace, end);
  try { bellCallouts_(C, pt, ace, until); } catch (e) { }
  return true;
}
function finalOpenPost_(C, ace, end) {
  const role = norm_(C.BELL_ROLE_ID).replace(/\D/g, '');
  post_((role ? '<@&' + role + '> ' : '') + '# 🔔🔔🔔 THE FINAL BELL! THE MOUND IS OPEN TO EVERYONE UNTIL THE BUZZER\n♠ ' + who_(ace) + '\n' + bellHow_(C, end) +
    '\n🔁 One fight at a time, then the mound opens again. Charges made before the buzzer still count.\n🏆 Whoever is on the mound at the end is the **' + seasonLabel_(C) + ' Ace**.' + linksLine_(C));
}
function finalBellTick_(C, t, ace, pt, blocked) {
  const plan = finalBellPlan_(C); if (!plan) return false;
  const P = PropertiesService.getScriptProperties(), key = 'FINAL_BELLS_' + C.SEASON;
  if (C.STATE_BELL_NEXT) { setCfg_('STATE_BELL_NEXT', ''); setCfg_('STATE_BELL_WARNED', ''); }   // no regular Bell (or its heads-up) today
  if (!plan.told && plan.n && !seasonOver_(C)) {
    plan.told = t.toISOString(); P.setProperty(key, JSON.stringify(plan));
    post_('# 🔔 FINAL DAY OF ' + seasonLabel_(C).toUpperCase() + ': ' + plan.n + ' SURPRISE BELLS\n' + plan.n + ' times today The Bell rings with **no warning**, ' + plan.len + ' minutes each. While it rings, anyone on the climb can charge ♠ ' + (ace ? who_(ace) : 'the Ace') + ': ' + bellTxt_(C) + '.\n⏳ The final buzzer: ' + ts_(seasonEnd_(C)) + ' (' + rel_(seasonEnd_(C)) + '). Keep Discord close. 🥊' + linksLine_(C));
  }
  const i = plan.rung; if (i >= plan.n) return true;
  const due = new Date(plan.at[i]); if (t < due) return true;
  const len = plan.len, lastOk = seasonEnd_(C).getTime() - len * 60000;
  if (t.getTime() > lastOk) { plan.rung = plan.n; P.setProperty(key, JSON.stringify(plan)); log_('system', '🔔 Final-day Bells', 'Bell ' + (i + 1) + ' skipped: too close to the buzzer'); return true; }
  if (blocked) return true;   // waits for its chance (no Ace yet, revenge pending)
  plan.rung = i + 1; P.setProperty(key, JSON.stringify(plan));
  const until = new Date(t.getTime() + len * 60000);
  setCfg_('STATE_BELL_UNTIL', until.toISOString()); setCfg_('STATE_BELL_USED', ''); setCfg_('STATE_BELL_SHIELD', '');   // the shield doesn't stop the last day's Bells
  const role = norm_(C.BELL_ROLE_ID).replace(/\D/g, '');
  post_((role ? '<@&' + role + '> ' : '') + '🔔🔔 **SURPRISE BELL ' + (i + 1) + ' OF ' + plan.n + '! THE MOUND IS OPEN TO EVERYONE**\n♠ ' + who_(ace) + '\nFirst one in gets the shot.\n' + bellHow_(C, until) + '\n⏳ ' + seasonLabel_(C) + ' ends ' + rel_(seasonEnd_(C)));
  try { bellCallouts_(C, pt, ace, until); } catch (e) { log_('system', 'Bell callouts error', String(e && e.message || e)); }
  return true;
}
// ⏳ v4.18 (Slip, Dec 19: "Have a big countdown to final bell ring"): Hill feed posts COUNTDOWN_HOURS before the final buzzer,
// each once (the closest step just passed; a missed step is never posted late). Main Hill, any season with an end set.
function countdownTick_(C) {
  if (isFarm_() || C.STATE_SEASON_CLOSED || !seasonOpen_(C) || seasonOver_(C)) return;
  const end = seasonEnd_(C); if (!end) return;
  const steps = norm_(C.COUNTDOWN_HOURS).split(/[\s,]+/).map(Number).filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
  const left = (end - now_()) / 3600000, step = steps.filter(function (x) { return left <= x; })[0];
  if (step == null) return;
  const P = PropertiesService.getScriptProperties(), key = 'COUNTDOWN_' + C.SEASON + '_' + Utilities.formatDate(end, 'UTC', 'yyyyMMddHHmm'), done = Number(P.getProperty(key) || 1e9);
  if (step >= done) return;
  P.setProperty(key, String(step));
  if (left < step * 0.8 && step >= 1) return;   // came in late (a stalled run): skip this step quietly, wait for the next
  const pt = players_(), ace = ace_(pt), lad = ladder_(pt), cur = currentReign_(readTable_(SHEETS.REIGNS));
  const big = step >= 1 ? step + (step === 1 ? ' HOUR' : ' HOURS') : Math.round(step * 60) + ' MINUTES';
  const nx = norm_(C.NEXT_SEASON_NAME), special = isSpecial_(C), fb = Number(C.FINAL_BELLS) > 0 && !special;
  const lines = ['# ⏳ ' + big + ' LEFT IN ' + seasonLabel_(C).toUpperCase(),
    '🔔 The final buzzer: ' + ts_(end) + ' (' + rel_(end) + '). Whoever is on the mound then is the **' + seasonLabel_(C) + ' Ace**.',
    ace ? '♠️ On the mound: ' + who_(ace) + (cur ? ' · ' + num_(cur.Defenses) + (num_(cur.Defenses) === 1 ? ' defense' : ' defenses') + ' this reign' : '') : '⛰️ The mound is open: win the title fight to plant the flag.',
    lad.length ? '🥊 Next up the climb: ' + lad.slice(0, 3).map(function (p) { return '#' + p.Rank + ' ' + tag_(p); }).join(' · ') : ''];
  if (fb && step >= 3) lines.push('🔔 On the last day ' + Number(C.FINAL_BELLS) + ' surprise Bells ring with **no warning**, ' + (Number(C.FINAL_BELL_MINUTES) || 45) + ' minutes each: anyone on the climb can charge the Ace.');
  if (nx) lines.push(/^yes$/i.test(norm_(C.NEXT_SEASON_SPECIAL)) ? '🎄 Right after the buzzer: **' + nx + '**. Fresh climb, one club per owner on Hold the Hill (the 🌱 Farm keeps all its clubs), a new twist every day and a new set of holiday items for everyone.' + (norm_(C.THEN_SEASON_NAME) ? ' ' + norm_(C.THEN_SEASON_NAME) + ' starts when it ends.' : '') :
    '➡️ Right after the buzzer: **' + nx + '** opens' + (special ? ' in this ladder\'s final order (newcomers at the bottom)' : '') + '.');
  if (step <= 1) lines.push('📝 Charges must be in before the buzzer. Charges already made can still be played after it.');
  const cp = newsPic_('count', { title: seasonLabel_(C) + ' countdown', right: 'Final buzzer', big: big.charAt(0) + big.slice(1).toLowerCase() + ' left',
    rows: [['On the mound', ace ? norm_(ace.Discord) : 'Open', ace && cur ? num_(cur.Defenses) + (num_(cur.Defenses) === 1 ? ' defense' : ' defenses') : '']].concat(lad.slice(0, 3).map(function (p, i) { return [i ? '' : 'Next up', norm_(p.Discord), '#' + p.Rank]; })) });
  if (cp) post_([lines[0], '🔔 Final buzzer ' + ts_(end) + ' (' + rel_(end) + '). Whoever is on the mound then is the **' + seasonLabel_(C) + ' Ace**.',
    fb && step >= 3 ? '🔔 ' + Number(C.FINAL_BELLS) + ' surprise Bells ring on the last day, with **no warning**.' : '', nx ? '➡️ Next: **' + nx + '**, right after the buzzer.' : '',
    step <= 1 ? '📝 Charges must be in before the buzzer. You can still play them after it.' : ''].filter(String).join('\n') + linksLine_(C) + cp);
  else post_(lines.filter(String).join('\n') + linksLine_(C));
  if (step === 24) try { post_(awardsText_(false)); } catch (e) { }
}
function bellTxt_(C) { return 'win by **' + (Number(C.BELL_MARGIN) || 3) + '+** to take the hill; a smaller win makes you the **#1 contender**'; }
// 🔔 v4.53 What every Bell post says, one short line each: until when, what a win gets you, how to charge.
function bellHow_(C, until) {
  const t = Math.floor(new Date(until).getTime() / 1000);
  return '⏰ Until <t:' + t + ':t> (<t:' + t + ':R>)\n🎯 Win by **' + (Number(C.BELL_MARGIN) || 3) + '+** = the hill · smaller win = **#1 contender**\n🥊 `/charge`' + (norm_(C.FORM_LINK) ? ' or the [Master Form](<' + norm_(C.FORM_LINK) + '>)' : '');
}
function bellTick_(C) {
  const t = now_(), B = bellState_(C), pt = players_(), ace = ace_(pt);
  if (!B.on) { if (C.STATE_BELL_NEXT || C.STATE_BELL_UNTIL) { setCfg_('STATE_BELL_NEXT', ''); setCfg_('STATE_BELL_UNTIL', ''); setCfg_('STATE_BELL_WARNED', ''); } return; }
  if (B.until && !B.open) {   // closing time
    const used = norm_(C.STATE_BELL_USED);
    setCfg_('STATE_BELL_UNTIL', ''); setCfg_('STATE_BELL_USED', ''); setCfg_('STATE_BELL_NEXT', '');
    if (!isFarm_() && PropertiesService.getScriptProperties().getProperty('FINAL_OPEN_' + C.SEASON)) post_('🔔 **The Final Bell is done: that\'s the buzzer.** Charges already made still play out.'); else   // 🔔 v4.22
    post_(used ? '🔔 The Bell is done. One challenger answered it; that fight plays out as charged.' : '🔕 The Bell is done. Nobody answered it' + (ace ? ': ' + esc_(ace.Discord) + ' rests easy.' : '.'));
    C = cfg_();
  }
  try { if (finalOpenTick_(C, t, ace, pt, B)) return; } catch (e) { log_('system', 'ERROR (Final Bell)', String(e && e.stack || e)); }   // 🔔 v4.22
  if (B.open) return;
  const blocked = !ace || !seasonOpen_(C) || seasonOver_(C) || !!C.STATE_REVENGE_EX_ACE;
  if (finalBellTick_(C, t, ace, pt, blocked)) return;   // 🔔 v4.18: the last day's surprise Bells
  let next = C.STATE_BELL_NEXT ? new Date(C.STATE_BELL_NEXT) : null;
  const lastEnd = B.until || null, gap = (Number(C.BELL_GAP_HOURS) || 0) * 3600000;
  const earliest = new Date(Math.max(t.getTime() + 6 * 3600000, lastEnd ? lastEnd.getTime() + gap : 0, B.shield ? B.shield.getTime() : 0));
  if (!next || (B.shield && next < B.shield)) {
    if (blocked) return;
    next = bellPick_(C, earliest);
    if (next) { setCfg_('STATE_BELL_NEXT', next.toISOString()); setCfg_('STATE_BELL_WARNED', ''); }
    return;
  }
  const warn = (Number(C.BELL_WARN_MINUTES) || 30) * 60000;
  if (!blocked && t >= new Date(next.getTime() - warn) && norm_(C.STATE_BELL_WARNED) !== next.toISOString() && t < next) {
    setCfg_('STATE_BELL_WARNED', next.toISOString());
    post_('🔔 **The Bell rings ' + rel_(next) + '**, at <t:' + Math.floor(next.getTime() / 1000) + ':t>.\nFor ' + (Number(C.BELL_MINUTES) || 60) + ' minutes, anyone can charge ♠ **' + esc_(ace.Discord) + '**.\n🎯 Win by **' + (Number(C.BELL_MARGIN) || 3) + '+** = the hill · smaller win = **#1 contender**');
  }
  if (t >= next) {
    setCfg_('STATE_BELL_NEXT', ''); setCfg_('STATE_BELL_WARNED', '');
    if (blocked) return;   // no Ace, revenge pending or season closed: skip this one, the next gets picked
    const until = new Date(t.getTime() + (Number(C.BELL_MINUTES) || 60) * 60000);
    setCfg_('STATE_BELL_UNTIL', until.toISOString()); setCfg_('STATE_BELL_USED', '');
    const role = norm_(C.BELL_ROLE_ID).replace(/\D/g, '');
    post_((role ? '<@&' + role + '> ' : '') + '🔔🔔 **THE BELL! THE MOUND IS OPEN TO EVERYONE**\n♠ ' + who_(ace) + '\nFirst one in gets the shot.\n' + bellHow_(C, until));
    try { bellCallouts_(C, pt, ace, until); } catch (e) { log_('system', 'Bell callouts error', String(e && e.message || e)); }
  }
}
// 🔔📣 When the Bell rings, the Hill Heckler calls out everyone on the climb who can answer it, in #trash-talk.
// Only when TALK_WEBHOOK_URL is set (otherwise it would just repeat the main feed's post).
const BELL_HECKLE_ = [
  '♠ {ace} is on the mound with no bodyguards. Who wants it?',
  'The mound is open to **everyone**. ♠ {ace} is sweating.',
  '♠ {ace} is right there, and the line for a title shot is **zero**.',
  '♠ {ace} says none of you have the guts. Prove them wrong.',
];
function bellCallouts_(C, pt, ace, until) {
  if (!norm_(C.TALK_WEBHOOK_URL) || !ace) return;
  const ct = challenges_();
  const can = pt.rows.filter(function (p) { return p.Status === 'Active' && Number(p.Rank) > 0 && !restUntil_(p.Email) && !openFor_(ct, p.Email); })
    .sort(function (a, b) { return Number(a.Rank) - Number(b.Rank); });
  if (!can.length) return;
  const max = 20, tags = can.slice(0, max).map(tag_), isPing = function (x) { return /^<@\d+>$/.test(x); };
  const pings = tags.filter(isPing).join(' '), rest = tags.filter(function (x) { return !isPing(x); }).concat(can.length > max ? [(can.length - max) + ' more'] : []).join(', ');
  const line = BELL_HECKLE_[Math.floor(Math.random() * BELL_HECKLE_.length)].replace('{ace}', '**' + esc_(ace.Discord) + '**');
  post_('📣 **BELL CALLOUTS**\n' + line + (rest ? '\n👀 Also up: ' + rest : '') + '\n' + bellHow_(C, until) + (pings ? '\n📢 ' + pings : ''), 'talk');   // the 📢 line is only there to ping: a card shows the names above it, once
}
function moundNext_(C) {   // words for when the next spot opens, e.g. "#2 joins in about 5 hours"
  const to = moundOpenTo_(C), max = Number(C.MOUND_OPEN_MAX) || 1;
  if (to >= max) return '';
  const at = moundNextAt_(C); if (!at) return '';
  return '#' + (to + 1) + ' gets a title shot ' + ts_(at) + ' (' + rel_(at) + ') if nobody charges the Ace first.';
}

// ── Daily Brawl points: paid once a day (just after midnight Mountain) for the day before, by spot.
function dailyTable_(C) { return norm_(C.DAILY_POINTS).split(/[\s,]+/).filter(Boolean).map(Number); }
function payFor_(C, rank) { const t = dailyTable_(C); return Number(t[Number(rank)] || 0); }   // rank 0 = the Ace
function denverDay_(d) { return Utilities.formatDate(d, 'America/Denver', 'yyyy-MM-dd'); }
function payday_() {
  const C = cfg_();
  const yesterday = denverDay_(new Date(now_().getTime() - 86400000));
  if (!C.STATE_LAST_PAYDAY) { setCfg_('STATE_LAST_PAYDAY', yesterday); return; }   // first run: start paying from today
  if (String(C.STATE_LAST_PAYDAY) >= yesterday) return;
  const end = seasonEnd_(C), st = seasonStart_(C);
  if (end && yesterday > denverDay_(end)) { setCfg_('STATE_LAST_PAYDAY', yesterday); return; }   // no pay after the season
  if (st && yesterday < denverDay_(st)) { setCfg_('STATE_LAST_PAYDAY', yesterday); return; }     // or before it opens
  const pt = players_();
  const rows = [];
  pt.rows.forEach(function (p) {
    if (p.Status !== 'Active' || !hasRank_(p)) return;
    const pts = payFor_(C, p.Rank);
    if (pts > 0) rows.push([yesterday, C.SEASON, p.Email, p.Discord, Number(p.Rank) === 0 ? 'Ace' : '#' + p.Rank, pts]);
  });
  if (rows.length) { const sh = sheet_(SHEETS.PAYOUTS); sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows); }
  setCfg_('STATE_LAST_PAYDAY', yesterday);
  log_('system', 'Payday', yesterday + ': ' + rows.length + ' clubs paid');
}
// Brawl points this season per email: defense points from reigns + daily pay.
function hillPoints_(C) {
  const season = String(C.SEASON), tot = {}, first = {};
  const add = function (e, n, t) { e = lc_(e); tot[e] = (tot[e] || 0) + n; if (t && (!first[e] || t < first[e])) first[e] = t; };
  readTable_(SHEETS.REIGNS).rows.forEach(function (x) { if (String(x.Season) === season) add(x.Email, num_(x.ReignPts), new Date(x.Start).getTime()); });
  readTable_(SHEETS.PAYOUTS).rows.forEach(function (x) { if (String(x.Season) === season) add(x.Email, num_(x.Pts), new Date(x.Day).getTime()); });
  return { tot: tot, first: first };
}

function seasonStart_(C) { return parseWhen_(C.SEASON_START); }
function seasonOpen_(C) { const st = seasonStart_(C); return !st || now_() >= st; }
function seasonEnd_(C) { return parseWhen_(C.SEASON_END); }
function parseWhen_(raw) {
  const v = norm_(raw);
  if (!v) return null;
  if (/T/.test(v)) return new Date(v);   // Sheets turned it into a date
  try { return Utilities.parseDate(v, 'America/Denver', v.length > 10 ? 'yyyy-MM-dd HH:mm' : 'yyyy-MM-dd'); } catch (e) { return null; }
}
function seasonOver_(C) { const e = seasonEnd_(C); return !!(e && now_() >= e); }
function lockIfOver_(C) {
  if (!seasonOpen_(C)) fail_(seasonLabel_(C) + ' opens ' + Utilities.formatDate(seasonStart_(C), 'America/New_York', "EEE MMM d 'at' h:mm a") + ' ET. You can register now; charges open then.');
  if (seasonOver_(C)) fail_(seasonLabel_(C) + ' is over: no new charges. Watch Discord for the awards.');
}

// Lowest and highest spot each club has held this season (the Ace counts as spot 0), for Biggest Climber.
function climbKey_() { return (isFarm_() ? 'CLIMB_F' : 'CLIMB_S') + cfg_().SEASON; }
function trackClimb_(rows) {
  const props = PropertiesService.getScriptProperties();
  const key = climbKey_();
  let m = {}; try { m = JSON.parse(props.getProperty(key) || '{}'); } catch (e) { m = {}; }
  let changed = false;
  rows.forEach(function (p) {
    if (p.Status !== 'Active' || !hasRank_(p)) return;
    const r = Number(p.Rank), e = lc_(p.Email);
    const x = m[e] || { low: r, climb: 0, at: Date.now() };
    if (!m[e]) changed = true;
    if (r > x.low) { x.low = r; changed = true; }
    if (x.low - r > x.climb) { x.climb = x.low - r; x.at = Date.now(); changed = true; }   // best climb from their lowest spot so far
    m[e] = x;
  });
  if (changed) props.setProperty(key, JSON.stringify(m));
}

// Works out the leader of every award. Ties go to whoever got there first.
function awards_() {
  const C = cfg_();
  const season = String(C.SEASON);
  const end = seasonEnd_(C);
  const cap = end && now_() > end ? end : now_();
  const pt = players_();
  const byEmail = {}; pt.rows.forEach(function (p) { byEmail[lc_(p.Email)] = p; });
  const nm = function (email) { const p = byEmail[lc_(email)]; return p ? { name: norm_(p.Discord), club: norm_(p.Club), email: lc_(p.Email) } : null; };
  const out = {};
  const ace = ace_(pt);
  out.ace = ace ? Object.assign(nm(ace.Email), { value: 'On the mound' }) : null;

  const reigns = readTable_(SHEETS.REIGNS).rows.filter(function (x) { return String(x.Season) === season; });
  // The Bench Clearer Cup: defense points + daily pay; tie → whoever started scoring first
  const hp = hillPoints_(C);
  const cupRows = Object.keys(hp.tot).map(function (e) { return { email: e, pts: hp.tot[e], first: hp.first[e] || 0 }; })
    .filter(function (x) { return byEmail[x.email]; })
    .sort(function (a, b) { return b.pts - a.pts || a.first - b.first; });
  out.cupTable = cupRows.slice(0, 5).map(function (x) { return Object.assign(nm(x.email) || { name: '?' }, { pts: x.pts }); });
  out.cup = cupRows.length && cupRows[0].pts > 0 ? Object.assign(nm(cupRows[0].email), { value: cupRows[0].pts + ' pts' }) : null;

  const best = function (list, score, label) {   // list is in time order, so the first max wins ties
    let top = null, v = -1;
    list.forEach(function (x) { const s = score(x); if (s > v) { v = s; top = x; } });
    return top && v > 0 ? { x: top, v: v, label: label(v) } : null;
  };
  const days = function (x) { return Math.floor(((x.End ? new Date(x.End) : cap) - new Date(x.Start)) / 86400000); };
  let b = best(reigns, days, function (v) { return v + (v === 1 ? ' day' : ' days'); });
  out.longest = b ? Object.assign(nm(b.x.Email), { value: b.label }) : null;
  b = best(reigns, function (x) { return num_(x.Defenses); }, function (v) { return v + (v === 1 ? ' defense' : ' defenses'); });
  out.iron = b ? Object.assign(nm(b.x.Email), { value: b.label }) : null;

  let cm = {}; try { cm = JSON.parse(PropertiesService.getScriptProperties().getProperty('CLIMB_S' + season) || '{}'); } catch (e) { cm = {}; }
  const climbs = Object.keys(cm).filter(function (e) { return byEmail[e] && byEmail[e].Status === 'Active'; })
    .map(function (e) { return { email: e, v: num_(cm[e].climb), at: cm[e].at }; })
    .sort(function (a, b) { return b.v - a.v || a.at - b.at; });
  out.climber = climbs.length && climbs[0].v > 0 ? Object.assign(nm(climbs[0].email), { value: '+' + climbs[0].v + (climbs[0].v === 1 ? ' spot' : ' spots') }) : null;

  const matches = readTable_(SHEETS.MATCHES).rows.filter(function (m) { return String(m.Season) === season; });
  b = best(matches.filter(function (m) { return m.Margin !== '' && m.Margin !== null; }), function (m) { return num_(m.Margin); },
    function (v) { return 'won by ' + v; });
  out.haymaker = b ? Object.assign(nm(b.x.WinnerEmail), { value: b.label + ' (' + b.x.WinnerRuns + '-' + b.x.LoserRuns + ')' }) : null;

  const ids = {}; matches.forEach(function (m) { if (m.ChallengeID) ids[m.ChallengeID] = true; });
  const thrown = {}, firstAt = {};
  challenges_().rows.forEach(function (c) {
    if (!ids[c.ID] || /Mandatory defense/.test(String(c.Notes))) return;   // a forced title shot isn't a charge thrown
    const e = lc_(c.Challenger);
    thrown[e] = (thrown[e] || 0) + 1;
    firstAt[e] = firstAt[e] || new Date(c.Created).getTime();
  });
  const br = Object.keys(thrown).map(function (e) { return { email: e, v: thrown[e] }; })
    .sort(function (a, b) { return b.v - a.v || firstAt[a.email] - firstAt[b.email]; });
  try {
    const bk = bankrolls_(C);
    const sh = Object.keys(bk.bank).filter(function (e) { return byEmail[e]; }).map(function (e) { return { email: e, v: bk.bank[e] }; })
      .sort(function (a, b) { return b.v - a.v; });
    // The Sharp: sportsbook winnings only (activity pay, items and wagers don't count)
    const prof = {}; readTable_(SHEETS.BETS).rows.forEach(function (x) { if (String(x.Season) === season && (x.Status === 'Won' || x.Status === 'Lost')) { const e = lc_(x.Email); prof[e] = (prof[e] || 0) + num_(x.Profit); } });
    const sp = Object.keys(prof).filter(function (e) { return byEmail[e] && prof[e] > 0; }).map(function (e) { return { email: e, v: prof[e] }; }).sort(function (a, b) { return b.v - a.v; });
    out.sharp = sp.length ? Object.assign(nm(sp[0].email), { value: '+' + cb_(sp[0].v) + ' betting' }) : null;
    out.bookTable = sh.slice(0, 5).map(function (x) { return Object.assign(nm(x.email), { bank: x.v }); });
    const hu = Object.keys(bk.hustle || {}).filter(function (e) { return byEmail[e] && bk.hustle[e] > 0; }).map(function (e) { return { email: e, v: bk.hustle[e] }; })
      .sort(function (a, b) { return b.v - a.v; });
    out.hustler = hu.length ? Object.assign(nm(hu[0].email), { value: '+' + cb_(hu[0].v) + ' head-to-head' }) : null;
  } catch (e) { out.sharp = null; out.bookTable = []; out.hustler = null; }
  try {
    const sk = streakTable_(C).t.rows.filter(function (r) { return String(r.Season) === season && byEmail[lc_(r.Email)] && num_(r.Best) > 1; })
      .sort(function (a, b) { return num_(b.Best) - num_(a.Best) || num_(b.Streak) - num_(a.Streak); });
    out.grinder = sk.length ? Object.assign(nm(sk[0].Email), { value: num_(sk[0].Best) + ' days in a row' }) : null;
  } catch (e) { out.grinder = null; }
  try { out.bleacher = bleacherAward_(C, nm); } catch (e) { out.bleacher = null; }
  try {
    const ups = readTable_(SHEETS.PAYOUTS).rows.filter(function (x) { return String(x.Season) === season && /^Upset/.test(String(x.Spot)); });
    let gk = null; ups.forEach(function (x) { if (!gk || num_(x.Pts) > num_(gk.Pts)) gk = x; });
    out.giant = gk ? Object.assign(nm(gk.Email) || { name: norm_(gk.Discord) }, { value: String(gk.Spot).replace('Upset ', '') + ' (+' + gk.Pts + ')' }) : null;
    const cap = Number(C.BUSH_MAX_STARS) || 7, stars = {};
    readTable_(SHEETS.STARS).rows.forEach(function (x) { stars[norm_(x.ClubID)] = num_(x.Stars); });
    const bush = cupRows.filter(function (x) { const p = byEmail[x.email]; const st = p ? stars[norm_(p.ClubID)] : 0; return st && st <= cap; });
    out.bush = bush.length && bush[0].pts > 0 ? Object.assign(nm(bush[0].email), { value: bush[0].pts + ' pts (' + stars[norm_(byEmail[bush[0].email].ClubID)] + '★)' }) : null;
  } catch (e) { out.giant = null; out.bush = null; }
  out.brawler = br.length ? Object.assign(nm(br[0].email), { value: br[0].v + (br[0].v === 1 ? ' charge' : ' charges') }) : null;
  return out;
}

function awardsText_(final) {
  const C = cfg_();
  const a = awards_();
  const lines = AWARDS.map(function (w) {
    const x = a[w.key];
    return w.icon + ' **' + (w.key === 'ace' ? seasonLabel_(C) + ' Ace' : w.name) + '**: ' + (x ? esc_(x.name) + ' (*' + esc_(x.club) + '*) · ' + x.value : '*nobody*');
  });
  const rows = AWARDS.map(function (w) { const x = a[w.key]; return [w.key === 'ace' ? seasonLabel_(C) + ' Ace' : w.name, x ? norm_(x.name) + ' · ' + norm_(x.club) : 'Nobody yet', x ? String(x.value).replace(/(\d+)★>(\d+)★/, '$1 over $2').replace(/★/g, ' stars') : '']; }), half = Math.ceil(rows.length / 2);
  const pic = function (list, i) { return newsPic_('awards', { title: seasonLabel_(C).toUpperCase() + (final ? ' AWARDS' : ' AWARD RACE'), right: i + ' of 2', rows: list }); };
  const p1 = pic(rows.slice(0, half), 1), p2 = p1 && pic(rows.slice(half), 2);
  if (p2) return (final ? '# 🏆 HOLD THE HILL · ' + seasonLabel_(C).toUpperCase() + ' AWARDS' : '🏆 **' + seasonLabel_(C) + ' award race**') + (C.PRIZES ? '\n🎁 Prizes: ' + esc_(C.PRIZES) : '') + p1 + p2 + linksLine_(C);
  return (final ? '# 🏆 HOLD THE HILL · ' + seasonLabel_(C).toUpperCase() + ' AWARDS\n' : '🏆 **' + seasonLabel_(C) + ' award race**\n') +
    lines.join('\n') + (C.PRIZES ? '\n\n🎁 Prizes: ' + esc_(C.PRIZES) : '') + linksLine_(C);
}

// Called hourly. At the buzzer: lock charges and say so. Once every charge in flight is settled and aired
// (or MATCH_HOURS after the buzzer, whichever comes first), post the final awards.
function seasonTick_() {
  const C = cfg_();
  try { if (!C.STATE_SEASON_CLOSED && !seasonOver_(C)) holidayTick_(C); } catch (e) { log_('system', 'ERROR (holiday twist)', String(e && e.stack || e)); }
  if (!C.STATE_SEASON_OPENED && seasonStart_(C) && seasonOpen_(C) && !seasonOver_(C)) {
    setCfg_('STATE_SEASON_OPENED', now_().toISOString());
    log_('system', 'Season open', 'Season ' + C.SEASON);
    post_('🔔 **' + seasonLabel_(C) + ' of Hold the Hill is OPEN!** Charges are live and Brawl points start paying tonight at midnight. Charge the mound. 🥊\n\n' + standingsText_());
  }
  if (C.STATE_SEASON_CLOSED || !seasonOver_(C)) return;
  const end = seasonEnd_(C);
  if (!C.STATE_SEASON_BUZZER) {
    setCfg_('STATE_SEASON_BUZZER', now_().toISOString());
    log_('system', 'Season buzzer', 'Season ' + C.SEASON);
    post_('🔔 **FINAL BUZZER! ' + seasonLabel_(C) + ' of Hold the Hill is over.** No new charges. ' +
      'Charges already made can still be played and reported; the awards post once they are settled.' +
      (norm_(C.NEXT_SEASON_NAME) ? '\n' + (/^yes$/i.test(norm_(C.NEXT_SEASON_SPECIAL)) ? '🎄' : '➡️') + ' **' + norm_(C.NEXT_SEASON_NAME) + '** opens ' + (parseWhen_(C.NEXT_SEASON_START) ? ts_(parseWhen_(C.NEXT_SEASON_START)) + ' (' + rel_(parseWhen_(C.NEXT_SEASON_START)) + ')' : 'as soon as they are') + '. 📜 The ' + seasonLabel_(C) + ' recap is on the Live Hold the Hill Leaderboard.' : ''));
  }
  const open = challenges_().rows.some(function (c) { return OPEN.indexOf(c.Status) >= 0; });
  let queued = []; try { queued = JSON.parse(PropertiesService.getScriptProperties().getProperty('POST_QUEUE') || '[]'); } catch (e) { queued = []; }
  const late = now_() > hoursFrom_(end, C.MATCH_HOURS + 1);
  if ((open || queued.length) && !late) return;
  setCfg_('STATE_SEASON_CLOSED', now_().toISOString());
  log_('system', 'Season closed', 'Season ' + C.SEASON);
  try { settleFutures_(C); } catch (e) { log_('system', 'Futures settle error', String(e)); }
  post_(awardsText_(true));
  try { const r = retireChampion_(cfg_()); if (r) post_(r); } catch (e) { log_('system', 'ERROR (retire)', String(e && e.stack || e)); }
  try { autoNextSeason_(); } catch (e) { log_('system', 'ERROR (next season)', String(e && e.stack || e)); }
}
const seasonLabel_ = (C) => norm_(C.SEASON_NAME) || ('Season ' + C.SEASON);
// 🎄 v4.12 (Slip, Dec 15: "Holiday Ladder should be its own sub-season section"): a special ladder between seasons has a
// half-step season number (1.5), so Season 2 is still Season 2 and every per-season table keeps it apart.
const isSpecial_ = (C) => Number(C.SEASON) % 1 !== 0;
const isHoliday_ = (C) => isSpecial_(C) && /holiday|🎄/i.test(norm_(C.SEASON_NAME));
// The Holiday Ladder's own item set (Slip: "New set of items for the holiday ladder and everyone gets 1 set of the items to start"):
// the same powers in holiday wrapping, counted apart from the season's items (inventory_).
const HOLIDAY_SKIN_ = { knuckles: ['🥜', 'Nutcracker'], eraser: ['❄️', 'Snow Plow'], jump: ['🛷', 'Sleigh Ride'], jumpplus: ['🦌', 'Reindeer Express'], mulligan: ['🎁', 'Re-gift'], bounty: ['📜', 'Naughty List'], rain: ['🧣', 'Cozy Scarf'] };
// 🎄 One twist a day (ET date, Slip: "decent twists each day but nothing too crazy"). Each is a change to the day's Config.
const scaleKV_ = (txt, x) => String(txt).split(/\s*,\s*/).map(function (kv) { const m = /^(\w+):(\d+(?:\.\d+)?)$/.exec(kv); return m ? m[1] + ':' + Math.round(Number(m[2]) * x) : kv; }).join(',');
// 🎁 v4.19 (Slip, Dec 19: "day by day approve twists ... keep them a surprise until each day"): the twists to pick from, by name.
// Which one runs on a day is up to hold-the-hill/twists.json ({"12-21": "tree", …}, ET days), one approved day at a time.
const HOLIDAY_TWISTS_ = {
  opener: ['🎄', 'Tree Lighting Sale', 'Every Hill game pays double Club Bucks and the shop is half price. Stock up: items you buy and don\'t use carry into Season 2.', function (c) { c.PLAY_BUCKS = scaleKV_(c.PLAY_BUCKS, 2); c.ITEM_PRICES = halfPrices_(c); }],
  tree: ['🎄', 'Tree Lighting', 'Every Hill game pays double Club Bucks.', function (c) { c.PLAY_BUCKS = scaleKV_(c.PLAY_BUCKS, 2); }],
  reindeer: ['🦌', 'Reindeer Games', 'Reach one extra spot up the ladder.', function (c) { c.CHALLENGE_REACH = Number(c.CHALLENGE_REACH) + 1; }],
  bells: ['🔔', 'Silver Bells', 'The mound opens fast: #2 can charge the Ace after 1 hour with no title charge, then one more spot every hour.', function (c) { c.MOUND_FIRST_HOURS = '1:00'; c.MOUND_STEP_HOURS = '1:00'; }],
  eve2: ['🎅', 'Christmas Eve', 'Santa\'s on the Hill: play out every charge you make today, win or lose, and Santa leaves you **2 random items** (they carry into Season 2).', function (c) { c.SANTA_GIFTS = 2; }],   // Slip, Dec 23: "Christmas Eve twist. Santa gives you two random items for every charge you make"
  eve: ['🎅', 'Christmas Eve', 'Santa goes easy: lose a ladder charge and you drop just 1 spot.', function (c) { c.LADDER_LOSS_DROP = '1'; }],
  xmas: ['🎁', 'Christmas Day', 'Double Club Bucks for every Hill game, and the shop is half price.', function (c) { c.PLAY_BUCKS = scaleKV_(c.PLAY_BUCKS, 2); c.ITEM_PRICES = halfPrices_(c); }],
  boxing: ['🥊', 'Boxing Day', 'No rematch wait: run it back with anyone right away.', function (c) { c.COOLDOWN_HOURS = 0; }],
  cookie2: ['🍪', 'Double Cookie Day', 'Double 🔥 Hill streak pay for playing today, and the shop is 2-for-1: buy any item and get a second one free. Stock up for Season 2!', function (c) { c.STREAK_BUCKS = scaleKV_(c.STREAK_BUCKS, 2); c.SHOP_BOGO = 'yes'; }],   // Slip, Dec 22: "Double Cookie day, 2 for 1s at the store. STock up for season 2"
  cookie: ['🍪', 'Cookie Day', 'Double 🔥 Hill streak pay for playing today.', function (c) { c.STREAK_BUCKS = scaleKV_(c.STREAK_BUCKS, 2); }],
  sledding: ['🛷', 'Sledding Hill', 'Reach two extra spots up, any win takes the spot (no margin needed), and a lost charge drops you just 1 spot.', function (c) { c.CHALLENGE_REACH = Number(c.CHALLENGE_REACH) + 2; c.LADDER_LOSS_DROP = '1'; c.ANY_WIN = 'yes'; }],   // Slip, Dec 21: "Sledding hill with no extra slide and no margin needed"
  cocoa: ['☕', 'Cocoa Break', 'Title shots go easy: lose at the Ace and you only drop to #3, with no recovery wait.', function (c) { c.ACE_LOSS_RANK = 3; c.ACE_LOSS_REST_HOURS = 0; c.ACE_LOSS_REST_KNUCKLES_HOURS = 0; }],
  sale: ['🛍️', 'After-Christmas Sale', 'Everything in the shop is half price.', function (c) { c.ITEM_PRICES = halfPrices_(c); }],
  balldrop: ['🪩', 'Ball Drop', 'The mound opens wide (a new spot every 30 minutes) and every game pays double. Whoever holds the mound at midnight ET wins the Holiday Ladder.', function (c) { c.MOUND_FIRST_HOURS = '0:30'; c.MOUND_STEP_HOURS = '0:30'; c.PLAY_BUCKS = scaleKV_(c.PLAY_BUCKS, 2); }]
};
// The approved days (hold-the-hill/twists.json on GitHub), fetched every 5 minutes by tick_ and kept in a script property.
function twistPlan_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('TWIST_PLAN') || '{}') || {}; } catch (e) { return {}; } }
function twistFetch_(C) {
  if (isFarm_() || !(isHoliday_(C) || /^yes$/i.test(norm_(C.NEXT_SEASON_SPECIAL)))) return;
  const repo = norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools';
  const r = UrlFetchApp.fetch('https://raw.githubusercontent.com/' + repo + '/main/hold-the-hill/twists.json?t=' + Date.now(), { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return;
  const d = JSON.parse(r.getContentText()), out = {};
  Object.keys(d || {}).forEach(function (k) { const v = lc_(d[k]); if (/^\d\d-\d\d$/.test(k) && HOLIDAY_TWISTS_[v]) out[k] = v; });
  const P = PropertiesService.getScriptProperties(), js = JSON.stringify(out);
  if (P.getProperty('TWIST_PLAN') !== js) { P.setProperty('TWIST_PLAN', js); log_('system', '🎁 Twists approved', js); }
}
function halfPrices_(c) { const p = itemPrices_(c); return Object.keys(HOLIDAY_SKIN_).map(function (k) { return k + ':' + Math.max(1, Math.round((p[k] || 0) / 2)); }).join(','); }
function holidayTwist_(C) {
  if (!isHoliday_(C) || lc_(C.HOLIDAY_TWISTS) === 'no') return null;
  const day = Utilities.formatDate(now_(), 'America/New_York', 'MM-dd'), t = HOLIDAY_TWISTS_[twistPlan_()[day]];   // 🎁 v4.19: approved days only
  return t ? { day: day, icon: t[0], name: t[1], what: t[2], fn: t[3] } : null;
}
let ITEMS_ORIG_ = null;
function holidayCfg_(c) {
  if (!ITEMS_ORIG_) { ITEMS_ORIG_ = {}; Object.keys(HOLIDAY_SKIN_).forEach(function (k) { ITEMS_ORIG_[k] = [ITEMS[k].icon, ITEMS[k].name]; }); }
  const on = isHoliday_(c);   // put the wrapping on or take it off (a season can change in the middle of a run)
  Object.keys(HOLIDAY_SKIN_).forEach(function (k) { const v = on ? HOLIDAY_SKIN_[k] : ITEMS_ORIG_[k]; ITEMS[k].icon = v[0]; ITEMS[k].name = on ? v[1] + ' (' + ITEMS_ORIG_[k][1] + ')' : v[1]; });   // 🎄 v4.31 (Slip, Dec 21: "add context for holiday items on what they are as normal items"): Snow Plow (Margin Eraser)
  if (!on) return;
  const t = holidayTwist_(c); if (t) t.fn(c);
}
// Hourly: the day's twist gets a post in the Hill feed, once per ET day.
function holidayTick_(C) {
  const t = holidayTwist_(C); if (!t) return;
  const P = PropertiesService.getScriptProperties();
  const pic = function () { return newsPic_('twist', { title: "TODAY'S TWIST", right: 'Until midnight ET', big: t.name, note: t.what }); };   // drawn once: the same words get the same picture
  if (P.getProperty('HOLI_TWIST_DAY') !== t.day) {
    P.setProperty('HOLI_TWIST_DAY', t.day);
    const p = pic(); post_('# ' + t.icon + ' HOLIDAY LADDER · TODAY\'S TWIST: ' + t.name.toUpperCase() + '\n' + (p ? '' : t.what + '\n⏳ Until midnight ET. ') + 'Charge the hill. 🥊' + p + linksLine_(C));
  }
  // 📣 v4.28 (Slip, Dec 21: "we need to announce holiday twists each day in trash talk"): the day's twist also goes to #trash-talk (TALK_WEBHOOK_URL)
  if (norm_(C.TALK_WEBHOOK_URL) && P.getProperty('HOLI_TALK_DAY') !== t.day) {
    P.setProperty('HOLI_TALK_DAY', t.day); const q = pic();
    post_('🎁 **TODAY\'S HOLIDAY TWIST: ' + t.icon + ' ' + t.name.toUpperCase() + '**\n' + (q ? '' : t.what + '\n⏳ Until midnight ET. ') + 'Talk is cheap: go charge the hill. 🥊' + q + linksLine_(C), 'talk');
  }
}
// 👥 v4.12 (Slip, Dec 15: "Even homegrown team owners are trimmed down to 1 team per main ladder ... back to 1 at season change over"):
// at every season change each owner keeps one club on Hold the Hill: the Ace if it's theirs, else their highest club. The rest
// step off (Status 'Stepped off', no rank). Homegrown clubs can come up from the Farm again during the season.
function trimClubs_() {
  const pt = players_(), ace = ace_(pt), by = {}, gone = [];
  pt.rows.forEach(function (p) { if (p.Status !== 'Active' || !(p === ace || (hasRank_(p) && Number(p.Rank) > 0))) return; const a = lc_(acct_(p.Email)); (by[a] = by[a] || []).push(p); });
  Object.keys(by).forEach(function (a) {
    const L = by[a]; if (L.length < 2) return;
    // 👥 v4.23 (Slip, Dec 20: "Take highest star for each owner unless they say otherwise"): the Ace, else a club named in KEEP_CLUBS, else the most stars, else the higher rank
    const keepIds = norm_(cfg_().KEEP_CLUBS).split(/[^0-9]+/).filter(String), kp = function (x) { return keepIds.indexOf(norm_(x.ClubID).replace(/\D/g, '')) >= 0 ? 1 : 0; };
    const st = {}; L.forEach(function (x) { let v = null; try { v = starsOf_(x); } catch (e) { } st[x.Email] = v == null ? -1 : Number(v); });
    L.sort(function (x, y) { return (x === ace ? -1 : y === ace ? 1 : (kp(y) - kp(x)) || (st[y.Email] - st[x.Email]) || (Number(x.Rank) - Number(y.Rank))); });
    L.slice(1).forEach(function (p) { p.Status = 'Stepped off'; p.Rank = ''; writeRow_(pt, p); gone.push(p); });
  });
  if (!gone.length) return;
  setLadder_(ladder_(pt)); savePlayers_(pt);
  log_('system', '👥 One club per owner', gone.map(function (p) { return p.Discord + ' / ' + p.Club + ' (' + p.ClubID + ')'; }).join(', '));
  try { post_('👥 **One club per owner on Hold the Hill each season:** each owner keeps their highest-star club (the Ace keeps the mound). ' + gone.map(function (p) { return who_(p); }).join(', ') + ' step off. 🌱 Homegrown clubs can still come up from the Farm during the season.'); } catch (e) { }
}
// 🎫 v4.08 (Slip, Dec 15: "lets make them last only 1 season actually"): when a new season opens, every Extra Hill Club leaves Hold
// the Hill (Status 'Slot expired', no rank). One holding the mound stays until it loses it. Unused slots lapse on their own
// (inventory_ counts this season only). The owner can buy a slot again and re-register the club: it comes back at the bottom.
function expireSlots_() {
  const pt = players_(), ace = ace_(pt), sc = slotClubs_(), hg = homegrown_(), gone = [];
  pt.rows.forEach(function (p) {
    if (p.Status !== 'Active' || p === ace || !sc[norm_(p.ClubID)] || hg[norm_(p.ClubID)]) return;
    p.Status = 'Slot expired'; p.Rank = ''; writeRow_(pt, p); gone.push(p);
  });
  if (!gone.length) return;
  setLadder_(ladder_(pt)); savePlayers_(pt);
  log_('system', '🎫 Slots expired', gone.map(function (p) { return p.Discord + ' / ' + p.Club + ' (' + p.ClubID + ')'; }).join(', '));
  try { post_('🎫 **Extra Hill Clubs expire with the season:** ' + gone.map(function (p) { return who_(p); }).join(', ') + ' step off the Hill. Buy a new 🎫 Extra Hill Club in the 🛒 Hill Shop to bring one back (it starts at the bottom).'); } catch (e) { }
}
// 🎄 Right after a season closes: the next one (NEXT_SEASON_NAME) opens by itself. Fresh climb (NEXT_SEASON_FRESH):
// both ladders go back to sign-up order at 0-0, the Ace (or Farm Dog) on the mound stays and starts a fresh reign;
// Brawl Bucks wallets, items, streaks and history are kept.
function autoNextSeason_() {
  if (isFarm_()) return;
  const C = cfg_(), name = norm_(C.NEXT_SEASON_NAME); if (!name || !C.STATE_SEASON_CLOSED) return;
  const at0 = parseWhen_(C.NEXT_SEASON_START); if (at0 && now_() < at0) return;   // 🎄 v4.23: opens at a set time
  try { const sh = SpreadsheetApp.getActive().getSheetByName(BOARD_TAB), b = sh && boardRead_(sh);   // 📜 the closed season's board, kept as its recap
    if (b) ghPush_(JSON.parse(b), true, 'docs/hill/recap/season-' + String(C.SEASON).replace('.', '-') + '.json'); } catch (e) { log_('system', 'ERROR (recap save)', String(e && e.message || e)); }
  const fromSpecial = isSpecial_(C), special = /^yes$/i.test(norm_(C.NEXT_SEASON_SPECIAL)), n = Math.floor(Number(C.SEASON)) + (special ? 0.5 : 1), fresh = lc_(C.NEXT_SEASON_FRESH) !== 'no', end = norm_(C.NEXT_SEASON_END);
  const startTxt = Utilities.formatDate(now_(), 'America/Denver', 'yyyy-MM-dd HH:mm');
  LADS_.forEach(function (l) {
    if (l === 'farm' && !farmReady_()) return;
    withLad_(l, function () {
      if (!l) { try { expireSlots_(); } catch (e) { log_('system', 'ERROR (🎫 slots)', String(e && e.stack || e)); }   // 🎫 v4.08
        try { trimClubs_(); } catch (e) { log_('system', 'ERROR (one club)', String(e && e.stack || e)); } }   // 👥 v4.12
      const pt = players_(), ace = ace_(pt);
      if (fresh) {
        const bottom = norm_(cfg_().BOTTOM_CLUBS).split(/[\s,]+/).filter(String), low = function (p) { return bottom.indexOf(norm_(p.ClubID)) >= 0 ? 1 : 0; };
        const keep = pt.rows.filter(function (p) { return p !== ace && Number(p.Rank) > 0 && ['Removed', 'Moved to Farm', 'Called up', 'Retired', 'Slot expired', 'Stepped off'].indexOf(p.Status) < 0; })
          .sort(function (a, b) { return (low(a) - low(b)) || (new Date(a.Joined) - new Date(b.Joined)); });
        keep.forEach(function (p, i) { p.Rank = i + 1; p.Wins = 0; p.Losses = 0; writeRow_(pt, p); });
        if (ace) { ace.Wins = 0; ace.Losses = 0; writeRow_(pt, ace); }
        trackClimb_(pt.rows);
      }
      if (currentReign_(readTable_(SHEETS.REIGNS)) && ace) { endReign_(seasonLabel_(C) + ' ended'); startReign_(ace, false, cfg_()); }
      ['STATE_REVENGE_EX_ACE', 'STATE_REVENGE_MARGIN', 'STATE_REVENGE_DEADLINE', 'STATE_MOUND_OPEN_TO'].forEach(function (k) { setCfg_(k, ''); });
    });
  });
  const fromSeason = String(C.SEASON);
  setCfg_('SEASON', n); setCfg_('SEASON_NAME', name);
  try { carryWallets_(fromSeason, String(n)); } catch (e) { log_('system', 'ERROR (wallet carry)', String(e && e.stack || e)); }   // 💰 v4.32
  ['STATE_SEASON_BUZZER', 'STATE_SEASON_CLOSED'].forEach(function (k) { setCfg_(k, ''); });
  setCfg_('STATE_SEASON_OPENED', now_().toISOString());
  setCfg_('SEASON_START', startTxt); setCfg_('SEASON_END', end); setCfg_('NEXT_SEASON_START', '');
  setCfg_('NEXT_SEASON_NAME', norm_(C.THEN_SEASON_NAME)); setCfg_('NEXT_SEASON_END', norm_(C.THEN_SEASON_END)); setCfg_('NEXT_SEASON_FRESH', norm_(C.THEN_SEASON_FRESH) || 'yes'); setCfg_('NEXT_SEASON_SPECIAL', '');   // 🎄 v4.12: the season after
  setCfg_('THEN_SEASON_NAME', ''); setCfg_('THEN_SEASON_END', ''); setCfg_('THEN_SEASON_FRESH', '');
  let kit = '';
  if (special) try { kit = holidayKit_(cfg_()); } catch (e) { log_('system', 'ERROR (holiday items)', String(e && e.stack || e)); }
  PropertiesService.getScriptProperties().setProperty('OPENING_DAY', new Date().toISOString());   // 🎉 the board's opening-day page
  log_('system', 'Next season', name + ' (Season ' + n + ') opened · ends ' + end + (fresh ? ' · fresh climb' : ''));
  const C2 = cfg_(), ace = ace_(players_()), endAt = seasonEnd_(C2);
  const op = newsPic_('open', { title: 'OPENING DAY', right: 'Season ' + n, big: name + ' is open', note: ace ? norm_(ace.Discord) + ' starts on the mound' : 'The mound is open',
    rows: [['The ladder', fresh ? 'Fresh climb, everyone at 0-0' : fromSpecial ? "Starts in the " + norm_(C.SEASON_NAME) + "'s final order" : 'Carries over', ''], ['You keep', special ? 'Club Bucks and streaks' : 'Club Bucks, items and streaks', '']].concat(special ? [['New', 'Holiday items, and a twist most days', '']] : []) });
  if (op) post_('# ' + name + ' is OPEN! ⛰️\n' + (endAt ? '⏳ Ends ' + ts_(endAt) + ' (' + rel_(endAt) + ').' : end ? '⏳ Ends ' + end + ' MT.' : '⏳ End date coming soon.') + ' Charge the hill. 🥊' + (special && kit ? '\n🎁 In your bag: ' + kit + '.' : '') + op + '\n\n' + standingsText_());
  else post_('# ' + name + ' is OPEN! ⛰️\n' + (fresh ? 'Fresh climb: **everyone is back in sign-up order at 0-0**. ' : 'The ladder carries over. ') + (ace ? '♠️ ' + who_(ace) + ' starts on the mound. ' : '') +
    (special ? '💰 Your Club Bucks and streaks carry over. 🎁 Holiday items for everyone: ' + kit + '. Your other items are saved for the next season.\n🎁 A surprise twist most days, unwrapped that day.\n' : fromSpecial ? '🪜 The ' + norm_(C.SEASON_NAME) + '\'s final order starts the season; newcomers join at the bottom. 💰 Your Club Bucks and streaks carry over, and your regular items are back.\n' : '💰 Your Club Bucks, items and streaks carry over.\n') + (endAt ? '⏳ Ends ' + ts_(endAt) + ' (' + rel_(endAt) + ').' : end ? '⏳ Ends ' + end + ' MT.' : '⏳ End date coming soon.') + ' Charge the hill. 🥊\n\n' + standingsText_());
  try { refreshFormChoices(); } catch (e) { }
  try { ensureItemsForm_(); } catch (e) { }   // 🎄 item names follow the ladder (holiday wrapping on/off)
  try { snapshotBoard_(); } catch (e) { }
}
// 🎄 v4.12: one of each holiday item for every owner (Hill or Farm), to start the special ladder. Returns the list for the post.
function holidayKit_(C) {
  const seen = {};
  LADS_.forEach(function (l) { if (l === 'farm' && !farmReady_()) return; withLad_(l, function () { players_().rows.forEach(function (p) {
    if (p.Status !== 'Active') return; const a = lc_(acct_(p.Email)); if (seen[a]) return; seen[a] = 1;
    Object.keys(HOLIDAY_SKIN_).forEach(function (k) { itemRow_(C, p, k, 'Granted', '', '', '🎄 Holiday Ladder starter set'); });
  }); }); });
  log_('system', '🎁 Holiday items', Object.keys(seen).length + ' owners got a starter set');
  return Object.keys(HOLIDAY_SKIN_).map(function (k) { return HOLIDAY_SKIN_[k][0] + ' ' + HOLIDAY_SKIN_[k][1] + (ITEMS_ORIG_ && ITEMS_ORIG_[k] ? ' (' + ITEMS_ORIG_[k][1] + ')' : ''); }).join(', ');
}

function adminCloseSeason() {
  const ui0 = SpreadsheetApp.getUi();
  if (ui0.alert('Close the season NOW?', 'This ends the season, locks charges, pays out futures and posts the final awards to Discord. It is meant for the end of the season.', ui0.ButtonSet.YES_NO) !== ui0.Button.YES) return;
  withUi_(function () {
    const C = cfg_();
    if (C.STATE_SEASON_CLOSED) return 'Season ' + C.SEASON + ' is already closed.';
    if (!seasonOver_(C)) setCfg_('SEASON_END', Utilities.formatDate(now_(), 'America/Denver', 'yyyy-MM-dd HH:mm'));
    setCfg_('STATE_SEASON_BUZZER', C.STATE_SEASON_BUZZER || now_().toISOString());
    setCfg_('STATE_SEASON_CLOSED', now_().toISOString());
    try { settleFutures_(C); } catch (e) { log_('system', 'Futures settle error', String(e)); }
    post_(awardsText_(true));
    let ret = ''; try { ret = retireChampion_(cfg_()); if (ret) post_(ret); } catch (e) { log_('system', 'ERROR (retire)', String(e && e.stack || e)); }
    return 'Season ' + C.SEASON + ' closed and the awards were posted.' + (ret ? ' The champion club went to the Rafters and #1 is the new Ace.' : '');
  });
}
function adminPostAwardRace() { withUi_(function () { post_(awardsText_(false)); return 'Award race posted.'; }); }

// 🏛️ The Rafters: the club that finishes a season as the Ace (main Hill) is retired for RETIRE_SEASONS seasons.
// #1 steps up as the new Ace. The owner can step back on with a different club (/join): their row comes back to life
// at the bottom of the ladder with the new club. The retired club can't be registered by anyone until it's back.
// The list (RAFTERS in script properties) also feeds the Champions Ladder (every 5 seasons, planned).
function rafters_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('RAFTERS') || '[]'); } catch (e) { return []; } }
function rafterOf_(clubId, C) { const id = norm_(clubId); return rafters_().filter(function (r) { return norm_(r.clubId) === id && Number(C.SEASON) < Number(r.back); })[0] || null; }
function retireChampion_(C) {
  if (isFarm_()) return '';
  const yrs = C.RETIRE_SEASONS === '' || C.RETIRE_SEASONS == null ? 5 : Number(C.RETIRE_SEASONS) || 0;
  if (!yrs) return '';
  const P = PropertiesService.getScriptProperties();
  if (P.getProperty('RETIRED_SEASON') === String(C.SEASON)) return '';   // once per season
  const pt = players_(), ace = ace_(pt); if (!ace) return '';
  P.setProperty('RETIRED_SEASON', String(C.SEASON));
  const lad = ladder_(pt), next = lad[0] || null;
  endReign_('🏛️ Retired: Season ' + C.SEASON + ' champion');
  ace.Status = 'Retired'; ace.Rank = '';
  if (next) { removeFrom_(lad, next); next.Rank = 0; }
  setLadder_(lad); savePlayers_(pt);
  if (next) { startReign_(next, false, C); savePlayers_(pt); }
  const back = Number(C.SEASON) + yrs + 1, R = rafters_();
  R.push({ season: Number(C.SEASON), back: back, email: ace.Email, discord: norm_(ace.Discord), owner: norm_(ace.OwnerID), club: norm_(ace.Club), clubId: norm_(ace.ClubID), retired: now_().toISOString() });
  P.setProperty('RAFTERS', JSON.stringify(R));
  try { refreshFormChoices(); } catch (e) { }
  log_('system', 'Retired', ace.Club + ' (' + ace.ClubID + ') · Season ' + C.SEASON + ' champion, back Season ' + back);
  return '🏛️ **TO THE RAFTERS!** ' + who_(ace) + ' finishes Season ' + C.SEASON + ' on top, so **' + esc_(ace.Club) + '** is retired for ' + yrs + ' seasons (back for Season ' + back + '). ' +
    'It\'ll be back for the 👑 **Champions Ladder**.\n' + esc_(ace.Discord) + ', the Hill isn\'t done with you: step back on with another club any time (`/join`).' +
    (next ? '\n♠️ ' + who_(next) + ' was #1, so they inherit the mound as **the new Ace**.' : '');
}

// New season: bump SEASON, clear the season flags, set SEASON_END. The ladder and Ace carry over.
function adminStartNextSeason() {
  withUi_(function () {
    const C = cfg_();
    const n = Math.floor(Number(C.SEASON)) + 1;
    setCfg_('SEASON', n);
    setCfg_('STATE_SEASON_BUZZER', '');
    setCfg_('STATE_SEASON_CLOSED', '');
    setCfg_('STATE_SEASON_OPENED', '');
    setCfg_('SEASON_START', '');
    setCfg_('SEASON_END', '');
    const pt = players_(); trackClimb_(pt.rows);
    const reign = currentReign_(readTable_(SHEETS.REIGNS));
    if (reign) {   // the sitting Ace starts a fresh reign in the new season so the Cup starts at zero
      const ace = ace_(pt);
      endReign_('Season ' + C.SEASON + ' ended');
      if (ace) startReign_(ace, false, cfg_());
    }
    post_('🌱 **Season ' + n + ' of Hold the Hill is open.** The ladder carries over. Charge the hill.');
    return 'Season ' + n + ' started. Set SEASON_START and SEASON_END in Config.';
  });
}

function removeFrom_(arr, p) { const i = arr.indexOf(p); if (i >= 0) arr.splice(i, 1); }
function insertAt_(arr, p, rank) {
  removeFrom_(arr, p);
  const i = Math.max(0, Math.min(arr.length, rank - 1));
  arr.splice(i, 0, p);
}
// 📉 v3.82 (Slip, Dec 13): a lost ladder charge costs as many spots as the challenger reached up (at least 1).
// The Farm (an open ladder, no reach limit) drops 1. Returns how many spots they actually fell (0 = already last).
function lossDrop_(lad, ch, defRank, C) {
  const cur = lad.indexOf(ch) + 1; if (cur < 1) return 0;
  const set = lc_(String(C.LADDER_LOSS_DROP == null ? 'reach' : C.LADDER_LOSS_DROP).trim());
  let n = isFarm_() ? 1 : set === 'reach' || set === '' ? Math.max(1, cur - Number(defRank)) : Math.max(1, Math.round(Number(set)) || 1);
  const to = Math.min(lad.length, cur + n);
  if (to === cur) return 0;
  insertAt_(lad, ch, to);
  return to - cur;
}
function dropOne_(arr, p) {
  const i = arr.indexOf(p);
  if (i >= 0 && i < arr.length - 1) { arr[i] = arr[i + 1]; arr[i + 1] = p; }
}
// 🩹 Recovery after a failed charge at the Ace: no charging anyone until it's over. Kept in script properties.
function rests_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty(isFarm_() ? 'FARM_REST' : 'HILL_REST') || '{}'); } catch (e) { return {}; } }
function restUntil_(email) { if (farmOpen_() || wild_()) return null;   // 🤠 v4.24: no recovery in Wild West hours
    // 🌱 no recovery on the Farm (old rests from before 3.23 don't count either)
  const r = rests_()[lc_(email)]; return r && new Date(r) > now_() ? new Date(r) : null; }
function setRest_(email, hours) {
  const r = rests_(), now = now_();
  Object.keys(r).forEach(function (k) { if (new Date(r[k]) <= now) delete r[k]; });
  if (hours > 0) r[lc_(email)] = hoursFrom_(now, hours).toISOString(); else delete r[lc_(email)];
  PropertiesService.getScriptProperties().setProperty(isFarm_() ? 'FARM_REST' : 'HILL_REST', JSON.stringify(r));
  return hours > 0 ? new Date(r[lc_(email)]) : null;
}
// A charge at the Ace that failed: down to ACE_LOSS_RANK (or one spot if already lower), then recovery.
function aceLoss_(lad, ch, c, C, extra) {
  if (/🔁/.test(String(c.Notes || ''))) {   // 🔁 Mulligan: no slide, no recovery, and no rematch wait with the Ace
    const P = PropertiesService.getScriptProperties(); let m = {}; try { m = JSON.parse(P.getProperty('MULLIGAN_FREE' + (isFarm_() ? '_FARM' : '')) || '{}'); } catch (e) { }
    m[lc_(ch.Email)] = Date.now() + 72 * 3600e3; P.setProperty('MULLIGAN_FREE' + (isFarm_() ? '_FARM' : ''), JSON.stringify(m));
    extra.push('🔁 **Mulligan!** ' + esc_(ch.Discord) + ' keeps their spot, needs no recovery, and can charge the Ace again as soon as the mound lets them.');
    return;
  }
  if (farmOpen_()) { extra.push('🌱 ' + esc_(ch.Discord) + ' keeps their spot on the Farm. Charge again whenever you like.'); return; }   // the Farm has no slide and no recovery
  const dn = /🎲/.test(String(c.Notes || '')) ? 1 : 0;   // 🎲 v4.48 Double or Nothing: one spot further
  const cur = lad.indexOf(ch) + 1, to = Math.max((Number(C.ACE_LOSS_RANK) || 5) + dn, cur + 1);
  if (dn) extra.push('🎲 **Nothing.** Double or Nothing sends ' + esc_(ch.Discord) + ' one spot further.');
  if (cur > 0) insertAt_(lad, ch, to);
  const kn = /🥊/.test(String(c.Notes || '')) && !/🧽/.test(String(c.Notes || ''));
  const hrs = Number(kn ? C.ACE_LOSS_REST_KNUCKLES_HOURS : C.ACE_LOSS_REST_HOURS) || 0;
  const until = setRest_(ch.Email, hrs);
  extra.push('🩹 ' + esc_(ch.Discord) + ' limps off the mound' + (cur > 0 ? ' to **#' + Math.min(to, lad.length) + '**' : '') +
    (until ? ' and is recovering' + (kn ? ' from the 🥊 Brass Knuckles' : '') + ': no charges until ' + ts_(until) + '.' : '.'));
}

// Owner-level actions (shop, bets, votes, wagers) use the shared wallet, so an owner on either ladder counts.
// Farm rows are keyed email#clubId: they come back with the plain account email.
function ownerRows_() {
  const main = players_().rows.filter(function (p) { return p.Status === 'Active' || p.Status === 'Retired'; });
  let farm = [];
  if (farmReady_()) try { farm = withLad_('farm', function () { return players_().rows.filter(function (p) { return p.Status === 'Active'; }); })
    .map(function (p) { const c = Object.assign({}, p, { Email: acct_(p.Email), _lad: 'farm' }); delete c._row; return c; }); } catch (e) { }
  return { rows: main.concat(farm) };
}
function ownerMe_(email) {
  const me = ownerRows_().rows.find(function (p) { return lc_(acct_(p.Email)) === lc_(acct_(email)); });
  if (me) return me;
  return activeMe_(players_(), email);   // same messages as before (not registered / not active)
}
function activeMe_(pt, email) {
  const me = findBy_(pt, email);
  if (!me) fail_('This Google account is not registered yet. Pick "' + ACTIONS.REGISTER + '" first.');
  if (me.Status !== 'Active') fail_('Your account is ' + me.Status + '. Contact the commish.');
  return me;
}

function openFor_(ct, email) {
  return ct.rows.find(function (c) {
    return OPEN.indexOf(c.Status) >= 0 && (lc_(c.Challenger) === lc_(email) || lc_(c.Defender) === lc_(email));
  });
}

// 💰 A revenge reign is a take-back: it counts the points of the reign it came back from (and so on down the chain).
function reignChainPts_(rt, reign) {
  let pts = num_(reign.ReignPts), r = reign, i = rt.rows.indexOf(reign);
  while (r && r.Revenge === 'Yes' && i > 0) {
    let j = i - 1; while (j >= 0 && lc_(rt.rows[j].Email) !== lc_(r.Email)) j--;
    if (j < 0) break;
    r = rt.rows[j]; i = j; pts += num_(r.ReignPts);
  }
  return pts;
}

// 🎁 One-time (v3.64): the commish gives rgbartley a free 🧽 Margin Eraser for cashing the one-run-game prop.
function eraserGiftOnce_() {
  const pr = PropertiesService.getScriptProperties();
  if (isFarm_() || pr.getProperty('ERASER_GIFT_V364')) return;
  const C = cfg_(), p = players_().rows.find(function (x) { return lc_(x.Discord) === 'rgbartley'; });
  pr.setProperty('ERASER_GIFT_V364', now_().toISOString());
  if (!p) { log_('system', 'Eraser gift', 'rgbartley not found'); return; }
  appendObj_(SHEETS.ITEMS, { Date: now_(), Season: C.SEASON, Email: acct_(p.Email), Player: p.Discord, Item: 'eraser', Action: 'Bought', Price: 0, ChallengeID: '', Notes: '🎁 Commish gift: cashed the 🤏 one-run Hill game prop' });
  post_('🎁 **Special payment from the commish:** ' + tag_(p) + ' called it: 🎲 a 🤏 **one-run Hill game** happened, and the YES bet cashed. For the good bet, a free **🧽 Margin Eraser** goes in the bag (win your next charge by any amount).');
}

// 💰 One-time (v3.63): pay the rest of a Bounty Hunter that topped a revenge reign before the chain counted.
function bountyFixOnce_() {
  const pr = PropertiesService.getScriptProperties();
  if (!isFarm_() && newItemsOn_(cfg_()) && itemsOn_(cfg_()) && !pr.getProperty('NEW_ITEMS_V448')) { pr.setProperty('NEW_ITEMS_V448', '1');   // 🛒 v4.48: Season 2 items go on sale
    try { ensureNewItemsForm_(FormApp.openById(cfg_().FORM_ID)); refreshFormChoices(); } catch (e) { log_('system', 'ERROR (new items form)', String(e && e.stack || e)); }
    try { const C = cfg_(), P = itemPrices_(C);
      post_('# 🛒 NEW IN THE SHOP\nSix new items for Season 2:\n' + NEW_ITEMS_.map(function (k) { return itemLabel_(k) + ' · **' + cb_(P[k]) + '**: ' + ITEMS[k].what + '.'; }).join('\n') +
        '\n-# 🎲 🎯 🩹 go on your charge (Master Form or /charge). 🛡️ 🪤 🚶 are used from your bag: 🎒 on the Master Form, or /use in Discord. The Ace pays ' + aceX_(C) + '×.', 'shop'); } catch (e) { log_('system', 'ERROR (new items post)', String(e && e.stack || e)); }
  }
  if (!isFarm_() && !pr.getProperty('NAME_FORM_V447')) { pr.setProperty('NAME_FORM_V447', '1');   // 🏷️ v4.47: the Master Form's name-change page
    try { ensureNameForm_(FormApp.openById(cfg_().FORM_ID)); log_('system', 'Form', '🏷️ Change my Hill name added'); } catch (e) { log_('system', 'ERROR (name form)', String(e && e.stack || e)); }
  }
  if (!pr.getProperty('FARM_NAMES_V446')) { pr.setProperty('FARM_NAMES_V446', '1');   // 🏷️ v4.46: Farm clubs joined by /join carry the owner's Hill name, not their Discord username (Slip, Dec 21: "I'm showing up as Teton bush")
    try { const nm = {};
      withLad_('', function () { players_().rows.forEach(function (p) { const d = norm_(p.DiscordID).replace(/\D/g, ''); if (d && norm_(p.Discord) && (p.Status === 'Active' || !nm[d])) nm[d] = norm_(p.Discord); }); });
      withLad_('farm', function () { const pt = players_(); let n = 0;
        pt.rows.forEach(function (p) { const d = norm_(p.DiscordID).replace(/\D/g, ''); if (d && nm[d] && norm_(p.Discord) !== nm[d]) { log_('system', 'Farm name fix', norm_(p.Discord) + ' → ' + nm[d] + ' (' + norm_(p.ClubID) + ')'); p.Discord = nm[d]; writeRow_(pt, p); n++; } });
        if (n) refreshFormChoices(); });
    } catch (e) { log_('system', 'ERROR (Farm name fix)', String(e && e.stack || e)); }
  }
  if (!pr.getProperty('FARM_KIT_V444')) { pr.setProperty('FARM_KIT_V444', '1');   // 🎁 v4.44: the Farm clubs already on the ladder get the starter set too
    try { const who = [];
      withLad_('farm', function () { const C = cfg_(); players_().rows.filter(function (p) { return p.Status === 'Active' && norm_(p.ClubID); }).forEach(function (p) { if (farmKit_(p, C)) who.push(who_(p)); }); });
      if (who.length) withLad_('farm', function () { post_('🎁 **Farm starter sets are here!** Every club on the 🌱 Farm Hill gets **one of every item** to use on the Farm: ' + who.join(', ') + '.\n-# New Farm clubs get a set when they join. Buy more in the shop as 🌱 Farm items at a third of the price.', 'shop'); });
    } catch (e) { log_('system', 'ERROR (Farm starter sets)', String(e && e.stack || e)); }
  }
  if (!pr.getProperty('TALK_LATE_V442')) { pr.setProperty('TALK_LATE_V442', '1');   // 🎭 v4.42: the two games that missed their #trash-talk post (Slip, Dec 21)
    try { const at = Date.now();
      pr.setProperty('TALK_LATE', JSON.stringify([
        { lad: '', c: { ID: 'late-25152', Type: 'Ladder', GameID: '25152' }, w: { Discord: 'slipnsliders', Club: 'Terrapin Station -XsT-', ClubID: '8897' }, l: { Discord: 'rgbartley', Club: 'The Usual Suspects TUS', ClubID: '189514' }, cr: 38, dr: 36, o: 'Won by 2, needed 3+: no change', at: at },
        { lad: 'farm', c: { ID: 'late-25148', Type: 'Title', GameID: '25148' }, w: { Discord: 'Rgbartley', Club: 'The Daddylonians', ClubID: '1125' }, l: { Discord: 'Crez', Club: 'The Satanist -iCy-', ClubID: '1409' }, cr: 2, dr: 1, o: 'Takes the hill', at: at }])); } catch (e) { }
  }
  if (!pr.getProperty('FARM_TALK_HELLO_V441')) { const ok441 = farmTalk_(); if (ok441) { pr.setProperty('FARM_TALK_HELLO_V441', '1');   // 🗑 v4.41: first post in #farm-trash (Slip OK'd the test post)
    try { withLad_('farm', function () { post_('🗑️ **FARM TRASH TALK IS OPEN** 🌱\nThe Farm Hill gets its own mouthy corner. Big-drama Farm games, Farm title fights, every 🐕 **new Farm Dog** and a nightly 🌙 **Farm wrap** land right here.\nBring your young clubs and your best smack. 🥊', 'talk'); }); } catch (e) { log_('system', 'ERROR (farm trash hello)', String(e && e.message || e)); } } }
  if (!pr.getProperty('FARM_TALK_V440')) { pr.setProperty('FARM_TALK_V440', '1');   // 🗑 v4.40: an empty Config row for the #farm-trash webhook, for Slip to paste into
    try { withLad_('', function () { if (!readTable_(SHEETS.CONFIG).rows.some(function (r) { return r.Key === 'FARM_TALK_WEBHOOK_URL'; })) setCfg_('FARM_TALK_WEBHOOK_URL', ''); }); } catch (e) { }
  }
  if (!pr.getProperty('CREZ_SWAP_V439')) { pr.setProperty('CREZ_SWAP_V439', '1');   // 🔁 v4.39 (Slip, Dec 21): Crez meant to swap Kingdom Keys 1064 in for Band of Bands 1121 on Hold the Hill, but /join put 1064 on the Farm
    try {
      const fOk = withLad_('farm', function () {
        const pt = players_(), r = pt.rows.find(function (p) { return norm_(p.ClubID) === '1064' && p.Status === 'Active'; });
        if (!r) return true; if (ace_(pt) === r || openFor_(challenges_(), r.Email)) return false;
        r.Status = 'Stepped off'; r.Rank = ''; setLadder_(ladder_(pt)); savePlayers_(pt);
        post_('↩️ ' + who_(r) + ' steps off the Farm: it was meant to swap onto Hold the Hill.'); return true;
      });
      if (fOk) withLad_('', function () {
        const C = cfg_(), pt = players_(), mine = pt.rows.filter(function (p) { return p.Status === 'Active' && norm_(p.ClubID) === '1121'; });
        if (mine.length === 1) swapClub_(C, pt, mine, { email: mine[0].Email }, '', '', 'Kingdom Keys -iCy-', '1064', {});
      });
      else log_('system', 'Crez swap', 'skipped: 1064 is the Farm Dog or in an open Farm charge');
    } catch (e) { log_('system', 'ERROR (Crez swap)', String(e && e.stack || e)); }
  }
  if (!pr.getProperty('FARM_BELLS_V438')) { pr.setProperty('FARM_BELLS_V438', '1');   // 🔔 v4.38 (Slip, Dec 21: "More bells"): the Farm rings about once a day
    try { withLad_('', function () { setCfg_('FARM_BELL_PER_WEEK', 7); }); withLad_('farm', function () { if (!bellState_(cfg_()).open) { setCfg_('STATE_BELL_NEXT', ''); setCfg_('STATE_BELL_WARNED', ''); } }); } catch (e) { log_('system', 'ERROR (Farm Bells)', String(e && e.stack || e)); }
  }
  if (!pr.getProperty('FARM_RULES_V436')) { pr.setProperty('FARM_RULES_V436', '1');   // 🌱 v4.36 (Slip, Dec 21, card: "Turn it on now"): Farm Hill rules from the Holiday Ladder on
    try { withLad_('', function () { setCfg_('FARM_RULES_FROM', 1.5); setCfg_('FARM_RULES', 'on'); }); } catch (e) { log_('system', 'ERROR (Farm rules on)', String(e && e.stack || e)); }
    try { pr.deleteProperty('FARM_REST'); withLad_('', function () { refreshFormChoices(); }); } catch (e) { }
  }
  if (!pr.getProperty('FARM777_V434')) { pr.setProperty('FARM777_V434', '1');   // 🌱 Dec 21 (Slip): "Push new farm hill star limit for holiday ladder"
    try { withLad_('', function () { setCfg_('FARM_MAX_STARS', 7.77); });
      const due = farmDueMap_(), sf = snapFine_() || {}, kept = {};
      Object.keys(due).forEach(function (id) { if (sf[id] == null || sf[id] > 7.77) kept[id] = due[id]; });
      pr.setProperty('FARM_DUE', JSON.stringify(kept));
      log_('system', '🌱 Farm line 7.77★', 'FARM_MAX_STARS 7.77; due for call-up: ' + (Object.keys(kept).join(', ') || 'none') + ' (dropped ' + (Object.keys(due).length - Object.keys(kept).length) + ')');
    } catch (e) { log_('system', 'ERROR (Farm 7.77)', String(e && e.message || e)); } }
  if (!pr.getProperty('TALK_SCALE_V430') && talkOn_()) { pr.setProperty('TALK_SCALE_V430', '1');   // 📣 the Drama scale, once, for Slip to pin in #trash-talk
    post_('🎭 **THE DRAMA SCALE** (pin me)\nEvery Hill game gets a Drama score from its line score: comebacks, lead changes, late go-aheads, walk-offs, extras.\n😴 0–4 Snoozer\n⚾ 5–9 Ballgame\n🔥 10–14 High Drama\n🎞 15–19 Classic\n💀 20+ Instant Legend\n🟥 = 4 points. High Drama and up land here, plus every title shot and a nightly wrap.', 'talk'); }
  if (!pr.getProperty('WILD_V425')) { pr.setProperty('WILD_V425', '1');   // 🤠 Dec 20 (Slip): "Anyone can charge anyone! Bring your best ball"
    try { withLad_('', function () { if (wild_()) { const e = new Date(Number(pr.getProperty('WILD_UNTIL')));
      post_('🤠 **NO REACH LIMIT. ANYONE CAN CHARGE ANYONE.**\nUntil the final buzzer ' + ts_(e) + ' (' + rel_(e) + ') you can charge any club on the ladder, however far up. 🔔 The Final Bell has the Ace open to everyone too.\n📉 Lose a ladder charge and you still drop as many spots as you reached, so pick your fights.\n**Bring your best ball.**');
      log_('system', '🤠 Wild West: no reach limit', 'until ' + e.toISOString()); } }); } catch (e) { log_('system', 'ERROR (wild west reach)', String(e && e.message || e)); } }
  if (!pr.getProperty('WILD_V424')) { pr.setProperty('WILD_V424', '1');   // 🤠 Dec 20 (Slip): "No recoveries or anything for these final hours … Come and get it."
    try { withLad_('', function () { const C = cfg_(), e = seasonEnd_(C); if (String(C.SEASON) === '1' && e && now_() < e) {
      pr.setProperty('WILD_UNTIL', String(e.getTime())); pr.setProperty('HILL_REST', '{}');
      post_('🤠 **WILD WEST HOURS ON THE HILL.**\nSeason 1 goes out the way it lived. From now until the final buzzer ' + ts_(e) + ' (' + rel_(e) + '):\n🩹 **No recovery.** Lose a title shot? Charge again right away.\n🔁 **No rematch wait.** Run it back with anyone.\n🔔 The Final Bell is still open to everyone.\n**The mound is right there. Come and get it.**');
      log_('system', '🤠 Wild West hours', 'until ' + e.toISOString()); } }); } catch (e) { log_('system', 'ERROR (wild west)', String(e && e.message || e)); } }
  if (!pr.getProperty('HOLI_START_V423')) { pr.setProperty('HOLI_START_V423', '1');   // 🎄 Dec 20 (Slip): "tomorrow 7am when the Holiday Ladder starts"
    try { withLad_('', function () { const C = cfg_(); if (String(C.SEASON) === '1') { setCfg_('NEXT_SEASON_START', '2026-12-21 07:00'); log_('system', 'Holiday Ladder start', '2026-12-21 07:00 MT'); } }); } catch (e) { } }
  if (!pr.getProperty('FINAL_OPEN_V422')) { pr.setProperty('FINAL_OPEN_V422', '1');   // 🔔 Dec 20 (Slip): "Push a final bell ring that opens the mound until the final whistle blows"
    try { withLad_('', function () { const C = cfg_(); if (String(C.SEASON) === '1' && !seasonOver_(C)) pr.setProperty('FINAL_OPEN_1', '1'); }); } catch (e) { } }
  if (!pr.getProperty('KEEP_DEF_V421')) { pr.setProperty('KEEP_DEF_V421', '1');   // ♠️ Dec 20 (Slip): "When iso just lost the game but kept the hill he didn't get one. Rectify that"
    try { keepDefenseFix_(); } catch (e) { log_('system', 'ERROR (missed defenses)', String(e && e.stack || e)); } }
  if (!pr.getProperty('CROWN_BACK_V420')) { pr.setProperty('CROWN_BACK_V420', '1');   // 👑 Dec 19 (Slip): "take mine away that I just got"
    try { crownTakeBack_(); } catch (e) { log_('system', 'ERROR (crown bonus take-back)', String(e && e.stack || e)); } }
  if (!pr.getProperty('CLAW_V414')) { pr.setProperty('CLAW_V414', '1');   // 🎫 Dec 15 (Slip): "refund him and take away the distributed Club Bucks"
    try { withLad_('', function () {
      const C = cfg_(), rows = readTable_(SHEETS.LEDGER).rows, out = [];
      rows.filter(function (x) { return /^Share of .*Extra Hill Club/.test(norm_(x.Reason)) && Number(x.Amount) > 0; }).forEach(function (x) {
        appendObj_(SHEETS.LEDGER, { Date: now_(), Season: C.SEASON, Email: x.Email, Player: x.Player, Amount: -Number(x.Amount), Reason: 'Taken back: ' + norm_(x.Reason) + ' (the buy was refunded)' });
        out.push(norm_(x.Player) + ' −' + x.Amount);
      });
      log_('system', '🎫 Slot share taken back', out.join(', ') || 'none found');
    }); } catch (e) { log_('system', 'ERROR (slot take-back)', String(e && e.message || e)); } }
  if (!pr.getProperty('S2END_V413')) { pr.setProperty('S2END_V413', '1');   // ⛰️ Dec 15 (Slip): "Feb 7 before SUper Bowl week is good for now"
    try { withLad_('', function () { const C = cfg_(), S = String(C.SEASON), at = '2027-02-07 23:59';
      if (S === '2') setCfg_('SEASON_END', at); else if (S === '1.5') setCfg_('NEXT_SEASON_END', at); else if (S === '1') setCfg_('THEN_SEASON_END', at);
      log_('system', 'Season 2 end', at + ' MT'); }); } catch (e) { log_('system', 'ERROR (Season 2 end)', String(e && e.message || e)); } }
  if (!pr.getProperty('HOLI_V412')) { pr.setProperty('HOLI_V412', '1');   // 🎄 Dec 15 (Slip): Holiday Ladder sub-season, Season 2 after it in holiday order, no Rafters
    try { withLad_('', function () {
      setCfg_('RETIRE_SEASONS', 0);
      const C = cfg_();
      if (String(C.SEASON) === '1' && !C.STATE_SEASON_CLOSED) {
        setCfg_('NEXT_SEASON_NAME', '🎄 Holiday Ladder'); setCfg_('NEXT_SEASON_END', '2026-12-31 22:00'); setCfg_('NEXT_SEASON_FRESH', 'yes'); setCfg_('NEXT_SEASON_SPECIAL', 'yes');
        setCfg_('THEN_SEASON_NAME', 'Season 2'); setCfg_('THEN_SEASON_END', ''); setCfg_('THEN_SEASON_FRESH', 'no');
      }
      log_('system', '🎄 Holiday Ladder set', 'Season 1 → 🎄 Holiday Ladder (to midnight ET Dec 31, twists, holiday items) → Season 2 in holiday order; Rafters off');
    }); } catch (e) { log_('system', 'ERROR (holiday setup)', String(e && e.message || e)); } }
  if (!pr.getProperty('SLOT_OFF_V411')) { pr.setProperty('SLOT_OFF_V411', '1');   // 🎫🔓 Dec 15 (Slip): "Turn extra hill clubs off and unlock Jwizz."
    try {
      withLad_('', function () {
        const C0 = cfg_(); setCfg_('SLOT_PRICES', 'off');
        const left = norm_(C0.CHARGE_LOCKS).split(/\s*,\s*/).filter(function (x) { return x && !/189660|jwizz/i.test(x); }).join(', ');
        setCfg_('CHARGE_LOCKS', left);
        const C = cfg_(), inv = inventory_(C), pt = players_(), season = String(C.SEASON);
        const bought = readTable_(SHEETS.ITEMS).rows.filter(function (x) { return norm_(x.Item) === 'slot' && x.Action === 'Bought' && String(x.Season) === season; });
        Object.keys(inv).forEach(function (e) {   // an unused slot already bought: take it back and pay its price back
          const n = holds_(inv, e, 'slot'); if (n < 1) return;
          const p = findBy_(pt, e); if (!p) return;
          const mine = bought.filter(function (x) { return lc_(x.Email) === e; }).slice(-n);
          mine.forEach(function (x) { const amt = Number(x.Price) || 0;
            itemRow_(C, p, 'slot', 'Used', '', '', 'Taken back: Extra Hill Clubs turned off');
            if (amt > 0) ledger_(C, p, amt, 'Refund 🎫 Extra Hill Club (turned off by the commish)'); });
        });
      });
      pr.setProperty('SLOT_ANN_V410', '1');   // never announce a shop item that's off
      log_('system', '🎫 Extra Hill Clubs off', 'SLOT_PRICES = off; 🔓 Jwizz (189660) charge lock lifted (commish, Dec 15)');
      ensureItemsForm_();
    } catch (e) { log_('system', 'ERROR (slots off)', String(e && e.message || e)); } }
  if (!pr.getProperty('SLOT_ANN_V410')) { pr.setProperty('SLOT_ANN_V410', '1');   // 📣 Dec 15 (Slip): "Can we push an announcement in the hill feed?"
    try { post_('# 🎫 NEW IN THE HILL SHOP: EXTRA HILL CLUBS ⛰️\n' +
      'Want more than one club on Hold the Hill? Now you can buy the room.\n\n' +
      '💰 **2nd club: 2,000 Club Bucks**\n💰 **3rd club: 3,000 Club Bucks** (3 clubs is the max)\n⏳ Good for **one season**: when a new season opens, extra clubs step off the Hill (buy again to come back)\n\n' +
      '**How it works**\n1️⃣ Buy a 🎫 Extra Hill Club in the 🛒 Hill Shop: https://smallball.club/hill/shop/ (or the Master Form shop, or /shop)\n2️⃣ Register the club on the Master Form (same Google account) or with /join\n3️⃣ It starts at the **bottom of the ladder** like any new club\n\n' +
      '⚠️ **The fine print**\n🤝 Every Club Buck you pay is **split evenly across everyone else on the Hill**\n💸 **75% tax:** 75% of what an extra club earns (game pay, Hill bounties) is shared across the rest of the ladder\n🏠 **Your main club pays too:** 25% of what it earns with 1 extra club, 50% with 2\n🏋️ **Extra clubs are HEAVY:** they can only charge **one spot up** at a time (no Ladder Jumps), and can only charge **the Ace from #1** (no open mound, no Bell, no Golden Knuckles)\n🚫 Your clubs **can\'t charge each other**\n🌱 Clubs 7.77★ and under still go on the **Farm Hill for free**, no slot needed\n🏡 Homegrown Farm call-ups are never taxed or heavy\n\n' +
      'Want a second shot at the mound? It\'ll cost you. 😈\n📊 Rules + leaderboard: https://smallball.club/hill/'); } catch (e) { log_('system', 'ERROR (slot announcement)', String(e && e.message || e)); } }
  if (!pr.getProperty('LOCK_V406')) { pr.setProperty('LOCK_V406', '1');   // 🔒 Dec 15 (Slip): "lets put a temporary charge lock on Jwizz"
    try { const cur = norm_(withLad_('', cfg_).CHARGE_LOCKS); if (!/189660/.test(cur)) withLad_('', function () { setCfg_('CHARGE_LOCKS', cur ? cur + ', 189660' : '189660'); }); log_('system', '🔒 Charge lock', 'Jwizz · Immortal Hostillians 189660 (commish ruling, Dec 15)'); } catch (e) { log_('system', 'ERROR (charge lock)', String(e && e.message || e)); } }
  if (!pr.getProperty('SLOT_V403')) { pr.setProperty('SLOT_V403', '1');   // 🎫 Dec 15: the Master Form's shop lists the Extra Hill Club; the Register page explains it
    try { const C0 = cfg_(); if (C0.FORM_ID) { const fm = FormApp.openById(C0.FORM_ID); if (itemsOn_(C0)) ensureItemsForm_(fm);
      const pg = fm.getItems(FormApp.ItemType.PAGE_BREAK).find(function (p) { return p.getTitle() === ACTIONS.REGISTER; }); if (pg) pg.asPageBreakItem().setHelpText(REG_HELP_); } } catch (e) { log_('system', 'ERROR (slot form)', String(e && e.message || e)); } }
  if (!pr.getProperty('FJOIN_V376')) { pr.setProperty('FJOIN_V376', '1'); try { const fj = farmJoinMap_(), fm = farmStarsMap_(); Object.keys(fm).forEach(function (k) { if (fj[k] == null) fj[k] = fm[k]; }); pr.setProperty('FARM_JOIN', JSON.stringify(fj)); } catch (e) { } }
  if (!pr.getProperty('HOLIDAY_V375')) { pr.setProperty('HOLIDAY_V375', '1');   // 🎄 Dec 4: the Holiday Ladder follows Season 1 (fresh climb, wallets kept, ends Dec 31 11:59 PM MT)
    try { if (String(cfg_().SEASON) === '1') { setCfg_('NEXT_SEASON_NAME', '🎄 Holiday Ladder'); setCfg_('NEXT_SEASON_END', '2026-12-31 23:59'); setCfg_('NEXT_SEASON_FRESH', 'yes'); } } catch (e) { } }
  if (!pr.getProperty('S1END_V374')) { pr.setProperty('S1END_V374', '1');   // 🎄 Dec 4: Season 1 ends Sun Dec 20, 11:59 PM Mountain (the Holiday Ladder follows)
    try { if (String(cfg_().SEASON) === '1') { setCfg_('SEASON_END', '2026-12-20 23:59'); log_('system', 'Season end', 'Season 1 ends 2026-12-20 23:59 MT'); } } catch (e) { } }
  if (!pr.getProperty('REV12_V372')) { pr.setProperty('REV12_V372', '1');   // 🔥 Dec 3: the Ace's Revenge must be declared within 12 hours of losing the hill
    ['', 'farm'].forEach(function (lad) { if (lad && !farmReady_()) return; try { withLad_(lad, function () {
      setCfg_('REVENGE_DECLARE_HOURS', 12); const X = cfg_();
      if (X.STATE_REVENGE_EX_ACE && X.STATE_REVENGE_DEADLINE) {
        const rt = readTable_(SHEETS.REIGNS), last = rt.rows.filter(function (r) { return r.End; }).pop(), cap = last ? new Date(new Date(last.End).getTime() + 12 * 3600e3) : null;
        if (cap && new Date(X.STATE_REVENGE_DEADLINE) > cap) { setCfg_('STATE_REVENGE_DEADLINE', cap.toISOString()); log_('system', "🔥 Ace's Revenge window", 'now ends ' + cap.toISOString() + ' (12 hours)'); }
      } }); } catch (e) { } });
  }
  if (!pr.getProperty('NOQUIET_V371')) { pr.setProperty('NOQUIET_V371', '1'); try { setCfg_('MOUND_QUIET', ''); } catch (e) { } }   // 🌙 Dec 1: the open-mound clock runs overnight
  if (isFarm_() || pr.getProperty('BOUNTY_FIX_V363')) return;
  const C = cfg_(), rt = readTable_(SHEETS.REIGNS), lt = readTable_(SHEETS.LEDGER), pt = players_();
  const paid = lt.rows.filter(function (x) { return /^💰 Bounty Hunter \(/.test(String(x.Reason || '')); }).pop();
  pr.setProperty('BOUNTY_FIX_V363', now_().toISOString());
  if (!paid) return;
  const p = pt.rows.find(function (x) { return lc_(acct_(x.Email)) === lc_(paid.Email); }); if (!p) return;
  const reign = rt.rows.slice().reverse().find(function (r) { return r.End && lc_(r.EndedBy) === lc_(p.Discord); });
  if (!reign || reign.Revenge !== 'Yes') return;
  const full = Math.max(25, Math.round(reignChainPts_(rt, reign) * 0.25)), owed = full - num_(paid.Amount);
  if (owed <= 0) return;
  ledger_(C, p, owed, '💰 Bounty Hunter top-up: the revenge reign counts the reign it came back from');
  post_('💰 **Bounty Hunter fix:** ' + tag_(p) + ' toppled a revenge reign, and a take-back now counts the reign it came back from (' + esc_(reign.Discord) + ': ' + reignChainPts_(rt, reign) + ' pts). The bounty is **' + cb_(full) + '**, so **+' + cb_(owed) + '** more goes in the pocket.');
}

function currentReign_(rt) {
  return rt.rows.slice().reverse().find(function (r) { return !r.End; });
}

// 👑 v4.15 (Slip, Dec 19: "reign points for regaining the crown quickly and also for number of different reigns. More than
// just long reigns build up those points"): a club that takes the hill (title win, Bell, Ace's Revenge, Assassins playoff)
// starts its new reign with bonus points: REGAIN_BONUS for taking it back soon after losing it this season, REIGN_BONUS
// for each earlier reign this season. They count like defense points (Bench Clearer Cup, career, Revenge, Bounty Hunter).
function crownBonus_(rt, p, C) {
  const season = String(C.SEASON), me = lc_(acct_(p.Email));
  const mine = rt.rows.filter(function (r) { return String(r.Season) === season && lc_(acct_(r.Email)) === me; });
  const out = { regain: 0, count: 0, n: mine.length + 1, hours: null };
  if (Number(C.SEASON) < Number(C.CROWN_BONUS_FROM || 0)) return out;   // 👑 v4.20: saved for the Holiday Ladder and Season 2
  const rb = kv_(C.REIGN_BONUS, { step: 0, max: 0 });
  if (mine.length && rb.step > 0) out.count = Math.min(rb.max > 0 ? rb.max : Infinity, rb.step * mine.length);
  const lost = mine.filter(function (r) { return r.End && !/^Commish$|ended$|Retired/.test(norm_(r.EndedBy)); }).pop();
  if (lost) {
    const h = (now_().getTime() - new Date(lost.End).getTime()) / 3600e3;
    out.hours = h;
    const wins = norm_(C.REGAIN_BONUS).split(/[\s,]+/).map(function (x) { const m = /^(\d+(?:\.\d+)?):(\d+)$/.exec(x); return m ? [Number(m[1]), Number(m[2])] : null; })
      .filter(Boolean).sort(function (a, b) { return a[0] - b[0]; });
    const w = wins.find(function (x) { return h <= x[0]; });
    if (w) out.regain = w[1];
  }
  return out;
}
function crownBonusText_(p, b) {
  if (!b || !(b.regain + b.count)) return '';
  const hrs = b.hours == null ? '' : b.hours < 1 ? Math.max(1, Math.round(b.hours * 60)) + ' min' : b.hours < 48 ? Math.round(b.hours) + ' h' : Math.round(b.hours / 24) + ' days';
  const bits = [];
  if (b.regain) bits.push('⚡ quick regain (back on top ' + hrs + ' after losing it) **+' + b.regain + '**');
  if (b.count) bits.push('🔁 reign #' + b.n + ' this season **+' + b.count + '**');
  return '👑 ' + esc_(p.Discord) + ' starts the new reign with **' + (b.regain + b.count) + ' reign pts**: ' + bits.join(' · ') + '.';
}

// ♠️ v4.21: one time, each current reign gets the defenses it missed: title/revenge games since the reign started where the
// Ace kept the hill without a defense (a too-small win through Brass Knuckles or the Bell, a revenge that fell short, a tie).
function keepDefenseFix_() {
  const out = [];
  LADS_.forEach(function (l) { if (l === 'farm' && !farmReady_()) return; withLad_(l, function () {
    const C = cfg_(), rt = readTable_(SHEETS.REIGNS), reign = currentReign_(rt); if (!reign) return;
    const pt = players_(), ace = ace_(pt); if (!ace || lc_(ace.Email) !== lc_(reign.Email)) return;
    const mt = readTable_(SHEETS.MATCHES), from = new Date(reign.Start).getTime();
    mt.rows.filter(function (m) { return (m.Type === 'Title' || m.Type === 'Revenge') && new Date(m.Date).getTime() >= from && !num_(m.Points) &&
      /needed .*: the Ace holds|^Bell: won by|^Revenge fell short|^Revenge denied|^Tie: /.test(norm_(m.Outcome)) && !/Defense #/.test(norm_(m.Outcome)); })
      .forEach(function (m) {
        const d = holdDefense_(ace, C); if (!d) return;
        m.Points = d.pts; m.Outcome = norm_(m.Outcome) + ' · Defense #' + d.n + ' (+' + d.pts + ', credited later)'; writeRow_(mt, m);
        out.push({ who: ace, d: d, m: m });
      });
    savePlayers_(pt);
  }); });
  log_('system', '♠️ Missed defenses credited', out.map(function (x) { return x.who.Discord + ' ' + x.m.MatchID + ' +' + x.d.pts; }).join(', ') || 'none found');
  out.forEach(function (x) { try { post_('♠️ **Defense credited:** ' + who_(x.who) + ' kept the hill in ' + esc_(x.m.Winner) + ' vs ' + esc_(x.m.Loser) + ' (' + x.m.WinnerRuns + '-' + x.m.LoserRuns + '). Every time the Ace keeps the hill now counts as a defense.' + defTxt_(x.d) + (x.d.note ? '\n' + x.d.note : '')); } catch (e) { } });
}
// 👑 v4.20: one time, the Season 1 crown bonuses (each logged '👑 Crown bonus  Name +pts (…)' when its reign started) come back
// off that reign's points, the owner's career points and best reign. Matched by name and a reign start within 10 minutes.
function crownTakeBack_() {
  const out = [];
  LADS_.forEach(function (l) { if (l === 'farm' && !farmReady_()) return; withLad_(l, function () {
    const C = cfg_(), rt = readTable_(SHEETS.REIGNS), pt = players_(), used = {};
    readTable_(SHEETS.LOG).rows.forEach(function (g) {
      if (norm_(g.Action) !== '👑 Crown bonus') return;
      const m = /^(.*) \+(\d+) \(/.exec(norm_(g.Details)); if (!m) return;
      const nm = m[1], pts = Number(m[2]), at = new Date(g.Time).getTime();
      const r = rt.rows.filter(function (x) { return !used[x.Reign] && String(x.Season) === '1' && norm_(x.Discord) === nm && Math.abs(new Date(x.Start).getTime() - at) < 600e3; })[0];
      if (!r) return; used[r.Reign] = 1;
      r.ReignPts = Math.max(0, num_(r.ReignPts) - pts); writeRow_(rt, r);
      const p = pt.rows.filter(function (x) { return lc_(x.Email) === lc_(r.Email); })[0];
      if (p) {
        p.CareerPts = Math.max(0, num_(p.CareerPts) - pts);
        p.BestReignPts = rt.rows.filter(function (x) { return lc_(x.Email) === lc_(p.Email); }).reduce(function (a, x) { return Math.max(a, num_(x.ReignPts)); }, 0);
        writeRow_(pt, p);
      }
      out.push(nm + ' −' + pts + (l ? ' (Farm)' : ''));
    });
  }); });
  log_('system', '👑 Season 1 crown bonus taken back', out.join(', ') || 'none found');
  return out;
}
// ♠️ v4.21 (Slip, Dec 20: "count every time an ace keeps the hill a reign defense"): one more defense on the current reign,
// with its usual points. Returns { n, pts, total, note } (note = the Ace's Revenge line when the reign just passed it).
function holdDefense_(df, C) {
  const rt = readTable_(SHEETS.REIGNS), reign = currentReign_(rt); if (!reign) return null;
  const n = num_(reign.Defenses) + 1, pts = reward_(n, C), before = num_(reign.ReignPts);
  reign.Defenses = n; reign.ReignPts = before + pts; writeRow_(rt, reign);
  df.CareerPts = num_(df.CareerPts) + pts; df.Defenses = num_(df.Defenses) + 1; df.BestReignPts = Math.max(num_(df.BestReignPts), reign.ReignPts);
  const note = before < C.REVENGE_THRESHOLD && reign.ReignPts >= C.REVENGE_THRESHOLD ? '🛡️ ' + esc_(df.Discord) + ' has passed ' + C.REVENGE_THRESHOLD + " reign points and earned the **Ace's Revenge** if dethroned." : '';
  return { n: n, pts: pts, total: reign.ReignPts, note: note };
}
const defTxt_ = (d) => d ? ' Defense #' + d.n + ', **+' + d.pts + '** pts (reign total ' + d.total + ').' : '';
function startReign_(p, revenge, C, takeover) {
  const rt = readTable_(SHEETS.REIGNS);
  const b = takeover ? crownBonus_(rt, p, C) : null, pts = b ? b.regain + b.count : 0;
  appendObj_(SHEETS.REIGNS, {
    Reign: rt.rows.length + 1, Season: C.SEASON, Email: p.Email, Discord: p.Discord, Club: p.Club,
    Start: now_(), End: '', Defenses: 0, ReignPts: pts, EndedBy: '', Revenge: revenge ? 'Yes' : '',
  });
  p.Reigns = num_(p.Reigns) + 1;
  if (pts) { p.CareerPts = num_(p.CareerPts) + pts; p.BestReignPts = Math.max(num_(p.BestReignPts), pts); log_('system', '👑 Crown bonus', p.Discord + ' +' + pts + ' (regain ' + b.regain + ', reign #' + b.n + ' ' + b.count + ')'); }
  return crownBonusText_(p, b);
}

function endReign_(endedBy) {
  const rt = readTable_(SHEETS.REIGNS);
  const r = currentReign_(rt);
  if (r) { r.End = now_(); r.EndedBy = endedBy; writeRow_(rt, r); }
  return r;
}

function reward_(n, C) {
  const k = Math.min(n, C.DOUBLE_UNTIL);
  return C.BASE_REWARD * Math.pow(2, k - 1);
}

function inCooldown_(a, b, C) {
  if (!C.COOLDOWN_HOURS) return null;
  const mt = readTable_(SHEETS.MATCHES);
  let last = 0;
  mt.rows.forEach(function (m) {
    const pair = (lc_(m.WinnerEmail) === lc_(a) && lc_(m.LoserEmail) === lc_(b)) ||
      (lc_(m.WinnerEmail) === lc_(b) && lc_(m.LoserEmail) === lc_(a));
    if (pair) last = Math.max(last, new Date(m.Date).getTime());
  });
  if (!last) return null;
  const until = new Date(last + C.COOLDOWN_HOURS * 3600000);
  return until > now_() ? until : null;
}

// Reach higher, win bigger: 1 spot up = just win; 2+ spots up = win by (spots + 1) or more.
let ANY_WIN_ = false;
function needFor_(gap) { gap = Number(gap) || 1; return gap <= 1 || farmOpen_() || ANY_WIN_ ? 1 : gap + 1; }   // 🌱 the Farm: any win counts
// v4.69: runs a charge must win by, for the board (On Air's live takeover finish). A Revenge must beat the margin that lost the hill.
function needRuns_(c, C) { return c.Type === 'Revenge' ? num_(C.STATE_REVENGE_MARGIN) + 1 : c.Type === 'Title' || c.Type === 'Ladder' ? needOf_(c) : ''; }
function needOf_(c) { const m = /Must win by (\d+)/.exec(String(c.Notes || '')); return m ? Number(m[1]) : 1; }

function newChallenge_(ct, type, status, ch, df, deadline, note) {
  const c = {
    ID: (isFarm_() ? 'F-' : 'C-') + pad_(ct.rows.length + 1), Type: type, Status: status,
    Challenger: ch.Email, ChallengerName: ch.Discord, Defender: df.Email, DefenderName: df.Discord,
    Created: now_(), AcceptedAt: status === 'Accepted' ? now_() : '', Deadline: deadline,
    GameID: '', ChallengerReport: '', DefenderReport: '', CommishScore: '', Notes: note || '',
  };
  appendObj_(SHEETS.CHALLENGES, c);
  return c;
}

// ───────────────────────────── Discord ─────────────────────────────

// Sportsbook posts (bets, daily odds) go to BOOK_WEBHOOK_URL if it's set, otherwise to the main feed.
function postBook_(content) { return post_(content, 'book'); }
// Farm posts say so up front (sportsbook and shop posts are shared, so they don't).
function farmDog_(s) {   // 🐕 on the Farm, the Ace is the Farm Dog
  return String(s).replace(/🌱 Farm Ace/g, '🐕 Farm Dog').replace(/Farm Ace/g, 'Farm Dog').replace(/♠ THE ACE/g, '🐕 THE FARM DOG').replace(/NEW ACE!/g, 'NEW FARM DOG! 🐕')
    .replace(/(?<!Farm )\bAce's\b/g, "Farm Dog's").replace(/(?<!Farm )\bAce\b/g, 'Farm Dog').replace(/(?<!FARM )\bACE\b/g, 'FARM DOG');
}
function ladPost_(content, where) { if (isFarm_() && where !== 'book' && where !== 'shop') content = farmDog_(content); return isFarm_() && where !== 'book' && where !== 'shop' && !/^🌱/.test(content) ? content.replace(/^(#{1,3} )?/, '$1🌱 **FARM HILL** · ') : content; }
const POST_BREAK_ = '━━━━━━━━━━━━━━━━━━━━━━';
// Discord first, then the HtH Leaderboard (v3.79): rebuilding the board and saving it to GitHub takes seconds, and it
// used to run before every post. Inside a form submission or the 1-minute check it runs once, at the end.
function post_(content, where) {
  try { return postSend_(content, where); } finally { try { snapshotBoard_(); } catch (e) { } }
}
function postSend_(content, where) {
  content = ladPost_(content, where);
  // 🌱 Farm Hill ladder posts get their own feed when FARM_WEBHOOK_URL is set (sportsbook, shop, help and chatter stay shared).
  if (isFarm_() && where !== 'book' && where !== 'shop' && where !== 'help' && where !== 'talk') where = 'farm';
  const Z = zonesOut_(content); content = Z.text;
  if (BOT_) BOT_.posts.push(content);
  try { if (where !== 'help' && content.indexOf('Hold the Hill Leaderboard') < 0 && content.indexOf('HtH Leaderboard') < 0) { const b = norm_(cfg_().BOARD_LINK) || 'https://slipnsliders.github.io/smallball-tools/hill/'; content += '\n📊 [Live HtH Leaderboard](<' + b + '>)'; } } catch (e) { }
  content = content.replace(/\s+$/, '') + '\n' + POST_BREAK_;   // a clean break, so one announcement doesn't run into the next
  let C;
  try { C = cfg_(); } catch (e) { return; }
  const url = webhookFor_(C, where);
  if (!url) { log_('system', 'Discord (no webhook set)', content); return; }
  const chunks = [];
  let s = content;
  while (s.length > 1900) { const cut = s.lastIndexOf('\n', 1900); const at = cut > 0 ? cut : 1900; chunks.push(s.slice(0, at)); s = s.slice(at); }
  chunks.push(s);
  Z.marks.forEach(function (m) { chunks[/^⟦P:\d+!/.test(m) ? 0 : chunks.length - 1] += '\n' + m; });   // the ladder's pictures go with the end of the post, a matchup card with its start
  const name = senderFor_(where);
  // 🌱 Farm feed by channel: FARM_WEBHOOK_URL may be a channel ID or link instead of a webhook; then the bot posts
  // there (cards and buttons included). If the bot can't, the post falls back to the main feed.
  const farmCid = where === 'farm' ? farmChan_(C) : '';
  if (farmCid) {
    chunks.forEach(function (chunk) {
      const z = zonesOut_(chunk), t = z.text; let body = { content: t, allowed_mentions: { parse: ['users'] } }; if (z.embeds.length) body.embeds = z.embeds.slice(0, 10);
      try { if (lc_(C.CARD_POSTS) !== 'false') { const card = cardOf_(t), btns = card ? cardButtons_(t) : null;
        if (card) body = { content: card.content, embeds: z.solo ? soloCard_(card, z) : withPics_(artEmbeds_(card, t), z), components: btns ? [{ type: 1, components: btns }] : [], allowed_mentions: { parse: ['users'] } }; } } catch (e) { }
      const why = {}, code = botSend_(farmCid, body, why);
      if (code !== 200) { log_('system', 'Farm feed post failed (' + code + '), sent to the main feed', String(why.text || '').slice(0, 120));
        const c2 = sendChunk_(norm_(C.DISCORD_WEBHOOK_URL), name, chunk); if (c2 === 429 || c2 >= 500 || c2 === 0) queueRetry_(chunk, 'main', c2); }
    });
    return;
  }
  chunks.forEach(function (chunk) {
    try {
      const code = sendChunk_(url, name, chunk);
      if (code === 429 || code >= 500 || code === 0) queueRetry_(chunk, where, code);   // Discord is blocking us for a bit: try again in a minute
    } catch (e) { queueRetry_(chunk, where, 0); }
  });
}
// One message to one webhook. Returns the HTTP code (0 = it never got there).
function sendChunk_(url, name, chunk) {
  const Z = zonesOut_(chunk); chunk = Z.text;
  let cardsOn = true; try { cardsOn = lc_(cfg_().CARD_POSTS) !== 'false'; } catch (e) { }
  const card = cardsOn ? cardOf_(chunk) : null;
  if (card) {
    const btns = cardButtons_(chunk), embeds = Z.solo ? soloCard_(card, Z) : withPics_(artEmbeds_(card, chunk), Z);
    if (btns && (name === 'Hold the Hill' || name === 'Farm Hill')) {   // the big moments go out through the bot, with buttons
      const code0 = botSend_(botChannelOf_(url), { content: card.content, embeds: embeds, components: [{ type: 1, components: btns }], allowed_mentions: { parse: ['users'] } });
      if (code0 === 200) return 200;
    }
    try {
      const r0 = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ content: card.content, embeds: embeds, username: name, allowed_mentions: { parse: ['users', 'roles'] } }) });
      let c0 = r0.getResponseCode();
      if (c0 === 429 && /1015/.test(r0.getContentText())) { const rc = hookRelay_(url, { content: card.content, embeds: embeds, username: name, allowed_mentions: { parse: ['users', 'roles'] } }); if (rc >= 200 && rc < 300) return 200; }
      if (c0 < 300 || c0 === 429 || c0 >= 500) { if (c0 >= 300) log_('system', 'Discord error ' + c0 + ' (will retry)', chunk.slice(0, 120)); return c0; }
    } catch (e) { }
  }
  const send = function (text) {
    return UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ content: text, username: name, allowed_mentions: { parse: ['users', 'roles'] } }) });
  };
  let res, code;
  try { res = send(chunk); code = res.getResponseCode(); } catch (e) { log_('system', 'Discord error', String(e)); return 0; }
  if (code === 429 && /1015/.test(res.getContentText())) { const rc = hookRelay_(url, { content: chunk, username: name, allowed_mentions: { parse: ['users', 'roles'] } }); if (rc >= 200 && rc < 300) return 200; }
  // 429 from Discord itself says how long to wait. "error code: 1015" is Cloudflare blocking Google's servers for a
  // few minutes: waiting a second won't help, so that one goes straight to the retry queue.
  for (let tries = 0; code === 429 && tries < 2 && !/1015/.test(res.getContentText()); tries++) {
    let wait = 1.5; try { wait = Number(JSON.parse(res.getContentText()).retry_after) || 1.5; } catch (e) { }
    Utilities.sleep(Math.min(8, wait + 0.25) * 1000);
    res = send(chunk); code = res.getResponseCode();
  }
  if (code >= 400 && code !== 429 && code < 500) {   // Discord didn't like the formatting: send a plain version
    const plain = chunk.replace(/\[([^\]]*)\]\(<?([^)>]+)>?\)/g, '$1 $2').replace(/`/g, '');
    if (plain !== chunk) { res = send(plain); code = res.getResponseCode(); }
  }
  if (code >= 300) log_('system', 'Discord error ' + code + (code === 429 || code >= 500 ? ' (will retry)' : ''), String(res.getContentText()).slice(0, 80) + ' · ' + chunk.slice(0, 120));
  return code;
}
// A channel ID (or a discord.com/channels/… link) in FARM_WEBHOOK_URL, rather than a webhook.
function farmChan_(C) { const v = norm_(C.FARM_WEBHOOK_URL); if (!v || /\/api\/webhooks\//.test(v)) return ''; const m = v.match(/(\d{15,21})\/?$/); return m ? m[1] : ''; }
function webhookFor_(C, where) {
  if (where === 'shop') return norm_(C.SHOP_WEBHOOK_URL) || norm_(C.BOOK_WEBHOOK_URL) || norm_(C.DISCORD_WEBHOOK_URL);
  return (where === 'farm' && /\/api\/webhooks\//.test(norm_(C.FARM_WEBHOOK_URL)) && norm_(C.FARM_WEBHOOK_URL)) || (where === 'book' && norm_(C.BOOK_WEBHOOK_URL)) || (where === 'talk' && isFarm_() && norm_(C.FARM_TALK_WEBHOOK_URL)) || (where === 'talk' && norm_(C.TALK_WEBHOOK_URL)) || (where === 'help' && norm_(C.HELP_WEBHOOK_URL)) || norm_(C.DISCORD_WEBHOOK_URL);
}
function senderFor_(where) { return where === 'farm' ? 'Farm Hill' : where === 'shop' ? 'Hill Shop' : where === 'book' ? 'Hill Sportsbook' : where === 'talk' ? 'The Hill Heckler' : where === 'help' ? 'Hill Help' : 'Hold the Hill'; }
// Blocked posts wait here and go out on the next minute's check, backing off up to 10 minutes, for up to 6 hours.
function queueRetry_(chunk, where, code) {
  const props = PropertiesService.getScriptProperties();
  let q = []; try { q = JSON.parse(props.getProperty('RETRY_POSTS') || '[]'); } catch (e) { q = []; }
  q.push({ text: chunk, where: where || '', n: 0, first: Date.now(), at: Date.now() + 60000 });
  props.setProperty('RETRY_POSTS', JSON.stringify(q.slice(-40)));
}
function flushRetries_() {
  const props = PropertiesService.getScriptProperties();
  let q = []; try { q = JSON.parse(props.getProperty('RETRY_POSTS') || '[]'); } catch (e) { q = []; }
  if (!q.length) return;
  const C = cfg_(), t = Date.now(), keep = [];
  let sent = 0, blocked = false;
  q.forEach(function (x) {
    if (blocked || x.at > t || sent >= 5) { keep.push(x); return; }
    const url = webhookFor_(C, x.where); if (!url) return;
    const code = sendChunk_(url, senderFor_(x.where), x.text);
    if (code >= 200 && code < 300) { sent++; log_('system', 'Discord retry sent', x.text.slice(0, 120)); return; }
    if (code === 429 || code >= 500 || code === 0) {
      blocked = true;   // still blocked: leave the rest for later, in order
      if (t - x.first > 6 * 3600e3) { log_('system', 'Discord gave up', x.text.slice(0, 300)); return; }
      x.n++; x.at = t + Math.min(10, Math.pow(2, x.n)) * 60000; keep.push(x); return;
    }
    // any other error: Discord refused this message for good (already logged)
  });
  props.setProperty('RETRY_POSTS', JSON.stringify(keep));
}

// The last result, posted again (for when Discord dropped it).
function adminRepostLast() {
  withUi_(function () {
    const ms = readTable_(SHEETS.MATCHES).rows; if (!ms.length) return 'No results yet.';
    const m = ms[ms.length - 1];
    post_('🔁 **Result** (posting again): **' + esc_(m.Winner) + '** over **' + esc_(m.Loser) + '**' + (m.WinnerRuns !== '' ? ', ' + m.WinnerRuns + '–' + m.LoserRuns : '') +
      (m.GameID ? ' · game `' + m.GameID + '`' : '') + '\n> ' + esc_(m.Outcome) + (num_(m.Points) ? ' · +' + num_(m.Points) + ' pts' : '') + '\n\n' + standingsText_());
    return 'Posted ' + m.MatchID + ' to the feed again.';
  });
}

// 📊 Live board · 📝 form: the footer on the big posts (results, standings, a new Ace, the season opening, callouts).
function linksLine_(C) {
  C = C || cfg_();
  let board = norm_(C.BOARD_LINK || '');
  if (!board) try { board = ScriptApp.getService().getUrl() || ''; } catch (e) { board = ''; }
  const form = norm_(C.FORM_LINK || ''), bits = [];
  if (board) bits.push('📊 [Live Hold the Hill Leaderboard](<' + board + '>)');
  if (form) bits.push('📝 [Master Form](<' + form + '>): charge, report, bet');
  return bits.length ? '\n' + bits.join(' · ') : '';
}
// 🪜 v4.57 The ladder as pictures, one per zone (Slip, Dec 22: "Ladder itself needs to become an image", "For discord", "Break into zones").
// The zones follow the rules at that moment: who may charge the Ace now, who is one charge away from one of those spots, and the rest.
// Each comes back as a marker line, "⟦Z:zone:address⟧", that zonesOut_ turns into a picture when the post is sent. '' = not drawn: use the text.
const CALM_COL_ = 0x46515F, CALM_GOLD_ = 0xC9A040;   // 🌫️ v4.64 the bar beside every everyday picture, in the pictures' own two colors (CALM in discord-bot/art/draw.mjs)
function ladderZones_(C, ace, lad, reign, only) {
  const cache = CacheService.getScriptCache(); if (cache.get('LADDER_ART_DOWN') || /^false$/i.test(norm_(C.CLUB_CARDS)) || lc_(C.CARD_POSTS) === 'false') return '';
  const farm = isFarm_(), to = moundOpenTo_(C), reach = Number(C.CHALLENGE_REACH) || 3, show = lad.slice(0, Number(C.LADDER_POST_SIZE) || 15);
  const club = function (p) { const o = { id: norm_(p.ClubID), club: norm_(p.Club), owner: norm_(p.Discord), did: norm_(p.DiscordID), rank: num_(p.Rank), wl: num_(p.Wins) + '-' + num_(p.Losses) }; if (heavy_(p)) o.tag = 'Heavy: one spot at a time'; return o; };
  const pics = [], add = function (z, title, sub, list, tags) {
    if (only && z !== only) return;
    const per = Math.ceil(list.length / Math.ceil(list.length / 9));   // one column: more than 9 rows would make the picture too tall for Discord
    for (let i = 0; i < list.length; i += per) pics.push({ k: 'zone', z: z, title: title, sub: i ? 'continued' : sub, farm: farm, clubs: list.slice(i, i + per).map(club), tags: tags || [] });
  };
  const dn = reign ? num_(reign.Defenses) : 0;
  if (ace && reign) add('ace', farm ? 'TOP DOG' : 'ON THE MOUND', farm ? 'The Farm Dog' : 'The Ace', [ace], ['REIGN ' + reign.Reign, dn + (dn === 1 ? ' DEFENSE' : ' DEFENSES'), 'NEXT +' + reward_(dn + 1, C)]);
  add('shot', farm ? 'AT THE BARN DOOR' : 'TITLE SHOT', 'Can charge the ' + (farm ? 'Farm Dog' : 'Ace'), show.filter(function (p) { return Number(p.Rank) <= to; }));
  add('near', farm ? 'ON THE FENCE' : 'STRIKING DISTANCE', 'One win from a title shot', show.filter(function (p) { return Number(p.Rank) > to && Number(p.Rank) <= to + reach; }));
  add('climb', farm ? 'OUT IN THE PASTURE' : 'THE CLIMB', 'Keep winning, keep climbing', show.filter(function (p) { return Number(p.Rank) > to + reach; }));
  if (pics.length > 1 && pics[0].z === 'ace' && pics[1].z === 'shot' && pics[1].clubs.length <= 4) pics[0].under = pics.splice(1, 1)[0];   // v4.63: the Ace and whoever can charge, in one picture while it stays wide enough to read
  if (!pics.length || pics.length > 6) return '';
  const res = workerCall_('/art', { pics: pics }), got = res.code === 200 && res.o.ok && Array.isArray(res.o.pics) ? res.o.pics : [];
  if (got.length === pics.length && got.every(function (x) { return x && /^https:[^\s⟧]+$/.test(x.url || ''); })) return got.map(function (x, i) { return '⟦Z:' + (farm ? 'f' : '') + pics[i].z + ':' + x.url + '⟧'; }).join('\n');
  cache.put('LADDER_ART_DOWN', '1', 300); log_('system', '🪜 Ladder pictures not drawn (posting text)', res.code + ' ' + String(res.o.error || res.err || '').slice(0, 160)); return '';
}
// Takes the ladder pictures' markers out of a post: { text, marks, embeds }.
function zonesOut_(text) {
  const marks = [], embeds = [], news = []; let solo = false;
  text = String(text).replace(/\n?⟦P:(\d+)(!?):(https:[^\s⟧]+)⟧/g, function (m, c, x, u) { if (x) solo = true; marks.push(m.trim()); news.push({ color: Number(c), image: { url: u } }); return ''; });
  const t = String(text).replace(/\n?⟦Z:(f?)(ace|shot|near|climb):(https:[^\s⟧]+)⟧/g, function (m, f, z, u) { marks.push(m.trim()); embeds.push({ color: z === 'ace' ? CALM_GOLD_ : CALM_COL_, image: { url: u } }); return ''; });
  return { text: t, marks: marks, embeds: news.concat(embeds), news: news.length, solo: solo };
}
// ⚾ v4.63 A post whose one picture says it all ("⟦P:color!:address⟧"): no club cards and no banner beside it, and the words already in the picture go.
function soloCard_(card, Z) {
  const E = Object.assign({}, card.embed), more = Z.embeds.slice(), p = more.shift();
  if (E.title) E.title = E.title.replace(/ · (by forfeit|final \d+–\d+)/, '').replace(/ · game `\d+`/, '');
  E.description = String(E.description || '').split('\n').filter(function (l) { return !/^> (✅|❌|🤝|⚾)/u.test(l); }).join('\n').trim(); if (!E.description) delete E.description;
  E.color = p.color; E.image = p.image; return [E].concat(more).slice(0, 10);
}
// The post's own card first, then its other pictures. A news picture goes inside the post's card when there's room for it.
function withPics_(list, Z) {
  const more = Z.embeds.slice(); if (Z.news && list[0] && !list[0].image) { const p = more.shift(); list[0] = Object.assign({}, list[0], { color: p.color, image: p.image }); }
  return list.concat(more).slice(0, 10);
}
// 📰 v4.58 A picture of Hill news (discord-bot/art/news.mjs), as a marker line for the post. '' = not drawn: post the words instead.
const NEWS_GOLD_ = /^(ace|revenge|open|iron|awards)$/;
function newsPic_(kind, o) {
  try {
    const cache = CacheService.getScriptCache(), C = cfg_(); if (cache.get('NEWS_ART_DOWN') || /^false$/i.test(norm_(C.CLUB_CARDS)) || lc_(C.CARD_POSTS) === 'false') return '';
    const r = workerCall_('/art', kind === 'receipt' ? { receipt: o } : { news: Object.assign({ kind: kind, farm: isFarm_() ? 1 : 0 }, o) });
    if (r.code === 200 && r.o.ok && /^https:[^\s⟧]+$/.test(r.o.url || '')) return '\n⟦P:' + (kind === 'receipt' ? 0x0B6B3A : NEWS_GOLD_.test(kind) ? CALM_GOLD_ : CALM_COL_) + ':' + r.o.url + '⟧';
    if (!r.code && !r.err) return '';   // the bot isn't set up
    cache.put('NEWS_ART_DOWN', '1', 300); log_('system', '📰 News picture not drawn (posting text)', kind + ' ' + r.code + ' ' + String(r.o.error || r.err || '').slice(0, 160));
  } catch (e) { log_('system', 'ERROR (📰 news picture)', String(e && e.stack || e)); }
  return '';
}
// ⚾ v4.63 One Hill game in one picture (Slip, Dec 22: "a matchup card that gives all the info in one big graphic. Score obvious, game ID, etc.").
// The bot draws it (resultSvg in discord-bot/art/draw.mjs) with each club's own look, logo and approved words. '' = not drawn: post the words instead.
function gameClub_(p, when, more) { const r = num_(p.Rank); return Object.assign({ id: norm_(p.ClubID), club: norm_(p.Club), owner: norm_(p.Discord), did: norm_(p.DiscordID).replace(/\D/g, ''), when: when, rank: r ? '#' + r : isFarm_() ? 'DOG' : 'ACE' }, more); }
function gameStars_(p) { try { const s = starsOf_(p); return s == null ? '' : s; } catch (e) { return ''; } }
function gamePicUrl_(o) {
  try {
    const cache = CacheService.getScriptCache(), C = cfg_(); if (cache.get('NEWS_ART_DOWN') || /^false$/i.test(norm_(C.CLUB_CARDS)) || lc_(C.CARD_POSTS) === 'false') return '';
    const r = workerCall_('/art', { pics: [Object.assign({ k: 'result', farm: isFarm_() ? 1 : 0 }, o)] }), x = r.code === 200 && r.o.ok && (r.o.pics || [])[0];
    if (x && /^https:[^\s⟧]+$/.test(x.url || '')) return x.url;
    if (!r.code && !r.err) return '';   // the bot isn't set up
    cache.put('NEWS_ART_DOWN', '1', 300); log_('system', '⚾ Matchup card not drawn (posting text)', r.code + ' ' + String(r.o.error || r.err || '').slice(0, 160));
  } catch (e) { log_('system', 'ERROR (⚾ matchup card)', String(e && e.stack || e)); }
  return '';
}
function gamePic_(color, o) { const u = gamePicUrl_(o); return u ? '\n⟦P:' + color + '!:' + u + '⟧' : ''; }
// How a game ended, from the outcome saved with the result. x = { W, L, ws, ls (runs, '' for a forfeit), gid, pay: { email: ₵ }, drama, note, tie }
function resultPic_(type, outcome, x) {
  const dog = function (s) { return isFarm_() ? farmDog_(s) : s; }, p = String(outcome).split(' · '), a = p.shift(), rest = p.join(' · ').replace(/\(\+(\d+)\)/, '(+$1 pts)'), W = norm_(x.W.Discord);
  let kind = 'short', head = '', note = rest, gold = Number(x.drama) >= DRAMA_CLASSIC_ ? 1 : 0, title = type === 'Title' ? 'TITLE FIGHT' : type === 'Revenge' ? dog("THE ACE'S REVENGE").toUpperCase() : isFarm_() ? 'FARM RESULT' : 'HILL RESULT';
  if (x.tie) { kind = 'tie'; head = a.replace(/^Tie: /, ''); title = 'TIE GAME'; }
  else if (/^Takes the hill/.test(a)) { kind = 'ace'; gold = 1; title = isFarm_() ? 'NEW FARM DOG' : 'NEW ACE'; head = W + ' takes the hill'; note = x.note || ''; }
  else if (/reclaims the hill/.test(a)) { kind = 'ace'; gold = 1; head = W + ' takes the hill back'; note = 'A new reign begins'; }
  else if (/^Defense #|^Revenge denied/.test(a)) { kind = 'ace'; head = W + ' holds the hill'; note = /^Defense/.test(a) ? String(outcome).replace(/\(\+(\d+)\)/, '(+$1 pts)') : a + (rest ? ' · ' + rest : ''); }
  else if (/ takes #\d+$/.test(a)) { kind = 'takes'; head = a; }
  else if (/ holds #\d+$/.test(a)) { kind = 'holds'; head = a; }
  else { const m = /^(.*?): ([^:]*)$/.exec(a.replace(/^Bell: /, '')), f = /^Revenge fell short \((.*)\)$/.exec(a), up = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    head = f ? 'Revenge fell short' : m ? up(m[2]) : a; note = up([f ? f[1] : m ? m[1] : '', rest].filter(Boolean).join(' · ')); }
  const pay = function (q) { const n = (x.pay || {})[lc_(q.Email)]; return n ? '+' + cb_(n) : ''; }, d = Number(x.drama) || 0;
  return gamePic_(gold ? CALM_GOLD_ : CALM_COL_, { kind: kind, gold: gold, title: title, right: norm_(x.gid) ? 'GAME ' + norm_(x.gid) : 'BY FORFEIT', chip: d >= DRAMA_CLASSIC_ ? 'HILL CLASSIC' : d >= DRAMA_HIGH_ ? 'HIGH DRAMA' : '',
    head: dog(head), note: dog(note), win: x.tie ? -1 : 0, clubs: [gameClub_(x.W, x.tie ? 'defend' : 'win', { score: x.ws === '' ? 'W' : String(x.ws), pay: pay(x.W) }), gameClub_(x.L, x.tie ? 'charge' : 'lose', { score: x.ls === '' ? 'L' : String(x.ls), pay: pay(x.L) })] });
}
// 📡 The same card before the score is in: who, from where, and what it takes.
function foundPic_(c, ch, df) {
  const t = c.Type, need = needOf_(c), more = /more than (\d+)/.exec(String(c.Notes || '')), who = norm_(ch.Discord), dog = isFarm_() ? farmDog_ : String;
  return gamePic_(CALM_COL_, { kind: t === 'Ladder' ? 'found' : 'ace', title: 'GAME FOUND', right: 'GAME ' + norm_(c.GameID), win: -1, head: dog(t === 'Title' ? who + ' charges the Ace' : t === 'Revenge' ? who + ' wants the hill back' : t === 'Ladder' ? who + ' charges #' + num_(df.Rank) : who + ' vs ' + norm_(df.Discord)),
    note: more ? 'Must win by more than ' + more[1] : t !== 'Ladder' && t !== 'Title' ? '' : need > 1 ? 'Must win by ' + need + '+' : 'Any win does it', clubs: [gameClub_(ch, 'charge', { st: gameStars_(ch) }), gameClub_(df, 'defend', { st: gameStars_(df) })] });
}
function standingsText_() {
  const C = cfg_();
  const pt = players_();
  const ace = ace_(pt);
  const lad = ladder_(pt);
  const reign = currentReign_(readTable_(SHEETS.REIGNS));
  let zones = ''; try { zones = ladderZones_(C, ace, lad, reign); } catch (e) { log_('system', 'ERROR (🪜 ladder pictures)', String(e && e.stack || e)); }
  if (zones) {
    const more = lad.length - (Number(C.LADDER_POST_SIZE) || 15), ex = C.STATE_REVENGE_EX_ACE ? findBy_(pt, C.STATE_REVENGE_EX_ACE) : null, next = moundNextAt_(C);
    return '🪜 **The ladder** · ' + lad.length + ' contender' + (lad.length === 1 ? '' : 's') + (more > 0 ? ' (top ' + (lad.length - more) + ' shown)' : '') + '\n' + (ace && reign ? '' : '♠️ **The Ace:** *vacant*\n') +
      (ex ? "🔥 Ace's Revenge pending: " + esc_(ex.Discord) + ' must win by more than ' + C.STATE_REVENGE_MARGIN + '\n' : '') +
      (ace && next && next > now_() ? '🚪 #' + (moundOpenTo_(C) + 1) + ' gets a title shot at ' + rel_(next).replace(':R>', ':t>') + ' if nobody charges the Ace first.\n' : '') + zones + linksLine_(C);
  }
  let s = '⛰️ **HOLD THE HILL · Season ' + C.SEASON + '**\n';
  if (ace && reign) {
    s += '♠️ **The Ace**\n> ' + line_(ace, false) + '\n';
    s += '> Reign #' + reign.Reign + ' · ' + num_(reign.Defenses) + ' defense(s) · ' + num_(reign.ReignPts) +
      ' reign pts · next defense worth **' + reward_(num_(reign.Defenses) + 1, C) + '**\n';
  } else {
    s += '♠️ **The Ace:** *vacant*\n';
  }
  if (C.STATE_REVENGE_EX_ACE) {
    const ex = findBy_(pt, C.STATE_REVENGE_EX_ACE);
    if (ex) s += "🔥 Ace's Revenge pending: " + esc_(ex.Discord) + ' must win by more than ' + C.STATE_REVENGE_MARGIN + '\n';
  }
  s += '\n**Contenders**\n';
  if (!lad.length) s += '*Nobody on the ladder yet.*\n';
  lad.slice(0, C.LADDER_POST_SIZE).forEach(function (p) {
    s += '> #' + p.Rank + ' ' + line_(p, false) + ' · ' + num_(p.Wins) + '-' + num_(p.Losses) + '\n';
  });
  if (lad.length > C.LADDER_POST_SIZE) s += '…and ' + (lad.length - C.LADDER_POST_SIZE) + ' more on the ladder\n';
  return s + linksLine_(C);
}

// 📧 v3.88: with MAIL_VIA = bot the email comes from alerts@smallball.club through the bot's /mail route; Google sends it otherwise,
// or when the bot can't (not set up yet, or a recipient Cloudflare won't take on its free plan).
function hillMail_(to, subject, text) {
  const pr = PropertiesService.getScriptProperties();
  if (String(pr.getProperty('MAIL_VIA') || '').trim().toLowerCase() === 'bot') {
    const secret = norm_(pr.getProperty('BOT_SECRET')), worker = (norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev').replace(/\/$/, '');
    if (secret) {
      try {
        const r = UrlFetchApp.fetch(worker + '/mail', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
          payload: JSON.stringify({ secret: secret, to: to, subject: subject, text: text, name: 'Hold the Hill' }) });
        let j = {}; try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) { j = {}; }
        if (r.getResponseCode() === 200 && j.ok) return;
        log_('system', 'Email sent by Google instead', String(j.code || r.getResponseCode()) + ' ' + String(j.why || '').slice(0, 120));
      } catch (e) { log_('system', 'Email sent by Google instead', String(e && e.message || e).slice(0, 160)); }
    }
  }
  MailApp.sendEmail(to, subject, text);
}
function adminMailVia() {
  const ui = SpreadsheetApp.getUi(), pr = PropertiesService.getScriptProperties();
  const on = String(pr.getProperty('MAIL_VIA') || '').trim().toLowerCase() === 'bot';
  const r = ui.alert('📧 Send from alerts@smallball.club', on ? 'Hill emails come from alerts@smallball.club now (Google sends any the bot can\'t).\n\nSwitch back to Google?' :
    'Hill emails come from Google (this script\'s account) now.\n\nSwitch to alerts@smallball.club? Test it first from Tournament Central (📧 send me a test). Any email the bot can\'t send still goes out through Google.', ui.ButtonSet.YES_NO);
  if (r !== ui.Button.YES) return;
  pr.setProperty('MAIL_VIA', on ? 'google' : 'bot');
  ui.alert(on ? '📧 Back to Google.' : '📧 Hill emails now go out from alerts@smallball.club.');
}
function notifyReject_(sub, msg) {
  if (!/@/.test(String(sub && sub.email || ''))) return;
  let C;
  try { C = cfg_(); } catch (e) { return; }
  if (String(C.EMAIL_REJECTIONS).toUpperCase() !== 'TRUE' || !sub.email) return;
  try {
    hillMail_(acct_(sub.email), '❌ Hold the Hill: your ' + (actionOf_(sub.action) || 'form').replace(/\s*\(.*$/, '').toLowerCase() + ' did NOT go through',
      'Your "' + (sub.action || 'form') + '" submission was not accepted:\n\n' + msg +
      '\n\nFix it and submit the form again. Questions? Ask the commish in Discord.');
  } catch (e) { log_('system', 'Email error', String(e)); }
}

// ───────────────────────────── Form submissions ─────────────────────────────

function onHillFormSubmit(e) {
  const resp = e.response;
  const f = {};
  resp.getItemResponses().forEach(function (ir) { f[ir.getItem().getTitle()] = ir.getResponse(); });
  // Forgiving match, so renaming a question on the form doesn't break sign-ups
  const ALIAS = [[/^stake \(/i, Q.STAKE], [/^your stake \(/i, Q.W_STAKE], [/^smallball owner/i, Q.OWNER], [/^club id/i, Q.CLUB_ID], [/^club name/i, Q.CLUB], [/^discord user ?name/i, Q.DISCORD], [/^discord user id/i, Q.DISCORD_ID], [/^club stars/i, Q.STARS], [MY_CLUB_RX_, Q.MY_CLUB]];
  Object.keys(f).forEach(function (k) { ALIAS.forEach(function (a) { if (a[0].test(norm_(k)) && !(a[1] in f)) f[a[1]] = f[k]; }); });
  handleSubmission_({ email: resp.getRespondentEmail(), action: f[Q.ACTION], f: f });
}

// Forgiving match for the action choice, so renaming it on the form ("Charge the hill/Issue challenge") still works.
function actionOf_(raw) {
  const v = norm_(raw).replace(/Brawl Bucks/g, 'Club Bucks');   // ₵ v4.32: old form/kit wording still works
  for (const k in ACTIONS) if (ACTIONS[k] === v) return v;
  const l = v.toLowerCase();
  if (/discord id|tagged|my id/.test(l)) return ACTIONS.DISCORD_ID;
  if (/who can i|in reach|reach/.test(l)) return ACTIONS.REACH;
  if (/\bshop\b|buy an item/.test(l)) return ACTIONS.SHOP;
  if (/bleacher|\bvote\b/.test(l)) return ACTIONS.VOTE;
  if (/hill name|change my name/.test(l)) return ACTIONS.HILLNAME;
  if (/from my bag|🎒/.test(l)) return ACTIONS.BAG;
  if (/answer a wager|accept|decline/.test(l)) return ACTIONS.WAGER_REPLY;
  if (/wager|head-to-head/.test(l)) return ACTIONS.WAGER;
  if (/revenge/.test(l)) return ACTIONS.REVENGE;
  if (/\bbet\b|sportsbook/.test(l)) return ACTIONS.BET;
  if (/report/.test(l)) return ACTIONS.REPORT;
  if (/charge|challenge/.test(l)) return ACTIONS.CHALLENGE;
  if (/register|sign ?up/.test(l)) return ACTIONS.REGISTER;
  return v;
}

// A rejected form posts in Discord too (people miss emails). Tags the player when we know their Discord ID.
// Goes to HELP_WEBHOOK_URL (#hill-help) if set, otherwise the main feed. Never shows emails.
const ACTION_SHORT = { Reach: '🔎 reach check', Register: '📝 sign-up', Charge: '🥊 charge', Report: '📋 game report', Revenge: "🔥 Ace's Revenge", Bet: '🎰 bet', Wager: '🤝 wager', WagerReply: '🤝 wager answer' };
function rejectPost_(sub, msg) {
  const C = cfg_();
  if (lc_(C.POST_REJECTIONS) === 'false') return;
  let who = '';
  try { const p = findBy_(players_(), acct_(sub.email)); if (p) who = tag_(p); } catch (e) { }
  if (!who) { const d = norm_(sub.f && sub.f[Q.DISCORD]); who = d ? '**' + esc_(d) + '**' : 'Someone'; }
  const a = actionOf_(sub.action);
  const kind = a === ACTIONS.REGISTER ? ACTION_SHORT.Register : a === ACTIONS.CHALLENGE ? ACTION_SHORT.Charge : a === ACTIONS.REPORT ? ACTION_SHORT.Report :
    a === ACTIONS.REVENGE ? ACTION_SHORT.Revenge : a === ACTIONS.BET ? ACTION_SHORT.Bet : a === ACTIONS.REACH ? ACTION_SHORT.Reach :
    a === ACTIONS.WAGER ? ACTION_SHORT.Wager : a === ACTIONS.WAGER_REPLY ? ACTION_SHORT.WagerReply : 'form';
  const why = String(msg).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '(email hidden)');
  const url = norm_(C.HELP_WEBHOOK_URL) || norm_(C.DISCORD_WEBHOOK_URL);
  // Recent rejections also show on the HtH Leaderboard for an hour
  try {
    const props = PropertiesService.getScriptProperties();
    let rj = []; try { rj = JSON.parse(props.getProperty('REJECTS') || '[]'); } catch (e) { rj = []; }
    rj.push({ at: now_().toISOString(), who: who.replace(/<@\d+>/, '').replace(/\*/g, '') || 'Someone', kind: kind, why: why.slice(0, 200) });
    props.setProperty('REJECTS', JSON.stringify(rj.slice(-8)));
  } catch (e) { }
  if (!url) return;
  const ping = /<@\d+>/.test(who) ? who : '';
  const body = { username: 'Hill Help', allowed_mentions: { parse: ['users'] },
    content: (ping ? ping + ' ' : '') + '❌ **REJECTED**',
    embeds: [{ color: 0xC8102E, title: '❌ ' + kind.replace(/^\S+\s/, '').toUpperCase() + " DIDN'T GO THROUGH",
      description: '**' + who.replace(/<@\d+>/, 'You').replace(/\*/g, '') + '**, the Hill turned this one away:\n\n> ' + why.replace(/\n+/g, '\n> ') +
        '\n\n🔁 **Fix it and send the form again:** ' + (norm_(C.FORM_LINK || '') ? '[Master Form](<' + norm_(C.FORM_LINK) + '>)' : 'the Master Form'),
      footer: { text: 'Nothing was changed. Questions? #hill-help' } }] };
  try {
    const res = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify(body) });
    if (res.getResponseCode() >= 300) post_('⚠️ ' + who + ', your ' + kind + " didn't go through.\n> " + why);
  } catch (e) { post_('⚠️ ' + who + ', your ' + kind + " didn't go through.\n> " + why); }
  try { snapshotBoard_(); } catch (e) { }
}

// ⚡ v3.98: a submission waiting for the lock leaves a note (its own token) in the cache; flushPosts checks it between its steps
// and steps aside (flushYield_). The waiter clears the note once it has the lock, unless a later waiter has written its own.
function subWaitMark_(tok) {
  try { const c = CacheService.getScriptCache(); if (tok) { c.put('SUB_WAIT', tok, 300); return; } } catch (e) { }
}
function subWaitClear_(tok) { try { const c = CacheService.getScriptCache(); if (c.get('SUB_WAIT') === tok) c.remove('SUB_WAIT'); } catch (e) { } }
// Called by flushPosts between steps while it holds the lock. Returns true while it still holds the lock (stepped aside or not).
function flushYield_(lock) {
  let c; try { c = CacheService.getScriptCache(); if (!c.get('SUB_WAIT')) return true; } catch (e) { return true; }
  try { releaseBoard_(); } catch (e) { }
  lock.releaseLock();
  const t0 = Date.now(); Utilities.sleep(1500);
  while (Date.now() - t0 < 45000 && c.get('SUB_WAIT')) Utilities.sleep(700);
  if (!lock.tryLock(90000)) return false;
  holdBoard_(); return true;
}
function handleSubmission_(sub) {
  const lock = LockService.getScriptLock(), waitTok = String(Date.now()) + ':' + Math.random().toString(36).slice(2, 8);
  subWaitMark_(waitTok);
  // The 1-minute check can hold the lock a while. Wait up to 2.5 minutes for a form (a Discord command can't wait that
  // long). A timeout used to throw before anything was logged, so the submission vanished; now the player hears about it.
  const gotLock = lock.tryLock(sub.bot ? (BOT_ && BOT_.via === 'alerts' ? 150000 : 30000) : 150000);   // v3.96: the alerts app doesn't wait on the reply any more, so its charges wait for the lock as long as a form does
  subWaitClear_(waitTok);
  if (!gotLock) {
    const busy = 'The Hill was busy and could not take this one in time. Nothing was changed. Send it again.';
    log_(sub.email || 'system', 'ERROR', (sub.action || '?') + ': the Hill was busy (lock timeout)');
    if (BOT_ && sub.bot) BOT_.err = busy; else { notifyReject_(sub, busy); try { rejectPost_(sub, busy); } catch (e) { } }
    return;
  }
  holdBoard_();
  try { clubBucksOnce_(); } catch (e) { }   // ₵ v4.32
  try {
    if (!sub.email) fail_('No verified email came through with the form. The commish needs to set the form to collect verified emails.');
    const C = cfg_();
    const onLad = function (lad, fn) { return withLad_(lad, function () { return fn(sub, cfg_()); }); };
    switch (actionOf_(sub.action)) {
      case ACTIONS.REGISTER: onLad(/farm|🌱/i.test(norm_(sub.f[Q.LADDER])) ? 'farm' : '', doRegister_); try { claimUnclaimed_(); } catch (e) { log_('system', 'ERROR (unclaimed)', String(e && e.stack || e)); } break;
      case ACTIONS.CHALLENGE: if (/^🌱/.test(norm_(sub.f[Q.OPPONENT]))) withLad_('farm', function () { doChallenge_(farmSub_(sub, 'charge'), cfg_()); }); else withLad_('', function () { doChallenge_(clubSub_(sub, 'charge'), cfg_()); }); break;
      case ACTIONS.REPORT: if (reportLad_(sub.email) === 'farm') withLad_('farm', function () { doReport_(farmSub_(sub, 'report'), cfg_()); }); else withLad_('', function () { doReport_(clubSub_(sub, 'report'), cfg_()); }); break;
      case ACTIONS.REVENGE: if (revengeLad_(sub.email) === 'farm') withLad_('farm', function () { doRevenge_(Object.assign({}, sub, { email: cfg_().STATE_REVENGE_EX_ACE }), cfg_()); }); else onLad('', doRevenge_); break;
      case ACTIONS.BET: doBet_(sub, C); break;
      case ACTIONS.DISCORD_ID: doDiscordId_(sub, C); if (farmReady_()) withLad_('farm', function () { myFarm_(sub.email, true).forEach(function (r) { try { doDiscordId_(Object.assign({}, sub, { email: r.Email }), cfg_()); } catch (e) { if (!(e instanceof HillError)) throw e; } }); }); break;
      case ACTIONS.REACH: reachBoth_(sub); break;
      case ACTIONS.WAGER: doWager_(sub, C); break;
      case ACTIONS.WAGER_REPLY: doWagerReply_(sub, C); break;
      case ACTIONS.SHOP: doShop_(sub, C); break;
      case ACTIONS.VOTE: doVote_(sub, C); break;
      case ACTIONS.BAG: doBag_(sub); break;   // 🎒 v4.48
      case ACTIONS.HILLNAME: if (!sub.bot) hillBotName_(sub.email, { name: sub.f[Q.HILLNAME], form: true }); break;   // 🏷️ v4.47
      default: fail_('Unknown action.');
    }
  } catch (err) {
    if (BOT_ && sub.bot) {
      BOT_.err = err instanceof HillError ? err.message : 'Something went wrong on our end. The commish has been flagged.';
      log_(sub.email, err instanceof HillError ? 'Rejected (Discord)' : 'ERROR', (sub.action || '?') + ': ' + (err instanceof HillError ? err.message : String(err && err.stack || err)));
    } else if (err instanceof HillError) {
      log_(sub.email, 'Rejected', (sub.action || '?') + ': ' + err.message);
      notifyReject_(sub, err.message);
      try { rejectPost_(sub, err.message); } catch (e) { }
    } else {
      log_(sub.email, 'ERROR', (sub.action || '?') + ': ' + String(err && err.stack || err));
      notifyReject_(sub, 'Something went wrong on our end. The commish can see the error in the Log tab.');
      try { rejectPost_(sub, 'Something went wrong on our end. The commish has been flagged.'); } catch (e) { }
    }
  } finally {
    try { releaseBoard_(); } finally { lock.releaseLock(); }
  }
}

const ID_HELP = 'Lets the Hill @tag you in Discord for charges, results, callouts and anything that needs fixing. ' +
  'To find it: Discord → Settings → Advanced → turn on Developer Mode, then right-click (or long-press) your own name → Copy User ID. It is a long number like 123456789012345678.';
function doDiscordId_(sub, C) {
  const pt = players_();
  const me = findBy_(pt, sub.email);
  if (!me) fail_('This Google account is not registered on the Hill yet. Register your club first.');
  const id = norm_(sub.f[Q.MY_ID]).replace(/\D/g, '');
  if (!/^\d{15,21}$/.test(id)) fail_('That is not a Discord user ID. It is a long number (17-19 digits), not your username. ' + ID_HELP);
  me.DiscordID = id;
  writeRow_(pt, me);
  pt.rows.forEach(function (r) { if (r !== me && lc_(acct_(r.Email)) === lc_(acct_(me.Email)) && norm_(r.DiscordID) !== id) { r.DiscordID = id; writeRow_(pt, r); } });   // v3.85: your other clubs too
  log_(sub.email, 'Discord ID', me.Discord + ' → ' + id);
  post_('🔔 <@' + id + '> you\'re all set: the Hill will tag you for charges, results, callouts and anything that needs fixing.');
}

// 🔎 Who can I charge? Same rules as a real charge, nothing changed. Posts the list in #hill-help, tagging them.
function reachList_(me, C, pt, ct) {
  { const L = chargeLock_(me); if (L) return [chargeLockMsg_(L)]; }   // 🔒 v4.06
  const hv = heavy_(me), reach = hv ? 1 : Number(C.CHALLENGE_REACH) || 3, ace = ace_(pt);
  const revengeOpen = !!C.STATE_REVENGE_EX_ACE, exAce = revengeOpen ? lc_(C.STATE_REVENGE_EX_ACE) : '';
  const ms = (function () { try { return starsOf_(me); } catch (e) { return null; } })();
  const out = [], itOn = itemsOn_(C), inv = itOn ? inventory_(C) : {};
  // 🛒 Brass Knuckles waiting on a target (they go on unless that player is cooling down)
  const kn = function (p) { return itOn && holds_(inv, p.Email, 'knuckles') > 0 && !itemCooling_(C, p.Email) ? ' 🥊 *(wearing Brass Knuckles: +1 run)*' : ''; };
  if (hv) out.push(HEAVY_LAD_ + (Number(me.Rank) === 1 ? '' : ' The Ace waits until you reach #1.'));
  if (ace && ace !== me && (!hv || Number(me.Rank) === 1)) {
    const openTo = moundOpenTo_(C), busy = ct.rows.some(function (c) { return c.Type !== 'Ladder' && OPEN.indexOf(c.Status) >= 0; });
    const Bw = bellState_(C);
    if (Number(me.Rank) > openTo && Bw.open && !Bw.used && !Bw.shield) out.push('🔔 **The Bell is ringing** until ' + ts_(Bw.until) + ': ♠ **The Ace**, ' + esc_(ace.Discord) + ' · ' + clubIdTxt_(ace) + ': ' + bellTxt_(C) +
      (busy ? ' ⏳ *(a title fight is already on: wait for it)*' : ''));
    if (Number(me.Rank) <= openTo) out.push('♠ **The Ace**, ' + esc_(ace.Discord) + ' · ' + esc_(ace.Club) + ' · ' + clubIdTxt_(ace) + (kn(ace) ? ': **title shot, win by 2+**' + kn(ace) : ': **title shot, just win**') +
      (busy ? ' ⏳ *(a title fight is already on: wait for it)*' : revengeOpen ? " ⏳ *(the Ace's Revenge is pending)*" : ''));
  }
  const myRest = restUntil_(me.Email);
  if (myRest) out.push('🩹 **Recovering** from your last charge at the Ace: you can charge again after ' + Utilities.formatDate(myRest, 'America/New_York', 'EEE h:mm a') + ' ET.');
  ladder_(pt).forEach(function (p) {
    const gap = Number(me.Rank) - Number(p.Rank);
    const jump = itOn && !hv && gap === reach + 1;
    if (p === me || gap < 1 || (gap > reach && !jump) || p.Status !== 'Active') return;
    let need = needFor_(gap); const full = need;
    let os = null; try { os = starsOf_(p); } catch (e) { }
    const sg = ms != null && os != null ? Math.max(0, os - ms) : 0;
    if (sg) need = Math.max(1, need - sg);
    if (kn(p)) need += 1;
    const why = [];
    if (openFor_(ct, p.Email)) why.push('in a fight right now');
    if (revengeOpen && lc_(p.Email) === exAce) why.push("Ace's Revenge window open");
    let cool = null; try { cool = inCooldown_(me.Email, p.Email, C); } catch (e) { }
    if (cool) why.push('rematch after ' + Utilities.formatDate(cool, 'America/New_York', 'EEE h:mm a') + ' ET');
    out.push('**#' + p.Rank + '** ' + esc_(p.Discord) + ' · ' + esc_(p.Club) + ' · ' + clubIdTxt_(p) + (norm_(p.ClubID) ? ' [scout](<https://play.smallball.com/#/team/' + norm_(p.ClubID) + '>)' : '') + ': ' +
      (need > 1 ? '**win by ' + need + '+**' : '**just win**') + (sg && need < full ? ' *(Giant Killer: ' + sg + '★ underdog discount)*' : '') + kn(p) + (jump ? ' 🪜 *(Ladder Jump only; with Ladder Jump+ just win)*' : '') +
      (why.length ? ' ⏳ *(' + why.join(', ') + ')*' : ''));
  });
  return out;
}
function doReach_(sub, C) {
  const pt = players_(), ct = challenges_();
  const me = findBy_(pt, sub.email);
  if (!me) fail_('This Google account is not registered on the Hill yet. Register your club first, then ask again.');
  if (me.Status !== 'Active') fail_('Your club is not active on the Hill right now. Ask the commish.');
  const ace = ace_(pt);
  let msg;
  if (ace === me) {
    const openTo = moundOpenTo_(C), ch = ladder_(pt).filter(function (p) { return Number(p.Rank) <= openTo; });
    msg = '🔎 ' + tag_(me) + ", you're **the Ace**. You don't charge anybody: you hold the hill. " +
      'Who can charge you right now: ' + (ch.length ? ch.map(function (p) { return '#' + p.Rank + ' ' + esc_(p.Discord); }).join(', ') : 'nobody yet') + '.';
  } else {
    const mine = openFor_(ct, me.Email), list = reachList_(me, C, pt, ct);
    msg = '🔎 ' + tag_(me) + ", you're **#" + me.Rank + '** on the Climb' + (mine ? ' (and already in a fight: finish it before your next charge)' : '') + '. ' +
      (list.length ? 'In reach right now:\n' + list.map(function (x) { return '• ' + x; }).join('\n') : 'Nobody is in reach right now.') +
      '\n🥊 Charge on the ' + (norm_(C.FORM_LINK || '') ? '[Master Form](<' + norm_(C.FORM_LINK) + '>)' : 'Master Form') + ' first. Your Start-the-game link comes in the charge post. A game played before you charge doesn\'t count.';
  }
  log_(sub.email, 'Reach check', me.Discord + ' #' + me.Rank);
  post_(msg, 'help');
}

// Which ladder a report or revenge is about: the one where this player has the open charge (or the revenge).
// This account's Farm clubs (active only, unless all).
function myFarm_(email, all) { return players_().rows.filter(function (p) { return lc_(acct_(p.Email)) === lc_(acct_(email)) && (all || p.Status === 'Active'); }); }
// Which of my Farm clubs a charge or report is for: the club ID on the form, else the only one that fits.
// v3.85: Hold the Hill too: 2+ clubs → farmSub_ picks; one club → that club's own row (its key may be email#clubId).
function clubSub_(sub, what) {
  const mine = myFarm_(sub.email);
  if (mine.length > 1) return farmSub_(sub, what);
  return mine.length === 1 ? Object.assign({}, sub, { email: mine[0].Email }) : sub;
}
function sameOwner_(a, b) {
  if (!a || !b) return false;
  if (lc_(acct_(a.Email)) === lc_(acct_(b.Email))) return true;
  const da = norm_(a.DiscordID).replace(/\D/g, ''), db = norm_(b.DiscordID).replace(/\D/g, '');
  return !!da && da === db;
}
function farmSub_(sub, what) {
  const mine = myFarm_(sub.email);
  const LN = isFarm_() ? 'Farm' : 'Hill';
  if (!mine.length) fail_('This Google account has no club on the Farm Hill. Register a 6★-or-under club on the Master Form first.');
  const want = norm_(sub.f[Q.MY_CLUB]).replace(/\D/g, '');
  let pick = null;
  if (want) { pick = mine.find(function (p) { return norm_(p.ClubID) === want; }); if (!pick) fail_('Club ' + want + ' is not one of your ' + LN + ' clubs (' + mine.map(function (p) { return p.Club + ' ' + p.ClubID; }).join(', ') + ').'); }
  else if (mine.length === 1) pick = mine[0];
  else {
    const ct = challenges_();
    let fits = mine;
    if (what === 'report') fits = mine.filter(function (p) { return openFor_(ct, p.Email); });
    else {
      const opp = norm_(sub.f[Q.OPPONENT]), pt = players_(), tgt = pt.rows.find(function (p) { return lc_(oppLabel_(p)) === lc_(opp) || lc_(oppLabelOld_(p)) === lc_(opp); });
      const C = cfg_(), reach = Number(C.CHALLENGE_REACH) || 3, openTo = moundOpenTo_(C), B = bellState_(C), ace = ace_(pt);
      const gold = !isFarm_() && itemKeyOf_(sub.f[Q.USE_ITEM]) === 'golden', hg = homegrown_();
      const tc = [FARM_ACE_CHOICE, FARM_ACE_OLD, FARM_DOG_OLD, ACE_CHOICE, ACE_OLD].indexOf(opp) >= 0 ? ace : tgt;
      if (tc && sameOwner_(mine[0], tc)) fail_((Number(tc.Rank) === 0 ? (isFarm_() ? '🐕 The Farm Dog' : '♠ The Ace') + ' is ' : norm_(tc.Club) + ' (' + norm_(tc.ClubID) + ') is ') + 'your own club. You can\'t charge your own club: pick someone else.');
      fits = mine.filter(function (p) {
        if (openFor_(ct, p.Email) || restUntil_(p.Email) || Number(p.Rank) === 0) return false;
        if (gold && !hg[norm_(p.ClubID)]) return false;   // 🥇 only the club that came up from the Farm
        if ([FARM_ACE_CHOICE, FARM_ACE_OLD, FARM_DOG_OLD, ACE_CHOICE, ACE_OLD].indexOf(opp) >= 0) return !sameOwner_(p, ace) && (heavy_(p) ? Number(p.Rank) === 1 : gold || Number(p.Rank) <= openTo || (B.open && !B.used && !B.shield));
        if (tgt && sameOwner_(p, tgt)) return false;   // never your own other club
        const gap = tgt ? Number(p.Rank) - Number(tgt.Rank) : 0; return gap >= 1 && gap <= (heavy_(p) ? 1 : reach + 1);   // 🎫 heavy: one spot
      });
    }
    if (fits.length === 1) pick = fits[0];
    else fail_('You have ' + mine.length + ' ' + LN + ' clubs' + (fits.length ? ' and ' + fits.length + ' of them could ' + what + ' this one' : ', and none of them can ' + what + ' this one right now') + ': ' + (sub.bot && what !== 'report' ? 'add `club:` with your club ID to /charge' : 'put the club ID in "Charging with"') + ' (' + mine.map(function (p) { return p.Club + ' ' + p.ClubID; }).join(', ') + ').');
  }
  return Object.assign({}, sub, { email: pick.Email });
}
function reportLad_(email) {
  if (!farmReady_()) return '';
  const has = function (lad) { return withLad_(lad, function () { const ct = challenges_(); const rows = myFarm_(email); let best = null; rows.forEach(function (me) { const c = openFor_(ct, me.Email); if (c && (!best || new Date(c.Created) > new Date(best.Created))) best = c; }); return best; }); };
  const a = has(''), b = has('farm');
  if (b && (!a || new Date(b.Created) > new Date(a.Created))) return 'farm';
  return '';
}
function revengeLad_(email) { return farmReady_() && lc_(acct_(withLad_('farm', cfg_).STATE_REVENGE_EX_ACE)) === lc_(acct_(email)) ? 'farm' : ''; }
// "Who can I charge?" answers for every ladder the player is on.
function reachBoth_(sub) {
  let done = 0, err = null;
  LADS_.forEach(function (l) {
    if (l === 'farm' && !farmReady_()) return;
    try { withLad_(l, function () { myFarm_(sub.email).forEach(function (me) { doReach_(Object.assign({}, sub, { email: me.Email }), cfg_()); done++; }); }); } catch (e) { if (e instanceof HillError) err = e; else throw e; }
  });
  if (!done) { if (err) throw err; fail_('This Google account is not registered on the Hill or the Farm Hill yet. Register your club first, then ask again.'); }
}
// A club's stars (0–100) from its public SmallBall page.
// A club's star rating (the 1–10 stars on its SmallBall page; star10 in the club data). SmallBall only shows
// club data to someone signed in, so this uses the connected login (🔑 Connect SmallBall). Without one (or if
// it fails), it falls back to the stars the player gave on the Master Form (Stars tab), then to `typed`.
function clubStars_(clubId, typed) {
  const id = norm_(clubId).replace(/\D/g, ''), sp = PropertiesService.getScriptProperties(), ck = sp.getProperty('SB_COOKIE');
  if (ck && !sp.getProperty('SB_BAD')) {
    try {
      const r = UrlFetchApp.fetch('https://play.smallball.com/teams/' + encodeURIComponent(id) + '/profile', { muteHttpExceptions: true, headers: { Accept: 'application/json', Cookie: ck } });
      const code = r.getResponseCode();
      if (code === 401 || code === 403) { sp.setProperty('SB_BAD', String(Date.now())); log_('system', 'SmallBall login expired', 'Star checks use the form until you reconnect (🔑 Connect SmallBall).'); }
      else if (code === 200) { const d = JSON.parse(r.getContentText()); const n = Number(d.star10 != null ? d.star10 : Math.round(Number(d.stars) / 10)); if (isFinite(n)) return { stars: n, fine: d.stars != null && isFinite(Number(d.stars)) ? Number(d.stars) / 10 : null, name: norm_(d.name), src: 'smallball' }; }
    } catch (e) { }
  }
  const hs = hillStars_(); if (hs && hs[id] && hs[id].star10 != null) return { stars: Number(hs[id].star10), fine: hs[id].stars != null ? Number(hs[id].stars) / 10 : null, name: norm_(hs[id].name), src: 'snapshot', since: hs[id].since };   // ⭐ v4.37: every Hill/Farm club, read every 20 min
  const sn = snapStars_(); if (sn && id in sn) { const sf = snapFine_(); return { stars: sn[id], fine: sf && sf[id] != null ? sf[id] : null, name: '', src: 'snapshot' }; }   // v3.83: SmallBall's stars from the Season snapshot robot
  const m = starsMap_(); if (id in m) return { stars: m[id], name: '', src: 'form' };
  const t = Number(String(typed == null ? '' : typed).replace(/[^\d]/g, ''));
  return String(typed == null ? '' : typed).trim() !== '' && t >= 0 && t <= 10 ? { stars: t, name: '', src: 'form' } : null;
}
// ⭐ v3.83: every club's SmallBall stars (star10) as the Season snapshot robot saved them (docs/seasons/<n>/stars.json,
// refreshed every few hours with its own SmallBall login). Used when the Hill's own login can't read a club, so a club's
// real stars count instead of what was typed on the form at sign-up (Crez's 7★ Kingdom Keys read as 3★, Dec 13).
function snapStars_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('SNAP_STARS');
  if (hit) { try { return JSON.parse(hit); } catch (e) { } }
  try {
    const repo = norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools', raw = 'https://raw.githubusercontent.com/' + repo + '/main/docs/seasons/';
    const ix = JSON.parse(UrlFetchApp.fetch(raw + 'index.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText());
    const n = ix && ix.seasons && ix.seasons[0] && ix.seasons[0].n; if (!n) return null;
    const d = JSON.parse(UrlFetchApp.fetch(raw + n + '/stars.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText()), out = {};
    const fine = {};   // 🌱 v4.34: SmallBall's tenths too (stars 78 = 7.8★), for the Farm's 7.77★ line
    Object.keys(d).forEach(function (k) { (d[k].rows || []).forEach(function (r) { if (r.team_id != null && r.star10 != null) out[String(r.team_id)] = Number(r.star10); if (r.team_id != null && r.stars != null && isFinite(Number(r.stars))) fine[String(r.team_id)] = Number(r.stars) / 10; }); });
    try { cache.put('SNAP_FINE', JSON.stringify(fine), 1800); } catch (e) { }
    if (!Object.keys(out).length) return null;
    try { cache.put('SNAP_STARS', JSON.stringify(out), 1800); } catch (e) { }
    return out;
  } catch (e) { return null; }
}
// ⭐ v4.37 (Slip, Dec 21: "We need to have an auto update for teams in the system or a command for a player to reupdate his teams stars"):
// the Season snapshot robot now reads every Hill and Farm club's stars every 20 minutes into docs/hill/club-stars.json
// (scripts/hill-stars.mjs), clubs outside the Star Leagues too. Cached 5 minutes; fresh = skip the cache (the /stars command).
function hillStars_(fresh) {
  const cache = CacheService.getScriptCache();
  if (!fresh) { const hit = cache.get('HILL_STARS'); if (hit) { try { return JSON.parse(hit); } catch (e) { } } }
  try {
    const repo = norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools';
    const r = UrlFetchApp.fetch('https://raw.githubusercontent.com/' + repo + '/main/docs/hill/club-stars.json?t=' + Date.now(), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return null;
    const d = JSON.parse(r.getContentText()), out = d && d.clubs || null;
    if (out) try { cache.put('HILL_STARS', JSON.stringify(out), 300); } catch (e) { }
    return out;
  } catch (e) { return null; }
}
// 🌱 v4.34 (Slip, Dec 21: "bump up the farm hill to when a team reaches over 7.77*"; "Push new farm hill star limit for holiday ladder"):
// the Farm line compares SmallBall's exact stars (tenths) when we have them, not the rounded-up whole star.
function snapFine_() { const c = CacheService.getScriptCache(); let h = c.get('SNAP_FINE'); if (!h) { try { c.remove('SNAP_STARS'); } catch (e) { } snapStars_(); h = c.get('SNAP_FINE'); } try { return h ? JSON.parse(h) : null; } catch (e) { return null; } }
function fineOf_(st) { return st && st.fine != null && isFinite(st.fine) ? st.fine : st && st.stars; }
// 🔑 Lets the Hill read club star ratings (SmallBall only shows them to someone signed in). Read-only.
function sbCookieFrom_(txt) {
  const t = String(txt || '').trim();
  const m = /-H\s+\$?['"]cookie:\s*([^'"]+)['"]/i.exec(t) || /-b\s+\$?['"]([^'"]+)['"]/i.exec(t) || /["']cookie["']\s*:\s*["']([^"']+)["']/i.exec(t);
  return (m ? m[1] : t.replace(/^cookie:\s*/i, '')).trim();
}
function adminConnectSmallBall() {
  const ui = SpreadsheetApp.getUi(), pr = PropertiesService.getScriptProperties();
  const r = ui.prompt('🔑 Connect SmallBall (star ratings)',
    'SmallBall only shows a club\'s star rating to someone logged in. Paste your SmallBall login here and the Hill reads star ratings with it (read-only, nothing else) for the 🌱 Farm Hill line. It is kept in the script\'s private settings, not on any tab.\n\n' +
    'On play.smallball.com (logged in) press Ctrl+Shift+I → Network tab → reload the page → right-click any row → Copy → Copy as cURL, then paste the whole thing here.\n\nLeave it blank and click OK to disconnect.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const v = sbCookieFrom_(r.getResponseText());
  if (!v) { pr.deleteProperty('SB_COOKIE'); pr.deleteProperty('SB_BAD'); ui.alert('Disconnected. Star checks use the stars players give on the Master Form.'); return; }
  pr.setProperty('SB_COOKIE', v); pr.deleteProperty('SB_BAD');
  const t = clubStars_('1064');
  ui.alert(t && t.src === 'smallball' ? '✅ Connected: club 1064 reads as ' + t.stars + '★.' : '❌ That login did not work. Copy it again while logged in to SmallBall and paste it in.');
}
// The Farm line in stars out of 10 (a value over 10 is left over from the first 0–100 draft: use 6).
function farmMax_(C) { const n = Number(C.FARM_MAX_STARS); return n >= 1 && n <= 10 ? n : 6; }
function p0_(club, clubId) { return { Club: club, ClubID: clubId }; }
function farmStarsMap_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('FARM_STARS') || '{}'); } catch (e) { return {}; } }
// 🌱 Farm sign-up: a second club, at or under FARM_MAX_STARS, locked at sign-up. The first club on an empty Farm holds it.
function doRegisterFarm_(sub, C) {
  if (lc_(C.FARM_ON) === 'false') fail_('The Farm Hill is closed right now.');
  const f = sub.f, pt = players_();
  const discord = norm_(f[Q.DISCORD]), did = norm_(f[Q.DISCORD_ID]).replace(/\D/g, ''), owner = norm_(f[Q.OWNER]), club = norm_(f[Q.CLUB]), clubId = norm_(f[Q.CLUB_ID]).replace(/\D/g, '');
  if (!discord || !owner || !club || !clubId) fail_('Discord username, owner ID, club name and club ID are all required.');
  const key = farmKey_(sub.email, clubId), ex = findBy_(pt, key);
  if (pt.rows.some(function (p) { return lc_(p.ClubID) === lc_(clubId) && p.Status === 'Active'; })) fail_('Club ' + clubId + ' is already on the Farm Hill.');
  const main = withLad_('', function () { return players_().rows; });
  if (main.some(function (p) { return lc_(p.ClubID) === lc_(clubId) && p.Status === 'Active'; })) fail_('Club ' + clubId + ' is on Hold the Hill. A club plays on one ladder.');
  const st = clubStars_(clubId, f[Q.STARS]);
  if (!st) fail_('Could not read the star rating for club ' + clubId + '. Put your club\'s stars (0-10, on its club page) in the Club stars box and try again.');
  try { setStars_(p0_(club, clubId), st.stars, st.src); } catch (e) { }
  const max = farmMax_(C);
  if (fineOf_(st) > max) fail_('Club ' + clubId + ' is ' + fineOf_(st) + '★. The Farm Hill is for clubs at ' + max + '★ or under: this one is ready for Hold the Hill.');
  const sp = PropertiesService.getScriptProperties(), fm = farmStarsMap_(); fm[clubId] = st.stars; sp.setProperty('FARM_STARS', JSON.stringify(fm));
  const fj = farmJoinMap_(); fj[clubId] = st.stars; sp.setProperty('FARM_JOIN', JSON.stringify(fj));   // the stars it joined the Farm at (promotion rule)
  const empty = !ace_(pt) && !ladder_(pt).length;
  const rank = empty ? 0 : ladder_(pt).length + 1;
  const p = { Email: key, Discord: discord, DiscordID: did, OwnerID: owner, Club: club, ClubID: clubId,
    Status: 'Active', Rank: rank, Joined: now_(), Wins: 0, Losses: 0, CareerPts: 0, Defenses: 0, Reigns: 0, BestReignPts: 0 };
  if (ex) { Object.assign(ex, p); writeRow_(pt, ex); } else appendObj_(SHEETS.PLAYERS, p);
  trackClimb_([p]);
  log_(sub.email, 'Register (Farm)', discord + ' / ' + club + ' (' + clubId + ', ' + st.stars + '★) at ' + (empty ? 'Ace' : '#' + rank));
  if (empty) {
    const pt2 = players_(), me = findBy_(pt2, key);
    startReign_(me, false, C); savePlayers_(pt2); setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
    post_('🆕 ' + who_(p) + ' (' + st.stars + '★) is the first club on the Farm and **holds the Farm mound** as the first 🐕 Farm Dog. Come and take it.');
  } else post_('🆕 ' + who_(p) + ' (' + st.stars + '★) joins the Farm Hill at **#' + rank + '**.' + (myFarm_(sub.email).length > 1 ? ' (' + esc_(discord) + ' now has ' + myFarm_(sub.email).length + ' clubs on the Farm.)' : ''));
  try { const kit = farmKit_(p, C); if (kit) post_('🎁 ' + who_(p) + ' gets the 🌱 **Farm starter set**: ' + kit + '. Used on the Farm.', 'shop'); } catch (e) { log_('system', 'ERROR (Farm starter set)', String(e && e.stack || e)); }   // 🎁 v4.44
  refreshFormChoices();
}
// 🌱 Homegrown: clubs that came up through the Farm Hill to Hold the Hill (club ID → {at, stars}). Kept for good.
function homegrown_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('HOMEGROWN') || '{}'); } catch (e) { return {}; } }
function farmJoinMap_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('FARM_JOIN') || '{}'); } catch (e) { return {}; } }
function farmDueMap_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('FARM_DUE') || '{}'); } catch (e) { return {}; } }
// 🌟 Farm promotion (every check): the Farm Dog is a club marked due (grew past FARM_MAX_STARS) → it moves to the bottom
// of Hold the Hill and Farm #1 moves into the doghouse. An owner's first club on the Hill always goes up; a second (third…)
// only if it joined the Farm at FARM_PROMO_SECOND★ or fewer, otherwise it graduates off the Farm like before.
function farmPromote_() {
  if (!isFarm_()) return;
  const C = cfg_(), sp = PropertiesService.getScriptProperties(), due = farmDueMap_();
  const pt = players_(), dog = ace_(pt); if (!dog) return;
  if (!due[norm_(dog.ClubID)] && lc_(C.FARM_PROMOTE) !== 'false') {   // v3.84: the Farm Dog's real stars every minute (snapshot, cached), not just hourly
    const sn = snapStars_(), sf = snapFine_(), s0 = sf && sf[norm_(dog.ClubID)] != null ? sf[norm_(dog.ClubID)] : sn && sn[norm_(dog.ClubID)];
    if (s0 != null && s0 > farmMax_(C)) { due[norm_(dog.ClubID)] = s0; sp.setProperty('FARM_DUE', JSON.stringify(due));
      try { post_('🌟 ' + who_(dog) + ' has grown to **' + s0 + '★**, past the Farm\'s ' + farmMax_(C) + '★ line, and holds the Farm mound: **up it goes.**'); } catch (e) { } }
  }
  if (!due[norm_(dog.ClubID)] || openFor_(challenges_(), dog.Email)) return;
  const id = norm_(dog.ClubID), stars = due[id], acc = lc_(acct_(dog.Email)), jn = farmJoinMap_()[id], second = Number(C.FARM_PROMO_SECOND) || 4;
  const main = withLad_('', function () { return players_(); }), mineMain = main.rows.filter(function (p) { return lc_(acct_(p.Email)) === acc && p.Status === 'Active'; });
  const ok = true;   // 🌱 v4.12 (Slip, Dec 15: "Remove the rule that a team needs to start at 4* or under on the farm to promote"): any Farm club goes up, second clubs too (one per owner again at the season change)
  endReign_(ok ? 'Promoted to Hold the Hill' : 'Called up');
  const pt2 = players_(), me = findBy_(pt2, dog.Email); me.Status = 'Called up'; me.Rank = ''; setLadder_(ladder_(pt2)); savePlayers_(pt2);
  delete due[id]; sp.setProperty('FARM_DUE', JSON.stringify(due));
  let rank = 0;
  if (ok) withLad_('', function () {
    const mt = players_(), bottom = ladder_(mt).length + 1;
    const old = mineMain.length ? mt.rows.find(function (p) { return lc_(p.Email) === lc_(dog.Email); }) : mt.rows.find(function (p) { return lc_(p.Email) === acc && p.Status !== 'Active'; });
    const row = { Email: mineMain.length ? dog.Email : acct_(dog.Email), Discord: dog.Discord, DiscordID: dog.DiscordID, OwnerID: dog.OwnerID, Club: dog.Club, ClubID: dog.ClubID,
      Status: 'Active', Rank: bottom, Joined: now_(), Wins: 0, Losses: 0 };
    if (old) { Object.assign(old, row); writeRow_(mt, old); } else appendObj_(SHEETS.PLAYERS, Object.assign({ CareerPts: 0, Defenses: 0, Reigns: 0, BestReignPts: 0 }, row));
    trackClimb_([row]); rank = bottom;
    try { itemRow_(cfg_(), row, 'golden', 'Granted', '', '', 'Promoted from the Farm Hill (' + id + ', ' + stars + '★)'); } catch (e) { log_('system', 'ERROR (Golden Knuckles)', String(e && e.stack || e)); }   // 🥇
    try { const up = farmCarryUp_(row, id); if (up) post_('🎒 ' + who_(row) + ' brings Farm items up to the Hill: ' + up + '.', 'shop'); } catch (e) { log_('system', 'ERROR (Farm items carry-up)', String(e && e.stack || e)); }   // 🌱 v4.35
    try { const hg = homegrown_(); hg[id] = { at: Date.now(), stars: stars }; sp.setProperty('HOMEGROWN', JSON.stringify(hg)); } catch (e) { }   // 🌱 Homegrown chip, for good
    try { sp.setProperty('PROMO_LAST', JSON.stringify({ name: norm_(dog.Discord), club: norm_(dog.Club), clubId: id, stars: stars, rank: bottom, at: Date.now() })); } catch (e) { }
    try { post_(promoBig_(dog, stars, bottom)); } catch (e) { }   // the big one, in the Hill feed
  });
  log_('system', ok ? '🌟 Farm promotion' : 'Farm call-up', dog.Discord + ' / ' + dog.Club + ' (' + id + ', ' + stars + '★)' + (ok ? ' → Hill #' + rank : ' (second club joined the Farm above ' + second + '★)'));
  post_(ok ? '🌟 **PROMOTED!** ' + who_(dog) + ' (' + stars + '★) held the Farm mound and moves up to **Hold the Hill at #' + rank + '**.' + (mineMain.length ? ' (' + esc_(dog.Discord) + ' now has ' + (mineMain.length + 1) + ' clubs on the Hill: this one came up through the Farm from ' + jn + '★.)' : '') + ' 🐕 The doghouse is open: Farm #1 moves in.'
    : '📣 **CALLED UP!** ' + who_(dog) + ' (' + stars + '★) held the Farm mound and graduates off the Farm. ' + esc_(dog.Discord) + ' already has a club on Hold the Hill, and a second one goes up only if it joined the Farm at ' + second + '★ or under (this one joined at ' + (jn != null ? jn + '★' : 'an unknown star level') + '). 🐕 Farm #1 moves into the doghouse.');
  farmDogAuto_();
  refreshFormChoices();
}
// 🌱 v4.35 (Slip, Dec 21: "Can only bring 3 of each item with your team from the farm"): a called-up club takes up to FARM_CARRY_UP of
// each Farm item to Hold the Hill (a Used row on the Farm, a Granted row on the Hill). The rest stay on the Farm. Returns '2 🥊 …, 1 …' or ''.
function farmCarryUp_(row, id) {
  return withLad_('farm', function () {
    if (!farmRules_()) return '';
    const Cf = cfg_(), n = farmCarry_(Cf), have = inventory_(Cf)[lc_(acct_(row.Email))] || {}, moved = [];
    Object.keys(have).forEach(function (k) {
      if (k === 'golden' || k === 'slot') return; const m = Math.min(n, have[k] || 0); if (m <= 0) return;
      for (let i = 0; i < m; i++) itemRow_(Cf, row, k, 'Used', '', '', 'Carried up to Hold the Hill (' + id + ')');
      withLad_('', function () { const C = cfg_(); for (let i = 0; i < m; i++) itemRow_(C, row, k, 'Granted', '', '', 'Carried up from the 🌱 Farm Hill (' + id + ')'); });
      moved.push(m + ' ' + itemLabel_(k));
    });
    return moved.join(', ');
  });
}
// 🎁 v4.44 (Slip, Dec 21: "New farm teams should come with a set of every item to use"): each club that joins the Farm gets one of every
// item as 🌱 Farm items (Granted rows, owner's Farm wallet), once per club per season (script property FARM_KIT_<season>). Returns the list or ''.
function farmKit_(p, C) {
  return withLad_('farm', function () {
    if (!farmRules_()) return '';
    C = cfg_(); if (!itemsOn_(C)) return '';
    const id = norm_(p.ClubID).replace(/\D/g, ''), k = 'FARM_KIT_' + String(C.SEASON).replace(/\W/g, '_'), sp = PropertiesService.getScriptProperties();
    let got = {}; try { got = JSON.parse(sp.getProperty(k) || '{}'); } catch (e) { }
    if (!id || got[id]) return '';
    got[id] = Date.now(); sp.setProperty(k, JSON.stringify(got));
    const keys = Object.keys(itemPrices_(C)).filter(function (x) { return x !== 'slot' && x !== 'golden' && x !== 'walk4' && ITEMS[x]; });
    keys.forEach(function (x) { itemRow_(C, p, x, 'Granted', '', '', 'Farm starter set (' + id + ')'); });
    return keys.map(function (x) { return itemLabel_(x); }).join(' · ');
  });
}
// 🌟 The big promotion post (Hill feed): a club comes up from the Farm with its 🥇 Golden Knuckles.
function promoBig_(p, stars, rank) {
  const pp = newsPic_('promo', { title: 'CALLED UP TO THE BIG HILL', right: stars + ' stars', big: norm_(p.Discord), note: norm_(p.Club) + ' held the Farm mound and outgrew it', plate: ['joins at', '#' + rank] });
  if (pp) return '# 🌟 CALLED UP TO THE BIG HILL! 🌟\n' + who_(p) + ' joins at **#' + rank + '**.\n🥇 **Golden Knuckles** come along: one charge at ♠️ the Ace from any spot, any time, and any win takes the hill.' + pp;
  return '# 🌟 CALLED UP TO THE BIG HILL! 🌟\n' +
    '## ' + who_(p) + ' · ' + stars + '★\n' +
    '🐕 Came up through the 🌱 **Farm Hill**, held the Farm mound, and outgrew it. **Welcome to Hold the Hill at #' + rank + '.**\n\n' +
    '🥇 **GOLDEN KNUCKLES** come with the promotion: one charge at ♠️ the Ace **from anywhere on the ladder, any time**, and **any win takes the hill**. No open mound to wait for, no margin to hit.\n' +
    '⚾ The whole climb just got a new name to watch. Ace, you\'ve been warned.';
}
// 📣 Call-ups: a Farm club that grows past FARM_MAX_STARS leaves the Farm (hourly, a few clubs at a time).
function farmCallUps_() {
  const C = cfg_(), max = farmMax_(C), sp = PropertiesService.getScriptProperties();
  const pt = players_(), ct = challenges_(), fm = farmStarsMap_();
  const act = pt.rows.filter(function (p) { return p.Status === 'Active' && hasRank_(p) && norm_(p.ClubID); });
  if (!act.length) return;
  let at = Number(sp.getProperty('FARM_CU_AT') || 0) % act.length;
  const pick = act.slice(at, at + 8).concat(at + 8 > act.length ? act.slice(0, at + 8 - act.length) : []).slice(0, Math.min(8, act.length));
  sp.setProperty('FARM_CU_AT', String(at + pick.length));
  const dog0 = act.find(function (p) { return Number(p.Rank) === 0; }); if (dog0 && pick.indexOf(dog0) < 0) pick.unshift(dog0);   // v3.83: the Farm Dog every time
  pick.forEach(function (p) { farmCheck1_(p, C, max, sp, ct, fm); });
  sp.setProperty('FARM_STARS', JSON.stringify(fm));
}
// One Farm club's star check: over the line → due for promotion (or called up). Returns its star read.
function farmCheck1_(p, C, max, sp, ct, fm) {
  {
    const st = clubStars_(norm_(p.ClubID)); if (!st || (st.src !== 'smallball' && st.src !== 'snapshot')) return st;
    fm[norm_(p.ClubID)] = st.stars;
    if (fineOf_(st) <= max || openFor_(ct, p.Email)) return;
    if (lc_(C.FARM_PROMOTE) !== 'false') {   // 🌟 7★+: promoted to Hold the Hill the next time it holds the Farm mound
      const due = farmDueMap_(); if (due[norm_(p.ClubID)]) return;
      due[norm_(p.ClubID)] = fineOf_(st); sp.setProperty('FARM_DUE', JSON.stringify(due));
      post_('🌟 ' + who_(p) + ' has grown to **' + fineOf_(st) + '★**, past the Farm\'s ' + max + '★ line. **Next time ' + esc_(norm_(p.Club)) + ' holds the Farm mound** (🐕 Farm Dog), it\'s promoted to the bottom of Hold the Hill.' + (Number(p.Rank) === 0 ? ' It holds it right now: the move happens at the next check.' : ''));
      return;
    }
    const pt2 = players_(), me = findBy_(pt2, p.Email); if (!me) return;
    const wasAce = ace_(pt2) === me;
    if (wasAce) endReign_('Called up');
    const pt3 = players_(), m3 = findBy_(pt3, p.Email);
    m3.Status = 'Called up'; m3.Rank = '';
    setLadder_(ladder_(pt3)); savePlayers_(pt3);
    log_('system', 'Farm call-up', m3.Discord + ' (' + st.stars + '★)');
    post_('📣 **CALLED UP!** ' + who_(m3) + ' has grown to **' + fineOf_(st) + '★**, past the Farm\'s ' + max + '★ line, and graduates from the Farm Hill' + (wasAce ? ' as the reigning 🐕 Farm Dog (the Farm mound is open: the commish crowns the next one)' : '') + '. Ready for Hold the Hill: register it on the Master Form (⛰️ Hold the Hill).');
    refreshFormChoices();
    return st;
  }
}
function doRegister_(sub, C) {
  if (isFarm_()) return doRegisterFarm_(sub, C);
  const f = sub.f;
  const pt = players_();
  if (farmReady_() && withLad_('farm', function () { return players_().rows.some(function (p) { return lc_(p.ClubID) === lc_(norm_(f[Q.CLUB_ID])) && p.Status === 'Active'; }); })) fail_('Club ' + norm_(f[Q.CLUB_ID]) + ' is on the Farm Hill. A club plays on one ladder.');
  // 🔁 v4.39/4.43: an owner already on Hold the Hill swapping in a 🌱 homegrown club (one that came up from the Farm, like Crez's Kingdom Keys)
  // keeps it on the Hill. Any other club at or under the Farm line still joins the Farm (owners can have several there; Slip, Dec 21: "I cant seem to join farm hill").
  const swapping = !!homegrown_()[norm_(f[Q.CLUB_ID]).replace(/\D/g, '')] && pt.rows.some(function (p) { return p.Status === 'Active' && lc_(acct_(p.Email)) === lc_(acct_(sub.email)); });
  if (farmReady_() && norm_(f[Q.CLUB_ID]) && !swapping) {   // Hold the Hill is for clubs above the Farm line: smaller clubs go to the Farm
    const st = clubStars_(norm_(f[Q.CLUB_ID]).replace(/\D/g, ''), f[Q.STARS]);
    if (st && fineOf_(st) <= farmMax_(C)) return withLad_('farm', function () { return doRegisterFarm_(sub, cfg_()); });
  }
  const discord = norm_(f[Q.DISCORD]);
  const did = norm_(f[Q.DISCORD_ID]).replace(/\D/g, '');
  const owner = norm_(f[Q.OWNER]);
  const club = norm_(f[Q.CLUB]);
  const clubId = norm_(f[Q.CLUB_ID]);
  if (!discord || !owner || !club || !clubId) fail_('Discord username, owner ID, club name and club ID are all required.');
  const rf = rafterOf_(clubId, C);
  if (rf) fail_('🏛️ ' + rf.club + ' is in the Rafters (Season ' + rf.season + ' champion) until Season ' + rf.back + '. Step on with a different club.');
  const exR = pt.rows.find(function (p) { return p.Status === 'Retired' && (lc_(p.Email) === lc_(sub.email) || (did && norm_(p.DiscordID).replace(/\D/g, '') === did) || lc_(p.OwnerID) === lc_(owner)); });
  if (exR) {   // 🏛️ their champion club is retired: back on the Hill with a new club, at the bottom
    if (pt.rows.some(function (p) { return p !== exR && lc_(p.ClubID) === lc_(clubId); })) fail_('Club ' + clubId + ' is already registered.');
    exR.Status = 'Active'; exR.Rank = ladder_(pt).length + 1; exR.Discord = discord; exR.OwnerID = owner; exR.Club = club; exR.ClubID = clubId; if (did) exR.DiscordID = did;
    writeRow_(pt, exR); trackClimb_([exR]);
    try { setStars_(exR, f[Q.STARS], 'form'); } catch (e) { }
    log_(sub.email, 'Register (after retirement)', discord + ' / ' + club + ' (' + clubId + ') at #' + exR.Rank);
    post_('🏛️ ' + who_(exR) + ' is back on the Hill with a new club, starting at **#' + exR.Rank + '**. The old champion watches from the Rafters.');
    refreshFormChoices(); return;
  }
  const ex = findBy_(pt, sub.email);
  // Back from the Farm (moved down, then called up): reactivate the old Hill row at the bottom of the ladder.
  if (ex && /moved to farm/i.test(ex.Status)) {
    ex.Status = 'Active'; ex.Rank = ladder_(pt).length + 1; ex.Discord = discord; ex.OwnerID = owner; ex.Club = club; ex.ClubID = clubId; if (did) ex.DiscordID = did;
    writeRow_(pt, ex); trackClimb_([ex]);
    try { setStars_(ex, f[Q.STARS], 'form'); } catch (e) { }
    log_(sub.email, 'Register (back from the Farm)', discord + ' / ' + club + ' (' + clubId + ') at #' + ex.Rank);
    post_('📣 ' + who_(ex) + ' is back on the Hill from the 🌱 Farm, starting at **#' + ex.Rank + '**.');
    refreshFormChoices(); return;
  }
  // 🎫 v4.03: an owner already on Hold the Hill adds another club with an Extra Hill Club slot from the 🛒 shop (2nd, 3rd…).
  const mineMain = pt.rows.filter(function (p) { return p.Status === 'Active' && lc_(acct_(p.Email)) === lc_(acct_(sub.email)); });
  if (mineMain.length) {
    const inv = inventory_(C), list = mineMain.map(function (p) { return norm_(p.Club) + ' ' + norm_(p.ClubID); }).join(', ');
    if (mineMain.some(function (p) { return lc_(p.ClubID) === lc_(clubId); })) fail_('Club ' + clubId + ' is already one of your clubs on Hold the Hill.');
    if (holds_(inv, sub.email, 'slot') < 1) {
      if (swapClub_(C, pt, mineMain, sub, did, owner, club, clubId, f)) return;   // 🔁 v4.33: no slot = swap your club
      const sp = itemsOn_(C) ? slotPrice_(C, sub.email, inv) : null;
      fail_('This Google account already has ' + (mineMain.length > 1 ? mineMain.length + ' clubs' : 'a club') + ' on Hold the Hill (' + list + '). ' +
        (slotsOff_(C) ? 'One club per owner on Hold the Hill (Extra Hill Clubs are turned off). Clubs 7.77★ and under can go on the 🌱 Farm Hill.' : sp ? 'Room for your ' + ordinal_(sp.n) + ' club is a 🎫 Extra Hill Club in the 🛒 Hill Shop (' + cb_(sp.price) + '). Buy one, then register this club again.' : 'That\'s the most clubs an owner can have there.'));
    }
    const back = pt.rows.find(function (p) { return lc_(p.ClubID) === lc_(clubId) && p.Status === 'Slot expired' && lc_(acct_(p.Email)) === lc_(acct_(sub.email)); });   // 🎫 v4.08: last season's extra club, back with a new slot
    if (!back && pt.rows.some(function (p) { return lc_(p.ClubID) === lc_(clubId); })) fail_('Club ' + clubId + ' is already registered.');
    if (pt.rows.some(function (p) { return lc_(acct_(p.Email)) !== lc_(acct_(sub.email)) && lc_(p.OwnerID) === lc_(owner); })) fail_('SmallBall owner ' + owner + ' is already registered to someone else.');
    if (back) {
      back.Status = 'Active'; back.Rank = ladder_(pt).length + 1; back.Club = club; back.OwnerID = owner; back.Wins = 0; back.Losses = 0; writeRow_(pt, back); trackClimb_([back]);
      itemRow_(C, back, 'slot', 'Used', '', '', 'Club ' + clubId);
      log_(sub.email, 'Register (🎫 extra club, back)', discord + ' / ' + club + ' (' + clubId + ') at #' + back.Rank);
      post_('🎫 ' + who_(back) + ' is back on the Hill at **#' + back.Rank + '** with an Extra Hill Club: ' + esc_(back.Discord) + ' now has **' + (mineMain.length + 1) + ' clubs** on Hold the Hill.');
      refreshFormChoices(); return;
    }
    const first = mineMain[0], rank2 = ladder_(pt).length + 1;
    const p2 = {
      Email: farmKey_(sub.email, clubId), Discord: norm_(first.Discord) || discord, DiscordID: norm_(first.DiscordID) || did, OwnerID: owner, Club: club, ClubID: clubId,
      Status: 'Active', Rank: rank2, Joined: now_(), Wins: 0, Losses: 0, CareerPts: 0, Defenses: 0, Reigns: 0, BestReignPts: 0,
    };
    appendObj_(SHEETS.PLAYERS, p2);
    trackClimb_([p2]);
    try { setStars_(p2, f[Q.STARS], 'form'); } catch (e) { }
    itemRow_(C, p2, 'slot', 'Used', '', '', 'Club ' + clubId);
    log_(sub.email, 'Register (🎫 extra club)', discord + ' / ' + club + ' (' + clubId + ') at #' + rank2);
    post_('🎫 ' + who_(p2) + ' steps onto the Hill at **#' + rank2 + '** with an Extra Hill Club: ' + esc_(p2.Discord) + ' now has **' + (mineMain.length + 1) + ' clubs** on Hold the Hill.');
    refreshFormChoices(); return;
  }
  if (ex) fail_('This Google account is already registered as ' + ex.Discord + ' (' + ex.Club + '). One club per owner, unless you buy a 🎫 Extra Hill Club in the 🛒 Hill Shop.');
  if (pt.rows.some(function (p) { return lc_(p.Discord) === lc_(discord); })) fail_('The Discord name "' + discord + '" is already registered.');
  if (pt.rows.some(function (p) { return lc_(p.OwnerID) === lc_(owner); })) fail_('SmallBall owner ' + owner + ' already has a declared club. One club per owner.');
  if (pt.rows.some(function (p) { return lc_(p.ClubID) === lc_(clubId); })) fail_('Club ' + clubId + ' is already registered.');
  const rank = ladder_(pt).length + 1;
  const p = {
    Email: sub.email, Discord: discord, DiscordID: did, OwnerID: owner, Club: club, ClubID: clubId,
    Status: 'Active', Rank: rank, Joined: now_(), Wins: 0, Losses: 0, CareerPts: 0, Defenses: 0, Reigns: 0, BestReignPts: 0,
  };
  appendObj_(SHEETS.PLAYERS, p);
  trackClimb_([p]);
  try { setStars_(p, f[Q.STARS], 'form'); } catch (e) { }
  log_(sub.email, 'Register', discord + ' / ' + club + ' (' + clubId + ') at #' + rank);
  post_('🆕 ' + who_(p) + ' steps onto the Hill at **#' + rank + '**.');
  refreshFormChoices();
}

function doChallenge_(sub, C) {
  const pt = players_();
  const ct = challenges_();
  lockIfOver_(C);
  const me = activeMe_(pt, sub.email);
  { const L = chargeLock_(me); if (L) fail_(chargeLockMsg_(L)); }   // 🔒 v4.06
  const mine = openFor_(ct, me.Email);
  if (mine) fail_('You already have an open challenge (' + mine.ID + ', ' + mine.Status + '). One at a time.');
  const gold = !isFarm_() && itemKeyOf_(sub.f[Q.USE_ITEM]) === 'golden' && isAceChoice_(norm_(sub.f[Q.OPPONENT]));   // 🥇 from anywhere, any time
  const resting = gold ? null : restUntil_(me.Email);
  if (resting) fail_('🩹 You are still recovering from your last charge at the Ace. You can charge again after ' + Utilities.formatDate(resting, 'America/New_York', 'EEE h:mm a') + ' ET.');
  const ace = ace_(pt);
  if (ace === me) fail_('The Ace defends the hill and does not issue challenges.');
  const revengeOpen = !!C.STATE_REVENGE_EX_ACE;
  const exAce = revengeOpen ? lc_(C.STATE_REVENGE_EX_ACE) : '';
  if (revengeOpen && lc_(me.Email) === exAce) fail_("You have the Ace's Revenge pending. Declare it, or wait for the window to close, before issuing ladder challenges.");

  const choice = norm_(sub.f[Q.OPPONENT]);
  const pick = itemKeyOf_(sub.f[Q.USE_ITEM]);
  let type, opp, need = 1, gap = 0, viaBell = false, wj = false;
  if (isAceChoice_(choice)) {
    if (!ace) fail_(isFarm_() ? '🐕 The doghouse is empty: there is no Farm Dog right now. The commish will crown one.' : 'There is no Ace right now. The commish will crown one.');
    if (heavy_(me) && Number(me.Rank) !== 1) fail_(HEAVY_ACE_ + ' ' + norm_(me.Club) + ' is #' + me.Rank + '.');
    const openTo = moundOpenTo_(C), B = bellState_(C);
    if (Number(me.Rank) > openTo && !gold) {
      if (B.open && !B.used && !B.shield) viaBell = true;
      else fail_('The mound is open to ' + (openTo === 1 ? 'the #1 contender only' : '#1–#' + openTo) + ' right now. You are #' + me.Rank + '. ' + moundNext_(C) +
        (B.open && B.used ? ' 🔔 The Bell rang, but someone already answered it.' : ''));
    }
    if (ct.rows.some(function (c) { return c.Type !== 'Ladder' && OPEN.indexOf(c.Status) >= 0; })) fail_('Someone is already charging the mound. Wait for that fight to settle.');
    if (revengeOpen) fail_("The Ace's Revenge is pending. Title challenges reopen once it is settled.");
    { const S = !isFarm_() ? aarGet_('AAR') : null; if (S && S.phase !== 'forming') fail_('🗡️ The Ajax Assassins Rule is underway: the Ace is taken until the gang is done.');
      // 🗡️ A gang that has started gets first crack: title shots wait until it fills, calls it off, or the hold runs out.
      if (S && S.phase === 'forming' && S.members.length) { const A0 = aarCfg_(C), until = new Date(S.startedAt || S.opened).getTime() + A0.hold * 3600e3;
        if (A0.hold > 0 && now_().getTime() < until) fail_('🗡️ A gang is forming on the Ace (' + aarNames_(players_(), S.members) + '), so title shots wait until it fills or calls it off, at the latest ' + ts_(new Date(until)) + '. Want in on the gang instead? `/gang`'); } }
    if (sameOwner_(me, ace)) fail_('♠ The Ace is your own club (' + norm_(ace.Club) + ' ' + norm_(ace.ClubID) + '). You can\'t charge your own club.');
    type = 'Title'; opp = ace;
  } else {
    // The exact club label first (an owner can have several Farm clubs), then the Discord name, then the old "rank · name" labels.
    opp = pt.rows.find(function (p) { return lc_(oppLabel_(p)) === lc_(choice); }) ||
      pt.rows.find(function (p) { return lc_(oppLabelOld_(p)) === lc_(choice); }) ||
      pt.rows.find(function (p) { return lc_(p.Discord) === lc_(choice); }) ||
      pt.rows.find(function (p) { return lc_(choice.split(' · ')[1] || '') === lc_(p.Discord); });
    if (!opp || opp.Status !== 'Active') fail_('Opponent "' + choice + '" was not found or is not active.');
    if (opp === me) fail_("You can't challenge yourself.");
    if (sameOwner_(me, opp)) fail_(norm_(opp.Club) + ' (' + norm_(opp.ClubID) + ') is your own club. You can\'t charge your own club: pick someone else.');
    if (opp === ace) fail_('To challenge the Ace, choose the ♠ THE ACE option.');
    if (revengeOpen && lc_(opp.Email) === exAce) fail_("The dethroned Ace can't be challenged while their Ace's Revenge window is open.");
    gap = Number(me.Rank) - Number(opp.Rank);
    if (gap < 1) fail_('You can only challenge players ranked above you (you are #' + me.Rank + ', they are #' + opp.Rank + ').');
    if (gap > 1 && heavy_(me)) fail_(HEAVY_LAD_ + ' ' + norm_(me.Club) + ' is #' + me.Rank + ', so #' + (Number(me.Rank) - 1) + ' only.');
    { const sh = shieldUntil_(opp); if (sh) fail_('🛡️ ' + norm_(opp.Discord) + ' has a Shield up: nobody can charge them until ' + ts_(sh) + '.'); }   // 🛒 v4.48
    { const W = niGet_('WALKS'), w = W[lc_(opp.Email)];   // 🚶 v4.48: walked before the charge even starts
      if (w && w[lc_(me.Email)] && !gold) { delete w[lc_(me.Email)]; niSet_('WALKS', W); walkPerks_(C, me, opp); return; } }
    wj = walkJump_(me) && !heavy_(me);
    const jumping = (pick === 'jump' || pick === 'jumpplus') && itemsOn_(C) && gap === Number(C.CHALLENGE_REACH) + 1;
    if (gap > Number(C.CHALLENGE_REACH) + (wj ? 1 : 0) && !jumping) fail_((gap === Number(C.CHALLENGE_REACH) + 1 && itemsOn_(C) ? '🪜 A Ladder Jump gets you one spot further. ' : '') + 'You can challenge up to ' + C.CHALLENGE_REACH + ' spots above you (you are #' + me.Rank + ', they are #' + opp.Rank + ').');
    type = 'Ladder';
    need = needFor_(gap);
  }
  const theirs = openFor_(ct, opp.Email);
  if (theirs) fail_(opp.Discord + ' is already in an open challenge. Try again once it is settled.');
  let mullFree = false;
  if (type === 'Title') { try { const m = JSON.parse(PropertiesService.getScriptProperties().getProperty('MULLIGAN_FREE' + (isFarm_() ? '_FARM' : '')) || '{}'); mullFree = (m[lc_(me.Email)] || 0) > Date.now(); } catch (e) { } }
  const cool = mullFree || gold ? null : inCooldown_(me.Email, opp.Email, C);
  if (cool) fail_('You and ' + opp.Discord + ' played recently. Rematch allowed after ' + cool.toUTCString() + '.');

  let ms = null, os = null;
  try { ms = starsOf_(me); os = starsOf_(opp); } catch (e) { }
  const starGap = ms != null && os != null ? Math.max(0, os - ms) : 0, fullNeed = need;
  if (type === 'Ladder' && starGap) need = Math.max(1, need - starGap);
  const needBefore = need, IT = chargeItems_(C, me, opp, type, gap, need, pick, sub.f[Q.CALL]);   // 🛒 Club Bucks items (may buy on the spot)
  need = IT.need;
  if (viaBell) need = Math.max(need, Number(C.BELL_MARGIN) || 3);   // 🔔 the Bell's margin; items can't go under it
  const deadline = hoursFrom_(now_(), C.MATCH_HOURS);
  const note = [Number(C.SANTA_GIFTS) > 0 ? '🎅 Santa' : '', viaBell ? '🔔 Bell' : '', need > 1 ? 'Must win by ' + need + '+' : '', ms != null && os != null ? 'Stars ' + ms + 'v' + os : '', IT.notes.length ? 'Items ' + IT.notes.join(' ') : ''].filter(Boolean).join(' · ');
  const c = newChallenge_(ct, type, 'Accepted', me, opp, deadline, note);
  if (viaBell) setCfg_('STATE_BELL_USED', c.ID);
  useItems_(C, IT.used, c.ID);
  if (shieldDrop_(me)) post_('🛡️ ' + esc_(me.Discord) + ' charges, so their Shield comes down.');   // 🛒 v4.48: no hiding and swinging
  if (wj && type === 'Ladder') { const J = niGet_('WALKJUMP'); delete J[lc_(me.Email)]; niSet_('WALKJUMP', J); }
  const itemTxt = IT.post.length ? '\n' + IT.post.join('\n') + (need !== needBefore || IT.notes.length ? ' ' + esc_(me.Discord) + ' needs ' + (need > 1 ? '**' + need + '+ runs**' : '**any win**') + '.' : '') : '';
  log_(sub.email, 'Challenge', c.ID + ' ' + type + ': ' + me.Discord + ' → ' + opp.Discord + (IT.notes.length ? ' (items ' + IT.notes.join(' ') + ')' : ''));
  const lineTxt = openLine_(c, me, opp, C);
  try { if (bookOn_(C)) { const Lc = readTable_(SHEETS.LINES).rows.filter(function (x) { return x.ChallengeID === c.ID; })[0]; betsClosedPost_(c, me, opp, Lc); } } catch (e) { }
  try { potTick_(true); } catch (e) { }
  try { chargeArt_(c, me, opp, { type: type, gap: gap, need: need, fullNeed: fullNeed, needBefore: needBefore, starGap: starGap, ms: ms, os: os, viaBell: viaBell, IT: IT, deadline: deadline }); } catch (e) { CHARGE_ART_ = null; log_('system', 'ERROR (🃏 matchup graphic)', String(e && e.stack || e)); }
  if (type === 'Title') {
    post_('👑 **' + esc_(me.Discord).toUpperCase() + ' CHARGES THE MOUND!**\n> ⚔️ ' + line_(me, true) + ' · ' + (gold ? 'from #' + me.Rank + ', with the 🥇 GOLDEN KNUCKLES' : Number(me.Rank) === 1 ? '#1 contender' : viaBell ? 'from #' + me.Rank + ', answering 🔔 THE BELL' : 'from #' + me.Rank + ', through the open mound') + '\n> ♠️ ' + line_(opp, true) + ' · the Ace\n' +
      nm_(me) + ' is coming for the hill.' + (viaBell ? ' 🔔 Bell rules: win by **' + need + '+** to take the hill; a smaller win makes ' + esc_(me.Discord) + ' the **#1 contender**.' : '') + itemTxt + '\n🎯 **' + esc_(me.Discord) + ', start a BigLeague game vs ' + clubIdTxt_(opp) + ' (' + esc_(opp.Club) + ') within the hour.** You\'re the visitor. Nothing to report: the Hill finds it.' + ' Deadline ' + ts_(deadline) + '.' + startLine_(me, opp) + lineTxt);
  } else {
    post_('🥊 **New charge** · #' + me.Rank + ' charges #' + opp.Rank + '\n> ⚔️ ' + line_(me, true) + ' · #' + me.Rank + '\n> 🛡️ ' + line_(opp, true) + ' · #' + opp.Rank + '\nBenches clear. ' +
      (ms != null && os != null ? '(' + starTag_(ms) + ' vs ' + starTag_(os) + ') ' : '') +
      (starGap && fullNeed > need ? '🗡️ Giant Killer rule: down ' + starGap + '★, so ' + esc_(me.Discord) + ' needs ' + (need > 1 ? 'only **' + need + '+ runs**' : '**any win**') + ' instead of ' + fullNeed + '+. ' :
        needBefore > 1 ? 'Reaching ' + (Number(me.Rank) - Number(opp.Rank)) + ' spots up, ' + esc_(me.Discord) + ' must win by **' + needBefore + '+ runs** to climb. ' : '') + itemTxt +
      '\n🎯 **' + esc_(me.Discord) + ', start a BigLeague game vs ' + clubIdTxt_(opp) + ' (' + esc_(opp.Club) + ') within the hour.** You\'re the visitor. Nothing to report: the Hill finds it.' + ' Deadline ' + ts_(deadline) + '.' + startLine_(me, opp) + lineTxt);
  }
}

function allowedKinds_(C) { return norm_(C.ALLOWED_KINDS).toLowerCase().split(/[\s,]+/).filter(Boolean); }

// One step: the game ID, its type and the score. The first report locks in the game ID ("first game counts":
// one game per challenge); the other player's report has to name the same game. Matching scores settle it.
function doReport_(sub, C) {
  const pt = players_();
  const ct = challenges_();
  const me = activeMe_(pt, sub.email);
  const c = openFor_(ct, me.Email);
  if (!c) fail_('You have no open challenge.');
  if (c.Status === 'Review') fail_('This challenge is with the commish for review.');
  if (/Auto-detected/.test(String(c.Notes))) fail_('Already done: game ' + c.GameID + ' was picked up from SmallBall automatically. The result posts once it has aired.');
  const gid = norm_(sub.f[Q.GAME_ID]).replace(/[\s#]+/g, '');
  if (!/^\d+$/.test(gid)) fail_('SmallBall game IDs are numbers (for example 6496). Copy it from the game list.');
  const kind = KINDS[norm_(sub.f[Q.KIND])] || '';
  if (allowedKinds_(C).indexOf(kind) < 0) fail_('That game type does not count in Hold the Hill. Allowed: ' + allowedKinds_(C).join(', ') + '.');
  let my = norm_(sub.f[Q.MY_RUNS]), op = norm_(sub.f[Q.OPP_RUNS]);
  if (!/^\d+$/.test(my) || !/^\d+$/.test(op)) fail_('Runs must be whole numbers.');
  const chP = findBy_(pt, c.Challenger), dfP = findBy_(pt, c.Defender);
  const official = chP && dfP && norm_(chP.ClubID) && norm_(dfP.ClubID) ? checkGame_(gid, chP, dfP) : null;
  if (official && official.away_runs != null && official.home_runs != null) {   // SmallBall's own score wins over what was typed (v3.80: once it shows it)
    if (allowedKinds_(C).indexOf(official.kind) < 0) fail_('Game ' + gid + ' is a ' + official.kind + ' game on SmallBall, which does not count in Hold the Hill.');
    const meCh = lc_(c.Challenger) === lc_(me.Email);
    my = String(meCh ? official.away_runs : official.home_runs); op = String(meCh ? official.home_runs : official.away_runs);
  }
  if (!c.GameID) {
    const usedC = ct.rows.some(function (x) { return x !== c && norm_(x.GameID) === gid; });
    const usedM = readTable_(SHEETS.MATCHES).rows.some(function (m) { return norm_(m.GameID) === gid; });
    if (usedC || usedM) fail_('Game ' + gid + ' has already been used. Every challenge needs its own game.');
    c.GameID = gid; c.GameKind = kind; c.FirstReport = now_(); c.Status = 'Started';
  } else if (norm_(c.GameID) !== gid) {
    c.Status = 'Review';
    c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'Players reported different games: ' + c.GameID + ' and ' + gid;
    writeRow_(ct, c);
    post_('⚠️ ' + esc_(c.ChallengerName) + ' and ' + esc_(c.DefenderName) + ' reported different game IDs. The commish will review.');
    return;
  }
  const isCh = lc_(c.Challenger) === lc_(me.Email);
  const score = isCh ? my + '-' + op : op + '-' + my; // always challenger-defender
  if (isCh) c.ChallengerReport = score; else c.DefenderReport = score;
  const other = parseScore_(isCh ? c.DefenderReport : c.ChallengerReport);
  log_(sub.email, 'Report', c.ID + ' game ' + gid + ' ' + score + ' (challenger-defender)');
  if (!other) {
    writeRow_(ct, c);
    const opp = findBy_(pt, isCh ? c.Defender : c.Challenger);
    if (isCh) {
      // The challenger's report is enough. It settles once the game has aired (POST_DELAY_MINUTES), unless the
      // defender reports a different score before then, which sends it to the commish.
      const at = hoursFrom_(new Date(c.FirstReport || now_()), num_(C.POST_DELAY_MINUTES) / 60);
      post_('🎲 ' + tag_(me) + ' reported game ' + gameLink_(gid) + ' vs ' + tag_(opp) + '. The result posts once it has aired, ' + rel_(at) +
        '. ' + esc_(opp.Discord) + ', only report it if the score is wrong. (No score here: no spoilers.)');
    } else {
      post_('🎲 ' + tag_(me) + ' reported game ' + gameLink_(gid) + ' vs ' + tag_(opp) + '. ' + esc_(opp.Discord) + ', as the challenger, your report settles it: report it by ' + ts_(c.Deadline) + '.');
    }
    return;
  }
  const mine = parseScore_(score);
  if (other[0] === mine[0] && other[1] === mine[1]) {
    writeRow_(ct, c);
    finalize_(ct, c, mine[0], mine[1], 'auto');
  } else {
    c.Status = 'Review';
    c.Notes = 'Scores disagree: challenger says ' + c.ChallengerReport + ', defender says ' + c.DefenderReport;
    writeRow_(ct, c);
    post_('⚠️ Score reports for ' + esc_(c.ChallengerName) + ' vs ' + esc_(c.DefenderName) + ' (game ' + gameLink_(c.GameID) + ') do not match. The commish will review.');
  }
}

function doRevenge_(sub, C) {
  const pt = players_();
  const ct = challenges_();
  const me = activeMe_(pt, sub.email);
  lockIfOver_(C);
  { const L = chargeLock_(me); if (L) fail_(chargeLockMsg_(L)); }   // 🔒 v4.06
  if (!C.STATE_REVENGE_EX_ACE || lc_(C.STATE_REVENGE_EX_ACE) !== lc_(me.Email)) fail_("You don't have an Ace's Revenge available.");
  if (!C.STATE_REVENGE_DEADLINE) fail_("You've already declared the Ace's Revenge.");
  if (new Date(C.STATE_REVENGE_DEADLINE) < now_()) fail_("Your Ace's Revenge window has closed.");
  const ace = ace_(pt);
  if (!ace) fail_('There is no Ace to challenge.');
  if (openFor_(ct, me.Email)) fail_('You already have an open challenge.');
  if (openFor_(ct, ace.Email)) fail_('The Ace is in an open challenge. Contact the commish.');
  const deadline = hoursFrom_(now_(), C.MATCH_HOURS);
  const c = newChallenge_(ct, 'Revenge', 'Accepted', me, ace, deadline, 'Must win by more than ' + C.STATE_REVENGE_MARGIN);
  setCfg_('STATE_REVENGE_DEADLINE', '');
  log_(sub.email, 'Revenge declared', c.ID);
  post_("🔥 **THE ACE'S REVENGE!** " + who_(me) + ' wants the hill back from ' + who_(ace) + '. ' +
    esc_(me.Discord) + ' must win by **more than ' + C.STATE_REVENGE_MARGIN + '** run(s).\n🎯 **Start a BigLeague game vs ' + clubIdTxt_(ace) + ' (' + esc_(ace.Club) + ') within the hour.** You\'re the visitor. Deadline ' + ts_(deadline) + '.' + openLine_(c, me, ace, C));
}

// ───────────────────────────── Finalizing a result ─────────────────────────────

function finalize_(ct, c, cr, dr, source) {
  const C = cfg_();
  const pt = players_();
  const ch = findBy_(pt, c.Challenger);
  const df = findBy_(pt, c.Defender);
  if (!ch || !df) fail_('Player record missing for challenge ' + c.ID);
  const forfeit = source === 'forfeit';
  if (c.Type === 'Gauntlet' || c.Type === 'Playoff') return aarResult_(ct, c, cr, dr, forfeit ? 'void' : cr === dr ? 'tie' : 'game', source);
  if (!forfeit && cr === dr) return tie_(ct, c, cr, source, C, pt, ch, df);
  const chWins = forfeit ? true : cr > dr;
  const W = chWins ? ch : df, L = chWins ? df : ch;
  const margin = forfeit ? '' : Math.abs(cr - dr);
  const scoreTxt = forfeit ? 'by forfeit' : Math.max(cr, dr) + '-' + Math.min(cr, dr);
  const lad = ladder_(pt);
  const extra = [];
  let outcome = '', points = 0, headline = '', reignEnd = '';

  if (c.Type === 'Ladder') {
    const defRank = Number(df.Rank);
    const need = needOf_(c);
    if (chWins && !forfeit && margin < need) {
      outcome = 'Won by ' + margin + ', needed ' + need + '+: no change';
      headline = '😤 ' + nm_(ch) + ' beats ' + nm_(df) + ' ' + scoreTxt + ' but needed to win by **' + need + '+** reaching that high. ' +
        nm_(df) + ' keeps **#' + defRank + '**. Nobody moves.';
    } else if (chWins && Number(ch.Rank) < defRank) {   // another result already moved them past each other
      outcome = 'Won, already above: no change';
      headline = '📈 ' + nm_(ch) + ' beats ' + nm_(df) + ' ' + scoreTxt + '. Other results already put ' + nm_(ch) + ' above them, so nobody moves.';
    } else if (chWins) {
      insertAt_(lad, ch, defRank);
      outcome = ch.Discord + ' takes #' + defRank;
      headline = '📈 ' + nm_(ch) + ' beats ' + nm_(df) + ' ' + scoreTxt + ' and climbs to **#' + defRank + '**.';
    } else {
      const N0 = String(c.Notes || ''), bench = /🩹/.test(N0), cur0 = lad.indexOf(ch) + 1;
      let fell = bench ? 0 : lossDrop_(lad, ch, defRank, C);   // 🩹 v4.48 Bench Insurance: no drop
      const reached = Math.max(1, cur0 - defRank);
      const more = (/🎲/.test(N0) ? 1 : 0) + (/🪤/.test(N0) ? niRule_(C, 'trap') : 0);   // 🎲 Double or Nothing, 🪤 Trap Card
      if (more && cur0 > 0) { const to = Math.min(lad.length, lad.indexOf(ch) + 1 + more); insertAt_(lad, ch, to); fell = to - cur0; }
      if (bench) extra.push('🩹 **Bench Insurance** pays out: ' + esc_(ch.Discord) + (/🪤/.test(N0) ? ' is covered for the normal drop, but the 🪤 trap still bites.' : ' doesn\'t drop.'));
      if (/🪤/.test(N0)) extra.push('🪤 **The trap snaps shut!** ' + esc_(df.Discord) + '\'s Trap Card costs ' + esc_(ch.Discord) + ' ' + niRule_(C, 'trap') + ' extra spots.');
      if (/🎲/.test(N0)) extra.push('🎲 **Nothing.** Double or Nothing costs ' + esc_(ch.Discord) + ' an extra spot.');
      outcome = df.Discord + ' holds #' + defRank + (fell ? ' · ' + ch.Discord + ' drops ' + fell : '');
      headline = '🧱 ' + nm_(df) + ' holds **#' + defRank + '**, beating ' + nm_(ch) + ' ' + scoreTxt + '.' +
        (fell ? ' ' + esc_(ch.Discord) + ' reached ' + (reached === 1 ? '' : reached + ' spots ') + 'up and drops **' + fell + ' spot' + (fell === 1 ? '' : 's') + '** to **#' + (lad.indexOf(ch) + 1) + '**.' : '');
    }
    setLadder_(lad);
  } else if (c.Type === 'Title') {
    const rt = readTable_(SHEETS.REIGNS);
    const reign = currentReign_(rt);
    if (!reign) fail_('No active reign on file. The commish should crown the Ace again.');
    const tNeed = needOf_(c), isBell = /🔔 Bell/.test(String(c.Notes || ''));
    if (isBell && chWins && !forfeit && margin < tNeed) {   // 🔔 a Bell win that's too small: #1 contender, the Ace keeps the hill
      if (Number(ch.Rank) !== 1) { removeFrom_(lad, ch); insertAt_(lad, ch, 1); }
      setLadder_(lad);
      const dk = holdDefense_(df, C); if (dk) { points = dk.pts; if (dk.note) extra.push(dk.note); }   // ♠️ v4.21
      outcome = 'Bell: won by ' + margin + ', needed ' + tNeed + '+: #1 contender' + (dk ? ' · Defense #' + dk.n + ' (+' + dk.pts + ')' : '');
      headline = '🔔 ' + nm_(ch) + ' answers the Bell and beats ' + nm_(df) + ' ' + scoreTxt + '! Not by **' + tNeed + '+**, so ♠️ ' + nm_(df) +
        ' keeps the hill, but ' + esc_(ch.Discord) + ' jumps to **#1 contender**.' + defTxt_(dk);
    } else if (chWins && !forfeit && margin < tNeed) {   // 🥊 Brass Knuckles on the Ace: a win that's too small is a failed charge
      aceLoss_(lad, ch, c, C, extra);
      setLadder_(lad);
      const dk = holdDefense_(df, C); if (dk) { points = dk.pts; if (dk.note) extra.push(dk.note); }   // ♠️ v4.21
      outcome = 'Won by ' + margin + ', needed ' + tNeed + '+: the Ace holds' + (dk ? ' · Defense #' + dk.n + ' (+' + dk.pts + ')' : '');
      headline = '🥊 ' + nm_(ch) + ' beats ' + nm_(df) + ' ' + scoreTxt + ' but needed to win by **' + tNeed + '+** through the Brass Knuckles. ' +
        '♠️ ' + nm_(df) + ' keeps the hill.' + defTxt_(dk);
    } else if (!chWins) {
      const n = num_(reign.Defenses) + 1;
      points = reward_(n, C);
      const before = num_(reign.ReignPts);
      reign.Defenses = n;
      reign.ReignPts = before + points;
      writeRow_(rt, reign);
      df.CareerPts = num_(df.CareerPts) + points;
      df.Defenses = num_(df.Defenses) + 1;
      df.BestReignPts = Math.max(num_(df.BestReignPts), reign.ReignPts);
      aceLoss_(lad, ch, c, C, extra);
      setLadder_(lad);
      outcome = 'Defense #' + n + ' (+' + points + ')';
      headline = '♠️ **The Ace holds the hill!** ' + nm_(df) + ' beats ' + nm_(ch) + ' ' + scoreTxt +
        '. Defense #' + n + ', **+' + points + '** pts (reign total ' + reign.ReignPts + ').';
      if (isBell) {
        const bounty = Number(C.BELL_BOUNTY) || 0, sh = hoursFrom_(now_(), Number(C.BELL_SHIELD_HOURS) || 0);
        if (bounty) ledger_(C, df, bounty, '🔔 Bell defense bounty (' + c.ID + ')');
        setCfg_('STATE_BELL_SHIELD', sh.toISOString());
        extra.push('🔔 Bell defense: ' + (bounty ? '**+' + cb_(bounty) + '** bounty, and ' : '') + '🛡️ no Bell rings again until ' + ts_(sh) + '.');
      }
      if (before < C.REVENGE_THRESHOLD && reign.ReignPts >= C.REVENGE_THRESHOLD) {
        extra.push('🛡️ ' + esc_(df.Discord) + ' has passed ' + C.REVENGE_THRESHOLD + " reign points and earned the **Ace's Revenge** if dethroned.");
      }
    } else {
      const oldPts = num_(reign.ReignPts), od = num_(reign.Defenses); reignEnd = od + (od === 1 ? ' defense, ' : ' defenses, ') + oldPts + ' pts';
      reign.End = now_();
      reign.EndedBy = forfeit ? 'Forfeit to ' + ch.Discord : ch.Discord;
      writeRow_(rt, reign);
      removeFrom_(lad, ch);
      ch.Rank = 0;
      const ko = !forfeit && /💥/.test(String(c.Notes || '')) && margin >= 4;   // 💥 Knockout Punch: the old Ace goes to the bottom
      // 🥊 v3.99 (Slip, Dec 15): an Ace wearing Brass Knuckles only falls half the ladder on a Knockout Punch (rounded down the ladder, never above the usual ex-Ace spot).
      const koGuard = ko && /🥊/.test(String(c.Notes || '')), koSpot = koGuard ? Math.max(Number(C.EX_ACE_RANK) || 3, Math.ceil((lad.length + 1) / 2)) : lad.length + 1;
      insertAt_(lad, df, ko ? koSpot : C.EX_ACE_RANK);
      setLadder_(lad);
      const cb = startReign_(ch, false, C, true); if (cb) extra.push(cb);
      if (ko) extra.push('💥 **KNOCKOUT!** ' + esc_(ch.Discord) + "'s Knockout Punch lands by " + margin + ': ' + esc_(df.Discord) +
        (koGuard ? "'s 🥊 Brass Knuckles soften the blow: they fall halfway down the ladder to **#" + (lad.indexOf(df) + 1) + '**, with no Ace\'s Revenge.' : ' drops to the bottom of the ladder, with no Ace\'s Revenge.'));
      else if (/💥/.test(String(c.Notes || '')) && !forfeit) extra.push('💥 The Knockout Punch needed a 4+ run win. ' + esc_(df.Discord) + ' stays on their feet.');
      if (/💰/.test(String(c.Notes || ''))) { const bb = Math.max(250, Math.round(reignChainPts_(rt, reign) * 2.5));   /* ₵ v4.32: ×10 */ ledger_(C, ch, bb, '💰 Bounty Hunter (' + c.ID + ')'); extra.push('💰 **Bounty collected:** ' + esc_(ch.Discord) + ' pockets **' + cb_(bb) + '** from the old reign.'); }
      outcome = forfeit ? 'Takes the hill by forfeit' : 'Takes the hill';
      headline = '👑 **NEW ACE!** ' + nm_(ch) + ' takes the hill from ' + nm_(df) + ' ' + scoreTxt + '. ' +
        esc_(df.Discord) + "'s reign ends at " + num_(reign.Defenses) + ' defense(s), ' + oldPts + ' pts.';
      if (!forfeit && !ko && oldPts >= C.REVENGE_THRESHOLD) {
        const dl = hoursFrom_(now_(), C.REVENGE_DECLARE_HOURS);
        setCfg_('STATE_REVENGE_EX_ACE', df.Email);
        setCfg_('STATE_REVENGE_MARGIN', String(margin));
        setCfg_('STATE_REVENGE_DEADLINE', dl.toISOString());
        extra.push('🔥 ' + tag_(df) + " has earned the **Ace's Revenge**: declare it by " + ts_(dl) +
          ' and win by more than ' + margin + ' to take the hill back.');
      }
    }
    setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
  } else if (c.Type === 'Revenge') {
    const need = num_(C.STATE_REVENGE_MARGIN);
    if (chWins && margin > need) {
      const r = endReign_("Ace's Revenge by " + ch.Discord);
      removeFrom_(lad, ch);
      ch.Rank = 0;
      insertAt_(lad, df, 1);
      setLadder_(lad);
      const cb = startReign_(ch, true, C, true); if (cb) extra.push(cb);
      outcome = "Ace's Revenge: reclaims the hill";
      headline = "🔥 **THE ACE'S REVENGE!** " + nm_(ch) + ' beats ' + nm_(df) + ' ' + scoreTxt +
        ' and takes the hill back. A new reign begins.';
    } else {
      aceLoss_(lad, ch, c, C, extra);
      setLadder_(lad);
      const dk = holdDefense_(df, C); if (dk) { points = dk.pts; if (dk.note) extra.push(dk.note); }   // ♠️ v4.21
      outcome = (chWins ? 'Revenge fell short (won by ' + margin + ', needed more than ' + need + ')' : 'Revenge denied') + (dk ? ' · Defense #' + dk.n + ' (+' + dk.pts + ')' : '');
      headline = (chWins
        ? '😤 ' + nm_(ch) + ' wins ' + scoreTxt + ' but needed to win by more than ' + need + '. ' + nm_(df) + ' keeps the hill.'
        : '♠️ ' + nm_(df) + ' turns back the revenge, ' + scoreTxt + ', and keeps the hill.') + defTxt_(dk);
    }
    clearRevenge_();
    setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
  }

  if (!forfeit && /🎅/.test(String(c.Notes || '')) && (c.Type === 'Ladder' || c.Type === 'Title')) try { const sg = santaGifts_(C, ch, 2); if (sg) extra.push(sg); } catch (e) { log_('system', 'ERROR (🎅 Santa)', String(e && e.stack || e)); }   // 🎅 v4.70
  if (chWins && !forfeit && (c.Type === 'Ladder' || c.Type === 'Title')) try {   // 🛒 v4.48 🎯 Called Shot, 🎲 Double or Nothing
    const N1 = String(c.Notes || ''), cs = /🎯(\d)/.exec(N1);
    if (cs && margin >= Number(cs[1])) { const bb = Number(cs[1]) * niRule_(C, 'called'); ledger_(C, ch, bb, '🎯 Called Shot (' + c.ID + ')'); extra.push('🎯 **CALLED IT!** ' + esc_(ch.Discord) + ' called ' + cs[1] + '+ and won by ' + margin + ': **+' + cb_(bb) + '**.'); }
    else if (cs) extra.push('🎯 ' + esc_(ch.Discord) + ' called ' + cs[1] + '+ and won by ' + margin + '. No bonus this time.');
    if (/🎲/.test(N1) && /take/i.test(outcome)) { const bb = niRule_(C, 'double') + (playBucks_(C).win || 0); ledger_(C, ch, bb, '🎲 Double or Nothing (' + c.ID + ')'); extra.push('🎲 **DOUBLE!** ' + esc_(ch.Discord) + '\'s Double or Nothing pays **+' + cb_(bb) + '**.'); }
    else if (/🎲/.test(N1)) extra.push('🎲 ' + esc_(ch.Discord) + ' won the game but not the charge, so Double or Nothing pays nothing.');
  } catch (e) { log_('system', 'ERROR (🛒 item bonus)', String(e && e.stack || e)); }
  W.Wins = num_(W.Wins) + 1;
  L.Losses = num_(L.Losses) + 1;
  savePlayers_(pt);

  c.Status = forfeit ? 'Forfeit' : 'Done';
  if (forfeit) c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'Not accepted in time';
  writeRow_(ct, c);

  const mt = readTable_(SHEETS.MATCHES);
  appendObj_(SHEETS.MATCHES, {
    MatchID: (isFarm_() ? 'FM-' : 'M-') + pad_(mt.rows.length + 1), Date: now_(), Season: C.SEASON, ChallengeID: c.ID, Type: c.Type,
    GameID: c.GameID, Winner: W.Discord, WinnerEmail: W.Email, Loser: L.Discord, LoserEmail: L.Email,
    WinnerRuns: forfeit ? '' : Math.max(cr, dr), LoserRuns: forfeit ? '' : Math.min(cr, dr),
    Margin: margin, Outcome: outcome, Points: points, Source: source,
  });
  log_('system', 'Result', c.ID + ' ' + c.Type + ': ' + outcome + ' [' + source + ']');
  if (!forfeit) { try { const ub = upsetBonus_(c, W, L, chWins); if (ub) extra.push(ub); } catch (e) { log_('system', 'Upset error', String(e)); } }
  const bk = bookSettle_(c, forfeit ? 0 : cr, forfeit ? 0 : dr, forfeit);
  const quiet = !forfeit && bookLook_(C);   // the Sportsbook channel shows who got paid, so the result doesn't repeat it
  if (bk && !quiet) extra.push(bk);
  try { const pk = potSettle_(c, cr, dr, forfeit); if (pk && !quiet) extra.push(pk); } catch (e) { log_('system', 'Matchup settle error', String(e)); }
  let payTxt = '';
  if (!forfeit) { try { const pb = payPlay_(C, c, W, L, false); if (pb) { extra.push(pb); payTxt = pb; } } catch (e) { log_('system', 'Play bucks error', String(e)); } }
  try { payoutPost_(c, cr, dr, forfeit); } catch (e) { }
  // 🎞 v4.26 Drama (Slip, Dec 21: "special announcements for classics and high drama in hill discord. Title shots get a special
  // recap of what happened in game"): the same Drama score as SmallBall Real Stats (docs/realstats/stats.mjs drama()), from
  // SmallBall's line score. 10+ = 🔥 High drama line, 15+ = 🎞 CLASSIC in the title; title shots and revenges get a 📰 recap.
  let dr_ = null;
  if (!forfeit && norm_(c.GameID)) { try { dr_ = hillDrama_(norm_(c.GameID), c, /take|reclaim/i.test(outcome)); } catch (e) { log_('system', 'Drama error', String(e)); } }
  // Clean top: what it was, the final, then one line per club (winner first), then the story.
  const crown = /^Takes the hill/.test(outcome), gid = norm_(c.GameID), pay_ = PAY_OUT_ || {};
  const pic_ = resultPic_(c.Type, outcome, { W: W, L: L, ws: forfeit ? '' : Math.max(cr, dr), ls: forfeit ? '' : Math.min(cr, dr), gid: gid, pay: pay_, drama: dr_ ? dr_.score : 0, note: crown ? norm_(df.Discord) + "'s reign ends at " + reignEnd : '' });
  const top = (pic_ && crown ? '👑 **NEW ACE!**' : c.Type === 'Title' ? '♠️ **Title fight**' : c.Type === 'Revenge' ? "🔥 **The Ace's Revenge**" : '⛰️ **Hill result**') + ' · ' + (forfeit ? 'by forfeit' : 'final **' + Math.max(cr, dr) + '–' + Math.min(cr, dr) + '**') + (gid ? ' · game `' + gid + '`' : '') +
    (dr_ && dr_.score >= DRAMA_CLASSIC_ ? ' · 🎞 HILL CLASSIC' : '') +
    '\n> ✅ ' + line_(W, true) + '\n> ❌ ' + line_(L, true) + '\n';
  const drTxt = dr_ ? (pic_ ? dr_.text.replace(/^\n/, '') : dr_.text) : '', notes = pic_ && Object.keys(pay_).length ? extra.filter(function (t) { return t !== payTxt; }) : extra;   // what each club was paid is in the picture
  const watch = pic_ && gid && !/▶ Rewatch/.test(drTxt) ? '\n[▶ Rewatch](<https://play.smallball.com/games/' + gid + '>) · [📊 Box score](<https://smallball.club/realstats/#/g/' + gid + '>)' : '';
  postResult_(c, (top + (pic_ ? '' : headline) + drTxt + (notes.length ? '\n' + notes.join('\n') : '') + watch).replace(/\n{2,}/g, '\n').replace(/\n$/, '') + pic_);
  if (!dr_ && !forfeit && norm_(c.GameID)) try { talkLateAdd_(c, W, L, cr, dr, outcome); } catch (e) { }   // 🎭 v4.42: drama later, from the archive
  try { talkResult_(c, W, L, cr, dr, outcome, dr_); } catch (e) { log_('system', 'ERROR (trash talk)', String(e && e.message || e)); }   // 📣 v4.30
  if (c.Type === 'Title' && !isFarm_()) { try { aarCheck_(); } catch (e) { log_('system', 'ERROR (Ajax Assassins Rule)', String(e && e.stack || e)); } }
}

// Ties happen in SmallBall. HOLD: the defender (or the Ace) keeps the spot, nobody moves, no points.
// REPLAY: the challenge stays open and the two play another game (a new game ID).
function tie_(ct, c, runs, source, C, pt, ch, df) {
  const score = runs + '-' + runs;
  if (lc_(C.TIE_RULE) === 'replay') {
    c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'Tied ' + score + ' in game ' + c.GameID + ', replay';
    c.GameID = ''; c.GameKind = ''; c.FirstReport = ''; c.ChallengerReport = ''; c.DefenderReport = ''; c.CommishScore = '';
    c.Status = 'Accepted'; c.Deadline = hoursFrom_(now_(), C.MATCH_HOURS);
    writeRow_(ct, c);
    log_('system', 'Tie (replay)', c.ID + ' ' + score);
    post_('🤝 ' + who_(ch) + ' and ' + who_(df) + ' need a replay. Play a new game and report it by ' + ts_(c.Deadline) + '.');
    return;
  }
  if (c.Type === 'Revenge') clearRevenge_();
  if (c.Type !== 'Ladder') setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
  let dk = null; if (c.Type !== 'Ladder') { try { dk = holdDefense_(df, C); savePlayers_(pt); } catch (e) { log_('system', 'ERROR (tie defense)', String(e && e.message || e)); } }   // ♠️ v4.21
  c.Status = 'Done'; c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'Tie ' + score + ': defender holds';
  writeRow_(ct, c);
  const mt = readTable_(SHEETS.MATCHES);
  appendObj_(SHEETS.MATCHES, {
    MatchID: (isFarm_() ? 'FM-' : 'M-') + pad_(mt.rows.length + 1), Date: now_(), Season: C.SEASON, ChallengeID: c.ID, Type: c.Type,
    GameID: c.GameID, Winner: df.Discord, WinnerEmail: df.Email, Loser: ch.Discord, LoserEmail: ch.Email,
    WinnerRuns: runs, LoserRuns: runs, Margin: 0, Outcome: 'Tie: ' + df.Discord + ' holds' + (dk ? ' · Defense #' + dk.n + ' (+' + dk.pts + ')' : ''), Points: dk ? dk.pts : 0, Source: source,
  });
  log_('system', 'Tie (hold)', c.ID + ' ' + score);
  const head = c.Type === 'Ladder' ? '🤝 ' + who_(ch) + ' and ' + who_(df) + ' tie ' + score + '. ' + esc_(df.Discord) + ' holds **#' + df.Rank + '**.'
    : c.Type === 'Revenge' ? "🤝 The Ace's Revenge ends in a " + score + ' tie. ' + who_(df) + ' keeps the hill.' + defTxt_(dk) + (dk && dk.note ? '\n' + dk.note : '')
    : '🤝 ' + who_(df) + ' and ' + who_(ch) + ' tie ' + score + '. **The Ace holds the hill.**' + defTxt_(dk) + (dk && dk.note ? '\n' + dk.note : '');
  const bk = bookSettle_(c, runs, runs, false);
  let pk = ''; try { pk = potSettle_(c, runs, runs, false); } catch (e) { }
  let pb = ''; try { pb = payPlay_(C, c, df, ch, true); } catch (e) { }
  try { payoutPost_(c, runs, runs, false); } catch (e) { }
  const pic = resultPic_(c.Type, 'Tie: ' + norm_(df.Discord) + ' holds ' + (c.Type === 'Ladder' ? '#' + df.Rank : 'the hill') + (dk ? ' · Defense #' + dk.n + ' (+' + dk.pts + ')' : ''), { W: df, L: ch, ws: runs, ls: runs, gid: c.GameID, pay: PAY_OUT_, tie: true });
  if (pic) { postResult_(c, '🤝 **Tie game** · final **' + runs + '–' + runs + '**' + (norm_(c.GameID) ? ' · game `' + norm_(c.GameID) + '`' : '') + '\n> 🤝 ' + line_(df, true) + '\n> 🤝 ' + line_(ch, true) + [dk && dk.note, bk, pk, Object.keys(PAY_OUT_ || {}).length ? '' : pb].filter(Boolean).map(function (t) { return '\n' + t; }).join('') + pic); return; }
  postResult_(c, head + (bk ? '\n' + bk : '') + (pk ? '\n' + pk : '') + (pb ? '\n' + pb : ''));
}

// v3.80: when a result may show. SmallBall hides a game's runs until it has aired, so a game found with its score
// hidden ("Score hidden") can show the moment SmallBall fills the score in ("Score in"). Otherwise
// POST_DELAY_MINUTES after the first report, as before. 0 = right away.
function airsAt_(c, C) {
  const n = String(c && c.Notes || '');
  if (/Score hidden/.test(n) && /Score in/.test(n)) return 0;
  const first = c && c.FirstReport ? new Date(c.FirstReport).getTime() : 0;
  return first ? first + num_((C || cfg_()).POST_DELAY_MINUTES) * 60000 : 0;
}

// Results wait until the game has aired (see airsAt_), then post with the
// standings as they are at that moment. A queue in the script's properties; flushPosts runs every minute.
// ───────────── 🎞 Drama score + 📰 title shot recaps (v4.26) ─────────────
// Same formula as SmallBall Real Stats' drama() (docs/realstats/stats.mjs): points from the line score only. Facts, no "why".
const DRAMA_CLASSIC_ = 15, DRAMA_HIGH_ = 10, DRAMA_SHOW_ = 5;   // 😴 v4.49: under 5 (Snoozer) no alert goes out and no score is shown: it hurt a feeling
function dramaOf_(aln, hln, ar, hr, as, hs) {
  const inn = Math.max(aln.length, hln.length);
  let A = 0, H = 0, lead = 0, changes = 0, maxDown = 0, lastLeadInn = 0, lDown = 0, rally = 0, tiedLate = 0;   // 🎭 v4.42: the loser's rally and late ties count too
  const win = hr > ar ? 'h' : 'a';
  for (let i = 0; i < inn; i++) ['a', 'h'].forEach(function (sd) {
    const v = (sd === 'a' ? aln : hln)[i]; if (v == null) return;
    if (sd === 'a') A += v; else H += v;
    const now = Math.sign(H - A), up = win === 'h' ? H - A : A - H;
    if (up > lDown) lDown = up;
    if (up <= 0 && lDown > rally) rally = lDown;
    if (!now && lead && i + 1 >= 7 && !tiedLate) tiedLate = i + 1;
    if (now && now !== lead) { if (lead) changes++; lead = now; if ((now > 0 ? 'h' : 'a') === win) lastLeadInn = i + 1; }
    if (!now) lead = 0;
    const down = win === 'h' ? A - H : H - A; if (down > maxDown) maxDown = down;
  });
  const margin = Math.abs(hr - ar), total = hr + ar, nth = function (n) { return n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
  const walkoff = win === 'h' && hln.length === aln.length && hln.length >= 9 && hr - hln[hln.length - 1] <= ar;
  const tags = []; let pts = 0;
  if (inn > 9) { pts += 3 + (inn - 9); tags.push(inn + ' innings'); }
  if (walkoff) { pts += 4; tags.push('Walk-off'); }
  if (maxDown >= 3) { pts += Math.min(maxDown, 8); tags.push('Came back from ' + maxDown + ' down'); }
  if (margin === 1) { pts += 3; tags.push('One-run game'); } else if (margin === 2) pts += 1;
  if (changes >= 2) { pts += Math.min(changes, 4); tags.push(changes + ' lead changes'); }
  if (lastLeadInn >= 8 && !walkoff) { pts += 2; tags.push('Go-ahead in the ' + nth(lastLeadInn)); }
  if (total >= 30 && margin <= 3) { pts += total >= 50 ? 4 : 2; tags.push('Slugfest, ' + total + ' runs'); }
  if (tiedLate) { pts += 3; tags.push('Tied in the ' + nth(tiedLate)); }
  if (rally >= 4) { pts += Math.min(Math.floor(rally / 2), 4); tags.push((win === 'h' ? 'Road' : 'Home') + ' team rallied from ' + rally + ' down'); }
  if (total <= 3 && Math.min(as || 0, hs || 0) >= 8) { pts += 2; tags.push("Pitchers' duel"); }
  if (Math.min(as || 0, hs || 0) >= 9) pts += 2;
  return { pts: pts, tags: tags, inn: inn, win: win, walkoff: walkoff };
}
// What happened, in a few plain sentences from the line score: who scored first, big innings, lead changes, the finish.
function dramaStory_(aln, hln, an, hn) {
  const inn = Math.max(aln.length, hln.length), out = [], nth = function (n) { return n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
  let A = 0, H = 0, first = false, lead = 0;
  for (let i = 0; i < inn; i++) ['a', 'h'].forEach(function (sd) {
    const v = (sd === 'a' ? aln : hln)[i]; if (v == null) return;
    const was = Math.sign(H - A); if (sd === 'a') A += v; else H += v;
    const now = Math.sign(H - A), who = sd === 'a' ? an : hn, half = (sd === 'a' ? 'top' : 'bottom') + ' of the ' + nth(i + 1), sc = Math.max(A, H) + '–' + Math.min(A, H);
    if (!v) return;
    if (!first) { first = true; out.push(who + ' scored first, ' + v + ' in the ' + half + '.'); lead = now; return; }
    const took = now && now !== was && (sd === 'a' ? now < 0 : now > 0), tied = !now && was;
    if (took && was) out.push(who + ' took the lead back in the ' + half + ', ' + sc + (v >= 3 ? ' (' + v + ' runs)' : '') + '.');
    else if (took) out.push(who + ' went ahead in the ' + half + ', ' + sc + (v >= 3 ? ' (' + v + ' runs)' : '') + '.');
    else if (tied) out.push(who + ' tied it ' + A + '–' + H + ' in the ' + half + '.');
    else if (v >= 4) out.push(who + ' put up ' + v + ' in the ' + half + ' (' + (now === 0 ? 'tied' : (now > 0 ? hn : an) + ' ' + sc) + ').');
    lead = now;
  });
  return out.slice(-5);
}
// Reads the game once from SmallBall and gives the Drama line (and, for a title shot or revenge, the 📰 recap) for the result post.
// 🎭 v4.42 (Slip, Dec 21: "Had a really dramatic game but didn't see annoucment"): when the Hill's own SmallBall login can't read the
// game (expired), the drama comes from the Real Stats robot's archive (docs/realstats/<season>/days/<UTC day>.json, every 30 min).
function rsBox_(gid, at) {
  try {
    const cache = CacheService.getScriptCache(), repo = norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools', raw = 'https://raw.githubusercontent.com/' + repo + '/main/docs/realstats/';
    const get = function (u, ttl) { const h = cache.get('RS:' + u); if (h) { try { return JSON.parse(h); } catch (e) { } }
      const r = UrlFetchApp.fetch(raw + u + '?t=' + Date.now(), { muteHttpExceptions: true }); if (r.getResponseCode() !== 200) return null;
      const t = r.getContentText(); try { if (t.length < 90000) cache.put('RS:' + u, t, ttl); } catch (e) { } return JSON.parse(t); };
    const ix = get('index.json', 600), n = ix && ix.seasons && ix.seasons[0] && ix.seasons[0].n; if (!n) return null;
    const t0 = at ? new Date(at).getTime() : Date.now(), days = [0, -1, 1].map(function (k) { return new Date(t0 + k * 864e5).toISOString().slice(0, 10); });
    for (let i = 0; i < days.length; i++) {
      const d = get(n + '/days/' + days[i] + '.json', 300), g = d && (d.games || []).find(function (x) { return String(x.id) === String(gid); });
      if (g && g.a && g.h) return { away_runs: g.a.r, home_runs: g.h.r, away_name: g.a.n, home_name: g.h.n, result: { line: { away: g.a.ln || [], home: g.h.ln || [] }, players: {} },
        rosters: { away: { team_id: g.a.t }, home: { team_id: g.h.t } }, rs: true };
    }
  } catch (e) { }
  return null;
}
function hillDrama_(gid, c, newKing, at) {
  const box = sbAuthed_('/games/' + encodeURIComponent(gid)) || rsBox_(gid, at); if (!box) return null;
  const R = box.result || {}, L = R.line || {}, ro = box.rosters || {}, P = R.players || {};
  if (!Array.isArray(L.away) || !Array.isArray(L.home)) return null;
  const aln = L.away.map(Number), hln = L.home.map(Number);
  const ar = Number(box.away_runs != null ? box.away_runs : R.away_runs) || 0, hr = Number(box.home_runs != null ? box.home_runs : R.home_runs) || 0;
  const stars = function (sd) { const t = ro[sd] && ro[sd].team_id; try { const s = Number(starsOf_({ ClubID: t })) || 0; return s > 10 ? Math.round(s / 10) : s; } catch (e) { return 0; } };
  const d = dramaOf_(aln, hln, ar, hr, stars('away'), stars('home'));
  const farm = isFarm_(), bonus = c.Type === 'Title' ? (farm ? 2 : 4) + (newKing ? 1 : 0) : c.Type === 'Revenge' ? 2 : 1;
  const score = d.pts + bonus, nm = function (sd) { return String(box[sd + '_name'] || (ro[sd] && ro[sd].name) || sd).replace(/\s*[\(\[~].*$/, '').trim(); };
  const rewatch = 'https://play.smallball.com/games/' + gid, boxU = 'https://smallball.club/realstats/#/g/' + gid;
  let t = '';
  if (score >= DRAMA_HIGH_) t += '\n' + (score >= DRAMA_CLASSIC_ ? '🎞 **HILL CLASSIC** · Drama **' + score + '**' : '🔥 **High drama** · Drama **' + score + '**') + (d.tags.length ? ' · ' + d.tags.join(' · ') : '') + '\n[▶ Rewatch](<' + rewatch + '>) · [📊 Box score](<' + boxU + '>)';
  let xs = [], xb = '';   // 📣 v4.30: kept for the #trash-talk recap
  if (c.Type === 'Title' || c.Type === 'Revenge') {
    const story = dramaStory_(aln, hln, nm('away'), nm('home'));
    const bats = [], pit = [];
    ['away', 'home'].forEach(function (sd) {
      const x = ro[sd] || {}, ids = x.player_ids || [], cards = x.cards || [], pos = x.positions || [], op = sd === 'away' ? 'home' : 'away', oids = (ro[op] && ro[op].player_ids) || [];
      ids.forEach(function (id, i) {
        const s = P[id] || {}, name = cardNameHill_((cards[i] || {}).name || '');
        const sc = Number(s.h || 0) + 3 * Number(s.hr || 0) + Number(s.rbi || 0);
        if (Number(s.ab || 0)) bats.push({ sc: sc, t: '**' + name + '** (' + nm(sd) + '): ' + (s.h || 0) + '-for-' + s.ab + (s.hr ? ', ' + s.hr + ' HR' : '') + (s.rbi ? ', ' + s.rbi + ' RBI' : '') });
        if (pos[i] === 'P' || Number(s.ip || 0) > 0) { const ks = oids.reduce(function (k, o) { return k + Number((P[o] || {}).k || 0); }, 0);
          pit.push('**' + name + '** (' + nm(sd) + '): ' + (s.ip || 0) + ' IP, ' + (sd === 'away' ? hr : ar) + ' R, ' + ks + ' K'); }
      });
    });
    bats.sort(function (a, b) { return b.sc - a.sc; }); xs = story; xb = bats.length ? bats[0].t : '';
    t += '\n\n📰 **' + (c.Type === 'Title' ? 'Title Shot Recap' : 'Revenge Recap') + '**' + (score >= DRAMA_SHOW_ && score < DRAMA_HIGH_ ? ' · Drama ' + score : '') +
      (story.length ? '\n' + story.map(function (x) { return '> ' + x; }).join('\n') : '') +
      (bats.length ? '\n⚾ Top bats: ' + bats.slice(0, 2).map(function (b) { return b.t; }).join(' · ') : '') +
      (pit.length ? '\n🎯 On the mound: ' + pit.slice(0, 2).join(' · ') : '') +
      (score < DRAMA_HIGH_ ? '\n[▶ Rewatch](<' + rewatch + '>) · [📊 Box score](<' + boxU + '>)' : '');
  }
  return { score: score, tags: d.tags, text: t, story: xs, bat: xb };
}
// A man's name for a post: no jersey numbers, (P)/(L) marks or symbols (same rule as the Collector Cards, scripts/card-names.mjs).
// 📣 v4.30 #trash-talk announcements (Slip, Dec 21: "think of any other things we can push to trash talk for announcements. They need
// to be compact in that channel … Hill feed moves fast. Trash talk is good spot for trashing and talking. Maybe the high drama and classic
// recaps"; picked: high drama/Classic results, title shot recaps, new Ace crowned, the nightly Heckler wrap; "Post should be CLASSIC - DRAMA
// SCALE: 17 CLASSIC, RED BOXES", "Emoji after number"). Only when TALK_WEBHOOK_URL is set.
const DRAMA_TIERS_ = [[20, '💀', 'INSTANT LEGEND'], [15, '🎞', 'CLASSIC'], [10, '🔥', 'HIGH DRAMA'], [5, '⚾', 'BALLGAME'], [0, '😴', 'SNOOZER']];
function dramaTier_(n) { for (let i = 0; i < DRAMA_TIERS_.length; i++) if (n >= DRAMA_TIERS_[i][0]) return DRAMA_TIERS_[i]; return DRAMA_TIERS_[DRAMA_TIERS_.length - 1]; }
function dramaHead_(n) {
  const t = dramaTier_(n), f = Math.max(0, Math.min(5, Math.floor(n / 4)));
  return '# ' + t[2] + ' - DRAMA SCALE: ' + n + ' ' + t[1] + ' ' + t[2] + '\n' + '🟥'.repeat(f) + '⬜'.repeat(5 - f) + (n >= DRAMA_CLASSIC_ ? ' (😴 0 · 🔥 10 · 🎞 15 · 💀 20+)' : '');
}
// 🎭 v4.50: in a card, the squares under a Drama title become the strip picture for that score (docs/assets/drama2/, drawn by
// scripts/drama-strips.mjs, 5 to 40). The squares stay in the text for posts that go out plain.
const DRAMA_ART_ = 'https://smallball.club/assets/drama2/', DRAMA_ART_MAX_ = 40;
function dramaArt_(title, body) {
  const m = String(title || '').match(/DRAMA SCALE: (\d+)/), i = m ? body.findIndex(function (l) { return /^(?:🟥|⬜){5}/u.test(l); }) : -1;
  if (i < 0 || Number(m[1]) < DRAMA_SHOW_) return null;
  return { url: DRAMA_ART_ + (/^🌱/.test(title) ? 'farm-' : '') + Math.min(DRAMA_ART_MAX_, Number(m[1])) + '.png', body: body.slice(0, i).concat(body.slice(i + 1)) };
}
// 👑 v4.51: the big moments get their own picture (MOMENTS in scripts/drama-strips.mjs). Read from the post's own words, so a
// post that waited in the retry queue gets it too. The "Bell rings at" heads-up gets none: the mound isn't open yet.
function momentArt_(lines) {
  const top = lines.slice(0, 4).map(function (l) { return l.replace(/^#{1,3}\s+/, ''); }), farm = top.some(function (l) { return /^🌱 \*\*FARM HILL/.test(l); });
  const has = function (re) { return top.some(function (l) { return re.test(l); }); };
  const k = has(/\*\*NEW ACE!|\*\*NEW FARM DOG|\*\*THE THRONE CHANGED HANDS/) ? (farm ? 'dog' : 'ace') :
    has(/ CHARGES THE MOUND!\*\*|S REVENGE!\*\* .* wants the hill back/) ? 'shot' :
    has(/THE (FINAL )?BELL! THE MOUND IS OPEN|\*\*THE FINAL BELL IS STILL RINGING|\*\*BELL CALLOUTS/) ? 'bell' : '';
  return k ? DRAMA_ART_ + (farm ? 'farm-' : '') + k + '.png' : '';
}
function talkOn_() { try { const C = cfg_(); return !!(norm_(C.TALK_WEBHOOK_URL) || (isFarm_() && norm_(C.FARM_TALK_WEBHOOK_URL))); } catch (e) { return false; } }
function farmTalk_() { try { return !!norm_(withLad_('', cfg_).FARM_TALK_WEBHOOK_URL); } catch (e) { return false; } }   // 🌱 v4.40: the Farm has its own #farm-trash
function mtDay_(d) { return Utilities.formatDate(d || now_(), 'America/Denver', 'yyyy-MM-dd'); }
function talkResult_(c, W, L, cr, dr, outcome, d) {
  if (!d || !W || !L || !talkOn_()) return;
  const hi = Math.max(cr, dr), lo = Math.min(cr, dr), title = c.Type === 'Title' || c.Type === 'Revenge', king = title && /take|reclaim/i.test(outcome);
  const sc = (isFarm_() ? '🌱 Farm · ' : '') + '**' + esc_(W.Discord) + '** ' + hi + ', **' + esc_(L.Discord) + '** ' + lo;
  const watch = '▶ <https://play.smallball.com/games/' + norm_(c.GameID) + '>';
  try { const P = PropertiesService.getScriptProperties(), k = 'TALK_DRAMA_' + (isFarm_() && farmTalk_() ? 'F_' : '') + mtDay_(); let o = null; try { o = JSON.parse(P.getProperty(k) || 'null'); } catch (e) { }
    if (!o || d.score > o.s) P.setProperty(k, JSON.stringify({ s: d.score, t: (isFarm_() ? '🌱 ' : '') + norm_(W.Discord) + ' ' + hi + '–' + lo + ' ' + norm_(L.Discord) })); } catch (e) { }
  const res = norm_(outcome).replace(/\s*\(\+\d+[^)]*\)/g, '');
  const dram = d.score >= DRAMA_SHOW_ ? ' · 🎭 Drama ' + d.score + ' ' + dramaTier_(d.score)[1] : '';
  if (title && d.score >= DRAMA_SHOW_) post_(dramaHead_(d.score) + '\n📰 **' + (c.Type === 'Title' ? 'TITLE SHOT' : "THE ACE'S REVENGE") + '** · ' + sc + ' → ' + (king ? '👑 ' + esc_(W.Discord) + ' takes the hill' : '♠️ ' + esc_(res)) +
    (d.story && d.story.length ? '\n' + d.story.slice(-2).join(' ') : '') + (d.bat ? '\n⚾ Top bat: ' + d.bat : '') + '\n' + watch, 'talk');
  else if (d.score >= DRAMA_HIGH_) post_(dramaHead_(d.score) + '\n' + sc + ' · ' + esc_(res) + (d.tags.length ? '\n' + d.tags.join(' · ') : '') + '\n' + watch, 'talk');
  if (king && !isFarm_()) {
    const chain = [];
    try { readTable_(SHEETS.MATCHES).rows.forEach(function (m) { if (!m.Date || mtDay_(new Date(m.Date)) !== mtDay_() || m.Type === 'Ladder' || !/take|reclaim/i.test(norm_(m.Outcome))) return;
      if (!chain.length) chain.push(norm_(m.Loser)); chain.push(norm_(m.Winner)); }); } catch (e) { }
    if (chain[chain.length - 1] !== norm_(W.Discord)) { if (!chain.length) chain.push(norm_(L.Discord)); chain.push(norm_(W.Discord)); }
    const n = Number(W.Reigns) || 0, dfs = Number(W.Defenses) || 0;
    post_('👑 **THE THRONE CHANGED HANDS**' + dram + '\n**' + esc_(W.Discord) + '** (' + esc_(W.Club) + ') is the Ace' + (n > 1 ? ' again: reign #' + n : '') + ', ' + dfs + ' career defenses' +
      '\n' + (chain.length >= 3 ? 'Today the crown went ' + chain.map(esc_).join(' → ') + '. ' : '') + "Who's next? 🥊", 'talk');
  }
  if (king && isFarm_() && farmTalk_()) post_('🐕 **NEW FARM DOG**' + dram + '\n**' + esc_(W.Discord) + '** (' + esc_(W.Club) + ') holds the Farm mound. ' + esc_(L.Discord) + ' is back in the yard. Who\'s next? 🥊', 'talk');
}
// 🎭 v4.42: games whose drama couldn't be read at the result wait here (script property TALK_LATE) until the Real Stats
// archive has them (within about 30 minutes), then their #trash-talk post goes out. Given up on after 6 hours.
function talkLateAdd_(c, W, L, cr, dr, outcome) {
  const P = PropertiesService.getScriptProperties(); let q = []; try { q = JSON.parse(P.getProperty('TALK_LATE') || '[]'); } catch (e) { }
  const pick = function (p) { return { Discord: norm_(p.Discord), Club: norm_(p.Club), ClubID: norm_(p.ClubID), Reigns: p.Reigns, Defenses: p.Defenses }; };
  q.push({ lad: isFarm_() ? 'farm' : '', c: { ID: c.ID, Type: c.Type, GameID: norm_(c.GameID) }, w: pick(W), l: pick(L), cr: cr, dr: dr, o: norm_(outcome), at: Date.now() });
  P.setProperty('TALK_LATE', JSON.stringify(q.slice(-20)));
}
function talkLate_() {
  const P = PropertiesService.getScriptProperties(); let q = []; try { q = JSON.parse(P.getProperty('TALK_LATE') || '[]'); } catch (e) { }
  if (!q.length) return;
  const keep = [];
  q.forEach(function (x) {
    if (Date.now() - x.at > 6 * 3600e3) return;
    const done = withLad_(x.lad, function () {
      const d = hillDrama_(x.c.GameID, x.c, /take|reclaim/i.test(x.o), new Date(x.at - 3600e3).toISOString()); if (!d) return false;
      try { talkResult_(x.c, x.w, x.l, x.cr, x.dr, x.o, d); } catch (e) { log_('system', 'ERROR (late trash talk)', String(e && e.message || e)); }
      return true;
    });
    if (!done) keep.push(x);
  });
  P.setProperty('TALK_LATE', JSON.stringify(keep));
}
// 🌙 The Heckler's wrap of yesterday (Mountain day), posted once in the first hours after midnight MT.
function talkWrap_() {
  if (Number(Utilities.formatDate(now_(), 'America/Denver', 'H')) > 2) return;
  const P = PropertiesService.getScriptProperties(), y = mtDay_(new Date(now_().getTime() - 3 * 3600e3));
  if (P.getProperty('TALK_WRAP_DAY') === y) return; P.setProperty('TALK_WRAP_DAY', y);
  if (!farmTalk_()) { if (talkOn_()) talkWrap0_(y, ['', 'farm'], ''); return; }   // 🌱 v4.40: with #farm-trash, each ladder gets its own wrap
  if (talkOn_()) talkWrap0_(y, [''], '');
  try { withLad_('farm', function () { talkWrap0_(y, ['farm'], 'F_'); }); } catch (e) { log_('system', 'ERROR (Farm wrap)', String(e && e.message || e)); }
}
function talkWrap0_(y, lads, dk) {
  const P = PropertiesService.getScriptProperties(), farmOnly = lads.length === 1 && lads[0] === 'farm';
  let games = 0, fall = null; const kings = [], busy = {};
  lads.forEach(function (lad) { withLad_(lad, function () { readTable_(SHEETS.MATCHES).rows.forEach(function (m) {
    if (!m.Date || mtDay_(new Date(m.Date)) !== y) return; games++;
    [m.Winner, m.Loser].forEach(function (x) { x = norm_(x); if (x) busy[x] = (busy[x] || 0) + 1; });
    const o = norm_(m.Outcome);
    if ((!lad || farmOnly) && m.Type !== 'Ladder' && /take|reclaim/i.test(o) && kings.indexOf(norm_(m.Winner)) < 0) kings.push(norm_(m.Winner));
    const f = o.match(/drops (\d+)/); if (f && (!fall || Number(f[1]) > fall.n)) fall = { n: Number(f[1]), who: norm_(m.Loser), by: norm_(m.Winner), sc: m.WinnerRuns + '–' + m.LoserRuns };
  }); }); });
  let dg = null; try { dg = JSON.parse(P.getProperty('TALK_DRAMA_' + dk + y) || 'null'); } catch (e) { }
  Object.keys(P.getProperties()).forEach(function (k) { if (/^TALK_DRAMA_(F_)?\d/.test(k) && k.slice(-10) !== y && k.slice(-10) !== mtDay_()) P.deleteProperty(k); });
  if (!games) return;
  const b = Object.keys(busy).sort(function (a, c) { return busy[c] - busy[a]; })[0], quips = ['Hydrate.', 'Touch grass.', 'The mound misses you already.', 'Somebody get them a nap.'];
  const when = Utilities.formatDate(new Date(y + 'T12:00:00Z'), 'UTC', 'EEE MMM d'), R = [];
  if (dg && dg.s >= DRAMA_SHOW_) R.push(['GAME OF THE DAY', norm_(dg.t), 'DRAMA ' + dg.s]);
  R.push([farmOnly ? 'FARM GAMES' : 'HILL GAMES', '', String(games)], [farmOnly ? 'FARM DOG' : 'THE MOUND', kings.length ? kings.join(', ') : 'No change', kings.length ? kings.length + ' NEW' : '']);
  if (fall) R.push(['BIGGEST FALL', fall.who + ', lost ' + fall.sc + ' to ' + fall.by, 'DOWN ' + fall.n]);
  if (b && busy[b] >= 3) R.push(['BUSIEST', b + '. ' + quips[games % quips.length], busy[b] + ' GAMES']);
  const wp = newsPic_('wrap', { title: farmOnly ? "THE FARM WRAP" : "HECKLER'S WRAP", right: when, rows: R });
  if (wp) { post_("🌙 **HECKLER'S WRAP · " + (farmOnly ? '🌱 FARM · ' : '') + when + '**' + wp, 'talk'); return; }
  post_("🌙 **HECKLER'S WRAP · " + (farmOnly ? '🌱 FARM · ' : '') + Utilities.formatDate(new Date(y + 'T12:00:00Z'), 'UTC', 'EEE MMM d') + '**' +
    (dg && dg.s >= DRAMA_SHOW_ ? '\n🎭 **Game of the day: DRAMA ' + dg.s + '** ' + dramaTier_(dg.s)[1] + ' ' + esc_(dg.t) : '') +
    '\n' + (farmOnly ? '🌱 ' : '⛰️ ') + games + (farmOnly ? ' Farm game' : ' Hill game') + (games === 1 ? '' : 's') + (kings.length ? ' · ' + (farmOnly ? '🐕 ' : '👑 ') + kings.length + (farmOnly ? ' new Farm Dog' : ' new Ace') + (kings.length > 1 ? 's' : '') + ' (' + kings.map(esc_).join(', ') + ')' : farmOnly ? ' · 🐕 same Farm Dog' : ' · ♠️ no change on the mound') +
    (fall ? '\n📉 Biggest fall: ' + esc_(fall.who) + ', down ' + fall.n + ' after ' + (/^(8|11|18|8\d)\b/.test(fall.sc) ? 'an ' : 'a ') + fall.sc + ' loss to ' + esc_(fall.by) : '') +
    (b && busy[b] >= 3 ? '\n😤 Busiest: ' + esc_(b) + ', in ' + busy[b] + ' games. ' + quips[games % quips.length] : ''), 'talk');
}
function cardNameHill_(raw) {
  let s = String(raw || '').trim(); if (/^#\d{5,}$/.test(s)) return 'Unnamed';
  const num = (s.match(/\d+/) || [])[0];
  s = s.replace(/\([^)]*\)/g, ' ').replace(/\s+-\s+\S{1,2}\s*$/, ' ').replace(/^[^A-Za-z]*\d+[).\-:]?\s*/, ' ').replace(/[*~^!+#_|"`]+/g, ' ')
    .replace(/'+(\s|$)/g, '$1').replace(/\s+[pP]$/, '').replace(/\.{2,}|…/g, ' ').replace(/^[\s\-.:@]+|[\s\-:@]+$/g, '').replace(/\s+/g, ' ').trim();
  if (/^(\d?[A-Z]{1,2}|[1-3]B)$/.test(s) && /^(P|C|1B|2B|3B|SS|LF|CF|RF|B|DH|IF|OF|UT)$/.test(s.replace(/^\d(?=[A-Z]{2})/, ''))) s = '';
  if (!/[A-Za-z]/.test(s)) return num ? 'No. ' + num : (String(raw || '').trim() || 'Player');
  return s;
}

function postResult_(c, text, where, rc) {
  const C = cfg_();
  const at = airsAt_(c, C);
  if (!at || at <= now_().getTime()) { if (rc && receiptOut_(rc)) return; post_(where === 'book' ? text : text + '\n\n' + standingsText_(), where); return; }
  const props = PropertiesService.getScriptProperties();
  let q = []; try { q = JSON.parse(props.getProperty('POST_QUEUE') || '[]'); } catch (e) { q = []; }
  const it = { at: at, text: text, where: where || '', lad: LAD_ }; if (rc) it.rc = rc; q.push(it);
  props.setProperty('POST_QUEUE', JSON.stringify(q));
  log_('system', 'Result queued', 'posts at ' + new Date(at).toISOString());
}

// A challenger's report stands on its own once the game has aired, unless the defender disputed it.
function settleChallengerReports_() {
  const C = cfg_();
  const ct = challenges_();
  const t = now_().getTime();
  ct.rows.filter(function (c) { return c.Status === 'Started' && parseScore_(c.ChallengerReport) && !norm_(c.DefenderReport) && c.FirstReport; }).forEach(function (c) {
    if (airsAt_(c, C) > t) return;
    const s = parseScore_(c.ChallengerReport);
    try { finalize_(challenges_(), Object.assign(c, {}), s[0], s[1], /Auto-detected/.test(String(c.Notes)) ? 'SmallBall (auto)' : 'challenger report'); }
    catch (e) { log_('system', 'ERROR (settle)', c.ID + ': ' + String(e && e.stack || e)); }
  });
}

// ⛰️ menu: do everything the timed checks do, right now, and say what happened.
function adminCheckNow() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const count = function () {
    const rows = challenges_().rows;
    return { open: rows.filter(function (c) { return c.Status === 'Accepted'; }).length,
      found: rows.filter(function (c) { return c.Status === 'Started'; }).length,
      done: rows.filter(function (c) { return c.Status === 'Done'; }).length };
  };
  const before = count();
  let qb = 0; try { qb = JSON.parse(props.getProperty('POST_QUEUE') || '[]').length; } catch (e) { }
  props.deleteProperty('FLUSH5_AT');   // run the 5-minute jobs too
  try { flushPosts(); } catch (e) { ui.alert('Error: ' + e); return; }
  try { potTick_(true); } catch (e) { }
  try { futuresTick_(true); } catch (e) { }
  try { snapshotBoard_(); } catch (e) { }
  const after = count();
  let qa = 0, next = null;
  try { const q = JSON.parse(props.getProperty('POST_QUEUE') || '[]'); qa = q.length; q.forEach(function (x) { if (!next || x.at < next) next = x.at; }); } catch (e) { }
  const C = cfg_();
  const lines = [
    '🔄 Checked SmallBall.',
    '📡 Games found just now: ' + Math.max(0, after.found - before.found + (after.done - before.done)),
    '🏁 Results settled just now: ' + Math.max(0, after.done - before.done),
    '📨 Posts sent from the queue: ' + Math.max(0, qb - qa + Math.max(0, after.done - before.done) * 0),
    '',
    '⏳ Charges still waiting for a game: ' + after.open,
    '📺 Games found, waiting to air: ' + after.found + (next ? ' (next post ' + Utilities.formatDate(new Date(next), 'America/New_York', 'h:mm a') + ' ET)' : ''),
    '',
    'Last SmallBall check: ' + (C.STATE_AUTO_STATUS || 'not yet'),
    'HtH Leaderboard and odds refreshed.'];
  ui.alert(lines.join('\n'));
}

// Runs every minute. Light work every minute (find games, settle, post what's due); the rest every 5 minutes.
function flushPosts() {
  try { const sp = PropertiesService.getScriptProperties(); if (!sp.getProperty('MAIL_FORCED_389')) { sp.setProperty('MAIL_VIA', 'bot'); sp.setProperty('MAIL_FORCED_389', String(Date.now())); } } catch (e) { }   // 📧 v3.89 (Slip, Dec 13): switch emails to alerts@smallball.club once
  // ⚡ v3.94: SmallBall's game lists for every open charge are fetched all at once BEFORE taking the lock, so the check
  // holds the lock for much less of each minute and one-tap / Discord / form charges stop waiting in line (Slip, Dec 14).
  try { prefetchGames_(); } catch (e) { }
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;   // another run is still going; the next minute will catch up
  const lockAt = Date.now();
  holdBoard_();
  try { clubBucksOnce_(); } catch (e) { }   // ₵ v4.32
  let held = true; const step = function () { if (held && !flushYield_(lock)) held = false; return held; };   // ⚡ v3.98: let a waiting charge in
  try {
    const props = PropertiesService.getScriptProperties();
    const t = now_().getTime();
    if (!step()) return;
    eachLad_(function () {
      let anyOpen = true;
      try { anyOpen = challenges_().rows.some(function (c) { return OPEN.indexOf(c.Status) >= 0; }); } catch (e) { }
      if (!anyOpen) return;
      try { autoDetect_(); } catch (err) { log_('system', 'ERROR (auto-detect)', String(err && err.stack || err)); }
      try { settleChallengerReports_(); } catch (err) { log_('system', 'ERROR (settle)', String(err && err.stack || err)); }
    });
    if (!step()) return;
    try { const P0 = PropertiesService.getScriptProperties(); if (farmReady_() && !P0.getProperty('STARS_V383')) { P0.setProperty('STARS_V383', '1'); withLad_('farm', farmCallUps_); } } catch (err) { log_('system', 'ERROR (3.83 star check)', String(err && err.stack || err)); }   // v3.83: check the Farm Dog's real stars right away
    try { if (farmReady_()) withLad_('farm', farmPromote_); } catch (err) { log_('system', 'ERROR (farm promotion)', String(err && err.stack || err)); }
    try { if (farmReady_()) withLad_('farm', farmDogAuto_); } catch (err) { log_('system', 'ERROR (farm dog)', String(err && err.stack || err)); }
    if (!step()) return;
    try { flushRetries_(); } catch (err) { log_('system', 'ERROR (retries)', String(err && err.stack || err)); }
    try { if (new Date().getMinutes() % 5 === 0) tourBetSettle_(); } catch (err) { log_('system', 'ERROR (tournament bets)', String(err && err.stack || err)); }   // 🏆 pay tournament bets within ~5 minutes of a result
    let q = []; try { q = JSON.parse(props.getProperty('POST_QUEUE') || '[]'); } catch (e) { q = []; }
    const due = q.filter(function (x) { return x.at <= t; });
    if (due.length) {
      props.setProperty('POST_QUEUE', JSON.stringify(q.filter(function (x) { return x.at > t; })));
      due.forEach(function (x) { withLad_(x.lad || '', function () { if (x.rc && receiptOut_(x.rc)) return; post_(x.where === 'book' ? x.text : x.text + '\n\n' + standingsText_(), x.where); }); });
    }
    if (due.length || new Date().getMinutes() % 5 === 0) { try { bookSync_(); } catch (err) { log_('system', 'ERROR (🎰 tickets)', String(err && err.stack || err)); } }   // stamp the tickets that are decided
    if (props.getProperty('AAR')) { try { withLad_('', aarAdvance_); } catch (err) { log_('system', 'ERROR (Ajax Assassins Rule)', String(err && err.stack || err)); } }
    if (!step()) return;
    if (t - Number(props.getProperty('FLUSH5_AT') || 0) >= 290000) {
      props.setProperty('FLUSH5_AT', String(t));
      eachLad_(tick_);
      try { bookChoicesTick_(); } catch (err) { log_('system', 'ERROR (book)', String(err && err.stack || err)); }
      try { dayTick_(); } catch (err) { log_('system', 'ERROR (daily book)', String(err && err.stack || err)); }
      try { wagersTick_(); } catch (err) { log_('system', 'ERROR (wagers)', String(err && err.stack || err)); }
      try { flushLog_(); } catch (err) { }
    }
    // 🏷️ v3.95: club names follow SmallBall every 30 minutes from here (Slip, Dec 14: renamed clubs still showed old names).
    // The hourly run only reached it after several steps that aren't guarded, so one failing step skipped it every hour.
    if (!step()) return;
    if (t - Number(props.getProperty('NAMES_AT') || 0) >= 1790000) { props.setProperty('NAMES_AT', String(t)); try { starsDaily_(); } catch (err) { log_('system', 'ERROR (club names)', String(err && err.stack || err)); } }
  } finally { if (held) { try { releaseBoard_(); } finally { lock.releaseLock(); try { PropertiesService.getScriptProperties().setProperty('FLUSH_MS', String(Date.now() - lockAt)); } catch (e) { } } } }
}

// ───────────────────────────── 🗡️ The Ajax Assassins Rule ─────────────────────────────
// Named in honor of N*S, who made it necessary. Main Hill only.
// After AAR_START straight defenses (10), a gang of 2 can team up on the Ace; after 15, a gang of 3; and so on (+AAR_STEP).
//   The #1 contender starts the gang (/gang); others join. The gang buys in: AAR_POT_MIN (250) Brawl Bucks in the pot,
//   split however they like (/gang bb:100). More in the pot = more firepower: at the minimum the Ace's runs count 80%,
//   and every AAR_POT_STEP (100) more knocks another 10% off, down to 50%. #1 pulls the trigger (/gang do:Go), or it
//   goes by itself AAR_HOURS after the gang is full and funded.
//   Gauntlet: each member plays the Ace once (the member starts the game). The gang's COMBINED runs vs the Ace's runs × that factor.
//     The Ace holds (gang ≤ factor × Ace) → 🛡️ IRON ACE: one more defense, and the bounty + the whole pot. Next window 5 defenses later.
//     The gang wins → everyone gets their buy-in back and the gang plays off for the Hill (seeded by run margin vs the Ace,
//       then ladder spot). Top seeds get byes; a tie or no game → the higher seed. Winner = new Ace · the old Ace slots in at #1
//       and can charge at once · the rest of the gang next. The bounty is split by finish (new Ace 60% with 2, 50% with more).
//   A Gauntlet game nobody plays: the member scores 0 and the Ace gets AAR_FORFEIT_RUNS (5).
//   Bounty: AAR_BOUNTY_PER Brawl Bucks for every defense from AAR_START on. The gang never goes → every buy-in comes back.
// State lives in script properties: AAR (the event running now) and AAR_DONE (the last level used this reign).
function aarOn_(C) { return !isFarm_() && lc_(C.AAR_ON == null ? 'yes' : C.AAR_ON) !== 'no'; }
function aarCfg_(C) { const n = function (k, d) { return C[k] === '' || C[k] == null || isNaN(Number(C[k])) ? d : Number(C[k]); };
  return { start: n('AAR_START', 10), step: n('AAR_STEP', 5), hours: n('AAR_HOURS', 24), per: n('AAR_BOUNTY_PER', 250), potMin: n('AAR_POT_MIN', 2500), potStep: n('AAR_POT_STEP', 1000), forfeit: n('AAR_FORFEIT_RUNS', 5), hold: n('AAR_HOLD_HOURS', 12) }; }
function aarPot_(S) { return Object.keys(S.pot || {}).reduce(function (a, k) { return a + (Number(S.pot[k]) || 0); }, 0); }
function aarFactor_(pot, A) { return Math.max(0.5, Math.round((0.8 - 0.1 * Math.floor(Math.max(0, pot - A.potMin) / A.potStep)) * 100) / 100); }
function aarPct_(f) { return Math.round(f * 100) + '%'; }
function aarRefundAll_(S, why) {   // every buy-in back (gang broke up, called off, or the Ace changed)
  const C = cfg_(), pt = players_();
  Object.keys(S.pot || {}).forEach(function (e) { const amt = Number(S.pot[e]) || 0, p = findBy_(pt, e); if (p && amt > 0) ledger_(C, p, amt, '🗡️ Gang buy-in back (' + why + ')'); });
  S.pot = {};
}
function aarGet_(k) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty(k) || 'null'); } catch (e) { return null; } }
function aarSet_(k, v) { const P = PropertiesService.getScriptProperties(); if (v == null) P.deleteProperty(k); else P.setProperty(k, JSON.stringify(v)); }
function aarLevel_(defs, A) { return defs >= A.start ? Math.floor((defs - A.start) / A.step) : -1; }
const AAR_NAME_ = '🗡️ The Ajax Assassins Rule';
const AAR_TAG_ = '-# Named in honor of N\\*S, who made it necessary.';
function aarNames_(pt, emails) { return emails.map(function (e) { const p = findBy_(pt, e); return p ? esc_(p.Discord) : '?'; }).join(' & '); }
function aarOwner_(p) { return lc_(p.OwnerID) || lc_(p.DiscordID) || lc_(acct_(p.Email)); }

// Opens the window when the Ace's streak reaches the next level; grows the gang if the Ace keeps defending while it forms.
function aarCheck_() {
  try { const bk = PropertiesService.getScriptProperties().getProperty('AAR_BETS'), S0 = aarGet_('AAR');   // the event died: refund its bets
    if (bk && (!S0 || aarBetKey_(S0) !== bk)) { const t = aarBetSettle_(bk, 'void'); if (t) post_('🗡️ The Gauntlet never happened.' + t); } } catch (e) { }
  const C = cfg_(); if (!aarOn_(C) || !seasonOpen_(C) || seasonOver_(C)) return;
  const A = aarCfg_(C), pt = players_(), ace = ace_(pt), reign = currentReign_(readTable_(SHEETS.REIGNS));
  let S = aarGet_('AAR');
  if (S && (!ace || !reign || Number(S.reign) !== Number(reign.Reign) || lc_(S.ace) !== lc_(ace.Email))) {   // the Ace changed some other way
    if (S.phase === 'forming' || S.phase === 'armed') { aarRefundAll_(S, 'the Ace changed'); aarSet_('AAR', null); const vb = aarBetSettle_(aarBetKey_(S), 'void'); if (vb) post_('🗡️ The Ace changed before the Gauntlet, so it\'s off.' + vb); S = null; }
    else return;   // a running gauntlet or playoff finishes on its own
  }
  if (!ace || !reign) return;
  const defs = num_(reign.Defenses), level = aarLevel_(defs, A);
  const done = aarGet_('AAR_DONE'), doneLevel = done && Number(done.reign) === Number(reign.Reign) ? Number(done.level) : -1;
  if (!S) {
    if (level < 0 || level <= doneLevel) return;
    S = { phase: 'forming', level: level, need: 2 + level, reign: reign.Reign, ace: ace.Email, defs: defs, members: [], opened: now_().toISOString() };
    aarSet_('AAR', S);
    log_('system', 'Ajax Assassins Rule', 'window open: gang of ' + S.need + ' at ' + defs + ' defenses');
    const n1 = ladder_(pt)[0], starter = '👉 ' + (n1 ? tag_(n1) + ', as the **#1 contender** you start the gang: type `/gang`. Then ' : 'The #1 contender starts the gang with `/gang`, then ') + (S.need - 1) + ' more can join (different owners).';
    const gp = newsPic_('gang', { title: 'THE AJAX ASSASSINS RULE', right: defs + ' straight defenses', big: 'Team up on ' + norm_(ace.Discord), note: "Each of you plays the Ace once. Outscore the Ace with your combined runs and the Ace falls.",
      rows: [['Gang size', 'Different owners', S.need + ' clubs'], ['Buy-in', 'Split it any way; back if you win', cb_(A.potMin)], ["Ace's runs count", 'Each extra ' + A.potStep + ' in the pot: 10% less', '80%'], ['Bounty on the Ace', 'And climbing', cb_(aarBounty_(defs, A))]] });
    if (gp) post_('🗡️ **THE AJAX ASSASSINS RULE IS IN EFFECT**\n♠️ ' + who_(ace) + ' has held the Hill for **' + defs + ' straight defenses**.\n' + starter + '\n' + AAR_TAG_ + gp);
    else post_('🗡️ **THE AJAX ASSASSINS RULE IS IN EFFECT**\n♠️ ' + who_(ace) + ' has held the Hill for **' + defs + ' straight defenses**. That\'s enough.\n' +
      '**' + S.need + ' clubs can team up to take the Ace down.** Each of you plays the Ace once, and the gang\'s **combined runs** go up against the Ace\'s runs. ' +
      'The gang buys in (**' + cb_(A.potMin) + '** in the pot, split however you like): at the minimum the Ace\'s runs count **80%**, and every ' + cb_(A.potStep) + ' more knocks off another 10% (down to 50%). Outscore him and he falls; then the gang plays off for the Hill. Lose and the Ace keeps the pot.\n' +
      (function () { const n1 = ladder_(pt)[0]; return '👉 ' + (n1 ? tag_(n1) + ', as the **#1 contender** you start the gang: type `/gang`. Then ' : 'The #1 contender starts the gang with `/gang`, then ') + (S.need - 1) + ' more can join (different owners). When the title shot opens to #2, #2 can start it too (and so on down the open mound).'; })() +
      ' 💰 Bounty on the Ace: **' + cb_(aarBounty_(defs, A)) + '** and climbing.\n' + AAR_TAG_);
    return;
  }
  if (S.phase === 'forming' && level + 2 > S.need) {   // the Ace kept defending while the gang formed: a bigger gang
    S.need = level + 2; S.level = level; S.defs = defs; S.lastDefs = defs; aarSet_('AAR', S);
    post_('🗡️ **Ajax Assassins Rule:** ♠️ ' + esc_(ace.Discord) + ' is at **' + defs + ' straight defenses**, so the gang grows to **' + S.need + ' clubs**. ' + (S.need - S.members.length) + ' spot(s) left: `/gang`.');
  }
  if ((S.phase === 'forming' || S.phase === 'armed') && !PropertiesService.getScriptProperties().getProperty('AAR_PING_V356')) {   // 📣 one-time: the window is open right now
    PropertiesService.getScriptProperties().setProperty('AAR_PING_V356', now_().toISOString());
    const mx0 = aarStarterMax_(S), st0 = ladder_(pt).filter(function (p) { return Number(p.Rank) <= mx0; });
    S.lastDefs = defs; S.lastNudge = now_().toISOString(); S.torch = mx0; aarSet_('AAR', S);
    post_('📣 🗡️ **THE GAUNTLET WINDOW IS OPEN RIGHT NOW** · ' + AAR_NAME_ + '\n♠️ ' + who_(ace) + ' is at **' + defs + ' straight defenses**. 💰 Bounty **' + cb_(aarBounty_(defs, A)) + '** and climbing.\n' +
      (S.members.length
        ? '🗡️ Gang so far: ' + aarNames_(pt, S.members) + ' (' + S.members.length + ' of ' + S.need + '). ' + aarPotLine_(S, A) + '.' + (S.members.length < S.need ? aarRecruitTxt_(pt, S) : ' 👉 ' + (function () { const s0 = findBy_(pt, S.members[0]); return s0 ? tag_(s0) : 'The starter'; })() + ', `/gang do:Go` when ready.')
        : '👉 ' + st0.map(function (p) { return tag_(p) + ' (#' + p.Rank + ')'; }).join(', ') + ': start a **gang of ' + S.need + '** with `/gang` (add ₵ with `/gang bb:1000`). When the title shot opens to #2, so does starting the gang.') +
      '\n**How it works:** each gang member plays the Ace once; the gang\'s **combined runs** vs the Ace\'s runs. Buy in **' + cb_(A.potMin) + '** (any split) and his runs count **80%**; every ' + cb_(A.potStep) + ' more knocks off 10% (down to 50%). Topple him → buy-ins back and the gang plays off for the Hill. He holds → 🛡️ Iron Ace takes the bounty and the pot.\n' +
      '🎰 Once the gang is full and funded, the book opens: **Will the Ace survive the Gauntlet?**\n' + AAR_TAG_);
  }
  if (S.phase === 'forming' || S.phase === 'armed') {
    const t = now_().getTime(), lastD = S.lastDefs != null ? Number(S.lastDefs) : Number(S.defs);
    if (defs > lastD) {   // ⏰ the Ace defended again while the gang sat on it
      S.lastDefs = defs; aarSet_('AAR', S);
      post_('🗡️ **Ajax Assassins Rule:** ♠️ ' + esc_(ace.Discord) + ' defends again: **' + defs + ' straight**. 💰 Bounty now **' + cb_(aarBounty_(defs, A)) + '**. ' +
        (S.members.length ? (S.members.length < S.need ? (S.need - S.members.length) + ' gang spot(s) still open: `/gang`.' : 'The gang is set. ' + aarPotLine_(S, A) + '.') : 'Still no gang. Who\'s taking him down? `/gang`'));
    }
    const mx = aarStarterMax_(S);
    if (!S.members.length && mx > (Number(S.torch) || 1)) {   // 🔁 #1 sat on it: pass the torch
      S.torch = mx; S.lastNudge = now_().toISOString(); aarSet_('AAR', S);
      const st = ladder_(pt).filter(function (p) { return Number(p.Rank) <= mx; });
      post_('🔁 **Ajax Assassins Rule:** the title shot is open to #' + mx + ' now, and so is starting the gang. ' + st.map(function (p) { return tag_(p) + ' (#' + p.Rank + ')'; }).join(', ') + ': any of you can start the gang now with `/gang`. 💰 Bounty **' + cb_(aarBounty_(defs, A)) + '**.');
    } else if (S.phase === 'forming' && t - new Date(S.lastNudge || S.opened).getTime() >= 12 * 3600e3) {   // ⏰ every 12 hours while it sits
      S.lastNudge = now_().toISOString(); aarSet_('AAR', S);
      if (!S.members.length) { const st = ladder_(pt).filter(function (p) { return Number(p.Rank) <= mx; });
        post_('⏰ **Ajax Assassins Rule:** the window is still open on ♠️ ' + esc_(ace.Discord) + ' (' + defs + ' straight, bounty **' + cb_(aarBounty_(defs, A)) + '**). ' + st.map(function (p) { return tag_(p); }).join(', ') + ': start the gang of ' + S.need + ' with `/gang`.'); }
      else post_('⏰ **Ajax Assassins Rule:** the gang (' + aarNames_(pt, S.members) + ') needs ' + (S.need - S.members.length > 0 ? (S.need - S.members.length) + ' more club(s)' : 'more ₵') + '. ' + aarPotLine_(S, A) + '.' + (S.members.length < S.need ? aarRecruitTxt_(pt, S) : ' `/gang bb:1000`'));
    }
  }
  if (S.phase === 'armed' && S.armedAt && now_().getTime() >= new Date(S.armedAt).getTime() + A.hours * 3600e3) { S.phase = 'ready'; aarSet_('AAR', S); post_('🗡️ **Ajax Assassins Rule:** the gang has been full and funded for ' + A.hours + ' hours, so the Gauntlet goes now.'); }
  if (S.phase === 'ready') aarStart_();
}
function aarBounty_(defs, A) { return Math.max(0, defs - A.start + 1) * A.per; }
// 🔁 Who may start the gang: whoever can take a title shot right now (the open mound: #1, then #2 when the mound opens
// to #2, and so on). As a backstop, #2 after 24 hours with no gang and #3 after 48.
function aarStarterMax_(S) { let m = 1; try { m = Number(moundOpenTo_(cfg_())) || 1; } catch (e) { }
  return Math.max(m, Math.min(3, 1 + Math.floor(Math.max(0, now_().getTime() - new Date(S.opened).getTime()) / 864e5))); }
function aarPotLine_(S, A) { const p = aarPot_(S); return '💰 Pot **' + cb_(p) + '**' + (p >= A.potMin ? ' → the Ace\'s runs count **' + aarPct_(aarFactor_(p, A)) + '**' : ' (needs ' + (A.potMin - p) + ' more to reach ' + A.potMin + ')'); }
// 🔥 A line when the pot crosses a firepower step (funded at 80%, then 70, 60, 50).
function aarHype_(before, after, A) {
  if (after < A.potMin) return '';
  const f1 = aarFactor_(after, A), next = A.potMin + (Math.floor((after - A.potMin) / A.potStep) + 1) * A.potStep;
  const tail = f1 > 0.5 ? ' Next 10% off at **' + cb_(next) + '**.' : ' That\'s max firepower.';
  if (before < A.potMin) return '\n🔥 **The pot is funded!** The Ace\'s runs now count **' + aarPct_(f1) + '**.' + tail;
  if (f1 < aarFactor_(before, A)) return '\n🔥 **More firepower!** The Ace\'s runs drop to **' + aarPct_(f1) + '**.' + tail;
  return '';
}
// 🧲 The next few clubs up the ladder who could join right now (one per owner, not the Ace's owner, no open challenge).
function aarRecruits_(pt, S, n) {
  const ct = challenges_(), ace = findBy_(pt, S.ace), seen = {};
  S.members.forEach(function (e) { const p = findBy_(pt, e); if (p) seen[aarOwner_(p)] = 1; });
  if (ace) seen[aarOwner_(ace)] = 1;
  return ladder_(pt).filter(function (p) { const o = aarOwner_(p); if (seen[o] || openFor_(ct, p.Email)) return false; seen[o] = 1; return true; }).slice(0, n || 3);
}
function aarRecruitTxt_(pt, S) { const r = aarRecruits_(pt, S, 3); return r.length ? '\n🧲 Open spot' + (S.need - S.members.length === 1 ? '' : 's') + ': ' + r.map(function (p) { return tag_(p) + ' (#' + p.Rank + ')'; }).join(', ') + ', want in? `/gang`' : ''; }

// 🎰 "Will the Ace survive the Gauntlet?" Opens once the gang is full and funded, locks at the first Gauntlet result, settles at the verdict.
//   More firepower in the pot = the gang's the bigger favorite. Gang members and the Ace (and their owners' other clubs) can't bet it.
function aarBetKey_(S) { return 'AAR:' + S.reign + '-' + S.level; }
function aarLine_() {
  if (isFarm_()) return null;
  const S = aarGet_('AAR'); if (!S || ['armed', 'ready', 'gauntlet'].indexOf(S.phase) < 0) return null;
  const C = cfg_(); if (!bookOn_(C) || !seasonOpen_(C) || seasonOver_(C)) return null;
  if (S.phase === 'gauntlet' && (S.order || []).some(function (id) { return S.games[id] && S.games[id].result; })) return null;
  const A = aarCfg_(C), f = S.phase === 'gauntlet' && S.factor ? S.factor : aarFactor_(aarPot_(S), A);
  const pAce = Math.max(0.3, Math.min(0.7, 0.35 + (f - 0.5))), vig = 0.025;
  const ace = findBy_(players_(), S.ace), an = ace ? norm_(ace.Discord) : 'the Ace';
  const oa = american_(pAce + vig), og = american_(1 - pAce + vig), pre = '🗡️ Gauntlet · ';
  return { key: aarBetKey_(S), ace: S.ace, members: S.members.slice(), name: an,
    choices: [{ label: pre + an + ' survives (' + fmtOdds_(oa) + ')', pick: 'ace', odds: oa, txt: an + ' survives the Gauntlet' },
              { label: pre + 'the gang topples ' + an + ' (' + fmtOdds_(og) + ')', pick: 'gang', odds: og, txt: 'the gang topples ' + an }] };
}
function aarLineTxt_() { const L = aarLine_(); return L ? '\n🎰 **The book is open:** Will ' + esc_(L.name) + ' survive the Gauntlet? ' + L.choices.map(function (o) { return (o.pick === 'ace' ? '🛡️ Survives ' : '🗡️ Toppled ') + fmtOdds_(o.odds); }).join(' · ') + ' (`/bet`; closes at the first Gauntlet result)' : ''; }
function doAarBet_(sub, C, me, label, stake) {
  const L = aarLine_(); let pick = null;
  if (L) L.choices.forEach(function (o) { if (o.label === label) pick = o; });
  if (!pick) return false;
  lockIfOver_(C);
  const pt = players_(), mo = aarOwner_(me);
  if ([L.ace].concat(L.members).some(function (e) { const p = findBy_(pt, e); return p && (lc_(acct_(p.Email)) === lc_(acct_(me.Email)) || aarOwner_(p) === mo); }))
    fail_("You're in this fight, so no betting on the Gauntlet.");
  const sp = stakeFor_(sub, me, stake); stake = sp.stake;
  if (!sp.free) { const have = bankOf_(bankrolls_(C), me.Email); if (stake > have) fail_('You only have ' + have + ' Club Bucks available.'); }
  const bt = readTable_(SHEETS.BETS);
  appendObj_(SHEETS.BETS, { BetID: (sp.free ? 'FB-' : 'B-') + pad_(bt.rows.length + 1), Placed: now_(), Season: C.SEASON, Email: me.Email, Bettor: norm_(me.Discord),
    ChallengeID: L.key, Market: 'AAR', Pick: pick.pick, Odds: pick.odds, Stake: stake, Status: 'Open', Profit: '' });
  PropertiesService.getScriptProperties().setProperty('AAR_BETS', L.key);
  log_(sub.email, 'Bet', 'Gauntlet ' + pick.pick + ' ' + pick.odds + ' x' + stake);
  if (lc_(C.BOOK_POST_BETS) !== 'false') betAnnounce_(me.Discord, stake, pick.txt, pick.odds, '🗡️ Will the Ace survive the Gauntlet? · refunded if it never happens', false);
  return true;
}
function aarBetSettle_(key, res) {   // res: 'ace' | 'gang' | 'void'
  const bt = readTable_(SHEETS.BETS); let n = 0, won = 0;
  bt.rows.forEach(function (b) {
    if (b.Market !== 'AAR' || b.Status !== 'Open' || b.ChallengeID !== key) return;
    n++;
    if (res === 'void') { b.Status = 'Void'; b.Profit = 0; }
    else { const w = b.Pick === res; b.Status = w ? 'Won' : 'Lost'; b.Profit = w ? profit_(num_(b.Stake), b.Odds) : /^FB-/.test(b.BetID) ? 0 : -num_(b.Stake); if (w) won++; }
    writeRow_(bt, b);
  });
  PropertiesService.getScriptProperties().deleteProperty('AAR_BETS');
  try { refreshFormChoices(); } catch (e) { }
  return n ? '\n🎰 ' + n + ' Gauntlet bet' + (n === 1 ? '' : 's') + (res === 'void' ? ' refunded.' : ' settled, ' + won + ' winner' + (won === 1 ? '' : 's') + '.') : '';
}

// /gang: join (default, optional bb: buy-in), bb: alone adds to the pot, go (#1 pulls the trigger), leave, show.
function aarCommand_(email, what, bb, who) {
  const C = cfg_(), A = aarCfg_(C), S = aarGet_('AAR'), pt = players_();
  what = lc_(what || (bb ? 'chip' : 'join'));
  if (S && /join|go|chip|start/.test(what)) { const me0 = withLad_('', function () { return players_().rows; }).find(function (r) { return r.Status === 'Active' && lc_(acct_(r.Email)) === lc_(acct_(email)); }), L = chargeLock_(me0); if (L) fail_(chargeLockMsg_(L)); }   // 🔒 v4.06
  const ace = ace_(pt), amt = Math.floor(Number(String(bb || '').replace(/[^\d]/g, ''))) || 0;
  if (!S) {
    const reign = currentReign_(readTable_(SHEETS.REIGNS)), d = reign ? num_(reign.Defenses) : 0, lv = aarLevel_(d, A);
    const nextAt = lv < 0 ? A.start : A.start + (lv + 1) * A.step;
    return AAR_NAME_ + ' isn\'t in effect right now. ' + (ace ? '♠️ ' + esc_(ace.Discord) + ' has **' + d + '** straight defense' + (d === 1 ? '' : 's') + '. ' : '') +
      'It kicks in at **' + nextAt + '** (a gang of ' + (lv < 0 ? 2 : lv + 3) + ').\n' + AAR_TAG_;
  }
  S.pot = S.pot || {};
  const names = aarNames_(pt, S.members), pot = aarPot_(S);
  const potLine = function () { return aarPotLine_(S, A); };
  let hy = '';
  const status = function () {
    if (S.phase === 'forming') { const n1 = ladder_(pt)[0]; return AAR_NAME_ + ': gang of **' + S.need + '** wanted to take on ♠️ ' + esc_(ace ? ace.Discord : 'the Ace') + '. ' + (S.members.length ? 'In so far: ' + names + '. ' + potLine() + '. `/gang` to join, `/gang bb:1000` to add to the pot.' : (aarStarterMax_(S) > 1 ? 'Waiting on #1–#' + aarStarterMax_(S) + ' to start it with `/gang`.' : 'Waiting on the #1 contender' + (n1 ? ' (' + esc_(n1.Discord) + ')' : '') + ' to start it with `/gang`.')); }
    if (S.phase === 'armed') return AAR_NAME_ + ': the gang (' + names + ') is full and funded. ' + potLine() + '. Waiting on ' + esc_((findBy_(pt, S.members[0]) || {}).Discord || '#1') + ' to pull the trigger (`/gang do:Go`); it goes by itself ' + ts_(new Date(new Date(S.armedAt).getTime() + A.hours * 3600e3)) + '.';
    if (S.phase === 'ready') return AAR_NAME_ + ': the gang is set (' + names + '). The Gauntlet starts as soon as the Ace\'s current fight settles.';
    if (S.phase === 'gauntlet') return AAR_NAME_ + ': the Gauntlet is on. ' + names + ' each play the Ace once; combined runs vs the Ace\'s runs × ' + aarPct_(S.factor || 0.8) + '.';
    return AAR_NAME_ + ': the Ace has fallen and the gang (' + names + ') is playing off for the Hill.';
  };
  if (what === 'show') return status();
  if (S.phase !== 'forming' && S.phase !== 'armed') return status();
  const me = activeMe_(pt, email);
  const inIt = S.members.some(function (e) { return lc_(e) === lc_(me.Email); });
  const isStarter = S.members.length && lc_(S.members[0]) === lc_(me.Email);
  // 📨 /gang do:Invite who:@someone: a gang member invites an owner. It's an invite, not a draft: they still join themselves.
  if (what === 'invite') {
    if (!inIt) fail_('Only gang members can send invites. Join first with `/gang`.');
    if (S.members.length >= S.need) fail_('The gang is already full (' + names + ').');
    const tu = norm_(who).replace(/\D/g, ''); if (!tu) fail_('Who should get the invite? `/gang do:Invite who:@them`');
    const ct = challenges_(), seen = {}; S.members.forEach(function (e) { const p = findBy_(pt, e); if (p) seen[aarOwner_(p)] = 1; }); if (ace) seen[aarOwner_(ace)] = 1;
    const theirs = pt.rows.filter(function (p) { return norm_(p.DiscordID).replace(/\D/g, '') === tu && hasRank_(p) && Number(p.Rank) >= 1 && lc_(p.Status || 'active') !== 'retired'; });
    if (!theirs.length) fail_('They don\'t have a club on the Hill ladder, so they can\'t join the gang.');
    const ok = theirs.filter(function (p) { return !seen[aarOwner_(p)] && !openFor_(ct, p.Email); });
    if (!ok.length) fail_(theirs.some(function (p) { return seen[aarOwner_(p)]; }) ? 'They own the Ace or a club already in the gang, so they can\'t join it.' : 'Their club has an open challenge right now; they can join once it\'s settled.');
    const k = 'AAR_INV_' + tu, P = PropertiesService.getScriptProperties(), last = Number(P.getProperty(k)) || 0;
    if (Date.now() - last < 2 * 3600e3) fail_('They got an invite in the last 2 hours. Give them a bit.');
    P.setProperty(k, String(Date.now()));
    post_('📨 <@' + tu + '>, **' + esc_(me.Discord) + '** invites you into the gang: ' + AAR_NAME_ + ' vs ♠️ ' + esc_(ace ? ace.Discord : 'the Ace') + ' (' + ok.map(function (p) { return esc_(p.Club) + ' #' + p.Rank; }).join(' or ') + ').\n' +
      (S.need - S.members.length) + ' spot' + (S.need - S.members.length === 1 ? '' : 's') + ' open · ' + aarPotLine_(S, A) + (aarPot_(S) >= A.potMin ? ' (already paid: joining is free)' : '') + ' · 💰 bounty **' + cb_(aarBounty_(S.defs, A)) + '**.\nIn? Tap **🗡️ Join the gang** or type `/gang`.');
    log_(email, 'Gang invite', tu);
    return '📨 Invite sent. It\'s their call: they join with `/gang` or the button.';
  }
  const settle = function () {   // full and funded → armed (#1 pulls the trigger); otherwise back to forming
    const full = S.members.length >= S.need, funded = aarPot_(S) >= A.potMin;
    if (full && funded && S.phase === 'forming') {
      S.phase = 'armed'; S.armedAt = now_().toISOString(); aarSet_('AAR', S);
      const st = findBy_(pt, S.members[0]);
      try { refreshFormChoices(); } catch (e) { }
      post_('🗡️ **Ajax Assassins Rule:** the gang is **full and funded** (' + names2() + '). ' + potLine() + '.\n👉 ' + (st ? tag_(st) : 'The gang starter') + ', pull the trigger with `/gang do:Go` (more ₵ first = more firepower). It goes by itself ' + ts_(new Date(now_().getTime() + A.hours * 3600e3)) + '.' + aarLineTxt_());
    } else if (!(full && funded) && S.phase === 'armed') { S.phase = 'forming'; delete S.armedAt; aarSet_('AAR', S); try { refreshFormChoices(); } catch (e) { } }
    else { aarSet_('AAR', S); if (S.phase === 'armed') try { refreshFormChoices(); } catch (e) { } }
  };
  const names2 = function () { return aarNames_(pt, S.members); };
  const chip = function (n) {
    if (n < 1) return '';
    const have = bankOf_(bankrolls_(C), me.Email);
    if (n > have) fail_('You only have ' + have + ' Club Bucks free.');
    ledger_(C, me, -n, '🗡️ Gang buy-in (Ajax Assassins Rule)');
    const before = aarPot_(S);
    S.pot[lc_(me.Email)] = (Number(S.pot[lc_(me.Email)]) || 0) + n;
    hy = aarHype_(before, aarPot_(S), A);
    log_(email, 'Ajax Assassins Rule', 'buy-in +' + n + ' (pot ' + aarPot_(S) + ')');
    return n;
  };
  if (what === 'leave') {
    if (!inIt) return 'You\'re not in the gang.';
    if (isStarter) {   // the #1 contender started it: without them, the gang breaks up
      aarRefundAll_(S, 'called off'); S.members = []; S.phase = 'forming'; delete S.armedAt; aarSet_('AAR', S);
      post_('🗡️ **Ajax Assassins Rule:** ' + esc_(me.Discord) + ' called it off, so the gang breaks up and every buy-in goes back. The #1 contender can start a new one with `/gang`.');
      return '👋 You called it off. The gang has broken up and everyone got their Club Bucks back.';
    }
    const back = Number(S.pot[lc_(me.Email)]) || 0;
    if (back) { ledger_(C, me, back, '🗡️ Gang buy-in back (left the gang)'); delete S.pot[lc_(me.Email)]; }
    S.members = S.members.filter(function (e) { return lc_(e) !== lc_(me.Email); }); settle();
    post_('🗡️ **Ajax Assassins Rule:** ' + esc_(me.Discord) + ' backs out' + (back ? ' (their ' + cb_(back) + ' comes back)' : '') + '. ' + (S.need - S.members.length) + ' spot(s) open: `/gang`. ' + potLine() + '.');
    return '👋 You\'re out of the gang' + (back ? ', and your ' + cb_(back) + ' is back in your wallet.' : '.');
  }
  if (what === 'go') {
    if (!isStarter) fail_('Only ' + esc_((findBy_(pt, S.members[0]) || {}).Discord || 'the #1 contender') + ', who started the gang, can pull the trigger.');
    if (S.members.length < S.need) fail_('The gang isn\'t full yet: ' + (S.need - S.members.length) + ' spot(s) to go.');
    if (aarPot_(S) < A.potMin) fail_('The pot is ' + cb_(aarPot_(S)) + '; it needs ' + A.potMin + ' before you can go. `/gang bb:' + (A.potMin - aarPot_(S)) + '`');
    S.phase = 'ready'; aarSet_('AAR', S); aarStart_();
    return '🗡️ Trigger pulled. Watch the channel for your Gauntlet game.';
  }
  if (what === 'chip') {
    if (!inIt) fail_('Join the gang first (`/gang`), then add to the pot.');
    if (amt < 1) fail_('How many Club Bucks? `/gang bb:1000`');
    chip(amt); settle();
    post_('🗡️ **Ajax Assassins Rule:** ' + esc_(me.Discord) + ' adds **' + cb_(amt) + '** to the pot. ' + potLine() + '.' + hy);
    return '💰 Added ' + cb_(amt) + '. ' + potLine() + '.';
  }
  // join
  if (inIt) { if (amt) return aarCommand_(email, 'chip', amt); return 'You\'re already in the gang (' + names + '). ' + potLine() + '. `/gang bb:1000` adds to the pot.'; }
  if (S.members.length >= S.need) fail_('The gang is full (' + names + ').');
  if (ace && lc_(ace.Email) === lc_(me.Email)) fail_('You\'re the Ace. They\'re coming for YOU.');
  if (!hasRank_(me) || Number(me.Rank) < 1) fail_('Only clubs on the ladder can join the gang.');
  const mx = aarStarterMax_(S);
  if (!S.members.length && Number(me.Rank) > mx) { const n1 = ladder_(pt)[0]; fail_(mx > 1 ? 'Right now only #1–#' + mx + ' can start the gang. Once one of them does, you can join with `/gang`.' : 'Only the **#1 contender** can start the gang' + (n1 ? ': right now that\'s ' + esc_(n1.Discord) : '') + '. When the title shot opens to #2, #2 can start it too. Once it\'s started, you can join with `/gang`.'); }
  const mo = aarOwner_(me);
  if (ace && aarOwner_(ace) === mo) fail_('That\'s your own Ace. You can\'t gang up on yourself.');
  if (S.members.some(function (e) { const p = findBy_(pt, e); return p && aarOwner_(p) === mo; })) fail_('One club per owner in the gang.');
  const mine = openFor_(challenges_(), me.Email);
  if (mine) fail_('Settle your open challenge (' + mine.ID + ') first, then join the gang.');
  if (amt) { const have = bankOf_(bankrolls_(C), me.Email); if (amt > have) fail_('You only have ' + have + ' Club Bucks free.'); }
  S.members.push(me.Email); if (S.members.length === 1) S.startedAt = now_().toISOString();   // the title-shot hold runs from here
  const paid = chip(amt);
  log_(email, 'Ajax Assassins Rule', 'joined (' + S.members.length + '/' + S.need + ')');
  post_('🗡️ **Ajax Assassins Rule:** ' + who_(me) + (S.members.length === 1 ? ' (#' + me.Rank + ') starts the gang' : ' joins the gang') + (paid ? ' and puts in **' + cb_(paid) + '**' : '') + ' (' + S.members.length + ' of ' + S.need + '). ' +
    (S.members.length < S.need ? (S.need - S.members.length) + ' more: `/gang`. ' : '') + potLine() + '.' + hy + (S.members.length < S.need ? aarRecruitTxt_(pt, S) : ''));
  settle();
  return '🗡️ You\'re in the gang (' + S.members.length + ' of ' + S.need + ')' + (paid ? ' with ' + cb_(paid) + ' in' : '') + '. ' + potLine() + '. `/gang bb:1000` adds more firepower.';
}

// The gang is full: one Gauntlet game per member against the Ace (waits if the Ace is mid-fight).
function aarStart_() {
  const S = aarGet_('AAR'); if (!S || S.phase !== 'ready') return;
  const C = cfg_(), A = aarCfg_(C), pt = players_(), ace = findBy_(pt, S.ace), ct = challenges_();
  if (!ace) { aarSet_('AAR', null); return; }
  if (ct.rows.some(function (c) { return c.Type !== 'Ladder' && OPEN.indexOf(c.Status) >= 0; })) return;   // the Ace is busy: the next check starts it
  const deadline = hoursFrom_(now_(), A.hours);
  S.games = {}; S.order = [];
  S.members.forEach(function (e, i) {
    const m = findBy_(pt, e); if (!m) return;
    const c = newChallenge_(ct, 'Gauntlet', 'Accepted', m, ace, deadline, '🗡️ Ajax Assassins Rule · Gauntlet game ' + (i + 1) + ' of ' + S.members.length);
    ct.rows.push(c);
    S.games[c.ID] = { email: e, result: '' }; S.order.push(c.ID);
  });
  S.factor = aarFactor_(aarPot_(S), A); S.potAtStart = aarPot_(S);
  S.phase = 'gauntlet'; S.started = now_().toISOString(); aarSet_('AAR', S);
  setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
  log_('system', 'Ajax Assassins Rule', 'Gauntlet on: ' + S.members.join(', '));
  const starts = S.members.map(function (e, i) { const m = findBy_(pt, e); return '> ' + (i + 1) + '. ' + who_(m) + ' · 👉 [Start it](<https://play.smallball.com/?sbx_as=' + norm_(m.ClubID) + '#/team/' + norm_(ace.ClubID) + '>)'; }).join('\n');
  const gp = newsPic_('gang', { title: 'THE GAUNTLET IS ON', right: 'One game each', big: 'The gang vs ' + norm_(ace.Discord), note: 'Your combined runs against ' + aarPct_(S.factor) + " of the Ace's runs",
    rows: [['The pot', 'Back to the gang if it wins', cb_(S.potAtStart)], ['Bounty', 'To whoever wins', cb_(aarBounty_(S.defs, A))], ['No game', 'You score 0', 'Ace +' + A.forfeit]] });
  if (gp) post_('🗡️ **THE GAUNTLET IS ON**\nStart **one BigLeague game** each by ' + ts_(deadline) + '.\n' + starts + aarLineTxt_() + '\n' + AAR_TAG_ + gp);
  else post_('🗡️ **THE GAUNTLET IS ON** · ' + AAR_NAME_ + '\n💰 Pot **' + cb_(S.potAtStart) + '** → the gang\'s **combined runs** vs ♠️ ' + who_(ace) + '\'s runs × **' + aarPct_(S.factor) + '**. Each of you: start **one BigLeague game** vs ' +
    clubIdTxt_(ace) + ' (' + esc_(ace.Club) + ') by ' + ts_(deadline) + '.\n' +
    S.members.map(function (e, i) { const m = findBy_(pt, e); return '> ' + (i + 1) + '. ' + who_(m) + ' · 👉 [Start it](<https://play.smallball.com/?sbx_as=' + norm_(m.ClubID) + '#/team/' + norm_(ace.ClubID) + '>)'; }).join('\n') +
    '\nNo game by the deadline: 0 runs for you, ' + A.forfeit + ' for the Ace. 💰 Bounty **' + cb_(aarBounty_(S.defs, A)) + '**; if the Ace holds, he takes it and the pot.' + aarLineTxt_() + '\n' + AAR_TAG_);
  try { refreshFormChoices(); } catch (e) { }
}

// Every Gauntlet and Playoff game ends here (from finalize_, tie_ and voidChallenge_). kind: 'game' | 'tie' | 'void'.
function aarResult_(ct, c, cr, dr, kind, source) {
  const C = cfg_(), S = aarGet_('AAR'), pt = players_();
  const ch = findBy_(pt, c.Challenger), df = findBy_(pt, c.Defender);
  const chWins = kind === 'game' && cr > dr, W = chWins ? ch : df, L = chWins ? df : ch;
  c.Status = kind === 'void' ? 'Void' : 'Done';
  c.Notes = (c.Notes ? c.Notes + ' · ' : '') + (kind === 'void' ? 'No game: ' + (c.Type === 'Gauntlet' ? 'counts for the Ace' : 'the higher seed goes through') : kind === 'tie' ? 'Tie: ' + (c.Type === 'Gauntlet' ? 'the Ace holds' : 'the higher seed goes through') : '');
  writeRow_(ct, c);
  if (kind !== 'void') {
    const mt = readTable_(SHEETS.MATCHES);
    appendObj_(SHEETS.MATCHES, { MatchID: 'M-' + pad_(mt.rows.length + 1), Date: now_(), Season: C.SEASON, ChallengeID: c.ID, Type: c.Type, GameID: c.GameID,
      Winner: W.Discord, WinnerEmail: W.Email, Loser: L.Discord, LoserEmail: L.Email, WinnerRuns: Math.max(cr, dr), LoserRuns: Math.min(cr, dr),
      Margin: Math.abs(cr - dr), Outcome: c.Type === 'Gauntlet' ? (chWins ? 'Beat the Ace' : 'The Ace holds') : W.Discord + ' advances', Points: 0, Source: source || '' });
    W.Wins = num_(W.Wins) + 1; L.Losses = num_(L.Losses) + 1; savePlayers_(pt);
    try { payPlay_(C, c, W, L, kind === 'tie'); } catch (e) { }
  }
  log_('system', 'Ajax Assassins Rule', c.ID + ' ' + c.Type + ': ' + kind + (kind === 'game' ? ' ' + cr + '-' + dr : ''));
  if (!S || !S.games || !S.games[c.ID]) { post_('🗡️ ' + c.Type + ' ' + c.ID + ' settled (' + kind + ').'); return; }
  const g = S.games[c.ID], C2 = cfg_();
  g.airs = airsAt_(c, C2);
  const score = kind === 'game' || kind === 'tie' ? Math.max(cr, dr) + '–' + Math.min(cr, dr) : '';
  const top = (c.Type === 'Gauntlet' ? '🗡️ **Gauntlet**' : '🗡️ **Assassins playoff**') + (score ? ' · final **' + score + '**' : ' · no game') + '\n';
  if (c.Type === 'Gauntlet') {
    const A2 = aarCfg_(C2);
    const firstIn = !S.order.some(function (id) { return S.games[id].result; });
    g.result = 'done'; g.ra = kind === 'void' ? 0 : cr; g.rb = kind === 'void' ? A2.forfeit : dr; aarSet_('AAR', S);
    if (firstIn) try { refreshFormChoices(); } catch (e) { }   // 🎰 the Gauntlet line closes
    const left = S.order.filter(function (id) { return !S.games[id].result; }).length;
    postResult_(c, top + (kind === 'void' ? '🕳️ ' + esc_(ch.Discord) + ' didn\'t play their Gauntlet game in time: **0** runs for the gang, **' + A2.forfeit + '** for ♠️ ' + esc_(df.Discord) + '.'
      : '> ⚾ ' + line_(ch, true) + ' · **' + cr + '**\n> ♠️ ' + line_(df, true) + ' · **' + dr + '**\n' + (cr > dr ? '💥 ' + nm_(ch) + ' outscores the Ace.' : cr === dr ? '🤝 Even.' : '🛡️ The Ace takes this one.') +
        ' Every run counts toward the gang\'s total.') +
      (left ? '\n⏳ ' + left + ' Gauntlet game' + (left === 1 ? '' : 's') + ' to go.' : ''));
    aarAdvance_();
    return;
  }
  // Playoff: a tie or no game → the higher seed (the defender) goes through.
  g.result = 'done'; g.winner = chWins ? ch.Email : df.Email; g.loser = chWins ? df.Email : ch.Email; aarSet_('AAR', S);
  postResult_(c, top + (kind === 'void' ? '🕳️ No game in time: ' + nm_(df) + ' (the higher seed) goes through.' : '> ✅ ' + line_(W, true) + '\n> ❌ ' + line_(L, true) + '\n' + nm_(W) + ' moves on' + (kind === 'tie' ? ' (a tie goes to the higher seed).' : '.')));
  aarAdvance_();
}
// Moves the event on once every result in the current step has aired (runs every minute while an event is on).
function aarAdvance_() {
  const S = aarGet_('AAR'); if (!S) return;
  const t = now_().getTime(), aired = function (id) { const g = S.games[id]; return g && g.result && (g.airs || 0) <= t; };
  if (S.phase === 'ready') return aarStart_();
  if (S.phase === 'gauntlet' && S.order.every(aired)) return aarGauntletDone_();
  if (S.phase === 'playoff' && S.pend && S.pend.length && S.pend.every(aired)) return aarRoundCheck_();
}

function aarGauntletDone_() {
  const S = aarGet_('AAR'), C = cfg_(), A = aarCfg_(C), pt = players_(), ace = findBy_(pt, S.ace);
  const G = S.order.map(function (id) { return S.games[id]; });
  const gang = G.reduce(function (a, g) { return a + (Number(g.ra) || 0); }, 0), aceRuns = G.reduce(function (a, g) { return a + (Number(g.rb) || 0); }, 0);
  const f = S.factor || aarFactor_(aarPot_(S), A), bar = Math.round(aceRuns * f * 100) / 100, pot = aarPot_(S);
  const math = '**Gang ' + gang + '** vs ♠️ Ace ' + aceRuns + ' × ' + aarPct_(f) + ' = **' + bar + '**';
  if (!(gang > bar)) {   // 🛡️ IRON ACE: the bounty and the whole pot
    const rt = readTable_(SHEETS.REIGNS), reign = currentReign_(rt), bounty = aarBounty_(S.defs, A);
    if (reign && ace) {
      const n = num_(reign.Defenses) + 1, pts = reward_(n, C);
      reign.Defenses = n; reign.ReignPts = num_(reign.ReignPts) + pts; writeRow_(rt, reign);
      ace.CareerPts = num_(ace.CareerPts) + pts; ace.Defenses = num_(ace.Defenses) + 1; ace.BestReignPts = Math.max(num_(ace.BestReignPts), reign.ReignPts); savePlayers_(pt);
      if (bounty + pot) ledger_(C, ace, bounty + pot, '🛡️ Iron Ace: survived the Ajax Assassins Rule (bounty ' + bounty + ' + pot ' + pot + ')');
    }
    aarSet_('AAR_DONE', { reign: S.reign, level: S.level });
    aarSet_('AAR', null);
    const bets = aarBetSettle_(aarBetKey_(S), 'ace');
    setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
    log_('system', 'Ajax Assassins Rule', 'Iron Ace: ' + (ace ? ace.Discord : '?') + ' · ' + gang + ' vs ' + bar);
    const ip = newsPic_('iron', { title: 'IRON ACE', right: 'Survived the Gauntlet', big: 'Ace ' + bar + ', gang ' + gang, note: (ace ? norm_(ace.Discord) : 'The Ace') + ' scored ' + aceRuns + ', counted at ' + aarPct_(f), rows: [['The gang', S.members.map(function (e) { const p = findBy_(pt, e); return p ? norm_(p.Discord) : '?'; }).join(', '), ''], ['The Ace takes', 'Bounty and pot', '+' + cb_(bounty + pot)]] });
    if (ip) post_('🛡️ **IRON ACE!** ♠️ ' + who_(ace) + ' holds off the gang.\nThe next gang (' + (S.need + 1) + ' clubs) can form at **' + (A.start + (S.level + 1) * A.step) + '** straight defenses.' + bets + '\n' + AAR_TAG_ + ip);
    else post_('🛡️ **IRON ACE!** ' + math + '. ♠️ ' + who_(ace) + ' holds off the gang (' + aarNames_(pt, S.members) + ') and survives ' + AAR_NAME_ + '.\n' +
      'One more defense, and **+' + cb_((bounty + pot)) + '** (the ' + cb_(bounty) + ' bounty and the gang\'s ' + cb_(pot) + ' pot). The next gang (' + (S.need + 1) + ' clubs) can form at **' + (A.start + (S.level + 1) * A.step) + '** straight defenses.' + bets + '\n' + AAR_TAG_);
    return;
  }
  // Toppled: buy-ins back, then seed the gang (best run margin vs the Ace first; then ladder spot) and play off.
  aarRefundAll_(S, 'the gang won');
  const rank = function (e) { const p = findBy_(pt, e); return p && hasRank_(p) ? Number(p.Rank) : 999; };
  const res = {}; G.forEach(function (g) { res[lc_(g.email)] = g; });
  const mg = function (e) { const g = res[lc_(e)] || {}; return (Number(g.ra) || 0) - (Number(g.rb) || 0); };
  S.seeds = S.members.slice().sort(function (a, b) { return mg(b) - mg(a) || rank(a) - rank(b); });
  S.alive = S.seeds.slice(); S.out = []; S.round = 0; S.phase = 'playoff'; aarSet_('AAR', S);
  const bets = aarBetSettle_(aarBetKey_(S), 'gang');
  const tp = newsPic_('gang', { title: 'THE ACE FALLS', right: 'Buy-ins come back', big: 'Gang ' + gang + ', Ace ' + bar, note: (ace ? norm_(ace.Discord) : 'The Ace') + ' scored ' + aceRuns + ', counted at ' + aarPct_(f), rows: S.seeds.slice(0, 8).map(function (e, i) { const p = findBy_(pt, e); return ['Seed ' + (i + 1), p ? norm_(p.Discord) : '?', '']; }) });
  if (tp) post_('🗡️ **THE ASSASSINS GOT THE ACE.** ♠️ ' + esc_(ace ? ace.Discord : 'The Ace') + ' falls. Now the gang plays off for the Hill.' + bets + '\n' + AAR_TAG_ + tp);
  else post_('🗡️ **THE ASSASSINS GOT HIM.** ' + math + '. ♠️ ' + esc_(ace ? ace.Discord : 'The Ace') + ' falls to the gang, and everyone\'s buy-in comes back.\n' +
    'Now the gang plays off for the Hill. Seeds: ' + S.seeds.map(function (e, i) { const p = findBy_(pt, e); return (i + 1) + '. ' + esc_(p ? p.Discord : '?'); }).join(' · ') + bets + '\n' + AAR_TAG_);
  aarRound_();
}

// One round of the gang's playoff: top seeds get byes until the field is a power of two; lower seed starts the game.
function aarRound_() {
  const S = aarGet_('AAR'); if (!S || S.phase !== 'playoff') return;
  if (S.alive.length <= 1) return aarFinish_(S.alive[0]);
  const C = cfg_(), A = aarCfg_(C), pt = players_(), ct = challenges_();
  let P = 1; while (P < S.alive.length) P *= 2;
  const byes = P - S.alive.length, wait = S.alive.slice(0, byes), play = S.alive.slice(byes), deadline = hoursFrom_(now_(), A.hours);
  S.round = (S.round || 0) + 1; S.wait = wait; S.pend = [];
  const lines = [];
  for (let i = 0; i < play.length / 2; i++) {
    const hi = findBy_(pt, play[i]), lo = findBy_(pt, play[play.length - 1 - i]);
    const c = newChallenge_(ct, 'Playoff', 'Accepted', lo, hi, deadline, '🗡️ Ajax Assassins Rule · playoff round ' + S.round);
    ct.rows.push(c);
    S.games[c.ID] = { email: lo.Email, result: '' }; S.pend.push(c.ID);
    lines.push('> ⚔️ ' + who_(lo) + ' vs ' + who_(hi) + ' · 👉 [' + esc_(lo.Discord) + ', start it](<https://play.smallball.com/?sbx_as=' + norm_(lo.ClubID) + '#/team/' + norm_(hi.ClubID) + '>)');
  }
  aarSet_('AAR', S);
  const last = S.alive.length === 2;
  post_('🗡️ **Assassins playoff' + (last ? ': for the Hill' : ', round ' + S.round) + '**\n' + lines.join('\n') + '\n' +
    (wait.length ? '⏳ Waiting for the winner' + (wait.length > 1 ? 's' : '') + ': ' + aarNames_(pt, wait) + '\n' : '') +
    'One BigLeague game each, by ' + ts_(deadline) + '. A tie or no game sends the higher seed through.' + (last ? ' The winner is the new ♠️ Ace.' : ''));
}
function aarRoundCheck_() {
  const S = aarGet_('AAR'); if (!S || S.phase !== 'playoff') return;
  if (S.pend.some(function (id) { return S.games[id].result !== 'done'; })) return;
  const winners = S.pend.map(function (id) { return S.games[id].winner; });
  S.pend.forEach(function (id) { S.out.push({ email: S.games[id].loser, round: S.round }); });
  const seedIx = function (e) { return S.seeds.map(lc_).indexOf(lc_(e)); };
  S.alive = S.wait.concat(winners).sort(function (a, b) { return seedIx(a) - seedIx(b); });
  aarSet_('AAR', S);
  aarRound_();
}

// 👑 The playoff winner takes the Hill. Old Ace at #1 (no wait to charge back), then the rest of the gang by finish.
function aarFinish_(winnerEmail) {
  const S = aarGet_('AAR'), C = cfg_(), A = aarCfg_(C), pt = players_();
  const W = findBy_(pt, winnerEmail), old = findBy_(pt, S.ace);
  if (!W) { aarSet_('AAR', null); return; }
  const rest = S.out.slice().sort(function (a, b) { return b.round - a.round || S.seeds.map(lc_).indexOf(lc_(a.email)) - S.seeds.map(lc_).indexOf(lc_(b.email)); })
    .map(function (o) { return findBy_(pt, o.email); }).filter(Boolean);
  const r = endReign_('🗡️ Ajax Assassins Rule: ' + aarNames_(pt, S.members));
  const lad = ladder_(pt).filter(function (p) { return p !== W && p !== old && rest.indexOf(p) < 0; });
  W.Rank = 0;
  const front = (old ? [old] : []).concat(rest);
  const all = front.concat(lad); setLadder_(all);
  savePlayers_(pt);
  const cb = startReign_(W, false, C, true);
  savePlayers_(pt);
  // The old Ace can charge back at once: no rematch wait with the new Ace, no recovery.
  if (old) { const P = PropertiesService.getScriptProperties(); let m = {}; try { m = JSON.parse(P.getProperty('MULLIGAN_FREE') || '{}'); } catch (e) { }
    m[lc_(old.Email)] = Date.now() + 72 * 3600e3; P.setProperty('MULLIGAN_FREE', JSON.stringify(m)); setRest_(old.Email, 0); }
  // 💰 The bounty, split by finish.
  const bounty = aarBounty_(S.defs, A), pay = [];
  if (bounty) {
    const others = S.members.filter(function (e) { return lc_(e) !== lc_(W.Email); });
    const top = Math.round(bounty * (S.members.length === 2 ? 0.6 : 0.5)), each = others.length ? Math.floor((bounty - top) / others.length) : 0;
    ledger_(C, W, top, '🗡️ Ajax Assassins Rule bounty (new Ace)'); pay.push(esc_(W.Discord) + ' +' + cb_(top));
    others.forEach(function (e) { const p = findBy_(pt, e); if (p && each) { ledger_(C, p, each, '🗡️ Ajax Assassins Rule bounty'); pay.push(esc_(p.Discord) + ' +' + cb_(each)); } });
  }
  aarSet_('AAR', null);
  setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
  log_('system', 'Ajax Assassins Rule', 'New Ace ' + W.Discord + ' (old Ace ' + (old ? old.Discord : '?') + ')');
  post_('👑 **NEW ACE!** ' + who_(W) + ' wins the Assassins playoff and takes the Hill.\n' +
    (old ? '♠️ ' + esc_(old.Discord) + "'s reign ends at " + (r ? num_(r.Defenses) : S.defs) + ' defenses. They slot in at **#1** and can charge back right away.\n' : '') +
    (rest.length ? 'The rest of the gang: ' + rest.map(function (p) { return esc_(p.Discord) + ' **#' + p.Rank + '**'; }).join(' · ') + '\n' : '') +
    (pay.length ? '💰 Bounty paid: ' + pay.join(' · ') + '\n' : '') + (cb ? cb + '\n' : '') + AAR_TAG_);
}

function voidChallenge_(ct, c, why) {
  if (c.Type === 'Gauntlet' || c.Type === 'Playoff') return aarResult_(ct, c, 0, 0, 'void', 'deadline');
  if (/🪤/.test(String(c.Notes || ''))) try { const d0 = findBy_(players_(), c.Defender); if (d0) trapSet_(d0, true); } catch (e) { }   // 🪤 v4.48: the trap is set again
  const bk = bookSettle_(c, 0, 0, true);
  if (bk) why += ' ' + bk;
  try { const pk = potSettle_(c, 0, 0, true); if (pk) why += ' ' + pk; } catch (e) { }
  const ib = refundItems_(cfg_(), c); if (ib) why += ' ' + ib;
  c.Status = 'Void';
  c.Notes = (c.Notes ? c.Notes + ' · ' : '') + why;
  writeRow_(ct, c);
  log_('system', 'Void', c.ID + ': ' + why);
  if (c.Type === 'Revenge') {
    clearRevenge_();
    post_("🕳️ The Ace's Revenge (" + esc_(c.ChallengerName) + ' vs ' + esc_(c.DefenderName) + ') is void: ' + why + '. The Ace keeps the hill.');
  } else {
    post_('🕳️ Challenge ' + esc_(c.ChallengerName) + ' vs ' + esc_(c.DefenderName) + ' is void: ' + why + '.');
  }
}

// ───────────────────────────── 🛒 Brawl Bucks items ─────────────────────────────
// Buy an item from the shop (the Master Form) and hold it until you need it. Prices are set when you buy:
// the Ace pays more (ITEM_ACE_X), so suiting up on the way up is the smart play.
//   🥊 Brass Knuckles (defense): used by itself on the next charge against you. The challenger needs 1 more run
//      (a title charge needs a 2-run win).
//   🧽 Margin Eraser (offense): pick it on the charge form. Win your charge by any amount. It cancels Brass Knuckles.
//   🪜 Ladder Jump (offense): pick it on the charge form. Charge one spot further than the normal reach.
function itemCool_(C) { const v = String(C.ITEM_COOLDOWN_HOURS == null ? '' : C.ITEM_COOLDOWN_HOURS).trim(); return v === '' ? 24 : Math.max(0, Number(v) || 0); }   // 0 = no cooldown
// One item per side per charge; each player can use one item every ITEM_COOLDOWN_HOURS (0 = no limit). Items used on a charge that
// gets voided come back. Purchases and items in play are public: they post in Discord and show on the HtH Leaderboard.
// Every Hill game also pays Brawl Bucks (PLAY_BUCKS), so you don't have to bet to afford items.
const ITEMS = {
  knuckles: { icon: '🥊', name: 'Brass Knuckles', kind: 'defense or title charge', what: 'On the next charge against you, the challenger needs 1 more run (a title charge needs a 2-run win). Or throw them on your own charge at the Ace as a 💥 Knockout Punch: take the hill by 4+ and the old Ace drops to the bottom of the ladder with no Ace\'s Revenge (only halfway down if the Ace wore Brass Knuckles)' },
  eraser: { icon: '🧽', name: 'Margin Eraser', kind: 'offense', what: 'Win your charge by any amount. Cancels Brass Knuckles' },
  jump: { icon: '🪜', name: 'Ladder Jump', kind: 'offense', what: 'Charge one spot further than the normal reach' },
  jumpplus: { icon: '🪜', name: 'Ladder Jump+', kind: 'offense', what: 'Charge one spot further than the normal reach, and any win will do' },
  mulligan: { icon: '🔁', name: 'Mulligan', kind: 'title charge', what: 'Charge the Ace with it and a loss doesn\'t count against you: no slide down the ladder, no recovery, and no wait to charge the Ace again once the mound lets you' },
  bounty: { icon: '💰', name: 'Bounty Hunter', kind: 'title charge', what: 'Charge the Ace with it and take the hill: you collect ₵2.5 for every reign point the old Ace built (₵250 at least; an Ace\'s Revenge reign counts the reign it came back from too)' },
  rain: { icon: '🌧️', name: 'Rain Delay', kind: 'streak', what: 'Saves your 🔥 Hill streak once, on a day you don\'t play' },
  slot: { icon: '🎫', name: 'Extra Hill Club', kind: 'team slot', what: 'Room for one more of your clubs on Hold the Hill (2nd club ₵20,000, 3rd club ₵30,000, 3 at most). Then register that club on the Master Form (📝 Register my club) or with /join: it starts at the bottom of the ladder. The Club Bucks you pay are spread evenly across every other owner on Hold the Hill, and so is 75% of what that club earns (your main club pays 25% with one extra club, 50% with two). Extra clubs are heavy: they charge one spot up at a time and the Ace only from #1. Your clubs share one wallet and can\'t charge each other. Good for the season you buy it in: when the next season opens, the extra club leaves the Hill (buy again to bring it back)' },
  // 🛒 v4.48 Season 2 items (Slip's package, Dec 15; "Hill items go go", Dec 21). On sale from NEW_ITEMS_FROM (Season 2).
  shield: { icon: '🛡️', name: 'Shield', kind: 'defense, from your bag', what: 'Put it up from your bag: nobody can charge you for 6 hours. Charging someone yourself drops it. Not for the Ace' },
  bench: { icon: '🩹', name: 'Bench Insurance', kind: 'ladder charge', what: 'Put it on your own ladder charge: lose and you don\'t drop' },
  double: { icon: '🎲', name: 'Double or Nothing', kind: 'charge', what: 'Put it on your own charge: win it and you get a ₵3,000 bonus plus your win pay again; lose and you drop 1 extra spot' },
  called: { icon: '🎯', name: 'Called Shot', kind: 'charge', what: 'Call your margin (1-8 runs) when you charge: win by that much or more for ₵1,000 a run called' },
  trap: { icon: '🪤', name: 'Trap Card', kind: 'defense, from your bag', what: 'Set it on your spot: the next club that charges you and loses drops 2 extra spots. Your Brass Knuckles wait in the bag while it\'s set. Not for the Ace' },
  walk: { icon: '🚶', name: 'Intentional Walk', kind: 'defense, from your bag', what: 'Name a club: their next ladder charge on you is walked (it doesn\'t count; they get ₵250 and one extra spot of reach). Not for the Ace' },
  walk4: { icon: '🚶', name: 'Walk 4-Pack', kind: 'defense, from your bag', what: 'Four Intentional Walks at once: name up to four clubs' },
  golden: { icon: '🥇', name: 'Golden Knuckles', kind: 'title charge', what: 'Earned, never sold: every club promoted from the Farm Hill gets one. Charge the Ace from anywhere on the ladder, any time (the open mound, recovery and rematch waits don\'t apply), and any win takes the hill. One use' },
};
const shopKeys_ = (C) => Object.keys(ITEMS).filter(function (k) { return k !== 'golden' && !(k === 'slot' && slotsOff_(C || cfg_())) && (NEW_ITEMS_.indexOf(k) < 0 || newItemsOn_(C || cfg_())); });   // 🥇 Golden Knuckles are earned, not sold
const itemLabel_ = (k) => ITEMS[k].icon + ' ' + ITEMS[k].name;
// 🛒 v4.48 Season 2 items: state lives in script properties, one set per ladder.
const NEW_ITEMS_ = ['shield', 'bench', 'double', 'called', 'trap', 'walk', 'walk4'], BAG_ITEMS_ = ['shield', 'trap', 'walk', 'walk4'];
function newItemsOn_(C) { return Number(C && C.SEASON) >= (Number(C && C.NEW_ITEMS_FROM) || 2); }
function niRule_(C, k) {
  const d = { shield: 6, called: 1000, double: 3000, trap: 2, walkpay: 250, immune: 3 };
  norm_(C && C.NEW_ITEM_RULES).split(/[\s,]+/).forEach(function (kv) { const m = /^(\w+):(\d+(?:\.\d+)?)$/.exec(kv); if (m && d[m[1]] != null) d[m[1]] = Number(m[2]); });
  return d[k];
}
function niGet_(n) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('NI_' + n + (isFarm_() ? '_FARM' : '')) || '{}') || {}; } catch (e) { return {}; } }
function niSet_(n, o) { PropertiesService.getScriptProperties().setProperty('NI_' + n + (isFarm_() ? '_FARM' : ''), JSON.stringify(o || {})); }
function shieldUntil_(p) { const t = p && niGet_('SHIELD')[lc_(p.Email)]; return t && new Date(t) > now_() ? new Date(t) : null; }
function shieldDrop_(p) { const S = niGet_('SHIELD'); if (p && S[lc_(p.Email)]) { delete S[lc_(p.Email)]; niSet_('SHIELD', S); return true; } return false; }
function trapOn_(p) { return !!(p && niGet_('TRAP')[lc_(p.Email)]); }
function trapSet_(p, on) { const T = niGet_('TRAP'); if (on) T[lc_(p.Email)] = now_().toISOString(); else delete T[lc_(p.Email)]; niSet_('TRAP', T); }
function walkJump_(p) { return !!(p && niGet_('WALKJUMP')[lc_(p.Email)]); }
// 🚶 A walked club "takes its base": no charge, +₵ and one extra spot of reach on its next ladder charge. Counts toward immunity.
function walkPerks_(C, ch, df) {
  const pay = niRule_(C, 'walkpay'); if (pay) ledger_(C, ch, pay, '🚶 Walked by ' + norm_(df.Discord));
  const J = niGet_('WALKJUMP'); J[lc_(ch.Email)] = now_().toISOString(); niSet_('WALKJUMP', J);
  const N = niGet_('WALKN'), k = String(C.SEASON) + '|' + lc_(df.Email) + '|' + lc_(ch.Email); N[k] = (N[k] || 0) + 1; niSet_('WALKN', N);
  log_('system', '🚶 Walk', norm_(df.Discord) + ' walks ' + norm_(ch.Discord));
  post_('🚶 **Intentional walk!** ' + who_(df) + ' puts ' + who_(ch) + ' on first: that charge doesn\'t happen.\n' + esc_(ch.Discord) + ' takes the base: **+' + cb_(pay) + '**, no drop, no wait, and **one extra spot of reach** on their next ladder charge.');
}
function walksLeft_(C, df, ch) { const n = niGet_('WALKN')[String(C.SEASON) + '|' + lc_(df.Email) + '|' + lc_(ch.Email)] || 0; return n < niRule_(C, 'immune'); }
// 🎒 Use an item from your bag (Shield, Trap Card, Intentional Walk, Walk 4-Pack): Master Form or /use.
function doBag_(sub) {
  const key = itemKeyOf_(sub.f[Q.BAG_ITEM]);
  if (BAG_ITEMS_.indexOf(key) < 0) fail_('🎒 Pick 🛡️ Shield, 🪤 Trap Card, 🚶 Intentional Walk or the 🚶 Walk 4-Pack. Charge items go on the charge itself.');
  const acc = lc_(acct_(sub.email)), want = norm_(sub.f[Q.BAG_CLUB]).replace(/\D/g, ''), mine = [];
  LADS_.forEach(function (l) { if (l === 'farm' && !farmReady_()) return; withLad_(l, function () { players_().rows.forEach(function (r) { if (r.Status === 'Active' && lc_(acct_(r.Email)) === acc && (!want || norm_(r.ClubID) === want)) mine.push({ lad: l, email: r.Email }); }); }); });
  if (!mine.length) fail_(want ? 'Club ' + want + ' isn\'t one of your active clubs on the Hill or the Farm.' : 'You have no club on Hold the Hill or the Farm Hill.');
  if (mine.length > 1) fail_('🎒 You have ' + mine.length + ' clubs on the ladders: say which one (its club ID) in the "' + Q.BAG_CLUB + '" box, or club: in /use.');
  return withLad_(mine[0].lad, function () { return useBag1_(cfg_(), mine[0].email, key, norm_(sub.f[Q.WALK_WHO])); });
}
function useBag1_(C, email, key, whoTxt) {
  if (!itemsOn_(C)) fail_('Items are switched off right now.');
  if (!newItemsOn_(C)) fail_('🛒 ' + ITEMS[key].name + ' goes on sale in Season 2.');
  const pt = players_(), me = findBy_(pt, email), ace = ace_(pt);
  if (!me || me.Status !== 'Active') fail_('That club isn\'t active.');
  if (ace === me) fail_((isFarm_() ? '🐕 The Farm Dog' : '♠️ The Ace') + ' can\'t use ' + ITEMS[key].icon + ' ' + ITEMS[key].name + ': the mound is always open to its challengers.');
  const ct = challenges_(), open = openFor_(ct, me.Email), inv = inventory_(C);
  const take = function (cid) { let bought = false; if (holds_(inv, me.Email, key) < 1) { buyItem_(C, me, key, false); bought = true; } itemRow_(C, me, key, 'Used', '', cid || '', bought ? 'Bought on the spot' : ''); return bought ? ' (bought on the spot, ' + cb_(priceFor_(C, key, false)) + ')' : ''; };
  if (key === 'shield') {
    if (open) fail_('🛡️ You\'re in an open charge (' + open.ID + '). Put the Shield up once it\'s settled.');
    if (shieldUntil_(me)) fail_('🛡️ Your Shield is already up until ' + ts_(shieldUntil_(me)) + '.');
    const b = take(), until = hoursFrom_(now_(), niRule_(C, 'shield')), S = niGet_('SHIELD'); S[lc_(me.Email)] = until.toISOString(); niSet_('SHIELD', S);
    log_(email, 'Item used', 'shield until ' + until.toISOString());
    post_('🛡️ ' + who_(me) + ' puts up a **Shield**' + b + ': nobody can charge **#' + me.Rank + '** until ' + ts_(until) + '. (Charging someone drops it.)');
    return;
  }
  if (key === 'trap') {
    if (trapOn_(me)) fail_('🪤 You already have a trap set.');
    const b = take(); trapSet_(me, true); log_(email, 'Item used', 'trap');
    post_('🪤 A **Trap Card** is set on **#' + me.Rank + '** (' + esc_(me.Discord) + ')' + b + '. Charge them and lose, and you fall ' + niRule_(C, 'trap') + ' extra spots. 🥊 Their Brass Knuckles wait in the bag while it\'s set.', 'shop');
    return;
  }
  // 🚶 walks: name the club(s)
  const max = key === 'walk4' ? 4 : 1, parts = String(whoTxt || '').split(/[,;\n]+|\s{2,}/).map(norm_).filter(Boolean);
  if (!parts.length) fail_('🚶 Name the club' + (max > 1 ? 's (up to 4, club IDs or names, separated by commas)' : ' (its club ID or owner name)') + ' to walk.');
  if (parts.length > max) fail_('🚶 ' + (max === 1 ? 'One Intentional Walk walks one club. The 🚶 Walk 4-Pack walks up to four.' : 'The Walk 4-Pack walks up to four clubs.'));
  const targets = parts.map(function (t) {
    const d = t.replace(/\D/g, ''), hit = pt.rows.filter(function (r) { return r.Status === 'Active' && ((d.length >= 3 && norm_(r.ClubID) === d) || lc_(r.Discord) === lc_(t) || lc_(r.Club) === lc_(t)); });
    if (hit.length !== 1) fail_('🚶 ' + (hit.length ? '"' + t + '" matches more than one club: use the club ID.' : 'No active club "' + t + '" on ' + (isFarm_() ? 'the Farm Hill' : 'Hold the Hill') + '.'));
    const o = hit[0];
    if (o === me || sameOwner_(me, o)) fail_('🚶 ' + norm_(o.Club) + ' is your own club.');
    if (!walksLeft_(C, me, o)) fail_('🚶 You\'ve walked ' + norm_(o.Discord) + ' ' + niRule_(C, 'immune') + ' times this season: they\'re immune to your walks now.');
    return o;
  });
  const b = take();
  const W = niGet_('WALKS'), mineW = W[lc_(me.Email)] = W[lc_(me.Email)] || {}, now = [], later = [];
  targets.forEach(function (o) {
    const c = ct.rows.find(function (x) { return OPEN.indexOf(x.Status) >= 0 && x.Type === 'Ladder' && lc_(x.Challenger) === lc_(o.Email) && lc_(x.Defender) === lc_(me.Email); });
    if (c && !norm_(c.GameID)) now.push([o, c]); else { mineW[lc_(o.Email)] = now_().toISOString(); later.push(o); }
  });
  niSet_('WALKS', W);
  log_(email, 'Item used', key + ': ' + targets.map(function (o) { return o.Discord; }).join(', '));
  if (later.length) post_('🚶 ' + who_(me) + ' signals for the **Intentional Walk**' + b + ': the next ladder charge from ' + later.map(function (o) { return '**' + esc_(o.Discord) + '**'; }).join(', ') + ' on them gets walked.', 'shop');
  now.forEach(function (x) { voidChallenge_(ct, x[1], '🚶 walked by ' + norm_(me.Discord)); walkPerks_(C, x[0], me); });
}
function itemsOn_(C) { return /^true$/i.test(norm_(C.ITEMS_ON)) && lc_(C.BOOK_ON) !== 'false'; }   // Farm games pay and use items too, even without a Farm sportsbook
function itemPrices_(C) {
  const out = { knuckles: 2500, eraser: 2000, jump: 1500, jumpplus: 3000, rain: 1000, mulligan: 2000, bounty: 1500, shield: 2000, bench: 1750, double: 1500, called: 1500, trap: 2000, walk: 1750, walk4: 6500 };
  norm_(C.ITEM_PRICES).split(/[\s,]+/).forEach(function (kv) { const m = /^(\w+):(\d+)$/.exec(kv); if (m && out[m[1]] != null) out[m[1]] = Number(m[2]); });
  if (!slotsOff_(C)) out.slot = slotPrices_(C)[0];   // 🎫 the 2nd-club price (the 3rd costs more: slotPrice_)
  if (!newItemsOn_(C)) NEW_ITEMS_.forEach(function (k) { delete out[k]; });   // 🛒 v4.48: on sale from Season 2
  return out;
}
// 🎫 v4.03: Extra Hill Club prices, one per extra club on Hold the Hill (2nd, 3rd…).
// 🎫 v4.11 (Slip, Dec 15: "Turn extra hill clubs off"): SLOT_PRICES = off (or 0 / none) turns Extra Hill Clubs off: no slot in the shop, no new extra clubs.
function slotsOff_(C) { return /^(off|0|none|false|no)$/i.test(norm_(C && C.SLOT_PRICES)); }
function slotPrices_(C) {
  if (slotsOff_(C)) return [];
  const L = String(C.SLOT_PRICES == null || norm_(C.SLOT_PRICES) === '' ? '20000,30000' : C.SLOT_PRICES).split(/[\s,]+/).map(Number).filter(function (n) { return n > 0; });
  return L.length ? L : [2000, 3000];
}
// 💸 v4.03 (Slip, Dec 15: "Can we make it where those brawl bucks get spread evenly across the whole hill?"): what an Extra Hill
// Club costs goes to every other owner with an active club on Hold the Hill, evenly, one share per owner (not per club), like a
// commish fine; the odd Brawl Bucks left over go 1 each from the top of the ladder down. Returns { n: owners paid, share, rem }.
let SLOT_SPREAD_ = null;
function slotSpread_(C, buyer, amt, why) {
  const me = lc_(acct_(buyer.Email)), seen = {};
  const others = withLad_('', function () { return players_().rows; }).filter(function (x) { return x.Status === 'Active' && hasRank_(x); })
    .sort(function (x, y) { return Number(x.Rank) - Number(y.Rank); })
    .filter(function (x) { const a = lc_(acct_(x.Email)); if (a === me || seen[a]) return false; seen[a] = 1; return true; });
  if (!others.length) return { n: 0, share: 0, rem: 0 };
  const share = Math.floor(amt / others.length), rem = amt - share * others.length;
  others.forEach(function (x, i) {
    const give = share + (i < rem ? 1 : 0);
    if (give > 0) appendObj_(SHEETS.LEDGER, { Date: now_(), Season: C.SEASON, Email: acct_(x.Email), Player: norm_(x.Discord), Amount: give, Reason: why || 'Share of ' + norm_(buyer.Discord) + "'s 🎫 Extra Hill Club" });
  });
  return { n: others.length, share: share, rem: rem };
}
// This account's active clubs on Hold the Hill (the main ladder).
function mainClubs_(email) { const a = lc_(acct_(email)); return withLad_('', function () { return players_().rows.filter(function (p) { return p.Status === 'Active' && lc_(acct_(p.Email)) === a; }); }); }
// What this owner's next 🎫 slot costs: { n: which club it'd be (2, 3…), price } or null at the most clubs. An owner not on Hold the
// Hill yet still gets the first club free, so a slot bought then is for the 2nd. Unused slots they hold count as clubs.
function slotPrice_(C, email, inv) {
  if (slotsOff_(C)) return null;
  const L = slotPrices_(C), n = Math.max(1, mainClubs_(email).length) + holds_(inv || inventory_(C), email, 'slot') + 1;
  return n - 2 < L.length ? { n: n, price: L[n - 2] } : null;
}
const ordinal_ = (n) => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
const aceX_ = (C) => Math.max(1, Number(C.ITEM_ACE_X) || 2);
function priceFor_(C, key, isAce) { return Math.round(itemPrices_(C)[key] * (isAce ? aceX_(C) : 1) * (farmRules_() && key !== 'slot' ? farmPriceX_(C) : 1)); }
function farmPriceX_(C) { const x = Number(C.FARM_ITEM_PRICE); return x > 0 && x <= 1 ? x : 0.33; }   // 🌱 v4.35
function itemKeyOf_(txt) { const l = lc_(txt); const hk = Object.keys(HOLIDAY_SKIN_).filter(function (k) { return l.indexOf(lc_(HOLIDAY_SKIN_[k][1])) >= 0; })[0]; if (hk) return hk;
  if (/4-?pack|^walk ?4$/.test(l)) return 'walk4'; if (/\bwalk\b/.test(l)) return 'walk'; if (/shield/.test(l)) return 'shield'; if (/bench|insurance/.test(l)) return 'bench';
  if (/double or nothing|^double$|🎲/.test(l)) return 'double'; if (/called shot|^called$/.test(l)) return 'called'; if (/trap/.test(l)) return 'trap';
  return /extra (hill )?club|team slot|^slot$|🎫/.test(l) ? 'slot' : /golden/.test(l) ? 'golden' : /mulligan/.test(l) ? 'mulligan' : /bounty/.test(l) ? 'bounty' : /knuckle|knockout/.test(l) ? 'knuckles' : /eraser/.test(l) ? 'eraser' : /jump\s*(\+|plus)/.test(l) ? 'jumpplus' : /jump/.test(l) ? 'jump' : /rain|delay/.test(l) ? 'rain' : ''; }
// What each player holds this season: bought - used + refunded.
function inventory_(C) {
  const season = String(C.SEASON), inv = {}, sp = {}, real = !isSpecial_(C), fr = farmRules_();
  try {
    readTable_(SHEETS.ITEMS).rows.forEach(function (x) {
      const e = lc_(x.Email), k = norm_(x.Item); if (!ITEMS[k]) return;
      if (k !== 'golden' && k !== 'slot' && farmItem_(x) !== fr) return;   // 🌱 v4.35: Farm items count on the Farm only, Hill items on the Hill only
      const xs0 = Number(x.Season);   // 🛒 v4.23: a special ladder's bought-and-unused items carry into the next real season (the starter set doesn't)
      if (real && k !== 'golden' && k !== 'slot' && xs0 % 1 !== 0 && xs0 < Number(season)) {
        const o = (sp[e] = sp[e] || {})[k] = sp[e][k] || { b: 0, n: 0 };
        if (x.Action === 'Bought') o.b++;
        o.n += x.Action === 'Bought' || x.Action === 'Refunded' || x.Action === 'Granted' ? 1 : x.Action === 'Used' ? -1 : 0;
        return;
      }
      if (k !== 'golden') {   // 🥇 Golden Knuckles carry over everywhere. 🎄 v4.12: a special ladder (Holiday) counts only its own items;
        const xs = String(x.Season);   // a real season counts every real season's items (they hold over), never a special ladder's; 🎫 slots: this season only
        if (k === 'slot' || isSpecial_(C) ? xs !== season : (Number(xs) % 1 !== 0 || Number(xs) > Number(season))) return;
      }
      if (!inv[e]) { inv[e] = {}; Object.keys(ITEMS).forEach(function (q) { inv[e][q] = 0; }); }
      inv[e][k] += x.Action === 'Bought' || x.Action === 'Refunded' || x.Action === 'Granted' ? 1 : x.Action === 'Used' ? -1 : 0;
    });
    Object.keys(sp).forEach(function (e) { Object.keys(sp[e]).forEach(function (k) { const o = sp[e][k], c = Math.max(0, Math.min(o.b, o.n)); if (!c) return;
      if (!inv[e]) { inv[e] = {}; Object.keys(ITEMS).forEach(function (q) { inv[e][q] = 0; }); } inv[e][k] += c; }); });
  } catch (e) { }
  return inv;
}
const holds_ = (inv, email, key) => ((inv[lc_(acct_(email))] || {})[key] || 0);
// When this player last used an item (refunded uses don't count).
function lastItemUse_(C, email) {
  const season = String(C.SEASON), refunded = {}; let last = 0;
  const rows = readTable_(SHEETS.ITEMS).rows.filter(function (x) { return String(x.Season) === season && lc_(x.Email) === lc_(email); });
  rows.forEach(function (x) { if (x.Action === 'Refunded') refunded[x.ChallengeID + ':' + x.Item] = true; });
  rows.forEach(function (x) { if (x.Action === 'Used' && x.Item !== 'rain' && !refunded[x.ChallengeID + ':' + x.Item]) last = Math.max(last, new Date(x.Date).getTime()); });
  return last;
}
function itemCooling_(C, email) {
  const h = itemCool_(C); if (!h) return null;
  const last = lastItemUse_(C, acct_(email));
  return last && now_().getTime() - last < h * 3600e3 ? new Date(last + h * 3600e3) : null;
}
function itemRow_(C, p, key, action, price, cid, note) {
  if (farmRules_() && key !== 'golden' && key !== 'slot') note = FARM_ITEM_TAG_ + (note ? ' · ' + note : '');   // 🌱 v4.35: a Farm item, used on the Farm
  appendObj_(SHEETS.ITEMS, { Date: now_(), Season: C.SEASON, Email: acct_(p.Email), Player: p.Discord, Item: key, Action: action, Price: price || '', ChallengeID: cid || '', Notes: note || '' });
}
function ledger_(C, p, amount, reason) {
  if (farmRules_() && Number(amount) > 0 && /^(Played|Won) /.test(String(reason))) {   // 🌱 v4.35: Farm game pay stops at FARM_PAY_CAP a day per owner
    const cap = Number(C.FARM_PAY_CAP) || 0;
    if (cap > 0) { const left = Math.max(0, cap - farmPaidToday_(p.Email)); if (left < amount) { if (FARM_CAP_LOG_) FARM_CAP_LOG_.push(norm_(p.Discord)); amount = left; } }
    if (!(amount > 0)) return;
  }
  appendObj_(SHEETS.LEDGER, { Date: now_(), Season: C.SEASON, Email: acct_(p.Email), Player: p.Discord, Amount: amount, Reason: reason });
  if (Number(amount) > 0) try { slotTax_(C, p, Number(amount), reason); } catch (e) { log_('system', 'ERROR (🎫 tax)', String(e && e.stack || e)); }
}
// ₵ v4.32 (Slip, Dec 21: "Go for the new name and scale up"): Brawl Bucks are now Club Bucks, shown as ₵2,500.
function cb_(n) { const v = Number(n); if (n === '' || n == null || !isFinite(v)) return '₵' + n; return (v < 0 ? '−₵' : '₵') + Math.abs(v).toLocaleString('en-US'); }
const CB_X_ = 10;          // the one-time scale-up: every Club Bucks amount ×10 (CLUB10_V430)
const DINGER_RATE_ = 10;   // 🎰 Dingers are not scaled: 1 Dinger banked = ₵10
// 💰 Wallets carry from one season to the next (the season-open post always said so; until v4.32 they quietly started over).
// Adds one Ledger row per owner in season `to`: what they had at the end of `from`, less the starting stack they get anyway.
function carryWallets_(from, to, over) {
  const tag = '[CARRY:' + from + '>' + to + ']';
  if (readTable_(SHEETS.LEDGER).rows.some(function (x) { return String(x.Reason || '').indexOf(tag) >= 0; })) return 0;
  const C = Object.assign(cfg_(), over || {}), old = bankrolls_(Object.assign({}, C, { SEASON: from })), base = Number(C.BOOK_BANKROLL) || 10000, names = ownerNames_();
  let n = 0;
  Object.keys(old.bank).forEach(function (e) {
    const amt = Math.round(old.bank[e] - base); if (!e || !amt) return;
    appendObj_(SHEETS.LEDGER, { Date: now_(), Season: to, Email: e, Player: names[e] || e.split('@')[0], Amount: amt, Reason: '💰 Wallet carried over from ' + (String(from) === '1' ? 'Season 1' : 'season ' + from) + ' ' + tag }); n++;
  });
  log_('system', '💰 Wallets carried', n + ' owners, season ' + from + ' → ' + to);
  return n;
}
function ownerNames_() {
  const out = {};
  LADS_.forEach(function (l) { if (l === 'farm' && !farmReady_()) return; withLad_(l, function () { players_().rows.forEach(function (p) { const e = lc_(acct_(p.Email)); if (e && !out[e]) out[e] = p.Discord; }); }); });
  return out;
}
// ₵ One-time (v4.32): Brawl Bucks → Club Bucks ×10. Runs under the Hill's lock before any charge, bet or buy is handled,
// so nothing is ever priced at one scale and paid at the other.
function clubBucksOnce_() {
  const P = PropertiesService.getScriptProperties();
  if (P.getProperty('CLUB10_V432')) return;
  P.setProperty('CLUB10_V432', now_().toISOString());
  withLad_('', function () {
    try {
      let C = cfg_();
      const season = String(C.SEASON);
      // The starting stack as it was (the Config row, or the old 1,000 default if the row isn't there).
      const raw0 = readTable_(SHEETS.CONFIG).rows.filter(function (r) { return r.Key === 'BOOK_BANKROLL' && r.Value !== '' && r.Value !== null; })[0];
      const OLD = { BOOK_BANKROLL: raw0 ? Number(raw0.Value) : 1000 };
      // 1. Season 1 wallets were left behind when the Holiday Ladder opened: bring them over first (old scale).
      if (season === '1.5') try { carryWallets_('1', '1.5', OLD); } catch (e) { log_('system', 'ERROR (₵ carry)', String(e && e.stack || e)); }
      const before = bankrolls_(Object.assign(cfg_(), OLD));
      // 2. Money settings on the Config tab ×10 (only rows that are there; missing ones use the new ×10 defaults).
      const MONEY = { BOOK_BANKROLL: 1, BET_MAX_FLAT: 1, TOURNEY_BB_PLAY: 1, TOURNEY_BB_WIN: 1, TOURNEY_BB_PLACES: 1, TOURNEY_BB_STROKE: 1, ITEM_PRICES: 1, SLOT_PRICES: 1, PLAY_BUCKS: 1, STREAK_BUCKS: 1, STREAK_MILESTONES: 1, AAR_POT_MIN: 1, AAR_POT_STEP: 1, AAR_BOUNTY_PER: 1, BELL_BOUNTY: 1 };
      const done = [];
      readTable_(SHEETS.CONFIG).rows.forEach(function (r) {
        if (!MONEY[r.Key] || r.Value === '' || r.Value === null) return;
        const v = String(r.Value);
        let nv;
        if (r.Key === 'STREAK_MILESTONES') nv = v.replace(/(\d+)\s*:\s*(\d+)/g, function (m, d, b) { return d + ':' + Number(b) * CB_X_; });
        else if (/^\s*-?\d+(\.\d+)?\s*$/.test(v)) nv = Math.round(Number(v) * CB_X_);
        else nv = v.replace(/(^|[:,\s])(\d+)(?=$|[,\s])/g, function (m, pre, d) { return pre + Number(d) * CB_X_; });
        if (String(nv) !== v) { setCfg_(r.Key, nv); done.push(r.Key + ' ' + v + ' → ' + nv); }
      });
      // 3. Money that is out on the table right now: open bets, open wagers, the gang's pot, held winnings.
      const bt = readTable_(SHEETS.BETS); let nb = 0;
      bt.rows.forEach(function (b) { if (String(b.Season) !== season || b.Status !== 'Open') return; b.Stake = num_(b.Stake) * CB_X_; writeRow_(bt, b); nb++; });
      let nw = 0;
      try { const wt = readTable_(SHEETS.WAGERS); wt.rows.forEach(function (w) { if (String(w.Season) !== season || ['Offered', 'Accepted', 'Airing'].indexOf(w.Status) < 0) return; w.MakerStake = num_(w.MakerStake) * CB_X_; w.TakerStake = num_(w.TakerStake) * CB_X_; writeRow_(wt, w); nw++; }); } catch (e) { }
      try { const S = aarGet_('AAR'); if (S) { Object.keys(S.pot || {}).forEach(function (k) { S.pot[k] = (Number(S.pot[k]) || 0) * CB_X_; }); if (S.potAtStart) S.potAtStart = Number(S.potAtStart) * CB_X_; aarSet_('AAR', S); } } catch (e) { }
      let nu = 0;
      try { const U = unclaimed_(); U.rows.forEach(function (x) { if (x.ClaimedBy) return; U.sh.getRange(x._row, UNCLAIMED_HEAD_.indexOf('Amount') + 1).setValue(num_(x.Amount) * CB_X_); nu++; }); } catch (e) { }
      // 4. Every wallet ×10: one Ledger row each that tops it up to exactly ten times what it was.
      C = cfg_();
      const after = bankrolls_(C), names = ownerNames_(); let nl = 0;
      Object.keys(before.bank).forEach(function (e) {
        const want = Math.round(before.bank[e] * CB_X_), have = e in after.bank ? after.bank[e] : after.base, amt = want - have;
        if (!e || !amt) return;
        appendObj_(SHEETS.LEDGER, { Date: now_(), Season: C.SEASON, Email: e, Player: names[e] || e.split('@')[0], Amount: amt, Reason: '₵ Brawl Bucks became Club Bucks ×10 [CB10]' }); nl++;
      });
      log_('system', '₵ Club Bucks ×10', 'Config: ' + (done.join('; ') || 'nothing') + ' · ' + nb + ' open bets, ' + nw + ' wagers, ' + nu + ' held winnings, ' + nl + ' wallets');
    } catch (e) { log_('system', 'ERROR (₵ Club Bucks ×10)', String(e && e.stack || e)); }
    try { clubBucksForm_(); } catch (e) { log_('system', 'ERROR (₵ form rename)', String(e && e.stack || e)); }
    try { refreshFormChoices(); } catch (e) { }
    try { const C = cfg_(), top = bankrolls_(C), names = ownerNames_(), rows = Object.keys(top.bank).map(function (e) { return [names[e] || e.split('@')[0], top.bank[e]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 5);
      const pr = itemPrices_(C), msg = '# ₵ Brawl Bucks are now CLUB BUCKS\nSame money, new name, and **every amount is ×10**. Your wallet, the shop, game pay, streaks, bets and tournament payouts all went up together, so nothing you had is worth less.\n' +
        '💰 **Wallets:** ' + rows.map(function (r) { return esc_(r[0]) + ' ' + cb_(r[1]); }).join(' · ') + (rows.length ? ' …' : '') + '\n' +
        '🛒 **Shop:** ' + ['knuckles', 'eraser', 'jump', 'rain'].filter(function (k) { return pr[k]; }).map(function (k) { return itemLabel_(k) + ' ' + cb_(pr[k]); }).join(' · ') + '\n' +
        '🎟️ Daily free bet ' + cb_(FREE_BET) + ' · biggest bet ' + cb_(flat_(C)) + ' · 🎰 SBSN Dingers bank at ₵10 each (Dingers keep their name).\n' +
        '💸 Season 1 wallets came across to the 🎄 Holiday Ladder too (they had started over at the open by mistake).\n-# Look for the ₵ everywhere: Hill Leaderboard, Shop, Bet Board, SB Alerts and the Club Kit.';
      post_(msg);
      if (norm_(C.TALK_WEBHOOK_URL)) post_('💰 **Make it rain ₵.** Brawl Bucks are now **Club Bucks**, and everything just went **×10**. Same wallets, bigger numbers, bigger bets: biggest bet is now ' + cb_(flat_(C)) + '. Who\'s putting ₵' + (Number(flat_(C)) || 2500).toLocaleString('en-US') + ' on the Ace tonight? 🎰\n-# Full details in the Hill feed.', 'talk');
    } catch (e) { log_('system', 'ERROR (₵ post)', String(e && e.stack || e)); }
  });
}
// ₵ The Master Form's own wording: page titles, questions and the action choices (each choice keeps the page it goes to).
function clubBucksForm_() {
  const C = cfg_(); if (!C.FORM_ID) return;
  const form = FormApp.openById(C.FORM_ID), fix = function (t) { return String(t || '').replace(/Brawl Bucks/g, 'Club Bucks').replace(/Brawl Buck/g, 'Club Buck'); };
  form.getItems().forEach(function (it) {
    try { const t = it.getTitle(); if (/Brawl Buck/.test(t)) it.setTitle(fix(t)); } catch (e) { }
    try { const h = it.getHelpText(); if (/Brawl Buck/.test(h)) it.setHelpText(fix(h)); } catch (e) { }
    if (it.getType() === FormApp.ItemType.MULTIPLE_CHOICE) try {
      const mc = it.asMultipleChoiceItem(), ch = mc.getChoices();
      if (!ch.some(function (c) { return /Brawl Buck/.test(c.getValue()); })) return;
      mc.setChoices(ch.map(function (c) { const v = fix(c.getValue()), g = c.getGotoPage(); return g ? mc.createChoice(v, g) : mc.createChoice(v, c.getPageNavigationType()); }));
    } catch (e) { log_('system', 'ERROR (₵ form choices)', String(e && e.message || e)); }
  });
  try { const d = form.getDescription(); if (/Brawl Buck/.test(d)) form.setDescription(fix(d)); } catch (e) { }
}
// 🎫 v4.04: clubs that came onto Hold the Hill with a bought Extra Hill Club (club ID → true), from the Items tab's "Used" slot rows.
let SLOT_CLUBS_ = null;
function slotClubs_() {
  if (SLOT_CLUBS_) return SLOT_CLUBS_;
  const out = {};
  try { readTable_(SHEETS.ITEMS).rows.forEach(function (x) { if (norm_(x.Item) === 'slot' && x.Action === 'Used') { const m = /club\s*(\d+)/i.exec(norm_(x.Notes)); if (m) out[m[1]] = true; } }); } catch (e) { }
  return (SLOT_CLUBS_ = out);
}
// 🔒 v4.06 (Slip, Dec 15: "Make it a feature that we can lock players for misconduct. All charges wont go through"): is this owner's
// charging locked by Config CHARGE_LOCKS? An entry (Discord name, club ID or email, optional @YYYY-MM-DD end) that matches any of their
// clubs on either ladder locks the whole owner (account and Discord ID); a club ID locks only that club (v4.07). Returns { until: 'YYYY-MM-DD' | '' } or null.
function chargeLock_(p) {
  if (!p) return null;
  const raw = norm_(withLad_('', cfg_).CHARGE_LOCKS); if (!raw) return null;
  const today = denverDay_(now_());
  let rows = []; try { rows = withLad_('', function () { return players_().rows; }); if (farmReady_()) rows = rows.concat(withLad_('farm', function () { return players_().rows; })); } catch (e) { }
  const acct = lc_(acct_(p.Email)), did = norm_(p.DiscordID).replace(/\D/g, '');
  let hit = null;
  raw.split(/[,;\n]+/).forEach(function (ent) {
    const m = /^\s*(.+?)\s*(?:@\s*(\d{4}-\d{2}-\d{2}))?\s*$/.exec(ent); if (!m || !m[1]) return;
    if (m[2] && m[2] < today) return;   // lifted after that day
    const k = lc_(m[1]);
    if (/^\d+$/.test(k)) { if (norm_(p.ClubID) === k) hit = { until: m[2] || '' }; return; }   // v4.07 (Slip: "His farm club can be unlocked"): a club ID locks just that club
    const who = rows.filter(function (r) { return lc_(r.Discord) === k || norm_(r.ClubID) === k || lc_(acct_(r.Email)) === k; });
    if (lc_(p.Discord) === k || norm_(p.ClubID) === k || acct === k || who.some(function (r) { return lc_(acct_(r.Email)) === acct || (did && norm_(r.DiscordID).replace(/\D/g, '') === did); }))
      hit = { until: m[2] || '' };
  });
  return hit;
}
function chargeLockMsg_(L) { return '🔒 The commish has locked your charges' + (L && L.until ? ' through ' + L.until : '') + ' (a misconduct ruling). Other clubs can still charge you. Talk to the commish to sort it out.'; }
// 🎫 v4.05 (Slip, Dec 15: "Extra Hill teams are also *heavy* they can only charge 1 spot at a time and can only charge the ace from #1"):
// a club that came on with a bought slot (not a 🌱 homegrown one), on Hold the Hill only.
function heavy_(p) { const id = norm_(p && p.ClubID); return !isFarm_() && !!id && (!!slotClubs_()[id] || !!swapHeavy_()[id]) && !homegrown_()[id]; }
// 🔁 v4.33 Club swap (Slip, Dec 21: "Free swaps all holiday ladder. Locks by New Year's Day. Can swap in season for some bucks and starting at
// bottom of ladder and be heavy"): registering a different club while you have one on Hold the Hill (and no 🎫 slot) swaps it in.
// Special ladder: free, same spot. Real season: SWAP_PRICE Club Bucks, the bottom of the ladder, heavy for the rest of that season.
let SWAP_HEAVY_ = null;
function swapHeavy_() {
  if (SWAP_HEAVY_) return SWAP_HEAVY_;
  const out = {}; let season = '';
  try { season = String(cfg_().SEASON); readTable_(SHEETS.ITEMS).rows.forEach(function (x) { if (norm_(x.Item) === 'swap' && x.Action === 'Used' && Number(x.Price) > 0 && String(x.Season) === season) { const m = /club\s*(\d+)/i.exec(norm_(x.Notes)); if (m) out[m[1]] = true; } }); } catch (e) { }
  return (SWAP_HEAVY_ = out);
}
function swapClub_(C, pt, mine, sub, did, owner, club, clubId, f) {
  if (lc_(C.SWAP_PRICE) === 'off' || isFarm_()) return false;
  if (mine.length !== 1) fail_('You have more than one club on Hold the Hill, so we can\'t tell which one to swap. Ask the commish.');
  const old = mine[0];
  if (pt.rows.some(function (p) { return p !== old && p.Status === 'Active' && lc_(p.ClubID) === lc_(clubId); })) fail_('Club ' + clubId + ' is already registered.');   // v4.39: a club that stepped off can come back
  if (ace_(pt) === old) fail_('♠️ You hold the mound with ' + norm_(old.Club) + '. You can swap clubs once you\'re off it.');
  if (openFor_(challenges_(), old.Email)) fail_('🔁 Finish your open charge first, then swap clubs.');
  const free = isSpecial_(C), cost = free ? 0 : Math.max(0, Math.round(Number(C.SWAP_PRICE) || 0));
  if (cost) { const have = bankOf_(bankrolls_(C), old.Email); if (cost > have) fail_('🔁 Swapping clubs in a season costs ' + cb_(cost) + '. You have ' + cb_(have) + '.'); }
  const was = norm_(old.Club) + ' (' + norm_(old.ClubID) + ')';
  old.Club = club; old.ClubID = clubId; if (owner) old.OwnerID = owner; if (did) old.DiscordID = did;
  if (!free && Number(old.Rank) > 0) { const lad = ladder_(pt).filter(function (x) { return x !== old; }); lad.push(old); setLadder_(lad); }
  savePlayers_(pt);
  itemRow_(C, old, 'swap', 'Used', cost || '', '', 'Club ' + clubId + ' (was ' + was + ')');
  if (cost) ledger_(C, old, -cost, '🔁 Club swap: ' + club + ' (' + clubId + ') for ' + was);
  SWAP_HEAVY_ = null;
  try { setStars_(old, f[Q.STARS], 'form'); } catch (e) { }
  log_(sub.email, 'Club swap', was + ' → ' + club + ' (' + clubId + ')' + (cost ? ' ' + cb_(cost) : ' (free)') + ' at #' + old.Rank);
  post_('🔁 ' + who_(old) + ' swapped clubs: **' + esc_(club) + '** takes over from ' + esc_(was) + (free ? ' and keeps **#' + old.Rank + '** (free swaps on the ' + esc_(norm_(C.SEASON_NAME) || 'special ladder') + ')' : ', starting at the bottom (**#' + old.Rank + '**) for ' + cb_(cost) + '. 🎫 Heavy for the rest of the season: one spot at a time, the Ace only from #1') + '.');
  refreshFormChoices(); return true;
}
const HEAVY_ACE_ = '🎫 Extra Hill Clubs are heavy: they charge the Ace only from #1 (no open mound, Bell or Golden Knuckles).';
const HEAVY_LAD_ = '🎫 Extra Hill Clubs are heavy: they charge only the club right above them, one spot at a time.';
// 🎫 v4.04 (Slip, Dec 15: "brawl buck earned with those teams gets taxed heavily and distributed to the ladder. 75%"): Brawl Bucks paid to
// an Extra Hill Club lose SLOT_TAX % (rounded), shared evenly across every other owner on Hold the Hill (slotSpread_). TAX_LOG_ collects
// what was taxed so a post can say so.
let TAX_LOG_ = null;
function slotTax_(C, p, amount, reason) {
  const id = norm_(p && p.ClubID); if (!id || homegrown_()[id]) return;
  // only what the club earns on the Hill: game pay, Hill bounties (not streaks, tournament payday, refunds or claimed winnings)
  if (!/^(Won|Played) |bounty|Bounty Hunter \(|Iron Ace/.test(String(reason)) || /buy-in back|top-up|claimed/i.test(String(reason))) return;
  const sc = slotClubs_();
  let pct = 0, main = false;
  if (sc[id]) pct = Number(C.SLOT_TAX == null || norm_(C.SLOT_TAX) === '' ? 75 : C.SLOT_TAX);
  else {   // 🎫 v4.09: the owner's main Hold the Hill club, taxed by how many Extra Hill Clubs they have on the Hill right now
    const mine = mainClubs_(p.Email); if (!mine.some(function (r) { return norm_(r.ClubID) === id; })) return;   // not a Hold the Hill club (a Farm one)
    const k = mine.filter(function (r) { return sc[norm_(r.ClubID)] && !homegrown_()[norm_(r.ClubID)]; }).length; if (!k) return;
    const L = String(C.SLOT_MAIN_TAX == null || norm_(C.SLOT_MAIN_TAX) === '' ? '25,50' : C.SLOT_MAIN_TAX).split(/[\s,]+/).map(Number).filter(function (x) { return x >= 0; });
    pct = L.length ? L[Math.min(k, L.length) - 1] : 0; main = true;
  }
  if (!(pct > 0)) return;
  const tax = Math.min(amount, Math.round(amount * Math.min(pct, 100) / 100)); if (!(tax > 0)) return;
  appendObj_(SHEETS.LEDGER, { Date: now_(), Season: C.SEASON, Email: acct_(p.Email), Player: p.Discord, Amount: -tax, Reason: '🎫 ' + (main ? 'Main club tax (Extra Hill Clubs, ' : 'Extra Hill Club tax (') + pct + '%) on: ' + reason });
  const sp = slotSpread_(C, p, tax, '🎫 Share of ' + norm_(p.Discord) + "'s Extra Hill Club tax");
  if (TAX_LOG_) TAX_LOG_.push({ who: norm_(p.Discord), club: norm_(p.Club), tax: tax, pct: pct, n: sp.n });
}
// 💰 Tournament payday. The SBTC tournaments publish their results on GitHub (docs/tournaments/index.json and each
// bracket.json). Once a tournament this season is done, each owner on the Hill (or the Farm) is paid into their
// Brawl Bucks wallet: playing, match wins, finishing places and, in a Scramble, the stroke-play winners. Every
// payment carries a key like [TP:slug:p1] in the Ledger, so it's paid exactly once however often this runs.
function tourneyPay_() {
  const C = cfg_(); if (lc_(C.TOURNEY_PAY) === 'false') return;
  const repo = norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools', raw = 'https://raw.githubusercontent.com/' + repo + '/main/docs/';
  const get = function (path) { try { const r = UrlFetchApp.fetch(raw + path + '?t=' + Date.now(), { muteHttpExceptions: true }); return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null; } catch (e) { return null; } };
  const idx = get('tournaments/index.json'); if (!idx || !idx.list) return;
  const st = seasonStart_(C), from = st ? st.getTime() : 0;
  const todo = idx.list.filter(function (t) { return t.status === 'done' && t.finished && t.finished >= from && t.url; });
  if (!todo.length) return;
  // Who's who: club ID first, then owner name, on both ladders. The wallet is the account (email before any #).
  const byClub = {}, byName = {};
  [''].concat(farmReady_() ? ['farm'] : []).forEach(function (lad) { withLad_(lad, function () { players_().rows.forEach(function (p) {
    if (!p.Email) return; const acc = { Email: acct_(p.Email), Discord: p.Discord };
    if (p.ClubID) byClub[String(p.ClubID).replace(/\D/g, '')] = byClub[String(p.ClubID).replace(/\D/g, '')] || acc;
    if (p.Discord) byName[lc_(p.Discord)] = byName[lc_(p.Discord)] || acc;
  }); }); });
  const find = function (c) { return (c && c.id && byClub[String(c.id)]) || (c && c.o && byName[lc_(c.o)]) || null; };
  const U = unclaimed_(), held = {}; U.rows.forEach(function (x) { held[lc_(x.Owner) + '|' + x.Key] = true; });
  const paid = {}; readTable_(SHEETS.LEDGER).rows.forEach(function (x) { const m = String(x.Reason || '').match(/\[TP:[^\]]+\]/); if (m) paid[lc_(x.Email) + '|' + m[0]] = true; });
  const nums = function (v) { return String(v || '').split(/[,\s]+/).map(Number).filter(function (n) { return n > 0; }); };
  const PLAY = Number(C.TOURNEY_BB_PLAY) || 0, WIN = Number(C.TOURNEY_BB_WIN) || 0, PLACES = nums(C.TOURNEY_BB_PLACES), STROKE = nums(C.TOURNEY_BB_STROKE);
  todo.forEach(function (t) {
    const m = /github\.io\/[^/]+\/(.*)$/.exec(t.url || ''); if (!m) return;
    const D = get(m[1].replace(/\/?$/, '/') + 'bracket.json'); if (!D || !D.done) return;
    const owed = [];   // { club, amt, key, why }
    const add = function (club, amt, key, why) { if (amt > 0 && club) owed.push({ club: club, amt: amt, key: '[TP:' + t.slug + ':' + key + ']', why: why }); };
    if (D.fmt === 'scramble') {
      const teamClubs = {};   // team id -> its clubs
      const S = D.stroke || {};
      (S.teams || []).forEach(function (tm) { teamClubs[tm.id] = tm.clubs || []; });
      [D.champ, D.runner].forEach(function (tm) { if (tm && tm.clubs) teamClubs[tm.id] = tm.clubs; });
      (D.entrants || []).forEach(function (c) { add(c, PLAY, 'play:' + c.id, 'played'); });
      const wins = {}; (D.matches || []).forEach(function (mt) { if (mt.w > 0 && !mt.bye && !mt.void) wins[mt.w] = (wins[mt.w] || 0) + 1; });
      Object.keys(wins).forEach(function (tid) { (teamClubs[tid] || []).forEach(function (c) { add(c, WIN * wins[tid], 'wins:' + c.id, wins[tid] + ' match win' + (wins[tid] > 1 ? 's' : '')); }); });
      [[D.champ, 0, '🥇 champions'], [D.runner, 1, '🥈 runners-up']].forEach(function (x) { if (x[0] && x[0].clubs) x[0].clubs.forEach(function (c) { add(c, PLACES[x[1]] || 0, 'p' + (x[1] + 1) + ':' + c.id, x[2]); }); });
      const best = function (list, k) { if (!list || !list.length) return []; const top = list.slice().sort(function (a, b) { return a[k] - b[k] || (a.back || 0) - (b.back || 0); })[0];
        return list.filter(function (x) { return x[k] === top[k] && (x.back || 0) === (top.back || 0); }); };
      best(S.teams, 'net').forEach(function (tm) { (tm.clubs || teamClubs[tm.id] || []).forEach(function (c) { add(c, STROKE[0] || 0, 'snet:' + c.id, '⛳ low team net'); }); });
      best(S.players, 'net').forEach(function (p) { add(p, STROKE[1] || 0, 'pnet:' + p.id, '⛳ low net'); });
      best(S.players, 'gross').forEach(function (p) { add(p, STROKE[2] || 0, 'pgross:' + p.id, '⛳ low gross'); });
    } else {
      (D.out || []).forEach(function (c) {
        add(c, PLAY, 'play:' + c.id, 'played');
        if (c.w > 0) add(c, WIN * c.w, 'wins:' + c.id, c.w + ' match win' + (c.w > 1 ? 's' : ''));
        if (c.place && PLACES[c.place - 1]) add(c, PLACES[c.place - 1], 'p' + c.place + ':' + c.id, c.place === 1 ? '🥇 champion' : c.place === 2 ? '🥈 runner-up' : '#' + c.place);
      });
    }
    // pay what's new, owner by owner
    const per = {}, missing = {};
    owed.forEach(function (o) {
      const p = find(o.club);
      if (!p) {   // 💸 not on the Hill yet: hold it on the Unclaimed tab until they join
        if (!o.club.o || held[lc_(o.club.o) + '|' + o.key]) return;
        held[lc_(o.club.o) + '|' + o.key] = true;
        U.sh.appendRow([now_(), C.SEASON, o.club.o, String(o.club.id || ''), o.amt, '🏆 ' + t.name + ': ' + o.why + ' (' + (o.club.n || 'club ' + o.club.id) + ')', o.key, '', '']);
        missing[o.club.o] = (missing[o.club.o] || 0) + o.amt; return;
      }
      if (paid[lc_(p.Email) + '|' + o.key]) return;
      paid[lc_(p.Email) + '|' + o.key] = true;
      ledger_(C, p, o.amt, '🏆 ' + t.name + ': ' + o.why + ' (' + (o.club.n || 'club ' + o.club.id) + ') ' + o.key);
      const k = lc_(p.Email), cn = o.club.n || 'club ' + o.club.id; (per[k] = per[k] || { p: p, amt: 0, clubs: {} }).amt += o.amt;
      (per[k].clubs[cn] = per[k].clubs[cn] || []).push(o.why);
    });
    const rows = Object.keys(per).map(function (k) { return per[k]; }).sort(function (a, b) { return b.amt - a.amt; });
    if (!rows.length && !Object.keys(missing).length) return;
    log_('system', 'Tournament payday', t.slug + ': ' + rows.length + ' owners');
    if (!rows.length) return;   // v3.86: winnings only held for owners not on the Hill: no post (Slip: no "waiting for you" notice)
    const pay = newsPic_('receipt', { title: 'TOURNAMENT PAYDAY', right: 'PAID', sub: norm_(t.name), rows: rows.slice(0, 8).map(function (r) { const cl = Object.keys(r.clubs); return [norm_(r.p.Discord), cl.length === 1 ? cl[0] : cl.length + ' clubs', '+' + cb_(r.amt)]; }), more: rows.length > 8 ? 'and ' + (rows.length - 8) + ' more' : '' });
    if (pay) post_('💰 **Tournament payday: ' + esc_(t.name) + '**\nPaid in Club Bucks: spend them on the Hill (items, the sportsbook).' + pay);
    else post_('💰 **Tournament payday: ' + esc_(t.name) + '**\n' + rows.map(function (r) { return '• **' + esc_(r.p.Discord) + '** +' + cb_(r.amt) + ' · ' + Object.keys(r.clubs).map(function (cn) { return esc_(cn) + ' (' + r.clubs[cn].filter(function (w) { return w !== 'played'; }).join(', ').replace(/^$/, 'played') + ')'; }).join(' · '); }).join('\n') +
      '\n-# Tournaments pay Club Bucks now: spend them on the Hill (items, the sportsbook).');
  });
}
// 💸 Unclaimed Brawl Bucks: winnings for owners who aren't on the Hill (or the Farm) yet. They sit on the Unclaimed
// tab until the owner joins, then claimUnclaimed_ pays them into the wallet (matched by club ID, then owner name).
const UNCLAIMED_HEAD_ = ['Date', 'Season', 'Owner', 'ClubID', 'Amount', 'Reason', 'Key', 'ClaimedBy', 'ClaimedAt'];
function unclaimed_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('Unclaimed');
  if (!sh) { sh = ss.insertSheet('Unclaimed'); sh.appendRow(UNCLAIMED_HEAD_); sh.setFrozenRows(1); sh.getRange('D:D').setNumberFormat('@'); }
  const vals = sh.getDataRange().getValues(), rows = [];
  vals.slice(1).forEach(function (r, i) { if (!r[2]) return; const o = { _row: i + 2 }; UNCLAIMED_HEAD_.forEach(function (h, j) { o[h] = r[j]; }); rows.push(o); });
  return { sh: sh, rows: rows };
}
// What's still waiting, per owner (for the board, the kit and the notices).
function unclaimedOpen_() {
  const by = {};
  try { unclaimed_().rows.forEach(function (x) { if (x.ClaimedBy) return; const k = lc_(x.Owner);
    const o = by[k] = by[k] || { name: norm_(x.Owner), bb: 0, clubs: [] }; o.bb += num_(x.Amount); const id = String(x.ClubID || '').replace(/\D/g, ''); if (id && o.clubs.indexOf(id) < 0) o.clubs.push(id); }); } catch (e) { }
  return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.bb - a.bb; });
}
function claimUnclaimed_() {
  const U = unclaimed_(), open = U.rows.filter(function (x) { return !x.ClaimedBy; }); if (!open.length) return;
  const C = cfg_(), byClub = {}, byName = {};
  [''].concat(farmReady_() ? ['farm'] : []).forEach(function (lad) { withLad_(lad, function () { players_().rows.forEach(function (p) {
    if (!p.Email) return; const acc = { Email: acct_(p.Email), Discord: p.Discord };
    const id = String(p.ClubID || '').replace(/\D/g, ''); if (id && !byClub[id]) byClub[id] = acc;
    if (p.Discord && !byName[lc_(p.Discord)]) byName[lc_(p.Discord)] = acc;
  }); }); });
  const got = {};
  open.forEach(function (x) {
    const p = byClub[String(x.ClubID || '').replace(/\D/g, '')] || byName[lc_(x.Owner)]; if (!p) return;
    ledger_(C, p, num_(x.Amount), String(x.Reason) + ' (claimed) ' + x.Key);
    U.sh.getRange(x._row, 8, 1, 2).setValues([[p.Discord || p.Email, now_()]]);
    const k = lc_(p.Email); (got[k] = got[k] || { p: p, bb: 0 }).bb += num_(x.Amount);
  });
  Object.keys(got).forEach(function (k) { const g = got[k];
    log_('system', 'Unclaimed paid', g.p.Discord + ' ' + g.bb); if (!(g.bb > 0)) return;   // 🃏 spent on their card before they joined
    post_('💸 **' + esc_(g.p.Discord) + '** joined and collected **' + cb_(g.bb) + '** of unclaimed winnings. Welcome to the Hill!'); });
}
// 🎰 The Dinger bank (v4.27). SBSN's Dinger Line runs in On Air (Slip's private kit): Twitch viewers bet play-money
// Dingers in chat. On the Dinger Desk, Slip links a viewer's Twitch name to a SmallBall owner; from then on On Air
// sends that viewer's winnings here and they go into the owner's Hill wallet, once each (the Ledger key [DG:…]).
// An owner who isn't on the Hill (or the Farm) yet has them held on the Unclaimed tab until they join, like
// tournament winnings. Only On Air can send: it needs the link code from the Hill menu (this web app's address plus
// DINGER_KEY, a script property). Config DINGER_BANK = FALSE turns it off. Nothing is ever taken out of a wallet.
const DINGER_MAX_ = 100000;   // no single payout is bigger than this (a bad number is dropped, not paid)
function dingerBank_(p) {
  const key = norm_(PropertiesService.getScriptProperties().getProperty('DINGER_KEY'));
  if (!key || norm_(p.key) !== key) return { ok: false, err: 'The link code doesn\'t match. Copy it again from the Hill menu (🎰 Dinger bank link code).' };
  const C = cfg_(); if (lc_(C.DINGER_BANK) === 'false') return { ok: false, err: 'The Dinger bank is switched off (DINGER_BANK in Config).' };
  if (p.ping) return { ok: true, ping: true, season: String(C.SEASON) };
  const list = (Array.isArray(p.dingers) ? p.dingers : []).slice(0, 200);
  if (!list.length) return { ok: true, done: [] };
  const lock = LockService.getScriptLock(); lock.waitLock(60000);
  try {
    try { clubBucksOnce_(); } catch (e) { }   // ₵ v4.32
    const byClub = {}, byName = {};
    [''].concat(farmReady_() ? ['farm'] : []).forEach(function (lad) { withLad_(lad, function () { players_().rows.forEach(function (pl) {
      if (!pl.Email) return; const acc = { Email: acct_(pl.Email), Discord: pl.Discord };
      const id = String(pl.ClubID || '').replace(/\D/g, ''); if (id && !byClub[id]) byClub[id] = acc;
      if (pl.Discord && !byName[lc_(pl.Discord)]) byName[lc_(pl.Discord)] = acc;
    }); }); });
    const seen = {}, U = unclaimed_();
    readTable_(SHEETS.LEDGER).rows.forEach(function (x) { const m = String(x.Reason || '').match(/\[DG:[^\]]+\]/); if (m) seen[m[0]] = true; });
    U.rows.forEach(function (x) { if (/^\[DG:/.test(String(x.Key || ''))) seen[String(x.Key)] = true; });
    const P = PropertiesService.getScriptProperties(); let feed = {}; try { feed = JSON.parse(P.getProperty('DG_FEED') || '{}'); } catch (e) { feed = {}; }
    const done = [], held = [], paid = [];
    list.forEach(function (x) {
      const id = norm_(x && x.k).replace(/[\[\]\s]/g, '').slice(0, 80); if (!id) return;
      const tag = '[DG:' + id + ']', amt = Math.floor(Number(x.amt));
      if (seen[tag] || !(amt > 0) || amt > DINGER_MAX_) { done.push(x.k); return; }   // already in, or nothing to pay
      const club = String(x.c || '').replace(/\D/g, ''), owner = norm_(x.o).slice(0, 60);
      if (!club && !owner) return;   // not linked: On Air keeps it until it is
      const why = '🎰 SBSN Dinger Line' + (x.why ? ': ' + norm_(x.why).slice(0, 80) : '') + (x.tw ? ' (Twitch ' + norm_(x.tw).slice(0, 30) + ')' : '');
      const pl = (club && byClub[club]) || (owner && byName[lc_(owner)]);
      seen[tag] = true; done.push(x.k);
      const cbAmt = amt * DINGER_RATE_;   // ₵ v4.32: Dingers keep their size, 1 Dinger = ₵10
      if (pl) { ledger_(C, pl, cbAmt, why + ' ' + tag); paid.push(cbAmt); feed[pl.Discord || owner] = (feed[pl.Discord || owner] || 0) + cbAmt; }
      else { U.sh.appendRow([now_(), C.SEASON, owner || 'club ' + club, club, cbAmt, why, tag, '', '']); held.push(cbAmt); }
    });
    if (paid.length) P.setProperty('DG_FEED', JSON.stringify(feed));
    if (paid.length || held.length) log_('system', 'Dinger bank', paid.length + ' paid, ' + held.length + ' held');
    return { ok: true, done: done, paid: paid.length, held: held.length };
  } finally { lock.releaseLock(); }
}
// Once an hour: one post listing the Dinger winnings that went into Hill wallets since the last one.
function dingerFeed_() {
  const P = PropertiesService.getScriptProperties(); let f = {}; try { f = JSON.parse(P.getProperty('DG_FEED') || '{}'); } catch (e) { f = {}; }
  const names = Object.keys(f).filter(function (n) { return f[n] > 0; }).sort(function (a, b) { return f[b] - f[a]; });
  P.deleteProperty('DG_FEED'); if (!names.length) return;
  post_('🎰 **SBSN Dinger Line winnings, into Hill wallets**\n' + names.slice(0, 20).map(function (n) { return '• **' + esc_(n) + '** +' + cb_(f[n]); }).join('\n') +
    (names.length > 20 ? '\n…and ' + (names.length - 20) + ' more' : '') + '\n-# Bet your Dingers on the SBSN stream. Wins land here once your Twitch name is linked to your club.', 'book');
}
// Hill menu: the link code to paste into the Dinger Desk (🔗 Hill links). Makes DINGER_KEY the first time.
function adminDingerCode() {
  const ui = SpreadsheetApp.getUi(), P = PropertiesService.getScriptProperties();
  let key = norm_(P.getProperty('DINGER_KEY')); if (!key) { key = Utilities.getUuid().replace(/-/g, ''); P.setProperty('DINGER_KEY', key); }
  const url = norm_(ScriptApp.getService().getUrl());
  if (!/\/exec$/.test(url)) { ui.alert('🎰 Dinger bank', 'This Sheet\'s script isn\'t deployed as a web app yet, so On Air has nowhere to send Dinger winnings. Deploy it (Deploy → New deployment → Web app, anyone), then try again.', ui.ButtonSet.OK); return; }
  const code = url + '#' + key, safe = code.replace(/[<>&"]/g, '');
  ui.showModalDialog(HtmlService.createHtmlOutput('<div style="font:14px system-ui,sans-serif">' +
    '<p>Copy this and paste it into the <b>Dinger Desk</b> (Producer Desk → 🎰 Dinger Desk → 🔗 Hill links). Keep it private: it lets On Air pay Dingers into Hill wallets.</p>' +
    '<input id="c" readonly value="' + safe + '" style="width:100%;font:12px monospace;padding:6px" onclick="this.select()">' +
    '<p><button onclick="var c=document.getElementById(\'c\');c.select();document.execCommand(\'copy\');this.textContent=\'Copied ✓\'">📋 Copy</button></p>' +
    '<p style="color:#666;font-size:12px">To cut off an old code: delete DINGER_KEY in Project settings → Script properties, then run this again for a new one.</p></div>').setWidth(520).setHeight(230), '🎰 Dinger bank link code');
}
// Buy one item (from the shop, or on the spot when charging with an item you don't hold yet).
function buyItem_(C, p, key, isAce) {
  if (NEW_ITEMS_.indexOf(key) >= 0 && !newItemsOn_(C)) fail_('🛒 ' + ITEMS[key].name + ' goes on sale in Season 2.');   // v4.48
  if (key === 'golden') fail_('🥇 Golden Knuckles can\'t be bought: every club promoted from the Farm Hill earns one.');
  if (key === 'slot') {   // 🎫 v4.03: priced by which club it's for (2nd, 3rd), same for the Ace
    if (slotsOff_(C)) fail_('🎫 Extra Hill Clubs are turned off: one club per owner on Hold the Hill. Clubs 7.77★ and under can still go on the 🌱 Farm Hill.');
    const sp = slotPrice_(C, p.Email), bk = bankOf_(bankrolls_(C), p.Email);
    if (!sp) fail_('🎫 You already have room for ' + (slotPrices_(C).length + 1) + ' clubs on Hold the Hill, the most an owner can have' + (holds_(inventory_(C), p.Email, 'slot') ? ' (register the club for the slot you hold on the Master Form or with /join)' : '') + '.');
    if (bk < sp.price) fail_('🎫 An Extra Hill Club for your ' + ordinal_(sp.n) + ' club costs ' + cb_(sp.price) + ' and you have ' + cb_(bk) + '.');
    ledger_(C, p, -sp.price, 'Bought ' + itemLabel_(key) + ' (' + ordinal_(sp.n) + ' club)');
    itemRow_(C, p, key, 'Bought', sp.price, '', ordinal_(sp.n) + ' club');
    SLOT_SPREAD_ = slotSpread_(C, p, sp.price);
    return sp.price;
  }
  const cap = Number(C.ITEM_CAP) || 0;   // 🛒 v4.23 (Slip, Dec 20: "Each item is a limit of 5")
  if (cap) { const C2 = isSpecial_(C) ? Object.assign({}, C, { SEASON: Math.ceil(Number(C.SEASON)) }) : C, have = holds_(inventory_(C2), p.Email, key);
    if (have >= cap) fail_(itemLabel_(key) + ': you already have ' + have + ' and the limit is ' + cap + ' of each item' + (isSpecial_(C) ? ' (counting what carries into the next season)' : '') + '.'); }
  const price = priceFor_(C, key, isAce), bank = bankOf_(bankrolls_(C), p.Email);
  if (bank < price) fail_(itemLabel_(key) + ' costs ' + cb_(price) + (isAce ? ' for the Ace' : '') + ' and you have ' + cb_(bank) + '.');
  ledger_(C, p, -price, 'Bought ' + itemLabel_(key) + (isAce ? ' (Ace price)' : ''));
  itemRow_(C, p, key, 'Bought', price, '', isAce ? 'Ace price' : '');
  return price;
}
// 🎅 v4.70 Christmas Eve (Slip, Dec 23: "Santa gives you two random items for every charge you make"): a charge made on the day
// (marked 🎅 Santa) that gets played, win or lose, gives the challenger n random shop items, saved as ₵0 buys so they carry into
// Season 2. Never over ITEM_CAP; given when the game is played, so a charge that's voided or forfeited gives nothing.
function santaGifts_(C, p, n) {
  const cap = Number(C.ITEM_CAP) || 0, C2 = isSpecial_(C) ? Object.assign({}, C, { SEASON: Math.ceil(Number(C.SEASON)) }) : C, got = [];
  for (let i = 0; i < n; i++) {
    const inv = inventory_(C2), pool = shopKeys_(C).filter(function (k) { return k !== 'slot' && k !== 'golden' && (!cap || holds_(inv, p.Email, k) < cap); });
    if (!pool.length) break;
    const fresh = pool.filter(function (k) { return got.indexOf(itemLabel_(k)) < 0; }), from = fresh.length ? fresh : pool;   // two different items when it can
    const k = from[Math.floor(Math.random() * from.length)];
    itemRow_(C, p, k, 'Bought', 0, '', '🎅 Santa gift'); got.push(itemLabel_(k));
  }
  if (!got.length) return '🎅 Santa came by, but ' + esc_(p.Discord) + '\'s bag is full to the limit.';
  try { post_('🎅 **Santa\'s sleigh stops by** ' + esc_(p.Discord) + ': ' + got.join(' + ') + '.', 'shop'); } catch (e) { }
  return '🎅 **Ho ho ho!** Santa leaves ' + esc_(p.Discord) + ' ' + got.join(' + ') + ' for playing it out.';
}
function doShop_(sub, C) {
  if (!isFarm_() && /🌱/.test(String(sub.f[Q.ITEM] || ''))) {   // 🌱 v4.35: a Farm item, bought at the Farm price and used on the Farm
    if (!farmReady_() || !withLad_('farm', farmRules_)) fail_('🌱 Farm items go on sale when the Farm Hill rules start (Season 2).');
    return withLad_('farm', function () { return doShop_(sub, cfg_()); });
  }
  if (!itemsOn_(C)) fail_('The Club Bucks shop is closed right now.');
  const pt = players_(), me = ownerMe_(sub.email), key = itemKeyOf_(sub.f[Q.ITEM]);
  if (!key) fail_('Pick an item to buy.');
  if (farmRules_() && (key === 'slot' || key === 'golden')) fail_('🌱 That one isn\'t sold as a Farm item.');
  const ace = ace_(pt), isAce = !!ace && lc_(ace.Email) === lc_(me.Email);
  const price = buyItem_(C, me, key, isAce);
  let bogo = false;   // 🍪 v4.66: a 2-for-1 day (twist sets SHOP_BOGO): a second one free, as a bought item so it carries into Season 2; never over ITEM_CAP
  if (lc_(C.SHOP_BOGO) === 'yes' && key !== 'slot' && key !== 'golden') {
    const cap = Number(C.ITEM_CAP) || 0, C2 = isSpecial_(C) ? Object.assign({}, C, { SEASON: Math.ceil(Number(C.SEASON)) }) : C;
    if (!cap || holds_(inventory_(C2), me.Email, key) < cap) { itemRow_(C, me, key, 'Bought', 0, '', '🍪 2-for-1 freebie'); bogo = true; }
  }
  const inv = inventory_(C), n = holds_(inv, me.Email, key);
  if (lc_(C.SHOP_BOGO) === 'yes' && key !== 'slot') post_(bogo ? '🍪 **2-for-1!** ' + esc_(me.Discord) + ' gets a second ' + itemLabel_(key) + ' **free**.' : '🍪 No free one this time: ' + esc_(me.Discord) + ' is at the limit of ' + C.ITEM_CAP + ' ' + itemLabel_(key) + '.', 'shop');
  log_(sub.email, 'Item bought', key + ' for ' + price);
  if (key === 'slot') {   // 🎫 v4.03
    const k = mainClubs_(me.Email).length;
    const sp = SLOT_SPREAD_ || { n: 0 }; SLOT_SPREAD_ = null;
    post_('🎫 ' + who_(me) + ' buys an **Extra Hill Club** for **' + cb_(price) + '**: room for club #' + (Math.max(1, k) + n) + ' on Hold the Hill.' +
      (sp.n ? '\n💸 Those Club Bucks are spread across the Hill: **+' + cb_(sp.share) + (sp.rem ? '–' + (sp.share + 1) : '') + '** each to ' + sp.n + ' owner' + (sp.n === 1 ? '' : 's') + '.' : '') + '\n-# It joins at the bottom of the ladder once they register it (Master Form 📝 Register my club, or /join), and it\'s good through the end of this season. Clubs 7.77★ and under go to the 🌱 Farm Hill for free.', 'shop');
    return;
  }
  if (farmRules_()) { post_('🛒🌱 ' + who_(me) + ' buys a **Farm** ' + itemLabel_(key) + ' for **' + cb_(price) + '**' + (isAce ? ' (Farm Dog price)' : '') + '. Holding ' + n + ' for the 🌱 Farm Hill.' +
    '\n-# Farm items are used on the Farm. A club called up to Hold the Hill brings up to ' + farmCarry_(C) + ' of each.', 'shop'); return; }
  post_('🛒 ' + who_(me) + ' buys ' + itemLabel_(key) + ' for **' + cb_(price) + '**' + (isAce ? ' (Ace price)' : '') + '. Holding ' + n + '.' +
    (key === 'knuckles' ? '\n-# 🥊 Brass Knuckles go on by themselves at the next charge against them: the challenger needs 1 more run.' :
      key === 'rain' ? '\n-# 🌧️ The Rain Delay kicks in by itself the first day they miss, and the 🔥 streak lives on.' :
      BAG_ITEMS_.indexOf(key) >= 0 ? '\n-# Used from the bag when they want it: 🎒 on the Master Form, or /use in Discord.' : '\n-# They pick it on the charge form when they charge.'), 'shop');
}
// At charge time: work out which items are in play and what the challenger needs. Throws for a bad pick.
// Returns { need, notes: [...], used: [[player, key, bought]], post: '...' }.
function chargeItems_(C, me, opp, type, gap, need, pick, call) {
  const out = { need: need, notes: [], used: [], post: [] };
  if (!itemsOn_(C)) { if (pick) fail_('Items are switched off right now: charge without one.'); return out; }
  const inv = inventory_(C);
  if (NEW_ITEMS_.indexOf(pick) >= 0) {   // 🛒 v4.48
    if (!newItemsOn_(C)) fail_('🛒 ' + ITEMS[pick].name + ' goes on sale in Season 2.');
    if (BAG_ITEMS_.indexOf(pick) >= 0) fail_(ITEMS[pick].icon + ' ' + ITEMS[pick].name + ' is used from your bag, not on a charge: 🎒 Use an item from my bag on the Master Form, or /use in Discord.');
    if (pick === 'bench' && type !== 'Ladder') fail_('🩹 Bench Insurance is for ladder charges. At the Ace, that\'s the 🔁 Mulligan.');
    if (pick === 'called') { const n = Math.round(Number(norm_(call))); if (!(n >= 1 && n <= 8)) fail_('🎯 Call your margin, 1 to 8 runs: the "' + Q.CALL + '" box on the form, or call: in /charge.'); out.call = n; }
  }
  if (pick === 'knuckles' && type !== 'Title') fail_('Brass Knuckles go on by themselves when someone charges you. On a charge of your own they only work at the Ace, as a 💥 Knockout Punch.');
  if ((pick === 'mulligan' || pick === 'bounty') && type !== 'Title') fail_('The ' + ITEMS[pick].name + ' is for a charge at the Ace.');
  if (pick === 'golden') {   // 🥇 earned on promotion: held, never bought; ignores the item cooldown and the Ace's Brass Knuckles; any win
    if (type !== 'Title') fail_('🥇 Golden Knuckles are for a charge at the Ace.');
    if (holds_(inv, me.Email, 'golden') < 1) fail_('🥇 You don\'t hold Golden Knuckles. Every club promoted from the Farm Hill earns one.');
    if (!homegrown_()[norm_(me.ClubID)]) fail_('🥇 Golden Knuckles go with the club that came up from the Farm, not ' + norm_(me.Club) + ' (' + norm_(me.ClubID) + '). Charge with your 🌱 homegrown club.');
    out.used.push([me, 'golden', false]); out.need = 1; out.notes.push('🥇 ' + me.Discord);
    out.post.push('🥇 ' + esc_(me.Discord) + ' throws the **GOLDEN KNUCKLES**: earned on the Farm, good from anywhere on the ladder. **Any win takes the hill.**');
    return out;
  }
  if (pick === 'slot') fail_('🎫 An Extra Hill Club isn\'t used on a charge: register your next club on the Master Form (📝 Register my club) or with /join.');
  if (pick === 'rain') fail_('The Rain Delay saves your streak by itself on a day you miss. Buy it in the 🛒 shop; nothing to pick here.');
  const isJump = pick === 'jump' || pick === 'jumpplus';
  if (isJump && type !== 'Ladder') fail_('The ' + ITEMS[pick].name + ' is for ladder charges, not the mound.');
  if (isJump && gap !== Number(C.CHALLENGE_REACH) + 1) fail_('The Ladder Jump is for charging exactly ' + (Number(C.CHALLENGE_REACH) + 1) + ' spots up. This charge is in reach without it.');
  // The defender's Brass Knuckles (one per charge, if they're not cooling down)
  let knuckles = false;
  if (type !== 'Revenge' && holds_(inv, opp.Email, 'knuckles') > 0 && !itemCooling_(C, opp.Email)) knuckles = true;
  const trap = type === 'Ladder' && trapOn_(opp); if (trap) knuckles = false;   // 🪤 v4.48: the trap is their item on this charge
  if (pick === 'eraser' && !knuckles && need <= 1) fail_('The Margin Eraser would do nothing here: you only need to win this one. Save it.');
  if (pick) {
    const cool = itemCooling_(C, me.Email);
    if (cool) fail_('You used an item in the last ' + itemCool_(C) + ' hours. Your next one is ready ' + cool.toUTCString() + '.');
    let bought = false;
    if (holds_(inv, me.Email, pick) < 1) { buyItem_(C, me, pick, false); bought = true; }
    out.used.push([me, pick, bought]);
  }
  if (knuckles) { out.used.push([opp, 'knuckles', false]); out.need += 1; out.notes.push('🥊 ' + opp.Discord); out.post.push('🥊 ' + tag_(opp) + ' is wearing **Brass Knuckles**: +1 run.'); }
  if (pick === 'eraser') { out.need = 1; out.notes.push('🧽 ' + me.Discord); out.post.push('🧽 ' + esc_(me.Discord) + ' swings the **Margin Eraser**: ' + (knuckles ? 'the Brass Knuckles are knocked off, and ' : '') + 'any win will do.'); }
  if (pick === 'jumpplus') { out.need = knuckles ? 2 : 1; out.notes.push('🪜+ ' + me.Discord); out.post.push('🪜 ' + esc_(me.Discord) + ' uses a **Ladder Jump+** to reach ' + gap + ' spots up: ' + (knuckles ? 'the Brass Knuckles still count, so 2+ runs.' : 'any win will do.')); }
  if (pick === 'knuckles') { out.notes.push('💥 ' + me.Discord); out.post.push('💥 ' + esc_(me.Discord) + ' slips on the **Brass Knuckles** for a **Knockout Punch**: take the hill by **4+** and the old Ace drops to the bottom (halfway down if the Ace wears Brass Knuckles), with no Ace\'s Revenge.'); }
  if (pick === 'mulligan') { out.notes.push('🔁 ' + me.Discord); out.post.push('🔁 ' + esc_(me.Discord) + ' has a **Mulligan**: lose this one and it doesn\'t count against them.'); }
  if (pick === 'bounty') { out.notes.push('💰 ' + me.Discord); out.post.push('💰 ' + esc_(me.Discord) + ' is a **Bounty Hunter**: take the hill and 25% of the reign goes in their pocket.'); }
  if (pick === 'jump') { out.notes.push('🪜 ' + me.Discord); out.post.push('🪜 ' + esc_(me.Discord) + ' uses a **Ladder Jump** to reach ' + gap + ' spots up.'); }
  if (pick === 'bench') { out.notes.push('🩹 ' + me.Discord); out.post.push('🩹 ' + esc_(me.Discord) + ' has **Bench Insurance**: lose this one and they don\'t drop.'); }
  if (pick === 'double') { out.notes.push('🎲 ' + me.Discord); out.post.push('🎲 ' + esc_(me.Discord) + ' goes **Double or Nothing**: win it for **+' + cb_(niRule_(C, 'double')) + '** and double win pay, lose it and drop **1 extra spot**.'); }
  if (pick === 'called') { out.notes.push('🎯' + out.call + ' ' + me.Discord); out.post.push('🎯 **CALLED SHOT!** ' + esc_(me.Discord) + ' points at the fence: win by **' + out.call + '+** for **' + cb_(out.call * niRule_(C, 'called')) + '**.'); }
  if (trap) { trapSet_(opp, false); out.notes.push('🪤 ' + opp.Discord); out.post.push('🪤 **IT\'S A TRAP!** ' + tag_(opp) + ' had a Trap Card set: lose this one and ' + esc_(me.Discord) + ' falls **' + niRule_(C, 'trap') + ' extra spots**.'); }
  return out;
}
function useItems_(C, used, cid) {
  used.forEach(function (u) { itemRow_(C, u[0], u[1], 'Used', '', cid, u[2] ? 'Bought on the spot' : ''); });
  if (used.length) try { post_('🎯 ' + cid + ': ' + used.map(function (u) { return esc_(u[0].Discord) + ' ' + (u[2] ? 'buys and uses' : 'uses') + ' ' + itemLabel_(u[1]) + (u[2] ? ' (' + cb_(priceFor_(C, u[1], false)) + ')' : ''); }).join(' · ') + '.', 'shop'); } catch (e) { }
}
// A voided charge gives its items back.
function refundItems_(C, c) {
  try {
    const pt = players_(), rows = readTable_(SHEETS.ITEMS).rows.filter(function (x) { return x.ChallengeID === c.ID; });
    const back = rows.filter(function (x) { return x.Action === 'Used' && !rows.some(function (y) { return y.Action === 'Refunded' && y.Item === x.Item && lc_(y.Email) === lc_(x.Email); }); });
    back.forEach(function (x) { const p = findBy_(pt, x.Email); if (p) itemRow_(C, p, x.Item, 'Refunded', '', c.ID, 'Charge voided'); });
    if (back.length) try { post_('↩️ ' + c.ID + ' was voided: ' + back.map(function (x) { return esc_(x.Player) + ' gets ' + itemLabel_(x.Item) + ' back'; }).join(' · ') + '.', 'shop'); } catch (e) { }
    return back.length ? '🛒 Items used on it go back to their owners.' : '';
  } catch (e) { return ''; }
}
// Brawl Bucks for playing: every Hill game pays both clubs, the winner gets more.
function playBucks_(C) {
  const out = { played: 10, win: 25, charge: 10 };
  norm_(C.PLAY_BUCKS).split(/[\s,]+/).forEach(function (kv) { const m = /^(\w+):(\d+)$/.exec(kv); if (m && out[m[1]] != null) out[m[1]] = Number(m[2]); });
  if (farmRules_()) { const x = Number(C.FARM_PAY_X) > 0 ? Number(C.FARM_PAY_X) : 1.25; Object.keys(out).forEach(function (k) { out[k] = Math.round(out[k] * x); }); }   // 🌱 v4.35: Farm games pay more
  return out;
}
function gamesToday_(C, email) {
  const season = String(C.SEASON), day = denverDay_(now_()); let n = 0;
  readTable_(SHEETS.MATCHES).rows.forEach(function (m) {
    if (String(m.Season) !== season || !m.Date || denverDay_(new Date(m.Date)) !== day) return;
    if (lc_(m.WinnerEmail) === lc_(email) || (lc_(m.Source) !== 'forfeit' && lc_(m.LoserEmail) === lc_(email))) n++;
  });
  return n;
}
// 🎫 v4.04: game pay, plus a note when an Extra Hill Club's pay was taxed.
let PAY_OUT_ = null;   // ⚾ v4.63 what each club was just paid for playing, for its matchup card: { email: ₵ }
function payPlay_(C, c, W, L, tie) {
  TAX_LOG_ = []; FARM_CAP_LOG_ = []; PAY_OUT_ = {};
  try {
    let s = payPlay0_(C, c, W, L, tie); const t = TAX_LOG_, fc = FARM_CAP_LOG_; if (t.length || fc.length) PAY_OUT_ = {};   // a share or the daily cap needs its own words
    if (s && t.length) s += ' ' + t.map(function (x) { return '🎫 ' + x.pct + '% of ' + esc_(x.who) + "'s (" + cb_(x.tax) + ', ' + esc_(x.club) + ') is shared across the Hill'; }).join(' · ') + '.';
    if (s && fc.length) s += ' 🧢 ' + fc.map(esc_).join(' and ') + ' hit the Farm\'s daily pay cap (' + cb_(Number(C.FARM_PAY_CAP)) + '): the rest of today\'s Farm games don\'t pay.';
    return s;
  } finally { TAX_LOG_ = null; FARM_CAP_LOG_ = null; }
}
// 🌱 v4.35: Club Bucks this owner earned from Farm games today (Mountain day), all their Farm clubs together.
let FARM_CAP_LOG_ = null;
function farmPaidToday_(email) {
  const a = lc_(acct_(email)), day = denverDay_(now_()); let n = 0;
  readTable_(SHEETS.LEDGER).rows.forEach(function (r) {
    if (lc_(r.Email) !== a || !/^(Played|Won) F-/.test(String(r.Reason)) || !r.Date || denverDay_(new Date(r.Date)) !== day) return;
    n += Number(r.Amount) || 0;
  });
  return n;
}
function payPlay0_(C, c, W, L, tie) {
  if (!itemsOn_(C)) return '';   // launches with the shop
  // Only the first PAID_GAMES_PER_DAY Hill games a day pay each player (this game is already in Matches)
  const maxRaw = String(C.PAID_GAMES_PER_DAY == null ? '' : C.PAID_GAMES_PER_DAY).trim(), maxDay = maxRaw === '' ? 0 : Number(maxRaw) || 0, capped = [];
  // 0 = no limit: every Hill game pays
  const okW = maxDay > 0 ? gamesToday_(C, W.Email) <= maxDay : true, okL = maxDay > 0 ? (!L || gamesToday_(C, L.Email) <= maxDay) : true;
  if (!okW) capped.push(W.Discord); if (L && !okL) capped.push(L.Discord);
  if (!okW && !okL) return '-# 💵 No Club Bucks for this one: ' + capped.map(esc_).join(' and ') + ' already got paid for ' + maxDay + ' Hill games today.';
  const L0 = L; if (!okL) L = null;
  const note = capped.length ? ' (' + capped.map(esc_).join(', ') + ': ' + maxDay + ' paid games today already)' : '';
  if (!okW) { const pb0 = playBucks_(C), chg0 = c.Type !== 'Revenge' && lc_(L0.Email) === lc_(c.Challenger) ? pb0.charge : 0; ledger_(C, L0, pb0.played + chg0, 'Played ' + c.ID); return '💵 +' + cb_((pb0.played + chg0)) + ' to ' + esc_(L0.Discord) + ' for playing' + note + '.'; }
  const pb = playBucks_(C);
  if (!pb.played && !pb.win) return '';
  // The challenger also gets the charge bonus for picking the fight (ladder and title charges, not revenge)
  const chg = c.Type !== 'Revenge' && pb.charge ? pb.charge : 0, isCh = function (p) { return p && lc_(p.Email) === lc_(c.Challenger); };
  const amt = function (p, base) { return base + (isCh(p) ? chg : 0); };
  const tail = chg && (isCh(W) || isCh(L)) ? ' (incl. +' + chg + ' for the charge)' : '';
  if (!capped.length) { PAY_OUT_[lc_(W.Email)] = amt(W, pb.played + (tie ? 0 : pb.win)); if (L) PAY_OUT_[lc_(L.Email)] = amt(L, pb.played); }
  if (tie) { ledger_(C, W, amt(W, pb.played), 'Played ' + c.ID); if (L) ledger_(C, L, amt(L, pb.played), 'Played ' + c.ID); return '💵 +' + cb_(pb.played) + ' ' + (L ? 'each ' : 'to ' + esc_(W.Discord) + ' ') + 'for playing' + (chg ? ', +' + chg + ' more to the challenger' : '') + note + '.'; }
  ledger_(C, W, amt(W, pb.played + pb.win), 'Won ' + c.ID); if (L && amt(L, pb.played)) ledger_(C, L, amt(L, pb.played), 'Played ' + c.ID);
  return '💵 +' + cb_(amt(W, pb.played + pb.win)) + ' to ' + esc_(W.Discord) + (L && amt(L, pb.played) ? ', +' + cb_(amt(L, pb.played)) + ' to ' + esc_(L.Discord) : '') + ' for playing' + tail + note + '.';
}
function itemBoard_(C) {
  const pt = players_(), inv = inventory_(C), p = itemPrices_(C), holders = [];
  pt.rows.forEach(function (x) { if (x.Status !== 'Active') return; const h = inv[lc_(x.Email)]; if (!h) return;
    const list = Object.keys(ITEMS).filter(function (k) { return h[k] > 0; }).map(function (k) { return { k: k, n: h[k] }; });
    if (list.length) holders.push({ name: norm_(x.Discord), club: norm_(x.Club), items: list, cool: !!itemCooling_(C, x.Email) }); });
  return { prices: p, aceX: aceX_(C), cooldown: itemCool_(C), play: playBucks_(C), items: shopKeys_(C).map(function (k) { return { k: k, icon: ITEMS[k].icon, name: ITEMS[k].name, kind: ITEMS[k].kind, what: k === 'slot' ? slotWhat_(C) : ITEMS[k].what, price: p[k] }; }), slots: slotPrices_(C), holders: holders };
}
// 🎫 The Extra Hill Club blurb with the prices from Config.
function slotWhat_(C) {
  const L = slotPrices_(C), pct = Number(C.SLOT_TAX == null || norm_(C.SLOT_TAX) === '' ? 75 : C.SLOT_TAX);
  return ITEMS.slot.what.replace(/\(your main club pays 25% with one extra club, 50% with two\)/, '(your main club pays ' + String(C.SLOT_MAIN_TAX || '25,50').split(/[\s,]+/).map(function (x, i) { return x + '% with ' + (i + 1) + ' extra'; }).join(', ') + ')').replace(/75% of what that club earns/, pct > 0 ? pct + '% of what that club earns' : 'nothing of what that club earns').replace(/\(2nd club[^)]*\)/, '(' + L.map(function (x, i) { return ordinal_(i + 2) + ' club ' + cb_(x); }).join(', ') + ', ' + (L.length + 1) + ' at most)');
}
const SHOP_HELP_ = function (C) {
  const p = itemPrices_(C);
  return 'Spend Club Bucks on an item and hold it until you need it. The Ace pays ' + aceX_(C) + '× the price, so stock up on the way up.\n\n' +
    shopKeys_(C).map(function (k) { return k === 'slot' ? itemLabel_(k) + ' · ' + slotPrices_(C).map(cb_).join(' / ') + ': ' + slotWhat_(C) + '.' : itemLabel_(k) + ' · ' + cb_(p[k]) + ': ' + ITEMS[k].what + '.'; }).join('\n') +
    '\n\nCharge items (Margin Eraser, Ladder Jumps, and at the Ace: Knockout Punch, Mulligan, Bounty Hunter): pick them on the charge form when you charge (you can buy on the spot there too). Brass Knuckles you hold also go on by themselves when someone charges you.\n' +
    'One item per side per charge' + (itemCool_(C) ? ', and one item per player every ' + itemCool_(C) + ' hours' : ', as many charges a day as you like') + '. Items used on a charge that gets voided come back.';
};
const USE_ITEM_CHOICES_ = ['No item', '🥇 Golden Knuckles (promoted from the Farm: charge the Ace from anywhere, any win takes the hill)', '🧽 Margin Eraser (win by any amount)', '🪜 Ladder Jump (charge one spot further)', '🪜 Ladder Jump+ (charge one spot further, any win)',
  '💥 Brass Knuckles: Knockout Punch (at the Ace: win by 4+ and they drop to the bottom, halfway if they wore Brass Knuckles)', '🔁 Mulligan (at the Ace: a loss doesn\'t count)', '💰 Bounty Hunter (at the Ace: take the hill, take 25% of the reign)'];
const USE_ITEM_CHOICES_S2_ = ['🎲 Double or Nothing (win: ₵3,000 bonus + double win pay; lose: drop 1 extra spot)', '🎯 Called Shot (call your margin in the box below: hit it for ₵1,000 a run)', '🩹 Bench Insurance (ladder charge: lose and you don\'t drop)'];
const useItemChoices_ = (C) => USE_ITEM_CHOICES_.concat(newItemsOn_(C || cfg_()) ? USE_ITEM_CHOICES_S2_ : []);
function shopChoices0_(C) { const p = itemPrices_(C); return shopKeys_(C).map(function (k) { return itemLabel_(k) + ' · ' + (k === 'slot' ? slotPrices_(C).map(cb_).join(' / ') : cb_(p[k])) + ' (' + (k === 'slot' ? 'room for your 2nd or 3rd club on Hold the Hill' : ITEMS[k].kind) + ')'; }); }
function shopChoices_(C) {
  const out = shopChoices0_(C);
  try {   // 🌱 v4.35: Farm items (a third of the price), once the Farm Hill rules are on
    if (!isFarm_() && farmReady_()) withLad_('farm', function () {
      if (!farmRules_()) return; const Cf = cfg_(); if (!itemsOn_(Cf)) return;
      shopKeys_(Cf).forEach(function (k) { if (k === 'slot' || k === 'golden') return; out.push('🌱 Farm ' + itemLabel_(k) + ' · ' + cb_(priceFor_(Cf, k, false)) + ' (used on the 🌱 Farm Hill)'); });
    });
  } catch (e) { }
  return out;
}
function farmCarry_(C) { const n = Number(C && C.FARM_CARRY_UP); return n >= 0 && C && C.FARM_CARRY_UP !== '' ? n : 3; }
// Adds the 🛒 shop section and the "use an item" question on the charge section. Safe to run again (it updates prices).
function ensureItemsForm_(form) {
  const C = cfg_();
  let pS = form.getItems(FormApp.ItemType.PAGE_BREAK).find(function (p) { return p.getTitle() === ACTIONS.SHOP; });
  if (!pS) {
    pS = form.addPageBreakItem().setTitle(ACTIONS.SHOP);
    pS.setGoToPage(FormApp.PageNavigationType.SUBMIT);
    form.addMultipleChoiceItem().setTitle(Q.ITEM).setChoiceValues(shopChoices_(C)).setRequired(true);
  }
  pS = pS.asPageBreakItem ? pS.asPageBreakItem() : pS; pS.setHelpText(SHOP_HELP_(C));
  const shopQ = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ITEM; });
  if (shopQ) shopQ.asMultipleChoiceItem().setChoiceValues(shopChoices_(C));
  // The charge section: "Use an item?" right after the opponent question.
  const all = form.getItems(), opp = all.find(function (i) { return i.getTitle() === Q.OPPONENT; });
  const useQ = all.find(function (i) { return i.getTitle() === Q.USE_ITEM; });
  if (useQ) useQ.asMultipleChoiceItem().setChoiceValues(useItemChoices_(C));
  if (opp && !useQ) {
    const it = form.addMultipleChoiceItem().setTitle(Q.USE_ITEM).setChoiceValues(useItemChoices_(C)).setRequired(false)
      .setHelpText('Optional. Use one you bought in the 🛒 shop, or buy it right here (Margin Eraser ' + cb_(itemPrices_(C).eraser) + ', Ladder Jump ' + cb_(itemPrices_(C).jump) + '). Brass Knuckles are defense and go on by themselves.');
    form.moveItem(it.getIndex(), opp.getIndex() + 1);
  }
  try { form.setTitle('Hold the Hill · Master Form').setDescription(MASTER_DESC_); } catch (e) { }
  // Stake limits are a % of your bankroll now: refresh the stake boxes' help (and drop the old fixed wager cap).
  try { const pb = form.getItems(FormApp.ItemType.PAGE_BREAK).find(function (p) { return p.getTitle() === ACTIONS.BET; }); if (pb) pb.asPageBreakItem().setHelpText(BOOK_HELP); } catch (e) { }
  form.getItems(FormApp.ItemType.TEXT).forEach(function (it) {
    const t = it.getTitle();
    if (t === Q.W_STAKE) it.asTextItem().setHelpText('Up to ' + pctOf_(C.WAGER_MAX_PCT, 4.2) + '% of your Club Bucks (' + pctOf_(C.WAGER_BIG_PCT, 10) + '% with the commish\'s OK).')
      .setValidation(FormApp.createTextValidation().requireWholeNumber().setHelpText('A whole number of Club Bucks').build());
    if (t === Q.STAKE) it.asTextItem().setHelpText('Up to ' + pctOf_(C.BET_MAX_PCT, 4.2) + '% of your Club Bucks per bet. Type 0 to use your daily 🎟️ free bet (' + cb_(FREE_BET) + ' on any bet: keep what you win, lose nothing).');
  });
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (!action) return;
  const mc = action.asMultipleChoiceItem(), old = mc.getChoices();
  if (old.some(function (ch) { return ch.getValue() === ACTIONS.SHOP; })) return;
  const choices = old.map(function (ch) {
    const pg = ch.getGotoPage(); if (pg) return mc.createChoice(ch.getValue(), pg);
    const nav = ch.getPageNavigationType(); return mc.createChoice(ch.getValue(), nav || FormApp.PageNavigationType.CONTINUE);
  });
  choices.push(mc.createChoice(ACTIONS.SHOP, pS));
  mc.setChoices(choices);
}
function adminAddItems() {
  withUi_(function () {
    ensureSheets_(SpreadsheetApp.getActive());
    const C = cfg_();
    if (!/^true$/i.test(norm_(C.ITEMS_ON))) setCfg_('ITEMS_ON', 'TRUE');
    const form = FormApp.openById(cfg_().FORM_ID);
    ensureItemsForm_(form);
    ensureTidyForm_(form);
    return 'The 🛒 Club Bucks shop is on the form, and the charge section asks "' + Q.USE_ITEM + '". Prices are in Config (ITEM_PRICES, ITEM_ACE_X); the Items and Ledger tabs hold the records. Re-run this after changing prices.';
  });
}

// ───────────────────────────── 🔥 Hill streaks (Brawl Bucks for being active) ─────────────────────────────
// Once a day the Hill looks back at yesterday (Mountain time). Played a Hill game (a charge, a defense, a title
// fight or a revenge; a no-show doesn't count for the one who didn't show)? That's a day played: +day Club Bucks, plus
// a streak bonus that grows every day in a row (+step per day, up to max), plus milestone bonuses.
// Missed a day? The streak ends, unless you hold a 🌧️ Rain Delay (used up by itself) or you're the Ace: the Ace
// can't charge anybody, so the Ace's streak waits (no pay, no break) until someone charges.
function kv_(raw, base) { const out = Object.assign({}, base); norm_(raw).split(/[\s,]+/).forEach(function (x) { const m = /^(\w+):(\d+)$/.exec(x); if (m) out[m[1]] = Number(m[2]); }); return out; }
function streakCfg_(C) { return kv_(C.STREAK_BUCKS, { day: 150, step: 50, max: 400 }); }
function milestones_(C) { const m = kv_(C.STREAK_MILESTONES, {}), out = {}; Object.keys(m).forEach(function (k) { if (/^\d+$/.test(k)) out[Number(k)] = m[k]; }); return out; }
function streakPay_(C, n) {
  const S = streakCfg_(C), ms = milestones_(C);
  return { day: S.day, bonus: Math.min(S.max, S.step * Math.max(0, n - 1)), milestone: ms[n] || 0 };
}
function playedOn_(C, day) {
  const season = String(C.SEASON), out = {};
  readTable_(SHEETS.MATCHES).rows.forEach(function (m) {
    if (String(m.Season) !== season || !m.Date || denverDay_(new Date(m.Date)) !== day) return;
    out[lc_(acct_(m.WinnerEmail))] = true;
    if (lc_(m.Source) !== 'forfeit') out[lc_(acct_(m.LoserEmail))] = true;
  });
  return out;
}
function streakTable_(C) {
  const t = readTable_(SHEETS.STREAKS), by = {};
  t.rows.forEach(function (r) { if (String(r.Season) === String(C.SEASON)) by[lc_(r.Email)] = r; });
  return { t: t, by: by };
}
function streakDay_() {
  const C = cfg_();
  if (!itemsOn_(C)) return;
  const yesterday = denverDay_(new Date(now_().getTime() - 86400000));
  if (!C.STATE_LAST_STREAK_DAY) { setCfg_('STATE_LAST_STREAK_DAY', yesterday); return; }   // first run: count from today
  let last = String(C.STATE_LAST_STREAK_DAY), guard = 0;
  while (last < yesterday && guard++ < 7) {   // catch up a few missed days if the clock was down
    const d = new Date(Date.parse(last + 'T12:00:00Z') + 86400000), day = d.toISOString().slice(0, 10);
    const st = seasonStart_(C), end = seasonEnd_(C);
    if (!(st && day < denverDay_(st)) && !(end && day > denverDay_(end))) streakOne_(C, day);
    setCfg_('STATE_LAST_STREAK_DAY', day); last = day;
  }
}
function streakOne_(C, day) {
  // One streak per owner across both ladders: a Hill game or a Farm game that day both count.
  const ace = ace_(players_()), played = playedOn_(C, day), ST = streakTable_(C), inv = inventory_(C);
  if (farmReady_()) try { const fp = withLad_('farm', function () { return playedOn_(cfg_(), day); }); Object.keys(fp).forEach(function (k) { played[k] = true; }); } catch (e) { }
  const seen = {}, owners = ownerRows_().rows.filter(function (p) { const k = lc_(acct_(p.Email)); if (seen[k]) return false; seen[k] = true; return true; });
  const paid = [], ended = [], saved = [], waiting = [];
  owners.forEach(function (p) {
    if (p.Status !== 'Active') return;
    const e = lc_(p.Email); let r = ST.by[e];
    if (played[e]) {
      if (!r) { r = { Email: p.Email, Player: p.Discord, Streak: 0, Best: 0, LastPlayed: '', Season: C.SEASON }; ST.t.rows.push(r); ST.by[e] = r; }
      r.Streak = num_(r.Streak) + 1; r.Best = Math.max(num_(r.Best), r.Streak); r.LastPlayed = day; r.Player = p.Discord;
      const pay = streakPay_(C, r.Streak), tot = pay.day + pay.bonus + pay.milestone;
      ledger_(C, p, tot, 'Day played ' + day + ' (🔥 ' + r.Streak + (pay.milestone ? ', milestone' : '') + ')');
      paid.push({ p: p, n: r.Streak, tot: tot, ms: pay.milestone });
    } else if (r && num_(r.Streak) > 0) {
      if (ace && lc_(ace.Email) === lc_(p.Email)) waiting.push({ p: p, n: num_(r.Streak) });
      else if (holds_(inv, p.Email, 'rain') > 0) { itemRow_(C, p, 'rain', 'Used', '', '', 'Saved a ' + r.Streak + '-day streak on ' + day); saved.push({ p: p, n: num_(r.Streak) }); }
      else { ended.push({ p: p, n: num_(r.Streak) }); r.Streak = 0; }
    }
  });
  writeStreaks_(ST.t);
  if (!paid.length && !ended.length && !saved.length) return;
  paid.sort(function (a, b) { return b.n - a.n || b.tot - a.tot; });
  const L = ['🔥 **Hill streaks · ' + day + '**'];
  if (paid.length) L.push('💵 ' + paid.map(function (x) { return esc_(x.p.Discord) + ' +' + x.tot + (x.n > 1 ? ' (🔥' + x.n + ')' : '') + (x.ms ? ' 🏅' : ''); }).join(' · '));
  paid.filter(function (x) { return x.ms; }).forEach(function (x) { L.push('🏅 ' + tag_(x.p) + ' hits a **' + x.n + '-day streak**: +' + cb_(x.ms) + ' bonus!'); });
  saved.forEach(function (x) { L.push('🌧️ Rain Delay! ' + esc_(x.p.Discord) + "'s " + x.n + '-day streak lives on.'); });
  waiting.forEach(function (x) { L.push('♠ ' + esc_(x.p.Discord) + "'s " + x.n + '-day streak waits on the mound (the Ace can\'t charge).'); });
  ended.forEach(function (x) { if (x.n >= 2) L.push('💔 ' + esc_(x.p.Discord) + "'s " + x.n + '-day streak is over.'); });
  const onLine = paid.filter(function (x) { return x.n >= 2; }).map(function (x) { return esc_(x.p.Discord) + ' (' + x.n + ')'; });
  if (onLine.length) L.push('-# On the line today: ' + onLine.join(', ') + '. Play a Hill game today to keep it going.');
  postBook_(L.join('\n'));
  log_('system', 'Streaks', day + ': ' + paid.length + ' paid, ' + ended.length + ' ended, ' + saved.length + ' saved');
}
function writeStreaks_(t) {
  t.rows.forEach(function (r) { if (r._row) writeRow_(t, r); else { appendObj_(SHEETS.STREAKS, r); } });
}
function streakBoard_(C) {
  const ST = streakTable_(C), pt = ownerRows_();
  const list = ST.t.rows.filter(function (r) { const p = findBy_(pt, r.Email); return String(r.Season) === String(C.SEASON) && p && p.Status === 'Active' && (num_(r.Streak) > 0 || num_(r.Best) > 1); })
    .map(function (r) { return { name: norm_(r.Player), n: num_(r.Streak), best: num_(r.Best), last: norm_(r.LastPlayed) }; })
    .sort(function (a, b) { return b.n - a.n || b.best - a.best; }).slice(0, 12);
  const S = streakCfg_(C);
  return { list: list, day: S.day, step: S.step, max: S.max, ms: milestones_(C) };
}

// ───────────────────────────── 🏟️ The Bleacher Vote (People's Choice) ─────────────────────────────
// The last VOTE_DAYS days of the season, every active Hill player gets one vote on the form for whoever made the
// season the most fun. No voting for yourself; voting again replaces your vote. The count stays secret until the
// season ends; ties go to whoever got there first.
function voteWindow_(C) {
  const end = seasonEnd_(C); if (!end) return null;
  return { open: new Date(end.getTime() - (Number(C.VOTE_DAYS) || 7) * 86400e3), close: end };
}
function voteNote_(C) {
  const w = voteWindow_(C); if (!w) return 'Voted by the players at the end of the season';
  const t = now_(), f = function (d) { return Utilities.formatDate(d, 'America/Denver', 'MMM d'); };
  if (t < w.open) return '🗳️ Voting opens ' + f(w.open);
  if (t < w.close) return '🗳️ Voting open · closes ' + f(w.close);
  return 'Votes are in';
}
function doVote_(sub, C) {
  const pt = players_(), me = ownerMe_(sub.email), w = voteWindow_(C), t = now_();
  if (!w) fail_('The Bleacher Vote opens near the end of the season.');
  if (t < w.open) fail_('The Bleacher Vote opens ' + Utilities.formatDate(w.open, 'America/Denver', 'EEE MMM d') + ' (the last ' + (Number(C.VOTE_DAYS) || 7) + ' days of the season).');
  if (t >= w.close) fail_('The Bleacher Vote is closed for this season.');
  const pick = norm_(sub.f[Q.VOTE]);
  const who = pt.rows.find(function (p) { return p.Status === 'Active' && (lc_(p.Discord) === lc_(pick) || lc_(voteLabel_(p)) === lc_(pick)); });
  if (!who) fail_('Pick a Hill player from the list.');
  if (who && lc_(acct_(who.Email)) === lc_(acct_(me.Email))) fail_("No voting for yourself. Pick whoever made this season the most fun.");
  appendObj_(SHEETS.VOTES, { Date: t, Season: C.SEASON, Email: me.Email, Voter: me.Discord, Pick: who.Discord, PickEmail: who.Email });
  log_(sub.email, 'Bleacher Vote', 'voted');
  post_('🏟️ ' + esc_(me.Discord) + ' cast a **Bleacher Vote**. Votes stay secret until the season wrap-up.', 'help');
}
const voteLabel_ = (p) => norm_(p.Discord) + ' · ' + norm_(p.Club);
function bleacherAward_(C, nm) {
  if (!seasonOver_(C)) return null;   // secret until the season ends
  const season = String(C.SEASON), last = {};
  readTable_(SHEETS.VOTES).rows.forEach(function (v) { if (String(v.Season) === season) last[lc_(v.Email)] = v; });   // latest vote per voter
  const tally = {}, reached = {};
  Object.keys(last).map(function (k) { return last[k]; }).sort(function (a, b) { return new Date(a.Date) - new Date(b.Date); }).forEach(function (v) {
    const e = lc_(v.PickEmail); tally[e] = (tally[e] || 0) + 1; reached[e + ':' + tally[e]] = new Date(v.Date).getTime();
  });
  const top = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a] || reached[a + ':' + tally[a]] - reached[b + ':' + tally[b]]; })[0];
  const x = top ? nm(top) : null;
  return x ? Object.assign(x, { value: tally[top] + (tally[top] === 1 ? ' vote' : ' votes') }) : null;
}
function ensureVoteForm_(form) {
  let pV = form.getItems(FormApp.ItemType.PAGE_BREAK).find(function (p) { return p.getTitle() === ACTIONS.VOTE; });
  if (!pV) {
    pV = form.addPageBreakItem().setTitle(ACTIONS.VOTE);
    pV.setGoToPage(FormApp.PageNavigationType.SUBMIT);
    form.addListItem().setTitle(Q.VOTE).setChoiceValues(['(the player list fills in)']).setRequired(true);
  }
  pV = pV.asPageBreakItem ? pV.asPageBreakItem() : pV;
  pV.setHelpText('Season award, voted by the players: who made this season the most fun? Trash talk, big charges, good sport, whatever you liked. Open the last ' + (Number(cfg_().VOTE_DAYS) || 7) + ' days of the season. One vote each (voting again replaces it), not yourself. The count stays secret until the season wrap-up.');
  refreshVoteChoices_(form);
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (!action) return;
  const mc = action.asMultipleChoiceItem(), old = mc.getChoices();
  if (old.some(function (ch) { return ch.getValue() === ACTIONS.VOTE; })) return;
  const choices = old.map(function (ch) {
    const pg = ch.getGotoPage(); if (pg) return mc.createChoice(ch.getValue(), pg);
    const nav = ch.getPageNavigationType(); return mc.createChoice(ch.getValue(), nav || FormApp.PageNavigationType.CONTINUE);
  });
  choices.push(mc.createChoice(ACTIONS.VOTE, pV));
  mc.setChoices(choices);
}
// 🏷️ v4.47 (Slip, Dec 21: put the Hill name change on the Master Form too): a page with one box, then submit.
function ensureNameForm_(form) {
  let pg = form.getItems(FormApp.ItemType.PAGE_BREAK).find(function (p) { return p.getTitle() === ACTIONS.HILLNAME; });
  if (!pg) {
    pg = form.addPageBreakItem().setTitle(ACTIONS.HILLNAME);
    pg.setGoToPage(FormApp.PageNavigationType.SUBMIT);
    form.addTextItem().setTitle(Q.HILLNAME).setRequired(true);
  }
  pg = pg.asPageBreakItem ? pg.asPageBreakItem() : pg;
  pg.setHelpText('The name the Hill and the Farm show for you on the leaderboard, in Discord posts and in charge lists. Changes it on all your clubs. Same as /hillname in Discord.');
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (!action) return;
  const mc = action.asMultipleChoiceItem(), old = mc.getChoices();
  if (old.some(function (ch) { return ch.getValue() === ACTIONS.HILLNAME; })) return;
  const choices = old.map(function (ch) {
    const g = ch.getGotoPage(); if (g) return mc.createChoice(ch.getValue(), g);
    const nav = ch.getPageNavigationType(); return mc.createChoice(ch.getValue(), nav || FormApp.PageNavigationType.CONTINUE);
  });
  choices.push(mc.createChoice(ACTIONS.HILLNAME, pg));
  mc.setChoices(choices);
}
// 🛒 v4.48: the Season 2 items on the Master Form: the Called Shot box on the charge page and the 🎒 bag page.
function ensureNewItemsForm_(form) {
  const C = cfg_();
  ensureItemsForm_(form);   // prices + the charge item choices
  const all = form.getItems(), useQ = all.find(function (i) { return i.getTitle() === Q.USE_ITEM; });
  if (useQ && !all.some(function (i) { return i.getTitle() === Q.CALL; })) {
    const it = form.addTextItem().setTitle(Q.CALL).setRequired(false).setHelpText('Only with 🎯 Called Shot: win by this many runs or more for ' + cb_(niRule_(C, 'called')) + ' a run.');
    form.moveItem(it.getIndex(), useQ.getIndex() + 1);
  }
  let pg = form.getItems(FormApp.ItemType.PAGE_BREAK).find(function (p) { return p.getTitle() === ACTIONS.BAG; });
  if (!pg) {
    pg = form.addPageBreakItem().setTitle(ACTIONS.BAG);
    pg.setGoToPage(FormApp.PageNavigationType.SUBMIT);
    form.addMultipleChoiceItem().setTitle(Q.BAG_ITEM).setChoiceValues(BAG_ITEMS_.map(function (k) { return itemLabel_(k) + ': ' + ITEMS[k].what; })).setRequired(true);
    form.addTextItem().setTitle(Q.WALK_WHO).setRequired(false);
    form.addTextItem().setTitle(Q.BAG_CLUB).setRequired(false);
  }
  pg = pg.asPageBreakItem ? pg.asPageBreakItem() : pg;
  pg.setHelpText('Use one you hold, or buy it right here at the shop price. Shield and Trap Card go on your spot; an Intentional Walk names the club(s) to walk. Same as /use in Discord.');
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (!action) return;
  const mc = action.asMultipleChoiceItem(), old = mc.getChoices();
  if (old.some(function (ch) { return ch.getValue() === ACTIONS.BAG; })) return;
  const choices = old.map(function (ch) {
    const g = ch.getGotoPage(); if (g) return mc.createChoice(ch.getValue(), g);
    const nav = ch.getPageNavigationType(); return mc.createChoice(ch.getValue(), nav || FormApp.PageNavigationType.CONTINUE);
  });
  choices.push(mc.createChoice(ACTIONS.BAG, pg));
  mc.setChoices(choices);
}
function refreshVoteChoices_(form) {
  const it = form.getItems(FormApp.ItemType.LIST).find(function (i) { return i.getTitle() === Q.VOTE; });
  if (!it) return;
  const names = players_().rows.filter(function (p) { return p.Status === 'Active'; }).map(voteLabel_).sort(function (a, b) { return a.localeCompare(b); });
  if (names.length) it.asListItem().setChoiceValues(names);
}
// 🌱 Adds the Farm tabs, the "Which ladder?" question on the Register page, and the Farm clubs in the Opponent list.
function ensureFarmForm_(form) {
  let q = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.LADDER; });
  if (!q) {
    q = form.addMultipleChoiceItem().setTitle(Q.LADDER);
    const after = form.getItems().find(function (i) { return i.getTitle() === Q.CLUB_ID; });
    if (after) form.moveItem(q.getIndex(), after.getIndex() + 1);
  }
  const mc = q.asMultipleChoiceItem ? q.asMultipleChoiceItem() : q;
  mc.setChoiceValues(LADDER_CHOICES).setRequired(false)
    .setHelpText('Hold the Hill is for clubs above ' + farmMax_(cfg_()) + '★; the 🌱 Farm Hill is for clubs at ' + farmMax_(cfg_()) + '★ and under (the star rating on the club page, checked when you sign up, so a smaller club lands on the Farm by itself). One Hold the Hill club per owner; on the Farm, put in as many young clubs as you like (one sign-up each). One Club Bucks wallet.');
  const cid = form.getItems().find(function (i) { return i.getTitle() === Q.CLUB_ID; });
  if (cid) try { cid.setHelpText('One Hold the Hill club per owner. On the 🌱 Farm Hill you can register as many young clubs as you like (one form per club).'); } catch (e) { }
  if (!myClubItem_(form)) {
    const mc2 = form.addTextItem().setTitle(Q.MY_CLUB).setRequired(false)
      .setHelpText(MY_CLUB_HELP_);
    const opp = form.getItems().find(function (i) { return i.getTitle() === Q.OPPONENT; });
    if (opp) form.moveItem(mc2.getIndex(), opp.getIndex() + 1);
  }
}
function adminSetupFarm() {
  withUi_(function () {
    const ss = SpreadsheetApp.getActive();
    ensureSheets_(ss);
    withLad_('farm', function () { ensureSheets_(ss); });
    const C = cfg_();
    if (C.FORM_ID) { const form = FormApp.openById(C.FORM_ID); ensureFarmForm_(form); }
    refreshFormChoices();
    snapshotBoard_();
    return '🌱 The Farm Hill is set up: Farm tabs in the Sheet, "Which ladder?" on the Register page of the Master Form, and Farm clubs in the Opponent list as they sign up. Clubs at ' + (farmMax_(C)) + '★ or under can join; the first one in holds the Farm mound.';
  });
}
// 🌱 Moves every Hold the Hill club at or under the Farm line down to the Farm (skips clubs in an open charge).
// Order is kept: the highest-ranked mover is placed first; on an empty Farm the first one holds the Farm mound.
function moveDownToFarm_() {
  const C = cfg_(), max = farmMax_(C), moved = [], skipped = [];
  if (!farmReady_()) fail_('Set up the Farm Hill first (🌱 Set up the Farm Hill).');
  const pt = players_(), ct = challenges_(), ace = ace_(pt);
  const cand = (ace ? [ace] : []).concat(ladder_(pt)).filter(function (p) { return p.Status === 'Active' && norm_(p.ClubID); });
  cand.forEach(function (p) {
    const st = clubStars_(norm_(p.ClubID)); if (!st || st.stars > max) return;
    if (openFor_(ct, p.Email)) { skipped.push(p.Discord + ' (in an open charge)'); return; }
    const fkey = farmKey_(p.Email, p.ClubID), onFarm = withLad_('farm', function () { return findBy_(players_(), fkey); });
    // off the Hill
    const pt2 = players_(), me = findBy_(pt2, p.Email), wasAce = ace_(pt2) === me;
    if (wasAce) endReign_('Moved to the Farm');
    const pt3 = players_(), m3 = findBy_(pt3, p.Email), oldRank = wasAce ? 'the Ace' : '#' + m3.Rank;
    m3.Status = 'Moved to Farm'; m3.Rank = '';
    setLadder_(ladder_(pt3)); savePlayers_(pt3);
    // onto the Farm
    withLad_('farm', function () {
      const sp = PropertiesService.getScriptProperties(), fm = farmStarsMap_(); fm[norm_(p.ClubID)] = st.stars; sp.setProperty('FARM_STARS', JSON.stringify(fm));
      const fpt = players_(), empty = !ace_(fpt) && !ladder_(fpt).length, rank = empty ? 0 : ladder_(fpt).length + 1;
      const row = { Email: fkey, Discord: p.Discord, DiscordID: p.DiscordID, OwnerID: p.OwnerID, Club: p.Club, ClubID: p.ClubID, Status: 'Active', Rank: rank, Joined: now_(), Wins: 0, Losses: 0, CareerPts: 0, Defenses: 0, Reigns: 0, BestReignPts: 0 };
      if (onFarm) { Object.assign(onFarm, row); writeRow_(fpt, onFarm); } else appendObj_(SHEETS.PLAYERS, row);
      trackClimb_([row]);
      if (empty) { const f2 = players_(), m = findBy_(f2, fkey); startReign_(m, false, cfg_()); savePlayers_(f2); setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString()); }
      post_('⬇️ ' + who_(row) + ' (' + st.stars + '★) moves from Hold the Hill (' + oldRank + ') to the Farm Hill, the ladder for clubs at ' + max + '★ and under' + (empty ? ', and as the first club down **holds the Farm mound**: the first 🐕 Farm Dog.' : ', starting at **#' + rank + '**.') + ' Grow past ' + max + '★ and you get called back up.');
    });
    log_('commish', 'Moved to Farm', p.Discord + ' (' + st.stars + '★) from ' + oldRank);
    moved.push(p.Discord + ' (' + st.stars + '★, was ' + oldRank + ')');
  });
  if (moved.length) { refreshFormChoices(); snapshotBoard_(); }
  return { moved: moved, skipped: skipped };
}
function adminMoveDownToFarm() {
  withUi_(function () {
    if (Number(cfg_().FARM_MAX_STARS) > 10) setCfg_('FARM_MAX_STARS', 6);
    const r = moveDownToFarm_();
    return (r.moved.length ? '🌱 Moved to the Farm: ' + r.moved.join(', ') + '.' : 'No Hold the Hill club is at ' + farmMax_(cfg_()) + '★ or under.') + (r.skipped.length ? ' Skipped: ' + r.skipped.join(', ') + '.' : '');
  });
}
function adminAddVote() {
  withUi_(function () {
    ensureSheets_(SpreadsheetApp.getActive());
    const form = FormApp.openById(cfg_().FORM_ID);
    ensureVoteForm_(form);
    ensureTidyForm_(form);
    const w = voteWindow_(cfg_());
    return '🏟️ The Bleacher Vote is on the form.' + (w ? ' Voting is open ' + Utilities.formatDate(w.open, 'America/Denver', 'MMM d') + ' to ' + Utilities.formatDate(w.close, 'America/Denver', 'MMM d') + '; votes before that get a polite ❌.' : '');
  });
}

// ───────────────────────────── Hourly deadline check ─────────────────────────────

function hourlyTick() {
  try { prefillInfo_(cfg_()); } catch (e) { }   // outside the lock: works out the pre-filled charge link once
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  holdBoard_();
  try { talkWrap_(); } catch (e) { log_('system', 'ERROR (trash talk wrap)', String(e && e.message || e)); }   // 📣 v4.30
  try { eachLad_(payday_); try { streakDay_(); } catch (e) { log_('system', 'ERROR (streaks)', String(e && e.stack || e)); } eachLad_(tick_); try { if (farmReady_()) withLad_('farm', farmCallUps_); } catch (e) { log_('system', 'ERROR (call-ups)', String(e && e.stack || e)); } seasonTick_(); futuresTick_(); try { sfutSettle_(); } catch (e) { log_('system', 'ERROR (season futures)', String(e && e.stack || e)); } try { tourneyPay_(); } catch (e) { log_('system', 'ERROR (tournament payday)', String(e && e.stack || e)); } try { tourBetSettle_(); } catch (e) { log_('system', 'ERROR (tournament bets)', String(e && e.stack || e)); } try { claimUnclaimed_(); } catch (e) { log_('system', 'ERROR (unclaimed)', String(e && e.stack || e)); } try { dingerFeed_(); } catch (e) { log_('system', 'ERROR (Dinger feed)', String(e && e.stack || e)); } try { starsDaily_(); } catch (e) { log_('system', 'ERROR (club names)', String(e && e.stack || e)); } potExpire_(); potTick_(); oddsBoardTick_(); nudgeTick_(); }
  catch (err) { log_('system', 'ERROR (hourly)', String(err && err.stack || err)); }
  finally { try { releaseBoard_(); } finally { lock.releaseLock(); } }
}

function tick_() {
  const t = now_();
  const ct = challenges_();
  ct.rows.filter(function (c) { return ['Pending', 'Accepted', 'Started'].indexOf(c.Status) >= 0; }).forEach(function (c) {
    if (!c.Deadline || new Date(c.Deadline) > t) return;
    if (scoreWaiting_(c) && t - new Date(c.Deadline) < 3 * 3600e3) return;   // v3.80: game found in time, SmallBall just hasn't shown its score yet (3 h backstop)
    if (c.Status === 'Pending') {
      finalize_(ct, c, null, null, 'forfeit');   // only challenges made by v1.0 can still be Pending
    } else if (c.Status === 'Accepted') {
      voidChallenge_(ct, c, 'no game was reported before the deadline');
    } else {
      const a = parseScore_(c.ChallengerReport), b = parseScore_(c.DefenderReport);
      const one = a && !b ? a : (b && !a ? b : null);
      if (one) {
        c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'Only one player reported; their score stands';
        finalize_(ct, c, one[0], one[1], 'single report');
      } else if (!a && !b) {
        c.Status = 'Review';
        c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'No scores reported by the deadline';
        writeRow_(ct, c);
        log_('system', 'Review', c.ID + ' no scores reported');
      }
    }
  });

  // Revenge window that was never declared
  let C = cfg_();
  if (C.STATE_REVENGE_EX_ACE && C.STATE_REVENGE_DEADLINE && new Date(C.STATE_REVENGE_DEADLINE) < t) {
    const ex = findBy_(players_(), C.STATE_REVENGE_EX_ACE);
    clearRevenge_();
    log_('system', 'Revenge expired', C.STATE_REVENGE_EX_ACE);
    post_("⌛ The Ace's Revenge window for " + esc_(ex ? ex.Discord : 'the former Ace') + ' has closed. Title challenges are open again.');
  }

  try { eraserGiftOnce_(); } catch (e) { log_('system', 'Eraser gift error', String(e && e.message || e)); }
  try { bountyFixOnce_(); } catch (e) { log_('system', 'Bounty fix error', String(e && e.message || e)); }
  if (!isFarm_()) try { talkLate_(); } catch (e) { log_('system', 'ERROR (late trash talk)', String(e && e.message || e)); }   // 🎭 v4.42
  // 🗡️ The Ajax Assassins Rule
  try { aarCheck_(); } catch (e) { log_('system', 'ERROR (Ajax Assassins Rule)', String(e && e.stack || e)); }
  // 🔔 The Bell
  try { bellTick_(cfg_()); } catch (e) { log_('system', 'Bell error', String(e && e.message || e)); }
  try { countdownTick_(cfg_()); } catch (e) { log_('system', 'ERROR (countdown)', String(e && e.stack || e)); }   // ⏳ v4.18
  try { const C8 = cfg_(), a8 = parseWhen_(C8.NEXT_SEASON_START); if (!isFarm_() && a8 && C8.STATE_SEASON_CLOSED && now_() >= a8) autoNextSeason_(); } catch (e) { log_('system', 'ERROR (next season)', String(e && e.stack || e)); }   // 🎄 v4.23: open on time, not at the next hourly run
  try { twistFetch_(cfg_()); const C9 = cfg_(); if (!isFarm_() && !C9.STATE_SEASON_CLOSED && !seasonOver_(C9)) holidayTick_(C9); } catch (e) { log_('system', 'ERROR (twists)', String(e && e.stack || e)); }   // 🎁 v4.19: an approved twist posts within minutes

  // Open mound: announce each time it opens one more spot
  C = cfg_();
  const pt0 = players_();
  if (!farmOpen_() && ace_(pt0) && seasonOpen_(C) && !seasonOver_(C) && !C.STATE_REVENGE_EX_ACE) {
    const to = moundOpenTo_(C);
    const was = Number(C.STATE_MOUND_OPEN_TO || 1);
    const titleOpen = challenges_().rows.some(function (c) { return c.Type !== 'Ladder' && OPEN.indexOf(c.Status) >= 0; });
    if (to !== was) {
      setCfg_('STATE_MOUND_OPEN_TO', to);
      if (to > was && !titleOpen) {
        const lad = ladder_(pt0);
        const who = lad.filter(function (p) { return Number(p.Rank) <= to; }).map(function (p) { return tag_(p); }).join(', ');
        const hrs = Math.round((now_() - lastTitle_(C)) / 3600000);
        let zp = ''; try { zp = ladderZones_(C, ace_(pt0), lad, null, 'shot'); } catch (e) { log_('system', 'ERROR (🪜 mound picture)', String(e)); }
        if (zp) post_('⏰ **The mound is open to #1–#' + to + '**\nAny win takes the hill. ' + moundNext_(C) + '\n📢 ' + who.replace(/, /g, ' ') + '\n' + zp);
        else post_('⏰ **The mound is open to #1–#' + to + '.** Nobody has charged the Ace in ' + (hrs < 48 ? hrs + ' hours' : Math.floor(hrs / 24) + ' days') +
          '. ' + who + ': any of you can charge the hill. Any win takes it. ' + moundNext_(C));
      }
    }
  }
}

// ───────────────────────────── Commish tools ─────────────────────────────

function crownAce_(email, actor, note) {
  const C = cfg_();
  const pt = players_();
  const ct = challenges_();
  const p = findBy_(pt, email);
  if (!p || p.Status !== 'Active') fail_('That player is not active.');
  const cur = ace_(pt);
  if (cur === p) fail_(p.Discord + ' is already the Ace.');
  if (openFor_(ct, p.Email) || (cur && openFor_(ct, cur.Email))) fail_('Settle or void the open challenges involving this player and the current Ace first.');
  const lad = ladder_(pt);
  if (cur) { endReign_('Commish'); insertAt_(lad, cur, 1); }
  removeFrom_(lad, p);
  p.Rank = 0;
  setLadder_(lad);
  startReign_(p, false, C);
  savePlayers_(pt);
  clearRevenge_();
  setCfg_('STATE_LAST_TITLE_ACTIVITY', now_().toISOString());
  log_(actor || 'commish', 'Crown Ace', p.Discord);
  post_((note ? note(p) : '👑 ' + who_(p) + ' is crowned **the Ace**. The hill is theirs to hold.') + '\n\n' + standingsText_());
}

// 🐕 An empty doghouse fills itself: when the Farm has no Farm Dog, Farm #1 moves in (once they have no open charge).
function farmDogAuto_() {
  if (!isFarm_()) return;
  const pt = players_(); if (ace_(pt)) return;
  const top = ladder_(pt)[0]; if (!top) return;
  if (openFor_(challenges_(), top.Email)) return;
  crownAce_(top.Email, 'auto (empty doghouse)', function (p) { return '🐕 **NEW FARM DOG!** The doghouse was empty, so Farm #1 ' + who_(p) + ' moves in. Anyone on the Farm can charge the Farm Dog, any time. Come take it.'; });
}

function suspendPlayer_(email, actor) {
  const pt = players_();
  const ct = challenges_();
  const p = findBy_(pt, email);
  if (!p) fail_('Player not found.');
  ct.rows.filter(function (c) { return OPEN.indexOf(c.Status) >= 0 && (lc_(c.Challenger) === lc_(email) || lc_(c.Defender) === lc_(email)); })
    .forEach(function (c) { voidChallenge_(ct, c, 'player suspended'); });
  const wasAce = ace_(pt) === p;
  if (wasAce) endReign_('Suspended');
  const pt2 = players_();
  const p2 = findBy_(pt2, email);
  p2.Status = 'Suspended';
  p2.Rank = '';
  setLadder_(ladder_(pt2));
  savePlayers_(pt2);
  log_(actor || 'commish', 'Suspend', p2.Discord + (wasAce ? ' (was Ace, hill now vacant)' : ''));
  refreshFormChoices();
}

function selectedRow_(sheetName) {
  const sh = SpreadsheetApp.getActiveSheet();
  if (sh.getName() !== sheetName) fail_('Select a row on the ' + sheetName + ' tab first.');
  const row = sh.getActiveRange().getRow();
  if (row < 2) fail_('Select a data row, not the header.');
  return row;
}

function withUi_(fn) {
  const ui = SpreadsheetApp.getUi();
  const lock = LockService.getScriptLock();
  lock.waitLock(150000);   // the 1-minute check can take a while; wait for it instead of failing
  try { const msg = fn(); if (msg) ui.alert(msg); }
  catch (err) { ui.alert(err instanceof HillError ? err.message : 'Error: ' + err); }
  finally { lock.releaseLock(); }
}

function adminCrownAce() {
  withUi_(function () {
    if (SpreadsheetApp.getActiveSheet().getName() === 'Farm Players') return withLad_('farm', function () {
      const row = SpreadsheetApp.getActiveSheet().getActiveRange().getRow();
      const p = players_().rows.find(function (r) { return r._row === row; });
      if (!p) fail_('No player on that row.');
      crownAce_(p.Email, Session.getActiveUser().getEmail());
      return p.Discord + ' is now the 🐕 Farm Dog.';
    });
    const row = selectedRow_(SHEETS.PLAYERS);
    const p = players_().rows.find(function (r) { return r._row === row; });
    if (!p) fail_('No player on that row.');
    crownAce_(p.Email, Session.getActiveUser().getEmail());
    return p.Discord + ' is now the Ace.';
  });
}

function adminFinalizeSelected() {
  withUi_(function () {
    const row = selectedRow_(SHEETS.CHALLENGES);
    const ct = challenges_();
    const c = ct.rows.find(function (r) { return r._row === row; });
    if (!c || OPEN.indexOf(c.Status) < 0) fail_('Select an open challenge (Pending, Accepted, Started or Review).');
    const s = parseScore_(c.CommishScore);
    if (!s) fail_('Type the final score in CommishScore as challenger-defender, for example 5-3.');
    log_(Session.getActiveUser().getEmail() || 'commish', 'Commish ruling', c.ID + ' ' + c.CommishScore);
    finalize_(ct, c, s[0], s[1], 'commish');
    return 'Finalized ' + c.ID + '.';
  });
}

function adminVoidSelected() {
  withUi_(function () {
    const row = selectedRow_(SHEETS.CHALLENGES);
    const ct = challenges_();
    const c = ct.rows.find(function (r) { return r._row === row; });
    if (!c || OPEN.indexOf(c.Status) < 0) fail_('Select an open challenge.');
    voidChallenge_(ct, c, 'voided by the commish');
    return 'Voided ' + c.ID + '.';
  });
}

function adminSuspendSelected() {
  withUi_(function () {
    const row = selectedRow_(SHEETS.PLAYERS);
    const p = players_().rows.find(function (r) { return r._row === row; });
    if (!p) fail_('No player on that row.');
    const wasAce = ace_(players_()) && lc_(ace_(players_()).Email) === lc_(p.Email);
    suspendPlayer_(p.Email, Session.getActiveUser().getEmail());
    return p.Discord + ' suspended.' + (wasAce ? ' The hill is vacant: crown a new Ace.' : '');
  });
}

function adminPostStandings() {
  withUi_(function () { post_(standingsText_()); return 'Standings posted.'; });
}

// ───────────────────────────── Setup ─────────────────────────────

function onOpen() {
  SpreadsheetApp.getUi().createMenu('⛰️ Hold the Hill')
    .addItem('🎛️ Commish dashboard', 'adminDashboard')
    .addItem('🎰 Dinger bank link code (for the Dinger Desk)', 'adminDingerCode')
    .addSeparator()
    .addItem('Setup / repair', 'setup')
    .addSeparator()
    .addItem('Crown selected player as Ace', 'adminCrownAce')
    .addItem('Finalize selected challenge (uses CommishScore)', 'adminFinalizeSelected')
    .addItem('Void selected challenge', 'adminVoidSelected')
    .addItem('Suspend selected player', 'adminSuspendSelected')
    .addItem('⚖️ Fine selected player (unfair wagering)', 'adminFineSelected')
    .addSeparator()
    .addItem('Post standings to Discord', 'adminPostStandings')
    .addItem('Post the award race to Discord', 'adminPostAwardRace')
    .addItem('🔄 Check SmallBall now (find games, post results)', 'adminCheckNow')
    .addItem('🔁 Re-post the last result to Discord', 'adminRepostLast')
    .addItem('📣 Send callouts now', 'adminNudgeNow')
    .addItem('🧪 Test callouts (everyone, ignores the rules)', 'adminNudgeTest')
    .addItem('🧹 Reset for launch (wipe all results)', 'adminResetForLaunch')
    .addItem('🏁 Fresh start (both ladders + Club Bucks, tournament champ = Ace)', 'adminFreshStart')
    .addItem('Update the odds now (matchups, daily book, Ace futures)', 'adminRunFutures')
    .addItem('🌙 Post today\'s board to the sportsbook', 'adminPostDayBoard')
    .addItem('Post the odds board to the sportsbook channel', 'adminPostOdds')
    .addSeparator()
    .addItem('Close the season now (posts awards)', 'adminCloseSeason')
    .addItem('Start the next season', 'adminStartNextSeason')
    .addSeparator()
    .addItem('Update the HtH Leaderboard now', 'adminRefreshBoard')
    .addItem('Run deadline check now', 'hourlyTick')
    .addItem('Refresh form opponent list', 'refreshFormChoices')
    .addItem('🔎 Add "Who can I charge?" to the form', 'adminAddReach')
    .addItem('🤝 Add head-to-head wagers to the form', 'adminAddWagers')
    .addItem('🛒 Add the Club Bucks items shop to the form', 'adminAddItems')
    .addItem('🤝 Allow a big wager (commish OK, up to 10%)', 'adminBigWager')
    .addItem('🏟️ Add the Bleacher Vote to the form', 'adminAddVote')
    .addItem('🌱 Set up the Farm Hill', 'adminSetupFarm')
    .addItem('⬇️ Move 6★-and-under clubs to the Farm', 'adminMoveDownToFarm')
    .addItem('🔑 Connect SmallBall (star ratings)', 'adminConnectSmallBall')
    .addItem('🤖 Discord bot: shared secret', 'adminBotSecret')
    .addItem('📧 Email: send from alerts@smallball.club (on/off)', 'adminMailVia')
    .addItem('⛰️ Post the Hill panel (bot)', 'adminBotPostHillPanel')
    .addItem('🥊 Tidy up the form (emoji labels, Charge first)', 'adminTidyForm')
    .addItem('🐙 Connect the GitHub HtH Leaderboard', 'adminConnectGithub')
    .addToUi();
}

function setup() {
  const ss = SpreadsheetApp.getActive();
  ensureSheets_(ss);
  const C = cfg_();
  let form = null;
  if (C.FORM_ID) { try { form = FormApp.openById(C.FORM_ID); } catch (e) { form = null; } }
  if (!form) {
    form = buildForm_(ss);
    setCfg_('FORM_ID', form.getId());
  }
  try { ensureBookForm_(form); } catch (e) { log_('commish', 'Book form error', String(e)); }
  try { ensureStarsForm_(form); } catch (e) { log_('commish', 'Stars form error', String(e)); }
  try { form.setConfirmationMessage(FORM_CONFIRM); } catch (e) { }
  try { ensureIdForm_(form); } catch (e) { log_('commish', 'ID form error', String(e)); }
  try { ensureReachForm_(form); } catch (e) { log_('commish', 'Reach form error', String(e)); }
  try { ensureWagerForm_(form); } catch (e) { log_('commish', 'Wager form error', String(e)); }
  try { ensureTidyForm_(form); } catch (e) { log_('commish', 'Tidy form error', String(e)); }
  ScriptApp.getProjectTriggers().forEach(function (tr) {
    if (['onHillFormSubmit', 'hourlyTick', 'flushPosts'].indexOf(tr.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(tr);
  });
  ScriptApp.newTrigger('onHillFormSubmit').forForm(form).onFormSubmit().create();
  ScriptApp.newTrigger('hourlyTick').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('flushPosts').timeBased().everyMinutes(1).create();
  refreshFormChoices();
  onOpen();
  log_('commish', 'Setup', 'Form ' + form.getId());
  try {
    SpreadsheetApp.getUi().alert('Hold the Hill is set up.\n\nPlayer form link (share in Discord):\n' + form.getPublishedUrl() +
      '\n\nNext: paste your Discord webhook URL in Config, then crown the first Ace.');
  } catch (e) { /* running from the editor */ }
}

function ensureSheets_(ss) {
  Object.keys(HEADERS).forEach(function (name) {
    if (isFarm_() && !PER_LAD_[name]) return;
    let sh = ss.getSheetByName(ladTab_(name));
    if (!sh) sh = ss.insertSheet(ladTab_(name));
    const h = HEADERS[name];
    const first = sh.getRange(1, 1, 1, h.length).getValues()[0];
    if (first.every(function (v) { return v === ''; })) {
      sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    h.forEach(function (col, i) {
      if (TEXT_COLUMNS.indexOf(col) >= 0) sh.getRange(1, i + 1, sh.getMaxRows(), 1).setNumberFormat('@');
    });
  });
  if (isFarm_()) return;
  const t = readTable_(SHEETS.CONFIG);
  Object.keys(DEFAULTS).forEach(function (k) {
    if (!t.rows.some(function (r) { return r.Key === k; })) {
      appendObj_(SHEETS.CONFIG, { Key: k, Value: DEFAULTS[k][0], Notes: DEFAULTS[k][1] });
    }
  });
}

const MASTER_DESC_ = '📝 The Master Form: the one form for everything on Hold the Hill, the SmallBall ladder where the Ace holds the mound. Sign up, charge, report a game, bet, wager, shop and vote, all right here.\n' +
    'Pick what you want to do, fill in that one section, and submit. If it checks out, it posts in Discord. ' +
    'If not, you get an email explaining why.';
function buildForm_(ss) {
  const form = FormApp.create('Hold the Hill · Master Form');
  form.setDescription(MASTER_DESC_);
  try { form.setEmailCollectionType(FormApp.EmailCollectionType.VERIFIED); }
  catch (e) { form.setCollectEmail(true); }
  form.setConfirmationMessage(FORM_CONFIRM);
  form.setShowLinkToRespondAgain(true);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  const action = form.addMultipleChoiceItem().setTitle(Q.ACTION).setRequired(true);
  const SUBMIT = FormApp.PageNavigationType.SUBMIT;
  const whole = FormApp.createTextValidation().requireWholeNumber().setHelpText('Whole number').build();

  const pReg = form.addPageBreakItem().setTitle(ACTIONS.REGISTER)
    .setHelpText(REG_HELP_);
  form.addTextItem().setTitle(Q.DISCORD).setRequired(true);
  form.addTextItem().setTitle(Q.DISCORD_ID)
    .setHelpText('Lets the bot @mention you. Discord → Settings → Advanced → turn on Developer Mode, then right-click your name → Copy User ID.');
  form.addTextItem().setTitle(Q.OWNER).setRequired(true);
  form.addTextItem().setTitle(Q.CLUB).setRequired(true);
  form.addTextItem().setTitle(Q.CLUB_ID).setRequired(true);
  form.addTextItem().setTitle(Q.STARS).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireNumberBetween(0, 10).setHelpText('A number from 0 to 10').build());

  const pCh = form.addPageBreakItem().setTitle(ACTIONS.CHALLENGE)
    .setHelpText('Charge anyone up to 3 spots above you. 1 spot up: just win. 2 spots up: win by 3+. 3 spots up: win by 4+. Only #1 can charge THE ACE at first; if nobody does, #2 joins after 8 hours, then one more spot each day, down to #5 (day and night). Any win takes the mound. One open challenge at a time. No accepting needed: once you declare it, you start the game in SmallBall as the visitor and report the game ID and score. The defender only reports to dispute.');
  pCh.setGoToPage(SUBMIT);
  form.addListItem().setTitle(Q.OPPONENT).setChoiceValues([ACE_CHOICE]).setRequired(true);

  const pRep = form.addPageBreakItem().setTitle(ACTIONS.REPORT)
    .setHelpText("The challenger starts the game in SmallBall as the visitor, at the defender's park. Once it has been played, the challenger reports it here (the defender only reports if the score is wrong): " +
      'the game ID from the game list, the game type and the final score. The first game played is the one that counts, and ties count (see the rules). ' +
      'Results post in Discord once the game has aired, so nobody gets spoiled.');
  pRep.setGoToPage(SUBMIT);
  form.addTextItem().setTitle(Q.GAME_ID).setRequired(true).setValidation(whole);
  form.addMultipleChoiceItem().setTitle(Q.KIND).setChoiceValues(Object.keys(KINDS)).setRequired(true);
  form.addTextItem().setTitle(Q.MY_RUNS).setRequired(true).setValidation(whole);
  form.addTextItem().setTitle(Q.OPP_RUNS).setRequired(true).setValidation(whole);

  const pRev = form.addPageBreakItem().setTitle(ACTIONS.REVENGE)
    .setHelpText('Only for a dethroned Ace who earned it (500+ reign points). You must win the rematch by MORE runs than you lost by.');
  pRev.setGoToPage(SUBMIT);
  form.addCheckboxItem().setTitle(Q.CONFIRM_REVENGE).setChoiceValues(['I want the hill back']).setRequired(true);

  action.setChoices([
    action.createChoice(ACTIONS.REGISTER, pReg),
    action.createChoice(ACTIONS.CHALLENGE, pCh),
    action.createChoice(ACTIONS.REPORT, pRep),
    action.createChoice(ACTIONS.REVENGE, pRev),
  ]);
  ensureBookForm_(form);
  return form;
}

// Opponent list on the form: "#2 · philipgonzales3 · 640335"
// The Master Form's pre-filled charge link: the "entry.N" names of the action and opponent questions, worked out
// once per form (cached) so the Club Kit and the leaderboard can open the form with a charge already filled in.
function prefillCached_(C) {   // the snapshot only ever reads the cache (never opens the form while holding the lock)
  try { const c = JSON.parse(PropertiesService.getScriptProperties().getProperty('PREFILL_INFO') || 'null'); if (c && c.v === 4 && c.formId === norm_(C.FORM_ID)) return c.info; } catch (e) { }
  return null;
}
function prefillInfo_(C) {
  const props = PropertiesService.getScriptProperties(), cached = prefillCached_(C);
  if (cached) return cached;
  try { refreshFormChoices(); } catch (e) { }   // the form's choices must match the labels before the link is worked out
  try {
    const form = FormApp.openById(C.FORM_ID), items = form.getItems();
    const act = items.find(function (i) { return i.getTitle() === Q.ACTION; }), opp = items.find(function (i) { return i.getTitle() === Q.OPPONENT; });
    if (!act || !opp) return null;
    const mc = items.find(function (i) { return MY_CLUB_RX_.test(norm_(i.getTitle())); });
    let rs = form.createResponse()
      .withItemResponse(act.asMultipleChoiceItem().createResponse(ACTIONS.CHALLENGE))
      .withItemResponse(opp.asListItem().createResponse(ACE_CHOICE));
    if (mc) rs = rs.withItemResponse(mc.asTextItem().createResponse('424242'));
    const url = rs.toPrefilledUrl();
    const ent = {};
    url.replace(/entry\.(\d+)=([^&]*)/g, function (m, id, v) { ent[decodeURIComponent(v.replace(/\+/g, ' '))] = 'entry.' + id; return m; });
    const info = { url: url.split('?')[0], action: ent[ACTIONS.CHALLENGE] || '', charge: ACTIONS.CHALLENGE, opp: ent[ACE_CHOICE] || '', ace: ACE_CHOICE, club: ent['424242'] || '', farmAce: FARM_ACE_CHOICE };
    if (!info.action || !info.opp) return null;
    // 📝 Register fields too, so the Club Kit's My SBTC page can open "Register my club" filled in
    try {
      const marks = { owner: Q.OWNER, clubName: Q.CLUB, clubId: Q.CLUB_ID, stars: Q.STARS, discord: Q.DISCORD };
      let r2 = form.createResponse().withItemResponse(act.asMultipleChoiceItem().createResponse(ACTIONS.REGISTER));
      Object.keys(marks).forEach(function (k) { const it = items.find(function (i) { return i.getTitle() === marks[k]; }); if (!it) return; try { r2 = r2.withItemResponse(it.asTextItem().createResponse('__' + k + '__')); } catch (e) { } });
      const u2 = r2.toPrefilledUrl();
      u2.replace(/entry\.(\d+)=__([a-zA-Z]+)__/g, function (m, id, k) { info['reg_' + k] = 'entry.' + id; return m; });
      info.register = ACTIONS.REGISTER; info.shop = ACTIONS.SHOP; info.discordIdAct = ACTIONS.DISCORD_ID; info.reachAct = ACTIONS.REACH; info.wager = ACTIONS.WAGER;
    } catch (e) { }
    props.setProperty('PREFILL_INFO', JSON.stringify({ v: 4, formId: norm_(C.FORM_ID), info: info }));
    return info;
  } catch (e) { return null; }
}
// Owner · club ID only (Slip's owner + ID rule), short enough for a phone's drop-down.
function oppLabel_(p) { return (isFarm_() ? '🌱 ' : '') + '#' + p.Rank + ' · ' + norm_(p.Discord) + (norm_(p.ClubID) ? ' · ' + norm_(p.ClubID) : ' · ' + norm_(p.Club)); }
// The long label forms had until v3.77, still accepted from an older form page.
function oppLabelOld_(p) { return (isFarm_() ? '🌱 ' : '') + '#' + p.Rank + ' · ' + norm_(p.Discord) + ' · ' + norm_(p.Club) + (norm_(p.ClubID) ? ' · club ID ' + norm_(p.ClubID) : ''); }

// A link that opens SmallBall on the opponent's page with the big Play button. sbx_as tells the Club Kit which
// of your clubs should be picked (it shows a banner and a one-click switch); without the kit the page still works.
function playLink_(meClubId, oppClubId) {
  return 'https://play.smallball.com/' + (norm_(meClubId) ? '?sbx_as=' + encodeURIComponent(norm_(meClubId)) : '') + '#/team/' + encodeURIComponent(norm_(oppClubId));
}
function startLine_(me, opp) {
  if (!norm_(opp.ClubID)) return '';
  return '\n👉 **[Start the game in SmallBall](<' + playLink_(me.ClubID, opp.ClubID) + '>)** · check **YOUR CLUB** (top of the page) says *' + esc_(me.Club) + '*, then hit **Play** (not Exhibition).';
}
function clubIdTxt_(p) { return norm_(p.ClubID) ? '**club ID `' + norm_(p.ClubID) + '`**' : '*(no club ID on file)*'; }

// v4.17: Google Forms refuses a question with two identical choices ("Questions cannot have duplicate choice values", Dec 19),
// which stopped the bet list and Prop of the Hour; keep the first of any repeat.
function uniqChoices_(a) { const seen = {}; return (a || []).filter(function (x) { const k = String(x); if (!k || seen[k]) return false; seen[k] = true; return true; }); }
function refreshFormChoices() {
  const C = cfg_();
  if (!C.FORM_ID) return;
  let form;
  try { form = FormApp.openById(C.FORM_ID); } catch (e) { return; }
  const item = form.getItems(FormApp.ItemType.LIST).find(function (i) { return i.getTitle() === Q.OPPONENT; });
  if (!item) return;
  const names = players_().rows.filter(function (p) { return p.Status === 'Active' && hasRank_(p) && Number(p.Rank) > 0; })
    .sort(function (a, b) { return Number(a.Rank) - Number(b.Rank); })
    .map(function (p) { return oppLabel_(p); });
  let farm = [];
  try { if (farmReady_()) farm = withLad_('farm', function () { const pt = players_(); return (ace_(pt) ? [FARM_ACE_CHOICE] : []).concat(pt.rows.filter(function (p) { return p.Status === 'Active' && hasRank_(p) && Number(p.Rank) > 0; }).sort(function (a, b) { return Number(a.Rank) - Number(b.Rank); }).map(function (p) { return oppLabel_(p); })); }); } catch (e) { farm = []; }
  item.asListItem().setChoiceValues(uniqChoices_([ACE_CHOICE].concat(names, farm)));
  try { refreshVoteChoices_(form); } catch (e) { }
  try { const mci = myClubItem_(form); if (mci) { if (mci.getTitle() !== Q.MY_CLUB) mci.setTitle(Q.MY_CLUB); mci.setHelpText(MY_CLUB_HELP_); } } catch (e) { }   // v3.85: for Hill clubs too
  try { item.setHelpText('Ladder spot · owner · club ID. Then start a BigLeague game against that club ID, as the visitor, within the hour.'); } catch (e) { }
  const bi = form.getItems(FormApp.ItemType.LIST).find(function (i) { return i.getTitle() === Q.BET; });
  if (bi) {
    const opts = uniqChoices_(betOpts_());
    bi.asListItem().setChoiceValues(opts.length ? opts : [NO_LINES]);
  }
}

// ───────────────────────────── 🎰 Hill Sportsbook (play money: Brawl Bucks) ─────────────────────────────
// Every charge gets a line: moneyline, run line (±1.5) and an over/under. Players bet Brawl Bucks on the form.
// Betting closes BOOK_WINDOW_MIN after the charge or as soon as the game is reported, whichever is first.
// Players in the game may only bet on themselves (moneyline or run line), never against themselves or on the total.
// Odds come only from Hill results this season (runs scored and allowed), pulled toward an average club early on.

function bookOn_(C) { return !isFarm_() && lc_(C.BOOK_ON) !== 'false'; }   // no sportsbook on the Farm (yet)
function phi_(x) {   // standard normal CDF
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp(-x * x / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - p : p;
}
function invPhi_(p) {   // inverse normal CDF (Acklam)
  const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924];
  const b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857];
  const c = [-0.00778489400243029, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878];
  const d = [0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742];
  const lo = 0.02425, hi = 1 - lo;
  let q, r;
  if (p < lo) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  if (p > hi) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  q = p - 0.5; r = q * q;
  return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q / (((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
}
// 🪞 Betting on yourself is allowed (never against yourself), with extra juice: worse odds than anyone else gets.
function selfOdds_(C, odds) { const o = Number(odds), j = Math.min(0.5, Math.max(0, norm_(C.SELF_JUICE) === '' ? 0.1 : Number(C.SELF_JUICE) || 0)), r = (o > 0 ? o / 100 : 100 / -o) * (1 - j); return r >= 1 ? Math.floor(r * 20) * 5 : -Math.ceil(100 / r / 5) * 5; }   // your winnings are cut by SELF_JUICE (10%)
const SELF_NOTE_ = '🪞 Betting on yourself costs extra juice, so you get better odds on other teams.';
function american_(q) {   // implied probability (with vig) → American odds, rounded to 5
  q = Math.max(0.03, Math.min(0.97, q));
  const o = q >= 0.5 ? -100 * q / (1 - q) : 100 * (1 - q) / q;
  return Math.round(o / 5) * 5 || 100;
}
function fmtOdds_(o) { o = Number(o); return o > 0 ? '+' + o : '−' + Math.abs(o); }
function profit_(stake, odds) { odds = Number(odds); return Math.floor(odds > 0 ? stake * odds / 100 : stake * 100 / Math.abs(odds)); }

// Runs per game for/against in Hill games this season, with 5 phantom average games so early lines stay sane.
function strength_(email, matches) {
  const PRIOR = 5, AVG = 4.5;
  let rs = PRIOR * AVG, ra = PRIOR * AVG, g = PRIOR;
  matches.forEach(function (m) {
    if (m.WinnerRuns === '' || m.WinnerRuns === null) return;
    const w = lc_(m.WinnerEmail) === lc_(email), l = lc_(m.LoserEmail) === lc_(email);
    if (!w && !l) return;
    rs += num_(w ? m.WinnerRuns : m.LoserRuns); ra += num_(w ? m.LoserRuns : m.WinnerRuns); g++;
  });
  const rpg = rs / g, rapg = ra / g, e = 1.83;
  return { rs: rpg, ra: rapg, g: g - PRIOR, pyth: Math.pow(rpg, e) / (Math.pow(rpg, e) + Math.pow(rapg, e)) };
}

// Chance the visitor (challenger) beats the home club. Star gap sets the starting point (from 6,624 official
// games, Nov 20-25: lower-star club wins 40% at a 1★ gap, 14% at 2★, 2% at 3★, ~0% beyond); Hill runs take over
// as games pile up. No home edge: in same-tier games the club that starts wins 49.9%.
const STAR_LOW_WIN = [0.5, 0.40, 0.14, 0.02, 0.01];
function starProb_(sa, sh) {
  if (sa == null || sh == null) return null;
  const g = Math.min(Math.abs(sa - sh), STAR_LOW_WIN.length - 1), low = STAR_LOW_WIN[g];
  return sa < sh ? low : sa > sh ? 1 - low : 0.5;
}
function winProb_(A, H, sa, sh, games) {
  const a = A.pyth, b = H.pyth;
  const pr = (a - a * b) / (a + b - 2 * a * b);
  const ps = starProb_(sa, sh);
  if (ps == null) return Math.max(0.15, Math.min(0.85, pr));
  const w = games / (games + 10);   // weight on Hill results grows with games played
  return Math.max(0.01, Math.min(0.99, w * pr + (1 - w) * ps));
}
const STAR_MARGIN_BUMP = [0, 1.5, 4, 8, 12, 30];   // extra runs for the higher-star club, by gap

function makeLine_(c, ch, df, C) {
  const season = String(C.SEASON);
  const matches = readTable_(SHEETS.MATCHES).rows.filter(function (m) { return String(m.Season) === season; });
  const A = strength_(ch.Email, matches), H = strength_(df.Email, matches);
  const sm = starsMap_(), sa = sm[norm_(ch.ClubID)], sh = sm[norm_(df.ClubID)];
  const games = Math.min(A.g, H.g);
  const pAway = winProb_(A, H, sa == null ? null : sa, sh == null ? null : sh, games);
  const vig = 1 + (Number(C.BOOK_VIG) || 0);
  const favAway = pAway >= 0.5, pf = favAway ? pAway : 1 - pAway;
  const gapS = sa != null && sh != null ? Math.min(Math.abs(sa - sh), STAR_MARGIN_BUMP.length - 1) : 0;
  const SD = 4.2 + 1.5 * gapS, mu = 0.5 + SD * invPhi_(Math.min(0.995, pf)), pCover = phi_((mu - 1.5) / SD);
  const total = Math.floor((A.rs + H.ra) / 2 + (H.rs + A.ra) / 2 + STAR_MARGIN_BUMP[gapS] * (1 - games / (games + 10))) + 0.5;
  const L = {
    ChallengeID: c.ID, Season: C.SEASON, Opened: now_(), Closes: new Date(now_().getTime() + (Number(C.BOOK_WINDOW_MIN) || 10) * 60000),
    Status: 'Open', Away: norm_(ch.Discord), AwayEmail: ch.Email, Home: norm_(df.Discord), HomeEmail: df.Email,
    AwayML: american_(pAway * vig), HomeML: american_((1 - pAway) * vig), Fav: favAway ? 'away' : 'home',
    FavRL: american_(pCover * vig), DogRL: american_((1 - pCover) * vig), Total: total,
    OverOdds: american_(0.5 * vig), UnderOdds: american_(0.5 * vig), Result: '',
  };
  appendObj_(SHEETS.LINES, L);
  return L;
}
function lineText_(L) {
  const fav = L.Fav === 'away' ? L.Away : L.Home, dog = L.Fav === 'away' ? L.Home : L.Away;
  return '\n🎰 **The line:** ' + esc_(L.Away) + ' ' + fmtOdds_(L.AwayML) + ' · ' + esc_(L.Home) + ' ' + fmtOdds_(L.HomeML) + '.' + (new Date(L.Closes) > now_() ? ' Betting closes ' + rel_(L.Closes) + '.' : ' 🔒 Betting is locked: matchup bets made before the charge ride on this game.');
}
function openLine_(c, ch, df, C) {
  if (!bookOn_(C)) return '';
  try { const L = makeLine_(c, ch, df, C); const pr = propsOpen_(c, ch, df, C); refreshFormChoices(); return lineText_(L) + pr; }
  catch (e) { log_('system', 'Book line error', String(e)); return ''; }
}

// The bet choices on the form: one per side of every open market.
function betChoices_(L) {
  const fav = L.Fav === 'away' ? L.Away : L.Home, dog = L.Fav === 'away' ? L.Home : L.Away;
  const favSide = L.Fav, dogSide = L.Fav === 'away' ? 'home' : 'away';
  const id = L.ChallengeID;
  // Simple: moneyline only, plus ⚾ player props when SmallBall box scores are connected.
  return [
    { label: id + ' · ' + L.Away + ' to win (' + fmtOdds_(L.AwayML) + ')', market: 'ML', pick: 'away', odds: L.AwayML },
    { label: id + ' · ' + L.Home + ' to win (' + fmtOdds_(L.HomeML) + ')', market: 'ML', pick: 'home', odds: L.HomeML },
  ].concat(propsFor_(id).map(function (p) { return { label: id + ' · ' + p.label + ' (' + fmtOdds_(p.odds) + ')', market: 'PROP', pick: p.k, odds: p.odds }; }));
}
function openLines_() {
  const ct = challenges_();
  const live = {}; ct.rows.forEach(function (c) { live[c.ID] = c.Status; });
  const t = now_();
  return readTable_(SHEETS.LINES).rows.filter(function (L) {
    return L.Status === 'Open' && new Date(L.Closes) > t && live[L.ChallengeID] === 'Accepted';
  });
}
function bankrolls_(C) {
  const season = String(C.SEASON), base = Number(C.BOOK_BANKROLL) || 10000, bank = {}, bets = {};
  readTable_(SHEETS.BETS).rows.forEach(function (b) {
    if (String(b.Season) !== season) return;
    const e = lc_(b.Email);
    if (!(e in bank)) { bank[e] = base; bets[e] = 0; }
    bets[e]++;
    if (b.Status === 'Open') { if (!/^FB-/.test(b.BetID)) bank[e] -= num_(b.Stake); }
    else if (b.Status === 'Won' || b.Status === 'Lost') bank[e] += num_(b.Profit);
  });
  // Head-to-head wagers: an offer holds the maker's stake; an accepted wager holds both; a settled one moves the loser's stake.
  const hustle = {}, seat = function (e) { if (!(e in bank)) { bank[e] = base; bets[e] = 0; } if (!(e in hustle)) hustle[e] = 0; };
  try {
    readTable_(SHEETS.WAGERS).rows.forEach(function (w) {
      if (String(w.Season) !== season) return;
      const m = lc_(w.Maker), k = lc_(w.Taker), ms = num_(w.MakerStake), ts = num_(w.TakerStake);
      seat(m); seat(k);
      if (w.Status === 'Offered') bank[m] -= ms;
      else if (w.Status === 'Accepted' || w.Status === 'Airing') { bank[m] -= ms; bank[k] -= ts; }
      else if (w.Status === 'Settled') {
        if (lc_(w.Winner) === m) { bank[m] += ts; bank[k] -= ts; hustle[m] += ts; hustle[k] -= ts; }
        else { bank[k] += ms; bank[m] -= ms; hustle[k] += ms; hustle[m] -= ms; }
      }
    });
  } catch (e) { }
  // Commish fines and the league's share of them
  try {
    readTable_(SHEETS.LEDGER).rows.forEach(function (x) {
      if (String(x.Season) !== season) return;
      const e = lc_(x.Email); seat(e); bank[e] += num_(x.Amount);
    });
  } catch (e) { }
  return { bank: bank, bets: bets, base: base, hustle: hustle };
}

function doBet_(sub, C) {
  if (!bookOn_(C)) fail_('The sportsbook is closed.');
  const pt = players_();
  const me = ownerMe_(sub.email);
  const label = norm_(sub.f[Q.BET]);
  let stake = Math.floor(Number(norm_(sub.f[Q.STAKE]).replace(/[^\d]/g, '')));
  if (stake >= 1) { const cap = betCap_(C, me.Email); if (stake > cap) fail_('The most you can bet right now is **' + cb_(cap) + '** (' + pctOf_(C.BET_MAX_PCT, 4.2) + '% of your Club Bucks, ' + cb_(flat_(C)) + ' max). Bet that or less.'); }
  if (/^🗡️ Gauntlet · /.test(label)) {
    if (doAarBet_(sub, C, me, label, stake)) return;
    fail_('The Gauntlet line has moved or closed since you loaded it. Reload and pick again.');
  }
  if (/^🔮 /.test(label)) {
    if (doPotBet_(sub, C, me, label, stake)) return;
    fail_('Those matchup odds have moved since you loaded the form. Reload it and pick again.');
  }
  if (doTourBet_(sub, C, me, label, stake)) return;
  if (doDayBet_(sub, C, me, label, stake)) return;
  let pick = null, L = null;
  readTable_(SHEETS.LINES).rows.forEach(function (x) {
    betChoices_(x).forEach(function (o) { if (o.label === label) { pick = o; L = x; } });
  });
  if (!pick && /^📈 SEASON · /.test(label)) { doSfutBet_(sub, C, me, label, stake); return; }
  if (!pick && /^♠️ FUTURES/.test(label)) {
    lockIfOver_(C);
    const f = futChoices_().find(function (o) { return o.label === label; });
    if (!f) fail_('Those futures odds have moved since you loaded the form. Reload it and pick again.');
    const fself = f.pick === lc_(me.Email); if (fself) f.odds = selfOdds_(C, f.odds);   // 🪞 on yourself: juiced
    const sf = stakeFor_(sub, me, stake); stake = sf.stake;
    if (!sf.free) { const brf = bankrolls_(C), havef = (lc_(me.Email) in brf.bank) ? brf.bank[lc_(me.Email)] : brf.base;
      if (stake > havef) fail_('You only have ' + havef + ' Club Bucks available.'); }
    const btf = readTable_(SHEETS.BETS);
    appendObj_(SHEETS.BETS, { BetID: (sf.free ? 'FB-' : 'B-') + pad_(btf.rows.length + 1), Placed: now_(), Season: C.SEASON, Email: me.Email, Bettor: norm_(me.Discord),
      ChallengeID: 'FUT-S' + C.SEASON, Market: 'FUT', Pick: f.pick, Odds: f.odds, Stake: stake, Status: 'Open', Profit: '' });
    log_(sub.email, 'Bet', 'Futures ' + f.odds + ' x' + stake);
    if (lc_(C.BOOK_POST_BETS) !== 'false') betAnnounce_(me.Discord, stake, (f.name || me.Discord) + ' to finish Season ' + C.SEASON + ' as the Ace', f.odds, '♠️ Season Ace futures', fself);
    return;
  }
  if (!pick) fail_('That bet is not on the board. Pick one from the list.');
  if (!openLines_().some(function (x) { return x.ChallengeID === L.ChallengeID; })) fail_('Betting on ' + L.ChallengeID + ' is closed.');
  const mine = lc_(me.Email) === lc_(L.AwayEmail) ? 'away' : lc_(me.Email) === lc_(L.HomeEmail) ? 'home' : '';
  if (mine && pick.pick !== mine) fail_("You're in this game. You can bet on yourself to win (with extra juice), never against yourself.");
  if (mine) { pick = Object.assign({}, pick, { odds: selfOdds_(C, pick.odds) }); }
  const sl = stakeFor_(sub, me, stake); stake = sl.stake;
  if (!sl.free) { const br = bankrolls_(C), have = (lc_(me.Email) in br.bank) ? br.bank[lc_(me.Email)] : br.base;
    if (stake > have) fail_('You only have ' + have + ' Club Bucks available.'); }
  const bt = readTable_(SHEETS.BETS);
  const bet = { BetID: (sl.free ? 'FB-' : 'B-') + pad_(bt.rows.length + 1), Placed: now_(), Season: C.SEASON, Email: me.Email, Bettor: norm_(me.Discord),
    ChallengeID: L.ChallengeID, Market: pick.market, Pick: pick.pick, Odds: pick.odds, Stake: stake, Status: 'Open', Profit: '' };
  appendObj_(SHEETS.BETS, bet);
  log_(sub.email, 'Bet', bet.BetID + ' ' + label + ' x' + stake);
  if (lc_(C.BOOK_POST_BETS) !== 'false') {
    betAnnounce_(me.Discord, stake, label.replace(/^C-\d+ · /, '').replace(/ \([−+]\d+\)$/, ''), pick.odds, L.Away + ' @ ' + L.Home, !!mine);
  }
}

// Public summary of every bettor this season for the board's "My bets" lookup (no emails).
// 💰 Brawl Bucks wallets for the HtH Leaderboard: everyone's balance, 🔥 streak and items held. Public on purpose; no
// emails and no bet-by-bet history.
function walletBoard_(C) {
  const pt = players_(), br = bankrolls_(C), inv = itemsOn_(C) ? inventory_(C) : {}, ST = itemsOn_(C) ? streakTable_(C).by : {};
  const ace = ace_(pt), seen = {};
  // every owner with a wallet: Hill clubs first, then owners who are only on the 🌱 Farm
  return ownerRows_().rows.filter(function (p) { const k = lc_(acct_(p.Email)); if (seen[k]) return false; seen[k] = 1; return true; }).map(function (p) {
    const e = lc_(p.Email), h = inv[e] || {}, r = ST[e];
    const items = Object.keys(ITEMS).filter(function (k) { return h[k] > 0; }).map(function (k) { return ITEMS[k].icon + (h[k] > 1 ? '×' + h[k] : ''); });
    return { name: norm_(p.Discord), club: norm_(p.Club) + (p._lad === 'farm' ? ' 🌱' : ''), bank: e in br.bank ? br.bank[e] : br.base, streak: r ? num_(r.Streak) : 0, best: r ? num_(r.Best) : 0, items: items, cool: itemsOn_(C) && !!itemCooling_(C, p.Email), ace: p === ace };
  }).sort(function (a, b) { return b.bank - a.bank; });
}
function bookBoard_(C) {
  const season = String(C.SEASON);
  const lines = {}; readTable_(SHEETS.LINES).rows.forEach(function (L) { lines[L.ChallengeID] = L; });
  const desc = function (b) {
    if (b.Market === 'PML') { const ps = {}; players_().rows.forEach(function (p) { ps[lc_(p.Email)] = norm_(p.Discord); }); const m = /^POT:(.+)>(.+)$/.exec(b.ChallengeID) || []; return '🔮 ' + (ps[m[1]] || '?') + ' @ ' + (ps[m[2]] || '?') + ': ' + (b.Pick === 'away' ? ps[m[1]] : ps[m[2]]) + ' wins'; }
    if (b.Market === 'TML' || b.Market === 'TLEG') { const m = /^T:([^:]+):([^:]+)/.exec(b.ChallengeID) || [], pk = String(b.Pick).split('|'); return '🏆 ' + (pk[1] || '?') + ' wins ' + (pk[2] ? pk[2] + '\'s game · ' : '') + (m[2] || ''); }
    if (b.Market === 'DACE') { const nm = {}; ownerRows_().rows.forEach(function (p) { nm[lc_(acct_(p.Email))] = norm_(p.Discord); }); return '🌙 ' + (b.Pick === 'field' ? 'Anyone else' : (nm[lc_(b.Pick)] || '?')) + ' is the Ace at midnight'; }
    if (b.Market === 'DHR') { const k = String(b.Pick).split(':'); return '🎲 ' + HR_Q_ + ': ' + String(k[0]).toUpperCase() + ' ' + k[1]; }
    if (b.Market === 'DPROP') { const k = String(b.Pick).split(':'), pq = DAY_PROPS.find(function (x) { return x.key === k[0]; }); return '🎲 ' + (pq ? pq.q : k[0]) + ': ' + String(k[1] || '').toUpperCase(); }
    const L = lines[b.ChallengeID]; if (b.Market === 'FUT') return 'Season Ace futures: ' + b.Bettor; if (!L) return b.ChallengeID;
    const side = b.Pick === 'away' ? L.Away : b.Pick === 'home' ? L.Home : '';
    const sign = b.Pick === L.Fav ? '−1.5' : '+1.5';
    if (b.Market === 'PML') { const m = /^POT:(.+)>(.+)$/.exec(b.ChallengeID) || []; return '🔮 ' + (b.Pick === 'away' ? 'challenger' : 'defender') + ' wins'; }
    if (b.Market === 'FUT') return b.Bettor + ' finishes as the Ace';
    if (b.Market === 'PROP') { const pp = propsFor_(b.ChallengeID).find(function (x) { return x.k === b.Pick; }); return pp ? pp.label : 'Player prop'; }
    return b.Market === 'ML' ? side + ' to win' : b.Market === 'RL' ? side + ' ' + sign : (b.Pick === 'over' ? 'Over ' : 'Under ') + L.Total;
  };
  const br = bankrolls_(C), people = {}, hits = [];
  readTable_(SHEETS.BETS).rows.forEach(function (b) {
    if (String(b.Season) !== season) return;
    const e = lc_(b.Email);
    const x = people[e] || (people[e] = { name: norm_(b.Bettor), bank: br.bank[e], w: 0, l: 0, p: 0, open: [], done: [] });
    const item = { what: desc(b), game: b.ChallengeID, odds: Number(b.Odds), stake: num_(b.Stake), free: /^FB-/.test(b.BetID), at: b.Placed ? new Date(b.Placed).getTime() : 0, e: e };
    if (b.Status === 'Open') { item.toWin = profit_(item.stake, item.odds); x.open.push(item); return; }
    item.res = b.Status; item.profit = num_(b.Profit);
    if (b.Status === 'Won') { x.w++; hits.push({ name: x.name, what: item.what, odds: item.odds, profit: item.profit, game: b.ChallengeID }); }
    else if (b.Status === 'Lost') x.l++; else x.p++;
    x.done.push(item);
  });
  const list = Object.keys(people).map(function (k) { const x = people[k]; x.done = x.done.slice(-8).reverse(); return x; })
    .sort(function (a, b) { return b.bank - a.bank; });
  return { bettors: list, hits: hits.slice(-5).reverse(), base: br.base };
}

// 🎟️ Every open bet this season for the Sportsbook tab (newest first) + the last few winners. No emails.
function openBetsBoard_(C) {
  const bb = bookBoard_(C), open = [];
  bb.bettors.forEach(function (x) { x.open.forEach(function (it) { open.push({ name: x.name, what: it.what, odds: it.odds, stake: it.stake, toWin: it.free ? profit_(FREE_BET, it.odds) : it.toWin, free: !!it.free, at: it.at }); }); });
  open.sort(function (a, b) { return b.at - a.at; });
  return { open: open.slice(0, 80), total: open.length, hits: bb.hits };
}
// 🎟️ One owner's open bets (for /me).
function myOpenBets_(C, email) {
  const x = bookBoard_(C).bettors.find(function (b) { return b.open.length && b.open[0].e === email; });
  return x ? x.open.slice().sort(function (a, b) { return b.at - a.at; }) : [];
}

// Settles every open bet on a challenge. ar/hr = away (challenger) and home (defender) runs; void = refund all.
function bookSettle_(c, ar, hr, isVoid) {
  try {
    const bt = readTable_(SHEETS.BETS);
    const lt = readTable_(SHEETS.LINES);
    const L = lt.rows.find(function (x) { return x.ChallengeID === c.ID && x.Status !== 'Settled'; });
    if (L) { L.Status = 'Settled'; L.Result = isVoid ? 'void' : ar + '-' + hr; writeRow_(lt, L); }
    const open = bt.rows.filter(function (b) { return b.ChallengeID === c.ID && b.Status === 'Open'; });
    if (!open.length) return '';
    let best = null;
    if (!isVoid) try { propsSettle_(c, bt, open); } catch (e) { log_('system', 'Props settle error', String(e)); }
    open.forEach(function (b) {
      if (b.Market === 'PROP' && b.Status !== 'Open') { if (b.Status === 'Won' && (!best || b.Profit > best.Profit)) best = b; return; }
      const stake = num_(b.Stake);
      let res;
      if (isVoid) res = 'Void';
      else if (b.Market === 'ML') res = ar === hr ? 'Push' : ((ar > hr) === (b.Pick === 'away') ? 'Won' : 'Lost');
      else if (b.Market === 'PROP') res = 'Void';
      else if (b.Market === 'RL') {
        const favIsPick = L ? b.Pick === L.Fav : true;
        const diff = b.Pick === 'away' ? ar - hr : hr - ar;
        res = favIsPick ? (diff >= 2 ? 'Won' : 'Lost') : (diff >= -1 ? 'Won' : 'Lost');
      } else {
        const T = L ? Number(L.Total) : 9.5;
        res = ((ar + hr > T) === (b.Pick === 'over')) ? 'Won' : 'Lost';
      }
      b.Status = res;
      b.Profit = res === 'Won' ? profit_(stake, b.Odds) : res === 'Lost' && !/^FB-/.test(b.BetID) ? -stake : 0;
      writeRow_(bt, b);
      if (res === 'Won' && (!best || b.Profit > best.Profit)) best = b;
    });
    if (isVoid) return '🎰 ' + open.length + ' bet(s) refunded.';
    const won = open.filter(function (b) { return b.Status === 'Won'; }).length;
    return '🎰 **Book:** ' + open.length + ' bet(s) settled, ' + won + ' winner(s)' +
      (best ? '. Biggest hit: **' + esc_(best.Bettor) + '** +' + cb_(best.Profit) + '.' : '. The house cleans up.');
  } catch (e) { log_('system', 'Book settle error', String(e)); return ''; }
}

// Keeps the form's bet list in step with the open lines (checked every 5 minutes).
function bookChoicesTick_() {
  const C = cfg_();
  if (!bookOn_(C)) return;
  const sig = openLines_().map(function (L) { return L.ChallengeID; }).join(',');
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('BOOK_SIG') === sig) return;
  props.setProperty('BOOK_SIG', sig);
  refreshFormChoices();
}

// Adds the sportsbook page to an existing form (run by setup; safe to run again).
// Adds the "Update my Discord ID" page to the form (run by setup; safe to run again).
function ensureIdForm_(form) {
  const pages = form.getItems(FormApp.ItemType.PAGE_BREAK);
  let pId = pages.find(function (p) { return p.getTitle() === ACTIONS.DISCORD_ID; });
  if (!pId) {
    pId = form.addPageBreakItem().setTitle(ACTIONS.DISCORD_ID).setHelpText(ID_HELP);
    pId.setGoToPage(FormApp.PageNavigationType.SUBMIT);   // the section before it ends the form
    form.addTextItem().setTitle(Q.MY_ID).setHelpText(ID_HELP).setRequired(true)
      .setValidation(FormApp.createTextValidation().requireTextMatchesPattern('^\\s*\\d{15,21}\\s*$').setHelpText('A long number, not your username').build());
  } else pId = pId.asPageBreakItem();
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (action) {
    const mc = action.asMultipleChoiceItem(), old = mc.getChoices();
    if (!old.some(function (ch) { return /discord id/i.test(ch.getValue()); })) {
      const choices = old.map(function (ch) {
        const pg = ch.getGotoPage(); if (pg) return mc.createChoice(ch.getValue(), pg);
        const nav = ch.getPageNavigationType(); return mc.createChoice(ch.getValue(), nav || FormApp.PageNavigationType.CONTINUE);
      });
      choices.push(mc.createChoice(ACTIONS.DISCORD_ID, pId));
      mc.setChoices(choices);
    }
  }
  const reg = form.getItems().find(function (i) { return /^discord user id/i.test(i.getTitle()); });
  if (reg) try { reg.setHelpText('Optional but recommended. ' + ID_HELP); } catch (e) { }
}

// Adds "🔎 Who can I charge?" to the form's action question: pick it and submit, nothing else to fill in (run by setup).
function ensureReachForm_(form) {
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (!action) return;
  const mc = action.asMultipleChoiceItem(), old = mc.getChoices();
  if (old.some(function (ch) { return /who can i charge/i.test(ch.getValue()); })) return;
  const choices = old.map(function (ch) {
    const pg = ch.getGotoPage(); if (pg) return mc.createChoice(ch.getValue(), pg);
    const nav = ch.getPageNavigationType(); return mc.createChoice(ch.getValue(), nav || FormApp.PageNavigationType.CONTINUE);
  });
  choices.push(mc.createChoice(ACTIONS.REACH, FormApp.PageNavigationType.SUBMIT));
  mc.setChoices(choices);
}
function adminAddReach() { withUi_(function () { const form = FormApp.openById(cfg_().FORM_ID); ensureReachForm_(form); return 'Added "' + ACTIONS.REACH + '" to the form. Pick it, press Submit, and the list posts in #hill-help (or the feed).'; }); }

// Adds the club-stars question to an existing form, right after the club ID question (run by setup).
function ensureStarsForm_(form) {
  const items = form.getItems();
  if (items.some(function (i) { return /^club stars/i.test(i.getTitle()); })) return;
  const idItem = items.find(function (i) { return /^club id/i.test(i.getTitle()); });
  const it = form.addTextItem().setTitle(Q.STARS).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireNumberBetween(0, 10).setHelpText('A number from 0 to 10').build());
  if (idItem) form.moveItem(it.getIndex(), idItem.getIndex() + 1);
}

function ensureBookForm_(form) {
  const pages = form.getItems(FormApp.ItemType.PAGE_BREAK);
  let pBet = pages.find(function (p) { return p.getTitle() === ACTIONS.BET; });
  if (!pBet) {
    const pb = form.addPageBreakItem().setTitle(ACTIONS.BET)
      .setHelpText(BOOK_HELP);
    pb.setGoToPage(FormApp.PageNavigationType.SUBMIT);
    form.addListItem().setTitle(Q.BET).setChoiceValues([NO_LINES]).setRequired(true);
    form.addTextItem().setTitle(Q.STAKE).setRequired(true)
      .setValidation(FormApp.createTextValidation().requireWholeNumber().setHelpText('Whole number of Club Bucks').build());
    pBet = pb;
  }
  pBet = pBet.asPageBreakItem ? pBet.asPageBreakItem() : pBet;
  try { pBet.setHelpText(BOOK_HELP); } catch (e) { }
  // Make sure the first question offers "Place a bet", keeping every other choice exactly where it already goes.
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (!action) return;
  const mc = action.asMultipleChoiceItem();
  const old = mc.getChoices();
  if (old.some(function (ch) { return /\bbet\b|sportsbook/i.test(ch.getValue()); })) return;
  const choices = old.map(function (ch) {
    const pg = ch.getGotoPage();
    if (pg) return mc.createChoice(ch.getValue(), pg);
    const nav = ch.getPageNavigationType();
    return nav ? mc.createChoice(ch.getValue(), nav) : mc.createChoice(ch.getValue(), FormApp.PageNavigationType.CONTINUE);
  });
  choices.push(mc.createChoice(ACTIONS.BET, pBet));
  mc.setChoices(choices);
}


// ───────────────────────────── 🗡️ Star tiers: Giant Killer rule, upset bonus, underdog awards ─────────────────────────────
// Stars come from the sign-up form (SmallBall only shows them to signed-in owners, so the script can't look them up).
// The Stars tab keeps one row per club: fix any wrong number there by hand (Source "commish").
function setStars_(p, raw, source) {
  const v = Number(String(raw == null ? '' : raw).replace(/[^\d]/g, ''));
  const id = norm_(p.ClubID);
  if (!id || String(raw).trim() === '' || !(v >= 0 && v <= 10)) return null;
  const t = readTable_(SHEETS.STARS);
  const row = t.rows.find(function (x) { return norm_(x.ClubID) === id; });
  if (row) { if (lc_(row.Source) === 'commish') return num_(row.Stars); row.Stars = v; row.Source = source; row.Updated = now_(); row.Club = norm_(p.Club); writeRow_(t, row); }
  else appendObj_(SHEETS.STARS, { ClubID: id, Club: norm_(p.Club), Stars: v, Source: source, Updated: now_() });
  return v;
}
function starsMap_() {
  const m = {};
  try { readTable_(SHEETS.STARS).rows.forEach(function (x) { if (x.Stars !== '' && x.Stars !== null) m[norm_(x.ClubID)] = num_(x.Stars); }); } catch (e) { }
  return m;
}
function starsOf_(p) { const id = norm_(p.ClubID), hs = hillStars_(); if (hs && hs[id] && hs[id].star10 != null) return Number(hs[id].star10); const sn = snapStars_(); if (sn && id in sn) return sn[id]; const m = starsMap_(); return id in m ? m[id] : null; }   // v3.83: SmallBall's real stars first (snapshot), the form's as a backup
// 🏷️ Hourly: club names follow SmallBall (both ladders). A renamed club shows its new name on the board and in posts.
// v3.92 (Slip, Dec 14: "default to pulling from SmallBall instead of the signup form"): the name comes from SmallBall's own
// club list in the Season snapshot robot (docs/seasons/<n>/stars.json, every club in the Star Leagues, no login needed),
// then from the 🔑 Connect SmallBall login for a club the snapshot doesn't have. The sign-up form's name is only the start.
function starsDaily_() {
  const sp = PropertiesService.getScriptProperties(), live = !!sp.getProperty('SB_COOKIE') && !sp.getProperty('SB_BAD');
  const sn = snapNames_() || {};
  [''].concat(farmReady_() ? ['farm'] : []).forEach(function (lad) { withLad_(lad, function () {
    const pt = players_(); let n = 0, k = 0;
    pt.rows.filter(function (p) { return norm_(p.ClubID) && p.Status !== 'Removed'; }).forEach(function (p) {
      const id = norm_(p.ClubID).replace(/\D/g, '');
      let name = norm_(sn[id] || '');
      if (!name && live && k < 60) { k++; let x = null; try { x = clubStars_(p.ClubID, ''); } catch (e) { } if (x && x.src === 'smallball') name = norm_(x.name); }
      if (!name || name === norm_(p.Club)) return;
      log_(lc_(p.Email), '🏷️ Club renamed', norm_(p.Club) + ' → ' + name + ' (' + norm_(p.ClubID) + ')');
      p.Club = name; writeRow_(pt, p); n++;
    });
    if (n) log_('system', '🏷️ Club names', n + ' updated from SmallBall' + (lad ? ' (Farm)' : ''));
  }); });
}
// 🏷️ v3.92: every club's SmallBall name from the Season snapshot robot's stars.json (same file as snapStars_).
function snapNames_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('SNAP_NAMES');
  if (hit) { try { return JSON.parse(hit); } catch (e) { } }
  try {
    const repo = norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools', raw = 'https://raw.githubusercontent.com/' + repo + '/main/docs/seasons/';
    const ix = JSON.parse(UrlFetchApp.fetch(raw + 'index.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText());
    const s = ix && ix.seasons && ix.seasons[0] && ix.seasons[0].n; if (!s) return null;
    const d = JSON.parse(UrlFetchApp.fetch(raw + s + '/stars.json?t=' + Date.now(), { muteHttpExceptions: true }).getContentText()), out = {};
    Object.keys(d).forEach(function (k) { (d[k].rows || []).forEach(function (r) { if (r.team_id != null && norm_(r.name)) out[String(r.team_id)] = norm_(r.name); }); });
    if (!Object.keys(out).length) return null;
    try { cache.put('SNAP_NAMES', JSON.stringify(out), 1800); } catch (e) { }
    return out;
  } catch (e) { return null; }
}
function starsNote_(c) { const m = /Stars (\d+)v(\d+)/.exec(String(c.Notes || '')); return m ? { ch: Number(m[1]), df: Number(m[2]) } : null; }
function starTag_(n) { return n != null ? n + '★' : '?★'; }

// Upset bonus: the winner had fewer stars → +UPSET_POINTS per star of difference, logged as Brawl points.
function upsetBonus_(c, W, L, chWins) {
  const st = starsNote_(c); if (!st) return '';
  const ws = chWins ? st.ch : st.df, ls = chWins ? st.df : st.ch;
  if (!(ws != null && ls != null && ls > ws)) return '';
  const C = cfg_(), tbl = String(C.UPSET_POINTS || '5,25,75').split(/[\s,]+/).map(Number);
  const pts = Number(tbl[Math.min(ls - ws, tbl.length) - 1]) || 0;
  if (!pts) return '';
  appendObj_(SHEETS.PAYOUTS, { Day: denverDay_(now_()), Season: C.SEASON, Email: W.Email, Discord: W.Discord, Spot: 'Upset ' + ws + '★>' + ls + '★', Pts: pts });
  return (ls - ws >= 3 ? '🗡️🗡️🗡️ **LEGENDARY GIANT KILLER!** ' : ls - ws === 2 ? '🗡️ **GIANT KILLER!** ' : '💥 **Upset!** ') + 'A ' + ws + '★ takes down a ' + ls + '★: ' + esc_(W.Discord) + ' banks **+' + pts + ' Brawl points**.';
}

// ───────────────────────────── 🤖 Auto-reporting from SmallBall's public game lists ─────────────────────────────
// SmallBall's per-club game list is public (no sign-in). Every minute the script looks at each open charge:
// the first official game with the challenger as visitor and the defender as home, started after the charge
// and before its deadline, is the Hill game. Its score is kept quiet until POST_DELAY_MINUTES after the game,
// so nothing is spoiled. Manual reports still work, and are checked against the same list.
// v3.80: SmallBall now lists a game the moment it starts but keeps away_runs/home_runs empty until it has aired
// (~22 min). The Hill used to wait for the runs, so 📡 Game found came ~20 minutes late, right before the result.
// Now the game is found right away ("Score hidden"), its score is filled in when SmallBall shows it ("Score in"),
// and the result posts then.
function scoreWaiting_(c) {
  return c.Status === 'Started' && /Auto-detected/.test(String(c.Notes)) && /Score hidden/.test(String(c.Notes)) &&
    !/Score in/.test(String(c.Notes)) && !norm_(c.ChallengerReport);
}
// ⚡ v3.94: one parallel fetch (UrlFetchApp.fetchAll) of every challenger's SmallBall games, outside the lock; clubGames_
// uses it for 90 seconds. Reading the sheets here is fine without the lock (nothing is written).
let GAMES_PRE_ = null;
function prefetchGames_() {
  const ids = {};
  eachLad_(function () {
    const pt = players_();
    challenges_().rows.forEach(function (c) {
      if (!(c.Status === 'Accepted' || (c.Status === 'Started' && !norm_(c.ChallengerReport)))) return;
      const ch = findBy_(pt, c.Challenger); if (ch && norm_(ch.ClubID)) ids[norm_(ch.ClubID)] = 1;
    });
  });
  const list = Object.keys(ids); if (!list.length) return;
  const res = UrlFetchApp.fetchAll(list.map(function (id) { return { url: 'https://play.smallball.com/games/all?club=' + encodeURIComponent(id), muteHttpExceptions: true, headers: { Accept: 'application/json' } }; }));
  const m = {}; res.forEach(function (r, i) { if (r.getResponseCode() === 200) { try { m[list[i]] = JSON.parse(r.getContentText()).rows || []; } catch (e) { } } });
  GAMES_PRE_ = { at: Date.now(), m: m };
}
function clubGames_(clubId) {
  if (GAMES_PRE_ && Date.now() - GAMES_PRE_.at < 90000 && GAMES_PRE_.m[norm_(clubId)]) return GAMES_PRE_.m[norm_(clubId)];
  const r = UrlFetchApp.fetch('https://play.smallball.com/games/all?club=' + encodeURIComponent(clubId),
    { muteHttpExceptions: true, headers: { Accept: 'application/json' } });
  const code = r.getResponseCode();
  if (code !== 200) throw new Error('SmallBall answered ' + code);
  const d = JSON.parse(r.getContentText());
  return d.rows || [];
}
function usedGameIds_(ct, except) {
  const used = {};
  ct.rows.forEach(function (x) { if (x !== except && norm_(x.GameID)) used[norm_(x.GameID)] = true; });
  readTable_(SHEETS.MATCHES).rows.forEach(function (m) { if (norm_(m.GameID)) used[norm_(m.GameID)] = true; });
  return used;
}
function autoDetect_() {
  const C = cfg_();
  if (lc_(C.AUTO_DETECT) === 'false') return;
  const ct = challenges_();
  const open = ct.rows.filter(function (c) { return c.Status === 'Accepted' || (c.Status === 'Started' && !norm_(c.ChallengerReport)); });
  if (!open.length) return;
  const pt = players_();
  const kinds = allowedKinds_(C);
  let okSet = false;   // v3.94: write the "Last SmallBall check" status once a run, not once per charge
  open.forEach(function (c) {
    const ch = findBy_(pt, c.Challenger), df = findBy_(pt, c.Defender);
    if (!ch || !df || !norm_(ch.ClubID) || !norm_(df.ClubID)) return;
    let rows;
    try { rows = clubGames_(norm_(ch.ClubID)); if (!okSet) { okSet = true; setCfg_('STATE_AUTO_STATUS', 'OK ' + now_().toISOString()); } }
    catch (e) { setCfg_('STATE_AUTO_STATUS', 'Error ' + now_().toISOString() + ': ' + String(e.message || e)); return; }
    if (scoreWaiting_(c)) {   // found while it was still airing: is the score out yet?
      const sg = rows.find(function (x) { return String(x.game_id) === norm_(c.GameID); });
      if (sg && sg.away_runs != null && sg.home_runs != null) {
        c.ChallengerReport = sg.away_runs + '-' + sg.home_runs;   // challenger is the visitor
        c.Notes = c.Notes + ' · Score in';
        writeRow_(ct, c);
        log_('system', 'Score in', c.ID + ' game ' + c.GameID);
      }
      return;
    }
    const from = new Date(c.Created).getTime() - 120000, to = new Date(c.Deadline).getTime();
    const used = usedGameIds_(ct, c);
    const hits = rows.filter(function (g) {
      const t = Date.parse(g.finished_at);
      return String(g.away_team_id) === norm_(ch.ClubID) && String(g.home_team_id) === norm_(df.ClubID) &&
        kinds.indexOf(g.kind) >= 0 && t >= from && t <= to && !used[String(g.game_id)];
    }).sort(function (a, b) { return Date.parse(a.finished_at) - Date.parse(b.finished_at); });
    if (!hits.length) return;
    const g = hits[0], hid = g.away_runs == null || g.home_runs == null;
    if (c.GameID && norm_(c.GameID) !== String(g.game_id)) {   // someone reported a different game by hand
      c.Status = 'Review';
      c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'SmallBall shows game ' + g.game_id + ' but ' + c.GameID + ' was reported';
      writeRow_(ct, c);
      post_('⚠️ ' + esc_(c.ChallengerName) + ' vs ' + esc_(c.DefenderName) + ': the reported game does not match SmallBall. The commish will review.');
      return;
    }
    c.GameID = String(g.game_id); c.GameKind = g.kind;
    c.ChallengerReport = hid ? '' : g.away_runs + '-' + g.home_runs;   // challenger is the visitor
    c.DefenderReport = '';
    c.FirstReport = new Date(g.finished_at);
    c.Status = 'Started';
    c.Notes = (c.Notes ? c.Notes + ' · ' : '') + 'Auto-detected' + (hid ? ' · Score hidden' : '');
    writeRow_(ct, c);
    try { voidLateBets_(c, g.finished_at); } catch (e) { }
    log_('system', 'Auto-detected', c.ID + ' game ' + g.game_id + ' (' + g.kind + ')');
    const airs = new Date(Date.parse(g.finished_at) + num_(C.POST_DELAY_MINUTES) * 60000);
    let chP = null, dfP = null; try { const pt2 = players_(); chP = findBy_(pt2, c.Challenger); dfP = findBy_(pt2, c.Defender); } catch (e) { }
    post_('📡 **Game found**' + (c.Type === 'Title' ? ' · ♠️ title fight' : '') + '\n> ⚾ ' + (chP ? line_(chP, false) : '**' + esc_(c.ChallengerName) + '**') + '\n> ⚾ ' + (dfP ? line_(dfP, false) : '**' + esc_(c.DefenderName) + '**') +
      '\n' + watchWays_(g.game_id) + '\n🏁 ' + (hid ? 'On now, over about ' + ts_(airs) + '. The result posts as soon as it has aired' : 'Game\'s over ' + ts_(airs) + '. The result posts then') + ' (no spoilers).' + (chP && dfP ? foundPic_(c, chP, dfP) : ''));
  });
}
// For hand reports: look the game up in the challenger's public list. Returns the row, or null if it can't be checked.
function checkGame_(gid, ch, df) {
  try {
    const g = clubGames_(norm_(ch.ClubID)).find(function (x) { return String(x.game_id) === String(gid); });
    if (!g) return null;
    if (String(g.away_team_id) !== norm_(ch.ClubID) || String(g.home_team_id) !== norm_(df.ClubID))
      fail_('Game ' + gid + ' is not ' + ch.Discord + ' (visitor) vs ' + df.Discord + ' (home) on SmallBall. The challenger starts the game as the visitor.');
    return g;
  } catch (e) { if (/is not .* on SmallBall/.test(String(e.message))) throw e; return null; }
}

// ───────────────────────────── 📣 Nudges: callouts that get clubs charging ─────────────────────────────
// A few times a day (NUDGE_HOURS, Mountain), the Hill calls out clubs that haven't charged in a while and tells
// them exactly who they can charge, with the line. Clubs with a title shot get the mound callout. Each club is
// nudged at most once a day. Goes to TALK_WEBHOOK_URL (#trash-talk) if set, otherwise the main feed.
const NUDGE_LADDER = [
  '🥊 Hey {who}, you\'ve been parked at **#{r}** for {idle}. {t} is right there. Win and you\'re **#{tr}**. ({odds})',
  '🪑 {who}, the bench is getting cold. You can charge {list} right now.',
  '🛎️ Knock knock, {who}. **#{tr} {tname}** has been running their mouth. Go shut it. ({odds})',
  '👀 {who}, we see you sitting at #{r}. {t} sees you too. Charge or get charged.',
  '📈 Free real estate, {who}: in reach right now: {list}. The ladder doesn\'t climb itself, you bum.',
  '🧢 {who}, {idle} without a charge? Your glove\'s gathering dust. {t} is waiting. ({odds})',
];
const NUDGE_MOUND = [
  '♠️ {who}, the mound is open to **YOU**. **{ace}** has held it for {held}. Charge it before somebody else does, you bum.',
  '🏔️ {who}: title shot, right now, no line to wait in. **{ace}** is up there looking comfortable. ({odds})',
  '🔥 {who}, you\'ve got a title shot and you\'re sitting on it? **{ace}** thanks you for the free Brawl points.',
];
const NUDGE_ACE = [
  '♠️ **{ace}** has held the hill for {held} and nobody has laid a glove on them. {who}: what are we doing?',
  '😴 {held} of peace on the mound. **{ace}** is collecting 10 Brawl points a night for free. {who}, the mound is open to you.',
];
function fill_(tpl, v) { return tpl.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }); }
function ago_(ms) { const h = Math.max(0, Math.floor(ms / 3600e3)); return h >= 48 ? Math.floor(h / 24) + ' days' : h >= 24 ? '1 day' : h + ' hours'; }
function nudgeTick_(force, test) {
  const C = cfg_();
  if (lc_(C.NUDGES) === 'false') return 'Callouts are off (NUDGES is FALSE in Config).';
  if (!test && (!seasonOpen_(C) || seasonOver_(C))) return 'Callouts only run during the season (check SEASON_START and SEASON_END).';
  const props = PropertiesService.getScriptProperties(), now = now_(), t = now.getTime();
  const hour = Number(Utilities.formatDate(now, 'America/Denver', 'H')), slot = denverDay_(now) + '@' + hour;
  const hours = String(C.NUDGE_HOURS || '11,17,21').split(/[\s,]+/).map(Number);
  if (!force && (hours.indexOf(hour) < 0 || props.getProperty('NUDGE_SLOT') === slot)) return '';
  props.setProperty('NUDGE_SLOT', slot);
  let last = {}; try { last = JSON.parse(props.getProperty('NUDGED') || '{}'); } catch (e) { last = {}; }
  const idleH = String(C.NUDGE_IDLE_HOURS).trim() === '' || isNaN(Number(C.NUDGE_IDLE_HOURS)) ? 24 : Number(C.NUDGE_IDLE_HOURS);
  const idleMs = idleH * 3600e3;
  const pt = players_(), ace = ace_(pt), ct = challenges_();
  const busy = {}, lastCharge = {};
  ct.rows.forEach(function (c) {
    if (OPEN.indexOf(c.Status) >= 0) { busy[lc_(c.Challenger)] = true; busy[lc_(c.Defender)] = true; }
    const e = lc_(c.Challenger), tc = new Date(c.Created).getTime(); if (!lastCharge[e] || tc > lastCharge[e]) lastCharge[e] = tc;
  });
  const lines = potCurrent_();
  const out = [];
  const titleIdle = ace ? t - lastTitle_(C).getTime() : 0;
  const calledOut = {};
  // Title callout first, if the mound has been quiet a day or more
  if (ace && (test || (titleIdle >= 24 * 3600e3 && !busy[lc_(ace.Email)]))) {
    const shots = lines.filter(function (L) { return L.title && !busy[L.chEmail]; });
    if (shots.length) {
      const whoAll = shots.map(function (L) { return tag_(findBy_(pt, L.chEmail)); }).join(', ');
      shots.forEach(function (L) { calledOut[L.chEmail] = true; last[L.chEmail] = t; });
      out.push(fill_(pickOne_(NUDGE_ACE), { ace: esc_(ace.Discord), held: ago_(titleIdle), who: whoAll }));
    }
  }
  const cands = ladder_(pt).filter(function (p) {
    const e = lc_(p.Email);
    if (!test && (busy[e] || calledOut[e] || (last[e] && t - last[e] < 22 * 3600e3))) return false;
    if (test) return !calledOut[e] && lines.some(function (L) { return L.chEmail === e; });
    const since = Math.max(lastCharge[e] || 0, new Date(p.Joined).getTime() || 0);
    return t - since >= idleMs && lines.some(function (L) { return L.chEmail === e; });
  }).sort(function (a, b) { return (lastCharge[lc_(a.Email)] || 0) - (lastCharge[lc_(b.Email)] || 0); })
    .slice(0, Number(C.NUDGE_MAX) || 3);
  cands.forEach(function (p) {
    const e = lc_(p.Email), mine = lines.filter(function (L) { return L.chEmail === e; });
    const since = Math.max(lastCharge[e] || 0, new Date(p.Joined).getTime() || 0);
    const title = mine.find(function (L) { return L.title; });
    const pick = title || mine.slice().sort(function (a, b) { return a.dfRank - b.dfRank; })[0];
    const dfP = findBy_(pt, pick.dfEmail), dfId = dfP && norm_(dfP.ClubID) ? ', ID `' + norm_(dfP.ClubID) + '`' : '';
    const v = { who: tag_(p), r: p.Rank, idle: ago_(t - since), t: '**' + esc_(pick.df) + '** (#' + pick.dfRank + dfId + ')', tname: esc_(pick.df), tr: pick.dfRank,
      odds: 'you ' + fmtOdds_(pick.aml), list: mine.map(function (L) { return '**' + esc_(L.df) + '**' + (L.title ? ' ♠️' : ' (#' + L.dfRank + ')'); }).join(', '),
      ace: ace ? esc_(ace.Discord) : '', held: ace ? ago_(titleIdle) : '' };
    out.push(fill_(pickOne_(title ? NUDGE_MOUND : NUDGE_LADDER), v));
    last[e] = t;
  });
  if (!test) props.setProperty('NUDGED', JSON.stringify(last));
  if (out.length) post_((test ? '🧪 *Test run: ignore* · ' : '') + '📣 **CALLOUTS**\n' + out.join('\n') + linksLine_(C), 'talk');
  return out.length ? out.length + ' callout(s) posted' + (norm_(C.TALK_WEBHOOK_URL) ? ' in the trash-talk channel.' : ' in the main feed (TALK_WEBHOOK_URL is empty).')
    : 'Nobody was due: every club has charged within ' + idleH + ' hours, is in an open charge, was called out in the last day, or has no one in reach.';
}
function adminNudgeTest() { withUi_(function () { potTick_(true); return nudgeTick_(true, true) || 'Done.'; }); }
function adminNudgeNow() { withUi_(function () { potTick_(true); return nudgeTick_(true) || 'Done.'; }); }

// ───────────────────────────── 🧹 Launch reset ─────────────────────────────
// Wipes every result, charge, reign, bet, line, payout and log line, and the script's saved state.
// Keeps the Players tab (who signed up), their stars and Config settings. Ladder is rebuilt in sign-up
// order: #1 = first to sign up. Nobody is the Ace afterwards: crown one from the menu.
function adminResetForLaunch() {
  const ui = SpreadsheetApp.getUi();
  const ans = ui.prompt('🧹 Reset for launch',
    'This erases ALL charges, results, reigns, bets, lines, Brawl points and the Log, and resets every club\'s record to 0-0.\n' +
    'Kept: the Players tab (in sign-up order), Stars and your Config settings.\n\nType RESET to go ahead.', ui.ButtonSet.OK_CANCEL);
  if (ans.getSelectedButton() !== ui.Button.OK || norm_(ans.getResponseText()) !== 'RESET') { ui.alert('Nothing was changed.'); return; }
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = SpreadsheetApp.getActive();
    [SHEETS.CHALLENGES, SHEETS.MATCHES, SHEETS.REIGNS, SHEETS.PAYOUTS, SHEETS.LINES, SHEETS.BETS, SHEETS.LOG].forEach(function (n) {
      const sh = ss.getSheetByName(n); if (!sh) return;
      const last = sh.getLastRow(); if (last > 1) sh.deleteRows(2, last - 1);
    });
    const board = ss.getSheetByName(BOARD_TAB); if (board) boardWrite_(board, '{}');
    // Players: everyone active, records zeroed, ranked by sign-up time (no Ace).
    const pt = players_();
    const keep = pt.rows.filter(function (p) { return p.Status !== 'Removed'; })
      .sort(function (a, b) { return new Date(a.Joined) - new Date(b.Joined); });
    keep.forEach(function (p, i) {
      p.Status = 'Active'; p.Rank = i + 1;
      p.Wins = 0; p.Losses = 0; p.CareerPts = 0; p.Defenses = 0; p.Reigns = 0; p.BestReignPts = 0;
      writeRow_(pt, p);
    });
    // Config state the script manages
    Object.keys(DEFAULTS).forEach(function (k) { if (/^STATE_/.test(k)) setCfg_(k, ''); });
    // Saved script state (queues, odds, climb tracking…). Triggers and settings are left alone.
    const props = PropertiesService.getScriptProperties();
    ['NUDGED', 'NUDGE_SLOT', 'POST_QUEUE', 'LOG_QUEUE', 'FUTURES', 'FUT_DAY', 'FUT_POSTED', 'POT_LINES', 'ODDS_AT', 'ODDS_SIG', 'ODDS_DAY', 'BOOK_SIG', 'BOOK_TIX', 'BOOK_SLIPS', 'BOOK_SLIPS_P', 'BOOK_WAG', 'STARS_DAY']
      .forEach(function (k) { props.deleteProperty(k); });
    Object.keys(props.getProperties()).forEach(function (k) { if (/^CLIMB_S/.test(k)) props.deleteProperty(k); });
    trackClimb_(players_().rows);
    log_('commish', 'Launch reset', keep.length + ' clubs kept, ranked by sign-up');
    try { snapshotBoard_(); } catch (e) { }
    ui.alert('🧹 Done. ' + keep.length + ' clubs kept, ranked #1-#' + keep.length + ' by sign-up order, all at 0-0.\n\n' +
      'Next: crown the Ace from the ⛰️ menu, check SEASON_START, COOLDOWN_HOURS and BOOK_WINDOW_MIN in Config, then run "Update the odds now".');
  } finally { lock.releaseLock(); }
}


// ───────────────────────────── 🏁 Fresh start (after a tournament) ─────────────────────────────
// Both ladders and every wallet start over: all charges, results, reigns, payouts, bets, lines, wagers, items,
// streaks, votes and the Log are erased; every club goes back to 0-0, ranked by sign-up order (first in = #1).
// Then the tournament champion's owner is crowned the Ace: their club on the Hill (the champion club itself if
// it's there, else that owner's first-signed-up Hill club); if they're only on the Farm Hill, they're the Farm Dog.
// 🎉 One-off: the Opening Day post for the Hill feed (run from the editor after 🏁 Fresh start). Names in bold, no pings.
function postOpeningDay() {
  const C = cfg_(), pt = players_(), A = ace_(pt), lad = ladder_(pt);
  const line = (p) => '**@' + esc_(p.Discord) + '** · **' + esc_(p.Club) + '** · ' + norm_(p.ClubID);
  let farm = [];
  try { if (farmReady_()) farm = withLad_('farm', function () { const fp = players_(); const fa = ace_(fp); return (fa ? [fa] : []).concat(ladder_(fp)); }); } catch (e) { }
  const board = norm_(C.BOARD_LINK) || 'https://slipnsliders.github.io/smallball-tools/hill/', form = norm_(C.FORM_LINK);
  const msg = '# 🎉 OPENING DAY · Hold the Hill Season ' + norm_(C.SEASON) + ' is LIVE!\n' +
    'Fresh season, clean slate: every record is **0-0**, every wallet holds **' + (Number(C.BOOK_BANKROLL) || 10000).toLocaleString() + ' Club Bucks**, and the hill is up for grabs.\n\n' +
    '**♠ On the mound**\n> ' + (A ? line(A) : 'Nobody yet: the hill is open!') + '\n\n' +
    '**⛰️ The Climb**\n' + lad.map(function (p) { return '> #' + p.Rank + ' ' + line(p); }).join('\n') + '\n\n' +
    (farm.length ? '**🌱 The Farm**\n' + farm.map(function (p) { return '> ' + (Number(p.Rank) === 0 ? '♠ ' : '#' + p.Rank + ' ') + line(p); }).join('\n') + '\n\n' : '') +
    '## ⚾ Come charge the mound!\n' +
    '> Charge up to **' + (Number(C.CHALLENGE_REACH) || 3) + ' spots** above you. Win and you take their spot; beat the Ace and the hill is yours.\n' +
    '> Every Hill game pays Club Bucks, and a 🔥 daily streak pays more. Bet the 🎰 Sportsbook and 🤝 wager head-to-head (up to ' + pctOf_(C.BET_MAX_PCT, 4.2) + '% of your Club Bucks).\n' +
    (form ? '📝 [Charge on the Master Form](<' + form + '>)\n' : '') +
    '📊 [Live HtH Leaderboard](<' + board + '>): the Opening Day party runs all day 🎆';
  post_(msg);
}

function adminFreshStart() {
  const ui = SpreadsheetApp.getUi();
  const ans = ui.prompt('🏁 Fresh start',
    'This erases EVERYTHING on both ladders (⛰️ Hold the Hill and 🌱 Farm Hill): charges, results, reigns, payouts, bets, lines, wagers, items, streaks, votes, every Club Bucks wallet and the Log. Every club goes back to 0-0, ranked by sign-up order.\n' +
    'Kept: who signed up (Players tabs), Stars and Config.\n\nType RESET and the tournament champion\'s club ID (example: RESET 189501). Their owner starts as the Ace if they\'re on the Hill. Just RESET = no Ace.', ui.ButtonSet.OK_CANCEL);
  const txt = norm_(ans.getResponseText());
  if (ans.getSelectedButton() !== ui.Button.OK || !/^RESET\b/.test(txt)) { ui.alert('Nothing was changed.'); return; }
  const champId = (txt.match(/\d{2,}/) || [''])[0];
  // Who owns the champion club (SmallBall owner name), for matching their Hill club.
  let champOwner = '';
  if (champId) { const sp = PropertiesService.getScriptProperties(), ck = sp.getProperty('SB_COOKIE');
    try { const r = UrlFetchApp.fetch('https://play.smallball.com/teams/' + champId + '/profile', { muteHttpExceptions: true, headers: Object.assign({ Accept: 'application/json' }, ck ? { Cookie: ck } : {}) });
      if (r.getResponseCode() === 200) champOwner = lc_(JSON.parse(r.getContentText()).owner_nick); } catch (e) { } }
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  let kept = {}, ace = null;
  try {
    const ss = SpreadsheetApp.getActive();
    const wipe = (n) => { const sh = ss.getSheetByName(n); if (!sh) return; const last = sh.getLastRow(); if (last > 1) sh.deleteRows(2, last - 1); };
    [SHEETS.LINES, SHEETS.BETS, SHEETS.LOG, SHEETS.WAGERS, SHEETS.LEDGER, SHEETS.ITEMS, SHEETS.VOTES, SHEETS.STREAKS].forEach(wipe);
    const board = ss.getSheetByName(BOARD_TAB); if (board) boardWrite_(board, '{}');
    LADS_.forEach(function (l) {
      if (l === 'farm' && !farmReady_()) return;
      withLad_(l, function () {
        [SHEETS.CHALLENGES, SHEETS.MATCHES, SHEETS.REIGNS, SHEETS.PAYOUTS].forEach(function (n) { wipe(ladTab_(n)); });
        const pt = players_();
        // A club that moved ladders stays where it went: 'Moved to Farm' rows sit out the Hill, 'Called up' rows sit out the Farm.
        const bottom = norm_(cfg_().BOTTOM_CLUBS).split(/[\s,]+/).filter(String), low = function (p) { return bottom.indexOf(norm_(p.ClubID)) >= 0 ? 1 : 0; };
        const keep = pt.rows.filter(function (p) { return p.Status !== 'Removed' && p.Status !== 'Moved to Farm' && p.Status !== 'Called up'; })
          .sort(function (a, b) { return (low(a) - low(b)) || (new Date(a.Joined) - new Date(b.Joined)); });   // BOTTOM_CLUBS last, then sign-up order
        keep.forEach(function (p, i) { p.Status = 'Active'; p.Rank = i + 1; p.Wins = 0; p.Losses = 0; p.CareerPts = 0; p.Defenses = 0; p.Reigns = 0; p.BestReignPts = 0; writeRow_(pt, p); });
        Object.keys(DEFAULTS).forEach(function (k) { if (/^STATE_/.test(k)) setCfg_(k, ''); });
        kept[l || 'hill'] = keep.length;
        if (!ace && (champId || champOwner)) {
          const mine = keep.filter(function (p) { return norm_(p.ClubID) === champId || (champOwner && lc_(p.OwnerID) === champOwner); });
          const pick = mine.find(function (p) { return norm_(p.ClubID) === champId; }) || mine[0];
          if (pick) ace = { lad: l, email: pick.Email, name: pick.Discord, club: pick.Club };
        }
      });
    });
    const props = PropertiesService.getScriptProperties();
    ['NUDGED', 'NUDGE_SLOT', 'POST_QUEUE', 'LOG_QUEUE', 'FUTURES', 'FUT_DAY', 'FUT_POSTED', 'POT_LINES', 'ODDS_AT', 'ODDS_SIG', 'ODDS_DAY', 'BOOK_SIG', 'BOOK_TIX', 'BOOK_SLIPS', 'BOOK_SLIPS_P', 'BOOK_WAG', 'STARS_DAY', 'HILL_REST', 'FARM_REST', 'BIG_WAGER_OK']
      .forEach(function (k) { props.deleteProperty(k); });
    Object.keys(props.getProperties()).forEach(function (k) { if (/^CLIMB_[SF]/.test(k)) props.deleteProperty(k); });
    LADS_.forEach(function (l) { if (l === 'farm' && !farmReady_()) return; withLad_(l, function () { trackClimb_(players_().rows); }); });
    props.setProperty('OPENING_DAY', new Date().toISOString());   // 🎉 the board's Opening Day page runs for 24 hours from here
    log_('commish', 'Fresh start', JSON.stringify(kept) + (champId ? ' · champion club ' + champId : ''));
  } finally { lock.releaseLock(); }
  let crowned = '';
  if (ace) { try { withLad_(ace.lad, function () { crownAce_(ace.email, 'commish'); }); crowned = '\n\n👑 ' + ace.name + ' (' + ace.club + ') starts as the ' + (ace.lad === 'farm' ? '🐕 Farm Dog' : 'Ace') + '.'; } catch (e) { crowned = '\n\nCouldn\'t crown the Ace: ' + (e.message || e); } }
  else if (champId) crowned = '\n\nThe champion club ' + champId + (champOwner ? ' (owner ' + champOwner + ')' : '') + ' isn\'t on either ladder, so nobody is the Ace yet: crown one from the menu.';
  try { snapshotBoard_(); } catch (e) { }
  ui.alert('🏁 Fresh start done. ⛰️ ' + (kept.hill || 0) + ' clubs' + (kept.farm != null ? ', 🌱 ' + kept.farm + ' Farm clubs' : '') + ', ranked by sign-up order, all at 0-0, every wallet at zero.' + crowned +
    '\n\nNext: check SEASON_START, then run "Update the odds now".');
}

// ───────────────────────────── 🤝 Head-to-head wagers (Brawl Bucks, player vs player) ─────────────────────────────
// One player offers a wager on the form (stake up to WAGER_MAX a side; straight up, odds or a run line); the other
// accepts on the form. The next allowed game between their two clubs within WAGER_PLAY_HOURS settles it, once it
// has aired. No house cut: the loser's stake goes to the winner. Ties on straight-up and odds wagers, and no game
// in time, refund both sides. Offers hold the maker's stake; accepted wagers hold both (see bankrolls_).
const WAGER_TERMS = {
  even: 'Straight up: we both risk the same',
  giveOdds: 'Odds: I give odds (I risk more than they do)',
  getOdds: 'Odds: I get odds (they risk more than I do)',
  giveRuns: 'Run line: I give runs (I must win by this many or more)',
  getRuns: 'Run line: I get runs (I win unless I lose by this many or more)',
};
const WAGER_REPLIES = ['✅ Accept', '❌ Decline', '🗑️ Cancel my own offer'];
const WAGER_WARN = '⚠️ Fair play: throwing games, fake wagers to slide Club Bucks to a friend, or any other funny business gets your Club Bucks taken and split among the rest of the league. Extreme cases get expelled from the Hill.';
const WAGER_LIVE = ['Offered', 'Accepted', 'Airing'];
function wagerOn_(C) { return bookOn_(C) && lc_(C.WAGER_ON) !== 'false'; }
function pctOf_(v, d) { const n = Number(v); return n > 0 ? n : d; }
// The most someone can stake right now: a % of their free Brawl Bucks (never under 5, never over what they have).
function stakeCap_(C, email, pct) { const have = bankOf_(bankrolls_(C), email); return Math.max(0, Math.min(have, Math.max(50, Math.floor(have * pct / 100)))); }
const flat_ = (C) => pctOf_(C.BET_MAX_FLAT, 250);
function betCap_(C, email) { return Math.min(flat_(C), stakeCap_(C, email, pctOf_(C.BET_MAX_PCT, 4.2))); }
// Big wagers: the commish gives a player a one-time OK (24 hours) to go up to WAGER_BIG_PCT on their next wager.
function bigOk_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('BIG_WAGER_OK') || '{}'); } catch (e) { return {}; } }
function hasBigOk_(email) { const o = bigOk_(), t = o[lc_(email)]; return !!t && t > now_().getTime(); }
function useBigOk_(email) { const o = bigOk_(); delete o[lc_(email)]; PropertiesService.getScriptProperties().setProperty('BIG_WAGER_OK', JSON.stringify(o)); }
function wagerNormalCap_(C, email) { return Math.min(flat_(C), stakeCap_(C, email, pctOf_(C.WAGER_MAX_PCT, 4.2))); }
function wagerCap_(C, email) { const n = wagerNormalCap_(C, email); return hasBigOk_(email) ? Math.max(n, stakeCap_(C, email, pctOf_(C.WAGER_BIG_PCT, 10))) : n; }   // a big-wager OK never lowers the limit
function wagerMax_(C) { return pctOf_(C.WAGER_MAX_PCT, 4.2) + '% of your Club Bucks'; }
function adminBigWager() {
  withUi_(function (ui) {
    const C = cfg_(), r = ui.prompt('🤝 Allow a big wager', 'Club ID or Discord name of the player. Their next head-to-head wager (offer or accept) in the next 24 hours can go up to ' + pctOf_(C.WAGER_BIG_PCT, 10) + '% of their Club Bucks instead of ' + pctOf_(C.WAGER_MAX_PCT, 4.2) + '%.', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return '';
    const v = lc_(r.getResponseText()), pt = players_();
    const p = pt.rows.find(function (x) { return x.Status === 'Active' && (norm_(x.ClubID) === v || lc_(x.Discord) === v); });
    if (!p) return 'No active Hill player with that club ID or Discord name.';
    const o = bigOk_(); o[lc_(p.Email)] = now_().getTime() + 24 * 3600e3; PropertiesService.getScriptProperties().setProperty('BIG_WAGER_OK', JSON.stringify(o));
    log_('commish', 'Big wager OK', p.Discord);
    try { postBook_('🤝 The commish OKs a **big wager** for ' + who_(p) + ': up to ' + pctOf_(C.WAGER_BIG_PCT, 10) + '% of their Club Bucks (' + cb_(wagerCap_(C, p.Email)) + ' right now) on their next head-to-head, for 24 hours.'); } catch (e) { }
    return p.Discord + ' can wager up to ' + cb_(wagerCap_(C, p.Email)) + ' (' + pctOf_(C.WAGER_BIG_PCT, 10) + '%) on their next head-to-head in the next 24 hours.';
  });
}
function wagerHelp_(C) {
  return 'Bet Club Bucks straight against another Hill player: up to ' + wagerMax_(C) + ' a side (more with the commish\'s OK), on your terms (straight up, odds or a run line). ' +
    'They accept on this form. The next BigLeague game between your two clubs within ' + (Number(C.WAGER_PLAY_HOURS) || 48) + ' hours of accepting settles it, once it has aired. ' +
    'No house cut: the winner takes the loser\'s stake. A tie (straight up or odds) or no game in time = everyone gets their bucks back. ' + WAGER_WARN;
}
function bankOf_(br, email) { const e = lc_(acct_(email)); return e in br.bank ? br.bank[e] : br.base; }
function wagerId_(raw) {
  const m = /(\d+)/.exec(norm_(raw));
  return m ? 'W-' + pad_(Number(m[1])) : '';
}
function parseOdds_(raw) {
  const m = /^\s*(\d+(?:\.\d+)?)\s*(?:-|:|\/|to)\s*(\d+(?:\.\d+)?)\s*$/i.exec(norm_(raw));
  if (!m) return null;
  let a = Number(m[1]), b = Number(m[2]);
  if (!(a > 0 && b > 0)) return null;
  if (a < b) { const x = a; a = b; b = x; }   // "1-2" means the same as "2-1"
  return { a: a, b: b, txt: a + '-' + b };
}
// Short terms for posts and the board, from the maker's side.
function wagerTerms_(w) {
  const n = esc_(w.MakerName), L = norm_(w.Line);
  switch (w.Terms) {
    case 'giveOdds': return n + ' gives ' + L + ' odds';
    case 'getOdds': return n + ' gets ' + L + ' odds';
    case 'giveRuns': return n + ' gives ' + L + (L === '1' ? ' run' : ' runs') + ' (must win by ' + L + '+)';
    case 'getRuns': return n + ' gets ' + L + (L === '1' ? ' run' : ' runs') + ' (wins unless losing by ' + L + '+)';
    default: return 'straight up';
  }
}
// Who wins, from the maker's runs minus the taker's. null = refund (a tie on a straight-up or odds wager).
function wagerWinner_(w, margin) {
  const n = num_(w.Line);
  if (w.Terms === 'giveRuns') return margin >= n ? 'maker' : 'taker';
  if (w.Terms === 'getRuns') return margin > -n ? 'maker' : 'taker';
  return margin > 0 ? 'maker' : margin < 0 ? 'taker' : null;
}
function wagerPair_(w, a, b) {
  return (lc_(w.Maker) === lc_(a) && lc_(w.Taker) === lc_(b)) || (lc_(w.Maker) === lc_(b) && lc_(w.Taker) === lc_(a));
}

function doWager_(sub, C) {
  if (!wagerOn_(C)) fail_('Head-to-head wagers are off right now.');
  if (!seasonOpen_(C)) fail_('Wagers open when the season starts.');
  if (seasonOver_(C)) fail_('The season is over: no new wagers.');
  const pt = ownerRows_(), me = ownerMe_(sub.email);
  if (!norm_(me.ClubID)) fail_('Your club ID is missing from the Hill. Register again with it first.');
  const oppId = norm_(sub.f[Q.W_OPP]).replace(/\D/g, '');
  if (!oppId) fail_("Enter your opponent's club ID (it's next to their name on the HtH Leaderboard).");
  const opp = pt.rows.find(function (p) { return p.Status === 'Active' && norm_(p.ClubID) === oppId; });
  if (!opp) fail_('No active Hill player has club ID ' + oppId + '. Both of you need to be on the Hill.');
  if (lc_(opp.Email) === lc_(me.Email)) fail_("You can't wager against yourself.");
  const max = wagerCap_(C, me.Email), big = hasBigOk_(me.Email);
  const stake = Math.floor(Number(norm_(sub.f[Q.W_STAKE]).replace(/[^\d]/g, '')));
  if (!(stake >= 1)) fail_('Enter a stake of at least 1 Club Buck.');
  if (stake > max) fail_('The most you can put on a wager right now is **' + cb_(max) + '** (' + (big ? pctOf_(C.WAGER_BIG_PCT, 10) + '% with the commish\'s OK' : pctOf_(C.WAGER_MAX_PCT, 4.2) + '% of your Club Bucks; up to ' + pctOf_(C.WAGER_BIG_PCT, 10) + '% with the commish\'s OK') + ').');
  const oppMax = wagerCap_(C, opp.Email);
  const label = norm_(sub.f[Q.W_TERMS]);
  const terms = Object.keys(WAGER_TERMS).find(function (k) { return WAGER_TERMS[k] === label; }) || 'even';
  let ms = stake, ts = stake, line = '';
  if (terms === 'giveOdds' || terms === 'getOdds') {
    const o = parseOdds_(sub.f[Q.W_ODDS]);
    if (!o) fail_('For an odds bet, enter the odds like 2-1 (whoever gives the odds risks 2 for every 1).');
    line = o.txt;
    if (terms === 'giveOdds') ts = Math.max(1, Math.round(stake * o.b / o.a));
    else {
      ts = Math.round(stake * o.a / o.b);
      if (ts > oppMax) fail_('At ' + o.txt + ' they would risk ' + cb_(ts) + ', over their ' + cb_(oppMax) + ' limit. Lower your stake to ' + Math.floor(oppMax * o.b / o.a) + ' or less.');
    }
  }
  if (terms === 'giveRuns' || terms === 'getRuns') {
    const n = Math.floor(Number(norm_(sub.f[Q.W_RUNS]).replace(/[^\d]/g, '')));
    if (!(n >= 1 && n <= 20)) fail_('For a run-line bet, enter the runs as a whole number from 1 to 20.');
    line = String(n);
  }
  const br = bankrolls_(C), have = bankOf_(br, me.Email);
  if (ms > have) fail_('You only have ' + have + ' Club Bucks free (stakes on open bets and wagers are held until they settle).');
  if (ts > oppMax) fail_('That would have ' + opp.Discord + ' risk ' + cb_(ts) + ', over their limit of ' + cb_(oppMax) + ' right now. Lower the stake.');
  if (big && ms > wagerNormalCap_(C, me.Email)) useBigOk_(me.Email);
  const wt = readTable_(SHEETS.WAGERS);
  const going = wt.rows.find(function (w) { return WAGER_LIVE.indexOf(w.Status) >= 0 && wagerPair_(w, me.Email, opp.Email); });
  if (going) fail_('You two already have a wager going (' + going.WagerID + '). Settle that one first.');
  const mine = wt.rows.filter(function (w) { return w.Status === 'Offered' && lc_(w.Maker) === lc_(me.Email); }).length;
  if (mine >= 3) fail_('You already have 3 offers waiting on an answer. Cancel one or wait for them to be answered.');
  const exp = hoursFrom_(now_(), Number(C.WAGER_OFFER_HOURS) || 24);
  const w = { WagerID: 'W-' + pad_(wt.rows.length + 1), Season: C.SEASON, Offered: now_(), Status: 'Offered',
    Maker: me.Email, MakerName: norm_(me.Discord), MakerClubID: norm_(me.ClubID), Taker: opp.Email, TakerName: norm_(opp.Discord), TakerClubID: norm_(opp.ClubID),
    Terms: terms, Line: line, MakerStake: ms, TakerStake: ts, Expires: exp, AcceptedAt: '', Deadline: '', GameID: '', MakerRuns: '', TakerRuns: '',
    AirsAt: '', Winner: '', Settled: '', Notes: '' };
  appendObj_(SHEETS.WAGERS, w);
  log_(sub.email, 'Wager offered', w.WagerID + ' vs ' + opp.Discord + ' · ' + terms + (line ? ' ' + line : '') + ' · ' + ms + '/' + ts);
  const form = norm_(C.FORM_LINK);
  if (bookLook_(C) && wagerCard_(w, '', '🤝 ' + tag_(opp) + ', do you take it? You\'d risk **' + cb_(ts) + '** to win **' + cb_(ms) + '**.\n👉 ' + (form ? '[Master Form](' + form + ')' : 'Master Form') + ' → *🤝 Answer a wager* · wager # `' + w.WagerID + '`\nOpen until ' + ts_(exp) + '. Your next BigLeague game against each other settles it.', tag_(opp))) return;
  postBook_('🤝 **WAGER OFFERED · `' + w.WagerID + '`**\n' + who_(me) + ' puts **' + cb_(ms) + '** on beating ' + who_(opp) + ' · ' + wagerTerms_(w) +
    (ts !== ms ? '\n> ' + esc_(opp.Discord) + ' would risk **' + cb_(ts) + '** to win **' + cb_(ms) + '**' : '') +
    '\n' + tag_(opp) + ': answer on the ' + (form ? '[Master Form](<' + form + '>)' : 'Master Form') + ' → *🤝 Answer a wager* · wager # `' + w.WagerID + '`. Open until ' + ts_(exp) + '.' +
    '\n-# Your next BigLeague game against each other settles it, once it airs. Funny business costs you your Club Bucks.');
}

function doWagerReply_(sub, C) {
  if (!wagerOn_(C)) fail_('Head-to-head wagers are off right now.');
  const pt = ownerRows_(), me = ownerMe_(sub.email);
  const id = wagerId_(sub.f[Q.W_ID]);
  if (!id) fail_('Enter the wager # from the Discord post, like W-0003.');
  const wt = readTable_(SHEETS.WAGERS);
  const w = wt.rows.find(function (x) { return x.WagerID === id; });
  if (!w) fail_('There is no wager ' + id + '.');
  const ans = norm_(sub.f[Q.W_REPLY]), maker = findBy_(pt, w.Maker), taker = findBy_(pt, w.Taker);
  const isMaker = lc_(me.Email) === lc_(w.Maker), isTaker = lc_(me.Email) === lc_(w.Taker);
  if (w.Status !== 'Offered') fail_(id + ' is already ' + String(w.Status).toLowerCase() + '.');
  if (/cancel/i.test(ans)) {
    if (!isMaker) fail_('Only ' + w.MakerName + ' can cancel ' + id + '.');
    w.Status = 'Cancelled'; w.Notes = 'Cancelled by the maker'; writeRow_(wt, w);
    log_(sub.email, 'Wager cancelled', id);
    if (!wagerCard_(w, 'off', '🗑️ ' + esc_(w.MakerName) + ' pulled it off the table.')) postBook_('🗑️ ' + esc_(w.MakerName) + ' pulled wager `' + id + '` off the table.');
    return;
  }
  if (!isTaker) fail_('Only ' + w.TakerName + ' can answer ' + id + '.' + (isMaker ? ' (To pull your own offer, pick "' + WAGER_REPLIES[2] + '".)' : ''));
  if (new Date(w.Expires) <= now_()) { w.Status = 'Expired'; writeRow_(wt, w); fail_(id + ' expired before you answered.'); }
  if (/decline/i.test(ans)) {
    w.Status = 'Declined'; writeRow_(wt, w);
    log_(sub.email, 'Wager declined', id);
    if (!wagerCard_(w, 'off', '❌ ' + esc_(w.TakerName) + ' passed.')) postBook_('❌ ' + esc_(w.TakerName) + ' passed on wager `' + id + '` from ' + esc_(w.MakerName) + '.');
    return;
  }
  if (!maker || maker.Status !== 'Active') fail_(w.MakerName + " isn't active on the Hill anymore, so " + id + ' is off.');
  const ts = num_(w.TakerStake), br = bankrolls_(C), have = bankOf_(br, me.Email);
  if (ts > have) fail_('Accepting ' + id + ' takes ' + ts + ' Club Bucks and you only have ' + have + ' free.');
  const tcap = wagerCap_(C, me.Email);
  if (ts > tcap) fail_('Accepting ' + id + ' takes ' + cb_(ts) + ', over your limit of ' + cb_(tcap) + ' right now (' + pctOf_(C.WAGER_MAX_PCT, 4.2) + '% of your Club Bucks; up to ' + pctOf_(C.WAGER_BIG_PCT, 10) + '% with the commish\'s OK).');
  if (hasBigOk_(me.Email) && ts > wagerNormalCap_(C, me.Email)) useBigOk_(me.Email);
  const dl = hoursFrom_(now_(), Number(C.WAGER_PLAY_HOURS) || 48);
  w.Status = 'Accepted'; w.AcceptedAt = now_(); w.Deadline = dl; writeRow_(wt, w);
  log_(sub.email, 'Wager accepted', id);
  if (wagerCard_(w, 'on', '✅ **It\'s on.** Their next BigLeague game before ' + ts_(dl) + ' settles it.')) {   // the ticket is stamped; one short post pings both with the links to start it
    bookSay_('✅ **It\'s on** · wager `' + id + '` · ' + (maker ? tag_(maker) : esc_(w.MakerName)) + ' vs ' + tag_(me) + '\n👉 Start it: [' + esc_(w.MakerName) + '](' + playLink_(w.MakerClubID, w.TakerClubID) + ') · [' + esc_(w.TakerName) + '](' + playLink_(w.TakerClubID, w.MakerClubID) + ')\nCheck **YOUR CLUB** before you hit **Play**. Play by ' + ts_(dl) + '.', (maker ? tag_(maker) + ' ' : '') + tag_(me));
    return;
  }
  postBook_('✅ **IT\'S ON · `' + id + '`** · ' + (maker ? who_(maker) : esc_(w.MakerName)) + ' vs ' + who_(me) + ' · ' + wagerTerms_(w) +
    ' · **' + cb_(num_(w.MakerStake)) + (num_(w.MakerStake) !== ts ? ' vs ' + cb_(ts) : ' each') + '**' +
    '\n> The next BigLeague game between club `' + norm_(w.MakerClubID) + '` and club `' + norm_(w.TakerClubID) + '` before ' + ts_(dl) + ' settles it. Either club can host. It pays out once the game has aired.' +
    '\n👉 Start it: [' + esc_(w.MakerName) + '](<' + playLink_(w.MakerClubID, w.TakerClubID) + '>) · [' + esc_(w.TakerName) + '](<' + playLink_(w.TakerClubID, w.MakerClubID) + '>) · check YOUR CLUB before you hit **Play**.');
}

// Every 5 minutes: expire old offers, find the game for accepted wagers, settle the ones that have aired.
function wagersTick_() {
  const C = cfg_();
  if (!wagerOn_(C)) return;
  let wt; try { wt = readTable_(SHEETS.WAGERS); } catch (e) { return; }
  const t = now_().getTime(), live = wt.rows.filter(function (w) { return WAGER_LIVE.indexOf(w.Status) >= 0; });
  if (!live.length) return;
  const pt = players_(), kinds = norm_(C.WAGER_KINDS || 'big').toLowerCase().split(/[\s,]+/).filter(Boolean);
  const person = function (email, name) { const p = findBy_(pt, email); return p ? tag_(p) : '**' + esc_(name) + '**'; };
  const used = {}; wt.rows.forEach(function (w) { if (norm_(w.GameID)) used[norm_(w.GameID)] = w.WagerID; });
  live.forEach(function (w) {
    if (w.Status === 'Offered') {
      if (new Date(w.Expires).getTime() <= t) {
        w.Status = 'Expired'; writeRow_(wt, w);
        if (!wagerCard_(w, 'off', '⌛ Expired. Nobody took it.')) postBook_('⌛ Wager `' + w.WagerID + '` (' + esc_(w.MakerName) + ' vs ' + esc_(w.TakerName) + ') expired. Nobody took it.');
      }
      return;
    }
    if (w.Status === 'Accepted') {
      let rows = null;
      try { rows = clubGames_(norm_(w.MakerClubID)); } catch (e) { rows = null; }
      if (rows) {
        const mc = norm_(w.MakerClubID), tc = norm_(w.TakerClubID);
        const from = new Date(w.AcceptedAt).getTime(), to = new Date(w.Deadline).getTime();   // only a game finished after both sides were in counts
        const hits = rows.filter(function (g) {
          const ft = Date.parse(g.finished_at), a = String(g.away_team_id), h = String(g.home_team_id);
          return ((a === mc && h === tc) || (a === tc && h === mc)) && kinds.indexOf(g.kind) >= 0 && ft >= from && ft <= to &&
            !(used[String(g.game_id)] && used[String(g.game_id)] !== w.WagerID);   // v3.80: found even while its runs are hidden
        }).sort(function (x, y) { return Date.parse(x.finished_at) - Date.parse(y.finished_at); });
        if (hits.length) {
          const g = hits[0], makerAway = String(g.away_team_id) === mc;
          w.GameID = String(g.game_id); used[w.GameID] = w.WagerID;
          const hid = g.away_runs == null || g.home_runs == null;
          w.MakerRuns = hid ? '' : makerAway ? g.away_runs : g.home_runs; w.TakerRuns = hid ? '' : makerAway ? g.home_runs : g.away_runs;
          w.AirsAt = new Date(Date.parse(g.finished_at) + num_(C.POST_DELAY_MINUTES) * 60000);
          w.Status = 'Airing'; writeRow_(wt, w);
          log_('system', 'Wager game found', w.WagerID + ' game ' + g.game_id);
          if (!wagerCard_(w, 'on', '📡 Game found: 📺 [watch it](' + watchUrl_(g.game_id) + '). It pays out ' + ts_(w.AirsAt) + ', once it has aired.')) postBook_('📡 Wager `' + w.WagerID + '`: game ' + gameLink_(g.game_id) + ' found · 📺 [watch it live](<' + watchUrl_(g.game_id) + '>). It pays out ' + ts_(w.AirsAt) + ', once it has aired. (No score here: no spoilers.)');
          return;
        }
      }
      if (new Date(w.Deadline).getTime() <= t) {
        w.Status = 'Refunded'; w.Notes = 'No game in time'; writeRow_(wt, w);
        wagerCard_(w, 'back', '↩️ No game in time.');
        postBook_('↩️ Wager `' + w.WagerID + '` refunded: no BigLeague game between ' + esc_(w.MakerName) + ' and ' + esc_(w.TakerName) + ' in time. Everybody gets their bucks back.');
      }
      return;
    }
    if (w.Status === 'Airing' && String(w.MakerRuns) === '' && norm_(w.GameID)) {   // v3.80: aired yet? SmallBall shows the runs once it has
      let g = null; try { g = clubGames_(norm_(w.MakerClubID)).find(function (x) { return String(x.game_id) === norm_(w.GameID); }); } catch (e) { }
      if (!g || g.away_runs == null || g.home_runs == null) return;
      const makerAway = String(g.away_team_id) === norm_(w.MakerClubID);
      w.MakerRuns = makerAway ? g.away_runs : g.home_runs; w.TakerRuns = makerAway ? g.home_runs : g.away_runs;
      w.AirsAt = now_(); writeRow_(wt, w);
    }
    if (w.Status === 'Airing' && new Date(w.AirsAt).getTime() <= t) {
      const mr = num_(w.MakerRuns), tr = num_(w.TakerRuns), side = wagerWinner_(w, mr - tr);
      const score = esc_(w.MakerName) + ' ' + mr + ', ' + esc_(w.TakerName) + ' ' + tr;
      w.Settled = now_();
      if (!side) {
        w.Status = 'Refunded'; w.Notes = 'Tie'; writeRow_(wt, w);
        wagerCard_(w, 'back', '🤝 A push: ' + score + '.');
        postBook_('🤝 Wager `' + w.WagerID + '` is a push: ' + score + '. Bucks back to both.');
        return;
      }
      const mWin = side === 'maker', amt = mWin ? num_(w.TakerStake) : num_(w.MakerStake);
      w.Status = 'Settled'; w.Winner = mWin ? w.Maker : w.Taker; writeRow_(wt, w);
      log_('system', 'Wager settled', w.WagerID + ' → ' + (mWin ? w.MakerName : w.TakerName) + ' +' + amt);
      wagerCard_(w, 'paid', '💸 ' + (mWin ? esc_(w.MakerName) : esc_(w.TakerName)) + ' wins it: ' + score + '.', '', (mWin ? w.MakerName : w.TakerName) + ' WINS');
      if (bookLook_(C) && receiptOut_({ title: 'WAGER PAID', right: w.WagerID, sub: norm_(w.MakerName) + ' ' + mr + ', ' + norm_(w.TakerName) + ' ' + tr, rows: [[norm_(mWin ? w.MakerName : w.TakerName), 'beats ' + norm_(mWin ? w.TakerName : w.MakerName), '+' + cb_(amt)]] }, [w.Maker, w.Taker].map(function (e, i) { return person(e, ''); }).filter(function (x) { return /<@/.test(x); }).join(' '))) return;
      postBook_('💸 **WAGER `' + w.WagerID + '` PAYS OUT** · ' + (mWin ? person(w.Maker, w.MakerName) : person(w.Taker, w.TakerName)) + ' takes **' + cb_(amt) + '** from ' +
        (mWin ? person(w.Taker, w.TakerName) : person(w.Maker, w.MakerName)) + '.\n> Final: ' + score + ' · ' + wagerTerms_(w));
    }
  });
}

// For the HtH Leaderboard (names only, no emails).
function wagerBoard_(C) {
  let rows = []; try { rows = readTable_(SHEETS.WAGERS).rows.filter(function (w) { return String(w.Season) === String(C.SEASON); }); } catch (e) { rows = []; }
  const iso = function (d) { return d ? new Date(d).toISOString() : ''; };
  const pub = function (w) {
    const mw = lc_(w.Winner) === lc_(w.Maker);
    return { id: w.WagerID, m: norm_(w.MakerName), t: norm_(w.TakerName), terms: wagerTerms_(w).replace(/\\/g, ''), ms: num_(w.MakerStake), ts: num_(w.TakerStake),
      st: w.Status, exp: iso(w.Expires), dl: iso(w.Deadline), airs: iso(w.AirsAt),
      win: w.Status === 'Settled' ? (mw ? norm_(w.MakerName) : norm_(w.TakerName)) : '', amt: w.Status === 'Settled' ? (mw ? num_(w.TakerStake) : num_(w.MakerStake)) : 0 };
  };
  const done = rows.filter(function (w) { return w.Status === 'Settled' || (w.Status === 'Refunded' && norm_(w.AcceptedAt)); });
  return { max: wagerMax_(C), pct: pctOf_(C.WAGER_MAX_PCT, 4.2), big: pctOf_(C.WAGER_BIG_PCT, 10), flat: flat_(C), open: rows.filter(function (w) { return w.Status === 'Offered'; }).map(pub),
    live: rows.filter(function (w) { return w.Status === 'Accepted' || w.Status === 'Airing'; }).map(pub), done: [] };   // no settled history on the public board
}

function ensureWagerForm_(form) {
  const C = cfg_();
  const pages = form.getItems(FormApp.ItemType.PAGE_BREAK);
  let pW = pages.find(function (p) { return p.getTitle() === ACTIONS.WAGER; });
  if (!pW) {
    pW = form.addPageBreakItem().setTitle(ACTIONS.WAGER).setHelpText(wagerHelp_(C));
    pW.setGoToPage(FormApp.PageNavigationType.SUBMIT);
    form.addTextItem().setTitle(Q.W_OPP).setHelpText("Their club ID number. It's next to their name on the HtH Leaderboard.").setRequired(true)
      .setValidation(FormApp.createTextValidation().requireWholeNumber().setHelpText('The club ID number').build());
    form.addTextItem().setTitle(Q.W_STAKE).setHelpText('What you put up, ' + 1 + ' to ' + wagerMax_(C) + ' Club Bucks.').setRequired(true)
      .setValidation(FormApp.createTextValidation().requireNumberBetween(1, wagerMax_(C)).setHelpText('A whole number from 1 to ' + wagerMax_(C)).build());
    form.addMultipleChoiceItem().setTitle(Q.W_TERMS).setChoiceValues(Object.keys(WAGER_TERMS).map(function (k) { return WAGER_TERMS[k]; })).setRequired(true);
    form.addTextItem().setTitle(Q.W_ODDS).setHelpText('Like 2-1: whoever gives the odds risks 2 for every 1. Leave blank otherwise.');
    form.addTextItem().setTitle(Q.W_RUNS).setHelpText('A whole number of runs, like 2. Leave blank otherwise.');
  }
  pW = pW.asPageBreakItem ? pW.asPageBreakItem() : pW;
  try { pW.setHelpText(wagerHelp_(C)); } catch (e) { }
  let pR = form.getItems(FormApp.ItemType.PAGE_BREAK).find(function (p) { return p.getTitle() === ACTIONS.WAGER_REPLY; });
  if (!pR) {
    pR = form.addPageBreakItem().setTitle(ACTIONS.WAGER_REPLY)
      .setHelpText('Got called out? Take it or leave it. Made an offer nobody has answered yet? You can pull it here. ' + WAGER_WARN);
    pR.setGoToPage(FormApp.PageNavigationType.SUBMIT);
    form.addTextItem().setTitle(Q.W_ID).setRequired(true);
    form.addMultipleChoiceItem().setTitle(Q.W_REPLY).setChoiceValues(WAGER_REPLIES).setRequired(true);
  }
  pR = pR.asPageBreakItem ? pR.asPageBreakItem() : pR;
  const action = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).find(function (i) { return i.getTitle() === Q.ACTION; });
  if (!action) return;
  const mc = action.asMultipleChoiceItem(), old = mc.getChoices();
  if (old.some(function (ch) { return /wager/i.test(ch.getValue()); })) return;
  const choices = old.map(function (ch) {
    const pg = ch.getGotoPage(); if (pg) return mc.createChoice(ch.getValue(), pg);
    const nav = ch.getPageNavigationType(); return mc.createChoice(ch.getValue(), nav || FormApp.PageNavigationType.CONTINUE);
  });
  choices.push(mc.createChoice(ACTIONS.WAGER, pW));
  choices.push(mc.createChoice(ACTIONS.WAGER_REPLY, pR));
  mc.setChoices(choices);
}

// The order and look of the first question on the form. Tidy-up renames the old choices and their sections to
// these labels, keeps every choice pointing at its own section, and puts 🥊 Charge the Hill first.
const ACTION_ORDER = ['CHALLENGE', 'REACH', 'REPORT', 'REVENGE', 'BET', 'WAGER', 'WAGER_REPLY', 'SHOP', 'VOTE', 'REGISTER', 'DISCORD_ID'];
const CHARGE_HELP = '🥊 Pick who you are charging. You can charge anyone up to 3 spots above you: 1 spot up, just win. 2 spots up, win by 3+. 3 spots up, win by 4+. ' +
  'Only #1 can charge ♠ THE ACE at first; if nobody does, #2 joins after 8 hours, then one more spot each day, down to #5, day and night. Any win takes the mound. 🔔 When the Bell rings (a few random hours a week), anyone can charge the Ace: win by 3+ for the title, less makes you #1 contender.\n\n' +
  'After you submit: start the game in SmallBall as the VISITOR at their park, BigLeague. No report needed: the Hill finds the game on its own and posts the result once it has aired. One open charge at a time.';
const CHARGE_ITEMS_HELP = '\n\n🛒 Items (optional, Club Bucks): 🧽 Margin Eraser = any win will do. 🪜 Ladder Jump = charge one spot past your reach (win by 5+); 🪜 Ladder Jump+ = the same, and any win will do. If the player you charge wears 🥊 Brass Knuckles, you need 1 more run (2+ against the Ace), unless you swing the Eraser.';
function ensureTidyForm_(form) {
  const items = form.getItems();
  const action = items.find(function (i) { return i.getTitle() === Q.ACTION && i.getType() === FormApp.ItemType.MULTIPLE_CHOICE; });
  if (!action) return 'No "' + Q.ACTION + '" question on the form.';
  // Rename each section to its action's label (so the section header matches the choice).
  form.getItems(FormApp.ItemType.PAGE_BREAK).forEach(function (it) {
    const pb = it.asPageBreakItem(), canon = actionOf_(pb.getTitle());
    if (Object.keys(ACTIONS).some(function (k) { return ACTIONS[k] === canon; }) && pb.getTitle() !== canon) pb.setTitle(canon);
    if (canon === ACTIONS.CHALLENGE) pb.setHelpText(CHARGE_HELP + (itemsOn_(cfg_()) ? CHARGE_ITEMS_HELP : ''));
  });
  const mc = action.asMultipleChoiceItem(), old = mc.getChoices(), byCanon = {}, extra = [];
  old.forEach(function (ch) {
    const canon = actionOf_(ch.getValue());
    const pg = ch.getGotoPage(), nav = ch.getPageNavigationType();
    const make = function (label) { return pg ? mc.createChoice(label, pg) : mc.createChoice(label, nav || FormApp.PageNavigationType.CONTINUE); };
    if (Object.keys(ACTIONS).some(function (k) { return ACTIONS[k] === canon; }) && !byCanon[canon]) byCanon[canon] = make(canon);
    else extra.push(make(ch.getValue()));
  });
  const ordered = ACTION_ORDER.map(function (k) { return byCanon[ACTIONS[k]]; }).filter(Boolean);
  mc.setChoices(ordered.concat(extra));
  mc.setHelpText('🥊 Want to climb? Pick CHARGE THE HILL. New here? Register your club first (bottom of the list).');
  return 'Form tidied: ' + ordered.length + ' options, 🥊 Charge the Hill first.';
}
function adminTidyForm() { withUi_(function () { return ensureTidyForm_(FormApp.openById(cfg_().FORM_ID)); }); }
function adminAddWagers() {
  withUi_(function () {
    ensureSheets_(SpreadsheetApp.getActive());
    const form = FormApp.openById(cfg_().FORM_ID);
    ensureWagerForm_(form);
    ensureTidyForm_(form);
    return 'Head-to-head wagers are on the form: "' + ACTIONS.WAGER + '" and "' + ACTIONS.WAGER_REPLY + '". New Wagers and Ledger tabs hold the records.';
  });
}

// Commish ruling: take Brawl Bucks from a player (a number, or ALL) and split them evenly across every other active
// player; void their open wagers; optionally expel them. Recorded in the Ledger tab.
function finePlayer_(email, amountRaw, reason, expel, actor) {
  const C = cfg_(), pt = players_(), p = findBy_(pt, email);
  if (!p) fail_('Player not found.');
  try {
    const wt = readTable_(SHEETS.WAGERS);
    wt.rows.filter(function (w) { return WAGER_LIVE.indexOf(w.Status) >= 0 && (lc_(w.Maker) === lc_(email) || lc_(w.Taker) === lc_(email)); })
      .forEach(function (w) { w.Status = 'Cancelled'; w.Notes = 'Voided by commish ruling'; writeRow_(wt, w); });
  } catch (e) { }
  const have = bankOf_(bankrolls_(C), email);
  const amt = /^all$/i.test(norm_(amountRaw)) ? have : Math.min(have, Math.floor(Number(norm_(amountRaw).replace(/[^\d]/g, ''))));
  if (!(amt > 0)) fail_(p.Discord + ' has no Club Bucks to take (balance ' + have + ').');
  const others = pt.rows.filter(function (x) { return x.Status === 'Active' && lc_(x.Email) !== lc_(email); })
    .sort(function (x, y) { return (hasRank_(x) ? Number(x.Rank) : 999) - (hasRank_(y) ? Number(y.Rank) : 999); });
  const share = others.length ? Math.floor(amt / others.length) : 0, rem = others.length ? amt - share * others.length : 0;
  const why = 'Commish ruling: unfair wagering' + (norm_(reason) ? ' (' + norm_(reason) + ')' : '');
  appendObj_(SHEETS.LEDGER, { Date: now_(), Season: C.SEASON, Email: acct_(p.Email), Player: norm_(p.Discord), Amount: -amt, Reason: why });
  others.forEach(function (x, i) {
    const give = share + (i < rem ? 1 : 0);
    if (give > 0) appendObj_(SHEETS.LEDGER, { Date: now_(), Season: C.SEASON, Email: x.Email, Player: norm_(x.Discord), Amount: give, Reason: 'Share of ' + norm_(p.Discord) + "'s fine" });
  });
  if (expel) {
    suspendPlayer_(p.Email, actor);
    const pt2 = players_(), p2 = findBy_(pt2, p.Email); p2.Status = 'Expelled'; writeRow_(pt2, p2);
  }
  log_(actor || 'commish', 'Fine', p.Discord + ' -' + cb_(amt) + ' split ' + others.length + ' ways' + (expel ? ' · expelled' : '') + (reason ? ' · ' + reason : ''));
  const msg = '⚖️ **COMMISH RULING** · ' + tag_(p) + ' loses **' + cb_(amt) + '** for unfair wagering' + (norm_(reason) ? ': ' + esc_(reason) : '') + '.' +
    (others.length ? '\n> Split across the league: **+' + cb_(share) + (rem ? '–' + (share + 1) : '') + '** each to ' + others.length + ' players.' : '') +
    (expel ? '\n🚫 **' + esc_(p.Discord) + ' is expelled from the Hill.**' : '') + '\n-# ' + WAGER_WARN;
  post_(msg); postBook_(msg);
  try { snapshotBoard_(); } catch (e) { }
  return p.Discord + ' fined ' + cb_(amt) + ' (split ' + others.length + ' ways)' + (expel ? ' and expelled.' : '.');
}
function adminFineSelected() {
  const ui = SpreadsheetApp.getUi();
  let p;
  try {
    const row = selectedRow_(SHEETS.PLAYERS);
    p = players_().rows.find(function (r) { return r._row === row; });
    if (!p) fail_('No player on that row.');
  } catch (err) { ui.alert(err instanceof HillError ? err.message : 'Error: ' + err); return; }
  const a = ui.prompt('Fine ' + p.Discord + ' for unfair wagering', 'How many Club Bucks to take? A number, or ALL. They are split evenly across every other active player.', ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK || !norm_(a.getResponseText())) return;
  const r = ui.prompt('Reason (shown in Discord)', 'Short and factual, like "threw a game to pay a friend".', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const ex = ui.alert('Expel ' + p.Discord + ' from the Hill too?', 'Only for extreme cases. They come off the ladder and can\'t play.', ui.ButtonSet.YES_NO);
  withUi_(function () { return finePlayer_(p.Email, a.getResponseText(), r.getResponseText(), ex === ui.Button.YES, Session.getActiveUser().getEmail()); });
}

// ───────────────────────────── 🎰 Sportsbook channel announcements ─────────────────────────────
// ───────────── 🎰 v4.54 The Sportsbook's own look (Slip, Dec 22) ─────────────
// "The Sportsbook channel could benefit greatly of some cleanup … not just the same as these." One board a day that updates itself
// (it replaced the hourly odds list, new-line and futures posts), a paper ticket for longshots, big money, bets on yourself and
// player wagers, one shared post a day for every other bet, and a receipt when somebody gets paid. The bot draws the pictures
// (POST /art) and sends or changes the posts (/send with buttons, /hook as "Hill Sportsbook"). Anything that fails falls back:
// a ticket becomes a line in the shared post, a receipt or wager becomes the old text post. BOOK_LOOK = FALSE brings back all text.
// Saved: BOOK_BOARD (today's board), BOOK_TIX (tickets not decided yet), BOOK_SLIPS / BOOK_SLIPS_P (today's and the day before's
// shared post), BOOK_WAG (open wagers). No spoilers: a bet on a game is only marked after its payout post is due (bookAir_).
let LAST_BET_ = null;
function bookLook_(C) { return !isFarm_() && !/^false$/i.test(norm_(C && C.BOOK_LOOK)) && !!webhookFor_(C || {}, 'book') && !!PropertiesService.getScriptProperties().getProperty('BOT_SECRET'); }
function bookGet_(k, d) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty(k) || 'null') || d; } catch (e) { return d; } }
function bookPut_(k, v, listOf) {   // a saved value holds 9 KB: the oldest entries drop off first
  let s = JSON.stringify(v); const L = listOf ? listOf(v) : null;
  while (L && L.length > 1 && Utilities.newBlob(s).getBytes().length > 8500) { L.shift(); s = JSON.stringify(v); }
  PropertiesService.getScriptProperties().setProperty(k, s);
}
function bigBet_(C) { return Math.min(5000, Math.max(1000, 0.8 * (flat_(C) || 5000))); }   // big money = 80% of the most anyone can bet, or 5,000
function workerCall_(path, body) {
  const pr = PropertiesService.getScriptProperties(), secret = norm_(pr.getProperty('BOT_SECRET')); if (!secret) return { code: 0, o: {} };
  const worker = norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
  try { const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + path, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify(Object.assign({ secret: secret }, body)) });
    let o = {}; try { o = JSON.parse(r.getContentText()) || {}; } catch (e) { } return { code: r.getResponseCode(), o: o }; } catch (e) { return { code: 0, o: {}, err: String(e) }; }
}
function bookArt_(kind, v) {   // kind: odds | ticket | receipt → the picture's address, or ''
  const cache = CacheService.getScriptCache(); if (cache.get('BOOK_ART_DOWN')) return '';
  const b = {}; b[kind] = v; const r = workerCall_('/art', b);
  if (r.code === 200 && r.o.ok && /^https:/.test(r.o.url || '')) return r.o.url;
  cache.put('BOOK_ART_DOWN', '1', 300); log_('system', '🎰 Sportsbook picture not drawn', kind + ' ' + r.code + ' ' + String(r.o.error || r.err || '').slice(0, 160)); return '';
}
// Sends a post, or changes the one in `rec` ({ m: message, v: 'bot' or 'hook', c: channel }). Returns the record, 'gone' when that post was deleted, or null.
function bookSend_(body, rec, viaBot) {
  const url = webhookFor_(cfg_(), 'book'); if (!url) return null;
  body = Object.assign({ content: '', allowed_mentions: { parse: ['users'] } }, body);
  if (rec && rec.m) {
    const r = rec.v === 'bot' ? workerCall_('/send', { channel_id: rec.c, message_id: rec.m, body: body }) : workerCall_('/hook', { url: url.replace(/\?.*$/, '') + '/messages/' + rec.m, method: 'PATCH', body: Object.assign({}, body, { components: undefined }) });
    return r.code === 200 ? rec : r.code === 404 ? 'gone' : null;
  }
  if (viaBot) { const cid = botChannelOf_(url), r = cid ? workerCall_('/send', { channel_id: cid, body: body }) : { o: {} }; if (r.code === 200 && r.o.id) return { m: r.o.id, v: 'bot', c: cid }; }
  const h = Object.assign({}, body, { username: senderFor_('book') }); delete h.components;
  const r2 = workerCall_('/hook', { url: url.replace(/\?.*$/, '') + '?wait=true', body: h });
  if (r2.code === 200 && r2.o.id) return { m: r2.o.id, v: 'hook' };
  log_('system', '🎰 Sportsbook post failed', r2.code + ' ' + String(r2.o.message || r2.err || '').slice(0, 120)); return null;
}
function bookSay_(text, pings) {   // a short post: a couple of lines, no picture
  const plain = text.replace(/\]\((https?:[^)]+)\)/g, '](<$1>)');
  if (bookSend_({ content: pings || '', embeds: [{ color: 0x17402C, description: text }] })) { if (BOT_) BOT_.posts.push(plain); return; }
  postBook_(plain);
}
function receiptOut_(rc, pings) {
  const url = bookArt_('receipt', rc); if (!url) return false;
  return !!bookSend_({ content: pings || '', embeds: [{ color: 0x0B6B3A, image: { url: url } }] });
}
// 🌙 The club behind an Ace at midnight pick, for its mini owner card. null = Anyone else, or no club on file.
function aceClub_(pt, email) {
  const p = email && email !== 'field' ? findBy_(pt, email) : null, id = p ? String(p.ClubID || '').replace(/\D/g, '') : '';
  return id ? { id: id, club: norm_(p.Club), owner: norm_(p.Discord), did: String(p.DiscordID || '') } : null;
}
// The board: built from the same odds the form offers.
function boardSpec_(C) {
  const B0 = dayBook_(), today = denverDay_(now_()), B = B0 && B0.day === today ? B0 : null, L = potCurrent_(), f = futures_(), D = B ? dayDecided_(B) : {}, titles = L.filter(function (x) { return x.title; }).length;
  const v = { sub: [Utilities.formatDate(now_(), 'America/Denver', 'EEE, MMM d'), 'closes at midnight MT'], ace: [], props: [], fut: [] };
  if (B) {
    if (titleLive_()) v.aceNote = 'Locked while a title game is on.';
    else { const A = B.ace.filter(function (r) { return r.email !== 'field'; }), F = B.ace.filter(function (r) { return r.email === 'field'; });
      const pt = players_(), on = {}; readTable_(SHEETS.BETS).rows.forEach(function (b) { if (b.Market === 'DACE' && b.Status === 'Open' && b.ChallengeID === 'DAY-' + today) on[b.Pick] = (on[b.Pick] || 0) + 1; });
      v.ace = A.slice(0, 6 - F.length).concat(F).map(function (r) { return [r.name, fmtOdds_(r.odds), r.hold ? 1 : 0, aceClub_(pt, r.email), on[r.email] || 0]; }); }
    v.props = B.props.map(function (p) { return D[p.key] ? [p.q, '', '', 'HIT'] : [p.q, fmtOdds_(p.yes), fmtOdds_(p.no)]; });
    if (B.hr) v.props.push(D.hr ? ['Home runs over ' + B.hr.line, '', '', 'HIT'] : ['Home runs in Hill games over ' + B.hr.line, fmtOdds_(B.hr.over), fmtOdds_(B.hr.under)]);
  }
  if (f && f.rows) v.fut = f.rows.slice(0, 4).map(function (x) { return [x.name, fmtOdds_(x.odds)]; });
  if (L.length) v.foot = '+ ' + L.length + ' matchup line' + (L.length === 1 ? '' : 's') + ' on the Bet Board' + (titles ? ', ' + titles + ' of them title shot' + (titles === 1 ? '' : 's') : '') + '.';
  return B || v.fut.length || L.length ? v : null;
}
// The board as wide pictures, one list each: the Ace at midnight, today's props, the Ace when the season ends.
function boardParts_(v) {
  const P = [], day = [v.sub[0]];
  if (v.ace.length || v.aceNote) P.push(Object.assign({ title: 'ACE AT MIDNIGHT', ace: v.ace }, v.aceNote ? { aceNote: v.aceNote } : {}));
  if (v.props.length) P.push({ title: 'TODAY ON THE HILL', props: v.props });
  if (v.fut.length || !P.length) P.push({ title: 'ACE AT SEASON END', fut: v.fut });
  P.forEach(function (p, i) { p.sub = i ? day : v.sub; }); if (v.foot) P[P.length - 1].foot = v.foot;
  return P;
}
// Posts the day's board after 8 AM Mountain, then keeps that same post up to date. fresh = put a new one up now.
function bookBoard_(C, fresh) {
  if (!bookOn_(C) || C.STATE_SEASON_CLOSED || seasonOver_(C)) return false;
  const today = denverDay_(now_()), hr = Number(Utilities.formatDate(now_(), 'America/Denver', 'H'));
  let R = bookGet_('BOOK_BOARD', null); const old = R && (R.d !== today || fresh) ? R : null; if (old) R = null;
  if (!R && hr < 8 && !fresh) return false;
  if (!fresh && pendingQueue_()) return true;   // a result is waiting to air: don't let the odds give it away
  const v = boardSpec_(C); if (!v) return false;
  const parts = boardParts_(v), sig = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(parts), Utilities.Charset.UTF_8)); if (R && R.sig === sig) return true;
  const urls = []; for (let i = 0; i < parts.length; i++) { const u = bookArt_('odds', parts[i]); if (!u) return false; urls.push(u); }
  const body = { embeds: [{ color: 0x17402C, description: '**Today\'s board** · updated ' + rel_(now_()) + '\n🎟️ Your daily free bet is worth ' + cb_(FREE_BET) + '.', image: { url: urls[0] } }].concat(urls.slice(1).map(function (u) { return { color: 0x17402C, image: { url: u } }; })),
    components: [{ type: 1, components: [{ type: 2, style: 3, label: 'Place a bet', emoji: { name: '🎰' }, custom_id: 'hbet' }, { type: 2, style: 2, label: 'My account', emoji: { name: '💰' }, custom_id: 'hme' }, { type: 2, style: 5, label: 'All the lines', url: 'https://smallball.club/hill/bets/' }] }] };
  let sent = bookSend_(body, R, true); if (sent === 'gone') sent = bookSend_(body, null, true); if (!sent) return false;
  bookPut_('BOOK_BOARD', { d: today, m: sent.m, v: sent.v, c: sent.c, sig: sig, url: urls[0], urls: urls });
  if (old && old.m) bookSend_({ embeds: [{ color: 0x5C5344, description: old.d === today ? 'There\'s a newer board below.' : 'This board is closed.', image: { url: old.url } }].concat((old.urls || []).slice(1).map(function (u) { return { color: 0x5C5344, image: { url: u } }; })), components: [] }, old);
  return true;
}
// A new bet: its own ticket if it's worth stopping for, else a line in the day's shared post.
function betCard_(C, b, pickTxt, extra, selfBet) {
  const free = /^FB-/.test(b.BetID), stake = num_(b.Stake), kind = selfBet ? 'self' : free ? '' : stake >= bigBet_(C) ? 'big' : Number(b.Odds) >= 300 && stake >= 100 ? 'long' : '';
  if (kind) {
    const s = { kind: kind, no: 'Ticket ' + String(b.BetID).replace(/^\D+0*/, ''), who: norm_(b.Bettor), pick: norm_(pickTxt), odds: fmtOdds_(b.Odds), stake: cb_(stake), win: cb_(profit_(stake, b.Odds)) };
    const who = b.Market === 'DACE' ? aceClub_(players_(), b.Pick) : null; if (who) s.card = who;
    const url = bookArt_('ticket', s), x = norm_(extra).slice(0, 180), sent = url ? bookSend_({ embeds: [ticketEmbed_(kind, x, url)] }) : null;
    if (sent) { const T = bookGet_('BOOK_TIX', []); T.push({ b: b.BetID, m: sent.m, v: sent.v, s: s, x: x }); bookPut_('BOOK_TIX', T, function (v) { return v; }); return true; }
  }
  const today = denverDay_(now_()); let S = bookGet_('BOOK_SLIPS', null);
  if (!S || S.d !== today) { if (S) bookPut_('BOOK_SLIPS_P', S); S = { d: today, n: 0, sum: 0, L: [] }; }
  S.n++; S.sum += free ? 0 : stake;
  S.L.push({ b: b.BetID, w: norm_(b.Bettor), p: norm_(pickTxt).slice(0, 90), s: free ? 'free bet' : cb_(stake), g: cb_(profit_(stake, b.Odds)) });
  S.dirty = 1; slipsSend_('BOOK_SLIPS', S); return true;
}
function ticketEmbed_(kind, x, url) { const e = { color: { long: 0x5B23A8, big: 0x0B6A43, self: 0xB8142A, wager: 0x17479C }[kind], image: { url: url } }; if (x) e.description = x; return e; }
const SLIP_MARK_ = { Won: '✅', Lost: '❌', Push: '↩️', Void: '↩️' };
function slipsSend_(key, S) {
  const show = S.L.slice(-25), more = S.n - show.length;
  const body = { allowed_mentions: { parse: [] }, embeds: [{ color: 0xB0392B, title: '🧾 ' + (S.d === denverDay_(now_()) ? 'Today\'s bets' : 'Bets from ' + S.d) + ' · ' + S.n + (S.sum ? ' · ' + cb_(S.sum) + ' down' : ''),
    description: ((more > 0 ? '-# ' + more + ' earlier\n' : '') + show.map(function (x) { return (x.r ? SLIP_MARK_[x.r] + ' ' : '') + '**' + esc_(x.w) + '** · ' + esc_(x.p) + ' · ' + x.s + (x.r === 'Won' ? ' · **+' + x.g + '**' : x.r === 'Lost' ? '' : x.r ? ' · refunded' : ' to win ' + x.g); }).join('\n')).slice(0, 4000) }] };
  let sent = bookSend_(body, S.m ? S : null); if (sent === 'gone') sent = bookSend_(body, null);
  if (sent) { S.m = sent.m; S.v = sent.v; delete S.dirty; }
  bookPut_(key, S, function (v) { return v.L; });
}
function bookGame_(b) { return /^POT:|^[CF]-\d/.test(String(b.ChallengeID)); }
// These bets are on a game that has just been scored: they may show from `at` on (when its result post goes out).
function bookAir_(bets, at) {
  const ids = {}; bets.forEach(function (b) { ids[b.BetID] = 1; });
  const mark = function (L) { let n = 0; L.forEach(function (x) { if (ids[x.b] && !x.at) { x.at = at || 1; n++; } }); return n; };
  const T = bookGet_('BOOK_TIX', []); if (mark(T)) bookPut_('BOOK_TIX', T, function (v) { return v; });
  ['BOOK_SLIPS', 'BOOK_SLIPS_P'].forEach(function (k) { const S = bookGet_(k, null); if (S && mark(S.L)) bookPut_(k, S, function (v) { return v.L; }); });
}
// What a bet was on, for the receipt.
function betWords_(b, c) {
  let w = ''; bookGet_('BOOK_TIX', []).forEach(function (x) { if (x.b === b.BetID) w = x.s.pick; });
  ['BOOK_SLIPS', 'BOOK_SLIPS_P'].forEach(function (k) { const S = bookGet_(k, null); if (S) S.L.forEach(function (x) { if (x.b === b.BetID) w = x.p; }); });
  return w || (b.Pick === 'away' ? norm_(c.ChallengerName) + ' to win' : b.Pick === 'home' ? norm_(c.DefenderName) + ' to win' : /^(over|under)/i.test(b.Pick) ? String(b.Pick).toUpperCase() : 'Prop bet');
}
// Every few minutes: stamp the tickets and mark the lines whose bets are decided (and may be shown).
function bookSync_() {
  if (isFarm_() || !bookLook_(cfg_())) return;
  const T = bookGet_('BOOK_TIX', []), slips = ['BOOK_SLIPS', 'BOOK_SLIPS_P'].map(function (k) { return [k, bookGet_(k, null)]; }).filter(function (x) { return x[1]; });
  if (!T.length && !slips.some(function (x) { return x[1].dirty || x[1].L.some(function (l) { return !l.r; }); })) return;
  const by = {}, t = now_().getTime(); readTable_(SHEETS.BETS).rows.forEach(function (b) { by[b.BetID] = b; });
  const res = function (x) { const b = by[x.b]; if (!b || b.Status === 'Open' || !SLIP_MARK_[b.Status]) return ''; return bookGame_(b) && b.Status !== 'Void' && !(x.at && x.at <= t) ? '' : b.Status; };
  let n = 0, changed = false;
  const keep = T.filter(function (x) {
    const r = by[x.b] ? res(x) : 'Void'; if (!r || n >= 6) return true;
    n++; const url = bookArt_('ticket', Object.assign({}, x.s, { stamp: r === 'Won' ? 'cashed' : r === 'Lost' ? 'lost' : 'back' })); if (!url) return true;
    const ok = bookSend_({ embeds: [ticketEmbed_(x.s.kind, x.x, url)] }, x); if (!ok) return true;
    changed = true; return false;
  });
  if (changed) bookPut_('BOOK_TIX', keep, function (v) { return v; });
  slips.forEach(function (x) { let hit = x[1].dirty; x[1].L.forEach(function (l) { const r = l.r ? '' : res(l); if (r) { l.r = r; hit = 1; } }); if (hit) { x[1].dirty = 1; slipsSend_(x[0], x[1]); } });
}
// A player wager's ticket: posted with the offer, then the same post is stamped as things happen. false = use the text post.
function wagerCard_(w, stamp, text, pings, stampText) {
  if (!bookLook_(cfg_())) return false;
  const W = bookGet_('BOOK_WAG', {}), rec = W[w.WagerID]; if (stamp && !rec) return false;
  const L = norm_(w.Line), odds = { giveOdds: L, getOdds: L, giveRuns: '−' + L + (L === '1' ? ' run' : ' runs'), getRuns: '+' + L + (L === '1' ? ' run' : ' runs') }[w.Terms] || 'EVEN';
  const v = { kind: 'wager', no: w.WagerID, who: norm_(w.MakerName), pick: 'Beats ' + norm_(w.TakerName) + (odds === 'EVEN' ? ', straight up' : ''), odds: odds, stake: cb_(num_(w.MakerStake)), win: cb_(num_(w.TakerStake)) };
  if (stamp) v.stamp = stamp; if (stampText) v.stampText = stampText;
  const url = bookArt_('ticket', v); if (!url) return false;
  const sent = bookSend_({ content: rec ? '' : pings || '', embeds: [ticketEmbed_('wager', (odds === 'EVEN' ? '' : '-# ' + wagerTerms_(w) + '\n') + text, url)] }, rec);
  if (!sent || sent === 'gone') return false;
  if (/^(off|back|paid)$/.test(stamp)) delete W[w.WagerID]; else W[w.WagerID] = { m: sent.m, v: sent.v };
  bookPut_('BOOK_WAG', W); if (BOT_) BOT_.posts.push(text.replace(/\]\((https?:[^)]+)\)/g, '](<$1>)')); return true;
}
function pickOne_(a) { return a[Math.floor(Math.random() * a.length)]; }
// A bet slip, announced with some flavor.
function betAnnounce_(name, stake, pickTxt, odds, extra, selfBet) {
  const win = profit_(stake, odds), o = fmtOdds_(odds);
  let C; try { C = cfg_(); } catch (e) { C = {}; }
  const whale = stake >= bigBet_(C);
  const longshot = Number(odds) >= 300;
  const n = '**' + esc_(name) + '**', p = '**' + esc_(pickTxt) + '**';
  let line;
  if (whale) line = pickOne_(['🚨🐋 **WHALE ALERT!** ' + n + ' drops **' + cb_(stake) + '** on ' + p + ' (' + o + '). To win **' + cb_(win) + '**.',
    '🐋 Big money walks in. ' + n + ' slams **' + cb_(stake) + '** on ' + p + ' at ' + o + '. Pays **' + cb_(win) + '**.']);
  else if (longshot) line = pickOne_(['🦄 **Longshot!** ' + n + ' takes ' + p + ' at **' + o + '**: ' + cb_(stake) + ' to win **' + cb_(win) + '**.',
    '🎯 Dreamer at the window. ' + n + ' puts ' + cb_(stake) + ' on ' + p + ' (**' + o + '**). Cash it and it pays **' + win + '**.']);
  else if (selfBet) line = pickOne_(['🫡 ' + n + ' backs themselves: ' + cb_(stake) + ' on ' + p + ' (' + o + ', 🪞 juiced). To win ' + cb_(win) + '.',
    '💪 Put your money where your mound is. ' + n + ' bets ' + cb_(stake) + ' on ' + p + ' (' + o + ', 🪞 juiced).']);
  else line = pickOne_(['🎰 ' + n + ' slides **' + cb_(stake) + '** across the counter on ' + p + ' (' + o + '). To win ' + cb_(win) + '.',
    '🧾 Ticket printed! ' + n + ' · ' + cb_(stake) + ' · ' + p + ' ' + o + ' → pays ' + cb_(win) + '.',
    '💸 ' + n + ' likes ' + p + ': ' + cb_(stake) + ' at ' + o + ', to win ' + cb_(win) + '.',
    '📝 Action! ' + n + ' takes ' + p + ' for ' + cb_(stake) + ' (' + o + ').']);
  if (selfBet) line += '\n-# ' + SELF_NOTE_;
  const bet = LAST_BET_; LAST_BET_ = null;
  if (bookLook_(C) && bet && betCard_(C, bet, pickTxt, extra, selfBet)) { if (BOT_) BOT_.posts.push(line); return; }
  postBook_(line + (extra ? '\n-# ' + extra : ''));
}
// After the game airs: the payout window in #sportsbook (queued with the result, so no spoilers).
function payoutPost_(c, ar, hr, isVoid) {
  const key = potKey_(c.Challenger, c.Defender), made = new Date(c.Created).getTime();
  const done = readTable_(SHEETS.BETS).rows.filter(function (b) {
    return (b.ChallengeID === c.ID || (b.ChallengeID === key && new Date(b.Placed).getTime() <= made)) && b.Status !== 'Open';
  });
  if (!done.length) return;
  const live = bookLook_(cfg_()); if (live) bookAir_(done, airsAt_(c, cfg_()));   // a ticket gets its stamp only once the game has aired
  const winners = done.filter(function (b) { return b.Status === 'Won'; }).sort(function (a, b) { return num_(b.Profit) - num_(a.Profit); });
  const losers = done.filter(function (b) { return b.Status === 'Lost'; });
  const house = losers.reduce(function (t, b) { return t + num_(b.Stake); }, 0) - winners.reduce(function (t, b) { return t + num_(b.Profit); }, 0);
  let t = '💵 **PAYOUT WINDOW** · ' + esc_(c.ChallengerName) + ' @ ' + esc_(c.DefenderName) + (isVoid ? ' (void)' : ' · final ' + ar + '-' + hr) + '\n';
  if (isVoid) t += '↩️ ' + done.length + ' bet(s) refunded.';
  else {
    t += winners.length ? winners.slice(0, 6).map(function (b) { return '✅ **' + esc_(b.Bettor) + '** +' + cb_(b.Profit); }).join('\n') : '🧹 Nobody cashed. Clean sweep for the house.';
    if (losers.length) t += '\n❌ ' + losers.length + ' ticket' + (losers.length === 1 ? '' : 's') + ' torn up.';
    t += '\n🏦 House ' + (house >= 0 ? 'wins ' + cb_(house) : 'pays out ' + cb_(Math.abs(house))) + ' on this one.';
  }
  if (live && !isVoid && !winners.length) return;   // nobody cashed: the tickets say so
  postResult_(c, t, 'book', !live || isVoid ? null : { title: 'PAYOUT WINDOW', right: 'FINAL ' + ar + '-' + hr, sub: norm_(c.ChallengerName) + ' @ ' + norm_(c.DefenderName),
    rows: winners.slice(0, 8).map(function (b) { return [norm_(b.Bettor), betWords_(b, c), '+' + cb_(b.Profit)]; }), more: winners.length > 8 ? 'and ' + (winners.length - 8) + ' more' : '',
    left: losers.length ? losers.length + ' ticket' + (losers.length === 1 ? '' : 's') + ' torn up' : 'Everybody cashed', foot: 'House ' + (house >= 0 ? 'wins ' : 'pays out ') + cb_(Math.abs(house)) });
}

// The charge is in: betting on that matchup is closed.
function betsClosedPost_(c, ch, df, L) {
  const key = potKey_(c.Challenger, c.Defender), t = new Date(c.Created).getTime();
  let n = 0, bb = 0, onCh = 0;
  readTable_(SHEETS.BETS).rows.forEach(function (b) {
    if (b.Status !== 'Open' || new Date(b.Placed).getTime() > t) return;
    if (b.ChallengeID !== key && b.ChallengeID !== c.ID) return;
    n++; bb += num_(b.Stake); if (b.Pick === 'away') onCh += num_(b.Stake);
  });
  if (bookLook_(cfg_())) {   // one line, and only when somebody has a bet riding
    if (n) bookSay_('🔔 **Betting closed** · ' + esc_(ch.Discord) + ' @ ' + esc_(df.Discord) + (c.Type !== 'Ladder' ? ' ♠️ title fight' : '') + '\n' + n + ' bet' + (n === 1 ? '' : 's') + ', **' + cb_(bb) + '** riding.');
    return;
  }
  let txt = '🔔 **BETTING CLOSED** · ' + esc_(ch.Discord) + ' @ ' + esc_(df.Discord) + (c.Type !== 'Ladder' ? ' ♠️ **TITLE FIGHT**' : '') + '\n';
  txt += n ? '💰 **' + n + ' bet' + (n === 1 ? '' : 's') + '** riding, **' + cb_(bb) + '** in action (' + Math.round(onCh / bb * 100) + '% on ' + esc_(ch.Discord) + ').' : '😶 Nobody got a bet down. The house shrugs.';
  if (L) txt += '\nClosing line: ' + esc_(L.Away) + ' ' + fmtOdds_(L.AwayML) + ' · ' + esc_(L.Home) + ' ' + fmtOdds_(L.HomeML) + ' · O/U ' + L.Total;
  txt += '\nPayouts post once the game has aired. 📺';
  postBook_(txt);
}
// New matchups that just became possible (ladder moved, new club signed up).
function newLinesPost_(prev, lines, C) {
  const had = {}; prev.forEach(function (x) { had[x.key] = true; });
  if (bookLook_(C) && seasonOpen_(C)) return;   // 🎰 the live board has the lines
  const fresh = lines.filter(function (x) { return !had[x.key]; });
  if (!fresh.length) return;
  const pre = !seasonOpen_(C) ? ' *(preview: betting opens at kickoff)*' : '';
  if (!prev.length) { postBook_('🔮 **The board is up!** ' + lines.length + ' matchup lines posted' + pre + '. Lock in before the charge. Every line is on the HtH Leaderboard and the Master Form.'); return; }
  postBook_('🆕 **New line' + (fresh.length > 1 ? 's' : '') + ' on the board**' + pre + '\n' + fresh.slice(0, 15).map(function (x) {
    return (x.title ? '♠️ ' : '🔮 ') + '**' + esc_(x.ch) + '** ' + fmtOdds_(x.aml) + ' @ **' + esc_(x.df) + '** ' + fmtOdds_(x.hml);
  }).join('\n') + (fresh.length > 15 ? '\n…and ' + (fresh.length - 15) + ' more on the HtH Leaderboard.' : ''));
}
// Futures: announce when someone moves 5+ points since the last futures post.
function futuresMovesPost_(rows) {
  const props = PropertiesService.getScriptProperties();
  let last = {}; try { last = JSON.parse(props.getProperty('FUT_POSTED') || '{}'); } catch (e) { last = {}; }
  const first = !Object.keys(last).length;
  const movers = rows.filter(function (x) { return last[x.email] != null && Math.abs(x.pct - last[x.email]) >= 5; });
  const save = {}; rows.forEach(function (x) { save[x.email] = x.pct; });
  if (first) {
    props.setProperty('FUT_POSTED', JSON.stringify(save));
    postBook_('♠️ **Season Ace futures are live!**\n' + rows.slice(0, 5).map(function (x, i) { return (i + 1) + '. **' + esc_(x.name) + '** ' + fmtOdds_(x.odds) + ' (' + x.pct + '%)'; }).join('\n') + '\nBet on who finishes as the Ace on the Master Form (not yourself).');
    return;
  }
  if (!movers.length) return;
  props.setProperty('FUT_POSTED', JSON.stringify(save));
  if (bookLook_(cfg_())) return;   // 🎰 the live board has the odds
  postBook_('📈 **Futures on the move**\n' + movers.slice(0, 8).map(function (x) {
    const d = Math.round((x.pct - last[x.email]) * 10) / 10;
    return (d > 0 ? '🔥 ' : '🧊 ') + '**' + esc_(x.name) + '** ' + (d > 0 ? '▲' : '▼') + Math.abs(d) + ' pts → ' + x.pct + '% (' + fmtOdds_(x.odds) + ')';
  }).join('\n'));
}

// ───────────────────────────── 🔮 Matchup lines (bet before the charge) ─────────────────────────────
// Every charge that could happen right now gets a moneyline: each club vs everyone it can reach, and the
// clubs with a title shot vs the Ace. Bets lock the moment that charge is made (before any game exists, so
// nobody can bet on a result they already know). A bet whose matchup isn't played within BOOK_HOLD_HOURS
// is voided and refunded. Odds refresh every hour; a bet keeps the odds it was placed at.
function potKey_(chEmail, dfEmail) { return 'POT:' + lc_(chEmail) + '>' + lc_(dfEmail); }
function potLines_(C) {
  const pt = players_(), ace = ace_(pt), lad = ladder_(pt);
  const season = String(C.SEASON), reach = Number(C.CHALLENGE_REACH) || 3;
  const matches = readTable_(SHEETS.MATCHES).rows.filter(function (m) { return String(m.Season) === season; });
  const sm = starsMap_(), vig = 1 + (Number(C.BOOK_VIG) || 0);
  const openTo = ace ? moundOpenTo_(C) : 0;
  const busy = {}; challenges_().rows.forEach(function (c) { if (OPEN.indexOf(c.Status) >= 0) busy[potKey_(c.Challenger, c.Defender)] = true; });
  const out = [];
  const add = function (ch, df, title) {
    const key = potKey_(ch.Email, df.Email);
    if (busy[key]) return;   // already charged: betting on it is locked
    const A = strength_(ch.Email, matches), H = strength_(df.Email, matches);
    const sa = sm[norm_(ch.ClubID)], sh = sm[norm_(df.ClubID)];
    const p = winProb_(A, H, sa == null ? null : sa, sh == null ? null : sh, Math.min(A.g, H.g));
    out.push({ key: key, title: title, ch: norm_(ch.Discord), df: norm_(df.Discord), chEmail: lc_(ch.Email), dfEmail: lc_(df.Email),
      chRank: Number(ch.Rank), dfRank: Number(df.Rank), aml: american_(p * vig), hml: american_((1 - p) * vig) });
  };
  lad.forEach(function (p) {
    const r = Number(p.Rank);
    lad.forEach(function (q) { const g = r - Number(q.Rank); if (g >= 1 && g <= reach) add(p, q, false); });
    if (ace && r <= openTo) add(p, ace, true);
  });
  return out;
}
function potChoices_(L) {
  const pre = '🔮 ' + L.ch + ' @ ' + L.df + (L.title ? ' (title)' : '') + ' · ';
  return [{ label: pre + L.ch + ' wins (' + fmtOdds_(L.aml) + ')', pick: 'away', odds: L.aml },
          { label: pre + L.df + ' wins (' + fmtOdds_(L.hml) + ')', pick: 'home', odds: L.hml }];
}
// Hourly (and after results): recompute, store, refresh the form. Held while a result waits to air.
function potTick_(force) {
  const C = cfg_();
  if (!bookOn_(C) || (!force && pendingQueue_())) return;
  let lines = [];
  if (!seasonOver_(C)) lines = potLines_(C);   // shown before kickoff too; bets only open once the season does
  try { newLinesPost_(potCurrent_(), lines, C); } catch (e) { }
  PropertiesService.getScriptProperties().setProperty('POT_LINES', JSON.stringify({ at: now_().toISOString(), lines: lines }));
  refreshFormChoices();
  try { snapshotBoard_(); } catch (e) { }
}
function potCurrent_() { try { return (JSON.parse(PropertiesService.getScriptProperties().getProperty('POT_LINES') || '{}').lines) || []; } catch (e) { return []; } }

function doPotBet_(sub, C, me, label, stake) {
  let pick = null, L = null;
  potCurrent_().forEach(function (x) { potChoices_(x).forEach(function (o) { if (o.label === label) { pick = o; L = x; } }); });
  if (!pick) return false;
  lockIfOver_(C);
  const open = challenges_().rows.some(function (c) { return OPEN.indexOf(c.Status) >= 0 && potKey_(c.Challenger, c.Defender) === L.key; });
  if (open) fail_('That charge has already been made, so betting on it is locked.');
  const mine = lc_(me.Email) === L.chEmail ? 'away' : lc_(me.Email) === L.dfEmail ? 'home' : '';
  if (mine && pick.pick !== mine) fail_("You're in that matchup. You can bet on yourself to win (with extra juice), never against yourself.");
  if (mine) { pick = Object.assign({}, pick, { odds: selfOdds_(C, pick.odds) }); }
  const sp = stakeFor_(sub, me, stake); stake = sp.stake;
  if (!sp.free) { const br = bankrolls_(C), have = (lc_(me.Email) in br.bank) ? br.bank[lc_(me.Email)] : br.base;
    if (stake > have) fail_('You only have ' + have + ' Club Bucks available.'); }
  const bt = readTable_(SHEETS.BETS);
  appendObj_(SHEETS.BETS, { BetID: (sp.free ? 'FB-' : 'B-') + pad_(bt.rows.length + 1), Placed: now_(), Season: C.SEASON, Email: me.Email, Bettor: norm_(me.Discord),
    ChallengeID: L.key, Market: 'PML', Pick: pick.pick, Odds: pick.odds, Stake: stake, Status: 'Open', Profit: '' });
  log_(sub.email, 'Bet', 'Matchup ' + L.ch + ' @ ' + L.df + ' ' + pick.pick + ' ' + pick.odds + ' x' + stake);
  const hold = Number(C.BOOK_HOLD_HOURS) || 48;
  if (lc_(C.BOOK_POST_BETS) !== 'false')
    betAnnounce_(me.Discord, stake, (pick.pick === 'away' ? L.ch : L.df) + ' to win', pick.odds, '🔮 ' + L.ch + ' @ ' + L.df + (L.title ? ' (title)' : '') + ' · refunded if not played within ' + hold + ' hours', !!mine);
  return true;
}
// Settles matchup bets made before this charge. Called with the challenge's result (or void).
function potSettle_(c, ar, hr, isVoid) {
  const bt = readTable_(SHEETS.BETS), key = potKey_(c.Challenger, c.Defender), made = new Date(c.Created).getTime();
  let n = 0, won = 0;
  bt.rows.forEach(function (b) {
    if (b.Market !== 'PML' || b.Status !== 'Open' || b.ChallengeID !== key || new Date(b.Placed).getTime() > made) return;
    n++;
    if (isVoid || ar === hr) { b.Status = isVoid ? 'Void' : 'Push'; b.Profit = 0; }
    else { const w = (ar > hr) === (b.Pick === 'away'); b.Status = w ? 'Won' : 'Lost'; b.Profit = w ? profit_(num_(b.Stake), b.Odds) : /^FB-/.test(b.BetID) ? 0 : -num_(b.Stake); if (w) won++; }
    writeRow_(bt, b);
  });
  return n ? (isVoid ? '🔮 ' + n + ' matchup bet(s) refunded.' : '🔮 ' + n + ' matchup bet(s) settled, ' + won + ' winner(s).') : '';
}
// Hourly: refund matchup bets older than BOOK_HOLD_HOURS whose charge never happened.
function potExpire_() {
  const C = cfg_(), hold = (Number(C.BOOK_HOLD_HOURS) || 48) * 3600e3, t = now_().getTime();
  const open = {}; challenges_().rows.forEach(function (c) { if (OPEN.indexOf(c.Status) >= 0) open[potKey_(c.Challenger, c.Defender)] = true; });
  const bt = readTable_(SHEETS.BETS);
  let n = 0;
  bt.rows.forEach(function (b) {
    if (b.Market !== 'PML' || b.Status !== 'Open' || open[b.ChallengeID]) return;
    if (t - new Date(b.Placed).getTime() < hold) return;
    b.Status = 'Void'; b.Profit = 0; writeRow_(bt, b); n++;
  });
  if (n) log_('system', 'Matchup bets expired', n + ' refunded');
}
// Once a day: the odds board in the sportsbook channel (matchup lines + Ace futures). Held while a result waits to air.
function oddsBoardText_(C) {
  const L = potCurrent_(), f = futures_();
  let t = '# 🎰 HILL SPORTSBOOK · ' + Utilities.formatDate(now_(), 'America/New_York', 'EEE MMM d · h a') + ' ET' + (seasonOpen_(C) ? '' : ' · PREVIEW') + '\n*Play money. Bet on the Master Form. Matchup bets lock at the charge and come back if it isn\'t played in ' + (Number(C.BOOK_HOLD_HOURS) || 48) + ' hours.*\n';
  if (L.length) {
    t += '\n**🔮 Matchup lines**\n' + L.map(function (x) {
      return (x.title ? '♠️ ' : '') + '**' + esc_(x.ch) + '** ' + fmtOdds_(x.aml) + ' @ **' + esc_(x.df) + '** ' + fmtOdds_(x.hml);
    }).join('\n') + '\n';
  } else t += '\n*No matchup lines right now.*\n';
  if (f && f.rows && f.rows.length) {
    t += '\n**♠️ Season ' + C.SEASON + ' Ace futures**\n' + f.rows.slice(0, 8).map(function (x, i) {
      const mv = x.move > 0 ? ' ▲' + x.move : x.move < 0 ? ' ▼' + Math.abs(x.move) : '';
      return (i + 1) + '. **' + esc_(x.name) + '** ' + fmtOdds_(x.odds) + ' (' + x.pct + '%' + mv + ')';
    }).join('\n') + '\n';
  }
  try {
    const br = bankrolls_(C), byE = {}; players_().rows.forEach(function (p) { byE[lc_(p.Email)] = norm_(p.Discord); });
    const top = Object.keys(br.bank).sort(function (a, b) { return br.bank[b] - br.bank[a]; }).slice(0, 5);
    if (top.length) t += '\n**💰 Bankrolls**\n' + top.map(function (e, i) { return (i + 1) + '. ' + esc_(byE[e] || '?') + ' · ' + cb_(br.bank[e]); }).join('\n');
  } catch (e) { }
  return t + linksLine_(C);
}
function oddsBoardTick_() {
  const C = cfg_();
  if (!bookOn_(C) || C.STATE_SEASON_CLOSED || pendingQueue_()) return;
  if (bookLook_(C) && seasonOpen_(C)) { bookBoard_(C); return; }
  const props = PropertiesService.getScriptProperties(), every = (Number(C.BOOK_ODDS_EVERY_HOURS) || 1) * 3600e3;
  const last = Number(props.getProperty('ODDS_AT') || 0), t = now_().getTime();
  if (t - last < every - 120000) return;
  const text = oddsBoardText_(C), sig = text.replace(/^# .*\n/, '');   // skip if nothing changed since the last board
  if (props.getProperty('ODDS_SIG') === sig) return;
  props.setProperty('ODDS_AT', String(t)); props.setProperty('ODDS_SIG', sig);
  postBook_(text);
}
function adminPostOdds() { withUi_(function () { potTick_(true); const C = cfg_(); if (bookLook_(C) && bookBoard_(C, true)) return 'Today\'s board posted.'; postBook_(oddsBoardText_(C)); return 'Odds board posted.'; }); }

// When a game is found: refund any bet on that charge placed after the game started (SmallBall time).
function voidLateBets_(c, startedAt) {
  const bt = readTable_(SHEETS.BETS), t = new Date(startedAt).getTime();
  bt.rows.forEach(function (b) {
    if (b.ChallengeID === c.ID && b.Status === 'Open' && new Date(b.Placed).getTime() > t) { b.Status = 'Void'; b.Profit = 0; writeRow_(bt, b); }
  });
}

// ───────────────────────────── ♠️ Season Ace futures ─────────────────────────────
// Odds for each club to finish the season as the Ace. Every hour the script plays out the rest of the season
// 2,000 times with simplified Hill rules (charge rate from this season, win chances from Hill runs, margins,
// the Ace drop) and counts how often each club ends on the mound. Players can only back their own club.
function pendingQueue_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('POST_QUEUE') || '[]').length > 0; } catch (e) { return false; } }

function simFutures_(C) {
  const pt = players_();
  const ace = ace_(pt);
  const lad = ladder_(pt);
  if (!ace && !lad.length) return null;
  const end = seasonEnd_(C), st = seasonStart_(C);
  const t0 = st && now_() < st ? st : now_();
  const daysLeft = end ? Math.max(0, (end - t0) / 86400000) : 28;
  const season = String(C.SEASON);
  const matches = readTable_(SHEETS.MATCHES).rows.filter(function (m) { return String(m.Season) === season; });
  const opened = st ? Math.max(1, (now_() - st) / 86400000) : 7;
  const rate = Math.max(2, matches.length / opened);   // charges per day
  const titleShare = matches.length >= 6 ? Math.max(0.15, matches.filter(function (m) { return m.Type !== 'Ladder'; }).length / matches.length) : 0.3;
  const order0 = (ace ? [ace] : []).concat(lad);
  const strength = {}, starOf = {}, sm = starsMap_();
  order0.forEach(function (p) { const e = lc_(p.Email); strength[e] = strength_(p.Email, matches); starOf[e] = sm[norm_(p.ClubID)]; });
  const reach = Number(C.CHALLENGE_REACH) || 3, exAce = Number(C.EX_ACE_RANK) || 3, SD = 4.2;
  const pWin = function (ch, df) { const A = strength[ch], H = strength[df]; return winProb_(A, H, starOf[ch] == null ? null : starOf[ch], starOf[df] == null ? null : starOf[df], Math.min(A.g, H.g)); };
  const pBy = function (p, need) { if (need <= 1) return p; const mu = 0.5 + SD * invPhi_(Math.min(0.995, Math.max(0.005, p))); return phi_((mu - (need - 0.5)) / SD); };
  const RUNS = 2000, wins = {};
  const hasAce = !!ace;
  for (let r = 0; r < RUNS; r++) {
    const o = order0.map(function (p) { return lc_(p.Email); });   // o[0] = Ace (if there is one)
    let n = Math.round(rate * daysLeft + (Math.random() - 0.5) * Math.sqrt(rate * daysLeft) * 2);
    while (n-- > 0 && o.length > 1) {
      if (hasAce && Math.random() < titleShare) {
        const k = 1 + Math.floor(Math.random() * Math.min(2, o.length - 1));   // usually #1, sometimes #2 via the open mound
        const ch = o[k];
        if (Math.random() < pWin(ch, o[0])) {
          const old = o[0]; o.splice(k, 1); o[0] = ch; o.splice(Math.min(exAce, o.length), 0, old);
        }
        continue;
      }
      const lo = hasAce ? 2 : 1;
      if (o.length <= lo) continue;
      const ci = lo + Math.floor(Math.random() * (o.length - lo));
      const gap = 1 + Math.floor(Math.random() * Math.min(reach, ci - (hasAce ? 1 : 0)));
      const di = ci - gap;
      if (di < (hasAce ? 1 : 0)) continue;
      const ch = o[ci], p = pWin(ch, o[di]);
      if (Math.random() < pBy(p, needFor_(gap))) { o.splice(ci, 1); o.splice(di, 0, ch); }
      else if (Math.random() > p && ci + 1 < o.length) { o.splice(ci, 1); o.splice(Math.min(o.length, ci + gap), 0, ch); }   // lost: drop as many spots as they reached (v3.82)
    }
    wins[o[0]] = (wins[o[0]] || 0) + 1;
  }
  const vig = 1 + (Number(C.BOOK_VIG) || 0);
  return order0.map(function (p) {
    const e = lc_(p.Email), share = (wins[e] || 0) / RUNS;
    return { email: e, name: norm_(p.Discord), club: norm_(p.Club), rank: Number(p.Rank), pct: Math.round(share * 1000) / 10,
      odds: american_(Math.max(0.005, share) * vig) };
  }).sort(function (a, b) { return b.pct - a.pct || a.rank - b.rank; });
}

// Hourly: re-run the futures (held while a result is waiting to air, so odds never spoil it).
function futuresTick_(force) {
  const C = cfg_();
  if (!bookOn_(C) || C.STATE_SEASON_CLOSED || (!force && pendingQueue_())) return;
  const f = simFutures_(C);
  if (!f) return;
  const props = PropertiesService.getScriptProperties();
  let prev = {}; try { prev = JSON.parse(props.getProperty('FUT_DAY') || '{}'); } catch (e) { prev = {}; }
  const day = denverDay_(now_());
  if (prev.day !== day) { prev = { day: day, base: {} }; f.forEach(function (x) { prev.base[x.email] = x.pct; }); props.setProperty('FUT_DAY', JSON.stringify(prev)); }
  f.forEach(function (x) { x.move = prev.base[x.email] != null ? Math.round((x.pct - prev.base[x.email]) * 10) / 10 : 0; });
  props.setProperty('FUTURES', JSON.stringify({ at: now_().toISOString(), rows: f }));
  try { futuresMovesPost_(f); } catch (e) { }
  refreshFormChoices();
  try { snapshotBoard_(); } catch (e) { }
}
function futures_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('FUTURES') || 'null'); } catch (e) { return null; } }
// ───────────────────────────── 🌙 The daily book (resets at midnight Mountain) ─────────────────────────────
// Simple bets, lots of them: who's the Ace at midnight, plus Yes/No fun props about the day on the Hill.
// A prop bet only counts games charged AFTER the bet was placed (no betting on a game you're already watching),
// and the Ace market shuts while a title charge is live. YES bets pay the moment it happens; NO bets at midnight.
const DAY_PROPS = [
  { key: 'newace', q: '👑 A new Ace before midnight', prior: 0.45 },
  { key: 'shutout', q: '🧹 A shutout on the Hill', prior: 0.35 },
  { key: 'ten', q: '💥 Somebody scores 10+ in a Hill game', prior: 0.4 },
  { key: 'onerun', q: '🤏 A one-run Hill game', prior: 0.5 },
  { key: 'knucks', q: '🥊 Brass Knuckles get thrown', prior: 0.3 },
];
function dayMidnight_(day) {   // the midnight (Mountain) that ends `day` (yyyy-MM-dd)
  const p = day.split('-').map(Number), probe = new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1, 12));
  const z = Utilities.formatDate(probe, 'America/Denver', 'Z'), off = (z[0] === '-' ? 1 : -1) * (Number(z.slice(1, 3)) * 60 + Number(z.slice(3, 5)));
  return new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1, 0, off));
}
function dayStart_(day) { const p = day.split('-').map(Number); return dayMidnight_(Utilities.formatDate(new Date(Date.UTC(p[0], p[1] - 1, p[2] - 1, 12)), 'UTC', 'yyyy-MM-dd')); }
// ⚾ v4.01: home runs in Hill + Farm games (Slip, Dec 15). Each game's homers come from its SmallBall box score once, then
// live in HR_GAMES ({gameId: hr}); a game whose box can't be read stays out of the count.
function hrCache_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('HR_GAMES') || '{}'); } catch (e) { return {}; } }
function hrSave_(H) { const k = Object.keys(H); if (k.length > 400) k.slice(0, k.length - 400).forEach(function (x) { delete H[x]; }); PropertiesService.getScriptProperties().setProperty('HR_GAMES', JSON.stringify(H)); }
function hrOk_() { const sp = PropertiesService.getScriptProperties(); return !!sp.getProperty('SB_COOKIE') && !sp.getProperty('SB_BAD'); }
// Every posted Hill + Farm result with a game ID, oldest first: {gid, at}
function hrGames_(C) {
  const season = String(C.SEASON), out = [];
  ['', 'farm'].forEach(function (lad) { withLad_(lad, function () { try { readTable_(SHEETS.MATCHES).rows.forEach(function (m) {
    const g = norm_(m.GameID).replace(/\D/g, ''); if (String(m.Season) === season && g && m.WinnerRuns !== '' && m.WinnerRuns !== null) out.push({ gid: g, at: new Date(m.Date) }); }); } catch (e) { } }); });
  const seen = {}; return out.filter(function (x) { if (seen[x.gid]) return false; seen[x.gid] = 1; return true; }).sort(function (a, b) { return a.at - b.at; });
}
// Read up to `max` games' box scores that aren't in the cache yet (newest first).
function hrFill_(list, max) {
  if (!hrOk_()) return hrCache_();
  const H = hrCache_(); let n = 0, changed = false;
  list.slice().reverse().forEach(function (x) {
    if (x.gid in H || n >= max) return; n++;
    let box = null; try { box = sbAuthed_('/games/' + encodeURIComponent(x.gid)); } catch (e) { }
    const P = box && box.result && box.result.players; if (!P) return;
    H[x.gid] = Object.keys(P).reduce(function (a, k) { return a + num_((P[k] || {}).hr); }, 0); changed = true;
  });
  if (changed) hrSave_(H);
  return H;
}
// Today's count: homers in games whose result posted in [dayStart, until), and how many games were counted / left out.
function hrDay_(C, day, until, G, H) {
  const a = dayStart_(day), b = until || dayMidnight_(day); let hr = 0, n = 0, miss = 0;
  G.forEach(function (x) { if (x.at < a || x.at >= b) return; if (x.gid in H) { hr += H[x.gid]; n++; } else miss++; });
  return { hr: hr, n: n, miss: miss };
}
// The line: homers so far + games still expected × homers per game, as a half run.
function hrLine_(C, day, f) {
  if (!hrOk_()) return null;
  const G = hrGames_(C), ds = dayStart_(day); hrFill_(G.filter(function (x) { return x.at >= ds; }), 40); const H = hrFill_(G, 10), today = hrDay_(C, day, null, G, H);
  const known = G.filter(function (x) { return x.gid in H; }).slice(-50), per = (known.reduce(function (a, x) { return a + H[x.gid]; }, 0) + 4 * 10) / (known.length + 10);
  let gsum = 0, gd = 0; for (let i = 1; i <= 7; i++) { const d = denverDay_(new Date(dayStart_(day).getTime() - (i - 0.5) * 86400e3)), s = dayStart_(d), e = dayMidnight_(d); gsum += G.filter(function (x) { return x.at >= s && x.at < e; }).length; gd++; }
  const avg = gsum / Math.max(1, gd), left = avg * f;
  const line = Math.floor(today.hr + (left + today.miss) * per) + 0.5;   // a game not read yet counts as an average one
  return { line: line, so: today.hr, n: today.n, per: Math.round(per * 10) / 10, avg: Math.round(avg * 10) / 10 };
}
const HR_Q_ = '⚾ Home runs in Hill games today';

// Which props hit for games CHARGED in [since, until) with results in by `until`.
function dayData_() { return { ch: challenges_().rows, m: readTable_(SHEETS.MATCHES).rows, r: readTable_(SHEETS.REIGNS).rows, i: readTable_(SHEETS.ITEMS).rows }; }
function dayHits_(C, since, until, DD) {
  DD = DD || dayData_();
  const season = String(C.SEASON), hit = {}, made = {};
  DD.ch.forEach(function (c) { made[c.ID] = c.Created ? new Date(c.Created) : null; });
  DD.m.forEach(function (m) {
    if (String(m.Season) !== season || m.WinnerRuns === '' || m.WinnerRuns === null) return;
    const at = made[m.ChallengeID] || new Date(m.Date);
    if (at < since || at >= until || new Date(m.Date) >= until) return;
    const w = num_(m.WinnerRuns), l = num_(m.LoserRuns);
    if (l === 0) hit.shutout = true; if (w >= 10) hit.ten = true; if (w - l === 1) hit.onerun = true;
  });
  DD.r.forEach(function (r) { const s = new Date(r.Start); if (String(r.Season) === season && s >= since && s < until) hit.newace = true; });
  DD.i.forEach(function (x) { const d = new Date(x.Date); if (String(x.Season) === season && x.Item === 'knuckles' && x.Action === 'Used' && d >= since && d < until) hit.knucks = true; });
  return hit;
}
// How often each prop has hit on a full day this season, pulled toward a sensible prior early on.
function dayRates_(C) {
  const st = seasonStart_(C) || new Date(now_().getTime() - 86400e3), today = denverDay_(now_()), out = {}, cnt = {};
  let days = 0; const DD = dayData_();
  for (let d = denverDay_(st); d < today && days < 60; ) {
    const h = dayHits_(C, dayStart_(d), dayMidnight_(d), DD); days++;
    DAY_PROPS.forEach(function (p) { if (h[p.key]) cnt[p.key] = (cnt[p.key] || 0) + 1; });
    d = denverDay_(new Date(dayMidnight_(d).getTime() + 3600e3));
  }
  DAY_PROPS.forEach(function (p) { out[p.key] = ((cnt[p.key] || 0) + 3 * p.prior) / (days + 3); });
  return out;
}
// Share of the day's action still to come: games are spread over 8 AM – midnight.
function dayLeft_(day) { const end = dayMidnight_(day).getTime(), t = now_().getTime(); return Math.max(0.05, Math.min(1, (end - t) / (16 * 3600e3))); }
function makeDayBook_(C) {
  const day = denverDay_(now_()), f = dayLeft_(day), vig = 1 + (Number(C.BOOK_VIG) || 0);
  const pt = players_(), ace = ace_(pt), lad = ladder_(pt), season = String(C.SEASON);
  const matches = readTable_(SHEETS.MATCHES).rows.filter(function (m) { return String(m.Season) === season; });
  const sm = starsMap_();
  // 🌙 Ace at midnight: title charges per day so far, each contender's chance to take the mound.
  const titles = matches.filter(function (m) { return /Title|Revenge|Bell/i.test(m.Type); }).length, st = seasonStart_(C);
  const daysIn = Math.max(1, (now_() - (st || now_())) / 86400e3), lam = (titles + 3 * 3) / (daysIn + 3);
  const W = [3, 2, 1.5, 1, 0.8, 0.6], cons = [];
  if (ace) {
    const H = strength_(ace.Email, matches);
    lad.slice(0, Math.max(1, Number(C.MOUND_OPEN_MAX) || 5)).forEach(function (p, i) {
      const A = strength_(p.Email, matches), sa = sm[norm_(p.ClubID)], sh = sm[norm_(ace.ClubID)];
      const pw = winProb_(A, H, sa == null ? null : sa, sh == null ? null : sh, Math.min(A.g, H.g));
      cons.push({ p: p, w: (W[i] || 0.5) * pw });
    });
  }
  const tw = cons.reduce(function (a, x) { return a + x.w; }, 0) || 1, wsum = W.slice(0, cons.length).reduce(function (a, b) { return a + b; }, 0) || 1;
  const pHold = ace ? Math.exp(-lam * f * tw / wsum) : 0, rest = 1 - pHold;
  const aceRows = [];
  if (ace) aceRows.push({ email: lc_(ace.Email), name: norm_(ace.Discord), club: norm_(ace.Club), hold: true, pct: pHold });
  cons.forEach(function (x) { aceRows.push({ email: lc_(x.p.Email), name: norm_(x.p.Discord), club: norm_(x.p.Club), rank: Number(x.p.Rank), pct: rest * 0.9 * x.w / tw }); });
  if (ace) aceRows.push({ email: 'field', name: 'Anyone else', club: 'the rest of the ladder', pct: rest * 0.1 });
  aceRows.forEach(function (r) { r.odds = american_(Math.max(0.02, r.pct) * vig); r.pct = Math.round(r.pct * 1000) / 10; });
  const R = dayRates_(C);
  const props = DAY_PROPS.map(function (p) { const q = 1 - Math.pow(1 - R[p.key], f); return { key: p.key, q: p.q, pct: Math.round(q * 1000) / 10, yes: american_(q * vig), no: american_((1 - q) * vig) }; });
  let hrl = null; try { hrl = hrLine_(C, day, f); } catch (e) { log_('system', 'HR line error', String(e)); }
  if (hrl) { const o = american_(0.5 * vig); hrl.over = o; hrl.under = o; }
  return { day: day, at: now_().toISOString(), ends: dayMidnight_(day).toISOString(), ace: aceRows, props: props, hr: hrl };
}
function dayBook_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('DAY_BOOK') || 'null'); } catch (e) { return null; } }
function dayPrevBook_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('DAY_BOOK_PREV') || 'null'); } catch (e) { return null; } }
function titleLive_() { return challenges_().rows.some(function (c) { return OPEN.indexOf(c.Status) >= 0 && /Title|Revenge|Bell/i.test(c.Type); }); }
function dayChoices_(B, C) {
  if (!B) return [];
  const out = [], dead = dayDecided_(B);
  if (!titleLive_()) B.ace.forEach(function (r) { out.push({ label: '🌙 TONIGHT · ' + (r.email === 'field' ? 'Anyone else' : r.name) + (r.hold ? ' holds the mound' : '') + ' is the Ace at midnight (' + fmtOdds_(r.odds) + ')', market: 'DACE', pick: r.email, odds: r.odds, name: r.name }); });
  B.props.forEach(function (p) {
    if (dead[p.key]) return;
    out.push({ label: '🎲 TODAY · ' + p.q + ': YES (' + fmtOdds_(p.yes) + ')', market: 'DPROP', pick: p.key + ':yes', odds: p.yes });
    out.push({ label: '🎲 TODAY · ' + p.q + ': NO (' + fmtOdds_(p.no) + ')', market: 'DPROP', pick: p.key + ':no', odds: p.no });
  });
  if (B.hr && !dayDecided_(B).hr) ['over', 'under'].forEach(function (k) { out.push({ label: '🎲 TODAY · ' + HR_Q_ + ': ' + k.toUpperCase() + ' ' + B.hr.line + ' (' + fmtOdds_(B.hr[k]) + ')', market: 'DHR', pick: k + ':' + B.hr.line, odds: B.hr[k] }); });
  return out;
}
// Props that already hit today: their market closes (YES bets were paid).
function dayDecided_(B) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('DAY_DONE_' + B.day) || '{}'); } catch (e) { return {}; } }
function doDayBet_(sub, C, me, label, stake) {
  if (!/^(🌙|🎲|🎯) /.test(label)) return false;
  const B = dayBook_(); let o = dayChoices_(B, C).concat(pothChoices_()).find(function (x) { return x.label === label; });
  if (!o) { const P = dayPrevBook_(); if (P && B && P.day === B.day) o = dayChoices_(P, C).find(function (x) { return x.label === label && x.market !== 'DHR'; }); }   // ⚾ an old home-run line never takes bets
  if (!o && /^🎲 TODAY · ⚾ Home runs/.test(label)) fail_('The home run line moved. Reload and pick the new line.');
  if (o && o.poth) { const ok = o.market === 'DACE' ? !titleLive_() : !dayDecided_(B)[String(o.pick).split(':')[0]]; if (!ok) o = null; }
  if (!o && /^🎯/.test(label)) fail_('That 🎯 Prop of the Hour has ended. Watch the Hill feed for the next one.');
  if (!o) fail_(/^🌙/.test(label) && titleLive_() ? 'A title charge is live: the 🌙 Ace-at-midnight bets reopen as soon as it\'s settled.' : 'That one is off the board (it already happened, or the day rolled over). Reload the form and pick again.');
  lockIfOver_(C);
  if (o.market === 'DACE' && o.pick === lc_(me.Email)) fail_('No betting on yourself: that\'s what 🤝 head-to-head wagers are for.');
  if (o.market === 'DPROP' && o.pick === 'newace:yes') { const ace = ace_(players_()); if (ace && lc_(ace.Email) === lc_(me.Email)) fail_('The Ace can\'t bet on a new Ace. Nice try.'); }
  const free = norm_(sub.f[Q.STAKE]) === '0';
  if (free) { if (freeBetUsed_(me.Email, denverDay_(now_()))) fail_('You already used today\'s 🎟️ free bet. A new one is waiting after midnight.'); stake = FREE_BET; }
  else {
  if (!(stake >= 1)) fail_('Enter a stake of at least 1 Club Buck (or 0 for your daily free bet).');
  const br = bankrolls_(C), have = (lc_(me.Email) in br.bank) ? br.bank[lc_(me.Email)] : br.base;
  if (stake > have) fail_('You only have ' + have + ' Club Bucks available.');
  }
  const bt = readTable_(SHEETS.BETS), bid = (free ? 'FB-' : 'B-') + pad_(bt.rows.length + 1);
  if (o.poth) { const P = pothCur_(); if (P) { P.bets = (P.bets || []).concat([bid]); PropertiesService.getScriptProperties().setProperty('POTH', JSON.stringify(P)); } }
  appendObj_(SHEETS.BETS, { BetID: bid, Placed: now_(), Season: C.SEASON, Email: me.Email, Bettor: norm_(me.Discord),
    ChallengeID: 'DAY:' + B.day, Market: o.market, Pick: o.pick, Odds: o.odds, Stake: stake, Status: 'Open', Profit: '' });
  log_(sub.email, 'Bet', label + ' x' + stake);
  if (lc_(C.BOOK_POST_BETS) !== 'false') betAnnounce_(me.Discord, stake, label.replace(/^(🌙|🎲|🎯) (TONIGHT|TODAY|PROP OF THE HOUR) · /, '').replace(/ \([−+]\d+\)$/, ''), o.odds, (o.poth ? '🎯 Prop of the Hour' : o.market === 'DACE' ? '🌙 Ace at midnight' : '🎲 Daily prop') + (free ? ' · 🎟️ free bet' : ''), false);
  return true;
}
// 🏆 TOURNAMENT BETTING: moneylines on SBTC bracket matches, paid from and into the Hill wallet.
// A line is up while both clubs are known and no game of the match has been found yet; odds come from SmallBall stars.
const TOUR_VIG_ = 1.045, TOUR_MU_ = 0.6, TOUR_SD_ = 4.5;   // one game: margin ≈ normal, 0.6 runs a star, 4.5 runs spread
function tourPhi_(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), q = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - q : q; }
function tourRaw_(C) { return 'https://raw.githubusercontent.com/' + (norm_((C || cfg_()).GITHUB_REPO) || 'slipnsliders/smallball-tools') + '/main/docs/'; }
function tourGet_(C, path) { try { const r = UrlFetchApp.fetch(tourRaw_(C) + path + '?t=' + Date.now(), { muteHttpExceptions: true }); return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null; } catch (e) { return null; } }
const tourShort_ = (n) => norm_(n).replace(/^SBTC\s+/i, '').replace(/\s+Tournament$/i, '').replace(/^Weekly\s+/i, '');
function tourStarted_(m) { return !!(norm_(m.g) || m.live || Number(m.found) > 0 || (m.sp && Object.keys(m.sp).length) || (m.games && m.games.some(function (g) { return g.g; }))); }
// Lines for one match. Slow Pitch: the match (total runs) plus each club's game; the match line re-prices after game 1.
function tourMatchLines_(t, D, m) {
  const sa = Number(m.a.st) || 0, sz = Number(m.z.st) || 0, mu = TOUR_MU_ * (sa - sz), slow = D.pace === 'slowpitch', sp = m.sp || {};
  const base = { slug: t.slug, t: tourShort_(D.name || t.name), mid: m.id, l: norm_(m.l), dl: m.dl || 0, url: t.url };
  const side = function (pa, tag, extra) { const o = {}; [['a', m.a, pa], ['z', m.z, 1 - pa]].forEach(function (x) {
    const odds = american_(x[2] * TOUR_VIG_); o[x[0]] = { id: String(x[1].id), n: norm_(x[1].n), o: norm_(x[1].o), st: x[1].st, odds: odds, lab: '🏆 ' + base.t + ' · ' + m.id + tag + ' · ' + cut(norm_(x[1].n)) + ' wins' + (extra || '') + ' (' + fmtOdds_(odds) + ')' }; }); return o; };
  const cut = function (n) { return n.length > 26 ? n.slice(0, 24) + '…' : n; };   // Discord choices max 100 characters
  const out = [];
  if (!slow) { if (!tourStarted_(m)) out.push(Object.assign({ mk: 'TML', k: '', note: '', side: side(tourPhi_(mu / TOUR_SD_), '') }, base)); return out; }
  const A = sp.A, B = sp.B, nA = A ? 1 : 0, nB = B ? 1 : 0;
  // the match on total runs: before any game, or after one game has aired and before the other is found
  if (!nA && !nB) out.push(Object.assign({ mk: 'TML', k: '', note: '', side: side(tourPhi_(2 * mu / (TOUR_SD_ * Math.SQRT2)), '') }, base));
  else if (nA + nB === 1) { const g = A || B; if (g.aired) { const lead = g.ra - g.rb, pa = tourPhi_((lead + mu) / TOUR_SD_);
    out.push(Object.assign({ mk: 'TML', k: '', note: 'after game 1: ' + (lead === 0 ? 'level ' + g.ra + '–' + g.rb : (lead > 0 ? norm_(m.a.n) : norm_(m.z.n)) + ' up ' + Math.max(g.ra, g.rb) + '–' + Math.min(g.ra, g.rb)), side: side(pa, ' · G1 ' + g.ra + '-' + g.rb) }, base)); } }
  // each club's own game, until it's found
  [['A', m.a], ['B', m.z]].forEach(function (x) { if (sp[x[0]]) return;
    out.push(Object.assign({ mk: 'TLEG', k: x[0], note: norm_(x[1].n) + '\'s game', starter: norm_(x[1].n), side: side(tourPhi_(mu / TOUR_SD_), ' · game ' + x[0] + ' (' + (norm_(x[1].n).length <= 14 ? norm_(x[1].n) : norm_(x[1].n).split(' ')[0]) + ' starts)') }, base)); });
  return out;
}
function tourLines_(fresh) {
  const ch = CacheService.getScriptCache(); if (!fresh) { const c = ch.get('TOUR_LINES2'); if (c) try { return JSON.parse(c); } catch (e) { } }
  const C = cfg_(), out = [], idx = tourGet_(C, 'tournaments/index.json');
  ((idx && idx.list) || []).filter(function (t) { return t.status === 'live' && t.slug; }).forEach(function (t) {
    const D = tourGet_(C, 't/' + t.slug + '/bracket.json'); if (!D || D.done || D.fmt === 'scramble') return;
    (D.matches || []).forEach(function (m) {
      if (!m.a || !m.z || !m.a.id || !m.z.id || m.w || m.bye || m.v || !m.open) return;
      tourMatchLines_(t, D, m).forEach(function (L) { out.push(L); });
    });
  });
  try { ch.put('TOUR_LINES2', JSON.stringify(out), 240); } catch (e) { }
  return out;
}
function tourChoices_(fresh) { const o = []; tourLines_(fresh).forEach(function (L) { ['a', 'z'].forEach(function (k) { const x = L.side[k]; o.push({ label: x.lab, L: L, x: x, other: L.side[k === 'a' ? 'z' : 'a'] }); }); }); return o; }
function doTourBet_(sub, C, me, label, stake) {
  if (!/^🏆 /.test(label)) return false;
  const o = tourChoices_(true).find(function (x) { return x.label === label; });
  if (!o) fail_('That tournament line is closed (a game in the match has started, or the odds moved). Reload and pick again.');
  // no betting on your own match: your clubs on the Hill/Farm, or your name as the club's owner
  const acc = lc_(acct_(me.Email)), ids = {}, names = {};
  ownerRows_().rows.forEach(function (r) { if (lc_(acct_(r.Email)) === acc) { ids[String(r.ClubID).replace(/\D/g, '')] = 1; [r.Discord, r.Owner].forEach(function (n) { if (norm_(n)) names[lc_(n)] = 1; }); } });
  const isMe = function (c) { return !!(ids[c.id] || names[lc_(c.o)]); }, tself = isMe(o.x);
  if (isMe(o.other)) fail_("You're in this match. You can bet on yourself to win (with extra juice), never against yourself.");
  if (tself) { o.x = Object.assign({}, o.x, { odds: selfOdds_(C, o.x.odds) }); }
  const free = norm_(sub.f[Q.STAKE]) === '0';
  if (free) { if (freeBetUsed_(me.Email, denverDay_(now_()))) fail_('You already used today\'s 🎟️ free bet. A new one is waiting after midnight.'); stake = FREE_BET; }
  else {
    if (!(stake >= 1)) fail_('Enter a stake of at least 1 Club Buck (or 0 for your daily free bet).');
    const br = bankrolls_(C), have = (lc_(me.Email) in br.bank) ? br.bank[lc_(me.Email)] : br.base;
    if (stake > have) fail_('You only have ' + have + ' Club Bucks available.');
  }
  const bt = readTable_(SHEETS.BETS), bid = (free ? 'FB-' : 'B-') + pad_(bt.rows.length + 1);
  appendObj_(SHEETS.BETS, { BetID: bid, Placed: now_(), Season: C.SEASON, Email: me.Email, Bettor: norm_(me.Discord),
    ChallengeID: 'T:' + o.L.slug + ':' + o.L.mid + (o.L.k ? ':' + o.L.k : ''), Market: o.L.mk, Pick: o.x.id + '|' + o.x.n + (o.L.starter ? '|' + o.L.starter : ''), Odds: o.x.odds, Stake: stake, Status: 'Open', Profit: '' });
  log_(sub.email, 'Bet', label + ' x' + stake);
  if (lc_(C.BOOK_POST_BETS) !== 'false') betAnnounce_(me.Discord, stake, o.x.n + ' wins' + (o.L.mk === 'TLEG' ? ' ' + o.L.note : o.L.note ? ' (' + o.L.note + ')' : ''), o.x.odds, '🏆 ' + o.L.t + ' · ' + o.L.l + ': ' + o.x.n + ' vs ' + o.other.n + (free ? ' · 🎟️ free bet' : ''), tself);
  return true;
}
// Hourly: settle 🏆 bets on matches that have a winner (a void match refunds).
function tourBetSettle_() {
  const C = cfg_(), bt = readTable_(SHEETS.BETS), open = bt.rows.filter(function (b) { return (b.Market === 'TML' || b.Market === 'TLEG') && b.Status === 'Open'; });
  if (!open.length) return;
  const bySlug = {}; open.forEach(function (b) { const m = /^T:([^:]+):([^:]+)(?::([AB]))?$/.exec(b.ChallengeID); if (m) (bySlug[m[1]] = bySlug[m[1]] || []).push({ b: b, mid: m[2], k: m[3] || '' }); });
  const lines = [], wins = []; let lost = 0;
  Object.keys(bySlug).forEach(function (slug) {
    const D = tourGet_(C, 't/' + slug + '/bracket.json'); if (!D) return;
    const M = {}; (D.matches || []).forEach(function (m) { M[m.id] = m; });
    bySlug[slug].forEach(function (x) {
      const m = M[x.mid], pick = String(x.b.Pick).split('|'); if (!m) return;
      let res = '';
      if (x.k) {   // one club's game: its aired score (a void match or a game never played refunds)
        const g = (m.lg || {})[x.k];
        if (g) { const aw = g.ra > g.rb ? String(m.a && m.a.id) : g.rb > g.ra ? String(m.z && m.z.id) : ''; res = !aw ? 'Push' : aw === pick[0] ? 'Won' : 'Lost'; }
        else if (m.v || m.bye || (m.w && !m.prov)) res = 'Push';
      }
      else if (m.v || m.bye) res = 'Push';
      else if (m.w && !m.prov) res = String(m.w) === pick[0] ? 'Won' : 'Lost';
      if (!res) return;
      payBet_(bt, x.b, res); if (res === 'Won') wins.push([norm_(x.b.Bettor), norm_(pick[1]) || '?', '+' + cb_(num_(x.b.Profit))]); else if (res === 'Lost') lost++;
      lines.push((res === 'Won' ? '💸 ' : res === 'Push' ? '↩️ ' : '❌ ') + '**' + esc_(x.b.Bettor) + '** · ' + esc_(pick[1] || '?') + (pick[2] ? ' in ' + esc_(pick[2]) + '\'s game' : '') + ' (' + fmtOdds_(x.b.Odds) + ') · ' + (res === 'Won' ? '+' + cb_(num_(x.b.Profit)) : res === 'Push' ? 'refunded' : (/^FB-/.test(x.b.BetID) ? 'free bet' : cb_(num_(x.b.Stake)))));
    });
  });
  if (lines.length && bookLook_(C) && (!wins.length || receiptOut_({ title: 'TOURNAMENT BETS', right: 'PAID', rows: wins.slice(0, 8), more: wins.length > 8 ? 'and ' + (wins.length - 8) + ' more' : '', left: lost ? lost + ' ticket' + (lost === 1 ? '' : 's') + ' torn up' : '' }))) return;
  if (lines.length) try { post_('## 🏆 Tournament bets settled\n' + lines.join('\n'), 'book'); } catch (e) { }
}

function payBet_(bt, b, res) { b.Status = res; b.Profit = res === 'Won' ? profit_(num_(b.Stake), b.Odds) : res === 'Lost' && !/^FB-/.test(b.BetID) ? -num_(b.Stake) : 0; writeRow_(bt, b); }   // 🎟️ free bets (FB-) cost nothing
// Hourly and after every result: pay YES props that just hit, settle yesterday at midnight, roll the book.
function dayTick_(force) {
  const C = cfg_();
  if (!bookOn_(C) || pendingQueue_() || !seasonOpen_(C)) return;
  const sp = PropertiesService.getScriptProperties(), today = denverDay_(now_()), bt = readTable_(SHEETS.BETS);
  // 1) YES props: each bet looks only at games charged after it was placed.
  const open = bt.rows.filter(function (b) { return b.Market === 'DPROP' && b.Status === 'Open'; });
  const DD = dayData_();
  open.forEach(function (b) {
    const day = String(b.ChallengeID).slice(4), key = String(b.Pick).split(':')[0], yes = /:yes$/.test(b.Pick);
    const end = dayMidnight_(day), closed = now_() >= end;
    const h = dayHits_(C, new Date(b.Placed), end, DD);
    if (h[key]) payBet_(bt, b, yes ? 'Won' : 'Lost');
    else if (closed) payBet_(bt, b, yes ? 'Lost' : 'Won');
  });
  // mark today's decided props (closes them on the form) and say so once
  const dk = 'DAY_DONE_' + today, was = (function () { try { return JSON.parse(sp.getProperty(dk) || '{}'); } catch (e) { return {}; } })();
  const fresh = Object.keys(dayHits_(C, dayStart_(today), dayMidnight_(today), DD)).filter(function (k) { return !was[k]; });
  fresh.forEach(function (k) { was[k] = 1; }); if (fresh.length) sp.setProperty(dk, JSON.stringify(was));
  if (fresh.length && lc_(C.BOOK_POST_BETS) !== 'false') {
    const paid = open.filter(function (b) { return b.Status === 'Won' && /:yes$/.test(b.Pick); });
    const won = paid.map(function (b) { const p = DAY_PROPS.find(function (x) { return x.key === String(b.Pick).split(':')[0]; }); return [norm_(b.Bettor), (p ? p.q : 'Daily prop') + ': YES', '+' + cb_(b.Profit)]; });
    if (!(bookLook_(C) && (!won.length || receiptOut_({ title: 'IT HAPPENED!', right: 'TODAY', rows: won.slice(0, 8), more: won.length > 8 ? 'and ' + (won.length - 8) + ' more' : '' }))))
    postBook_('🎲 **It happened!** ' + fresh.map(function (k) { const p = DAY_PROPS.find(function (x) { return x.key === k; }); return p ? p.q : k; }).join(' · ') +
      (paid.length ? '\n💸 YES bets cash: ' + paid.map(function (b) { return '**' + esc_(b.Bettor) + '** +' + cb_(b.Profit); }).join(', ') : '') + '\n-# That prop is off the board for the rest of today.');
  }
  // 1b) ⚾ v4.01 home run total: OVER cashes once passed; everything settles at midnight
  try { const hb = bt.rows.filter(function (b) { return b.Market === 'DHR' && b.Status === 'Open'; });
    if (hb.length) { const G = hrGames_(C), H = hrFill_(G, 10), byD = {};
      hb.forEach(function (b) { const d = String(b.ChallengeID).slice(4); (byD[d] = byD[d] || []).push(b); });
      Object.keys(byD).forEach(function (d) { const end = dayMidnight_(d), closed = now_() >= end, T = hrDay_(C, d, end, G, H);
        if (closed && T.miss && hrOk_() && now_() - end < 3 * 3600e3) return;   // give unread boxes a few hours after midnight
        const paid = [];
        byD[d].forEach(function (b) { const k = String(b.Pick).split(':'), L = Number(k[1]);
          if (k[0] === 'over' && T.hr > L) { payBet_(bt, b, 'Won'); paid.push(b); }
          else if (closed) payBet_(bt, b, (k[0] === 'over' ? T.hr > L : T.hr < L) ? 'Won' : 'Lost'); });
        const hw = byD[d].filter(function (b) { return b.Status === 'Won'; }).map(function (b) { const k = String(b.Pick).split(':'); return [norm_(b.Bettor), k[0].toUpperCase() + ' ' + k[1] + ' home runs', '+' + cb_(b.Profit)]; });
        if (bookLook_(C) && (!hw.length || receiptOut_({ title: 'HOME RUN TOTAL', right: T.hr + ' HIT', rows: hw.slice(0, 8), more: hw.length > 8 ? 'and ' + (hw.length - 8) + ' more' : '' }))) return;
        if (closed && lc_(C.BOOK_POST_BETS) !== 'false') postBook_('⚾ **Home runs in Hill games (' + d + '):** ' + T.hr + ' in ' + T.n + ' game' + (T.n === 1 ? '' : 's') + (T.miss ? ' (' + T.miss + ' box score' + (T.miss === 1 ? '' : 's') + ' unreadable, left out)' : '') + '. ' + byD[d].length + ' bet(s) settled.');
        else if (paid.length && lc_(C.BOOK_POST_BETS) !== 'false') postBook_('⚾ **' + T.hr + ' home runs on the Hill today:** OVER cashes! ' + paid.map(function (b) { return '**' + esc_(b.Bettor) + '** +' + cb_(b.Profit); }).join(', '));
      }); }
    // the count passed today's line: re-set the line now (an OVER that has already won is never on the board)
    const B1 = dayBook_(); if (B1 && B1.day === today && B1.hr) { const G1 = hrGames_(C), T1 = hrDay_(C, today, null, G1, hrFill_(G1, 10)); if (T1.hr > B1.hr.line) force = true; }
  } catch (e) { log_('system', 'HR settle error', String(e)); }
  // 2) 🌙 Ace at midnight for any finished day
  const aceOpen = bt.rows.filter(function (b) { return b.Market === 'DACE' && b.Status === 'Open'; });
  const byDay = {}; aceOpen.forEach(function (b) { const d = String(b.ChallengeID).slice(4); if (d < today) (byDay[d] = byDay[d] || []).push(b); });
  Object.keys(byDay).forEach(function (d) {
    const mid = dayMidnight_(d), season = String(C.SEASON);
    const r = readTable_(SHEETS.REIGNS).rows.filter(function (x) { return String(x.Season) === season && new Date(x.Start) < mid && (!x.End || new Date(x.End) >= mid); }).pop();
    const who = r ? lc_(r.Email) : '', B = byDay[d], book = dayBook_(), names = {};
    ((book && book.day === d ? book.ace : []) || []).forEach(function (x) { names[x.email] = 1; });
    let won = 0;
    B.forEach(function (b) { const hit = b.Pick === who || (b.Pick === 'field' && who && !names[who]); payBet_(bt, b, hit ? 'Won' : 'Lost'); if (hit) won++; });
    const aw = B.filter(function (b) { return b.Status === 'Won'; }).map(function (b) { return [norm_(b.Bettor), r && b.Pick !== 'field' ? norm_(r.Discord) : 'Anyone else', '+' + cb_(b.Profit)]; });
    const card = r ? aceClub_(players_(), who) : null;
    if (bookLook_(C) && (!aw.length || receiptOut_({ title: 'ACE AT MIDNIGHT', right: 'PAID', card: card, sub: card ? 'Had the mound at midnight' : r ? norm_(r.Discord) + ' had the mound' : '', rows: aw.slice(0, 8), more: aw.length > 8 ? 'and ' + (aw.length - 8) + ' more' : '', left: B.length - aw.length ? (B.length - aw.length) + ' ticket' + (B.length - aw.length === 1 ? '' : 's') + ' torn up' : '' }))) return;
    if (lc_(C.BOOK_POST_BETS) !== 'false') postBook_('🌙 **Ace at midnight (' + d + '):** ' + (r ? esc_(r.Discord) + ' (' + esc_(r.Club) + ')' : 'nobody') + '. ' + B.length + ' bet(s), ' + won + ' winner(s).');
  });
  // 3) roll or refresh the book
  const B0 = dayBook_();
  if (force || !B0 || B0.day !== today || now_() - new Date(B0.at) > 55 * 60e3) {
    const nb = makeDayBook_(C);
    if (B0 && B0.day === today) sp.setProperty('DAY_BOOK_PREV', JSON.stringify(B0)); else sp.deleteProperty('DAY_BOOK_PREV');
    sp.setProperty('DAY_BOOK', JSON.stringify(nb));
    if ((!B0 || B0.day !== today)) sp.deleteProperty('DAY_POSTED');
    refreshFormChoices();
  }
  // 4) morning board post (first run after 8 AM)
  const hr = Number(Utilities.formatDate(now_(), 'America/Denver', 'H'));
  if (bookLook_(C)) { try { bookBoard_(C); } catch (e) { log_('system', 'ERROR (🎰 live board)', String(e && e.stack || e)); } }
  else if (hr >= 8 && sp.getProperty('DAY_POSTED') !== today) { sp.setProperty('DAY_POSTED', today); try { postBook_(dayBoardText_(dayBook_())); } catch (e) { } }
  try { pothTick_(C, dayBook_()); } catch (e) { log_('system', 'Prop of the Hour error', String(e)); }
  try { lastCallTick_(C, dayBook_()); } catch (e) { log_('system', 'Last call error', String(e)); }
}
function dayBoardText_(B) {
  if (!B) return '';
  const D = dayDecided_(B);
  return '## 🌙 Today\'s board · ' + Utilities.formatDate(new Date(B.ends.replace(/T.*/, 'T12:00:00Z')), 'America/Denver', 'EEE MMM d') + '\n' +
    '**Who\'s the Ace at midnight?**\n' + B.ace.map(function (r) { return '> ' + (r.hold ? '♠ ' : r.email === 'field' ? '🎲 ' : '#' + r.rank + ' ') + '**' + esc_(r.name) + '** ' + fmtOdds_(r.odds) + (r.hold ? ' (holds)' : ''); }).join('\n') +
    '\n**🎲 Fun props (YES / NO)**\n' + B.props.map(function (p) { return '> ' + p.q + ': ' + (D[p.key] ? '✅ already hit' : 'YES ' + fmtOdds_(p.yes) + ' · NO ' + fmtOdds_(p.no)); }).join('\n') +
    '\n🎟️ **Daily free bet:** stake 0 on any bet (' + cb_(FREE_BET) + ', nothing to lose). 🎯 A boosted **Prop of the Hour** drops in the Hill feed every hour, 8 AM – 10 PM.' +
    '\n🎰 Bet in one tap on the **Bet Board**: <https://smallball.club/hill/bets/> (or the Master Form / `/bet`)' +
    '\n-# Props only count games charged after your bet. YES pays the moment it happens, NO pays at midnight. Odds move every hour.';
}

// ───────────────────────────── ⚾ Player props (box scores; needs 🔑 Connect SmallBall) ─────────────────────────────
// When a charge's line opens: the two best home run bats on each club "to homer" and each pitcher "to strike out
// N+". Odds from career numbers. Settled from SmallBall's box score; refunded if the box can't be read.
function sbAuthed_(path) {
  const sp = PropertiesService.getScriptProperties(), ck = sp.getProperty('SB_COOKIE');
  if (!ck || sp.getProperty('SB_BAD')) return null;
  const r = UrlFetchApp.fetch('https://play.smallball.com' + path, { muteHttpExceptions: true, headers: { Accept: 'application/json', Cookie: ck } });
  const code = r.getResponseCode();
  if (code === 401 || code === 403) { sp.setProperty('SB_BAD', String(Date.now())); log_('system', 'SmallBall login expired', 'Player props and star checks are off until you reconnect (🔑 Connect SmallBall).'); return null; }
  return code === 200 ? JSON.parse(r.getContentText()) : null;
}
function lineup_(clubId) {
  const d = sbAuthed_('/teams/' + encodeURIComponent(norm_(clubId).replace(/\D/g, '')) + '/profile'); if (!d || !d.roster) return null;
  const ro = d.roster, at = function (i) { return ro.find(function (r) { return r.slot === i; }) || ro[i]; };
  const fp = d.field_pos || [], bo = d.batting_order || [];
  const bats = bo.map(function (k) { return at(fp[k]); }).filter(Boolean), P = at(fp[0]);
  return { bats: bats, pitcher: P };
}
function propsMake_(c, ch, df, C) {
  const vig = 1 + (Number(C.BOOK_VIG) || 0), out = [];
  const A = lineup_(ch.ClubID), H = lineup_(df.ClubID); if (!A || !H) return [];
  const hrP = function (b) { const k = b.career || {}, ab = num_(k.at_bats), hr = num_(k.home_runs); return ab >= 30 ? 1 - Math.pow(1 - hr / ab, 4.2) : 0; };
  [[A, ch, 'away'], [H, df, 'home']].forEach(function (x) {
    x[0].bats.slice().sort(function (a, b) { return hrP(b) - hrP(a); }).slice(0, 2).forEach(function (b) {
      const p = hrP(b); if (p < 0.05) return;
      out.push({ k: 'hr:' + b.player_id, side: x[2], label: '⚾ ' + norm_(b.name) + ' (' + norm_(x[1].Club) + ') homers', odds: american_(p * vig) });
    });
  });
  [[A, H, ch, 'away'], [H, A, df, 'home']].forEach(function (x) {
    const P = x[0].pitcher; if (!P) return;
    const rate = x[1].bats.reduce(function (s, b) { const k = b.career || {}, ab = num_(k.at_bats); return s + (ab >= 20 ? num_(k.strikeouts) / ab : 0.2); }, 0) / Math.max(1, x[1].bats.length);
    const mu = rate * 36, N = Math.max(3, Math.floor(mu) + 1);
    let cdf = 0, t = Math.exp(-mu); for (let i = 0; i < N; i++) { cdf += t; t *= mu / (i + 1); }
    out.push({ k: 'k' + N + ':' + x[3], side: x[3], label: '🔥 ' + norm_(P.name) + ' (' + norm_(x[2].Club) + ') strikes out ' + N + '+', odds: american_((1 - cdf) * vig) });
  });
  return out;
}
function propsAll_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('PROPS') || '{}'); } catch (e) { return {}; } }
function propsFor_(cid) { return propsAll_()[cid] || []; }
function propsOpen_(c, ch, df, C) {
  try {
    const list = propsMake_(c, ch, df, C); if (!list.length) return '';
    const all = propsAll_(), keep = {}; Object.keys(all).slice(-12).forEach(function (k) { keep[k] = all[k]; }); keep[c.ID] = list;
    PropertiesService.getScriptProperties().setProperty('PROPS', JSON.stringify(keep));
    return '\n⚾ **Props:** ' + list.map(function (p) { return p.label.replace(/ \([^)]*\)/, '') + ' ' + fmtOdds_(p.odds); }).join(' · ');
  } catch (e) { log_('system', 'Props error', String(e)); return ''; }
}
function propsSettle_(c, bt, open) {
  const mine = open.filter(function (b) { return b.Market === 'PROP'; }); if (!mine.length) return 0;
  let box = null; try { if (norm_(c.GameID)) box = sbAuthed_('/games/' + encodeURIComponent(norm_(c.GameID))); } catch (e) { }
  const P = box && box.result && box.result.players, RO = box && box.rosters;
  mine.forEach(function (b) {
    if (!P || !RO) return payBet_(bt, b, 'Void');
    const k = String(b.Pick);
    if (/^hr:/.test(k)) { const s = P[k.slice(3)]; return payBet_(bt, b, s ? (num_(s.hr) >= 1 ? 'Won' : 'Lost') : 'Void'); }
    const m = /^k(\d+):(away|home)$/.exec(k); if (!m) return payBet_(bt, b, 'Void');
    const opp = m[2] === 'away' ? 'home' : 'away', ids = (RO[opp] && RO[opp].player_ids) || [];
    const ks = ids.reduce(function (s, id) { return s + num_((P[id] || {}).k); }, 0);
    payBet_(bt, b, ks >= Number(m[1]) ? 'Won' : 'Lost');
  });
  return mine.length;
}

// ───────────── 🎯 Prop of the Hour · 🎟️ daily free bet · ⏰ last call · 🔗 one-tap bet links ─────────────
const FREE_BET = 250, POTH_BOOST = 1.25;
// Boosts the payout by 25%: a +200 becomes +250, a −150 becomes −120.
function boostOdds_(o) { o = Number(o); const dec = o > 0 ? 1 + o / 100 : 1 + 100 / Math.abs(o), d2 = 1 + (dec - 1) * POTH_BOOST; const a = d2 >= 2 ? (d2 - 1) * 100 : -100 / (d2 - 1); return Math.round(a / 5) * 5; }
function pothCur_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('POTH') || 'null'); } catch (e) { return null; } }
function pothLive_() { const P = pothCur_(); return P && now_() < new Date(P.until) ? P : null; }
// A link that opens the Master Form with the bet already picked (stake left for them).
function betLinkInfo_(C) {
  const sp = PropertiesService.getScriptProperties();
  try { const c = JSON.parse(sp.getProperty('PREFILL_BET') || 'null'); if (c && c.formId === norm_(C.FORM_ID) && c.action && c.bet) return c; } catch (e) { }
  try {
    const form = FormApp.openById(C.FORM_ID), items = form.getItems();
    const act = items.find(function (i) { return i.getTitle() === Q.ACTION; }), bi = items.find(function (i) { return i.getTitle() === Q.BET; });
    if (!act || !bi) return null;
    const ch = bi.asListItem().getChoices()[0].getValue();
    const url = form.createResponse().withItemResponse(act.asMultipleChoiceItem().createResponse(ACTIONS.BET)).withItemResponse(bi.asListItem().createResponse(ch)).toPrefilledUrl();
    const ent = {}; url.replace(/entry\.(\d+)=([^&]*)/g, function (m, id, v) { ent[decodeURIComponent(v.replace(/\+/g, ' '))] = 'entry.' + id; return m; });
    const info = { formId: norm_(C.FORM_ID), url: url.split('?')[0], action: ent[ACTIONS.BET] || '', bet: ent[ch] || '', actionVal: ACTIONS.BET };
    if (info.action && info.bet) sp.setProperty('PREFILL_BET', JSON.stringify(info));
    return info;
  } catch (e) { return null; }
}
function betLink_(C, label) { const i = betLinkInfo_(C); return i && i.action && i.bet ? i.url + '?usp=pp_url&' + i.action + '=' + encodeURIComponent(ACTIONS.BET) + '&' + i.bet + '=' + encodeURIComponent(label) : ''; }
function pothChoices_() { const P = pothLive_(); return P ? [{ label: P.label, market: P.market, pick: P.pick, odds: P.odds, poth: true }] : []; }
// Each hour 8 AM – 10 PM Mountain: one daily bet, 25% better odds, until the top of the next hour.
function pothTick_(C, B) {
  if (!B) return;
  const sp = PropertiesService.getScriptProperties(), t = now_(), hr = Number(Utilities.formatDate(t, 'America/Denver', 'H'));
  const key = B.day + ':' + hr;
  if (hr < 8 || hr > 22 || sp.getProperty('POTH_HOUR') === key) return;
  sp.setProperty('POTH_HOUR', key);
  const dead = dayDecided_(B), cand = [];
  B.props.forEach(function (p) { if (!dead[p.key]) { const yes = Number(p.yes) > 0; cand.push({ market: 'DPROP', pick: p.key + (yes ? ':yes' : ':no'), odds: yes ? p.yes : p.no, desc: p.q + ': ' + (yes ? 'YES' : 'NO') }); } });
  if (!titleLive_()) B.ace.forEach(function (r) { if (!r.hold && r.email !== 'field') cand.push({ market: 'DACE', pick: r.email, odds: r.odds, desc: '🌙 ' + r.name + ' is the Ace at midnight' }); });
  if (!cand.length) return;
  const prev = pothCur_(), pick = cand[(hr * 7 + Number(B.day.slice(-2))) % cand.length];
  const until = new Date(Math.min(dayMidnight_(B.day).getTime(), new Date(Utilities.formatDate(t, 'America/Denver', "yyyy-MM-dd'T'HH:00:00XXX")).getTime() + 3600e3));
  const boosted = boostOdds_(pick.odds);
  const P = { day: B.day, label: '🎯 PROP OF THE HOUR · ' + pick.desc + ' (' + fmtOdds_(boosted) + ')', desc: pick.desc, market: pick.market, pick: pick.pick, odds: boosted, orig: pick.odds, until: until.toISOString(), bets: [] };
  sp.setProperty('POTH', JSON.stringify(P));
  refreshFormChoices();
  let recap = '';
  if (prev && prev.bets && prev.bets.length) {
    const bt = readTable_(SHEETS.BETS).rows.filter(function (b) { return prev.bets.indexOf(b.BetID) >= 0; });
    const won = bt.filter(function (b) { return b.Status === 'Won'; }), open = bt.filter(function (b) { return b.Status === 'Open'; });
    recap = '-# Last hour: ' + esc_(prev.desc) + ' · ' + bt.length + ' bet(s) · ' + (won.length ? '✅ ' + won.map(function (b) { return esc_(b.Bettor) + ' +' + b.Profit; }).join(', ') : open.length ? '⏳ still riding' : '❌ no winners') + '\n';
  }
  const link = betLink_(C, P.label);
  const pp = newsPic_('poth', { title: 'PROP OF THE HOUR', right: 'Boosted odds', big: pick.desc, plate: ['was ' + fmtOdds_(pick.odds), fmtOdds_(boosted)] });
  const where = /^false$/i.test(norm_(C.POTH_IN_BOOK)) ? '' : 'book';
  if (pp) post_(recap + '## 🎯 Prop of the Hour\nEnds ' + rel_(until) + ' · 🎟️ stake **0** to use your free bet (' + cb_(FREE_BET) + ')' + (link ? '\n👉 **[Bet it now](<' + link + '>)**' : '') + pp, where);
  else post_(recap + '## 🎯 Prop of the Hour\n**' + esc_(pick.desc) + '**\n~~' + fmtOdds_(pick.odds) + '~~ → **' + fmtOdds_(boosted) + '** boosted · ends ' + ts_(until) +
    '\n🎟️ Stake **0** to use your daily free bet (' + cb_(FREE_BET) + ', nothing to lose).' + (link ? '\n👉 **[Bet it now](<' + link + '>)**' : ''), where);
}
// ⏰ 9 PM and 11 PM Mountain: last call on today's board.
function lastCallTick_(C, B) {
  if (!B) return;
  const sp = PropertiesService.getScriptProperties(), hr = Number(Utilities.formatDate(now_(), 'America/Denver', 'H'));
  if (hr !== 21 && hr !== 23) return;
  const key = 'LASTCALL_' + B.day + '_' + hr; if (sp.getProperty(key)) return; sp.setProperty(key, '1');
  if (bookLook_(C)) { if (hr === 21) bookSay_('⏰ **Last call.** Today\'s board closes at midnight Mountain, ' + rel_(dayMidnight_(B.day)) + '.\n🎟️ So does today\'s free bet (' + cb_(FREE_BET) + '). 👉 [Bet Board](https://smallball.club/hill/bets/)'); return; }
  const D = dayDecided_(B), open = B.props.filter(function (p) { return !D[p.key]; });
  const top = B.ace.slice(0, 4).map(function (r) { return (r.hold ? '♠ ' : '') + esc_(r.name) + ' ' + fmtOdds_(r.odds); }).join(' · ');
  postBook_('## ⏰ Last call · ' + (hr === 21 ? '3 hours' : '1 hour') + ' left on today\'s board\n' +
    (open.length ? open.map(function (p) { return '> ' + p.q + ': YES ' + fmtOdds_(p.yes) + ' · NO ' + fmtOdds_(p.no); }).join('\n') + '\n' : '') +
    (top && !titleLive_() ? '🌙 **Ace at midnight:** ' + top + '\n' : '') +
    '🎟️ Haven\'t used today\'s free bet? Stake **0**. It\'s gone at midnight.');
}
// 🎟️ The daily free bet works on any sportsbook bet: stake 0 → a FREE_BET stake that costs nothing if it loses.
// Returns the stake to use and whether it's the free one (bankroll checks are skipped for it).
function stakeFor_(sub, me, stake) {
  if (norm_(sub.f[Q.STAKE]) !== '0') {
    if (!(stake >= 1)) fail_('Enter a stake of at least 1 Club Buck (or 0 for your daily 🎟️ free bet).');
    return { stake: stake, free: false };
  }
  if (freeBetUsed_(me.Email, denverDay_(now_()))) fail_('You already used today\'s 🎟️ free bet. A new one is waiting after midnight.');
  return { stake: FREE_BET, free: true };
}
function freeBetUsed_(email, day) {
  const a = lc_(acct_(email));
  return readTable_(SHEETS.BETS).rows.some(function (b) { return /^FB-/.test(b.BetID) && lc_(acct_(b.Email)) === a && denverDay_(new Date(b.Placed)) === day; });
}

function futChoices_() {
  const f = futures_(); if (!f) return [];
  return f.rows.map(function (x) { return { label: '♠️ FUTURES · ' + x.name + ' finishes Season as the Ace (' + fmtOdds_(x.odds) + ')', market: 'FUT', pick: x.email, odds: x.odds, name: x.name }; });
}
// At the season close: pay the futures on the club that ended up on the mound.
function settleFutures_(C) {
  const pt = players_(), ace = ace_(pt), winner = ace ? lc_(ace.Email) : '';
  const bt = readTable_(SHEETS.BETS);
  bt.rows.forEach(function (b) {
    if (b.Market !== 'FUT' || b.Status !== 'Open' || String(b.Season) !== String(C.SEASON)) return;
    b.Status = lc_(b.Pick) === winner ? 'Won' : 'Lost';
    b.Profit = b.Status === 'Won' ? profit_(num_(b.Stake), b.Odds) : /^FB-/.test(b.BetID) ? 0 : -num_(b.Stake);
    writeRow_(bt, b);
  });
}
// ───────────────────────────── 📈 SmallBall season futures (v4.29) ─────────────────────────────
// Lines on SmallBall's own Pro League season, made by the Season Futures robot in the repo (scripts/season-futures.mjs →
// docs/fantasy/futures.json: markets[].lines[] {id, q, odds}, results {id: won|lost|void}, past {season, results}).
// Offered only while the robot says open, before its lock time, and when that SmallBall season ends before this Hill
// season does (a bet always settles in the wallet season it was placed in). Bet rows: Market SFUT, Pick = line id.
function sfutBoard_(fresh) {
  let t = null, c = null;
  try { c = CacheService.getScriptCache(); if (!fresh) t = c.get('SFUT_JSON'); } catch (e) { }
  if (!t) {
    const repo = norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools';
    const r = UrlFetchApp.fetch('https://raw.githubusercontent.com/' + repo + '/main/docs/fantasy/futures.json?t=' + Date.now(), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return null;
    t = r.getContentText();
    try { if (t.length < 95000) c.put('SFUT_JSON', t, 600); } catch (e) { }
  }
  try { return JSON.parse(t); } catch (e) { return null; }
}
function sfutChoices_() {
  const C = cfg_();
  if (!bookOn_(C) || lc_(C.SEASON_FUTURES) === 'false') return [];
  const F = sfutBoard_(); if (!F || !F.open || !(Date.parse(F.lockAt) > now_().getTime())) return [];
  const end = seasonEnd_(C); if (!end || !(Date.parse(F.closes) < end.getTime())) return [];
  const out = [];
  (F.markets || []).forEach(function (m) {
    (m.lines || []).forEach(function (x) {
      out.push({ label: '📈 SEASON · ' + x.q + ' (' + fmtOdds_(x.odds) + ')', market: 'SFUT', pick: x.id, odds: Number(x.odds), q: x.q, season: F.season });
    });
  });
  return out;
}
function doSfutBet_(sub, C, me, label, stake) {
  const f = sfutChoices_().find(function (o) { return o.label === label; });
  if (!f) fail_('That season line has moved or closed since you loaded it. Reload and pick again.');
  const sf = stakeFor_(sub, me, stake); stake = sf.stake;
  if (!sf.free) { const br = bankrolls_(C), have = (lc_(me.Email) in br.bank) ? br.bank[lc_(me.Email)] : br.base;
    if (stake > have) fail_('You only have ' + have + ' Club Bucks available.'); }
  const bt = readTable_(SHEETS.BETS);
  appendObj_(SHEETS.BETS, { BetID: (sf.free ? 'FB-' : 'B-') + pad_(bt.rows.length + 1), Placed: now_(), Season: C.SEASON, Email: me.Email, Bettor: norm_(me.Discord),
    ChallengeID: 'SFUT-' + f.season, Market: 'SFUT', Pick: f.pick, Odds: f.odds, Stake: stake, Status: 'Open', Profit: '' });
  log_(sub.email, 'Bet', 'Season futures ' + f.pick + ' ' + f.odds + ' x' + stake);
  if (lc_(C.BOOK_POST_BETS) !== 'false') betAnnounce_(me.Discord, stake, f.q, f.odds, '📈 SmallBall Season ' + f.season + ' futures', false);
}
// Hourly: pay any open season-futures bet the robot has a result for.
function sfutSettle_() {
  const open = readTable_(SHEETS.BETS).rows.some(function (b) { return b.Market === 'SFUT' && b.Status === 'Open'; });
  if (!open) return;
  const F = sfutBoard_(true); if (!F) return;
  const res = Object.assign({}, (F.past && F.past.results) || {}, F.results || {});
  if (!Object.keys(res).length) return;
  const bt = readTable_(SHEETS.BETS), paid = [];
  bt.rows.forEach(function (b) {
    if (b.Market !== 'SFUT' || b.Status !== 'Open') return;
    const r = res[b.Pick]; if (!r) return;
    if (r === 'void') { b.Status = 'Void'; b.Profit = 0; }
    else {
      b.Status = r === 'won' ? 'Won' : 'Lost';
      b.Profit = b.Status === 'Won' ? profit_(num_(b.Stake), b.Odds) : /^FB-/.test(b.BetID) ? 0 : -num_(b.Stake);
      if (b.Status === 'Won') paid.push(b);
    }
    writeRow_(bt, b);
  });
  if (!paid.length) return;
  log_('system', 'Season futures paid', paid.length + ' winning bets');
  const lineQ = {}; [F, { markets: [] }].forEach(function (x) { (x.markets || []).forEach(function (m) { (m.lines || []).forEach(function (l) { lineQ[l.id] = l.q; }); }); });
  if (lc_(cfg_().BOOK_POST_BETS) === 'false') return;
  if (bookLook_(cfg_()) && receiptOut_({ title: 'SEASON FUTURES', right: 'PAID', rows: paid.slice(0, 8).map(function (b) { return [norm_(b.Bettor), lineQ[b.Pick] || String(b.Pick), '+' + cb_(num_(b.Profit))]; }), more: paid.length > 8 ? 'and ' + (paid.length - 8) + ' more' : '' })) return;
  postBook_('## 📈 SmallBall season futures paid\n' + paid.slice(0, 15).map(function (b) {
    return '> ' + esc_(b.Bettor) + ' · ' + (lineQ[b.Pick] ? esc_(lineQ[b.Pick]) : b.Pick) + ' ' + fmtOdds_(b.Odds) + ' · **+' + cb_(Number(b.Profit).toLocaleString()) + '**';
  }).join('\n') + (paid.length > 15 ? '\n-# and ' + (paid.length - 15) + ' more' : '') + '\n📊 Next season\'s lines: <https://smallball.club/fantasy/futures/>');
}

function adminRunFutures() { withUi_(function () { futuresTick_(true); potTick_(true); dayTick_(true); return 'Futures, the daily book and matchup lines updated.'; }); }
function adminPostDayBoard() { withUi_(function () { dayTick_(true); const C = cfg_(); if (bookLook_(C) && bookBoard_(C, true)) return 'Today\'s board posted.'; postBook_(dayBoardText_(dayBook_())); return 'Today\'s board posted.'; }); }

// Sample data for a preview of the board: open the board URL with ?demo=1 on the end. Made-up clubs; nothing is saved.
function demoBoard_() {
  const now = Date.now(), H = 3600e3, D = 24 * H, iso = function (ms) { return new Date(ms).toISOString(); };
  const L = [['Bo Knows', 'Bayou Bombers', 14, 6], ['Cy Young Again', 'Cactus Cyclones', 12, 7], ['Dee Gee', 'Desert Gila', 11, 9], ['Moose', 'Moose Lodge 9', 9, 8],
    ['Lefty Lou', 'Louisville Sluggers', 8, 10], ['Tater Tot', 'Idaho Spuds', 7, 9], ['Rook', 'Rookie Mistakes', 4, 11], ['Pine Tar', 'Pine Tar Pirates', 3, 12]];
  return {
    formLink: 'https://tinyurl.com/holdthehillsb', season: 1, updated: iso(now), seasonStart: iso(now - 9 * D), seasonEnd: iso(now + 18 * D), seasonClosed: false, prizes: 'SmallBall Tickets and pictures of dogs',
    moundOpenTo: 2, daily: [10, 5, 4, 3, 2, 2, 1, 1, 1, 1, 1],
    ace: { name: 'Slip', club: 'Terrapin Station', clubId: '8897', rank: 0, w: 16, l: 4, defenses: 4, reigns: 2, best: 150, pts: 190, reign: 3, since: iso(now - 4 * D), rdef: 4, rpts: 150, next: 160, revenge: false },
    ladder: L.map(function (x, i) { return { name: x[0], club: x[1], rank: i + 1, w: x[2], l: x[3], defenses: 0, reigns: 0, best: 0, pts: 0 }; }),
    charges: [{ type: 'Title', ch: 'Bo Knows', df: 'Slip', created: iso(now - 4 * 60e3), deadline: iso(now + 56 * 60e3), status: 'Waiting on the game' },
      { type: 'Ladder', ch: 'Tater Tot', df: 'Dee Gee', created: iso(now - 30 * 60e3), deadline: iso(now + 30 * 60e3), status: 'Game reported' }],
    matches: [
      { date: iso(now - 3 * H), type: 'Title', w: 'Slip', l: 'Cy Young Again', wr: 6, lr: 3, outcome: 'Defense #4 (+80)', pts: 80, game: '7731' },
      { date: iso(now - 6 * H), type: 'Ladder', w: 'Bo Knows', l: 'Dee Gee', wr: 9, lr: 4, outcome: 'Bo Knows takes #1', pts: 0, game: '7702' },
      { date: iso(now - 9 * H), type: 'Ladder', w: 'Moose', l: 'Lefty Lou', wr: 5, lr: 4, outcome: 'Moose takes #4', pts: 0, game: '7688' },
      { date: iso(now - 14 * H), type: 'Ladder', w: 'Lefty Lou', l: 'Rook', wr: 3, lr: 1, outcome: 'Won by 2, needed 3+: no change', pts: 0, game: '7650' },
      { date: iso(now - D), type: 'Title', w: 'Slip', l: 'Bo Knows', wr: 4, lr: 4, outcome: 'Tie: Slip holds', pts: 0, game: '7611' },
      { date: iso(now - 1.4 * D), type: 'Title', w: 'Slip', l: 'Dee Gee', wr: 7, lr: 2, outcome: 'Defense #3 (+40)', pts: 40, game: '7580' }],
    reigns: [{ n: 3, name: 'Slip', club: 'Terrapin Station', start: iso(now - 4 * D), end: '', defenses: 4, pts: 150, endedBy: '', revenge: false },
      { n: 2, name: 'Cy Young Again', club: 'Cactus Cyclones', start: iso(now - 7 * D), end: iso(now - 4 * D), defenses: 2, pts: 30, endedBy: 'Slip', revenge: false },
      { n: 1, name: 'Slip', club: 'Terrapin Station', start: iso(now - 9 * D), end: iso(now - 7 * D), defenses: 1, pts: 10, endedBy: 'Cy Young Again', revenge: false }],
    revenge: null,
    awards: [
      { icon: '♠️', name: 'Season 1 Ace', what: 'On the mound when the season ends', who: 'Slip', club: 'Terrapin Station', value: 'On the mound' },
      { icon: '🏆', name: 'The Bench Clearer Cup', what: 'Most Brawl points all season', who: 'Slip', club: 'Terrapin Station', value: '232 pts' },
      { icon: '👑', name: 'Longest Reign', what: 'Most days on the mound in one reign', who: 'Slip', club: 'Terrapin Station', value: '4 days' },
      { icon: '🛡️', name: 'Iron Mound', what: 'Most title defenses in one reign', who: 'Slip', club: 'Terrapin Station', value: '4 defenses' },
      { icon: '📈', name: 'Biggest Climber', what: 'Most spots climbed from their lowest spot', who: 'Bo Knows', club: 'Bayou Bombers', value: '+6 spots' },
      { icon: '💥', name: 'Haymaker', what: 'Biggest winning margin', who: 'Bo Knows', club: 'Bayou Bombers', value: 'won by 5 (9-4)' },
      { icon: '🥊', name: 'Brawler', what: 'Most charges thrown, win or lose', who: 'Tater Tot', club: 'Idaho Spuds', value: '9 charges' },
      { icon: '💰', name: 'The Sharp', what: 'Biggest Club Bucks bankroll (sportsbook)', who: 'Moose', club: 'Moose Lodge 9', value: '₵16,450' }],
    cup: [{ name: 'Slip', club: 'Terrapin Station', pts: 232 }, { name: 'Cy Young Again', club: 'Cactus Cyclones', pts: 96 }, { name: 'Bo Knows', club: 'Bayou Bombers', pts: 44 },
      { name: 'Dee Gee', club: 'Desert Gila', pts: 31 }, { name: 'Moose', club: 'Moose Lodge 9', pts: 18 }],
    futures: { at: iso(now), rows: [{ name: 'Slip', club: 'Terrapin Station', rank: 0, pct: 38.4, odds: 160, move: -4.1 }, { name: 'Bo Knows', club: 'Bayou Bombers', rank: 1, pct: 21.7, odds: 340, move: 6.2 },
      { name: 'Cy Young Again', club: 'Cactus Cyclones', rank: 2, pct: 14.9, odds: 540, move: -1.3 }, { name: 'Dee Gee', club: 'Desert Gila', rank: 3, pct: 9.8, odds: 875, move: -0.6 },
      { name: 'Moose', club: 'Moose Lodge 9', rank: 4, pct: 6.6, odds: 1355, move: 1.1 }, { name: 'Lefty Lou', club: 'Louisville Sluggers', rank: 5, pct: 4.1, odds: 2235, move: 0 },
      { name: 'Tater Tot', club: 'Idaho Spuds', rank: 6, pct: 2.9, odds: 3195, move: 0.4 }, { name: 'Rook', club: 'Rookie Mistakes', rank: 7, pct: 1.0, odds: 9470, move: -0.2 }] },
    bookOn: true,
    bookOpen: [{ id: 'C-0042', away: 'Bo Knows', home: 'Slip', aml: -115, hml: -105, fav: 'away', frl: 130, drl: -155, total: 8.5, ou: -110, closes: iso(now + 6 * 60e3) }],
    bank: [{ name: 'Moose', bank: 1645 }, { name: 'Bo Knows', bank: 1310 }, { name: 'Lefty Lou', bank: 1120 }, { name: 'Slip', bank: 960 }, { name: 'Rook', bank: 415 }],
    book: { base: 1000,
      hits: [{ name: 'Moose', what: 'Moose to win', odds: 210, profit: 420 }, { name: 'Bo Knows', what: 'Bo Knows −1.5', odds: 130, profit: 195 },
        { name: 'Lefty Lou', what: 'Over 8.5', odds: -110, profit: 90 }],
      bettors: [
        { name: 'Moose', bank: 1645, w: 5, l: 2, p: 0, open: [{ what: 'Under 8.5', game: 'C-0042', odds: -110, stake: 200, toWin: 181 }],
          done: [{ what: 'Moose to win', game: 'C-0039', odds: 210, stake: 200, res: 'Won', profit: 420 }, { what: 'Slip to win', game: 'C-0037', odds: -150, stake: 150, res: 'Won', profit: 100 },
            { what: 'Over 9.5', game: 'C-0033', odds: -110, stake: 100, res: 'Lost', profit: -100 }] },
        { name: 'Bo Knows', bank: 1310, w: 3, l: 1, p: 1, open: [{ what: 'Bo Knows to win', game: 'C-0042', odds: -115, stake: 300, toWin: 260 }],
          done: [{ what: 'Bo Knows −1.5', game: 'C-0040', odds: 130, stake: 150, res: 'Won', profit: 195 }, { what: 'Bo Knows to win', game: 'C-0035', odds: 120, stake: 100, res: 'Push', profit: 0 }] },
        { name: 'Rook', bank: 415, w: 1, l: 4, p: 0, open: [], done: [{ what: 'Rook +1.5', game: 'C-0038', odds: -160, stake: 300, res: 'Lost', profit: -300 }] }] },
  };
}

// ───────────────────────────── HtH Leaderboard (web page) ─────────────────────────────
// A live scoreboard anyone can open: Deploy → New deployment → Web app → Execute as: Me, Who has access:
// Anyone. It shows only what has already been posted publicly (a snapshot taken at every Discord post, held
// back while a result is still waiting for its game to air), and never emails. It refreshes every minute.

const BOARD_TAB = 'Board';
// 🧱 v4.17: a Sheet cell holds 50,000 characters at most and the board outgrew it (Dec 19: "Board snapshot error … more than
// the maximum of 50000 characters in a single cell" stopped the HtH Leaderboard page and the alerts). The board is kept in
// pieces down column A (A1, A2 …), joined back together to read. Old boards in A1 alone still read the same.
const BOARD_PIECE_ = 45000;
function boardRead_(sh) {
  const n = Math.max(1, sh.getLastRow());
  return sh.getRange(1, 1, n, 1).getValues().map(function (r) { return String(r[0] == null ? '' : r[0]); }).join('');
}
function boardWrite_(sh, str) {
  str = String(str);
  const parts = []; for (let i = 0; i < str.length; i += BOARD_PIECE_) parts.push([str.slice(i, i + BOARD_PIECE_)]);
  if (!parts.length) parts.push(['']);
  const last = Math.max(sh.getLastRow(), parts.length);
  const rows = parts.concat([]); while (rows.length < last) rows.push(['']);
  const rg = sh.getRange(1, 1, rows.length, 1); rg.setNumberFormat('@'); rg.setValues(rows);
}

// While BOARD_HOLD_ is on (a form submission, the 1-minute check, the hourly check), board rebuilds wait and run once at the end.
let BOARD_HOLD_ = 0, BOARD_DUE_ = false;
// v3.81: 📊 Hill games played: today, the last 7 days (Mountain days, like the daily reset) and the whole season,
// for Hold the Hill and the 🌱 Farm. Counts every Matches row with a SmallBall game ID (forfeits and voids have none).
function gamesPlayed_(C) {
  const now = now_(), days = [];
  for (let i = 6; i >= 0; i--) days.push(denverDay_(new Date(now.getTime() - i * 864e5)));
  const season = String(C.SEASON);
  const count = function () {
    const per = {}; let sea = 0;
    readTable_(SHEETS.MATCHES).rows.forEach(function (m) {
      if (!norm_(m.GameID) || !m.Date) return;
      if (String(m.Season) === season) sea++;
      const d = denverDay_(new Date(m.Date)); per[d] = (per[d] || 0) + 1;
    });
    return { per: per, season: sea };
  };
  const hill = withLad_('', count);
  let farm = null; try { if (farmReady_()) farm = withLad_('farm', count); } catch (e) { farm = null; }
  const sum = function (x) { return x ? days.reduce(function (a, d) { return a + (x.per[d] || 0); }, 0) : 0; };
  return {
    days: days.map(function (d) { return { d: d, hill: hill.per[d] || 0, farm: farm ? farm.per[d] || 0 : 0 }; }),
    today: { hill: hill.per[days[6]] || 0, farm: farm ? farm.per[days[6]] || 0 : 0 },
    week: { hill: sum(hill), farm: sum(farm) },
    season: { hill: hill.season, farm: farm ? farm.season : 0 },
    farmOn: !!farm
  };
}
function snapshotBoard_() { if (BOARD_HOLD_) { BOARD_DUE_ = true; return; } withLad_('', snapshotMain_); }
function holdBoard_() { BOARD_HOLD_++; }
function releaseBoard_() {
  BOARD_HOLD_ = Math.max(0, BOARD_HOLD_ - 1);
  if (!BOARD_HOLD_ && BOARD_DUE_) { BOARD_DUE_ = false; try { snapshotBoard_(); } catch (e) { log_('system', 'Board snapshot error', String(e)); } }
}
function snapshotMain_() {
  try {
    const ss = SpreadsheetApp.getActive();
    let sh = ss.getSheetByName(BOARD_TAB);
    if (!sh) { sh = ss.insertSheet(BOARD_TAB); sh.getRange('A1').setNumberFormat('@'); sh.hideSheet(); }
    let prev = {}; try { prev = JSON.parse(boardRead_(sh) || '{}'); } catch (e) { prev = {}; }
    const C = cfg_();
    const iso = function (d) { return d ? new Date(d).toISOString() : ''; };
    const ct = challenges_(), ptB = players_();
    const open = ct.rows.filter(function (c) { return OPEN.indexOf(c.Status) >= 0; }).map(function (c) {
      const cP = findBy_(ptB, c.Challenger), dP = findBy_(ptB, c.Defender);
      return { type: c.Type, ch: norm_(c.ChallengerName), df: norm_(c.DefenderName), chId: cP ? norm_(cP.ClubID) : '', dfId: dP ? norm_(dP.ClubID) : '', chr: cP && hasRank_(cP) ? Number(cP.Rank) : null, dfr: dP && hasRank_(dP) ? Number(dP.Rank) : null, created: iso(c.Created), deadline: iso(c.Deadline), status: c.Status === 'Started' ? 'Game reported' : c.Status === 'Review' ? 'With the commish' : 'Waiting on the game', game: c.Status === 'Started' || c.Status === 'Review' ? norm_(c.GameID) : '', need: needRuns_(c, C) };
    });
    let pending = []; try { pending = JSON.parse(PropertiesService.getScriptProperties().getProperty('POST_QUEUE') || '[]'); } catch (e) { pending = []; }
    const se = seasonEnd_(C), ss0 = seasonStart_(C);
    let bookOpen = [];
    try { if (bookOn_(C)) bookOpen = openLines_().map(function (L) { return { id: L.ChallengeID, away: L.Away, home: L.Home, aml: L.AwayML, hml: L.HomeML, fav: L.Fav, closes: iso(L.Closes), props: propsFor_(L.ChallengeID).map(function (p) { return { l: p.label, o: p.odds }; }) }; }); } catch (e) { bookOpen = []; }
    let rjs = []; try { rjs = JSON.parse(PropertiesService.getScriptProperties().getProperty('REJECTS') || '[]').filter(function (x) { return now_() - new Date(x.at) < 3600e3; }); } catch (e) { rjs = []; }
    const snap = Object.assign({}, prev, { betRule: { base: Number(C.BOOK_BANKROLL) || 10000, pct: pctOf_(C.BET_MAX_PCT, 4.2), flat: flat_(C) }, openingDay: PropertiesService.getScriptProperties().getProperty('OPENING_DAY') || '', rejects: rjs, pot: (bookOn_(C) ? potCurrent_() : []).map(function (L) { return { ch: L.ch, df: L.df, t: L.title, a: L.aml, h: L.hml, cr: L.chRank }; }), formLink: norm_(C.FORM_LINK), prefill: prefillCached_(C), bookOn: bookOn_(C), bookOpen: bookOpen, bell: (function () { const B = bellState_(C); return B.on ? { open: B.open && !B.used, answered: B.open && B.used, until: iso(B.until), soon: B.soon, next: B.soon ? iso(B.next) : '', margin: Number(C.BELL_MARGIN) || 3, shield: iso(B.shield) } : null; })(), moundOpenTo: moundOpenTo_(C), moundNextAt: (function () { try { const a = moundNextAt_(C); return a ? a.toISOString() : ''; } catch (e) { return ''; } })(), moundMax: Number(C.MOUND_OPEN_MAX) || 1, moundFirst: fmtHrs_(hrsOf_(C.MOUND_FIRST_HOURS, 4 + 1 / 3)), moundStep: fmtHrs_(hrsOf_(C.MOUND_STEP_HOURS, 4 + 1 / 3)), reach: Number(C.CHALLENGE_REACH) || 3, daily: dailyTable_(C), season: C.SEASON, seasonStart: ss0 ? ss0.toISOString() : '', seasonEnd: se ? se.toISOString() : '', seasonClosed: !!C.STATE_SEASON_CLOSED, seasonName: norm_(C.SEASON_NAME), special: isSpecial_(C), twist: (function () { const t = holidayTwist_(C); return t ? { day: t.day, icon: t.icon, name: t.name, what: t.what } : null; })(), finalBells: (function () { if (isSpecial_(C) || !(Number(C.FINAL_BELLS) > 0)) return null; let pl = null; try { pl = JSON.parse(PropertiesService.getScriptProperties().getProperty('FINAL_BELLS_' + C.SEASON) || 'null'); } catch (e) { } return { n: pl && pl.day ? pl.n : Number(C.FINAL_BELLS), min: Number(C.FINAL_BELL_MINUTES) || 45, rung: pl ? pl.rung : 0, today: !!finalBellDay_(C) }; })(), nextSeason: norm_(C.NEXT_SEASON_NAME) ? { start: (function () { const d = parseWhen_(C.NEXT_SEASON_START); return d ? d.toISOString() : ''; })(), name: norm_(C.NEXT_SEASON_NAME), special: /^yes$/i.test(norm_(C.NEXT_SEASON_SPECIAL)), then: norm_(C.THEN_SEASON_NAME), end: (function () { const d = parseWhen_(C.NEXT_SEASON_END); return d ? d.toISOString() : ''; })() } : null, prizes: norm_(C.PRIZES), updated: new Date().toISOString(), charges: open });
    if (!pending.length || !prev.ladder) {   // a result still waiting to air keeps the standings as they were
      const pt = players_();
      const HG = homegrown_(); let GI = {}; try { GI = inventory_(C); } catch (e) { }   // 🌱 Homegrown chip + 🥇 Golden Knuckles held
      const pub = function (p) { const rs = restUntil_(p.Email); return { name: norm_(p.Discord), club: norm_(p.Club), clubId: norm_(p.ClubID), opt: Number(p.Rank) > 0 ? oppLabel_(p) : '', rest: rs ? rs.toISOString() : '', rank: p.Rank, w: num_(p.Wins), l: num_(p.Losses), defenses: num_(p.Defenses), reigns: num_(p.Reigns), best: num_(p.BestReignPts), pts: num_(p.CareerPts), hg: !!HG[norm_(p.ClubID)], gk: holds_(GI, p.Email, 'golden') > 0 && !!HG[norm_(p.ClubID)], sh: (shieldUntil_(p) || '') && shieldUntil_(p).toISOString(), trap: trapOn_(p) }; };
      const ace = ace_(pt), reigns = readTable_(SHEETS.REIGNS).rows, cur = currentReign_(readTable_(SHEETS.REIGNS));
      snap.ace = ace ? Object.assign(pub(ace), cur ? { reign: cur.Reign, since: iso(cur.Start), rdef: num_(cur.Defenses), rpts: num_(cur.ReignPts), next: reward_(num_(cur.Defenses) + 1, C), revenge: cur.Revenge === 'Yes' } : {}) : null;
      snap.ladder = ladder_(pt).map(pub);
      snap.matches = readTable_(SHEETS.MATCHES).rows.slice(-15).reverse().map(function (m) {
        return { date: iso(m.Date), type: m.Type, w: norm_(m.Winner), l: norm_(m.Loser), wr: m.WinnerRuns, lr: m.LoserRuns, outcome: norm_(m.Outcome), pts: num_(m.Points), game: norm_(m.GameID) };
      });
      snap.reigns = reigns.slice().reverse().map(function (r) {
        return { n: r.Reign, name: norm_(r.Discord), club: norm_(r.Club), start: iso(r.Start), end: iso(r.End), defenses: num_(r.Defenses), pts: num_(r.ReignPts), endedBy: norm_(r.EndedBy), revenge: r.Revenge === 'Yes' };
      });
      const exAce = C.STATE_REVENGE_EX_ACE ? findBy_(pt, C.STATE_REVENGE_EX_ACE) : null;
      try { const pl = JSON.parse(PropertiesService.getScriptProperties().getProperty('PROMO_LAST') || 'null'); snap.promo = pl && Date.now() - pl.at < 72 * 3600e3 ? pl : null; } catch (e) { snap.promo = null; }   // 🌟 banner for 3 days
      snap.revenge = exAce ? { name: norm_(exAce.Discord), margin: C.STATE_REVENGE_MARGIN, until: C.STATE_REVENGE_DEADLINE ? new Date(C.STATE_REVENGE_DEADLINE).getTime() : 0 } : null;
      try {
        const aw = awards_();
        snap.awards = AWARDS.map(function (w) { const x = aw[w.key]; return { icon: w.icon, name: w.key === 'ace' ? seasonLabel_(C) + ' Ace' : w.name, what: w.what, who: x ? x.name : '', club: x ? x.club : '', value: x ? x.value : '', note: w.key === 'bleacher' ? voteNote_(C) : '' }; });
        snap.cup = aw.cupTable.map(function (x) { return { name: x.name, club: x.club, pts: x.pts }; });
        snap.bank = null;
        try { snap.games = gamesPlayed_(C); } catch (e) { snap.games = null; }
        try { snap.openBets = bookOn_(C) ? openBetsBoard_(C) : null; } catch (e) { snap.openBets = null; }
        try { snap.tourLines = bookOn_(C) ? tourLines_() : null; } catch (e) { snap.tourLines = null; }
        try { snap.wallet = walletBoard_(C); } catch (e) { snap.wallet = null; }
        try { snap.unclaimed = unclaimedOpen_(); } catch (e) { snap.unclaimed = null; }
        snap.wagers = wagerOn_(C) ? wagerBoard_(C) : null;
        try { snap.items = itemsOn_(C) ? itemBoard_(C) : null; } catch (e) { snap.items = null; }
        try { snap.streaks = itemsOn_(C) ? streakBoard_(C) : null; } catch (e) { snap.streaks = null; }
        if (bookOn_(C)) { try { const DB = dayBook_(); snap.day = DB ? { day: DB.day, at: DB.at, ends: DB.ends, props: DB.props, done: dayDecided_(DB), live: titleLive_(), ace: DB.ace.map(function (r) { return { name: r.name, club: r.club, rank: r.rank, hold: !!r.hold, field: r.email === 'field', pct: r.pct, odds: r.odds, lab: '🌙 TONIGHT · ' + (r.email === 'field' ? 'Anyone else' : r.name) + (r.hold ? ' holds the mound' : '') + ' is the Ace at midnight (' + fmtOdds_(r.odds) + ')' }; }), labs: DB.props.map(function (p) { return { y: '🎲 TODAY · ' + p.q + ': YES (' + fmtOdds_(p.yes) + ')', n: '🎲 TODAY · ' + p.q + ': NO (' + fmtOdds_(p.no) + ')' }; }), hr: DB.hr || null } : null;   /* no emails on the public board */ } catch (e) { snap.day = null; } try { const PH = pothLive_(); snap.poth = PH ? { label: PH.label, desc: PH.desc, odds: PH.odds, orig: PH.orig, until: PH.until } : null; const BL = betLinkInfo_(C); snap.betLink = BL && BL.action ? { url: BL.url, action: BL.action, actionVal: BL.actionVal, bet: BL.bet } : null; snap.freeBet = FREE_BET; snap.betOpts = betOpts_(); } catch (e) { } snap.book = null; const fu = futures_(); snap.futures = fu ? { at: fu.at, rows: fu.rows.map(function (x) { return { name: x.name, club: x.club, rank: x.rank, pct: x.pct, odds: x.odds, move: x.move }; }) } : null; }
      } catch (e) { log_('system', 'Awards error', String(e)); }
    }
    try { snap.farm = farmReady_() ? withLad_('farm', farmSnap_) : null; } catch (e) { log_('system', 'Farm board error', String(e)); }
    // 🗡️ The Ajax Assassins Rule and 🏛️ the Rafters belong to the main Hill (they had slipped into the Farm's part).
    try { snap.aar = (function () { if (isFarm_()) return null; const S = aarGet_('AAR'); if (!S) return null; const ptx = players_(), nm = function (e) { const p = findBy_(ptx, e); return p ? norm_(p.Discord) : '?'; };
      const A0 = aarCfg_(C), pot = aarPot_(S); return { phase: S.phase, need: S.need, defs: S.defs, members: S.members.map(nm), bounty: aarBounty_(S.defs, A0), alive: (S.alive || []).map(nm), pot: pot, potMin: A0.potMin, factor: S.factor || (pot >= A0.potMin ? aarFactor_(pot, A0) : 0.8) }; })(); } catch (e) { snap.aar = null; log_('system', 'Board AAR error', String(e)); }
    try { snap.rafters = isFarm_() ? null : rafters_().map(function (r) { return { season: r.season, back: r.back, name: r.discord, club: r.club, clubId: r.clubId }; }); } catch (e) { snap.rafters = null; }
    try { boardWrite_(sh, JSON.stringify(snap)); } catch (e) { log_('system', 'Board save to Sheet failed', String(e)); }   // the live page still gets it
    ghPush_(snap);
  } catch (e) { log_('system', 'Board snapshot error', String(e)); }
}


// The 🌱 Farm Hill's part of the leaderboard: its Ace, ladder, open charges, recent results and its own mound and Bell.
function farmSnap_() {
  const C = cfg_(), pt = players_(), fm = farmStarsMap_(), sn = snapStars_() || {};   // v3.84: SmallBall's real stars first (snapshot), the last hourly check as a backup
  Object.keys(sn).forEach(function (k) { if (k in fm) fm[k] = sn[k]; }); pt.rows.forEach(function (p) { const k = norm_(p.ClubID); if (k in sn) fm[k] = sn[k]; });
  const iso = function (d) { return d ? new Date(d).toISOString() : ''; };
  const pub = function (p) { const rs = restUntil_(p.Email); return { name: norm_(p.Discord), club: norm_(p.Club), clubId: norm_(p.ClubID), stars: fm[norm_(p.ClubID)], opt: Number(p.Rank) > 0 ? oppLabel_(p) : '', rest: rs ? rs.toISOString() : '', rank: p.Rank, w: num_(p.Wins), l: num_(p.Losses), defenses: num_(p.Defenses), reigns: num_(p.Reigns), pts: num_(p.CareerPts), sh: (shieldUntil_(p) || '') && shieldUntil_(p).toISOString(), trap: trapOn_(p) }; };
  const ace = ace_(pt), cur = currentReign_(readTable_(SHEETS.REIGNS));
  const B = bellState_(C);
  return {
    max: farmMax_(C), aceChoice: FARM_ACE_CHOICE,
    ace: ace ? Object.assign(pub(ace), cur ? { reign: cur.Reign, since: iso(cur.Start), rdef: num_(cur.Defenses), rpts: num_(cur.ReignPts), next: reward_(num_(cur.Defenses) + 1, C) } : {}) : null,
    ladder: ladder_(pt).map(pub),
    charges: challenges_().rows.filter(function (c) { return OPEN.indexOf(c.Status) >= 0; }).map(function (c) { const cP = findBy_(pt, c.Challenger), dP = findBy_(pt, c.Defender); return { type: c.Type, ch: norm_(c.ChallengerName), df: norm_(c.DefenderName), chId: cP ? norm_(cP.ClubID) : '', dfId: dP ? norm_(dP.ClubID) : '', chr: cP && hasRank_(cP) ? Number(cP.Rank) : null, dfr: dP && hasRank_(dP) ? Number(dP.Rank) : null, created: iso(c.Created), deadline: iso(c.Deadline), status: c.Status === 'Started' ? 'Game reported' : c.Status === 'Review' ? 'With the commish' : 'Waiting on the game', game: c.Status === 'Started' || c.Status === 'Review' ? norm_(c.GameID) : '', need: needRuns_(c, C) }; }),
    matches: readTable_(SHEETS.MATCHES).rows.slice(-10).reverse().map(function (m) { return { date: iso(m.Date), type: m.Type, w: norm_(m.Winner), l: norm_(m.Loser), wr: m.WinnerRuns, lr: m.LoserRuns, outcome: norm_(m.Outcome), game: norm_(m.GameID) }; }),
    calledUp: pt.rows.filter(function (p) { return p.Status === 'Called up'; }).map(function (p) { return { name: norm_(p.Discord), club: norm_(p.Club), clubId: norm_(p.ClubID) }; }),
    moundOpenTo: moundOpenTo_(C), moundNextAt: (function () { try { const a = moundNextAt_(C); return a ? a.toISOString() : ''; } catch (e) { return ''; } })(), moundMax: Number(C.MOUND_OPEN_MAX) || 1,
    moundFirst: fmtHrs_(hrsOf_(C.MOUND_FIRST_HOURS, 4 + 1 / 3)), moundStep: fmtHrs_(hrsOf_(C.MOUND_STEP_HOURS, 4 + 1 / 3)),
    bell: B.on ? { open: B.open && !B.used, answered: B.open && B.used, until: iso(B.until), soon: B.soon, next: B.soon ? iso(B.next) : '', margin: Number(C.BELL_MARGIN) || 3, shield: iso(B.shield) } : null,
  };
}

// ===================== The HtH Leaderboard on GitHub Pages =====================
// The token lives in Script Properties (never on a tab). Each change to the board is saved as one JSON file in the
// repo; the page next to it reads that file. Nothing is sent when the board hasn't changed.
function ghPush_(snap, force, pathAt) {
  const pr = PropertiesService.getScriptProperties(), tok = pr.getProperty('GITHUB_TOKEN');
  if (!tok) return false;
  // 🔁 v4.16: a key GitHub turned away is tried again once an hour (it used to stay paused until 🐙 Connect again, so one
  // passing 403, like GitHub's busy/rate limit answer, froze the live page for good while Discord kept posting).
  const bad = pr.getProperty('GH_BAD');
  if (bad && Date.now() - (Number(bad) || 0) < 3600e3) return false;
  const C = cfg_(), repo = norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools', path = pathAt || norm_(C.GITHUB_PATH) || 'docs/hill/board.json';
  const body = JSON.stringify(snap), key = JSON.stringify(Object.assign({}, snap, { updated: 0 }));
  const hash = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, key + repo + path, Utilities.Charset.UTF_8));
  if (!force && pr.getProperty('GH_HASH') === hash) return true;
  const api = 'https://api.github.com/repos/' + repo + '/contents/' + path.split('/').map(encodeURIComponent).join('/');
  const headers = { Authorization: 'Bearer ' + tok, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  for (let attempt = 0; attempt < 2; attempt++) {
    let sha = null;
    const g = UrlFetchApp.fetch(api, { headers: headers, muteHttpExceptions: true });
    if (g.getResponseCode() === 200) { try { sha = JSON.parse(g.getContentText()).sha; } catch (e) { } }
    else if ((g.getResponseCode() === 403 || g.getResponseCode() === 429) && ghBusy_(g)) { log_('system', 'GitHub busy', g.getResponseCode() + ' (rate limit). The live page saves on the next try.'); return false; }
    else if (g.getResponseCode() === 401 || g.getResponseCode() === 403) { const wasBad = !!bad; pr.setProperty('GH_BAD', String(Date.now())); if (wasBad) return false; log_('system', 'GitHub key stopped working', 'GitHub said ' + g.getResponseCode() + '. The live page retries once an hour; if it keeps failing, make a key (or reuse your current one) and use the menu: 🐙 Connect again.'); return false; }
    else if (g.getResponseCode() !== 404) { log_('system', 'GitHub read failed', g.getResponseCode() + ' ' + g.getContentText().slice(0, 200)); return false; }
    const payload = { message: 'HtH Leaderboard update', content: Utilities.base64Encode(body, Utilities.Charset.UTF_8) };
    if (sha) payload.sha = sha;
    const r = UrlFetchApp.fetch(api, { method: 'put', headers: headers, contentType: 'application/json', payload: JSON.stringify(payload), muteHttpExceptions: true });
    const code = r.getResponseCode();
    if (code === 200 || code === 201) { if (!pathAt) pr.setProperty('GH_HASH', hash); if (bad) { pr.deleteProperty('GH_BAD'); log_('system', 'GitHub key working again', 'The live page is saving again.'); } return true; }
    if ((code === 403 || code === 429) && ghBusy_(r)) { log_('system', 'GitHub busy', code + ' (rate limit). The live page saves on the next try.'); return false; }
    if ((code === 401 || code === 403) && !bad) { pr.setProperty('GH_BAD', String(Date.now())); log_('system', 'GitHub key stopped working', 'GitHub said ' + code + ' on save. The live page retries once an hour; if it keeps failing, make a key and use the menu: 🐙 Connect again.'); return false; }
    if (code !== 409 && code !== 422) { log_('system', 'GitHub save failed', code + ' ' + r.getContentText().slice(0, 200)); return false; }
  }
  return false;
}
// GitHub's rate limits answer 403/429 too; those pass, so they must not pause the page like a dead key.
function ghBusy_(res) {
  try { const h = res.getHeaders() || {}; if (String(h['x-ratelimit-remaining'] || h['X-RateLimit-Remaining'] || '') === '0' || h['retry-after'] || h['Retry-After']) return true; } catch (e) { }
  return /rate limit|abuse/i.test(String(res.getContentText() || '').slice(0, 400));
}
function ghPageUrl_(C) {
  const repo = (norm_(C.GITHUB_REPO) || 'slipnsliders/smallball-tools').split('/'), path = norm_(C.GITHUB_PATH) || 'docs/hill/board.json';
  return 'https://' + repo[0].toLowerCase() + '.github.io/' + repo[1] + '/' + path.replace(/^docs\//, '').replace(/[^/]*$/, '');
}
function adminConnectGithub() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Connect the GitHub HtH Leaderboard',
    'Paste a GitHub fine-grained token with "Contents: Read and write" on ' + (norm_(cfg_().GITHUB_REPO) || 'slipnsliders/smallball-tools') + ' only.\n' +
    'It is kept in the script\'s private settings, not on any tab. Leave it blank and click OK to disconnect.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  withUi_(function () {
    const pr = PropertiesService.getScriptProperties(), tok = norm_(r.getResponseText());
    if (!tok) { pr.deleteProperty('GITHUB_TOKEN'); pr.deleteProperty('GH_HASH'); pr.deleteProperty('GH_BAD'); return 'GitHub disconnected. The board stays on the Google web app.'; }
    pr.setProperty('GITHUB_TOKEN', tok); pr.deleteProperty('GH_HASH'); pr.deleteProperty('GH_BAD');
    snapshotBoard_();
    if (!pr.getProperty('GH_HASH')) return 'GitHub didn\'t accept that token. Check it has Contents: Read and write on the repo, then try again (the Log tab has the details).';
    const url = ghPageUrl_(cfg_());
    setCfg_('BOARD_LINK', url);
    return 'Connected! The HtH Leaderboard is now at ' + url + ' (give GitHub a minute the first time). Discord posts link there, and the old board link forwards there once you deploy a new version of the web app.';
  });
}

// Once the board lives on GitHub, the old web app link (and any short link to it) forwards there.
function redirectPage_(url) {
  const u = String(url).replace(/"/g, '&quot;');
  return HtmlService.createHtmlOutput('<!doctype html><html><head><meta charset="utf-8"><base target="_top">' +
    '<style>body{margin:0;background:#0E1B33;color:#F4EBD9;font:500 17px/1.5 Oswald,system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center}a{display:inline-block;margin-top:14px;background:#C8102E;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600}</style></head>' +
    '<body><div>⛰️ The HtH Leaderboard moved to a faster home.<br><a href="' + u + '">Open the HtH Leaderboard →</a></div>' +
    '<script>try{window.top.location.replace("' + u + '")}catch(e){}</script></body></html>')
    .setTitle('Hold the Hill · SmallBall').addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doGet(e) {
  try { const bl = norm_(cfg_().BOARD_LINK); if (/github\.io/i.test(bl) && !(e && e.parameter && (e.parameter.demo || e.parameter.stay))) return redirectPage_(bl); } catch (err) { }
  let data = '{}';
  if (e && e.parameter && e.parameter.demo) data = JSON.stringify(demoBoard_());   // ?demo=1 → made-up sample data, nothing saved
  else try { const sh = SpreadsheetApp.getActive().getSheetByName(BOARD_TAB); if (sh) data = boardRead_(sh) || '{}'; } catch (err) { data = '{}'; }
  const safe = String(data).replace(/</g, '\\u003c');
  const html = BOARD_HTML_.replace('__DATA__', function () { return safe; });
  return HtmlService.createHtmlOutput(html).setTitle('Hold the Hill · SmallBall')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ───────────────────────────── 🎛️ Commish dashboard ─────────────────────────────
// A panel in the Sheet (menu: 🎛️ Commish dashboard) with the settings people tune most, in plain words, plus live
// status and a few buttons. Only people who can edit the Sheet can open it. Saving writes the Config tab.
const DASH_GROUPS_ = [
  { id: 'bell', title: '🔔 The Bell', blurb: 'A few random one-hour windows a week when anyone on the climb can charge the Ace.', items: [
    { k: 'BELL_PER_WEEK', label: 'Rings a week', t: 'range', min: 0, max: 7, step: 1, unit: '', help: '0 turns the Bell off.' },
    { k: 'BELL_MINUTES', label: 'How long it rings', t: 'range', min: 15, max: 120, step: 15, unit: 'min' },
    { k: 'BELL_MARGIN', label: 'Win by, to take the title', t: 'range', min: 1, max: 6, step: 1, unit: 'runs', help: 'A smaller win makes the challenger #1 contender.' },
    { k: 'BELL_BOUNTY', label: 'Ace bounty for a defense', t: 'range', min: 0, max: 2000, step: 100, unit: '₵' },
    { k: 'BELL_SHIELD_HOURS', label: 'Ace shield after a defense', t: 'range', min: 0, max: 96, step: 6, unit: 'hrs' },
    { k: 'BELL_GAP_HOURS', label: 'At least this long between rings', t: 'range', min: 12, max: 96, step: 6, unit: 'hrs' },
    { k: 'BELL_WARN_MINUTES', label: 'Heads-up before it rings', t: 'range', min: 0, max: 60, step: 5, unit: 'min' },
    { k: 'BELL_WEEKDAY', label: 'Weekday windows (Mon–Fri)', t: 'windows', help: 'Mountain time, like 06:30-08:00, 11:30-13:00' },
    { k: 'BELL_WEEKEND', label: 'Weekend windows (Sat–Sun)', t: 'windows' },
    { k: 'BELL_ROLE_ID', label: 'Discord role to ping', t: 'text', help: 'The role ID of an opt-in "Mound Alerts" role. Blank = no ping.' },
  ] },
  { id: 'mound', title: '⏰ Open mound', blurb: 'Who can charge the Ace when nobody has for a while.', items: [
    { k: 'MOUND_FIRST_HOURS', label: '#2 can charge the Ace after (hours; 4.33 = 4h 20m)', t: 'range', min: 0.5, max: 48, step: 0.0833, unit: 'hrs' },
    { k: 'MOUND_STEP_HOURS', label: 'Then one more spot every (hours; 4.33 = 4h 20m)', t: 'range', min: 0.5, max: 72, step: 0.0833, unit: 'hrs' },
    { k: 'MOUND_OPEN_MAX', label: 'Opens down to spot', t: 'range', min: 1, max: 10, step: 1, unit: '#' },
    { k: 'MOUND_QUIET', label: 'Never opens wider during', t: 'windows', help: 'Mountain time, like 22:30-06:30. Blank = any time.' },
  ] },
  { id: 'ladder', title: '🥊 Ladder & charges', blurb: 'The basic rules of the climb.', items: [
    { k: 'CHALLENGE_REACH', label: 'Charge up to this many spots above you', t: 'range', min: 1, max: 6, step: 1, unit: 'spots' },
    { k: 'MATCH_HOURS', label: 'Time to start the game after a charge', t: 'range', min: 1, max: 6, step: 1, unit: 'hrs' },
    { k: 'COOLDOWN_HOURS', label: 'Rematch cooldown', t: 'range', min: 0, max: 72, step: 6, unit: 'hrs' },
    { k: 'BASE_REWARD', label: 'Points for the first defense', t: 'range', min: 5, max: 50, step: 5, unit: 'pts' },
    { k: 'DOUBLE_UNTIL', label: 'Defense points double through defense #', t: 'range', min: 1, max: 10, step: 1, unit: '' },
    { k: 'REGAIN_BONUS', label: '👑 Quick-regain reign points (hours:pts, e.g. 12:250,24:150,72:75,168:40)', t: 'text' },
    { k: 'REIGN_BONUS', label: '👑 Reign-count points (step:100,max:0 = 2nd reign +100, 3rd +200 …; max:0 = no cap)', t: 'text' },
    { k: 'REVENGE_THRESHOLD', label: "Reign points to earn the Ace's Revenge", t: 'range', min: 100, max: 1000, step: 50, unit: 'pts' },
    { k: 'EX_ACE_RANK', label: 'A dethroned Ace drops to', t: 'range', min: 1, max: 10, step: 1, unit: '#' },
    { k: 'ACE_LOSS_RANK', label: '🩹 Lose a charge at the Ace: drop to', t: 'range', min: 2, max: 10, step: 1, unit: '#' },
    { k: 'ACE_LOSS_REST_HOURS', label: '🩹 …and recover this long', t: 'range', min: 0, max: 12, step: 0.1, unit: 'hrs' },
    { k: 'ACE_LOSS_REST_KNUCKLES_HOURS', label: '🩹 …or this long if the Ace wore 🥊 Brass Knuckles', t: 'range', min: 0, max: 12, step: 1, unit: 'hrs' },
    { k: 'TIE_RULE', label: 'A tie', t: 'choice', options: [['HOLD', 'Defender holds'], ['REPLAY', 'Play again']] },
    { k: 'FARM_ON', label: '🌱 Farm Hill open', t: 'choice', options: [['true', 'Open'], ['false', 'Closed']] },
    { k: 'FARM_MAX_STARS', label: '🌱 Farm Hill: clubs up to', t: 'range', min: 1, max: 9.99, step: 0.01, unit: '★' },
  ] },
  { id: 'bucks', title: '💰 Club Bucks', blurb: 'What players earn and what the shop costs.', items: [
    { k: 'PLAY_BUCKS', label: 'Pay for a Hill game', t: 'pairs', parts: [['played', 'Both clubs'], ['win', 'Winner extra'], ['charge', 'Challenger extra']] },
    { k: 'PAID_GAMES_PER_DAY', label: 'Paid Hill games a day (0 = no limit)', t: 'range', min: 0, max: 10, step: 1, unit: 'games' },
    { k: 'STREAK_BUCKS', label: '🔥 Streak pay', t: 'pairs', parts: [['day', 'Any day played'], ['step', '+ per day in a row'], ['max', 'Streak extra tops out at']] },
    { k: 'STREAK_MILESTONES', label: '🔥 Streak milestones', t: 'text', help: 'days:₵, like 3:250,7:750,14:1500' },
    { k: 'BOOK_BANKROLL', label: 'Starting Club Bucks', t: 'number', min: 0, max: 1000000 },
    { k: 'ITEMS_ON', label: '🛒 Items shop', t: 'toggle' },
    { k: 'ITEM_PRICES', label: 'Item prices', t: 'pairs', parts: [['knuckles', '🥊 Brass Knuckles'], ['eraser', '🧽 Margin Eraser'], ['jump', '🪜 Ladder Jump'], ['jumpplus', '🪜 Ladder Jump+'], ['rain', '🌧️ Rain Delay']] },
    { k: 'CLUB_CARDS', label: '🃏 Club cards and matchup graphics in posts', t: 'toggle' },
    { k: 'CARD_PRICES', label: 'Club card upgrade prices', t: 'pairs', parts: [['line', '📣 Extra line'], ['sticker', '🏷️ Sticker'], ['look', '🎨 Special look']] },
    { k: 'BINDER_PRICES', label: '📚 Collector Cards binder pages', t: 'pairs', parts: [['100', '+100 slots'], ['250', '+250 slots'], ['500', '+500 slots']] },
    { k: 'ITEM_ACE_X', label: 'The Ace pays this many times the price', t: 'range', min: 1, max: 4, step: 0.5, unit: '×' },
    { k: 'ITEM_COOLDOWN_HOURS', label: 'Hours between items', t: 'range', min: 0, max: 72, step: 6, unit: 'hrs' },
  ] },
  { id: 'book', title: '🎰 Sportsbook & wagers', blurb: 'Play-money betting limits.', items: [
    { k: 'BOOK_ON', label: 'Sportsbook', t: 'toggle' },
    { k: 'WAGER_ON', label: 'Head-to-head wagers', t: 'toggle' },
    { k: 'BET_MAX_PCT', label: 'Biggest bet, % of Club Bucks', t: 'range', min: 1, max: 100, step: 0.1, unit: '%' },
    { k: 'BET_MAX_FLAT', label: 'Never more than', t: 'range', min: 500, max: 10000, step: 500, unit: '₵' },
    { k: 'WAGER_MAX_PCT', label: 'Biggest wager, % of Club Bucks', t: 'range', min: 1, max: 20, step: 0.1, unit: '%' },
    { k: 'WAGER_BIG_PCT', label: 'With your OK, up to', t: 'range', min: 5, max: 50, step: 1, unit: '%' },
    { k: 'BOOK_POST_BETS', label: 'Post each bet in Discord', t: 'toggle' },
    { k: 'BOOK_LOOK', label: '🎰 Live board, tickets and receipts in the Sportsbook channel', t: 'toggle' },
    { k: 'POTH_IN_BOOK', label: '🎯 Prop of the Hour in the Sportsbook channel (off = main feed)', t: 'toggle' },
  ] },
  { id: 'discord', title: '📣 Discord', blurb: 'Callouts and posts.', items: [
    { k: 'NUDGES', label: 'Callouts for idle clubs', t: 'toggle' },
    { k: 'NUDGE_HOURS', label: 'Callout hours (0–23, Mountain)', t: 'text', help: 'Like 11,17,21' },
    { k: 'NUDGE_IDLE_HOURS', label: 'Call out after this long idle', t: 'range', min: 6, max: 96, step: 6, unit: 'hrs' },
    { k: 'POST_REJECTIONS', label: 'Post rejected submissions', t: 'toggle' },
    { k: 'LADDER_POST_SIZE', label: 'Contenders shown in standings posts', t: 'range', min: 5, max: 30, step: 1, unit: '' },
  ] },
  { id: 'season', title: '📅 Season', blurb: 'Dates and prizes.', items: [
    { k: 'SEASON_START', label: 'Season opens', t: 'datetime' },
    { k: 'SEASON_END', label: 'Season ends', t: 'datetime' },
    { k: 'VOTE_DAYS', label: '🏟️ Bleacher Vote opens this many days before the end', t: 'range', min: 1, max: 14, step: 1, unit: 'days' },
    { k: 'PRIZES', label: 'Prizes', t: 'text' },
  ] },
];
const DASH_BELL_KEYS_ = ['BELL_PER_WEEK', 'BELL_MINUTES', 'BELL_WEEKDAY', 'BELL_WEEKEND', 'BELL_GAP_HOURS'];
function adminDashboard() {
  const html = HtmlService.createHtmlOutput(DASH_HTML_).setWidth(980).setHeight(720);
  SpreadsheetApp.getUi().showModelessDialog(html, '🎛️ Commish dashboard');
}
function dashFmt_(d) { return d ? Utilities.formatDate(new Date(d), 'America/Denver', "EEE MMM d, h:mm a") + ' MT' : ''; }
function dashStatus_(C) {
  const pt = players_(), ace = ace_(pt), B = bellState_(C);
  return {
    ace: ace ? norm_(ace.Discord) + ' · ' + norm_(ace.Club) : 'No Ace right now',
    mound: moundOpenTo_(C) === 1 ? 'Only #1 can charge the Ace' : '#1–#' + moundOpenTo_(C) + ' can charge the Ace',
    moundNext: moundNext_(C).replace(/\*/g, ''),
    bell: !B.on ? 'Off' + (PropertiesService.getScriptProperties().getProperty('BELL_PAUSED_PER') ? ' (paused)' : '') :
      B.open ? (B.used ? 'Ringing until ' + dashFmt_(B.until) + ' · answered' : 'RINGING until ' + dashFmt_(B.until)) :
      B.next ? 'Next ring: ' + dashFmt_(B.next) : 'Picking the next time…',
    shield: B.shield ? 'Ace shield until ' + dashFmt_(B.shield) : '',
    paused: !!PropertiesService.getScriptProperties().getProperty('BELL_PAUSED_PER'),
    players: ladder_(pt).length + (ace ? 1 : 0),
  };
}
function dashData() {
  const C = cfg_(), vals = {};
  DASH_GROUPS_.forEach(function (g) { g.items.forEach(function (it) { vals[it.k] = C[it.k]; }); });
  return { groups: DASH_GROUPS_, values: vals, status: dashStatus_(C), notes: Object.keys(vals).reduce(function (o, k) { o[k] = (DEFAULTS[k] || ['', ''])[1]; return o; }, {}) };
}
function dashClean_(it, v) {
  const s = String(v == null ? '' : v).trim();
  if (it.t === 'range' || it.t === 'number') {
    const n = Number(s); if (!isFinite(n)) throw new Error(it.label + ': not a number');
    return Math.max(it.min, Math.min(it.max, n));
  }
  if (it.t === 'toggle') return /^(true|1|on|yes)$/i.test(s) ? 'TRUE' : 'FALSE';
  if (it.t === 'choice') { if (!it.options.some(function (o) { return o[0] === s; })) throw new Error(it.label + ': pick one of the options'); return s; }
  if (it.t === 'windows') {
    if (!s) return '';
    s.split(',').forEach(function (w) { if (!/^\s*\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}\s*$/.test(w)) throw new Error(it.label + ': "' + w.trim() + '" should look like 06:30-08:00'); });
    return s.split(',').map(function (w) { return w.replace(/\s+/g, ''); }).join(', ');
  }
  if (it.t === 'datetime') { if (!/^\d{4}-\d{2}-\d{2} \d{1,2}:\d{2}$/.test(s)) throw new Error(it.label + ': use YYYY-MM-DD HH:MM'); return s; }
  if (it.t === 'pairs') {
    const out = s.split(',').map(function (x) { const kv = x.split(':'); const n = Number(kv[1]); if (!kv[0] || !isFinite(n)) throw new Error(it.label + ': bad value ' + x); return kv[0].trim() + ':' + Math.max(0, n); });
    return out.join(',');
  }
  return s;
}
function dashSave(changes) {
  const lock = LockService.getScriptLock(); lock.waitLock(150000);
  try {
    const C = cfg_(), who = Session.getActiveUser().getEmail() || 'commish', done = [];
    const byKey = {}; DASH_GROUPS_.forEach(function (g) { g.items.forEach(function (it) { byKey[it.k] = it; }); });
    Object.keys(changes || {}).forEach(function (k) {
      const it = byKey[k]; if (!it) throw new Error('Not a dashboard setting: ' + k);
      const v = dashClean_(it, changes[k]);
      if (String(v) === String(C[k])) return;
      setCfg_(k, it.t === 'range' || it.t === 'number' ? v : (it.t === 'datetime' ? v : v));
      done.push(it.label + ': ' + (C[k] === '' ? '(blank)' : C[k]) + ' → ' + (v === '' ? '(blank)' : v));
      log_(who, 'Dashboard', k + ': ' + C[k] + ' → ' + v);
    });
    if (done.length && Object.keys(changes).some(function (k) { return DASH_BELL_KEYS_.indexOf(k) >= 0; })) {
      const C2 = cfg_(); if (!bellState_(C2).open) { setCfg_('STATE_BELL_NEXT', ''); setCfg_('STATE_BELL_WARNED', ''); try { bellTick_(cfg_()); } catch (e) { } }
    }
    if (done.length) { try { snapshotBoard_(); } catch (e) { } }
    return { done: done, data: dashData() };
  } finally { lock.releaseLock(); }
}
function dashAction(name) {
  const lock = LockService.getScriptLock(); lock.waitLock(150000);
  let msg = '';
  try {
    const props = PropertiesService.getScriptProperties(), who = Session.getActiveUser().getEmail() || 'commish';
    let C = cfg_();
    if (name === 'ring') {
      if (!ace_(players_())) throw new Error('There is no Ace to ring the Bell for.');
      if (bellState_(C).open) throw new Error('The Bell is already ringing.');
      if (Number(C.BELL_PER_WEEK) <= 0) throw new Error('The Bell is off. Resume it (or set Rings a week above 0) first.');
      setCfg_('STATE_BELL_SHIELD', ''); setCfg_('STATE_BELL_WARNED', ''); setCfg_('STATE_BELL_NEXT', new Date(now_().getTime() - 1000).toISOString());
      bellTick_(cfg_());
      msg = '🔔 The Bell is ringing. Discord has the post.';
    } else if (name === 'skip') {
      const B = bellState_(C);
      if (!B.next) throw new Error('No Bell is scheduled right now.');
      const nx = bellPick_(C, new Date(B.next.getTime() + 3 * 3600000));
      setCfg_('STATE_BELL_NEXT', nx ? nx.toISOString() : ''); setCfg_('STATE_BELL_WARNED', '');
      msg = 'Skipped ' + dashFmt_(B.next) + '. ' + (nx ? 'Next ring: ' + dashFmt_(nx) + '.' : '');
    } else if (name === 'pause') {
      if (Number(C.BELL_PER_WEEK) <= 0) throw new Error('The Bell is already off.');
      props.setProperty('BELL_PAUSED_PER', String(C.BELL_PER_WEEK));
      setCfg_('BELL_PER_WEEK', 0); bellTick_(cfg_());
      msg = '⏸️ The Bell is paused. Resume brings back ' + C.BELL_PER_WEEK + ' a week.';
    } else if (name === 'resume') {
      const per = Number(props.getProperty('BELL_PAUSED_PER')) || 3;
      props.deleteProperty('BELL_PAUSED_PER');
      setCfg_('BELL_PER_WEEK', per); bellTick_(cfg_());
      msg = '▶️ The Bell is back: ' + per + ' a week.';
    } else if (name === 'board') {
      snapshotBoard_(); msg = '📊 The Live Hold the Hill Leaderboard is updated.';
    } else throw new Error('Unknown button.');
    log_(who, 'Dashboard', name + ': ' + msg);
    try { snapshotBoard_(); } catch (e) { }
    return { msg: msg, data: dashData() };
  } finally { lock.releaseLock(); }
}
const DASH_HTML_ = `<!DOCTYPE html><html><head><base target="_top"><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;background:#0e1b33;color:#f4ebd9;font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.top{position:sticky;top:0;z-index:5;background:#0e1b33;padding:12px 16px 10px;border-bottom:1px solid rgba(255,255,255,.12)}
.stat{display:flex;flex-wrap:wrap;gap:8px}.chip{background:rgba(255,255,255,.08);border-radius:999px;padding:6px 12px;font-size:13px}.chip b{color:#fde68a}
.chip.hot{background:#facc15;color:#1b1300}.chip.hot b{color:#1b1300}
.acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
button{font:700 13px/1 system-ui,sans-serif;border:0;border-radius:999px;padding:9px 14px;cursor:pointer;background:rgba(255,255,255,.12);color:inherit}
button.gold{background:#facc15;color:#1b1300}button.red{background:#c8102e;color:#fff}button:disabled{opacity:.45;cursor:default}
.tabs{display:flex;flex-wrap:wrap;gap:6px;padding:10px 16px 0}.tabs button{background:transparent;border:1px solid rgba(255,255,255,.2)}.tabs button.on{background:#f4ebd9;color:#0e1b33}
.wrap{padding:12px 16px 90px}.blurb{opacity:.75;margin:2px 0 12px}
.row{display:grid;grid-template-columns:minmax(200px,1.1fr) 2fr;gap:6px 16px;align-items:center;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);margin-bottom:6px}
.row.ch{background:rgba(250,204,21,.12);outline:1px solid rgba(250,204,21,.5)}
.row label{font-weight:700}.row .h{grid-column:1/-1;font-size:12px;opacity:.65;margin-top:-2px}
.ctl{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ctl input[type=range]{flex:1;min-width:160px;accent-color:#facc15}
.val{min-width:72px;font-weight:800;color:#fde68a;text-align:right}
input[type=text],input[type=number],input[type=datetime-local],select{font:inherit;background:#13254a;color:#f4ebd9;border:1px solid rgba(255,255,255,.25);border-radius:8px;padding:6px 9px}
input[type=text]{width:100%}.pair{display:flex;flex-direction:column;gap:2px;font-size:12px}.pair input{width:110px}
.sw{position:relative;width:46px;height:26px;border-radius:999px;background:#475569;cursor:pointer;flex:none}.sw.on{background:#16a34a}.sw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}.sw.on::after{left:23px}
.bar{position:fixed;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;padding:10px 16px;background:#13254a;border-top:1px solid rgba(255,255,255,.15)}
.bar .msg{flex:1;font-size:13px}.ok{color:#86efac}.err{color:#fca5a5}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.55);display:none;place-items:center;z-index:9}.modal.on{display:grid}.box{background:#13254a;border-radius:14px;padding:18px;max-width:440px}.box p{margin:0 0 14px}
</style></head><body>
<div class="top"><div class="stat" id="stat">Loading…</div><div class="acts" id="acts"></div></div>
<div class="tabs" id="tabs"></div><div class="wrap" id="wrap"></div>
<div class="bar"><span class="msg" id="msg">Change anything, then press Save. Nothing changes until you do.</span><button id="undo">Undo changes</button><button class="gold" id="save" disabled>Save</button></div>
<div class="modal" id="modal"><div class="box"><p id="mq"></p><div style="display:flex;gap:8px;justify-content:flex-end"><button id="mno">Cancel</button><button class="gold" id="myes">Yes, do it</button></div></div></div>
<script>
var D=null,cur={},tab='bell',busy=false;
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function load(){google.script.run.withSuccessHandler(function(d){D=d;cur={};render();}).withFailureHandler(fail).dashData();}
function fail(e){busy=false;$('msg').innerHTML='<span class="err">'+esc(e&&e.message||e)+'</span>';setBusy(false);}
function changed(){var n=0;for(var k in cur){if(String(cur[k])!==String(D.values[k]))n++;}return n;}
function val(k){return k in cur?cur[k]:D.values[k];}
function pairsGet(s){var o={};String(s||'').split(',').forEach(function(x){var kv=x.split(':');if(kv[0])o[kv[0].trim()]=kv[1];});return o;}
function dtToInput(s){var m=String(s||'').match(/^(\\d{4}-\\d{2}-\\d{2}) (\\d{1,2}):(\\d{2})/);if(!m)return '';return m[1]+'T'+(m[2].length<2?'0'+m[2]:m[2])+':'+m[3];}
function status(){var s=D.status;var hot=/RINGING/.test(s.bell);
 $('stat').innerHTML='<span class="chip">♠ <b>'+esc(s.ace)+'</b></span><span class="chip">⏰ '+esc(s.mound)+'</span>'+(s.moundNext?'<span class="chip">'+esc(s.moundNext)+'</span>':'')+'<span class="chip'+(hot?' hot':'')+'">🔔 <b>'+esc(s.bell)+'</b></span>'+(s.shield?'<span class="chip">🛡️ '+esc(s.shield)+'</span>':'')+'<span class="chip">'+s.players+' on the Hill</span>';
 $('acts').innerHTML='<button class="gold" data-a="ring">🔔 Ring the Bell now</button><button data-a="skip">⏭️ Skip the next Bell</button>'+(s.paused?'<button data-a="resume">▶️ Resume the Bell</button>':'<button data-a="pause">⏸️ Pause the Bell</button>')+'<button data-a="board">📊 Update the leaderboard</button><button data-a="refresh">🔄 Refresh</button>';
 Array.prototype.forEach.call(document.querySelectorAll('[data-a]'),function(b){b.onclick=function(){act(b.getAttribute('data-a'));};});}
var Q={ring:'Ring the Bell right now? For the next hour anyone on the climb can charge the Ace, and Discord gets the post. It also clears the Ace shield.',skip:'Skip the next scheduled Bell? A new time gets picked after it.',pause:'Pause the Bell? No rings until you resume.',resume:'Turn the Bell back on?',board:'Update the Live Hold the Hill Leaderboard now?'};
function ask(q,yes){$('mq').textContent=q;$('modal').className='modal on';$('myes').onclick=function(){$('modal').className='modal';yes();};$('mno').onclick=function(){$('modal').className='modal';};}
function act(a){if(a==='refresh'){load();return;}ask(Q[a],function(){setBusy(true);$('msg').textContent='Working…';google.script.run.withSuccessHandler(function(r){D=r.data;setBusy(false);status();$('msg').innerHTML='<span class="ok">'+esc(r.msg)+'</span>';}).withFailureHandler(fail).dashAction(a);});}
function setBusy(b){busy=b;Array.prototype.forEach.call(document.querySelectorAll('button'),function(x){if(x.id!=='mno'&&x.id!=='myes')x.disabled=b;});if(!b)$('save').disabled=!changed();}
function render(){status();
 $('tabs').innerHTML=D.groups.map(function(g){return '<button class="'+(g.id===tab?'on':'')+'" data-t="'+g.id+'">'+esc(g.title)+'</button>';}).join('');
 Array.prototype.forEach.call(document.querySelectorAll('[data-t]'),function(b){b.onclick=function(){tab=b.getAttribute('data-t');render();};});
 var g=D.groups.filter(function(x){return x.id===tab;})[0];
 var h='<div class="blurb">'+esc(g.blurb)+'</div>';
 g.items.forEach(function(it){var v=val(it.k),c=(it.k in cur&&String(cur[it.k])!==String(D.values[it.k]));h+='<div class="row'+(c?' ch':'')+'"><label>'+esc(it.label)+'</label><div class="ctl">'+ctl(it,v)+'</div>'+(it.help||D.notes[it.k]?'<div class="h">'+esc(it.help||D.notes[it.k])+'</div>':'')+'</div>';});
 $('wrap').innerHTML=h;wire(g);$('save').disabled=busy||!changed();
 var n=changed();if(n)$('msg').textContent=n+' unsaved change'+(n>1?'s':'')+'. Press Save to keep '+(n>1?'them':'it')+'.';}
function ctl(it,v){
 if(it.t==='range')return '<input type="range" min="'+it.min+'" max="'+it.max+'" step="'+it.step+'" value="'+esc(v)+'" data-k="'+it.k+'"><span class="val">'+esc(v)+' '+esc(it.unit||'')+'</span>';
 if(it.t==='number')return '<input type="number" min="'+it.min+'" max="'+it.max+'" value="'+esc(v)+'" data-k="'+it.k+'">';
 if(it.t==='toggle')return '<div class="sw'+(/^true$/i.test(v)?' on':'')+'" data-k="'+it.k+'" data-sw="1"></div><span>'+(/^true$/i.test(v)?'On':'Off')+'</span>';
 if(it.t==='choice')return '<select data-k="'+it.k+'">'+it.options.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===v?' selected':'')+'>'+esc(o[1])+'</option>';}).join('')+'</select>';
 if(it.t==='datetime')return '<input type="datetime-local" value="'+dtToInput(v)+'" data-k="'+it.k+'" data-dt="1"> <span style="opacity:.7">Mountain time</span>';
 if(it.t==='pairs'){var o=pairsGet(v);return it.parts.map(function(p){return '<span class="pair">'+esc(p[1])+'<input type="number" min="0" value="'+esc(o[p[0]]==null?'':o[p[0]])+'" data-k="'+it.k+'" data-p="'+p[0]+'"></span>';}).join('');}
 return '<input type="text" value="'+esc(v)+'" data-k="'+it.k+'">';}
function wire(g){
 Array.prototype.forEach.call(document.querySelectorAll('#wrap [data-k]'),function(el){var k=el.getAttribute('data-k'),it=g.items.filter(function(x){return x.k===k;})[0];
  if(el.getAttribute('data-sw')){el.onclick=function(){cur[k]=/^true$/i.test(val(k))?'FALSE':'TRUE';render();};return;}
  if(el.getAttribute('data-p')){el.onchange=function(){var o=pairsGet(val(k));o[el.getAttribute('data-p')]=el.value;cur[k]=it.parts.map(function(p){return p[0]+':'+(o[p[0]]==null?0:o[p[0]]);}).concat(Object.keys(o).filter(function(x){return !it.parts.some(function(p){return p[0]===x;});}).map(function(x){return x+':'+o[x];})).join(',');render();};return;}
  if(el.getAttribute('data-dt')){el.onchange=function(){cur[k]=el.value.replace('T',' ');render();};return;}
  if(el.type==='range'){el.oninput=function(){el.nextElementSibling.textContent=el.value+' '+(it.unit||'');};el.onchange=function(){cur[k]=Number(el.value);render();};return;}
  el.onchange=function(){cur[k]=el.type==='number'?Number(el.value):el.value;render();};});}
$('save').onclick=function(){var ch={};for(var k in cur){if(String(cur[k])!==String(D.values[k]))ch[k]=cur[k];}if(!Object.keys(ch).length)return;setBusy(true);$('msg').textContent='Saving…';
 google.script.run.withSuccessHandler(function(r){D=r.data;cur={};setBusy(false);render();$('msg').innerHTML='<span class="ok">✓ Saved: '+esc(r.done.join(' · ')||'nothing changed')+'</span>';}).withFailureHandler(fail).dashSave(ch);};
$('undo').onclick=function(){cur={};render();$('msg').textContent='Changes undone.';};
load();setInterval(function(){if(!busy&&!changed())google.script.run.withSuccessHandler(function(d){D=d;status();}).dashData();},60000);
</script></body></html>`;
function adminRefreshBoard() { try { prefillInfo_(cfg_()); } catch (e) { } withUi_(function () { snapshotBoard_(); return 'Board updated.'; }); }

const BOARD_HTML_ = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="60">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Oswald:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}html,body{margin:0}body{background:#0E1B33;color:#F4EBD9;font:500 15px/1.45 Oswald,'Arial Narrow',system-ui,sans-serif;overflow-x:hidden}
.bb{font-family:'Bebas Neue',Impact,'Arial Narrow',sans-serif;font-weight:400;letter-spacing:.04em}
.wrap{max-width:1100px;margin:0 auto;padding:0 16px 70px}
.hero{position:relative;height:322px;overflow:hidden;border-bottom:5px solid #C8102E;background:linear-gradient(180deg,#081226 0%,#122a52 55%,#1d3a2a 100%)}
.hero svg{position:absolute;inset:auto 0 0 0;width:100%;height:100%}
.stars i{position:absolute;width:2px;height:2px;background:#fff;border-radius:50%;opacity:.6;animation:tw 3s infinite}
@keyframes tw{50%{opacity:.15}}
.hero .top{position:absolute;left:0;right:0;top:12px;text-align:center}
.hero h1{margin:0;font-size:clamp(36px,7vw,64px);line-height:.95;text-shadow:3px 3px 0 #C8102E}
.hero .tag{letter-spacing:.3em;font-size:11px;opacity:.8;text-transform:uppercase}
.brand{display:inline-flex;align-items:center;gap:14px}.hero .brand svg.logo{position:static;inset:auto;width:78px;height:78px;flex:none;filter:drop-shadow(0 4px 0 rgba(0,0,0,.45));animation:pop .6s ease-out both}@keyframes pop{from{transform:scale(.6) rotate(-12deg);opacity:0}}
.foot .logo{display:block;width:64px;height:64px;margin:0 auto 8px;opacity:.9}
.flag{position:absolute;left:50%;top:122px;width:94%;transform:translateX(-50%);text-align:center;animation:rise 1s ease-out both}
@keyframes rise{from{opacity:0;transform:translate(-50%,20px)}}
.flag .lab{display:inline-block;background:#C8102E;padding:2px 10px;letter-spacing:.25em;font-size:12px}
.flag .nm{font-size:clamp(34px,6vw,56px);line-height:1;text-shadow:3px 3px 0 #000;margin-top:2px}
.flag .club{opacity:.85;font-size:14px}
.sp{display:inline-block;color:#ffd166;animation:shim 2.4s infinite}@keyframes shim{50%{color:#fff;text-shadow:0 0 18px #ffd166}}
.days{margin-top:8px;display:inline-flex;gap:10px;flex-wrap:wrap;justify-content:center}
.chip{background:rgba(14,27,51,.88);border:2px solid #F4EBD9;padding:3px 10px;box-shadow:0 3px 0 #C8102E;font-size:13px}
.chip b{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:22px;color:#ffd166;margin-right:5px;letter-spacing:.03em}
.alert{margin:18px 0 0;background:linear-gradient(90deg,#b45309,#C8102E);padding:12px 16px;font-size:17px;box-shadow:0 4px 0 #000}
h2{font-size:28px;margin:24px 0 10px;display:flex;align-items:center;gap:12px}h2:after{content:"";flex:1;height:3px;background:linear-gradient(90deg,#C8102E,transparent)}
.cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px}@media(max-width:820px){.cols{grid-template-columns:1fr}}
.climb{display:flex;flex-direction:column;gap:4px}
.step{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:10px;margin-left:calc(var(--i)*10px);background:linear-gradient(90deg,rgba(244,235,217,.12),rgba(244,235,217,.03));border-left:4px solid #334155;padding:5px 12px;animation:slide .5s ease-out both}
@keyframes slide{from{opacity:0;transform:translateX(-20px)}}
.step .rk{font-size:26px;color:#ffd166;line-height:1}.step .who{font-size:17px;line-height:1.1}.step .who small{display:block;opacity:.65;font-size:12px}
.step .wl{font-size:20px;opacity:.9}.step.top{border-left-color:#ffd166;background:linear-gradient(90deg,rgba(255,209,102,.22),rgba(244,235,217,.03))}
.step.ace{grid-template-columns:54px 1fr auto;margin:14px 0 8px;padding:14px 14px 10px;border-left:6px solid #C8102E;background:linear-gradient(90deg,rgba(200,16,46,.55),rgba(255,209,102,.18) 70%,rgba(244,235,217,.04));box-shadow:0 0 0 2px #ffd166 inset,0 0 22px rgba(255,209,102,.35);position:relative;animation:slide .5s ease-out both,glow 2.4s ease-in-out infinite}
@keyframes glow{50%{box-shadow:0 0 0 2px #ffd166 inset,0 0 34px rgba(255,209,102,.6)}}
.step.ace .rk{font-size:40px;color:#ffd166;text-align:center;text-shadow:0 2px 0 #000}.step.ace .who{font-size:24px}.step.ace .who small{font-size:13px;opacity:.85}
.step.ace .tag{position:absolute;left:14px;top:-11px;background:#ffd166;color:#0E1B33;font-size:12px;letter-spacing:.14em;padding:1px 8px}
.step.ace .wl{font-size:15px;text-align:right;line-height:1.15;color:#ffd166}.step.ace .wl b{display:block;font-size:24px;color:#F4EBD9;font-weight:400}
.step.ace.open{background:linear-gradient(90deg,rgba(244,235,217,.1),rgba(244,235,217,.02));box-shadow:0 0 0 2px rgba(255,209,102,.5) inset;animation:slide .5s ease-out both}
.rnote{font-family:Oswald,sans-serif;font-size:12px;opacity:.65;margin:8px 2px 0}
.step .rch{display:block;font-family:Oswald,sans-serif;font-size:11.5px;letter-spacing:.04em;color:#9fd3ff;opacity:.9;margin-top:2px}
.step.shot .who:after{content:"  ♠ title shot open";font-size:12px;color:#ffd166;letter-spacing:.08em}
.fights{display:grid;gap:10px}
.fight{position:relative;background:#F4EBD9;color:#0E1B33;padding:10px 12px 8px;box-shadow:0 4px 0 #C8102E;animation:slide .5s ease-out both}
.fight .kind{position:absolute;right:8px;top:8px;background:#0E1B33;color:#F4EBD9;padding:1px 8px;font-size:11px;letter-spacing:.12em}
.fight.title .kind{background:#C8102E}.fight.rev .kind{background:#b45309}
.fight .vs{font-size:26px;line-height:1.05;padding-right:64px}.fight .vs em{font-style:normal;color:#C8102E;font-size:18px;margin:0 6px}
.fight .meta{display:flex;justify-content:space-between;align-items:center;margin-top:4px;font-size:13px}
.stamp{border:2px solid #C8102E;color:#C8102E;padding:0 8px;transform:rotate(-4deg);display:inline-block;letter-spacing:.1em;font-size:16px}
.empty{opacity:.65;font-style:italic;padding:12px 0}
.results{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.res{background:rgba(244,235,217,.06);border-top:3px solid #C8102E;padding:8px 10px}.res .d{opacity:.6;font-size:12px}
.res .w{font-size:20px;line-height:1.05}.res .s{font-size:18px;color:#ffd166}.res .o{font-size:12px;opacity:.8}
.reigns{display:flex;gap:10px;overflow-x:auto;padding-bottom:8px}
.rg{min-width:160px;background:rgba(244,235,217,.06);border:1px solid rgba(244,235,217,.2);padding:8px 12px}.rg .n{font-size:28px;color:#ffd166;line-height:1}.rg .nm{font-size:19px}.rg .m{font-size:12px;opacity:.75}
.how{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}
.card{background:linear-gradient(160deg,rgba(36,64,110,.7),rgba(14,27,51,.9));border:2px solid rgba(244,235,217,.22);padding:10px 12px;font-size:14px}
.card h3{margin:0 0 4px;font-size:22px;color:#ffd166}.card p{margin:4px 0;opacity:.9}
.reach{display:flex;flex-direction:column;gap:3px;margin-top:6px}.reach div{padding:2px 8px;background:rgba(244,235,217,.08);font-size:14px}
.reach .ok{background:rgba(34,197,94,.25);border-left:4px solid #22c55e}.reach .me{background:#C8102E}.reach .no{opacity:.45}
.bars{display:flex;align-items:flex-end;gap:5px;height:90px;margin-top:22px}
.tabs{position:sticky;top:0;z-index:5;display:flex;gap:6px;flex-wrap:wrap;padding:10px 0 8px;margin-top:6px;background:#0E1B33;border-bottom:2px solid rgba(244,235,217,.12)}
.tabs a{color:#F4EBD9;text-decoration:none;padding:6px 14px;border:2px solid rgba(244,235,217,.25);font-family:'Bebas Neue',Impact,sans-serif;font-size:20px;letter-spacing:.05em}
.tabs a.on{background:#C8102E;border-color:#C8102E}
.pane{display:none}.pane.on{display:block}
.wal{width:100%;border-collapse:collapse;font-size:15px}.wal th{text-align:left;font-weight:500;font-size:12px;letter-spacing:.08em;opacity:.6;padding:4px 8px;text-transform:uppercase}
.wal td{padding:7px 8px;border-top:1px solid rgba(244,235,217,.1)}.wal td.n{font-family:'Bebas Neue',Impact,sans-serif;font-size:20px;letter-spacing:.03em}
.wal td.n small{display:block;font-family:Oswald,sans-serif;font-size:12px;opacity:.6;letter-spacing:0}.wal td.bk{font-family:'Bebas Neue',Impact,sans-serif;font-size:22px;color:#ffd166;text-align:right}
.wal td.r{opacity:.5;width:28px}.wal .it{font-size:18px;white-space:nowrap}
.shop{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;margin-top:6px}.shop div{background:rgba(244,235,217,.06);border-left:3px solid #ffd166;padding:6px 10px}
.shop b{float:right;color:#ffd166;font-family:'Bebas Neue',Impact,sans-serif;font-size:20px;font-weight:400}.shop small{display:block;opacity:.7;font-size:12px}
.note{font-size:13px;opacity:.72;margin:6px 0}
body{background-color:#0E1B33;background-image:repeating-linear-gradient(90deg,rgba(244,235,217,.022) 0 1px,transparent 1px 26px),radial-gradient(rgba(255,255,255,.035) 1px,transparent 1px);background-size:auto,4px 4px}
.cup{background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.018) 0 2px,transparent 2px 7px),linear-gradient(180deg,rgba(255,209,102,.16),rgba(244,235,217,.04))}
.cup .r{padding:6px 10px;border-bottom:0}.cup .r:nth-child(odd){background:rgba(8,16,32,.38)}.cup .r:nth-child(even){background:rgba(244,235,217,.06)}
.cup .r:hover{background:rgba(255,209,102,.16)}
.cup .r.hd,.cup .r.hd:hover{background:none;font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.6;padding-bottom:2px}.cup .r.hd b{background:none;color:inherit;font-weight:500}
.r.ml{grid-template-columns:minmax(0,1fr) 74px minmax(0,1fr) 74px !important}
.r.ml b{text-align:center;background:rgba(0,0,0,.28);border:1px solid rgba(244,235,217,.12);padding:1px 0;font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:19px;letter-spacing:.03em}
.fv,.cup .r.ml b.fv{color:#ffd166}.dg,.cup .r.ml b.dg{color:#86efac}
.cup .r.ml.hd b{background:none;border:0;font-family:Oswald,sans-serif;font-size:11px;letter-spacing:.12em;color:inherit}
.wal tr:nth-child(even) td{background:rgba(244,235,217,.055)}.wal tr:nth-child(odd) td{background:rgba(8,16,32,.3)}.wal tr:first-child td{background:none}.wal tr:hover td{background:rgba(255,209,102,.13)}
.wal{border:1px solid rgba(244,235,217,.1)}
.shop div{background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.025) 0 2px,transparent 2px 7px)}.shop div:nth-child(even){background-color:rgba(244,235,217,.1)}
.ln:nth-child(even){background:linear-gradient(90deg,rgba(134,239,172,.12),rgba(244,235,217,.04))}
.res:nth-child(even){background:rgba(244,235,217,.1)}
.bars div{flex:1;background:linear-gradient(180deg,#ffd166,#C8102E);position:relative;animation:grow 1.2s ease-out both;transform-origin:bottom}
@keyframes grow{from{transform:scaleY(0)}}
.bars span{position:absolute;top:-22px;left:0;right:0;text-align:center;font-size:14px;color:#ffd166}.bars i{position:absolute;bottom:-20px;left:0;right:0;text-align:center;font-style:normal;font-size:11px;opacity:.7}
.steps3{display:flex;flex-direction:column;gap:5px;margin-top:4px}.steps3 div{display:flex;gap:10px;align-items:center}.steps3 b{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:24px;color:#C8102E;width:18px;flex:none}
.flame{font-size:24px;animation:shim 1.6s infinite}
.tick{position:fixed;left:0;right:0;bottom:0;height:38px;background:#0E1B33;border-top:4px solid #C8102E;display:flex;align-items:center;overflow:hidden;z-index:5}
.tick .lab{flex:none;background:#C8102E;height:100%;display:flex;align-items:center;padding:0 12px;font-size:20px;letter-spacing:.12em}
.tick .run{white-space:nowrap;padding-left:100%;animation:run 60s linear infinite;font-size:17px;letter-spacing:.04em}.tick .run i{font-style:normal;color:#C8102E;margin:0 18px}
@keyframes run{to{transform:translateX(-100%)}}
.foot{margin-top:22px;opacity:.55;font-size:12px;text-align:center}
.rej{margin:14px 0 0;background:rgba(200,16,46,.18);border:2px solid #C8102E;padding:10px 14px}.rej b{font-size:22px;color:#ff6b7d;display:block;margin-bottom:4px}.rej div{font-size:14px;padding:2px 0}.rej small{opacity:.6}
.bell{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin:0 0 14px;padding:12px 16px;border-radius:14px;background:linear-gradient(135deg,#3b2a00,#1e1600);border:2px solid #facc15;color:#fde68a}.bell b{font-size:20px;letter-spacing:.04em}.bell span{flex:1 1 260px;color:#f4ebd9}.bell a{background:#facc15;color:#1b1300;font-weight:700;padding:8px 16px;border-radius:999px;text-decoration:none}.bell.on{animation:bellpulse 1.6s ease-in-out infinite}@keyframes bellpulse{50%{box-shadow:0 0 0 6px rgba(250,204,21,.25)}}.cta{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:center;margin:14px 0 0}.cta a{background:#C8102E;color:#F4EBD9;text-decoration:none;padding:8px 18px;font-family:'Bebas Neue',Impact,sans-serif;font-size:22px;letter-spacing:.04em;box-shadow:0 4px 0 #000}.cta a:hover{background:#e01535}.cta span{font-size:13px;opacity:.75}
.sea{margin:18px 0 0;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between;background:linear-gradient(90deg,#14532d,#0E1B33);border-left:5px solid #ffd166;padding:10px 16px;box-shadow:0 4px 0 #000}
.sea .big{font-size:22px;color:#ffd166}.sea .clk{font-size:26px}
.hw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:14px}@media(max-width:820px){.hw{grid-template-columns:1fr}}
.cup{background:linear-gradient(180deg,rgba(255,209,102,.16),rgba(244,235,217,.04));border-top:4px solid #ffd166;padding:10px 14px}
.cup h3{margin:0 0 6px;font-size:22px;color:#ffd166}.cup .r{display:grid;grid-template-columns:26px 1fr auto;gap:8px;align-items:center;padding:4px 0;border-bottom:1px solid rgba(244,235,217,.1)}
.cup .r b{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:22px;color:#C8102E}.cup .r small{display:block;opacity:.6;font-size:12px}
.aws{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}
.aw{background:rgba(244,235,217,.07);border-left:4px solid #C8102E;padding:8px 10px}.aw .i{font-size:22px}.aw .t{font-size:18px;color:#ffd166}.aw .w{font-size:19px;line-height:1.1;margin-top:2px}.aw .v,.aw .q{font-size:12px;opacity:.7}
.prize{margin-top:10px;font-size:15px}
.book{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:14px}@media(max-width:820px){.book{grid-template-columns:1fr}}
.ln{background:linear-gradient(90deg,rgba(255,209,102,.12),rgba(244,235,217,.04));border-left:4px solid #ffd166;padding:8px 12px;margin-bottom:8px}
.ln .t{display:flex;justify-content:space-between;font-size:13px;opacity:.75}.ln .g{display:grid;grid-template-columns:1fr auto auto auto;gap:4px 14px;align-items:center;margin-top:4px}
.mine{margin-top:10px;background:rgba(244,235,217,.06);padding:10px 12px}.mine select{background:#0E1B33;color:#F4EBD9;border:1px solid #ffd166;font:inherit;padding:4px 6px;max-width:100%}
.mine .bx{display:flex;gap:14px;flex-wrap:wrap;margin:8px 0;font-size:14px}.mine .bx b{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:24px;color:#ffd166;margin-right:4px}
.mine .it{display:flex;justify-content:space-between;gap:8px;font-size:14px;padding:3px 0;border-bottom:1px solid rgba(244,235,217,.08)}.mine .won{color:#4ade80}.mine .lost{color:#f87171}
.hit{font-size:14px;padding:3px 0}.hit b{color:#4ade80}
.fut{margin-top:12px}.fut .r{display:grid;grid-template-columns:30px minmax(0,1fr) 120px 64px 70px;gap:8px;align-items:center;padding:5px 8px;border-bottom:1px solid rgba(244,235,217,.08)}
.fut .r b{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:22px;color:#ffd166;text-align:right}.fut .bar{height:8px;background:rgba(244,235,217,.1)}.fut .bar i{display:block;height:8px;background:#ffd166}
.fut .up{color:#4ade80;font-size:13px}.fut .dn{color:#f87171;font-size:13px}.fut small{display:block;opacity:.6;font-size:12px}@media(max-width:600px){.fut .r{grid-template-columns:24px minmax(0,1fr) 60px 56px}.fut .r .bar{display:none}}
.ln .g b{font-family:'Bebas Neue',Impact,sans-serif;font-weight:400;font-size:20px;color:#ffd166}.ln .g span{font-size:15px}
@media(max-width:600px){.brand{flex-direction:column;gap:2px}.hero .brand svg.logo{width:62px;height:62px}.hero{height:340px!important}.flag{top:128px!important}.hero .top{top:8px}.wrap{padding:0 10px 60px}.hero{height:290px}.flag{top:84px}.step{margin-left:calc(var(--i)*4px)}.results{grid-template-columns:1fr 1fr}.res .w{font-size:17px}.fight .vs{font-size:22px}h2{font-size:24px;margin:18px 0 8px}.tick{height:34px}.tick .run{font-size:15px}}
.cid{color:#ffd166;text-decoration:none;border-bottom:1px dotted #ffd166;font-weight:700}.cid:hover{color:#fff}</style></head><body>
<div class="hero"><div class="stars" id="stars"></div>
<svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><radialGradient id="lg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff7d6" stop-opacity=".9"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/></radialGradient>
<radialGradient id="mg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#c98a55"/><stop offset="1" stop-color="#9a5f33"/></radialGradient></defs>
<g fill="#0b1a33"><rect x="70" y="60" width="8" height="150"/><rect x="1122" y="60" width="8" height="150"/></g>
<g fill="#fff3c4"><rect x="46" y="46" width="56" height="18" rx="2"/><rect x="1098" y="46" width="56" height="18" rx="2"/></g>
<circle cx="74" cy="56" r="90" fill="url(#lg)"/><circle cx="1126" cy="56" r="90" fill="url(#lg)"/>
<path d="M-20 205 Q600 120 1220 205 L1220 222 Q600 140 -20 222Z" fill="#14305a"/>
<path d="M-20 222 Q600 140 1220 222 L1220 300 L-20 300Z" fill="#2e7a3d"/>
<g fill="#36894a" opacity=".55"><path d="M80 300 L300 168 L360 166 L180 300Z"/><path d="M420 300 L540 152 L600 151 L540 300Z"/><path d="M660 300 L660 151 L720 152 L780 300Z"/><path d="M1020 300 L840 166 L900 168 L1120 300Z"/></g>
<path d="M600 196 L760 262 L600 330 L440 262Z" fill="#b5764a" opacity=".55"/>
<ellipse cx="600" cy="282" rx="170" ry="44" fill="url(#mg)"/>
<ellipse cx="600" cy="276" rx="120" ry="26" fill="#d39762" opacity=".6"/>
<rect x="578" y="266" width="44" height="7" rx="1" fill="#fff"/>
<g fill="#fff"><rect x="596" y="196" width="10" height="10" transform="rotate(45 601 201)"/><rect x="755" y="257" width="10" height="10" transform="rotate(45 760 262)"/><rect x="435" y="257" width="10" height="10" transform="rotate(45 440 262)"/></g>
</svg>
<div class="top"><div class="brand"><svg class="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Hold the Hill logo">
<defs>
<path id="arcTop" d="M 76 256 A 180 180 0 0 1 436 256"/>
<path id="arcBot" d="M 96 270 A 162 162 0 0 0 416 270"/>
<radialGradient id="ball" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e6d9bf"/></radialGradient>
<radialGradient id="shiner" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2a1640"/><stop offset=".6" stop-color="#5b2a7a"/><stop offset="1" stop-color="#8a3a8f" stop-opacity="0"/></radialGradient>
<linearGradient id="glove" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8273f"/><stop offset="1" stop-color="#9c0b22"/></linearGradient>
</defs>
<circle cx="256" cy="256" r="250" fill="#C8102E"/>
<circle cx="256" cy="256" r="238" fill="#0E1B33"/>
<circle cx="256" cy="256" r="232" fill="none" stroke="#F4EBD9" stroke-width="3"/>
<text font-family="Anton" font-size="44" fill="#F4EBD9" letter-spacing="6"><textPath href="#arcTop" startOffset="50%" text-anchor="middle">HOLD THE HILL</textPath></text>
<g fill="#F4EBD9"><path d="M70 268 l6 12 13 2 -10 9 3 13 -12-6 -12 6 3-13 -10-9 13-2z"/><path d="M442 268 l6 12 13 2 -10 9 3 13 -12-6 -12 6 3-13 -10-9 13-2z"/></g>

<ellipse cx="256" cy="400" rx="150" ry="34" fill="#a5683d"/><ellipse cx="256" cy="394" rx="104" ry="20" fill="#c98a55"/><rect x="236" y="388" width="40" height="7" fill="#fff"/>

<circle cx="236" cy="262" r="112" fill="url(#ball)" stroke="#0E1B33" stroke-width="6"/>
<path d="M150 190 C 186 230, 186 296, 150 336" fill="none" stroke="#C8102E" stroke-width="4"/>
<path d="M150 190 C 186 230, 186 296, 150 336" fill="none" stroke="#C8102E" stroke-width="14" stroke-dasharray="3 10"/>
<path d="M322 190 C 286 230, 286 296, 322 336" fill="none" stroke="#C8102E" stroke-width="4"/>
<path d="M322 190 C 286 230, 286 296, 322 336" fill="none" stroke="#C8102E" stroke-width="14" stroke-dasharray="3 10"/>

<ellipse cx="200" cy="246" rx="34" ry="28" fill="url(#shiner)"/>
<ellipse cx="202" cy="248" rx="11" ry="8" fill="#fff"/><circle cx="205" cy="249" r="5" fill="#0E1B33"/>
<path d="M176 222 L226 234" stroke="#0E1B33" stroke-width="8" stroke-linecap="round"/>

<ellipse cx="268" cy="248" rx="13" ry="10" fill="#fff" stroke="#0E1B33" stroke-width="3"/><circle cx="265" cy="250" r="5.5" fill="#0E1B33"/>
<path d="M246 236 L292 226" stroke="#0E1B33" stroke-width="8" stroke-linecap="round"/>

<path d="M198 296 Q236 318 276 292 L272 306 Q236 330 202 308Z" fill="#fff" stroke="#0E1B33" stroke-width="4" stroke-linejoin="round"/>
<path d="M214 301 L214 316 M228 304 L228 320 M244 304 L244 319 M258 300 L258 314" stroke="#0E1B33" stroke-width="3"/>
<rect x="229" y="304" width="14" height="12" fill="#0E1B33"/>

<g transform="rotate(-28 262 186)"><rect x="232" y="176" width="64" height="20" rx="6" fill="#f2c38f" stroke="#0E1B33" stroke-width="3"/><circle cx="252" cy="186" r="2" fill="#0E1B33"/><circle cx="264" cy="186" r="2" fill="#0E1B33"/><circle cx="276" cy="186" r="2" fill="#0E1B33"/></g>

<g transform="rotate(-12 380 300)">
<rect x="400" y="282" width="80" height="46" rx="8" fill="#F4EBD9" stroke="#0E1B33" stroke-width="5"/>
<path d="M330 262 C 330 228, 372 220, 404 236 C 428 248, 428 292, 412 314 C 396 334, 344 338, 332 314 C 326 300, 326 282, 330 262Z" fill="url(#glove)" stroke="#0E1B33" stroke-width="6"/>
<path d="M352 248 C 368 240, 390 242, 400 254" fill="none" stroke="#ff8a9a" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<path d="M340 296 C 356 284, 376 286, 386 300" fill="none" stroke="#0E1B33" stroke-width="4" stroke-linecap="round"/>
<rect x="398" y="276" width="14" height="58" rx="4" fill="#0E1B33"/>
</g>

<g fill="#ffd166"><path d="M330 196 l8 -22 4 22 18 -12 -10 20 22 2 -22 8 14 16 -20 -8 -2 20 -8 -18z"/></g>
<text x="256" y="462" font-family="Anton" font-size="34" fill="#ffd166" text-anchor="middle" letter-spacing="5">CHARGE THE MOUND</text>
</svg><div class="bb"><h1>Hold the Hill</h1></div></div><div class="tag" id="season"></div></div>
<div class="flag" id="flag"></div></div>
<div class="wrap" id="app"></div>
<div class="tick"><span class="lab bb" id="ticklab">⚾ HILL</span><span class="run bb" id="tick"></span></div>
<script>
var D = __DATA__;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function day(s){return s?new Date(s).toLocaleDateString([],{month:'short',day:'numeric'}):'';}
function when(s){return s?new Date(s).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'';}
function ndays(a,b){return Math.max(0,Math.floor(((b?new Date(b):new Date())-new Date(a))/864e5));}
function left(s){var ms=new Date(s)-new Date();if(ms<=0)return 'Due now';var h=Math.floor(ms/36e5);return h>=24?Math.floor(h/24)+'d '+(h%24)+'h left':h+'h '+Math.floor(ms%36e5/6e4)+'m left';}
var st=document.getElementById('stars');for(var i=0;i<60;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.top=Math.random()*55+'%';e.style.animationDelay=(Math.random()*3)+'s';st.appendChild(e);}
document.getElementById('season').textContent='SmallBall · The Ace holds the mound'+(D.season?' · Season '+D.season:'');
var A=D.ace;
function reachTxt(p,i){var R=D.reach||3,t=[];for(var j=i-1;j>=0&&i-j<=R;j--){var g=i-j;t.push('#'+lad[j].rank+(g>1?' (by '+(g+1)+'+)':''));}
 if(A&&+p.rank<=(D.moundOpenTo||1))t.unshift('♠ Ace');return t.length?'<span class="rch">⤴ Can charge: '+t.join(' · ')+'</span>':'';}
document.getElementById('flag').innerHTML=A?('<span class="lab bb"><span class="sp">♠</span> THE ACE · ON THE MOUND'+(A.revenge?' · REVENGE REIGN':'')+'</span><div class="nm bb">'+esc(A.name)+'</div><div class="club">'+esc(A.club)+(A.clubId?' · #'+esc(A.clubId):'')+'</div><div class="days">'
 +(A.since?'<span class="chip"><b class="cnt" data-n="'+ndays(A.since)+'">0</b>'+(ndays(A.since)===1?'day':'days')+' on the mound</span>':'')+'<span class="chip"><b class="cnt" data-n="'+(A.rdef||0)+'">0</b>defenses</span><span class="chip"><b class="cnt" data-n="'+(A.rpts||0)+'">0</b>reign pts</span><span class="chip"><b>'+(A.next||10)+'</b>next defense</span></div>')
 :('<span class="lab bb">♠ THE ACE</span><div class="nm bb">The hill is open</div><div class="club">The welcome-back tournament champion plants the first flag.</div>');
var h='';
if(D.revenge)h+='<div class="alert bb">🔥 ACE\\'S REVENGE PENDING: '+esc(D.revenge.name)+' must win by more than '+esc(D.revenge.margin)+'</div>';
var lad=D.ladder||[],ch=D.charges||[],ms=D.matches||[],rg=D.reigns||[];
if((D.rejects||[]).length)h+='<div class="rej"><b class="bb">❌ Didn’t go through</b>'+D.rejects.slice().reverse().map(function(x){return '<div><span class="bb">'+esc(x.who)+'</span> · '+esc(x.kind)+' · <i>'+esc(x.why)+'</i> <small>'+when(x.at)+'</small></div>';}).join('')+'<div style="font-size:12px;opacity:.7">Fix it and send the Master Form again. Shows for an hour.</div></div>';
if(D.formLink)h+='<div class="cta"><a href="'+esc(D.formLink)+'" target="_blank" rel="noopener">📝 Master Form</a><span>The one form for everything: sign up, charge, report, bet, shop</span></div>';
var BL=D.bell;if(BL&&(BL.open||BL.soon||BL.answered))h+='<div class="bell'+(BL.open?' on':'')+'"><b class="bb">'+(BL.open?'🔔 THE BELL IS RINGING':BL.answered?'🔔 THE BELL WAS ANSWERED':'🔔 THE BELL RINGS AT '+esc(when(BL.next)).toUpperCase())+'</b><span>'+(BL.open?'Anyone on the climb can charge the Ace until '+esc(when(BL.until))+'. Win by '+esc(BL.margin)+'+ for the title; a smaller win makes you the #1 contender. First one in.':BL.answered?'A challenger took the shot. Watch for the result.':'For an hour, anyone on the climb can charge the Ace. Win by '+esc(BL.margin)+'+ for the title.')+'</span>'+(BL.open&&D.formLink?'<a href="'+esc(D.formLink)+'" target="_blank" rel="noopener">🔔 Charge the Ace</a>':'')+'</div>';
if(D.seasonStart&&new Date(D.seasonStart)>new Date()){h+='<div class="sea"><span class="bb big">🎄 SEASON '+esc(D.season)+' · OPENS '+day(D.seasonStart).toUpperCase()+'</span><span>Register now. Charges and Brawl points start at kickoff.</span><span class="bb clk">⏱ '+left(D.seasonStart)+'</span></div>';}
else if(D.seasonEnd){var se=new Date(D.seasonEnd),over=D.seasonClosed||se<=new Date();h+='<div class="sea"><span class="bb big">🎄 SEASON '+esc(D.season)+(D.seasonClosed?' · FINAL':over?' · FINAL BUZZER':'')+'</span><span>'+(over?(D.seasonClosed?'The awards are in.':'No new charges. Charges in flight are being settled.'):'Ends '+when(D.seasonEnd))+'</span>'+(over?'':'<span class="bb clk">⏱ '+left(D.seasonEnd)+'</span>')+'</div>';}
h+='<div class="cols"><div><h2 class="bb">The Climb</h2><div class="climb">'+(A?'<div class="step ace"><span class="tag bb">♠ THE ACE · ON THE MOUND</span><span class="rk bb">👑</span><span class="who bb">'+esc(A.name)+'<small>'+esc(A.club)+(A.clubId?' · <a class="cid" href="https://play.smallball.com/#/team/'+esc(A.clubId)+'" target="_blank" title="Open on SmallBall">ID '+esc(A.clubId)+'</a>':'')+'</small></span><span class="wl bb">'+'<b>'+(A.rdef||0)+'</b>'+((A.rdef||0)===1?'defense':'defenses')+'</span></div>':'<div class="step ace open"><span class="tag bb">♠ THE ACE</span><span class="rk bb">⛰️</span><span class="who bb">The mound is open<small>Win the title fight to plant the flag</small></span><span class="wl bb"></span></div>')+(lad.length?lad.map(function(p,i){return '<div class="step'+(i===0?' top':'')+(+p.rank<=(D.moundOpenTo||1)?' shot':'')+'" style="--i:'+Math.min(i+1,9)+';animation-delay:'+(i*0.06)+'s"><span class="rk bb">#'+esc(p.rank)+'</span><span class="who bb">'+esc(p.name)+'<small>'+esc(p.club)+(p.clubId?' · <a class="cid" href="https://play.smallball.com/#/team/'+esc(p.clubId)+'" target="_blank" title="Open on SmallBall">ID '+esc(p.clubId)+'</a>':'')+'</small>'+reachTxt(p,i)+'</span><span class="wl bb">'+p.w+'-'+p.l+'</span></div>';}).join(''):'<div class="empty">Nobody on the climb yet. Register on the form and you start at the bottom.</div>')+'</div>'+(lad.length?'<div class="rnote">⤴ Who each spot can charge. Underdogs win by less (1 run off per star behind). Pick 🔎 Who can I charge? on the Master Form for your own list in #hill-help.</div>':'')+'</div>';
h+='<div><h2 class="bb">Charging the Hill</h2><div class="fights">'+(ch.length?ch.map(function(c,i){return '<div class="fight '+(c.type==='Title'?'title':c.type==='Revenge'?'rev':'')+'" style="animation-delay:'+(i*0.08)+'s"><span class="kind bb">'+(c.type==='Title'?'TITLE FIGHT':c.type==='Revenge'?'ACE\\'S REVENGE':'LADDER')+'</span><div class="vs bb">🥊 '+esc(c.ch)+'<em>VS</em>'+esc(c.df)+'</div><div class="meta"><span>'+(c.status==='Game reported'?'<span class="stamp bb">GAME REPORTED</span>'+(c.game?' <a class="bb" href="https://play.smallball.com/training?watch='+encodeURIComponent(c.game)+'" target="_blank" rel="noopener" style="color:#facc15;text-decoration:none">📺 WATCH LIVE</a>':''):esc(c.status))+'</span><span class="bb" style="font-size:20px">⏱ '+left(c.deadline)+'</span></div></div>';}).join(''):'<div class="empty">No charges right now. Somebody charge the hill.</div>')+'</div></div></div>';
h+='<h2 class="bb">Recent results</h2>'+(ms.length?'<div class="results">'+ms.slice(0,9).map(function(m){var tie=m.wr!==''&&m.wr===m.lr;return '<div class="res"><div class="d">'+day(m.date)+' · '+esc(m.type)+(m.game?' · game '+esc(m.game):'')+'</div><div class="w bb">'+esc(m.w)+(tie?' ties ':' over ')+esc(m.l)+'</div>'+(m.wr!==''?'<div class="s bb">'+esc(m.wr)+' – '+esc(m.lr)+'</div>':'')+'<div class="o">'+esc(m.outcome)+(m.pts?' · +'+m.pts+' pts':'')+'</div></div>';}).join('')+'</div>':'<div class="empty">No results yet. They show up here once each game has aired.</div>');
h+='<h2 class="bb">Reigns</h2>'+(rg.length?'<div class="reigns">'+rg.map(function(r){return '<div class="rg"><div class="n bb">#'+esc(r.n)+(r.revenge?' 🔥':'')+'</div><div class="nm bb">'+esc(r.name)+'</div><div class="m">'+esc(r.club)+'</div><div class="m">'+day(r.start)+' – '+(r.end?day(r.end):'now')+' · '+ndays(r.start,r.end)+(ndays(r.start,r.end)===1?' day':' days')+'</div><div class="m">'+r.defenses+' defenses · '+r.pts+' pts'+(r.endedBy?' · ended by '+esc(r.endedBy):'')+'</div></div>';}).join('')+'</div>':'<div class="empty">The first reign starts when the first Ace is crowned.</div>');
var F=D.farm;if(F){var FA=F.ace,FL=F.ladder||[],FC=F.charges||[],FM=F.matches||[],FB=F.bell;
h+='<!--TAB:farm--><h2 class="bb">🌱 The Farm Hill</h2><div class="rnote" style="margin-bottom:14px">The ladder for clubs at <b>'+esc(F.max)+'★ and under</b> (Hold the Hill is for bigger clubs). A mini Hill with softer rules: charge up to 3 spots up, 12-hour rematch wait, lose at the Farm Dog and you go to #4 with 20 minutes of rest, a Bell about once a day. Farm items cost a third of the price and games pay 25% more (up to ₵10,000 a day per owner). Same Master Form, same Club Bucks wallet. <b>Bring your young clubs:</b> put as many as you like on the Farm. Grow over '+esc(F.max)+'★ and the next time you hold the Farm mound you’re <b>promoted</b> to the bottom of Hold the Hill with up to 3 of each Farm item.</div>';
if(FB&&(FB.open||FB.soon))h+='<div class="bell'+(FB.open?' on':'')+'"><b class="bb">'+(FB.open?'🔔 THE FARM BELL IS RINGING':'🔔 THE FARM BELL RINGS AT '+esc(when(FB.next)).toUpperCase())+'</b><span>'+(FB.open?'Anyone on the Farm can charge the Farm Dog until '+esc(when(FB.until))+'. Win by '+esc(FB.margin)+'+ for the title.':'For an hour, anyone on the Farm can charge the Farm Dog.')+'</span></div>';
h+='<div class="cols"><div><h2 class="bb">The Farm Climb</h2><div class="climb">'+(FA?'<div class="step ace"><span class="tag bb">🐕 THE FARM DOG</span><span class="rk bb">👑</span><span class="who bb">'+esc(FA.name)+'<small>'+esc(FA.club)+(FA.stars!=null?' · '+esc(FA.stars)+'★':'')+(FA.clubId?' · <a class="cid" href="https://play.smallball.com/#/team/'+esc(FA.clubId)+'" target="_blank">ID '+esc(FA.clubId)+'</a>':'')+'</small></span><span class="wl bb"><b>'+(FA.rdef||0)+'</b>defenses</span></div>':'<div class="step ace open"><span class="tag bb">🐕 THE FARM DOG</span><span class="rk bb">🌱</span><span class="who bb">The Farm mound is open<small>The first club on the Farm holds it</small></span><span class="wl bb"></span></div>')
 +(FL.length?FL.map(function(p,i){return '<div class="step'+(i===0?' top':'')+(+p.rank<=(F.moundOpenTo||1)?' shot':'')+'" style="--i:'+Math.min(i+1,9)+'"><span class="rk bb">#'+esc(p.rank)+'</span><span class="who bb">'+esc(p.name)+'<small>'+esc(p.club)+(p.stars!=null?' · '+esc(p.stars)+'★':'')+(p.clubId?' · <a class="cid" href="https://play.smallball.com/#/team/'+esc(p.clubId)+'" target="_blank">ID '+esc(p.clubId)+'</a>':'')+'</small></span><span class="wl bb">'+p.w+'-'+p.l+'</span></div>';}).join(''):'<div class="empty">Nobody on the Farm climb yet. Register a 6★-or-under club on the Master Form.</div>')+'</div></div>';
h+='<div><h2 class="bb">Charging the Farm</h2><div class="fights">'+(FC.length?FC.map(function(c){return '<div class="fight '+(c.type==='Title'?'title':'')+'"><span class="kind bb">'+(c.type==='Title'?'FARM TITLE FIGHT':c.type==='Revenge'?'REVENGE':'LADDER')+'</span><div class="vs bb">🥊 '+esc(c.ch)+'<em>VS</em>'+esc(c.df)+'</div><div class="meta"><span>'+esc(c.status)+'</span><span class="bb" style="font-size:20px">⏱ '+left(c.deadline)+'</span></div></div>';}).join(''):'<div class="empty">No Farm charges right now.</div>')+'</div>';
h+='<h2 class="bb">Farm results</h2>'+(FM.length?'<div class="results">'+FM.slice(0,8).map(function(m){var tie=m.wr!==''&&m.wr===m.lr;return '<div class="res"><div class="d">'+day(m.date)+' · '+esc(m.type)+(m.game?' · game '+esc(m.game):'')+'</div><div class="w bb">'+esc(m.w)+(tie?' ties ':' over ')+esc(m.l)+'</div>'+(m.wr!==''?'<div class="d">'+esc(m.wr)+'-'+esc(m.lr)+' · '+esc(m.outcome)+'</div>':'')+'</div>';}).join('')+'</div>':'<div class="empty">No Farm games yet.</div>');
if((F.calledUp||[]).length)h+='<h2 class="bb">📣 Called up</h2><div class="results">'+F.calledUp.map(function(p){return '<div class="res"><div class="w bb">'+esc(p.name)+'</div><div class="d">'+esc(p.club)+' graduated to Hold the Hill</div></div>';}).join('')+'</div>';
h+='</div></div>';}
h+='<!--TAB:bucks-->';
var fo=function(o){o=+o;return o>0?'+'+o:'−'+Math.abs(o);};
var WL=D.wallet||[],IT=D.items,SK=D.streaks;
if(WL.length){h+='<h2 class="bb">💰 Club Bucks</h2><div class="note">Everyone starts the season with 1,000. Earn more by playing Hill games'+(SK?' and keeping a 🔥 streak':'')+'; spend them on bets, wagers and the shop.</div><table class="wal"><tr><th></th><th>Player</th><th style="text-align:right">BB</th>'+(SK?'<th>🔥</th>':'')+(IT?'<th>Holding</th>':'')+'</tr>'
+WL.map(function(x,i){return '<tr><td class="r">'+(i+1)+'</td><td class="n">'+(x.ace?'♠ ':'')+esc(x.name)+'<small>'+esc(x.club)+'</small></td><td class="bk">'+x.bank+'</td>'+(SK?'<td>'+(x.streak?'🔥 '+x.streak:'<span style="opacity:.35">–</span>')+'</td>':'')+(IT?'<td class="it">'+(x.items.length?x.items.join(' '):'<span style="opacity:.35">–</span>')+(x.cool?' <small style="font-size:11px;opacity:.6">⏳</small>':'')+'</td>':'')+'</tr>';}).join('')+'</table>';}
if(IT){h+='<h2 class="bb">🛒 The shop</h2><div class="note">Buy on the Master Form. The Ace pays '+IT.aceX+'×. One item per side per charge'+(IT.cooldown?', one per player every '+IT.cooldown+' hours':', as many a day as you like')+'.</div><div class="shop">'+IT.items.map(function(x){return '<div><b>'+x.price+'</b>'+x.icon+' '+esc(x.name)+'<small>'+esc(x.what)+'</small></div>';}).join('')+'</div>';}
if(IT||SK){var msl=SK?Object.keys(SK.ms||{}).map(function(k){return k+'d +'+SK.ms[k];}).join(' · '):'';h+='<div class="note" style="margin-top:12px">💵 <b>Getting paid:</b> every Hill game +₵'+IT.play.played+', the winner +₵'+IT.play.win+' more, the challenger +₵'+(IT.play.charge||0)+(SK?'. 🔥 Any day you play: +'+SK.day+', plus +'+SK.step+' per day in a row (up to +'+SK.max+'). Streak bonuses: '+esc(msl)+'. 🌧️ Rain Delay saves a missed day.':'.')+'</div>';}
h+='<!--TAB:book-->';
if(D.bookOn){var bo=D.bookOpen||[];
h+='<h2 class="bb">🎰 The Sportsbook</h2><div class="book"><div>'+(bo.length?bo.map(function(L){var fa=L.fav==='away';return '<div class="ln"><div class="t"><span>'+esc(L.id)+' · play money</span><span>Betting closes · '+left(L.closes)+'</span></div><div class="g"><span class="bb">'+esc(L.away)+'</span><b>'+fo(L.aml)+'</b><span>'+(fa?'−1.5 ':'+1.5 ')+'('+fo(fa?L.frl:L.drl)+')</span><span>O '+esc(L.total)+' ('+fo(L.ou)+')</span><span class="bb">'+esc(L.home)+'</span><b>'+fo(L.hml)+'</b><span>'+(fa?'+1.5 ':'−1.5 ')+'('+fo(fa?L.drl:L.frl)+')</span><span>U '+esc(L.total)+' ('+fo(L.ou)+')</span></div></div>';}).join(''):'<div class="empty">Bet on the 🔮 matchup lines below, before the charge. Betting on a matchup closes the moment the charge is made: no peeking at results.</div>')+'<p style="opacity:.75;font-size:13px">Play money. Bet on the Master Form: up to 4.2% of your Club Bucks (250 tops). No betting on yourself or your own games; that’s what 🤝 wagers are for.</p></div></div>';
var WG=D.wagers;
if(WG){var wrow=function(x,st){return '<div class="r" style="grid-template-columns:62px minmax(0,1fr) auto"><span class="bb" style="opacity:.6;font-size:15px">'+esc(x.id)+'</span><span class="bb">'+esc(x.m)+' <small style="display:inline;opacity:.6">vs</small> '+esc(x.t)+'<small>'+esc(x.terms)+' · ₵'+x.ms+(x.ts!==x.ms?' vs ₵'+x.ts:' each')+'</small></span><b style="text-align:right">'+st+'</b></div>';};
h+='<div class="fut cup"><h3 class="bb">🤝 Head-to-head wagers</h3><div style="font-size:13px;opacity:.7;margin-bottom:6px">Bet Club Bucks straight against another Hill player: up to '+(WG.pct||4.2)+'% of your Club Bucks a side, '+(WG.flat||250)+' tops ('+(WG.big||10)+'% with the commish’s OK), straight up, odds or a run line. They accept on the Master Form, and your next BigLeague game against each other settles it once it airs. No house cut. <b style="color:#ffd166">Funny business costs you your bucks (split across the league), and worse.</b></div>'
+(WG.live.length||WG.open.length?WG.live.map(function(x){return wrow(x,x.st==='Airing'?'📺 Airing':'⚾ Game on · '+left(x.dl));}).join('')+WG.open.map(function(x){return wrow(x,'Open · '+left(x.exp));}).join(''):'<div class="empty">No wagers on right now. Call somebody out on the Master Form.</div>')+'</div>';}
var FU=D.futures;
if(FU&&FU.rows&&FU.rows.length){var mx=Math.max.apply(null,FU.rows.map(function(x){return x.pct;}))||1;
h+='<div class="fut cup"><h3 class="bb">♠️ Season '+esc(D.season)+' Ace futures</h3><div style="font-size:13px;opacity:.7;margin-bottom:6px">Odds to be on the mound when the season ends. The season is played out 2,000 times every hour. Arrows show the move since midnight. Bet on who finishes as the Ace on the Master Form (anyone but yourself).</div>'
+FU.rows.slice(0,10).map(function(x){var mv=x.move>0?'<span class="up">▲ '+x.move+'</span>':x.move<0?'<span class="dn">▼ '+Math.abs(x.move)+'</span>':'<span style="opacity:.4">–</span>';return '<div class="r"><span class="bb" style="font-size:18px;opacity:.7">'+(x.rank===0?'♠':'#'+x.rank)+'</span><span class="bb">'+esc(x.name)+'<small>'+esc(x.club)+' · '+x.pct+'%</small></span><span class="bar"><i style="width:'+Math.round(x.pct/mx*100)+'%"></i></span><b>'+fo(x.odds)+'</b>'+mv+'</div>';}).join('')+'</div>';}

var PO=D.pot||[];
if(PO.length){var pre=D.seasonStart&&new Date(D.seasonStart)>new Date();h+='<div class="fut cup"><h3 class="bb">🔮 Matchup lines'+(pre?' · preview':'')+'</h3><div style="font-size:13px;opacity:.7;margin-bottom:6px">'+(pre?'<b style="color:#ffd166">Betting opens at kickoff.</b> ':'')+'Every charge that could happen right now. Bet on the Master Form before the charge is made: betting locks the moment it is. Not played within 48 hours? Your bet comes back.</div>'
+'<div class="r ml hd"><span>Charging</span><b>Odds</b><span style="text-align:right">@ Holding</span><b>Odds</b></div>'
+PO.slice(0,24).map(function(L){var oc=function(o){return '<b class="'+(+o<0?'fv':'dg')+'">'+fo(o)+'</b>';};return '<div class="r ml"><span class="bb">'+esc(L.ch)+(L.t?' <small style="display:inline;color:#ffd166">♠ title</small>':'')+'</span>'+oc(L.a)+'<span class="bb" style="text-align:right">@ '+esc(L.df)+'</span>'+oc(L.h)+'</div>';}).join('')+'<div class="note" style="margin-top:8px"><span class="fv">−120</span> favorite · <span class="dg">+150</span> underdog</div></div>';}}
h+='<!--TAB:season-->';
var aw=D.awards||[],cp=D.cup||[];
if(aw.length){h+='<h2 class="bb">🏆 Season '+esc(D.season)+' hardware'+(D.seasonClosed?' · final':' · race')+'</h2><div class="hw"><div class="cup"><h3 class="bb">🏆 The Bench Clearer Cup</h3>'+(cp.length?cp.map(function(x,i){return '<div class="r"><b>'+(i+1)+'</b><span class="bb">'+esc(x.name)+'<small>'+esc(x.club)+'</small></span><span class="bb" style="font-size:20px">'+x.pts+'</span></div>';}).join(''):'<div class="empty">No Brawl points yet. The first payday is midnight.</div>')+'</div><div><div class="aws">'+aw.filter(function(a){return a.name!=='The Bench Clearer Cup';}).map(function(a){return '<div class="aw"><div class="i">'+a.icon+'</div><div class="t bb">'+esc(a.name)+'</div><div class="w bb">'+(a.who?esc(a.who):'—')+'</div><div class="v">'+(a.who?esc(a.value):esc(a.note||'up for grabs'))+'</div><div class="q">'+esc(a.what)+'</div></div>';}).join('')+'</div>'+(D.prizes?'<div class="prize">🎁 <b>Prizes:</b> '+esc(D.prizes)+'</div>':'')+'</div></div>';}
var pts=[10,20,40,80,160,320,320,320];
h+='<!--TAB:how--><h2 class="bb">How the Hill works</h2><div class="how">'
+'<div class="card"><h3 class="bb">🥊 Charge the hill</h3><p>Pick a fight with anyone up to <b>3 spots above you</b>. Reach higher, win bigger.</p><div class="reach"><div class="no">#2 · too far</div><div class="ok">#3 · win by 4+</div><div class="ok">#4 · win by 3+</div><div class="ok">#5 · just win</div><div class="me">#6 · YOU</div></div></div>'
+'<div class="card"><h3 class="bb">⚾ Play it, report it</h3><div class="steps3"><div><b>1</b>Charge on the form. The clock starts.</div><div><b>2</b>The challenger starts the game in SmallBall as the visitor, at the defender\\'s park. The first game counts.</div><div><b>3</b>Nothing to report: the Hill finds the game on SmallBall by itself. Hand reports still work as a backup. Results post once the game has aired: no spoilers.</div></div><p style="opacity:.75;font-size:13px">Win by enough and you take their spot. Win short of the margin and nobody moves. Lose and you drop as many spots as you reached up (at least one). A tie: the defender holds.</p></div>'
+'<div class="card"><h3 class="bb">♠ Points per defense</h3><p>Every title defense pays double the last, up to 320.</p><div class="bars">'+pts.map(function(p,i){return '<div style="height:'+(p/320*100)+'%;animation-delay:'+(i*0.1)+'s"><span>'+p+'</span><i>D'+(i+1)+'</i></div>';}).join('')+'</div><p style="margin-top:28px">Hold it six times and every defense after that is worth 320.</p></div>'
+'<div class="card"><h3 class="bb">⏰ The open mound</h3><p>Only <b>#1</b> can charge the Ace at first. If nobody charges, <b>#2</b> gets a title shot after 8 hours, then one more spot each day, down to <b>#5</b> (it never widens overnight). Any win takes the hill: no margins on the mound.</p><p>🩹 <b>Lose a charge at the Ace</b> (title, Bell or revenge) and you limp back to <b>#5</b>, then recover for <b>2 hours</b> (<b>3</b> if the Ace wore 🥊 Brass Knuckles) before you can charge anyone.</p><p>🔔 <b>The Bell:</b> a few times a week, at random but never at night, the Bell rings for an hour (30-minute heads-up in Discord). While it rings, <b>anyone</b> on the climb can charge the Ace, first one in. Win by <b>3+</b> to take the hill; a smaller win makes you the <b>#1 contender</b> (no injury). If the Ace wins, they earn a <b>₵500</b> bounty and two days off from the Bell.</p><p class="bb" style="font-size:22px;color:#ffd166">Open to '+((D.moundOpenTo||1)===1?'#1':'#1–#'+D.moundOpenTo)+' now</p></div>'
+'<div class="card"><h3 class="bb">🌱 The Farm Hill</h3><p>The ladder for clubs at <b>7.77★ and under</b>; Hold the Hill is for clubs over 7.77★. A <b>mini Hill</b> with softer rules: charge up to <b>3 spots up</b> (Ladder Jumps work), a <b>12-hour</b> rematch wait, and a lost charge drops just 1 spot. Lose at the <b>🐕 Farm Dog</b> and you go to #4 with 20 minutes of rest. a 🔔 Bell about once a day, Revenge at 300 reign points. 🛒 <b>Farm items cost a third of the price</b> and are used on the Farm. 💰 <b>Farm games pay 25% more</b>, up to ₵10,000 a day per owner. Register on the Master Form: a 7.77★-or-under club lands on the Farm by itself. <b>Bring your young clubs:</b> an owner can put as many as they like on the Farm, all on one Club Bucks wallet.</p><p>Grow over 7.77★ and your club is <b>promoted</b> to the bottom of Hold the Hill the next time it holds the Farm mound, with up to 3 of each Farm item, and Farm #1 moves into the doghouse.</p></div>'+'<div class="card"><h3 class="bb">📅 Daily Brawl points</h3><p>Every night at midnight, clubs get paid for where they sit:</p><div class="reach">'+(D.daily||[]).slice(0,6).map(function(v,i){return '<div class="ok">'+(i===0?'♠ Ace':'#'+i)+' · '+v+' pts/day</div>';}).join('')+'</div><p style="opacity:.75;font-size:13px">Defense points plus daily pay = Brawl points. Most at the end of the season wins the The Bench Clearer Cup.</p></div>'
+'<div class="card"><h3 class="bb"><span class="flame">🔥</span> The Ace\\'s Revenge</h3><p>An Ace who built <b>500+ reign points</b> and loses the hill gets one shot back, declared within 12 hours.</p><p>The catch: they must win by <b>more runs than they lost by</b>. Lost 5–3? You need a 3-run win.</p><p style="opacity:.75;font-size:13px">A dethroned Ace without revenge drops to #3..</p></div>'
+'</div><div class="foot">'+(D.formLink?'<a href="'+esc(D.formLink)+'" target="_blank" rel="noopener" style="color:#ffd166">📝 Master Form</a> · ':'')+'Updated '+(D.updated?when(D.updated):'never')+' · refreshes every minute · results appear once each game has aired</div>';
var TABS=[['hill','⛰️ The Hill']].concat(D.farm?[['farm','🌱 Farm Hill']]:[],[['bucks','💰 Club Bucks'],['book','🎰 Sportsbook'],['season','🏆 Season'],['how','📖 How it works']]),parts=h.split(/<!--TAB:(\w+)-->/),P={hill:parts[0]};for(var q=1;q<parts.length;q+=2)P[parts[q]]=(P[parts[q]]||'')+parts[q+1];
var cur=(location.hash||'').slice(1);if(!P[cur])cur='hill';
document.getElementById('app').innerHTML='<nav class="tabs">'+TABS.filter(function(t){return P[t[0]];}).map(function(t){return '<a href="#'+t[0]+'" data-t="'+t[0]+'"'+(t[0]===cur?' class="on"':'')+'>'+t[1]+'</a>';}).join('')+'</nav>'+TABS.filter(function(t){return P[t[0]];}).map(function(t){return '<section class="pane'+(t[0]===cur?' on':'')+'" id="p-'+t[0]+'">'+P[t[0]]+'</section>';}).join('');
function showTab(k){if(!P[k])k='hill';document.querySelectorAll('.tabs a').forEach(function(a){a.className=a.dataset.t===k?'on':'';});document.querySelectorAll('.pane').forEach(function(x){x.className='pane'+(x.id==='p-'+k?' on':'');});}
window.addEventListener('hashchange',function(){showTab((location.hash||'').slice(1));});
var t=[];if(A)t.push('♠ '+A.name+' holds the hill · '+(A.rdef||0)+' defenses');ms.slice(0,8).forEach(function(m){t.push(m.w+(m.wr!==''&&m.wr===m.lr?' ties ':' over ')+m.l+(m.wr!==''?' '+m.wr+'-'+m.lr:''));});ch.forEach(function(c){t.push('🥊 '+c.ch+' charges '+c.df);});if(lad[0])t.push('#1 contender: '+lad[0].name);t.push('Charge the hill: register on the form');
var FT=(D.futures&&D.futures.rows)||[];
if(FT.length){document.getElementById('ticklab').textContent='♠ ACE ODDS';var fo2=function(o){o=+o;return o>0?'+'+o:'−'+Math.abs(o);};
document.getElementById('tick').innerHTML=FT.map(function(x){var mv=x.move>0?'<span class="up">▲'+x.move+'</span>':x.move<0?'<span class="dn">▼'+Math.abs(x.move)+'</span>':'<span style="opacity:.4;font-size:13px">–</span>';return esc(x.name)+' <b style="color:'+(x.move>0?'#4ade80':x.move<0?'#f87171':'#ffd166')+';font-weight:400">'+fo2(x.odds)+'</b> '+mv;}).join('<i>★</i>');}
else document.getElementById('tick').innerHTML=t.map(esc).join('<i>★</i>');
document.querySelectorAll('.cnt').forEach(function(el){var n=+el.dataset.n,k=0,s=Math.max(1,Math.ceil(n/30));var iv=setInterval(function(){k=Math.min(n,k+s);el.textContent=k;if(k>=n)clearInterval(iv);},30);});
</script></body></html>
`;

// ───────────────────────────── 🤖 Discord bot: /charge /item /bet /reach /me ─────────────────────────────
// Discord → Cloudflare Worker (checks Discord's signature) → doPost here. Each command runs the same steps as the
// Master Form (same rules, same public posts in the Hill feed); the player gets a private reply with the outcome.
// Who you are = your Discord user ID on the Players tab (set once with 🔔 Update my Discord ID on the form).
let HB_VIA_ = '';   // v3.96: 'alerts' while a charge from the alerts app runs
let BOT_ = null;   // set while a Discord command runs: collects posts and the rejection instead of the public ❌ post
function doPost(e) {
  let p = {}; try { p = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) { }
  const out = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  if (p && p.dingerBank) { try { return out(dingerBank_(p)); } catch (err) { try { log_('system', 'ERROR (Dinger bank)', String(err && err.stack || err)); } catch (x) { } return out({ ok: false, err: 'The Hill hit a snag. It will try again.' }); } }
  const secret = norm_(PropertiesService.getScriptProperties().getProperty('BOT_SECRET'));
  if (!secret || norm_(p.secret) !== secret) return out({ ok: false, content: '🔒 Not allowed.' });
  let content = '', comps = [];
  let onHill = null, data = null;
  try { content = hillBotRun_(p); if (content && typeof content === 'object') { comps = content.components || []; onHill = content.onHill === undefined ? null : content.onHill; data = content.data || null; content = content.content; } }
  catch (err) { content = err instanceof HillError ? '❌ ' + err.message : '❌ Something went wrong on our end. The commish has been flagged.'; if (!(err instanceof HillError)) try { log_('bot', 'ERROR', String(err && err.stack || err)); } catch (x) { } }
  finally { BOT_ = null; HB_VIA_ = ''; }
  content = String(content).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '(email hidden)');
  const reply = !!(p.app_id && p.token) && !p.no_reply;
  if (reply) hillBotReply_(p.app_id, p.token, content, comps);
  return out({ ok: true, content: content, components: comps, onHill: onHill, replied: reply, data: data });
}
function hillBotReply_(appId, token, content, comps) {
  try {
    UrlFetchApp.fetch('https://discord.com/api/v10/webhooks/' + appId + '/' + token + '/messages/@original', { method: 'patch', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ content: String(content).slice(0, 1990), components: comps || [], allowed_mentions: { parse: [] } }) });
  } catch (e) { }
}
// Your Google account on the Hill, from your Discord user ID (either ladder).
function hillBotEmail_(uid) {
  const hit = ownerRows_().rows.find(function (r) { return norm_(r.DiscordID).replace(/\D/g, '') === uid; });
  if (!hit) fail_('You\'re not on the Hill yet. Press the `🎟️ Join` button (or `/join clubs:12345 hill_club:12345 stars:8`) to step on. Already on it from the form? Send the Master Form once with **🔔 Update my Discord ID** to link this Discord.');
  return lc_(acct_(hit.Email));
}
// Run a form action as this player and turn the outcome into the private reply.
function hillBotForm_(email, action, f) {
  BOT_ = { posts: [], err: '', via: HB_VIA_ };
  f[Q.ACTION] = action;
  handleSubmission_({ email: email, action: action, f: f, bot: true });
  if (BOT_.err) return '❌ ' + BOT_.err;
  const said = BOT_.posts.map(function (s) { return String(s).split('\n').filter(function (l) { return l.indexOf(POST_BREAK_) < 0 && !/Live HtH Leaderboard/.test(l); }).join('\n').trim(); }).filter(Boolean);
  return said.length ? '✅ ' + said.join('\n\n').replace(/<@!?(\d+)>/g, '@member') : '✅ Done.';
}
// A list pick from Discord: exact, or the one label that starts with what Discord sent (choices are cut at 100).
function hillBotPick_(want, labels, what) {
  const w = lc_(want); if (!w) fail_('Pick ' + what + '.');
  const exact = labels.filter(function (l) { return lc_(l) === w; }); if (exact.length) return exact[0];
  const pre = labels.filter(function (l) { return lc_(l).indexOf(w) === 0; }); if (pre.length === 1) return pre[0];
  const has = labels.filter(function (l) { return lc_(l).indexOf(w) >= 0; }); if (has.length === 1) return has[0];
  fail_((pre.length || has.length ? 'More than one ' + what + ' matches "' + want + '". Pick one from the list as you type.' : 'No ' + what + ' matches "' + want + '" right now. Start typing and pick one from the list.'));
}
// 🎟️ Step onto the Hill from Discord: no Google account needed (your key is discord:<your ID>). Same rules as
// registering on the form: one club per owner, and clubs at the Farm line or under go to the 🌱 Farm.
function hillBotJoin_(p, uid) {
  const u = p.user || {}, id = norm_(p.hill_club).replace(/\D/g, '');
  if (!id) fail_('Which club for the Hill? Give its club ID.');
  const mine = ownerRows_().rows.filter(function (r) { return norm_(r.DiscordID).replace(/\D/g, '') === uid; });
  const on = mine.find(function (r) { return r._lad !== 'farm'; }) || mine[0];
  const name = (on && norm_(on.Discord)) || norm_(u.username || u.global_name);   // 🏷️ v4.46: an owner already on the Hill keeps their Hill name (Slip showed up as his Discord username)
  let who = 'discord:' + uid;
  if (on && on.Status !== 'Retired') {   // 🎫 v4.03: a held Extra Hill Club lets an owner already on Hold the Hill /join with another club
    const C = cfg_(), slot = on._lad !== 'farm' && itemsOn_(C) && holds_(inventory_(C), on.Email, 'slot') > 0;
    const swap = !slot && on._lad !== 'farm' && lc_(C.SWAP_PRICE) !== 'off' && norm_(on.ClubID) !== id;   // 🔁 v4.33: /join with another club swaps it in
    if (!slot && !swap) return '⛰️ You\'re already on ' + (on._lad === 'farm' ? 'the 🌱 Farm Hill' : 'Hold the Hill') + ' with **' + esc_(on.Club) + '** (' + norm_(on.ClubID) + ').' +
      (on._lad !== 'farm' && itemsOn_(C) ? ' Want another club up there? Buy a 🎫 **Extra Hill Club** in the 🛒 Hill Shop, then `/join` with it.' : '');
    who = acct_(on.Email);
  }
  let club = norm_(p.club_name);
  if (!club) { try { const g = clubGames_(id)[0]; if (g) club = norm_(String(g.away_team_id) === id ? g.away_name : g.home_name); } catch (e) { } }
  if (!club) fail_('SmallBall shows no games for club ' + id + ', so we can\'t find it. Check the number on the club page.');
  const f = {}; f[Q.DISCORD] = name; f[Q.DISCORD_ID] = uid; f[Q.OWNER] = norm_(p.owner) || name; f[Q.CLUB] = club; f[Q.CLUB_ID] = id; f[Q.STARS] = norm_(p.stars);
  return hillBotForm_(who, ACTIONS.REGISTER, f);
}
// Everyone you could name on a charge (both ladders), as the form shows them.
function hillBotOpps_() {
  const ranked = function () { return players_().rows.filter(function (p) { return p.Status === 'Active' && hasRank_(p) && Number(p.Rank) > 0; }).sort(function (a, b) { return Number(a.Rank) - Number(b.Rank); }); };
  const out = ranked().map(function (p) { return { label: oppLabel_(p), id: norm_(p.ClubID), name: lc_(p.Discord), rank: Number(p.Rank), farm: false }; });
  if (farmReady_()) try { withLad_('farm', function () { ranked().forEach(function (p) { out.push({ label: oppLabel_(p), id: norm_(p.ClubID), name: lc_(p.Discord), rank: Number(p.Rank), farm: true }); }); }); } catch (e) { }
  return out;
}
function hillBotCharge_(email, p) {
  const tw = String(p.opponent || '').split('~');   // v3.85: buttons send "target~myClubId" (which of your clubs is charging)
  if (tw.length > 1 && !norm_(p.club)) p = Object.assign({}, p, { club: tw[1] });
  const want = norm_(tw[0]), l = lc_(want).replace(/[^\w#🌱 ]/g, ' ').trim();
  let label = '';
  if (/^(ace|the ace|mound|title)$/.test(l) || /^♠/.test(want)) label = ACE_CHOICE;
  else if (/^(farm ?dog|dog|🌱 🐕.*)$/.test(lc_(want))) label = FARM_ACE_CHOICE;
  else {
    const all = hillBotOpps_(), farmOnly = /^🌱|farm/.test(lc_(want));
    const pool = farmOnly ? all.filter(function (o) { return o.farm; }) : all;
    const m = /^#?(\d{1,3})$/.exec(want);
    let hit = pool.filter(function (o) { return lc_(o.label) === lc_(want); });   // a label picked from the list ("#1 · name · 13135": its digits aren't an ID)
    if (!hit.length) hit = pool.filter(function (o) { return o.id === want.replace(/\D/g, '') && want.replace(/\D/g, '').length >= 3; });
    if (!hit.length && m) hit = pool.filter(function (o) { return !o.farm && o.rank === Number(m[1]); });
    if (!hit.length) hit = pool.filter(function (o) { return o.name === lc_(want); });
    label = hit.length === 1 ? hit[0].label : hillBotPick_(want, pool.map(function (o) { return o.label; }), 'club to charge');
  }
  const f = {}; f[Q.OPPONENT] = label;
  if (norm_(p.item)) { const k = itemKeyOf_(p.item); if (!k) fail_('No item called "' + norm_(p.item) + '".'); f[Q.USE_ITEM] = itemLabel_(k); }
  if (norm_(p.call)) f[Q.CALL] = norm_(p.call);   // 🎯 v4.48
  if (norm_(p.club)) f[Q.MY_CLUB] = norm_(p.club);
  const res = hillBotForm_(email, ACTIONS.CHALLENGE, f);
  // ▶ v3.90 (Slip, Dec 15: "one-touch charges... seamless charge then challenge/initiate the game"): a charge that went through gets a
  // ▶ Start the game link: SmallBall as your charging club with the opponent's page open (the Club Kit lines up Play; you press it).
  if (/^✅/.test(res)) { const u = hillStartUrl_(email); if (u) return { content: res + '\n\n▶ Start a **BigLeague** game as the visitor: the button opens SmallBall as your club with your opponent ready. You press Play.', components: [{ type: 1, components: [{ type: 2, style: 5, label: '▶ Start the game', url: u }] }], play: u }; }
  return res;
}
// The newest open charge this account made (either ladder), as a SmallBall link: ?sbx_as=<your club> (the Club Kit switches to it)
// and #/team/<their club>. '' when it can't be found.
function hillStartUrl_(email) {
  let best = null;
  LADS_.forEach(function (lad) { if (lad && !farmReady_()) return; try { withLad_(lad, function () {
    const pt = players_();
    challenges_().rows.forEach(function (c) {
      if (OPEN.indexOf(c.Status) < 0 || lc_(acct_(c.Challenger)) !== email) return;
      const t = Date.parse(c.Created) || 0, cP = findBy_(pt, c.Challenger), dP = findBy_(pt, c.Defender);
      if (cP && dP && (!best || t > best.t)) best = { t: t, me: norm_(cP.ClubID), opp: norm_(dP.ClubID) };
    });
  }); } catch (e) { } });
  return best && best.me && best.opp ? 'https://play.smallball.com/?sbx_as=' + encodeURIComponent(best.me) + '#/team/' + encodeURIComponent(best.opp) : '';
}
// 🥊 Tap-to-charge: who you can reach right now, as buttons (both ladders). Rules are still checked on the charge.
const btnRows_ = function (btns) { const out = []; for (let k = 0; k < btns.length && out.length < 5; k += 5) out.push({ type: 1, components: btns.slice(k, k + 5) }); return out; };
function hillBotChargeMenu_(email) {
  const mine = ownerRows_().rows.filter(function (r) { return lc_(acct_(r.Email)) === email; }), btns = [], notes = [];
  { const L = mine.length && mine.every(function (r) { return chargeLock_(r); }) ? chargeLock_(mine[0]) : null; if (L) return { content: chargeLockMsg_(L), components: [] }; }   // 🔒 v4.06
  const perLad = {}; mine.forEach(function (r) { const k = r._lad || ''; if (r.Status === 'Active') perLad[k] = (perLad[k] || 0) + 1; });
  mine.forEach(function (r) {
    withLad_(r._lad || '', function () {
      const C = cfg_(), pt = players_(), ct = challenges_(), farm = r._lad === 'farm';
      const me = pt.rows.find(function (x) { return norm_(x.ClubID) === norm_(r.ClubID) && x.Status === 'Active'; }) || r;
      const multi = perLad[r._lad || ''] > 1, by = multi ? '~' + norm_(me.ClubID) : '';   // v3.85: 2+ clubs here → each button names the club charging
      const tag = (farm ? '🌱 ' : '') + (multi ? norm_(me.ClubID) + ' ▸ ' : '');
      if (chargeLock_(me)) { notes.push(tag + esc_(me.Club) + ': 🔒 charges locked by the commish.'); return; }   // v4.07
      const open = openFor_(ct, me.Email);
      if (open) { notes.push(tag + esc_(me.Club) + ': already in a fight (' + open.ID + '). Finish it first.'); return; }
      const rest = restUntil_(me.Email);
      if (rest) { notes.push(tag + esc_(me.Club) + ': 🩹 recovering until ' + Utilities.formatDate(rest, 'America/New_York', 'EEE h:mm a') + ' ET.'); return; }
      const ace = ace_(pt);
      if (ace === me) { notes.push(tag + esc_(me.Club) + ': you ' + (farm ? 'are the 🐕 Farm Dog' : 'hold the mound') + '. Defend it!'); return; }
      if (ace && !sameOwner_(me, ace)) { const openTo = moundOpenTo_(C), B = bellState_(C);
        const gold = !farm && homegrown_()[norm_(me.ClubID)] && itemsOn_(C) && holds_(inventory_(C), me.Email, 'golden') > 0;
        if (heavy_(me) ? Number(me.Rank) === 1 : Number(me.Rank) <= openTo || (B.open && !B.used && !B.shield) || gold) btns.push({ type: 2, style: 4, label: (multi ? norm_(me.ClubID) + ' ▸ ' : '') + (farm ? '🐕 Farm Dog: ' : '♠ The Ace: ') + String(ace.Discord).slice(0, 40) + (gold && !(Number(me.Rank) <= openTo || (B.open && !B.used && !B.shield)) ? ' 🥇' : ''), custom_id: 'hc:' + (farm ? 'farmdog' : 'ace') + by }); }
      const hv = heavy_(me), reach = hv ? 1 : Number(C.CHALLENGE_REACH) || 3, itOn = itemsOn_(C) && !hv;   // 🎫 heavy: one spot, no jump
      if (hv) notes.push(tag + esc_(me.Club) + ': 🎫 heavy, one spot at a time' + (Number(me.Rank) === 1 ? '' : ' (the Ace from #1 only)') + '.');
      ladder_(pt).forEach(function (p) {
        const gap = Number(me.Rank) - Number(p.Rank);
        if (p === me || gap < 1 || p.Status !== 'Active' || (gap > reach && !(itOn && gap === reach + 1)) || sameOwner_(me, p)) return;
        btns.push({ type: 2, style: gap === reach + 1 ? 2 : 1, label: (tag + '#' + p.Rank + ' ' + p.Discord + (gap === reach + 1 ? ' 🪜' : '')).slice(0, 80), custom_id: 'hc:' + norm_(p.ClubID) + by });
      });
    });
  });
  if (!mine.length) fail_('You\'re not on the Hill yet. Press the `🎟️ Join` button first.');
  return { content: '🥊 **Who are you charging?**' + (notes.length ? '\n' + notes.join('\n') : '') + (btns.length ? '\n-# 🪜 = one spot past your reach: needs a Ladder Jump.' : '\nNobody is in reach right now.'), components: btnRows_(btns.slice(0, 25)) };
}
// Picked a target: offer the items you hold that could go on this charge, or charge straight away.
function hillBotChargePick_(email, p) {
  const t = norm_(p.target); if (!t) fail_('Pick who to charge.');
  const tt = t.split('~')[0], by = norm_(t.split('~')[1]);   // v3.85: "~myClubId" = which of your clubs is charging
  const C = cfg_(), title = tt === 'ace' || tt === 'farmdog';
  if (!itemsOn_(C)) return hillBotCharge_(email, { opponent: t });
  const hgOk = !by || !!homegrown_()[by];   // 🥇 only on the club that came up from the Farm (the charge checks it again)
  const inv = inventory_(C), keys = (title ? ['golden', 'knuckles', 'eraser', 'mulligan', 'bounty', 'double'] : ['eraser', 'jump', 'jumpplus', 'double', 'bench']).filter(function (k) { return holds_(inv, email, k) > 0 && (k !== 'golden' || hgOk); });
  if (!keys.length) return hillBotCharge_(email, { opponent: t });
  const btns = [{ type: 2, style: 3, label: 'Charge, no item', emoji: { name: '🥊' }, custom_id: 'hcx:' + t + ':-' }].concat(keys.map(function (k) { return { type: 2, style: 1, label: (k === 'knuckles' ? '💥 Knockout Punch' : itemLabel_(k)) + ' ×' + holds_(inv, email, k), custom_id: 'hcx:' + t + ':' + k }; }));
  return { content: '🎒 Use an item on this charge?', components: btnRows_(btns) };
}
// ⛰️ Menu: post the Hill panel (tap to charge, bet, shop, see your wallet, join) in the Hill feed.
function botChannelOf_(url) {
  if (!url) return '';
  const key = 'chan_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, url)).slice(0, 20), cache = CacheService.getScriptCache();
  const got = cache.get(key); if (got !== null) return got;
  let cid = ''; try { const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true }); if (r.getResponseCode() === 200) cid = norm_(JSON.parse(r.getContentText()).channel_id); } catch (e) { }
  cache.put(key, cid, 21600); return cid;
}
// Discord's 1015 block on Google's servers: send the webhook post through the bot's relay (Cloudflare) right away.
function hookRelay_(url, body) {
  const pr = PropertiesService.getScriptProperties(), secret = norm_(pr.getProperty('BOT_SECRET')); if (!secret) return 0;
  const worker = norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
  try { return UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/hook', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ secret: secret, url: url, body: body }) }).getResponseCode(); } catch (e) { return 0; }
}
function botSend_(cid, body, why) {
  const pr = PropertiesService.getScriptProperties(), secret = norm_(pr.getProperty('BOT_SECRET'));
  if (!secret || !cid) { if (why) why.text = !secret ? 'no shared secret saved' : 'no channel found'; return 0; }
  const worker = norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
  try { const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/send', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ secret: secret, channel_id: cid, body: body }) }); if (why) why.text = r.getContentText().slice(0, 200); return r.getResponseCode(); } catch (e) { if (why) why.text = String(e); return 0; }
}
function adminBotPostHillPanel() {
  const ui = SpreadsheetApp.getUi(), C = cfg_();
  const r = ui.prompt('⛰️ Post the Hill panel', 'Channel ID to post it in (blank = the Hill feed):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const cid = norm_(r.getResponseText()).replace(/\D/g, '') || botChannelOf_(norm_(C.DISCORD_WEBHOOK_URL));
  const body = { content: '', allowed_mentions: { parse: [] },
    embeds: [{ color: 0xF5B301, title: '⛰️ Hold the Hill', description: 'Use the buttons below this message. Only you see the replies.\n\n`🥊 Charge` picks who you\'re charging from who\'s in reach\n`🎰 Bet` shows today\'s lines: pick one, set a stake (0 = your free bet)\n`🛒 Shop` buys an item with Club Bucks\n`💰 Me` opens your account: spot, Club Bucks, items, fight, recovery\n`🎟️ Join` puts you on the Hill (7.77★ and under → 🌱 Farm)\n`❓ How it works` walks you through it\n\n-# Same rules as the Master Form, which still works too.' }],
    components: [{ type: 1, components: [
      { type: 2, style: 4, label: 'Charge', emoji: { name: '🥊' }, custom_id: 'hcharge' },
      { type: 2, style: 3, label: 'Bet', emoji: { name: '🎰' }, custom_id: 'hbet' },
      { type: 2, style: 1, label: 'Shop', emoji: { name: '🛒' }, custom_id: 'hshop' },
      { type: 2, style: 2, label: 'Me', emoji: { name: '💰' }, custom_id: 'hme' },
      { type: 2, style: 2, label: 'Join', emoji: { name: '🎟️' }, custom_id: 'tjoin' }] }, { type: 1, components: [
      { type: 2, style: 2, label: 'How it works', emoji: { name: '❓' }, custom_id: 'help:hill' }] }] };
  const why = {}, code = botSend_(cid, body, why);
  ui.alert(code === 200 ? '⛰️ Hill panel posted.' : 'Couldn\'t post it (' + code + ': ' + (why.text || '') + ') in channel ' + cid + '.\n\n"not allowed" = the shared secret here doesn\'t match Cloudflare (🤖 menu). "Missing Access" = Spidey Bot can\'t see that channel (give it View Channel + Send Messages there).');
}
// 🃏 Feed posts as cards: a colored stripe, a bold title, the rest below. Pings stay above the card so they still
// ping. CARD_POSTS = false on Config turns it off. Charges, new Aces and the Prop of the Hour go out through the
// bot with buttons (🎰 bet on it, 🥊 charge) when the bot is set up; anything that fails falls back to plain text.
const CARD_COL_ = [[/^(🥊|⚔)/, 0xE74C3C], [/^(👑|♠)/, 0xF5B301], [/^(🎯|🎰|🎟|💸|🎲|🌙|💰)/, 0x2ECC71], [/^🛒/, 0x9B59B6], [/^🔔/, 0xE67E22], [/^🩹/, 0x95A5A6], [/^(🌱|🐕)/, 0xA4372A], [/^(❌|⚠)/, 0xC8102E], [/^(🏆|🎉|✅)/, 0x3BA55D]];
function cardOf_(chunk) {
  const lines = String(chunk).split('\n').filter(function (l) { return l.indexOf(POST_BREAK_) < 0; });
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  if (!lines.length) return null;
  const pings = (String(chunk).match(/<@!?\d+>/g) || []).filter(function (m, i, a) { return a.indexOf(m) === i; });
  // a "## Heading" near the top is the title; otherwise a plain first line is
  const hi = lines.slice(0, 3).findIndex(function (l) { return /^#{1,3}\s+/.test(l); });
  const ti = hi >= 0 ? hi : 0;
  let first = lines[ti].replace(/^#{1,3}\s+/, '').trim(), title = '', body = lines.filter(function (l) { return !/^📢( <@!?\d+>)+$/u.test(l.trim()); });   // 📢 a pings-only line: those already sit above the card
  if (first.length <= 240 && !/\]\(|<@|<t:|^>|^-#/.test(first)) { title = first.replace(/\*\*/g, '').replace(/__/g, ''); body = body.filter(function (l) { return l !== lines[ti]; }); }
  const key = (title || first).replace(/^[\s*_>#-]+/, '');
  let color = 0x3B82F6; CARD_COL_.some(function (c) { if (c[0].test(key)) { color = c[1]; return true; } return false; });
  const card = { color: color }; if (title) card.title = title.slice(0, 256);
  const art = dramaArt_(title, body); if (art) { body = art.body; card.image = { url: art.url }; }
  else { const big = momentArt_(lines); if (big) card.image = { url: big }; }
  const desc = body.join('\n').replace(/\]\(<([^>)]+)>\)/g, ']($1)').trim(); if (desc) card.description = desc.slice(0, 4000);
  if (!card.title && !card.description) return null;
  if (CHARGE_MOMENT_.test(chunk) || /NEW ACE|NEW FARM DOG/.test(chunk)) card.footer = { text: '🔎 Who can you charge? Type /reach · /charge fires one off' };
  return { content: pings.join(' '), embed: card };
}
// 📺 v4.53 Every way to watch (Slip, Dec 22: "Links to watch on Community Channel, Twitch (Mark if its live), or just the regular game
// site"). Twitch says LIVE only when the bot has just checked Twitch itself (GET /live, tw: true); if it can't tell, there's no mark.
function sbsnLive_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('SBSN_TW'); if (hit) return hit === '1' ? true : hit === '0' ? false : null;
  let v = null;
  try { const w = norm_(PropertiesService.getScriptProperties().getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev';
    const o = JSON.parse(UrlFetchApp.fetch(w.replace(/\/$/, '') + '/live', { muteHttpExceptions: true }).getContentText()); v = o.tw === true ? true : o.tw === false ? false : null; } catch (e) { }
  cache.put('SBSN_TW', v === true ? '1' : v === false ? '0' : '?', 60);
  return v;
}
function watchWays_(gid) {
  const tw = sbsnLive_(), T = 'https://www.twitch.tv/smallballsportsnetwork';
  const game = '[Watch this game](<' + watchUrl_(gid) + '>)', ch = '[Community Channel](<https://play.smallball.com/#/sbsn>)';
  return '📺 ' + (tw === true ? '🔴 **[SBSN is LIVE on Twitch](<' + T + '>)** · ' + game + ' · ' + ch : '**' + game + '** · ' + ch + ' · [SBSN on Twitch](<' + T + '>)' + (tw === false ? ' (off air)' : ''))
    + (tw === false ? '\n📣 [I could use a live SBSN broadcast right now](<https://smallball.club/sbsn/want/?from=' + (isFarm_() ? 'farm' : 'hill') + '>)' : '');   // v4.55: only when the bot is sure Twitch is off air
}
// 🃏 v4.52 Club cards and matchup graphics (Slip, Dec 22: "Bring team logos and owner into the announcements as separate cards",
// "matchup details with all the text now becoming easy to read graphics"). The bot draws them (discord-bot/worker.js /art). The clubs
// are read from the post's own "> ⚔️ / 🛡️ / ♠️ / ✅ / ❌" lines, so queued and retried posts get them too. Nothing is taken out of the
// text unless the pictures really came back, so if the bot is down the post is the plain card it always was.
let CHARGE_ART_ = null;   // the charge being posted right now: { key, m (the graphic), text (what stays as text) }
const CC_ROLE_ = { '⚔': ['charge', '⚔️ Charging', 'swing'], '🛡': ['defend', '🛡️ Defending', 'windup'], '♠': ['defend', '♠️ The Ace', 'windup'], '✅': ['win', '✅ Winner', 'swing'], '❌': ['lose', '❌ Loser', 'windup'] };
function cardClubs_(chunk) {
  const farm = /🌱 \*\*FARM HILL/.test(chunk), out = [], fin = /final \*\*(\d+)–(\d+)\*\*/.exec(chunk);
  String(chunk).split('\n').forEach(function (l) {
    const m = /^> (⚔|🛡|♠|✅|❌)\uFE0F? /u.exec(l), id = m && (/\/team\/(\d+)/.exec(l) || [])[1]; if (!id) return;
    const R = CC_ROLE_[m[1]]; out.push({ id: id, when: R[0], label: (R[0] === 'win' || R[0] === 'lose') && fin ? R[1].split(' ')[0] + ' ' + fin[R[0] === 'win' ? 1 : 2] + ' runs' : farm && m[1] === '♠' ? '🐕 The Farm Dog' : R[1], pose: R[2], line: l });
  });
  const rev = !out.length && /THE ACE'S REVENGE!\*\* .* wants the hill back/.test(chunk) ? (chunk.match(/\/team\/\d+/g) || []).filter(function (x, i, a) { return a.indexOf(x) === i; }) : [];
  if (rev.length === 2) rev.forEach(function (x, i) { out.push({ id: x.replace(/\D/g, ''), when: i ? 'defend' : 'charge', label: i ? '♠️ The Ace' : '🔥 Out for revenge', pose: i ? 'windup' : 'swing', line: null }); });
  if (out.length !== 2 || out[0].id === out[1].id) return null;
  const rows = withLad_(farm ? 'farm' : '', function () { return players_().rows; });
  for (let i = 0; i < 2; i++) { const o = out[i], p = rows.find(function (x) { return norm_(x.ClubID) === o.id; }); if (!p) return null;
    o.p = p; o.club = norm_(p.Club); o.owner = norm_(p.Discord); o.did = norm_(p.DiscordID).replace(/\D/g, ''); o.farm = farm; }
  return out;
}
function artCall_(body) {
  const pr = PropertiesService.getScriptProperties(), secret = norm_(pr.getProperty('BOT_SECRET')); if (!secret) return null;
  const cache = CacheService.getScriptCache(); if (cache.get('ART_DOWN')) return null;
  const worker = norm_(pr.getProperty('BOT_WORKER_URL')) || 'https://smallball-bot.bamafan425.workers.dev'; let why = '';
  try {
    const r = UrlFetchApp.fetch(worker.replace(/\/$/, '') + '/art', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify(Object.assign({ secret: secret }, body)) });
    const o = r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null;
    if (o && o.ok && (o.clubs || []).length === 2 && o.clubs.every(function (x) { return /^https:/.test(x.url); })) return o;
    why = r.getResponseCode() + ' ' + r.getContentText().slice(0, 160);
  } catch (e) { why = String(e); }
  cache.put('ART_DOWN', '1', 600);   // rest ten minutes, so a bot problem can't slow every post
  log_('system', '🃏 Club cards not drawn (posting text)', why); return null;
}
// The embeds for one post: its own card, then the matchup graphic and a card for each club when the bot can draw them.
function artEmbeds_(card, chunk) {
  const E = card.embed;
  try {
    if (/^false$/i.test(norm_(cfg_().CLUB_CARDS))) return [E];
    const cl = cardClubs_(chunk); if (!cl) return [E];
    const CA = CHARGE_ART_ && chunk.indexOf(POST_BREAK_) >= 0 /* the whole post, not a cut-up long one */ && /New charge|CHARGES THE MOUND/.test(chunk) && CHARGE_ART_.key === cl[0].id + ':' + cl[1].id ? CHARGE_ART_ : null;
    const rev = !cl[0].line && /by \*\*more than (\d+)\*\*/.exec(chunk);   // the Ace's Revenge, declared: one picture too
    if (CA || rev) {
      const u = CA ? gamePicUrl_(CA.m) : withLad_(cl[0].farm ? 'farm' : '', function () { return gamePicUrl_({ kind: 'charge', gold: 1, title: cl[0].farm ? "THE FARM DOG'S REVENGE" : "THE ACE'S REVENGE", right: 'ONE GAME', win: -1, head: cl[0].owner + ' wants the hill back', note: 'Must win by more than ' + rev[1], clubs: cl.map(function (c) { return gameClub_(c.p, c.when, { st: gameStars_(c.p) }); }) }); });
      if (!u) return [E];
      const one = Object.assign({}, E, { image: { url: u } }), lb = (String(E.description || '').match(/\n📊 [^\n]*$/) || [''])[0];
      if (CA) one.description = (CA.text + lb).replace(/\]\(<([^>)]+)>\)/g, ']($1)');
      return [one];
    }
    const o = artCall_({ clubs: cl.map(function (c) { return { id: c.id, club: c.club, owner: c.owner, did: c.did, farm: c.farm, pose: c.pose, when: c.when }; }) });
    if (!o) return [E];
    const main = Object.assign({}, E), drop = cl.map(function (c) { return c.line && c.line.replace(/\]\(<([^>)]+)>\)/g, ']($1)').trim(); });
    main.description = String(E.description || '').split('\n').filter(function (l) { return drop.indexOf(l.trim()) < 0; }).join('\n').trim();
    if (!main.description) delete main.description;
    return [main].concat(cl.map(function (c, i) { const k = o.clubs[i], e = { title: c.label, url: teamUrl_(c.id), color: k.color, image: { url: k.url } }; if (k.say) e.description = '*“' + k.say + '”*'; return e; }));
  } catch (e) { try { log_('system', 'ERROR (🃏 club cards)', String(e && e.stack || e)); } catch (x) { } return [E]; }
}
// What goes on a charge's matchup graphic, and the short text that stays beside it (links, the club ID and Discord's own clocks have to be text).
function chargeArt_(c, me, opp, x) {
  CHARGE_ART_ = null;
  const title = x.type === 'Title', knuck = x.IT.used.some(function (u) { return u[1] === 'knuckles' && u[0] === opp; }), who = norm_(me.Discord), why = [];
  if (x.viaBell) why.push('Bell rules');
  if (x.starGap && x.fullNeed > x.needBefore) why.push('Giant Killer: down ' + x.starGap + ' star' + (x.starGap === 1 ? '' : 's'));
  else if (x.needBefore > 1 && !title) why.push('Reaching ' + x.gap + ' spots up');
  if (knuck) why.push(norm_(opp.Discord) + ' wears Brass Knuckles: +1 run');
  const L = bookOn_(cfg_()) ? readTable_(SHEETS.LINES).rows.filter(function (r) { return r.ChallengeID === c.ID; })[0] : null;
  const props = propsFor_(c.ID).map(function (p) { const m = /^\S+ (.*?) \([^)]*\) (homers|strikes out (\d+\+))$/.exec(p.label); return m ? { n: m[1], k: m[3] ? m[3] + ' strikeouts' : 'Homers', o: fmtOdds_(p.odds) } : null; }).filter(Boolean);
  const side = function (p, when, st, o) { return gameClub_(p, when, { st: st == null ? '' : st, odds: L ? fmtOdds_(o) : '' }); };   // ⚾ v4.63: both clubs, the line, what it takes and the props, all in one picture
  const m = { kind: 'charge', gold: title ? 1 : 0, title: title ? 'TITLE SHOT' : 'NEW CHARGE', right: '#' + me.Rank + ' vs ' + (title ? (isFarm_() ? 'THE FARM DOG' : 'THE ACE') : '#' + opp.Rank), win: -1, head: who + (x.need > 1 ? ' must win by ' + x.need + '+' : ' needs any win'), note: why.join(' · '),
    clubs: [side(me, 'charge', x.ms, L && L.AwayML), side(opp, 'defend', x.os, L && L.HomeML)], props: props };
  const items = x.IT.post.filter(function (t) { return !/^🥊 .* is wearing \*\*Brass Knuckles\*\*/.test(t); });
  const open = L && new Date(L.Closes) > now_();
  const text = '👉 **[Start the game in SmallBall](<' + playLink_(me.ClubID, opp.ClubID) + '>)** · **BigLeague** vs `' + norm_(opp.ClubID) + '`, within the hour\n' +
    esc_(who) + ': check **YOUR CLUB** (top of the page) says *' + esc_(me.Club) + '*, then hit **Play** (not Exhibition). The Hill finds the game.\n⏰ Start by ' + ts_(x.deadline).replace(':f>', ':t>') +
    (L ? open ? ' · 🎰 Betting closes ' + rel_(L.Closes) : '\n🔒 Betting is locked: matchup bets made before the charge ride on this game.' : '') +
    (x.viaBell ? '\n🔔 A win by less than ' + x.need + ' makes ' + esc_(who) + ' the **#1 contender**.' : '') + (items.length ? '\n' + items.join('\n') : '');
  CHARGE_ART_ = { key: norm_(me.ClubID) + ':' + norm_(opp.ClubID), m: m, text: text };
}
// /card in Discord: your clubs on both ladders, the upgrades you own, your Club Bucks and the prices.
const CARD_STOCK_ = { line: ['charge', 'defend', 'win', 'lose'], stk: ['ball', 'bats', 'fire', 'bolt', 'crown', 'plate'], look: ['gold', 'night', 'holo'] }, CARD_KIND_ = { line: 'line', stk: 'sticker', look: 'look' };
function cardPrices_(C) { const out = { line: 500, sticker: 400, look: 1500 }; norm_(C.CARD_PRICES).split(/[\s,]+/).forEach(function (kv) { const m = /^(\w+):(\d+)$/.exec(kv); if (m && out[m[1]] != null) out[m[1]] = Number(m[2]); }); return out; }
// 📚 v4.65: Collector Cards binder pages (Benton, Dec 23). The bot keeps the binder; the Hill only takes the Club Bucks, once per
// purchase id (rid, in the Ledger reason), so a resend after a lost answer is never charged twice. Owners not on the Hill have no wallet.
function binderPrices_(C) { const out = { 100: 5000, 250: 10000, 500: 18000 }; norm_(C.BINDER_PRICES).split(/[\s,]+/).forEach(function (kv) { const m = /^(\d+):(\d+)$/.exec(kv); if (m && out[m[1]] != null) out[m[1]] = Number(m[2]); }); return out; }
function binderOnHill_(em) { return ownerRows_().rows.some(function (r) { return lc_(acct_(r.Email)) === em; }); }
function binderMe_(em) { const C = cfg_(), on = binderOnHill_(em); return { hill: on, bank: on ? bankOf_(bankrolls_(C), em) : 0, prices: binderPrices_(C), open: itemsOn_(C) }; }
function binderBuy_(em, p) {
  const n = String(Number(p.n)), rid = norm_(p.rid).replace(/[^\w-]/g, '').slice(0, 40), price = binderPrices_(cfg_())[n];
  if (!price) fail_('Pick +100, +250 or +500 slots.');
  if (!rid) fail_('Try again.');
  if (!binderOnHill_(em)) return { content: '❌ Binder pages cost Club Bucks, and Club Bucks are earned on the Hill. Sign a club up at smallball.club/hill/.', data: binderMe_(em) };
  const lock = LockService.getScriptLock(); if (!lock.tryLock(30000)) return { content: '❌ The Hill is busy. Nothing was bought. Try again in a minute.', data: binderMe_(em) };
  let said = '';
  try {
    const C = cfg_(), tag = '[BINDER:' + rid + ']', bank = bankOf_(bankrolls_(C), em);
    if (readTable_(SHEETS.LEDGER).rows.some(function (x) { return String(x.Reason || '').indexOf(tag) >= 0; })) said = '✅ Already paid: +' + n + ' slots.';
    else if (!itemsOn_(C)) said = '❌ The Club Bucks shop is closed right now.';
    else if (bank < price) said = '❌ +' + n + ' slots cost ' + cb_(price) + ' and you have ' + cb_(bank) + '.';
    else {
      ledger_(C, ownerMe_(em), -price, 'Bought Collector Cards binder pages: +' + n + ' slots ' + tag);
      SpreadsheetApp.flush(); log_(em, 'Binder pages bought', n + ' for ' + price);
      said = '✅ +' + n + ' slots for ' + cb_(price) + '.';
    }
  } finally { lock.releaseLock(); }
  return { content: said, data: binderMe_(em) };
}
// ⚾🃏 v4.68 SBMLB team cards (Slip, Dec 22: "Clubhouses can trick out theirs together"): a rep chips Club Bucks into their MLB
// team's squad pot from the Clubhouse page (bot /mlbcard checks the League Central sign-in first). Same wallet and shop switch as
// binder pages; `rid` makes a retried tap pay once. The bot keeps the pot; this only takes the Club Bucks.
function mlbChip_(em, p) {
  const n = Number(p.n), rid = norm_(p.rid).replace(/[^\w-]/g, '').slice(0, 40), team = norm_(p.team).replace(/[\[\]*_`<>@]/g, '').slice(0, 40);
  if ([100, 250, 500].indexOf(n) < 0) fail_('Pick 100, 250 or 500.');
  if (!rid || !team) fail_('Try again.');
  if (!binderOnHill_(em)) return { content: '❌ Club Bucks are earned on the Hill, and your League Central email isn\'t on it. Sign a club up at smallball.club/hill/.', data: binderMe_(em) };
  const lock = LockService.getScriptLock(); if (!lock.tryLock(30000)) return { content: '❌ The Hill is busy. Nothing was taken. Try again in a minute.', data: binderMe_(em) };
  let said = '';
  try {
    const C = cfg_(), tag = '[MLBPOT:' + rid + ']', bank = bankOf_(bankrolls_(C), em);
    if (readTable_(SHEETS.LEDGER).rows.some(function (x) { return String(x.Reason || '').indexOf(tag) >= 0; })) said = '✅ Already in the pot.';
    else if (!itemsOn_(C)) said = '❌ The Club Bucks shop is closed right now.';
    else if (bank < n) said = '❌ You have ' + cb_(bank) + '.';
    else {
      ledger_(C, ownerMe_(em), -n, 'SBMLB squad pot: ' + team + ' ' + tag);
      SpreadsheetApp.flush(); log_(em, 'SBMLB squad pot', team + ' +' + n);
      said = '✅ ' + cb_(n) + ' into the ' + team + ' pot.';
    }
  } finally { lock.releaseLock(); }
  return { content: said, data: binderMe_(em) };
}
function cardOwnKey_(email) { return 'CARD_OWN_' + lc_(acct_(email)); }
function cardOwned_(email) { return norm_(PropertiesService.getScriptProperties().getProperty(cardOwnKey_(email))).split(',').filter(Boolean); }
// v4.67: `tc` = the tournament teams whose card is this Discord account's (Tournament Central's list, sent by the bot). An owner who isn't
// on the Hill (email '') can dress those up too, paid from the tournament winnings the Unclaimed tab is holding for those teams.
function cardOwnAll_(email, uid) { const out = email ? cardOwned_(email) : []; norm_(PropertiesService.getScriptProperties().getProperty('CARD_OWN_d' + uid)).split(',').forEach(function (k) { if (k && out.indexOf(k) < 0) out.push(k); }); return out; }
function cardTc_(p) { return (Array.isArray(p && p.tc) ? p.tc : []).slice(0, 25).map(function (x) { return norm_(x).replace(/\D/g, ''); }).filter(Boolean); }
// Held tournament winnings per team: { <club ID>: { bb, owner } }. Dinger winnings aren't counted: those wait for the Hill.
function cardHeld_(tc) {
  const by = {}; if (!tc.length) return by;
  unclaimed_().rows.forEach(function (x) { const id = String(x.ClubID || '').replace(/\D/g, ''); if (x.ClaimedBy || tc.indexOf(id) < 0 || /^\[DG:/.test(String(x.Key || ''))) return;
    const o = by[id] = by[id] || { bb: 0, owner: norm_(x.Owner) }; o.bb += num_(x.Amount); });
  return by;
}
const heldSum_ = function (by) { return Object.keys(by).reduce(function (t, k) { return t + by[k].bb; }, 0); };
function hillCardMe_(email, uid, tc) {
  tc = tc || []; const C = cfg_(), seen = {}, cards = [], taken = [];
  ownerRows_().rows.forEach(function (r) { const id = norm_(r.ClubID), did = norm_(r.DiscordID).replace(/\D/g, ''); if (r.Status !== 'Active' || !id) return;
    if (did !== uid) { if (did && tc.indexOf(id) >= 0) taken.push(id); return; }   // another Hill player's club: the Hill's list wins
    if (seen[id]) return; seen[id] = 1; cards.push({ id: id, club: norm_(r.Club), owner: norm_(r.Discord), farm: r._lad === 'farm' }); });
  tc = tc.filter(function (id) { return taken.indexOf(id) < 0; });
  if (!cards.length && !tc.length) fail_('🃏 You don\'t have a card yet. Join Hold the Hill or the Farm Hill, or sign a team up for a tournament, and it gets one.');
  return { cards: cards.slice(0, 25), taken: taken, own: cardOwnAll_(email, uid), bank: email ? bankOf_(bankrolls_(C), email) : heldSum_(cardHeld_(tc)), price: cardPrices_(C), shop: itemsOn_(C) };
}
function cardBuy_(email, uid, p) {
  const m = /^(line|stk|look):(\w+)$/.exec(norm_(p.key)); if (!m || CARD_STOCK_[m[1]].indexOf(m[2]) < 0) fail_('That upgrade isn\'t for sale.');
  const tc = cardTc_(p), lock = LockService.getScriptLock(); if (!lock.tryLock(30000)) return { content: '❌ The Hill is busy. Nothing was bought. Try again in a minute.', data: hillCardMe_(email, uid, tc) };
  let said = '';
  try {
    const C = cfg_(), key = m[0], own = cardOwnAll_(email, uid), price = cardPrices_(C)[CARD_KIND_[m[1]]], name = norm_(p.name).replace(/[*_`<>@]/g, '').slice(0, 60) || key, taken = hillCardMe_(email, uid, tc).taken;
    const held = email ? null : cardHeld_(tc.filter(function (id) { return taken.indexOf(id) < 0; })), bank = email ? bankOf_(bankrolls_(C), email) : heldSum_(held);
    if (own.indexOf(key) >= 0) said = '✅ You already own that one.';
    else if (!itemsOn_(C)) said = '❌ The Club Bucks shop is closed right now.';
    else if (bank < price) said = '❌ That costs ' + cb_(price) + ' and you have ' + cb_(bank) + (email ? '' : ' in tournament winnings') + '.';
    else {
      if (email) ledger_(C, ownerMe_(email), -price, 'Bought club card upgrade: ' + name);
      else { let left = price;   // off the held winnings, team by team: the rows add up, and joining the Hill later pays out what's left
        Object.keys(held).forEach(function (id) { const n = Math.min(left, held[id].bb); if (n <= 0) return; left -= n; unclaimed_().sh.appendRow([now_(), C.SEASON, held[id].owner, id, -n, 'Bought club card upgrade: ' + name, '[CARD:' + uid + ':' + key + ']', '', '']); }); }
      PropertiesService.getScriptProperties().setProperty(email ? cardOwnKey_(email) : 'CARD_OWN_d' + uid, (email ? cardOwned_(email) : own).concat(key).join(','));
      SpreadsheetApp.flush(); log_(email || 'discord:' + uid, 'Card upgrade bought', key + ' for ' + price + (email ? '' : ' (held tournament winnings)'));
      said = '✅ Yours for good: **' + name + '** for ' + cb_(price) + '. ' + (m[1] === 'line' ? 'Press 📣 Change my words to write it.' : 'Pick it from the menu below.');
    }
  } finally { lock.releaseLock(); }
  return { content: said, data: hillCardMe_(email, uid, tc) };
}
// Moments when the ladder moves (results, newcomers, the mound or the Bell opening up, a new season): the card gets a
// 🥊 Charge now button (it opens who you can charge) and a tip about /reach.
const CHARGE_MOMENT_ = /\bbeats\b|holds the hill|holds the Farm mound|steps onto the Hill|joins the Farm Hill|The mound is open|The Bell rings|Bell is ringing|CALLED UP|Hold the Hill is (OPEN|open)|HOLD THE HILL · Season|MOUND IS OPEN TO EVERYONE|limps off|keeps their spot|Mulligan|drops to|moves up|climbs/;
function cardButtons_(chunk) {
  const t = String(chunk);
  if (/CHARGES THE MOUND|New charge/.test(t)) return [{ type: 2, style: 3, label: 'Bet on it', emoji: { name: '🎰' }, custom_id: 'hbet' }, { type: 2, style: 2, label: 'Charge', emoji: { name: '🥊' }, custom_id: 'hcharge' }];
  if (/Prop of the Hour/.test(t)) return [{ type: 2, style: 3, label: 'Bet this prop', emoji: { name: '🎯' }, custom_id: 'hbet:poth' }, { type: 2, style: 2, label: 'All bets', emoji: { name: '🎰' }, custom_id: 'hbet' }];
  if (/AJAX ASSASSINS RULE IS IN EFFECT|starts the gang|joins the gang|invites you into the gang|gang grows|backs out|called it off/.test(t)) return [{ type: 2, style: 4, label: 'Join the gang', emoji: { name: '🗡️' }, custom_id: 'hassn' }];
  if (/NEW ACE|NEW FARM DOG/.test(t)) return [{ type: 2, style: 4, label: 'Charge the new Ace', emoji: { name: '🥊' }, custom_id: 'hcharge' }];
  if (CHARGE_MOMENT_.test(t)) return [{ type: 2, style: 1, label: 'Charge now', emoji: { name: '🥊' }, custom_id: 'hcharge' }];
  return null;
}
// Every bet the form offers right now (also on the public board as betOpts, for the bot's pick list).
function betOpts_() {
  let opts = [];
  try { openLines_().forEach(function (L) { opts = opts.concat(betChoices_(L).map(function (o) { return o.label; })); }); } catch (e) { }
  try { const C1 = cfg_(); if (seasonOpen_(C1)) potCurrent_().forEach(function (L) { opts = opts.concat(potChoices_(L).map(function (o) { return o.label; })); }); } catch (e) { }
  try { const La = aarLine_(); if (La) opts = opts.concat(La.choices.map(function (o) { return o.label; })); } catch (e) { }
  try { if (bookOn_(cfg_())) opts = opts.concat(tourChoices_().map(function (o) { return o.label; })); } catch (e) { }
  try { const C0 = cfg_(); if (seasonOpen_(C0) && !seasonOver_(C0)) opts = opts.concat(futChoices_().map(function (o) { return o.label; })); } catch (e) { }
  try { opts = opts.concat(sfutChoices_().map(function (o) { return o.label; })); } catch (e) { }
  try { const C2 = cfg_(); if (bookOn_(C2) && seasonOpen_(C2) && !seasonOver_(C2)) opts = opts.concat(pothChoices_().map(function (o) { return o.label; }), dayChoices_(dayBook_(), C2).map(function (o) { return o.label; })); } catch (e) { }
  return opts;
}
function hillBotBet_(email, p) {
  const f = {}; f[Q.BET] = hillBotPick_(p.pick, betOpts_(), 'bet');
  const st = norm_(p.stake); f[Q.STAKE] = st === '' ? '0' : st;
  return hillBotForm_(email, ACTIONS.BET, f);
}
function hillBotMe_(email) {
  const C = cfg_(), lines = [], mine = ownerRows_().rows.filter(function (r) { return lc_(acct_(r.Email)) === email; });
  mine.forEach(function (r) {
    withLad_(r._lad || '', function () {
      const ct = challenges_(), open = openFor_(ct, r.Email), rest = restUntil_(r.Email);
      lines.push((r._lad === 'farm' ? '🌱 ' : '⛰️ ') + '**' + esc_(r.Club) + '** (' + norm_(r.ClubID) + ') · ' + (Number(r.Rank) === 0 ? (r._lad === 'farm' ? '🐕 Farm Dog' : '♠ the Ace') : '#' + r.Rank) +
        (open ? ' · 🥊 ' + open.ID + ' (' + open.Status + ')' : '') + (rest ? ' · 🩹 back ' + Utilities.formatDate(rest, 'America/New_York', 'EEE h:mm a') + ' ET' : ''));
    });
  });
  const br = bankrolls_(C), bank = email in br.bank ? br.bank[email] : br.base;
  lines.push('💰 **' + cb_(bank) + '** · biggest bet now **' + cb_(betCap_(C, email)) + '**' + (bookOn_(C) ? (freeBetUsed_(email, denverDay_(now_())) ? ' · 🎟️ free bet used today' : ' · 🎟️ free bet ready (`/bet` with stake 0)') : ''));
  if (bookOn_(C)) { try { const ob = myOpenBets_(C, email);
    lines.push('🎟️ ' + (ob.length ? '**' + ob.length + ' open bet' + (ob.length > 1 ? 's' : '') + '**\n' + ob.slice(0, 6).map(function (b) { return '> ' + b.what + ' (' + fmtOdds_(b.odds) + ') · ' + (b.free ? '🎟️ free' : cb_(b.stake)) + ' → wins **' + cb_(b.free ? profit_(FREE_BET, b.odds) : b.toWin) + '**'; }).join('\n') + (ob.length > 6 ? '\n> …and ' + (ob.length - 6) + ' more on the leaderboard\'s 🎰 Sportsbook tab' : '') : 'no open bets')); } catch (e) { } }
  if (itemsOn_(C)) { const inv = inventory_(C), have = Object.keys(ITEMS).filter(function (k) { return holds_(inv, email, k) > 0; }).map(function (k) { return itemLabel_(k) + (holds_(inv, email, k) > 1 ? ' ×' + holds_(inv, email, k) : ''); });
    lines.push('🎒 ' + (have.length ? have.join(' · ') : 'no items')); }
  return lines.join('\n');
}
// 🛒 v3.91: what the shop page shows a signed-in owner: wallet, what they hold, and their prices (the Ace pays ITEM_ACE_X×).
function hillShopMe_(em) {
  const C = cfg_(), me = ownerMe_(em), ace = ace_(players_()), isAce = !!ace && lc_(acct_(ace.Email)) === em;
  const inv = itemsOn_(C) ? inventory_(C) : {};
  return { name: norm_(me.Discord), club: norm_(me.Club), bank: bankOf_(bankrolls_(C), em), isAce: isAce, open: itemsOn_(C), aceX: aceX_(C),
    items: Object.keys(ITEMS).map(function (k) {
      if (k === 'slot') { const sp = itemsOn_(C) ? slotPrice_(C, em, inv) : null; return { k: k, n: holds_(inv, em, k), price: sp ? sp.price : 0, nth: sp ? sp.n : 0, max: !sp, clubs: mainClubs_(em).length }; }   // 🎫 v4.03
      return { k: k, n: holds_(inv, em, k), price: k === 'golden' ? 0 : priceFor_(C, k, isAce) }; }) };
}
// 🎰 v4.00: what the Bet Board shows a signed-in owner: wallet, biggest bet now, free bet, open bets.
function hillBetMe_(em) {
  const C = cfg_(), me = ownerMe_(em), br = bankrolls_(C), on = bookOn_(C);
  let open = []; if (on) { try { open = myOpenBets_(C, lc_(me.Email)).map(function (b) { return { what: b.what, odds: b.odds, stake: b.stake, free: !!b.free, toWin: b.free ? profit_(FREE_BET, b.odds) : b.toWin, at: b.at }; }); } catch (e) { } }
  return { name: norm_(me.Discord), club: norm_(me.Club), bank: bankOf_(br, em), cap: betCap_(C, me.Email), on: on, freeBet: FREE_BET,
    free: on && !freeBetUsed_(me.Email, denverDay_(now_())), open: open };
}
// 🎰 v4.00: one bet from the Bet Board. The page sends the exact line it showed; if that line's odds have moved, nothing is bet and
// the answer carries the new line (data.moved) so the player can take it or leave it.
function hillWebBet_(em, p) {
  const want = norm_(p.pick), opts = betOpts_(), base = function (l) { return lc_(l).replace(/\s*\([−+-]?\d+\)\s*$/, ''); };
  if (!want) fail_('Pick a bet.');
  if (opts.indexOf(want) < 0) {
    const now = opts.filter(function (l) { return base(l) === base(want); })[0];
    if (now) return { content: '❌ The odds moved: it\'s now ' + now.replace(/^.*\(/, '(') + '.', data: { moved: now } };
    const hrS = /^🎲 TODAY · ⚾ Home runs.*: (OVER|UNDER) /.exec(want), hrNow = hrS && opts.filter(function (l) { return l.indexOf(': ' + hrS[1] + ' ') > 0 && /^🎲 TODAY · ⚾ Home runs/.test(l); })[0];
    if (hrNow) return { content: '❌ The line moved: it\'s now ' + hrNow.replace(/^.*: /, '') + '.', data: { moved: hrNow } };
    fail_('That bet is off the board now (betting closed or the game started).');
  }
  const f = {}; f[Q.BET] = want; const st = norm_(p.stake); f[Q.STAKE] = st === '' ? '0' : st;
  return hillBotForm_(em, ACTIONS.BET, f);
}
// ⭐ v4.37 /stars (Slip, Dec 21: "a command for a player to reupdate his teams stars in the system"): re-reads this owner's clubs'
// SmallBall stars now (Hill and Farm), saves them, and runs the Farm's call-up check for their Farm clubs right away.
function hillBotStars_(email) {
  const acc = lc_(acct_(email)), cache = CacheService.getScriptCache(), k = 'STARCMD_' + acc.replace(/[^a-z0-9]/g, '').slice(0, 200);
  if (cache.get(k)) fail_('⭐ You just checked. Try again in a few minutes.');
  try { cache.put(k, '1', 180); } catch (e) { }
  hillStars_(true);
  const lines = [];
  [''].concat(farmReady_() ? ['farm'] : []).forEach(function (lad) { withLad_(lad, function () {
    const C = cfg_(), mine = players_().rows.filter(function (p) { return p.Status === 'Active' && norm_(p.ClubID) && lc_(acct_(p.Email)) === acc; });
    if (!mine.length) return;
    const sp = PropertiesService.getScriptProperties(), fm = lad ? farmStarsMap_() : null, ct = lad ? challenges_() : null, max = farmMax_(C);
    mine.forEach(function (p) {
      const id = norm_(p.ClubID).replace(/\D/g, ''), st = clubStars_(id);
      const real = st && st.src !== 'form';
      if (real) try { setStars_(p, st.stars, 'smallball'); } catch (e) { }
      if (lad && real) try { farmCheck1_(p, C, max, sp, ct, fm); } catch (e) { log_('system', 'ERROR (⭐ stars)', String(e && e.stack || e)); }
      const f = st ? fineOf_(st) : null, due = lad && farmDueMap_()[id];
      lines.push((lad ? '🌱 ' : '⛰️ ') + '**' + esc_(norm_(p.Club)) + '** (' + id + '): ' + (st ? '**' + (Math.round(f * 100) / 100) + '★**' + (f !== st.stars ? ' (' + st.stars + '★ on the ladder)' : '') +
        (real ? (st.since ? ' · SmallBall, this rating since <t:' + Math.floor(new Date(st.since).getTime() / 1000) + ':R>' : ' · from SmallBall') : ' · ⚠️ from your sign-up form (SmallBall couldn\'t be read: it re-checks every 20 minutes)') : '⚠️ no star rating yet') +
        (due ? '\n  🌟 Over the Farm\'s ' + max + '★ line: hold the Farm mound (🐕 Farm Dog) and you\'re promoted to Hold the Hill.' : ''));
    });
    if (fm) sp.setProperty('FARM_STARS', JSON.stringify(fm));
  }); });
  if (!lines.length) return '⭐ You have no clubs on Hold the Hill or the Farm Hill right now.';
  return '⭐ **Your clubs\' stars, just re-checked:**\n' + lines.join('\n') + '\n-# Stars update by themselves every 20 minutes too.';
}
// 🏷️ v4.46 /hillname (Slip, Dec 21: "Need to be an easy way to reassign your SmallBall alias"): the name the Hill and the Farm show for
// you (board, posts, charge lists). Changes it on every club of yours on both ladders. Blank = show it; "reset" = your Discord username.
function hillBotName_(email, p) {
  const acc = lc_(acct_(email)), u = p.user || {};
  const mineOn = function (lad) { return withLad_(lad, function () { return players_().rows.filter(function (r) { return lc_(acct_(r.Email)) === acc && r.Status !== 'Stepped off'; }); }); };
  const lads = [''].concat(farmReady_() ? ['farm'] : []);
  const cur = (mineOn('')[0] || (farmReady_() ? mineOn('farm')[0] : null) || {}).Discord;
  if (cur == null) fail_('🏷️ You have no club on Hold the Hill or the Farm Hill yet, so there\'s no Hill name to change.');
  let want = String(p.name == null ? '' : p.name).replace(/[\u0000-\u001f*_~`|@<>#:\\]/g, '').replace(/\s+/g, ' ').trim();
  if (!want) return '🏷️ The Hill shows you as **' + esc_(norm_(cur) || '?') + '**.\n-# Change it with `/hillname name:<new name>` (2-24 characters), or `/hillname name:reset` for your Discord username.';
  if (lc_(want) === 'reset') { want = norm_(u.username || u.global_name); if (!want) fail_('🏷️ "reset" works from Discord (/hillname). On the form, type the name you want.'); }
  if (want.length < 2 || want.length > 24) fail_('🏷️ Pick a name 2-24 characters long.');
  lads.forEach(function (lad) { withLad_(lad, function () { const ct = challenges_();
    players_().rows.forEach(function (r) { if (lc_(acct_(r.Email)) !== acc || r.Status !== 'Active') return;
      if (chargeLock_(r)) fail_('🏷️ Your charges are locked by the commish, so your Hill name can\'t change right now.');
      if (openFor_(ct, r.Email)) fail_('🏷️ Finish your open charge first (' + esc_(norm_(r.Club)) + '), then change your name.'); }); }); });
  const taken = ownerRows_().rows.some(function (r) { return lc_(acct_(r.Email)) !== acc && lc_(norm_(r.Discord)) === lc_(want); });
  if (taken) fail_('🏷️ Another owner on the Hill already goes by **' + esc_(want) + '**. Pick another name.');
  const cache = CacheService.getScriptCache(), k = 'NAMECMD_' + acc.replace(/[^a-z0-9]/g, '').slice(0, 200);
  if (cache.get(k)) fail_('🏷️ You just changed it. Try again in a few minutes.');
  let n = 0;
  lads.forEach(function (lad) { withLad_(lad, function () { const pt = players_();
    pt.rows.forEach(function (r) { if (lc_(acct_(r.Email)) === acc && norm_(r.Discord) !== want) { r.Discord = want; writeRow_(pt, r); n++; } }); }); });
  if (!n) return '🏷️ You\'re already **' + esc_(want) + '** on the Hill.';
  try { cache.put(k, '1', 300); } catch (e) { }
  log_(email, 'Name', (norm_(cur) || '?') + ' → ' + want);
  try { refreshFormChoices(); } catch (e) { }
  post_('🏷️ **' + esc_(norm_(cur) || '?') + '** now goes by **' + esc_(want) + '** on the Hill.');   // v4.47: everyone sees who's who
  return '🏷️ Done: the Hill and the Farm now show you as **' + esc_(want) + '** (was ' + esc_(norm_(cur) || '?') + '). The leaderboard catches up within a few minutes.';
}
// 🎨 v4.62 My Look (smallball.club/look/): this address's Hill and Farm clubs, the Discord account linked to them (for the bot only, it
// never reaches the page), upgrades, Club Bucks, and which of the asked clubs (p.tc) are another Hill player's. 'cardbuy' buys one first.
function hillWebCard_(em, p) {
  let said = '✅'; const tc = (Array.isArray(p.tc) ? p.tc : []).slice(0, 25).map(function (x) { return norm_(x).replace(/\D/g, ''); }).filter(Boolean);
  const read = function () {
    const C = cfg_(), out = { did: '', cards: [], taken: [], own: [], bank: 0, price: cardPrices_(C), shop: false }, seen = {};
    ownerRows_().rows.forEach(function (r) { const id = norm_(r.ClubID); if (r.Status !== 'Active' || !id) return;
      if (lc_(acct_(r.Email)) !== em) { if (tc.indexOf(id) >= 0) out.taken.push(id); return; }
      const did = norm_(r.DiscordID).replace(/\D/g, ''); if (!out.did && /^\d{15,21}$/.test(did)) out.did = did;
      if (!seen[id]) { seen[id] = 1; out.cards.push({ id: id, club: norm_(r.Club), owner: norm_(r.Discord), farm: r._lad === 'farm' }); } });
    if (out.cards.length) { out.own = cardOwned_(em); out.bank = bankOf_(bankrolls_(C), em); out.shop = itemsOn_(C) && !!out.did; }
    return out;
  };
  let me = read();
  if (p.action === 'cardbuy') { if (!me.shop) fail_('Card upgrades need a club on the Hill or the Farm with your Discord linked. Type /card in Discord.'); said = cardBuy_(em, me.did, p).content; me = read(); }
  return { content: said, data: me };
}
function hillBotRun_(p) {
  // 📲 v3.90: one-tap charges from the SmallBall.club alerts app. The bot only sends these after Tournament Central has checked the
  // address's alerts sign-in (its emailed code), and only that address's own Hill clubs can charge (same account as on the Master Form).
  if (p.via === 'alerts') {
    HB_VIA_ = 'alerts';
    const em = lc_(p.email);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) fail_('Sign in again.');
    if (p.action === 'cardme' || p.action === 'cardbuy') return hillWebCard_(em, p);
    if (p.action === 'binderme') return { content: '✅', data: binderMe_(em) };   // 📚 v4.65: before the next line, so owners who aren't on the Hill hear how to earn Club Bucks
    if (p.action === 'binderbuy') return binderBuy_(em, p);
    if (p.action === 'mlbme') return { content: '✅', data: binderMe_(em) };   // ⚾🃏 v4.68: SBMLB team card squad pot (wallet read)
    if (p.action === 'mlbchip') return mlbChip_(em, p);   // 🎨 v4.62: before the next line, because My Look works for owners who aren't on the Hill too
    if (!ownerRows_().rows.some(function (r) { return lc_(acct_(r.Email)) === em; })) fail_('📧 Your alerts email isn\'t the Google email you use on the Hill, so this has to go through the Master Form.');
    if (p.action === 'charge') return hillBotCharge_(em, p);
    // 🛒 v3.91 (Slip, Dec 15: buying items "more like a real shop interface"): the shop page buys through the same doShop_ as the form.
    if (p.action === 'item') { const k = itemKeyOf_(p.item); if (!k) fail_('Pick an item.'); const f = {}; f[Q.ITEM] = (p.farm || /🌱/.test(String(p.item)) ? '🌱 Farm ' : '') + itemLabel_(k); return hillBotForm_(em, ACTIONS.SHOP, f); }
    if (p.action === 'shopme') return { content: '✅', data: hillShopMe_(em) };
    // 🎰 v4.00 (Slip, Dec 15: "a board like the new shop. One touch betting"): the Bet Board places bets through the same doBet_ as the form.
    if (p.action === 'bet') return hillWebBet_(em, p);
    if (p.action === 'betme') return { content: '✅', data: hillBetMe_(em) };
    fail_('Not allowed.');
  }
  const uid = norm_(p.user && p.user.id).replace(/\D/g, '');
  if (!/^\d{15,21}$/.test(uid)) fail_('Discord didn\'t tell us who you are. Try again.');
  if (p.action === 'join') return hillBotJoin_(p, uid);
  if (p.action === 'account') {   // 🪪 the Hill part of My SBTC Account (no error when you're not on it)
    const on = ownerRows_().rows.find(function (r) { return norm_(r.DiscordID).replace(/\D/g, '') === uid; });
    return on ? { content: hillBotMe_(lc_(acct_(on.Email))), components: [], onHill: true } : { content: '⛰️ **Hill:** *not on it yet: press the `⛰️ Join the Hill` button*', components: [], onHill: false };
  }
  if (p.action === 'cardclubs' || p.action === 'cardbuy') {   // 🃏 v4.52; v4.67: tournament owners who aren't on the Hill too
    const on = ownerRows_().rows.find(function (r) { return norm_(r.DiscordID).replace(/\D/g, '') === uid; }), em = on ? lc_(acct_(on.Email)) : '';
    return p.action === 'cardbuy' ? cardBuy_(em, uid, p) : { content: '✅', data: hillCardMe_(em, uid, cardTc_(p)) };
  }
  const email = hillBotEmail_(uid);
  if (p.action === 'charge_menu') return hillBotChargeMenu_(email);
  if (p.action === 'charge_pick') return hillBotChargePick_(email, p);
  if (p.action === 'charge') return hillBotCharge_(email, p);
  if (p.action === 'item') { const k = itemKeyOf_(p.item); if (!k) fail_('Pick an item.'); const f = {}; f[Q.ITEM] = (p.farm || /🌱/.test(String(p.item)) ? '🌱 Farm ' : '') + itemLabel_(k); return hillBotForm_(email, ACTIONS.SHOP, f); }
  if (p.action === 'bet') return hillBotBet_(email, p);
  if (p.action === 'reach') return hillBotForm_(email, ACTIONS.REACH, {});
  if (p.action === 'me') return hillBotMe_(email);
  if (p.action === 'stars') return hillBotStars_(email);
  if (p.action === 'hillname') return hillBotName_(email, p);
  if (p.action === 'use') { const f = {}; f[Q.BAG_ITEM] = norm_(p.item); f[Q.WALK_WHO] = norm_(p.who); f[Q.BAG_CLUB] = norm_(p.club); return hillBotForm_(email, ACTIONS.BAG, f); }   // 🎒 v4.48
  if (p.action === 'gang' || p.action === 'assassins') return aarCommand_(email, p.do, p.bb, p.who);
  fail_('Unknown command.');
}
// 🤖 Menu: the shared secret (same one as the tournament script, for the Cloudflare Worker).
function adminBotSecret() {
  const ui = SpreadsheetApp.getUi(), pr = PropertiesService.getScriptProperties(), have = pr.getProperty('BOT_SECRET');
  const r = ui.prompt('🤖 Discord bot: shared secret', (have ? 'A secret is saved. Paste a new one to replace it, or leave blank to keep it.' : 'Paste the shared secret from the tournament script (🏆 Tournament → 🤖 Discord bot keys).'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  if (norm_(r.getResponseText())) pr.setProperty('BOT_SECRET', norm_(r.getResponseText()));
  ui.alert(pr.getProperty('BOT_SECRET') ? '🤖 Saved. Deploy → Manage deployments → Edit → New version, then put the Web app URL in the Worker as HILL_URL.' : 'No secret saved yet.');
}
